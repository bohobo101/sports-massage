import type { Lesson } from './types';

/**
 * Module 38: Module 38: Becoming a massage therapist (practice, not anatomy). From the Level 3 workbook, lessons 1, 3 and 4. Facts checked by Claude against the sources below on 30 Dec 2026.
 * Written in our own words. Facts checked by Claude against the sources listed in each lesson on 30 Dec 2026.
 */
const WIKI = { title: 'Wikipedia, Massage (history and types)', url: 'https://en.wikipedia.org/wiki/Massage' };
const LING = { title: 'Wikipedia, Pehr Henrik Ling', url: 'https://en.wikipedia.org/wiki/Pehr_Henrik_Ling' };
const NCCIH = { title: 'NCCIH, Massage therapy: what you need to know', url: 'https://www.nccih.nih.gov/health/massage-therapy-what-you-need-to-know' };
const CRUK = { title: 'Cancer Research UK, Massage therapy', url: 'https://www.cancerresearchuk.org/about-cancer/treatment/complementary-alternative-therapies/individual-therapies/massage' };
const CNHC = { title: 'CNHC, Code of Conduct, Ethics and Performance', url: 'https://www.cnhc.org.uk/code-conduct-registrants' };
const CNHCREG = { title: 'CNHC, Who we register', url: 'https://www.cnhc.org.uk/who-we-register' };
const FHT = { title: 'Federation of Holistic Therapists, Insurance', url: 'https://www.fht.org.uk/insurance' };
const HARING = { title: 'Haringey Council, Massage and special treatment licences', url: 'https://haringey.gov.uk/business/licensing/licences-permits-registrations/massage-special-treatment' };
const KENN = { title: 'Kennedy and Munk (2017), What makes a successful massage therapist, IJTMB', url: 'https://europepmc.org/article/PMC/PMC5495388' };
const NIPCM = { title: 'NHS Scotland, National Infection Prevention and Control Manual, chapter 1', url: 'https://www.nipcm.hps.scot.nhs.uk/chapter-1-standard-infection-control-precautions-sicps/' };
const ERGO = { title: 'Ergonomic Considerations for Practicing Massage Therapists', url: 'https://europepmc.org/article/PMC/PMC11329285' };
const BREATH = { title: 'NHS, Breathing exercises for stress', url: 'https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/' };
const EXER = { title: 'NHS, Physical activity guidelines for adults', url: 'https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/' };
const LONE = { title: 'HSE, Protecting lone workers (INDG73)', url: 'https://www.hse.gov.uk/pubns/indg73.htm' };
const LONESELF = { title: 'HSE, Lone workers: your health and safety', url: 'https://www.hse.gov.uk/lone-working/worker/index.htm' };

export const MODULE_38_LESSONS: Lesson[] = [
  {
    id: 'm38-l1-what-is',
    module: 38,
    code: '38.1',
    title: 'What massage is, and where it came from',
    minutes: 15,
    reviewed: true,
    sources: [WIKI, LING, NCCIH],
    sections: [
      {
        id: 'm38-l1-meaning',
        heading: 'What massage is',
        paragraphs: [
          '**Massage** is working the soft tissues of the body with your hands, forearms or elbows. Soft tissue means skin, muscle, fascia, tendon and ligament.',
          'People have it to ease pain and stiffness, to relax, or to get ready for and recover from sport.',
          'Common types include Swedish, deep tissue, sports, aromatherapy and Thai massage.',
        ],
        picture: 'Kneading bread dough. The word itself may come from old words for touching or kneading.',
        memoryAid: { title: 'Press, stroke, knead, tap', text: 'Four things hands do to soft tissue.' },
        onTheCouch: 'When a new client asks “what will you do?”, you can say “I’ll work your muscles with my hands, and you can stop me at any time”.',
        simpler: 'Massage is rubbing and kneading the soft parts of the body to help someone feel better.',
      },
      {
        id: 'm38-l1-history',
        heading: 'A quick history',
        paragraphs: [
          'Massage is found in very old records from Egypt, China, India, Greece and Rome. China had an official massage department in AD 581. The Greek doctor **Galen** wrote about it too.',
          'In Sweden, **Pehr Henrik Ling** (1776 to 1839) taught medical gymnastics. Many books call him the father of Swedish massage, and your workbook may too. Historians now say that is a mistake.',
          'The Dutch practitioner **Johann Georg Mezger** used the French names in 1868: effleurage, petrissage, friction, tapotement and vibration.',
        ],
        picture: 'A relay race. Egypt, China, India, Greece and Rome each carry the baton before it reaches Europe’s gyms and clinics.',
        memoryAid: { title: 'Ling did gym, Mezger named them', text: 'Ling: exercises. Mezger: the five stroke names.' },
        onTheCouch: 'Now you know why a Swedish massage has French stroke names, which clients often ask about.',
        simpler: 'People have used massage for thousands of years. A Dutch man called Mezger gave the strokes their French names.',
      },
    ],
    questions: [
      {
        id: 'm38-q1-1',
        prompt: 'Who applied the French names, such as effleurage, to the basic strokes?',
        options: ['Pehr Henrik Ling', 'Johann Georg Mezger', 'Galen', 'Hippocrates'],
        answer: 1,
        explanation: 'Mezger used the French terms in 1868. Ling is the common wrong answer because he is often called the father of Swedish massage, but his work was mostly gymnastics.',
      },
      {
        id: 'm38-q1-2',
        prompt: 'What counts as soft tissue?',
        options: ['Bone and teeth', 'Only skin', 'Only muscle', 'Skin, muscle, fascia, tendon and ligament'],
        answer: 3,
        explanation: 'Massage works on several layers, not just muscle. Bone is hard tissue.',
      },
      {
        id: 'm38-q1-3',
        prompt: 'Which country had an official department of massage in AD 581?',
        options: ['China', 'Sweden', 'England', 'The Netherlands'],
        answer: 0,
        explanation: 'It sat within China’s Office of Imperial Physicians. Sweden and the Netherlands come into the story more than a thousand years later.',
      },
      {
        id: 'm38-q1-4',
        prompt: 'What did Ling mainly teach?',
        options: ['Aromatherapy', 'Surgery', 'Medical gymnastics', 'Acupuncture'],
        answer: 2,
        explanation: 'Ling pioneered physical education and gymnastics in Sweden. His methods included some rubbing and kneading, but they were not what we now call Swedish massage.',
      },
    ],
  },
  {
    id: 'm38-l2-types',
    module: 38,
    code: '38.2',
    title: 'Holistic, Swedish and sports massage',
    minutes: 15,
    reviewed: true,
    sources: [WIKI, NCCIH, CRUK],
    sections: [
      {
        id: 'm38-l2-compare',
        heading: 'Three styles side by side',
        paragraphs: [
          '**Holistic massage** looks at the whole person: body, mood, sleep and daily life. Your workbook describes it as slower, light to medium in pressure, with oil and a wide-ranging consultation.',
          '**Swedish massage** is the classic set of five strokes, from light to vigorous. Your workbook adds active and passive joint movements, and talc as the traditional medium.',
          '**Sports massage** has a clear physical goal. It uses the same strokes, often deeper, with assessment, stretching and techniques such as soft tissue release.',
          'Most real treatments blend all three.',
        ],
        picture: 'Three playlists on one phone: slow, classic and workout. The speaker is the same, but the mood changes.',
        memoryAid: { title: 'Whole, classic, goal', text: 'Holistic treats the whole person. Swedish is the classic strokes. Sports has a goal.' },
        onTheCouch: 'Ask “is today more about relaxing or more about fixing something?” The answer tells you which style leads.',
        simpler: 'Holistic is slow and calming. Swedish uses the five classic strokes. Sports massage works on a problem or a goal.',
      },
      {
        id: 'm38-l2-energy',
        heading: 'Beliefs you may hear about',
        paragraphs: [
          'Some people see massage as working on energy or spirit, using ideas such as chakras or meridians. These come from old traditions and matter to many people.',
          'There is no scientific test that shows this energy. So treat the belief with respect, and do not present it to a client as a medical fact.',
        ],
        picture: 'A family recipe with a story attached. You can enjoy the story and still read the ingredients label.',
        memoryAid: { title: 'Respect the belief, state the evidence', text: 'Both can happen in the same conversation.' },
        onTheCouch: 'If a client asks you to “clear my energy”, you can say “I can’t promise that, but I can give you a slow, calming treatment”.',
        simpler: 'Some people believe massage moves energy. Be kind about it, but do not say it is proved.',
      },
    ],
    questions: [
      {
        id: 'm38-q2-1',
        prompt: 'Which style has the widest consultation about the client’s life and wellbeing?',
        options: ['Swedish', 'Holistic', 'Sports', 'All styles skip the consultation'],
        answer: 1,
        explanation: 'Holistic massage looks at the whole person, so it asks about sleep, mood and lifestyle. Every style still needs a consultation, for safety.',
      },
      {
        id: 'm38-q2-2',
        prompt: 'What most sets sports massage apart?',
        options: ['It never uses oil', 'It is always painful', 'It is only for athletes', 'It works towards a clear physical goal'],
        answer: 3,
        explanation: 'Goals such as easing a tight calf before a race lead the session. It does not have to hurt, and anyone can have it.',
      },
      {
        id: 'm38-q2-3',
        prompt: 'A client believes massage unblocks energy. What is a good reply?',
        options: ['Respect the view, and describe what massage can reasonably do', 'Laugh it off', 'Promise to unblock it for an extra fee', 'Say it is medically proved'],
        answer: 0,
        explanation: 'You can be respectful and honest at once. Promising or calling it proved would mislead, and mocking a client breaks trust.',
      },
      {
        id: 'm38-q2-4',
        prompt: 'Which list gives the five classic Swedish strokes?',
        options: ['Effleurage, stretching, cupping, needling, ice', 'Kneading, taping, heat, friction, ultrasound', 'Effleurage, petrissage, friction, tapotement, vibration', 'Stroking, meridians, chakras, reiki, oil'],
        answer: 2,
        explanation: 'These are the five Mezger named. The other lists mix in tools and separate therapies.',
      },
    ],
  },
  {
    id: 'm38-l3-scope',
    module: 38,
    code: '38.3',
    title: 'What you can say, and working with others',
    minutes: 15,
    reviewed: true,
    sources: [CNHC, NCCIH, CRUK],
    sections: [
      {
        id: 'm38-l3-scope-line',
        heading: 'The line you do not cross',
        paragraphs: [
          'You can assess movement, treat soft tissue and give general advice. You do not **diagnose** disease, and you never claim to treat, heal or cure it.',
          'Think of what you find as a **working idea**: “this looks like it could be a calf strain, so I’d like a physio or GP to check it”.',
          'Cancer is the clearest case. There is no scientific evidence that massage can treat it, though gentle massage may help someone feel calmer.',
        ],
        picture: 'A smoke alarm. It notices something and makes a noise, but it does not put out the fire.',
        memoryAid: { title: 'Notice, describe, signpost', text: 'Those are your three jobs. Naming the disease is somebody else’s.' },
        onTheCouch: 'Swap “you’ve got sciatica” for “your symptoms need checking by a GP or physio, and here is what I noticed”.',
        simpler: 'Say what you notice. Do not tell people what illness they have, and never say you can cure it.',
      },
      {
        id: 'm38-l3-others',
        heading: 'Working alongside other help',
        paragraphs: [
          'Massage sits beside other care. It does not replace it. Your workbook groups the options as medical care, physical therapies such as physiotherapy, talking therapies, and other complementary therapies.',
          'Who to point people to: GP or NHS 111 for symptoms, a physiotherapist for injuries, a dietitian for food, a personal trainer for fitness, a counsellor for distress.',
          'Never tell a client to stop a medicine or miss an appointment. Do not let massage delay a visit to the doctor.',
          'Ask the client’s permission before you contact anyone else about them.',
        ],
        picture: 'A football team. You are a good midfielder, and you pass the ball.',
        memoryAid: { title: 'Pass, don’t replace', text: 'Your treatment is one player in the team.' },
        onTheCouch: 'Keep a short list of local people you trust, with phone numbers, so that a referral takes ten seconds.',
        simpler: 'Massage works best with other help. If the problem is not yours to fix, send the person to somebody who can.',
      },
    ],
    questions: [
      {
        id: 'm38-q3-1',
        prompt: 'Which sentence stays within your scope?',
        options: ['You have a blood clot', 'I noticed this calf is swollen, so please get it checked today', 'I can cure that swelling', 'Stop taking your tablets'],
        answer: 1,
        explanation: 'The safe sentence describes what you saw and points to help. The others diagnose, promise a cure or interfere with medical treatment.',
      },
      {
        id: 'm38-q3-2',
        prompt: 'A client with cancer asks if massage will treat it. What is true?',
        options: ['Yes, if it is deep enough', 'Massage always spreads cancer', 'Massage must never be mentioned', 'There is no scientific evidence that it treats cancer, but gentle massage may help them relax'],
        answer: 3,
        explanation: 'Cancer Research UK says massage does not treat cancer, and that no research has proved it spreads cancer. Very deep massage should be avoided, and their medical team should be asked.',
      },
      {
        id: 'm38-q3-3',
        prompt: 'A client wants help with their diet for a marathon. What is best?',
        options: ['Suggest a dietitian', 'Write them a full meal plan', 'Tell them to stop eating carbohydrate', 'Say food has nothing to do with sport'],
        answer: 0,
        explanation: 'Detailed nutrition is outside a massage qualification. Referring people on is good practice, and they usually come back to you for massage.',
      },
      {
        id: 'm38-q3-4',
        prompt: 'What must you have before you talk to a client’s GP about them?',
        options: ['A copy of their passport', 'Nothing, as it is all health care', 'The client’s permission', 'A police reference'],
        answer: 2,
        explanation: 'Health details are private. You ask first, share only what is needed, and note that they agreed.',
      },
    ],
  },
  {
    id: 'm38-l4-profession',
    module: 38,
    code: '38.4',
    title: 'Professional bodies, standards and how you present yourself',
    minutes: 15,
    reviewed: true,
    sources: [CNHC, CNHCREG, FHT, HARING, KENN, NIPCM],
    sections: [
      {
        id: 'm38-l4-bodies',
        heading: 'Who sets the standards',
        paragraphs: [
          'Massage is not regulated by law across the UK in the way physiotherapy is. Joining a register or association is a choice, and it shows clients you meet a standard.',
          '**CNHC**, the Complementary and Natural Healthcare Council, keeps a voluntary register of practitioners and has a code of conduct.',
          '**Associations** support members with insurance, training and advice. Your workbook names the **FHT** (Federation of Holistic Therapists), the **SMA** (Sports Massage Association) and the **GCMT**, the council for soft tissue therapies.',
          'Some councils also want a licence. In Haringey, for example, the business needs a licence and each therapist must register. Check with your own council.',
        ],
        picture: 'A driving licence and a breakdown club. The register says you meet a standard, and the association helps when you break down.',
        memoryAid: { title: 'Register proves, association helps', text: 'One is a list the public can check, the other is a club for you.' },
        onTheCouch: 'Put your register and insurance details on your website. They answer a nervous client’s first question.',
        simpler: 'You can join a register that shows you are properly trained. Clubs for therapists give advice and insurance. Some councils want you to have a licence.',
      },
      {
        id: 'm38-l4-present',
        heading: 'How you look and act',
        paragraphs: [
          'Clients decide whether they trust you before you touch them.',
          '**Hands and nails**: short, clean, no varnish or false nails. NHS infection guidance says the same, because nail products hold germs.',
          '**Clothes**: a clean uniform or tunic, flat closed shoes, and hair tied back. Take off your watch and rings, except a plain band.',
          '**Manner**: be on time, polite, sober, calm and private. Do not date clients or gossip about them.',
          'A study of experienced massage therapists found four things behind success: good relationships with clients, business sense, continued learning, and a strong network.',
        ],
        picture: 'Boarding a plane. You feel safer when the pilot looks tidy and calm, before the plane has moved.',
        memoryAid: { title: 'Nails, nothing dangling, name badge', text: 'Three quick checks before a client walks in.' },
        onTheCouch: 'Look in the mirror for ten seconds before each client: nails, hair, tunic, breath.',
        simpler: 'Look clean and tidy, keep nails short, take off jewellery, and be on time. People trust you more.',
      },
    ],
    questions: [
      {
        id: 'm38-q4-1',
        prompt: 'What does being on a voluntary register such as the CNHC show?',
        options: ['You are a doctor', 'You meet a set standard and agree to follow a code', 'You can prescribe medicine', 'The law forces every therapist to join'],
        answer: 1,
        explanation: 'Joining is a choice, which is what voluntary means. It tells the public that you have met a standard and signed up to a code of conduct.',
      },
      {
        id: 'm38-q4-2',
        prompt: 'Why should nails be short and free of varnish?',
        options: ['Varnish weakens your grip', 'The oil dissolves short nails', 'It is only about fashion', 'Nail products and long nails can hold germs, and long nails scratch'],
        answer: 3,
        explanation: 'Infection guidance says clean, short nails with no artificial nails or products. It also protects the client’s skin.',
      },
      {
        id: 'm38-q4-3',
        prompt: 'Where do you find out whether you need a massage licence?',
        options: ['Your local council', 'The Post Office', 'Your energy supplier', 'The client’s GP'],
        answer: 0,
        explanation: 'Rules differ from place to place. In some London boroughs both the business and the therapist need approval, so ask the council where you will work.',
      },
      {
        id: 'm38-q4-4',
        prompt: 'In the study of experienced therapists, which was one of the four things behind success?',
        options: ['The most expensive couch', 'Working alone without contact with others', 'Good relationships with clients', 'Using the deepest pressure'],
        answer: 2,
        explanation: 'The four were client relationships, business sense, learning and networks. Working in isolation would be the opposite of building a network.',
      },
    ],
  },
  {
    id: 'm38-l5-self-care',
    module: 38,
    code: '38.5',
    title: 'Looking after your own body',
    minutes: 20,
    reviewed: true,
    sources: [ERGO, BREATH, EXER],
    sections: [
      {
        id: 'm38-l5-stance',
        heading: 'Stand well, work longer',
        paragraphs: [
          'Most massage therapists report aches from work at some point. Common trouble spots in hands-on work are the lower back, thumbs, neck and shoulders. Good habits protect you.',
          '**Stride standing** (a split stance): one foot forward, one back, facing along the client. Use it for long strokes, and rock your weight from the back foot to the front.',
          '**Side standing**: feet apart, facing across the client. Use it for short strokes such as kneading and percussion.',
          'Keep your back long and let your body weight make the pressure. Move your feet rather than leaning. Do not reach across to the far side: walk round.',
          'Support your fingers and thumbs by bracing one hand on the other, and use a forearm for deep work.',
        ],
        picture: 'Pushing a stalled car. You would not use your thumbs. You lean in with your legs.',
        memoryAid: { title: 'Feet first, thumbs last', text: 'Move your feet, use your weight, save your thumbs.' },
        onTheCouch: 'Film two minutes of your next practice massage from the side. Look for a rounded back and locked thumbs.',
        simpler: 'Put one foot forward for long strokes. Face the side for short ones. Use your body weight and walk round the couch. Do not strain your thumbs.',
      },
      {
        id: 'm38-l5-energy',
        heading: 'Rest, move, breathe',
        paragraphs: [
          'Leave time between clients, more after a hard session. The ergonomics research links gaps and an active lifestyle with a longer career.',
          'The NHS suggests at least 150 minutes of moderate activity a week, and strengthening work on two days. Massage does not replace that.',
          'Before each client, take a few minutes to settle. Your workbook suggests about ten. Try breathing in gently for a count of up to five, then out for the same count, for a few minutes.',
          'Your mood travels through your hands. If you are ill, cancel.',
          'Have regular massage yourself. It helps you, and you learn from other people’s hands.',
        ],
        picture: 'The oxygen mask rule on a plane. Fit your own first.',
        memoryAid: { title: 'Gap, gym, gentle breath', text: 'Three G’s for a long career.' },
        onTheCouch: 'Block ten minutes between clients in your diary now, before the clients fill it.',
        simpler: 'Take breaks, stay fit, breathe slowly before each client, and get massages yourself.',
      },
    ],
    questions: [
      {
        id: 'm38-q5-1',
        prompt: 'Which stance suits long strokes up the back?',
        options: ['Feet together, bending from the waist', 'One foot in front of the other, facing along the client', 'Kneeling on the couch', 'Standing on tiptoe'],
        answer: 1,
        explanation: 'A stride stance lets you rock forward and use body weight. Bending from the waist loads your lower back with every stroke.',
      },
      {
        id: 'm38-q5-2',
        prompt: 'You need to work on the far side of the client’s back. What is best?',
        options: ['Lean right across them', 'Stretch your arms as far as they go', 'Skip that side', 'Walk round to that side'],
        answer: 3,
        explanation: 'Reaching across makes you bend and twist, which strains your back. The ergonomics research says to avoid it.',
      },
      {
        id: 'm38-q5-3',
        prompt: 'How do you make deep pressure without hurting your hands?',
        options: ['Lean your body weight in through a supported hand or forearm', 'Push harder with one thumb', 'Lock your elbows and jab', 'Squeeze faster'],
        answer: 0,
        explanation: 'Pressure should come from your weight. Pushing repeatedly through one thumb is a common way for therapists to get injured.',
      },
      {
        id: 'm38-q5-4',
        prompt: 'What does the ergonomics research suggest after a physically tough session?',
        options: ['Go straight on to stay warm', 'Work with your weaker hand only', 'Take a longer gap before the next client', 'Raise the couch as high as it goes'],
        answer: 2,
        explanation: 'More recovery time lets body and mind settle. Going straight on builds up fatigue, which is linked to injury.',
      },
    ],
  },
  {
    id: 'm38-l6-lone-work',
    module: 38,
    code: '38.6',
    title: 'Working alone and staying safe',
    minutes: 15,
    reviewed: true,
    sources: [LONE, LONESELF, CNHC],
    sections: [
      {
        id: 'm38-l6-risks',
        heading: 'When nobody else is there',
        paragraphs: [
          'You are a **lone worker** if you work without someone close by. Home visits, a treatment room at home and late clinics all count.',
          'Working alone is legal and common. The risks are the same as anyone’s, but there is nobody to help if something goes wrong.',
          'HSE guidance asks people to think about violence, illness or an accident, and the effect on mental wellbeing.',
        ],
        picture: 'Walking a mountain path alone. It is fine, as long as someone knows your route and when you are due back.',
        memoryAid: { title: 'Who, where, when back', text: 'Somebody should always know these three things.' },
        onTheCouch: 'Text a friend the address and finish time before a home visit, and agree what they do if you do not text afterwards.',
        simpler: 'Working alone is fine if someone knows where you are and when you will finish.',
      },
      {
        id: 'm38-l6-plan',
        heading: 'A simple lone working plan',
        paragraphs: [
          'Before: take the client’s full name, phone number and address. Speak to new clients on the phone. Write in your advert that the massage is professional and non-sexual, if you feel you need to.',
          'During: keep your phone charged and in reach, and know the way out. Sit nearer the door than the client does.',
          'After: check in with your buddy. There are apps that do this for you.',
          'You can end any session. If someone behaves in a sexual or threatening way, stop, leave the room, and call 999 if you are in danger. Write it down and report it.',
          'If a chaperone would make either of you feel safer, offer one.',
        ],
        picture: 'A diver with a buddy on the boat. The buddy counts the minutes.',
        memoryAid: { title: 'Check them, check exits, check in', text: 'Before, during and after.' },
        onTheCouch: 'Practise your sentence out loud: “I’m ending the session now. Please get dressed. I’ll be outside.”',
        simpler: 'Get the client’s details first, keep your phone near, know the way out, and tell someone when you finish. You can stop at any time.',
      },
    ],
    questions: [
      {
        id: 'm38-q6-1',
        prompt: 'Which of these makes you a lone worker?',
        options: ['Working next to another therapist in a clinic', 'Seeing a client in their home with no colleague there', 'Teaching in a full classroom', 'Sharing a reception desk'],
        answer: 1,
        explanation: 'A lone worker has nobody close by to help. The client being there does not count as support.',
      },
      {
        id: 'm38-q6-2',
        prompt: 'What is the most useful step before a home visit to a new client?',
        options: ['Switch off your phone so as not to disturb them', 'Leave your car keys at home', 'Agree to stay as long as they like', 'Tell someone the address and when you will finish'],
        answer: 3,
        explanation: 'If something goes wrong, someone will notice and know where you are. Your phone should stay on and in reach.',
      },
      {
        id: 'm38-q6-3',
        prompt: 'A client makes a sexual remark and will not stop. What do you do?',
        options: ['End the session and leave the room', 'Carry on quietly to avoid upset', 'Work faster to finish', 'Laugh and change the subject each time'],
        answer: 0,
        explanation: 'You can end any session at any time, for your safety. Afterwards record it and report it, and call 999 if you are in danger.',
      },
      {
        id: 'm38-q6-4',
        prompt: 'What is the main extra danger of working alone?',
        options: ['Working alone is against the law', 'Clients always complain more', 'There is nobody to help if something goes wrong', 'Oils become more dangerous'],
        answer: 2,
        explanation: 'It is legal, and the hazards are the usual ones. The difference is that help is further away, so you plan for it.',
      },
    ],
  },
];
