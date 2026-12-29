import type { Lesson } from './types';

/**
 * Module 28: Corrective exercise prescription. Drafted 29 Dec 2026 from the Level 4 learner manual's topics (Unit 3),
 * written in our own words, building on Module 22. Facts are NOT yet checked against the sources below: reviewed is false until Claude checks each one.
 * Note: prescribing exercise is in scope for B3x's qualification (B3x, 29 Dec 2026), and the teacher's spec still needs checking.
 */
const PRESCRIBE = { title: 'Physiopedia, Exercise Prescription', url: 'https://www.physio-pedia.com/Exercise_Prescription' };
const CORE = { title: 'Physiopedia, Core Stability', url: 'https://www.physio-pedia.com/Core_Stability' };
const OPENSTAX_BACK = { title: 'OpenStax Anatomy and Physiology, 11.3 Axial Muscles of the Head, Neck, and Back', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-3-axial-muscles-of-the-head-neck-and-back' };
const OPENSTAX_ARM = { title: 'OpenStax Anatomy and Physiology, 11.5 Muscles of the Pectoral Girdle and Upper Limbs', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs' };
const OPENSTAX_LEG = { title: 'OpenStax Anatomy and Physiology, 11.6 Appendicular Muscles of the Pelvic Girdle and Lower Limbs', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs' };

export const MODULE_28_LESSONS: Lesson[] = [
  {
    id: 'm28-l1-principles',
    module: 28,
    code: '28.1',
    title: 'Corrective exercise: the principles',
    minutes: 20,
    reviewed: false,
    sources: [PRESCRIBE, CORE],
    sections: [
      {
        id: 'm28-l1-what',
        heading: 'What a corrective exercise is for',
        paragraphs: [
          'A **corrective exercise** is a simple, planned movement the client does between sessions to support the treatment. It aims to restore movement, build strength where it is weak, and help the client keep the gains.',
          'It is not a workout. It starts small, uses movement the client can manage, and builds slowly as the pain allows. You choose it from what you found in the assessment in Modules 18 and 23.',
        ],
        picture: 'A personal trainer who only handles one small weight at a time, and who knows exactly which muscle they are building next.',
        memoryAid: { title: 'Small, planned, pain-aware', text: 'Start small, plan each step, stop when the pain says so.' },
        onTheCouch: 'Ask the client to show you the exercise before they go home. Check the form, and note how many reps and how often.',
        simpler: 'A corrective exercise is a small, planned movement the client does between sessions. It helps movement and strength come back. It starts small and grows slowly.',
      },
      {
        id: 'm28-l1-rules',
        heading: 'Three rules before any prescription',
        paragraphs: [
          'First, **check safety**: no exercise over a suspected fracture, a clot, or any red flag from earlier modules. Second, **match the stage**: pain-free range comes before load. Third, **teach and review**: the client does it with you first, and you check it at the next session.',
          'Write each exercise in plain words, with the number of sets, reps, and what the client should feel. Keep it to two or three exercises at a time.',
        ],
        picture: 'A recipe card with three steps: check it is safe, cook at the right heat, taste and adjust.',
        memoryAid: { title: 'Safe, stage, show', text: 'Check safety, match the stage, show it and review it.' },
        onTheCouch: 'Write the exercise on a card, and send a copy home with the client. A list of two or three is easier to follow than ten.',
        simpler: 'Before you prescribe, check it is safe, match it to how the client is healing, and show it to them. Keep the list short and write it down.',
      },
    ],
    questions: [
      {
        id: 'm28-q1-1',
        prompt: 'What is a corrective exercise for?',
        options: ['Building the hardest workout possible', 'Supporting treatment by restoring movement and strength', 'Replacing the treatment completely', 'Testing how much pain the client can take'],
        answer: 1,
        explanation: 'It supports treatment by restoring movement and strength. It is not a hard workout, it does not replace treatment, and it is not a pain test.',
      },
      {
        id: 'm28-q1-2',
        prompt: 'Which comes first when building a corrective exercise?',
        options: ['Heavy loading', 'Pain-free range', 'Maximum reps', 'Speed'],
        answer: 1,
        explanation: 'Pain-free range comes first, then load. Heavy loading, maximum reps and speed come later, if at all.',
      },
      {
        id: 'm28-q1-3',
        prompt: 'What is a sensible limit for the number of exercises at once?',
        options: ['Ten or more', 'Two or three', 'One hundred', 'As many as the client likes'],
        answer: 1,
        explanation: 'Two or three is manageable and easy to follow. Ten or more and unlimited lists overwhelm the client.',
      },
    ],
  },
  {
    id: 'm28-l2-spine-hip',
    module: 28,
    code: '28.2',
    title: 'Corrective exercise for the spine and hip',
    minutes: 20,
    reviewed: false,
    sources: [CORE, OPENSTAX_BACK, OPENSTAX_LEG],
    sections: [
      {
        id: 'm28-l2-spine',
        heading: 'Spine: steady the trunk, then move it',
        paragraphs: [
          'For the spine, start with **trunk stability**: small, controlled work for the deep abdominals and the muscles around the spine. Module 11 has the spine muscles, and Module 22 has the plank and bird-dog patterns.',
          'Move on to controlled movement once the client can hold a steady trunk. Keep the range within what is comfortable, and stop if the pain spreads or brings new symptoms.',
        ],
        picture: 'A ship with a steady keel. Build the keel first, and then the ship can sail without rolling.',
        memoryAid: { title: 'Keel first, then sail', text: 'Stable trunk first, then controlled movement.' },
        onTheCouch: 'Ask the client to hold a plank-style position for a few seconds, then describe what they felt. Note the time and how it changed.',
        simpler: 'For the back, start by training a steady trunk with small, controlled exercises. Add movement once it feels steady, and stop if pain spreads.',
      },
      {
        id: 'm28-l2-hip',
        heading: 'Hip: strengthen the side, stretch the front',
        paragraphs: [
          'For the hip, a common plan is to strengthen the gluteal muscles, especially gluteus medius, and stretch the hip flexors gently. Module 13 has the hip muscles, and Module 22 has the one-leg stand.',
          'A side step with a band, and a gentle hip flexor stretch, are simple starting points. Keep the pelvis level, and avoid forcing the stretch.',
        ],
        picture: 'A lamp with a short cord that you move carefully, keeping the base level so it does not tip over.',
        memoryAid: { title: 'Side step strong, front stretch gentle', text: 'Strengthen the side and stretch the front, without tipping the pelvis.' },
        onTheCouch: 'Watch the pelvis during the side step. If it tips, the client needs a smaller range or a simpler version.',
        simpler: 'For the hip, strengthen the muscles on the side of the hip and gently stretch the front. Keep the pelvis level, and never force the stretch.',
      },
    ],
    questions: [
      {
        id: 'm28-q2-1',
        prompt: 'For the spine, what should come first?',
        options: ['Heavy lifting', 'Trunk stability', 'Fast twisting', 'Deep back bends'],
        answer: 1,
        explanation: 'A steady trunk comes first. Heavy lifting, fast twisting and deep back bends are not the starting point.',
      },
      {
        id: 'm28-q2-2',
        prompt: 'Which muscle is the usual focus for strengthening the hip side?',
        options: ['Gluteus medius', 'Platysma', 'Masseter', 'Diaphragm'],
        answer: 0,
        explanation: 'Gluteus medius is the usual focus for the hip side. The platysma, masseter and diaphragm are not hip muscles.',
      },
      {
        id: 'm28-q2-3',
        prompt: 'During a side step, the client’s pelvis tips. What should you do?',
        options: ['Carry on at the same range', 'Use a smaller range or a simpler version', 'Ask them to push through', 'Stop the session'],
        answer: 1,
        explanation: 'A smaller range or simpler version keeps the pelvis level. Pushing through risks harm, and stopping the whole session is not needed.',
      },
    ],
  },
  {
    id: 'm28-l3-shoulder-knee',
    module: 28,
    code: '28.3',
    title: 'Corrective exercise for the shoulder and knee',
    minutes: 20,
    reviewed: false,
    sources: [OPENSTAX_ARM, OPENSTAX_LEG, PRESCRIBE],
    sections: [
      {
        id: 'm28-l3-shoulder',
        heading: 'Shoulder: control first, then load',
        paragraphs: [
          'For the shoulder, start with **controlled range** and gentle rotator cuff work, then add strength as the pain allows. Module 22 has the push and reach patterns, and Module 25 has the rotator cuff.',
          'Keep the arm below the painful arc at first, and build up towards overhead as the client gains comfort and control. Stop if the shoulder feels unstable or catches.',
        ],
        picture: 'A kite on a short string. Learn to hold it steady close to you, before you let it fly high.',
        memoryAid: { title: 'Short string, then high flight', text: 'Control close to the body first, then build height.' },
        onTheCouch: 'Note the angle where the arm starts to catch, and check it again at each session.',
        simpler: 'For the shoulder, start with small, controlled movements below the painful point. Build up to higher movement as it gets easier, and stop if it catches.',
      },
      {
        id: 'm28-l3-knee',
        heading: 'Knee: quads and hips, in a safe range',
        paragraphs: [
          'For the knee, common work includes gentle quadriceps strengthening and hip strengthening, within a pain-free range. Module 14 has the knee muscles, and Module 26 has the kneecap and band.',
          'Start with short-range movements, and increase the range as the knee tolerates it. Avoid deep squats if the knee is painful on stairs or sitting.',
        ],
        picture: 'A see-saw with a small weight at one end. Start with a short, steady swing and lengthen it only when the balance feels safe.',
        memoryAid: { title: 'Short range, then wider', text: 'Start short, lengthen the range when the knee is ready.' },
        onTheCouch: 'Ask the client to show you their usual stairs or sit-to-stand. Use the same movement to check progress.',
        simpler: 'For the knee, strengthen the thigh and hip muscles in a small, safe range. Increase the range slowly, and avoid deep squats if stairs hurt.',
      },
    ],
    questions: [
      {
        id: 'm28-q3-1',
        prompt: 'For a painful shoulder, where should controlled work start?',
        options: ['Above the painful arc, at full speed', 'Below the painful point, with small movements', 'Only with weights', 'Only while lying in bed'],
        answer: 1,
        explanation: 'Starting below the painful point with small controlled movements is safer. Full speed, heavy weights and bed rest are not the right start.',
      },
      {
        id: 'm28-q3-2',
        prompt: 'Which muscle group is a common focus for knee strengthening?',
        options: ['Quadriceps', 'Platysma', 'Trapezius only', 'Levator scapulae'],
        answer: 0,
        explanation: 'The quadriceps are a common focus for knee strengthening. The platysma, trapezius and levator scapulae are not knee muscles.',
      },
      {
        id: 'm28-q3-3',
        prompt: 'When is it sensible to avoid deep squats for a knee?',
        options: ['When the knee is painful on stairs or sitting', 'Never', 'Only on Tuesdays', 'When the client is young'],
        answer: 0,
        explanation: 'Pain on stairs or sitting is a reason to keep the range short. The other options are not reasons.',
      },
    ],
  },
  {
    id: 'm28-l4-ankle-hand',
    module: 28,
    code: '28.4',
    title: 'Corrective exercise for the ankle, elbow, wrist and hand',
    minutes: 20,
    reviewed: false,
    sources: [OPENSTAX_LEG, OPENSTAX_ARM, PRESCRIBE],
    sections: [
      {
        id: 'm28-l4-ankle',
        heading: 'Ankle: balance and gentle loading',
        paragraphs: [
          'For the ankle and foot, a common plan is gentle balance work, calf strengthening within a pain-free range, and mobility for the ankle joint. Module 22 has the one-leg stand, and Module 26 has the ankle and foot.',
          'Start with support, such as holding a wall, and remove the support as the client gains control.',
        ],
        picture: 'A tightrope walker with a pole. Use the pole at first, then put it down.',
        memoryAid: { title: 'Support first, then let go', text: 'Hold support at the start, and remove it as balance grows.' },
        onTheCouch: 'Note how long the client can balance on each leg, and compare the two sides at each session.',
        simpler: 'For the ankle, practise balance while holding something, then gently strengthen the calf. Let go of the support when you feel steady.',
      },
      {
        id: 'm28-l4-arm',
        heading: 'Elbow, wrist and hand: load and grip',
        paragraphs: [
          'For the elbow, wrist and hand, the focus is often on managing load, gentle strengthening of the forearm and wrist, and grip work when the client is ready. Module 25 has tennis elbow and carpal tunnel.',
          'Keep the wrist in a comfortable position, and build up grip strength slowly. Stop if numbness, tingling or sharp pain appears.',
        ],
        picture: 'Holding a cup with a full handle, gently at first, then with a little more weight as the hand gets stronger.',
        memoryAid: { title: 'Grip gently, build slowly', text: 'A comfortable grip, then a little more load each week.' },
        onTheCouch: 'Ask the client to show you how they grip a bag or a phone. Change one habit at a time.',
        simpler: 'For the elbow, wrist and hand, manage the load and gently build up the forearm and grip. Stop if there is numbness, tingling or sharp pain.',
      },
    ],
    questions: [
      {
        id: 'm28-q4-1',
        prompt: 'For an unsteady ankle, what should the client use at the start of balance work?',
        options: ['Nothing, at full speed', 'Support such as a wall, removed as balance grows', 'A heavy weight', 'Their eyes closed'],
        answer: 1,
        explanation: 'Support at the start, removed gradually, is the safe way to build balance. Full speed, heavy weights and closed eyes are not the safe start.',
      },
      {
        id: 'm28-q4-2',
        prompt: 'For the elbow and wrist, what is the main focus in the early stages?',
        options: ['Maximum grip strength straight away', 'Managing load and gentle strengthening', 'Ignoring the load', 'Cracking the wrist'],
        answer: 1,
        explanation: 'Managing load and gentle strengthening come first. Maximum grip straight away, ignoring load and cracking the wrist are not the plan.',
      },
      {
        id: 'm28-q4-3',
        prompt: 'When should the client stop a hand or wrist exercise?',
        options: ['When they feel a comfortable stretch', 'When numbness, tingling or sharp pain appears', 'Never', 'When they feel bored'],
        answer: 1,
        explanation: 'Numbness, tingling or sharp pain are reasons to stop. A comfortable stretch and boredom are not reasons to stop.',
      },
    ],
  },
];
