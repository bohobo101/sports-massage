// Prints a module's lessons as Markdown, so the teacher can read and check them outside the app.
// Usage: node scripts/lesson-md.mjs src/lessons/module-01.ts MODULE_1_LESSONS > out.md
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const [file, exportName] = process.argv.slice(2);
const js = ts.transpileModule(readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const mod = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));
const letters = 'ABCDEFG';
const out = [];

for (const l of mod[exportName]) {
  out.push(`## Lesson ${l.code}: ${l.title} (about ${l.minutes} minutes)`, '');
  for (const s of l.sections) {
    out.push(`### ${s.heading}`, '', ...s.paragraphs.flatMap((p) => [p, '']));
    if (s.picture) out.push(`**Picture this.** ${s.picture}`, '');
    if (s.memoryAid) out.push(`**Memory aid: ${s.memoryAid.title}.** ${s.memoryAid.text}`, '');
    if (s.movements) out.push(`**Functional movements.** Everyday: ${s.movements.everyday} Yoga: ${s.movements.yoga}`, '');
    if (s.onTheCouch) out.push(`**On the couch.** ${s.onTheCouch}`, '');
    out.push(`**Simpler version (shown on "I don't understand").** ${s.simpler}`, '');
  }
  out.push(`### Knowledge check ${l.code}`, '');
  l.questions.forEach((q, i) => {
    out.push(`${i + 1}. ${q.prompt}`, '');
    q.options.forEach((o, j) => out.push(`   - ${letters[j]}. ${o}${j === q.answer ? ' (right answer)' : ''}`));
    out.push('', `   Why: ${q.explanation}`, '');
  });
  out.push(`Sources: ${l.sources.map((s) => `[${s.title}](${s.url})`).join('; ')}`, '');
}
process.stdout.write(out.join('\n'));
