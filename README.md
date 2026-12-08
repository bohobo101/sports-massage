# After Dark Designs PWA kit

The single source of truth for every After Dark Designs PWA (cello, shrunken, mauritiancreole, sports-massage).

- `PLAYBOOK.md`: every rule and decision, in setup order. Read this first.
- `CLAUDE.md`: what Claude Code must follow in any app built from this kit.
- `templates/`: files to copy into a new app (Firebase, deploy workflow, service worker, manifest, env example, Firestore rules).
- `components/` and `lib/`: shared React + TypeScript pieces (cookie bar, analytics, Ko-fi rules and cards, footer, feedback form, password field, update banner, text helper).
- `assets/becks.jpg`: the photo of Becks used on every Ko-fi card.
- `tests/`: unit tests for the shared rules. Run `npm ci && npm test && npm run typecheck`.

## Starting a new app
Click **Use this template** on GitHub, or copy `templates/` into a new repo, then follow PLAYBOOK section 3.

## Updating an existing app
Open the app in Claude Code and say: "Update from the kit (bohobo101/add-pwa-kit)". Copy, don't import: each app keeps its own copy of a component, adapted to its styles.
