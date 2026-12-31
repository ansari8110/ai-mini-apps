# Resume vs Job Matcher

Paste a resume and a job post and see how well they match before you apply.

**Live:** https://ai-mini-apps.pages.dev/apps/resume-matcher/

## Features

- **Match score** (0-100) with a plain verdict, plus a **skill coverage** figure calculated in code from the skill lists as a cross-check (required skills count double).
- **Matched skills** and **missing skills**, with missing ones split into *required* (red) and *nice to have* (yellow).
- **ATS keywords to add**, taken from the job post, with a reminder to add only what's true.
- **Tailored summary** for this role, written only from facts in the resume.
- **Stronger bullet points**: weak lines rewritten with action verbs. Unknown numbers become `[add number]` instead of being made up.
- **Likely interview questions** based on the candidate's gaps.
- Paste text or upload a `.txt` file. Two samples included (frontend developer and a fresher data analyst).
- Privacy: the resume is sent only to Google's Gemini API with the visitor's own key and isn't stored anywhere.

## How it works

- `app.js` sends both texts to Gemini in JSON mode with strict honesty rules.
- `match.js` validates and clamps every field, computes coverage and the score band. It has no DOM code, so it is covered by `tests/resume-matcher.test.mjs`.
- Everything is rendered with `textContent`.

## Use it for a client

Placement cells, coaching institutes and small recruitment agencies can offer this to students and candidates. A branded version could add PDF upload, a saved history of applications, and a cover letter generator.
