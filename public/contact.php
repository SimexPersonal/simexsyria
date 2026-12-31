<?php
// Receives the contact form and passes it to the webhook set in ../simex-contact.php,
// a file outside public_html that contains: <?php return ['webhook' => 'https://...'];
declare(strict_types=1);
ini_set('display_errors', '0');
header('Content-Type: application/json');
header('Cache-Control: no-store');

function finish(int $code, bool $sent): never
{
    http_response_code($code);
    echo json_encode(['sent' => $sent]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    finish(405, false);
}

$limits = ['name' => 120, 'organization' => 160, 'email' => 200, 'phone' => 40, 'company' => 20, 'type' => 20, 'message' => 5000, 'lang' => 2];
$enquiry = [];
foreach ($limits as $key => $max) {
    $value = $_POST[$key] ?? '';
    if (!is_string($value) || preg_match('//u', $value) !== 1) {
        finish(422, false);
    }
    $value = trim($value);
    if (preg_match('/^.{0,' . $max . '}/us', $value, $match) !== 1) {
        finish(422, false);
    }
    $enquiry[$key] = $match[0];
}

// Hidden field that people never see; bots fill it in.
if (!empty($_POST['website'])) {
    finish(200, true);
}
if ($enquiry['name'] === '' || !filter_var($enquiry['email'], FILTER_VALIDATE_EMAIL, FILTER_FLAG_EMAIL_UNICODE) || preg_match('/^.{10}/us', $enquiry['message']) !== 1) {
    finish(422, false);
}

$file = dirname(__DIR__) . '/simex-contact.php';
$webhook = is_file($file) ? ((include $file)['webhook'] ?? '') : '';
if ($webhook === '') {
    error_log('Enquiry not delivered: no webhook is set in simex-contact.php');
    finish(503, false);
}

$context = stream_context_create(['http' => [
    'method' => 'POST',
    'header' => 'Content-Type: application/json',
    'content' => json_encode($enquiry, JSON_UNESCAPED_UNICODE),
    'timeout' => 10,
    'ignore_errors' => true,
]]);
$answer = @file_get_contents($webhook, false, $context);
$status = isset($http_response_header[0]) && preg_match('/ (\d{3})/', $http_response_header[0], $match) ? (int) $match[1] : 0;
if ($answer === false || $status < 200 || $status > 299) {
    error_log("Enquiry not delivered: the webhook answered $status");
    finish(502, false);
}
finish(200, true);
