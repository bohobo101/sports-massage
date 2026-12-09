import type { Lesson } from './types';

/**
 * Module 1: Foundations. Written 9 Dec 2026 from the teaching notes in content/lessons and the progress log.
 * Facts are standard anatomy terms. Teacher's check: not yet (reviewed: false).
 */
const SOURCES = [
  { title: 'OpenStax Anatomy and Physiology 2e, section 1.3 Anatomical Terminology', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/1-3-anatomical-terminology' },
];

export const MODULE_1_LESSONS: Lesson[] = [
  {
    id: 'm1-l1-anatomical-position',
    module: 1,
    code: '1.1',
    title: 'The anatomical position',
    minutes: 8,
    reviewed: false,
    sources: SOURCES,
    sections: [
      {
        id: 'm1-l1-what',
        heading: 'What it is',
        paragraphs: [
          'Every body part is described from one standard pose. This is the anatomical position: the body stands upright, feet flat on the floor and slightly apart, toes pointing forward, arms by the sides and palms facing forward.',
          'Think of it as the "ta-da" pose after a magic trick. Everyone agrees on it, so a therapist in Lancaster and a surgeon in Tokyo describe the same spot in the same words.',
        ],
        memoryAid: { title: 'Ta-da pose', text: 'Upright, feet forward, palms forward. Ta-da!' },
        simpler: 'Stand up straight, feet flat and a little apart, arms down by your sides, palms facing forwards. That is the standard pose. Doctors and therapists always describe the body from this pose, even if the person is lying down or bent over.',
      },
      {
        id: 'm1-l1-why',
        heading: 'Why it matters',
        paragraphs: [
          'Words like "left" and "right" change if you turn round. Palms forward fixes them. The person\'s left arm is always on your right when you face them.',
          'When you describe where a pain is, always start from this pose, even if the client is lying face down on the couch.',
        ],
        simpler: 'The body has a fixed "front" and "back" and a fixed "left" and "right". The standard pose stops the words changing when someone turns around. The client\'s left is your right when you stand in front of them.',
      },
    ],
    questions: [
      {
        id: 'm1-q1-1',
        prompt: 'In the anatomical position, which way do the palms face?',
        options: ['Backwards', 'Forwards', 'Towards the hips', 'Upwards only'],
        answer: 1,
        explanation: 'Palms face forwards. The arms hang by the sides, with the palms turned to the front.',
      },
      {
        id: 'm1-q1-2',
        prompt: 'A client lies face down on the couch. Which pose do you still use to describe their body?',
        options: ['Their own relaxed pose', 'The anatomical position', 'A sitting pose', 'Whatever the couch allows'],
        answer: 1,
        explanation: 'The anatomical position never changes. We always describe the body from the standard standing pose.',
      },
      {
        id: 'm1-q1-3',
        prompt: 'You stand in front of a client. Their left arm is on which side from your point of view?',
        options: ['Your left', 'Your right', 'Straight ahead', 'It depends on the couch'],
        answer: 1,
        explanation: 'Left and right always refer to the body being described. Facing the client swaps them round, so their left is your right.',
      },
    ],
  },
  {
    id: 'm1-l2-directional-terms',
    module: 1,
    code: '1.2',
    title: 'Directional terms',
    minutes: 10,
    reviewed: false,
    sources: SOURCES,
    sections: [
      {
        id: 'm1-l2-pairs',
        heading: 'Opposite pairs',
        paragraphs: [
          'Directional terms come in pairs that mean the opposite of each other. Learn the pairs together and you only have to learn half of each.',
          'Anterior means towards the front. Posterior means towards the back. Superior means towards the head, and inferior means towards the feet. Medial means towards the middle line of the body, and lateral means away from it.',
        ],
        memoryAid: { title: 'Pocket and Ahead', text: 'Anterior is Ahead. Posterior is your back Pocket.' },
        simpler: 'Pairs that mean opposites: front and back (anterior and posterior), head end and foot end (superior and inferior), and middle and outside (medial and lateral). Medial means nearer the middle line. Lateral means further from the middle line.',
      },
      {
        id: 'm1-l2-limbs',
        heading: 'Limbs: proximal and distal',
        paragraphs: [
          'Proximal and distal only work for limbs. Measure from the point where the limb joins the trunk, not from the middle of the body.',
          'Proximal means closer to that join. Distal means further away from it. The elbow is proximal to the wrist, and the fingers are distal to the elbow.',
        ],
        memoryAid: { title: 'Close pal and distant', text: 'Proximal is your close pal, near the trunk. Distal is distant, far away.' },
        simpler: 'Proximal and distal are only for arms and legs. Start at the point where the arm or leg attaches to the body. Close to that point is proximal. Far from it is distal. The wrist is distal to the elbow.',
      },
      {
        id: 'm1-l2-surface',
        heading: 'Surface and depth',
        paragraphs: [
          'Superficial means nearer the surface of the body. Deep means further in, away from the surface.',
          'Ipsilateral means on the same side of the body. Contralateral means on the opposite side. These are useful when a pain on one side is linked to a problem on the other.',
        ],
        memoryAid: { title: 'Same or Opposite', text: 'Ipsi means same. Contra means against, so the other side.' },
        simpler: 'Superficial means near the skin. Deep means further in. Ipsilateral means the same side of the body. Contralateral means the opposite side.',
      },
    ],
    questions: [
      {
        id: 'm1-q2-1',
        prompt: 'Which term means "towards the back"?',
        options: ['Anterior', 'Posterior', 'Superior', 'Medial'],
        answer: 1,
        explanation: 'Posterior means towards the back. Anterior is the front.',
      },
      {
        id: 'm1-q2-2',
        prompt: 'The elbow is ___ to the wrist.',
        options: ['Distal', 'Proximal', 'Medial', 'Inferior'],
        answer: 1,
        explanation: 'The elbow is closer to the trunk, so it is proximal to the wrist. Proximal means closer to where the limb joins the trunk.',
      },
      {
        id: 'm1-q2-3',
        prompt: 'The nose is ___ to the ears.',
        options: ['Lateral', 'Medial', 'Inferior', 'Superficial'],
        answer: 1,
        explanation: 'The nose sits closer to the middle line of the body than the ears do, so it is medial to them.',
      },
      {
        id: 'm1-q2-4',
        prompt: 'The skin is ___ to the muscles underneath it.',
        options: ['Deep', 'Superficial', 'Proximal', 'Contralateral'],
        answer: 1,
        explanation: 'The skin is nearer the surface, so it is superficial to the muscles. The muscles are deep to the skin.',
      },
      {
        id: 'm1-q2-5',
        prompt: 'The wrist is ___ to the elbow.',
        options: ['Proximal', 'Distal', 'Superficial', 'Posterior'],
        answer: 1,
        explanation: 'The wrist is further from the trunk than the elbow, so it is distal to the elbow.',
      },
    ],
  },
  {
    id: 'm1-l3-planes-and-movements',
    module: 1,
    code: '1.3',
    title: 'Planes and movements',
    minutes: 10,
    reviewed: false,
    sources: SOURCES,
    sections: [
      {
        id: 'm1-l3-planes',
        heading: 'The three planes',
        paragraphs: [
          'A plane is an imaginary flat cut through the body. There are three main planes.',
          'The sagittal plane runs from front to back and splits the body into left and right. The frontal plane (also called coronal) runs side to side and splits the body into front and back. The transverse plane runs flat across the body and splits it into upper and lower.',
        ],
        memoryAid: { title: 'Sword, Frisbee, Belt', text: 'Sagittal is a sword cutting left from right. Frontal is a frisbee splitting front from back. Transverse is a belt across the waist.' },
        simpler: 'Sagittal cuts the body into left and right, like a sword down the middle. Frontal cuts it into front and back. Transverse cuts it across the middle, into top and bottom halves.',
      },
      {
        id: 'm1-l3-movements',
        heading: 'Movements in each plane',
        paragraphs: [
          'Each plane has its own movements. Flexion and extension happen in the sagittal plane: bending the elbow, or bending forward at the hip. Abduction and adduction happen in the frontal plane: lifting the arm out to the side, or bringing it back in.',
          'Rotation happens in the transverse plane: turning the head to look over the shoulder, or turning the arm at the shoulder.',
          'Warning: the shoulder shrug moves the shoulder blade up and down, which is a frontal plane movement. A cartwheel also moves in the frontal plane, because the body moves sideways.',
        ],
        memoryAid: { title: 'Ab away, Ad add in', text: 'AB-duction takes the limb AWAY from the middle. AD-duction brings it ADD-ed back in.' },
        simpler: 'Flexion bends a joint and extension straightens it. Abduction moves a limb away from the middle of the body. Adduction moves it back towards the middle. Rotation turns a part around its own long axis.',
      },
    ],
    questions: [
      {
        id: 'm1-q3-1',
        prompt: 'Which plane splits the body into left and right halves?',
        options: ['Frontal', 'Sagittal', 'Transverse', 'Horizontal only'],
        answer: 1,
        explanation: 'The sagittal plane runs front to back and divides left from right.',
      },
      {
        id: 'm1-q3-2',
        prompt: 'Bending the elbow is which movement, and in which plane?',
        options: ['Abduction, frontal', 'Flexion, sagittal', 'Rotation, transverse', 'Adduction, sagittal'],
        answer: 1,
        explanation: 'Flexion bends a joint. It happens in the sagittal plane, where the arm swings forward and back.',
      },
      {
        id: 'm1-q3-3',
        prompt: 'Lifting the arm out to the side is called what?',
        options: ['Adduction', 'Abduction', 'Extension', 'Rotation'],
        answer: 1,
        explanation: 'Abduction means moving away from the midline. Ab is for away.',
      },
    ],
  },
];
