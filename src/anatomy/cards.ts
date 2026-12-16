/**
 * Six muscle card types, generated from the muscle records in muscles.ts (one fact per card):
 * 1 tap the muscle, 2 name the highlighted muscle (image occlusion), 3 cloze (origin and nerve),
 * 4 action to muscle, 5 landmark to muscle, 6 clinical vignette.
 * Every card is multiple choice with one right answer, so each can be graded Good or Again for FSRS.
 * Pure functions, so they can be tested without the page.
 */
import { MUSCLES, SHAPES, type MuscleFacts } from './muscles';

export type CardKind = 'tap' | 'occlusion' | 'cloze' | 'action' | 'landmark' | 'vignette';

export type MuscleCard = {
  /** Starts with `muscle:` so it never clashes with a lesson question id */
  id: string;
  kind: CardKind;
  muscleKey: string;
  prompt: string;
  /** For a tap card these are the region names of the tappable shapes */
  options: string[];
  /** Index of the right option */
  answer: number;
  explanation: string;
  /** Shape ids lit up on the figure (occlusion cards) */
  highlight?: string[];
  sources: { title: string; url: string }[];
};

export const KIND_LABEL: Record<CardKind, string> = {
  tap: 'Tap the muscle',
  occlusion: 'Name the muscle',
  cloze: 'Fill the gap',
  action: 'Which muscle does this',
  landmark: 'Which muscle starts or ends here',
  vignette: 'Case story',
};

/** Real nerves and landmarks used only as wrong answers. Each is filtered out when it is also right for the muscle. */
const NERVE_DECOYS = ['femoral nerve', 'musculocutaneous nerve', 'radial nerve', 'sciatic nerve'];

/** Real muscles and bony landmarks from the same body group, so wrong answers look plausible (never from an unrelated area). */
const GROUP_MUSCLE_DECOYS: Record<string, string[]> = {
  'upper arm': ['brachialis', 'coracobrachialis', 'triceps brachii'],
  thigh: ['sartorius', 'gracilis', 'semitendinosus'],
};
const GROUP_LANDMARK_DECOYS: Record<string, string[]> = {
  'upper arm': ['olecranon', 'greater tubercle of the humerus', 'lateral epicondyle'],
  thigh: ['ischial tuberosity', 'anterior superior iliac spine', 'lateral condyle of the femur'],
};

export const isMuscleCardId = (id: string): boolean => id.startsWith('muscle:');

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

/** Puts the right answer at a position that depends on the card id, so it is steady but not always first. */
function arrange(id: string, right: string, wrong: string[]): { options: string[]; answer: number } {
  const options = [...wrong.slice(0, 3)];
  const at = hash(id) % (options.length + 1);
  options.splice(at, 0, right);
  return { options, answer: at };
}

const sentence = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const nameOf = (m: MuscleFacts) => sentence(m.name);
const others = (m: MuscleFacts, all: MuscleFacts[]) => all.filter((o) => o.key !== m.key);
const mentions = (m: MuscleFacts, text: string) => `${m.origin} ${m.insertion}`.toLowerCase().includes(text.toLowerCase());
const unique = (xs: string[]) => [...new Set(xs)];

/** Wrong muscle names: the same body group first (other records, then real decoys). Never the whole of another area. */
const groupMuscleNames = (m: MuscleFacts, pool: MuscleFacts[]) =>
  unique([...pool.filter((o) => o.group === m.group).map((o) => o.name), ...(GROUP_MUSCLE_DECOYS[m.group] ?? [])])
    .filter((n) => n !== m.name);

export function buildCards(m: MuscleFacts, all: MuscleFacts[] = Object.values(MUSCLES)): MuscleCard[] {
  const cards: MuscleCard[] = [];
  const rest = others(m, all);
  const muscleNames = (pool: MuscleFacts[]) => groupMuscleNames(m, pool);

  // 1 Tap the muscle: the options are the region of each tappable shape
  const regions = unique(all.map((o) => o.region));
  const tapShape = SHAPES.some((s) => s.key === m.key);
  if (tapShape && regions.length > 1) {
    cards.push({
      id: `muscle:${m.key}:tap`, kind: 'tap', muscleKey: m.key,
      prompt: `Tap the ${m.name} on the figure`,
      options: regions, answer: regions.indexOf(m.region),
      explanation: `The ${m.name} is ${m.region}. ${sentence(m.action)}`,
      sources: m.sources,
    });
  }

  // 2 Image occlusion: the shape is lit up and the name is hidden
  const shapeIds = SHAPES.filter((s) => s.key === m.key).map((s) => s.id);
  if (shapeIds.length) {
    const id = `muscle:${m.key}:occlusion`;
    cards.push({
      id, kind: 'occlusion', muscleKey: m.key,
      prompt: 'Which muscle is lit up on the figure?',
      ...arrange(id, nameOf(m), muscleNames(rest).map(sentence)),
      explanation: `It is the ${m.name}, ${m.region}. ${sentence(m.action)}`,
      highlight: shapeIds, sources: m.sources,
    });
  }

  // 3 Cloze: the first origin landmark, and the nerve supply where a source states it
  const origin = m.landmarks.find((l) => l.role === 'origin');
  if (origin) {
    const id = `muscle:${m.key}:cloze-origin`;
    const wrong = unique([
      ...rest.filter((o) => o.group === m.group).flatMap((o) => o.landmarks.map((l) => l.name)),
      ...(GROUP_LANDMARK_DECOYS[m.group] ?? []),
    ]).filter((n) => !mentions(m, n));
    cards.push({
      id, kind: 'cloze', muscleKey: m.key,
      prompt: `The ${m.name} starts at the ______ (one of its origins)`,
      ...arrange(id, origin.name, wrong),
      explanation: `Origin of the ${m.name}: ${m.origin}`,
      sources: m.sources,
    });
  }
  if (m.innervation) {
    const id = `muscle:${m.key}:cloze-nerve`;
    const wrong = NERVE_DECOYS.filter((n) => n !== m.innervation);
    cards.push({
      id, kind: 'cloze', muscleKey: m.key,
      prompt: `The ${m.name} is supplied by the ______`,
      ...arrange(id, m.innervation, wrong),
      explanation: `The ${m.name} is supplied by the ${m.innervation}`,
      sources: m.sources,
    });
  }

  // 4 Action to muscle: skipped when another muscle's action also contains this one's words
  const clash = rest.some((o) => o.action.toLowerCase().includes(m.action.toLowerCase()));
  if (!clash) {
    const id = `muscle:${m.key}:action`;
    const wrong = muscleNames(rest.filter((o) => !o.action.toLowerCase().includes(m.action.toLowerCase()))).map(sentence);
    cards.push({
      id, kind: 'action', muscleKey: m.key,
      prompt: `Which muscle does this? ${sentence(m.action)}`,
      ...arrange(id, nameOf(m), wrong),
      explanation: `${nameOf(m)}: ${m.action.toLowerCase()}`,
      sources: m.sources,
    });
  }

  // 5 Landmark to muscle: only for a landmark that no other muscle here uses, so there is one right answer
  const taken = new Set(rest.flatMap((o) => o.landmarks.map((l) => l.name)));
  for (const lm of m.landmarks.filter((l) => !taken.has(l.name))) {
    const id = `muscle:${m.key}:landmark-${lm.name.replace(/\s+/g, '-')}`;
    cards.push({
      id, kind: 'landmark', muscleKey: m.key,
      prompt: `Which muscle has its ${lm.role} at the ${lm.name}?`,
      ...arrange(id, nameOf(m), muscleNames(rest).map(sentence)),
      explanation: `${nameOf(m)}. ${lm.role === 'origin' ? 'Origin' : 'Insertion'}: ${lm.role === 'origin' ? m.origin : m.insertion}`,
      sources: m.sources,
    });
  }

  // 6 Clinical vignette
  {
    const id = `muscle:${m.key}:vignette`;
    cards.push({
      id, kind: 'vignette', muscleKey: m.key,
      prompt: m.vignette.story,
      ...arrange(id, nameOf(m), muscleNames(rest).map(sentence)),
      explanation: m.vignette.why,
      sources: m.sources,
    });
  }
  return cards;
}

export function allMuscleCards(): MuscleCard[] {
  const all = Object.values(MUSCLES);
  return all.flatMap((m) => buildCards(m, all));
}

/**
 * Picks up to `size` cards from an ordered pool (due cards first) so that:
 * no two cards in a row share a muscle (unless only one muscle is left),
 * each muscle and each question type is spread across the set.
 * Pure, so it can be tested without the page.
 */
export function mixSession(pool: MuscleCard[], size: number): MuscleCard[] {
  const left = [...pool];
  const out: MuscleCard[] = [];
  const kindCount = new Map<CardKind, number>();
  const muscleCount = new Map<string, number>();
  while (out.length < size && left.length > 0) {
    const last = out[out.length - 1];
    const otherMuscleExists = left.some((c) => !last || c.muscleKey !== last.muscleKey);
    let best = -1;
    let bestScore = Infinity;
    left.forEach((c, i) => {
      if (last && otherMuscleExists && c.muscleKey === last.muscleKey) return;
      // Lower is better: least used kind and muscle so far; pool order breaks ties (due cards first)
      const score = (kindCount.get(c.kind) ?? 0) * 2 + (muscleCount.get(c.muscleKey) ?? 0) * 2 + i / (pool.length + 1);
      if (score < bestScore) { bestScore = score; best = i; }
    });
    const [picked] = left.splice(best, 1);
    out.push(picked);
    kindCount.set(picked.kind, (kindCount.get(picked.kind) ?? 0) + 1);
    muscleCount.set(picked.muscleKey, (muscleCount.get(picked.muscleKey) ?? 0) + 1);
  }
  return out;
}

export const muscleCardById = (id: string): MuscleCard | undefined => allMuscleCards().find((c) => c.id === id);
