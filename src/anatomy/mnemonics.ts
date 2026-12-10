/**
 * Mnemonic bank. Every entry's facts were checked against the cited source (10 Dec 2026).
 * The rhyme or phrase is a memory hook, not a fact. Where a source gave a different popular phrase, the entry says so.
 * Lesson memory aids live in the lesson files and are not copied here.
 */
export type Mnemonic = {
  id: string;
  title: string;
  /** The hook to remember */
  hook: string;
  /** What it stands for, in order */
  unpack: string[];
  /** A fact worth pairing with the hook */
  note?: string;
  sources: { title: string; url: string }[];
};

const OPENSTAX_ARM = { title: 'OpenStax Anatomy and Physiology, section 11.5', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs' };
const WIKI = (title: string, slug: string) => ({ title: `Wikipedia, ${title}`, url: `https://en.wikipedia.org/wiki/${slug}` });

export const MNEMONICS: Mnemonic[] = [
  {
    id: 'rotator-cuff', title: 'Rotator cuff',
    hook: 'The cuff SITS on the shoulder',
    unpack: ['S: supraspinatus', 'I: infraspinatus', 'T: teres minor', 'S: subscapularis'],
    note: 'Four tendons make a circle around the shoulder joint',
    sources: [OPENSTAX_ARM],
  },
  {
    id: 'erector-spinae', title: 'Erector spinae, outside to inside',
    hook: 'I Love Spine',
    unpack: ['I: iliocostalis (most lateral)', 'L: longissimus (the middle column)', 'S: spinalis (most medial, nearest the spine)'],
    note: 'Other popular phrases for the same letters include "I Like Standing". Use whichever makes you grin',
    sources: [WIKI('Erector spinae muscles', 'Erector_spinae_muscles'), { title: 'Kenhub, Erector spinae muscles', url: 'https://www.kenhub.com/en/library/anatomy/erector-spinae-muscles' }],
  },
  {
    id: 'pes-anserinus', title: 'Pes anserinus, the goose\'s foot',
    hook: 'Say Grace before Tea',
    unpack: ['Say: sartorius', 'Grace: gracilis', 'Tea: semitendinosus'],
    note: 'Front to back, the three tendons join on the inner side of the top of the shin, about 5 cm below the knee joint line. Pes anserinus means goose\'s foot, from the spread of the tendons',
    sources: [WIKI('Pes anserinus (leg)', 'Pes_anserinus_(leg)')],
  },
  {
    id: 'pronators', title: 'The two pronators',
    hook: 'Quadratus is the square one down by the wrist',
    unpack: ['Pronator quadratus: square-shaped, deep, in the distal forearm near the wrist', 'Pronator teres: the other pronator, nearer the surface, and the main one that turns the hand palm-down'],
    sources: [WIKI('Pronator quadratus muscle', 'Pronator_quadratus_muscle'), OPENSTAX_ARM],
  },
  {
    id: 'trapezius', title: 'Trapezius, top to bottom',
    hook: 'Top lifts, middle hugs, bottom slides down',
    unpack: ['Upper fibres elevate the scapulae', 'Middle fibres retract the scapulae', 'Lower fibres depress the scapulae'],
    sources: [WIKI('Trapezius', 'Trapezius')],
  },
  {
    id: 'carpals', title: 'The eight carpal bones',
    hook: 'Some Lovers Try Positions That They Can\'t Handle',
    unpack: ['Proximal row, thumb side to little-finger side: Scaphoid, Lunate, Triquetral, Pisiform', 'Distal row, thumb side to little-finger side: Trapezium, Trapezoid, Capitate, Hamate'],
    note: 'The bones and rows are checked. The phrase is a classic and a rude one, so make up your own if it does not suit',
    sources: [WIKI('Carpal bones', 'Carpal_bones')],
  },
  {
    id: 'hamstrings', title: 'The hamstrings',
    hook: 'Three go over two joints, one only the knee',
    unpack: ['Semimembranosus: crosses hip and knee', 'Semitendinosus: crosses hip and knee', 'Biceps femoris long head: crosses hip and knee', 'Biceps femoris short head: crosses the knee only'],
    sources: [{ title: 'PubMed Central, hamstring muscle architecture review', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6188997' }],
  },
  {
    id: 'drama-llamas', title: 'Two-joint muscles, the Drama Llamas',
    hook: 'Two joints means twice the drama',
    unpack: ['Rectus femoris: hip and knee', 'Hamstrings, except the short head of biceps femoris: hip and knee', 'Biceps brachii: shoulder and elbow', 'Gastrocnemius: knee and ankle (it also crosses the subtalar joint)'],
    note: 'A muscle that crosses two joints can be stretched at both at once. The body map marks these muscles with dots',
    sources: [WIKI('Gastrocnemius muscle', 'Gastrocnemius_muscle'), { title: 'PubMed Central, hamstring muscle architecture review', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6188997' }, { title: 'OpenStax Anatomy and Physiology, section 11.5', url: OPENSTAX_ARM.url }],
  },
];
