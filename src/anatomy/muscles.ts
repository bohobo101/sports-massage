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
  /** Body group, so wrong answers come from the same area: 'upper arm' or 'thigh' */
  group: string;
  origin: string;
  insertion: string;
  action: string;
  /** Crosses two joints */
  biarticular: boolean;
  /** Joints crossed, in words */
  joints: string;
  /** Nerve supply, only where a source states it */
  innervation?: string;
  /** Plain place on the front of the body, for the tap-the-muscle card. Never names the muscle */
  region: string;
  /** Bony landmarks named in the origin and insertion, for the cloze and landmark cards */
  landmarks: { name: string; role: 'origin' | 'insertion' }[];
  /** A short story with one clear answer: the muscle itself */
  vignette: { story: string; why: string };
  sources: { title: string; url: string }[];
  reviewed: boolean;
};

export type MuscleShape = { id: string; key: string; side: Side; view: View; d: string };

const OPENSTAX_ARM = { title: 'OpenStax Anatomy and Physiology, section 11.5', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs' };
const STATPEARLS_THIGH = { title: 'StatPearls, Anatomy, Bony Pelvis and Lower Limb: Anterior Thigh Muscles', url: 'https://www.statpearls.com/articlelibrary/viewarticle/32250/' };
const RADIOPAEDIA_BICEPS = { title: 'Radiopaedia, Biceps brachii', url: 'https://radiopaedia.org/articles/biceps-brachii' };
const OPENSTAX_LEG = { title: 'OpenStax Anatomy and Physiology 2e, section 11.6', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs' };

export const MUSCLES: Record<string, MuscleFacts> = {
  'biceps-brachii': {
    key: 'biceps-brachii', name: 'biceps brachii',
    origin: 'Long head: supraglenoid tubercle of the scapula. Short head: coracoid process of the scapula',
    insertion: 'Radial tuberosity and the bicipital aponeurosis',
    action: 'Flexes the elbow and supinates the forearm; helps flex the shoulder',
    biarticular: true, joints: 'shoulder and elbow', innervation: 'musculocutaneous nerve',
    group: 'upper arm',
    region: 'the front of the upper arm',
    landmarks: [
      { name: 'supraglenoid tubercle', role: 'origin' }, { name: 'coracoid process', role: 'origin' },
      { name: 'radial tuberosity', role: 'insertion' },
    ],
    vignette: {
      story: 'A climber feels pain at the front of the upper arm when turning a screwdriver palm-up against resistance. Which muscle both bends the elbow and turns the palm up?',
      why: 'Biceps brachii flexes the elbow and supinates the forearm, and it crosses the shoulder as well',
    },
    sources: [OPENSTAX_ARM, RADIOPAEDIA_BICEPS], reviewed: false,
  },
  'rectus-femoris': {
    key: 'rectus-femoris', name: 'rectus femoris',
    origin: 'Anterior inferior iliac spine and the ilium just above the acetabulum',
    insertion: 'Tibial tuberosity, through the quadriceps tendon, patella and patellar ligament',
    action: 'Extends the knee and flexes the hip',
    biarticular: true, joints: 'hip and knee', innervation: 'femoral nerve',
    group: 'thigh',
    region: 'the front of the thigh, down the middle',
    landmarks: [
      { name: 'anterior inferior iliac spine', role: 'origin' }, { name: 'tibial tuberosity', role: 'insertion' },
    ],
    vignette: {
      story: 'A sprinter pulls up with pain at the front of the thigh after a hard kick-through. Which quadriceps muscle crosses the hip as well as the knee, so it is stretched at both joints at once?',
      why: 'Rectus femoris crosses the hip as well as the knee. It flexes the hip and extends the knee',
    },
    sources: [OPENSTAX_LEG, STATPEARLS_THIGH], reviewed: false,
  },
  'vastus-lateralis': {
    key: 'vastus-lateralis', name: 'vastus lateralis',
    origin: 'Greater trochanter and the lateral lip of the linea aspera of the femur',
    insertion: 'Tibial tuberosity, through the quadriceps tendon, patella and patellar ligament',
    action: 'Extends the knee',
    biarticular: false, joints: 'knee', innervation: 'femoral nerve',
    group: 'thigh',
    region: 'the front of the thigh, on the outer side',
    landmarks: [
      { name: 'greater trochanter', role: 'origin' }, { name: 'tibial tuberosity', role: 'insertion' },
    ],
    vignette: {
      story: 'A cyclist has an ache along the outer thigh on a long climb. Which muscle is the largest of the four quadriceps, starts at the greater trochanter and crosses only the knee?',
      why: 'Vastus lateralis is the largest of the four quadriceps muscles. It starts at the greater trochanter and extends the knee',
    },
    sources: [OPENSTAX_LEG, STATPEARLS_THIGH], reviewed: false,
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
  { id: 'biceps-brachii-right', key: 'biceps-brachii', side: 'right', view: 'anterior', d: 'M175 300 C160 320 150 360 152 400 C160 420 180 420 192 404 C198 370 200 330 192 300 Z' },
  { id: 'biceps-brachii-left', key: 'biceps-brachii', side: 'left', view: 'anterior', d: 'M465 300 C480 320 490 360 488 400 C480 420 460 420 448 404 C442 370 440 330 448 300 Z' },
  { id: 'rectus-femoris-right', key: 'rectus-femoris', side: 'right', view: 'anterior', d: 'M262 500 C272 560 282 640 290 740 L305 740 C300 640 292 560 282 500 Z' },
  { id: 'rectus-femoris-left', key: 'rectus-femoris', side: 'left', view: 'anterior', d: 'M378 500 C368 560 358 640 350 740 L335 740 C340 640 348 560 358 500 Z' },
  { id: 'vastus-lateralis-right', key: 'vastus-lateralis', side: 'right', view: 'anterior', d: 'M240 500 C222 560 218 640 224 720 L256 740 C250 650 252 570 262 500 Z' },
  { id: 'vastus-lateralis-left', key: 'vastus-lateralis', side: 'left', view: 'anterior', d: 'M400 500 C418 560 422 640 416 720 L384 740 C390 650 388 570 378 500 Z' },
];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Screen-reader name for a shape, e.g. 'Left biceps brachii, anterior view' */
export function shapeLabel(shape: MuscleShape, opts: { biarticular?: boolean } = {}): string {
  const m = MUSCLES[shape.key];
  let label = `${cap(shape.side)} ${m.name}, ${shape.view} view`;
  if (opts.biarticular && m.biarticular) label += `, ${biarticularTag}`;
  return label;
}

/** The proper term always comes first; the playful nickname always follows it. */
export const biarticularTag = 'biarticular (attention-seeker)';

/** The words read aloud on tap: the same facts the panel shows. */
export function speechFor(shape: MuscleShape, opts: { biarticular?: boolean } = {}): string {
  const m = MUSCLES[shape.key];
  const parts = [shapeLabel(shape, opts), `Origin: ${m.origin}`, `Insertion: ${m.insertion}`, `Action: ${m.action}`];
  if (opts.biarticular && m.biarticular) parts.push(`Crosses the ${m.joints}`);
  return parts.join('. ') + '.';
}
