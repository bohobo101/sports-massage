import type { Lesson } from './types';

/**
 * Module 15: Movement and gait. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 * Memory aids are tied to the topic (B3x's rule, 9 Dec 2026).
 */
const POSTURE = { title: 'Physiopedia, Posture', url: 'https://www.physio-pedia.com/Posture' };
const GAIT = { title: 'Physiopedia, The Gait Cycle', url: 'https://www.physio-pedia.com/The_Gait_Cycle' };
const RUNNING = { title: 'Physiopedia, Running Biomechanics', url: 'https://www.physio-pedia.com/Running_Biomechanics' };
const UCS = { title: 'Physiopedia, Upper-Crossed Syndrome', url: 'https://www.physio-pedia.com/Upper-Crossed_Syndrome' };
const GMED = { title: 'Physiopedia, Gluteus Medius', url: 'https://www.physio-pedia.com/Gluteus_Medius' };
const SAGITTAL = { title: 'Czaprowski and others (2018), Non-structural misalignments of body posture in the sagittal plane, Scoliosis and Spinal Disorders', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5836359/' };
const HEAD_NECK = { title: 'Mahmoud and others (2019), The Relationship Between Forward Head Posture and Neck Pain, Current Reviews in Musculoskeletal Medicine', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6942109/' };
const GAIT_REVIEW = { title: 'Step-by-step insight into gait analysis (2025), Knee Surgery, Sports Traumatology, Arthroscopy', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13418446/' };
const GAIT_SPINE = { title: 'Natarajan and others (2022), Analysing gait patterns in degenerative lumbar spine diseases, Journal of Spine Surgery', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8990405/' };
const ABDUCTORS = { title: 'Optimizing Hip Abductor Strengthening for Lower Extremity Rehabilitation (2025), Journal of Functional Morphology and Kinesiology', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12372021/' };
const LEG_BONES = { title: 'OpenStax Anatomy and Physiology, 8.4 Bones of the Lower Limb', url: 'https://openstax.org/books/anatomy-and-physiology/pages/8-4-bones-of-the-lower-limb' };
const RUN_MUSCLES = { title: 'Muscle contributions to propulsion and support during running (2010), Journal of Biomechanics', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2973845/' };
const UCS_REVIEW = { title: 'Chaudhuri and others (2023), Physiotherapeutic Interventions for Upper Cross Syndrome, Cureus', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10583860/' };
const LCS_TRIAL = { title: 'NASM-based corrective exercises in women with lower cross syndrome (2026), PLOS One', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12959714/' };

export const MODULE_15_LESSONS: Lesson[] = [
  {
    id: 'm15-l1-posture',
    module: 15,
    code: '15.1',
    title: 'Posture',
    minutes: 15,
    reviewed: true,
    sources: [POSTURE, SAGITTAL, HEAD_NECK],
    sections: [
      {
        id: 'm15-l1-what',
        heading: 'What posture really is',
        paragraphs: [
          '**Posture** is the position of your body in space that keeps you balanced, whether you are still or moving. It is mostly automatic: your muscles keep adjusting against gravity without you thinking about it.',
          '**Static posture** is holding a still position, like standing in a queue. **Dynamic posture** is staying balanced while you move, like walking or reaching.',
        ],
        picture: 'A tightrope walker. Even standing “still” on the rope, they make tiny constant corrections. Your body does the same thing all day, just on solid ground.',
        memoryAid: { title: 'Static stands, dynamic dances', text: 'Static posture is standing still. Dynamic posture is staying balanced while you dance about. Both are mostly automatic.' },
        onTheCouch: 'Watch clients stand and walk in as they arrive. How they hold themselves when they aren’t thinking about it tells you more than asking them to “stand up straight”.',
        simpler: 'Posture is how your body holds itself balanced, both standing still (static) and moving (dynamic). It mostly happens without you thinking about it.',
      },
      {
        id: 'm15-l1-plumb',
        heading: 'The plumb line',
        paragraphs: [
          'One common way to check standing posture from the side is a **plumb line**: an imaginary vertical line.',
          'In the standard model, the line passes through the earlobe, the tip of the shoulder (**acromion**), the **greater trochanter** of the hip, just in front of the middle of the knee, and the **lateral malleolus** of the ankle.',
          'This ideal is a reference point, not a rule. Physiopedia notes that the standard is debated, and almost nobody lines up perfectly.',
        ],
        picture: 'A soldier standing to attention beside a builder’s plumb line hanging from the ceiling. The string falls past the ear, shoulder, hip, knee and ankle, top to bottom.',
        memoryAid: { title: 'Every Soldier Has Knobbly Ankles', text: 'Ear, Shoulder, Hip, Knee, Ankle: the plumb-line points from top to bottom on a soldier standing to attention.' },
        onTheCouch: 'Note where a client’s landmarks sit compared with the line, for example the ear well in front of the shoulder. Record what you see in their notes and recheck it at later sessions.',
        simpler: 'From the side, a “good” standing posture lines up the ear, shoulder, hip, knee and ankle on one vertical line. It’s a guide, not a perfect target.',
      },
      {
        id: 'm15-l1-types',
        heading: 'Common postures, and an honest warning',
        paragraphs: [
          '**Forward head posture**: the chin juts forward, with the neck bent low down and tipped back at the top.',
          'Kyphosis: an exaggerated rounding of the upper back. Lordosis: an exaggerated inward curve of the lower back, with the pelvis tipped forwards (**anterior tilt**).',
          'Flat back: the lower back curve is flattened and the pelvis sits level or tips backwards (**posterior tilt**). **Sway back**: the hips and pelvis shift forwards and the upper body leans back behind them.',
          'The honest bit: research on whether posture causes pain is unclear and inconsistent. Some weak links exist, such as forward head posture with neck pain in adults, but a posture is not a diagnosis.',
        ],
        picture: 'A line-up of characters at a bus stop: a tortoise poking its head forward (forward head), a typist hunched over a keyboard (kyphosis), a duck sticking its bottom out (lordosis), a stiff ironing board (flat back) and a teenager slouching with their hips pushed forward (sway back).',
        memoryAid: { title: 'Tortoise, typist, duck, ironing board, slouching teen', text: 'Forward head is the tortoise. Kyphosis is the typist hunched over a keyboard. Lordosis is the duck’s bottom. Flat back is the ironing board. Sway back is the slouching teen.' },
        onTheCouch: 'Never tell a client their posture is “causing” their pain. Describe what you see, treat the tissues that feel tight or tender, and refer on if pain is persistent or unexplained.',
        simpler: 'Common postures are forward head, kyphosis (rounded upper back), lordosis (big low back curve), flat back and sway back. Research hasn’t shown that posture on its own clearly causes pain.',
      },
    ],
    questions: [
      {
        id: 'm15-q1-1',
        prompt: 'Which landmarks does the side-view plumb line pass through, top to bottom?',
        options: ['Ear, shoulder, hip, knee, ankle', 'Nose, chest, navel, knee, toes', 'Ear, elbow, hip, heel', 'Chin, sternum, pubis, ankle'],
        answer: 0,
        explanation: 'Every Soldier Has Knobbly Ankles: ear, shoulder, hip, knee, ankle. The nose, chest and navel line is a front view, not side. The elbow moves with the arm, so it’s not a fixed landmark.',
      },
      {
        id: 'm15-q1-2',
        prompt: 'Which posture has an exaggerated inward curve of the lower back with the pelvis tipped forward?',
        options: ['Flat back', 'Sway back', 'Lordosis', 'Kyphosis'],
        answer: 2,
        explanation: 'Lordosis, the duck’s bottom. Flat back and sway back don’t have the extra forward tip: the pelvis is level, or tipped back a little. Kyphosis is rounding of the upper back.',
      },
      {
        id: 'm15-q1-3',
        prompt: 'What does the research say about posture and pain?',
        options: ['Bad posture always causes pain', 'The link is unclear and inconsistent', 'Posture has nothing to do with the body', 'Only kyphosis causes pain'],
        answer: 1,
        explanation: 'The link is unclear and inconsistent, with only some weak associations. “Always causes pain” is the tempting myth. Posture still matters as information, and no single posture is proven to cause pain.',
      },
      {
        id: 'm15-q1-4',
        prompt: 'Standing balanced while you reach for a shelf is an example of…',
        options: ['Static posture', 'Dynamic posture', 'Kyphosis', 'Flat back'],
        answer: 1,
        explanation: 'Dynamic posture, staying balanced while you move. Static posture is holding still. Kyphosis and flat back are posture types, not kinds of balance.',
      },
    ],
  },
  {
    id: 'm15-l2-walking',
    module: 15,
    code: '15.2',
    title: 'The walking cycle',
    minutes: 15,
    reviewed: true,
    sources: [GAIT, GMED, GAIT_REVIEW, GAIT_SPINE, ABDUCTORS],
    sections: [
      {
        id: 'm15-l2-phases',
        heading: 'Stance and swing',
        paragraphs: [
          'Walking is a repeating cycle with two phases for each leg. In the **stance phase** some part of the foot is on the ground. In the **swing phase** the foot is in the air, moving forward.',
          'In normal walking, stance is about 60% of the cycle and swing about 40%.',
          'For about 20% of the cycle both feet are on the ground: 10% at the start of stance and 10% at the end. These are the **double-support periods**.',
        ],
        picture: 'A bar chart painted on the pavement: a long green bar for stance (60) and a shorter blue bar for swing (40), with two small overlap patches where both footprints are down.',
        memoryAid: { title: 'Sixty down, forty up', text: 'Walking: 60% stance (on the ground), 40% swing (in the air). Both feet down twice in each cycle, 10% each time.' },
        onTheCouch: 'You can watch a client walk across the room in a few seconds. Look at one leg at a time: does it spend the same time on the ground as the other?',
        simpler: 'Each leg spends about 60% of a walking step on the ground (stance) and 40% in the air (swing). Both feet are down together for short moments.',
      },
      {
        id: 'm15-l2-stance',
        heading: 'Five moments on the ground',
        paragraphs: [
          'Physiopedia splits stance into five parts: **initial contact** (heel strike), **loading response** (foot flat), **mid-stance**, **terminal stance** (heel off) and **pre-swing** (toe off).',
          'Swing has three parts: **initial swing**, **mid-swing** and **late swing**.',
          'At initial contact the ankle’s dorsiflexors work eccentrically, lengthening under control so the foot lowers gently instead of slapping down.',
          'In pre-swing the plantar flexors (calf) push off, and the hamstrings start to bend the knee ready for swing.',
        ],
        picture: 'A footprint stamp being rolled: heel stamps down, the whole foot flattens, you stand over it, the heel peels up, and finally the toe flicks off.',
        memoryAid: { title: 'Walk it and say it', text: 'Stand up and take three slow steps, saying each part as your foot does it: heel hits, foot flat, stand over it, heel lifts, toe leaves. The five parts of stance, in order, as a footprint rolls from heel to toe.' },
        onTheCouch: 'Runners and walkers load their calves at every push-off and their shin muscles at every heel strike. These are common places to find tension in people who walk or run a lot.',
        simpler: 'On the ground, the foot goes heel strike, foot flat, mid-stance, heel off, toe off. The shin muscles lower the foot gently at heel strike, and the calf pushes off at the end.',
      },
      {
        id: 'm15-l2-pelvis',
        heading: 'Keeping the pelvis level',
        paragraphs: [
          'When one foot leaves the ground, you are briefly standing on one leg. **Gluteus medius** on the standing leg stops the pelvis dropping on the other side.',
          'This is the waiter’s tray from Module 13. If gluteus medius is weak, the opposite side of the pelvis drops each step: a **Trendelenburg gait**.',
        ],
        picture: 'The waiter again, now walking briskly. Every time one foot lifts, the hand on the standing side keeps the tray of drinks level.',
        memoryAid: { title: 'Standing side holds the tray', text: 'The gluteus medius on the leg you’re standing on keeps the pelvis level. The drop shows up on the other side.' },
        onTheCouch: 'If you notice a hip dip as a client walks in, note which leg they were standing on when it dropped. That’s the side to mention in your notes or referral.',
        simpler: 'When you stand on one leg as you walk, gluteus medius on that side keeps your hips level. If it is weak, the other hip drops.',
      },
    ],
    questions: [
      {
        id: 'm15-q2-1',
        prompt: 'In normal walking, roughly what share of the cycle is stance?',
        options: ['40%', '50%', '60%', '80%'],
        answer: 2,
        explanation: 'About 60%: sixty down, forty up. 40% is swing, the tempting swap. 50% and 80% aren’t the normal split.',
      },
      {
        id: 'm15-q2-2',
        prompt: 'What is the correct order of stance?',
        options: ['Toe off, heel off, foot flat, heel strike, mid-stance', 'Heel strike, foot flat, mid-stance, heel off, toe off', 'Mid-stance, heel strike, toe off, foot flat, heel off', 'Foot flat, heel strike, heel off, mid-stance, toe off'],
        answer: 1,
        explanation: 'Heel hits, foot flats, middle stands, heel lifts, toe leaves. The other three are the same moments in a jumbled order.',
      },
      {
        id: 'm15-q2-3',
        prompt: 'What do the dorsiflexors do at heel strike?',
        options: ['Push the body forward', 'Lower the foot gently by working eccentrically', 'Lift the knee', 'Nothing, they rest'],
        answer: 1,
        explanation: 'They lengthen under control so the foot doesn’t slap down. Pushing forward is the calf’s job at toe off. Lifting the knee is the hip flexors, and they are certainly not resting.',
      },
      {
        id: 'm15-q2-4',
        prompt: 'What percentage of the walking cycle has both feet on the ground?',
        options: ['About 20%', 'About 60%', 'None', 'About 40%'],
        answer: 0,
        explanation: 'About 20%, two double-support moments of 10% each. 60% is stance for one leg and 40% is swing. “None” is running, coming up in the next lesson.',
      },
    ],
  },
  {
    id: 'm15-l3-running',
    module: 15,
    code: '15.3',
    title: 'Running, and muscle patterns',
    minutes: 15,
    reviewed: true,
    sources: [RUNNING, POSTURE, UCS, LEG_BONES, RUN_MUSCLES, UCS_REVIEW, LCS_TRIAL],
    sections: [
      {
        id: 'm15-l3-flip',
        heading: 'Running flips the ratio',
        paragraphs: [
          'Running has no double support. Instead it has **float phases**, when both feet are off the ground.',
          'In running, swing takes about 62% of the cycle and stance only about 38%. Walking was the other way round, 60% stance.',
          'The forces are bigger too. **Ground reaction force** in running can reach about 250% of body weight.',
          'Running needs more balance, strength and joint range than walking. As speed goes up, the trunk leans forward and the **centre of mass** drops.',
        ],
        picture: 'A kangaroo bouncing past a person strolling with a pram. The kangaroo spends most of its time in the air, with both feet off the ground between bounces. The stroller always has a foot down.',
        memoryAid: { title: 'Walking keeps a foot down, running takes off', text: 'Walking: each foot is down about 60% of the time, and there are moments with both feet down. Running: each foot is down only about 40% of the time, and there are moments with both feet in the air (float).' },
        onTheCouch: 'Each running stride lands with up to two and a half times body weight, so their leg muscles do a lot of work with every step. Ask runners about their weekly distance and any recent increase.',
        simpler: 'Walking always has a foot on the ground. Running has moments with both feet in the air. In running, each foot is on the ground for less time and lands with much more force.',
      },
      {
        id: 'm15-l3-crossed',
        heading: 'Crossed patterns: a useful idea, used with care',
        paragraphs: [
          '**Janda** described two common muscle patterns in 1987, known as upper crossed and lower crossed syndrome.',
          '**Upper crossed**: tight upper trapezius, **levator scapulae**, pectorals and **suboccipitals**, with weak deep neck flexors and lower trapezius.',
          '**Lower crossed**: tight hip flexors and lower back extensors, with weak deep abdominals and glutes. This pattern goes with an **anterior pelvic tilt**.',
          'These are not medical diagnoses, and the research does not fully support them. Treat them as a way of organising what you feel, not as proof of what is wrong.',
        ],
        picture: 'Draw a big X over the side view of a person at the shoulders. One stroke of the X joins the tight muscles (back of the neck and front of the chest). The other joins the weak ones (front of the neck and lower trapezius). Draw a second X at the hips the same way.',
        memoryAid: { title: 'Draw the X', text: 'Picture someone side-on and draw an X across them. Upper X: one line joins the back of the neck to the chest, and both ends are tight (upper traps, pecs). The other joins the front of the neck to the mid-back, and both ends are weak (deep neck flexors, lower traps). Lower X, same trick round the pelvis: low back and hip flexors tight, abs and glutes weak.' },
        onTheCouch: 'A desk worker with tight pecs and upper traps fits the upper pattern. Massage can ease the tight side, but the weak side needs exercise, so suggest a referral to a physiotherapist or trainer rather than prescribing exercise yourself unless you’re qualified.',
        simpler: 'Upper crossed: tight chest and upper shoulders, weak front neck and lower back of shoulders. Lower crossed: tight hip flexors and lower back, weak tummy and buttock muscles. They’re useful ideas, not diagnoses.',
      },
    ],
    questions: [
      {
        id: 'm15-q3-1',
        prompt: 'What does running have that walking does not?',
        options: ['Double support', 'A float phase with both feet off the ground', 'A stance phase', 'A swing phase'],
        answer: 1,
        explanation: 'A float phase, the kangaroo in the air. Double support is walking’s feature and running loses it. Both walking and running have stance and swing.',
      },
      {
        id: 'm15-q3-2',
        prompt: 'In running, which phase is longer?',
        options: ['Stance', 'Swing', 'They are equal', 'Double support'],
        answer: 1,
        explanation: 'Swing, about 62%. Stance is the longer phase in walking, which is the tempting mix-up. Running has no double support at all.',
      },
      {
        id: 'm15-q3-3',
        prompt: 'In upper crossed syndrome, which muscles are usually described as tight?',
        options: ['Deep neck flexors and lower trapezius', 'Upper trapezius and pectorals', 'Glutes and abdominals', 'Hamstrings and calves'],
        answer: 1,
        explanation: 'Upper trapezius and pectorals (with levator scapulae and suboccipitals). Deep neck flexors and lower trapezius are the weak diagonal of the same X. Glutes and abdominals are the weak side of lower crossed.',
      },
      {
        id: 'm15-q3-4',
        prompt: 'How should you use the crossed syndrome idea with clients?',
        options: ['As a diagnosis to tell the client', 'As a way to organise what you notice, not proof', 'Ignore it completely', 'Only for runners'],
        answer: 1,
        explanation: 'As a way to organise what you notice. It isn’t a medical diagnosis and the evidence is incomplete, so don’t present it as one. It can still be useful, so ignoring it completely throws away a handy tool, and it isn’t specific to runners.',
      },
    ],
  },
];
