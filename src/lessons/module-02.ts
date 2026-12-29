import type { Lesson } from './types';

/**
 * Module 2: Bones. Written 9 Dec 2026 in the teacher voice, from B3x's original course chats.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 * Memory aids are tied to the topic (B3x's rule, 9 Dec 2026). "Cartels transporting large ships of Coke" is B3x's own.
 */
const STRUCTURE = { title: 'OpenStax Anatomy and Physiology, 6.3 Bone Structure', url: 'https://openstax.org/books/anatomy-and-physiology/pages/6-3-bone-structure' };
const EXERCISE = { title: 'OpenStax Anatomy and Physiology, 6.6 Exercise, Nutrition, Hormones, and Bone Tissue', url: 'https://openstax.org/books/anatomy-and-physiology/pages/6-6-exercise-nutrition-hormones-and-bone-tissue' };
const DIVISIONS = { title: 'OpenStax Anatomy and Physiology, 7.1 Divisions of the Skeletal System', url: 'https://openstax.org/books/anatomy-and-physiology/pages/7-1-divisions-of-the-skeletal-system' };
const PECTORAL = { title: 'OpenStax Anatomy and Physiology, 8.1 The Pectoral Girdle', url: 'https://openstax.org/books/anatomy-and-physiology/pages/8-1-the-pectoral-girdle' };
const UPPER = { title: 'OpenStax Anatomy and Physiology, 8.2 Bones of the Upper Limb', url: 'https://openstax.org/books/anatomy-and-physiology/pages/8-2-bones-of-the-upper-limb' };
const LOWER = { title: 'OpenStax Anatomy and Physiology, 8.4 Bones of the Lower Limb', url: 'https://openstax.org/books/anatomy-and-physiology/pages/8-4-bones-of-the-lower-limb' };
const FIBULA = { title: 'Physiopedia: Fibular Fracture', url: 'https://www.physio-pedia.com/Fibular_Fracture' };
const SPINE = { title: 'OpenStax Anatomy and Physiology, 7.3 The Vertebral Column', url: 'https://openstax.org/books/anatomy-and-physiology/pages/7-3-the-vertebral-column' };
const ASTRO = { title: 'NASA technical report 20170004597, bone density in spaceflight', url: 'https://ntrs.nasa.gov/api/citations/20170004597/downloads/20170004597.pdf' };

export const MODULE_2_LESSONS: Lesson[] = [
  {
    id: 'm2-l1-living-bone',
    module: 2,
    code: '2.1',
    title: 'Bone is alive',
    minutes: 15,
    reviewed: true,
    sources: [STRUCTURE, EXERCISE, DIVISIONS, ASTRO],
    sections: [
      {
        id: 'm2-l1-not-scaffolding',
        heading: 'Not dry sticks',
        paragraphs: [
          'Forget the dusty skeleton in a science classroom. The bone inside you is **living tissue**, with blood vessels, nerves and cells that are busy all day.',
          'Your skeleton holds you up against gravity, gives muscles something to pull on, and protects soft organs like the brain, heart and lungs.',
          'It is also a store cupboard. Bone keeps minerals such as calcium and phosphate, and it houses the marrow that makes blood cells.',
          'Bone is wrapped in a tough skin called the **periosteum**. Tendons and ligaments anchor into it, and that’s how a muscle’s pull reaches the bone.',
        ],
        picture: 'A busy building site that never closes. Scaffolding goes up in one corner while old walls come down in another, and the building is never quite the same shape two years running.',
        memoryAid: { title: 'Peri means around', text: 'Periosteum: peri means around (like a perimeter fence), osteum means bone. It’s the tough wrapping that runs round every bone like a fence.' },
        onTheCouch: 'When you press over a bony landmark such as the shin, you’re pressing on periosteum, which contains nerves. Work the muscle beside a bone, not the bone itself.',
        simpler: 'Bone is alive. It supports you, protects organs, stores calcium and makes blood cells. Its outer skin is the periosteum, where tendons and ligaments attach.',
      },
      {
        id: 'm2-l1-cells',
        heading: 'The builders and the clearers',
        paragraphs: [
          'Three kinds of bone cell share the work.',
          '**Osteoblasts** build. They lay down new bone, making the collagen and calcium salts that form its matrix.',
          '**Osteoclasts** clear. They break down old, damaged or unneeded bone.',
          '**Osteocytes** are the keepers: mature bone cells that sit inside the hard matrix and look after it.',
          'The constant balance between building and clearing slowly reshapes your bones throughout life. This is called **remodelling**.',
        ],
        picture: 'Two crews on the building site. The Blasters arrive with bricks and cement. The Clasts arrive with wrecking balls. Whichever crew turns up in bigger numbers decides whether the building grows or shrinks.',
        memoryAid: { title: 'Blasts build, Clasts clear', text: 'Osteo-B-lasts Build. Osteo-C-lasts Clear. Osteo-cytes stay put and keep the place tidy.' },
        onTheCouch: 'You can’t feel these cells, but they explain why bone heals after a fracture and why a client who has been immobilised may have weaker bone for a while.',
        simpler: 'Osteoblasts build bone. Osteoclasts break it down. Osteocytes look after it. The balance between them reshapes bone all the time.',
      },
      {
        id: 'm2-l1-use-it',
        heading: 'Use it or lose it',
        paragraphs: [
          'Bone changes its shape and strength to match the load you put through it. More stress, stronger bone. Less stress, weaker bone. This idea is often called **Wolff’s law**.',
          'Regular exercise increases bone density, and resistance training (lifting, pushing, carrying) has a bigger effect than cardio such as cycling.',
          'Take the load away and the clearers win. A broken bone held in a cast thins. Astronauts in space can lose about 1 per cent of their bone density each month.',
        ],
        picture: 'A leg in a plaster cast with tiny wrecking-ball osteoclasts partying inside, because the builders have gone home: nobody is asking the bone to carry anything.',
        memoryAid: { title: 'Load it to keep it', text: 'Load bone and the builders win. Leave it idle and the clearers win. Load it to keep it.' },
        onTheCouch: 'A client fresh out of a cast may have thinner bone in that limb. Your pressure and the exercises they do should build up gradually, guided by their medical team.',
        simpler: 'Bone gets stronger when it carries load and weaker when it doesn’t. A limb in a cast loses bone because the osteoclasts win.',
      },
    ],
    questions: [
      {
        id: 'm2-q1-1',
        prompt: 'Which cells build new bone?',
        options: ['Osteoclasts', 'Osteoblasts', 'Osteocytes', 'Chondrocytes'],
        answer: 1,
        explanation: 'Osteoblasts build (Blasts build). Osteoclasts do the opposite and clear bone away. Osteocytes look after mature bone rather than build it, and chondrocytes are cartilage cells, not bone cells.',
      },
      {
        id: 'm2-q1-2',
        prompt: 'A client’s forearm has been in a cast for six weeks. Which cells have had the upper hand in that bone?',
        options: ['Osteoblasts', 'Osteocytes', 'Osteoclasts', 'Red blood cells'],
        answer: 2,
        explanation: 'With no load, the clearers win, so osteoclasts have the upper hand and the bone thins. Osteoblasts would win if the bone were being loaded. Osteocytes maintain bone but don’t decide the balance, and red blood cells are made in marrow but don’t remodel bone.',
      },
      {
        id: 'm2-q1-3',
        prompt: 'Which type of exercise has the biggest effect on bone density?',
        options: ['Gentle stretching', 'Resistance training', 'Swimming', 'Rest'],
        answer: 1,
        explanation: 'Resistance training loads bone hardest, and it has a bigger effect than cardio. Stretching and swimming put little load through bone, and rest removes load, which thins bone.',
      },
      {
        id: 'm2-q1-4',
        prompt: 'What is the periosteum?',
        options: ['The marrow inside bone', 'The tough skin around a bone', 'A type of bone cell', 'The cartilage at a joint'],
        answer: 1,
        explanation: 'Peri means around: the periosteum is the fibrous skin around the bone, where tendons and ligaments attach. Marrow is inside the bone, the bone cells are osteoblasts, osteoclasts and osteocytes, and joint cartilage is a separate tissue.',
      },
    ],
  },
  {
    id: 'm2-l2-two-skeletons',
    module: 2,
    code: '2.2',
    title: 'The axial and appendicular skeleton',
    minutes: 20,
    reviewed: true,
    sources: [DIVISIONS, PECTORAL, UPPER, LOWER, FIBULA],
    sections: [
      {
        id: 'm2-l2-two-halves',
        heading: 'A pole and the things hung on it',
        paragraphs: [
          'An adult has 206 bones. Children have more, because some bones fuse together as we grow.',
          'We split them into two groups. The **axial skeleton** is the central pole: the skull, the spine, the ribs and the sternum (breastbone). It has 80 bones and protects the brain, spinal cord, heart and lungs.',
          'The **appendicular skeleton** is everything hung on that pole: the arms and legs, plus the **girdles** that attach them. That’s 126 bones.',
          'The shoulder blade, collarbone and pelvis are appendicular, not axial. Their job is to hang the limbs onto the body.',
        ],
        picture: 'A coat stand. The pole is the axial skeleton. The coats hanging off the hooks are the arms and legs, and the hooks themselves are the girdles.',
        memoryAid: { title: 'Axis and appendages', text: 'Axial sounds like axis, the line down the middle: skull, spine, ribs, sternum. Appendicular sounds like appendage, the bits that hang off: limbs and girdles.' },
        onTheCouch: 'These words help you say where a problem sits. A stiff upper back is in the axial skeleton. A sore wrist is in the appendicular skeleton.',
        simpler: 'Axial skeleton: skull, spine, ribs and sternum, down the middle. Appendicular skeleton: arms, legs and the girdles that hang them on.',
      },
      {
        id: 'm2-l2-upper-limb',
        heading: 'Bones of the shoulder and arm',
        paragraphs: [
          'The shoulder girdle has two bones: the **clavicle** (collarbone) and the **scapula** (shoulder blade).',
          'The joint where the clavicle meets the sternum is the only bony link between the whole arm and the axial skeleton. Everything else is held on by muscle and ligament. The clavicle is also the most commonly fractured bone in the body.',
          'The **humerus** is the upper arm bone. The forearm has two bones: the **radius** on the thumb side and the **ulna** on the little-finger side.',
          'The ulna is the main bone at the elbow. The radius is the main bone at the wrist.',
        ],
        picture: 'A thumbs-up sticker saying “Rad!” stuck along the thumb side of your forearm.',
        memoryAid: { title: 'Thumbs up, that’s rad', text: 'Give a thumbs-up: the radius runs along the thumb side. The ulna lines up with the little finger.' },
        onTheCouch: 'Because the shoulder blade hangs on muscle rather than bone, the muscles around it (you’ll meet them in Module 5) do a lot of holding work and often feel tight.',
        simpler: 'Shoulder girdle: clavicle and scapula. Upper arm: humerus. Forearm: radius (thumb side) and ulna (little-finger side).',
      },
      {
        id: 'm2-l2-lower-limb',
        heading: 'Bones of the hip and leg',
        paragraphs: [
          'The **pelvis** is the hip girdle that joins the legs to the spine.',
          'The **femur** is the thigh bone, the longest and strongest bone in the body.',
          'The **patella** (kneecap) sits inside the tendon of the quadriceps, the big muscle at the front of the thigh.',
          'The lower leg has two bones. The **tibia** (shin bone) is on the inside and carries the weight. The **fibula** is on the outside and is much thinner. It carries only a small share of body weight.',
        ],
        picture: 'A lemur sitting on your thigh, hugging your femur. Below it, a thick tree trunk (tibia) with a thin twig (fibula) leaning on its outside.',
        memoryAid: { title: 'Femur, lemur; fibula fibs', text: 'Femur rhymes with lemur, and a lemur clings to your thigh. The fibula tells a little fib: it looks like a leg bone but carries very little weight.' },
        onTheCouch: 'The front of the shin is tibia with very little muscle over it. Keep pressure off the bone and work the muscle beside it instead.',
        simpler: 'Pelvis joins the legs to the spine. Femur is the thigh bone. Patella is the kneecap. Tibia is the thick shin bone. Fibula is the thin one on the outside.',
      },
    ],
    questions: [
      {
        id: 'm2-q2-1',
        prompt: 'The ribs belong to which part of the skeleton?',
        options: ['Appendicular', 'Axial', 'Pelvic girdle', 'Shoulder girdle'],
        answer: 1,
        explanation: 'The ribs are part of the axial skeleton with the skull, spine and sternum. Appendicular means limbs and girdles, and the ribs are neither.',
      },
      {
        id: 'm2-q2-2',
        prompt: 'Which of these is part of the appendicular skeleton?',
        options: ['Sternum', 'Skull', 'Scapula', 'Vertebra'],
        answer: 2,
        explanation: 'The scapula is part of the shoulder girdle, which hangs the arm on the body, so it’s appendicular. It’s tempting to call it axial because it sits on the back, but the sternum, skull and vertebrae are the axial ones.',
      },
      {
        id: 'm2-q2-3',
        prompt: 'Which forearm bone is on the thumb side?',
        options: ['Ulna', 'Humerus', 'Radius', 'Fibula'],
        answer: 2,
        explanation: 'Thumbs up, that’s rad: the radius is on the thumb side. The ulna is on the little-finger side, the humerus is the upper arm, and the fibula is in the leg.',
      },
      {
        id: 'm2-q2-4',
        prompt: 'Which lower-leg bone is thin and carries only a small share of body weight?',
        options: ['Tibia', 'Femur', 'Patella', 'Fibula'],
        answer: 3,
        explanation: 'The fibula fibs: it looks like a leg bone but carries only a small share of body weight. The tibia is the main weight-bearer, the femur is the thigh bone, and the patella is the kneecap.',
      },
    ],
  },
  {
    id: 'm2-l3-spine-counts',
    module: 2,
    code: '2.3',
    title: 'The spine: regions and counts',
    minutes: 15,
    reviewed: true,
    sources: [SPINE],
    sections: [
      {
        id: 'm2-l3-regions',
        heading: 'Five regions, top to bottom',
        paragraphs: [
          'The spine (vertebral column) has five regions. From the top: **cervical** (neck), **thoracic** (chest), **lumbar** (lower back), **sacrum** and **coccyx** (tailbone).',
          'The counts are 7 cervical, 12 thoracic and 5 lumbar. These 24 vertebrae can each move a little.',
          'Below them, 5 vertebrae are fused into one sacrum and 4 are fused into the coccyx.',
          'We name each vertebra by its region letter and number, counting down: C1 to C7, T1 to T12, L1 to L5.',
        ],
        picture: 'Getting dressed from the top down: a Collar round the neck (cervical), a T-shirt over the ribs (thoracic), a belt round the Lower back (lumbar), a Seat to sit on (sacrum) and a Curled tail tucked in at the bottom (coccyx).',
        memoryAid: { title: 'Cartels transporting large ships of Coke', text: 'B3x’s own: Cartels Transporting Large Ships (of) Coke. Cervical 7, Thoracic 12, Lumbar 5, Sacrum 5 fused, Coccyx 4 fused.' },
        onTheCouch: 'Therapists use these labels all the time. “Tight around C7” means the base of the neck, where the big bump usually is when the client drops their chin.',
        simpler: 'Neck 7, chest 12, lower back 5, then the sacrum (5 fused) and the coccyx (4 fused).',
      },
      {
        id: 'm2-l3-differences',
        heading: 'Why each region looks different',
        paragraphs: [
          'Cervical vertebrae have small bodies. The top two are special: C1 (the **atlas**) has no body and holds up the skull, and C2 (the **axis**) has a peg called the dens that C1 turns around.',
          'Thoracic vertebrae have facets where the ribs join them, and long spines that angle downwards.',
          'Lumbar vertebrae have the biggest, thickest bodies, because they carry the most body weight.',
        ],
        picture: 'A stack of building blocks where each block gets bigger the lower you go, because it has more of the tower sitting on top of it.',
        memoryAid: { title: 'Atlas holds the world', text: 'In the myth, Atlas holds up the world. C1, the atlas, holds up your head. C2, the axis, is the pivot it turns on.' },
        onTheCouch: 'The lumbar region takes the most load, so it’s a common place for clients to report aches.',
        simpler: 'Neck vertebrae are small. Chest vertebrae join the ribs. Lower back vertebrae are biggest because they carry the most weight.',
      },
      {
        id: 'm2-l3-curves',
        heading: 'Four curves',
        paragraphs: [
          'Seen from the side, the spine has four curves, which help it absorb load like a spring.',
          'The thoracic and sacral curves are there from before birth. The cervical and lumbar curves develop afterwards, as a baby lifts its head and then learns to stand.',
          'Too much curve has a name. **Kyphosis** is too much rounding in the thoracic spine. **Lordosis** is too much hollow in the lumbar spine. **Scoliosis** is a sideways curve with a twist.',
        ],
        picture: 'A baby on its tummy lifting its head (making the neck curve), then a toddler standing up (making the low-back curve).',
        memoryAid: { title: 'Low, keyboard, S', text: 'LOrdosis is the hollow in the LOw back. Kyphosis is the upper-back hunch you get bent over a Keyboard. Scoliosis bends Sideways like the letter S.' },
        onTheCouch: 'You’ll notice a rounded upper back or a deep low-back hollow when a client stands. Note what you see, but don’t diagnose: that comes with assessment in Module 18.',
        simpler: 'The spine has four curves. Kyphosis is too much upper-back rounding, lordosis is too much low-back hollow, scoliosis is a sideways curve.',
      },
    ],
    questions: [
      {
        id: 'm2-q3-1',
        prompt: 'How many lumbar vertebrae are there?',
        options: ['7', '12', '5', '4'],
        answer: 2,
        explanation: 'Cartels Transporting Large Ships of Coke: 7, 12, 5, 5, 4. Lumbar is the L, so 5. Seven is cervical, 12 is thoracic, and 4 is the fused coccyx.',
      },
      {
        id: 'm2-q3-2',
        prompt: 'Which region’s vertebrae join the ribs?',
        options: ['Cervical', 'Thoracic', 'Lumbar', 'Sacral'],
        answer: 1,
        explanation: 'Thoracic, the T-shirt region that covers the ribs. Cervical is the neck, lumbar the lower back and sacral the seat, and none of those carries ribs.',
      },
      {
        id: 'm2-q3-3',
        prompt: 'Why are the lumbar vertebrae the biggest?',
        options: ['They protect the heart', 'They carry the most body weight', 'They join the skull', 'They are fused together'],
        answer: 1,
        explanation: 'The lower the vertebra, the more weight sits on it, so the lumbar bodies are biggest. The ribs and sternum protect the heart, C1 joins the skull, and the lumbar vertebrae are not fused (the sacrum and coccyx are).',
      },
      {
        id: 'm2-q3-4',
        prompt: 'Too much hollow in the lower back is called what?',
        options: ['Kyphosis', 'Scoliosis', 'Lordosis', 'Osteoporosis'],
        answer: 2,
        explanation: 'LOrdosis is in the LOw back. Kyphosis is too much rounding higher up, scoliosis is a sideways curve, and osteoporosis is thin bone, not a curve.',
      },
    ],
  },
];
