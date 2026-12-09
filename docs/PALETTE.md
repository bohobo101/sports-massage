# Chinoiserie Clinical palette: contrast check

Checked 8 Dec 2026 with the WCAG 2.x relative-luminance formula. AAA text needs 7:1. axe-core (wcag2aaa tags) also runs on every page in `e2e/a11y.spec.ts`.

| Pair | Claimed | Measured | AAA text |
|------|---------|----------|----------|
| Deep Cobalt #0A2A5E on Glaze Cream #FDFBF7 | 14.2 | 13.49 | Pass |
| Midnight Blue #1D4E89 on Glaze Cream | 8.6 | 8.12 | Pass |
| Deep Cobalt on Parchment #EAE3D2 | 11.5 | 10.90 | Pass |
| Oxblood #8B1A1A on Glaze Cream | 8.5 | 8.99 | Pass |
| Deep Teal #005F73 on Glaze Cream | 7.8 | 7.04 | Pass (only just) |
| Antique Ochre #5C4500 on Glaze Cream | 9.1 | 8.81 | Pass |
| Celadon #2E4A27 on Glaze Cream | 9.6 | 9.56 | Pass |
| Warm Umber #4A453E on Glaze Cream | 9.0 | 9.19 | Pass |
| Midnight Blue on Parchment | not given | 6.56 | **Fail** |
| Deep Teal on Parchment | not given | 5.69 | **Fail** |
| Deep Teal on warm low-glare #FAF0DC | not given | 6.44 | **Fail** |
| Midnight Blue on warm low-glare | not given | 7.42 | Pass |
| White on Midnight Blue (buttons) | not given | 8.39 | Pass |
| Plum #6B2D5C on Glaze Cream (secondary, state text and icons) | 9.43 | 9.43 | Pass |
| Plum on Parchment | 7.62 | 7.62 | Pass |
| Cream on Plum (couch icon disc) | 9.43 | 9.43 | Pass |
| Deep Cobalt on Saffron #F2C14E (tertiary, term highlight) | 8.31 | 8.31 | Pass |
| Saffron on Glaze Cream (fill only, not text) | 1.62 | 1.62 | Not text: fill only, never a sole indicator |
| Plum progress fill on Parchment track | 7.62 | 7.62 | Pass (non-text needs 3:1) |

How the app avoids the fails
- Links on parchment (footer) use Deep Cobalt (`--link-on-panel`)
- Tissue colours are used for lines and swatches only; their legend text is always Deep Cobalt
- Secondary and tertiary colours are for states only: term highlight (saffron), progress fill (plum), lesson type discs (saffron for memory aid, plum for couch). Saffron is never used as text on cream.
- Several claimed ratios were a little high, so the measured figures above replace them
