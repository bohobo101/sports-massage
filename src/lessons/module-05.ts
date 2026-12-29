import type { Lesson } from './types';

/**
 * Module 5: Muscular system map. Written 9 Dec 2026 in the teacher voice from content/lessons/module-05-muscular-system-map.md.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 */
const NAMING = { title: 'OpenStax Anatomy and Physiology, 11.2 Naming Skeletal Muscles', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-2-naming-skeletal-muscles' };
const NECK = { title: 'OpenStax Anatomy and Physiology, 11.3 Axial Muscles of the Head, Neck, and Back', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-3-axial-muscles-of-the-head-neck-and-back' };
const CAROTID = { title: 'Kenhub: Carotid sheath', url: 'https://www.kenhub.com/en/library/anatomy/carotid-sheath' };
const UPPER = { title: 'OpenStax Anatomy and Physiology, 11.5 Muscles of the Pectoral Girdle and Upper Limbs', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs' };
const DELTOID = { title: 'Kenhub: Deltoid muscle', url: 'https://www.kenhub.com/en/library/anatomy/the-deltoid-muscle' };
const PECS = { title: 'Kenhub: Pectoralis major muscle', url: 'https://www.kenhub.com/en/library/anatomy/major-pectoralis-muscle' };
const LATS = { title: 'Kenhub: Latissimus dorsi muscle', url: 'https://www.kenhub.com/en/library/anatomy/latissimus-dorsi-muscle' };
const TRICEPS = { title: 'Kenhub: Triceps brachii muscle', url: 'https://www.kenhub.com/en/library/anatomy/triceps-brachii-muscle' };
const TRUNK = { title: 'OpenStax Anatomy and Physiology, 11.4 Axial Muscles of the Abdominal Wall and Thorax', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-4-axial-muscles-of-the-abdominal-wall-and-thorax' };
const LOWER = { title: 'OpenStax Anatomy and Physiology, 11.6 Appendicular Muscles of the Pelvic Girdle and Lower Limbs', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs' };
const ILIOPSOAS = { title: 'Kenhub: Iliopsoas muscle', url: 'https://www.kenhub.com/en/library/anatomy/iliopsoas-muscle' };
const GLUTMED = { title: 'Physiopedia: Gluteus medius', url: 'https://www.physio-pedia.com/Gluteus_Medius' };
const HAMSTRINGS = { title: 'Kenhub: Posterior thigh muscles (hamstrings)', url: 'https://www.kenhub.com/en/library/anatomy/posterior-thigh-muscles' };
const TIBANT = { title: 'Physiopedia: Tibialis anterior', url: 'https://www.physio-pedia.com/Tibialis_Anterior' };
const GASTROC = { title: 'Kenhub: Gastrocnemius muscle', url: 'https://www.kenhub.com/en/library/anatomy/gastrocnemius-muscle' };

const FIND_IT = 'Here’s the trick for finding any muscle: ask it to do its job. ';

export const MODULE_5_LESSONS: Lesson[] = [
  {
    id: 'm5-l1-neck-shoulders-arms',
    module: 5,
    code: '5.1',
    title: 'Neck, shoulders and arms',
    minutes: 15,
    reviewed: true,
    sources: [NAMING, NECK, CAROTID, UPPER, DELTOID, PECS, LATS, TRICEPS],
    sections: [
      {
        id: 'm5-l1-map',
        heading: 'Your body is a city',
        paragraphs: [
          'Welcome to the muscle map. Think of the body as a city. Each area (neck, shoulders, arms, trunk, hips, legs) is a neighbourhood, and the big muscles are its main roads. Learn the roads neighbourhood by neighbourhood and you’ll find your way to any problem.',
          'Here’s the good news: most muscle names are a description, not a password. They tell you the shape, the size, where the muscle is, or how many starting points it has. Crack the code and the name does half the remembering for you.',
          'We’ll work head to toe. This lesson covers the neck, shoulders and arms.',
        ],
        picture: 'You’re a taxi driver doing ‘the Knowledge’ for the human body. Your passenger hops in and says ‘biceps, please’. You don’t panic, because you know it’s in the arm neighbourhood, front side, just like a London cabbie knows Baker Street.',
        memoryAid: { title: 'Names are clues', text: 'Bi means two, tri means three, quad means four. Maximus is largest, medius is medium. Rectus is straight, oblique is at an angle. Read the name, find the muscle.' },
        onTheCouch: 'Your notes and your teacher will use these names all day. ‘Tight left upper trapezius’ tells another therapist exactly where to go, which ‘knot in the shoulder’ never will.',
        simpler: 'Muscle names usually describe the muscle: its shape, size, position or number of starting points. We will learn the main muscles one body area at a time, starting at the neck.',
      },
      {
        id: 'm5-l1-scm',
        heading: 'Sternocleidomastoid (SCM): the nosy neighbour',
        paragraphs: [
          'Don’t let the name scare you. Chop it into three: sterno (the breastbone, your **sternum**), cleido (the collarbone, your **clavicle**) and **mastoid** (the bony bump just behind and below your ear). The name is the route: it starts on the breastbone and collarbone and runs up to the mastoid. Everyone calls it the **SCM**.',
          'You have one on each side. One SCM working alone turns your head to the opposite side and tilts it. Both working together bend your head forwards.',
          'Remember **contralateral** from Module 1? The SCM is your first contralateral muscle. The left one turns your face to the right.',
        ],
        picture: 'Your nosy neighbour hears a noise over the fence on their right. They whip their head round to look, and a thick cable pops out on the left side of their neck. That cable is the left SCM, doing the turning.',
        memoryAid: { title: 'Contrary cable', text: 'Sterno, cleido, mastoid: breastbone, collarbone, behind the ear. The SCM is contrary: the left one looks right.' },
        movements: {
          everyday: 'Looking over your shoulder before you change lanes, or lifting your head off the pillow.',
          yoga: 'Turning your head in Triangle or a Seated Twist. The SCM on the opposite side to the turn does the work.',
        },
        onTheCouch: FIND_IT + 'Ask your client to turn their head away from you, and the SCM on your side stands out like a rope. Just underneath the SCM runs the carotid sheath, which carries the big arteries to the head. So never press deeply into the front of the neck.',
        simpler: 'The SCM is a strap muscle on each side of the neck. It runs from the breastbone and collarbone up to the bump behind the ear. One side turns the head to the opposite side. Both sides together bend the head forwards.',
      },
      {
        id: 'm5-l1-trapezius',
        heading: 'Trapezius: the kite on your back',
        paragraphs: [
          'The **trapezius** is a big, flat muscle covering the back of the neck and the upper back. It starts on the skull and the spine, and fixes onto the shoulder blade and the collarbone.',
          'It has three main jobs for the shoulder blades: lifting them (the shrug), pulling them together, and lowering them. It also tilts the head backwards.',
          'Remember the shrug from Module 1? A frontal plane movement, and the trapezius is the muscle doing it.',
        ],
        picture: 'Put the left and right trapezius together and they make a giant diamond-shaped kite on your back. The top of the kite is tied to the back of your skull, the wings stretch out to your shoulders, and the tail points down the middle of your back.',
        memoryAid: { title: 'Up, squeeze, down', text: 'Upper traps go up, middle traps squeeze, lower traps pull down. The kite lifts, pinches and drops.' },
        movements: {
          everyday: 'Shrugging, carrying shopping bags and reaching up to a high shelf.',
          yoga: 'Drawing the shoulder blades together in Cobra, and turning them upwards when your arms go overhead in Warrior 1.',
        },
        onTheCouch: FIND_IT + 'Rest your hands on the tops of your client’s shoulders and ask them to shrug. The upper trapezius firms up under your fingers.',
        simpler: 'The trapezius is a large flat muscle on the back of the neck and upper back. It lifts the shoulder blades (shrugging), pulls them together and lowers them. It also tilts the head back.',
      },
      {
        id: 'm5-l1-deltoid',
        heading: 'Deltoid: the 80s shoulder pad',
        paragraphs: [
          'The **deltoid** is the thick muscle that makes the round shape of your shoulder. It’s named after the Greek letter delta (Δ), because it’s shaped like a triangle.',
          'It’s the main muscle for lifting your arm out to the side (**abduction**). It has front, middle and back parts: the front part lifts the arm forwards (**flexion**), the middle part lifts it out to the side, and the back part takes it backwards (**extension**).',
        ],
        picture: 'A triangular shoulder pad from a 1980s power suit, sewn straight onto your shoulder. Strike a power pose, arms out to the side: that’s your deltoids lifting.',
        memoryAid: { title: 'Delta, triangle', text: 'Delta is a triangle, so the deltoid is your triangle shoulder pad. Front lifts forwards, middle lifts out, back pulls back.' },
        movements: {
          everyday: 'Putting a coat on, lifting a child or reaching for a cupboard.',
          yoga: 'Holding your arms out to the sides in Warrior 2, where the middle part has to keep working to hold them up.',
        },
        onTheCouch: FIND_IT + 'Ask your client to lift their arm out to the side against a little resistance from your hand, and you’ll feel the middle of the deltoid tighten.',
        simpler: 'The deltoid is the rounded muscle over the shoulder, shaped like a triangle. It lifts the arm out to the side. Its front part lifts the arm forwards and its back part takes it backwards.',
      },
      {
        id: 'm5-l1-pecs-lats',
        heading: 'Pecs and lats: hug and tug',
        paragraphs: [
          '**Pectoralis major** (the pecs) is the thick, fan-shaped muscle across the upper chest. It pulls the arm in across the front of the body (**adduction**), rotates it inwards, and helps lift it forwards. Think of giving someone a big hug.',
          '**Latissimus dorsi** (the lats) is the broad, triangular muscle on the lower back. It pulls the raised arm down and back (extension), brings it in to the side and rotates it inwards. It’s a climbing, rowing and swimming muscle.',
          'Pecs work on the front, lats on the back. Both pull the arm in towards the body.',
        ],
        picture: 'Pecs: you’re greeting your nan at the airport with a massive bear hug. Lats: you’re hauling yourself up a climbing wall, pulling each hand down towards your hip.',
        memoryAid: { title: 'Pecs hug, lats tug', text: 'Pecs hug at the front. Lats tug at the back.' },
        movements: {
          everyday: 'Pecs: pushing a heavy door or giving a hug. Lats: pulling yourself up, or starting a lawnmower with a cord.',
          yoga: 'Pecs work as you lower from Plank to Low Plank. Lats lengthen when your arms go overhead in Downward Dog.',
        },
        onTheCouch: 'Swimmers, rowers and climbers ask a lot of their lats. When a client tells you their sport, you can already picture which roads on the muscle map are carrying the most traffic.',
        simpler: 'The pecs are on the chest. They pull the arm across the front of the body, as in a hug. The lats are on the lower back. They pull the arm down and back, as in climbing or rowing.',
      },
      {
        id: 'm5-l1-biceps-triceps',
        heading: 'Biceps and triceps: the pub partners',
        paragraphs: [
          '**Biceps brachii** sits on the front of the upper arm. Bi means two, because it starts from two points. It bends the elbow, and it also turns the palm up (**supination**, the soup-holding position from Module 1).',
          '**Triceps brachii** sits on the back of the upper arm. Tri means three: it has three heads, called the long, lateral and medial heads. It straightens the elbow. The long head also helps move the arm back at the shoulder.',
          'They’re partners on opposite sides: when one bends the elbow, the other straightens it.',
        ],
        picture: 'In the pub, your biceps lifts the pint to your mouth (elbow bends, palm up). Your triceps pushes the empty glass back across the bar for a refill (elbow straightens).',
        memoryAid: { title: 'Bring it, push it', text: 'Biceps brings it in, triceps pushes it away. Two heads at the front, three at the back.' },
        movements: {
          everyday: 'Biceps: lifting a shopping bag or turning a screwdriver palm up. Triceps: pushing up out of an armchair.',
          yoga: 'Triceps keep the elbows straight in Plank and control the bend as you lower to Low Plank. Biceps help when you pull yourself deeper into a Forward Fold with your hands.',
        },
        onTheCouch: FIND_IT + 'Ask your client to bend their elbow against your hand and the biceps pops up. Ask them to push your hand away by straightening it and the triceps takes over.',
        simpler: 'The biceps is on the front of the upper arm. It bends the elbow and turns the palm up. The triceps is on the back of the upper arm. It straightens the elbow. They work as opposite partners.',
      },
    ],
    questions: [
      {
        id: 'm5-q1-1',
        prompt: 'The left sternocleidomastoid contracts on its own. Which way does the face turn?',
        options: ['To the left', 'To the right', 'Straight down', 'Straight up'],
        answer: 1,
        explanation: 'To the right. One SCM turns the head to the opposite side: the contrary cable. Straight down needs both SCMs working together, and tilting the head up and back is a trapezius job.',
      },
      {
        id: 'm5-q1-2',
        prompt: 'Which muscle lifts the shoulder blades when you shrug?',
        options: ['Deltoid', 'Latissimus dorsi', 'Trapezius', 'Pectoralis major'],
        answer: 2,
        explanation: 'Trapezius: the kite lifts. The deltoid moves the arm, not the shoulder blade. The lats pull the arm down and back, and the pecs pull it across the front, so neither does a shrug.',
      },
      {
        id: 'm5-q1-3',
        prompt: 'Which muscle is named after a triangle-shaped Greek letter?',
        options: ['Deltoid', 'Trapezius', 'Triceps brachii', 'Biceps brachii'],
        answer: 0,
        explanation: 'The deltoid, after delta (Δ). Triceps sounds tempting because of the three, but tri means three heads, not three sides. Biceps has two starting points, and the trapezius is the kite.',
      },
      {
        id: 'm5-q1-4',
        prompt: 'Which muscle bends the elbow and turns the palm up?',
        options: ['Triceps brachii', 'Deltoid', 'Latissimus dorsi', 'Biceps brachii'],
        answer: 3,
        explanation: 'Biceps brachii, lifting the pint. Triceps does the opposite and straightens the elbow. The deltoid and lats move the arm at the shoulder, not the elbow.',
      },
      {
        id: 'm5-q1-5',
        prompt: 'A client is a keen rock climber. Which back muscle, the ‘tug’ muscle, are they likely to work hard?',
        options: ['Pectoralis major', 'Latissimus dorsi', 'Sternocleidomastoid', 'Deltoid'],
        answer: 1,
        explanation: 'Latissimus dorsi: lats tug. It pulls the raised arm down and back, which is exactly what climbing needs. The pecs are the hug muscle on the front, the SCM turns the head, and the deltoid mainly lifts the arm.',
      },
    ],
  },
  {
    id: 'm5-l2-trunk',
    module: 5,
    code: '5.2',
    title: 'The trunk: your built-in corset',
    minutes: 10,
    reviewed: true,
    sources: [NAMING, TRUNK],
    sections: [
      {
        id: 'm5-l2-rectus',
        heading: 'Rectus abdominis: the six-pack',
        paragraphs: [
          '**Rectus** means straight, and abdominis means it’s in the abdomen. So: the straight belly muscle. It runs straight down the front of the belly, from the pubic bone up to the breastbone and ribs.',
          'It’s split into blocks by bands of tough tissue called **tendinous intersections**. When the blocks bulk up, you get the famous six-pack.',
          'Its job is to curl the trunk forwards, as in a sit-up. That’s flexion of the spine.',
        ],
        picture: 'A bar of chocolate stuck straight down the front of your belly, squares and all. Every sit-up snaps the bar into a curl.',
        memoryAid: { title: 'Rectus is straight', text: 'Rectus is straight, like a ruler, right down the middle. Curl up, sit up, six-pack.' },
        movements: {
          everyday: 'Sitting up in bed, or curling forwards to reach your toes in the bath.',
          yoga: 'Working in Boat pose and Plank to steady the trunk. It lengthens in Cobra.',
        },
        onTheCouch: 'You’ll see ‘rectus abdominis’ on training plans and in physio reports. Now you know it simply means the straight belly muscle that does sit-ups.',
        simpler: 'Rectus abdominis is a long, straight muscle down the front of the belly. Bands of tissue split it into blocks, which make the six-pack look. It curls the trunk forwards, as in a sit-up.',
      },
      {
        id: 'm5-l2-obliques',
        heading: 'External and internal obliques: hands in pockets',
        paragraphs: [
          'Oblique means at an angle. The **obliques** are on the sides of the belly, and their fibres run diagonally.',
          'The **external oblique** is on top. Its fibres run down and in, the same direction as your fingers when you slide your hands into your front pockets. The **internal oblique** sits underneath, with fibres running at right angles to the external ones, up and in.',
          'Together they twist the trunk and bend it to the side.',
        ],
        picture: 'A cool kid leaning against a wall with their hands in their front pockets, fingers pointing down and in. Those fingers are drawing the line of the external obliques.',
        memoryAid: { title: 'Hands in pockets', text: 'External obliques: hands in pockets, fingers down and in. Internal obliques cross them at right angles. Obliques twist and side-bend.' },
        movements: {
          everyday: 'Twisting to grab a seat belt, or leaning over to pick up a bag at your side.',
          yoga: 'Turning the trunk in a Seated Twist, and holding the body up in Side Plank.',
        },
        onTheCouch: 'When a client twists or bends sideways to reach something, the obliques do the work. If a client says it hurts to twist, the obliques are one of the roads on your map to think about, along with the back muscles.',
        simpler: 'The obliques are on the sides of the belly, with fibres running at an angle. The outer layer runs down and in, like hands sliding into pockets. The inner layer crosses it. They twist the trunk and bend it sideways.',
      },
      {
        id: 'm5-l2-transversus',
        heading: 'Transversus abdominis: the belt',
        paragraphs: [
          'The deepest of the belly muscles. Remember the transverse plane from Module 1, cutting straight across? **Transversus abdominis** runs straight across too, wrapping round the abdomen like the front of a belt.',
          'Its job is to squeeze the abdomen. It works hard whenever you breathe out forcefully, for example in a big cough.',
        ],
        picture: 'A Victorian lady being laced into a corset. Every tug on the laces is transversus abdominis pulling the belly in.',
        memoryAid: { title: 'Transverse goes across', text: 'Transverse goes across, like a belt. Deepest layer, big squeeze.' },
        movements: {
          everyday: 'Coughing, laughing hard or blowing up a balloon.',
          yoga: 'Drawing the belly in as you breathe out strongly, in any pose.',
        },
        onTheCouch: 'It’s too deep to massage directly, but you’ll hear trainers and clients talk about it all the time as part of the ‘core’. Now you know it’s the belt-like muscle that squeezes the abdomen.',
        simpler: 'Transversus abdominis is the deepest belly muscle. Its fibres run across the body like a belt. It squeezes the abdomen, for example when you cough hard.',
      },
    ],
    questions: [
      {
        id: 'm5-q2-1',
        prompt: 'Which muscle curls the trunk forwards in a sit-up?',
        options: ['External oblique', 'Transversus abdominis', 'Rectus abdominis', 'Latissimus dorsi'],
        answer: 2,
        explanation: 'Rectus abdominis, the straight six-pack muscle. The obliques mainly twist and side-bend, transversus squeezes like a belt, and the lats are on the back moving the arm.',
      },
      {
        id: 'm5-q2-2',
        prompt: 'Which way do the fibres of the external oblique run?',
        options: ['Down and in, like hands sliding into front pockets', 'Straight up and down', 'Straight across, like a belt', 'Up and out towards the armpits'],
        answer: 0,
        explanation: 'Down and in: hands in pockets. Straight up and down is rectus abdominis, and straight across like a belt is transversus abdominis. Up and out is the wrong direction for any belly muscle here.',
      },
      {
        id: 'm5-q2-3',
        prompt: 'Which muscle is the deepest belly muscle, squeezing the abdomen like a belt?',
        options: ['Rectus abdominis', 'Internal oblique', 'External oblique', 'Transversus abdominis'],
        answer: 3,
        explanation: 'Transversus abdominis: transverse goes across, like a belt. Rectus abdominis is on the surface at the front. The obliques are layered on the sides with diagonal fibres.',
      },
    ],
  },
  {
    id: 'm5-l3-hips-thighs',
    module: 5,
    code: '5.3',
    title: 'Hips and thighs',
    minutes: 15,
    reviewed: true,
    sources: [NAMING, LOWER, ILIOPSOAS, GLUTMED, HAMSTRINGS],
    sections: [
      {
        id: 'm5-l3-iliopsoas',
        heading: 'Iliopsoas: the knee lifter',
        paragraphs: [
          '**Iliopsoas** is two muscles that share one tendon: the **psoas major** (the P is silent, so say ‘so-az’) and the **iliacus**. Psoas starts on the lower spine, iliacus on the inside of the pelvis, and both fix onto the top of the **femur**, on a bump called the **lesser trochanter**.',
          'It’s the main hip flexor: it lifts the thigh forwards and raises the knee.',
        ],
        picture: 'A toy soldier marching past Buckingham Palace, knees up high, one, two, one, two. Every knee lift is iliopsoas. And our lemur from Module 1 is still sitting on your femurs, getting a bumpy ride.',
        memoryAid: { title: 'Silent P, knees up', text: 'Psoas has a silent P, like psychic, so say “SO-as”. Iliopsoas is the marching muscle: it lifts the knee, march, soldier, march.' },
        movements: {
          everyday: 'Climbing stairs, marching and lifting your leg into the car.',
          yoga: 'Holding the legs up in Boat pose. On the back leg of Warrior 1 or Low Lunge, it lengthens.',
        },
        onTheCouch: 'It lies deep inside the abdomen and pelvis, so it’s not a muscle you just press into. Your teacher will show you if and how to work near it. For now, know that ‘hip flexor’ in a client’s story usually means iliopsoas.',
        simpler: 'Iliopsoas is the main hip flexor. It is made of two muscles, psoas major and iliacus, which join and attach to the top of the thigh bone. It lifts the knee up and forwards.',
      },
      {
        id: 'm5-l3-glutes',
        heading: 'Gluteus maximus and medius: the bum and the spirit level',
        paragraphs: [
          'Maximus means largest. **Gluteus maximus** is the largest of the buttock muscles, and it moves the thigh backwards (hip extension), like the backswing before you kick a ball.',
          'Medius means medium. **Gluteus medius** sits deeper, on the side of the hip. It’s the main muscle for moving the leg out to the side (hip abduction).',
          'Gluteus medius has a second, very important job: when you stand on one leg, it stops the pelvis dropping on the other side. Every step you take is a moment on one leg, so it’s working all the time you walk or run.',
        ],
        picture: 'Gluteus maximus: the big engine in your back pocket, swinging your leg back to boot a ball. Gluteus medius: a waiter standing on one leg carrying a tray of drinks on their hip. If glute med switches off, the tray tips and the drinks go everywhere.',
        memoryAid: { title: 'Max and med', text: 'Maximus is largest, the big kicker. Medius is medium, the spirit level that keeps your hips flat.' },
        movements: {
          everyday: 'Maximus: getting up from a chair and climbing stairs. Medius: every step you take, and standing on one leg to put on a sock.',
          yoga: 'Maximus lifts the hips in Bridge and works in Chair. Medius keeps the pelvis level on the standing leg in Tree.',
        },
        onTheCouch: 'A simple check you’ll see physios use: ask the client to stand on one leg. If the pelvis stays level, gluteus medius is doing its job. If the other side drops, make a note and tell your teacher.',
        simpler: 'Gluteus maximus is the largest buttock muscle and moves the thigh backwards. Gluteus medius is on the side of the hip. It moves the leg out to the side and keeps the pelvis level when you stand on one leg.',
      },
      {
        id: 'm5-l3-quads',
        heading: 'Quadriceps: the quad squad',
        paragraphs: [
          'Quad means four. The **quadriceps** is a team of four muscles on the front of the thigh: **rectus femoris**, **vastus lateralis**, **vastus medialis** and **vastus intermedius**.',
          'Their shared job is to straighten (extend) the knee. Rectus femoris also helps lift the knee at the hip.',
          'Vastus lateralis is on the outside, vastus medialis on the inside, rectus femoris down the middle on top, and vastus intermedius hides underneath rectus femoris.',
        ],
        picture: 'Four mates in a tug-of-war team, all pulling on the same rope to straighten your knee and kick a football. Three are out in front, and one (intermedius) is hiding underneath, still pulling.',
        memoryAid: { title: 'Squad positions', text: 'Lateralis on the outside, medialis on the inside, rectus straight down the middle, intermedius in the middle underneath. Four mates, one kick.' },
        movements: {
          everyday: 'Standing up, going downstairs and kicking a ball.',
          yoga: 'Holding the knees bent in Chair, and controlling the front knee in Warrior 1 and Warrior 2.',
        },
        onTheCouch: FIND_IT + 'Ask your client, lying supine, to tighten their thigh as if pushing the back of the knee into the couch. You’ll feel the whole quad squad firm up.',
        simpler: 'The quadriceps is four muscles on the front of the thigh. Together they straighten the knee. Rectus femoris is in the middle on top. Vastus lateralis is outside, vastus medialis is inside, and vastus intermedius is underneath.',
      },
      {
        id: 'm5-l3-hamstrings',
        heading: 'Hamstrings: the quads’ opposite partners',
        paragraphs: [
          'Three muscles on the back of the thigh: **biceps femoris** on the outside (lateral), and **semitendinosus** and **semimembranosus** on the inside (medial).',
          'They bend (flex) the knee and move the thigh back (hip extension). The short head of biceps femoris only crosses the knee, not the hip.',
          'They’re the quads’ partners on the opposite side: quads straighten the knee, **hamstrings** bend it. Hamstring strains are common in sports with lots of sprinting, starting and stopping, such as football and basketball.',
        ],
        picture: 'Two semi-detached houses on the inside of the street (the two semis) and one detached house on the outside (biceps femoris). All three have bungee cords tied to your knee, pulling your heel up towards your bum.',
        memoryAid: { title: 'Two semis inside', text: 'Two semis on the inside, biceps femoris on the outside. Quads straighten, hammies bend.' },
        movements: {
          everyday: 'Leaning forwards to pick something up, and walking or running.',
          yoga: 'Lengthening in Forward Fold and Downward Dog. Working to help lift the hips in Bridge.',
        },
        onTheCouch: 'Ask any footballer about their hamstrings, because strains are common in their sport. With the client prone, ask them to bend the knee gently against your hand and you’ll feel the hamstrings tighten.',
        simpler: 'The hamstrings are three muscles on the back of the thigh. Two (semitendinosus and semimembranosus) are on the inside and one (biceps femoris) is on the outside. They bend the knee and move the thigh backwards.',
      },
    ],
    questions: [
      {
        id: 'm5-q3-1',
        prompt: 'Which muscle lifts the thigh forwards at the hip?',
        options: ['Gluteus maximus', 'Iliopsoas', 'Hamstrings', 'Gluteus medius'],
        answer: 1,
        explanation: 'Iliopsoas, the marching soldier. Gluteus maximus and the hamstrings do the opposite and move the thigh backwards. Gluteus medius moves the leg out to the side.',
      },
      {
        id: 'm5-q3-2',
        prompt: 'A client stands on their right leg and their left hip drops. Which muscle is not doing its job?',
        options: ['Right gluteus medius', 'Left gluteus maximus', 'Right rectus femoris', 'Left iliopsoas'],
        answer: 0,
        explanation: 'The right gluteus medius, the waiter on the standing leg. It holds the pelvis level from the standing side, so when the left side drops, look at the right glute med. Gluteus maximus moves the thigh back, rectus femoris straightens the knee, and iliopsoas lifts the knee.',
      },
      {
        id: 'm5-q3-3',
        prompt: 'Which quadriceps muscle hides underneath rectus femoris?',
        options: ['Vastus lateralis', 'Vastus medialis', 'Biceps femoris', 'Vastus intermedius'],
        answer: 3,
        explanation: 'Vastus intermedius, the squad member hiding underneath. Lateralis is on the outside and medialis on the inside. Biceps femoris isn’t in the quad squad at all: it’s a hamstring on the back of the thigh.',
      },
      {
        id: 'm5-q3-4',
        prompt: 'Which muscle group on the back of the thigh bends the knee?',
        options: ['Quadriceps', 'Gastrocnemius', 'Hamstrings', 'Iliopsoas'],
        answer: 2,
        explanation: 'The hamstrings. The quadriceps are their opposite partners on the front and straighten the knee. Gastrocnemius helps bend the knee too, but it’s on the calf, not the thigh. Iliopsoas lifts the thigh at the hip.',
      },
      {
        id: 'm5-q3-5',
        prompt: 'Which hamstring is on the outside (lateral) of the thigh?',
        options: ['Semitendinosus', 'Biceps femoris', 'Semimembranosus', 'Rectus femoris'],
        answer: 1,
        explanation: 'Biceps femoris, the detached house on the outside. The two semis are on the inside. Rectus femoris is a quad on the front of the thigh.',
      },
    ],
  },
  {
    id: 'm5-l4-lower-leg',
    module: 5,
    code: '5.4',
    title: 'The lower leg',
    minutes: 10,
    reviewed: true,
    sources: [LOWER, TIBANT, GASTROC],
    sections: [
      {
        id: 'm5-l4-tibialis',
        heading: 'Tibialis anterior: the toe lifter',
        paragraphs: [
          '**Tibialis anterior** sits on the front of the lower leg, on the outer side of the **tibia** (the shin bone). Anterior means front, so the name tells you where it is.',
          'It’s the main muscle that lifts the foot up towards the shin (**dorsiflexion**). It also turns the sole of the foot inwards (**inversion**).',
        ],
        picture: 'You’re stuck in a painfully slow queue, tapping your foot impatiently: toes up, toes down, toes up. Every ‘toes up’ is tibialis anterior.',
        memoryAid: { title: 'Toe tapper', text: 'Tibialis anterior sits at the front of the shin and pulls the front of the foot up, like tapping your toes while stuck in a queue.' },
        movements: {
          everyday: 'Lifting your toes to clear a kerb, and lowering your foot gently after each heel strike.',
          yoga: 'Pulling the toes towards the shins in Staff pose, and helping with the small ankle corrections in Tree.',
        },
        onTheCouch: FIND_IT + 'With the client supine, ask them to pull their toes up towards their nose against your hand. Tibialis anterior firms up on the outer side of the shin bone.',
        simpler: 'Tibialis anterior is on the front of the lower leg, next to the shin bone. It lifts the foot up towards the shin and turns the sole inwards.',
      },
      {
        id: 'm5-l4-calf',
        heading: 'Gastrocnemius and soleus: the calf team',
        paragraphs: [
          'Gastrocnemius comes from Greek words meaning ‘belly of the leg’, and it’s the bulky muscle that makes the shape of the calf. It has two heads, inner and outer, which start on the femur. Because it starts above the knee, it crosses the knee and helps bend it.',
          '**Soleus** is wide and flat and lies deep to **gastrocnemius**. It starts below the knee, on the tibia and fibula.',
          'Both join the **Achilles tendon** (also called the **calcaneal tendon**), which fixes onto the heel bone. Together they point the foot down (**plantarflexion**), as when you jump or stand on tiptoe.',
        ],
        picture: 'Gastrocnemius is a big chicken drumstick on show at the back of your leg. Soleus is the flat plate it’s sitting on. Both pour into one rope, the Achilles tendon, which yanks your heel up so you can reach the top shelf.',
        memoryAid: { title: 'Belly on show, soleus below', text: 'Gastrocnemius means belly of the leg: the bulge on show. Soleus is named after the sole, a flat fish, and lies flat underneath. Both pull on the Achilles to point the toes.' },
        movements: {
          everyday: 'Standing on tiptoe, pushing off when you walk, and jumping.',
          yoga: 'Lengthening in Downward Dog as the heels reach for the floor. Working when you rise onto the balls of your feet.',
        },
        onTheCouch: FIND_IT + 'With the client prone, ask them to press the ball of the foot into your hand, like pressing a car pedal. The calf tightens and you can trace it down into the Achilles tendon.',
        simpler: 'The calf has two main muscles. Gastrocnemius is on the surface and crosses the knee. Soleus is flat and lies underneath. Both attach to the heel by the Achilles tendon and point the foot down.',
      },
    ],
    questions: [
      {
        id: 'm5-q4-1',
        prompt: 'Which muscle lifts the foot up towards the shin?',
        options: ['Soleus', 'Gastrocnemius', 'Tibialis anterior', 'Biceps femoris'],
        answer: 2,
        explanation: 'Tibialis anterior, the toe tapper on the front of the shin. Soleus and gastrocnemius do the opposite and point the foot down. Biceps femoris is a hamstring in the thigh.',
      },
      {
        id: 'm5-q4-2',
        prompt: 'Which calf muscle crosses the knee as well as the ankle?',
        options: ['Gastrocnemius', 'Soleus', 'Tibialis anterior', 'Both soleus and tibialis anterior'],
        answer: 0,
        explanation: 'Gastrocnemius, because its two heads start on the femur, above the knee. Soleus starts below the knee on the tibia and fibula, so it only works the ankle. Tibialis anterior is on the front of the shin, not the calf.',
      },
      {
        id: 'm5-q4-3',
        prompt: 'Gastrocnemius and soleus both join which tendon?',
        options: ['Patellar tendon', 'Achilles (calcaneal) tendon', 'Hamstring tendon', 'Biceps tendon'],
        answer: 1,
        explanation: 'The Achilles tendon, also called the calcaneal tendon, which fixes onto the heel bone (calcaneus). The patellar tendon is at the front of the knee, the hamstring tendons are behind the knee, and the biceps tendon is at the elbow.',
      },
    ],
  },
];
