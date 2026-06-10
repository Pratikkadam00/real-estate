# Veloriq Test Suite

This folder contains end-to-end test cases for the production website.

## Coverage

- Home hero render and live concierge animation
- Aligned live-data metric row
- Services bento grid visibility
- Case-study archive CTA responsiveness
- Top navigation resets every new page to the top
- WhatsApp `_blank` behavior so localhost is not replaced by `wa.me`
- Disabled floating side widgets and theme toggle
- Demo booking form submit and success toast
- Lead API local-preview submission
- Desktop and mobile route overflow checks
- Mobile navigation CTA bounds

## Run

```bash
npm run test:e2e
```

If Playwright browsers are missing:

```bash
npx playwright install chromium
```

## Environment

Copy `.env.example` to `.env.local` and set:

- `LEAD_WEBHOOK_URL`: optional webhook destination for production leads
- `LEAD_WEBHOOK_SECRET`: optional bearer token sent to that webhook
- `NEXT_PUBLIC_SITE_URL`: public site URL

If `LEAD_WEBHOOK_URL` is empty, `/api/lead` runs in local-preview mode and still returns success for testing.
