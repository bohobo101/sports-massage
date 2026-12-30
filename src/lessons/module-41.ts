import type { Lesson } from './types';

/**
 * Module 41: Module 41: Reading the skin, and when not to massage (practice). From the Level 3 workbook, lessons 9 and 10. Facts checked by Claude against the sources below on 30 Dec 2026.
 * Written in our own words. Facts checked by Claude against the sources listed in each lesson on 30 Dec 2026.
 */
const DRY = { title: 'DermNet, Dry skin', url: 'https://dermnetnz.org/topics/dry-skin' };
const LESION = { title: 'DermNet, Terminology in dermatology', url: 'https://dermnetnz.org/topics/terminology' };
const SKIN = { title: 'OpenStax Anatomy and Physiology, 5.1 Layers of the Skin', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/5-1-layers-of-the-skin' };
const ALB = { title: 'NHS, Albinism', url: 'https://www.nhs.uk/conditions/albinism/' };
const ACNE = { title: 'NHS, Acne', url: 'https://www.nhs.uk/conditions/acne/' };
const ROS = { title: 'NHS, Rosacea', url: 'https://www.nhs.uk/conditions/rosacea/' };
const MOLE = { title: 'NHS, Moles', url: 'https://www.nhs.uk/conditions/moles/' };
const PSOR = { title: 'NHS, Psoriasis', url: 'https://www.nhs.uk/conditions/psoriasis/' };
const ECZ = { title: 'NHS, Atopic eczema', url: 'https://www.nhs.uk/conditions/atopic-eczema/' };
const CDERM = { title: 'NHS, Contact dermatitis', url: 'https://www.nhs.uk/conditions/contact-dermatitis/' };
const IMP = { title: 'NHS, Impetigo', url: 'https://www.nhs.uk/conditions/impetigo/' };
const SCAB = { title: 'NHS, Scabies', url: 'https://www.nhs.uk/conditions/scabies/' };
const RING = { title: 'NHS, Ringworm', url: 'https://www.nhs.uk/conditions/ringworm/' };
const SHING = { title: 'NHS, Shingles', url: 'https://www.nhs.uk/conditions/shingles/' };
const CSORE = { title: 'NHS, Cold sores', url: 'https://www.nhs.uk/conditions/cold-sores/' };
const CELL = { title: 'NHS, Cellulitis', url: 'https://www.nhs.uk/conditions/cellulitis/' };
const WART = { title: 'NHS, Warts and verrucas', url: 'https://www.nhs.uk/conditions/warts-and-verrucas/' };
const MILIA = { title: 'DermNet, Milium', url: 'https://dermnetnz.org/topics/milium' };
const SEBK = { title: 'DermNet, Seborrhoeic keratosis', url: 'https://dermnetnz.org/topics/seborrhoeic-keratosis' };
const HATT = { title: 'NHS, Heart attack', url: 'https://www.nhs.uk/conditions/heart-attack/' };
const MYO = { title: 'Wikipedia, Myositis ossificans', url: 'https://en.wikipedia.org/wiki/Myositis_ossificans' };
const CONTRA = { title: 'Open Exam Prep, Contraindications and medications', url: 'https://open-exam-prep.com/exams/mblex/pathology-contraindications/contraindications-medications' };
const FEVER = { title: 'NHS, High temperature (fever) in adults', url: 'https://www.nhs.uk/conditions/fever-in-adults/' };
const DVT = { title: 'NHS, Deep vein thrombosis (DVT)', url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/' };
const HBP = { title: 'NHS, High blood pressure', url: 'https://www.nhs.uk/conditions/high-blood-pressure/' };
const ANGINA = { title: 'NHS, Angina', url: 'https://www.nhs.uk/conditions/angina/' };
const HF = { title: 'NHS, Heart failure', url: 'https://www.nhs.uk/conditions/heart-failure/' };
const VARIC = { title: 'NHS, Varicose veins', url: 'https://www.nhs.uk/conditions/varicose-veins/' };
const RAY = { title: 'NHS, Raynaud’s', url: 'https://www.nhs.uk/conditions/raynauds/' };
const HAEM = { title: 'NHS, Haemophilia', url: 'https://www.nhs.uk/conditions/haemophilia/' };
const ANTIC = { title: 'NHS, Anticoagulants', url: 'https://www.nhs.uk/conditions/anticoagulants/' };
const STROKE = { title: 'NHS, Symptoms of a stroke', url: 'https://www.nhs.uk/conditions/stroke/symptoms/' };
const PN = { title: 'NHS, Peripheral neuropathy', url: 'https://www.nhs.uk/conditions/peripheral-neuropathy/' };
const DIAB = { title: 'NHS, Diabetes', url: 'https://www.nhs.uk/conditions/diabetes/' };
const MS = { title: 'NHS, Multiple sclerosis', url: 'https://www.nhs.uk/conditions/multiple-sclerosis/' };
const PARK = { title: 'NHS, Parkinson’s disease', url: 'https://www.nhs.uk/conditions/parkinsons-disease/' };
const EPI = { title: 'NHS, Epilepsy', url: 'https://www.nhs.uk/conditions/epilepsy/' };
const OSTEO = { title: 'NHS, Osteoporosis', url: 'https://www.nhs.uk/conditions/osteoporosis/' };
const RA = { title: 'NHS, Rheumatoid arthritis', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/' };
const GOUT = { title: 'NHS, Gout', url: 'https://www.nhs.uk/conditions/gout/' };
const CRUK = { title: 'Cancer Research UK, Massage therapy', url: 'https://www.cancerresearchuk.org/about-cancer/treatment/complementary-alternative-therapies/individual-therapies/massage' };
const HIV = { title: 'NHS, HIV and AIDS', url: 'https://www.nhs.uk/conditions/hiv-and-aids/' };
const CAPAC = { title: 'NHS, Mental Capacity Act', url: 'https://www.nhs.uk/conditions/social-care-and-support-guide/making-decisions-for-someone-else/mental-capacity-act/' };
const NCCIH = { title: 'NCCIH, Massage therapy: what you need to know', url: 'https://www.nccih.nih.gov/health/massage-therapy-what-you-need-to-know' };

export const MODULE_41_LESSONS: Lesson[] = [
  {
    id: 'm41-l1-skin-types',
    module: 41,
    code: '41.1',
    title: 'Skin types and skin colour',
    minutes: 15,
    reviewed: true,
    sources: [DRY, SKIN, ALB, ACNE],
    sections: [
      {
        id: 'm41-l1-types',
        heading: 'Skin types and what to use',
        paragraphs: [
          'These are everyday labels, not diagnoses. Many people are a mix.',
          '**Normal**: smooth and springy, neither dry nor shiny. Most mediums suit it.',
          '**Dry**: rough, flaky, may crack or feel tight. Nearly everyone over 60 has some. Use a richer oil or cream.',
          '**Oily**: shiny, larger pores, spots. The **sebaceous glands** are making more oil. Use a light oil, gel or powder, and keep off sore spots.',
          '**Combination**: oily in the centre of the face (the **T-zone**), drier elsewhere.',
          '**Sensitive**: stings, reddens or itches easily. Use plain, unscented products and a patch test.',
          '**Mature**: thinner, drier and less springy, with a lower amount of water-holding hyaluronic acid according to your workbook. It bruises and tears more easily, so use more glide and less drag.',
        ],
        picture: 'Fruit in a bowl: a plump grape, a dry apricot, a shiny apple, and a peach that marks when you press it.',
        memoryAid: { title: 'Feed the dry, spare the shiny', text: 'Rich products for dry skin, light ones for oily.' },
        onTheCouch: 'Feel the forearm before you choose. If your hand drags, add glide.',
        simpler: 'Dry skin needs richer oil. Oily skin needs less. Old skin is thin, so be gentle.',
      },
      {
        id: 'm41-l1-colour',
        heading: 'Skin colour, and how signs look different',
        paragraphs: [
          'Skin colour comes from **melanin** (brown to black), the red of blood, and yellow **carotene**. People have about the same number of colour-making cells. What differs is how much melanin those cells make.',
          'In **albinism** the body makes little or no melanin. Hair and skin are often very pale, skin burns easily, and eyesight is often affected.',
          'This matters for safety. Redness is a sign of inflammation, but on brown or black skin it may look purple, grey or darker brown, or not show at all. So look for heat, swelling, shine and pain, and compare both sides.',
        ],
        picture: 'A red pen on white paper, then on brown paper. It is the same ink, but it does not look the same.',
        memoryAid: { title: 'Don’t just look, feel', text: 'Heat, swelling and pain show up on every skin colour.' },
        onTheCouch: 'Use the back of your hand to compare the temperature of both calves on every client.',
        simpler: 'Skin colour depends on melanin. Redness can be hard to see on dark skin, so feel for heat and swelling too.',
      },
    ],
    questions: [
      {
        id: 'm41-q1-1',
        prompt: 'Which product suits very dry, thin skin best?',
        options: ['Powder', 'A richer oil or cream with plenty of glide', 'A quick-drying gel', 'No product, for more grip'],
        answer: 1,
        explanation: 'Dry, thin skin tears if you drag it. Powder and gel can leave it drier.',
      },
      {
        id: 'm41-q1-2',
        prompt: 'Why might inflammation be missed on dark skin?',
        options: ['Dark skin does not become inflamed', 'Dark skin is always warmer', 'Swelling never happens', 'Redness can be hard to see'],
        answer: 3,
        explanation: 'All skin can be inflamed. Only the colour change is harder to see, so check heat, swelling and pain.',
      },
      {
        id: 'm41-q1-3',
        prompt: 'What mainly makes one person’s skin darker than another’s?',
        options: ['How much melanin their cells make', 'How many layers of skin they have', 'How thick their fat is', 'How many sweat glands they have'],
        answer: 0,
        explanation: 'The number of colour-making cells is about the same in everyone. It is their output that differs.',
      },
      {
        id: 'm41-q1-4',
        prompt: 'Where is the T-zone?',
        options: ['Both shoulders and the spine', 'Toes and top of the foot', 'Forehead, nose and chin', 'The palm and the thumb'],
        answer: 2,
        explanation: 'The forehead makes the bar of the T, and the nose and chin make the stem. It tends to be oilier in combination skin.',
      },
    ],
  },
  {
    id: 'm41-l2-lesions',
    module: 41,
    code: '41.2',
    title: 'Naming what you see: skin marks',
    minutes: 15,
    reviewed: true,
    sources: [LESION, MOLE],
    sections: [
      {
        id: 'm41-l2-words',
        heading: 'The right word for the mark',
        paragraphs: [
          'A **lesion** is any single area of changed skin. Most are harmless. The right word helps you make a clear note.',
          '**Flat**: a **macule** is a small flat colour change, such as a freckle. A **patch** is a big one.',
          '**Raised and solid**: a **papule** is up to 1 cm. A **nodule** is bigger and deeper. A **plaque** is raised, wide and flat-topped.',
          '**Raised with something in it**: a **vesicle** is a small blister, and a **bulla** is a blister over 1 cm. A **pustule** holds pus.',
          '**A weal** (also spelt wheal) is a puffy, itchy bump that comes and goes, as in hives or a nettle sting.',
          '**Broken**: a **fissure** is a crack. An **ulcer** is a deeper loss of skin that heals with a scar.',
        ],
        picture: 'A landscape seen from a plane: flat fields, small hills, mountains, ponds, cracks and craters.',
        memoryAid: { title: 'Papule, pustule', text: 'A paPUle is a PUre solid bump. A PUStule has PUS in it.' },
        onTheCouch: 'On your body chart write place, size, word and change: “left shoulder blade, 4 mm brown macule, client says no change”.',
        simpler: 'Flat marks are macules. Small bumps are papules. Blisters are vesicles or bullae. Spots with pus are pustules. Deep sores are ulcers.',
      },
      {
        id: 'm41-l2-moles',
        heading: 'Moles: you may be the first to see it',
        paragraphs: [
          'You see backs that their owners never see. This is a real chance to help.',
          'Most moles are harmless: round or oval, with a smooth edge. Warning signs are a change in **size, shape or colour**, uneven edges, a mix of colours, itching, bleeding or crusting.',
          'Do not massage over a mole that worries you. Do not name a disease or frighten the client. Say “I noticed a mole here with an uneven edge. Have you seen it before? It’s worth showing a GP.”',
          'Write down what you said.',
        ],
        picture: 'A neighbour who notices your back gate is open. They tell you kindly, and you go and check.',
        memoryAid: { title: 'Changed? Get it checked', text: 'Size, shape, colour. Any change needs a GP.' },
        onTheCouch: 'Offer to take a photo on the client’s own phone, so that they can show the doctor and compare later.',
        simpler: 'You can see the client’s back and they cannot. If a mole looks odd or has changed, tell them calmly to see a GP.',
      },
    ],
    questions: [
      {
        id: 'm41-q2-1',
        prompt: 'What is a macule?',
        options: ['A blister over 1 cm', 'A small flat change in colour', 'A crack in the skin', 'A bump full of pus'],
        answer: 1,
        explanation: 'Macules cannot be felt, like a freckle. A large blister is a bulla, a crack is a fissure and a pus-filled spot is a pustule.',
      },
      {
        id: 'm41-q2-2',
        prompt: 'What is the difference between a vesicle and a bulla?',
        options: ['A bulla is solid', 'A vesicle contains pus', 'A vesicle is only found on the feet', 'Size: a bulla is a blister over 1 cm'],
        answer: 3,
        explanation: 'Both are blisters filled with fluid. Up to 1 cm is a vesicle, and larger is a bulla.',
      },
      {
        id: 'm41-q2-3',
        prompt: 'You see a mole with an uneven edge and two colours. What do you say?',
        options: ['I’ve noticed a mole here that is worth showing your GP', 'That looks like cancer', 'Nothing, to avoid worrying them', 'I’ll rub it to see if it changes'],
        answer: 0,
        explanation: 'Tell them what you see and where to go. Naming cancer is a diagnosis, and staying silent could cost them time.',
      },
      {
        id: 'm41-q2-4',
        prompt: 'A client gets a puffy, itchy bump minutes after you put on the oil. Which word fits?',
        options: ['Fissure', 'Ulcer', 'Weal', 'Plaque'],
        answer: 2,
        explanation: 'Weals are raised, itchy and come quickly, as in an allergic reaction. Stop, wipe off the oil, and watch for swelling of the face or trouble breathing.',
      },
    ],
  },
  {
    id: 'm41-l3-skin-conditions',
    module: 41,
    code: '41.3',
    title: 'Skin conditions: can I massage this?',
    minutes: 20,
    reviewed: true,
    sources: [IMP, SCAB, RING, SHING, CSORE, CELL, WART, PSOR, ECZ, CDERM, ROS, ACNE, MILIA, SEBK],
    sections: [
      {
        id: 'm41-l3-catching',
        heading: 'The ones that spread',
        paragraphs: [
          'Leave the whole massage until these have cleared, or avoid the area if it is small and covered. If you are not sure, rebook.',
          '**Impetigo**: sores that burst and leave golden-brown crusts, like stuck cornflakes. Very contagious. No massage.',
          '**Scabies**: intense itching, worse at night, with tiny lines and spots, often between the fingers. Mites spread by close skin contact. No massage until treated.',
          '**Shingles**: a painful blistering rash on **one side** of the body. No massage while it is active.',
          '**Cellulitis**: painful, hot, swollen skin, often with feeling ill. Urgent medical help. No massage.',
          '**Ringworm** and **athlete’s foot**: fungal. Avoid the area, wash your hands and change linen. A pharmacist can help.',
          '**Cold sores**: contagious until they heal. Do not touch the face.',
          '**Warts and verrucas**: avoid the spot.',
        ],
        picture: 'Wet paint signs. Some mean “do not enter the room”, some mean “do not touch this wall”.',
        memoryAid: { title: 'Crust, itch, one side, hot', text: 'Impetigo, scabies, shingles, cellulitis: the four that cancel the session.' },
        onTheCouch: 'If you find one part way through, stop, wash your hands, explain calmly, and strip the couch.',
        simpler: 'Some skin problems can be caught. Do not massage someone with impetigo, scabies, shingles or hot swollen skin.',
      },
      {
        id: 'm41-l3-not-catching',
        heading: 'The ones that do not spread',
        paragraphs: [
          'Clients with these are often embarrassed. Your calm face matters.',
          '**Psoriasis**: dry, flaky patches with silvery scales. Not catching.',
          '**Eczema**: dry, itchy, cracked skin. Not catching. **Contact dermatitis** is a type set off by something touching the skin, so check your products.',
          '**Rosacea**: redness and tiny broken vessels on the face. Heat, friction and products can sting.',
          '**Acne**: spots and oily skin on the face, chest and back. Keep off sore spots.',
          '**Milia** are tiny white bumps, usually harmless. **Seborrhoeic warts** are waxy, stuck-on looking marks that come with age. If one is new or changing, suggest a GP.',
          'If the skin is **whole and comfortable**, you can massage with a plain product the client already gets on with. If it is **broken, weeping or sore**, avoid that area.',
        ],
        picture: 'A cracked pavement. Walk where it is sound and step round the holes.',
        memoryAid: { title: 'Whole skin, go. Broken skin, no', text: 'The one-line test for conditions that do not spread.' },
        onTheCouch: 'Say “is it all right if I work over this, or shall I leave it?” It hands control to the client.',
        simpler: 'Psoriasis and eczema cannot be caught. You can massage if the skin is not sore or broken. Ask first.',
      },
    ],
    questions: [
      {
        id: 'm41-q3-1',
        prompt: 'Golden-brown crusts around the mouth, “like cornflakes”. What do you do?',
        options: ['Massage everywhere except the feet', 'Do not massage, and suggest a pharmacist or GP', 'Cover it with oil', 'Pick off the crusts'],
        answer: 1,
        explanation: 'That description fits impetigo, which spreads very easily. Rebook for when it has cleared.',
      },
      {
        id: 'm41-q3-2',
        prompt: 'Which of these can you NOT catch from a client?',
        options: ['Scabies', 'Ringworm', 'Impetigo', 'Psoriasis'],
        answer: 3,
        explanation: 'In psoriasis the skin makes new cells too quickly. The other three are caused by mites, fungi and bacteria, and they spread by contact.',
      },
      {
        id: 'm41-q3-3',
        prompt: 'A blistering, painful rash runs round one side of a client’s ribs. What does that suggest?',
        options: ['Shingles, so do not massage and suggest they get advice quickly', 'Eczema, so use a rich cream', 'A muscle strain, so use friction', 'Sunburn, so work lightly'],
        answer: 0,
        explanation: 'One-sided is the clue. The NHS says to get advice from a pharmacist or 111 as soon as possible.',
      },
      {
        id: 'm41-q3-4',
        prompt: 'A client has patches of eczema that are dry but not broken. What is sensible?',
        options: ['Refuse all massage for life', 'Use strong scented oil', 'Ask what products suit them and work gently if they are happy', 'Scrub the patches'],
        answer: 2,
        explanation: 'Eczema does not spread and whole skin can be touched. Scent and scrubbing can set it off.',
      },
    ],
  },
  {
    id: 'm41-l4-types',
    module: 41,
    code: '41.4',
    title: 'Local, total, caution: the full set',
    minutes: 20,
    reviewed: true,
    sources: [CONTRA, FEVER, CAPAC],
    sections: [
      {
        id: 'm41-l4-four',
        heading: 'Sorting the words',
        paragraphs: [
          'Lesson 21.2 gave you three groups. Your workbook adds a few more words.',
          '**Caution**: go ahead, but change something, such as position, pressure or medium.',
          '**Local contraindication**: avoid that area, treat the rest. Examples: a bruise, a wound, a wart, a new sprain.',
          '**Systemic or total contraindication**: the whole body is affected. No massage today. Examples: fever, flu, diarrhoea, chickenpox, measles, mumps.',
          '**Absolute contraindication**: the danger is much greater than any benefit. Example: a suspected clot.',
          '**Chronic absolute**: your workbook’s term for a long-term illness where massage could make things worse, such as kidney failure, unless their medical team agrees.',
          '**Consent matters too.** Someone who is drunk, drugged or cannot understand what you are offering cannot agree to it. For adults, assume they can decide unless there is reason to think otherwise.',
        ],
        picture: 'Road signs: slow down, road closed ahead, city closed, bridge out.',
        memoryAid: { title: 'Change it, skip it, cancel it, refer it', text: 'Caution, local, total, absolute.' },
        onTheCouch: 'Put a small letter next to each item on your form: C, L, T or A. Your plan then writes itself.',
        simpler: 'Sometimes you adapt. Sometimes you skip one spot. Sometimes you cancel. If it is dangerous, send them to a doctor.',
      },
      {
        id: 'm41-l4-places',
        heading: 'Danger spots on any body',
        paragraphs: [
          'Some places have nerves, vessels or organs close to the surface. Go lightly or keep off, even in a healthy client.',
          '**Front and side of the neck**: big arteries and nerves. **Armpit.** **Front of the elbow.** **Inner elbow** (funny bone nerve). **Groin**, high on the inner thigh. **Back of the knee.** **Kidney area.** **Tummy**: the aorta runs in front of the spine. **Notch at the bottom of the throat.**',
          'If you feel a pulse under your fingers, move. If the client feels tingling or an electric shock, move.',
        ],
        picture: 'Cables and pipes behind a wall. You do not drill where they run.',
        memoryAid: { title: 'If it beats or buzzes, back off', text: 'A pulse or tingling means wrong place.' },
        onTheCouch: 'Find the soft hollow behind your own knee. Now imagine your elbow there, and you will never put it on a client.',
        simpler: 'Do not press hard on the throat, armpit, elbow crease, groin, behind the knee or over the kidneys. If you feel a pulse, move.',
      },
      {
        id: 'm41-l4-medicines',
        heading: 'Medicines that change your pressure',
        paragraphs: [
          'Always ask “what do you take?” Never tell anyone to stop.',
          '**Blood thinners** (warfarin, rivaroxaban, heparin): bruise and bleed easily. Light pressure, no deep work.',
          '**Painkillers and anti-inflammatories**: the client may not feel that you are pressing too hard.',
          '**Long-term steroids**: skin and other tissue can become fragile. Go lighter.',
          '**Muscle relaxants**: feedback is dulled.',
        ],
        picture: 'A smoke alarm with a sock over it. The client’s pain alarm is quieter, so you have to watch more closely.',
        memoryAid: { title: 'Thin, numb, weak', text: 'Blood thinned, pain numbed, tissue weakened. All three mean lighter.' },
        onTheCouch: 'Ask when they took their last painkiller. If it was an hour ago, their “that’s fine” may not be reliable.',
        simpler: 'Some medicines make people bruise. Some hide pain. Ask, and press less.',
      },
    ],
    questions: [
      {
        id: 'm41-q4-1',
        prompt: 'A client has a new bruise on the thigh and feels well. What is this?',
        options: ['An absolute contraindication', 'A local contraindication', 'Not a concern, so press on it', 'A reason to call 999'],
        answer: 1,
        explanation: 'Leave the bruise alone and treat elsewhere. It would be different if they bruise a lot without knowing why, which needs a GP.',
      },
      {
        id: 'm41-q4-2',
        prompt: 'What should you do with a client who has a temperature of 38.5°C?',
        options: ['Massage with less oil', 'Only massage the legs', 'Warm the room and carry on', 'Rebook for when they are well'],
        answer: 3,
        explanation: 'A temperature of 38°C or more usually means infection. That affects the whole body, so it is not solved by skipping one area.',
      },
      {
        id: 'm41-q4-3',
        prompt: 'Why use lighter pressure with someone on warfarin?',
        options: ['They bruise and bleed more easily', 'Their skin is always oily', 'Their muscles are stronger', 'It cancels the medicine'],
        answer: 0,
        explanation: 'Anticoagulants slow clotting, so deep pressure could cause a serious bruise. Massage does not cancel the medicine.',
      },
      {
        id: 'm41-q4-4',
        prompt: 'You feel a pulse beating under your thumb behind the knee. What now?',
        options: ['Press harder to release it', 'Hold for 90 seconds', 'Move off that spot', 'Rub across it'],
        answer: 2,
        explanation: 'A pulse means an artery. The space behind the knee also holds nerves, so it is one of the danger spots.',
      },
    ],
  },
  {
    id: 'm41-l5-heart',
    module: 41,
    code: '41.5',
    title: 'Heart, blood and circulation',
    minutes: 20,
    reviewed: true,
    sources: [HBP, ANGINA, HATT, HF, VARIC, RAY, HAEM, ANTIC, DVT, STROKE, CONTRA],
    sections: [
      {
        id: 'm41-l5-circulation',
        heading: 'The circulation list',
        paragraphs: [
          '**High blood pressure**: often has no symptoms. If it is **treated and stable**, gentle massage is usually a caution. If it is **very high or not controlled**, no massage until a doctor agrees. Your workbook lists it as a full contraindication, so follow that in the exam.',
          '**Heart failure, angina, recent heart attack**: medical agreement first. Someone with heart failure may not be able to lie flat. Leg swelling from the heart is not to be pushed upward.',
          '**DVT, a clot in a vein**: never massage. Same-day medical help.',
          '**Varicose veins**: no pressure on or just below the vein. Lighter strokes elsewhere are usually fine.',
          '**Raynaud’s**: fingers and toes change colour in the cold. Keep them warm and be gentle. If it is caused by another illness, ask for medical advice.',
          '**Haemophilia** or blood thinners: bleeding risk. Medical agreement, and nothing deep.',
        ],
        picture: 'A plumbing system. You would not hammer on a pipe that is blocked, bulging or leaking.',
        memoryAid: { title: 'Blocked, bulging, bleeding', text: 'Clot, varicose vein, haemophilia. Hands off the pipe.' },
        onTheCouch: 'Ask “do you know your last blood pressure reading, and is it under control?” It is more useful than “do you have blood pressure?”',
        simpler: 'Do not massage a clot. Do not press on varicose veins. Ask for a doctor’s advice with heart trouble.',
      },
      {
        id: 'm41-l5-emergency',
        heading: 'When to ring 999',
        paragraphs: [
          '**Stroke**: think **FAST**. **F**ace drooping, **A**rm weak, **S**peech slurred, **T**ime to call 999. Call even if it goes away.',
          '**Heart attack**: chest pain that does not stop, which may spread to the arm, neck, jaw or back, with sweating, sickness or breathlessness.',
          '**Clot in the lung**: sudden breathlessness or chest pain, perhaps with a swollen leg.',
          'Stop, call 999, stay with them, and unlock the door for the crew. Do not let them drive.',
          'After a stroke, months later, massage may be possible with their medical team’s agreement. Feeling may be changed on one side, so they may not notice if you press too hard.',
        ],
        picture: 'A fire drill. You practise it so that your hands know what to do.',
        memoryAid: { title: 'FAST', text: 'Face, Arms, Speech, Time.' },
        onTheCouch: 'Write FAST and your room’s address on one card, and keep it on the trolley.',
        simpler: 'A drooping face, weak arm or slurred speech means ring 999. So does chest pain that will not stop.',
      },
    ],
    questions: [
      {
        id: 'm41-q5-1',
        prompt: 'A client’s left arm goes weak and their speech slurs during a session. It passes in five minutes. What do you do?',
        options: ['Finish the massage gently', 'Call 999', 'Ask them to see a GP next week', 'Give them a sweet drink and rebook'],
        answer: 1,
        explanation: 'Stroke signs that go away still need emergency help. The NHS says to call even if they have stopped.',
      },
      {
        id: 'm41-q5-2',
        prompt: 'How do you work with varicose veins?',
        options: ['Rub the vein firmly to empty it', 'Use percussion along it', 'Refuse to touch any part of the client', 'Keep pressure off the vein and the area just below it'],
        answer: 3,
        explanation: 'The vein wall is stretched and the valves leak. It is a local contraindication, so the rest of the body can usually be treated.',
      },
      {
        id: 'm41-q5-3',
        prompt: 'A client’s blood pressure is high and they have stopped taking their tablets. What is safest?',
        options: ['No massage until a doctor has agreed', 'Deep massage to bring it down', 'A normal session, as they feel fine', 'Only upper body work'],
        answer: 0,
        explanation: 'High blood pressure often has no symptoms, so feeling fine tells you little. Uncontrolled means medical advice first.',
      },
      {
        id: 'm41-q5-4',
        prompt: 'Which sign fits DVT?',
        options: ['Both calves aching after a run', 'A bruise from a kick that is fading', 'One calf that is swollen, warm and painful', 'Cramp that stops with stretching'],
        answer: 2,
        explanation: 'One-sided swelling with warmth and pain is the pattern to fear. It needs same-day help and no massage.',
      },
    ],
  },
  {
    id: 'm41-l6-nerves-joints',
    module: 41,
    code: '41.6',
    title: 'Nerves, bones and joints',
    minutes: 20,
    reviewed: true,
    sources: [PN, DIAB, MS, PARK, EPI, OSTEO, RA, GOUT, MYO, CONTRA],
    sections: [
      {
        id: 'm41-l6-nerve',
        heading: 'Nerve and brain conditions',
        paragraphs: [
          '**Numb or changed feeling**: do not use pressure where a client cannot feel it. If nobody knows the cause, refer first.',
          '**Diabetes**: too much sugar over time can damage nerves, often in the feet. Check for cuts the client has not felt, avoid injection sites, and ask what they do if their sugar drops.',
          '**Multiple sclerosis**: numbness, spasms, tiredness and flare-ups. Avoid massage in a flare-up. In steady times, gentle work with their team’s agreement.',
          '**Parkinson’s**: stiff muscles, tremor and slow movement. Medical agreement, gentle work, and extra help on and off the couch.',
          '**Epilepsy**: ask what sets off a seizure, and what to do if one happens. If they have one: protect them from falling, do not hold them down, time it. Call 999 if it goes on longer than usual for them, or more than 5 minutes if you do not know.',
        ],
        picture: 'A phone line with crackle on it. The message that you are pressing too hard may not get through.',
        memoryAid: { title: 'Can’t feel it? Don’t press it', text: 'One rule for every condition with numbness.' },
        onTheCouch: 'Test feeling with a light touch on both feet before you start, and note any difference.',
        simpler: 'If a person cannot feel a place, do not press there. Ask people with epilepsy or diabetes what helps them.',
      },
      {
        id: 'm41-l6-bone-joint',
        heading: 'Bones and joints',
        paragraphs: [
          '**Osteoporosis**: weak bones that break easily, often with no warning. Medical advice first, light pressure, no percussion, no strong stretching, and help with turning over.',
          '**New fracture**: leave the area until it is healed and cleared. You can treat elsewhere.',
          '**New sprain or strain**: avoid the area in the first days.',
          '**Osteoarthritis**: fine to work round the joint when it is calm. Leave it alone when hot and swollen.',
          '**Rheumatoid arthritis**: an immune condition that makes joints swell, in flares. No massage on a joint in a flare. Be very gentle near the neck and get medical advice.',
          '**Gout**: a sudden, very painful, hot joint, often the big toe. Do not touch it.',
          '**Myositis ossificans**: bone forming in a muscle after a hard knock. A firm, painful lump after a dead leg means no massage, and a check-up.',
          '**Hot, swollen joint with a fever** could be an infection in the joint. Urgent medical help.',
        ],
        picture: 'A china cup, a cracked mug, and a kettle that has just boiled. You handle each one differently.',
        memoryAid: { title: 'Hot joint, hands off', text: 'Works for gout, a flare and infection alike.' },
        onTheCouch: 'Lower the couch and give older clients time and a hand to turn. More harm comes from a fall than from a stroke of your palm.',
        simpler: 'Weak bones need light hands. Never massage a hot, swollen joint. Leave new breaks and sprains alone.',
      },
    ],
    questions: [
      {
        id: 'm41-q6-1',
        prompt: 'A client with diabetes cannot feel your touch on the sole. What do you do?',
        options: ['Press harder until they feel it', 'Avoid pressure there and suggest they tell their diabetes team', 'Use hot towels to wake it up', 'Ignore it and carry on'],
        answer: 1,
        explanation: 'Without feeling, they cannot warn you about too much pressure or heat. Loss of feeling in the feet also needs checking.',
      },
      {
        id: 'm41-q6-2',
        prompt: 'Which technique should you leave out with osteoporosis?',
        options: ['Light effleurage', 'Slow holding', 'Gentle stroking of the hands', 'Heavy percussion'],
        answer: 3,
        explanation: 'Weak bones can break with strong force. Light, slow strokes with medical agreement are the usual plan.',
      },
      {
        id: 'm41-q6-3',
        prompt: 'A joint is hot, swollen and very painful, and the client feels shivery. What is right?',
        options: ['Urgent medical help and no massage', 'Ice and deep friction', 'Stretch the joint', 'Rebook in a month'],
        answer: 0,
        explanation: 'A hot joint with fever could be infected, and that needs fast treatment. Even gout, which is safer, should not be touched.',
      },
      {
        id: 'm41-q6-4',
        prompt: 'A client with epilepsy has a seizure on the couch. What should you NOT do?',
        options: ['Time how long it lasts', 'Stop them falling', 'Hold them down', 'Move hard objects away'],
        answer: 2,
        explanation: 'Holding someone can injure them. Keep them safe, time it, and call 999 if it runs past their usual length or five minutes.',
      },
    ],
  },
  {
    id: 'm41-l7-others',
    module: 41,
    code: '41.7',
    title: 'Cancer, infections, pregnancy and the GP letter',
    minutes: 20,
    reviewed: true,
    sources: [CRUK, HIV, NCCIH, CONTRA, CAPAC],
    sections: [
      {
        id: 'm41-l7-conditions',
        heading: 'Cancer, HIV and everyday bugs',
        paragraphs: [
          '**Cancer**: there is no proof that massage spreads it. It is still not a normal session. The client should ask their cancer doctor or nurse first. No deep pressure. Keep off tumours, broken or bruised skin, and any area having radiotherapy. Swelling called **lymphoedema** needs a specialist. Extra training is wise.',
          '**HIV**: it does not spread through touch. Someone on effective treatment with an undetectable level cannot pass it on. Normal hygiene is enough. Cover any cut on your hands, as you would with everyone.',
          '**Hepatitis, chickenpox, measles, mumps, flu, colds**: no massage until they are better and no longer infectious.',
          '**Unknown lump**: keep off it and suggest a GP.',
          '**Allergies**: find out what sets them off, and leave it out.',
          '**Pregnancy**: trained therapists only. See lesson 37.4.',
        ],
        picture: 'A thoughtful host. Nobody is turned away at the door without a reason, and everyone gets what suits them.',
        memoryAid: { title: 'Ask the team, go light, avoid the site', text: 'Three steps for a client with cancer.' },
        onTheCouch: 'Treat everybody as if they could have an infection. Then you never need to act differently with one person.',
        simpler: 'You cannot catch HIV by touching someone. People with cancer can have gentle massage if their medical team says yes.',
      },
      {
        id: 'm41-l7-letter',
        heading: 'Writing to a GP',
        paragraphs: [
          'When you need medical advice, first ask the client to agree. Then either they ask their GP, or you write.',
          '**A good letter has**: your name, qualification and contact details; the date; the doctor’s name; the client’s name and date of birth; why they came; what you found; what you plan to do; the possible risks and how you would lower them; and a clear question. Sign it and keep a copy.',
          'A doctor may not be willing to sign “permission” for you. Ask instead: “Is there any medical reason not to go ahead, or anything I should change?”',
          'Your workbook mentions a signed **indemnity form** in place of medical advice. Be careful. A signature does not make an unsafe treatment safe, and your insurer may not accept it.',
          'If you find something during a session: stop, explain without alarming them, point them to help, and write it down.',
        ],
        picture: 'A good parcel label: who it is from, who it is to, what is inside, and what to do with it.',
        memoryAid: { title: 'Who, what, plan, ask', text: 'Who we are, what I found, what I plan, what I need from you.' },
        onTheCouch: 'Make a template now with gaps to fill in. A letter then takes five minutes.',
        simpler: 'Ask the client first. Then write to the doctor and say what you saw, what you plan, and what you want to know. Keep a copy.',
      },
    ],
    questions: [
      {
        id: 'm41-q7-1',
        prompt: 'A client tells you they have HIV and are on treatment. What changes?',
        options: ['You must wear two pairs of gloves', 'Nothing beyond your normal good hygiene', 'You must refuse them', 'You must tell the next client'],
        answer: 1,
        explanation: 'HIV is not passed on by touch. Refusing could be discrimination, and telling anyone else would break confidentiality.',
      },
      {
        id: 'm41-q7-2',
        prompt: 'What should you say to a client who has cancer and wants a massage?',
        options: ['Massage will spread it', 'Deep work will help break it up', 'No therapist can ever treat you', 'Please check with your cancer team first, and I’ll keep it light'],
        answer: 3,
        explanation: 'No research has proved that massage spreads cancer. Deep pressure and treatment areas should be avoided, and their team knows the details.',
      },
      {
        id: 'm41-q7-3',
        prompt: 'Which is the best question to put to a GP?',
        options: ['Is there any medical reason not to go ahead, or anything I should change?', 'Please sign to take the blame', 'Can I do what I like?', 'What is wrong with my client?'],
        answer: 0,
        explanation: 'It is clear and quick to answer. A doctor may not accept responsibility for your treatment, and asking for a full diagnosis is not what the letter is for.',
      },
      {
        id: 'm41-q7-4',
        prompt: 'A client offers to sign a form so you will massage a suspected clot. What do you do?',
        options: ['Accept, because they have signed', 'Do a shorter session', 'Refuse, and send them for urgent medical help', 'Ask them to sign twice'],
        answer: 2,
        explanation: 'The clot does not care about the signature. You still have a duty of care, and your insurer may not cover you.',
      },
    ],
  },
];
