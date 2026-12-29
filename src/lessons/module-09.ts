import type { Lesson } from './types';

/**
 * Module 9: Respiratory system. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 */
const ORGANS = { title: 'OpenStax Anatomy and Physiology, 22.1 Organs and Structures of the Respiratory System', url: 'https://openstax.org/books/anatomy-and-physiology/pages/22-1-organs-and-structures-of-the-respiratory-system' };
const BREATHING = { title: 'OpenStax Anatomy and Physiology, 22.3 The Process of Breathing', url: 'https://openstax.org/books/anatomy-and-physiology/pages/22-3-the-process-of-breathing' };
const GAS = { title: 'OpenStax Anatomy and Physiology, 22.4 Gas Exchange', url: 'https://openstax.org/books/anatomy-and-physiology/pages/22-4-gas-exchange' };

export const MODULE_9_LESSONS: Lesson[] = [
  {
    id: 'm9-l1-airways',
    module: 9,
    code: '9.1',
    title: 'Airways and lungs',
    minutes: 15,
    reviewed: true,
    sources: [ORGANS, GAS],
    sections: [
      {
        id: 'm9-l1-route',
        heading: 'The route in: nose to alveoli',
        paragraphs: [
          'Air’s main way in and out is the nose. From there it passes the **pharynx** (the throat), then the **larynx** (the voice box), then the **trachea** (the windpipe).',
          'The trachea is built from 16 to 20 stacked, C-shaped pieces of cartilage, which hold it open. At the bottom it splits into the right and left **bronchi**, one for each lung. These branch again and again into smaller **bronchioles**, ending in tiny air sacs called **alveoli**.',
          'The tubes that just carry air are the **conducting zone**. The parts where gases are actually swapped are the **respiratory zone**.',
        ],
        picture: 'An upside-down tree growing in your chest. The trachea is the trunk, the bronchi are the two big branches, the bronchioles are the twigs, and the alveoli are bunches of grapes hanging off the end of every twig.',
        memoryAid: { title: 'Naughty Pensioners Let Those Bottom Burps Attack', text: 'Nose, Pharynx, Larynx, Trachea, Bronchi, Bronchioles, Alveoli: the route air takes from outside to the grapes. Fitting, since burps are air going the wrong way.' },
        onTheCouch: 'When you work near the front of a client’s neck, remember what’s in there: the windpipe as well as the carotid sheath from Module 5. Another reason that area never gets deep pressure.',
        simpler: 'Air goes in through the nose, down the throat and voice box, into the windpipe, then into two bronchi, smaller and smaller tubes, and finally tiny air sacs called alveoli.',
      },
      {
        id: 'm9-l1-exchange',
        heading: 'Gas exchange: the great swap',
        paragraphs: [
          'In the alveoli, oxygen moves into the blood and **carbon dioxide** moves out. Each gas moves from where there is more of it (a higher **partial pressure**) to where there is less.',
          'The walls of the alveoli and the capillaries wrapped around them are very thin, which makes the swap easy.',
          'This swap in the lungs is called **external respiration**. The swap between blood and body tissues, such as your muscles, is called **internal respiration**.',
        ],
        picture: 'A swap shop with a very thin counter. Oxygen hops over from the air sac side because the air sac is crowded with it. Carbon dioxide hops back the other way because the blood is crowded with that. Everyone moves from crowded to roomy.',
        memoryAid: { title: 'Crowded to roomy', text: 'Gases move from crowded to roomy (high to low partial pressure). External respiration in the lungs, internal respiration in the tissues.' },
        onTheCouch: 'The oxygen a working muscle uses got into the blood through the alveoli, then left the blood through the capillaries in that muscle. External, then internal: lungs, then legs.',
        simpler: 'In the air sacs, oxygen passes into the blood and carbon dioxide passes out. Gases move from where there is more to where there is less. The walls are very thin, so this is easy.',
      },
    ],
    questions: [
      {
        id: 'm9-q1-1',
        prompt: 'What holds the trachea open?',
        options: ['C-shaped pieces of cartilage', 'The diaphragm', 'Bone', 'The alveoli'],
        answer: 0,
        explanation: 'C-shaped rings of cartilage, 16 to 20 of them. The diaphragm is a breathing muscle below the lungs, the trachea has no bone, and the alveoli are at the far end of the airway tree.',
      },
      {
        id: 'm9-q1-2',
        prompt: 'Where does gas exchange with the air happen?',
        options: ['The trachea', 'The bronchi', 'The alveoli', 'The larynx'],
        answer: 2,
        explanation: 'The alveoli, the grapes on the twigs. The trachea, bronchi and larynx are all conducting zone: they carry air but don’t swap gases.',
      },
      {
        id: 'm9-q1-3',
        prompt: 'Why does oxygen move from the alveoli into the blood?',
        options: ['The heart pulls it in', 'There is more oxygen in the alveoli than in the blood', 'The diaphragm pushes it in', 'Carbon dioxide drags it across'],
        answer: 1,
        explanation: 'There is more oxygen in the alveoli: crowded to roomy. The heart moves blood, not gas across a membrane. The diaphragm moves air into the lungs, and each gas moves on its own difference, so carbon dioxide doesn’t drag oxygen.',
      },
      {
        id: 'm9-q1-4',
        prompt: 'What is internal respiration?',
        options: ['Breathing in', 'Gas exchange in the lungs', 'Gas exchange between the blood and the body tissues', 'Breathing out'],
        answer: 2,
        explanation: 'Gas exchange between the blood and the tissues, such as muscles. Gas exchange in the lungs is external respiration, the tempting mix-up. Breathing in and out move air; they aren’t respiration in this sense.',
      },
    ],
  },
  {
    id: 'm9-l2-breathing-muscles',
    module: 9,
    code: '9.2',
    title: 'The breathing muscles',
    minutes: 15,
    reviewed: true,
    sources: [BREATHING],
    sections: [
      {
        id: 'm9-l2-quiet',
        heading: 'Quiet breathing: the diaphragm does the work',
        paragraphs: [
          'Breathing works on one rule: when a space gets bigger, the pressure inside it drops, and air rushes in from where the pressure is higher. That’s called **Boyle’s law**.',
          'To breathe in quietly, the **diaphragm** (a dome of muscle under the lungs) contracts and moves down. The **external intercostals**, the muscles between the ribs, lift the ribs up and out. The chest gets bigger, pressure drops, and air flows in.',
          'Breathing out quietly is passive: no energy needed. The muscles relax, the lungs spring back by **elastic recoil**, and air flows out.',
          'A resting adult breathes about 12 to 18 times a minute, moving about 500 millilitres of air with each quiet breath.',
        ],
        picture: 'A bellows by the fireplace. Pull the handles apart and the bellows get bigger, so air whooshes in. Let go and the bellows spring closed on their own, puffing air out.',
        memoryAid: { title: 'Down and out, air comes in', text: 'Diaphragm goes down, ribs go up and out, air comes in. Let go, it all springs back, air goes out.' },
        movements: {
          everyday: 'Every breath you take at rest, including while you sleep.',
          yoga: 'Slow belly breathing in Corpse pose, where the belly rises as the diaphragm moves down.',
        },
        onTheCouch: 'Watch a client’s back rise and fall when they lie prone. Counting breaths for a minute is a quick way to see whether they’re resting at the usual 12 to 18.',
        simpler: 'To breathe in, the diaphragm moves down and the rib muscles lift the ribs. The chest gets bigger and air flows in. Breathing out at rest needs no effort: the lungs spring back on their own.',
      },
      {
        id: 'm9-l2-forced',
        heading: 'Forced breathing: calling in the helpers',
        paragraphs: [
          'When you need more air, such as during hard exercise, **accessory muscles** join in.',
          'Forced breathing in: neck muscles, including the **scalenes**, lift the chest wall. Forced breathing out: the **internal intercostals** squeeze the rib cage, and the abdominal muscles, including the obliques, push the abdominal organs up against the diaphragm.',
        ],
        picture: 'A rowing crew. On a gentle paddle, one rower (the diaphragm) does it all. In a race, the cox yells and everyone else grabs an oar: the scalenes heaving from the neck, the abs and internal intercostals pulling hard on the way out.',
        memoryAid: { title: 'Externals expand, internals pull in', text: 'Forced in: scalenes lift the top ribs. Forced out: abs and internal intercostals squeeze. For the rib muscles: Externals Expand the chest (breathing in), Internals pull it In (forced breathing out).' },
        movements: {
          everyday: 'Getting your breath back after running for the bus, or blowing out candles.',
          yoga: 'Strong, active breathing out, as in Skull-Shining Breath (Kapalabhati), uses the abdominal muscles.',
        },
        onTheCouch: 'Remember the obliques from Module 5? They aren’t just for twisting. After a hard race, your client’s neck and abdominal muscles may have been working as breathing muscles too, so ask about breathing when you ask about training.',
        simpler: 'During hard breathing, extra muscles help. Neck muscles such as the scalenes help lift the chest to breathe in. The internal rib muscles and the abdominal muscles squeeze to breathe out.',
      },
      {
        id: 'm9-l2-control',
        heading: 'Who decides when you breathe?',
        paragraphs: [
          'Breathing rate is controlled by the **respiratory centre** in the **medulla oblongata**, at the base of the brain, with help from a group in the **pons**.',
          'The main signal it watches is the amount of carbon dioxide in the blood, not oxygen. When carbon dioxide rises, you breathe more.',
        ],
        picture: 'A smoke alarm in the brainstem. It isn’t checking how much fresh air is in the room. It’s sniffing for smoke (carbon dioxide). The more smoke, the harder it makes you breathe.',
        memoryAid: { title: 'CO2 is the boss', text: 'Carbon dioxide controls breathing, not oxygen. More CO2, more breaths. The medulla is the manager.' },
        onTheCouch: 'This is a classic exam trick question. If a client asks why they breathe so hard in training, you can tell them the brain is mainly watching carbon dioxide, not oxygen.',
        simpler: 'A part of the brainstem called the medulla controls breathing. It mostly responds to carbon dioxide in the blood. More carbon dioxide means faster, deeper breathing.',
      },
    ],
    questions: [
      {
        id: 'm9-q2-1',
        prompt: 'What does the diaphragm do when you breathe in?',
        options: ['Relaxes and moves up', 'Contracts and moves down', 'Squeezes the ribs together', 'Stays still'],
        answer: 1,
        explanation: 'It contracts and moves down, making the chest bigger: down and out, air comes in. Relaxing and moving up is what happens as you breathe out. Squeezing the ribs is the internal intercostals in forced breathing out.',
      },
      {
        id: 'm9-q2-2',
        prompt: 'Quiet breathing out at rest is…',
        options: ['Passive, using elastic recoil', 'Driven by the abdominal muscles', 'Driven by the scalenes', 'Driven by the external intercostals'],
        answer: 0,
        explanation: 'Passive: the bellows spring closed on their own. The abs only join in for forced breathing out, the scalenes help with forced breathing in, and the external intercostals lift the ribs to breathe in.',
      },
      {
        id: 'm9-q2-3',
        prompt: 'Which muscles help with forced breathing in?',
        options: ['Internal intercostals', 'Abdominal obliques', 'Scalenes', 'Gastrocnemius'],
        answer: 2,
        explanation: 'The scalenes in the neck lift the chest wall. The internal intercostals and obliques help with forced breathing out, the opposite job. The gastrocnemius is a calf muscle with no breathing role.',
      },
      {
        id: 'm9-q2-4',
        prompt: 'What is the main signal that drives breathing rate?',
        options: ['Oxygen level in the blood', 'Carbon dioxide level in the blood', 'Heart rate', 'Muscle temperature'],
        answer: 1,
        explanation: 'Carbon dioxide: CO2 is the boss. Oxygen is the tempting answer, but OpenStax says the main driver is carbon dioxide. Heart rate and muscle temperature aren’t what the respiratory centre watches.',
      },
      {
        id: 'm9-q2-5',
        prompt: 'What is a normal resting breathing rate for an adult?',
        options: ['4 to 6 breaths a minute', '12 to 18 breaths a minute', '30 to 40 breaths a minute', '60 to 100 breaths a minute'],
        answer: 1,
        explanation: '12 to 18 breaths a minute. OpenStax gives 12 to 18 for adults at rest. The other ranges are all outside it, either far too slow or far too fast.',
      },
    ],
  },
];
