import type { Lesson } from './types';

/**
 * Module 23: Palpation and special tests.
 * Topics from the Level 4 learner manual, written in our own words. Facts checked by Claude against the sources below on 30 Dec 2026.
 * Claims with no source found were removed or are worded as practice advice.
 */
const PALP = { title: 'Toronto Metropolitan University, Physical Examination Techniques: Palpation', url: 'https://pressbooks.library.torontomu.ca/ippa/chapter/palpation/' };
const PALP_REVIEW = { title: 'Reliability and validity of manual palpation in low back pain: systematic review, 2021 (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/34446040/' };
const ANKLE_BONE = { title: 'American Academy of Orthopaedic Surgeons, Sprained ankle', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/sprained-ankle/' };
const OPENSTAX_SKIN = { title: 'OpenStax Anatomy and Physiology, 5.1 Layers of the Skin', url: 'https://openstax.org/books/anatomy-and-physiology/pages/5-1-layers-of-the-skin' };
const SLUMP = { title: 'Physiopedia, Slump Test', url: 'https://www.physio-pedia.com/Slump_Test' };
const SLR = { title: 'Physiopedia, Straight Leg Raise Test', url: 'https://www.physio-pedia.com/Straight_Leg_Raise_Test' };
const COCHRANE_SLR = { title: 'Physical examination for lumbar radiculopathy due to disc herniation: Cochrane review, 2010 (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/20166095/' };
const NHS_SCIATICA = { title: 'NHS, Sciatica', url: 'https://www.nhs.uk/conditions/sciatica/' };
const CYRIAX = { title: 'Accuracy of Cyriax’s selective tension testing for minor muscle lesions, 1996 (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/8866270/' };
const TENNIS = { title: 'American Academy of Orthopaedic Surgeons, Tennis elbow', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/tennis-elbow-lateral-epicondylitis/' };
const FROZEN = { title: 'American Academy of Orthopaedic Surgeons, Frozen shoulder', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/frozen-shoulder/' };

export const MODULE_23_LESSONS: Lesson[] = [
  {
    id: 'm23-l1-palpation',
    module: 23,
    code: '23.1',
    title: 'Palpation: reading the body with your hands',
    minutes: 20,
    reviewed: true,
    sources: [PALP, PALP_REVIEW, ANKLE_BONE, OPENSTAX_SKIN],
    sections: [
      {
        id: 'm23-l1-what',
        heading: 'What palpation is for',
        paragraphs: [
          '**Palpation** means using your hands to assess the body by touch. You feel for temperature, texture, firmness, tenderness and swelling, and you compare one side with the other.',
          'Palpation is part of the objective assessment, so it sits alongside what the client tells you. It has limits: a 2021 review of low back palpation found that examiners often disagree about what they feel. Write down what you found, and do not guess a diagnosis from it.',
        ],
        picture: 'A detective with very gentle fingers, feeling for clues under a rug. Warm, hard, soft or lumpy: every clue goes into the notebook.',
        memoryAid: { title: 'Feel, Compare, Note', text: 'Feel the tissue, compare with the other side, note what you found. Three steps, every time.' },
        onTheCouch: 'Palpate the well side first. The client’s own body is the best thing to compare the sore side with.',
        simpler: 'Palpation is feeling the body with your hands. You check how warm, firm, sore or swollen an area is, and you compare it with the other side. Then you write it down.',
      },
      {
        id: 'm23-l1-layers',
        heading: 'Feeling through the layers',
        paragraphs: [
          'Under the skin there is usually a layer of loose and fatty tissue, then muscle, then bone. Find the bony landmarks first, because they tell you where you are on the body.',
          'Your fingertips are full of nerve endings, so use the pads for texture, swelling and lumps. Use the back of your hand for temperature, because the skin there is thinner and more sensitive to heat. Start lightly, move slowly, and ask the client to say when it is tender.',
        ],
        picture: 'Peeling an onion, one layer at a time, but with the lid on so nobody cries.',
        memoryAid: { title: 'Pads for lumps, back for heat', text: 'Finger pads feel texture and lumps. The back of the hand feels warmth.' },
        onTheCouch: 'If a client is tender directly on the bone after an injury, refer. Doctors treat bone tenderness as a reason to check for a fracture.',
        simpler: 'Find the bones first, because they tell you where you are. Use your finger pads to feel texture and lumps, and the back of your hand to feel warmth. Start lightly and go slowly.',
      },
    ],
    questions: [
      {
        id: 'm23-q1-1',
        prompt: 'Why do you palpate the well side first?',
        options: ['It is quicker', 'It gives you something to compare the sore side with', 'It warms up the sore side', 'It proves which muscle is injured'],
        answer: 1,
        explanation: 'The client’s own body is the best comparison. It is no quicker, it does not warm up the other side, and palpation alone cannot prove which muscle is injured.',
      },
      {
        id: 'm23-q1-2',
        prompt: 'Which part of your hand is best for judging temperature?',
        options: ['The knuckles', 'The fingertips', 'The back of the hand', 'The heel of the hand'],
        answer: 2,
        explanation: 'The skin on the back of the hand is thinner, so it senses heat best. The fingertips are tempting, but they are best for texture, swelling and lumps.',
      },
      {
        id: 'm23-q1-3',
        prompt: 'What is the correct order for assessing an area by palpation?',
        options: ['Feel, compare, note', 'Diagnose, feel, treat', 'Treat, feel, note', 'Note, guess, compare'],
        answer: 0,
        explanation: 'Feel, compare, note. Diagnosis is not part of palpation, and you note the facts rather than guessing.',
      },
      {
        id: 'm23-q1-4',
        prompt: 'What did a 2021 review find about palpating the low back?',
        options: ['Examiners always agree', 'Agreement between examiners varies a lot', 'It can replace the client’s history', 'It is dangerous'],
        answer: 1,
        explanation: 'The review found that reliability varies greatly. That does not make palpation dangerous or useless, but it does mean you should not rely on it alone.',
      },
    ],
  },
  {
    id: 'm23-l2-nerve-tension',
    module: 23,
    code: '23.2',
    title: 'Nerve tension tests: slump and straight leg raise',
    minutes: 20,
    reviewed: true,
    sources: [SLUMP, SLR, COCHRANE_SLR, NHS_SCIATICA],
    sections: [
      {
        id: 'm23-l2-what',
        heading: 'Stretching the wire',
        paragraphs: [
          'The sciatic nerve runs from the lower back down the leg, so moving the spine and leg can put tension on it. Tests that do this are called **nerve tension tests**, or neural tests.',
          'In the **straight leg raise (SLR)**, the client lies on their back and you lift the leg with the knee kept straight. In the **slump test**, the client sits, slumps the spine, drops the chin to the chest, and then straightens one knee.',
        ],
        picture: 'A garden hose with a kink. Pull on the far end and you feel the tension all the way back to the tap.',
        memoryAid: { title: 'Lift and slump', text: 'SLR lifts the leg lying down. Slump rounds the back sitting up. Both put tension on the same long nerve.' },
        onTheCouch: 'Go slowly and stop as soon as the client’s usual symptoms appear. A test that brings on their usual leg pain is a clue, not a diagnosis.',
        simpler: 'Some tests put tension on the nerve that runs down the leg. You lift the straight leg with the client lying down (straight leg raise), or the client slumps and straightens a knee sitting up (slump).',
      },
      {
        id: 'm23-l2-reading',
        heading: 'Reading a positive result',
        paragraphs: [
          'A test counts as **positive** when it brings on the client’s own symptoms, it feels clearly different from the other leg, and moving a joint further away, such as the neck or ankle, changes it. A stretch behind both thighs is not enough.',
          'The straight leg raise picks up most disc problems that press on a nerve, but it is often positive for other reasons too. A Cochrane review found that most of these tests perform poorly on their own, so use them alongside the client’s story.',
        ],
        picture: 'A traffic light. Green: no symptoms. Amber: symptoms at a certain point. Red: new or serious signs that stop you at once.',
        memoryAid: { title: 'Mine, one side, moves', text: 'My usual pain, on one side, and it changes when a far-off joint moves.' },
        onTheCouch: 'Write down the angle, or the point in the movement, where symptoms began. Then you can compare at the next session.',
        simpler: 'A positive test brings on the client’s own symptoms, feels different from the other leg, and changes when you move the neck or ankle. It is a clue, not proof.',
      },
    ],
    questions: [
      {
        id: 'm23-q2-1',
        prompt: 'In a straight leg raise, which structure is being put under tension on purpose?',
        options: ['The biceps in the arm', 'The sciatic nerve', 'The skin on the sole', 'The kneecap'],
        answer: 1,
        explanation: 'The test puts tension on the sciatic nerve and its roots. The hamstrings stretch too, which is why a pull behind the thigh alone does not count as positive.',
      },
      {
        id: 'm23-q2-2',
        prompt: 'What makes a nerve tension test positive?',
        options: ['A stretch behind both thighs', 'The client’s own symptoms, different from the other leg', 'The leg lifting very high', 'Any discomfort at all'],
        answer: 1,
        explanation: 'The test must bring on the client’s own symptoms and differ from the other side. A stretch behind both thighs is normal, and discomfort alone is not enough.',
      },
      {
        id: 'm23-q2-3',
        prompt: 'A client with leg pain mentions new numbness around the bottom and trouble passing urine. What do you do?',
        options: ['Do the slump test first', 'Stop, and send them to A&E or call 999', 'Massage gently and review next week', 'Suggest they see a GP next month'],
        answer: 1,
        explanation: 'These are emergency signs of pressure on the nerves at the base of the spine. Testing, massage or waiting for a GP appointment would all delay hospital care.',
      },
      {
        id: 'm23-q2-4',
        prompt: 'The straight leg raise is positive. What does that prove?',
        options: ['The client has a slipped disc', 'Nothing on its own, but it is a useful clue', 'The client needs surgery', 'The hamstring is torn'],
        answer: 1,
        explanation: 'The test is often positive for reasons other than a disc, so it is a clue to add to the history. It cannot confirm a disc problem, a tear or a need for surgery.',
      },
    ],
  },
  {
    id: 'm23-l3-muscle-joint-tests',
    module: 23,
    code: '23.3',
    title: 'Muscle and joint tests: resisted, active and passive',
    minutes: 20,
    reviewed: true,
    sources: [CYRIAX, TENNIS, FROZEN],
    sections: [
      {
        id: 'm23-l3-resisted',
        heading: 'Testing a muscle against your hand',
        paragraphs: [
          'A **resisted test** asks the client to push against your hand while you hold still. The muscle works, but the joint does not move. Note any pain or weakness, and compare the two sides.',
          'Tennis elbow gives a good example. The client straightens the wrist against resistance, and pain on the outside of the elbow suggests that the wrist extensor tendons are unhappy.',
        ],
        picture: 'An arm wrestle with a very polite friend who promises to stop the moment it hurts.',
        memoryAid: { title: 'Push, hold, compare', text: 'The client pushes, you hold still, then you compare the sides.' },
        onTheCouch: 'The physician James Cyriax taught that pain on resisted testing points to muscle or tendon. A 1996 study of sore hamstrings questioned how accurate this is, so treat it as a pointer.',
        simpler: 'In a resisted test, the client pushes against your hand while you hold still. Pain or weakness is a clue that the muscle or tendon is involved.',
      },
      {
        id: 'm23-l3-joint',
        heading: 'Moving the joint for the client',
        paragraphs: [
          'In an **active test**, the client moves the joint. In a **passive test**, they relax and you move it for them. Comparing the two tells you a lot.',
          'If the client cannot lift the arm but you can lift it for them, the joint itself has the range. If neither of you can move it far, the joint is stiff. Frozen shoulder limits both active and passive movement.',
        ],
        picture: 'Opening a stiff door slowly, feeling where it catches and where it stops.',
        memoryAid: { title: 'They move, you move', text: 'They move it: active. You move it: passive. Compare the two.' },
        onTheCouch: 'Note how far the joint went, what stopped it, and how the stop felt. Therapists call that final feeling the **end feel**.',
        simpler: 'First the client moves the joint, then they relax and you move it. If you can move it further than they can, the joint is not what is stopping them. If neither of you can, the joint is stiff.',
      },
    ],
    questions: [
      {
        id: 'm23-q3-1',
        prompt: 'In a resisted test, what should you do with your hand?',
        options: ['Give way at once', 'Hold still, so the client pushes against you', 'Pull the limb away', 'Push harder than the client'],
        answer: 1,
        explanation: 'Hold still, so the muscle works without the joint moving. Giving way or pulling away removes the test, and overpowering the client loads the tissue too much.',
      },
      {
        id: 'm23-q3-2',
        prompt: 'In Cyriax’s approach, pain on resisted testing points towards:',
        options: ['Muscle or tendon', 'Skin', 'Bone', 'The other side of the body'],
        answer: 0,
        explanation: 'Cyriax linked resisted testing to muscle and tendon, because the muscle works while the joint stays still. Later research questioned its accuracy, so it is a pointer and not proof.',
      },
      {
        id: 'm23-q3-3',
        prompt: 'Why use the same method at each session?',
        options: ['It is faster', 'Changes are then more likely to be real, not caused by your pressure', 'The client will not notice', 'It removes the need for notes'],
        answer: 1,
        explanation: 'A consistent method makes the comparison fair. Speed is not the aim, and you still need notes to compare with.',
      },
      {
        id: 'm23-q3-4',
        prompt: 'A client cannot lift the arm, and you cannot lift it for them either. What fits best?',
        options: ['Only a weak muscle', 'A stiff joint, as in frozen shoulder', 'A normal shoulder', 'Tennis elbow'],
        answer: 1,
        explanation: 'Active and passive movement are both limited, which fits a stiff joint. If the muscle were simply weak, you could still move the arm for them.',
      },
    ],
  },
];
