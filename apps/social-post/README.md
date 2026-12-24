# Social Post Generator

Write an offer or update once and get a post written natively for each platform.

**Live:** https://ai-mini-apps.pages.dev/apps/social-post/

## Features

- **Six platforms:** Instagram, Facebook, WhatsApp Status, Google Business Profile, LinkedIn and X. Each post follows that platform's style, not the same caption resized.
- **Limit checks:** a live character counter per post turns red if it goes over the platform's limit (for example 280 on X).
- **Smart hashtags:** the right number per platform (5-10 on Instagram, none on WhatsApp or Google Business), cleaned and de-spaced.
- **Photo idea** for every post that the owner can shoot on a phone, plus a "best time to post" tip.
- Goal (offer, launch, announcement, festival, engagement), tone, language (English, Hinglish, Hindi), emoji and hashtag toggles, and a call to action.
- Edit any post in place, copy it, or share straight to WhatsApp or X.
- Never invents prices, dates or discounts; uses only the facts you give it.
- Business details and favourite platforms are remembered in the browser.
- Three ready samples: New Year offer, product launch, gym membership.

## How it works

- `app.js` builds one prompt with per-platform rules and limits, calls Gemini in JSON mode, then validates every post, re-applies the hashtag rules and drops anything for platforms you didn't select.
- All output is rendered with `textContent`. Share buttons use the official `wa.me` and `x.com/intent/post` links, so nothing is posted without the user.

## Use it for a client

Most small businesses post rarely because writing captions takes time. Offer a monthly "social media content" package: you use this to draft a week of posts in minutes, then add the client's photos and schedule them.
