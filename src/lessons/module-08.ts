import type { Lesson } from './types';

/**
 * Module 8: Lymphatic system. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 */
const LYMPH = { title: 'OpenStax Anatomy and Physiology, 21.1 Anatomy of the Lymphatic and Immune Systems', url: 'https://openstax.org/books/anatomy-and-physiology/pages/21-1-anatomy-of-the-lymphatic-and-immune-systems' };
const LYMPHOEDEMA = { title: 'NHS: Lymphoedema', url: 'https://www.nhs.uk/conditions/lymphoedema/' };
const GLANDS = { title: 'NHS: Swollen glands', url: 'https://www.nhs.uk/conditions/swollen-glands/' };

export const MODULE_8_LESSONS: Lesson[] = [
  {
    id: 'm8-l1-drains',
    module: 8,
    code: '8.1',
    title: 'The body’s drains',
    minutes: 15,
    reviewed: true,
    sources: [LYMPH],
    sections: [
      {
        id: 'm8-l1-what',
        heading: 'Lymph: the leftover fluid',
        paragraphs: [
          'Remember the capillaries from Module 7? Fluid leaks out of them into the spaces between your cells. Every day about 20 litres of plasma leaks out. The blood vessels soak about 17 litres back up. The other 3 litres need another way home.',
          'That’s the job of the **lymphatic system**: draining fluid from the tissues and returning it to the bloodstream. Once that fluid has entered a lymphatic vessel, it’s called **lymph**.',
          'The lymphatic system has two other jobs. It’s closely linked to the immune system, and special lymph vessels in the gut called **lacteals** carry dietary fats into the blood.',
        ],
        picture: 'You’re mopping up after a bath that overflowed. The plughole (the blood vessels) takes most of the water, but 3 litres are left on the floor. The lymphatic system is the backup crew with mops and buckets.',
        memoryAid: { title: '20, 17, 3', text: '20 litres leak out, 17 go straight back, 3 take the lymph route. Lymph is just tissue fluid that’s found its way into a lymph vessel.' },
        onTheCouch: 'Clients often ask about "lymphatic drainage". Now you can explain what the system actually drains: the leftover fluid from the tissues.',
        simpler: 'Fluid leaks out of the blood into the tissues every day. Most goes straight back into the blood. The lymphatic system collects the rest, about 3 litres a day, and returns it. The fluid inside lymph vessels is called lymph.',
      },
      {
        id: 'm8-l1-no-pump',
        heading: 'No heart, so who pushes?',
        paragraphs: [
          'Here’s the big difference from blood: lymph isn’t pumped by the heart. It’s pushed along by the movements of the body, including skeletal muscles contracting and breathing.',
          'Lymph vessels start as tiny, blind-ended **lymphatic capillaries**. Their walls are one cell thick, with flaps that let fluid in and close to stop it flowing back out. The bigger lymph vessels have one-way valves that keep lymph moving towards the heart.',
        ],
        picture: 'A bouncy castle with no blower. The only way air moves through it is when the children jump about. Lymph is the same: no pump, so it moves when you move.',
        memoryAid: { title: 'No pump, so jump', text: 'Lymph has no pump, so you have to jump. Muscles move it, breathing moves it, and valves keep it going one way.' },
        onTheCouch: 'This is the same squeeze-and-seal idea as the veins in Module 7. Muscles contracting push both blood and lymph back towards the heart.',
        simpler: 'The heart does not pump lymph. Body movement does: muscles contracting and breathing squeeze it along. One-way valves stop it going backwards.',
      },
      {
        id: 'm8-l1-ducts',
        heading: 'Where it all ends up',
        paragraphs: [
          'All lymph drains into two main ducts, which empty into big veins in the neck, near where the **jugular** and **subclavian** veins meet.',
          'The **right lymphatic duct** drains only the upper right side of the body. The **thoracic duct** drains everything else, and empties into the left subclavian vein.',
        ],
        picture: 'Two drains in a car park. A small one in the top right corner catches just one corner of the car park. A huge one takes all the rest. Both empty into the same river (the blood) near the neck.',
        memoryAid: { title: 'Right takes a quarter, thoracic takes the rest', text: 'The right lymphatic duct drains the upper right quarter of the body: right arm, right side of the head and chest. The thoracic duct drains everything else.' },
        onTheCouch: 'Picture the route next time you work up a client’s leg: lymph from the foot travels all the way up through the body to the thoracic duct, and into the blood at the base of the neck.',
        simpler: 'Lymph drains into two ducts that empty into veins in the neck. The right lymphatic duct drains the upper right of the body. The thoracic duct drains everything else.',
      },
    ],
    questions: [
      {
        id: 'm8-q1-1',
        prompt: 'What is lymph?',
        options: ['Blood with no red cells', 'Tissue fluid once it has entered a lymph vessel', 'A type of white blood cell', 'Fluid made by the lymph nodes'],
        answer: 1,
        explanation: 'Tissue fluid once it has entered a lymph vessel. "Blood with no red cells" sounds close, but lymph starts as the fluid between cells, not as blood. It is not a cell, and the nodes filter lymph rather than make it.',
      },
      {
        id: 'm8-q1-2',
        prompt: 'What moves lymph through the vessels?',
        options: ['The heart', 'The lymph nodes', 'Body movements such as muscle contraction and breathing', 'Gravity alone'],
        answer: 2,
        explanation: 'Body movements: no pump, so jump. The heart pumps blood, not lymph. Nodes are filters, not pumps, and gravity would pull lymph from the legs the wrong way.',
      },
      {
        id: 'm8-q1-3',
        prompt: 'Roughly how much fluid does the lymphatic system return to the blood each day?',
        options: ['About 3 litres', 'About 17 litres', 'About 20 litres', 'About half a litre'],
        answer: 0,
        explanation: 'About 3 litres. Twenty litres is how much leaks out in total, and 17 is how much the blood vessels soak straight back up. Half a litre is far too little.',
      },
      {
        id: 'm8-q1-4',
        prompt: 'Which area does the right lymphatic duct drain?',
        options: ['The whole right side of the body', 'Both legs', 'The upper right side of the body only', 'The gut'],
        answer: 2,
        explanation: 'Only the upper right side. The "whole right side" trap catches people out, but the right leg drains to the thoracic duct, along with both legs and the gut.',
      },
    ],
  },
  {
    id: 'm8-l2-nodes-swelling',
    module: 8,
    code: '8.2',
    title: 'Nodes, filters and swelling',
    minutes: 15,
    reviewed: true,
    sources: [LYMPH, GLANDS, LYMPHOEDEMA],
    sections: [
      {
        id: 'm8-l2-nodes',
        heading: 'Lymph nodes: the filters',
        paragraphs: [
          'On its way back to the blood, lymph passes through **lymph nodes**, sometimes called the "filters of the lymph". They’re part of how the body fights infection.',
          'Lymph nodes are commonly found near the groin, armpits, neck, chest and abdomen.',
          'The **spleen** is a bigger relative, sometimes called the "filter of the blood". It removes microbes and worn-out red blood cells from the blood.',
        ],
        picture: 'Airport security checkpoints along the lymph motorway. Every bag of lymph goes through the scanner. Suspicious items (germs) get pulled aside before they reach the blood.',
        memoryAid: { title: 'Neck, pits and bits', text: 'You’ll find nodes at the neck, the armpits and the groin. Nodes filter lymph; the spleen filters blood.' },
        onTheCouch: 'When a client says their "glands are up", they mean these nodes. Now you know where they are: the neck, armpits and groin.',
        simpler: 'Lymph nodes filter lymph and help fight infection. Many sit in the neck, armpits and groin. The spleen does a similar job for the blood.',
      },
      {
        id: 'm8-l2-glands',
        heading: 'Swollen glands',
        paragraphs: [
          'When people say "swollen glands", they usually mean swollen lymph nodes. They swell near an infection, such as a cold, tonsillitis or an ear or throat infection, to help fight it. They usually go down by themselves within 1 to 2 weeks.',
          'The NHS says to see a GP if they’re getting bigger or haven’t gone down within 1 week, feel hard or don’t move when pressed, come with night sweats or a very high temperature, appear with no other signs of illness, or are just above or below the collarbone.',
        ],
        picture: 'The security checkpoint is so busy with suspicious bags that the queue spills out of the door. That’s a swollen gland: a node working overtime.',
        memoryAid: { title: 'Hard, growing or stuck? Get it checked', text: 'Soft and settling with a cold is usual. Hard, growing or stuck in place means GP.' },
        onTheCouch: 'Diagnosing lumps is not your job. If a client mentions a lump that fits the NHS warning signs, leave it alone and suggest they see their GP, kindly and without alarming them.',
        simpler: 'Swollen glands are usually lymph nodes fighting an infection, and go down within 1 to 2 weeks. See a GP if they keep growing, last over a week, feel hard or fixed, or come with night sweats or a high temperature.',
      },
      {
        id: 'm8-l2-lymphoedema',
        heading: 'Lymphoedema',
        paragraphs: [
          '**Lymphoedema** is a long-term condition that causes swelling in the body’s tissues, often in all or part of a limb.',
          'Secondary lymphoedema happens when the lymphatic system is damaged or can’t drain properly. Causes include cancer treatment, infection, injury, inflammation of the limb, or a lack of limb movement.',
          'There’s no cure, but the NHS says symptoms can usually be controlled with compression garments, good skin care, regular movement and specialised massage techniques, often from a specialist lymphoedema service.',
        ],
        picture: 'A blocked drain in the car park. With nowhere to go, the water pools and the whole corner floods. In lymphoedema, the limb is that flooded corner.',
        memoryAid: { title: 'Oedema means swelling', text: 'Oedema (say "ee-DEE-ma") means swelling. Lymphoedema is swelling because the lymph drains can’t keep up.' },
        onTheCouch: 'A client who has had lymph nodes removed during cancer treatment, or who has lymphoedema, needs a specialist approach. Ask about it in your consultation, and check with your teacher before treating that area.',
        simpler: 'Lymphoedema is long-term swelling when the lymphatic system can’t drain properly, for example after cancer treatment. It needs specialist care, including specialised massage.',
      },
    ],
    questions: [
      {
        id: 'm8-q2-1',
        prompt: 'What do lymph nodes do?',
        options: ['Pump lymph towards the heart', 'Filter lymph and help fight infection', 'Make red blood cells', 'Absorb fat from the gut'],
        answer: 1,
        explanation: 'They filter lymph and help fight infection: the airport security checkpoints. Nothing pumps lymph, and fat absorption is the lacteals’ job. Making red blood cells is not a lymph node job.',
      },
      {
        id: 'm8-q2-2',
        prompt: 'Which organ is sometimes called the "filter of the blood"?',
        options: ['The spleen', 'A lymph node', 'The thoracic duct', 'The heart'],
        answer: 0,
        explanation: 'The spleen. Lymph nodes are the filters of the lymph, which is the tempting near-miss. The thoracic duct is a drain, not a filter, and the heart is a pump.',
      },
      {
        id: 'm8-q2-3',
        prompt: 'A client has a hard lump in the neck that doesn’t move and has been there three weeks. What do you do?',
        options: ['Massage it to help it drain', 'Ignore it, glands swell with colds', 'Avoid the area and suggest they see their GP', 'Apply heat to it'],
        answer: 2,
        explanation: 'Avoid it and suggest a GP visit. The NHS says hard, fixed lumps, or ones that haven’t gone down within a week, should be checked. Massaging, heating or ignoring it all skip the check it needs.',
      },
      {
        id: 'm8-q2-4',
        prompt: 'Which of these can cause secondary lymphoedema?',
        options: ['Drinking too much water', 'Cancer treatment', 'A sports massage', 'Eating fatty foods'],
        answer: 1,
        explanation: 'Cancer treatment is one of the causes the NHS lists, along with infection, injury, inflammation and lack of movement. Water, massage and fatty food are not on that list.',
      },
    ],
  },
];
