import type { Lesson } from './types';

/**
 * Module 44: Module 44: Hands, feet, skin extras and textbook words. Fills the last small gaps found by comparing both syllabuses with the app. Facts checked by Claude against the sources below on 30 Dec 2026.
 * Written in our own words. Facts checked by Claude against the sources listed in each lesson on 30 Dec 2026.
 */
const UPARM = { title: 'OpenStax Anatomy and Physiology, 11.5 Muscles of the Pectoral Girdle and Upper Limbs', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs' };
const PT = { title: 'Wikipedia, Pronator teres muscle', url: 'https://en.wikipedia.org/wiki/Pronator_teres_muscle' };
const SUP = { title: 'Wikipedia, Supinator muscle', url: 'https://en.wikipedia.org/wiki/Supinator_muscle' };
const EXTDIG = { title: 'Wikipedia, Extensor digitorum muscle', url: 'https://en.wikipedia.org/wiki/Extensor_digitorum_muscle' };
const ECRB = { title: 'Wikipedia, Extensor carpi radialis brevis muscle', url: 'https://en.wikipedia.org/wiki/Extensor_carpi_radialis_brevis_muscle' };
const OPP = { title: 'Wikipedia, Opponens pollicis muscle', url: 'https://en.wikipedia.org/wiki/Opponens_pollicis_muscle' };
const HYPO = { title: 'Wikipedia, Hypothenar eminence', url: 'https://en.wikipedia.org/wiki/Hypothenar_eminence' };
const CORAC = { title: 'Wikipedia, Coracobrachialis muscle', url: 'https://en.wikipedia.org/wiki/Coracobrachialis_muscle' };
const LOLEG = { title: 'OpenStax Anatomy and Physiology, 11.6 Muscles of the Pelvic Girdle and Lower Limbs', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs' };
const EXTDL = { title: 'Wikipedia, Extensor digitorum longus muscle', url: 'https://en.wikipedia.org/wiki/Extensor_digitorum_longus_muscle' };
const EHL = { title: 'Wikipedia, Extensor hallucis longus muscle', url: 'https://en.wikipedia.org/wiki/Extensor_hallucis_longus_muscle' };
const FHL = { title: 'Wikipedia, Flexor hallucis longus muscle', url: 'https://en.wikipedia.org/wiki/Flexor_hallucis_longus_muscle' };
const FDL = { title: 'Wikipedia, Flexor digitorum longus muscle', url: 'https://en.wikipedia.org/wiki/Flexor_digitorum_longus_muscle' };
const PLANT = { title: 'Wikipedia, Plantaris muscle', url: 'https://en.wikipedia.org/wiki/Plantaris_muscle' };
const ACC = { title: 'OpenStax Anatomy and Physiology, 5.2 Accessory Structures of the Skin', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/5-2-accessory-structures-of-the-skin' };
const ACID = { title: 'Wikipedia, Acid mantle', url: 'https://en.wikipedia.org/wiki/Acid_mantle' };
const GOOSE = { title: 'Wikipedia, Goose bumps', url: 'https://en.wikipedia.org/wiki/Goose_bumps' };
const DESQ = { title: 'Wikipedia, Desquamation', url: 'https://en.wikipedia.org/wiki/Desquamation' };
const ERYTH = { title: 'Wikipedia, Erythema', url: 'https://en.wikipedia.org/wiki/Erythema' };
const LORD = { title: 'Wikipedia, Lordosis', url: 'https://en.wikipedia.org/wiki/Hyperlordosis' };
const VALG = { title: 'Wikipedia, Genu valgum', url: 'https://en.wikipedia.org/wiki/Genu_valgum' };
const VARU = { title: 'Wikipedia, Genu varum', url: 'https://en.wikipedia.org/wiki/Genu_varum' };
const NECK = { title: 'Wikipedia, Neck pain', url: 'https://en.wikipedia.org/wiki/Neck_pain' };
const LBP = { title: 'Wikipedia, Low back pain', url: 'https://en.wikipedia.org/wiki/Low_back_pain' };
const NEURA = { title: 'Wikipedia, Neurapraxia', url: 'https://en.wikipedia.org/wiki/Neurapraxia' };
const HYPERM = { title: 'NHS, Joint hypermobility syndrome', url: 'https://www.nhs.uk/conditions/joint-hypermobility-syndrome/' };
const GROUND = { title: 'Wikipedia, Ground substance', url: 'https://en.wikipedia.org/wiki/Ground_substance' };
const VISCO = { title: 'Wikipedia, Viscoelasticity', url: 'https://en.wikipedia.org/wiki/Viscoelasticity' };
const CST = { title: 'Wikipedia, Craniosacral therapy', url: 'https://en.wikipedia.org/wiki/Craniosacral_therapy' };
const ENDO1 = { title: 'Kaada and Torsteinbø 1989, Beta-endorphins in connective tissue massage (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/2526775/' };
const ENDO2 = { title: 'Day and colleagues 1987, Effect of massage on beta-endorphin (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/2954166/' };
const CORE = { title: 'Wikipedia, Core stability', url: 'https://en.wikipedia.org/wiki/Core_stability' };
const HIPEX = { title: 'OrthoInfo, Hip Conditioning Program', url: 'https://www.orthoinfo.org/en/recovery/hip-conditioning-program/' };
const SHEX = { title: 'OrthoInfo, Rotator Cuff and Shoulder Conditioning Program', url: 'https://orthoinfo.aaos.org/en/recovery/rotator-cuff-and-shoulder-conditioning-program/' };
const FOAM = { title: 'Skinner and others 2020, Foam rolling review (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/32825976/' };
const FOAMW = { title: 'Wikipedia, Foam roller', url: 'https://en.wikipedia.org/wiki/Foam_roller' };
const WATER = { title: 'Kwok and others 2022, Deep water running review (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/35954790/' };

export const MODULE_44_LESSONS: Lesson[] = [
  {
    id: 'm44-l1-forearm-hand',
    module: 44,
    code: '44.1',
    title: 'Forearm and hand muscles',
    minutes: 20,
    reviewed: true,
    sources: [UPARM, PT, SUP, EXTDIG, ECRB, OPP, HYPO, CORAC],
    sections: [
      {
        id: 'm44-l1-turners',
        heading: 'The muscles that turn your palm',
        paragraphs: [
          '**Pronator teres** crosses the front of the forearm near the elbow. It turns the palm down and helps bend the elbow. Think of pouring from a jug.',
          '**Supinator** wraps around the top of the radius at the back of the forearm. It turns the palm up. The deep branch of the radial nerve runs between its two layers.',
          'Higher up, **coracobrachialis** runs from the coracoid process of the shoulder blade to the middle of the inner arm bone. It bends the arm forwards and draws it in to the side.',
        ],
        picture: 'A towel being wrung out: one hand twists it one way, the other twists it back.',
        memoryAid: { title: 'Supinator holds soup', text: 'Palm up, you can hold a bowl of soup. Pronate and you pour it out.' },
        onTheCouch: 'Work the front of the forearm with it resting palm up, then turn it palm down to reach the back. Keep pressure light near the elbow, where nerves run close to the muscles.',
        simpler: 'One forearm muscle turns your palm down and another turns it up.',
      },
      {
        id: 'm44-l1-long-ones',
        heading: 'Reading the long names',
        paragraphs: [
          'Forearm names are instructions. **Extensor carpi radialis brevis** means: extends, at the wrist (carpi), on the radius side, the short one.',
          '**Extensor digitorum** straightens the fingers and helps extend the wrist. You use it to let go of something. **Flexor digitorum superficialis** does the reverse and bends the fingers, as in typing.',
        ],
        picture: 'A postal address read one line at a time: what it does, where, which side, and how long.',
        memoryAid: { title: 'Digits and carpals', text: 'Digitorum means digits. Carpi means carpals, the wrist bones.' },
        onTheCouch: 'Ask the client to lift their fingers as if playing a piano. You will feel extensor digitorum move on the back of the forearm.',
        simpler: 'Long muscle names tell you what the muscle does and where. Digitorum is about fingers. Carpi is about the wrist.',
      },
      {
        id: 'm44-l1-pads',
        heading: 'The two pads of the palm',
        paragraphs: [
          'The **thenar** muscles make the fleshy pad at the base of the thumb, and they move the thumb. One of them, **opponens pollicis**, brings the thumb across to meet the fingers, which lets you pick up a coin.',
          'The **hypothenar** muscles make the pad on the little finger side, and they move the little finger.',
        ],
        picture: 'Two cushions on the palm: a big one under the thumb and a slim one under the little finger.',
        memoryAid: { title: 'Thenar, thumb', text: 'Both start with TH. Hypothenar is the other side.' },
        onTheCouch: 'These are your own working muscles too. If the pad of your thumb aches after a treatment, use your forearm or a loose fist more.',
        simpler: 'The pad under your thumb moves your thumb. The pad on the other side moves your little finger.',
      },
    ],
    questions: [
      {
        id: 'm44-q1-1',
        prompt: 'Which muscle turns the palm up?',
        options: ['Pronator teres', 'Supinator', 'Extensor digitorum', 'Coracobrachialis'],
        answer: 1,
        explanation: 'Supinator turns the palm up, as if holding soup. Pronator teres does the opposite, extensor digitorum straightens the fingers, and coracobrachialis moves the upper arm.',
      },
      {
        id: 'm44-q1-2',
        prompt: 'What does extensor digitorum do?',
        options: ['Bends the elbow', 'Turns the palm down', 'Pulls the thumb across the palm', 'Straightens the fingers'],
        answer: 3,
        explanation: 'Extensor means straightener and digitorum means of the digits. Bending the elbow and turning the palm down are jobs for pronator teres, and the thumb has its own small muscles.',
      },
      {
        id: 'm44-q1-3',
        prompt: 'Which muscle brings the thumb across to meet the fingertips?',
        options: ['Opponens pollicis', 'Supinator', 'The hypothenar group', 'Extensor carpi radialis brevis'],
        answer: 0,
        explanation: 'Opponens opposes the thumb to the fingers. The hypothenar group moves the little finger, supinator turns the palm up, and extensor carpi radialis brevis works the wrist.',
      },
      {
        id: 'm44-q1-4',
        prompt: 'Where are the hypothenar muscles?',
        options: ['At the base of the thumb', 'On the back of the forearm', 'On the little finger side of the palm', 'Between the shoulder blades'],
        answer: 2,
        explanation: 'They form the pad on the little finger side. The pad at the base of the thumb is the thenar group.',
      },
    ],
  },
  {
    id: 'm44-l2-lower-leg-foot',
    module: 44,
    code: '44.2',
    title: 'Toe movers and other small leg muscles',
    minutes: 15,
    reviewed: true,
    sources: [LOLEG, EXTDL, EHL, FHL, FDL, PLANT],
    sections: [
      {
        id: 'm44-l2-lifters',
        heading: 'The toe lifters at the front',
        paragraphs: [
          '**Hallux** is the big toe, so hallucis means of the big toe. **Extensor hallucis longus** lifts the big toe. **Extensor digitorum longus** lifts the other four toes.',
          'Both sit at the front of the lower leg with tibialis anterior, and both help lift the foot. They keep your toes clear of the stairs.',
        ],
        picture: 'Two puppet strings down the shin: one to the big toe and one that splits into four.',
        memoryAid: { title: 'Hallux, the head of the toes', text: 'One hallux on each foot, the biggest. Digitorum covers the four little digits.' },
        onTheCouch: 'Ask the client to lift only the big toe. The cord that stands up on top of the foot is the tendon of extensor hallucis longus.',
        simpler: 'One front muscle lifts the big toe. Another lifts the rest. They stop you tripping.',
      },
      {
        id: 'm44-l2-benders',
        heading: 'The toe benders at the back',
        paragraphs: [
          'Deep under the calf are three muscles. **Flexor hallucis longus** bends the big toe, which you use to push off. **Flexor digitorum longus** bends the other toes. **Tibialis posterior** is the strongest of the three.',
          '**Plantaris** is a tiny muscle belly behind the knee with the longest tendon in the body. It weakly helps point the foot, and roughly one person in ten doesn’t have one.',
        ],
        picture: 'A long shoelace tied to a small bead: plantaris is the bead and its tendon is the lace.',
        memoryAid: { title: 'Tom, Dick and Harry', text: 'Tibialis posterior, flexor Digitorum longus, flexor Hallucis longus: the three deep ones.' },
        onTheCouch: 'You reach these deep muscles through the calf, so warm the calf first and sink in slowly. Never press deeply into a hot, swollen, painful calf: stop and get it checked, because it could be a clot.',
        simpler: 'Deep calf muscles bend your toes and help you push off the ground.',
      },
    ],
    questions: [
      {
        id: 'm44-q2-1',
        prompt: 'What does extensor hallucis longus lift?',
        options: ['The four smaller toes', 'The big toe', 'The heel', 'The kneecap'],
        answer: 1,
        explanation: 'Hallucis means of the big toe. Extensor digitorum longus lifts the other four.',
      },
      {
        id: 'm44-q2-2',
        prompt: 'Which muscle bends the big toe as you push off?',
        options: ['Extensor hallucis longus', 'Plantaris', 'Tibialis anterior', 'Flexor hallucis longus'],
        answer: 3,
        explanation: 'Flexor bends and hallucis is the big toe. The extensor lifts it, and tibialis anterior lifts the foot.',
      },
      {
        id: 'm44-q2-3',
        prompt: 'What is special about plantaris?',
        options: ['It has a very long tendon and some people don’t have it', 'It is the strongest calf muscle', 'It straightens the knee', 'It lifts the four small toes'],
        answer: 0,
        explanation: 'Its belly is short, its tendon is the longest in the body, and it is missing in some people. The big calf muscles do most of the work.',
      },
      {
        id: 'm44-q2-4',
        prompt: 'Which three muscles make up the deep toe and foot benders in this lesson?',
        options: ['Gastrocnemius, soleus and plantaris', 'Tibialis anterior and the two toe extensors', 'Tibialis posterior, flexor digitorum longus and flexor hallucis longus', 'The two fibularis muscles and soleus'],
        answer: 2,
        explanation: 'Those are Tom, Dick and Harry. Gastrocnemius, soleus and plantaris lie nearer the surface, and tibialis anterior is at the front.',
      },
    ],
  },
  {
    id: 'm44-l3-skin-extras',
    module: 44,
    code: '44.3',
    title: 'Skin extras: oil, goosebumps and redness',
    minutes: 15,
    reviewed: true,
    sources: [ACC, ACID, GOOSE, DESQ, ERYTH],
    sections: [
      {
        id: 'm44-l3-sebum',
        heading: 'Sebum and the acid mantle',
        paragraphs: [
          '**Sebaceous glands** are tiny oil glands, mostly beside hairs. Their oil is called **sebum**. It keeps the outer skin soft and helps waterproof it.',
          'Sweat and sebum help make a thin, slightly acidic film over the skin, called the **acid mantle**. It helps protect you from germs.',
        ],
        picture: 'A waxed raincoat. The wax keeps the cloth supple and keeps the weather out.',
        memoryAid: { title: 'Mantle means cloak', text: 'The acid mantle is a very thin, slightly sour cloak over the whole body.' },
        onTheCouch: 'Your workbook says massage makes the glands produce more sebum. Learn that as the textbook answer. Much of the softness a client feels straight away can simply be your oil.',
        simpler: 'Your skin makes its own oil. Mixed with sweat, it makes a thin shield.',
      },
      {
        id: 'm44-l3-bumps',
        heading: 'Goosebumps, shedding and redness',
        paragraphs: [
          'Each hair has a tiny muscle, the **arrector pili** (your workbook writes erector pili). When you are cold or moved, it pulls the hair up and makes a goosebump. You don’t control it.',
          '**Desquamation** is the shedding of dead cells from the outer skin. Rubbing helps loose cells come away.',
          '**Erythema** is redness caused by more blood in the tiny surface vessels. Massage can cause it, and a mild flush is expected. Redness can also mean injury, infection or inflammation.',
        ],
        picture: 'A hedgehog putting up its spines: each hair stands because a small muscle pulls it.',
        memoryAid: { title: 'Erect hairs', text: 'Arrector pili makes hairs stand erect. Erythema is red, like erythrocytes, the red blood cells.' },
        onTheCouch: 'Goosebumps often mean the client is cold. Cover them. If redness is hot, painful, spreading or was there before you began, don’t massage it.',
        simpler: 'Tiny muscles make goosebumps. Skin sheds old cells. Rubbing turns skin pink for a while.',
      },
    ],
    questions: [
      {
        id: 'm44-q3-1',
        prompt: 'What is sebum?',
        options: ['A layer of muscle under the skin', 'The oil made by sebaceous glands', 'A kind of sweat made only in the palms', 'The pigment in a tan'],
        answer: 1,
        explanation: 'Sebum is skin oil. The pigment in a tan is melanin.',
      },
      {
        id: 'm44-q3-2',
        prompt: 'What does the acid mantle help to do?',
        options: ['Move the joints', 'Carry oxygen in the blood', 'Make hair grow curly', 'Protect the skin from germs'],
        answer: 3,
        explanation: 'It is a thin, slightly acidic film that helps keep germs out. Red blood cells carry oxygen.',
      },
      {
        id: 'm44-q3-3',
        prompt: 'What makes goosebumps?',
        options: ['Small muscles pulling hairs upright', 'Sweat drying on the skin', 'Dead cells falling off', 'Oil glands swelling'],
        answer: 0,
        explanation: 'The arrector pili muscles pull on the hairs. Shedding dead cells is desquamation.',
      },
      {
        id: 'm44-q3-4',
        prompt: 'What is erythema?',
        options: ['The peeling of dead skin', 'A tight band in a muscle', 'Redness from more blood in surface vessels', 'A type of massage oil'],
        answer: 2,
        explanation: 'Erythema is redness. Peeling is desquamation.',
      },
    ],
  },
  {
    id: 'm44-l4-textbook-words',
    module: 44,
    code: '44.4',
    title: 'Textbook words and claims to handle with care',
    minutes: 20,
    reviewed: true,
    sources: [LORD, VALG, VARU, NECK, LBP, NEURA, HYPERM, GROUND, VISCO, CST, ENDO1, ENDO2],
    sections: [
      {
        id: 'm44-l4-words',
        heading: 'Long words, plain meanings',
        paragraphs: [
          '**Hyper** means too much. **Hyperlordosis** is an extra deep hollow in the lower back. **Hyperkyphosis** is an extra rounded upper back. Lordosis and kyphosis on their own are also the names of the normal curves.',
          'Watch out for one slip: your manual’s posture list gives the hollow back a pelvis tipped backwards and the flat back one tipped forwards. The usual teaching, and the one in this app, is the other way round. Check with your tutor which one the exam wants.',
          '**Genu** means knee. **Genu valgum** is knock knees: the knees touch and the ankles stay apart. **Genu varum** is bow legs: the knees stay apart.',
          '**Cervicalgia** means neck pain. **Lumbago** means low back pain. They name the place that hurts and not the cause.',
        ],
        picture: 'A label maker that only prints in Latin. Peel the label off and a simple word is underneath.',
        memoryAid: { title: 'Gum and rum', text: 'ValGUM: knees stick together like gum. VaRUM: room for a barrel of rum between the knees.' },
        onTheCouch: 'Write the proper word in your notes and say the plain one to the client. “Knock knees” is a description, so say it kindly or not at all.',
        simpler: 'Big words often mean something simple. Lumbago is just back pain.',
      },
      {
        id: 'm44-l4-nerve-joint',
        heading: 'Neurapraxia and hypermobility',
        paragraphs: [
          '**Neurapraxia** is a temporary block in a nerve, often from a blow or pressure. The nerve itself is not cut. It usually recovers fully, often in six to eight weeks. Your manual uses the word more loosely, for tingling and other nerve symptoms.',
          '**Hypermobility** means very flexible joints. Some people have no trouble. Others get pain, and the main treatment is building strength and fitness.',
        ],
        picture: 'A kinked hosepipe: the water stops, but the pipe is whole. A hypermobile joint is a door with loose hinges.',
        memoryAid: { title: 'Practise again', text: 'NeurAPRAXIA: the nerve is out of practice for a while, not broken.' },
        onTheCouch: 'Weakness, numbness or tingling needs a GP or physiotherapist to look at it. With a hypermobile client, don’t stretch to the end of the range just because the joint lets you.',
        simpler: 'A squashed nerve can stop working for a while and then recover. Very bendy joints need strength more than stretching.',
      },
      {
        id: 'm44-l4-claims',
        heading: 'Claims to handle with care',
        paragraphs: [
          '**Ground substance** is the watery gel around the fibres in connective tissue. Tissue that is part springy and part flowing is **viscoelastic**. **Creep** is slow stretching under a steady load. Your manual says connective tissue massage remodels tissue this way. Creep is real, but that does not prove your hands make a lasting change.',
          'Your workbook says massage releases **endorphins**, the body’s own painkillers. That is the exam answer. The studies are small and disagree: one with 12 people found a modest rise lasting about an hour, and one with 21 found no change.',
          '**Craniosacral therapy** claims to feel a rhythm in the skull bones. Research has not found that it works, and pressing on the skull can cause harm. Leave it alone.',
          '**Active release technique** is, your manual says, a patented mix of familiar techniques, and only its registered practitioners may use it.',
        ],
        picture: 'A shop shelf with three labels: proven, maybe, and leave it on the shelf.',
        memoryAid: { title: 'Exam answer, client answer', text: 'Learn both. Write one in the exam and say the honest one to the client.' },
        onTheCouch: 'Say “many people feel looser and more relaxed afterwards”. Don’t say “I am releasing your endorphins” or “I am melting your fascia”.',
        simpler: 'Some claims in the books are not proven. Learn them for the exam and be honest with clients.',
      },
    ],
    questions: [
      {
        id: 'm44-q4-1',
        prompt: 'What does genu valgum mean?',
        options: ['Bow legs', 'Knock knees', 'Flat feet', 'A stiff neck'],
        answer: 1,
        explanation: 'The knees stick together, like gum. Bow legs is genu varum.',
      },
      {
        id: 'm44-q4-2',
        prompt: 'What does lumbago tell you?',
        options: ['A disc has slipped', 'The neck has been injured', 'The client has arthritis', 'The lower back hurts, but not why'],
        answer: 3,
        explanation: 'It is an old name for low back pain. It does not name a cause, so you still have to assess.',
      },
      {
        id: 'm44-q4-3',
        prompt: 'What happens to the nerve in neurapraxia?',
        options: ['Its signals are blocked for a while but it is not cut', 'It is cut in two', 'It turns into scar tissue for good', 'It grows a second branch'],
        answer: 0,
        explanation: 'It is a temporary block and the nerve stays intact, which is why it usually recovers.',
      },
      {
        id: 'm44-q4-4',
        prompt: 'What do the studies of massage and endorphins show?',
        options: ['A large rise every time', 'That endorphins do not exist', 'Small studies with mixed results', 'That massage blocks pain for a month'],
        answer: 2,
        explanation: 'One small study found a modest rise for about an hour and another found no change. Give the textbook answer in the exam and be careful with clients.',
      },
    ],
  },
  {
    id: 'm44-l5-exercise-extras',
    module: 44,
    code: '44.5',
    title: 'Exercise extras: progressions, stretches and the foam roller',
    minutes: 20,
    reviewed: true,
    sources: [CORE, HIPEX, SHEX, FOAM, FOAMW, WATER],
    sections: [
      {
        id: 'm44-l5-ladder',
        heading: 'Making an exercise easier or harder',
        paragraphs: [
          'To **progress** an exercise is to make it harder. To **regress** it is to make it easier. Your manual gives three ways to progress: still to moving, one muscle to the whole body, and simple exercise to real-life task.',
          'It also gives an order: get **stability** before movement, then good quality movement, then strength. For balance, start on a firm floor with two feet and support. Then take the support away and go to one foot.',
          'To regress a push-up, use the knees, a box or a wall. To regress a lunge, hold a wall or step backwards.',
        ],
        picture: 'A ladder: step up when it is easy, step down when it hurts or wobbles.',
        memoryAid: { title: 'Still, whole, real', text: 'Hold it still, use the whole body, then make it real life.' },
        onTheCouch: 'Watch the client do three repeats before they leave. If the third looks worse than the first, step down a rung.',
        simpler: 'Make exercises harder a little at a time. If one is too hard, there is always an easier version.',
      },
      {
        id: 'm44-l5-examples',
        heading: 'The exercises your manual names',
        paragraphs: [
          '**Inner unit** is your manual’s name for the deep trunk muscles. They include **transversus abdominis**, **multifidus**, the pelvic floor and the diaphragm.',
          '**Setting the shoulder blade** means holding the blade steady against the ribs first, then adding arm movement.',
          '**Band side step:** loop a small band above the ankles and step sideways. Moving the leg out to the side works **gluteus medius**.',
          '**Hip flexor stretch:** in a split stance with the back straight, reach one leg behind until the front of that hip stretches.',
          '**Upper back stretch:** link the fingers in front at shoulder height, round the upper back and draw the blades apart. This is for the trapezius and rhomboids.',
          '**Chinese plank**, as your manual teaches it: lie on your back with one leg nearly straight, press that heel down and hold, with the other knee drawn to the chest. It works the hamstrings and gluteal muscles without moving.',
        ],
        picture: 'A crab walking sideways with a rubber band round its ankles: that is gluteus medius at work.',
        memoryAid: { title: 'Blade before arm', text: 'Set the shoulder blade, then move the arm.' },
        onTheCouch: 'Choose one or two, not all six. No exercise should cause pain. If it does, stop and suggest a physiotherapist or GP.',
        simpler: 'These are simple home exercises for the hip, back and shoulder. Pick one or two.',
      },
      {
        id: 'm44-l5-roller',
        heading: 'Foam rollers and running in water',
        paragraphs: [
          '**SMR** in your manual stands for **self-myofascial release**, which usually means a foam roller. A review of 32 studies found that rolling increases range of movement and seems useful for recovery after hard exercise. Long-term benefits are not known.',
          'Your manual says it lengthens the iliotibial band. That band is very tough, so say “it may feel looser” instead.',
          '**Deep water running** means running with a float belt without touching the bottom. It takes load off the legs, and a review found it builds fitness about as well as running on land.',
        ],
        picture: 'A rolling pin for people, and a cartoon runner whose feet never reach the ground.',
        memoryAid: { title: 'Roll for range', text: 'Foam rolling gives short-term range. It is not a cure.' },
        onTheCouch: 'For an injured runner who is worried about fitness, suggest asking their physiotherapist about deep water running. A client who can’t swim well needs supervision.',
        simpler: 'A foam roller can help you move more freely for a while. Running in deep water keeps you fit without pounding your legs.',
      },
    ],
    questions: [
      {
        id: 'm44-q5-1',
        prompt: 'What does it mean to regress an exercise?',
        options: ['Make it harder', 'Make it easier', 'Stop exercising for good', 'Do it faster'],
        answer: 1,
        explanation: 'Regress means step back to an easier version. Making it harder is progressing it.',
      },
      {
        id: 'm44-q5-2',
        prompt: 'Which muscle is the band side step mainly for?',
        options: ['Rhomboids', 'Biceps', 'Tibialis anterior', 'Gluteus medius'],
        answer: 3,
        explanation: 'Stepping out to the side is hip abduction, and gluteus medius does it. The upper back stretch is the one for the rhomboids.',
      },
      {
        id: 'm44-q5-3',
        prompt: 'What comes before arm movements when you train an unsteady shoulder?',
        options: ['Holding the shoulder blade steady', 'Lifting the heaviest weight', 'Running in deep water', 'Stretching the calf'],
        answer: 0,
        explanation: 'Your manual teaches the blade first and the arm after, because the arm moves from the blade.',
      },
      {
        id: 'm44-q5-4',
        prompt: 'What does the research say about foam rolling?',
        options: ['It permanently lengthens the iliotibial band', 'It heals torn ligaments', 'It increases range of movement, but long-term benefits are not known', 'It has no effect on movement'],
        answer: 2,
        explanation: 'Reviews find more range after rolling. A lasting change is not shown, and the iliotibial band is very tough.',
      },
    ],
  },
];
