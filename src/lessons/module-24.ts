import type { Lesson } from './types';

/**
 * Module 24: Spinal and pelvic-hip conditions. Drafted 29 Dec 2026 from the Level 4 learner manual's topics (Unit 1 conditions),
 * written in our own words. Partly checked on 29 Dec 2026: the OpenStax claims are confirmed; the Physiopedia pages returned HTTP 403, so those claims are unchecked. reviewed stays false.
 */
const DISC = { title: 'Physiopedia, Disc Herniation', url: 'https://www.physio-pedia.com/Disc_Herniation' };
const WAD = { title: 'Physiopedia, Whiplash Associated Disorders', url: 'https://www.physio-pedia.com/Whiplash_Associated_Disorders' };
const LCS = { title: 'Physiopedia, Lower Crossed Syndrome', url: 'https://www.physio-pedia.com/Lower_Crossed_Syndrome' };
const SCIATIC = { title: 'Physiopedia, Sciatica', url: 'https://www.physio-pedia.com/Sciatica' };
const OPENSTAX_COLUMN = { title: 'OpenStax Anatomy and Physiology, 7.3 The Vertebral Column', url: 'https://openstax.org/books/anatomy-and-physiology/pages/7-3-the-vertebral-column' };
const OPENSTAX_NERVOUS = { title: 'OpenStax Anatomy and Physiology, 13.4 The Peripheral Nervous System', url: 'https://openstax.org/books/anatomy-and-physiology/pages/13-4-the-peripheral-nervous-system' };

export const MODULE_24_LESSONS: Lesson[] = [
  {
    id: 'm24-l1-disc',
    module: 24,
    code: '24.1',
    title: 'Disc herniation: the slipped disc',
    minutes: 20,
    reviewed: false,
    sources: [DISC, OPENSTAX_COLUMN, OPENSTAX_NERVOUS],
    sections: [
      {
        id: 'm24-l1-what',
        heading: 'What a disc is, and what goes wrong',
        paragraphs: [
          'Between most vertebrae sits a disc: a tough outer ring, called the **annulus fibrosus**, around a soft centre, called the **nucleus pulposus**. Module 11 has the building blocks if you need a refresher.',
          'In a **disc herniation**, the outer ring tears or weakens and the soft centre pushes out. If it presses on a nerve root, the nerve sends pain, tingling or numbness along its path into the leg or arm.',
        ],
        picture: 'A jam doughnut squeezed too hard at one side. The jam finds the weak spot and oozes out, and it may press on the nearby nerve.',
        memoryAid: { title: 'Ring holds, jelly leaks', text: 'The annulus is the ring. The nucleus is the jelly. A torn ring lets the jelly press on a nerve.' },
        onTheCouch: 'A client may say the pain started at a particular moment, shoots down the leg and worsens when they bend forwards. Write those details down, and refer if you suspect a herniation.',
        simpler: 'A disc is a cushion between two bones in the spine. Its tough outer ring can tear, and the soft middle can push out and press on a nerve. That can cause pain, tingling or numbness down a leg or arm.',
      },
      {
        id: 'm24-l1-signs',
        heading: 'Signs that point to a herniation',
        paragraphs: [
          'Typical signs include pain that gets worse when bending forwards or sitting, pain that eases when lying down or leaning back, and symptoms that travel below the knee or elbow.',
          'Neurological signs such as weakness, altered reflexes or numbness in a clear pattern are more serious. These need a medical referral and must not be treated as a routine massage case.',
        ],
        picture: 'A map of the leg with a route traced down it, from the lower back to the foot, like a bus journey with the same stops every time.',
        memoryAid: { title: 'Bend hurts, lie down helps', text: 'Forward bending and sitting make it worse. Lying back and leaning back ease it.' },
        onTheCouch: 'Ask the client about the pattern of symptoms, not just where it hurts. Refer when you see weakness, numbness in a clear pattern, or bladder or bowel changes.',
        simpler: 'A disc problem often hurts more when bending forwards and sitting, and eases when lying down. If there is weakness or numbness, the client needs a doctor.',
      },
    ],
    questions: [
      {
        id: 'm24-q1-1',
        prompt: 'What is the soft centre of a disc called?',
        options: ['Annulus fibrosus', 'Nucleus pulposus', 'Vertebral canal', 'Synovial membrane'],
        answer: 1,
        explanation: 'The nucleus pulposus is the soft centre. The annulus fibrosus is the tough outer ring, and the synovial membrane belongs to joints, not discs.',
      },
      {
        id: 'm24-q1-2',
        prompt: 'A client’s leg pain gets worse when they bend forwards and eases when they lie down. This points towards:',
        options: ['A pulled hamstring', 'A possible disc problem', 'A broken bone', 'Dry skin'],
        answer: 1,
        explanation: 'Forward bending and sitting load the disc, so a pattern like this points towards a disc problem. A hamstring strain is felt on the thigh, not usually as a spine-linked pattern, and dry skin does not cause leg pain.',
      },
      {
        id: 'm24-q1-3',
        prompt: 'A client has leg weakness with numbness in a clear pattern. What is the right action?',
        options: ['Treat it as a normal massage case', 'Refer for medical assessment', 'Stretch the leg hard', 'Ignore it if pain is low'],
        answer: 1,
        explanation: 'Weakness with a clear numbness pattern needs a medical referral. Routine treatment, hard stretching or ignoring it because pain is low all risk harm.',
      },
    ],
  },
  {
    id: 'm24-l2-whiplash',
    module: 24,
    code: '24.2',
    title: 'Whiplash: grades 0 to IV',
    minutes: 20,
    reviewed: false,
    sources: [WAD, OPENSTAX_COLUMN],
    sections: [
      {
        id: 'm24-l2-what',
        heading: 'What whiplash is',
        paragraphs: [
          '**Whiplash** is a neck injury caused by a sudden jerk of the head, most often in a car collision. The head snaps back, forward or sideways, faster than the neck muscles can brace.',
          'The neck has a lot of movement and little bony support, so the soft tissues take the strain. Muscles, ligaments and joints at the top of the spine are all at risk.',
        ],
        picture: 'A bobblehead toy on a bumpy road. The head has no seatbelt, so it flies about on the way to the stop.',
        memoryAid: { title: 'Head snaps, neck pays', text: 'Sudden jerk, soft tissues take the strain. The neck has movement but little support.' },
        onTheCouch: 'Ask how the injury happened, when the symptoms started, and whether they came on at once or later. Late onset is common with whiplash.',
        simpler: 'Whiplash is a neck injury from a sudden jerk of the head, usually in a car crash. The soft tissues in the neck take the strain.',
      },
      {
        id: 'm24-l2-grades',
        heading: 'The grades',
        paragraphs: [
          'Whiplash is often graded from 0 to IV. **Grade 0** has no complaint or signs. **Grade I** has neck pain or stiffness with no physical signs. **Grade II** adds physical signs such as reduced movement and tender spots.',
          '**Grade III** adds neurological signs such as weakness, reduced reflexes or numbness. **Grade IV** is a fracture or dislocation. Grades III and IV need medical referral, and so does any grade where you are unsure.',
        ],
        picture: 'A ladder with five rungs. Each rung up adds a worse sign, and the top rung needs an ambulance, not a massage couch.',
        memoryAid: { title: 'Zero to Four, the nerves at Three', text: 'Pain only at one. Physical signs at two. Nerve signs at three. Break at four.' },
        onTheCouch: 'Grade III and IV are not for treatment in the clinic. Refer, and write down what you observed.',
        simpler: 'Whiplash is graded from 0 to IV. Grade I is pain only. Grade II adds physical signs. Grade III adds nerve signs, and grade IV is a fracture or dislocation. Grades III and IV need a doctor.',
      },
    ],
    questions: [
      {
        id: 'm24-q2-1',
        prompt: 'What causes whiplash?',
        options: ['A slow stretch of the neck', 'A sudden jerk of the head', 'Too much sugar', 'Dry skin on the neck'],
        answer: 1,
        explanation: 'Whiplash comes from a sudden jerk of the head. A slow stretch does not usually cause it, and sugar and skin are not causes.',
      },
      {
        id: 'm24-q2-2',
        prompt: 'Which grade adds neurological signs such as weakness or numbness?',
        options: ['Grade 0', 'Grade I', 'Grade II', 'Grade III'],
        answer: 3,
        explanation: 'Grade III is where neurological signs appear. Grade I has pain only and Grade II adds physical signs such as reduced movement.',
      },
      {
        id: 'm24-q2-3',
        prompt: 'Which grade is a fracture or dislocation?',
        options: ['Grade II', 'Grade III', 'Grade IV', 'Grade I'],
        answer: 2,
        explanation: 'Grade IV is a fracture or dislocation. Grade III is nerve signs, so it is easy to swap them, but the grade that needs urgent care is IV.',
      },
    ],
  },
  {
    id: 'm24-l3-lower-cross',
    module: 24,
    code: '24.3',
    title: 'Lower cross pattern and the pelvis',
    minutes: 20,
    reviewed: false,
    sources: [LCS, OPENSTAX_COLUMN],
    sections: [
      {
        id: 'm24-l3-pattern',
        heading: 'The pattern, not a single muscle',
        paragraphs: [
          'The **lower crossed pattern** describes a common set of muscle imbalances around the pelvis and lower back: the hip flexors and lower back extensors tend to be tight, while the deep abdominals and gluteal muscles tend to be weak.',
          'It is a pattern to look for, not a diagnosis. Physiopedia notes there are no validated diagnostic criteria, and postural variation is common in people with no pain, so judge it alongside the client’s symptoms and movement.',
        ],
        picture: 'A seesaw. One side is full of heavy tight muscles, the other side is wobbly and weak, and the pelvis tips over in the middle.',
        memoryAid: { title: 'Tight front and back, weak middle', text: 'Hip flexors and lower back tight. Deep belly and glutes weak. The pelvis tips.' },
        onTheCouch: 'When you see a tipped pelvis and a flat back, note it, then test the weak muscles in a simple way before deciding what to do.',
        simpler: 'The lower crossed pattern is a common set of tight and weak muscles around the hips and lower back. The front of the hip and lower back tend to be tight, and the deep belly and buttocks tend to be weak.',
      },
      {
        id: 'm24-l3-pelvis',
        heading: 'Why the pelvis matters for the back',
        paragraphs: [
          'The pelvis sits between the spine and the legs, so when it tips, the lower back has to make up the difference. The lumbar spine is then more loaded. Physiopedia describes this pattern as a theory, not a proven cause of pain.',
          'Module 13 has the bones and joints. Here, remember that a tipped pelvis is a clue about the whole chain, not only about the lower back.',
        ],
        picture: 'A stack of blocks. Tip the bottom one, and the top ones lean and wobble.',
        memoryAid: { title: 'Tip the base, wobble the tower', text: 'The pelvis is the base of the spine. Tilt it, and the back carries the wobble.' },
        onTheCouch: 'Ask clients to stand side on, so you can see the pelvis and lower back together. Note any change in the curve at the lower back.',
        simpler: 'The pelvis is the base for the spine. If it tips, the lower back has to work harder, and the nerve at the hip can be affected too.',
      },
    ],
    questions: [
      {
        id: 'm24-q3-1',
        prompt: 'In the lower crossed pattern, which muscles tend to be tight?',
        options: ['Deep abdominals and gluteals', 'Hip flexors and lower back extensors', 'Calf muscles only', 'Neck flexors only'],
        answer: 1,
        explanation: 'Hip flexors and lower back extensors tend to be tight. The deep abdominals and gluteals tend to be weak, which is the opposite.',
      },
      {
        id: 'm24-q3-2',
        prompt: 'Why does a tipped pelvis load the lower back more?',
        options: ['The pelvis is the base, so the back makes up the difference', 'The pelvis has no muscles', 'Tipping makes bones shorter', 'It has no effect'],
        answer: 0,
        explanation: 'The pelvis is the base of the spine, so when it tips the lumbar spine has to compensate. The other options are not true.',
      },
      {
        id: 'm24-q3-3',
        prompt: 'Is the lower crossed pattern a diagnosis?',
        options: ['Yes, always', 'No, it is a pattern to look for alongside symptoms', 'Yes, but only in athletes', 'No, because it is always painless'],
        answer: 1,
        explanation: 'It is a pattern to look for, not a diagnosis. Many people show it without pain, so judgement needs the symptoms and movement too.',
      },
    ],
  },
  {
    id: 'm24-l4-sciatica',
    module: 24,
    code: '24.4',
    title: 'Sciatic irritation and referral signs',
    minutes: 20,
    reviewed: false,
    sources: [SCIATIC, OPENSTAX_NERVOUS],
    sections: [
      {
        id: 'm24-l4-what',
        heading: 'Sciatic irritation',
        paragraphs: [
          '**Sciatica** is the name for pain that follows the sciatic nerve, down the back of the thigh and sometimes into the leg. The cause may be a disc, the spine, or tightness and irritation around the hip.',
          'OpenStax describes the sciatic nerve as formed from the lower lumbar and sacral nerves (L4 to S4), and as a combination of the tibial and fibular nerves. Pain along its path is a clue that the nerve is involved, not proof of where the problem started.',
        ],
        picture: 'A long garden hose with a kink somewhere along its length. The water backs up, and the pressure is felt far from the kink.',
        memoryAid: { title: 'Low roots, long route', text: 'Sciatic starts low in the spine, from the lower lumbar and sacral nerves, and runs the length of the leg.' },
        onTheCouch: 'Note the route of the pain, from the buttock to the foot, and whether it changes with sitting, bending or standing.',
        simpler: 'Sciatica is pain that follows the sciatic nerve down the back of the leg. It can come from the spine or from tightness and irritation around the hip.',
      },
      {
        id: 'm24-l4-referral',
        heading: 'Referral signs you must not miss',
        paragraphs: [
          'Refer urgently if the client has loss of bladder or bowel control, numbness around the buttocks or inner thighs, or rapid weakness in the legs. These can be signs of serious nerve compression.',
          'Refer for a routine medical opinion if pain has lasted more than a few weeks, if it does not change with rest, or if you are unsure. Write down the reasons clearly.',
        ],
        picture: 'A traffic light with a very clear warning sign. Red means stop and refer at once.',
        memoryAid: { title: 'Bladder, bottom, legs: refer', text: 'Bladder or bowel changes, numbness in the saddle area, rapid leg weakness.' },
        onTheCouch: 'Ask the client to tell you about any bladder or bowel changes, in private and in plain words. Do not treat until you have checked.',
        simpler: 'Some signs mean the client needs a doctor straight away: losing control of the bladder or bowel, numbness around the bottom, or quickly weakening legs.',
      },
    ],
    questions: [
      {
        id: 'm24-q4-1',
        prompt: 'Which nerve is most associated with sciatica?',
        options: ['Radial nerve', 'Sciatic nerve', 'Ulnar nerve', 'Median nerve'],
        answer: 1,
        explanation: 'The sciatic nerve runs down the back of the leg. The radial, ulnar and median nerves serve the arm.',
      },
      {
        id: 'm24-q4-2',
        prompt: 'A client has bladder control changes and numbness around the buttocks. What should you do?',
        options: ['Give a deep massage to the lower back', 'Refer urgently', 'Book a follow-up in a month', 'Ask them to stretch'],
        answer: 1,
        explanation: 'Bladder changes with saddle numbness are urgent referral signs. The other options delay care or risk harm.',
      },
      {
        id: 'm24-q4-3',
        prompt: 'Why is pain along the sciatic nerve not proof of where the problem started?',
        options: ['Nerves cannot carry pain', 'The nerve is a route, so the cause may be further up or nearby', 'Pain is always in the foot', 'Sciatica is a skin problem'],
        answer: 1,
        explanation: 'The nerve is a route, so the source can be in the spine, the disc or the hip. It is not a clue to one exact spot, and sciatica is not a skin problem.',
      },
    ],
  },
];
