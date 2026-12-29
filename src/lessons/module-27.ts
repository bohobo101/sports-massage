import type { Lesson } from './types';

/**
 * Module 27: Soft tissue techniques: trigger points, Positional Release, Transverse Frictions and Connective Tissue Massage.
 * Drafted 29 Dec 2026 from the Level 4 learner manual's topics (Unit 2), written in our own words.
 * Facts are NOT yet checked against the sources below: reviewed is false until Claude checks each one.
 */
const TRIGGER = { title: 'Physiopedia, Trigger Points', url: 'https://www.physio-pedia.com/Trigger_Points' };
const PRT = { title: 'Physiopedia, Positional Release Technique', url: 'https://www.physio-pedia.com/Positional_Release_Technique' };
const FRICTION = { title: 'Physiopedia, Friction Massage', url: 'https://www.physio-pedia.com/Friction_Massage' };
const CTM = { title: 'Physiopedia, Connective Tissue Massage', url: 'https://www.physio-pedia.com/Connective_Tissue_Massage' };
const OPENSTAX_MUSCLE = { title: 'OpenStax Anatomy and Physiology, 10.2 Skeletal Muscle', url: 'https://openstax.org/books/anatomy-and-physiology/pages/10-2-skeletal-muscle' };
const OPENSTAX_SKIN = { title: 'OpenStax Anatomy and Physiology, 5.1 Layers of the Skin', url: 'https://openstax.org/books/anatomy-and-physiology/pages/5-1-layers-of-the-skin' };

export const MODULE_27_LESSONS: Lesson[] = [
  {
    id: 'm27-l1-trigger-points',
    module: 27,
    code: '27.1',
    title: 'Trigger point theory: the knot that hurts',
    minutes: 20,
    reviewed: false,
    sources: [TRIGGER, OPENSTAX_MUSCLE],
    sections: [
      {
        id: 'm27-l1-what',
        heading: 'What a trigger point is',
        paragraphs: [
          'A **trigger point** is a small, very tender spot in a band of muscle. Pressing it can cause a local ache, and sometimes pain that is felt somewhere else, which is called **referred pain**.',
          'Module 4 introduced the idea of a muscle “knot”. Trigger point theory says these spots are tight, sensitive areas within a taut band of muscle fibres. The theory is still debated, so treat it as a useful model, not settled fact.',
        ],
        picture: 'A tight guitar string with one knot in it. Pluck the knot and the whole string twangs, and the sound travels further than the knot.',
        memoryAid: { title: 'Tender spot, far-off ache', text: 'A trigger point is tender where you press, and can ache somewhere else.' },
        onTheCouch: 'Press gently, then ask the client whether the pain stays put or travels. Record what you found and whether it matched the client’s complaint.',
        simpler: 'A trigger point is a tender spot in a tight band of muscle. Pressing it can hurt there and sometimes somewhere else.',
      },
      {
        id: 'm27-l1-use',
        heading: 'Using the idea safely',
        paragraphs: [
          'Trigger point work is usually gentle, held pressure, with the client breathing slowly and telling you what they feel. Stop if the pain is sharp, spreads, or brings on numbness.',
          'Do not use trigger point work over a suspected fracture, a clot, or any area where a referral is needed first.',
        ],
        picture: 'Turning a dial slowly, not kicking it. Hold steady and let the muscle soften in its own time.',
        memoryAid: { title: 'Hold, breathe, tell me', text: 'Hold gently, breathe slowly, and the client tells you what they feel.' },
        onTheCouch: 'Agree a stop word or hand signal before you start, so the client can stop you at any point.',
        simpler: 'Trigger point work is gentle, held pressure, and the client tells you what they feel. Stop if the pain is sharp or spreads, or if there is numbness.',
      },
    ],
    questions: [
      {
        id: 'm27-q1-1',
        prompt: 'What is referred pain?',
        options: ['Pain felt in a different place from where the problem is', 'Pain from a broken bone', 'Pain that only lasts a second', 'Pain caused by cold'],
        answer: 0,
        explanation: 'Referred pain is felt somewhere other than its source. The other options describe different things.',
      },
      {
        id: 'm27-q1-2',
        prompt: 'How should you describe trigger point theory in a clinic?',
        options: ['As proven fact', 'As a useful model that is still debated', 'As a myth with no use', 'As a diagnosis'],
        answer: 1,
        explanation: 'It is a useful model that is still debated, so it is not settled fact. It is not a diagnosis, and it is not without use.',
      },
      {
        id: 'm27-q1-3',
        prompt: 'When should you stop trigger point work?',
        options: ['When the client breathes slowly', 'When the pain is sharp, spreads or brings numbness', 'When the client asks a question', 'After one minute'],
        answer: 1,
        explanation: 'Sharp, spreading pain or numbness means stop. Slow breathing, a question, or a set time are not reasons to stop.',
      },
    ],
  },
  {
    id: 'm27-l2-prt',
    module: 27,
    code: '27.2',
    title: 'Positional Release Technique: finding the easy position',
    minutes: 20,
    reviewed: false,
    sources: [PRT, OPENSTAX_MUSCLE],
    sections: [
      {
        id: 'm27-l2-what',
        heading: 'Moving the body into a comfortable spot',
        paragraphs: [
          'The **Positional Release Technique (PRT)** places the body into a position that shortens the sore tissue, then holds it there until the tenderness eases. The aim is for the tissue to relax on its own.',
          'Once the pain is comfortable at the new position, the therapist brings the body back slowly. Each step is taken with the client’s feedback.',
        ],
        picture: 'Settling a tangled necklace. Hold it in the position where the knots loosen, then ease it out slowly.',
        memoryAid: { title: 'Shorten, hold, let go', text: 'Shorten the sore tissue, hold until it eases, then come back slowly.' },
        onTheCouch: 'Ask the client to rate the tenderness before and after. A change of a few points on a simple scale is worth writing down.',
        simpler: 'Positional release moves the body into a position that shortens the sore tissue, holds it until it eases, and then brings the body back slowly.',
      },
      {
        id: 'm27-l2-when',
        heading: 'When it suits, and when not',
        paragraphs: [
          'It suits tender spots that are easier in one position. It is gentle and often comfortable for clients who cannot tolerate deeper work.',
          'It is not right where the position causes new pain, numbness or weakness, or where a referral is needed first.',
        ],
        picture: 'A cushion that fits a wobbly chair. You find the spot where it stops rocking.',
        memoryAid: { title: 'Find the easy spot', text: 'The easy spot is where the tenderness settles.' },
        onTheCouch: 'Test the position first with a small movement, and check the client’s face and breath as well as their words.',
        simpler: 'Positional release is useful when a spot is easier in one position. Do not use it if the position brings new pain, numbness or weakness.',
      },
    ],
    questions: [
      {
        id: 'm27-q2-1',
        prompt: 'What does the Positional Release Technique aim to do?',
        options: ['Stretch the tissue as far as it goes', 'Shorten the sore tissue in a position until it relaxes', 'Crack the joint', 'Remove the pain completely in one session'],
        answer: 1,
        explanation: 'The aim is to shorten the sore tissue in a position until it relaxes. Stretching to the limit, cracking joints and instant cures are not the method.',
      },
      {
        id: 'm27-q2-2',
        prompt: 'When is positional release not right?',
        options: ['When the tenderness eases in position', 'When the position brings new pain or numbness', 'When the client prefers gentle work', 'When the spot is easier in one position'],
        answer: 1,
        explanation: 'New pain or numbness in the position means it is not right. The other options describe when it suits.',
      },
      {
        id: 'm27-q2-3',
        prompt: 'What should you do before you start the position?',
        options: ['Test it with a small movement and check with the client', 'Hold the position for ten minutes', 'Turn off the lights', 'Ask the client to hold their breath'],
        answer: 0,
        explanation: 'A small test and a check with the client keep it safe. Long holds, lights and breath holding are not part of the method.',
      },
    ],
  },
  {
    id: 'm27-l3-transverse',
    module: 27,
    code: '27.3',
    title: 'Transverse frictions: working across the fibres',
    minutes: 20,
    reviewed: false,
    sources: [FRICTION, OPENSTAX_MUSCLE],
    sections: [
      {
        id: 'm27-l3-what',
        heading: 'What a transverse friction is',
        paragraphs: [
          'A **transverse friction** moves across the line of the fibres, not along them. The aim is to break up adhesions, which are sticky bonds that form between tissues after injury, and to help the tissue heal in a more flexible way.',
          'The movement is small and firm, usually with the thumb or fingertips, and it can be uncomfortable. The client should always say if it becomes too sharp.',
        ],
        picture: 'Brushing across the grain of a wooden board, not along it, to lift the splinters that have stuck together.',
        memoryAid: { title: 'Across, not along', text: 'Move across the fibres to free the sticky bits.' },
        onTheCouch: 'Ask the client to rate the discomfort, and keep it in a comfortable range. Note the area and the duration.',
        simpler: 'A transverse friction is a small, firm movement across the muscle fibres, not along them. It is used to help free sticky tissue after injury.',
      },
      {
        id: 'm27-l3-timing',
        heading: 'Timing, and when not to use it',
        paragraphs: [
          'Transverse frictions are usually used once the early inflammation has settled, and their timing depends on the stage of healing. Using them too early can irritate the tissue again.',
          'Avoid them over broken skin, a suspected fracture, or any area where a referral is needed first.',
        ],
        picture: 'Waiting for the paint to dry before you sand it. Sand too soon and you smudge the work.',
        memoryAid: { title: 'Settle first, then rub', text: 'Early inflammation first, friction later.' },
        onTheCouch: 'Ask how the area felt after the last session, and whether the swelling has gone down.',
        simpler: 'Transverse frictions are usually used after early inflammation has settled. Avoid them on broken skin, a suspected fracture, or where a referral is needed first.',
      },
    ],
    questions: [
      {
        id: 'm27-q3-1',
        prompt: 'In which direction does a transverse friction move?',
        options: ['Along the fibres', 'Across the fibres', 'Only up and down the spine', 'In a circle around the joint'],
        answer: 1,
        explanation: 'Transverse means across. Moving along the fibres is a different stroke, and up the spine or in a circle are not the direction.',
      },
      {
        id: 'm27-q3-2',
        prompt: 'What are adhesions?',
        options: ['Sticky bonds between tissues that form after injury', 'Bones that have fused', 'Extra blood cells', 'Skin tags'],
        answer: 0,
        explanation: 'Adhesions are sticky bonds between tissues after injury. They are not fused bones, blood cells or skin tags.',
      },
      {
        id: 'm27-q3-3',
        prompt: 'When should you avoid transverse frictions?',
        options: ['Once early inflammation has settled', 'Over broken skin', 'When the client is calm', 'During a routine session with no injury'],
        answer: 1,
        explanation: 'Broken skin is a reason to avoid them. Settled inflammation and calm clients are the usual time to use them, and routine sessions without injury are not the target.',
      },
    ],
  },
  {
    id: 'm27-l4-connective',
    module: 27,
    code: '27.4',
    title: 'Connective tissue massage: slow work on the skin and fascia',
    minutes: 20,
    reviewed: false,
    sources: [CTM, OPENSTAX_SKIN],
    sections: [
      {
        id: 'm27-l4-what',
        heading: 'Working on the layer under the skin',
        paragraphs: [
          '**Connective tissue massage** uses slow, gentle strokes on the skin and the layer just beneath it. The aim is to influence the connective tissue, and to help the skin and tissue glide more freely.',
          'Module 10 covers the skin layers and fascia. Here you use that knowledge: the skin moves over the tissue below, and the strokes are slow enough for the tissue to respond.',
        ],
        picture: 'Smoothing a crumpled bedsheet with slow hands, letting each fold relax under your palms.',
        memoryAid: { title: 'Slow strokes, glide below', text: 'Slow on the skin, and the tissue below starts to glide.' },
        onTheCouch: 'Use a slow speed, and ask the client to say if it feels too deep or too quick. Note what changes in the skin’s glide.',
        simpler: 'Connective tissue massage uses slow, gentle strokes on the skin and the layer below. It aims to help the skin and tissue glide more freely.',
      },
      {
        id: 'm27-l4-use',
        heading: 'Where it fits, and what to watch for',
        paragraphs: [
          'It suits clients who cannot tolerate deeper pressure, and it often fits well alongside other techniques. Check the skin first for any cuts, rashes or changes.',
          'Refer if the skin shows redness, heat or swelling that does not settle, or if the client has a skin condition you are unsure about.',
        ],
        picture: 'A gentle tide washing over sand, slowly, and leaving the surface smoother each time.',
        memoryAid: { title: 'Check the skin first', text: 'Look for cuts, rashes and changes before you begin.' },
        onTheCouch: 'Note the skin colour and temperature before and after. Changes in the skin are part of the record.',
        simpler: 'Check the skin before you start. Connective tissue massage suits people who prefer gentle work. Refer if the skin is red, hot or swollen and it does not settle.',
      },
    ],
    questions: [
      {
        id: 'm27-q4-1',
        prompt: 'What does connective tissue massage work on?',
        options: ['The skin and the layer just beneath it', 'Only bones', 'Only the blood', 'Only the teeth'],
        answer: 0,
        explanation: 'It works on the skin and the layer just beneath it. Bones, blood and teeth are not its target.',
      },
      {
        id: 'm27-q4-2',
        prompt: 'What is the feature of the strokes in connective tissue massage?',
        options: ['Fast and deep', 'Slow and gentle', 'Hard and sharp', 'Random and quick'],
        answer: 1,
        explanation: 'The strokes are slow and gentle, so the tissue can respond. Fast, deep or sharp strokes are not the method.',
      },
      {
        id: 'm27-q4-3',
        prompt: 'What should you check on the skin first?',
        options: ['Cuts, rashes and changes', 'The client’s shoe size', 'The colour of their car', 'Whether they have a pet'],
        answer: 0,
        explanation: 'Check for cuts, rashes and changes before you begin. The other options are not relevant to the skin check.',
      },
    ],
  },
];
