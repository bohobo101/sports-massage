# PWA Playbook

Single source of truth for every After Dark Designs PWA. Harvested on 8 December 2026 from cello (Vite, React, JS), shrunken-head-pdf (Vite, React, TS) and MauritianCreole (Next.js static export, TS, Tailwind v4).

Tags: **[KIT]** reuse in every app. **[APP]** belongs to one app only. **[PICK]** the apps disagree, so a default is proposed. **[?]** open question, see the end.

## 0. How Claude works with B3x (every app) [KIT]
- Usage-limited plan: concise replies, batch work, say when a fresh chat would save tokens.
- Use the lowest model that can do the job: Haiku for small edits, Sonnet for most building, Opus only when stuck.
- Ask questions with quick-reply buttons. Say what B3x needs to do in one short list, or say "nothing yet".
- Explain every manual step in beginner terms: what we are doing, why, then numbered steps with one action each, using the exact button and menu names. Mac steps must be very simple. Say what success looks like.
- Check before making a document unless a file was asked for. Documents: Garamond 12pt, double-spaced, numbered pages.
- One branch and one draft PR per change. Merge only when told "merge". Never publish or deploy without asking.
- Copy: UK English, no em dashes, no padding.
- In replies, say "B3x" and "Claude" instead of "I" and "you", so it is always clear who does what.

## 1. Hosting and deployment [KIT]
- Host on Firebase Hosting (free Spark plan). Nothing is hosted locally; a local run is for testing only.
- Deploy from GitHub Actions (cello's `deploy.yml` is the model): build on every push and PR; deploy live on push to `main`; temporary preview link (7 days) on PRs. Deploy step is skipped with a notice until the secret and variables exist.
- Repo secret: `FIREBASE_SERVICE_ACCOUNT`. Repo variables: `FIREBASE_PROJECT_ID`, the four `*_FIREBASE_*` values, GA ID, Ko-fi URL, contact email. These identifiers are public, but keep `.env.local` out of git and give each app a `.env.example`.
- `firebase.json`: SPA rewrite to `index.html`; `Cache-Control: no-cache` on `/sw.js`, `/` and every `.html` page (so new deploys show straight away); a year's `immutable` cache on hashed JS, CSS and fonts. Static sites need `cleanUrls` (or `trailingSlash`) or pages 404.
- Manual `firebase deploy` is a local fallback only (a deploy script must ask for `y` first). Shrunken and cello already deploy from Actions; Mauritian Creole still deploys live by hand (Actions only makes a preview).
- Pull requests are created as drafts; the workflow posts the preview link.

## 2. Domain and DNS [KIT]
1. Firebase console > Hosting > Add custom domain: `<app>.afterdarkdesigns.co.uk`.
2. Copy the DNS records Firebase shows into the registrar's DNS page (registrar is IONOS: Domains > DNS). Wait for the SSL certificate (can take hours).
3. Add the domain under Authentication > Settings > Authorised domains, or sign-in fails.
4. If Google sign-in is used, also add it to the OAuth client's authorised JavaScript origins and any API key website restrictions (shrunken `HOSTING.md`).
5. Changes can take a few minutes to start working.

## 3. New app setup order [KIT]
1. Repo from the kit template. 2. Firebase project: enable Hosting, Authentication (Google + email/password; Apple deliberately not used), Firestore in europe-west2, publish `firestore.rules`. 3. Domain and DNS (section 2). 4. GA4 property, keep Google signals off. 5. Repo secret and variables (section 1). 6. Manifest, icons (192, 512, maskable, apple-touch), screenshots. 7. Service worker. 8. Components: cookie banner, feedback, Ko-fi, footer, privacy page. 9. axe-core AAA check, Lighthouse, install test on Android and iOS. 10. Add `CLAUDE.md` pointing at this playbook.

## 4. Analytics and cookie banner [KIT]
- GA4 loads only after consent. Consent Mode v2: ads storage, user data and personalisation denied; Google signals off; no automatic page_view (send it manually on route change).
- Events used by cello worth standardising: `page_view`, `login`, `sign_up`, `install_prompt`, `app_installed`, `feedback_sent`, `donate_prompt_view`, `donate_prompt_dismiss`, plus `kofi_click` with a `placement` parameter.
- `trackEvent` does nothing unless consent was given.
- Banner [KIT]: slim fixed bar (compact, does not block the page), with equally prominent buttons, a privacy link, and the choice stored in localStorage.
- Cello wording (the one B3x chose; corrected 8 Dec, earlier text was wrongly the shrunken/afterdarkdesigns bar's): title "Help make <App> better". Body "Your progress is saved either way. Can we also count which lessons get used, so we can improve the tricky ones? No adverts, ever. Read the privacy notice". Buttons "Yep, fine with me" and "No thanks". Confirmed 8 Dec; shorten to fit the slim bar, keeping the benefit and "No adverts, ever".
- After choosing, announce to screen readers: "You've accepted analytics cookies. You can change this in the footer." (or rejected). Footer has a "Change cookie settings" button that clears the choice and shows the bar again.
- Privacy page in every app (`/privacy`), linked from footer and banner. Contact email comes from `VITE_CONTACT_EMAIL`.

## 5. Ko-fi [KIT]
- Page: ko-fi.com/afterdarkdesigns; links carry `?ref=<placement>` so Ko-fi shows where the click came from. Every link opens in a new tab (section 7).
- Persistent passive links: footer ("Free, no ads, made by Becks · ☕ Buy me a cuppa") and account settings page (if the app has one). Always visible.
- Timed ask (inline card, never a pop-up, never steals focus): trigger = one completed action; at most once per session; at least 14 days between asks; max 5 shows ever; silent for 60 days after a Ko-fi click; no more prompts if the user has donated. Never show during a task, a quiz, sign-in or while the cookie banner is showing.
- Wording: footer "Free, no ads, made by Becks · ☕ Buy me a cuppa" [KIT]. Card button "Treat me to a cup of tea" [KIT]. Dismiss "I can't afford it right now" [KIT]. Use cello's emoji style (☕ marked `aria-hidden`).
- Use the same photo of Becks across all apps in the Ko-fi section [KIT].
- Local storage only; nothing sent anywhere.

## 6. Feedback form [KIT]
- Two kinds: "Something to fix" and "Something nice". Optional screenshots (mauritian: up to three, compressed). Message limit 2,000 characters.
- Visible labels, error summary that takes focus, "Enter your feedback" style messages (GOV.UK).
- Stored in Firestore. Sign-in required (decided 8 Dec, to stop bot spam). Guests see the intro and "Please sign in to send a message, so I know who to thank or reply to" with a Sign in button. The sender's uid is attached and enforced by `firestore.rules`; replies show in the app (mauritian pattern).
- Tone [KIT]: "This app is built and maintained by one little human bean. If you spot a bug, tell me all about it and I'll do my best to squish it. And if you have something nice to say, I love a compliment too." Shrunken instead links to GitHub issues [APP: open source].

## 7. Links, footer and icons
- Links that open a new tab [KIT]: `target="_blank" rel="noopener"`, plus visually hidden text " (opens in a new tab)" (cello, mauritian); shrunken shows it as visible text. Default: hidden text for icon-style links, visible text for plain text links.
- Footer [KIT]: one quiet line "Free, no ads, made by Becks · Buy me a cuppa", then Privacy link, contact. iOS "add to home screen" hint in the footer. Terms/Rules of use page [APP: Shrunken only, AGPL requirement].
- Icons [KIT]: decorative spots (Ko-fi, support) use emoji marked `aria-hidden` (☕ 😔). Functional UI icons (navigation, actions) use Material icons generated into a local file (tree-shaken, no network request). Never convey meaning by icon or colour alone; pair with words.
- 44px minimum targets, yellow GOV.UK focus (#ffdd00 with dark underline), skip link, focus h1 on route change.

## 8. Account, login and settings [KIT]
- Sign-in: Google, email and password, and email link (mauritian); not Apple. Friendly error messages ("Email address or password is incorrect").
- Guest first: progress saved in the browser, merged into the account on sign-in. Sync with Firestore.
- Account page: who you are signed in as, sign out, delete account [KIT — all apps with sign-in]. Delete flow: clear warning, type "delete" to confirm, fresh identity check (GDPR right to erasure). Follow mauritian's `DeleteAccount` pattern. Cello needs this added.
- Settings are global, kept per device, with sensible defaults in one place.
- Admin identified by Google email only inside `firestore.rules`; never commit the real address. [APP: mauritian only]

## 9. PWA and service worker [KIT]
- Manifest with maskable icon, shortcuts, screenshots. Service worker caches shell and built assets; bump the version string on every change (mauritian generates it with a script). "Install app" button, "Update now" banner when a new version waits.
- Offline-first where the app allows.

## 10. Typography, spacing and look
- Spacing: 8px grid, 70ch maximum line length, 12px radius cards [KIT].
- Contrast: WCAG 2.2 AAA, 7:1 text; test with axe-core via Playwright [KIT].
- Typography [KIT]: Source Sans 3 (body), Georgia (headings, bold). Good small-screen readability, strong Latin coverage, quality feel without fuss. Montserrat is available as an [APP] override where the brand calls for it.
- Colour palette, ornaments and tone of each app are [APP] (cello: blue-and-white chinoiserie; mauritian: off-black with pastel fills; shrunken: its own).

## 11. Lessons log
| Date | App | What broke | Fix |
|------|-----|-----------|-----|
| 2026 | all | Sign-in fails on a new domain | Add it to Authorised domains (and OAuth origins) |
| 2026 | cello | Stale app after a deploy | `Cache-Control: no-cache` on `/sw.js`, bump `VERSION` |
| 2026 | cello | Headless audio tests | Playwright needs the proxy setting; wait out the count-in |

## 12. Decisions log (settled 2026-12-08)
1. Ko-fi timing: merged default (after one completed action; once per session; 14+ days apart; max 5 shows; 60 days silence after click; stop if donated). Wording and emoji from cello. Same Becks photo across all apps.
2. Typography: Source Sans 3 (body) + Georgia (headings, bold).
3. Cookie banner: slim fixed bar with cello's friendly wording ("Help make <App> better... Yep, fine with me / No thanks"). Confirmed 8 Dec.
4. Icons: emoji (`aria-hidden`) for decorative; Material icons (local file) for functional UI.
5. Feedback: sign-in required, to stop spam (revised 8 Dec; was optional email).
6. Deploy from GitHub Actions in every app (shrunken and cello already do; Mauritian Creole still to move its live deploy).
7. Terms pages: Shrunken only (AGPL).
8. Delete account: all apps with sign-in (follow mauritian's pattern).
9. Instruction style: locked in section 0 (what + why, numbered steps, exact button names, success state).
10. Sports-massage Ko-fi/branding: same as other apps (personal learning app by Becks).

## 13. Password and sign-in field rules (from afterdarkdesigns.co.uk) [KIT]
Source: the portfolio password gate in `scripts/encrypt-portfolio.mjs` and its styles.
- Visible label "Password" above the field, never placeholder-only.
- Password managers: real `<form>`, a hidden read-only username field (`autocomplete="username"`), and `autocomplete="current-password"` on the password field (`new-password` when creating one). This lets the browser save and fill it.
- Show or hide: the gate shows the password by default (`type="text"`) with a "Hide password" checkbox, and re-hides it on submit. The checkbox is 24px with a 44px row. Decided: shown by default with a "Hide password" toggle, in every app.
- Typing aids off: `autocapitalize="off"`, `autocorrect="off"`, `spellcheck="false"`. Trim spaces before checking.
- Minimum length: 10 characters for app accounts (decided; enforce in the form, as Firebase only requires 6). The portfolio gate password stays at 12.
- While checking: disable the button, show "Checking password, please wait." in a status region (`aria-live`).
- Wrong password: "That password is not right. Please check it and try again." in an error region with a left accent border, `aria-invalid="true"` on the field, focus returned to the field. Say what is wrong and what to do, without blaming.
- Targets: 48px high fields and buttons; focus ring 3px in the accent colour.
- Forgotten password link on every sign-in form (cello: "I've forgotten my password").
- Never store or log the password; secrets live in repo secrets (`PORTFOLIO_PASSWORD`), never in the repo.

## 14. Other site rules worth sharing (from afterdarkdesigns.co.uk) [KIT]
- One shared `analytics.js` (consent bar, GA4 only after Accept, choice saved in `localStorage` key `analytics-choice`); each page loads it with `data-id`.
- Privacy page structure: who we are, what we collect, cookies and analytics, hosting, how long we keep things, we do not sell your information, your rights (with ICO link), changes, "Last updated" date. Use as the template for every app's `/privacy`.
- `lang="en-GB"`, canonical URL, favicon, `apple-touch-icon`, og image, `robots.txt`.
- Skip link, visible 3px focus outline, 48px buttons.

11. Password field: shown by default with a "Hide password" toggle (decided). Minimum length for app accounts: 10 characters (decided).

## 15. Rules found on the second sweep (8 Dec) [KIT unless marked]
Content and copy
- OUP British English: Oxford -ize spelling, serial comma, single quotation marks, curly apostrophes, "per cent" in running text. GOV.UK plain English, sentence case, front-load key words, low reading age, no jargon, no em dashes.
- Never reword the same control in different places. Consistent labels everywhere.
- Never invent facts. Flag unverified content in data (`reviewed: false`) and in an OPEN-ITEMS doc; show a small "Sources" link; credit photos with licence (Wikimedia CC BY / BY-SA). Important for an anatomy app.
- No closing full stop on single words and short phrases (labels, buttons, card text) in every app (decided 8 Dec). Full sentences keep it; question and exclamation marks stay. Strip at display time with a `plain()` helper (mauritian `src/lib/text.ts`).

Layout and interaction
- Uncluttered screens: one clear task and one primary action per screen, one `h1`, back link on deeper pages, unique page titles.
- Quick defaults and "jump back in": one tap starts the common action; options sit behind a fold ("Change what or how", GOV.UK Details pattern); remember the last choice on the device. Never make the user choose before doing.
- Credits and small print kept unobtrusive. Plain black and white native `<dialog>` for dull utility pop-ups and confirmations.
- MobileFold: secondary content open on wide screens, folded on phones behind a 44px toggle.
- Dismissible notices remember "hidden" per device.
- Status updates in `role="status"` / `aria-live` regions; toasts have a close button.
- Toggle buttons (e.g. save heart) keep a constant label and carry state in `aria-pressed`.
- A button can never sit inside a link.
- PWA wording: "A new version of <App> is ready. Update now"; "Install app" button; iOS add-to-home-screen hint.
- No streaks, nudges, reminders, push notifications or guilt wording, ever, in any app (decided 8 Dec). Show calm progress counts instead. Do not add the notifications permission. Cello's streak to be replaced with a plain count.

Learning apps (cello, mauritian, sports-massage)
- Pass mark 80%, never inflate scores. Answers show tick or cross plus words, never colour alone; feedback reveals the full answer; round summary names the mistake pattern; end-of-round choices.
- Never test anything not already taught (scaffolding). Mastery tracked with spaced repetition (cello SRS plan, mauritian Leitner boxes).
- Recommended order, nothing locked; a gentle inset when the user skips ahead.

Data and security
- Firestore rules: deny by default, owner-only `users/{uid}`, shape and size checks, feedback is create-only with a whitelist of keys.
- Admin identified only in `firestore.rules` with a placeholder; never commit the real email. After any rules change, B3x copies the file, swaps the placeholder and publishes it in the console (give beginner steps).
- Privacy-first: process on the device where possible (shrunken never uploads files).

Testing and quality
- CI gate: typecheck, tests, build on every PR. Never force-push.
- axe-core with wcag2a/aa/aaa, wcag21a/aa, wcag22aa and best-practice tags, at 390px and a wide screen, including modal, fold and signed-in states. Manual: keyboard-only run, 200% and 400% zoom without sideways scroll, reduced motion, forced colours, screen-reader names for icon-only controls, AAA focus appearance.
- Cloud sessions cannot sign in: ask B3x to check signed-in screens on their phone. Send screenshots of UI changes.

Deploying and helping B3x
- After a deploy: hard refresh (Cmd+Shift+R). A stale service worker is the first suspect when "it doesn't work".
- Local deploy script asks for `y` before publishing.
- Terminal gotcha: pasted commands can land twice on one line. Fix: Ctrl+C, `clear`, type the command by hand, Enter once. A new Terminal window needs `cd` into the project first.
- Handover: keep `CLAUDE.md` plus `docs/HANDOVER.md` current; start new chats with "Read CLAUDE.md and docs/HANDOVER.md, then carry on."
- Copy mauritian's `bp` skill (`.claude/skills/bp/SKILL.md`) into the kit. It never asks the browser extension to type passwords or secrets.

Android and stores
- Capacitor wrapper is optional per app. Google Play needs public `/privacy/` and `/delete-account/` pages and a closed test (12 to 20 testers for 14 days).
- Ko-fi is web only, never inside the Android app (store payment rules).

## 16. Second-sweep decisions (8 Dec)
12. Password minimum length: 10 characters.
13. Cookie wording: cello's friendly version, shortened for the slim bar.
14. Streaks, nudges and notifications: banned in every app.
15. No full stops on words and short phrases: every app.
16. No greyed-out buttons anywhere, including delete account.

## 17. Rules found on the third sweep (every file and commit message, 8 Dec) [KIT unless marked]
Buttons and actions (GOV.UK, from shrunken)
- One big primary button per screen; Cancel, Reset, Clear and Preview are links, not buttons. Each table row has at most one bordered button.
- Pop-ups: the main action is large and on top, Cancel underneath.
- No greyed-out buttons anywhere (decided 8 Dec, GOV.UK): hide a button until it can be used, or let it run and explain what is missing. Ignore double taps while busy instead of disabling.
- Warn before doing the same thing twice by accident; never overwrite a person's file or make duplicates.
- Celebrate real achievements (shrunken's "Hooray" banner for space saved, cello's milestone cards).

Words
- Plain language a 9-year-old can follow. One term for one thing, used everywhere (shrunken: always "compression level"). Sentence-case labels. Progress labels must be unambiguous, with status in words.
- Errors in plain words, always followed by the error code in brackets so it can be looked up (`lib/errors.ts`). Never blame the person.
- Voice [APP wording, KIT principle]: encouragement in Becks's own voice, warm, cheeky and British ("Well done, you!", "clever little sausage", "Oopsie"). Praise only follows a real pass or right answer; a miss gets kindness, never a softened score. No "so close" unless it really was (within 20 points). Lines picked by a seed so they never flicker.
- Alt text for real images is approved by B3x before it goes live.

Text and layout
- Minimum text size: 14pt in shrunken, 16px for facts in mauritian; never smaller than 16px body. Larger, darker text over pale and small.
- Underline every text link and link-style button, with room below the underline.
- Declutter: hide empty sections until they have content, never show the same navigation twice, merge duplicate stats, fold long pages into tap-to-open sections.
- Neighbouring cards never share the same colour or picture. Inclusive imagery: varied skin tones, mostly women.
- Wide screens: a photo fills the sides, the app sits on a solid panel, about 1,100px maximum column.
- Header is a banner landmark; on-off switches show their state in words, label on the left.
- Mobile menu button on content sites; external links that open a new tab can carry a visible external-link icon (afterdarkdesigns "Try" buttons).
- Dyslexia-friendly: generous line height and letter spacing, light but not thin type (afterdarkdesigns).

Learning apps
- Save and resume the exact lesson position; show "In progress" percentage, held at 99% until truly done.
- Let learners file away or mark "I already know this" so items stop coming up; long-break refresher; fade hints and markings as items are learnt (cello SRS plan).
- On a fail, the first button is Revise. Revision starts in one tap with a sensible length and can be extended.
- Wrong-answer review (Relearn): show the full card, the rule behind it, then a way to redo.
- "Report this fact" on every content card, sent through the feedback form (mauritian "Report this word"). Essential for anatomy.
- Prompt guests to create an account to keep their progress, once and gently. Show cloud sync status in settings.
- Locked or later items show a dimmed preview, never a blank.

Technical
- Heavy work runs in a Web Worker so the page never freezes.
- Permissions (microphone, files): when blocked, explain and offer a route to turn it on; notices never rely on colour.
- Service worker never reloads by itself, checks for a new version when the app is reopened, and never caches Firebase's `/__/` auth pages (template updated).
- A second tap on Install must not throw an error.
- Role checks in the app only hide links; `firestore.rules` is what enforces them. Best-effort writes (profiles, analytics) never block the learner.
- Privacy pages written by Claude are drafts until B3x checks them.

## 18. Per-app gap list against the kit (8 Dec)
Cello Positions
- Replace the streak with a plain progress count (decision 14).
- Feedback: open with optional email to sign-in required (decision 5).
- Add delete account (decision 8).
- Password: minimum 6 to 10; shown by default with Hide password (decision 11).
- Cookie banner: in-page card at the top to the slim bottom bar; keep its wording (decisions 3 and 13).
- Ko-fi: add max 5 shows, 60-day silence (was 90), "I've already donated"; drop the A/B labels for the kit wording; add Becks photo (decision 1).
- firebase.json: add no-cache on `/` and `.html`.
- Apply the no-full-stop rule (decision 15).

Shrunken Head PDF
- Cookie bar: plain "Accept Google Analytics cookies?" to cello's friendly wording.
- Ko-fi: "after 3rd then every 5th save" to the kit rules; add the "Free, no ads, made by Becks · Buy me a cuppa" footer line and Becks photo; button wording to kit wording.
- Typography: system fonts to Source Sans 3 + Georgia (decision 2).
- Feedback: GitHub issues link stays (open source) [APP]; consider adding the kit form too.
- Sign-in is Google only, for Drive, with no stored data: delete account not needed, sign out is enough. [Check with B3x if data is ever stored.]

Learn Mauritian Creole
- Cookie bar wording to cello's (decision 13).
- Ko-fi: "3 lessons or second visit day, max 3" to kit rules; "Not now" to "I can't afford it right now", add "I've already donated" and Becks photo.
- Password: minimum 8 to 10; hidden by default to shown with Hide password.
- Delete flow: make the Delete button always active; pressed too early it shows "Type delete to confirm" (decision 16).
- Live deploy is manual (`deploy.sh`); move it to Actions like cello.
- Typography: keeps Montserrat light as a brand override [APP], unless B3x wants Source Sans 3 + Georgia.

afterdarkdesigns.co.uk (portfolio site, not a PWA)
- Source of the shared `analytics.js` and the password rules. Its bar uses the plain GA wording; optional to switch to cello's.

Sports massage (new)
- Start from the kit. Needs: anatomy content with sources and "Report this fact", spaced repetition, the kit components, subdomain sports-massage.afterdarkdesigns.co.uk.

## 19. Quiz rules for learning apps [KIT]
Approved by B3x on 16 Dec 2026. First written after sports massage quizzes showed the same muscle card after card.
- Mix the session. Spread cards across topics (muscles, regions, nerves, landmarks) and question types. Never let one topic fill a set.
- No repeats in a row. Two cards in a row never share the same topic, unless only one topic is left. Due cards still come first.
- Sensible wrong answers. Take them from the same area as the right answer (same body group or topic). Never mix in items from an unrelated area. A wrong answer must never be right too. Skip a question if two answers fit.
- Vary the question type. Use a mix such as name, fill the gap, which one does this, story. Keep the same question type from repeating back to back.
- Check every fact. Each question cites a source, and each source supports the exact claim. Mark unchecked facts `reviewed: false` until B3x's teacher has checked them.
- Wording. Short, plain sentences. Name the thing being asked about in the prompt only where the question needs it. Never give the answer away in the prompt. Copy is approved by B3x before it ships.
- Feedback. Show the right answer, a tick or cross with words, and the reason in one or two sentences.
- Tests. Each app has tests that fail when two cards in a row share a topic, or a wrong answer comes from an unrelated area.

## 20. Validation and verification rules for lesson content [KIT]
Run these before any lesson change is marked ready. A failure blocks the pull request until it is fixed or listed for B3x in the PR description.
- Links. Every source URL in `src/lessons` and `content/lessons` is opened and confirmed before the lesson is written, and again by `tests/source-links.test.ts`. A 404, 410 or missing host fails the test. 401, 403, 429, 5xx and timeouts are listed as "to confirm by hand" and checked in a real browser, because many sites block automated clients.
- Fact sources. Each lesson cites at least one source, every source is https, and no source is listed twice. Each source supports the exact claim it sits under. A lesson is `reviewed: true` only after B3x's teacher has checked it. Never set `reviewed: true` to make a test pass.
- Quiz answers. Each question has 2 to 4 options, no two options are the same, the answer index is in range, and each question has an explanation. No wrong answer is also right. In a lesson with three or more questions, the right answers must not all sit in one position.
- Wording. No em dashes in lesson text. No closing full stop on a word or short phrase. UK English.
- Accessibility. Lesson pages pass axe-core with Playwright (WCAG 2.2 AAA) at phone and desktop widths. Every picture has a text description.
- Record. The pull request lists which rules ran, the counts, and every failure with its file and lesson code.
