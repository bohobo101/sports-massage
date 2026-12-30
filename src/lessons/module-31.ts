import type { Lesson } from './types';

/**
 * Module 31: Other Level 4 conditions: wrist (De Quervain's) and knee (Osgood-Schlatter).
 * Written in our own words. Facts checked by Claude against the leaflets listed below on 30 Dec 2026.
 */
const TAYSIDE_DQ = { title: 'NHS Tayside Musculoskeletal Redesign Group, leaflet on wrist tendonitis (De Quervain’s tenosynovitis), 2015', url: 'https://rightdecisions.scot.nhs.uk/media/ghhf12an/de-quervain-nhs-inform.pdf' };
const RBFT_OSGOOD = { title: 'Royal Berkshire NHS Foundation Trust, Osgood-Schlatter’s condition leaflet, April 2025', url: 'https://royalberkshire.nhs.uk/media/ujaohgl2/osgood-schlatters-condition_apr25.pdf' };

export const MODULE_31_LESSONS: Lesson[] = [
  {
    id: 'm31-l1-de-quervain',
    module: 31,
    code: '31.1',
    title: 'De Quervain’s tenosynovitis: the thumb side of the wrist',
    minutes: 15,
    reviewed: true,
    sources: [TAYSIDE_DQ],
    sections: [
      {
        id: 'm31-l1-what',
        heading: 'What it is and who gets it',
        paragraphs: [
          'De Quervain’s tenosynovitis is a problem with the tendons on the thumb side of the wrist. The main symptom is pain there, worse with grasping, pinching and twisting. There may be swelling, and a creaking or snapping feeling when the thumb moves.',
          'It most often affects people aged 30 to 50, and it is about ten times more common in women. The cause is often unknown.',
        ],
        picture: 'Two tendons running through a tight tunnel at the thumb side, rubbing each time you grip a cup.',
        memoryAid: { title: 'Grip, pinch, twist', text: 'The three actions that set it off.' },
        onTheCouch: 'Ask the client about grip and pinch in daily tasks such as typing, lifting or lifting a child, and note any swelling at the thumb side of the wrist.',
        simpler: 'De Quervain’s is pain on the thumb side of the wrist. It hurts more when you grip, pinch or twist. It is most common in women aged 30 to 50.',
      },
      {
        id: 'm31-l1-treatment',
        heading: 'Treatment and what to do',
        paragraphs: [
          'The first step is usually rest, with a splint worn for about 10 to 14 days. After that, gentle wrist exercises are started. Painkillers can help, and physiotherapy can help reduce pain and build strength. A steroid injection is sometimes given. The leaflet says it helps 50 to 70 per cent of patients, and takes three to four weeks to work.',
          'It usually gets better on its own, though it can take several weeks or months. Surgery is offered only in some cases, usually as a day case.',
        ],
        onTheCouch: 'Do not work on the painful area without the GP or physiotherapist’s advice. Refer the client if it does not settle.',
        picture: 'A sprained wrist given time, like a bruise on a slow healing schedule.',
        memoryAid: { title: 'Rest, splint, then move', text: 'Rest and splint first, then gentle exercise.' },
        simpler: 'Rest the wrist and wear a splint for a couple of weeks, then do gentle exercises. It often settles without surgery. Refer the client if it does not improve.',
      },
    ],
    questions: [
      {
        id: 'm31-q1-1',
        prompt: 'Where is the pain in De Quervain’s tenosynovitis?',
        options: ['The little finger side of the wrist', 'The thumb side of the wrist', 'The back of the knee', 'The top of the shoulder'],
        answer: 1,
        explanation: 'The problem is in the tendons on the thumb side of the wrist.',
      },
      {
        id: 'm31-q1-2',
        prompt: 'Which action usually makes De Quervain’s worse?',
        options: ['Resting with the hand on a table', 'Grasping, pinching and twisting', 'Walking up stairs', 'Sleeping on the back'],
        answer: 1,
        explanation: 'Grasping, pinching and twisting make the pain worse.',
      },
      {
        id: 'm31-q1-3',
        prompt: 'Who is most likely to develop De Quervain’s?',
        options: ['Children under 10', 'Women aged 30 to 50', 'Men over 80', 'Teenage boys only'],
        answer: 1,
        explanation: 'It most often affects people aged 30 to 50 and is about ten times more common in women.',
      },
      {
        id: 'm31-q1-4',
        prompt: 'What is the usual first step in treatment?',
        options: ['Surgery straight away', 'Rest, often with a splint for 10 to 14 days', 'Heavy weights', 'Deep friction on the tendon'],
        answer: 1,
        explanation: 'Rest and a splint for about 10 to 14 days is the first treatment. Exercises come after that.',
      },
    ],
  },
  {
    id: 'm31-l2-osgood',
    module: 31,
    code: '31.2',
    title: 'Osgood-Schlatter: the bump below the kneecap',
    minutes: 15,
    reviewed: true,
    sources: [RBFT_OSGOOD],
    sections: [
      {
        id: 'm31-l2-what',
        heading: 'What it is',
        paragraphs: [
          'Osgood-Schlatter’s condition causes pain and a tender lump at the front of the shin bone, just below the kneecap. It is common in adolescents who run and jump, such as footballers, rugby players and gymnasts, and it often appears during a growth spurt.',
          'The pain comes from the tendon of the thigh muscles pulling on a growing area of bone. It usually affects one knee, and it goes away once growth has finished.',
        ],
        picture: 'A growth plate under a tug-of-war rope: pulled hard during growth, then it settles when growth stops.',
        memoryAid: { title: 'Grow, run, bump', text: 'Growth spurt plus running and jumping gives a bump below the knee.' },
        onTheCouch: 'For a young client with knee pain below the kneecap, check the growth stage and training load, and refer for a diagnosis before deep work on the area.',
        simpler: 'Osgood-Schlatter’s gives pain and a tender lump just below the kneecap in young people who run and jump during growth. It goes away when they stop growing.',
      },
      {
        id: 'm31-l2-care',
        heading: 'Care and when to refer',
        paragraphs: [
          'The leaflet says treatment is not surgical. It includes avoiding activities that cause pain, anti-inflammatory and simple painkillers, ice, and physiotherapy with stretching. In some cases crutches or a walking plaster are used for a rest.',
          'A bump often stays after the condition has settled, and it rarely affects how the knee works.',
        ],
        picture: 'A knee on a rest day, letting the growth plate settle.',
        memoryAid: { title: 'Rest, ice, stretch', text: 'Ease off the activity, ice it, stretch with a physio.' },
        onTheCouch: 'Ask the parent or young client which activities hurt, and agree a rest plan with the physio.',
        simpler: 'Avoid the painful activity, use ice and painkillers, and stretch with physiotherapy. Refer any young client for a proper check before treating the knee.',
      },
    ],
    questions: [
      {
        id: 'm31-q2-1',
        prompt: 'Where is the lump in Osgood-Schlatter’s condition?',
        options: ['Behind the knee', 'At the front of the shin bone, below the kneecap', 'On the top of the foot', 'Inside the hip'],
        answer: 1,
        explanation: 'The tender lump is at the front of the shin, just below the kneecap.',
      },
      {
        id: 'm31-q2-2',
        prompt: 'When is Osgood-Schlatter’s most likely to appear?',
        options: ['In old age', 'During a growth spurt in adolescence', 'After 60', 'Only in winter'],
        answer: 1,
        explanation: 'It often appears during rapid growth, such as puberty, and it is common in adolescents.',
      },
      {
        id: 'm31-q2-3',
        prompt: 'Which treatment is used for Osgood-Schlatter’s?',
        options: ['Immediate knee surgery', 'Avoiding the painful activity, ice, painkillers and physiotherapy', 'Daily heavy squats', 'Ignoring it until it is gone'],
        answer: 1,
        explanation: 'Treatment is non-operative: rest from aggravating activity, painkillers, ice and physiotherapy.',
      },
      {
        id: 'm31-q2-4',
        prompt: 'What usually happens once the child has finished growing?',
        options: ['It gets worse', 'It goes away, though a bump may stay', 'It needs surgery', 'It spreads to the hip'],
        answer: 1,
        explanation: 'The condition is self-limiting and usually goes away after growth. A painless bump often stays.',
      },
    ],
  },
];
