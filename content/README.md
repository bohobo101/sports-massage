# Translated lesson text

Lesson text is written in English in `src/lessons/module-NN.ts`. Translators never edit those files.

Each language has one file per module, for example `content/es/module-01.json`. Every file starts as an empty list (`"lessons": []`), so the app shows English until a lesson is translated.

## How a translation file works

Add a lesson to `lessons` with its English `id` and only the text fields you translate. Anything left out shows English.

```json
{
  "lessons": [
    {
      "id": "m1-l1-anatomical-position",
      "title": "…",
      "sections": [ { "id": "m1-l1-what", "heading": "…", "paragraphs": ["…"] } ],
      "questions": [ { "id": "…", "prompt": "…", "options": ["…"], "explanation": "…" } ]
    }
  ]
}
```

- Match sections, questions and variants by `id`. Match options and paragraphs by position, so keep the same number and order.
- Never translate or change: `id`, `module`, `code`, `minutes`, `reviewed`, `sources`, `answer`. The answer index stays the same.
- Use the terms in `content/glossary.csv` for anatomy words. Add a new term to the glossary before using it.
- An empty string counts as missing and shows English.

## Status

`node scripts/translation-check.mjs` lists, per language, which screens and modules still show English.

## Glossary

`content/glossary.csv` lists the bold terms from the English lessons, with the modules each one appears in. The `es`, `fr` and `de` columns are blank: translators fill them in, with a source in `notes`. The list is not trimmed yet. Drop any phrase that is not a term before translating it.
