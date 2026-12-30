import type { Lesson } from './types';

/**
 * Module 26: Knee and ankle conditions.
 * Topics from the Level 4 learner manual, written in our own words. Facts checked by Claude against the sources below on 30 Dec 2026.
 * Claims with no source found were removed or are worded as practice advice.
 */
const AAOS_PFPS = { title: 'American Academy of Orthopaedic Surgeons, Patellofemoral pain syndrome', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/patellofemoral-pain-syndrome/' };
const COCHRANE_PFPS = { title: 'Exercise for treating patellofemoral pain syndrome: Cochrane review, 2015 (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/25603546/' };
const NHS_KNEE = { title: 'NHS, Knee pain', url: 'https://www.nhs.uk/symptoms/knee-pain/' };
const ITB = { title: 'Physiopedia, Iliotibial Band Syndrome', url: 'https://www.physio-pedia.com/Iliotibial_Band_Syndrome' };
const FAIRCLOUGH = { title: 'Fairclough and others (2006), The functional anatomy of the iliotibial band (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/16533314/' };
const FALVEY = { title: 'Falvey and others (2010), Iliotibial band syndrome: the evidence behind treatment options (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/19706004/' };
const NHS_PLANTAR = { title: 'NHS, Plantar fasciitis', url: 'https://www.nhs.uk/conditions/plantar-fasciitis/' };
const AAOS_PLANTAR = { title: 'American Academy of Orthopaedic Surgeons, Plantar fasciitis and bone spurs', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/plantar-fasciitis-and-bone-spurs/' };
const RATHLEFF = { title: 'High-load strength training for plantar fasciitis: randomised trial, 2015 (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/25145882/' };
const AAOS_ANKLE = { title: 'American Academy of Orthopaedic Surgeons, Sprained ankle', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/sprained-ankle/' };
const NHS_SPRAIN = { title: 'NHS, Sprains and strains', url: 'https://www.nhs.uk/conditions/sprains-and-strains/' };
const OPENSTAX_JOINTS = { title: 'OpenStax Anatomy and Physiology, 9.6 Anatomy of Selected Synovial Joints', url: 'https://openstax.org/books/anatomy-and-physiology/pages/9-6-anatomy-of-selected-synovial-joints' };
const OPENSTAX_LEG = { title: 'OpenStax Anatomy and Physiology, 11.6 Appendicular Muscles of the Pelvic Girdle and Lower Limbs', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs' };

export const MODULE_26_LESSONS: Lesson[] = [
  {
    id: 'm26-l1-patellofemoral',
    module: 26,
    code: '26.1',
    title: 'Patellofemoral pain: pain at the front of the knee',
    minutes: 20,
    reviewed: true,
    sources: [AAOS_PFPS, COCHRANE_PFPS, NHS_KNEE, OPENSTAX_JOINTS],
    sections: [
      {
        id: 'm26-l1-what',
        heading: 'The kneecap and its groove',
        paragraphs: [
          'The **patella**, or kneecap, slides up and down in a groove at the front of the femur as the knee bends and straightens.',
          '**Patellofemoral pain** is a dull ache at the front of the knee. It often comes on with stairs, squatting, running, or sitting for a long time with the knees bent. Overuse or a sudden increase in activity is a common cause, and sometimes the kneecap does not track well in its groove.',
        ],
        picture: 'A train on its track. Run too many trains too soon, or let one sit slightly off-centre, and the track gets sore.',
        memoryAid: { title: 'Stairs, squats, cinema seats', text: 'Climbing, squatting and long sitting with bent knees are the classic triggers.' },
        onTheCouch: 'Ask about stairs, long sitting, and any recent change in training, shoes or running surface.',
        simpler: 'Patellofemoral pain is an ache at the front of the knee, around the kneecap. Stairs, squats and long sitting often bring it on, and doing too much too soon is a common cause.',
      },
      {
        id: 'm26-l1-care',
        heading: 'Load and strength',
        paragraphs: [
          'Easing back on painful activities and building strength are the usual plan. A Cochrane review found that exercise may reduce pain and improve function, and that working the hips as well as the knees may help more than the knees alone. The evidence is low quality, so no single exercise is best.',
          'Get urgent advice if the knee is very painful or badly swollen, has changed shape, locks or gives way, cannot take weight, or is hot and red with a fever. Suggest a GP if it does not improve within a few weeks.',
        ],
        picture: 'A puppet’s knee on two strings, one from the thigh and one from the hip. Both need to pull well.',
        memoryAid: { title: 'Hip and thigh, share the load', text: 'Strengthen the hips as well as the front of the thigh.' },
        onTheCouch: 'Look at the hip as well as the knee. Hip and thigh muscles both help to control where the kneecap sits.',
        simpler: 'Ease back on what hurts, then strengthen the hips and thighs. Get urgent advice if the knee locks, gives way, cannot take weight or is badly swollen.',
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
      {
        id: 'm26-q1-4',
        prompt: 'Which exercise plan has some evidence of helping patellofemoral pain most?',
        options: ['Hips and knees together', 'Knees only', 'Neck stretches', 'Complete rest'],
        answer: 0,
        explanation: 'A Cochrane review found that hip and knee exercise together may reduce pain more than knee exercise alone. The evidence is low quality, but complete rest or neck stretches have no support here.',
      },
    ],
  },
  {
    id: 'm26-l2-itb',
    module: 26,
    code: '26.2',
    title: 'Iliotibial band: the outside of the knee',
    minutes: 20,
    reviewed: true,
    sources: [ITB, FAIRCLOUGH, FALVEY, NHS_KNEE, OPENSTAX_LEG],
    sections: [
      {
        id: 'm26-l2-what',
        heading: 'What the band is',
        paragraphs: [
          'The **iliotibial band (ITB)** is a thick band of fascia running down the outside of the thigh, from the hip to just below the knee. The tensor fasciae latae and gluteus maximus both feed into it.',
          'ITB pain is felt on the outside of the knee, often in runners and cyclists. It used to be blamed on the band rubbing over the bone. A study of cadavers and scans suggests that the band is pressed against a layer of sensitive fat instead, at about 30 degrees of knee bend.',
        ],
        picture: 'A seat belt over a soft cushion. The belt does not slide much, but every time it tightens, the cushion gets squashed.',
        memoryAid: { title: 'Outside band, squashed not rubbed', text: 'The band runs down the outside, and pressure on the tissue beneath it is the leading idea.' },
        onTheCouch: 'Ask about training, especially running and cycling, and where exactly it hurts. Compare the two sides, and check the hip as well as the knee.',
        simpler: 'The iliotibial band is a strong band down the outside of the thigh. Pain on the outside of the knee may come from the band pressing on sensitive tissue as the knee bends again and again.',
      },
      {
        id: 'm26-l2-care',
        heading: 'Managing ITB pain',
        paragraphs: [
          'Easing back on the activity that brings it on is a sensible start. Hip abductor strength was lower in female runners with ITB pain in one review, so hip strengthening is often included. That shows a link, not a proven cause.',
          'You will not stretch the band itself much. In one study it lengthened by less than half of one per cent when the muscle feeding it contracted. Work on the muscles around the hip instead. Get urgent advice if the knee locks, gives way or is badly swollen.',
        ],
        picture: 'Trying to stretch a leather belt by hand. You will not get far, but you can move the buckle.',
        memoryAid: { title: 'Leave the belt, work the muscles', text: 'The band hardly stretches. The muscles at the hip are the part you can change.' },
        onTheCouch: 'Ask the client to show you their usual route or movement, then suggest one change to try before the next session.',
        simpler: 'Ease the running or cycling that brings it on, and strengthen the hip. The band itself hardly stretches, so work on the muscles that pull on it. A locking or badly swollen knee needs urgent advice.',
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
        prompt: 'Why is trying to stretch the band itself unlikely to help much?',
        options: ['It hardly lengthens', 'It is made of bone', 'It is part of the calf', 'It is always torn'],
        answer: 0,
        explanation: 'In one study it lengthened by less than half of one per cent. It is tough fascia, not bone, and a tear is not the usual problem.',
      },
      {
        id: 'm26-q2-4',
        prompt: 'What does the anatomy study suggest causes ITB pain?',
        options: ['The band pressing on a layer of sensitive fat', 'A broken kneecap', 'A trapped nerve in the foot', 'Too much stretching of the calf'],
        answer: 0,
        explanation: 'The band seems to press on sensitive fat at about 30 degrees of knee bend. The older idea was rubbing over the bone, which the study questioned.',
      },
    ],
  },
  {
    id: 'm26-l3-plantar',
    module: 26,
    code: '26.3',
    title: 'Plantar fascia: the pain under the heel',
    minutes: 20,
    reviewed: true,
    sources: [NHS_PLANTAR, AAOS_PLANTAR, RATHLEFF],
    sections: [
      {
        id: 'm26-l3-what',
        heading: 'The sole’s tough sheet',
        paragraphs: [
          'The **plantar fascia** is a strong band of tissue along the sole of the foot, from the heel to the front of the foot. It supports the arch and absorbs the stresses of walking and running.',
          '**Plantar fasciitis** is pain under the heel and arch. It is often worst on the first steps after sleep or rest, eases as the client gets moving, and comes back after long standing, walking or running.',
        ],
        picture: 'A bowstring along the sole. Tension holds the arch up, and too much pull makes it sore at the heel.',
        memoryAid: { title: 'First steps hurt', text: 'Morning pain under the heel is a classic plantar sign.' },
        onTheCouch: 'Ask about the first steps in the morning, hours spent standing on hard floors, and any new activity. Find the tender spot, which is usually just in front of the heel bone.',
        simpler: 'The plantar fascia is a strong band under the foot that supports the arch. When it is sore, the heel hurts most on the first steps after rest.',
      },
      {
        id: 'm26-l3-care',
        heading: 'Care and referral',
        paragraphs: [
          'Cushioned shoes with good arch support, less time standing, and regular stretches for the calf and the sole are the usual start. In one small trial, slow heel raises with a towel under the toes gave better results than stretching at three months, although both groups were similar by a year.',
          'Suggest a GP if the pain is severe, getting worse, or no better after two weeks of self-care. Tingling or loss of feeling in the foot also needs a GP, and so does any foot pain in a client with diabetes.',
        ],
        picture: 'A rubber band that has been stretched too often. Rest it and build it up slowly, rather than snapping it hard.',
        memoryAid: { title: 'Calf, sole, shoes', text: 'Check the calf, treat the sole gently, and look at the shoes.' },
        onTheCouch: 'Ask which shoes the client wears most. Flip-flops, high heels and bare feet on hard floors can all make it worse.',
        simpler: 'Good shoes, less standing, and stretches for the calf and sole are the usual start. See a GP if it is no better after two weeks, if the foot tingles or feels numb, or if the client has diabetes.',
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
        prompt: 'Which of these means the client should see a GP?',
        options: ['Pain on the first steps in the morning', 'Tingling or loss of feeling in the foot', 'Mild tenderness at the heel', 'Discomfort after a long walk'],
        answer: 1,
        explanation: 'Tingling or loss of feeling needs a GP. The other three are part of the usual pattern of plantar fasciitis.',
      },
      {
        id: 'm26-q3-4',
        prompt: 'A client with diabetes has mild heel pain. What do you suggest?',
        options: ['Ignore it, because it is mild', 'See a GP', 'Walk barefoot to toughen the foot', 'Wait six months'],
        answer: 1,
        explanation: 'Foot problems can be more serious with diabetes, so even mild pain should be checked. Waiting or walking barefoot could let a problem get worse.',
      },
    ],
  },
  {
    id: 'm26-l4-ankle-foot',
    module: 26,
    code: '26.4',
    title: 'Ankle and foot: sprains and what to check',
    minutes: 20,
    reviewed: true,
    sources: [OPENSTAX_JOINTS, AAOS_ANKLE, NHS_SPRAIN],
    sections: [
      {
        id: 'm26-l4-what',
        heading: 'The ankle as a hinge',
        paragraphs: [
          'The ankle is a hinge joint, so it only points the foot up and down. Tilting the foot in and out happens at the joints just below it. Ligaments on both sides hold the ankle steady.',
          'About nine in ten ankle sprains happen when the foot rolls inwards and strains the ligaments on the outside, mainly the **anterior talofibular** and **calcaneofibular** ligaments. Module 17 covers the rolled ankle in detail, and this lesson adds how to check it.',
        ],
        picture: 'A door hinge with a loose pin on one side. Push it the wrong way, and the loose side gives.',
        memoryAid: { title: 'Roll in, outside tears', text: 'The foot rolls in, and the outer ligaments take the strain.' },
        onTheCouch: 'Ask how it happened, whether the client heard a pop or a crack, and whether they could walk afterwards. Previous sprains matter too, because they raise the risk of another.',
        simpler: 'The ankle is a hinge that moves the foot up and down. Most sprains happen when the foot rolls in and strains the ligaments on the outside.',
      },
      {
        id: 'm26-l4-check',
        heading: 'A simple check, and referral',
        paragraphs: [
          'Compare the two ankles for swelling, bruising and tenderness, and watch how the client walks. In a sprain, the tenderness is often right over the injured ligaments. Tenderness on the bone is a reason to check for a fracture.',
          'Send the client to A&E, or call 999, for a crack at the time of injury, a changed shape, numbness or pins and needles, or skin that is blue, grey or cold. Call NHS 111 if they cannot put weight on it. Avoid massage for the first couple of days, because it can add to the swelling.',
        ],
        picture: 'A checklist on a clipboard, with each box ticked from toes to shin.',
        memoryAid: { title: 'Toes up, both sides', text: 'Check the foot first, then move up the leg, and always compare both sides.' },
        onTheCouch: 'Ask the client to walk a few steps, and note any limp or pain on weight bearing.',
        simpler: 'Compare both ankles and watch the client walk. A crack, a changed shape, numbness or cold skin means A&E. Do not massage a new sprain for the first couple of days.',
      },
    ],
    questions: [
      {
        id: 'm26-q4-1',
        prompt: 'What type of joint is the ankle?',
        options: ['A hinge joint', 'A ball and socket joint', 'A pivot joint', 'A fixed joint'],
        answer: 0,
        explanation: 'The ankle is a hinge, moving the foot up and down. The tilting movement can make it seem like more, but that happens at the joints below the ankle.',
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
      {
        id: 'm26-q4-4',
        prompt: 'A client sprained an ankle yesterday. Should you massage it today?',
        options: ['Yes, as deeply as possible', 'No, massage can add to the swelling in the first couple of days', 'Yes, but only with hot stones', 'Only if they cannot stand on it'],
        answer: 1,
        explanation: 'The NHS advises against massage and heat for the first couple of days. If the client cannot stand on it, they need medical advice, not massage.',
      },
    ],
  },
];
