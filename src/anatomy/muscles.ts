/**
 * Sample muscle records for the settings preview. Not lesson content.
 * Facts have sources but are NOT yet checked by B3x's teacher (reviewed: false), so the screen says so.
 * The diagram, the screen-reader label and the read-aloud text all come from these records,
 * so sighted and blind learners always get the same facts.
 */
export type Side = 'left' | 'right';
export type View = 'anterior' | 'posterior';

export type MuscleFacts = {
  key: string;
  name: string;
  origin: string;
  insertion: string;
  action: string;
  /** Crosses two joints */
  biarticular: boolean;
  /** Joints crossed, in words */
  joints: string;
  sources: { title: string; url: string }[];
  reviewed: boolean;
};

export type MuscleShape = { id: string; key: string; side: Side; view: View; d: string };

const OPENSTAX_ARM = { title: 'OpenStax Anatomy and Physiology, section 11.5', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs' };
const OPENSTAX_LEG = { title: 'OpenStax Anatomy and Physiology 2e, section 11.6', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs' };

export const MUSCLES: Record<string, MuscleFacts> = {
  'biceps-brachii': {
    key: 'biceps-brachii', name: 'biceps brachii',
    origin: 'Long head: supraglenoid tubercle of the scapula. Short head: coracoid process of the scapula',
    insertion: 'Radial tuberosity and the bicipital aponeurosis',
    action: 'Flexes the elbow and supinates the forearm; helps flex the shoulder',
    biarticular: true, joints: 'shoulder and elbow', sources: [OPENSTAX_ARM], reviewed: false,
  },
  'rectus-femoris': {
    key: 'rectus-femoris', name: 'rectus femoris',
    origin: 'Anterior inferior iliac spine and the ilium just above the acetabulum',
    insertion: 'Tibial tuberosity, through the quadriceps tendon, patella and patellar ligament',
    action: 'Extends the knee and flexes the hip',
    biarticular: true, joints: 'hip and knee', sources: [OPENSTAX_LEG], reviewed: false,
  },
  'vastus-lateralis': {
    key: 'vastus-lateralis', name: 'vastus lateralis',
    origin: 'Greater trochanter and the lateral lip of the linea aspera of the femur',
    insertion: 'Tibial tuberosity, through the quadriceps tendon, patella and patellar ligament',
    action: 'Extends the knee',
    biarticular: false, joints: 'knee', sources: [OPENSTAX_LEG], reviewed: false,
  },
};

/** Why biarticular muscles matter in sports massage. Source given; awaiting the teacher's check. */
export const BIARTICULAR_NOTE = {
  text: 'Crosses two joints, so it can be stretched at both joints at once. Muscles like this are among the ones most often strained',
  source: { title: 'Garrett WE (1990) Muscle strain injuries: clinical and basic aspects. Medicine and Science in Sports and Exercise 22(4)', url: 'https://pubmed.ncbi.nlm.nih.gov/2205779/' },
  reviewed: false,
};

/** Simplified shapes for the preview diagram (anterior view, so the figure's left is on the viewer's right). */
export const SHAPES: MuscleShape[] = [
  { id: 'biceps-brachii-right', key: 'biceps-brachii', side: 'right', view: 'anterior', d: 'M62 118 C50 140 48 172 56 196 C64 200 74 198 80 192 C84 168 82 140 76 118 Z' },
  { id: 'biceps-brachii-left', key: 'biceps-brachii', side: 'left', view: 'anterior', d: 'M238 118 C250 140 252 172 244 196 C236 200 226 198 220 192 C216 168 218 140 224 118 Z' },
  { id: 'rectus-femoris-right', key: 'rectus-femoris', side: 'right', view: 'anterior', d: 'M120 262 C112 290 112 330 118 362 L134 362 C140 330 140 290 134 262 Z' },
  { id: 'rectus-femoris-left', key: 'rectus-femoris', side: 'left', view: 'anterior', d: 'M180 262 C188 290 188 330 182 362 L166 362 C160 330 160 290 166 262 Z' },
  { id: 'vastus-lateralis-right', key: 'vastus-lateralis', side: 'right', view: 'anterior', d: 'M110 270 C98 296 98 336 108 366 L116 364 C110 330 110 296 118 268 Z' },
  { id: 'vastus-lateralis-left', key: 'vastus-lateralis', side: 'left', view: 'anterior', d: 'M190 270 C202 296 202 336 192 366 L184 364 C190 330 190 296 182 268 Z' },
];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Screen-reader name for a shape, e.g. 'Left biceps brachii, anterior view' */
export function shapeLabel(shape: MuscleShape, opts: { biarticular?: boolean; dramaQueens?: boolean } = {}): string {
  const m = MUSCLES[shape.key];
  let label = `${cap(shape.side)} ${m.name}, ${shape.view} view`;
  if (opts.biarticular && m.biarticular) label += `, ${biarticularTag(opts.dramaQueens)}`;
  return label;
}

export const biarticularTag = (dramaQueens = false): string => (dramaQueens ? 'biarticular (attention-seeker)' : 'biarticular');

/** The words read aloud on tap: the same facts the panel shows. */
export function speechFor(shape: MuscleShape, opts: { biarticular?: boolean; dramaQueens?: boolean } = {}): string {
  const m = MUSCLES[shape.key];
  const parts = [shapeLabel(shape, opts), `Origin: ${m.origin}`, `Insertion: ${m.insertion}`, `Action: ${m.action}`];
  if (opts.biarticular && m.biarticular) parts.push(`Crosses the ${m.joints}`);
  return parts.join('. ') + '.';
}
