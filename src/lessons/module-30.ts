import type { Lesson } from './types';

/**
 * Module 30: Working as a massage therapist (practice, not anatomy).
 * Written for massage students from the Level 3 workbook. Facts checked by Claude against the sources below on 30 Dec 2026.
 * Points that have no public source checked yet are marked reviewed: false, and the PR says which ones.
 */
const COSHH_REG7 = { title: 'Legislation.gov.uk, COSHH 2002, regulation 7 (prevent or control exposure)', url: 'https://www.legislation.gov.uk/uksi/2002/2677/regulation/7' };
const MHOR_REG4 = { title: 'Legislation.gov.uk, Manual Handling Operations Regulations 1992, regulation 4', url: 'https://www.legislation.gov.uk/uksi/1992/2793/regulation/4' };
const HSE_INDG143 = { title: 'HSE, Manual handling at work: a brief guide (INDG143)', url: 'https://www.hse.gov.uk/pubns/indg143.htm' };
const HSE_COSHH = { title: 'HSE, COSHH basics', url: 'https://www.hse.gov.uk/coshh/basics/index.htm' };
const NIPCM_HANDWASH = { title: 'NHS Scotland National Infection Prevention and Control Manual, Appendix 1: how to hand wash', url: 'https://www.nipcm.hps.scot.nhs.uk/appendices/appendix-1-how-to-hand-wash/' };
const GREENWICH_LICENCE = { title: 'Royal Borough of Greenwich, Special Treatment Licence Terms and Conditions 2023', url: 'https://www.royalgreenwich.gov.uk/download/downloads/id/2770/sc1_massage_and_reflexology_licence_terms_and_conditions.pdf' };
const RICHMOND_LICENCE = { title: 'London Borough of Richmond upon Thames, Massage and special treatment standard conditions', url: 'https://richmond.gov.uk/media/2564/mst_-_standard_conditions.pdf' };
const HEALTHDIRECT_SPORTS = { title: 'Healthdirect Australia, Sports massage (Australian government health information)', url: 'https://www.healthdirect.gov.au/treatments-and-self-care/sports-massage' };
const PUWER_REG5 = { title: 'Legislation.gov.uk, Provision and Use of Work Equipment Regulations 1998, regulation 5 (maintenance)', url: 'https://www.legislation.gov.uk/uksi/1998/2306/regulation/5' };
const CARE_ACT_42 = { title: 'Legislation.gov.uk, Care Act 2014, section 42 (enquiries into adults at risk)', url: 'https://www.legislation.gov.uk/ukpga/2014/23/section/42' };
const UK_GDPR_5 = { title: 'Legislation.gov.uk, UK GDPR, Article 5 (principles)', url: 'https://www.legislation.gov.uk/eur/2016/679/article/5' };
const CNHC = { title: 'CNHC, Code of Conduct, Ethics and Performance', url: 'https://www.cnhc.org.uk/code-conduct-registrants' };

export const MODULE_30_LESSONS: Lesson[] = [
  {
    id: 'm30-l1-law-and-safety',
    module: 30,
    code: '30.1',
    title: 'Health, safety and manual handling',
    minutes: 15,
    reviewed: true,
    sources: [COSHH_REG7, MHOR_REG4, HSE_INDG143],
    sections: [
      {
        id: 'm30-l1-coshh',
        heading: 'Products you can harm yourself with',
        paragraphs: [
          'Oils, creams, cleaning sprays and bleach are all **substances hazardous to health** under COSHH. The law says an employer must **prevent** exposure to them or, where that is not reasonably practicable, **control** it adequately.',
          'In practice that means keeping a record of the products you use, storing them safely, using gloves or an apron when you need them, and making sure anyone who uses them has been trained.',
        ],
        picture: 'A cleaning bottle with a skull on it is a warning label, not decoration. Read it before you open it.',
        memoryAid: { title: 'Prevent first, then control', text: 'If you can stop the exposure, do. If you cannot, control it.' },
        onTheCouch: 'Check the label of every oil, cream and cleaner before you use it, and keep a list of the products in your room.',
        simpler: 'Some products can hurt you. The law says stop people being exposed to them, and if you cannot stop it, control it. Store them safely and read the labels.',
      },
      {
        id: 'm30-l1-lifting',
        heading: 'Lifting, moving and your couch',
        paragraphs: [
          'Manual handling injuries are common in massage work. The law says an employer must **avoid** risky manual handling so far as is reasonably practicable. If it cannot be avoided, the task must be **assessed** and the risk **reduced**, and the assessment reviewed if the work changes.',
          'For you, that means using a trolley for heavy equipment, moving the couch with the right tool or with help, and carrying kit in more than one trip rather than overloading yourself.',
        ],
        picture: 'A trolley is a helper with wheels. Let it do the heavy lifting.',
        memoryAid: { title: 'Avoid, assess, reduce', text: 'Avoid the risky lift, assess what is left, reduce the risk.' },
        onTheCouch: 'If you work at a mobile or sports event, plan how you will carry your kit before you leave home.',
        simpler: 'Try not to lift anything risky. If you must lift, check the risk, make it smaller, and use a trolley or two trips.',
      },
    ],
    questions: [
      {
        id: 'm30-q1-1',
        prompt: 'Under COSHH, what must an employer do about exposure to a hazardous substance?',
        options: ['Ignore it if the product is popular', 'Prevent it, or where that is not reasonably practicable, control it adequately', 'Only tell the client about it', 'Remove the label'],
        answer: 1,
        explanation: 'COSHH requires exposure to be prevented or, where that is not reasonably practicable, adequately controlled.',
      },
      {
        id: 'm30-q1-2',
        prompt: 'Which step comes first under the Manual Handling Operations Regulations?',
        options: ['Lift it quickly', 'Avoid hazardous manual handling so far as is reasonably practicable', 'Buy a bigger couch', 'Ask the client to carry it'],
        answer: 1,
        explanation: 'The first duty is to avoid hazardous manual handling so far as is reasonably practicable. Only then do you assess and reduce any risk that remains.',
      },
      {
        id: 'm30-q1-3',
        prompt: 'Which is the best way to carry a heavy load of equipment to a sports event?',
        options: ['One big trip with everything', 'Use the correct technique and several journeys', 'Drag it along the floor', 'Ask a stranger to carry the lot'],
        answer: 1,
        explanation: 'Splitting the load into several journeys and using a trolley reduces the risk of injury.',
      },
      {
        id: 'm30-q1-4',
        prompt: 'What is the main purpose of the HSE manual handling leaflet INDG143?',
        options: ['To sell trolleys', 'To help employers meet their duties under the Manual Handling Operations Regulations', 'To replace the regulations', 'To set couch heights'],
        answer: 1,
        explanation: 'INDG143 is aimed at employers and helps them meet their manual handling duties. It does not replace the regulations.',
      },
    ],
  },
  {
    id: 'm30-l2-safeguarding',
    module: 30,
    code: '30.2',
    title: 'Safeguarding, chaperones and vulnerable adults',
    minutes: 15,
    reviewed: false,
    sources: [CARE_ACT_42],
    sections: [
      {
        id: 'm30-l2-adults',
        heading: 'What to do if you are worried about an adult',
        paragraphs: [
          'When a local authority has reason to suspect that an adult with care and support needs is at risk of abuse or neglect and cannot protect themselves, it must carry out, or arrange, enquiries. **Abuse** includes financial abuse.',
          'Your job is not to investigate. Write down what you saw and heard, and pass your concern to the person responsible for safeguarding in your workplace or to the local authority.',
        ],
        picture: 'You are the smoke alarm, not the firefighter. Raise the alarm and let the people whose job it is come in.',
        memoryAid: { title: 'Notice, note, notify', text: 'Notice the worry, note the facts, notify the safeguarding lead.' },
        onTheCouch: 'If a client seems frightened, bruised or unable to speak for themselves, stop, do not discuss it in front of others, and follow your safeguarding procedure.',
        simpler: 'If you are worried about an adult, write down what you saw, and tell the person in charge of safeguarding or the council. You do not investigate.',
      },
      {
        id: 'm30-l2-chaperone',
        heading: 'Chaperones',
        paragraphs: [
          'The course workbook teaches that you should not work alone with a child or a vulnerable adult, and that a chaperone can protect both the client and you. This is course guidance, and the public source for it is still to be checked, so this lesson is not yet marked as reviewed.',
        ],
        memoryAid: { title: 'Never alone', text: 'With a child or a vulnerable adult, a second person stays in the room.' },
        picture: 'A second pair of eyes in the room, looking out for both of you.',
        onTheCouch: 'Ask the chaperone to stay in the room for the whole session and to sign the record.',
        simpler: 'With children or vulnerable adults, bring a chaperone. You should not be alone with them.',
      },
    ],
    questions: [
      {
        id: 'm30-q2-1',
        prompt: 'If you are worried about an adult client, what is your first job?',
        options: ['Investigate it yourself', 'Write down what you saw and tell the safeguarding lead or the council', 'Post about it online', 'Ignore it if the client says nothing'],
        answer: 1,
        explanation: 'Record the facts and pass the concern on. Investigating is not the therapist’s role.',
      },
      {
        id: 'm30-q2-2',
        prompt: 'Under the Care Act 2014, who must make enquiries into an adult at risk of abuse or neglect?',
        options: ['The massage therapist', 'The local authority', 'The client’s family', 'The client’s GP only'],
        answer: 1,
        explanation: 'Section 42 places the enquiry duty on the local authority.',
      },
      {
        id: 'm30-q2-3',
        prompt: 'Does “abuse” in the Care Act include financial abuse?',
        options: ['No, only physical abuse', 'Yes', 'Only for children', 'Only if the client is in hospital'],
        answer: 1,
        explanation: 'The Act says abuse includes financial abuse.',
      },
      {
        id: 'm30-q2-4',
        prompt: 'What does the course workbook say about working with a child or a vulnerable adult?',
        options: ['Work alone so they relax', 'Never work alone, use a chaperone', 'Only work when a parent is in the next room', 'Skip the consultation'],
        answer: 1,
        explanation: 'The workbook says never work with a child or vulnerable adult without a chaperone.',
      },
    ],
  },
  {
    id: 'm30-l3-records-and-complaints',
    module: 30,
    code: '30.3',
    title: 'Client records, data and complaints',
    minutes: 15,
    reviewed: false,
    sources: [UK_GDPR_5, CNHC],
    sections: [
      {
        id: 'm30-l3-data',
        heading: 'Keeping client records lawfully',
        paragraphs: [
          'Client records contain health information, which is sensitive. UK GDPR sets out six principles, including that data is used fairly and lawfully, kept accurate, kept no longer than necessary, and kept safe and secure.',
          'Practically: store records securely, do not share them without consent, and keep only what you need.',
        ],
        picture: 'A client file is a locked diary, not a noticeboard.',
        memoryAid: { title: 'Six principles, one locked drawer', text: 'Lawful, fair, purposeful, minimal, accurate, time-limited, secure.' },
        onTheCouch: 'Ask the client to confirm their details at each visit, and check nothing has changed.',
        simpler: 'Keep client records safe and private. Only keep what you need, keep it accurate, and do not share it without permission.',
      },
      {
        id: 'm30-l3-complaints',
        heading: 'When a client complains',
        paragraphs: [
          'Registered therapists agree to be bound by the CNHC Code of Conduct, Ethics and Performance. The course workbook advises listening, staying calm, and dealing with negative feedback positively.',
          'Keep a written note of the complaint and what you did about it. The full Code sets out the detail, and it should be read before you deal with a formal complaint.',
        ],
        memoryAid: { title: 'Listen, note, respond', text: 'Hear them out, write it down, then respond calmly.' },
        picture: 'A complaint is feedback in a rough coat.',
        onTheCouch: 'Thank the client for telling you, then write down what they said in their own words.',
        simpler: 'If someone complains, listen, write it down, and reply calmly. Check the professional code for the detail.',
      },
    ],
    questions: [
      {
        id: 'm30-q3-1',
        prompt: 'Which of these is one of the UK GDPR principles?',
        options: ['Keep data for as long as you like', 'Data is kept accurate', 'Share data with anyone who asks', 'Store records on a public noticeboard'],
        answer: 1,
        explanation: 'Accuracy is one of the principles. The others include lawfulness, data minimisation and storage limitation.',
      },
      {
        id: 'm30-q3-2',
        prompt: 'What does the CNHC code require of registrants?',
        options: ['Nothing, it is advice only', 'That registrants agree to be bound by the Code of Conduct, Ethics and Performance', 'That all massages are free', 'That they never see clients at home'],
        answer: 1,
        explanation: 'Registrants agree to be bound by the Code before they join the register.',
      },
      {
        id: 'm30-q3-3',
        prompt: 'What is a sensible first response to a client complaint?',
        options: ['Argue back', 'Listen, stay calm and write it down', 'Delete the client from your book', 'Post the complaint online'],
        answer: 1,
        explanation: 'Listening calmly and recording the complaint is the best first response.',
      },
    ],
  },
  {
    id: 'm30-l4-equipment',
    module: 30,
    code: '30.4',
    title: 'Your equipment and your products',
    minutes: 15,
    reviewed: true,
    sources: [PUWER_REG5, HSE_COSHH],
    sections: [
      {
        id: 'm30-l4-kit',
        heading: 'Keeping equipment safe',
        paragraphs: [
          'Work equipment, such as a massage couch, trolley or electrical device, must be kept in good working order and repaired. The Provision and Use of Work Equipment Regulations say that machinery maintenance must be recorded in a log.',
          'Before each client, check that the couch is stable and the adjusters work. Report any fault and take broken equipment out of use until it is repaired.',
        ],
        picture: 'A couch with a wobbly leg is a trip waiting to happen. Fix it before the client arrives.',
        memoryAid: { title: 'Check, report, repair', text: 'Check before use, report faults, repair before reuse.' },
        onTheCouch: 'Test the couch height and locking before the client gets on. If it slips, do not use it.',
        simpler: 'Check your equipment before each client. If it is broken, report it and take it out of use until it is fixed.',
      },
      {
        id: 'm30-l4-products',
        heading: 'Products that are hazardous',
        paragraphs: [
          'Cleaning products and some massage products can be hazardous to health. The HSE COSHH guidance covers risk assessment, protective equipment, safety data sheets and staff training for these products.',
          'Keep a list of the products you use, store them safely, and read the safety data sheet for each one.',
        ],
        memoryAid: { title: 'Assess, protect, train', text: 'Assess the risk, protect yourself, train anyone who uses the product.' },
        picture: 'A bottle label is a warning sign, not a design feature.',
        onTheCouch: 'Check the label of each cleaner and massage product, and keep the safety data sheets where you can reach them.',
        simpler: 'Some products can harm you. Make a list, check the safety sheet for each, store them safely, and wear protection where the sheet says so.',
      },
    ],
    questions: [
      {
        id: 'm30-q4-1',
        prompt: 'What should you do with a massage couch that wobbles or slips?',
        options: ['Use it carefully', 'Report it and take it out of use until repaired', 'Put a book under the leg', 'Tell the client to hold on'],
        answer: 1,
        explanation: 'Broken equipment must be taken out of use and repaired. Making do with it puts the client and you at risk.',
      },
      {
        id: 'm30-q4-2',
        prompt: 'What does the regulation say about machinery maintenance records?',
        options: ['They are not needed', 'They must be kept in a log up to date', 'Only the client keeps them', 'They are burned weekly'],
        answer: 1,
        explanation: 'Maintenance of machinery must be recorded in a log that is kept up to date.',
      },
      {
        id: 'm30-q4-3',
        prompt: 'What document gives the health and safety information for a product?',
        options: ['The receipt', 'The safety data sheet', 'The price list', 'The client form'],
        answer: 1,
        explanation: 'The safety data sheet holds the health and safety information for a product.',
      },
      {
        id: 'm30-q4-4',
        prompt: 'What does the HSE COSHH guidance cover for hazardous products?',
        options: ['Only the price', 'Risk assessment, protective equipment, safety data sheets and training', 'Nothing about products', 'Only the colour of the label'],
        answer: 1,
        explanation: 'COSHH guidance covers risk assessment, protection, safety data sheets and training.',
      },
    ],
  },
  {
    id: 'm30-l5-hygiene',
    module: 30,
    code: '30.5',
    title: 'Hygiene: your hands and your kit',
    minutes: 15,
    reviewed: true,
    sources: [NIPCM_HANDWASH, GREENWICH_LICENCE, RICHMOND_LICENCE],
    sections: [
      {
        id: 'm30-l5-hands',
        heading: 'Washing your hands',
        paragraphs: [
          'Wash your hands with water and enough soap to cover all surfaces, then rub palms, backs of hands, between the fingers, thumbs and fingertips. The Scottish infection control manual says the washing steps should take at least 15 seconds. Rinse, dry with a towel, and turn the tap off with your elbow.',
          'Wash your hands before and after each client.',
        ],
        picture: 'A 15-second song in your head while your hands do the work.',
        memoryAid: { title: 'Fifteen seconds, every hand', text: 'Soap, scrub all the surfaces, rinse, dry, elbow the tap.' },
        onTheCouch: 'Wash before you touch the client and again when you finish, so the client never meets your last client’s germs.',
        simpler: 'Wash your hands with soap for at least 15 seconds, cover every surface, rinse, dry, and turn the tap off with your elbow. Do this before and after every client.',
      },
      {
        id: 'm30-l5-kit',
        heading: 'Cleaning your kit',
        paragraphs: [
          'Council licence conditions for massage premises set the baseline. Greenwich’s 2023 terms say couches must be wiped with a suitable disinfectant between clients, towels changed between clients, and couch roll changed between clients. Richmond’s conditions say equipment must be serviced and maintained to the maker’s advice with records kept, and bench-top sterilisers must be calibrated. These rules apply in those boroughs, so check your own council’s conditions.',
        ],
        memoryAid: { title: 'Wipe, change, record', text: 'Wipe the couch, change the towels and couch roll, and keep the records.' },
        onTheCouch: 'Clean the couch surface and the bolster after every client, and wash towels hot between clients.',
        picture: 'A clean tool is a tool you can trust. Wash it, then dry it.',
        simpler: 'Wipe the couch between clients, change the towels and couch roll, and keep the equipment serviced. Your council may have its own rules, so check them.',
      },
    ],
    questions: [
      {
        id: 'm30-q5-1',
        prompt: 'How long should the washing steps of hand washing take, according to the Scottish infection control manual?',
        options: ['Two seconds', 'At least 15 seconds', 'Exactly one minute', 'Until the water runs cold'],
        answer: 1,
        explanation: 'The manual says steps 3 to 8 should take at least 15 seconds.',
      },
      {
        id: 'm30-q5-2',
        prompt: 'How should you turn off the tap after washing your hands?',
        options: ['With your wet hands', 'With your elbow', 'With a dirty towel', 'Leave it running'],
        answer: 1,
        explanation: 'The method uses the elbow so that clean hands do not touch the tap.',
      },
      {
        id: 'm30-q5-3',
        prompt: 'Under the Greenwich licence terms, what must happen to the couch between clients?',
        options: ['Nothing', 'It must be wiped with a suitable disinfectant', 'It must be covered in plastic', 'It must be left in the sun'],
        answer: 1,
        explanation: 'The terms say couches must be wiped with a suitable disinfectant between clients.',
      },
      {
        id: 'm30-q5-4',
        prompt: 'When must your hands be washed, according to the Richmond licence conditions?',
        options: ['Only at the start of the day', 'Immediately before carrying out each treatment', 'Only if they look dirty', 'Never while wearing gloves'],
        answer: 1,
        explanation: 'Richmond’s conditions say hands must be kept clean and washed immediately before carrying out any treatment.',
          },
    ],
  },
  {
    id: 'm30-l6-aftercare',
    module: 30,
    code: '30.6',
    title: 'After the massage: what clients may feel',
    minutes: 15,
    reviewed: false,
    sources: [GREENWICH_LICENCE, HEALTHDIRECT_SPORTS],
    sections: [
      {
        id: 'm30-l6-after',
        heading: 'Expected after-effects',
        paragraphs: [
          'The Healthdirect page lists bruising, soreness and tiredness as possible side effects of sports massage, depending on the techniques used. It says some discomfort during a session is possible, and clients should say if they are in pain.',
          'Tell the client what to expect before you start, so the first few hours are not a surprise.',
        ],
        picture: 'A good workout leaves you tired and a bit stiff. Massage can do the same.',
        memoryAid: { title: 'Bruise, sore, tired', text: 'The three things most clients notice afterwards.' },
        onTheCouch: 'Before the client gets dressed, tell them which after-effects to expect and when to contact you or their doctor.',
        simpler: 'After a sports massage, a client may feel bruised, sore or tired. Tell them this in advance. Greenwich’s licence says you must give aftercare advice after every treatment, including what to do if a bad reaction happens, and give it in writing if you can.',
      },
      {
        id: 'm30-l6-refer',
        heading: 'When to get advice',
        paragraphs: [
          'The Healthdirect page says that if you want to use sports massage for a health condition or after an injury, you should talk to a doctor or physiotherapist first. Tell your therapist about any injury or condition, so they can adjust the treatment.',
        ],
        picture: 'A doctor’s note on the couch: check first, then treat.',
        memoryAid: { title: 'Ask first, tell always', text: 'Check with a doctor or physio first, and always tell the therapist about injuries.' },
        onTheCouch: 'If a client has a health condition or injury you did not know about, stop, explain, and suggest they check with their doctor or physiotherapist before continuing.',
        simpler: 'If a client has an injury or condition, they should check with a doctor or physio first. They should also tell their therapist about it.',
      },
    ],
    questions: [
      {
        id: 'm30-q6-1',
        prompt: 'Which of these is listed as a possible side effect of sports massage?',
        options: ['Bruising', 'Permanent weight gain', 'Loss of hearing', 'Better eyesight'],
        answer: 0,
        explanation: 'Bruising, soreness and tiredness are listed as possible side effects.',
      },
      {
        id: 'm30-q6-2',
        prompt: 'What should a client with an injury do before sports massage?',
        options: ['Book the longest session', 'Talk to a doctor or physiotherapist first', 'Skip the consultation', 'Ask a friend'],
        answer: 1,
        explanation: 'The page advises talking to a doctor or physiotherapist first, especially after an injury.',
      },
      {
        id: 'm30-q6-3',
        prompt: 'Why should the therapist be told about an injury or condition?',
        options: ['So the therapist can adjust the treatment', 'So the price can go up', 'So the client can skip the consultation', 'It makes no difference'],
        answer: 0,
        explanation: 'Telling the therapist lets them adjust the treatment to keep the client safe.',
      },
      {
        id: 'm30-q6-4',
        prompt: 'What should you do before the client gets dressed?',
        options: ['Nothing', 'Explain what after-effects to expect', 'Charge them twice', 'Tell them to run a race'],
        answer: 1,
        explanation: 'Explaining what to expect helps the client know whether their feelings are normal.',
      },
    ],
  },
];
