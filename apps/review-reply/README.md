# Google Review Reply Writer

Paste a customer review and get three ready-to-post replies in seconds.

**Live:** https://ai-mini-apps.pages.dev/apps/review-reply/

## Features

- **Three different replies** for every review (for example: apology + fix, short, personal from the owner). Each one is editable before you copy it.
- **Review insight:** sentiment (positive / mixed / negative), a one-line summary and the specific issues the customer raised, so the owner knows what to fix.
- Star rating picker, tone (warm, professional, extra apologetic) and length options.
- Replies in the review's own language, including Hindi and Hinglish, or a fixed language.
- Optional sign-off ("Rahul, Owner") and a contact line that is added only for unhappy customers.
- Safe by design: never invents discounts, refunds or phone numbers, and ignores instructions hidden inside a review.
- Business details are remembered in the browser, so the owner only types them once.
- Four sample reviews (happy, mixed, angry, Hinglish) to try it instantly.

## How it works

- `app.js` builds a strict prompt and calls Gemini with JSON output (`responseMimeType: application/json`) through `assets/gemini.js`, then validates the shape before rendering.
- The Settings dialog is the shared `assets/settings.js` module.
- Everything is rendered with `textContent`, so AI output can't inject HTML.

## Use it for a client

Restaurants, salons and clinics get dozens of Google reviews a month and most never reply. Offer this as a monthly "review management" service, or extend it to pull reviews automatically from the Google Business Profile API and draft replies for approval.
