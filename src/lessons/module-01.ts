import type { Lesson } from './types';

/**
 * Module 1: Foundations. Rewritten 9 Dec 2026 in the teacher voice: plain explanation, a silly picture,
 * a memory aid and a massage example for each idea, and a "why" for every answer.
 * Every fact was checked by Claude against the sources below on 9 Dec 2026. Claims that could not be checked were left out.
 */
const TERMS = { title: 'OpenStax Anatomy and Physiology 2e, section 1.3 Anatomical Terminology', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/1-3-anatomical-terminology' };
const MOVEMENTS = { title: 'OpenStax Anatomy and Physiology 2e, section 9.5 Types of Body Movements', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/9-5-types-of-body-movements' };
const SUPINATION = { title: 'Britannica: supination', url: 'https://www.britannica.com/science/supination' };
const FRONTAL = { title: 'Mt Hood CC, Describing Motion and Movements (scapular elevation is a frontal plane movement)', url: 'https://mhcc.pressbooks.pub/hpe172/chapter/describing-motion-and-movements/' };
const CARTWHEEL = { title: 'CrossFit: Anatomical Planes and Axes (cartwheel frontal, somersault sagittal)', url: 'https://www.crossfit.com/essentials/anatomical-planes-axes' };
const SAGITTARIUS = { title: 'Britannica: Sagittarius constellation (the archer)', url: 'https://www.britannica.com/place/Sagittarius-constellation' };
const SAGITTAL = { title: 'Merriam-Webster: sagittal (from Latin sagitta, arrow)', url: 'https://www.merriam-webster.com/dictionary/sagittal' };

export const MODULE_1_LESSONS: Lesson[] = [
  {
    id: 'm1-l1-anatomical-position',
    module: 1,
    code: '1.1',
    title: 'The anatomical position',
    minutes: 10,
    reviewed: true,
    sources: [TERMS, SUPINATION],
    sections: [
      {
        id: 'm1-l1-what',
        heading: 'The ta-da pose',
        paragraphs: [
          'Before we learn a single body part, we need everyone to agree on one starting pose. It’s called the **anatomical position**, and every description in this course starts from it.',
          'Here’s how to stand in it. Stand tall and look straight ahead. Feet flat on the floor, a little apart, toes pointing forwards.',
          'Now the arms. Let them hang by your sides, then turn your palms to face forwards so your thumbs point away from your body. That’s it. You’re in the anatomical position.',
          'Why fuss about the palms? Your forearm has two bones, the **radius** and the **ulna**. Palms forwards, they lie side by side. Palms backwards, they cross over each other. Side by side is far easier to describe, so palms forwards wins.',
        ],
        picture: 'A magician’s assistant bursts out of the box, still in one piece. Arms down by their sides, palms flashed out to the audience: ta-da! Now freeze them. That frozen ta-da is the anatomical position.',
        memoryAid: { title: 'Ta-da!', text: 'Stand tall, feet facing forwards, arms by your sides with palms facing forwards, like a magician’s ta-da. No ta-da palms, no anatomical position.' },
        onTheCouch: 'Your client will spend the whole session lying down, nowhere near a ta-da. It doesn’t matter. When you write ‘tender spot on the front of the left thigh’, you mean the front as if they were standing in the ta-da pose. Any therapist who reads your notes will find the same spot.',
        simpler: 'Stand up straight, feet flat and a little apart, arms down by your sides, palms facing forwards. That is the standard pose. Therapists always describe the body from this pose, even if the person is lying down or bent over.',
      },
      {
        id: 'm1-l1-why',
        heading: 'Their left, not yours',
        paragraphs: [
          'Left and right always belong to the body you’re describing, never to you.',
          'So when you face your client, their left arm is on your right. Every new therapist muddles this at least once. Better to muddle it here, where it costs nothing.',
          'Front and back are fixed in the same way. The front of the body is still the front, even when the client is lying face down with it squashed into the couch.',
        ],
        picture: 'Shake hands with your client. Your right hand reaches straight across to their right hand, which is on your left. Face to face, left and right swap sides.',
        memoryAid: { title: 'Face to face', text: 'Face to face, the sides swap place.' },
        onTheCouch: 'A client says ‘it’s my right shoulder’. You’re facing them, so it’s on your left. Before you touch anything, point and ask ‘this one?’ Two seconds of checking saves half an hour on the wrong shoulder.',
        simpler: 'The body has a fixed front and back and a fixed left and right. The standard pose stops the words changing when someone turns around. The client’s left is your right when you stand in front of them.',
      },
      {
        id: 'm1-l1-prone-supine',
        heading: 'Face down, face up: prone and supine',
        paragraphs: [
          'Two words you’ll use on the couch every single day.',
          '**Prone** means lying face down. **Supine** means lying face up, on your back.',
          'Prone and supine only tell you how the client is lying. They don’t change any of the direction words in the next lesson. The front of the body is still the front, whichever way up it is.',
        ],
        picture: 'Supine: your client lies on their back balancing a bowl of soup on their tummy. You can only carry soup face up. Prone: the same client face down in the face hole, nose to the floor, gently dribbling (they all do it, never mention it).',
        memoryAid: { title: 'Spine and nose', text: 'Supine: lying on your spine, face up, with a bowl of soup balanced on your tummy. Prone: face down, squashing your nose.' },
        onTheCouch: '‘Could you turn over onto your back for me?’ means moving the client from prone to supine. You’ll hear both words in every treatment room, and you’ll write them in your notes, for example ‘calves treated prone’.',
        simpler: 'Prone means lying face down. Supine means lying face up on your back. The front of the body is still called the front, whichever way the client is lying.',
      },
    ],
    questions: [
      {
        id: 'm1-q1-1',
        prompt: 'In the anatomical position, which way do the palms face?',
        options: ['Facing the thighs', 'Backwards, thumbs pointing in', 'Upwards, like holding a tray', 'Forwards, thumbs pointing away from the body'],
        answer: 3,
        explanation: 'Forwards, thumbs pointing away from the body: the ta-da. Facing the thighs is how most people stand when relaxed, which is exactly why it’s the tempting wrong answer. Backwards and tray-style are nowhere near a ta-da.',
        variants: [
          {
            prompt: 'Standing in the anatomical position, which way do your thumbs point?',
            options: ['Towards your body', 'Away from your body', 'Straight up at the ceiling', 'Behind you'],
            answer: 1,
            explanation: 'Away from the body. With the palms facing forwards, the thumbs point outwards, which is why the two forearm bones lie side by side.',
          },
          {
            prompt: 'Which pose is the anatomical position?',
            options: ['Arms out wide, palms down', 'Arms hanging by the sides, palms facing forwards', 'Arms crossed, palms facing back', 'Arms over the head'],
            answer: 1,
            explanation: 'Arms hanging by the sides with the palms facing forwards: the ta-da pose.',
          },
        ],
      },
      {
        id: 'm1-q1-2',
        prompt: 'A client lies face down on the couch. Which pose do you still use to describe their body?',
        options: ['The anatomical position', 'Their relaxed lying pose', 'A sitting pose', 'Whatever pose the couch allows'],
        answer: 0,
        explanation: 'Always the anatomical position. However the client is lying, sitting or twisted, we describe them as if they were standing in the ta-da pose. One pose for everyone means nobody argues about what ‘front’ means. The other answers would change from client to client.',
        variants: [
          {
            prompt: 'A client is lying face up on the couch. Which pose do you still use to describe their body?',
            options: ['Their lying pose', 'The anatomical position', 'Side-lying', 'Whatever pose they chose'],
            answer: 1,
            explanation: 'The anatomical position. Describing every body from it keeps the words the same, whatever pose the client is in.',
          },
        ],
      },
      {
        id: 'm1-q1-3',
        prompt: 'You stand facing a client. Their left arm is on which side from your point of view?',
        options: ['Your left', 'Straight ahead of you', 'Your right', 'It depends which way they are lying'],
        answer: 2,
        explanation: 'Your right. Face to face, the sides swap place. Left and right always belong to the client’s body, so the answer can’t depend on where you stand or how they lie.',
        variants: [
          {
            prompt: 'You face a client. Their right knee is on which side from your point of view?',
            options: ['Your right', 'Your left', 'Straight ahead of you', 'It depends on their pose'],
            answer: 1,
            explanation: 'Your left. Face to face, the sides swap places, so the client’s right knee is on your left.',
          },
        ],
      },
      {
        id: 'm1-q1-4',
        prompt: 'A client is lying face up on the couch. What is this position called?',
        options: ['Prone', 'Supine', 'Side-lying', 'The anatomical position'],
        answer: 1,
        explanation: 'Supine: lying on your spine, holding soup. Prone is face down, flat on your nose. Side-lying is lying on one side. The anatomical position is standing, so it’s not a way of lying on the couch at all.',
        variants: [
          {
            prompt: 'A client lies face down, nose in the face hole. What is this position called?',
            options: ['Supine', 'Prone', 'The anatomical position', 'Lateral'],
            answer: 1,
            explanation: 'Prone: lying face down. Supine is the opposite, lying face up.',
          },
        ],
      },
    ],
  },
  {
    id: 'm1-l2-directional-terms',
    module: 1,
    code: '1.2',
    title: 'Directional terms',
    minutes: 12,
    reviewed: true,
    sources: [TERMS],
    sections: [
      {
        id: 'm1-l2-pairs',
        heading: 'The opposite pairs',
        paragraphs: [
          'Direction words come in opposite pairs, like socks. Learn one and you get its partner free.',
          'Each word tells you where something is compared with something else. So you’ll always meet them in a sentence like ‘the knee is superior to the ankle’.',
          '**Anterior** means towards the front. **Posterior** means towards the back. Your nose is anterior. Your shoulder blades are posterior.',
          '**Superior** means towards the head. **Inferior** means towards the feet. Your chin is superior to your belly button, and your belly button is inferior to your chin.',
          'The **midline** is an imaginary line running straight down the middle of you, through your nose and belly button.',
          '**Medial** means towards the midline. **Lateral** means away from it, out to the sides. Your nose is medial to your ears, and your ears are lateral to your nose.',
        ],
        picture: 'Superior is Superman, always flying up at the head end. Inferior is down by the feet, where it’s a bit smelly. Posterior is your bum, round the back. Medial is a meddler, standing right in the middle of everything. Lateral is someone sidling out of the side door saying ‘see you later’.',
        memoryAid: { title: 'Bum at the back, Superman on top', text: 'Your posterior is your bum, and your bum is at the back. Superman is superior, flying above everyone. The meddler stays medial, in the middle of everything. Lateral waves ‘see you later’ out of the side door.' },
        onTheCouch: 'Your notes might read ‘tight band on the lateral thigh, tender just superior to the knee’. Another therapist can find that exact spot without ringing you. That’s why we bother with the posh words.',
        simpler: 'Pairs that mean opposites: front and back (anterior and posterior), head end and foot end (superior and inferior), and middle and outside (medial and lateral). Medial means nearer the middle line. Lateral means further from the middle line.',
      },
      {
        id: 'm1-l2-limbs',
        heading: 'Arms and legs: proximal and distal',
        paragraphs: [
          '**Proximal** and **distal** are words for arms and legs.',
          'The trick is where you measure from: the point where the limb joins the trunk. That’s the shoulder for the arm and the hip for the leg. Not the midline. This catches lots of people out, so slow down here.',
          'Proximal means closer to where the limb joins the trunk. Distal means further away. Your elbow is proximal to your wrist. Your fingers are distal to your elbow. Your knee is distal to your hip.',
          'Each limb bone has a proximal end and a distal end too. The **femur**, your thigh bone, has its proximal end at the hip and its distal end at the knee.',
        ],
        picture: 'Femur rhymes with lemur. A lemur climbs onto your lap and sits down, so it’s sitting on your femurs, your two thigh bones. Its little face is up by your hips, close to your body: proximal. Its long stripy tail dangles down towards your knees, far away: distal.',
        memoryAid: { title: 'Close pal, distant cousin', text: 'Proximal is your close pal, in close proximity to the trunk. Distal is the distant cousin, out at the far end.' },
        onTheCouch: 'A runner points at their shin and says it hurts ‘lower down’. You write ‘tender on the medial shin, distal third’. Distal tells the next person it’s the end nearer the ankle, with no guessing about what ‘lower down’ meant.',
        simpler: 'Proximal and distal are for arms and legs. Start at the point where the arm or leg joins the body. Close to that point is proximal. Far from it is distal. The wrist is distal to the elbow.',
      },
      {
        id: 'm1-l2-surface',
        heading: 'Surface and depth, same side and other side',
        paragraphs: [
          '**Superficial** means nearer the surface of the body. **Deep** means further in. Your skin is superficial to your muscles, and your bones are deep to them.',
          '**Ipsilateral** means on the same side of the body. **Contralateral** means on the opposite side. Your right hand and right foot are ipsilateral. Your right hand and left foot are contralateral.',
        ],
        picture: 'Superficial is the person at a party who only talks about your hair. Deep is the friend who corners you in the kitchen at 2am to discuss the meaning of life. Ipsi sounds like ‘it’s the same’. Contra is contrary, the friend who always picks the other side.',
        memoryAid: { title: 'Skim, dig, same, contrary', text: 'Superficial skims the surface like a pebble on a pond, deep digs down. Ipsilateral is the same side, contralateral is the contrary side.' },
        onTheCouch: 'Your notes will say how deep you worked and on which side, for example ‘superficial strokes only on the right calf’. Write ‘ipsilateral’ or ‘contralateral’ when a client feels something on the same side or the other side from where you’re working.',
        simpler: 'Superficial means near the skin. Deep means further in. Ipsilateral means the same side of the body. Contralateral means the opposite side.',
      },
    ],
    questions: [
      {
        id: 'm1-q2-1',
        prompt: 'Which term means "towards the back"?',
        options: ['Anterior', 'Superior', 'Posterior', 'Medial'],
        answer: 2,
        explanation: 'Posterior, as in your posterior, your bum, which is round the back. Anterior is its opposite partner, the front. Superior means towards the head and medial means towards the midline, so neither is about the back.',
        variants: [
          {
            prompt: 'Which term means towards the front of the body?',
            options: ['Posterior', 'Inferior', 'Anterior', 'Medial'],
            answer: 2,
            explanation: 'Anterior, the front. Posterior is its opposite, the back.',
          },
        ],
      },
      {
        id: 'm1-q2-2',
        prompt: 'The elbow is ___ to the wrist.',
        options: ['Proximal', 'Distal', 'Medial', 'Inferior'],
        answer: 0,
        explanation: 'Proximal. Measure from where the arm joins the trunk, at the shoulder. The elbow is closer to the shoulder than the wrist is, so it’s the close pal. Distal is the wrong way round. Inferior is wrong too, because in the ta-da pose the elbow is above the wrist, and for limbs we use proximal and distal anyway.',
        variants: [
          {
            prompt: 'The wrist is ___ to the elbow.',
            options: ['Proximal', 'Distal', 'Medial', 'Superficial'],
            answer: 1,
            explanation: 'Distal. The arm joins the trunk at the shoulder, so the wrist is further from that point than the elbow is.',
          },
        ],
      },
      {
        id: 'm1-q2-3',
        prompt: 'The nose is ___ to the ears.',
        options: ['Lateral', 'Inferior', 'Superficial', 'Medial'],
        answer: 3,
        explanation: 'Medial. The nose sits on the midline and the ears are out at the sides. So the ears are lateral to the nose, and the nose is medial to the ears. Always check which way round the sentence goes.',
        variants: [
          {
            prompt: 'The ears are ___ to the nose.',
            options: ['Medial', 'Lateral', 'Superior', 'Deep'],
            answer: 1,
            explanation: 'Lateral. The nose sits on the midline and the ears are out at the sides, further from the midline.',
          },
        ],
      },
      {
        id: 'm1-q2-4',
        prompt: 'The skin is ___ to the muscles underneath it.',
        options: ['Deep', 'Superficial', 'Proximal', 'Contralateral'],
        answer: 1,
        explanation: 'Superficial: the skin is at the surface, the party person who only talks about your hair. The muscles are deep to the skin. Proximal is for limbs and contralateral is about sides, so neither describes depth.',
        variants: [
          {
            prompt: 'The muscles are ___ to the skin.',
            options: ['Superficial', 'Deep', 'Distal', 'Medial'],
            answer: 1,
            explanation: 'Deep. The muscles lie under the skin, further from the surface.',
          },
        ],
      },
      {
        id: 'm1-q2-6',
        prompt: 'A client points to a spot on their thigh just above the knee. Which end of the femur is that?',
        options: ['The proximal end', 'The distal end', 'The posterior end', 'The contralateral end'],
        answer: 1,
        explanation: 'The distal end. The lemur’s tail dangles down towards the knee, far from where the leg joins the trunk at the hip. The proximal end is up at the hip, by the lemur’s face. Posterior means the back and contralateral means the other side, and neither names an end of a bone.',
        variants: [
          {
            prompt: 'A client points to a spot on the upper thigh, near the hip. Which end of the femur is that?',
            options: ['The distal end', 'The proximal end', 'The lateral end', 'The superficial end'],
            answer: 1,
            explanation: 'The proximal end. The hip is where the leg joins the trunk, so a spot near the hip is at the proximal end.',
          },
        ],
      },
    ],
  },
  {
    id: 'm1-l3-planes-and-movements',
    module: 1,
    code: '1.3',
    title: 'Planes and movements',
    minutes: 15,
    reviewed: true,
    sources: [TERMS, MOVEMENTS, SAGITTAL, SAGITTARIUS, FRONTAL, CARTWHEEL],
    sections: [
      {
        id: 'm1-l3-planes',
        heading: 'The three planes',
        paragraphs: [
          'A **plane** is an imaginary flat sheet that slices through the body. No actual slicing, I promise.',
          'There are three planes, and each one cuts you a different way.',
          'The **sagittal plane** slices you into a left side and a right side. The name comes from sagitta, the Latin for arrow. Picture an arrow flying front to back straight through you and you’ve got it.',
          'The **frontal plane**, also called the **coronal plane**, slices you into a front half and a back half.',
          'The **transverse plane** slices straight across, into a top half and a bottom half. You may also hear it called the **horizontal plane**.',
        ],
        picture: 'Sagittal: an archer fires an arrow in at your nose and out of the back of your head. Frontal: you walk face first into a glass door. Transverse: a magician saws you in half, top from bottom.',
        memoryAid: { title: 'Archer, glass door, saw', text: 'Sagittal: an archer’s arrow flies front to back and splits you into left and right.\nFrontal: a glass door splits you into front and back.\nTransverse: a magician’s saw splits you into top and bottom.' },
        onTheCouch: 'Physios, coaches and your teacher will all talk in planes. When a coach says a footballer is ‘weak in the frontal plane’, you’ll know they mean side-to-side movement, not forwards and backwards.',
        simpler: 'Sagittal cuts the body into left and right, like an arrow down the middle. Frontal cuts it into front and back. Transverse cuts it across the middle, into top and bottom halves.',
      },
      {
        id: 'm1-l3-movements',
        heading: 'Which movements happen in which plane',
        paragraphs: [
          'Here’s the trick. A movement belongs to a plane when the body part moves along that flat sheet, staying parallel to it.',
          'Sagittal plane: **flexion** and **extension**, the forwards and backwards movements. Think of bending the elbow, kicking a football, nodding yes or touching your toes.',
          'Flexion usually bends a joint, making the angle between the bones smaller. Extension straightens it again.',
          'Frontal plane: **abduction** and **adduction**, the side-to-side movements. Think of lifting your arm out to the side, doing a star jump, or bending sideways to pick up a shopping bag.',
          'Abduction takes a limb away from the midline. Adduction brings it back in.',
          'Transverse plane: **rotation**, the twisting movements. Think of shaking your head no, or twisting round to look behind you.',
        ],
        picture: 'Sagittal: you’re walking down a very narrow corridor. Anything you can do without bashing the walls (walking, kicking, nodding, bowing) is sagittal. Frontal: you’re squashed flat against that glass door. Anything you can do while staying pressed to the glass (star jumps, side bends) is frontal. Transverse: you’re standing in a hula hoop. Anything that twists you round inside the hoop is transverse.',
        memoryAid: { title: 'Yes, no, maybe', text: 'Nod yes: sagittal. Shake no: transverse. Tilt an ear to your shoulder for a ‘maybe’: frontal. And AB-duction takes the arm AWAY, like being abducted by aliens, while AD-duction ADDs it back.' },
        onTheCouch: 'When you assess a shoulder, you’ll ask the client to lift the arm forwards (flexion), out to the side (abduction) and to rotate it, then notice which one hurts or stops short.',
        simpler: 'Flexion bends a joint and extension straightens it. Abduction moves a limb away from the middle of the body. Adduction moves it back towards the middle. Rotation turns a part around its own long axis.',
      },
      {
        id: 'm1-l3-frontal-traps',
        heading: 'The two frontal plane traps',
        paragraphs: [
          'The frontal plane trips almost everyone up, so here are the two classic traps.',
          'Trap one: the shrug. Your shoulders go straight up and down, so it feels as if it should be sagittal. It isn’t, because sagittal means forwards and backwards. Stand against the glass door and you can shrug without your shoulders leaving the glass. The shoulder blades slide up and down in the frontal plane.',
          'Trap two: the cartwheel. You spin all the way round, so it feels like rotation in the transverse plane. It isn’t. Your whole body wheels sideways, flat against the glass door the whole way round, so a cartwheel is frontal.',
          'Compare a forward roll. That goes head over heels down the narrow corridor, so it’s sagittal.',
          'The test: could I do this pressed flat against the glass door? If yes, it’s frontal.',
        ],
        picture: 'A cartwheel is a person-shaped pizza cutter rolling along the glass door. A forward roll is a hedgehog rolling down the narrow corridor.',
        memoryAid: { title: 'Glass door test', text: 'Shrugs and cartwheels stick to the glass. If it can happen pressed flat on the glass door, it’s frontal.' },
        onTheCouch: 'A client says it hurts when they lift their arm out to the side. You write ‘pain on abduction’. Anyone reading your notes knows the movement and the plane (frontal) straight away, without a single extra word.',
        simpler: 'In the frontal plane, the body moves side to side. A shoulder shrug and a cartwheel are both frontal plane movements. If you could do the movement while pressed flat against a wall, it is in the frontal plane.',
      },
    ],
    questions: [
      {
        id: 'm1-q3-1',
        prompt: 'Which plane splits the body into left and right halves?',
        options: ['Frontal', 'Coronal', 'Transverse', 'Sagittal'],
        answer: 3,
        explanation: 'Sagittal: Cupid’s arrow through the nose. Frontal and coronal are two names for the same plane, the glass door, which splits front from back. Transverse is the magician’s saw, top from bottom.',
        variants: [
          {
            prompt: 'Which plane runs from front to back and splits the body into left and right halves?',
            options: ['Frontal', 'Transverse', 'Sagittal', 'Oblique'],
            answer: 2,
            explanation: 'Sagittal, the arrow through the nose. Frontal is the glass door, which splits the body into front and back.',
          },
        ],
      },
      {
        id: 'm1-q3-2',
        prompt: 'Bending the elbow is which movement, and in which plane?',
        options: ['Abduction, frontal', 'Flexion, sagittal', 'Rotation, transverse', 'Adduction, sagittal'],
        answer: 1,
        explanation: 'Flexion in the sagittal plane. The forearm swings forwards and up, down the narrow corridor. Abduction is frontal and rotation is transverse, so neither fits a bend. ‘Adduction, sagittal’ is a mismatch, because adduction lives in the frontal plane.',
        variants: [
          {
            prompt: 'Straightening the knee is which movement, and in which plane?',
            options: ['Extension, sagittal', 'Abduction, frontal', 'Rotation, transverse', 'Flexion, sagittal'],
            answer: 0,
            explanation: 'Extension in the sagittal plane. The lower leg swings forwards and out, down the narrow corridor. Bending the knee is flexion.',
          },
        ],
      },
      {
        id: 'm1-q3-3',
        prompt: 'Lifting the arm out to the side is called what?',
        options: ['Adduction', 'Extension', 'Abduction', 'Rotation'],
        answer: 2,
        explanation: 'Abduction: the arm is taken away from the midline, abducted by aliens. Adduction brings it back in. Extension is a sagittal movement and rotation is a twist, so neither is a lift out to the side.',
        variants: [
          {
            prompt: 'Bringing the arm back in towards the body is called what?',
            options: ['Abduction', 'Adduction', 'Flexion', 'Rotation'],
            answer: 1,
            explanation: 'Adduction, the opposite of abduction. It brings the limb back towards the midline.',
          },
        ],
      },
      {
        id: 'm1-q3-4',
        prompt: 'A client shrugs their shoulders up towards their ears. Which plane is that?',
        options: ['Frontal', 'Sagittal', 'Transverse', 'No plane, it is just up and down'],
        answer: 0,
        explanation: 'Frontal. The shoulders slide up and down along the glass door without leaving it. Up and down feels sagittal, but sagittal movements go forwards and backwards. There’s no twist, so it isn’t transverse, and every movement belongs to a plane.',
        variants: [
          {
            prompt: 'A client lifts both shoulders up towards their ears. Which plane is that movement in?',
            options: ['Sagittal', 'Transverse', 'Frontal', 'Oblique'],
            answer: 2,
            explanation: 'Frontal. The shoulders slide up and down along the glass door without leaving it.',
          },
        ],
      },
      {
        id: 'm1-q3-5',
        prompt: 'Which plane does a cartwheel happen in?',
        options: ['Sagittal', 'Transverse', 'It changes halfway round', 'Frontal'],
        answer: 3,
        explanation: 'Frontal. The body wheels sideways, flat along the glass door the whole time. It feels like a spin, which tempts people towards transverse, but transverse means twisting round inside the hula hoop. A forward roll would be sagittal.',
        variants: [
          {
            prompt: 'A client bends sideways, bringing one ear towards the shoulder. Which plane is that in?',
            options: ['Sagittal', 'Transverse', 'Frontal', 'Oblique'],
            answer: 2,
            explanation: 'Frontal. The body bends sideways, flat along the glass door.',
          },
        ],
      },
      {
        id: 'm1-q3-6',
        prompt: 'Shaking your head to say no happens in which plane?',
        options: ['Sagittal', 'Transverse', 'Frontal', 'All three at once'],
        answer: 1,
        explanation: 'Transverse: your head twists round inside the hula hoop. Nodding yes is sagittal, and tilting an ear to your shoulder (maybe) is frontal.',
        variants: [
          {
            prompt: 'Nodding your head to say yes happens in which plane?',
            options: ['Frontal', 'Sagittal', 'Transverse', 'Oblique'],
            answer: 1,
            explanation: 'Sagittal: the head nods forwards and back, through the arrow.',
          },
        ],
      },
    ],
  },
];
