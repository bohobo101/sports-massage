import type { Lesson } from './types';

/**
 * Module 27: Soft tissue techniques: trigger points, Positional Release, transverse frictions and connective tissue massage.
 * Topics from the Level 4 learner manual, written in our own words. Facts checked by Claude against the sources below on 30 Dec 2026.
 * Claims with no source found were removed or are worded as practice advice.
 */
const TRIGGER = { title: 'Physiopedia, Trigger Points', url: 'https://www.physio-pedia.com/Trigger_Points' };
const QUINTNER = { title: 'A critical evaluation of the trigger point phenomenon, 2015 (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/25477053/' };
const LUCAS = { title: 'Reliability of physical examination for trigger points: systematic review, 2009 (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/19158550/' };
const COMPRESSION = { title: 'Ischaemic compression for neck pain: systematic review and meta-analysis, 2023 (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/36872769/' };
const NHS_DVT = { title: 'NHS, Deep vein thrombosis (DVT)', url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/' };
const COUNTERSTRAIN = { title: 'StatPearls, Physiology, Counterstrain and Facilitated Positional Release', url: 'https://www.ncbi.nlm.nih.gov/books/NBK562152/' };
const WONG = { title: 'Strain counterstrain and tender point pain: systematic review and meta-analysis, 2014 (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/24725782/' };
const PRT_BACK = { title: 'Positional release technique for low back pain: systematic review and meta-analysis (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/40954594/' };
const CS_CASE = { title: 'Osteopathic counterstrain for incisional pain: a case report that describes the method, 2026', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13716539/' };
const FRICTION = { title: 'Physiopedia, Friction Massage', url: 'https://www.physio-pedia.com/Friction_Massage' };
const COCHRANE_DTF = { title: 'Deep transverse friction massage for tendinitis: Cochrane review, 2014', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7154576/' };
const NHS_SPRAIN = { title: 'NHS, Sprains and strains', url: 'https://www.nhs.uk/conditions/sprains-and-strains/' };
const GOATS = { title: 'Goats and Keir (1991), Connective tissue massage, British Journal of Sports Medicine', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1478845/' };
const CTM_BACK = { title: 'Connective tissue massage and classical massage for chronic low back pain: trial, 2023', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10101266/' };
const CTM_MIGRAINE = { title: 'Connective tissue massage and manual lymphatic drainage for migraine: trial, 2025', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12520417/' };
const OPENSTAX_SKIN = { title: 'OpenStax Anatomy and Physiology, 5.1 Layers of the Skin', url: 'https://openstax.org/books/anatomy-and-physiology/pages/5-1-layers-of-the-skin' };

export const MODULE_27_LESSONS: Lesson[] = [
  {
    id: 'm27-l1-trigger-points',
    module: 27,
    code: '27.1',
    title: 'Trigger point theory: the knot that hurts',
    minutes: 20,
    reviewed: true,
    sources: [TRIGGER, QUINTNER, LUCAS, COMPRESSION, NHS_DVT],
    sections: [
      {
        id: 'm27-l1-what',
        heading: 'What a trigger point is',
        paragraphs: [
          'A **trigger point** is described as a small, very tender spot in a taut band of muscle. Pressing it can hurt there, and sometimes somewhere else, which is called **referred pain**.',
          'The tenderness is real, but the explanation is argued over. A 2015 review said that the trigger point theory has been disproved, although the pain people feel has not. A review of hands-on testing also found that examiners often disagree about where the spots are.',
        ],
        picture: 'A tight guitar string with one knot in it. Pluck the knot and the whole string twangs, and the sound travels further than the knot.',
        memoryAid: { title: 'Tender spot, far-off ache', text: 'A trigger point is tender where you press, and can ache somewhere else.' },
        onTheCouch: 'Press gently, then ask whether the pain stays put or travels, and whether it is the pain they came in with. Write down what they say.',
        simpler: 'A trigger point is a tender spot in a tight band of muscle. Pressing it can hurt there and sometimes somewhere else. Experts disagree about what causes it.',
      },
      {
        id: 'm27-l1-use',
        heading: 'Using the idea safely',
        paragraphs: [
          'The usual method is steady pressure, built up to a level the client can tolerate and held until the pain eases. A review of 15 studies found that this can reduce neck pain in the short term. There is less to say about lasting results.',
          'Referred pain can be expected, so warn the client. Stop if the pain is sharp or too much, or if there is numbness or tingling. Never press over a suspected fracture or blood clot. Pain and swelling in one calf or thigh needs urgent medical advice, not massage.',
        ],
        picture: 'Turning a dimmer switch, not flicking it. Build up slowly, hold, and let the brightness fade.',
        memoryAid: { title: 'Build, hold, ease', text: 'Build the pressure slowly, hold it, and wait for the pain to ease.' },
        onTheCouch: 'Agree a stop word or hand signal before you start, so the client can stop you at any point.',
        simpler: 'Press slowly and hold until the pain eases. It may be felt somewhere else, so warn the client. Stop if it is sharp or too much, or if there is numbness or tingling.',
      },
    ],
    questions: [
      {
        id: 'm27-q1-1',
        prompt: 'What is referred pain?',
        options: ['Pain felt in a different place from where the problem is', 'Pain from a broken bone', 'Pain that only lasts a second', 'Pain caused by cold'],
        answer: 0,
        explanation: 'Referred pain is felt somewhere other than its source. The other options describe different things.',
      },
      {
        id: 'm27-q1-2',
        prompt: 'How should you describe trigger point theory to a client?',
        options: ['As proven fact', 'As an idea that experts still disagree about, although the soreness is real', 'As proof that the pain is imaginary', 'As a diagnosis'],
        answer: 1,
        explanation: 'The soreness is real, but the explanation is disputed. Saying it is proven goes too far one way, and saying the pain is imaginary goes too far the other.',
      },
      {
        id: 'm27-q1-3',
        prompt: 'When should you stop trigger point pressure?',
        options: ['When the client breathes slowly', 'When there is numbness, tingling or sharp pain', 'When a dull ache is felt nearby', 'When the client asks a question'],
        answer: 1,
        explanation: 'Numbness, tingling or sharp pain means stop. A dull ache nearby can be ordinary referred pain, so warn the client about it and check that it is tolerable.',
      },
      {
        id: 'm27-q1-4',
        prompt: 'A client has throbbing pain and swelling in one calf. What do you do?',
        options: ['Press the sore spot firmly', 'Do not massage, and tell them to get urgent medical advice', 'Use lighter pressure', 'Stretch the calf and review next week'],
        answer: 1,
        explanation: 'These can be signs of a blood clot, which needs urgent medical advice. No massage or stretching is safe until a clot has been ruled out, however light.',
      },
    ],
  },
  {
    id: 'm27-l2-prt',
    module: 27,
    code: '27.2',
    title: 'Positional Release Technique: finding the easy position',
    minutes: 20,
    reviewed: true,
    sources: [COUNTERSTRAIN, WONG, PRT_BACK, CS_CASE],
    sections: [
      {
        id: 'm27-l2-what',
        heading: 'Moving the body into a comfortable spot',
        paragraphs: [
          '**Positional Release Technique (PRT)** is closely related to **strain-counterstrain**, which the osteopath Lawrence Jones developed in 1955. You find a tender point, then move the body passively into a position of ease, where the tissue is shortened and the tenderness drops.',
          'Hold that position, often for about 90 seconds in counterstrain, then return the client slowly to neutral and test the point again. It is called an indirect technique, because you move away from the tightness and not into it.',
        ],
        picture: 'Settling a tangled necklace. Hold it in the position where the knots loosen, then ease it out slowly.',
        memoryAid: { title: 'Find, fold, hold, return', text: 'Find the tender point, fold the body around it, hold, and return slowly.' },
        onTheCouch: 'Ask the client to rate the tenderness before and after. A change of a few points on a simple scale is worth writing down.',
        simpler: 'Find a sore spot, then move the client into a position where it stops hurting. Hold it for about a minute and a half, bring them back slowly, and check the spot again.',
      },
      {
        id: 'm27-l2-when',
        heading: 'What the evidence says, and when to stop',
        paragraphs: [
          'A review of five small trials found low-quality evidence that counterstrain can reduce tenderness when a point is pressed. For low back pain, the evidence that PRT adds to other treatment is very uncertain, and it has not been shown to work on its own.',
          'It is gentle, so it may suit a client who does not want firm pressure. Stop if the position brings on new pain, numbness, tingling or dizziness, and refer first if anything in the history worries you.',
        ],
        picture: 'A cushion that fits a wobbly chair. You find the spot where it stops rocking.',
        memoryAid: { title: 'Find the easy spot', text: 'The easy spot is where the tenderness settles.' },
        onTheCouch: 'Ask the client to score the tender point out of ten before, during and after. Tell them honestly that it helps some people and that the research is still thin.',
        simpler: 'This is a gentle method that may ease a sore spot, but the research is weak. Stop if the position causes new pain, numbness, tingling or dizziness.',
      },
    ],
    questions: [
      {
        id: 'm27-q2-1',
        prompt: 'What position are you looking for in positional release?',
        options: ['The furthest stretch', 'A position of ease, where the tenderness drops', 'A position that hurts most', 'Standing upright'],
        answer: 1,
        explanation: 'You shorten the tissue until the tenderness drops. A strong stretch does the opposite, because it moves into the tightness.',
      },
      {
        id: 'm27-q2-2',
        prompt: 'When should you stop a positional release?',
        options: ['When the tenderness eases', 'When the position brings on new pain, numbness or tingling', 'When the client relaxes', 'When you have held it for ten seconds'],
        answer: 1,
        explanation: 'New symptoms mean stop. Easing tenderness and a relaxed client are what you want, and ten seconds is shorter than the usual hold.',
      },
      {
        id: 'm27-q2-3',
        prompt: 'What should you do after holding the position?',
        options: ['Return the client slowly, then test the point again', 'Pull them back quickly', 'Press the point as hard as you can', 'Finish without checking'],
        answer: 0,
        explanation: 'Return slowly to neutral, then test again to see what changed. A quick return or hard pressure could bring the soreness back, and without a check you learn nothing.',
      },
      {
        id: 'm27-q2-4',
        prompt: 'How strong is the evidence for positional release?',
        options: ['Very strong', 'Limited, with small and low-quality studies', 'It has been proved useless', 'Nobody has ever studied it'],
        answer: 1,
        explanation: 'Reviews found some benefit for tenderness, but the studies were small and low in quality. That is not proof that it works, or that it does not.',
      },
    ],
  },
  {
    id: 'm27-l3-transverse',
    module: 27,
    code: '27.3',
    title: 'Transverse frictions: working across the fibres',
    minutes: 20,
    reviewed: true,
    sources: [FRICTION, COCHRANE_DTF, NHS_SPRAIN],
    sections: [
      {
        id: 'm27-l3-what',
        heading: 'What a transverse friction is',
        paragraphs: [
          'A **transverse friction** is a small, deep movement across the line of the fibres, not along them. It is linked with James Cyriax and is used mostly on tendons and ligaments. Your finger and the client’s skin move together, so you do not slide over the skin.',
          'The traditional aim is to prevent or break down **adhesions**, which are bands of scar-like tissue that stick layers together. That has not been proved. A Cochrane review found only two small trials, with 57 people, and not enough evidence to say whether it helps.',
        ],
        picture: 'Playing a guitar string by rocking it from side to side with one fingertip, and never sliding along it.',
        memoryAid: { title: 'Across, not along', text: 'Move across the fibres, with your finger and the skin moving as one.' },
        onTheCouch: 'Stay within what the client can tolerate. Tell them the evidence is limited, and agree how you will both judge whether it is helping.',
        simpler: 'A transverse friction is a small, deep movement across the fibres of a tendon or ligament. People have used it to loosen scar tissue, but research has not shown that it works.',
      },
      {
        id: 'm27-l3-timing',
        heading: 'Timing, and when not to use it',
        paragraphs: [
          'Leave a new injury alone. The NHS advises against massage for the first couple of days after a sprain or strain, because it can add to the swelling.',
          'Do not use frictions over broken, infected or diseased skin, inflamed joints such as in rheumatoid arthritis, bursitis, calcium deposits in soft tissue, or a trapped nerve such as in carpal tunnel syndrome.',
        ],
        picture: 'A wet-paint sign on a bench. Come back when it has dried, and never sit on the bit marked broken.',
        memoryAid: { title: 'Skin, joints, sacs, nerves', text: 'Check for skin problems, inflamed joints, bursitis and trapped nerves before you start.' },
        onTheCouch: 'Ask how the area felt after the last session, and whether the swelling has gone down.',
        simpler: 'Do not massage a new injury for the first couple of days. Avoid frictions on bad skin, inflamed joints, bursitis or a trapped nerve.',
      },
    ],
    questions: [
      {
        id: 'm27-q3-1',
        prompt: 'In which direction does a transverse friction move?',
        options: ['Along the fibres', 'Across the fibres', 'Only up and down the spine', 'In a circle around the joint'],
        answer: 1,
        explanation: 'Transverse means across. Moving along the fibres is a different stroke, and up the spine or in a circle are not the direction.',
      },
      {
        id: 'm27-q3-2',
        prompt: 'What are adhesions?',
        options: ['Bands of scar-like tissue that stick layers together', 'Bones that have fused', 'Extra blood cells', 'Skin tags'],
        answer: 0,
        explanation: 'Adhesions are bands of tissue that make layers stick together. They are not bone, blood or skin growths.',
      },
      {
        id: 'm27-q3-3',
        prompt: 'When should you avoid transverse frictions?',
        options: ['On a long-standing tendon problem with healthy skin', 'Over bursitis or a trapped nerve', 'When the client is relaxed', 'When you have explained the limits of the evidence'],
        answer: 1,
        explanation: 'Bursitis and trapped nerves are both reasons to avoid frictions. A long-standing tendon problem is where they have traditionally been used.',
      },
      {
        id: 'm27-q3-4',
        prompt: 'What did the Cochrane review say about deep transverse friction for tendons?',
        options: ['It breaks down all adhesions', 'There is not enough evidence to know whether it helps', 'It should replace exercise', 'It works for everyone'],
        answer: 1,
        explanation: 'Only two small trials were found, so the honest answer is that we do not know. The claim about breaking down adhesions is traditional and has not been proved.',
      },
    ],
  },
  {
    id: 'm27-l4-connective',
    module: 27,
    code: '27.4',
    title: 'Connective tissue massage: hooking and pulling under the skin',
    minutes: 20,
    reviewed: true,
    sources: [GOATS, CTM_BACK, CTM_MIGRAINE, OPENSTAX_SKIN],
    sections: [
      {
        id: 'm27-l4-what',
        heading: 'Hooking and pulling the tissue under the skin',
        paragraphs: [
          '**Connective tissue massage (CTM)** came from Germany, where it is called Bindegewebsmassage. It works on the skin and the tissue just beneath it. The therapist uses the bent middle finger to hook the tissue and make short and long pulling strokes.',
          'In the trials we read, the client sat upright, and treatment began at the base of the spine before moving up the back. The idea is that pulling on this layer triggers reflexes that affect blood flow and pain, even in other parts of the body. That remains a theory.',
        ],
        picture: 'Hooking a finger under the edge of a fitted sheet and pulling it, so a crease moves on the far side of the bed.',
        memoryAid: { title: 'Hook, pull, start low', text: 'Hook with the middle finger, pull the tissue, and begin at the base of the spine.' },
        onTheCouch: 'This is a hands-on skill, so learn it with your teacher before you use it. Warn the client that it feels like pulling and is not like an ordinary massage.',
        simpler: 'Connective tissue massage hooks and pulls the layer just under the skin with a bent finger. It often starts at the base of the spine.',
      },
      {
        id: 'm27-l4-use',
        heading: 'What the evidence says, and what to check',
        paragraphs: [
          'The research is small. In one trial of long-lasting low back pain, CTM and classical massage both helped by a similar amount. In a trial of 40 people with migraine, CTM did more for neck pain and disability, while manual lymphatic drainage did more for pain relief and well-being.',
          'Check the skin first for cuts, rashes, infection or anything you do not recognise. Do not treat over problem skin, or if the client has a fever or a suspected fracture.',
        ],
        picture: 'Two different buses that arrive at the same stop. For back pain, CTM and classical massage did about equally well.',
        memoryAid: { title: 'Check the skin first', text: 'Look for cuts, rashes and changes before you begin.' },
        onTheCouch: 'Note the skin colour before and after. Ask about conditions and medicines that affect the skin, and check with a GP if you are unsure.',
        simpler: 'Small studies suggest it helps some people about as much as ordinary massage. Check the skin first, and do not treat over cuts, rashes or infection.',
      },
    ],
    questions: [
      {
        id: 'm27-q4-1',
        prompt: 'What does connective tissue massage work on?',
        options: ['The skin and the tissue just beneath it', 'The bones', 'The deepest muscles only', 'The joints only'],
        answer: 0,
        explanation: 'It works on the skin and the tissue just under it. It does not press deep into muscle, and it does not move joints or bones.',
      },
      {
        id: 'm27-q4-2',
        prompt: 'Which stroke is typical of connective tissue massage?',
        options: ['Fast chopping', 'Hooking and pulling with a bent finger', 'Long gliding strokes with oil', 'Kneading with both hands'],
        answer: 1,
        explanation: 'The bent finger hooks the tissue and pulls. Chopping, gliding with oil and kneading all belong to classical massage.',
      },
      {
        id: 'm27-q4-3',
        prompt: 'What should you check first?',
        options: ['The skin, for cuts, rashes or infection', 'The client’s shoe size', 'Their grip strength', 'Their balance'],
        answer: 0,
        explanation: 'The strokes pull directly on the skin, so it must be healthy. Grip strength and balance are useful in other assessments, but they do not tell you whether this is safe.',
      },
      {
        id: 'm27-q4-4',
        prompt: 'For long-lasting low back pain, how did CTM compare with classical massage in a 2023 trial?',
        options: ['CTM was far better', 'The two were similar', 'CTM made people worse', 'Only classical massage helped'],
        answer: 1,
        explanation: 'Both groups improved by a similar amount. It was one small trial, so it is a guide and not the final word.',
      },
    ],
  },
];
