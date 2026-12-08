/**
 * House rule (PLAYBOOK section 15): no closing full stop on single words and short phrases.
 * Full sentences keep theirs. Question and exclamation marks always stay.
 * A "short phrase" here is a single sentence with no internal full stop and at most `maxWords` words.
 */
export function plain(text: string, maxWords = 8): string {
  const t = text.trim();
  if (!t.endsWith('.') || t.endsWith('...') || t.endsWith('…')) return t;
  const body = t.slice(0, -1);
  if (/[.!?]\s/.test(body)) return t; // more than one sentence
  if (body.split(/\s+/).length > maxWords) return t;
  return body;
}
