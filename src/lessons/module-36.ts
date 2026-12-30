import type { Lesson } from './types';

/**
 * Module 36: Module 36: Face muscles, muscle shapes and what tissue feels like. Fills Level 3 workbook gaps. Facts checked by Claude against the sources below on 30 Dec 2026.
 * Written in our own words. Facts checked by Claude against the sources listed in each lesson on 30 Dec 2026.
 */
const FACE = { title: 'OpenStax Anatomy and Physiology, 11.3 Axial Muscles of the Head, Neck, and Back', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/11-3-axial-muscles-of-the-head-neck-and-back' };
const LPS = { title: 'Wikipedia, Levator palpebrae superioris muscle', url: 'https://en.wikipedia.org/wiki/Levator_palpebrae_superioris_muscle' };
const PROC = { title: 'Wikipedia, Procerus muscle', url: 'https://en.wikipedia.org/wiki/Procerus_muscle' };
const NAS = { title: 'Wikipedia, Nasalis muscle', url: 'https://en.wikipedia.org/wiki/Nasalis_muscle' };
const ZYG = { title: 'Wikipedia, Zygomaticus major muscle', url: 'https://en.wikipedia.org/wiki/Zygomaticus_major_muscle' };
const RIS = { title: 'Wikipedia, Risorius', url: 'https://en.wikipedia.org/wiki/Risorius' };
const DAO = { title: 'Wikipedia, Depressor anguli oris muscle', url: 'https://en.wikipedia.org/wiki/Depressor_anguli_oris_muscle' };
const DLI = { title: 'Wikipedia, Depressor labii inferioris muscle', url: 'https://en.wikipedia.org/wiki/Depressor_labii_inferioris_muscle' };
const LAO = { title: 'Wikipedia, Levator anguli oris', url: 'https://en.wikipedia.org/wiki/Levator_anguli_oris' };
const MENT = { title: 'Wikipedia, Mentalis', url: 'https://en.wikipedia.org/wiki/Mentalis' };
const PLAT = { title: 'Wikipedia, Platysma muscle', url: 'https://en.wikipedia.org/wiki/Platysma_muscle' };
const SHAPE = { title: 'OpenStax Anatomy and Physiology, 11.1 Fascicle arrangement', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/11-1-interactions-of-skeletal-muscles-their-fascicle-arrangement-and-their-lever-systems' };
const PROPS = { title: 'OpenStax Anatomy and Physiology, 10.1 Overview of Muscle Tissues', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/10-1-overview-of-muscle-tissues' };
const TONE = { title: 'OpenStax Anatomy and Physiology, 10.4 Nervous System Control of Muscle Tension', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/10-4-nervous-system-control-of-muscle-tension' };
const EXER = { title: 'OpenStax Anatomy and Physiology, 10.6 Exercise and Muscle Performance', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/10-6-exercise-and-muscle-performance' };
const REGEN = { title: 'OpenStax Anatomy and Physiology, 10.9 Regeneration of Muscle Tissue', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/10-9-development-and-regeneration-of-muscle-tissue' };
const ADH = { title: 'Wikipedia, Adhesion (medicine)', url: 'https://en.wikipedia.org/wiki/Adhesion_%28medicine%29' };
const PALPREV = { title: 'Reliability and validity of manual palpation in low back pain: systematic review, 2021 (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/34446040/' };
const OED = { title: 'NHS, Oedema', url: 'https://www.nhs.uk/conditions/oedema/' };
const GOUT = { title: 'NHS, Gout', url: 'https://www.nhs.uk/conditions/gout/' };
const SPRAIN = { title: 'NHS, Sprains and strains', url: 'https://www.nhs.uk/conditions/sprains-and-strains/' };

export const MODULE_36_LESSONS: Lesson[] = [
  {
    id: 'm36-l1-face-upper',
    module: 36,
    code: '36.1',
    title: 'Face muscles: scalp, eyes and nose',
    minutes: 15,
    reviewed: true,
    sources: [FACE, LPS, PROC, NAS],
    sections: [
      {
        id: 'm36-l1-expression',
        heading: 'Muscles that move skin, not bone',
        paragraphs: [
          'Most muscles pull on bone. The muscles of **facial expression** are different. They start on the skull and end in the skin, so when they shorten, your face moves.',
          'That is why a client’s face tells you so much. A frown or a wince on the couch is a row of small muscles pulling on skin.',
        ],
        picture: 'A theatre curtain. Pull the cord and the cloth moves, while the wall behind stays still.',
        memoryAid: { title: 'Skull to skin', text: 'Face muscles start on the skull and finish in the skin. Body muscles go bone to bone.' },
        onTheCouch: 'Watch the client’s face when they lie on their back. A tightened brow can tell you the pressure is too much before they say so.',
        simpler: 'Face muscles are fixed to the skull at one end and to skin at the other. When they pull, the skin moves and makes an expression.',
      },
      {
        id: 'm36-l1-upper-map',
        heading: 'From scalp to nose',
        paragraphs: [
          '**Occipitofrontalis** has two bellies: **frontalis** on the forehead and **occipitalis** at the back of the head. There is no muscle over the top, only a broad flat tendon joining them. It moves the scalp and lifts the eyebrows.',
          '**Orbicularis oculi** is a ring around each eye and closes it. **Levator palpebrae superioris** does the opposite and lifts the upper eyelid.',
          '**Corrugator supercilii** draws the eyebrows into a frown. **Procerus** sits between the eyebrows and pulls their inner ends down, wrinkling the top of the nose. **Nasalis** covers the nose: it squeezes the bridge and can flare the nostrils.',
        ],
        picture: 'A hat with a strap over the crown: a pad at the front, a pad at the back, and a flat strap between them.',
        memoryAid: { title: 'Front lifts, corrugator corrugates', text: 'Frontalis lifts the brows in surprise. Corrugator crinkles them like corrugated cardboard.' },
        onTheCouch: 'In a scalp massage you are sliding the skin and that flat tendon over the skull. Go slowly, and use your finger pads.',
        simpler: 'The forehead muscle lifts your eyebrows. A ring round each eye shuts it. Small muscles between the brows make you frown.',
      },
    ],
    questions: [
      {
        id: 'm36-q1-1',
        prompt: 'What makes facial expression muscles different from most other muscles?',
        options: ['They are controlled by the heart', 'They insert into skin, so they move the face', 'They have no nerve supply', 'They attach only to the teeth'],
        answer: 1,
        explanation: 'They start on the skull and finish in the skin, so shortening them moves skin. They still have a nerve supply, like every skeletal muscle.',
      },
      {
        id: 'm36-q1-2',
        prompt: 'What joins frontalis to occipitalis over the top of the head?',
        options: ['A third muscle belly', 'The trapezius', 'A joint capsule', 'A broad flat tendon'],
        answer: 3,
        explanation: 'The two bellies are linked by a flat tendon called the epicranial aponeurosis. People often guess a muscle, but there is none on the crown. Trapezius ends at the back of the skull.',
      },
      {
        id: 'm36-q1-3',
        prompt: 'Which muscle closes the eye?',
        options: ['Orbicularis oculi', 'Levator palpebrae superioris', 'Orbicularis oris', 'Frontalis'],
        answer: 0,
        explanation: 'Orbicularis oculi is the ring round the eye. Orbicularis oris is the ring round the mouth, and levator palpebrae superioris lifts the eyelid. Think oculi, ocular.',
      },
      {
        id: 'm36-q1-4',
        prompt: 'A client’s eyebrows draw together into a frown while you work. Which muscle is mostly doing it?',
        options: ['Occipitalis', 'Nasalis', 'Corrugator supercilii', 'Masseter'],
        answer: 2,
        explanation: 'Corrugator supercilii draws the brows in and down. Occipitalis is at the back of the head, nasalis works the nose and masseter closes the jaw. A frown is your cue to ask about pressure.',
      },
    ],
  },
  {
    id: 'm36-l2-face-lower',
    module: 36,
    code: '36.2',
    title: 'Face muscles: smile, frown and chew',
    minutes: 15,
    reviewed: true,
    sources: [FACE, ZYG, RIS, DAO, DLI, LAO, MENT, PLAT],
    sections: [
      {
        id: 'm36-l2-mouth',
        heading: 'The muscles around the mouth',
        paragraphs: [
          '**Orbicularis oris** is the ring around the lips. It closes and puckers them.',
          'Muscles that lift: **zygomaticus** runs from the cheekbone to the corner of the mouth and pulls it up and back into a smile. **Levator anguli oris** lifts the corner, and **levator labii superioris** lifts the upper lip. **Risorius** pulls the corner out sideways in a grin.',
          'Muscles that lower: **depressor anguli oris**, which your workbook also calls triangularis, pulls the corner down. **Depressor labii inferioris** pulls the lower lip down.',
          '**Mentalis** at the chin pushes up the lower lip in a pout. **Buccinator** forms much of the cheek. It presses the cheek in, so you can whistle, blow and keep food between your teeth. **Platysma** is a thin sheet over the front of the neck. It pulls the mouth corners down and wrinkles the neck skin.',
        ],
        picture: 'A puppet’s mouth with strings: two up to the cheekbones, one out to each side, and two down to the chin.',
        memoryAid: { title: 'Levator lifts, depressor drops', text: 'The name tells you the job. Anguli is the corner (angle), labii is the lip.' },
        onTheCouch: 'In a face massage, small upward strokes from the corner of the mouth to the cheekbone follow zygomaticus.',
        simpler: 'Muscles from the cheekbone pull your mouth up to smile. Muscles from the chin pull it down. A ring round the lips closes them.',
      },
      {
        id: 'm36-l2-chewing',
        heading: 'The jaw muscles',
        paragraphs: [
          '**Masseter** is the main chewing muscle. It lifts the lower jaw (the **mandible**) to close the mouth.',
          '**Temporalis** fans over the temple and helps. It also pulls the jaw backwards. Put your fingers on your temples and clench, and you will feel it.',
          'Deeper in, the **pterygoid** muscles help too. The **medial pterygoid** helps to lift the jaw, and the **lateral pterygoid** helps to open it and slide it from side to side. You cannot rub them directly from outside.',
        ],
        picture: 'A sandwich press. Masseter and temporalis pull the lid shut.',
        memoryAid: { title: 'Masseter munches, temporalis is at the temple', text: 'Both close the jaw. The one at the temple also draws it back.' },
        onTheCouch: 'Gentle circles over masseter and temporalis can feel lovely for a client who clenches. Jaw locking, or pain that will not settle, is one for a dentist or GP.',
        simpler: 'The strong muscle at the angle of your jaw and the one on your temple both shut your mouth. Clench your teeth and feel them bulge.',
      },
    ],
    questions: [
      {
        id: 'm36-q2-1',
        prompt: 'Which muscle pulls the corner of the mouth up and back to make a smile?',
        options: ['Depressor anguli oris', 'Zygomaticus', 'Mentalis', 'Corrugator supercilii'],
        answer: 1,
        explanation: 'Zygomaticus runs from the cheekbone to the mouth corner. Depressor anguli oris does the reverse, mentalis pushes the lower lip up in a pout, and corrugator works the brows.',
      },
      {
        id: 'm36-q2-2',
        prompt: 'Which is the main muscle of chewing?',
        options: ['Buccinator', 'Platysma', 'Risorius', 'Masseter'],
        answer: 3,
        explanation: 'Masseter lifts the lower jaw. Buccinator is the tempting one: it helps by keeping food between the teeth, but it does not close the jaw.',
      },
      {
        id: 'm36-q2-3',
        prompt: 'You place your fingers on your temples and clench. What do you feel bulging?',
        options: ['Temporalis', 'Frontalis', 'Sternocleidomastoid', 'Orbicularis oculi'],
        answer: 0,
        explanation: 'Temporalis fans over the temple and helps close the jaw. Frontalis is higher on the forehead and sternocleidomastoid is in the neck.',
      },
      {
        id: 'm36-q2-4',
        prompt: 'What does the name levator labii superioris tell you?',
        options: ['It lowers the lower lip', 'It closes the eye', 'It lifts the upper lip', 'It opens the jaw'],
        answer: 2,
        explanation: 'Levator means lifter, labii means of the lip, and superioris means upper. Latin names often describe the job, so breaking them up saves a lot of learning.',
      },
    ],
  },
  {
    id: 'm36-l3-shapes',
    module: 36,
    code: '36.3',
    title: 'Muscle shapes, tone and repair',
    minutes: 20,
    reviewed: true,
    sources: [SHAPE, PROPS, TONE, EXER, REGEN],
    sections: [
      {
        id: 'm36-l3-fibre-shapes',
        heading: 'Why muscles come in different shapes',
        paragraphs: [
          'The way the fibre bundles lie decides how a muscle behaves.',
          '**Parallel** muscles have bundles running along their length. Some are flat straps, such as sartorius. Some have a fat middle and are called **fusiform**, such as biceps brachii.',
          '**Circular** muscles are rings that close an opening, such as the one around the mouth.',
          '**Convergent** muscles spread wide and meet at one point, such as pectoralis major.',
          '**Pennate** muscles look like a feather, with fibres joining the tendon at an angle. They cannot move the tendon as far, but they pack in more fibres, so they make more tension for their size. Deltoid has several feathers together, so it is called **multipennate**.',
        ],
        picture: 'A strap, a rugby ball, a doughnut, a hand fan and a feather, laid out on your couch.',
        memoryAid: { title: 'Penna means feather', text: 'Feather muscles are strong but do not move far. Long parallel ones move further.' },
        onTheCouch: 'Stroke along the fibres to follow them and across to work over them. That only works if you know which way they run, so picture the shape first.',
        simpler: 'Muscles come as straps, balls, rings, fans and feathers. Long ones move a joint further. Feather-shaped ones are strong for their size.',
      },
      {
        id: 'm36-l3-tone-and-size',
        heading: 'Tone, growth, wasting and mending',
        paragraphs: [
          'Muscle tissue has four properties. **Excitability**: it responds to a signal. **Contractility**: it can shorten with force. **Extensibility**: it can stretch. **Elasticity**: it springs back.',
          'A resting muscle is never fully slack. A few motor units take turns to work, which gives **muscle tone** and holds your posture. Very low tone or very high tone can come from nerve or brain conditions, so sudden changes need a doctor.',
          'With training, fibres get thicker. This is **hypertrophy**. You do not grow many new muscle cells. Without use, muscle shrinks, which is **atrophy**. Loss with age is **sarcopenia**.',
          'After damage, **satellite cells** help to repair the fibres. If the damage is too great, scar tissue fills the gap. That is **fibrosis**.',
        ],
        picture: 'A night security team. Only a few guards are on patrol at a time, and they swap, so the building is always watched and nobody is worn out.',
        memoryAid: { title: 'Hyper grows, A is for away', text: 'Hypertrophy: muscle grows. Atrophy: muscle goes away.' },
        onTheCouch: 'Compare both sides. One thigh thinner than the other after an injury may be atrophy, and the client needs strengthening with a physio as well as massage.',
        simpler: 'Muscles can feel, shorten, stretch and spring back. Even at rest they are slightly on. Training makes fibres thicker and rest makes them thinner.',
      },
    ],
    questions: [
      {
        id: 'm36-q3-1',
        prompt: 'Which fibre arrangement packs in the most strength for its size?',
        options: ['Parallel', 'Pennate', 'Circular', 'Fusiform'],
        answer: 1,
        explanation: 'Pennate muscles fit in more fibres, so they make more tension for their size, though they move the tendon less far. Fusiform is a kind of parallel muscle.',
      },
      {
        id: 'm36-q3-2',
        prompt: 'What is hypertrophy?',
        options: ['Lots of brand new muscle cells being made', 'Muscle shrinking through lack of use', 'A muscle that has no tone', 'Muscle fibres getting thicker'],
        answer: 3,
        explanation: 'Training adds protein to the fibres you already have. The idea of growing lots of new cells is a common mix-up. Shrinking is atrophy.',
      },
      {
        id: 'm36-q3-3',
        prompt: 'Pectoralis major spreads across the chest and gathers to one point on the arm. What shape is it?',
        options: ['Convergent', 'Circular', 'Pennate', 'Fusiform'],
        answer: 0,
        explanation: 'Wide fibres meeting at one attachment make a convergent muscle. Pennate muscles have fibres meeting a tendon along its length, like a feather.',
      },
      {
        id: 'm36-q3-4',
        prompt: 'What is muscle tone?',
        options: ['How big a muscle looks', 'How far a muscle can stretch', 'The slight tension in a muscle even at rest', 'Pain after exercise'],
        answer: 2,
        explanation: 'Tone comes from a few motor units working in turn, even when you are resting. In the gym people use the word for how a muscle looks, which is a different idea.',
      },
    ],
  },
  {
    id: 'm36-l4-feel',
    module: 36,
    code: '36.4',
    title: 'What problem tissue feels like',
    minutes: 20,
    reviewed: true,
    sources: [PALPREV, ADH, OED, GOUT, REGEN, SPRAIN],
    sections: [
      {
        id: 'm36-l4-textures',
        heading: 'A map for your fingertips',
        paragraphs: [
          'Your workbook lists what therapists commonly describe under their hands. Treat these as descriptions, not diagnoses, because studies of back pain show that examiners often disagree about what they feel.',
          '**Healthy**: soft and springy. **General tension**: firm, hard to move, sometimes tender or ticklish.',
          '**Spasm**: a sudden tightening that the client cannot switch off.',
          '**Scar tissue**: the body’s patch after injury. A fresh patch may feel firm with a little give. An old one may feel harder.',
          '**Adhesions**: bands of scar-like tissue joining surfaces that should be separate. People often call any tight spot an adhesion, but true adhesions form after injury, infection or surgery, and you cannot promise a client that massage will break them down.',
          '**Gritty or crunchy**: often called “crystals”. Real crystals are found in gout, which makes a joint hot and very painful. A crunchy feeling by the shoulder blade is not proof of crystals.',
        ],
        picture: 'Bread at different stages: soft dough, firm dough, and a crust.',
        memoryAid: { title: 'Describe, don’t diagnose', text: 'Say “this feels firm and tender” and not “you have an adhesion”.' },
        onTheCouch: 'Write what you felt, where, and what the client reported. “Firm band, inner edge of right shoulder blade, tender 5 out of 10” is a useful note.',
        simpler: 'Good muscle is soft and springy. Tight muscle is firm. Scars feel harder. Say what you feel, but do not guess the cause.',
      },
      {
        id: 'm36-l4-stop-signs',
        heading: 'Feelings that mean stop',
        paragraphs: [
          '**Oedema** is extra fluid in the tissue. Press gently with a finger and lift off: if a dent stays, that is a sign of it. Fluid can come from standing too long, or from a clot or heart, kidney or liver trouble. If the cause is not known, do not massage it. Suggest a GP. Swelling with breathlessness is a 999 call.',
          '**Inflammation**: hot, red, swollen and painful. Redness is harder to see on brown or black skin, so feel for heat. Leave it alone.',
          '**A dip or gap** in a muscle after a sudden pain may be a tear. Do not massage. Send the client for medical help.',
          '**Sharp or lingering pain** when you press means stop.',
        ],
        picture: 'Four red traffic lights: a dent, heat, a gap and a sharp pain.',
        memoryAid: { title: 'Dent, heat, gap, sharp', text: 'Any one of the four means hands off and find out why.' },
        onTheCouch: 'If you find a dent that stays, stop, tell the client calmly what you noticed, write it down and point them to a GP.',
        simpler: 'Stop if skin keeps a dent, feels hot, has a gap in the muscle, or gives a sharp pain. Send the person to be checked.',
      },
    ],
    questions: [
      {
        id: 'm36-q4-1',
        prompt: 'You press a swollen ankle and a dent stays behind. The client does not know why it is swollen. What do you do?',
        options: ['Massage firmly towards the heart', 'Leave it and suggest they see a GP', 'Apply deep friction', 'Ignore it, as it is always normal'],
        answer: 1,
        explanation: 'A dent that stays is a sign of fluid. The cause might be simple, or might be the heart, kidneys, liver or a clot, so it needs checking first. Pushing the fluid along could be unsafe.',
      },
      {
        id: 'm36-q4-2',
        prompt: 'Which note is best practice?',
        options: ['Crystals in the right shoulder', 'Client has adhesions', 'Bad shoulder, fixed it', 'Firm band by the right shoulder blade, tender 5 out of 10'],
        answer: 3,
        explanation: 'The best note says what you felt, where, and how it was for the client. Naming crystals or adhesions is a guess that you cannot prove with your fingers.',
      },
      {
        id: 'm36-q4-3',
        prompt: 'What are true adhesions?',
        options: ['Bands of scar-like tissue joining surfaces that should be separate', 'Any muscle that feels tight', 'Crystals of lactic acid', 'Drops of extra fluid'],
        answer: 0,
        explanation: 'Adhesions are internal scar tissue, usually after surgery, infection or injury. Tight muscles get called adhesions, but that is loose use of the word. Extra fluid is oedema.',
      },
      {
        id: 'm36-q4-4',
        prompt: 'During a hamstring massage you feel a dip in the muscle, and the client says it “popped” yesterday. What next?',
        options: ['Rub across the gap to close it', 'Stretch the hamstring hard', 'Stop and send them for medical help', 'Use percussion around it'],
        answer: 2,
        explanation: 'A gap after a sudden pop may be a torn muscle. It needs assessing. Friction, stretching or percussion could make a fresh tear worse.',
      },
    ],
  },
];
