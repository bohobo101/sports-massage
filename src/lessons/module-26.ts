import type { Lesson } from './types';

/**
 * Module 26: Knee and ankle conditions. Drafted 29 Dec 2026 from the Level 4 learner manual's topics (Unit 1 conditions),
 * written in our own words. Facts are NOT yet checked against the sources below: reviewed is false until Claude checks each one.
 */
const PFPS = { title: 'Physiopedia, Patellofemoral Pain Syndrome', url: 'https://www.physio-pedia.com/Patellofemoral_Pain_Syndrome' };
const ITB = { title: 'Physiopedia, Iliotibial Band Syndrome', url: 'https://www.physio-pedia.com/Iliotibial_Band_Syndrome' };
const PLANTAR = { title: 'Physiopedia, Plantar Fasciitis', url: 'https://www.physio-pedia.com/Plantar_Fasciitis' };
const ANKLE = { title: 'Physiopedia, Management of Lateral Ankle Sprains', url: 'https://www.physio-pedia.com/Management_of_Lateral_Ankle_Sprains' };
const OPENSTAX_KNEE = { title: 'OpenStax Anatomy and Physiology, 9.6 Anatomy of Selected Synovial Joints', url: 'https://openstax.org/books/anatomy-and-physiology/pages/9-6-anatomy-of-selected-synovial-joints' };
const OPENSTAX_LEG = { title: 'OpenStax Anatomy and Physiology, 11.6 Appendicular Muscles of the Pelvic Girdle and Lower Limbs', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs' };

export const MODULE_26_LESSONS: Lesson[] = [
  {
    id: 'm26-l1-patellofemoral',
    module: 26,
    code: '26.1',
    title: 'Patellofemoral pain: pain at the front of the knee',
    minutes: 20,
    reviewed: false,
    sources: [PFPS, OPENSTAX_KNEE],
    sections: [
      {
        id: 'm26-l1-what',
        heading: 'The kneecap that does not track well',
        paragraphs: [
          'The **patella**, or kneecap, glides in a groove at the front of the femur. It has to stay in the middle of that groove as the knee bends and straightens.',
          '**Patellofemoral pain** is ache at the front or around the kneecap, often when going up or down stairs, squatting or sitting with the knee bent for a long time. It is linked to load and to how the kneecap tracks.',
        ],
        picture: 'A train on a track that is slightly off-centre. Each time it runs, the wheels rub the side of the rail.',
        memoryAid: { title: 'Kneecap in the groove', text: 'The patella should glide in the femur groove. Off-centre gliding hurts at the front.' },
        onTheCouch: 'Ask about stairs and sitting. Note any knee-cap tenderness on palpation, and compare with the other side.',
        simpler: 'Patellofemoral pain is an ache at the front of the knee, linked to the kneecap not gliding smoothly. It often hurts on stairs, squatting and sitting for a long time.',
      },
      {
        id: 'm26-l1-care',
        heading: 'Load and strength',
        paragraphs: [
          'Care usually focuses on managing load and strengthening the hip and thigh muscles, which help keep the kneecap tracking well. Massage can ease the tissue around the knee, but it does not change how the kneecap glides on its own.',
          'Refer if there is swelling, locking, the knee giving way, or pain after a twist or a fall.',
        ],
        picture: 'A steering wheel that pulls to one side. The whole car needs a check, not just the wheel.',
        memoryAid: { title: 'Strengthen the hip to steer the knee', text: 'Hip and thigh strength help keep the kneecap on track.' },
        onTheCouch: 'Ask about the hip as well as the knee, because weak hips are often part of the picture.',
        simpler: 'Care for patellofemoral pain focuses on the load and on strengthening the hip and thigh. Refer if the knee locks, gives way or swells after a twist or fall.',
      },
    ],
    questions: [
      {
        id: 'm26-q1-1',
        prompt: 'What is the patella?',
        options: ['The kneecap', 'The shin bone', 'The thigh muscle', 'The ankle joint'],
        answer: 0,
        explanation: 'The patella is the kneecap. The shin bone is the tibia, the thigh muscle is a muscle, and the ankle joint is further down.',
      },
      {
        id: 'm26-q1-2',
        prompt: 'Which everyday movement often brings on patellofemoral pain?',
        options: ['Going up or down stairs', 'Lifting a cup', 'Blinking', 'Reading'],
        answer: 0,
        explanation: 'Stairs load the kneecap. Lifting a cup, blinking and reading put little load through the knee.',
      },
      {
        id: 'm26-q1-3',
        prompt: 'Which sign means the client needs a medical referral?',
        options: ['Ache at the front of the knee on stairs', 'Locking or giving way of the knee', 'Mild stiffness after sitting', 'Discomfort when squatting'],
        answer: 1,
        explanation: 'Locking and giving way need a medical check. The other options are part of the usual pattern for this condition.',
      },
    ],
  },
  {
    id: 'm26-l2-itb',
    module: 26,
    code: '26.2',
    title: 'Iliotibial band: the outside of the knee',
    minutes: 20,
    reviewed: false,
    sources: [ITB, OPENSTAX_LEG],
    sections: [
      {
        id: 'm26-l2-what',
        heading: 'What the band is',
        paragraphs: [
          'The **iliotibial band (ITB)** is a thick band of fascia running down the outside of the thigh, from the hip to just below the knee. The tensor fasciae latae and gluteus maximus both feed into it.',
          'ITB pain is felt on the outside of the knee, often in runners and cyclists. The band itself does not stretch much, so the pain is usually about load and friction rather than a tight band.',
        ],
        picture: 'A long elastic strap down the side of a bag. Pull it over and over, and it rubs where it bends.',
        memoryAid: { title: 'Outside band, outside knee', text: 'The band runs down the outside, and the pain is on the outside.' },
        onTheCouch: 'Ask about the client’s training and where they feel it. Compare the two sides, and check the hip as well as the knee.',
        simpler: 'The iliotibial band is a strong band of tissue down the outside of the thigh. Pain on the outside of the knee often comes from load and rubbing, not just a tight band.',
      },
      {
        id: 'm26-l2-care',
        heading: 'Managing ITB pain',
        paragraphs: [
          'Care usually includes reducing the load, strengthening the hip muscles, especially gluteus medius, and adjusting training. Massage can ease the surrounding tissue.',
          'Refer if the knee is swollen, if there is a locking feeling, or if pain does not ease with changes to load.',
        ],
        picture: 'A bicycle chain that is rubbing. Adjust the gears, and the rubbing eases.',
        memoryAid: { title: 'Hip holds, band eases', text: 'Strong gluteus medius and less load help the band rub less.' },
        onTheCouch: 'Ask the client to show you their usual route or movement, then suggest one change to try before the next session.',
        simpler: 'Pain on the outside of the knee is often from the band rubbing. Easing the load and strengthening the hip usually helps, and a swollen or locking knee needs a referral.',
      },
    ],
    questions: [
      {
        id: 'm26-q2-1',
        prompt: 'Where is the iliotibial band?',
        options: ['Down the inside of the thigh', 'Down the outside of the thigh', 'Across the back of the knee', 'Under the foot'],
        answer: 1,
        explanation: 'The band runs down the outside of the thigh. The inside, the back of the knee and the sole are not its path.',
      },
      {
        id: 'm26-q2-2',
        prompt: 'Which muscle feeds into the iliotibial band?',
        options: ['Tensor fasciae latae', 'Soleus', 'Tibialis posterior', 'Platysma'],
        answer: 0,
        explanation: 'Tensor fasciae latae feeds into the band, along with gluteus maximus. Soleus, tibialis posterior and platysma are not part of it.',
      },
      {
        id: 'm26-q2-3',
        prompt: 'Why is ITB pain often treated as a load problem rather than a tight band?',
        options: ['The band does not stretch much, so pain is usually about rubbing and load', 'The band is made of bone', 'The band has no nerves', 'The band is always torn'],
        answer: 0,
        explanation: 'The band stretches only a little, so pain is more often about load and friction. It is not made of bone, and a torn band is not the usual pattern.',
      },
    ],
  },
  {
    id: 'm26-l3-plantar',
    module: 26,
    code: '26.3',
    title: 'Plantar fascia: the pain under the heel',
    minutes: 20,
    reviewed: false,
    sources: [PLANTAR, OPENSTAX_LEG],
    sections: [
      {
        id: 'm26-l3-what',
        heading: 'The sole’s tough sheet',
        paragraphs: [
          'The **plantar fascia** is a thick sheet of tissue along the sole of the foot, from the heel to the toes. It supports the arch and helps the foot spring during walking.',
          'Pain under the heel, often worst on the first steps in the morning, is linked to load and irritation at the heel where the fascia attaches.',
        ],
        picture: 'A bowstring along the sole. Tension holds the arch up, and too much pull makes it sore at the heel.',
        memoryAid: { title: 'First steps hurt', text: 'Morning pain under the heel is a classic plantar sign.' },
        onTheCouch: 'Ask about first steps in the morning, and compare with pain after a long walk. Note where the pain is, from the heel or further along the sole.',
        simpler: 'The plantar fascia is a strong band under the foot that supports the arch. Pain under the heel, especially on first steps in the morning, is often from load on that band.',
      },
      {
        id: 'm26-l3-care',
        heading: 'Care and referral',
        paragraphs: [
          'Care usually includes managing load, footwear and calf flexibility, with gentle work on the sole and calf. Strengthening the foot and calf builds up the tissue over time.',
          'Refer if there is numbness, swelling, a sudden loss of function, or pain that does not improve after several weeks of appropriate care.',
        ],
        picture: 'A rubber band that has been stretched too often. Rest it and build it up slowly, rather than snapping it hard.',
        memoryAid: { title: 'Calf, sole, shoes', text: 'Check the calf, treat the sole gently, and look at the shoes.' },
        onTheCouch: 'Ask what shoes the client wears most, and whether they have a flat or cushioned sole. Note any change.',
        simpler: 'For plantar fascia pain, care includes shoes, calf stretching and gentle work on the sole. Refer if there is numbness, swelling, or no improvement after several weeks.',
      },
    ],
    questions: [
      {
        id: 'm26-q3-1',
        prompt: 'Where does the plantar fascia run?',
        options: ['Along the sole, from the heel to the toes', 'Down the back of the thigh', 'Across the top of the knee', 'Inside the ear'],
        answer: 0,
        explanation: 'The plantar fascia runs along the sole. The back of the thigh, the knee and the ear are not its path.',
      },
      {
        id: 'm26-q3-2',
        prompt: 'When is plantar fascia pain often worst?',
        options: ['On the first steps in the morning', 'When sitting with feet up', 'When swimming', 'When asleep'],
        answer: 0,
        explanation: 'First steps in the morning are a classic time for plantar fascia pain. Sitting with feet up and swimming ease the load, and sleep does not load the sole.',
      },
      {
        id: 'm26-q3-3',
        prompt: 'Which of these is a referral sign?',
        options: ['Pain on first steps', 'Numbness, swelling or sudden loss of function', 'Mild tenderness at the heel', 'Tight calves'],
        answer: 1,
        explanation: 'Numbness, swelling and sudden loss of function need a medical check. The other options are part of the usual pattern.',
      },
    ],
  },
  {
    id: 'm26-l4-ankle-foot',
    module: 26,
    code: '26.4',
    title: 'Ankle and foot: sprains and what to check',
    minutes: 20,
    reviewed: false,
    sources: [ANKLE, OPENSTAX_LEG],
    sections: [
      {
        id: 'm26-l4-what',
        heading: 'The ankle as a hinge',
        paragraphs: [
          'The ankle is a hinge joint that mainly moves up and down. The outside ligaments hold it steady, and the muscles of the lower leg control the foot.',
          'A common ankle problem is a sprain, where the outer ligaments are stretched or torn when the foot rolls inwards. Module 17 covers the rolled ankle in detail, and this lesson adds how to check the ankle and foot.',
        ],
        picture: 'A door hinge with a loose pin on one side. Push it the wrong way, and the loose side gives.',
        memoryAid: { title: 'Roll in, outside tears', text: 'The foot rolls in, and the outer ligaments take the strain.' },
        onTheCouch: 'Ask how the injury happened and whether the client heard a pop. Check swelling, and compare the two ankles, from the toes up.',
        simpler: 'The ankle is a hinge that mainly moves up and down. A common injury is when the foot rolls in and stretches or tears the outer ligaments.',
      },
      {
        id: 'm26-l4-check',
        heading: 'A simple check, and referral',
        paragraphs: [
          'Look at the swelling, bruising and how the client walks. Compare the two ankles for range and tenderness, from the toes upwards.',
          'Refer if the client cannot bear weight, if there is a deformity, or if there are numbness or pins and needles in the foot. These are signs of a possible fracture or nerve involvement.',
        ],
        picture: 'A checklist on a clipboard, with each box ticked from toes to shin.',
        memoryAid: { title: 'Toes up, both sides', text: 'Check the foot first, then move up the leg, and always compare both sides.' },
        onTheCouch: 'Ask the client to walk a few steps, and note any limp or pain on weight bearing.',
        simpler: 'Look at the ankle and foot, and compare the two sides. Refer if the client cannot put weight on it, or has numbness or a deformity.',
      },
    ],
    questions: [
      {
        id: 'm26-q4-1',
        prompt: 'What type of joint is the ankle mainly?',
        options: ['A hinge joint', 'A ball and socket joint', 'A pivot joint', 'A fixed joint'],
        answer: 0,
        explanation: 'The ankle is a hinge that mainly moves up and down. Ball and socket joints move in all directions, which the ankle does not.',
      },
      {
        id: 'm26-q4-2',
        prompt: 'A client cannot put any weight on the ankle and has a visible deformity. What do you do?',
        options: ['Massage gently', 'Refer for urgent medical assessment', 'Walk it off', 'Wrap it tightly and wait'],
        answer: 1,
        explanation: 'Inability to bear weight and deformity suggest a possible fracture, so refer urgently. The other options risk harm.',
      },
      {
        id: 'm26-q4-3',
        prompt: 'Which ligaments are most often stretched in a rolled ankle?',
        options: ['The outer ligaments', 'The inner ligaments only', 'The skull ligaments', 'The knee ligaments only'],
        answer: 0,
        explanation: 'The outer ligaments are usually stretched when the foot rolls in. The other ligaments are not the usual site of the rolled ankle.',
      },
    ],
  },
];
