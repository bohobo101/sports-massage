import type { Lesson } from './types';

/**
 * Module 39: Module 39: Law, risk and germs (practice, not anatomy). From the Level 3 workbook, lessons 2 and 4. Facts checked by Claude against the sources below on 30 Dec 2026. England, Scotland and Wales unless stated.
 * Written in our own words. Facts checked by Claude against the sources listed in each lesson on 30 Dec 2026.
 */
const HSWA = { title: 'HSE, Health and Safety at Work etc Act 1974', url: 'https://www.hse.gov.uk/legislation/hswa.htm' };
const SELF = { title: 'HSE, Self-employed workers: what the law says', url: 'https://www.hse.gov.uk/self-employed/what-the-law-says.htm' };
const POSTER = { title: 'HSE, Display the health and safety law poster', url: 'https://www.hse.gov.uk/simple-health-safety/display.htm' };
const ELCI = { title: 'GOV.UK, Employers’ liability insurance', url: 'https://www.gov.uk/employers-liability-insurance' };
const RISK = { title: 'HSE, Steps needed to manage risk', url: 'https://www.hse.gov.uk/simple-health-safety/risk/steps-needed-to-manage-risk.htm' };
const RIDWHEN = { title: 'HSE, RIDDOR: when do I need to report?', url: 'https://www.hse.gov.uk/riddor/when-do-i-report.htm' };
const RIDINJ = { title: 'HSE, RIDDOR: specified injuries', url: 'https://www.hse.gov.uk/riddor/specified-injuries.htm' };
const FIRSTAID = { title: 'HSE, First aid: what employers need to do', url: 'https://www.hse.gov.uk/firstaid/what-employers-need-to-do.htm' };
const FIRE = { title: 'GOV.UK, Fire safety in the workplace', url: 'https://www.gov.uk/workplace-fire-safety-your-responsibilities' };
const PAT = { title: 'HSE, Portable appliance testing FAQs', url: 'https://www.hse.gov.uk/electricity/faq-portable-appliance-testing.htm' };
const EQUAL = { title: 'GOV.UK, Discrimination: your rights', url: 'https://www.gov.uk/discrimination-your-rights' };
const FHT = { title: 'Federation of Holistic Therapists, Insurance', url: 'https://www.fht.org.uk/insurance' };
const HARING = { title: 'Haringey Council, Massage and special treatment licences', url: 'https://haringey.gov.uk/business/licensing/licences-permits-registrations/massage-special-treatment' };
const DBS2 = { title: 'GOV.UK, Request a basic DBS check', url: 'https://www.gov.uk/request-copy-criminal-record' };
const DBS3 = { title: 'GOV.UK, Find out what type of DBS check you can get', url: 'https://www.gov.uk/find-out-dbs-check' };
const MUSIC = { title: 'GOV.UK, Licence to play live or recorded music', url: 'https://www.gov.uk/licence-to-play-live-or-recorded-music' };
const FEE = { title: 'GOV.UK, Pay the data protection fee', url: 'https://www.gov.uk/data-protection-register-notify-ico-personal-data' };
const GHS = { title: 'HSE, Hazard pictograms', url: 'https://www.hse.gov.uk/chemical-classification/labelling-packaging/hazard-symbols-hazard-pictograms.htm' };
const MICRO = { title: 'OpenStax Microbiology, 1.3 Types of Microorganisms', url: 'https://openstax.org/books/microbiology/pages/1-3-types-of-microorganisms' };
const CONTROL = { title: 'OpenStax Microbiology, 13.1 Controlling Microbial Growth', url: 'https://openstax.org/books/microbiology/pages/13-1-controlling-microbial-growth' };
const ATHLETE = { title: 'NHS, Athlete’s foot', url: 'https://www.nhs.uk/conditions/athletes-foot/' };
const SCAB = { title: 'NHS, Scabies', url: 'https://www.nhs.uk/conditions/scabies/' };
const DIAR = { title: 'NHS, Diarrhoea and vomiting', url: 'https://www.nhs.uk/conditions/diarrhoea-and-vomiting/' };
const TEMP = { title: 'HSE, Temperature in the workplace: the law', url: 'https://www.hse.gov.uk/temperature/employer/the-law.htm' };

export const MODULE_39_LESSONS: Lesson[] = [
  {
    id: 'm39-l1-duties',
    module: 39,
    code: '39.1',
    title: 'Who is responsible for what',
    minutes: 15,
    reviewed: true,
    sources: [HSWA, SELF, POSTER, ELCI, TEMP],
    sections: [
      {
        id: 'm39-l1-duty',
        heading: 'Duty of care and the main Act',
        paragraphs: [
          '**Duty of care** means you must take reasonable care not to harm people your work affects. If you fail, you could face a claim, a fine, or lose your insurance or membership.',
          'The main law is the **Health and Safety at Work etc Act 1974**. It puts duties on employers, on employees and on some self-employed people.',
          '**Employers** must protect staff and the public as far as is **reasonably practicable**. That means weighing the risk against the money, time and trouble of fixing it.',
          '**Employees** must look after themselves and others, and cooperate.',
          'If you are **self-employed**, the law applies when your work could put other people at risk. You treat clients, so plan as though it does.',
        ],
        picture: 'A shared umbrella. The employer buys it, and the employee has to hold it properly.',
        memoryAid: { title: '1974, everybody’s chore', text: 'Employers provide, employees cooperate.' },
        onTheCouch: 'Before you open, ask “who could my work hurt, and what have I done about it?” Write the answer down.',
        simpler: 'You must take care not to hurt anyone. Bosses must keep people safe, and workers must help.',
      },
      {
        id: 'm39-l1-employer',
        heading: 'If you take someone on',
        paragraphs: [
          'The day you employ someone, more rules start.',
          '**Employers’ liability insurance** of at least £5 million, or you can be fined up to £2,500 for every day without it.',
          'The **health and safety law poster** on the wall, or the leaflet given to each worker.',
          'A written health and safety policy, and written risk assessments, once you have **five or more** staff.',
          'Work rooms at a reasonable temperature, normally at least 16°C for indoor work. Clients who are undressed need it warmer.',
          'Workbook laws you should recognise: **PUWER** for safe equipment, **COSHH** for substances, **PPE** rules for gloves and aprons, **Noise at Work** rules, and the **Management of Health and Safety at Work Regulations 1999**, which ask for risk assessments.',
        ],
        picture: 'Going from flat for one to house share. New rules go up on the fridge.',
        memoryAid: { title: 'Five staff, write it down', text: 'Under five you still do it. From five you must record it.' },
        onTheCouch: 'Even if you work alone, keep a one-page policy and a one-page risk assessment. Venues often ask for them.',
        simpler: 'If you employ people you need insurance, a poster and, with five or more staff, written safety papers.',
      },
    ],
    questions: [
      {
        id: 'm39-q1-1',
        prompt: 'What does “reasonably practicable” mean?',
        options: ['Doing only what is free', 'Weighing the risk against the cost, time and trouble of controlling it', 'Removing every risk completely', 'Doing whatever the client prefers'],
        answer: 1,
        explanation: 'The law does not expect zero risk. It expects you to do what is sensible for the size of the danger.',
      },
      {
        id: 'm39-q1-2',
        prompt: 'What is the minimum employers’ liability cover?',
        options: ['£50,000', '£500,000', '£1 million', '£5 million'],
        answer: 3,
        explanation: 'GOV.UK says at least £5 million from an authorised insurer. Going without can cost up to £2,500 a day.',
      },
      {
        id: 'm39-q1-3',
        prompt: 'From how many employees must you write down your risk assessment findings?',
        options: ['5', '1', '10', '50'],
        answer: 0,
        explanation: 'The duty to record starts at five. You still have to assess risks with fewer, and a written copy is wise at any size.',
      },
      {
        id: 'm39-q1-4',
        prompt: 'Which law is the main health and safety Act in Great Britain?',
        options: ['Equality Act 2010', 'Care Act 2014', 'Health and Safety at Work etc Act 1974', 'Data Protection Act 2018'],
        answer: 2,
        explanation: 'The 1974 Act is the base that the other safety rules sit on. The others deal with discrimination, care and personal data.',
      },
    ],
  },
  {
    id: 'm39-l2-risk',
    module: 39,
    code: '39.2',
    title: 'How to do a risk assessment',
    minutes: 20,
    reviewed: true,
    sources: [RISK],
    sections: [
      {
        id: 'm39-l2-hazard-risk',
        heading: 'Hazard or risk?',
        paragraphs: [
          'A **hazard** is anything that could cause harm. A **risk** is how likely the harm is, and how bad it would be.',
          'Oil on the floor is a hazard. Someone slipping on it and breaking a hip is the risk.',
          'HSE’s five steps: **identify** the hazards, **assess** the risks, **control** the risks, **record** your findings, **review** the controls.',
          'Think about people who need more thought: children, older people, pregnant people and disabled people.',
        ],
        picture: 'A shark in the sea is a hazard. Swimming next to it is a risk. Watching it from the beach is not much of one.',
        memoryAid: { title: 'I Always Control Risks Regularly', text: 'Identify, Assess, Control, Record, Review.' },
        onTheCouch: 'Walk through your room as a client: door, floor, couch, cables, candles, oils. That walk is step one.',
        simpler: 'A hazard is something that can hurt you. Risk is the chance that it will. Find it, judge it, fix it, write it down, check again.',
      },
      {
        id: 'm39-l2-score',
        heading: 'Scoring and fixing',
        paragraphs: [
          'Your workbook scores each risk out of 25. Give **likelihood** 1 to 5 and **severity** 1 to 5, then **multiply** them. A score of 12 or more counts as high.',
          'Example: a loose cable by the couch. Likelihood 4, severity 3, score 12. Tape it down and move the lamp, and likelihood falls to 1. The new score is 3.',
          'To choose a fix, use **ERIC** in order: **Eliminate** it, **Reduce** it, **Isolate** people from it, **Control** what is left with rules or gloves.',
          'Review after an accident, a near miss, or when you change room, kit or staff.',
        ],
        picture: 'A ladder. The top rung is getting rid of the danger. The bottom rung is handing out gloves.',
        memoryAid: { title: 'ERIC fixes it, from the top', text: 'Eliminate, Reduce, Isolate, Control.' },
        onTheCouch: 'Score three hazards in your practice space tonight, then score them again after a fix.',
        simpler: 'Chance times harm gives a score. Try to remove the danger first. If you cannot, make it smaller.',
      },
    ],
    questions: [
      {
        id: 'm39-q2-1',
        prompt: 'Oil has dripped on the floor. Which is the risk?',
        options: ['The oil', 'A client slipping and being hurt', 'The floor', 'The bottle'],
        answer: 1,
        explanation: 'The oil is the hazard, because it could cause harm. The risk is the chance and result of someone slipping on it.',
      },
      {
        id: 'm39-q2-2',
        prompt: 'Likelihood 3, severity 4. What is the score?',
        options: ['7', '1', '34', '12'],
        answer: 3,
        explanation: 'You multiply, so 3 times 4 is 12. Adding them to get 7 is the usual slip. By the workbook’s scale, 12 is already high.',
      },
      {
        id: 'm39-q2-3',
        prompt: 'Which fix is strongest under ERIC?',
        options: ['Remove the hazard completely', 'Put up a warning sign', 'Wear gloves', 'Tell people to be careful'],
        answer: 0,
        explanation: 'Eliminate comes first because nothing is left to go wrong. Signs, gloves and reminders depend on people getting it right each time.',
      },
      {
        id: 'm39-q2-4',
        prompt: 'When should you review a risk assessment?',
        options: ['Never, once it is written', 'Only if a client asks', 'After an accident or near miss, or when something changes', 'Every ten years'],
        answer: 2,
        explanation: 'New kit, a new room or a near miss can all bring new risks. An old assessment may not match what you do now.',
      },
    ],
  },
  {
    id: 'm39-l3-accidents',
    module: 39,
    code: '39.3',
    title: 'Accidents, first aid, fire and electricity',
    minutes: 20,
    reviewed: true,
    sources: [FIRSTAID, RIDWHEN, RIDINJ, FIRE, PAT],
    sections: [
      {
        id: 'm39-l3-first-aid',
        heading: 'First aid and reporting',
        paragraphs: [
          'Employers must have suitable first aid. For a small, low-risk place that can be a stocked first aid box and an **appointed person** who looks after it and calls for help.',
          'If you work alone, keep a kit, know the address for 999, and take a first aid course. Many professional bodies expect one.',
          'Write every accident in an **accident book**: who, what, when, where, and what you did.',
          'Serious ones must be reported under **RIDDOR**. That covers deaths, specified injuries such as most broken bones (not fingers, thumbs or toes), and a member of the public taken to hospital for treatment because of the work.',
          'The report must arrive within **10 days**. If a worker cannot do their normal work for **more than seven days**, you have **15 days**.',
        ],
        picture: 'Three boxes on a shelf: a green one for plasters, a book for notes, and a red phone for serious things.',
        memoryAid: { title: 'Ten for terrible, fifteen for time off', text: '10 days for serious harm. 15 days for over seven days off.' },
        onTheCouch: 'Put your room’s full address and postcode on the wall by the phone. In a panic, people forget.',
        simpler: 'Keep a first aid kit. Write down every accident. Tell HSE about the serious ones within 10 days.',
      },
      {
        id: 'm39-l3-fire',
        heading: 'Fire and electricity',
        paragraphs: [
          'If you run or control the premises you are the **responsible person** for fire. You must do a **fire risk assessment** and review it, tell staff about the risks, and keep safety measures working.',
          'In a treatment room: keep exits clear, be very careful with candles, and do not pile up warm oily towels.',
          'For electrics, the law says equipment must be kept safe. It does **not** say you need a yearly test sticker. Look at plugs and leads before you use them, and get a competent person to inspect or test when the risk calls for it. This is **PAT**, portable appliance testing. A council licence or venue may set its own rule.',
        ],
        picture: 'A gas hob check before bed: exits, flames, plugs, towels. Four glances.',
        memoryAid: { title: 'Exit, flame, flex', text: 'Three things to look at when you lock up.' },
        onTheCouch: 'Run your fingers along the couch heater’s lead, unplugged, at the start of each week. Cracks mean stop using it.',
        simpler: 'Keep the way out clear, watch candles, and check leads and plugs. Whoever runs the place must do a fire check.',
      },
    ],
    questions: [
      {
        id: 'm39-q3-1',
        prompt: 'A client falls off the couch, breaks a hip and is taken to hospital. How soon must the RIDDOR report arrive?',
        options: ['Within 15 days', 'Within 10 days', 'Within a year', 'There is no need to report'],
        answer: 1,
        explanation: 'A member of the public taken to hospital from a work accident is reportable, and the report must arrive within 10 days. Fifteen days applies when a worker is off for over seven days.',
      },
      {
        id: 'm39-q3-2',
        prompt: 'What is an appointed person?',
        options: ['A paramedic on site', 'The client’s next of kin', 'An insurance inspector', 'Someone who looks after the first aid kit and calls for help'],
        answer: 3,
        explanation: 'Small low-risk workplaces may only need this role. They do not need first aid training by law, though it is a good idea.',
      },
      {
        id: 'm39-q3-3',
        prompt: 'Is a yearly PAT sticker required by law?',
        options: ['No, but equipment must be kept safe', 'Yes, for every appliance', 'Yes, but only for lamps', 'No, and nobody has to check anything'],
        answer: 0,
        explanation: 'The law asks for safe equipment and leaves the timing to you. The myth is that a yearly test is compulsory. A venue or council licence can still ask for it.',
      },
      {
        id: 'm39-q3-4',
        prompt: 'Who must do the fire risk assessment?',
        options: ['The fire brigade', 'Each client', 'The responsible person who controls the premises', 'Whoever sold you the couch'],
        answer: 2,
        explanation: 'GOV.UK calls them the responsible person, such as the employer, owner or landlord. If you rent a room, ask who it is and read their assessment.',
      },
    ],
  },
  {
    id: 'm39-l4-cover',
    module: 39,
    code: '39.4',
    title: 'Insurance, licences and fair treatment',
    minutes: 20,
    reviewed: true,
    sources: [FHT, ELCI, HARING, MUSIC, FEE, EQUAL, DBS2, DBS3],
    sections: [
      {
        id: 'm39-l4-paper',
        heading: 'The paperwork that lets you work',
        paragraphs: [
          '**Malpractice** or professional indemnity insurance covers a claim that your treatment hurt someone.',
          '**Public liability** covers injury or damage that is not from the treatment, such as a client tripping on your bag.',
          '**Products liability** covers harm from something you sell or use.',
          '**Employers’ liability** is only needed if you employ people.',
          'Check that sports massage, and each extra technique, is named on your policy.',
          'Then check: a **council licence** if your area has one, **TheMusicLicence** if you play recorded music at your business, and the yearly **data protection fee** if you hold client data electronically. It is £52 or £78 for most organisations.',
        ],
        picture: 'Four umbrellas for four kinds of rain: treatment, trips, products and staff.',
        memoryAid: { title: 'My Poor Pals Employ', text: 'Malpractice, Public, Products, Employers’.' },
        onTheCouch: 'Photograph your certificates and keep them on your phone. Venues and events ask for them at short notice.',
        simpler: 'Insurance pays if someone is hurt. You may also need a council licence, a music licence and a data fee.',
      },
      {
        id: 'm39-l4-dbs',
        heading: 'DBS checks',
        paragraphs: [
          'A **DBS check** looks at a person’s criminal record. DBS stands for Disclosure and Barring Service. It covers England and Wales. Scotland and Northern Ireland have their own systems.',
          'There are several types, and the role decides which one is allowed. Anyone can ask for their own **basic** check, which shows convictions that are not spent.',
          'Your workbook says a business should keep DBS records for staff who work with children or vulnerable adults.',
        ],
        picture: 'A torch with several brightness settings. The job decides how bright you may turn it.',
        memoryAid: { title: 'Do Be Safe', text: 'DBS: a check that helps keep people safe.' },
        onTheCouch: 'A sports club, school or care home may ask for your check before you treat anyone there. Find out which type they need, using the GOV.UK tool.',
        simpler: 'A DBS check shows whether someone has a criminal record. Some jobs need one.',
      },
      {
        id: 'm39-l4-equality',
        heading: 'Treating everyone fairly',
        paragraphs: [
          'The **Equality Act 2010** protects nine characteristics: age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex, and sexual orientation.',
          'You must not refuse or treat a client worse because of any of these. You must also make **reasonable adjustments** for disabled people, such as a lower couch or a form in large print.',
          'You can still say no for a safety reason, such as a contraindication, or because of behaviour. Say why, and record it.',
          'Your workbook notes that the Act has some exceptions. They are narrow, so check with your professional body before you rely on one, for example a single-sex service.',
        ],
        picture: 'A shop door. Everybody comes in by it, and there is a ramp.',
        memoryAid: { title: 'Condition, not characteristic', text: 'Refuse for a health condition or behaviour. Never for who someone is.' },
        onTheCouch: 'Add one line to your booking form: “Tell me about anything that would make your visit easier.”',
        simpler: 'Treat everyone fairly, whoever they are. You can say no for safety, but not because of who someone is.',
      },
    ],
    questions: [
      {
        id: 'm39-q4-1',
        prompt: 'A client trips over your bag and breaks their glasses. Which insurance is this?',
        options: ['Malpractice', 'Public liability', 'Employers’ liability', 'Products liability'],
        answer: 1,
        explanation: 'The harm did not come from the treatment, so it is public liability. Malpractice would cover harm from the massage itself.',
      },
      {
        id: 'm39-q4-2',
        prompt: 'Which reason for refusing a client is acceptable?',
        options: ['They are 70 years old', 'They use a wheelchair', 'They are gay', 'They have a high temperature'],
        answer: 3,
        explanation: 'A fever is a safety reason and applies to anybody. The others are protected by the Equality Act, and refusing for them would be discrimination.',
      },
      {
        id: 'm39-q4-3',
        prompt: 'You play the radio in your clinic. What should you check?',
        options: ['Whether you need TheMusicLicence', 'Whether the client likes jazz', 'Nothing, as the radio is always free to play', 'Whether you need a television channel'],
        answer: 0,
        explanation: 'GOV.UK says you usually need a licence to play recorded music at your business, and it mentions the radio by name.',
      },
      {
        id: 'm39-q4-4',
        prompt: 'Which is a reasonable adjustment?',
        options: ['Charging disabled clients extra', 'Asking a disabled client to go elsewhere', 'Lowering the couch for someone who finds it hard to climb up', 'Treating them on the floor without asking'],
        answer: 2,
        explanation: 'The aim is to remove the barrier. Ask the person what would help, because they know best.',
      },
    ],
  },
  {
    id: 'm39-l5-germs',
    module: 39,
    code: '39.5',
    title: 'Germs, cleaning levels and warning labels',
    minutes: 20,
    reviewed: true,
    sources: [MICRO, CONTROL, ATHLETE, SCAB, DIAR, GHS],
    sections: [
      {
        id: 'm39-l5-bugs',
        heading: 'Four kinds of germ',
        paragraphs: [
          'A **pathogen** is something tiny that can cause disease. Most microbes are harmless or helpful.',
          '**Bacteria**: single cells. Impetigo is an example.',
          '**Viruses**: much smaller, and they need living cells to multiply. Colds, warts and cold sores are examples.',
          '**Fungi**: athlete’s foot and ringworm. Ringworm is not a worm.',
          '**Parasites**: they live on or in another creature. Scabies mites are an example.',
          'In your room they travel by hands, towels, face-hole covers, droplets and open tubs of cream. Break the chain by washing hands, using clean linen for each client, and staying home when you are ill. After diarrhoea or vomiting, wait at least two days from the last time.',
        ],
        picture: 'Four uninvited guests at a party. They all came in on someone’s hands.',
        memoryAid: { title: 'Bugs Visit Filthy Places', text: 'Bacteria, Viruses, Fungi, Parasites.' },
        onTheCouch: 'Use a spatula or a pump for creams. Dipping fingers in the tub shares germs with every later client.',
        simpler: 'Germs can be bacteria, viruses, fungi or tiny creatures. They spread on hands and towels. Wash and change everything between people.',
      },
      {
        id: 'm39-l5-levels',
        heading: 'Clean, disinfect, sterilise',
        paragraphs: [
          '**Cleaning** removes dirt and grease with soap and water. Do it first, because dirt gets in the way of disinfectant.',
          '**Disinfecting** kills most germs on surfaces such as the couch.',
          '**Antiseptic** is made to be safe on living skin.',
          '**Sterilising** kills everything, including tough spores. Medical tools need it, often using steam under pressure in an **autoclave**. Your workbook also lists hot glass beads and UV cabinets, which you may meet in beauty salons.',
          'Massage touches unbroken skin, so careful washing and disinfecting is normally enough. Leave disinfectant on for the time stated on the label.',
        ],
        picture: 'Tidying up after a party: wipe up the spill, spray the table, or burn the house down. The last one gets everything, but it is rarely needed.',
        memoryAid: { title: 'Clean, then kill most, then kill all', text: 'Clean, disinfect, sterilise, in rising strength.' },
        onTheCouch: 'Wipe the couch and face cradle after each client, and put on fresh covers.',
        simpler: 'Cleaning takes off dirt. Disinfecting kills most germs. Sterilising kills them all. Your couch needs the first two.',
      },
      {
        id: 'm39-l5-symbols',
        heading: 'Warning labels',
        paragraphs: [
          'Chemicals carry red diamond **hazard pictograms**. The ones you are most likely to see:',
          '**Flame**: catches fire easily, such as surgical spirit.',
          '**Exclamation mark**: may irritate skin or eyes, or be harmful.',
          '**Corrosion**: burns skin or eyes and eats metal, such as some strong cleaners.',
          '**Person with a star on the chest**: serious long-term health hazard.',
          '**Skull and crossbones**: poisonous, even in a small amount.',
          '**Dead tree and fish**: harms water life, so do not pour it down the sink.',
          'The others are the exploding bomb, the flame over a circle (feeds a fire) and the gas cylinder.',
        ],
        picture: 'Road signs for bottles. You look before you turn.',
        memoryAid: { title: 'Diamond means danger, picture says which', text: 'Read it before you open it.' },
        onTheCouch: 'Turn round each bottle in your cleaning cupboard tonight and name its symbols.',
        simpler: 'Red diamonds warn you. A flame means it burns. A skull means poison. Read before you use it.',
      },
    ],
    questions: [
      {
        id: 'm39-q5-1',
        prompt: 'Which germ causes athlete’s foot?',
        options: ['A bacterium', 'A fungus', 'A virus', 'A mite'],
        answer: 1,
        explanation: 'Athlete’s foot is a fungal infection, like ringworm. Mites cause scabies.',
      },
      {
        id: 'm39-q5-2',
        prompt: 'What is the difference between disinfecting and sterilising?',
        options: ['They are the same thing', 'Sterilising only removes dirt', 'Disinfecting is only for skin', 'Disinfecting kills most germs and sterilising kills them all'],
        answer: 3,
        explanation: 'Sterilising also destroys tough spores, which disinfecting may leave. A product made for skin is an antiseptic.',
      },
      {
        id: 'm39-q5-3',
        prompt: 'Why clean a couch before you disinfect it?',
        options: ['Dirt and oil stop the disinfectant working well', 'Disinfectant only works on dry wood', 'It makes the room smell nicer', 'The law bans doing both together'],
        answer: 0,
        explanation: 'Germs can hide under grease. Soap and water first, then the disinfectant can reach them.',
      },
      {
        id: 'm39-q5-4',
        prompt: 'A bottle has a red diamond with a flame in it. What does that tell you?',
        options: ['It must be used hot', 'It is poisonous to fish', 'It catches fire easily', 'It is safe on skin'],
        answer: 2,
        explanation: 'Flame means flammable, so keep it away from candles and heaters. The symbol with a dead tree and fish is the one for water life.',
      },
    ],
  },
];
