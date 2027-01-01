# AI Mini Apps

A growing collection of small, free, open-source AI web apps for small businesses. Each app runs entirely in the browser, uses free AI APIs, and is deployed on Cloudflare Pages.

### ▶️ [Try it live: ai-mini-apps.pages.dev](https://ai-mini-apps.pages.dev)

[![AI Mini Apps home page](docs/screenshots/home.jpg)](https://ai-mini-apps.pages.dev)

| Business FAQ Chatbot | Review Reply Writer |
|---|---|
| ![Chatbot set up for a sample restaurant](docs/screenshots/faq-chatbot.jpg) | ![Review reply form with a sample three star review](docs/screenshots/review-reply.jpg) |

| Invoice & Quote Maker | Social Post Generator |
|---|---|
| ![GST invoice built from a plain-words job description](docs/screenshots/invoice-maker.jpg) | ![Posts for Instagram, Facebook and WhatsApp from one New Year offer](docs/screenshots/social-post.jpg) |

| Resume vs Job Matcher |
|---|
| ![Resume and job post side by side with a 62% match score](docs/screenshots/resume-matcher.jpg) |

## The problem it solves

Small shops answer the same questions all day, leave reviews without a reply, type invoices by hand and rarely post their offers, because they have no time and no budget for software.
These apps help with all four jobs using a free AI key, no account on this site and no monthly fee.

## Engineering highlights

- **Answers stay on facts.** The chatbot is told to use only the business's own details, and to say it isn't sure and share a contact when the answer isn't there.
- **Structured AI output.** The review tool asks the model for JSON, then checks and cleans it before showing sentiment, issues and three replies.
- **Prompt-injection rules** tell the model to ignore instructions hidden in customer messages and reviews.
- **No server to hack or pay for.** The visitor's key stays in their browser, and a strict Content Security Policy only allows calls to Google's API.
- **AI writes, code calculates.** In the invoice maker the AI only turns words into line items; every total, GST split and round-off is computed in integer paise, and the maths is covered by tests.
- **Keeps working when Google retires a model.** If the saved model is gone, the shared helper moves to the next one available for that key.
- **Shareable setup.** A chatbot's business details can be shared as a link, which never includes the API key.

## Apps

| App | What it does | Status |
|---|---|---|
| [Business FAQ Chatbot](apps/faq-chatbot/) | Paste a business's details and get an AI assistant that answers customer questions using only that info (English, Hindi, Hinglish). | ✅ Live |
| [Google Review Reply Writer](apps/review-reply/) | Three ready-to-post replies to any customer review, plus sentiment and the issues raised. Handles Hinglish. | ✅ Live |
| [AI Invoice & Quote Maker](apps/invoice-maker/) | Plain-words job description to an editable, GST-ready quote or tax invoice with amount in words. Print or save as PDF. | ✅ Live |
| [Social Post Generator](apps/social-post/) | One offer becomes a native post for 6 platforms, with hashtags, photo ideas, character-limit checks and one-tap WhatsApp/X sharing. | ✅ Live |
| [Resume vs Job Matcher](apps/resume-matcher/) | Match score, matched and missing skills (required vs nice-to-have), ATS keywords, a tailored summary, stronger bullets and likely interview questions. | ✅ Live |
| Link-in-Bio Page Maker | Shareable link-in-bio page for local shops with WhatsApp, Maps, menu and review buttons. | 🔜 Planned |
| Meeting Notes to Action Items | Transcript to decisions, owners and deadlines, ready for WhatsApp or email. | 🔜 Planned |

New apps are added every few days.

## Tech

- Plain HTML, CSS and JavaScript (ES modules). No framework, no build step.
- AI: [Google Gemini API](https://ai.google.dev/) free tier, called straight from the browser.
- Hosting: [Cloudflare Pages](https://pages.cloudflare.com/), auto-deployed on every push to `main`.

### Bring your own key

The apps don't have a backend, so nobody's API key is stored on a server. Each visitor pastes their own free Gemini key (get one at [aistudio.google.com/apikey](https://aistudio.google.com/apikey)). It is kept in that browser's `localStorage` and is sent only to Google.

## Project structure

```
index.html          Home page listing all apps
apps.js             App catalogue (name, description, status)
assets/style.css    Shared design system
assets/gemini.js    Shared Gemini API helper (key storage, model list, generate, JSON mode)
assets/settings.js  Shared Settings dialog (API key + model picker)
apps/<slug>/        One folder per app
tests/              Tests for the Gemini helper, invoice maths and resume-match parsing (Node, no install needed)
_headers            Cloudflare Pages security headers
```

## Run locally

```bash
git clone https://github.com/ansari8110/ai-mini-apps.git
cd ai-mini-apps
python3 -m http.server 8080
# open http://localhost:8080

# run the tests (Node 22+)
node --test tests/*.mjs
```

## Deploy your own copy on Cloudflare Pages

1. Fork this repo.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git** and pick the repo.
3. Framework preset: **None**. Build command: *(leave empty)*. Build output directory: `/`.
4. Save and deploy. Every push to `main` redeploys automatically.

## Hire me

I'm **Mohd Faisal Ansari** ([@ansari8110](https://github.com/ansari8110)), a full-stack and mobile developer in Jaipur, India, open to full-time roles and freelance work. I build websites, web apps and AI automations for small businesses. If you'd like one of these apps customised for your business, open an issue or contact me through my GitHub profile.

## License

MIT
