"use server";

export type EnquiryState = {
  status: "idle" | "invalid" | "sent" | "failed";
  invalid: ("name" | "email" | "message")[];
};

const limits = { name: 120, organization: 160, email: 200, phone: 40, company: 20, type: 20, message: 5000, lang: 2 };

/** Validates an enquiry and passes it to the address in CONTACT_WEBHOOK_URL. */
export async function sendEnquiry(_: EnquiryState, form: FormData): Promise<EnquiryState> {
  const enquiry = Object.fromEntries(
    Object.entries(limits).map(([key, max]) => [key, String(form.get(key) ?? "").trim().slice(0, max)]),
  ) as Record<keyof typeof limits, string>;

  // Hidden field that people never see; bots fill it in.
  if (form.get("website")) return { status: "sent", invalid: [] };

  const invalid: EnquiryState["invalid"] = [];
  if (!enquiry.name) invalid.push("name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) invalid.push("email");
  if (enquiry.message.length < 10) invalid.push("message");
  if (invalid.length) return { status: "invalid", invalid };

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) {
    console.error("Enquiry not delivered: CONTACT_WEBHOOK_URL is not set.");
    return { status: "failed", invalid: [] };
  }
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Delivery service answered ${response.status}`);
    return { status: "sent", invalid: [] };
  } catch (error) {
    console.error("Enquiry not delivered:", error instanceof Error ? error.message : error);
    return { status: "failed", invalid: [] };
  }
}
