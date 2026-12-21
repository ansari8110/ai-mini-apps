# Business FAQ Chatbot

Turn any small business's details into an AI assistant that answers customer questions.

**Live:** https://ai-mini-apps.pages.dev/apps/faq-chatbot/

## Features

- Paste hours, services, prices and policies. The bot answers using **only** that info and never makes up prices or timings.
- Says "not sure" and shows a fallback contact (WhatsApp/phone) when the answer isn't in the info.
- Replies in the customer's language, including Hindi and Hinglish, or a fixed language.
- Three tones: friendly, professional, short.
- Four ready examples: restaurant, dental clinic, salon, coaching institute.
- **Share link:** the business profile is encoded in the URL so a client can open and test their own bot. The API key is never included.
- Quick-question chips, typing indicator, keeps the last 16 messages as context.

## How it works

- `app.js` builds a strict system prompt from the profile and sends the chat history to Gemini's `generateContent` endpoint via `assets/gemini.js`.
- The model list is fetched live from the API, and "Auto" picks the fastest available Flash model, so the app keeps working when Google renames models.
- All rendering uses `textContent`, so model or user output can't inject HTML.

## Use it for a client

This is a good starting point for a paid gig: swap the profile form for the client's fixed info, move the API call to a Cloudflare Pages Function with the key stored as a secret, and embed the chat on the client's website.
