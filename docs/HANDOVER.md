# Handover: Sports Massage Anatomy

Start a fresh chat with: "Read CLAUDE.md and docs/HANDOVER.md, then carry on."

## State of main
- Lessons for all 21 modules (56 lessons) in `src/lessons/`, each with cited sources and `reviewed: true` (checked by Claude, not yet by the teacher). Teacher copies in `content/lessons/`
- Pages: home, lessons and lesson pages, review queue (spaced repetition in `src/lessons/srs.ts`), muscle cards, mnemonic bank, settings, account (sign-in, sign-out, delete account), feedback, privacy, 404
- Install button and 'Update now' banner, service worker (version stamped on every build), manifest, icons and install screenshots
- Slim cookie bar with cello wording; GA4 loads only after "Yep, fine with me"; footer with Ko-fi line and "Change cookie settings"
- Sign-in: Google, email and password (10 characters minimum), email link. Apple not used
- Settings page (`/settings`): dyslexia-friendly text (Atkinson Hyperlegible, off) and read muscle facts aloud are the only switches (both off by default). Stripes or dots on highlights, biarticular marking and the 'attention-seeker' nickname are always on (no longer settings). Saved per device in `src/settings.ts`; old saved values for removed settings are ignored.
- Chinoiserie Clinical palette as CSS tokens in `src/app.css`; contrast results in docs/PALETTE.md
- Body map preview (`src/anatomy/`): 3 sample muscles, facts sourced but `reviewed: false` until the teacher checks them
- Checks: typecheck, unit tests, build, axe-core WCAG 2.2 AAA at 390px and 1280px (signed-out and pretend signed-in)

## Next
1. B3x: Firebase, DNS, GA4 and GitHub secrets (docs/SETUP.md)
2. B3x: check the privacy page wording (Claude's draft) and the icon
3. B3x: on a phone, check sign-in, delete account and the install prompt on Android and iOS
4. Claude: guest progress merged into the account on sign-in, and "Report this fact". Neither is in the code yet (checked 15 Dec)

## Open items
- Lesson content: no lesson has the teacher's check yet. Progress is logged in `content/PROGRESS.md`
- Sample muscle facts (`src/anatomy/`, 5 facts still `reviewed: false`) and the biarticular strain note need the teacher's check
- Icons regenerated in Deep Cobalt; the yellow smile line on the icon is unchanged
- Privacy page is a draft until B3x checks it
- Delete account removes `users/{uid}`. When progress is stored in sub-collections, delete those too in `src/auth.tsx`

## Gotchas
- After a deploy, hard refresh (Cmd+Shift+R). A stale service worker is the first suspect when "it doesn't work".
- Pasted Terminal commands can land twice on one line: Ctrl+C, `clear`, type it by hand, Enter once.
- The accessibility test builds into `dist-e2e` with pretend sign-in (`VITE_E2E_FAKE_AUTH=1`). Never set that in a real deploy.
