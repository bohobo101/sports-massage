import type { Lesson } from './types';

/**
 * Module 28: Corrective exercise.
 * Topics from the Level 4 learner manual, written in our own words. Facts checked by Claude against the sources below on 30 Dec 2026.
 * Claims with no source found were removed or are worded as practice advice.
 * Prescribing exercise is in scope for the qualification (B3x, 29 Dec 2026).
 */
const AAOS_SPINE = { title: 'American Academy of Orthopaedic Surgeons, Spine conditioning program', url: 'https://orthoinfo.aaos.org/en/recovery/spine-conditioning-program/' };
const AAOS_HIP = { title: 'American Academy of Orthopaedic Surgeons, Hip conditioning program', url: 'https://orthoinfo.aaos.org/en/recovery/hip-conditioning-program/' };
const AAOS_SHOULDER = { title: 'American Academy of Orthopaedic Surgeons, Rotator cuff and shoulder conditioning program', url: 'https://orthoinfo.aaos.org/en/recovery/rotator-cuff-and-shoulder-conditioning-program/' };
const AAOS_KNEE = { title: 'American Academy of Orthopaedic Surgeons, Knee conditioning program', url: 'https://orthoinfo.aaos.org/en/recovery/knee-conditioning-program/' };
const AAOS_FOOT = { title: 'American Academy of Orthopaedic Surgeons, Foot and ankle conditioning program', url: 'https://orthoinfo.aaos.org/en/recovery/foot-and-ankle-conditioning-program/' };
const HENRY = { title: 'Henry and others (1999), Effect of number of home exercises on compliance and performance in adults over 65 (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/10078770/' };
const COCHRANE_MCE = { title: 'Motor control exercise for chronic low back pain: Cochrane review, 2016 (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/26742533/' };
const NHS_DISC = { title: 'NHS, Slipped disc', url: 'https://www.nhs.uk/conditions/slipped-disc/' };
const HIP_STRETCH = { title: 'Stretching the hip flexors and performance: systematic review, 2021', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7922112/' };
const NHS_IMPINGE = { title: 'NHS, Shoulder impingement', url: 'https://www.nhs.uk/conditions/shoulder-impingement-syndrome/' };
const COCHRANE_PFPS = { title: 'Exercise for treating patellofemoral pain syndrome: Cochrane review, 2015 (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/25603546/' };
const AAOS_PFPS = { title: 'American Academy of Orthopaedic Surgeons, Patellofemoral pain syndrome', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/patellofemoral-pain-syndrome/' };
const AAOS_ANKLE = { title: 'American Academy of Orthopaedic Surgeons, Sprained ankle', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/sprained-ankle/' };
const BALANCE = { title: 'Bracing and balance training for ankle sprains in athletes: systematic review, 2018', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6044595/' };
const AAOS_TENNIS = { title: 'American Academy of Orthopaedic Surgeons, Tennis elbow', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/tennis-elbow-lateral-epicondylitis/' };
const NHS_CARPAL = { title: 'NHS, Carpal tunnel syndrome', url: 'https://www.nhs.uk/conditions/carpal-tunnel-syndrome/' };

export const MODULE_28_LESSONS: Lesson[] = [
  {
    id: 'm28-l1-principles',
    module: 28,
    code: '28.1',
    title: 'Corrective exercise: the principles',
    minutes: 20,
    reviewed: true,
    sources: [AAOS_SPINE, HENRY],
    sections: [
      {
        id: 'm28-l1-what',
        heading: 'What a corrective exercise is for',
        paragraphs: [
          'A **corrective exercise** is a simple, planned movement the client does between sessions to support the treatment. Strengthening helps to support a joint, and stretching helps to keep its range of movement.',
          'It is not a workout. It starts small, uses movement the client can manage, and builds slowly. You choose it from what you found in the assessment in Modules 18 and 23.',
        ],
        picture: 'Watering a plant a little and often. One big bucket on Sunday does not do the same job.',
        memoryAid: { title: 'Small, planned, comfortable', text: 'Start small, plan each step, and keep it free of pain.' },
        onTheCouch: 'Ask the client to show you the exercise before they go home. Check the form, and note how many reps and how often.',
        simpler: 'A corrective exercise is a small, planned movement the client does between sessions. It helps movement and strength come back. It starts small and grows slowly.',
      },
      {
        id: 'm28-l1-rules',
        heading: 'Three rules before any prescription',
        paragraphs: [
          'Start by **checking safety**: give no exercise if there is a red flag from earlier modules. Next, **warm up**, with five to ten minutes of easy movement such as walking. Then **show and watch**: the client does it with you, and you check it again next time.',
          'Exercise should not hurt. Keep the list short. In a small study of adults over 65, people given two exercises did them better than people given eight. Write down the sets, the repetitions, how often, and where the client should feel it.',
        ],
        picture: 'A shopping list. Two items and you remember both. Eight items and you come home without the milk.',
        memoryAid: { title: 'Safe, warm, show', text: 'Check it is safe, warm up, then show it and watch it.' },
        onTheCouch: 'Ask the client to teach the exercise back to you before they leave. If they can teach it, they can do it at home.',
        simpler: 'Check it is safe, warm up, and watch the client do it. Give only a few exercises and write them down. Exercise should not hurt.',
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
        prompt: 'What should come before the exercises themselves?',
        options: ['Heavy loading', 'Five to ten minutes of easy movement to warm up', 'Maximum repetitions', 'A long static hold until it hurts'],
        answer: 1,
        explanation: 'Warm up with something easy, such as walking. Heavy loading and maximum repetitions are not a starting point, and exercise should not hurt.',
      },
      {
        id: 'm28-q1-3',
        prompt: 'In a small study of adults over 65, who performed their exercises best?',
        options: ['People given two', 'People given eight', 'People given none', 'There was no difference between any groups'],
        answer: 0,
        explanation: 'People given two exercises did them better than those given eight. More can look more thorough, but a short list is easier to do well.',
      },
      {
        id: 'm28-q1-4',
        prompt: 'The client says the exercise hurts. What do you do?',
        options: ['Tell them to push through', 'Stop, and make it easier or change it', 'Double the repetitions', 'Ignore it, because pain means it is working'],
        answer: 1,
        explanation: 'These exercises should not hurt, so stop and adapt. “No pain, no gain” is a tempting idea, but it does not apply here.',
      },
    ],
  },
  {
    id: 'm28-l2-spine-hip',
    module: 28,
    code: '28.2',
    title: 'Corrective exercise for the spine and hip',
    minutes: 20,
    reviewed: true,
    sources: [AAOS_SPINE, AAOS_HIP, COCHRANE_MCE, NHS_DISC, HIP_STRETCH],
    sections: [
      {
        id: 'm28-l2-spine',
        heading: 'Spine: pick something the client will do',
        paragraphs: [
          '**Bird dog** and **plank** are two common choices. Bird dog, on hands and knees with the opposite arm and leg reaching out, works the back extensors and gluteal muscles. Plank also works the abdominals. Module 22 has more on Plank.',
          'You may hear that everyone with back pain needs special core exercises. A Cochrane review found that they are about as good as other kinds of exercise, so choose what the client likes, can do safely and will keep up. Stop if pain spreads or new symptoms appear.',
        ],
        picture: 'A dog pointing at a bird: one paw forward, the opposite back leg stretched out behind, perfectly still.',
        memoryAid: { title: 'The best one is the one they do', text: 'No exercise type is clearly better for long-lasting back pain, so pick one that will get done.' },
        onTheCouch: 'Start with a few seconds in bird dog and watch for wobbling or a sagging back. Make it easier by moving only the leg.',
        simpler: 'Bird dog and plank both work the back and trunk. No type of exercise is clearly best for back pain, so choose one the client likes and will keep doing.',
      },
      {
        id: 'm28-l2-hip',
        heading: 'Hip: strengthen the side, stretch the front gently',
        paragraphs: [
          '**Hip abduction**, which means lifting the leg out to the side, works gluteus medius and the other muscles on the outside of the hip. The client can do it lying on their side. Add a small weight only when it becomes easy.',
          'If the front of the hip feels tight, add a short, gentle hip flexor stretch. In a review of studies, stretches of 30 to 90 seconds did not reduce performance, while very long ones reduced it very slightly. Keep the pelvis steady in both exercises.',
        ],
        picture: 'A drawbridge, lifting slowly and lowering slowly, while the castle stays still.',
        memoryAid: { title: 'Lift the bridge, still the castle', text: 'The leg moves and the pelvis stays put.' },
        onTheCouch: 'Put the client’s hand on their own hip bone so they can feel whether the pelvis rolls. If it does, make the lift smaller.',
        simpler: 'Lift the leg out to the side to strengthen the outside of the hip. Stretch the front of the hip gently and briefly. Keep the pelvis still.',
      },
    ],
    questions: [
      {
        id: 'm28-q2-1',
        prompt: 'Which exercise type is clearly best for long-lasting low back pain?',
        options: ['Core stability exercises', 'None is clearly better, so choose what suits the client', 'Heavy lifting', 'Bed rest'],
        answer: 1,
        explanation: 'A Cochrane review found that core-style exercise gives similar results to other exercise. It is a fine choice, but it is not special, and bed rest is not advised.',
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
        prompt: 'During a side leg lift, the client’s pelvis rolls backwards. What should you do?',
        options: ['Add a weight', 'Make the lift smaller', 'Ask them to push through', 'Speed it up'],
        answer: 1,
        explanation: 'A smaller lift lets the client keep the pelvis still, so the right muscles work. Extra weight or speed would make the control harder.',
      },
      {
        id: 'm28-q2-4',
        prompt: 'Which muscles does bird dog mainly work?',
        options: ['Back extensors and gluteal muscles', 'Biceps and triceps', 'Calf muscles', 'Neck flexors'],
        answer: 0,
        explanation: 'Bird dog works the muscles along the back and the buttocks. The arm reaches out, but the biceps and triceps are not the main target.',
      },
    ],
  },
  {
    id: 'm28-l3-shoulder-knee',
    module: 28,
    code: '28.3',
    title: 'Corrective exercise for the shoulder and knee',
    minutes: 20,
    reviewed: true,
    sources: [AAOS_SHOULDER, NHS_IMPINGE, AAOS_KNEE, AAOS_PFPS, COCHRANE_PFPS],
    sections: [
      {
        id: 'm28-l3-shoulder',
        heading: 'Shoulder: swing first, then strengthen',
        paragraphs: [
          'The **pendulum** is a gentle place to start. The client leans forwards with one hand on a table, lets the sore arm hang, and swings it lightly forwards and back, side to side, and in circles.',
          'Next come stretches and strengthening for the rotator cuff and the muscles around the shoulder blade, all without pain. Keep the shoulder moving, but cut down on repeated overhead work while it is irritated.',
        ],
        picture: 'A grandfather clock. The body is the case, standing still, and the arm is the pendulum, swinging with no effort.',
        memoryAid: { title: 'Swing, stretch, strengthen', text: 'Gentle swings to begin with, then stretches, then strength.' },
        onTheCouch: 'Check that the client’s back is not rounded, their knees are not locked, and the arm hangs freely. The swing should look lazy.',
        simpler: 'Start with gentle pendulum swings, letting the arm hang and sway. Then add stretches and strengthening that do not hurt. Go easy on overhead work for now.',
      },
      {
        id: 'm28-l3-knee',
        heading: 'Knee: half squats and hips',
        paragraphs: [
          'A **half squat** works the quadriceps, gluteals and hamstrings. The client lowers the hips by about 25 cm, as if sitting into a chair, with the weight in the heels, then stands up. A chair back or wall helps with balance.',
          'Add hip abduction from Lesson 28.2, because hip and knee exercises together may help kneecap pain more than knee exercises alone. Squatting can bring on kneecap pain, so use a smaller range, or a different exercise, if it hurts.',
        ],
        picture: 'Lowering yourself on to a cold toilet seat. Slowly, with control, and ready to stand straight back up.',
        memoryAid: { title: 'Hover over the chair', text: 'Go down as if to sit, stop well before a full squat, and stand up through the heels.' },
        onTheCouch: 'Watch from the front and the side. If it hurts, try a smaller range before you give up on the exercise.',
        simpler: 'A half squat strengthens the thighs and buttocks. Lower a little, as if sitting on a chair, then stand. Make it smaller if it hurts, and strengthen the hips too.',
      },
    ],
    questions: [
      {
        id: 'm28-q3-1',
        prompt: 'Which is a gentle way to start shoulder exercise?',
        options: ['Overhead press with weights', 'Pendulum swings', 'Pull-ups', 'Throwing a ball hard'],
        answer: 1,
        explanation: 'Pendulum swings let the arm hang and move without much effort. The others load the shoulder heavily or work overhead, which can irritate it.',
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
        prompt: 'A half squat brings on kneecap pain. What do you try?',
        options: ['A deeper squat', 'A smaller range, or a different exercise', 'More repetitions', 'A heavier weight'],
        answer: 1,
        explanation: 'Squatting can bring on kneecap pain, so reduce the range or change the exercise. Going deeper, heavier or longer adds more of what is causing the pain.',
      },
      {
        id: 'm28-q3-4',
        prompt: 'Why add hip exercises for kneecap pain?',
        options: ['They may help more than knee exercises alone', 'They replace the need for assessment', 'They straighten the kneecap at once', 'The knee has no muscles'],
        answer: 0,
        explanation: 'Hip and knee exercises together may reduce pain more than knee work alone. The evidence is low quality, and nothing changes the kneecap at once.',
      },
    ],
  },
  {
    id: 'm28-l4-ankle-hand',
    module: 28,
    code: '28.4',
    title: 'Corrective exercise for the ankle, elbow, wrist and hand',
    minutes: 20,
    reviewed: true,
    sources: [AAOS_FOOT, AAOS_ANKLE, BALANCE, AAOS_TENNIS, NHS_CARPAL],
    sections: [
      {
        id: 'm28-l4-ankle',
        heading: 'Ankle: balance and heel raises',
        paragraphs: [
          'Balance training matters after a sprain, because poor balance often leads to another one. Start by standing on one leg next to a wall. When that is steady, take the support away, and later try it with the eyes closed. In athletes, balance training cut the risk of a sprain by almost half.',
          '**Heel raises** strengthen the calf. Begin on both feet with a hand on a chair, and move to one foot as strength improves.',
        ],
        picture: 'A tightrope walker with a pole. Use the pole at first, then put it down.',
        memoryAid: { title: 'Wall, no wall, eyes closed', text: 'Three steps for balance: with support, without support, then without looking.' },
        onTheCouch: 'Note how long the client can balance on each leg, and compare the two sides at each session.',
        simpler: 'Practise standing on one leg, with a wall nearby at the start. Add heel raises on both feet, then on one. Good balance helps to prevent another sprain.',
      },
      {
        id: 'm28-l4-arm',
        heading: 'Elbow, wrist and hand',
        paragraphs: [
          'For tennis elbow, exercises that strengthen the forearm muscles can help, once the client has cut down on what makes it worse. Build up slowly over weeks.',
          'For carpal tunnel syndrome, there is a small amount of evidence that hand exercises ease the symptoms. A night splint and less forceful gripping come first. Stop any hand exercise that brings on numbness, tingling or sharp pain.',
        ],
        picture: 'Learning a scale on the piano. Slow, light and regular beats loud and once a month.',
        memoryAid: { title: 'Less strain, then more strength', text: 'Cut the irritation down, then build the muscle up.' },
        onTheCouch: 'Ask the client to show you how they grip a bag or a phone. Change one habit at a time.',
        simpler: 'For tennis elbow, ease the load and then strengthen the forearm. For carpal tunnel, hand exercises may help a little. Stop if there is numbness, tingling or sharp pain.',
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
        prompt: 'For carpal tunnel syndrome, how strong is the evidence for hand exercises?',
        options: ['Very strong', 'There is a small amount', 'They always make it worse', 'They replace a night splint'],
        answer: 1,
        explanation: 'The NHS says there is a small amount of evidence. They can be tried alongside a night splint, but they do not replace it.',
      },
      {
        id: 'm28-q4-3',
        prompt: 'When should the client stop a hand or wrist exercise?',
        options: ['When they feel a comfortable stretch', 'When numbness, tingling or sharp pain appears', 'Never', 'When they feel bored'],
        answer: 1,
        explanation: 'Numbness, tingling or sharp pain are reasons to stop. A comfortable stretch and boredom are not reasons to stop.',
      },
      {
        id: 'm28-q4-4',
        prompt: 'What did research in athletes find about balance training?',
        options: ['It cut the risk of ankle sprains by almost half', 'It caused more sprains', 'It only helps swimmers', 'It made no difference'],
        answer: 0,
        explanation: 'A review found that balance training reduced the risk by 46 per cent. It is simple, needs no equipment, and suits almost anyone who can stand safely.',
      },
    ],
  },
];
