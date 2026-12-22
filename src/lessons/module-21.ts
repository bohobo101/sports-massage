import type { Lesson } from './types';

/**
 * Module 21: Case studies and professional practice. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 * Memory aids are tied to the topic (B3x's rule, 9 Dec 2026).
 */
const CONSENT = { title: 'NHS, Consent to treatment', url: 'https://www.nhs.uk/conditions/consent-to-treatment/' };
const SPECIAL = { title: 'Sprintlaw, Special category data under UK GDPR explained', url: 'https://www.sprintlaw.co.uk/articles/special-category-data-under-uk-gdpr-explained' };
const CONTRA = { title: 'Open Exam Prep (MBLEx), Contraindications and medications', url: 'https://open-exam-prep.com/exams/mblex/pathology-contraindications/contraindications-medications' };
const DVT = { title: 'NHS, Deep vein thrombosis (DVT)', url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/' };
const CNHC = { title: 'CNHC, Code of Conduct, Ethics and Performance', url: 'https://www.cnhc.org.uk/code-conduct-registrants' };
const HEALING = { title: 'Physiopedia, Soft Tissue Healing', url: 'https://www.physio-pedia.com/Soft_Tissue_Healing' };

export const MODULE_21_LESSONS: Lesson[] = [
  {
    id: 'm21-l1-consent',
    module: 21,
    code: '21.1',
    title: 'Consent and client records',
    minutes: 15,
    reviewed: true,
    sources: [CONSENT, SPECIAL],
    sections: [
      {
        id: 'm21-l1-valid',
        heading: 'What makes consent valid',
        paragraphs: [
          'Before you treat anyone, you need their **consent**. The NHS sets out three things that make consent valid.',
          '**Voluntary**: the decision is the client’s own, without pressure from you, friends or family. **Informed**: they know what the treatment involves, including its benefits and risks. **Capacity**: they can understand the information and use it to make a decision.',
          'An adult with capacity can refuse treatment, and that decision must be respected.',
        ],
        picture: 'A three-legged stool labelled Voluntary, Informed and Capacity. Take away any leg and the stool, and your consent, falls over.',
        memoryAid: { title: 'The VIC stool', text: 'Voluntary, Informed, Capacity. All three legs, or the consent falls over.' },
        onTheCouch: 'Explain what you plan to do and why, mention any likely after-effects, and ask “Is that OK?” before you start. Check in again before working on a new area, and stop if they ask you to.',
        simpler: 'Consent is valid when it is voluntary (their choice), informed (they know what’s involved, including risks) and they have capacity (they can understand and decide).',
      },
      {
        id: 'm21-l1-records',
        heading: 'Looking after client records',
        paragraphs: [
          'Your consultation and **SOAP** notes contain information about clients’ health.',
          'Under **UK GDPR**, health data is “**special category**” data, which needs extra protection. It covers more than diagnoses: anything that reveals something about a person’s health counts.',
          'So keep notes secure, only collect what you need, and be clear with clients about how their information is used.',
        ],
        picture: 'A locked filing cabinet with a gold “special category” sticker on the drawer holding client notes.',
        memoryAid: { title: 'Health notes get the gold lock', text: 'Health data is special category data. It gets the extra-strong lock: keep it secure, keep only what you need, and tell clients how it’s used.' },
        onTheCouch: 'Don’t leave client forms on the reception desk or chat about a client’s injury with another client. Store notes securely, on paper or digitally.',
        simpler: 'Client health notes are special category data under UK GDPR. Keep them secure and collect only what you need.',
      },
    ],
    questions: [
      {
        id: 'm21-q1-1',
        prompt: 'Which three things make consent valid, according to the NHS?',
        options: ['Signed, dated, witnessed', 'Voluntary, informed, capacity', 'Verbal, written, recorded', 'Quick, simple, free'],
        answer: 1,
        explanation: 'The VIC stool: voluntary, informed, capacity. Signing and dating may record consent, but they don’t make it valid on their own. The other options aren’t the NHS criteria.',
      },
      {
        id: 'm21-q1-2',
        prompt: 'A client’s partner insists they have a massage, but the client seems reluctant. Which part of consent is at risk?',
        options: ['Informed', 'Voluntary', 'Capacity', 'None'],
        answer: 1,
        explanation: 'Voluntary: the decision must be free of pressure from friends or family. They may well be informed and have capacity, but pressure knocks out the voluntary leg.',
      },
      {
        id: 'm21-q1-3',
        prompt: 'Under UK GDPR, what kind of data are client health notes?',
        options: ['Ordinary data', 'Special category data', 'Public data', 'Not data at all'],
        answer: 1,
        explanation: 'Health data is special category data and needs extra protection. It isn’t ordinary or public, and notes about people certainly count as data.',
      },
      {
        id: 'm21-q1-4',
        prompt: 'An adult with capacity says “stop” halfway through a massage. What should you do?',
        options: ['Finish the area quickly first', 'Stop and respect their decision', 'Persuade them to carry on', 'Carry on more gently'],
        answer: 1,
        explanation: 'Stop: an adult with capacity can refuse, and consent can be withdrawn. Finishing, persuading or carrying on more gently all ignore what they said.',
      },
    ],
  },
  {
    id: 'm21-l2-contraindications',
    module: 21,
    code: '21.2',
    title: 'Contraindications: when not to massage',
    minutes: 15,
    reviewed: true,
    sources: [CONTRA, DVT],
    sections: [
      {
        id: 'm21-l2-types',
        heading: 'Total, local and “take care”',
        paragraphs: [
          'A **contraindication** is a reason not to treat, or not to treat in a certain way.',
          '**Total (absolute) contraindications** mean no massage at all. Fever and acute systemic infection are common examples, because massage can spread infection and worsen symptoms. A suspected **DVT** is another, because working the tissue could dislodge the clot.',
          '**Local contraindications** mean avoid that area but you may treat elsewhere: open wounds, burns, contagious skin conditions, and the site of a fresh injury. **Relative contraindications** mean you may treat, but modify what you do.',
          'Different sources sort some conditions into different groups. When you’re unsure, don’t treat and refer.',
        ],
        picture: 'Three traffic lights. Red over the whole couch (total: no massage). Red over one patch of skin and green everywhere else (local). Amber flashing (relative: go carefully and adapt).',
        memoryAid: { title: 'Red couch, red patch, amber', text: 'Total: red couch, no massage. Local: red patch, avoid that area. Relative: amber, adapt your treatment. Unsure? Stop and refer.' },
        onTheCouch: 'A client arrives with a temperature and says they’ve got flu: reschedule. A client with a graze on their shin: avoid the graze and treat the rest.',
        simpler: 'Total contraindications (like fever or suspected DVT) mean no massage. Local ones (like an open wound) mean avoid that area. Relative ones mean adapt. If unsure, don’t treat.',
      },
      {
        id: 'm21-l2-dvt',
        heading: 'Why DVT tops the list',
        paragraphs: [
          'You met DVT in Module 18: throbbing pain, swelling and warm skin, usually in one calf or thigh.',
          'The NHS warns that a clot can travel to the lungs (a **pulmonary embolism**), which is very serious. That is why a suspected DVT is a total contraindication for massage, and why you refer rather than treat.',
          'If a client has a hot, swollen, painful calf, especially after a long journey, surgery or time immobile, don’t massage it. Advise them to get urgent medical advice.',
        ],
        picture: 'A clot in a leg vein like a cork in a pipe, with a sign saying “don’t shake the pipe”.',
        memoryAid: { title: 'Don’t shake the pipe', text: 'A suspected clot is a cork in the pipe. Massage could shake it loose. Hands off, and refer urgently.' },
        onTheCouch: 'Ask about recent surgery, long journeys and leg swelling on your consultation form. If the answers worry you, refer before any leg work.',
        simpler: 'A DVT clot can travel to the lungs, which is very serious. Never massage a suspected DVT: refer for urgent medical advice.',
      },
    ],
    questions: [
      {
        id: 'm21-q2-1',
        prompt: 'Which is a total (absolute) contraindication?',
        options: ['A small graze on the shin', 'Fever with an acute infection', 'Tight hamstrings', 'An old, healed scar'],
        answer: 1,
        explanation: 'Fever and acute infection: red couch, no massage. A graze is a local contraindication (avoid that patch). Tight hamstrings are a reason to massage, and an old healed scar isn’t a contraindication.',
      },
      {
        id: 'm21-q2-2',
        prompt: 'What does a local contraindication mean?',
        options: ['No massage at all', 'Avoid the affected area, but you may treat elsewhere', 'Massage harder there', 'Only massage that area'],
        answer: 1,
        explanation: 'Red patch: avoid that area, treat the rest. “No massage at all” is a total contraindication, and massaging harder or only there gets it backwards.',
      },
      {
        id: 'm21-q2-3',
        prompt: 'Why is a suspected DVT a total contraindication?',
        options: ['It makes the skin ticklish', 'Massage could dislodge the clot, which could travel to the lungs', 'It is contagious', 'It only affects the arms'],
        answer: 1,
        explanation: 'Don’t shake the pipe: a dislodged clot could become a pulmonary embolism. DVT isn’t contagious or ticklish, and it usually affects the leg.',
      },
      {
        id: 'm21-q2-4',
        prompt: 'You’re unsure whether a condition is safe to massage. What should you do?',
        options: ['Massage lightly and see', 'Don’t treat, and refer', 'Ask another client', 'Search online during the session and carry on'],
        answer: 1,
        explanation: 'Unsure? Stop and refer. “Lightly and see” still takes a risk, asking another client breaks confidentiality, and a quick search mid-session isn’t a safe basis for treatment.',
      },
    ],
  },
  {
    id: 'm21-l3-professional',
    module: 21,
    code: '21.3',
    title: 'Professional practice and a case to put it all together',
    minutes: 20,
    reviewed: true,
    sources: [CNHC, HEALING],
    sections: [
      {
        id: 'm21-l3-code',
        heading: 'Codes of conduct and your scope',
        paragraphs: [
          'In the UK, the **Complementary and Natural Healthcare Council** (**CNHC**) is the voluntary regulator for many complementary therapies. Practitioners who join its register must agree to follow its **Code of Conduct**, Ethics and Performance.',
          'The code covers respecting clients’ dignity, individuality and privacy, keeping information confidential, and getting consent before sharing it. It is also the benchmark used if someone complains.',
          'Part of being professional is knowing your **scope**: the limits of what you are trained to do. Sports massage therapists don’t diagnose medical conditions. When something is outside your scope, refer.',
        ],
        picture: 'A sports massage therapist with a big map of their “scope”, and a signpost at the edge pointing to “GP”, “physio” and “A&E”.',
        memoryAid: { title: 'Know your map, use the signposts', text: 'Stay inside your scope. At the edge of your map, follow the signposts: GP, physio or A&E.' },
        onTheCouch: 'If a client asks “Is it a torn cartilage?”, you can explain what you found and suggest they see a physio or GP for a diagnosis, instead of guessing.',
        simpler: 'Follow a professional code (such as the CNHC’s), keep client information private, and refer anything outside your training.',
      },
      {
        id: 'm21-l3-case',
        heading: 'A case to put it all together',
        paragraphs: [
          'Sam, 28, plays Sunday football. Four days ago they felt a sharp pain in the back of the right thigh while sprinting. It’s bruised and tender, and they can walk, but it hurts to lengthen the stride. No numbness, no fever, and the calf isn’t swollen.',
          'Assessment (Modules 17 and 18): Sam’s story shows no red flags and no signs of DVT, so get consent, then test. A sudden pain while sprinting fits a **hamstring strain**. No gap is felt, so it doesn’t look like a grade 3.',
          'Plan (Modules 16 and 20): at four days, Sam is between the inflammation peak and early proliferation, so no deep work on the injury. Agree the plan with Sam, work on other areas, educate about **PEACE** and **LOVE**, set a **SMART** goal with Sam, and refer to a physio for loading exercises. Review next week.',
        ],
        picture: 'Sam on the couch, with little sticky notes from every module stuck to their leg: “strain?”, “red flags clear”, “day 4: wet concrete”, “SMART goal”, “consent ✓”.',
        memoryAid: { title: 'Count it on one hand', text: 'Every case, one finger at a time. Thumb: hear the story and check red flags. Index: get consent, then test. Middle: work out the healing stage. Ring: agree the plan. Little finger: treat and review.' },
        onTheCouch: 'This is what a real session looks like. Each module gives you one piece, and the case is where they come together.',
        simpler: 'Sam strained a hamstring four days ago. No red flags. It’s too early for deep work there, so treat around it, educate, set a goal with Sam and refer for exercises.',
      },
    ],
    questions: [
      {
        id: 'm21-q3-1',
        prompt: 'What is the CNHC?',
        options: ['A compulsory licence for all massage', 'The UK voluntary regulator for many complementary therapies', 'An NHS hospital', 'A massage technique'],
        answer: 1,
        explanation: 'A voluntary regulator: registration is a choice, but registrants must follow its code. It isn’t a compulsory licence, a hospital or a technique.',
      },
      {
        id: 'm21-q3-2',
        prompt: 'A client asks you to diagnose their knee problem. What is the professional response?',
        options: ['Guess the most likely diagnosis', 'Explain what you found and refer for a diagnosis', 'Tell them it’s nothing', 'Refuse to discuss it'],
        answer: 1,
        explanation: 'Stay within your scope: share your findings and use the signposts. Guessing or dismissing it goes beyond your training, and refusing to discuss it leaves the client without help.',
      },
      {
        id: 'm21-q3-3',
        prompt: 'In Sam’s case, why is there no deep work on the hamstring?',
        options: ['Hamstrings never need massage', 'At four days the injury is still early in healing', 'Sam is too young', 'Because it’s a Sunday'],
        answer: 1,
        explanation: 'Wet concrete, keep off: day four is close to the inflammation peak and early proliferation. Hamstrings do benefit from massage later, and age or the day of the week aren’t the reason.',
      },
      {
        id: 'm21-q3-4',
        prompt: 'What is the right order for working through any case?',
        options: ['Plan, consent, story and red flags, test, healing stage', 'Story and red flags, consent, test, healing stage, plan', 'Story, test, red flags, healing stage, plan, consent', 'Test, story, consent, plan, red flags'],
        answer: 1,
        explanation: 'Story and red flags, consent, test, healing stage, plan. The other orders test or plan before checking red flags and getting consent, which isn’t safe.',
      },
    ],
  },
];
