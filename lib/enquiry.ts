export type EnquiryState = {
  status: "idle" | "invalid" | "sent" | "failed";
  invalid: ("name" | "email" | "message")[];
};

/** Checks an enquiry in the browser, then sends it to public/contact.php, which checks it again. */
export async function sendEnquiry(_: EnquiryState, form: FormData): Promise<EnquiryState> {
  const value = (key: string) => String(form.get(key) ?? "").trim();
  const invalid: EnquiryState["invalid"] = [];
  if (!value("name")) invalid.push("name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) invalid.push("email");
  if (value("message").length < 10) invalid.push("message");
  if (invalid.length) return { status: "invalid", invalid };

  try {
    const response = await fetch("/contact.php", { method: "POST", body: form, signal: AbortSignal.timeout(20_000) });
    const result = await response.json();
    return { status: response.ok && result.sent === true ? "sent" : "failed", invalid: [] };
  } catch {
    return { status: "failed", invalid: [] };
  }
}
