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

const SHOULDER_PRO = { title: 'Patient.info (for professionals), Shoulder pain', url: 'https://patient.info/doctor/shoulder-pain-pro' };
const RCRSP = { title: 'Physiotutors, Rotator cuff related shoulder pain', url: 'https://www.physiotutors.com/lectures/rotator-cuff-related-shoulder-pain' };
const ICO = { title: 'Information Commissioner’s Office (ICO), What is special category data?', url: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/special-category-data/what-is-special-category-data/' };
const CNHC_CODE = { title: 'CNHC, Code of Conduct, Ethics and Performance (full code, PDF)', url: 'https://www.cnhc.org.uk/assets/code-of-conduct-ethics-and-performance' };
const MUSCLE_HEALING = { title: 'Treatment of Skeletal Muscle Injury: A Review (2012), ISRN Orthopedics', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4063193/' };
const RCRSP_REVIEW = { title: 'Exercise interventions for rotator cuff-related shoulder pain: systematic review (2026), BMC Musculoskeletal Disorders', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13471655/' };

export const MODULE_21_LESSONS: Lesson[] = [
  {
    id: 'm21-l1-consent',
    module: 21,
    code: '21.1',
    title: 'Consent and client records',
    minutes: 15,
    reviewed: true,
    sources: [CONSENT, SPECIAL, ICO],
    sections: [
      {
        id: 'm21-l1-valid',
        heading: 'What makes consent valid',
        paragraphs: [
          'Before you treat anyone, you need their **consent**. The NHS sets out three things that make consent valid.',
          '**Voluntary**: the decision is the client’s own, without pressure from you, friends or family. **Informed**: they know what the treatment involves, including its benefits and risks, and whether there are other options. **Capacity**: they can understand the information and use it to make a decision.',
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
    sources: [CNHC, CNHC_CODE, HEALING, MUSCLE_HEALING],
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
  {
    id: 'm21-l4-more-cases',
    module: 21,
    code: '21.4',
    title: 'Two more cases: a calf and a shoulder',
    minutes: 15,
    reviewed: true,
    sources: [DVT, SHOULDER_PRO, RCRSP, RCRSP_REVIEW],
    sections: [
      {
        id: 'm21-l4-calf',
        heading: 'Case: a sore calf after a long flight',
        paragraphs: [
          'Jo, 45, is a keen runner. Three days ago they got back from a 9-hour flight. Now their left calf aches and throbs, it looks a bit swollen and darker than the right, and it feels warm. Jo thinks it’s a cramp and asks you to “rub it out”.',
          'Story first (Module 18). Ask about the flight, surgery, medicines and breathing. Jo takes the combined contraceptive pill. The NHS lists journeys over 4 hours by plane, car or train, and the combined pill, as things that raise the risk of a **DVT**.',
          'Compare it with what you know. DOMS follows hard or unfamiliar training, especially downhill running (Module 17), and Jo hasn’t run since before the trip. Jo’s pain is in one leg, with swelling, warmth and darker skin, which are the NHS’s DVT signs.',
          'Plan: no massage on that leg (Module 21.2). Explain calmly why, and advise Jo to ask for an urgent GP appointment or call 111. If Jo becomes short of breath or has chest pain, that’s 999, because the clot may have reached the lungs. Write down what you saw and what you advised.',
        ],
        picture: 'Jo’s suitcase still by the door with a luggage tag that says “9 hours”, and one red, puffy, glowing calf next to a normal one.',
        memoryAid: { title: 'Long trip, one hot calf, hands off', text: 'One hot calf after a long trip is a stop sign, not a knot. Ring 111, and 999 if breathing goes wrong.' },
        onTheCouch: 'Even when a client is sure it’s a cramp, you can say: “I’m not going to work on this leg today, because these signs need checking by a doctor first. I’d rather be safe and see you once you’ve been checked.”',
        simpler: 'One swollen, warm, throbbing calf after a long flight could be a clot. Don’t massage it. Send the client to an urgent GP appointment or 111, and 999 if they’re breathless or have chest pain.',
      },
      {
        id: 'm21-l4-shoulder',
        heading: 'Case: a swimmer’s shoulder',
        paragraphs: [
          'Priya, 34, swims with a club four times a week. Over two months a pain has crept into the outside of her right shoulder. It hurts as she lifts her arm out to the side, partway up, and when she reaches overhead. There was no fall or injury.',
          'Red flags first. The shoulder isn’t hot or swollen, Priya has no fever, no night sweats or weight loss, and no chest pain or breathlessness. She can still lift her arm. Shoulder pain can come from the heart or neck, so these questions matter.',
          'What fits? Pain that builds slowly in an overhead athlete, with a **painful arc** partway up the side lift, makes a **rotator cuff** problem more likely (Module 12). Today this is often called **rotator cuff related shoulder pain**. Evidence that the tendon is being “pinched” is lacking, so don’t promise to free a trapped tendon.',
          'Plan: the main treatment is exercise, so refer Priya to a physio for strengthening of the rotator cuff and the muscles around the shoulder blade. Massage can support that plan, for example on the upper back and shoulder muscles, within what’s comfortable. Agree a SMART goal, such as swimming her usual sets without pain.',
        ],
        picture: 'A rainbow drawn in the air as Priya lifts her arm out to the side, with a little cartoon “ouch” cloud sitting in the middle of the rainbow.',
        memoryAid: { title: 'Arc means cuff; fever, fall or chest means refer', text: 'A painful arc points to the rotator cuff. A hot shoulder with fever, a fall followed by weakness, or chest pain means refer, not treat.' },
        onTheCouch: 'If a client with shoulder pain suddenly can’t lift their arm after a fall, or the joint is red, hot and they feel unwell, stop and send them for medical help the same day.',
        simpler: 'Slow-building shoulder pain in a swimmer, which hurts partway up a side lift, suggests a rotator cuff problem. Check for red flags, refer to a physio for strengthening, and use massage to support the plan.',
      },
    ],
    questions: [
      {
        id: 'm21-q4-1',
        prompt: 'Jo has one warm, swollen, throbbing calf three days after a 9-hour flight. What do you do?',
        options: ['Don’t massage the leg, and advise an urgent GP appointment or 111', 'Massage gently to ease the cramp', 'Use deep friction to break up the knot', 'Wait and see how it feels next week'],
        answer: 0,
        explanation: 'Long trip, one hot calf, hands off: these are DVT signs, so refer urgently and don’t treat. Gentle massage or friction could be dangerous, and waiting a week delays care.',
      },
      {
        id: 'm21-q4-2',
        prompt: 'When should Jo call 999 rather than 111?',
        options: ['If they need a sick note', 'If they become short of breath or have chest pain', 'If the calf is still sore tomorrow', 'If their legs ache after a hard downhill run'],
        answer: 1,
        explanation: 'The NHS says call 999 for DVT symptoms with breathlessness or chest pain, as the clot may have reached the lungs. A sore calf alone is an urgent GP or 111 matter, legs aching after a hard downhill run fits DOMS, and a sick note isn’t an emergency.',
      },
      {
        id: 'm21-q4-3',
        prompt: 'Priya has slow-building shoulder pain that hurts partway up a side lift. What fits best?',
        options: ['A DVT in the arm', 'Concussion', 'Rotator cuff related shoulder pain', 'Achilles tendinopathy'],
        answer: 2,
        explanation: 'A painful arc in an overhead athlete points to the rotator cuff. Achilles tendinopathy is at the ankle, a DVT causes throbbing pain and swelling, not a painful arc, and concussion is a head injury.',
      },
      {
        id: 'm21-q4-4',
        prompt: 'What is the main treatment for rotator cuff related shoulder pain?',
        options: ['Deep friction on its own', 'Complete rest in a sling for months', 'Massage to free the “trapped” tendon', 'Strengthening exercise, often with a physio'],
        answer: 3,
        explanation: 'Exercise is the main treatment, and massage can support it. Friction hasn’t been shown to work on its own (Module 19), months of rest isn’t the plan, and evidence that the tendon is trapped is lacking.',
      },
    ],
  },
];
