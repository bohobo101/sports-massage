import type { Lesson } from './types';

/**
 * Module 11: The spine. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 * Memory aids are tied to the topic (B3x's rule, 9 Dec 2026).
 */
const COLUMN = { title: 'OpenStax Anatomy and Physiology, 7.3 The Vertebral Column', url: 'https://openstax.org/books/anatomy-and-physiology/pages/7-3-the-vertebral-column' };
const BACK_MUSCLES = { title: 'OpenStax Anatomy and Physiology, 11.3 Axial Muscles of the Head, Neck, and Back', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-3-axial-muscles-of-the-head-neck-and-back' };
const ABDO = { title: 'OpenStax Anatomy and Physiology, 11.4 Axial Muscles of the Abdominal Wall and Thorax', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-4-axial-muscles-of-the-abdominal-wall-and-thorax' };
const SCIATICA = { title: 'NHS, Sciatica', url: 'https://www.nhs.uk/conditions/sciatica/' };

export const MODULE_11_LESSONS: Lesson[] = [
  {
    id: 'm11-l1-vertebrae',
    module: 11,
    code: '11.1',
    title: 'The building blocks: vertebrae',
    minutes: 15,
    reviewed: true,
    sources: [COLUMN],
    sections: [
      {
        id: 'm11-l1-regions',
        heading: 'Five regions, one column',
        paragraphs: [
          'You met the spine’s regions back in Module 2. Quick refresher: an adult has 7 cervical (neck), 12 thoracic (chest) and 5 lumbar (lower back) **vertebrae**. Below those, the **sacrum** is 5 vertebrae fused together and the **coccyx** is 4 fused together.',
          'A baby starts with 33 separate vertebrae. The sacral and coccygeal ones fuse later, starting after age 20 and finishing in middle age.',
        ],
        picture: 'Getting dressed from the top down. Collar round the neck (cervical), T-shirt over the ribs (thoracic), belt round the lower back (lumbar), sitting on the seat (sacrum), with a curled tail tucked underneath (coccyx).',
        memoryAid: { title: 'Collar, T-shirt, Lower back, Seat, Curled tail', text: 'B3x’s own body-part link for the regions, top to bottom. And B3x’s other one for the numbers: Cartels Transporting Large Ships of Coke, 7, 12, 5, 5, 4.' },
        onTheCouch: 'When a client points to where it hurts, name the region in your notes: a “collar” problem is cervical, a “belt-line” problem is lumbar. It keeps your notes clear for anyone who reads them later.',
        simpler: 'The spine has 7 neck bones, 12 chest bones and 5 lower back bones. Below them are the sacrum (5 bones joined into one) and the coccyx (4 joined into one).',
      },
      {
        id: 'm11-l1-parts',
        heading: 'Anatomy of one vertebra',
        paragraphs: [
          'A typical vertebra has a chunky body at the front, which takes the weight, and a vertebral arch at the back. The arch and body surround a hole, the **vertebral foramen**. Stack the vertebrae up and these holes line up to form the **spinal canal**, where the spinal cord runs.',
          'Sticking out of the arch are seven processes: one **spinous process** pointing backwards, two **transverse processes** pointing out to the sides, and four **articular processes** (two up, two down) that make joints with the vertebrae above and below.',
          'The bumps you feel down the middle of someone’s back are the spinous processes.',
        ],
        picture: 'A vertebra seen from above looks like a little bird. The body is the bird’s plump belly at the front, the transverse processes are its outstretched wings, and the spinous process is its tail pointing backwards. The hole in the middle is where the spinal cord threads through.',
        memoryAid: { title: 'Belly, wings and tail', text: 'Body is the belly (weight). Transverse processes are the wings (out to the sides). Spinous process is the tail (the bump you feel).' },
        onTheCouch: 'Run your fingers gently down the middle of a client’s back and you are counting spinous processes, the birds’ tails. The long muscles of the back lie in the gutters on either side of them.',
        simpler: 'Each vertebra has a solid body at the front and an arch at the back with a hole for the spinal cord. Bony points stick out: one at the back (spinous process, the bump you can feel) and one on each side (transverse processes).',
      },
      {
        id: 'm11-l1-special',
        heading: 'The special ones',
        paragraphs: [
          'C1 is the **atlas**. It has no body and no spinous process: it’s a ring that holds up the skull.',
          'C2 is the **axis**. It has a peg called the **dens** that pokes up into the atlas, so the atlas and head can turn on it.',
          'C7 has a much longer spinous process than the vertebrae above it, so it’s easy to feel at the base of the neck.',
          'Thoracic vertebrae have long spinous processes that angle downwards, and facets where the ribs attach. Lumbar vertebrae have big, thick bodies and short, blunt spinous processes.',
        ],
        picture: 'Atlas, the giant from Greek myth, holding the globe on his shoulders: that’s C1 holding up your head. Underneath him, C2 is a spinning top, the peg everything turns on.',
        memoryAid: { title: 'Atlas holds, axis spins', text: 'Atlas (C1) holds up the head like the globe. Axis (C2) is the axle the head turns on. C7 is the bump at the bottom of the neck you can always find.' },
        onTheCouch: 'Ask a client to drop their chin to their chest and feel for the biggest bump at the base of the neck: that’s C7, your landmark for counting down into the thoracic spine.',
        simpler: 'C1 (the atlas) is a ring that holds the skull. C2 (the axis) has a peg the head turns on. C7 has a long bump you can feel at the base of the neck. Lumbar vertebrae are the biggest and thickest.',
      },
    ],
    questions: [
      {
        id: 'm11-q1-1',
        prompt: 'How many lumbar vertebrae does an adult usually have?',
        options: ['5', '7', '12', '4'],
        answer: 0,
        explanation: 'Five: the L for Large in Cartels Transporting Large Ships of Coke. 7 is the cervical count, 12 is thoracic, and 4 is the fused coccyx.',
      },
      {
        id: 'm11-q1-2',
        prompt: 'What are the bumps you feel down the middle of someone’s back?',
        options: ['Transverse processes', 'Spinous processes', 'Vertebral bodies', 'Intervertebral discs'],
        answer: 1,
        explanation: 'Spinous processes, the birds’ tails pointing backwards. Transverse processes are the wings, out to the sides and covered by muscle. The bodies and discs are at the front of the spine, far from your fingers.',
      },
      {
        id: 'm11-q1-3',
        prompt: 'Which vertebra has no body and holds up the skull?',
        options: ['C2, the axis', 'C7', 'C1, the atlas', 'L5'],
        answer: 2,
        explanation: 'C1, the atlas, like the giant holding up the globe. The axis (C2) is the tempting one, but it’s the peg the head turns on, not the ring that holds it. C7 and L5 are ordinary vertebrae with bodies.',
      },
      {
        id: 'm11-q1-4',
        prompt: 'Which spinous process is easiest to feel at the base of the neck?',
        options: ['C1', 'C7', 'T12', 'L1'],
        answer: 1,
        explanation: 'C7, because its spinous process is much longer than those above it. C1 has no spinous process at all. T12 and L1 are much lower down the back.',
      },
      {
        id: 'm11-q1-5',
        prompt: 'What runs through the spinal canal made by the stacked vertebral foramina?',
        options: ['The aorta', 'The spinal cord', 'The erector spinae', 'The trachea'],
        answer: 1,
        explanation: 'The spinal cord, from Module 6. The aorta and trachea run in front of the spine, not through it, and the erector spinae lie in the gutters beside the spinous processes.',
      },
    ],
  },
  {
    id: 'm11-l2-curves-discs',
    module: 11,
    code: '11.2',
    title: 'Curves, discs and ligaments',
    minutes: 15,
    reviewed: true,
    sources: [COLUMN, SCIATICA],
    sections: [
      {
        id: 'm11-l2-curves',
        heading: 'Four curves: born with two, earned two',
        paragraphs: [
          'Seen from the side, an adult spine has four curves: cervical, thoracic, lumbar and **sacrococcygeal**.',
          'The thoracic and sacrococcygeal curves are primary curves. They are left over from the single C-shaped curve a baby has in the womb.',
          'The cervical and lumbar curves are secondary curves. They develop after birth: the cervical curve as a baby learns to hold its head up, and the lumbar curve as the child learns to stand and walk.',
        ],
        picture: 'A baby curled up in the womb like a prawn: one big C. Then the baby lifts its head to look at you (bend in the neck) and later stands up to toddle (bend in the lower back). Those two new bends are the secondary curves.',
        memoryAid: { title: 'Head up, stand up', text: 'Primary curves are the prawn curl you were born with: thoracic and sacral. Secondary curves come from head up (cervical) and stand up (lumbar).' },
        onTheCouch: 'Look at a standing client from the side before you start. The neck and lower back should curve inwards and the upper back outwards. Noticing a curve that looks bigger or flatter than usual is part of your assessment.',
        simpler: 'The spine has four curves. The upper back and sacrum curves are there from birth. The neck curve forms when a baby holds its head up, and the lower back curve forms when it learns to stand and walk.',
      },
      {
        id: 'm11-l2-abnormal',
        heading: 'When curves go too far',
        paragraphs: [
          '**Kyphosis** is too much backwards curve in the thoracic spine, the hunched upper back. It can come from vertebrae collapsing because of osteoporosis.',
          '**Lordosis** is too much forwards curve in the lumbar spine, the hollow lower back. It is most often linked with obesity or late pregnancy.',
          '**Scoliosis** is a sideways curve, with some twisting. It’s the most common spinal abnormality among girls.',
        ],
        picture: 'Three characters. Someone hunched over a laptop keyboard (kyphosis). A pompous lord leaning back with his belly sticking out (lordosis). And a snake slithering sideways in an S across the back (scoliosis).',
        memoryAid: { title: 'Low, keyboard, S', text: 'Same hook as Module 2. LOrdosis is the hollow in the LOw back, like the lord leaning back. Kyphosis is the upper-back hunch you get bent over a Keyboard. Scoliosis bends Sideways like the letter S.' },
        onTheCouch: 'You don’t diagnose these: you notice and refer. But knowing the words helps you understand a client’s doctor’s letter and explain why the two sides of their back may not sit level.',
        simpler: 'Kyphosis is a hunched upper back. Lordosis is a deep hollow in the lower back. Scoliosis is a sideways curve, with some twisting.',
      },
      {
        id: 'm11-l2-discs',
        heading: 'Discs and ligaments',
        paragraphs: [
          'Between the vertebral bodies sit the **intervertebral discs**. Each has a tough outer ring, the **anulus fibrosus**, and a soft, gel-like centre full of water, the **nucleus pulposus**. Discs make up about 25 per cent of your height between the pelvis and the skull.',
          'If the anulus weakens, the nucleus can push out through it: a **herniated disc**. The most common places are between L4 and L5, and between L5 and S1, where it can press on a nerve and cause sciatica (pain down the leg).',
          'Ligaments hold the column together. The **anterior longitudinal ligament** runs down the front of the bodies and resists bending backwards. The **posterior longitudinal ligament** runs down the back of the bodies, inside the canal, and resists bending forwards. The **ligamentum flavum** links the arches behind the cord and is elastic.',
        ],
        picture: 'A jam doughnut squashed between two building blocks. The dough is the anulus fibrosus and the jam in the middle is the nucleus pulposus. Squash it too hard in one spot and the jam squirts out through a weak patch in the dough: a herniated disc.',
        memoryAid: { title: 'Jam doughnut with straps front and back', text: 'Anulus is the dough, nucleus is the jam. The anterior ligament is at the front, so it stops you bending backwards, away from it. The posterior one is at the back, so it stops you bending forwards.' },
        onTheCouch: 'Back pain with pain, tingling or numbness travelling down the leg can mean a nerve is being pressed, perhaps by a disc. That’s a sign to refer the client to a doctor, not something to diagnose or treat on the couch.',
        simpler: 'Discs sit between the vertebrae. Each is like a jam doughnut: a tough outer ring with soft jelly inside. If the jelly pushes out, it can press on a nerve. Ligaments down the front and back of the spine hold it all together.',
      },
    ],
    questions: [
      {
        id: 'm11-q2-1',
        prompt: 'Which two curves are primary curves?',
        options: ['Cervical and lumbar', 'Thoracic and sacrococcygeal', 'Cervical and thoracic', 'Lumbar and sacrococcygeal'],
        answer: 1,
        explanation: 'Thoracic and sacrococcygeal, the prawn curl you were born with. Cervical and lumbar are the tempting pair, but they’re the secondary curves earned by head up and stand up. The mixed pairs each include one secondary curve.',
      },
      {
        id: 'm11-q2-2',
        prompt: 'When does the lumbar curve develop?',
        options: ['In the womb', 'When a baby holds its head up', 'When a child stands and walks', 'After age 20'],
        answer: 2,
        explanation: 'When a child stands and walks: stand up. Holding the head up makes the cervical curve, the womb gives the primary curves, and after 20 is when the sacrum and coccyx fuse.',
      },
      {
        id: 'm11-q2-3',
        prompt: 'A client has a deep hollow in their lower back. What is the term for too much lumbar curve?',
        options: ['Kyphosis', 'Scoliosis', 'Lordosis', 'Sciatica'],
        answer: 2,
        explanation: 'Lordosis, the lord leaning back. Kyphosis is the thoracic hunch, scoliosis is the sideways snake, and sciatica is leg pain from a pressed nerve, not a curve.',
      },
      {
        id: 'm11-q2-4',
        prompt: 'What is the soft, gel-like centre of a disc called?',
        options: ['Anulus fibrosus', 'Nucleus pulposus', 'Ligamentum flavum', 'Vertebral foramen'],
        answer: 1,
        explanation: 'The nucleus pulposus, the jam. The anulus fibrosus is the dough around it, the ligamentum flavum is an elastic ligament behind the cord, and the vertebral foramen is the hole the cord runs through.',
      },
      {
        id: 'm11-q2-5',
        prompt: 'Which ligament resists bending backwards?',
        options: ['Posterior longitudinal ligament', 'Anterior longitudinal ligament', 'Ligamentum flavum', 'Supraspinous ligament'],
        answer: 1,
        explanation: 'The anterior longitudinal ligament: it’s at the front, so it stops you leaning back, away from it. The posterior longitudinal ligament does the opposite, resisting bending forwards. The ligamentum flavum and supraspinous ligament are at the back too, so leaning back doesn’t stretch them.',
      },
    ],
  },
  {
    id: 'm11-l3-back-muscles',
    module: 11,
    code: '11.3',
    title: 'The muscles that hold you up',
    minutes: 15,
    reviewed: true,
    sources: [BACK_MUSCLES, ABDO],
    sections: [
      {
        id: 'm11-l3-erector',
        heading: 'Erector spinae: the big three',
        paragraphs: [
          'The **erector spinae** make up most of the muscle mass of the back and are the main extensors of the spine: they straighten you up. They also control bending forwards, bending sideways and twisting, and they help keep the lumbar curve.',
          'They come in three columns on each side. From the outside in: **iliocostalis** (lateral), **longissimus** (in the middle) and **spinalis** (closest to the spine, medial).',
          'Each column has regional parts named after where they work, such as iliocostalis lumborum in the lower back or spinalis thoracis in the chest region.',
        ],
        picture: 'Three strands of spaghetti stuck in a row up each side of the back, from the outside in. The outer one is called I, the middle one L, and the one nearest the spine S.',
        memoryAid: { title: 'I Love Spaghetti', text: 'Iliocostalis, Longissimus, Spinalis: outside to inside. Three long strands running up the back. And they make you stand erect, hence erector.' },
        movements: {
          everyday: 'Standing up straight after tying your shoes, and holding your trunk steady while you carry something.',
          yoga: 'Lifting the chest in Cobra and Locust, and stopping the trunk from folding forwards in Chair.',
        },
        onTheCouch: 'The thick ropes you feel on either side of the lumbar spinous processes are the erector spinae. After long runs or heavy lifting they have been working hard to keep the trunk upright, so they’re a common place for clients to feel tight.',
        simpler: 'The erector spinae are the big back muscles that straighten the spine. There are three columns on each side: iliocostalis on the outside, longissimus in the middle, spinalis next to the spine.',
      },
      {
        id: 'm11-l3-deep',
        heading: 'The deep crew and the side benders',
        paragraphs: [
          'Under the erector spinae are the **transversospinales**. They run from the transverse processes to the spinous processes. They include the **semispinalis** and the **multifidus**. The multifidus in the lower back helps extend the spine and bend it sideways.',
          'Deeper still are tiny segmental muscles, the **interspinales** and **intertransversarii**. They join each vertebra to the next and are important for keeping the column stable.',
          'In the neck, the **splenius** muscles extend, side-bend and rotate the head.',
          '**Quadratus lumborum** is part of the back wall of the abdomen. It bends the spine to the side and helps stabilise the body and hold posture.',
        ],
        picture: 'A scaffold. The erector spinae are the long poles running the full height. The transversospinales are the diagonal braces going from side to middle. The tiny segmental muscles are the short clips between each level, keeping every joint snug.',
        memoryAid: { title: 'Transverse to spinous, side to middle', text: 'The transversospinales say what they do: transverse process to spinous process. Quadratus lumborum is a square (quadratus) in the lumbar region that tips you sideways.' },
        movements: {
          everyday: 'Leaning sideways to pick up a suitcase, then coming back up straight.',
          yoga: 'Quadratus lumborum works on the upper side as you come up out of a standing side bend. On that same side, it lengthens as you lean over.',
        },
        onTheCouch: 'Quadratus lumborum sits deep in the lower back between the ribs and the pelvis. A client who has been leaning to one side, such as carrying a heavy bag on one hip, has been asking it to work hard.',
        simpler: 'Under the big back muscles are smaller ones that run between the bony points of the vertebrae and keep the spine stable. Quadratus lumborum, in the lower back, bends you to the side.',
      },
      {
        id: 'm11-l3-front',
        heading: 'The front team',
        paragraphs: [
          'The spine is held up from the front too. The rectus abdominis flexes the spine, as in sitting up. The external and internal obliques twist the waist and bend the trunk to the side. The transversus abdominis squeezes the abdomen.',
          'Their fibres run in different directions, which lets the trunk move and rotate in many ways and helps protect the organs inside.',
        ],
        picture: 'A tent with guy ropes on every side. The back muscles pull from behind, the abdominal muscles pull from the front, and the obliques pull on the diagonals. With every rope pulling, the pole (the spine) stays upright.',
        memoryAid: { title: 'Back straightens, front bends', text: 'Erector spinae extend (straighten). Rectus abdominis flexes (sits you up). Obliques twist and side-bend. Quadratus lumborum side-bends from behind.' },
        movements: {
          everyday: 'Sitting up in bed, twisting to reach the back seat, and bracing before you lift.',
          yoga: 'Holding the trunk level in Plank, and turning it in a Seated Twist.',
        },
        onTheCouch: 'When a client has a sore lower back, remember the guy ropes: the abdominals are part of the same system, and you met the obliques in Module 5 and as breathing helpers in Module 9.',
        simpler: 'The stomach muscles help support the spine from the front. Rectus abdominis bends you forward, the obliques twist and bend you sideways, and transversus abdominis squeezes the belly.',
      },
    ],
    questions: [
      {
        id: 'm11-q3-1',
        prompt: 'What is the main action of the erector spinae?',
        options: ['Flexing the spine', 'Extending the spine', 'Rotating the head only', 'Squeezing the abdomen'],
        answer: 1,
        explanation: 'Extending the spine: they make you stand erect. Flexing is the rectus abdominis, the opposite job. Rotating the head is the splenius in the neck, and squeezing the abdomen is transversus abdominis.',
      },
      {
        id: 'm11-q3-2',
        prompt: 'Which erector spinae column is closest to the spine?',
        options: ['Iliocostalis', 'Longissimus', 'Spinalis', 'Multifidus'],
        answer: 2,
        explanation: 'Spinalis, the S at the end of I Love Spaghetti, the most medial strand. Iliocostalis is the outer strand and longissimus the middle one. Multifidus is part of the deeper transversospinales, not the erector spinae.',
      },
      {
        id: 'm11-q3-3',
        prompt: 'Where do the transversospinales run?',
        options: ['From the ribs to the pelvis', 'From transverse processes to spinous processes', 'From the skull to the shoulder blade', 'From one disc to the next'],
        answer: 1,
        explanation: 'From transverse processes to spinous processes: the name tells you. Ribs to pelvis is closer to quadratus lumborum, skull to shoulder blade is a neck and shoulder muscle, and muscles attach to bone, not discs.',
      },
      {
        id: 'm11-q3-4',
        prompt: 'Which muscle in the lower back mainly bends the spine to the side?',
        options: ['Rectus abdominis', 'Quadratus lumborum', 'Spinalis', 'Transversus abdominis'],
        answer: 1,
        explanation: 'Quadratus lumborum, the square that tips you sideways. Rectus abdominis flexes the spine, spinalis mainly extends it, and transversus abdominis squeezes the abdomen.',
      },
      {
        id: 'm11-q3-5',
        prompt: 'What is the main job of the tiny segmental muscles between each vertebra?',
        options: ['Big powerful movements', 'Breathing', 'Stabilising the spine', 'Flexing the hip'],
        answer: 2,
        explanation: 'Stabilising the spine: the short clips in the scaffold. Big powerful movements come from the large muscles such as the erector spinae, breathing is the diaphragm and intercostals, and flexing the hip is the hip flexors.',
      },
    ],
  },
];
