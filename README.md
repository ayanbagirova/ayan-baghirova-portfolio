# Ayan Baghirova — Portfolio

React + TypeScript + Tailwind CSS v4 + React Router + Framer Motion + Lucide + EmailJS.

## Run

```bash
npm install
cp .env.example .env   # fill in your values
npm run dev
npm run build
```

## Make the contact form send real email (EmailJS)

1. Create a free account at https://www.emailjs.com and add an **Email Service** (Gmail, Outlook, ...).
2. Create an **Email Template** that uses these variables: `{{from_name}}`, `{{reply_to}}`, `{{subject}}`, `{{message}}`. Set "To email" to your address and "Reply-To" to `{{reply_to}}`.
3. Put the Service ID, Template ID and Public Key into `.env` (`VITE_EMAILJS_*`).
4. Set `VITE_CONTACT_EMAIL`, `VITE_LINKEDIN_URL`, `VITE_GITHUB_URL` in `.env` too.

Until the keys are set, the form validates but shows an error instead of pretending to send.
Never commit `.env` (it is git-ignored). Add the same variables in your host's dashboard when deploying.

## Edit content

- `src/data/projects.ts` — add/remove/edit projects (cards and detail pages are generated from it)
- `src/data/experience.ts`, `src/data/tools.ts`, `src/data/site.ts`
- Project previews live in `public/projects/` (currently generated placeholders — replace with real screenshots and update the `image` path)

Single-page-app hosting needs a rewrite of all routes to `index.html` (e.g. Netlify `_redirects`: `/* /index.html 200`).
