import type { Lesson } from './types';

/**
 * Module 23: Palpation and special tests. Drafted 29 Dec 2026 from the Level 4 learner manual's topics (objective assessment),
 * written in our own words. Facts are NOT yet checked against the sources below: reviewed is false until Claude checks each one.
 */
const PALP = { title: 'Physiopedia, Palpation', url: 'https://www.physio-pedia.com/Palpation' };
const SLUMP = { title: 'Physiopedia, Slump Test', url: 'https://www.physio-pedia.com/Slump_Test' };
const SLR = { title: 'Physiopedia, Straight Leg Raise Test', url: 'https://www.physio-pedia.com/Straight_Leg_Raise_Test' };
const OPENSTAX_NERVOUS = { title: 'OpenStax Anatomy and Physiology, 13.4 The Peripheral Nervous System', url: 'https://openstax.org/books/anatomy-and-physiology/pages/13-4-the-peripheral-nervous-system' };
const OPENSTAX_SKIN = { title: 'OpenStax Anatomy and Physiology, 5.1 Layers of the Skin', url: 'https://openstax.org/books/anatomy-and-physiology/pages/5-1-layers-of-the-skin' };

export const MODULE_23_LESSONS: Lesson[] = [
  {
    id: 'm23-l1-palpation',
    module: 23,
    code: '23.1',
    title: 'Palpation: reading the body with your hands',
    minutes: 20,
    reviewed: false,
    sources: [PALP, OPENSTAX_SKIN],
    sections: [
      {
        id: 'm23-l1-what',
        heading: 'What palpation is for',
        paragraphs: [
          '**Palpation** means using your hands to find out what is under the skin. You feel for temperature, texture, tone, tenderness and swelling, and you compare one side with the other.',
          'Palpation is part of the objective assessment, so it sits alongside what the client tells you. Your fingers gather facts. You then write those facts down, and you do not guess a diagnosis from them.',
        ],
        picture: 'A detective with very gentle fingers, feeling for clues under a rug. Warm, hard, soft or lumpy: every clue goes into the notebook.',
        memoryAid: { title: 'Feel, Compare, Note', text: 'Feel the tissue, compare with the other side, note what you found. Three steps, every time.' },
        onTheCouch: 'Always palpate the well side first. It gives you a baseline, so the sore side has something to be compared with.',
        simpler: 'Palpation is feeling the body with your hands. You check how warm, firm, sore or swollen an area is, and you compare it with the other side. Then you write it down.',
      },
      {
        id: 'm23-l1-layers',
        heading: 'Feeling through the layers',
        paragraphs: [
          'The skin is thin and easy to read. Under it are fat, then muscle, then bone. Feel the bony landmarks first, because they tell you where you are on the body.',
          'Use the pads of your fingers, not the tips, and move slowly. Press in gently, then pause and wait for the tissue to tell you something before you press harder. Ask the client to say when it is tender.',
        ],
        picture: 'Peeling an onion, one layer at a time, but with the lid on so nobody cries.',
        memoryAid: { title: 'Bones first, then bounce', text: 'Find the bone, then move out to the soft tissue. Bone is your map, muscle is your territory.' },
        onTheCouch: 'Tender bone and tender muscle feel different. Bone is a sharp, deep point. Muscle is a wider, more spread-out ache that often changes when the muscle is relaxed.',
        simpler: 'Start with the bones, because they tell you where you are. Then move gently into the soft tissue, using the pads of your fingers and pausing to listen to the tissue.',
      },
    ],
    questions: [
      {
        id: 'm23-q1-1',
        prompt: 'Why do you palpate the well side first?',
        options: ['It is quicker', 'It gives a baseline to compare the sore side with', 'The client prefers it', 'It proves which muscle is injured'],
        answer: 1,
        explanation: 'The well side is your baseline. “It is quicker” and “the client prefers it” are not reasons, and palpation cannot prove which muscle is injured on its own.',
      },
      {
        id: 'm23-q1-2',
        prompt: 'Which part of your hand is best for palpating soft tissue?',
        options: ['The knuckles', 'The fingertips only', 'The pads of the fingers', 'The back of the hand'],
        answer: 2,
        explanation: 'The pads of the fingers read texture and tone best. Fingertips are too small and knuckles are too blunt for fine feeling.',
      },
      {
        id: 'm23-q1-3',
        prompt: 'What is the correct order for assessing an area by palpation?',
        options: ['Feel, compare, note', 'Diagnose, feel, treat', 'Treat, feel, note', 'Note, guess, compare'],
        answer: 0,
        explanation: 'Feel, compare, note. Diagnosis is not part of palpation, and you note the facts rather than guessing.',
      },
    ],
  },
  {
    id: 'm23-l2-nerve-tension',
    module: 23,
    code: '23.2',
    title: 'Nerve tension tests: slump and straight leg raise',
    minutes: 20,
    reviewed: false,
    sources: [SLUMP, SLR, OPENSTAX_NERVOUS],
    sections: [
      {
        id: 'm23-l2-what',
        heading: 'Stretching the wire',
        paragraphs: [
          'A nerve runs from the spine down the leg, so you can stretch it by moving the spine and the leg at the same time. These are called **nerve tension tests**, sometimes called neural tests.',
          'In the **straight leg raise (SLR)**, the client lies on their back and you lift the straight leg. In the **slump test**, the client sits and slowly bends the head and spine forwards while the leg is straightened.',
        ],
        picture: 'A garden hose with a kink. Pull on the far end and you feel the tension all the way back to the tap.',
        memoryAid: { title: 'Lift and slump', text: 'SLR lifts the leg lying down. Slump bends the back sitting down. Both pull on the same long nerve.' },
        onTheCouch: 'A test that reproduces the client’s usual leg pain is a clue, not a diagnosis. Refer if the test brings on new numbness, weakness or bladder problems.',
        simpler: 'Some tests stretch the nerve that runs down the leg, by lifting the leg lying down (straight leg raise) or bending the back sitting down (slump). If they bring on the client’s usual leg pain, that is a clue to note.',
      },
      {
        id: 'm23-l2-reading',
        heading: 'Reading a positive result',
        paragraphs: [
          'A test is **positive** when it brings on symptoms that match the client’s complaint. Note the angle or point at which it happened, and whether a small change, such as lowering the head, eases it.',
          'Always ask the client to tell you what they feel, and compare both sides. Pain that is the same on both sides may point to something other than the nerve.',
        ],
        picture: 'A traffic light. Green: no symptoms. Amber: symptoms at a certain point. Red: new or serious signs that stop you at once.',
        memoryAid: { title: 'Note the angle, compare the side', text: 'Where did it start, and does the other side do the same?' },
        onTheCouch: 'Record the angle in degrees, or the point in the movement, so that you can measure change at the next session.',
        simpler: 'A positive test is one that brings on the client’s own symptoms. Note where in the movement it happens, and compare with the other leg.',
      },
    ],
    questions: [
      {
        id: 'm23-q2-1',
        prompt: 'In a straight leg raise, what is being stretched?',
        options: ['The biceps', 'The nerve running down the leg', 'The skin on the sole', 'The fascia of the arm'],
        answer: 1,
        explanation: 'The test tensions the sciatic nerve and its branches. The biceps and the arm are not part of a leg test, and the sole of the foot is not the target.',
      },
      {
        id: 'm23-q2-2',
        prompt: 'What makes a nerve tension test “positive”?',
        options: ['The client feels relaxed', 'The test brings on symptoms that match the complaint', 'The leg moves very far', 'The therapist feels tired'],
        answer: 1,
        explanation: 'A positive result reproduces the client’s symptoms. How relaxed the client feels or how far the leg moves does not decide it.',
      },
      {
        id: 'm23-q2-3',
        prompt: 'A client gets new numbness and bladder problems during a slump test. What do you do?',
        options: ['Carry on, they are probably fine', 'Stop and refer urgently', 'Press harder to see if it passes', 'Note it and treat next session'],
        answer: 1,
        explanation: 'Bladder problems with new numbness are red flags, so stop and refer urgently. Carrying on or waiting risks harm, and pressing harder is unsafe.',
      },
    ],
  },
  {
    id: 'm23-l3-muscle-joint-tests',
    module: 23,
    code: '23.3',
    title: 'Muscle and joint tests: resisted, passive and compression',
    minutes: 20,
    reviewed: false,
    sources: [PALP, SLUMP],
    sections: [
      {
        id: 'm23-l3-resisted',
        heading: 'Testing a muscle against your hand',
        paragraphs: [
          'A **resisted test** asks the client to move against your hand while you hold still. Pain on resisted movement, or weakness, tells you the muscle or its tendon may be involved.',
          'Make the client do the movement slowly, and push at the same pace. Hold for a few seconds, then release. Compare the two sides as you go.',
        ],
        picture: 'An arm wrestle with a very polite friend who promises to stop the moment it hurts.',
        memoryAid: { title: 'Push, hold, compare', text: 'Resist, hold, compare the sides. Gentle, slow and fair.' },
        onTheCouch: 'Pain on resisted testing points to the muscle or tendon. Pain on passive movement points more to the joint or the tissue around it.',
        simpler: 'A resisted test is when the client pushes against your hand while you hold still. If it hurts, or feels weak, that points to the muscle or tendon.',
      },
      {
        id: 'm23-l3-joint',
        heading: 'Joint play and compression',
        paragraphs: [
          'A **passive test** moves the joint for the client while they relax. You learn how far it goes and whether it stops early or hurts. A **compression test** pushes the joint together along its length, and can reproduce pain from the joint surfaces.',
          'Use the same gentle, slow movement each time, so that changes between sessions are real and not caused by your pressure.',
        ],
        picture: 'Opening a stiff door slowly, feeling where it catches and where it stops.',
        memoryAid: { title: 'Relax, move, feel the stop', text: 'The client relaxes. You move the joint. Note where it stops and why.' },
        onTheCouch: 'Record the end point of the movement, and whether it was a soft stop or a hard stop. The difference matters later in planning.',
        simpler: 'For a passive test, the client relaxes while you move the joint. You feel how far it goes and where it stops. Compression pushes the joint together gently to see if that causes pain.',
      },
    ],
    questions: [
      {
        id: 'm23-q3-1',
        prompt: 'In a resisted test, what should you do with your hand?',
        options: ['Give way at once', 'Hold still, so the client pushes against you', 'Pull the limb away', 'Push harder than the client'],
        answer: 1,
        explanation: 'Hold still so the muscle has something to push against. Giving way or pulling away removes the test, and pushing harder than the client can unfairly load the tissue.',
      },
      {
        id: 'm23-q3-2',
        prompt: 'Pain on passive movement, but not on resisted movement, points more towards:',
        options: ['The joint or the tissue around it', 'Only the skin', 'The client’s mood', 'Nothing useful'],
        answer: 0,
        explanation: 'Passive movement moves the joint, so pain there points towards the joint or its surrounding tissue. Skin and mood are not what passive tests reveal.',
      },
      {
        id: 'm23-q3-3',
        prompt: 'Why use the same gentle, slow movement at each session?',
        options: ['So the client gets bored', 'So changes between sessions are real, not caused by your pressure', 'Because it is faster', 'Because the manual says so'],
        answer: 1,
        explanation: 'Consistent force keeps the comparison fair. Boredom and speed are not reasons, and “the manual says so” is not a clinical reason.',
      },
    ],
  },
];
