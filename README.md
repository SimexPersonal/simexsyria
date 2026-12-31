# SIMEX Trading Group Syria website

Corporate website in English (`/`) and Arabic (`/ar`), built with Next.js, Tailwind CSS and GSAP.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Before going live

Set these environment variables on the host, then rebuild:

| Variable | Purpose | If it is missing |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Final address, e.g. `https://example.com`. Used in canonical links, hreflang, the sitemap and social previews. | Search engines are told not to index the site. |
| `CONTACT_WEBHOOK_URL` | Address that receives each enquiry as JSON (Zapier, Make or your own service). Keep it secret. | Visitors see that the message was not sent, with direct contacts. |

The enquiry form has a hidden anti-spam field but no rate limit. Add one at the host or webhook.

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
