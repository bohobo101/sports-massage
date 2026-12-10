import type { Lesson } from './types';

/**
 * Module 7: Cardiovascular system. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 */
const HEART = { title: 'OpenStax Anatomy and Physiology, 19.1 Heart Anatomy', url: 'https://openstax.org/books/anatomy-and-physiology/pages/19-1-heart-anatomy' };
const VESSELS = { title: 'OpenStax Anatomy and Physiology, 20.1 Structure and Function of Blood Vessels', url: 'https://openstax.org/books/anatomy-and-physiology/pages/20-1-structure-and-function-of-blood-vessels' };
const FLOW = { title: 'OpenStax Anatomy and Physiology, 20.2 Blood Flow, Blood Pressure, and Resistance', url: 'https://openstax.org/books/anatomy-and-physiology/pages/20-2-blood-flow-blood-pressure-and-resistance' };
const BP = { title: 'NHS: Blood pressure test', url: 'https://www.nhs.uk/tests-and-treatments/blood-pressure-test' };
const VARICOSE = { title: 'NHS: Varicose veins, causes', url: 'https://www.nhs.uk/conditions/varicose-veins/causes/' };
const DVT = { title: 'NHS: Deep vein thrombosis (DVT)', url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/' };

export const MODULE_7_LESSONS: Lesson[] = [
  {
    id: 'm7-l1-heart',
    module: 7,
    code: '7.1',
    title: 'The heart: two pumps in one',
    minutes: 15,
    reviewed: true,
    sources: [HEART],
    sections: [
      {
        id: 'm7-l1-where',
        heading: 'A fist-sized pump between the lungs',
        paragraphs: [
          'Your heart sits in the chest, between the lungs, in a space called the **mediastinum**. It’s about the size of a fist.',
          'It has four chambers. The two at the top are the **atria** (one is an **atrium**). They receive blood coming in. The two at the bottom are the **ventricles**, the main pumps, which push blood out.',
          'There’s a right atrium and right ventricle on the right side, and a left atrium and left ventricle on the left. Remember from Module 1: that’s the client’s right and left, not yours.',
        ],
        picture: 'A semi-detached house with two floors. Upstairs on each side is a small waiting room (the atrium), where guests arrive. Downstairs is a powerful gym (the ventricle) that launches them back out the front door.',
        memoryAid: { title: 'Atria arrive, ventricles vent', text: 'Atria are where blood Arrives. Ventricles Vent it out. Upstairs waiting room, downstairs gym.' },
        onTheCouch: 'Make a fist and put it on your client’s chest in your mind’s eye, between the lungs. That’s the engine powering every muscle you work on.',
        simpler: 'The heart is about the size of a fist and sits between the lungs. It has four chambers: two atria at the top that receive blood, and two ventricles at the bottom that pump it out.',
      },
      {
        id: 'm7-l1-circuits',
        heading: 'Two circuits: the lungs and the body',
        paragraphs: [
          'The heart is really two pumps side by side. The right side runs the **pulmonary circuit**: the right ventricle sends blood low in oxygen to the lungs, where it picks up oxygen and drops off carbon dioxide. That blood comes back to the left atrium.',
          'The left side runs the **systemic circuit**: the left ventricle pumps oxygen-rich blood through the **aorta** to the whole body. Blood comes back, low in oxygen, to the right atrium. Then round it goes again.',
          'The left ventricle has a much thicker, stronger wall than the right, because it has to push blood all the way round the body, not just next door to the lungs.',
        ],
        picture: 'Two bus routes from the same depot. The Right Route is a short hop to the Lungs Car Wash and back. The Left Route is the long-distance coach to every town in the body, so it needs a far bigger engine.',
        memoryAid: { title: 'Right to the lungs, left to the lot', text: 'Right side, lungs. Left side, the lot. The left ventricle lifts the heaviest load, so it has the biggest muscles.' },
        onTheCouch: 'The oxygen your client’s muscles use during a hard training session was delivered by that left ventricle. Every massaged muscle sits at the end of the long-distance coach route.',
        simpler: 'The right side of the heart pumps blood to the lungs to pick up oxygen. The left side pumps that oxygen-rich blood to the rest of the body. The left ventricle has the thickest wall because its job is hardest.',
      },
      {
        id: 'm7-l1-valves',
        heading: 'Valves: the one-way doors',
        paragraphs: [
          'Four valves keep blood flowing in one direction only.',
          'The **tricuspid valve** sits between the right atrium and right ventricle, and has three flaps. The **pulmonary valve** stops blood falling back into the right ventricle. The **mitral valve** (also called the **bicuspid**) sits between the left atrium and left ventricle, and has two flaps. The **aortic valve** stops blood falling back into the left ventricle.',
        ],
        picture: 'Cat flaps that only swing one way. The cat (your blood) can get through, but once it’s through, it can’t sneak back.',
        memoryAid: { title: 'Try Pulling My Aorta', text: 'Tricuspid, Pulmonary, Mitral, Aortic: the order blood passes through them. To get the sides right, try before you buy: blood reaches the tricuspid (three flaps, right side) before the bicuspid, also called the mitral (two flaps, left side).' },
        onTheCouch: 'Clients sometimes list a "heart valve problem" on their consultation form. Now you know what a valve is, you can ask sensible questions and check with their doctor before treating.',
        simpler: 'Valves are one-way doors that stop blood going backwards. There are four: tricuspid, pulmonary, mitral (bicuspid) and aortic.',
      },
    ],
    questions: [
      {
        id: 'm7-q1-1',
        prompt: 'Which chambers of the heart are the main pumps?',
        options: ['The atria', 'The ventricles', 'The valves', 'The aorta'],
        answer: 1,
        explanation: 'The ventricles: the downstairs gym that vents blood out. The atria are the waiting rooms where blood arrives. Valves are doors, not chambers, and the aorta is the big artery leaving the heart.',
      },
      {
        id: 'm7-q1-2',
        prompt: 'Where does the right ventricle send blood?',
        options: ['To the whole body', 'To the brain only', 'To the lungs', 'To the left ventricle'],
        answer: 2,
        explanation: 'To the lungs: right to the lungs, left to the lot. Sending blood to the whole body (including the brain) is the left ventricle’s job, and blood never flows straight from one ventricle to the other.',
      },
      {
        id: 'm7-q1-3',
        prompt: 'Why does the left ventricle have the thickest wall?',
        options: ['It holds the most blood', 'It pumps blood round the whole body', 'It pumps blood to the lungs', 'It contains the heart’s valves'],
        answer: 1,
        explanation: 'It pumps blood round the whole body, the long-distance coach. Pumping to the lungs is the shorter, easier right-side job. A thick wall is about force, not holding more blood, and valves sit between chambers, not in the wall.',
      },
      {
        id: 'm7-q1-4',
        prompt: 'What is the job of the heart valves?',
        options: ['To add oxygen to the blood', 'To make the heart beat', 'To keep blood flowing in one direction', 'To slow the heart down'],
        answer: 2,
        explanation: 'To keep blood flowing one way, like cat flaps. Oxygen is added in the lungs, not by valves, and the beat and its speed come from the heart muscle and its nerve supply.',
      },
    ],
  },
  {
    id: 'm7-l2-vessels',
    module: 7,
    code: '7.2',
    title: 'The pipes: arteries, veins and capillaries',
    minutes: 15,
    reviewed: true,
    sources: [VESSELS, FLOW, BP],
    sections: [
      {
        id: 'm7-l2-arteries-veins',
        heading: 'Arteries away, veins back',
        paragraphs: [
          'An **artery** carries blood away from the heart. A **vein** carries blood towards the heart. That’s the whole definition: it’s about direction, not about oxygen.',
          'Arteries have thicker walls than veins, because the blood inside them is under higher pressure. Many larger veins have valves that keep blood flowing towards the heart.',
          'The trick question everyone falls for: the pulmonary arteries carry blood low in oxygen (to the lungs), and the pulmonary veins carry oxygen-rich blood (back to the heart). The direction rule always wins.',
        ],
        picture: 'Arteries are A-roads leading Away from the city centre, built tough for fast traffic. Veins are the quieter roads Back into town, with one-way gates (valves) so nobody can reverse.',
        memoryAid: { title: 'A for Away', text: 'Arteries go Away from the heart. Veins return, via valves. Direction, not oxygen, decides the name.' },
        onTheCouch: 'You’ll find a pulse in an artery (at the wrist, for example), because arteries stretch and recoil with each heartbeat.',
        simpler: 'Arteries carry blood away from the heart and have thick walls. Veins carry blood back to the heart and many have valves. The pulmonary vessels are the exception for oxygen, but the direction rule still holds.',
      },
      {
        id: 'm7-l2-capillaries',
        heading: 'Capillaries: the delivery drivers',
        paragraphs: [
          'Between the smallest arteries and the smallest veins are the **capillaries**. They’re microscopic channels that supply blood to the tissues, which is called **perfusion**.',
          'A small capillary’s wall may be just a single cell thick. That thin wall is what lets oxygen and nutrients get out to the tissues, and waste get back in.',
        ],
        picture: 'The A-roads and the roads home are joined by a maze of narrow back alleys. Delivery drivers on bicycles (the capillaries) squeeze down them, posting oxygen through every letterbox.',
        memoryAid: { title: 'Capillaries carry to the cells', text: 'Arteries out, capillaries swap, veins back. The swap happens through a wall one cell thin.' },
        onTheCouch: 'Every muscle you work on is threaded with capillaries. That’s how the muscle gets its oxygen, and how its waste gets taken away.',
        simpler: 'Capillaries are tiny vessels linking arteries to veins. Their walls are very thin, which lets oxygen and nutrients pass out to the tissues and waste pass back in.',
      },
      {
        id: 'm7-l2-pressure',
        heading: 'Blood pressure: two numbers',
        paragraphs: [
          'A blood pressure reading has two numbers, for example 120/80. The top number is **systolic**: the highest pressure, when the heart pumps. The bottom number is **diastolic**: the lowest pressure, when the heart relaxes between beats.',
          'OpenStax gives 120/80 as a normal adult blood pressure. The NHS counts 140/90 or higher, checked by a health professional, as high blood pressure.',
        ],
        picture: 'A garden hose. When the tap is turned fully on (the heart squeezing), the pressure peaks: that’s systolic. When the tap eases off between bursts, it drops but never hits zero: that’s diastolic.',
        memoryAid: { title: 'Systolic squeezes, diastolic dozes', text: 'Systolic is the Squeeze, on top. Diastolic is the Doze, underneath.' },
        onTheCouch: 'High blood pressure comes up on consultation forms. Knowing what the numbers mean helps you read the form, and your training will tell you when to ask a client to check with their GP first.',
        simpler: 'Blood pressure has two numbers. The top one (systolic) is the pressure when the heart pumps. The bottom one (diastolic) is the pressure when it rests between beats.',
      },
    ],
    questions: [
      {
        id: 'm7-q2-1',
        prompt: 'What makes a blood vessel an artery?',
        options: ['It carries oxygen-rich blood', 'It carries blood away from the heart', 'It is close to the skin', 'It has valves'],
        answer: 1,
        explanation: 'It carries blood away from the heart: A for Away. "Oxygen-rich" is the classic trap, because the pulmonary arteries carry blood low in oxygen. Valves are a feature of many veins, and arteries are not defined by depth.',
      },
      {
        id: 'm7-q2-2',
        prompt: 'Which vessels carry oxygen-rich blood from the lungs back to the heart?',
        options: ['Pulmonary arteries', 'Pulmonary veins', 'The aorta', 'Capillaries in the legs'],
        answer: 1,
        explanation: 'The pulmonary veins. They go back to the heart, so they are veins, even though their blood is oxygen-rich. The pulmonary arteries go the other way, the aorta leaves the heart for the body, and leg capillaries are nowhere near the lungs.',
      },
      {
        id: 'm7-q2-3',
        prompt: 'Why are capillaries good at swapping oxygen and waste with the tissues?',
        options: ['Their walls are very thin', 'They have thick muscular walls', 'They have valves', 'They carry blood at the highest pressure'],
        answer: 0,
        explanation: 'Their walls are very thin, sometimes one cell thick. Thick muscular walls belong to arteries, valves to many veins, and the highest pressure is in the arteries near the heart.',
      },
      {
        id: 'm7-q2-4',
        prompt: 'In a reading of 120/80, what does the 80 measure?',
        options: ['Pressure when the heart pumps', 'Heart rate', 'Pressure when the heart relaxes between beats', 'Oxygen level'],
        answer: 2,
        explanation: 'The pressure when the heart relaxes between beats: diastolic dozes underneath. The top number is the squeeze. Heart rate and oxygen level are different measurements altogether.',
      },
    ],
  },
  {
    id: 'm7-l3-getting-home',
    module: 7,
    code: '7.3',
    title: 'Getting blood home',
    minutes: 15,
    reviewed: true,
    sources: [FLOW, VESSELS, VARICOSE, DVT],
    sections: [
      {
        id: 'm7-l3-muscle-pump',
        heading: 'The skeletal muscle pump',
        paragraphs: [
          'At any moment, about 64 per cent of your blood is sitting in the veins of the body. Getting it back uphill from your feet is hard work, and the heart gets help.',
          'When leg muscles contract, they squeeze the veins running through them. The valves above the squeeze open, so blood moves up towards the heart. The valves below close, so it can’t fall back to the feet. This is the **skeletal muscle pump**.',
          'Breathing helps too. The **respiratory pump**: when you breathe in, pressure in the chest drops and draws blood from the veins into the chest.',
        ],
        picture: 'A tube of toothpaste with one-way doors inside it. Every time your calf muscle squeezes the tube, toothpaste is pushed upwards through the doors, and the doors slam behind it so none slides back down.',
        memoryAid: { title: 'Squeeze and seal', text: 'Muscle squeezes, valve above opens, valve below seals. Squeeze and seal, all the way home.' },
        onTheCouch: 'Ask a client to do a few heel raises and watch the calf work. Picture each squeeze pushing blood up the leg veins, with the valves sealing behind it.',
        simpler: 'Most blood sits in the veins. When muscles contract, they squeeze the veins and push blood towards the heart. Valves stop it slipping back. Breathing in also helps draw blood back to the chest.',
      },
      {
        id: 'm7-l3-varicose',
        heading: 'When the valves let you down',
        paragraphs: [
          '**Varicose veins** happen when the valves in a vein don’t work properly. Blood builds up and puts pressure on the vein, which makes it swell and twist. They’re most common on the legs.',
        ],
        picture: 'One of the toothpaste tube’s one-way doors is jammed open. Toothpaste piles up behind it and the tube starts to bulge and kink.',
        memoryAid: { title: 'Broken door, bulging vein', text: 'Valve fails, blood builds, vein bulges and twists.' },
        onTheCouch: 'Note varicose veins on the client’s record and follow your training’s guidance on working around them. Your teacher will cover how to adapt your pressure.',
        simpler: 'Varicose veins are swollen, twisted veins, usually in the legs. They happen when the one-way valves stop working, so blood builds up in the vein.',
      },
      {
        id: 'm7-l3-dvt',
        heading: 'DVT: the red flag in the calf',
        paragraphs: [
          'A **deep vein thrombosis** (**DVT**) is a blood clot in a vein, usually in the leg. The NHS says it can be dangerous and needs medical help quickly.',
          'Signs, usually in one leg: throbbing pain in the calf or thigh, swelling, red, blue or darkened skin around the painful area, and swollen veins.',
          'The real danger is that a clot can travel to the lungs (a **pulmonary embolism**). DVT symptoms plus breathlessness or chest pain means call 999 or go to A&E.',
          'Risk goes up with things like being over 60, smoking, a previous DVT, recent surgery or a hospital stay, long journeys of over 4 hours, pregnancy, and some hormone medicines.',
        ],
        picture: 'A traffic jam in the deep tunnel under the calf. If one car breaks loose and races up to the lungs’ junction, the whole system grinds to a halt. That’s why the tunnel gets a red flag.',
        memoryAid: { title: 'One hot, swollen leg? Not on my couch', text: 'One leg, throbbing, swollen, discoloured: think DVT. Plus breathless or chest pain: 999.' },
        onTheCouch: 'A client back from a long-haul flight with one painful, swollen calf goes to a doctor, not onto your couch. Never "massage out" a suspected clot. If they’re also short of breath or have chest pain, call 999.',
        simpler: 'A DVT is a blood clot in a deep vein, usually in the leg. Signs are pain, swelling and colour change in one leg. It needs urgent medical help, and if the person is breathless or has chest pain, call 999.',
      },
    ],
    questions: [
      {
        id: 'm7-q3-1',
        prompt: 'In the skeletal muscle pump, what stops blood falling back down to the feet?',
        options: ['The arteries', 'Valves in the veins', 'The capillaries', 'The heart’s mitral valve'],
        answer: 1,
        explanation: 'Valves in the veins: squeeze and seal. Arteries carry blood away from the heart, capillaries are the swap shop, and the mitral valve is inside the heart, far from the calf.',
      },
      {
        id: 'm7-q3-2',
        prompt: 'Roughly how much of your blood is in the veins of the body at any moment?',
        options: ['About 10 per cent', 'About 25 per cent', 'About 64 per cent', 'About 95 per cent'],
        answer: 2,
        explanation: 'About 64 per cent, which is why getting it back matters so much. The smaller numbers underestimate how much sits in the veins, and 95 per cent would leave almost nothing in the heart, arteries and capillaries.',
      },
      {
        id: 'm7-q3-3',
        prompt: 'What causes varicose veins?',
        options: ['Valves in the vein not working properly', 'Too much exercise', 'A blocked artery', 'Massage'],
        answer: 0,
        explanation: 'Valves that don’t work properly, so blood builds up and the vein swells and twists. A blocked artery is a different problem, and neither exercise nor massage is the cause the NHS describes.',
      },
      {
        id: 'm7-q3-4',
        prompt: 'A client has one swollen, throbbing calf after a long flight, and now feels short of breath. What do you do?',
        options: ['Massage the calf to ease the swelling', 'Stretch the calf gently', 'Call 999', 'Ask them to rest and come back tomorrow'],
        answer: 2,
        explanation: 'Call 999. The NHS says DVT symptoms with breathlessness or chest pain may mean a clot has reached the lungs. Massaging, stretching or waiting all delay emergency care.',
      },
    ],
  },
];
