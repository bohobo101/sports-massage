import type { Lesson } from './types';

/**
 * Module 37: Module 37: Hormones, digestion, kidneys and reproduction, and an honest look at what massage does to each system. Fills Level 3 workbook gaps. Facts checked by Claude against the sources below on 30 Dec 2026.
 * Written in our own words. Facts checked by Claude against the sources listed in each lesson on 30 Dec 2026.
 */
const ENDO = { title: 'OpenStax Anatomy and Physiology, 17.1 Overview of the Endocrine System', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/17-1-an-overview-of-the-endocrine-system' };
const ADREN = { title: 'OpenStax Anatomy and Physiology, 17.6 The Adrenal Glands', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/17-6-the-adrenal-glands' };
const STRESS = { title: 'NHS, Stress', url: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/stress/' };
const DIG = { title: 'OpenStax Anatomy and Physiology, 23.1 Overview of the Digestive System', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/23-1-overview-of-the-digestive-system' };
const PERI = { title: 'OpenStax Anatomy and Physiology, 23.2 Digestive System Processes', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/23-2-digestive-system-processes-and-regulation' };
const BOWEL = { title: 'OpenStax Anatomy and Physiology, 23.5 The Small and Large Intestines', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/23-5-the-small-and-large-intestines' };
const MAP = { title: 'Massage therapy for non-painful health conditions: evidence map of systematic reviews', url: 'https://europepmc.org/article/PMC/PMC13772627' };
const KID = { title: 'OpenStax Anatomy and Physiology, 25.3 Gross Anatomy of the Kidney', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/25-3-gross-anatomy-of-the-kidney' };
const URIN = { title: 'OpenStax Anatomy and Physiology, 25.2 Gross Anatomy of Urine Transport', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/25-2-gross-anatomy-of-urine-transport' };
const KINF = { title: 'NHS, Kidney infection', url: 'https://www.nhs.uk/conditions/kidney-infection/' };
const REPRO = { title: 'OpenStax Anatomy and Physiology, 27.2 Ovarian Reproductive System', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/27-2-anatomy-and-physiology-of-the-ovarian-reproductive-system' };
const PERIOD = { title: 'NHS, Period pain', url: 'https://www.nhs.uk/conditions/period-pain/' };
const PREG = { title: 'NHS, Back pain in pregnancy', url: 'https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/back-pain/' };
const DVT = { title: 'NHS, Deep vein thrombosis (DVT)', url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/' };
const SPORT = { title: 'The Effects of Massage Therapy on Sport and Exercise Performance: a systematic review', url: 'https://europepmc.org/article/PMC/PMC10302181' };
const NCCIH = { title: 'NCCIH, Massage therapy: what you need to know', url: 'https://www.nccih.nih.gov/health/massage-therapy-what-you-need-to-know' };

export const MODULE_37_LESSONS: Lesson[] = [
  {
    id: 'm37-l1-hormones',
    module: 37,
    code: '37.1',
    title: 'Hormones and stress',
    minutes: 15,
    reviewed: true,
    sources: [ENDO, ADREN, STRESS],
    sections: [
      {
        id: 'm37-l1-glands',
        heading: 'The body’s slow messengers',
        paragraphs: [
          'The nervous system sends fast messages down wires. The **endocrine system** sends slower ones through the blood. The messages are chemicals called **hormones**, made by glands.',
          'Glands to know: the **pituitary** and **pineal** in the head, the **thyroid** and **parathyroids** in the neck, the **adrenals** on top of the kidneys, the **pancreas**, and the ovaries or testes.',
          'Together with the nervous system, hormones keep the inside of the body steady. This balance is **homeostasis**.',
        ],
        picture: 'The nervous system is a phone call. The endocrine system is a letter in the post: slower, and it reaches many addresses.',
        memoryAid: { title: 'Nerves phone, hormones post', text: 'Fast and exact, or slow and wide.' },
        onTheCouch: 'Ask about hormone conditions such as diabetes or thyroid disease in the consultation, and note the medicines.',
        simpler: 'Glands put chemicals called hormones into the blood. They travel round and tell the body what to do. They are slower than nerves.',
      },
      {
        id: 'm37-l1-stress-hormones',
        heading: 'Short stress, long stress',
        paragraphs: [
          'In short stress, nerves tell the adrenal glands to release **adrenaline** and **noradrenaline**. The body gets ready to fight or run, then settles.',
          'If stress goes on, the adrenals release **cortisol**. Over a long time, people may feel worn out and low, and their immune response may drop.',
          'The NHS lists muscle tension or pain, headaches, stomach problems and poor sleep among the signs of stress. That is why stressed people often book a massage.',
        ],
        picture: 'Adrenaline is a sprint starter’s pistol. Cortisol is a car alarm that nobody has switched off.',
        memoryAid: { title: 'Adrenaline for the alarm, cortisol for the campaign', text: 'One is quick, the other keeps going.' },
        onTheCouch: 'A slow, quiet treatment gives a stressed client time to settle. If stress is affecting daily life, suggest their GP or NHS help as well.',
        simpler: 'A fright gives you adrenaline. Weeks of worry give you cortisol. Long stress can cause tight muscles and poor sleep.',
      },
    ],
    questions: [
      {
        id: 'm37-q1-1',
        prompt: 'How do hormones travel to the parts of the body they affect?',
        options: ['Along nerves', 'In the blood', 'Through tendons', 'Through the skin'],
        answer: 1,
        explanation: 'Glands release hormones into the fluid around them and the blood carries them. Nerves use electrical signals, which are quicker.',
      },
      {
        id: 'm37-q1-2',
        prompt: 'Which hormone is mainly linked with long-lasting stress?',
        options: ['Adrenaline', 'Oxytocin', 'Insulin', 'Cortisol'],
        answer: 3,
        explanation: 'Cortisol from the adrenal cortex drives the long response. Adrenaline is the tempting choice, but it belongs to the short alarm.',
      },
      {
        id: 'm37-q1-3',
        prompt: 'Where do the adrenal glands sit?',
        options: ['On top of the kidneys', 'In the neck', 'Behind the eyes', 'Beside the bladder'],
        answer: 0,
        explanation: 'The name helps: ad means near and renal means kidney. The thyroid and parathyroids are in the neck.',
      },
      {
        id: 'm37-q1-4',
        prompt: 'A client says stress has stopped them sleeping for months and work is suffering. What is the best response?',
        options: ['Tell them massage will cure stress', 'Tell them it is all hormones and nothing helps', 'Offer massage for relaxation and suggest they also see their GP', 'Refuse to treat them'],
        answer: 2,
        explanation: 'Massage can help someone relax, but it is not a cure. When stress affects daily life, the NHS advises getting support, so do both.',
      },
    ],
  },
  {
    id: 'm37-l2-digestion',
    module: 37,
    code: '37.2',
    title: 'Digestion and the tummy',
    minutes: 15,
    reviewed: true,
    sources: [DIG, PERI, BOWEL, MAP],
    sections: [
      {
        id: 'm37-l2-tube',
        heading: 'One long tube',
        paragraphs: [
          'The **alimentary canal** is a tube from mouth to anus: mouth, throat, oesophagus, stomach, small intestine, large intestine.',
          'Helpers called **accessory organs** add juices or break food up. They include the teeth, tongue, salivary glands, liver, gallbladder and pancreas.',
          'Muscle in the wall squeezes in waves to push food along. This is **peristalsis**. You start a swallow on purpose, and after that it runs by itself.',
        ],
        picture: 'Squeezing toothpaste along a tube, one squeeze behind the next.',
        memoryAid: { title: 'Peristalsis pushes', text: 'Both start with P. Waves of squeeze push the food onward.' },
        onTheCouch: 'Do not work on the tummy straight after a big meal, and ask before you touch it. Many people feel exposed there.',
        simpler: 'Food goes down one long tube. The wall squeezes it along in waves, without you thinking about it.',
      },
      {
        id: 'm37-l2-colon',
        heading: 'Which way round to massage',
        paragraphs: [
          'The large intestine makes a frame round the tummy. It goes up the client’s right side (**ascending colon**), across under the ribs (**transverse colon**), and down the left side (**descending colon**).',
          'So tummy strokes follow the same path. Looking down at the client, that is **clockwise**.',
          'There is some research support here. A recent map of research reviews reports that tummy massage improved constipation scores and quality of life, though the proof is still limited.',
          'Do not massage the tummy if there is unexplained pain, a lump, recent surgery, or a possible blockage.',
        ],
        picture: 'A picture frame with the bottom edge missing. Start at the client’s lower right corner and go round like a clock.',
        memoryAid: { title: 'Up the right, across, down the left', text: 'Clockwise as you look at it.' },
        onTheCouch: 'Use a flat, warm, slow hand, and ask the client to bend their knees over a bolster so that the tummy softens.',
        simpler: 'The big bowel goes up the right, across, and down the left. Stroke the tummy the same way, clockwise.',
      },
    ],
    questions: [
      {
        id: 'm37-q2-1',
        prompt: 'What is peristalsis?',
        options: ['Chewing food in the mouth', 'Waves of muscle squeezing that push food along', 'Juice from the liver', 'The urge to eat'],
        answer: 1,
        explanation: 'Peristalsis is the squeeze and relax of the gut wall. Chewing breaks food up, and the liver makes bile, but neither moves food along the tube.',
      },
      {
        id: 'm37-q2-2',
        prompt: 'You are facing a client lying on their back. Which way should tummy strokes go?',
        options: ['Anticlockwise', 'Straight up to the ribs only', 'Any way, as it makes no difference', 'Clockwise'],
        answer: 3,
        explanation: 'The colon runs up the client’s right, across, and down the left, which looks clockwise to you. Anticlockwise would go against that flow.',
      },
      {
        id: 'm37-q2-3',
        prompt: 'Which of these is an accessory digestive organ?',
        options: ['Liver', 'Stomach', 'Oesophagus', 'Large intestine'],
        answer: 0,
        explanation: 'Food never passes through the liver. It helps from the side by making bile. The stomach, oesophagus and large intestine are parts of the tube itself.',
      },
      {
        id: 'm37-q2-4',
        prompt: 'A client asks for tummy massage and mentions a new lump and pain nobody has checked. What do you do?',
        options: ['Massage gently over the lump', 'Use clockwise strokes to clear it', 'Leave the tummy alone and suggest a GP visit', 'Press hard to find out what it is'],
        answer: 2,
        explanation: 'An unexplained lump or pain needs a doctor first. Massage, even gentle, is not a way to find out what it is.',
      },
    ],
  },
  {
    id: 'm37-l3-kidneys',
    module: 37,
    code: '37.3',
    title: 'Kidneys and bladder',
    minutes: 15,
    reviewed: true,
    sources: [KID, URIN, KINF],
    sections: [
      {
        id: 'm37-l3-filter',
        heading: 'The body’s filter',
        paragraphs: [
          'The two **kidneys** filter the blood and make urine. At rest they receive about a quarter of the blood the heart pumps.',
          'Urine runs down two tubes, the **ureters**, to the **bladder**, which stores it. It leaves through the **urethra**.',
          'People say massage “flushes toxins”. Your kidneys and liver do that job all day. Some clients do need the toilet after lying down for an hour, but that is not proof of toxins leaving.',
        ],
        picture: 'Two coffee filters, two pipes, one tank, one tap.',
        memoryAid: { title: 'Ureters are two, urethra is one', text: 'Two ureTErs come from TWO kidneys. One urethra goes out.' },
        onTheCouch: 'Offer the toilet before you start. A full bladder makes it hard to relax, especially face down.',
        simpler: 'Kidneys clean the blood and make wee. It runs down to the bladder and then out. Massage does not do the cleaning.',
      },
      {
        id: 'm37-l3-protect',
        heading: 'Where they are, and why you go gently',
        paragraphs: [
          'The kidneys lie either side of the spine at the back of the tummy, from about T12 to L3. The right one sits a little lower because of the liver. The lower ribs cover only the top part.',
          'So be light in the hollow between the last rib and the hip bone. Heavy percussion, such as pounding or hacking, does not belong there.',
          'A **kidney infection** can feel like back pain. Clues are pain in the side or lower back with a high temperature, feeling sick, or changes in peeing. Do not massage. The client needs medical help soon.',
        ],
        picture: 'Two fists tucked under the back of the lowest ribs, with their lower halves sticking out.',
        memoryAid: { title: 'Ribs roof it, but only half', text: 'The top of each kidney is sheltered. The bottom is not.' },
        onTheCouch: 'If a client has back pain and also feels feverish or has pain when peeing, stop and suggest an urgent GP appointment or NHS 111.',
        simpler: 'Your kidneys sit at the back under the last ribs. Do not thump there. Back pain with a fever could be a kidney infection.',
      },
    ],
    questions: [
      {
        id: 'm37-q3-1',
        prompt: 'Which tubes carry urine from the kidneys to the bladder?',
        options: ['Urethra', 'Ureters', 'Bronchi', 'Lymph ducts'],
        answer: 1,
        explanation: 'There are two ureters, one from each kidney. The urethra has a similar name but carries urine from the bladder out of the body.',
      },
      {
        id: 'm37-q3-2',
        prompt: 'Why avoid heavy percussion between the last rib and the hip bone?',
        options: ['The lungs are there', 'It makes the client too sleepy', 'The skin is thickest there', 'The lower part of each kidney is not covered by ribs'],
        answer: 3,
        explanation: 'Ribs 11 and 12 shelter only the top of the kidneys. Below that there is muscle and fat but no bone, so pounding is not sensible.',
      },
      {
        id: 'm37-q3-3',
        prompt: 'A client has pain in one side of the back, a temperature and pain when peeing. What is the safest plan?',
        options: ['Do not massage, and advise urgent medical help', 'Massage the area to loosen it', 'Use percussion to wake the kidneys', 'Rebook them for tomorrow and say nothing'],
        answer: 0,
        explanation: 'These are signs of a kidney infection, which can be serious if it is not treated. Muscle pain does not cause a fever or pain when peeing.',
      },
      {
        id: 'm37-q3-4',
        prompt: 'A client asks whether massage flushes out toxins. What is the honest answer?',
        options: ['Yes, that is its main job', 'Yes, if you drink enough water', 'The kidneys and liver clean the blood, and massage has not been shown to do it for them', 'Only deep massage does'],
        answer: 2,
        explanation: 'The kidneys filter blood all day long. The toxin claim is popular but not supported, so talk about comfort and relaxation, which clients do report.',
      },
    ],
  },
  {
    id: 'm37-l4-reproductive',
    module: 37,
    code: '37.4',
    title: 'Periods, pregnancy and the pelvis',
    minutes: 15,
    reviewed: true,
    sources: [REPRO, PERIOD, PREG, DVT],
    sections: [
      {
        id: 'm37-l4-cycle',
        heading: 'The monthly cycle',
        paragraphs: [
          'In the female reproductive system, two **ovaries** hold the eggs and make hormones. The **uterine tubes** carry the egg to the **uterus**. The lining of the uterus builds up each cycle and is shed as a period.',
          'In the male system, the **testes** make sperm and testosterone.',
          'Period pain comes as painful cramps in the tummy, as the uterus squeezes. It can spread to the back and thighs. The NHS suggests warmth, gentle exercise and massaging the tummy and back.',
          'Your workbook warns that tummy massage may be uncomfortable in the first days of a period. So ask first and let the client choose.',
        ],
        picture: 'A nest that is rebuilt each month and cleared out if nobody moves in.',
        memoryAid: { title: 'Ovary makes, tube takes, uterus waits', text: 'Egg, journey, nest.' },
        onTheCouch: 'Offer the question to everyone in the same way, for example “Is there any reason you would like me to leave out your tummy today?”',
        simpler: 'The womb lining builds up and comes away each month. The womb squeezes, which can hurt. Warmth or massage may help.',
      },
      {
        id: 'm37-l4-pregnancy',
        heading: 'Clients who are pregnant',
        paragraphs: [
          'In pregnancy the ligaments soften and stretch, which can strain the lower back and pelvis. Back pain is very common, and the NHS lists massage among the things that may help.',
          'It still needs care. Your workbook advises extra caution in the first 16 weeks, keeping off the tummy and lower back, and a GP’s say-so if there have been problems.',
          'Pregnancy massage is a separate training. Until you have it, and your insurance covers it, refer to someone who does.',
          'A clot is more likely in pregnancy, so one painful, swollen calf means no massage and same-day medical help.',
        ],
        picture: 'A tent whose guy ropes have been loosened. It still stands, but the poles take more strain.',
        memoryAid: { title: 'Trained, insured, side-lying', text: 'Three checks before you treat a pregnant client.' },
        onTheCouch: 'Ask everyone, not only people who look pregnant. Some will not have told anyone yet, and some may find the question hard, so say why you ask.',
        simpler: 'Pregnancy loosens ligaments, so backs ache. Massage can help, but you need extra training and insurance before you do it.',
      },
    ],
    questions: [
      {
        id: 'm37-q4-1',
        prompt: 'What causes most period pain?',
        options: ['Trapped lactic acid', 'The wall of the uterus tightening', 'The kidneys filtering blood', 'Weak tummy muscles'],
        answer: 1,
        explanation: 'The uterus is a muscle, and period pain comes from it contracting. Lactic acid is a popular myth for all sorts of pain, and does not explain this one.',
      },
      {
        id: 'm37-q4-2',
        prompt: 'You are newly qualified in sports massage and a pregnant client wants treatment. What is right?',
        options: ['Treat them exactly as usual', 'Do only deep tummy work', 'Tell them pregnant people can never have massage', 'Refer them to someone trained and insured for pregnancy massage'],
        answer: 3,
        explanation: 'Massage may help back pain in pregnancy, so “never” is wrong. But it needs its own training, positions and insurance cover.',
      },
      {
        id: 'm37-q4-3',
        prompt: 'Why does back pain often start in pregnancy?',
        options: ['Ligaments soften and stretch, which strains the back and pelvis', 'The spine gets shorter', 'The kidneys move into the pelvis', 'Bones turn to cartilage'],
        answer: 0,
        explanation: 'The body softens ligaments ready for birth, and the joints of the lower back and pelvis then take more strain.',
      },
      {
        id: 'm37-q4-4',
        prompt: 'Who should you ask about pregnancy or periods, if your form includes them?',
        options: ['Only people who look female', 'Only people over 30', 'Everyone, with a reason for asking', 'Nobody, just guess'],
        answer: 2,
        explanation: 'You cannot tell from the outside which organs a person has. Asking everyone in the same way avoids assumptions, and saying why helps people answer.',
      },
    ],
  },
  {
    id: 'm37-l5-effects',
    module: 37,
    code: '37.5',
    title: 'What massage really does to each system',
    minutes: 20,
    reviewed: true,
    sources: [SPORT, NCCIH, MAP],
    sections: [
      {
        id: 'm37-l5-supported',
        heading: 'What the research supports',
        paragraphs: [
          'Your workbook lists a long set of effects for every system. An exam may ask for them, so know the list. As a therapist, also know which ones have evidence.',
          '**Muscles:** better **flexibility** and less soreness after hard exercise are the best supported. A review of 114 papers found no clear change in strength or speed.',
          '**Nerves and mood:** less anxiety and stress, better mood, and a feeling of relaxation. This is some of the steadiest evidence.',
          '**Pain:** short-term relief for some neck, shoulder, back and knee pain. The quality of studies is mostly low.',
          '**Digestion:** some support for tummy massage in constipation.',
          '**Skin:** the oil softens it and rubbing makes it warm and pink for a while.',
        ],
        picture: 'A torch in a dark room. Some corners are lit well, some only dimly, and some not at all yet.',
        memoryAid: { title: 'Mood, movement, muscle soreness', text: 'Three M’s with the best support.' },
        onTheCouch: 'Say “many people feel looser and more relaxed, and it may ease soreness for a while”. That is true and still sounds inviting.',
        simpler: 'Massage can help you relax, move more easily and feel less sore. It has not been proved to do everything people claim.',
      },
      {
        id: 'm37-l5-claims',
        heading: 'Claims to be careful with',
        paragraphs: [
          'These are in many course books, but the evidence is weak or goes the other way.',
          '**”It improves blood flow to muscle and clears lactic acid.”** The same review found no change in lactate clearance or muscle blood flow.',
          '**”It removes toxins.”** The liver and kidneys do that.',
          '**”It breaks down scar tissue, fat or adhesions.”** Not shown for hand pressure.',
          '**”It boosts immunity” or “strengthens the heart”.** Not good enough proof to tell a client.',
          'If an exam asks for the textbook effect, such as faster return of blood to the heart, give the textbook answer. With clients, stay with what is shown.',
        ],
        picture: 'Two hats on a peg: an exam hat and a client hat. Both are yours, and you know which one to wear.',
        memoryAid: { title: 'Exam hat, client hat', text: 'Learn the list for the test. Promise only the proven part.' },
        onTheCouch: 'If a client says “that got rid of all the toxins”, you could say “I’m glad you feel better. It’s more likely that your muscles and nerves have settled.”',
        simpler: 'Some things people say about massage are not proved, like clearing toxins or lactic acid. Do not promise them.',
      },
    ],
    questions: [
      {
        id: 'm37-q5-1',
        prompt: 'Which effect of massage has the best research support?',
        options: ['Clearing toxins from the blood', 'Feeling more relaxed and less anxious', 'Breaking down fat', 'Making the heart stronger'],
        answer: 1,
        explanation: 'Reviews repeatedly find better mood and less stress. The other claims are common in adverts but do not have good evidence.',
      },
      {
        id: 'm37-q5-2',
        prompt: 'What did the review of 114 papers find about massage and lactate?',
        options: ['Massage doubled the clearance', 'Lactate disappeared at once', 'Lactate turned to fat', 'Massage did not speed up its clearance'],
        answer: 3,
        explanation: 'The review reported no change in lactate clearance or muscle blood flow. The lactic acid story is one of the most repeated myths in sport.',
      },
      {
        id: 'm37-q5-3',
        prompt: 'Which part of sports performance does massage seem to improve most clearly?',
        options: ['Flexibility', 'Sprint speed', 'Maximum strength', 'Endurance'],
        answer: 0,
        explanation: 'The review found a gain in range of movement, but no general change in strength, speed or endurance.',
      },
      {
        id: 'm37-q5-4',
        prompt: 'Which sentence is safe to put on your website?',
        options: ['Our massage detoxes your organs', 'We cure back pain', 'Many clients feel looser and more relaxed after a massage', 'Massage boosts your immune system'],
        answer: 2,
        explanation: 'The safe line describes what clients often feel and does not promise a cure. Health claims you cannot prove can mislead people.',
      },
    ],
  },
];
