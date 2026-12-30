import type { Lesson } from './types';

/**
 * Module 29: Hand and chest conditions from the Level 4 manual.
 * Written in our own words. Facts checked by Claude against the NHS pages listed on 30 Dec 2026.
 */
const NHS_TRIGGER = { title: 'NHS, Trigger finger', url: 'https://www.nhs.uk/conditions/trigger-finger/' };
const NHS_DUPUYTREN = { title: 'NHS, Dupuytren’s contracture: treatment', url: 'https://www.nhs.uk/conditions/dupuytrens-contracture/treatment/' };
const NHS_TOS = { title: 'NHS, Thoracic outlet syndrome', url: 'https://www.nhs.uk/conditions/thoracic-outlet-syndrome/' };

export const MODULE_29_LESSONS: Lesson[] = [
  {
    id: 'm29-l1-trigger-finger',
    module: 29,
    code: '29.1',
    title: 'Trigger finger: the catch and the click',
    minutes: 15,
    reviewed: true,
    sources: [NHS_TRIGGER],
    sections: [
      {
        id: 'm29-l1-what',
        heading: 'What it feels like',
        paragraphs: [
          'In trigger finger, a finger or thumb gets stuck in a bent position, then clicks or pops as it straightens. The main sign is that catch, which is often worse in the morning.',
          'The cause is often not known. A tendon in the finger or thumb thickens, so it catches when the finger bends. People over 40, and people with diabetes or rheumatoid arthritis, are more likely to get it.',
        ],
        picture: 'A trigger on a gun: it catches, then lets go with a click.',
        memoryAid: { title: 'Catch and click', text: 'Stuck bent, then a click as it straightens.' },
        onTheCouch: 'Ask the client to show you the catch, and note whether the click is painful or just noisy.',
        simpler: 'A finger gets stuck bent and then clicks as it straightens. It is often worse in the morning, and it is more common after 40.',
      },
      {
        id: 'm29-l1-care',
        heading: 'What to do',
        paragraphs: [
          'It can get better on its own. Avoiding activities that make it worse and taking painkillers such as ibuprofen are common first steps. Treatments include splinting, steroid injections, and surgery if other treatments fail.',
          'Refer the client to a GP if it does not get better, or if it stops them doing daily activities.',
        ],
        onTheCouch: 'Do not force a stuck finger. Refer if the client cannot use their hand for daily tasks.',
        picture: 'A traffic light that stays on amber: watch it, do not run it.',
        memoryAid: { title: 'Ask for help when it sticks', text: 'Stuck for weeks or stopping daily life means a GP.' },
        simpler: 'Trigger finger can settle on its own. Refer the client to a GP if it does not improve or stops them doing everyday things.',
      },
    ],
    questions: [
      {
        id: 'm29-q1-1',
        prompt: 'What is the main sign of trigger finger?',
        options: ['A finger that gets stuck bent, then clicks as it straightens', 'Numbness across the whole hand all day', 'A blue fingertip after cold weather', 'A painless lump on the palm only'],
        answer: 0,
        explanation: 'The typical sign is a finger or thumb that catches in a bent position and clicks or pops as it straightens.',
      },
      {
        id: 'm29-q1-2',
        prompt: 'Which group is more likely to develop trigger finger?',
        options: ['Under 10s', 'People over 40, and people with diabetes or rheumatoid arthritis', 'Only people who play the piano', 'Only people with a broken wrist'],
        answer: 1,
        explanation: 'The NHS lists people over 40 and people with diabetes or rheumatoid arthritis as more likely to get it.',
      },
      {
        id: 'm29-q1-3',
        prompt: 'When should the client see a GP?',
        options: ['Never', 'If it does not get better or stops daily activities', 'Only after six years', 'Only if they cannot feel the finger at all'],
        answer: 1,
        explanation: 'The NHS advises seeing a GP if symptoms do not improve or stop usual daily activities.',
      },
      {
        id: 'm29-q1-4',
        prompt: 'What is a sensible therapist action with a stuck finger?',
        options: ['Snap it straight', 'Refer if it affects daily tasks and do not force the finger', 'Massage it hard until it clicks', 'Tell the client it is nothing'],
        answer: 1,
        explanation: 'Never force the finger. Refer when it affects daily life.',
      },
    ],
  },
  {
    id: 'm29-l2-dupuytren',
    module: 29,
    code: '29.2',
    title: 'Dupuytren’s contracture: the palm that pulls',
    minutes: 15,
    reviewed: true,
    sources: [NHS_DUPUYTREN],
    sections: [
      {
        id: 'm29-l2-what',
        heading: 'What happens',
        paragraphs: [
          'In Dupuytren’s contracture, one or more fingers slowly bend towards the palm. It usually starts as lumps, dimples or ridges in the palm. The ring and little fingers are most often affected, and it is often in both hands.',
          'Pain is uncommon, but the bent finger can stop the hand lying flat or limit daily tasks.',
        ],
        picture: 'A rope in the palm that slowly pulls a finger down.',
        memoryAid: { title: 'Palm lumps, ring and little', text: 'Lumps in the palm, most often the ring and little fingers.' },
        onTheCouch: 'Ask the client to try laying the hand flat on the couch, and note whether it lies flat.',
        simpler: 'Dupuytren’s makes fingers slowly bend towards the palm. It starts with lumps in the palm, mostly in the ring and little fingers.',
      },
      {
        id: 'm29-l2-treatment',
        heading: 'Treatment and referral',
        paragraphs: [
          'Early cases usually need no treatment. A GP may refer if the finger stops the hand lying flat or affects daily tasks. The NHS lists surgery to remove the tissue (fasciectomy), a needle treatment (needle fasciotomy), and surgery that also removes skin (dermofasciectomy).',
        ],
        onTheCouch: 'Note the lumps and the bent finger in the consultation, then refer. Do not work deep into a palm with a contracture without medical advice.',
        picture: 'A bridge that can be repaired, but only when the damage matters.',
        memoryAid: { title: 'Watch, then refer', text: 'Early on, watch. When the hand stops working, refer.' },
        simpler: 'Early Dupuytren’s often needs no treatment. If the hand becomes hard to use, the GP can refer to a specialist for treatment such as surgery or needles.',
      },
    ],
    questions: [
      {
        id: 'm29-q2-1',
        prompt: 'Which fingers are most often affected by Dupuytren’s contracture?',
        options: ['Thumb and index', 'Ring and little', 'Middle only', 'All five equally'],
        answer: 1,
        explanation: 'The ring and little fingers are the most common to be affected.',
      },
      {
        id: 'm29-q2-2',
        prompt: 'What does Dupuytren’s usually start as?',
        options: ['A blister', 'Lumps, dimples or ridges in the palm', 'A rash between the fingers', 'A bruise under the nail'],
        answer: 1,
        explanation: 'It usually starts as lumps, dimples or ridges in the palm.',
      },
      {
        id: 'm29-q2-3',
        prompt: 'When would a GP usually refer for specialist care?',
        options: ['At the first lump', 'When a bent finger stops the hand lying flat or affects daily tasks', 'Only after a broken bone', 'Never'],
        answer: 1,
        explanation: 'Referral is advised when the bent finger stops the hand lying flat or affects daily life.',
      },
      {
        id: 'm29-q2-4',
        prompt: 'Which is one of the NHS treatment options?',
        options: ['Needle fasciotomy', 'A cure with cold water', 'Daily stretching of the whole arm only', 'Antibiotics'],
        answer: 0,
        explanation: 'Needle fasciotomy is one of the three main options, alongside fasciectomy and dermofasciectomy.',
      },
    ],
  },
  {
    id: 'm29-l3-tos',
    module: 29,
    code: '29.3',
    title: 'Thoracic outlet syndrome: the squeezed nerves',
    minutes: 15,
    reviewed: true,
    sources: [NHS_TOS],
    sections: [
      {
        id: 'm29-l3-what',
        heading: 'Where it happens and what it feels like',
        paragraphs: [
          'Thoracic outlet syndrome happens when nerves or blood vessels are squashed in the space at the top of the ribs. Symptoms can include pain in the neck, shoulder, arm or hand, numbness or pins and needles, weakness, swelling, and colour changes in the hand.',
          'Causes include tight muscles or ligaments, poor posture, injury, repetitive arm movements, and an extra rib in some people.',
        ],
        picture: 'A hose squeezed where it leaves the tap: the flow gets stuck behind the squeeze.',
        memoryAid: { title: 'Squeezed at the top', text: 'Nerves and vessels pinched at the top of the ribs.' },
        onTheCouch: 'Numbness, colour change or swelling in the arm is a reason to refer, not to massage the area.',
        simpler: 'The nerves and blood vessels at the top of the ribs can get squeezed. This can cause pain, numbness and weakness in the arm and hand.',
      },
      {
        id: 'm29-l3-care',
        heading: 'What the therapist does',
        paragraphs: [
          'Physiotherapy often helps with stretching and strengthening. The NHS says surgery may be considered if nerve symptoms persist despite physiotherapy, if blood vessels are badly affected, or if the cause is an injury or an extra rib.',
          'Your role is to spot the signs, avoid working on the affected area until a clinician has seen the client, and refer.',
        ],
        picture: 'A referee who blows the whistle and calls for the doctor.',
        memoryAid: { title: 'Spot it, stop it, send it', text: 'Spot the signs, stop the area, send the client to a clinician.' },
        onTheCouch: 'Ask about arm symptoms at the start of each session, and note any change.',
        simpler: 'If a client has arm numbness, weakness or colour change, refer them to a doctor. Physiotherapy is often the first treatment.',
      },
    ],
    questions: [
      {
        id: 'm29-q3-1',
        prompt: 'Where does the squeeze happen in thoracic outlet syndrome?',
        options: ['The knee', 'The space at the top of the ribs', 'The heel', 'The wrist only'],
        answer: 1,
        explanation: 'Nerves or blood vessels are squeezed at the thoracic outlet, the space at the top of the ribs.',
      },
      {
        id: 'm29-q3-2',
        prompt: 'Which is a symptom of thoracic outlet syndrome?',
        options: ['Numbness, tingling or weakness in the arm or hand', 'Sudden loss of hearing', 'Dry eyes', 'Tooth decay'],
        answer: 0,
        explanation: 'Numbness, tingling and weakness in the arm or hand are typical symptoms.',
      },
      {
        id: 'm29-q3-3',
        prompt: 'What is the first treatment the NHS usually mentions?',
        options: ['Immediate surgery', 'Physiotherapy with stretching and strengthening', 'Ice only', 'Nothing'],
        answer: 1,
        explanation: 'Physiotherapy to teach stretching and strengthening is the first treatment, with surgery if symptoms persist.',
      },
      {
        id: 'm29-q3-4',
        prompt: 'A client has arm numbness and colour change. What should you do?',
        options: ['Deep massage the shoulder', 'Refer to a doctor and avoid working on the affected area', 'Ignore it', 'Tell them to exercise harder'],
        answer: 1,
        explanation: 'Refer, and avoid the affected area until a clinician has assessed the client.',
      },
    ],
  },
];
