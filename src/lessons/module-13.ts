import type { Lesson } from './types';

/**
 * Module 13: Hip and pelvis. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 * Memory aids are tied to the topic (B3x's rule, 9 Dec 2026).
 */
const PELVIS = { title: 'OpenStax Anatomy and Physiology, 8.3 The Pelvic Girdle and Pelvis', url: 'https://openstax.org/books/anatomy-and-physiology/pages/8-3-the-pelvic-girdle-and-pelvis' };
const JOINTS = { title: 'OpenStax Anatomy and Physiology, 9.6 Anatomy of Selected Synovial Joints', url: 'https://openstax.org/books/anatomy-and-physiology/pages/9-6-anatomy-of-selected-synovial-joints' };
const MUSCLES = { title: 'OpenStax Anatomy and Physiology, 11.6 Appendicular Muscles of the Pelvic Girdle and Lower Limbs', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs' };
const SIJ = { title: 'Physiopedia, Sacroiliac Joint', url: 'https://www.physio-pedia.com/Sacroiliac_joint' };
const GLUTES = { title: 'Kenhub, Gluteal muscles', url: 'https://www.kenhub.com/en/library/anatomy/gluteal-muscles' };
const GMED = { title: 'Physiopedia, Gluteus Medius', url: 'https://www.physio-pedia.com/Gluteus_Medius' };
const PSOAS = { title: 'Kenhub, Iliopsoas muscle', url: 'https://www.kenhub.com/en/library/anatomy/iliopsoas-muscle' };
const PIRI = { title: 'Kenhub, Piriformis muscle', url: 'https://kenhub.com/en/library/anatomy/piriformis-muscle' };
const PIRI_RAD = { title: 'Radiopaedia, Piriformis muscle', url: 'https://radiopaedia.org/articles/5001' };

export const MODULE_13_LESSONS: Lesson[] = [
  {
    id: 'm13-l1-pelvis',
    module: 13,
    code: '13.1',
    title: 'The pelvic girdle',
    minutes: 15,
    reviewed: true,
    sources: [PELVIS, SIJ],
    sections: [
      {
        id: 'm13-l1-bones',
        heading: 'Three bones welded into one',
        paragraphs: [
          'Each hip bone starts life as three separate bones, the **ilium**, the **ischium** and the **pubis**, which fuse together in the late teenage years.',
          'The ilium is the big fan-shaped part at the top. The ischium is at the back and bottom. The pubis is at the front.',
          'All three meet at the **acetabulum**, a deep cup on the outside of the hip bone. That cup is the socket of the hip joint.',
          'The whole pelvis is four bones: the two hip bones, plus the sacrum and the coccyx at the back.',
        ],
        picture: 'Stand with your hands on your hips. Your hands are resting on the ilium. Now sit down on a hard chair: the bones you feel pressing into it are the ischium. The pubis is at the front, the part you’d keep out of public view.',
        memoryAid: { title: 'Hands on, sit on, front on show', text: 'Ilium: where your hands go when you stand with hands on hips. Ischium: the one you sit on (“iSIT-chium”). Pubis: at the front, where it’s polite to keep it private in public.' },
        onTheCouch: 'Hands on hips is a real landmark check. When you start work on the lower back or glutes, the ilium gives you the top edge of the pelvis to work from.',
        simpler: 'Each hip bone is three bones fused together: the ilium (top), the ischium (bottom and back) and the pubis (front). They meet at the hip socket, the acetabulum. The two hip bones plus the sacrum and coccyx make the pelvis.',
      },
      {
        id: 'm13-l1-landmarks',
        heading: 'Bumps you can feel',
        paragraphs: [
          'The **iliac crest** is the curved top edge of the ilium. You can feel it along your waistline.',
          'At the front end of the crest is the **anterior superior iliac spine** (**ASIS**), the bony point at the front of the hip. Thigh muscles attach here.',
          'At the back end of the crest is the **posterior superior iliac spine** (**PSIS**). Muscles and ligaments round it can make a small dimple in the skin of the lower back.',
          'The **ischial tuberosity** is the rough lump at the bottom of the ischium. It takes your weight when you sit, and the muscles on the back of the thigh attach to it.',
        ],
        picture: 'A belt. The iliac crest is where the belt sits. The buckle area at the front, on each side, is the ASIS. At the back, two little dimples just below the belt line mark the PSIS.',
        memoryAid: { title: 'A for front, P for back', text: 'ASIS is Anterior (the front points of the belt). PSIS is Posterior (the dimples at the back). Both are the ends of the same crest.' },
        onTheCouch: 'On a prone client the PSIS dimples help you find the sacroiliac joints, which sit close by. The ischial tuberosities are your landmark for where the hamstrings begin, so work there with care and clear consent.',
        simpler: 'The iliac crest is the top of the hip bone at your waist. The ASIS is the bony point at the front, the PSIS is at the back (often a dimple), and the ischial tuberosities are the sit bones.',
      },
      {
        id: 'm13-l1-joints',
        heading: 'The joints that lock the ring',
        paragraphs: [
          'At the front, the two hip bones meet in the middle at the **pubic symphysis**.',
          'At the back, each ilium joins the sacrum at a **sacroiliac (SI) joint**. It is a **synovial joint**, but it moves very little, only a few millimetres, and it is held by strong ligaments.',
          'The SI joints pass the load of the upper body from the spine down into the legs and help absorb shock.',
          'Compare this with the shoulder girdle from Module 12, which floats on muscles and moves freely. The pelvis is built strong and tightly joined because it carries your weight.',
        ],
        picture: 'A stone archway. The sacrum is the keystone at the top, wedged between the two hip bones. Weight comes down the spine onto the keystone and is passed out through the arch to the legs.',
        memoryAid: { title: 'Shoulder floats, pelvis locks', text: 'Shoulder girdle: floating surfboard, built to move. Pelvic girdle: stone arch with a keystone (the sacrum), built to carry weight.' },
        onTheCouch: 'Clients sometimes point to pain right over the PSIS dimples and call it “my SI joint”. Note where they point and refer if you are unsure. Your job is the soft tissue around it, not diagnosing the joint.',
        simpler: 'The hip bones meet at the front at the pubic symphysis and at the back join the sacrum at the sacroiliac joints. The SI joints barely move. They pass weight from the spine down to the legs.',
      },
    ],
    questions: [
      {
        id: 'm13-q1-1',
        prompt: 'Which three bones fuse to make each hip bone?',
        options: ['Ilium, ischium, pubis', 'Ilium, sacrum, coccyx', 'Femur, ilium, pubis', 'Ischium, sacrum, pubis'],
        answer: 0,
        explanation: 'Ilium, ischium and pubis: hands on, sit on, front. The sacrum and coccyx are part of the pelvis but not the hip bone, which is the trap in options two and four. The femur is the thigh bone.',
      },
      {
        id: 'm13-q1-2',
        prompt: 'Which part of the pelvis do you sit on?',
        options: ['The iliac crest', 'The ASIS', 'The ischial tuberosities', 'The pubic symphysis'],
        answer: 2,
        explanation: 'The ischial tuberosities, the “iSIT-chium”. The iliac crest is where your hands rest at the waist, the ASIS is the front point of the hip, and the pubic symphysis is the joint at the front.',
      },
      {
        id: 'm13-q1-3',
        prompt: 'What is the acetabulum?',
        options: ['The socket of the hip joint', 'The joint between sacrum and ilium', 'The top edge of the ilium', 'A muscle of the hip'],
        answer: 0,
        explanation: 'The hip socket, where ilium, ischium and pubis meet. The sacrum and ilium meet at the SI joint, the top edge of the ilium is the iliac crest, and it’s a bone feature, not a muscle.',
      },
      {
        id: 'm13-q1-4',
        prompt: 'What is the main job of the sacroiliac joints?',
        options: ['Lots of movement, like the shoulder', 'Passing load from the spine to the legs', 'Turning the thigh outwards', 'Joining the two hip bones at the front'],
        answer: 1,
        explanation: 'Passing load from spine to legs: the keystone in the arch. The SI joints move only a few millimetres, so they’re nothing like the shoulder. Turning the thigh out is a muscle job, and the front joint is the pubic symphysis.',
      },
    ],
  },
  {
    id: 'm13-l2-hip-joint',
    module: 13,
    code: '13.2',
    title: 'The hip joint',
    minutes: 15,
    reviewed: true,
    sources: [JOINTS],
    sections: [
      {
        id: 'm13-l2-joint',
        heading: 'A deep socket built for weight',
        paragraphs: [
          'The hip joint is a **ball-and-socket joint** between the head of the **femur** and the acetabulum.',
          'Unlike the shallow shoulder socket, the acetabulum is deep and wraps a large area of the **femoral head**. It is deepened further by a rim of fibrocartilage called the **acetabular labrum**.',
          'Because the hip carries body weight, it trades some range of movement for stability. It still moves in every direction, just less far than the shoulder.',
        ],
        picture: 'Compare the shoulder’s golf ball on a tee with an egg sitting snugly in an egg cup. The egg can turn round in any direction, but it’s far harder to knock out.',
        memoryAid: { title: 'Golf tee shoulder, egg cup hip', text: 'Shoulder: ball on a tee, moves loads, falls off easily. Hip: egg in an egg cup, moves less, stays put. The labrum is a rubber rim on both cups.' },
        onTheCouch: 'Because the hip is so stable, a tight hip usually shows up as limited range rather than the joint feeling loose. When you move a client’s hip passively, compare left and right range and note any difference.',
        simpler: 'The hip is a ball-and-socket joint like the shoulder, but the socket is much deeper. It moves less than the shoulder but is much more stable, because it carries your weight.',
      },
      {
        id: 'm13-l2-ligaments',
        heading: 'Ligaments that screw you in',
        paragraphs: [
          'The joint capsule is strong and thickened into three ligaments, the **iliofemoral**, **pubofemoral** and **ischiofemoral**. Each is named after the bone it starts from, and all three run to the femur.',
          'When you stand up straight (hip extension), these ligaments tighten and pull the head of the femur into the socket. That lets you stand upright with very little muscle effort.',
          'A small ligament of the head of the femur runs inside the joint. It gives little support, but it carries an artery to the femoral head.',
          'A “broken hip” is usually a fracture of the **femoral neck**, common in older people, especially with osteoporosis. The hip is also prone to **osteoarthritis**.',
        ],
        picture: 'A jar lid. As you stand up straight, the three ligaments twist like a lid being screwed on, drawing the ball tight into the socket.',
        memoryAid: { title: 'Stand tall, screw it in', text: 'Ilio-, pubo-, ischio-femoral: each named after one of the three hip bones from Lesson 13.1, all ending at the femur. Standing straight screws them tight.' },
        onTheCouch: 'Older clients, or anyone with osteoporosis, may have had a hip fracture or replacement. Ask about it at consultation, as it can change positioning and how much pressure is safe.',
        simpler: 'Three strong ligaments, named after the three hip bones, wrap round the hip joint. When you stand up straight they tighten and hold the ball in. A broken hip is usually a break in the neck of the femur.',
      },
    ],
    questions: [
      {
        id: 'm13-q2-1',
        prompt: 'Why is the hip more stable than the shoulder?',
        options: ['It has a deeper socket and strong ligaments', 'It has no labrum', 'It only moves in one plane', 'The rotator cuff holds it in'],
        answer: 0,
        explanation: 'A deep socket and strong ligaments: the egg in the egg cup. The hip does have a labrum, it moves in all three planes, and the rotator cuff belongs to the shoulder, not the hip.',
      },
      {
        id: 'm13-q2-2',
        prompt: 'What happens to the hip ligaments when you stand up straight?',
        options: ['They go slack', 'They tighten and pull the femoral head into the socket', 'They tear', 'Nothing, they only work when sitting'],
        answer: 1,
        explanation: 'They tighten, screwing the lid on, so you can stand with little muscle effort. Slack is the opposite of what happens, tearing isn’t normal, and they work hardest in standing, not sitting.',
      },
      {
        id: 'm13-q2-3',
        prompt: 'Which of these is NOT one of the three hip capsule ligaments?',
        options: ['Iliofemoral', 'Pubofemoral', 'Ischiofemoral', 'Sacrofemoral'],
        answer: 3,
        explanation: 'Sacrofemoral is made up. The three real ones are named after the three hip bones (ilium, pubis, ischium). The sacrum isn’t one of the hip bones, which is how you can spot the fake.',
      },
      {
        id: 'm13-q2-4',
        prompt: 'A “broken hip” is usually a fracture of…',
        options: ['The iliac crest', 'The neck of the femur', 'The sacrum', 'The pubic symphysis'],
        answer: 1,
        explanation: 'The femoral neck, the narrow bit just below the ball. The iliac crest and sacrum are pelvis bones, and the pubic symphysis is a joint, not the usual break.',
      },
    ],
  },
  {
    id: 'm13-l3-hip-muscles',
    module: 13,
    code: '13.3',
    title: 'Muscles of the hip',
    minutes: 20,
    reviewed: true,
    sources: [MUSCLES, PSOAS, GLUTES, GMED, PIRI, PIRI_RAD],
    sections: [
      {
        id: 'm13-l3-front',
        heading: 'Iliopsoas: the knee lifter',
        paragraphs: [
          '**Iliopsoas** is two muscles, **psoas major** and **iliacus**, which join and attach by one tendon to the **lesser trochanter** of the femur. It is the strongest flexor of the hip.',
          'Psoas major starts on the last thoracic vertebra and all five lumbar vertebrae (T12 to L5). Iliacus starts inside the bowl of the ilium.',
          'Because psoas attaches to the spine, it also helps hold the natural curve of the lower back when standing, and can bend the trunk.',
        ],
        picture: 'Marching in a band, knees lifting high. Every knee lift is iliopsoas pulling the femur up from deep inside your belly and pelvis.',
        memoryAid: { title: 'Ilio from the ilium, psoas from the spine', text: 'The name tells you where it lives: ilio- from the ilium, psoas from the lumbar spine. Together they lift the knee.' },
        movements: {
          everyday: 'Climbing stairs, getting out of a car and sprinting.',
          yoga: 'Holding the legs up in Boat pose, and lifting the knee in Tree. It lengthens on the back leg of Low Lunge.',
        },
        onTheCouch: 'Clients who sit all day or cycle a lot keep their hips flexed for hours. Iliopsoas lies deep in the abdomen, so you work it with great care, or ease it with stretches rather than deep pressure.',
        simpler: 'Iliopsoas is the main muscle that lifts your knee up (hip flexion). It is made of psoas major, from the lower spine, and iliacus, from inside the pelvis.',
      },
      {
        id: 'm13-l3-glutes',
        heading: 'The glutes: power and balance',
        paragraphs: [
          '**Gluteus maximus** is the biggest of the three and the main extensor of the hip: it drives the thigh backwards, as in climbing stairs or standing up from a squat.',
          '**Gluteus medius** and **gluteus minimus** sit underneath, on the side of the pelvis. They abduct the thigh (move it out to the side) and turn it inwards.',
          'Their most important job is keeping the pelvis level. When you stand on one leg, gluteus medius on that side stops the pelvis dropping on the other side. If it’s weak, the opposite hip drops with each step, called a **Trendelenburg gait**.',
          '**Tensor fasciae latae** (**TFL**) sits at the front and outer side of the hip. Together with gluteus maximus it pulls on the **iliotibial (IT) band**, a long strip of tough fascia down the outside of the thigh to the tibia.',
        ],
        picture: 'A waiter carrying a tray of drinks while walking. Gluteus medius is the waiter’s steady hand, keeping the tray (your pelvis) level with every step. A weak hand and the drinks slide off the far side.',
        memoryAid: { title: 'Max pushes, Medius balances', text: 'Maximus is the maximum power for pushing back (stairs, squats). Medius sits in the middle of your side and keeps the tray level when you walk.' },
        movements: {
          everyday: 'Maximus: stairs, hills and standing up. Medius and minimus: walking, side-stepping and standing on one leg.',
          yoga: 'Maximus lifts the hips in Bridge. Medius and minimus steady the pelvis in Tree and Warrior 3.',
        },
        onTheCouch: 'Watch a client walk before treatment. If one side of the pelvis dips each step, gluteus medius on the standing leg may be weak. Note it for referral or exercise advice. The IT band itself is tough fascia, so work the muscles that pull on it rather than scrubbing the band.',
        simpler: 'Gluteus maximus pushes the leg back. Gluteus medius and minimus move the leg out to the side and keep the pelvis level when you walk. TFL and gluteus maximus pull on the IT band down the outside of the thigh.',
      },
      {
        id: 'm13-l3-deep',
        heading: 'Deep rotators and adductors',
        paragraphs: [
          'Under gluteus maximus are six small deep lateral rotators: **piriformis**, **obturator internus**, obturator externus, gemellus superior, gemellus inferior and quadratus femoris. They turn the thigh outwards and help hold the hip joint steady.',
          'Piriformis (Latin for “pear-shaped”) runs from the front of the sacrum to the **greater trochanter**. The **sciatic nerve** usually leaves the pelvis just below it. In some people the nerve, or part of it, passes through the muscle.',
          'On the inside of the thigh, the **adductors** (adductor longus, brevis and magnus) bring the legs back together. **Pectineus** helps too.',
        ],
        picture: 'A pear sitting on top of a thick rope. The pear is piriformis, the rope is the sciatic nerve. If the pear gets tight and heavy, it can squash the rope underneath.',
        memoryAid: { title: 'The pear on the rope', text: 'Piriformis means pear-shaped. The sciatic nerve runs just under the pear, so a tight piriformis can press on it and send symptoms into the buttock and leg.' },
        movements: {
          everyday: 'Rotators: turning your foot out to step out of a car. Adductors: gripping with the knees when you ride a horse.',
          yoga: 'The deep rotators help turn the front thigh out in Warrior 2. The adductors lengthen in Bound Angle pose and wide-legged folds.',
        },
        onTheCouch: 'Buttock pain that gets worse with sitting can come from piriformis irritating the sciatic nerve. Pins and needles, numbness or weakness down the leg are signs to stop and refer, as they need a medical check.',
        simpler: 'Six small deep muscles under the glutes turn the thigh out. One of them is piriformis, and the sciatic nerve usually runs just under it. The adductors on the inner thigh pull the legs together.',
      },
    ],
    questions: [
      {
        id: 'm13-q3-1',
        prompt: 'Which muscle is the strongest flexor of the hip?',
        options: ['Gluteus maximus', 'Iliopsoas', 'Piriformis', 'Adductor magnus'],
        answer: 1,
        explanation: 'Iliopsoas, the knee lifter. Gluteus maximus does the opposite, extension. Piriformis turns the thigh out, and adductor magnus mainly brings the legs together.',
      },
      {
        id: 'm13-q3-2',
        prompt: 'A client’s left hip drops each time they stand on their right leg. Which muscle is most likely weak?',
        options: ['Left gluteus medius', 'Right gluteus medius', 'Right iliopsoas', 'Left piriformis'],
        answer: 1,
        explanation: 'Right gluteus medius, the steady hand on the standing leg. The left side is the tempting answer because that’s where you see the drop, but it’s the standing side’s muscle that should hold the tray level. Iliopsoas and piriformis don’t mainly level the pelvis.',
      },
      {
        id: 'm13-q3-3',
        prompt: 'Which nerve usually runs just below piriformis?',
        options: ['Femoral nerve', 'Sciatic nerve', 'Radial nerve', 'Vagus nerve'],
        answer: 1,
        explanation: 'The sciatic nerve, the rope under the pear. The femoral nerve runs down the front of the thigh, the radial nerve is in the arm, and the vagus nerve is a cranial nerve from Module 6.',
      },
      {
        id: 'm13-q3-4',
        prompt: 'Which muscle is the main extensor of the hip?',
        options: ['Gluteus maximus', 'Gluteus minimus', 'Tensor fasciae latae', 'Iliacus'],
        answer: 0,
        explanation: 'Gluteus maximus, maximum push for stairs and squats. Gluteus minimus abducts and turns the thigh in, TFL works on the IT band, and iliacus is part of iliopsoas, a flexor.',
      },
      {
        id: 'm13-q3-5',
        prompt: 'What do the adductors do?',
        options: ['Move the leg out to the side', 'Bring the legs back together', 'Lift the knee', 'Turn the thigh outwards'],
        answer: 1,
        explanation: 'They bring the legs together, adding them back to the midline. Moving out is abduction (gluteus medius and minimus), lifting the knee is iliopsoas, and turning out is the deep rotators.',
      },
    ],
  },
];
