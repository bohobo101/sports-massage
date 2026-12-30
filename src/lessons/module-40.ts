import type { Lesson } from './types';

/**
 * Module 40: Module 40: Your room, your couch and your oils (practice, not anatomy). From the Level 3 workbook, lessons 5 and 6. Sizes and oil descriptions are the workbook's guide figures and are labelled as such. Other facts checked by Claude against the sources below on 30 Dec 2026.
 * Written in our own words. Facts checked by Claude against the sources listed in each lesson on 30 Dec 2026.
 */
const TEMP = { title: 'HSE, Temperature in the workplace: the law', url: 'https://www.hse.gov.uk/temperature/employer/the-law.htm' };
const SLIPS = { title: 'HSE, Slips and trips', url: 'https://www.hse.gov.uk/slips/index.htm' };
const MUSIC = { title: 'GOV.UK, Licence to play live or recorded music', url: 'https://www.gov.uk/licence-to-play-live-or-recorded-music' };
const WELF = { title: 'HSE, Workplace toilets and washing facilities', url: 'https://www.hse.gov.uk/simple-health-safety/workplace-facilities/health-safety.htm' };
const ERGO = { title: 'Ergonomic Considerations for Practicing Massage Therapists', url: 'https://europepmc.org/article/PMC/PMC11329285' };
const CONTROL = { title: 'OpenStax Microbiology, 13.1 Controlling Microbial Growth', url: 'https://openstax.org/books/microbiology/pages/13-1-controlling-microbial-growth' };
const ALMOND = { title: 'Almond Allergy in Children and Adults: a narrative review', url: 'https://europepmc.org/article/PMC/PMC12986931' };
const ALLERGY = { title: 'NHS, Food allergy', url: 'https://www.nhs.uk/conditions/food-allergy/' };
const ANAPH = { title: 'NHS, Anaphylaxis', url: 'https://www.nhs.uk/conditions/anaphylaxis/' };
const CDERM = { title: 'NHS, Contact dermatitis', url: 'https://www.nhs.uk/conditions/contact-dermatitis/' };
const COSHH = { title: 'HSE, COSHH basics', url: 'https://www.hse.gov.uk/coshh/basics/index.htm' };
const TOWELS = { title: 'Shropshire Fire and Rescue, Self-heating of oil soaked towels (PDF)', url: 'https://www.shropshirefire.gov.uk/wp-content/uploads/2026/06/Self-Heating-of-Towels-1.pdf' };

export const MODULE_40_LESSONS: Lesson[] = [
  {
    id: 'm40-l1-room',
    module: 40,
    code: '40.1',
    title: 'Setting up the treatment room',
    minutes: 20,
    reviewed: true,
    sources: [TEMP, SLIPS, MUSIC, WELF],
    sections: [
      {
        id: 'm40-l1-space',
        heading: 'Space, privacy and safety',
        paragraphs: [
          'Your workbook suggests a room of about 8 to 16 square metres, with about a metre clear on every side of the couch so that you can walk round it.',
          '**Access**: can someone with a wheelchair or a bad knee get in? Is there a toilet nearby?',
          '**Privacy**: a door that shuts, covered windows, and somewhere to change. Put up an “in session” sign.',
          '**Floor**: clean, dry, no loose rugs, no trailing leads. Oil makes floors slippery, so wipe drips at once.',
          '**Washing**: you need warm running water, soap and a way to dry your hands close by.',
          '**Storage and waste**: a cupboard for clean linen, a separate lidded bin for used linen, and a bin with a liner. Keep client records locked away.',
        ],
        picture: 'A small hotel room. Everything has a place, and nothing is in the way of the bed.',
        memoryAid: { title: 'One metre all round', text: 'If you can walk round with your arms out, you have enough space.' },
        onTheCouch: 'Lie on your own couch and look up, then sit and look round. You will spot the bright bulb, the draught and the dusty corner.',
        simpler: 'Leave room to walk all round the couch. Keep it private, clean and dry, with somewhere to wash your hands.',
      },
      {
        id: 'm40-l1-senses',
        heading: 'Warm, dim, quiet',
        paragraphs: [
          '**Heat**: people lying still with bare skin cool down quickly. The usual workplace minimum is 16°C, and a massage client needs it warmer. Have a blanket ready, and ask.',
          '**Light**: soft, and not shining in their eyes. Bright enough for you to see skin properly.',
          '**Sound**: low music or quiet. Your workbook suggests about 40 decibels, the level of a quiet library. You usually need a licence to play recorded music at a business.',
          '**Air**: air the room between clients.',
          '**Smell**: neutral is safest. Scent can trigger headaches or feel too strong for some people.',
          '**Look**: calm colours and little clutter. Suit your own clients: an athlete may prefer a clinic look to candles.',
        ],
        picture: 'A cinema just before the film: warm, dim, quiet, and you know where the exit is.',
        memoryAid: { title: 'Five senses check', text: 'See, hear, smell, touch, and taste (a glass of water ready).' },
        onTheCouch: 'Ask “how’s the temperature for you?” once they are covered, and again halfway through.',
        simpler: 'Make the room warm, softly lit, quiet and fresh. Ask the person if they are comfortable.',
      },
    ],
    questions: [
      {
        id: 'm40-q1-1',
        prompt: 'How much space does the workbook suggest around the couch?',
        options: ['None, push it to the wall', 'About one metre on each side', 'About ten metres', 'Just enough for one foot'],
        answer: 1,
        explanation: 'You need to walk round and take a stride stance. Against a wall, you would have to reach across the client, which strains your back.',
      },
      {
        id: 'm40-q1-2',
        prompt: 'Why must the room be warmer than a normal office?',
        options: ['Oil freezes at office temperature', 'The law sets 30°C for massage', 'It makes the therapist work faster', 'The client is lying still with bare skin'],
        answer: 3,
        explanation: 'A still body with oil on bare skin loses heat. The normal workplace minimum is only a starting point, so go by how the client feels.',
      },
      {
        id: 'm40-q1-3',
        prompt: 'Oil drips on the floor in mid-session. What do you do?',
        options: ['Wipe it up straight away', 'Leave it until the end of the day', 'Cover it with a loose rug', 'Tell the client to step over it'],
        answer: 0,
        explanation: 'A slip could hurt you or the client. A loose rug on oil makes it worse.',
      },
      {
        id: 'm40-q1-4',
        prompt: 'Why is a neutral smell the safest choice?',
        options: ['Scents are illegal in clinics', 'Smell stops oil working', 'Strong scents bother some people', 'Clients cannot smell when lying down'],
        answer: 2,
        explanation: 'Some people get headaches or feel ill with perfume. Ask before you use any scent.',
      },
    ],
  },
  {
    id: 'm40-l2-couch',
    module: 40,
    code: '40.2',
    title: 'Choosing and caring for your couch',
    minutes: 15,
    reviewed: true,
    sources: [ERGO, CONTROL],
    sections: [
      {
        id: 'm40-l2-choose',
        heading: 'Which couch?',
        paragraphs: [
          '**Height**: stand beside it with your arm hanging and a loose fist. Your knuckles should just brush the top. Lower it for deep work or a large client. Raise it for light work.',
          'Research on massage therapists’ posture agrees that table height matters. A couch you can adjust with a pedal or motor is the kindest to your back.',
          '**Width**: about 61 cm is standard, by your workbook. Wider suits bigger clients, but you have to reach further.',
          '**Load**: check the maker’s limit. Your workbook gives about 225 kg as typical. Remember that your own leaning weight counts.',
          '**Backrest**: useful for clients who cannot lie flat. A flat couch is lighter to carry.',
          '**Padding**: firm foam that does not sink to the board. Add a face cradle, bolsters and arm rests.',
          '**Warranty**: often about two years.',
        ],
        picture: 'Buying walking boots. Fit comes first, colour last.',
        memoryAid: { title: 'Knuckles kiss the couch', text: 'The quick height test.' },
        onTheCouch: 'Before each client, look at who is coming and set the height. A deep-chested client lies higher than a slim one.',
        simpler: 'Your knuckles should just touch the top of the couch. Check how much weight it holds. A couch you can adjust is best.',
      },
      {
        id: 'm40-l2-care',
        heading: 'Kit list and care',
        paragraphs: [
          '**Kit**: couch and covers, couch roll, two or more large towels per client, a blanket, pillows and bolsters, medium in pump bottles, tissues, wipes, hand gel, a bin, a trolley, a clock, water and cups, consultation forms, a first aid kit.',
          '**Couch care**: wipe the vinyl with a soft cloth and soapy water, then use a disinfectant the maker allows. No solvents, because they crack the vinyl.',
          '**Safety**: check the legs, catches, cables and hinges before every session. If something is loose, take the couch out of use.',
        ],
        picture: 'A pilot walking round the plane before take-off. It takes a minute, and is done every time.',
        memoryAid: { title: 'Legs, locks, load', text: 'Three checks before anyone climbs on.' },
        onTheCouch: 'Press down on the couch with both hands at each end before the first client of the day.',
        simpler: 'Have clean towels, pillows and tissues ready. Clean the couch with soapy water. Check that it is solid before someone lies on it.',
      },
    ],
    questions: [
      {
        id: 'm40-q2-1',
        prompt: 'What is the quick test for couch height?',
        options: ['The top is level with your chest', 'Knuckles of a loose fist just brush the top', 'You can sit on it with your feet flat', 'It is the height of a kitchen worktop'],
        answer: 1,
        explanation: 'Knuckle height lets you lean in with straight arms and a long back. Chest height would leave you pushing with your shoulders.',
      },
      {
        id: 'm40-q2-2',
        prompt: 'Why avoid solvents on a vinyl couch?',
        options: ['They make it too clean', 'They warm the foam', 'They are the only thing that removes oil', 'They can damage the covering'],
        answer: 3,
        explanation: 'Solvents dry and crack vinyl, and cracks hold germs. Soapy water lifts oil well.',
      },
      {
        id: 'm40-q2-3',
        prompt: 'You have a very broad client today. How should you change the couch?',
        options: ['Lower it', 'Raise it', 'Tip it to one side', 'Take off the padding'],
        answer: 0,
        explanation: 'A deep body lifts your working surface higher, so a lower couch brings it back to a height where you can use your weight.',
      },
      {
        id: 'm40-q2-4',
        prompt: 'One couch leg wobbles before a session. What do you do?',
        options: ['Ask the client to lie still', 'Put a book under it', 'Do not use it until it is repaired', 'Use it for light clients only'],
        answer: 2,
        explanation: 'A collapse could badly hurt someone, whatever their weight. Report or repair it before it is used again.',
      },
    ],
  },
  {
    id: 'm40-l3-mediums',
    module: 40,
    code: '40.3',
    title: 'Oils, creams, powders, gels and waxes',
    minutes: 20,
    reviewed: true,
    sources: [ALMOND, CDERM],
    sections: [
      {
        id: 'm40-l3-types',
        heading: 'Pick the right glide',
        paragraphs: [
          'A **massage medium** lets your hands slide without dragging skin or pulling hair.',
          '**Oil**: long glide, a little goes far. Can stain and turn rancid.',
          '**Cream or lotion**: sinks in sooner, so you top up more. Good for hands, feet and faces.',
          '**Powder**: dry grip and deeper pressure, and suits oily skin. Never shake it into the air, because breathing dust is irritating.',
          '**Gel**: water-based and light, dries quickly. Less good for dry skin.',
          '**Balm or wax**: low glide and lots of grip, so good for deep and remedial work. It can pull hair. Take it out with a clean spatula, and check for nut oils.',
        ],
        picture: 'Skates, trainers and climbing boots. Oil slides, cream is in the middle, wax grips.',
        memoryAid: { title: 'More glide, less grip', text: 'Long relaxing strokes want glide. Deep slow work wants grip.' },
        onTheCouch: 'Try the same forearm stroke with oil, then with wax. You will feel why sports therapists like wax.',
        simpler: 'Oil is slippery and good for long strokes. Wax is sticky and good for deep work. Cream is in between.',
      },
      {
        id: 'm40-l3-oils',
        heading: 'The oils in your workbook',
        paragraphs: [
          'These descriptions come from your workbook. They are useful for choosing and for the exam. They are not promises that an oil treats a condition.',
          '**Sweet almond**: light, suits most skin. **Avoid with nut allergy.**',
          '**Grapeseed**: very light, no smell, suits all skin.',
          '**Apricot kernel**: light, sinks in slowly, chosen for older or sensitive skin. Apricot belongs to the same plant family group as almond, so ask before using it on someone with an almond allergy.',
          '**Avocado**: thick and rich, so blend it with a lighter oil.',
          '**Evening primrose**: rich and costly, so use it as part of a blend.',
          '**Jojoba**: really a liquid wax, suits all skin, costly.',
          '**Essential oils** are different. They are strong plant extracts, and you need aromatherapy training to use them.',
        ],
        picture: 'A paint chart from thin to thick: grapeseed, almond, apricot, jojoba, avocado.',
        memoryAid: { title: 'Grape is great for all', text: 'If you want one light oil that is not from a nut, start with grapeseed.' },
        onTheCouch: 'Stock one light nut-free oil and one wax. That covers most sports clients.',
        simpler: 'Grapeseed is light and suits most people. Almond is a nut oil, so do not use it if someone has a nut allergy.',
      },
    ],
    questions: [
      {
        id: 'm40-q3-1',
        prompt: 'Which medium gives the most grip for slow, deep work?',
        options: ['Oil', 'Balm or wax', 'Gel', 'Talc shaken into the air'],
        answer: 1,
        explanation: 'Wax has low glide, so your hands hold the tissue. Oil slides, which is better for long flowing strokes.',
      },
      {
        id: 'm40-q3-2',
        prompt: 'Which oil must you avoid with a nut allergy?',
        options: ['Grapeseed', 'Olive', 'Sunflower', 'Sweet almond'],
        answer: 3,
        explanation: 'Almond oil can keep some of the nut’s proteins, more so when it is less processed. Check waxes and blends too, as they may contain it.',
      },
      {
        id: 'm40-q3-3',
        prompt: 'Why never shake powder directly over a client?',
        options: ['The dust can irritate the lungs and eyes', 'It melts into oil', 'It stains the ceiling', 'It makes the pressure too light'],
        answer: 0,
        explanation: 'Put a little into your hands, away from faces. Clouds of dust are unpleasant for both of you.',
      },
      {
        id: 'm40-q3-4',
        prompt: 'A client asks for lavender essential oil, and you have no aromatherapy training. What do you say?',
        options: ['I’ll put it on neat', 'I’ll add a lot, as it is natural', 'I’m not trained in essential oils, so I’ll use a plain oil', 'I’ll guess a safe amount'],
        answer: 2,
        explanation: 'Essential oils are strong and can irritate skin or be unsuitable for some people. Natural does not mean safe, and your insurance may not cover you.',
      },
    ],
  },
  {
    id: 'm40-l4-oil-safety',
    module: 40,
    code: '40.4',
    title: 'Patch tests, allergy, storage and towels',
    minutes: 20,
    reviewed: true,
    sources: [ALMOND, ALLERGY, ANAPH, CDERM, COSHH, TOWELS],
    sections: [
      {
        id: 'm40-l4-patch',
        heading: 'Patch tests and allergy',
        paragraphs: [
          'Ask every client about allergies before you open a bottle, including nuts, plasters, latex and perfume.',
          '**Patch test**, as your workbook teaches it: wash and dry the crook of the elbow, put on a little of the product, leave it for 24 hours, and look for redness, itching or bumps. If it reacts, do not use it.',
          'Skin reactions can take hours or days to show, so a clear test lowers the risk but does not remove it. **Never patch test someone with a known serious allergy** to an ingredient. Just leave it out.',
          'If skin reacts in a session: stop, wipe off the product, wash with water, and cool the area with a damp cloth. Give the client the product name.',
          '**Call 999** if the lips, tongue or throat swell, breathing is hard, or they collapse. If they have an adrenaline pen, they should use it straight away.',
        ],
        picture: 'Trying one drop of paint on the back of a door before you paint the room.',
        memoryAid: { title: 'Elbow, a day, any red?', text: 'Where, how long, and what you are looking for.' },
        onTheCouch: 'Keep the full ingredients list for each product in a folder. If a client reacts, you can hand it over in seconds.',
        simpler: 'Try a little on the inside of the elbow for a day. If it goes red or itchy, do not use it. If someone cannot breathe, ring 999.',
      },
      {
        id: 'm40-l4-store',
        heading: 'Storing oil and washing towels',
        paragraphs: [
          'Keep the **safety data sheet** and the label for every product. If you decant oil, label the new bottle with the name and date.',
          'Store oil in a cool, dark place with the lid on, upright, and away from children. Your workbook says opened oils last up to about a year. If it smells sharp or like old nuts, throw it out.',
          'A full body massage takes about 20 to 25 ml. Put it in your hands first, warm it, then touch the client. Never pour leftovers back, because that spreads germs.',
          '**Oily towels can catch fire.** Oil left in cotton can heat itself up after a hot tumble dry, even with no flame. The fire service advice: use a wash and detergent that really remove oil, let the dryer finish its **cooling cycle**, shake towels out, and never pile or bag them while warm.',
        ],
        picture: 'A compost heap that steams on a cold morning. Heat builds up in the middle where nobody can see it.',
        memoryAid: { title: 'Wash well, cool down, spread out', text: 'Never stack them warm.' },
        onTheCouch: 'Take towels out only when they are cool to touch, and fold them the next day if you can.',
        simpler: 'Keep oil cool and dark with a label. Never pour used oil back. Let towels cool fully before you stack them, because oily warm towels can start a fire.',
      },
    ],
    questions: [
      {
        id: 'm40-q4-1',
        prompt: 'How long is the workbook’s patch test left on?',
        options: ['5 minutes', '24 hours', '1 hour', '2 weeks'],
        answer: 1,
        explanation: 'Many skin reactions are slow, so a few minutes is not enough. Even a clear day is not a full guarantee.',
      },
      {
        id: 'm40-q4-2',
        prompt: 'A client has had a severe reaction to nuts before. What do you do about your almond oil?',
        options: ['Patch test it on them', 'Use only a small amount', 'Use it on their back only', 'Leave it out completely and use a nut-free product'],
        answer: 3,
        explanation: 'With a known serious allergy, even a test could be dangerous. Choose something else and check that your towels and wax are nut-free.',
      },
      {
        id: 'm40-q4-3',
        prompt: 'Why can a pile of freshly dried massage towels catch fire?',
        options: ['Oil left in the cotton can heat itself up while the pile is warm', 'Cotton is naturally explosive', 'Washing powder burns', 'Static sparks from the fold'],
        answer: 0,
        explanation: 'Leftover oil reacts and gives off heat, which is trapped in a warm stack. Washing it out properly and cooling the towels prevents it.',
      },
      {
        id: 'm40-q4-4',
        prompt: 'You have poured out too much oil. What happens to the leftover?',
        options: ['Pour it back in the bottle', 'Save it for the next client', 'Throw it away', 'Use it on the couch hinges'],
        answer: 2,
        explanation: 'Oil that has been near a client may carry germs. Pouring it back would spoil the whole bottle.',
      },
    ],
  },
];
