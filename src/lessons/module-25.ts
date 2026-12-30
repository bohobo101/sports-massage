import type { Lesson } from './types';

/**
 * Module 25: Shoulder, elbow, wrist and hand conditions.
 * Topics from the Level 4 learner manual, written in our own words. Facts checked by Claude against the sources below on 30 Dec 2026.
 * Claims with no source found were removed or are worded as practice advice.
 */
const SAPS = { title: 'Physiopedia, Subacromial Pain Syndrome', url: 'https://www.physio-pedia.com/Subacromial_Pain_Syndrome' };
const NHS_IMPINGE = { title: 'NHS, Shoulder impingement', url: 'https://www.nhs.uk/conditions/shoulder-impingement-syndrome/' };
const NHS_SHOULDER = { title: 'NHS, Shoulder pain', url: 'https://www.nhs.uk/symptoms/shoulder-pain/' };
const CUFF = { title: 'American Academy of Orthopaedic Surgeons, Rotator cuff tears', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/rotator-cuff-tears/' };
const FROZEN = { title: 'Physiopedia, Frozen Shoulder', url: 'https://www.physio-pedia.com/Frozen_Shoulder' };
const NHS_FROZEN = { title: 'NHS, Frozen shoulder', url: 'https://www.nhs.uk/conditions/frozen-shoulder/' };
const AAOS_FROZEN = { title: 'American Academy of Orthopaedic Surgeons, Frozen shoulder', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/frozen-shoulder/' };
const NHS_TENNIS = { title: 'NHS, Tennis elbow', url: 'https://www.nhs.uk/conditions/tennis-elbow/' };
const AAOS_TENNIS = { title: 'American Academy of Orthopaedic Surgeons, Tennis elbow', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/tennis-elbow-lateral-epicondylitis/' };
const ELBOW_EX = { title: 'Exercise for lateral elbow tendinopathy: systematic review of 30 trials, 2021 (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/33148599/' };
const NHS_CARPAL = { title: 'NHS, Carpal tunnel syndrome', url: 'https://www.nhs.uk/conditions/carpal-tunnel-syndrome/' };
const AAOS_CARPAL = { title: 'American Academy of Orthopaedic Surgeons, Carpal tunnel syndrome', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/carpal-tunnel-syndrome/' };
const FRICTION = { title: 'Physiopedia, Friction Massage', url: 'https://www.physio-pedia.com/Friction_Massage' };
const OPENSTAX_ARM = { title: 'OpenStax Anatomy and Physiology, 11.5 Muscles of the Pectoral Girdle and Upper Limbs', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs' };

export const MODULE_25_LESSONS: Lesson[] = [
  {
    id: 'm25-l1-impingement',
    module: 25,
    code: '25.1',
    title: 'Shoulder impingement and the rotator cuff',
    minutes: 20,
    reviewed: true,
    sources: [SAPS, NHS_IMPINGE, NHS_SHOULDER, CUFF, OPENSTAX_ARM],
    sections: [
      {
        id: 'm25-l1-what',
        heading: 'The space under the acromion',
        paragraphs: [
          'The **rotator cuff** is four muscles that hold the head of the humerus in the shoulder socket and help it move. Their tendons pass under the **acromion**, the bony tip of the shoulder blade. A small fluid-filled cushion, the **bursa**, sits between the tendons and the bone.',
          'In **impingement**, a tendon rubs or catches in that space as the arm lifts. Pain in the middle of the lift, often quoted as about 60 to 120 degrees, is called a **painful arc**. Many experts now say **subacromial pain**, because pinching may not be the whole story.',
        ],
        picture: 'A sandwich. The acromion is the top slice, the bursa is the soft filling, and the cuff tendons are the bottom slice.',
        memoryAid: { title: 'Bone, bursa, tendon', text: 'From the top down: the acromion, then the bursa, then the cuff tendons.' },
        onTheCouch: 'Ask the client to lift the arm slowly, and note the angle where pain starts and where it eases. Record it as a number, so you can measure change later.',
        simpler: 'The rotator cuff tendons pass under the bony tip of the shoulder blade, with a soft cushion in between. If a tendon is irritated, lifting the arm can hurt, especially in the middle of the lift.',
      },
      {
        id: 'm25-l1-signs',
        heading: 'Spotting it, and when to refer',
        paragraphs: [
          'Typical signs are pain at the top and outside of the shoulder, pain on lifting the arm, especially overhead, weakness in the arm, and pain that can be worse at night. The resisted tests in Module 23 help you compare the two sides.',
          'Suggest a GP or physiotherapist if it is no better after a few weeks. Get urgent advice for sudden or very bad pain, an arm that will not move, a change in shape, or pain after a fall. Sudden weakness after a fall may be a rotator cuff tear.',
        ],
        picture: 'A cupboard door that scrapes every time you open it wide. It is not broken, but it needs a look.',
        memoryAid: { title: 'Overhead hurts, night aches', text: 'Pain reaching up, and pain that can be worse at night.' },
        onTheCouch: 'Encourage the client to keep the shoulder moving within comfort, and to cut down on repeated overhead work for now. Stopping all movement can slow recovery.',
        simpler: 'Impingement hurts most when reaching overhead, and it can ache at night. A sudden weakness after a fall needs a doctor.',
      },
    ],
    questions: [
      {
        id: 'm25-q1-1',
        prompt: 'Which bone lies above the rotator cuff tendons where they can be irritated?',
        options: ['The acromion', 'The ulna', 'The patella', 'The sternum'],
        answer: 0,
        explanation: 'The tendons pass under the acromion, the bony tip of the shoulder blade. The ulna is in the forearm, the patella is the kneecap and the sternum is the breastbone.',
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
      {
        id: 'm25-q1-4',
        prompt: 'Where does the bursa sit?',
        options: ['Between the acromion and the cuff tendons', 'Inside the elbow joint', 'Beneath the shoulder blade, against the ribs only', 'Inside the tendon'],
        answer: 0,
        explanation: 'The bursa cushions the tendons from the bone above. It is tempting to place it below the tendons, but its job is to stop them rubbing on the acromion.',
      },
    ],
  },
  {
    id: 'm25-l2-frozen-shoulder',
    module: 25,
    code: '25.2',
    title: 'Frozen shoulder: stiff and slow',
    minutes: 20,
    reviewed: true,
    sources: [FROZEN, NHS_FROZEN, AAOS_FROZEN],
    sections: [
      {
        id: 'm25-l2-what',
        heading: 'What frozen shoulder is',
        paragraphs: [
          '**Frozen shoulder**, or adhesive capsulitis, is a condition where the capsule around the shoulder joint becomes inflamed, thick and tight. The shoulder is painful and stiff, and turning the arm outwards is usually affected most. It is more common in people with diabetes.',
          'It is often described in three stages: **freezing** (pain builds), **frozen** (pain eases but stiffness stays) and **thawing** (movement slowly returns). The stages overlap and vary a lot. It can take months or years, and some people are left with some stiffness.',
        ],
        picture: 'A pond in winter. It freezes slowly, stays solid for a while, and thaws in its own time, whatever the calendar says.',
        memoryAid: { title: 'Freeze, frozen, thaw', text: 'Pain builds, stiffness stays, movement returns.' },
        onTheCouch: 'Test active and passive movement on both sides. In frozen shoulder both are limited, because the capsule itself is tight.',
        simpler: 'In frozen shoulder, the bag around the joint gets thick and tight, so the shoulder is painful and stiff. It usually gets sore first, then stiff, then slowly loosens. This can take months or years.',
      },
      {
        id: 'm25-l2-care',
        heading: 'Care, and what to avoid',
        paragraphs: [
          'Gentle movement within comfort is the aim. Keeping the shoulder still makes the pain worse, but strenuous exercise can too. In the painful stage, simple pain-free exercise may work better than intensive treatment.',
          'Night pain is common in frozen shoulder, so ask about sleep. Suggest a GP if the client has no diagnosis, or if pain and stiffness are not going away. A shoulder that is hot, badly swollen or changed in shape needs urgent advice.',
        ],
        picture: 'Opening a jar that has stuck. Gentle, steady pressure works, and force only makes the lid slip.',
        memoryAid: { title: 'Move it, never force it', text: 'Stillness makes it worse, and so does force. Stay in the comfortable middle.' },
        onTheCouch: 'Ask the client how they felt after the last session, and if pain was worse the next day, adjust the pressure and range.',
        simpler: 'Keep a frozen shoulder moving gently, and never force it. Night pain is common. A hot, badly swollen shoulder needs urgent medical advice.',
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
        prompt: 'What is the best approach to movement in the painful stage?',
        options: ['Force it through the stiffness', 'Keep it moving gently, within comfort', 'Keep it completely still in a sling', 'Use heavy weights'],
        answer: 1,
        explanation: 'Gentle, comfortable movement is best. Keeping it still makes the pain worse, and forcing it or lifting heavy weights can flare it up.',
      },
      {
        id: 'm25-q2-3',
        prompt: 'Which feature is not usual in frozen shoulder and needs urgent advice?',
        options: ['Pain at night', 'A hot, badly swollen shoulder', 'Difficulty turning the arm outwards', 'Slow progress over months'],
        answer: 1,
        explanation: 'Heat and marked swelling do not fit the usual pattern. Night pain, trouble turning the arm outwards and slow progress are all typical.',
      },
      {
        id: 'm25-q2-4',
        prompt: 'Which condition makes frozen shoulder more common?',
        options: ['Diabetes', 'Hay fever', 'Short sight', 'Tennis elbow'],
        answer: 0,
        explanation: 'Frozen shoulder is more common in people with diabetes, although nobody is sure why. The others have no known link in the sources for this lesson.',
      },
    ],
  },
  {
    id: 'm25-l3-elbow',
    module: 25,
    code: '25.3',
    title: 'Tennis elbow: the outside of the elbow',
    minutes: 20,
    reviewed: true,
    sources: [NHS_TENNIS, AAOS_TENNIS, ELBOW_EX, OPENSTAX_ARM],
    sections: [
      {
        id: 'm25-l3-what',
        heading: 'Where the pain is, and why',
        paragraphs: [
          '**Tennis elbow**, or lateral epicondylitis, is pain on the outer side of the elbow. It involves the tendons that straighten the wrist and fingers, which start on the bony bump on the outside of the elbow, the **lateral epicondyle**. The tendon most often involved belongs to extensor carpi radialis brevis.',
          'It is usually linked to overuse. Gripping, twisting and repeated wrist movements at work, at a keyboard, or in sport can all bring it on, and sometimes there is no clear cause.',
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
          'The first step is to cut down the activities that make it worse, then build strength with exercises for the wrist and forearm. A review of 30 trials found that exercise helps more than passive treatment, but that the effect is small. Massage is sometimes used alongside exercise.',
          'Suggest a GP if it still hurts after at least two weeks of rest and self-care. Refer sooner for numbness, tingling, or an elbow that is hot and badly swollen, because these do not fit simple tennis elbow.',
        ],
        picture: 'A shopping bag that is too heavy. Carry less for a while, then add a little back as your arm gets stronger.',
        memoryAid: { title: 'Manage the load, build slowly', text: 'Less load for now, more strength over time.' },
        onTheCouch: 'Ask what the client lifts each day, and suggest a change they can make at once.',
        simpler: 'Cut down what makes it hurt, then build strength slowly. See a GP if it is no better after two weeks of self-care. Numbness or tingling needs a check sooner.',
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
        prompt: 'What does the research say about exercise for tennis elbow?',
        options: ['It cures everyone quickly', 'It helps more than passive treatment, but the effect is small', 'It always makes it worse', 'It only works for tennis players'],
        answer: 1,
        explanation: 'A review of 30 trials found a small benefit over passive treatment. Quick cures are not realistic, and most people with tennis elbow do not play tennis.',
      },
      {
        id: 'm25-q3-4',
        prompt: 'Which test is most likely to bring on tennis elbow pain?',
        options: ['Straightening the wrist against resistance', 'Bending the knee', 'Shrugging the shoulders', 'Turning the head'],
        answer: 0,
        explanation: 'Straightening the wrist against resistance loads the wrist extensor tendons, which start at the sore spot. The other movements do not use them.',
      },
    ],
  },
  {
    id: 'm25-l4-wrist-hand',
    module: 25,
    code: '25.4',
    title: 'Carpal tunnel: tingling in the hand',
    minutes: 20,
    reviewed: true,
    sources: [NHS_CARPAL, AAOS_CARPAL, FRICTION],
    sections: [
      {
        id: 'm25-l4-what',
        heading: 'What squeezes the median nerve',
        paragraphs: [
          'The **carpal tunnel** is a narrow passage at the wrist, formed by the small carpal bones and a strong band across the palm side. The **median nerve** and nine tendons that bend the fingers and thumb pass through it.',
          'In **carpal tunnel syndrome**, the nerve is squeezed in that tunnel. It causes tingling, numbness or pain in the thumb, index and middle fingers, and the thumb side of the ring finger. It is often worse at night.',
        ],
        picture: 'A packed lift. Nine tendons and one nerve share a small space, and when things swell, the nerve gets squashed.',
        memoryAid: { title: 'Three and a half fingers', text: 'Thumb, index, middle and half the ring finger. The little finger is left out.' },
        onTheCouch: 'Ask which fingers tingle, and when it is worst. Night tingling that wakes the client is a clue to note.',
        simpler: 'The median nerve runs through a narrow tunnel at the wrist. If it is squeezed, the thumb, index and middle fingers can tingle or go numb, often at night.',
      },
      {
        id: 'm25-l4-care',
        heading: 'Care and referral',
        paragraphs: [
          'A wrist splint worn at night is a usual first step. It keeps the wrist straight, which takes pressure off the nerve, and it may take up to six weeks to help. Cutting down on forceful gripping, vibration and repeated wrist bending also helps.',
          'Do not press or use friction over the tunnel, because pressure on the nerve can bring the symptoms on. Suggest a GP if symptoms are getting worse or not going away. Constant numbness, a weak thumb, or thinning of the muscle at the base of the thumb needs prompt attention.',
        ],
        picture: 'A drinking straw. Bend it and nothing gets through. Keep it straight and the drink flows.',
        memoryAid: { title: 'Straight wrist, sound sleep', text: 'A straight wrist at night takes pressure off the nerve.' },
        onTheCouch: 'Ask how the client sleeps. Many people sleep with their wrists bent, which can wake them with tingling.',
        simpler: 'A splint that keeps the wrist straight at night is a good first step. Do not press on the front of the wrist. See a GP if it gets worse, or if the thumb is weak.',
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
        prompt: 'Which finger is usually spared in carpal tunnel syndrome?',
        options: ['The thumb', 'The index finger', 'The middle finger', 'The little finger'],
        answer: 3,
        explanation: 'The median nerve supplies the thumb, index, middle and half of the ring finger. The little finger is supplied by a different nerve, so tingling there suggests another cause.',
      },
      {
        id: 'm25-q4-3',
        prompt: 'Why should you avoid pressing on the carpal tunnel?',
        options: ['It is too cold', 'Pressure on the nerve can bring on the symptoms', 'It makes the wrist bigger', 'The bones there are soft'],
        answer: 1,
        explanation: 'Pressing over the median nerve can set off tingling. Doctors do this briefly as a test, but it is not a treatment.',
      },
      {
        id: 'm25-q4-4',
        prompt: 'What does a night splint do for carpal tunnel syndrome?',
        options: ['Keeps the wrist straight', 'Stretches the tendons', 'Warms the hand', 'Bends the wrist fully'],
        answer: 0,
        explanation: 'A straight wrist takes pressure off the nerve. A bent wrist does the opposite, and the splint is not there to stretch or warm anything.',
      },
    ],
  },
];
