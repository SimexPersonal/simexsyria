# SIMEX Trading Group Syria website

Corporate website in English (`/`) and Arabic (`/ar`), built with Next.js, Tailwind CSS and GSAP.

```bash
npm install
npm run dev            # preview at http://localhost:3000
npm run package        # builds ../deploy/simex-public_html.zip, hidden from search engines
npm run package:live   # the same, visible to search engines
```

## Putting it online

The site is plain files plus one PHP file for the form. Extract the zip into `/home/simex.com.sy/public_html`. Do not clone this repository there: it holds source code, not the finished site.

Or build on the server from a clone kept beside `public_html` (needs Node.js 20.9 or newer and rsync):

```bash
cd /home/simex.com.sy/simexsyria
git pull && bash scripts/deploy.sh   # add "live" to allow search engines
```

The script saves the previous version in `/home/simex.com.sy/site-backups` and removes anything else in `public_html` except `.well-known`.

## Contact form

`public/contact.php` checks each enquiry and passes it on as JSON to a webhook (Zapier, Make or your own service). Create `/home/simex.com.sy/simex-contact.php`, one level **above** `public_html`, so visitors cannot reach it:

```php
<?php return ['webhook' => 'https://...'];
```

Until that file exists, visitors are told the message was not sent and are shown direct contacts. The form has a hidden anti-spam field but no rate limit. It does not work in `npm run dev`, which cannot run PHP.

## Where things are

| To change | Edit |
|---|---|
| Any text, page title or description | `content/en.ts` and `content/ar.ts` (same structure in both) |
| Page addresses, company websites, emails, phones, registered names | `lib/routes.ts` |
| Colours and type sizes | `app/globals.css` |
| Page layouts | `components/pages/` |
| Header, footer, form, animation | `components/site/` |

## Content rules

- SIMEX in Qatar dates from 1971; SIMEX Trading Group Syria was registered in 2025. Keep the two apart.
- Bond Rent Car Solutions is registered for vehicle trading. Do not describe it as a rental company.
- Do not publish register numbers, owners' details or scanned certificates.

## Images

- `damascus.webp`: [Panorama of Damascus at sunset](https://commons.wikimedia.org/wiki/File:Syria,_Panorama_of_Damascus_at_sunset.jpg) by Vyacheslav Argenberg, CC BY 4.0, cropped and tinted. The credit in the footer is required.
- The other pictures come from the project's own asset folder and the Bond company websites. They are illustrative and do not show SIMEX premises or staff.
