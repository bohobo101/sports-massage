# Sports Massage Anatomy

A free, no-ads PWA for learning the anatomy and physiology behind sports massage. Built by Becks (After Dark Designs) from the PWA kit. Live address (once set up): https://sports-massage.afterdarkdesigns.co.uk

- `PLAYBOOK.md` and `CLAUDE.md`: the rules. Read these first.
- `docs/SETUP.md`: beginner steps for Firebase, DNS, GA4 and GitHub secrets.
- `docs/HANDOVER.md`: where things are up to.
- `src/`: the app (Vite, React, TypeScript). `components/`, `lib/`: kit pieces the app uses. `templates/`: kit originals.

## Commands
- `npm ci` then `npm run dev`: run it locally for testing
- `npm run typecheck`, `npm test`, `npm run build`
- `npm run test:a11y`: axe-core WCAG 2.2 AAA check in Chrome via Playwright (set `CHROME_PATH` to use an installed Chrome)
- `npm run icons`: redraw the icons from `public/favicon.svg`

Deploys run from GitHub Actions (`.github/workflows/deploy.yml`): a 7-day preview link on pull requests, live on merge to `main`. Copy `.env.example` to `.env.local` for local runs.
