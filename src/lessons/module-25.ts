import type { Lesson } from './types';

/**
 * Module 25: Shoulder, elbow, wrist and hand conditions. Drafted 29 Dec 2026 from the Level 4 learner manual's topics (Unit 1 conditions),
 * written in our own words. Facts are NOT yet checked against the sources below: reviewed is false until Claude checks each one.
 */
const IMPINGE = { title: 'Physiopedia, Shoulder Impingement Syndrome', url: 'https://www.physio-pedia.com/Shoulder_Impingement_Syndrome' };
const FROZEN = { title: 'Physiopedia, Frozen Shoulder', url: 'https://www.physio-pedia.com/Frozen_Shoulder' };
const LATERAL = { title: 'Physiopedia, Lateral Epicondylalgia', url: 'https://www.physio-pedia.com/Lateral_Epicondylalgia' };
const CARPAL = { title: 'Physiopedia, Carpal Tunnel Syndrome', url: 'https://www.physio-pedia.com/Carpal_Tunnel_Syndrome' };
const OPENSTAX_SHOULDER = { title: 'OpenStax Anatomy and Physiology, 9.6 Anatomy of Selected Synovial Joints', url: 'https://openstax.org/books/anatomy-and-physiology/pages/9-6-anatomy-of-selected-synovial-joints' };
const OPENSTAX_ARM = { title: 'OpenStax Anatomy and Physiology, 11.5 Muscles of the Pectoral Girdle and Upper Limbs', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs' };

export const MODULE_25_LESSONS: Lesson[] = [
  {
    id: 'm25-l1-impingement',
    module: 25,
    code: '25.1',
    title: 'Shoulder impingement and the rotator cuff',
    minutes: 20,
    reviewed: false,
    sources: [IMPINGE, OPENSTAX_SHOULDER, OPENSTAX_ARM],
    sections: [
      {
        id: 'm25-l1-what',
        heading: 'What gets squeezed',
        paragraphs: [
          'The **rotator cuff** is four muscles that hold the head of the humerus in the shoulder socket and help it move. The tendons of these muscles pass through a narrow space under the acromion, the bony tip of the shoulder blade.',
          'In **impingement**, those tendons and the bursa beneath them are pinched in that space, especially when the arm is lifted overhead. The pain tends to appear in a painful arc, usually between about 60 and 120 degrees of lift.',
        ],
        picture: 'A coat hanger stuck under a door frame. Lift the hanger high enough and the hook jams under the frame.',
        memoryAid: { title: 'Pinched under the peak', text: 'Tendons pinched under the acromion, in the painful arc.' },
        onTheCouch: 'Ask the client to lift the arm slowly, and note the angle where pain starts and where it eases. Record it as a number, so you can measure change later.',
        simpler: 'The rotator cuff tendons run through a narrow gap under the bony tip of the shoulder blade. When the arm is lifted, they can get pinched there, which causes pain.',
      },
      {
        id: 'm25-l1-signs',
        heading: 'Spotting it, and when to refer',
        paragraphs: [
          'Typical signs include pain on lifting or reaching overhead, pain at night when lying on the shoulder, and weakness on some resisted tests. The rotator cuff tests in Module 23 help you compare the two sides.',
          'Refer if there is sudden weakness after a fall, a suspected full tear, or no improvement after a few weeks of appropriate care.',
        ],
        picture: 'A cupboard door that scrapes every time you open it wide. It is not broken, but it needs a look.',
        memoryAid: { title: 'Overhead hurts, night aches', text: 'Pain reaching up, pain lying on it at night.' },
        onTheCouch: 'Compare the two sides with resisted testing. Weakness on one side only is worth noting, and sudden weakness after a fall is a referral.',
        simpler: 'Impingement hurts most when reaching overhead, and it can ache at night. A sudden weakness after a fall needs a doctor.',
      },
    ],
    questions: [
      {
        id: 'm25-q1-1',
        prompt: 'Where are the rotator cuff tendons pinched in impingement?',
        options: ['Under the acromion', 'Inside the elbow', 'Behind the knee', 'In the wrist'],
        answer: 0,
        explanation: 'The tendons pass under the acromion, the bony tip of the shoulder blade. The elbow, knee and wrist are not part of the shoulder.',
      },
      {
        id: 'm25-q1-2',
        prompt: 'A client has sudden weakness in the shoulder after a fall. What is the right action?',
        options: ['Massage it gently', 'Refer for medical assessment', 'Stretch the arm overhead', 'Wait a year'],
        answer: 1,
        explanation: 'Sudden weakness after a fall may mean a tear, so refer. Massage, stretching overhead and waiting all risk harm.',
      },
      {
        id: 'm25-q1-3',
        prompt: 'Which group of muscles is the rotator cuff?',
        options: ['Four muscles that hold the head of the humerus in the socket', 'The biceps and triceps', 'The calf muscles', 'The neck extensors'],
        answer: 0,
        explanation: 'The rotator cuff is four muscles that hold the humeral head in the socket. The biceps and triceps are arm muscles outside the cuff, and the others are elsewhere.',
      },
    ],
  },
  {
    id: 'm25-l2-frozen-shoulder',
    module: 25,
    code: '25.2',
    title: 'Frozen shoulder: stiff and slow',
    minutes: 20,
    reviewed: false,
    sources: [FROZEN, OPENSTAX_SHOULDER],
    sections: [
      {
        id: 'm25-l2-what',
        heading: 'What frozen shoulder is',
        paragraphs: [
          '**Frozen shoulder**, or adhesive capsulitis, is a condition where the capsule around the shoulder joint becomes thick and tight. Movement is limited in all directions, not only in one.',
          'It tends to go through stages: a painful stage, then a stiff stage, then a recovering stage. The whole course can last a long time, often more than a year.',
        ],
        picture: 'A bag with a drawstring pulled tight from all sides. Nothing moves freely until it slowly loosens again.',
        memoryAid: { title: 'Pain, stiff, slowly free', text: 'Three stages, and the stiff stage is the longest.' },
        onTheCouch: 'Note which directions are limited, and compare with the other side. A limit in all directions is a different pattern from impingement, which is usually painful only in one arc.',
        simpler: 'Frozen shoulder is when the joint capsule gets thick and tight, so the shoulder moves less in every direction. It usually goes through a painful stage, then a stiff stage, then slowly loosens.',
      },
      {
        id: 'm25-l2-care',
        heading: 'Care, and what to avoid',
        paragraphs: [
          'Gentle, pain-aware movement and comfort-led work are usually the focus, with a medical plan in place. Avoid forcing a stiff shoulder, because force can flare the pain.',
          'Refer if the client has not been seen before, if the shoulder is also hot and swollen, or if night pain wakes them and does not settle.',
        ],
        picture: 'Opening a jar that has stuck. Gentle, steady pressure works, and force only makes the lid slip.',
        memoryAid: { title: 'Gentle opens, force flares', text: 'Gentle, steady and pain-aware. Never force a stiff shoulder.' },
        onTheCouch: 'Ask the client how they felt after the last session, and if pain was worse the next day, adjust the pressure and range.',
        simpler: 'Treat a frozen shoulder gently, and never force it, because force can make the pain worse. Refer if the shoulder is hot and swollen, or if night pain keeps the client awake.',
      },
    ],
    questions: [
      {
        id: 'm25-q2-1',
        prompt: 'What is the main change in frozen shoulder?',
        options: ['The capsule around the joint becomes thick and tight', 'The bone breaks', 'The skin turns blue', 'The nerve is cut'],
        answer: 0,
        explanation: 'The joint capsule thickens and tightens. Bone fracture, skin colour and a cut nerve are not features of frozen shoulder.',
      },
      {
        id: 'm25-q2-2',
        prompt: 'Why should you never force a stiff shoulder?',
        options: ['Force makes the shoulder grow', 'Force can flare the pain', 'Force cures it at once', 'Force is a legal requirement'],
        answer: 1,
        explanation: 'Force can flare the pain and set the client back. It does not cure the condition quickly, and no law requires it.',
      },
      {
        id: 'm25-q2-3',
        prompt: 'Which feature suggests a referral is needed?',
        options: ['Stiffness in all directions', 'The shoulder is hot and swollen', 'Pain after a long walk', 'Stiffness in the morning'],
        answer: 1,
        explanation: 'Heat and swelling need a medical check. Stiffness in all directions and mild morning stiffness are part of the usual pattern.',
      },
    ],
  },
  {
    id: 'm25-l3-elbow',
    module: 25,
    code: '25.3',
    title: 'Tennis elbow: the outside of the elbow',
    minutes: 20,
    reviewed: false,
    sources: [LATERAL, OPENSTAX_ARM],
    sections: [
      {
        id: 'm25-l3-what',
        heading: 'Where the pain is, and why',
        paragraphs: [
          '**Tennis elbow**, or lateral epicondylalgia, is pain on the outer side of the elbow. It is linked to the tendons of the wrist extensor muscles, which start on the outer bump of the upper arm bone.',
          'The pain comes from overuse and load on those tendons. Gripping, lifting and repeated wrist extension are common causes, and tennis is only one of them.',
        ],
        picture: 'A rope tied to a tree, pulled over and over again. The knot at the tree is the part that gets sore.',
        memoryAid: { title: 'Outside bump, wrist back', text: 'The pain is on the outside bump of the elbow, and the wrist extensors are the team behind it.' },
        onTheCouch: 'Ask how the client grips, lifts and types. Find the bump on the outside of the elbow and compare it with the other side.',
        simpler: 'Tennis elbow is pain on the outside of the elbow, where the wrist-back muscles join the bone. It is caused by repeated gripping and lifting, not only by tennis.',
      },
      {
        id: 'm25-l3-treat',
        heading: 'Load, not just rest',
        paragraphs: [
          'Care usually focuses on managing load, with gradual strengthening as the pain allows. Massage can help the surrounding tissue, but it does not replace a plan for the load.',
          'Refer if the pain is severe at night, if there is numbness or weakness in the hand, or if the elbow is hot and swollen.',
        ],
        picture: 'A shopping bag that is too heavy. You can rest your arm, but you also need to carry less each day until the handles get stronger.',
        memoryAid: { title: 'Manage the load, build slowly', text: 'Less load for now, more strength over time.' },
        onTheCouch: 'Ask what the client lifts each day, and suggest a change they can make at once.',
        simpler: 'Tennis elbow gets better when the load on the tendon is managed and strength is built slowly. Refer if there is numbness in the hand or night pain.',
      },
    ],
    questions: [
      {
        id: 'm25-q3-1',
        prompt: 'Where is tennis elbow pain felt?',
        options: ['The inside of the elbow', 'The outer side of the elbow', 'The back of the upper arm', 'The palm'],
        answer: 1,
        explanation: 'Tennis elbow is on the outer side of the elbow. The inner side has a different condition, and the back of the arm and the palm are not the site.',
      },
      {
        id: 'm25-q3-2',
        prompt: 'Which muscles’ tendons are linked to tennis elbow?',
        options: ['The wrist extensors', 'The calf muscles', 'The neck flexors', 'The diaphragm'],
        answer: 0,
        explanation: 'The wrist extensors, which start on the outer bump of the upper arm bone, are linked to tennis elbow. The calf, neck and diaphragm are not involved.',
      },
      {
        id: 'm25-q3-3',
        prompt: 'What is the main focus of care for tennis elbow?',
        options: ['Only deep massage', 'Managing the load, with gradual strengthening', 'Never moving the arm', 'Cracking the elbow'],
        answer: 1,
        explanation: 'Load management and gradual strengthening are the focus. Deep massage alone, never moving the arm and cracking the joint are not the plan.',
      },
    ],
  },
  {
    id: 'm25-l4-wrist-hand',
    module: 25,
    code: '25.4',
    title: 'Carpal tunnel: tingling in the hand',
    minutes: 20,
    reviewed: false,
    sources: [CARPAL, OPENSTAX_ARM],
    sections: [
      {
        id: 'm25-l4-what',
        heading: 'What squeezes the median nerve',
        paragraphs: [
          'The **carpal tunnel** is a narrow passage at the wrist, formed by the carpal bones and a strong band across the top. The **median nerve** and the flexor tendons pass through it.',
          'In **carpal tunnel syndrome**, the nerve is squeezed in that tunnel. It causes tingling, numbness or pain in the thumb, index and middle fingers, often worse at night.',
        ],
        picture: 'A busy corridor with too many people going through at once. The one person at the back gets squeezed.',
        memoryAid: { title: 'Thumb, index, middle: the median', text: 'The median nerve feeds the thumb side of the hand, so tingling there points to the tunnel.' },
        onTheCouch: 'Ask which fingers tingle, and when it is worst. Night tingling that wakes the client is a clue to note.',
        simpler: 'Carpal tunnel is when the nerve that runs into the hand is squeezed at the wrist. It causes tingling or numbness in the thumb, index and middle fingers.',
      },
      {
        id: 'm25-l4-care',
        heading: 'Care and referral',
        paragraphs: [
          'Care can include advice on wrist position, managing repeated work, and gentle work on the forearm and wrist. Avoid pressing directly on the tunnel itself.',
          'Refer if there is constant numbness, weakness or wasting of the thumb muscles, or if symptoms are getting worse despite care.',
        ],
        picture: 'A bent hose that restricts the flow. Straighten the hose and let the water through, rather than squeezing harder.',
        memoryAid: { title: 'Straight wrist, light touch', text: 'Keep the wrist neutral, and treat the forearm gently.' },
        onTheCouch: 'Ask how the client types, grips and sleeps. Night wrist position is often the easiest thing to change.',
        simpler: 'For carpal tunnel, gentle treatment of the forearm and advice on wrist position can help. Refer if there is constant numbness or weakness in the thumb.',
      },
    ],
    questions: [
      {
        id: 'm25-q4-1',
        prompt: 'Which nerve is squeezed in carpal tunnel syndrome?',
        options: ['Radial nerve', 'Median nerve', 'Sciatic nerve', 'Femoral nerve'],
        answer: 1,
        explanation: 'The median nerve passes through the carpal tunnel. The radial nerve, sciatic nerve and femoral nerve are not in the wrist tunnel.',
      },
      {
        id: 'm25-q4-2',
        prompt: 'Which fingers are typically affected by carpal tunnel tingling?',
        options: ['The little finger only', 'The thumb, index and middle fingers', 'The big toe', 'All the toes'],
        answer: 1,
        explanation: 'The thumb, index and middle fingers are the typical pattern. The little finger and the toes are not usually affected.',
      },
      {
        id: 'm25-q4-3',
        prompt: 'Why should you avoid pressing directly on the carpal tunnel?',
        options: ['It is too cold', 'Direct pressure on a squeezed nerve can make symptoms worse', 'It makes the wrist bigger', 'It has no effect at all'],
        answer: 1,
        explanation: 'Pressing on a squeezed nerve can make symptoms worse. The other reasons are not true.',
      },
    ],
  },
];
