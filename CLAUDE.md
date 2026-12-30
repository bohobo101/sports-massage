# Rules for any After Dark Designs PWA

This app: Sports Massage Anatomy (sports-massage.afterdarkdesigns.co.uk). App code in `src/`; kit pieces in `components/` and `lib/`. Status in `docs/HANDOVER.md`. Anatomy facts need sources and B3x's teacher's check before they go live.

Read `PLAYBOOK.md` (in this repo or the kit, bohobo101/add-pwa-kit) before any work. It wins over habit. Where an app's own CLAUDE.md differs, the app's file wins for that app only.

## Working with B3x
- Usage-limited plan: brief replies, batch work, suggest a fresh chat when context is long. Use the lowest suitable model.
- Every question has quick-reply buttons. Say what B3x needs to do in one short list, or "nothing yet".
- Manual steps in beginner terms: what and why in one line, numbered steps with one action each, exact button and menu names, what success looks like.
- One branch and one draft PR per change. Merge only on "merge". Never publish or deploy without asking. Never force-push.
- UK English (OUP style), no em dashes, no closing full stop on words and short phrases.
- In replies, say "B3x" and "Claude" instead of "I" and "you", so it is always clear who does what.

## Non-negotiables
- WCAG 2.2 AAA, checked with axe-core via Playwright.
- No streaks, nudges, reminders, push notifications or guilt wording, ever.
- Analytics is Cloudflare Web Analytics (cookieless, no banner). Ko-fi follows `lib/kofi.ts` rules and is web only (never in an Android build).
- Never invent facts; flag unverified content and cite sources.
- Never commit secrets, `.env.local` or the admin email.

## Read the PWA playbook first

Before changing anything in this app, read `PLAYBOOK.md` in the private repo [bohobo101/add-pwa-kit](https://github.com/bohobo101/add-pwa-kit/blob/main/PLAYBOOK.md).

- The playbook wins over existing app code. If this app differs from it, follow the playbook and say so in the pull request.
- Every pull request that changes the UI includes phone and desktop screenshots.
- B3x writes all app copy. Ask B3x for wording; do not invent it.
- UK English, no em dashes.
- One branch and one draft pull request per change. Merge only when B3x says "merge". Never publish or deploy without asking.


- `src/kit-shared/` is copied from the kit (Ko-fi pieces). Never edit it here: change it in `bohobo101/add-pwa-kit`, then run the kit's `scripts/sync.mjs` (PLAYBOOK section 7.10). This app's Ko-fi colours are the `--kofi-*` tokens in its own CSS.
