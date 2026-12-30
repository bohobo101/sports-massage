import type { Lesson } from './types';

/**
 * Module 43: Module 43: After the treatment, records and growing as a therapist (practice). From the Level 3 workbook, lessons 14, 15 and 16. Facts checked by Claude against the sources below on 30 Dec 2026.
 * Written in our own words. Facts checked by Claude against the sources listed in each lesson on 30 Dec 2026.
 */
const AE = { title: 'Adverse Events of Massage Therapy in Pain-Related Conditions: a systematic review', url: 'https://europepmc.org/article/PMC/PMC4145795' };
const CRUK = { title: 'Cancer Research UK, Massage therapy', url: 'https://www.cancerresearchuk.org/about-cancer/treatment/complementary-alternative-therapies/individual-therapies/massage' };
const ANAPH = { title: 'NHS, Anaphylaxis', url: 'https://www.nhs.uk/conditions/anaphylaxis/' };
const CDERM = { title: 'NHS, Contact dermatitis', url: 'https://www.nhs.uk/conditions/contact-dermatitis/' };
const FAINT = { title: 'NHS, Fainting', url: 'https://www.nhs.uk/conditions/fainting/' };
const SPORT = { title: 'The Effects of Massage Therapy on Sport and Exercise Performance: a systematic review', url: 'https://europepmc.org/article/PMC/PMC10302181' };
const WATER = { title: 'NHS, Water, drinks and hydration', url: 'https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/' };
const STRETCH = { title: 'NHS, How to stretch after exercising', url: 'https://www.nhs.uk/live-well/exercise/how-to-stretch-after-exercising/' };
const EXER = { title: 'NHS, Physical activity guidelines for adults', url: 'https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/' };
const STRESS = { title: 'NHS, Stress', url: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/stress/' };
const CSP = { title: 'Chartered Society of Physiotherapy, Record keeping guidance', url: 'https://www.csp.org.uk/publications/record-keeping-guidance' };
const BMA = { title: 'BMA, Retention of health records', url: 'https://www.bma.org.uk/advice-and-support/ethics/confidentiality-and-health-records/retention-of-health-records' };
const GOVDP = { title: 'GOV.UK, Data protection and your business', url: 'https://www.gov.uk/data-protection-your-business' };
const SAR = { title: 'GOV.UK, Find out what data an organisation has about you', url: 'https://www.gov.uk/data-protection/find-out-what-data-an-organisation-has-about-you' };
const CAM = { title: 'University of Cambridge, Reflective practice toolkit: models of reflection', url: 'https://libguides.cam.ac.uk/reflectivepracticetoolkit/models' };
const GIBBS = { title: 'University of Edinburgh, Gibbs’ Reflective Cycle', url: 'https://reflection.ed.ac.uk/reflectors-toolkit/reflecting-on-experience/gibbs-reflective-cycle' };
const WHAT = { title: 'University of Edinburgh, What? So what? Now what?', url: 'https://reflection.ed.ac.uk/reflectors-toolkit/reflecting-on-experience/what-so-what-now-what' };
const SCHON = { title: 'Reflection in professional practice (on Schön’s reflection in action and on action)', url: 'https://europepmc.org/article/PMC/PMC13242358' };
const KENN = { title: 'Kennedy and Munk (2017), What makes a successful massage therapist, IJTMB', url: 'https://europepmc.org/article/PMC/PMC5495388' };
const SWOT = { title: 'Wikipedia, SWOT analysis', url: 'https://en.wikipedia.org/wiki/SWOT_analysis' };
const SMART = { title: 'Wikipedia, SMART criteria', url: 'https://en.wikipedia.org/wiki/SMART_criteria' };
const FHT = { title: 'Federation of Holistic Therapists, Insurance', url: 'https://www.fht.org.uk/insurance' };
const CNHC = { title: 'CNHC, Code of Conduct, Ethics and Performance', url: 'https://www.cnhc.org.uk/code-conduct-registrants' };

export const MODULE_43_LESSONS: Lesson[] = [
  {
    id: 'm43-l1-during',
    module: 43,
    code: '43.1',
    title: 'What can happen during a massage',
    minutes: 15,
    reviewed: true,
    sources: [CRUK, ANAPH, CDERM, FAINT, AE],
    sections: [
      {
        id: 'm43-l1-normal',
        heading: 'Normal and a bit embarrassing',
        paragraphs: [
          'A **contra-action** is an unwanted reaction during or after treatment. Most are small. If you mention them beforehand, nobody is embarrassed.',
          '**Falling asleep**: let them. Wake them gently at the end, and give them time, as they may be confused for a moment.',
          '**Tummy noises or wind**: normal when people relax. Say nothing.',
          '**Needing the toilet**: let them go, then restart with a few long glides.',
          '**Runny nose**: common face down. Have tissues in reach.',
          '**Sweating**: a little is fine, so offer a towel. A lot, or unusual for them, could be a fever. Stop and ask how they feel.',
          '**Tears**: some people feel tearful. Pause, keep quiet, offer a tissue and ask if they want to go on. You are not their counsellor.',
          '**An erection** can be a reflex. Cover, move to another area, and carry on calmly. If there is any sexual behaviour, end the session.',
        ],
        picture: 'A long train journey. People snore, sniffle and need the loo, and a good conductor takes no notice.',
        memoryAid: { title: 'Notice, be normal, move on', text: 'Your reaction sets theirs.' },
        onTheCouch: 'Practise saying “that’s completely normal” in a flat, friendly voice.',
        simpler: 'People may fall asleep, have wind or need the toilet. It is normal. Stay calm and carry on.',
      },
      {
        id: 'm43-l1-stop-now',
        heading: 'Signs to stop',
        paragraphs: [
          '**Skin reaction**: stop, wipe off the product, cool the skin with a damp cloth, and tell them what was in it.',
          '**Swelling of the face or tongue, or trouble breathing**: 999 straight away.',
          '**Faint or dizzy**: lay them flat with their legs up (on their side if pregnant), open a window, and give them time. If they do not come round within a minute, call 999.',
          '**Sharp pain, tingling or numbness**: stop, move off, and find out more before you go on.',
          '**A contraindication you missed**: stop, explain calmly, and point them to the right help.',
          'Write down what happened, when, and what you did.',
        ],
        picture: 'A referee’s whistle. One blast and the game stops, whatever the score.',
        memoryAid: { title: 'Skin, swelling, swoon, sharp', text: 'Four S’s that stop the session.' },
        onTheCouch: 'Check in at the start of each new area: “How’s the pressure for you?” gets more truth than “Is that OK?”',
        simpler: 'Stop if the skin reacts, the person feels faint, or there is sharp pain. If breathing is hard, ring 999.',
      },
    ],
    questions: [
      {
        id: 'm43-q1-1',
        prompt: 'A client falls asleep during the massage. What do you do?',
        options: ['Shake them awake at once', 'Let them sleep and wake them gently at the end', 'Use percussion to wake them', 'Leave the building'],
        answer: 1,
        explanation: 'Sleep is a sign they feel safe. They may be muddled when they wake, so give them a moment.',
      },
      {
        id: 'm43-q1-2',
        prompt: 'Red, itchy skin appears where you put the oil. First step?',
        options: ['Add more oil to soothe it', 'Rub it in faster', 'Wait until the session ends', 'Stop and wipe the oil off'],
        answer: 3,
        explanation: 'Taking away the cause comes first, then cool the area. Watch the face and breathing, in case it becomes serious.',
      },
      {
        id: 'm43-q1-3',
        prompt: 'Which question is likely to get the most honest answer about pressure?',
        options: ['How is the pressure for you?', 'The pressure’s fine, isn’t it?', 'You don’t want it lighter, do you?', 'Is that OK?'],
        answer: 0,
        explanation: 'It is open and does not hint at the answer you want. People tend to say yes to the others to be polite.',
      },
      {
        id: 'm43-q1-4',
        prompt: 'A client starts to cry quietly. What is best?',
        options: ['Ask them to tell you about their childhood', 'Carry on harder to release it', 'Pause, offer a tissue and ask if they would like to go on', 'Tell them to cheer up'],
        answer: 2,
        explanation: 'Give them space and a choice. Digging for reasons is a counsellor’s job, and you can suggest one if they want help.',
      },
    ],
  },
  {
    id: 'm43-l2-after',
    module: 43,
    code: '43.2',
    title: 'After the treatment, and the “healing crisis”',
    minutes: 20,
    reviewed: true,
    sources: [AE, CRUK, SPORT, WATER],
    sections: [
      {
        id: 'm43-l2-closing',
        heading: 'Ending well',
        paragraphs: [
          'Finish with slow, light strokes and rest your hands for a moment. Say quietly that you have finished.',
          'Tell them to roll on to their side and sit up slowly. Offer water. Leave the room while they dress.',
          'Wash your hands.',
          'Then talk: what you found, how it felt, and what to do at home. Say what you **noticed**: “your left calf felt firmer than the right”. Mention any lump or mark calmly, and suggest a GP if it needs one.',
          'Agree the next step, and book it if they want to.',
        ],
        picture: 'Landing a plane. The last five minutes shape how people remember the flight.',
        memoryAid: { title: 'Slow, sit, sip, speak, schedule', text: 'Five S’s to finish.' },
        onTheCouch: 'Leave five minutes in the hour for this. It is part of the treatment, not extra.',
        simpler: 'End gently. Help them sit up slowly. Give water. Tell them what you noticed and plan the next visit.',
      },
      {
        id: 'm43-l2-crisis',
        heading: '“Healing crisis”: what is really going on',
        paragraphs: [
          'Your workbook calls after-effects a **healing crisis** and says they are a good sign. Know the term for the exam. Do not use it with clients, because it can hide a real problem.',
          '**Common and mild**: tiredness, thirst, feeling light-headed or emotional, and sore muscles. Pink skin for a while is normal too. Your workbook says these should settle within about 24 hours. Soreness after deep work can last a bit longer.',
          '**Not normal**: pain that gets worse, big or unexplained bruises, numbness or weakness, a swollen calf, severe headache, fever, chest pain or breathlessness. These need medical help. They are not “toxins coming out”.',
          'Reviews find that harm from massage is rare but real, so take it seriously when a client says something is wrong. Give no more massage until it has been checked.',
        ],
        picture: 'A new pair of shoes. A little stiffness is normal. A bleeding heel is not “breaking them in”.',
        memoryAid: { title: 'Mild and fading, fine. Strong or growing, phone', text: 'The test for every after-effect.' },
        onTheCouch: 'Say “you may feel a bit sore or tired tomorrow. If anything gets worse or worries you, ring me, or 111”.',
        simpler: 'Feeling tired or a bit sore is common and goes away. Pain that gets worse is not a good sign. Get it checked.',
      },
    ],
    questions: [
      {
        id: 'm43-q2-1',
        prompt: 'Which after-effect needs medical advice?',
        options: ['Feeling sleepy that evening', 'A calf that is swollen and painful the next day', 'Slightly sore shoulders the next morning', 'Being thirsty'],
        answer: 1,
        explanation: 'A swollen painful calf could be a clot. The others are mild and fade by themselves.',
      },
      {
        id: 'm43-q2-2',
        prompt: 'A client rings to say that their pain is much worse two days later. What do you say?',
        options: ['Great, that’s a healing crisis', 'Come in and I’ll go deeper', 'Drink more water and ignore it', 'Please get it checked, and I won’t treat it until you have'],
        answer: 3,
        explanation: 'Growing pain is a warning, not proof of healing. Calling it a good sign could delay real care.',
      },
      {
        id: 'm43-q2-3',
        prompt: 'What does the workbook mean by healing crisis?',
        options: ['After-effects such as tiredness and aching that should soon settle', 'A medical emergency', 'An allergy to oil', 'A client who misses an appointment'],
        answer: 0,
        explanation: 'It is the old name for ordinary short-lived reactions. You may be asked for it in an exam, but plain words are clearer for clients.',
      },
      {
        id: 'm43-q2-4',
        prompt: 'Why should a client sit up slowly?',
        options: ['The oil needs to set', 'It makes the massage longer', 'They may feel light-headed', 'Their towel may be cold'],
        answer: 2,
        explanation: 'After lying still, standing up fast can cause dizziness and a fall.',
      },
    ],
  },
  {
    id: 'm43-l3-homecare',
    module: 43,
    code: '43.3',
    title: 'Aftercare and home care',
    minutes: 20,
    reviewed: true,
    sources: [WATER, STRETCH, EXER, STRESS, SPORT],
    sections: [
      {
        id: 'm43-l3-today',
        heading: 'Advice for today',
        paragraphs: [
          'Your workbook’s aftercare list: rest, drink water, eat lightly, no hard exercise for the rest of the day, and avoid alcohol, caffeine and smoking.',
          'The reasons are mostly comfort. Someone who feels sleepy should not lift heavy weights or drive until they are alert. A drink helps if they are thirsty. There is **no toxin to flush out**, so do not say so.',
          'The NHS suggests 6 to 8 cups or glasses of **fluid** a day, and says tea and coffee count too.',
          'Sports clients: ask when they next train or compete. Deep work the day before a race is a poor idea.',
        ],
        picture: 'Coming out of a warm bath. You move slowly and do not go straight for a sprint.',
        memoryAid: { title: 'Rest, water, wait', text: 'Rest today, drink if thirsty, wait to train hard.' },
        onTheCouch: 'Hand over a small printed card. People forget most of what they hear on a couch.',
        simpler: 'Take it easy today. Drink when thirsty. Leave hard exercise until tomorrow.',
      },
      {
        id: 'm43-l3-home',
        heading: 'Home care that people really do',
        paragraphs: [
          '**Aftercare** is for today. **Home care** is for the weeks between visits.',
          'Give one or two things, not ten. Make each one **specific**. “Drink more” fails. “Have a glass with each meal this week” works.',
          'Link it to the client’s day: “stand and roll your shoulders each time the kettle boils”.',
          'Ideas: a stretch, a walk, a change of desk height, a warm bath before bed, a breathing exercise, more regular sleep. For diet, medicine or low mood, point them to the right person.',
        ],
        picture: 'One sticky note on the fridge, not a manual in a drawer.',
        memoryAid: { title: 'One thing, one time, one week', text: 'What, when, how long.' },
        onTheCouch: 'End with “which of these could you see yourself doing?” They choose, so they are more likely to do it.',
        simpler: 'Give one small, clear job to do at home, at a set time. Too many jobs means none get done.',
      },
      {
        id: 'm43-l3-stretching',
        heading: 'Safe stretching to teach',
        paragraphs: [
          '**Warm up first**, with a walk or after exercise. **Move in slowly** as you breathe out. **Stop at a mild pull**, never pain. **Hold still**: the NHS routine holds for 15 to 20 seconds, and your workbook says 15 to 30. **Do not bounce.** Do both sides.',
          '**Active stretching**: the client does the work. **Passive stretching**: someone or something else does it, so they must say if it hurts.',
          'Stretching improves flexibility. Do not promise that it prevents injury.',
          'Show it, watch them do it, and correct it. Do not teach stretches for a fresh injury. Pregnant clients and people with a medical condition should ask a physio or health professional which ones suit them.',
        ],
        picture: 'Easing a drawer open. Slow and steady wins. If you yank it, it jams.',
        memoryAid: { title: 'Warm, slow, mild, still', text: 'Four words to say as you teach.' },
        onTheCouch: 'Stretch with them. Your own body is the best diagram.',
        simpler: 'Get warm first. Stretch slowly until you feel a gentle pull. Hold it still for 15 to 20 seconds. Do not bounce.',
      },
    ],
    questions: [
      {
        id: 'm43-q3-1',
        prompt: 'Which home care advice is most likely to be followed?',
        options: ['Drink more', 'Have a glass of water with each meal this week', 'Be healthier', 'Change your whole diet'],
        answer: 1,
        explanation: 'It says what, when and for how long. Vague advice is easy to agree with and easy to forget.',
      },
      {
        id: 'm43-q3-2',
        prompt: 'How long does the NHS after-exercise routine hold each stretch?',
        options: ['1 to 2 seconds', '5 minutes', 'Until it hurts', '15 to 20 seconds'],
        answer: 3,
        explanation: 'Fifteen to twenty seconds, held still. Pain means they have gone too far.',
      },
      {
        id: 'm43-q3-3',
        prompt: 'A client asks why they should drink water after a massage. What is the honest answer?',
        options: ['Have some if you are thirsty, it is just for comfort', 'To flush out the toxins I released', 'To wash lactic acid from your muscles', 'Without it the massage will not work'],
        answer: 0,
        explanation: 'Feeling thirsty is common, and drinking is sensible any day. The toxin and lactic acid stories are not supported.',
      },
      {
        id: 'm43-q3-4',
        prompt: 'What is passive stretching?',
        options: ['Bouncing at the end of a stretch', 'Stretching while asleep', 'Someone or something else moves the body into the stretch', 'Tensing a muscle without moving'],
        answer: 2,
        explanation: 'The client stays relaxed while you or a strap does the work, so they must speak up if it hurts. In active stretching they do it themselves.',
      },
    ],
  },
  {
    id: 'm43-l4-records',
    module: 43,
    code: '43.4',
    title: 'Writing and keeping records',
    minutes: 20,
    reviewed: true,
    sources: [CSP, BMA, GOVDP, SAR, CNHC],
    sections: [
      {
        id: 'm43-l4-write',
        heading: 'What to write',
        paragraphs: [
          'A good record lets another therapist understand what happened without asking you.',
          '**Consultation**: details, health, goals, signed consent. **Assessment**: what they said and what you found. Use **SOAP** if it helps: Subjective, Objective, Assessment, Plan. **Treatment**: date, areas, techniques, medium, pressure, how they responded, and any reaction. **Advice** given. **Plan** for next time. **Letters** and emails.',
          'A **body chart** is quick: mark the outline with symbols, and include a key.',
          'Write it the same day. Your workbook says within 24 hours.',
          'Stick to facts: “tender 6 out of 10 at the left shoulder blade” and not “moans a lot”. The client has a right to read it.',
        ],
        picture: 'A message to a stranger who will take over your shift tonight.',
        memoryAid: { title: 'If it isn’t written, it didn’t happen', text: 'What a complaint or a court will assume.' },
        onTheCouch: 'Write up the last massage you gave in five lines, one for each heading.',
        simpler: 'Write what they said, what you found, what you did and what you advised. Do it on the same day. Be kind and factual.',
      },
      {
        id: 'm43-l4-correct',
        heading: 'Fixing mistakes and storing',
        paragraphs: [
          '**On paper**: black ink, readable, signed or initialled, and dated. If you make a mistake, put **one line through it** so it can still be read, then date and sign the change. No correction fluid. Never change a record later to make yourself look better.',
          '**On a computer**: password, backups, and a system that shows changes.',
          '**Storage**: locked cabinet or protected device. Not in the car, and not on a shared family laptop.',
          '**Sharing**: only with consent, only what is needed, and by a safe route.',
          '**How long**: your workbook says **eight years** for adults and until the **25th birthday** for children. That matches NHS-style guidance, which says the 26th birthday if they were 17 when treatment ended. Check what your insurer asks for.',
          '**Then**: shred paper, and delete files properly.',
        ],
        picture: 'A ship’s log. Written in ink, never torn out, and locked away.',
        memoryAid: { title: 'Eight for adults, 25 for kids', text: 'Years for one, birthday for the other.' },
        onTheCouch: 'Set a yearly date to destroy records that have passed their time.',
        simpler: 'Cross out mistakes with one line and sign it. Lock records away. Keep them eight years for adults, and until 25 for children.',
      },
      {
        id: 'm43-l4-asked',
        heading: 'When a client asks to see them',
        paragraphs: [
          'Clients can ask for a copy of what you hold about them. They do not need to say why, and it is usually **free**.',
          'You must reply as soon as you can, and within **one month** at most. If it is a complicated request you may take up to two more months, but you must tell them why within the first month.',
          'Give a **copy** and keep the original. Check who is asking before you send anything.',
        ],
        picture: 'A library that lends photocopies and never the only book.',
        memoryAid: { title: 'One month, one copy, no fee', text: 'The three facts to know.' },
        onTheCouch: 'Read your last three records as if you were the client. Would anything embarrass you?',
        simpler: 'People can see their records. Give them a copy, usually free, within a month.',
      },
    ],
    questions: [
      {
        id: 'm43-q4-1',
        prompt: 'You wrote the wrong leg on a paper record. How do you fix it?',
        options: ['Cover it with correction fluid', 'One line through it, write the correction, date and sign it', 'Tear out the page', 'Leave it, as you will remember'],
        answer: 1,
        explanation: 'The first entry must stay readable, so nobody can say you hid something. Fluid or a missing page looks suspicious.',
      },
      {
        id: 'm43-q4-2',
        prompt: 'How long does the workbook say to keep an adult’s records?',
        options: ['1 year', '3 months', 'For ever', '8 years'],
        answer: 3,
        explanation: 'Eight years is also the figure in NHS-style guidance. Keeping data for ever goes against data protection, which says no longer than needed.',
      },
      {
        id: 'm43-q4-3',
        prompt: 'A client asks for a copy of their notes. What applies?',
        options: ['Give a copy within one month, usually free', 'Refuse, because they are yours', 'Charge what you like', 'Hand over the originals'],
        answer: 0,
        explanation: 'People have a right to their own data. You keep the originals because you may need them later.',
      },
      {
        id: 'm43-q4-4',
        prompt: 'Which note belongs in a client’s record?',
        options: ['Client is a bit of a moaner', 'Probably making it up', 'Tender 6 out of 10 at the left shoulder blade, eased to 3 after treatment', 'Nice chat about holidays, nothing else'],
        answer: 2,
        explanation: 'It is factual, and it measures change. Opinions about someone’s character are unprofessional, and they may read them.',
      },
    ],
  },
  {
    id: 'm43-l5-reflect',
    module: 43,
    code: '43.5',
    title: 'Reflective practice: learning from every client',
    minutes: 20,
    reviewed: true,
    sources: [SCHON, CAM, GIBBS, WHAT, KENN],
    sections: [
      {
        id: 'm43-l5-why-when',
        heading: 'What it is and when to do it',
        paragraphs: [
          '**Reflective practice** means thinking about what you did so that you do it better next time. You decide what to keep and what to change.',
          '**Schön** described two kinds. **Reflection in action** happens while you work: “she’s tensing up, so I’ll ease off”. **Reflection on action** happens afterwards: “why did she tense up, and what will I try next week?”',
          'Do it soon after the event, while you remember it. Look at what went well too, not only at mistakes.',
        ],
        picture: 'A footballer who adjusts in the match, then watches the replay on Monday.',
        memoryAid: { title: 'IN the moment, ON the bus home', text: 'In action, on action.' },
        onTheCouch: 'After each practice client, write three lines: what went well, what did not, what next.',
        simpler: 'Think while you work and after you work. Ask yourself what went well and what to change.',
      },
      {
        id: 'm43-l5-models',
        heading: 'Four models to know',
        paragraphs: [
          '**Kolb** (1984): a circle. **Do** something, **review** it, **learn** from it, **apply** it, and round again.',
          '**Gibbs** (1988): six steps. **Description, Feelings, Evaluation, Analysis, Conclusion, Action plan.** Good for written coursework.',
          '**What? So what? Now what?** Three questions, linked with Borton, **Driscoll** and **Rolfe**. What happened? Why does it matter? What will I do?',
          '**Dewey** came earlier, and saw reflection as careful, active thinking about experience.',
          '**Example with three questions.** What: the client said the pressure hurt. So what: I had not agreed a scale, so she put up with it. Now what: I will agree a 1 to 10 scale before I start.',
        ],
        picture: 'A roundabout (Kolb), a six-step staircase (Gibbs), and three stepping stones (What, So what, Now what).',
        memoryAid: { title: 'Do Fish Ever Actually Catch Ants?', text: 'Description, Feelings, Evaluation, Analysis, Conclusion, Action plan.' },
        onTheCouch: 'Use the three questions for daily notes, and Gibbs for case studies.',
        simpler: 'There are different ways to reflect. The easiest is three questions: what happened, why it matters, and what you will do next.',
      },
      {
        id: 'm43-l5-tools',
        heading: 'Ways to do it',
        paragraphs: [
          '**Journal**: a few lines a day, with no client names. **Treatment log**: a reflection line on each record.',
          '**Video**: film ten minutes of your technique, with the client’s written consent, and look for one thing to improve. Delete it afterwards.',
          '**Peer swap**: massage each other and give honest feedback. **Mentor**: someone further on who will watch you work.',
          '**Client feedback**: ask one real question, such as “what could I have done better?”',
        ],
        picture: 'Mirrors at different angles in a changing room. Each one shows a bit you could not see.',
        memoryAid: { title: 'Write it, film it, swap it, ask it', text: 'Four mirrors.' },
        onTheCouch: 'Pick one of the four for your next practice session. One is enough.',
        simpler: 'Keep a diary, film yourself, swap massages with a friend, or ask clients. Then change one thing.',
      },
    ],
    questions: [
      {
        id: 'm43-q5-1',
        prompt: 'You notice a client tensing and you ease your pressure. Which kind of reflection is this?',
        options: ['Reflection on action', 'Reflection in action', 'A SWOT analysis', 'An action plan'],
        answer: 1,
        explanation: 'You are thinking and changing while you work. Looking back later that evening would be reflection on action.',
      },
      {
        id: 'm43-q5-2',
        prompt: 'What comes first in Gibbs’ cycle?',
        options: ['Action plan', 'Analysis', 'Feelings', 'Description'],
        answer: 3,
        explanation: 'You say what happened before you explore how it felt. The action plan comes last.',
      },
      {
        id: 'm43-q5-3',
        prompt: 'Which model uses “What? So what? Now what?”',
        options: ['Driscoll', 'Kolb', 'Gibbs', 'Mezger'],
        answer: 0,
        explanation: 'Driscoll built on Borton’s questions, and Rolfe used the same three. Kolb has a four-part circle, Gibbs has six steps, and Mezger named massage strokes.',
      },
      {
        id: 'm43-q5-4',
        prompt: 'You want to film yourself working. What do you need first?',
        options: ['A professional camera', 'Nothing, if it is on your own phone', 'The client’s consent, knowing what the film is for', 'The client to be asleep'],
        answer: 2,
        explanation: 'A film of someone on your couch is very private. They must know why you want it, how you will keep it, and when you will delete it.',
      },
    ],
  },
  {
    id: 'm43-l6-grow',
    module: 43,
    code: '43.6',
    title: 'Goals, CPD and your career',
    minutes: 15,
    reviewed: true,
    sources: [KENN, SWOT, SMART, FHT, CNHC],
    sections: [
      {
        id: 'm43-l6-goals',
        heading: 'Setting goals',
        paragraphs: [
          'Have a **short-term** goal (this month), a **medium-term** goal (this year) and a **long-term** goal (three to five years).',
          'Make each one **SMART**: Specific, Measurable, Achievable, Relevant, Time-bound. “Get better at legs” becomes “do ten practice leg massages by 31 March and get written feedback on five”.',
          'Use **SWOT** to see where you stand. **Strengths** and **Weaknesses** are about you. **Opportunities** and **Threats** come from outside.',
          'For example: strength, good listener. Weakness, slow draping. Opportunity, a running club nearby. Threat, three other therapists in town.',
        ],
        picture: 'A sat nav. It needs to know where you are (SWOT) and where you are going (SMART).',
        memoryAid: { title: 'S and W inside, O and T outside', text: 'You look in the mirror, then out of the window.' },
        onTheCouch: 'Fill in a four-box SWOT about yourself tonight. Two points in each box will do.',
        simpler: 'Set small, clear goals with a date. Write down what you are good at, what you are not, and what is happening around you.',
      },
      {
        id: 'm43-l6-cpd',
        heading: 'CPD: never stop learning',
        paragraphs: [
          '**CPD** means **continuing professional development**: the learning you do after you qualify. Professional bodies usually ask for it when you renew, and insurers may too.',
          'It can be a course, reading, watching a colleague, first aid, or a new technique. Business skills count, such as bookkeeping and marketing.',
          'Keep a **CPD plan** (what I will learn, why, by when) and a **CPD log** (date, hours, what I learned, how it changed my work, certificate).',
          'Look after your **personal development** too, such as confidence, time management and rest.',
          'A study of experienced therapists put “seek valuable learning” beside good client relationships, business sense and a strong network.',
        ],
        picture: 'Sharpening a kitchen knife. A little and often keeps it safe and useful.',
        memoryAid: { title: 'Plan it, do it, log it, use it', text: 'CPD that is not used is just a certificate.' },
        onTheCouch: 'Log this lesson: today’s date, 15 minutes, and one thing you will do differently.',
        simpler: 'Keep learning after you qualify. Plan it, write it down, and use it with your clients.',
      },
    ],
    questions: [
      {
        id: 'm43-q6-1',
        prompt: 'Which goal is SMART?',
        options: ['Get better at massage', 'Complete ten practice leg massages by 31 March and get feedback on five', 'Be the best therapist ever', 'Do more legs soon'],
        answer: 1,
        explanation: 'It has a number, a date and a way to check it. The others sound good, but you could never tell when you had done them.',
      },
      {
        id: 'm43-q6-2',
        prompt: 'In SWOT, a new gym opening next door is what?',
        options: ['A strength', 'A weakness', 'A goal', 'An opportunity'],
        answer: 3,
        explanation: 'It comes from outside you and could bring clients, so it is an opportunity. Strengths and weaknesses are about you or your business.',
      },
      {
        id: 'm43-q6-3',
        prompt: 'What does CPD stand for?',
        options: ['Continuing professional development', 'Client personal data', 'Certified physical doctor', 'Consent, privacy, dignity'],
        answer: 0,
        explanation: 'It is the learning you keep doing after you qualify. Client data is important too, but that is data protection.',
      },
      {
        id: 'm43-q6-4',
        prompt: 'What makes a CPD log more than a list of courses?',
        options: ['Adding more certificates', 'Writing it in black ink', 'Noting what you learned and how it changed your work', 'Showing it to every client'],
        answer: 2,
        explanation: 'The value is in the change. Professional bodies may ask to see that you learned something, as well as proof that you attended.',
      },
    ],
  },
];
