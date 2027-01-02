# Common gotchas (src/lessons/gotchas.ts)

'Watch out' boxes inside lessons, and the `/mix-ups` page. Wording is a suggestion for B3x to approve. Facts checked by Claude on 2 Jan 2027; the teacher has **not** checked them.

Each one repeats a point its lesson already makes and cites, so the lesson's sources apply. Extra checks:
- Origin and reverse action: https://openstax.org/books/anatomy-and-physiology/pages/11-1-interactions-of-skeletal-muscles-their-fascicle-arrangement-and-their-lever-systems and https://anatomy.app/article/36/383
- Strain and sprain: https://www.nhs.uk/conditions/sprains-and-strains/
- SCM: https://www.kenhub.com/en/library/anatomy/sternocleidomastoid-muscle

## Translating them later
They sit apart from the module files, so the French, Spanish and German work is untouched and they show in English (marked `lang="en"`). To translate, add `gotchas.fr.ts` (and `es`, `de`) with the same `sectionId`s and pick by language in `gotchaFor`.
