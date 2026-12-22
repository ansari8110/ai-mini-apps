# AI Invoice & Quote Maker

Describe a job in plain words and get a clean, GST-ready quotation or tax invoice you can edit and print to PDF.

**Live:** https://ai-mini-apps.pages.dev/apps/invoice-maker/

## Features

- **Plain words to line items:** "5 page website 25k, hosting 3500, logo 2000" becomes a proper table with qty, unit and rate. Understands `25k`, `1.5 lakh` and bundled prices.
- **Price suggestions, clearly marked:** if you leave out a price, the AI suggests a typical Indian market rate and tags the row **AI estimate** so you check it before sending.
- **Correct GST every time:** the app, not the AI, does the maths. CGST + SGST for same-state supply or IGST for other states, at 0, 5, 12, 18 or 28%, with round-off to the nearest rupee.
- **Amount in words** in the Indian system (lakh, crore), as most clients and CAs expect.
- Quotation (with 15-day validity) or Tax Invoice, auto-numbered `QT-2026-001` / `INV-2026-001`.
- Every field on the document is editable: add, remove or change rows, notes and terms.
- **Print / Save PDF:** a clean A4 layout with only the document, no app chrome.
- Your business details (name, address, GSTIN, UPI ID, GST rate) are remembered in the browser.
- Works without AI too: just add rows by hand.

## How it works

- `app.js` asks Gemini (JSON mode) for `items[]` and `notes` only, validates and clamps every value, and renders with `textContent`/input values so nothing can inject HTML.
- Totals are computed in integer paise to avoid floating-point rounding errors.
- `words.js` converts the total to words using the Indian numbering system.
- Print styling lives in `invoice.css` under `@media print`.

## Use it for a client

Small shops, contractors and freelancers often make quotes in Word or WhatsApp text. Offer a branded version with their logo, saved customers and a UPI payment QR, or connect it to Google Sheets to keep a simple sales register.
