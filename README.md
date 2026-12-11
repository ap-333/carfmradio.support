# Car FM Radio Support (carfmradio.support)

Next.js (App Router) + TypeScript + Tailwind v4 + Lucide.

    npm install
    cp .env.example .env.local   # fill in real values
    npm run dev                  # http://localhost:3000
    npm run build && npm start

## Before launch (owner checklist)
1. **Commercial relationship** – set every `NEXT_PUBLIC_*` provider/relationship variable in `.env.local`. Unset fields display "stated to you on the phone and confirmed in writing before you pay". Do not publish claiming authorization you cannot document.
2. **Packages and prices** – add real packages to `packages` in `lib/config.ts` (empty by default; none are invented).
3. **Contact form** – GitHub Pages is static, so set `NEXT_PUBLIC_CONTACT_ENDPOINT` (repo variable `CONTACT_ENDPOINT`) to a form/CRM endpoint that accepts JSON. Without it the form is replaced by a call prompt. On a Node host, restore `server-optional/contact-route.ts` to `app/api/contact/route.ts` and build with `STATIC_EXPORT=0`.
4. **Legal pages** – completed drafts are published at /privacy-policy, /terms-and-conditions and /advertiser-disclosure. They state only practices that are true of the site as built. Have counsel review them, set `CALLS_RECORDED`/`RECEIVES_COMMISSION` and the provider variables so the text matches reality, and update `lastReviewed` in `lib/config.ts` when they change.
5. **Analytics** – set `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID`, `NEXT_PUBLIC_GOOGLE_ADS_FORM_LABEL`. Tags load only after consent. Phone-link taps are GA4 intent events only; measure real/qualified calls via carrier or call-tracking data and import those into Ads.
6. **Imagery** – hero and card art are original inline SVG. Replace with licensed photography (put files in `public/images`, use `next/image`) if desired.
7. Add a rate limit at the edge/WAF in addition to the in-memory one in `app/api/contact/route.ts`.

All business facts live in `lib/config.ts`.
