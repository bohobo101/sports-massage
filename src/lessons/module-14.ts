import type { Lesson } from './types';

/**
 * Module 14: Knee and ankle. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 * Memory aids are tied to the topic (B3x's rule, 9 Dec 2026).
 */
const BONES = { title: 'OpenStax Anatomy and Physiology, 8.4 Bones of the Lower Limb', url: 'https://openstax.org/books/anatomy-and-physiology/pages/8-4-bones-of-the-lower-limb' };
const JOINTS = { title: 'OpenStax Anatomy and Physiology, 9.6 Anatomy of Selected Synovial Joints', url: 'https://openstax.org/books/anatomy-and-physiology/pages/9-6-anatomy-of-selected-synovial-joints' };
const MUSCLES = { title: 'OpenStax Anatomy and Physiology, 11.6 Appendicular Muscles of the Pelvic Girdle and Lower Limbs', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs' };
const FIBULARIS = { title: 'Kenhub, Fibularis (peroneal) muscles of the lower leg', url: 'https://www.kenhub.com/en/library/anatomy/peroneal-muscles-of-the-lower-leg' };
const FIB_FRACTURE = { title: 'Physiopedia, Fibular Fracture', url: 'https://www.physio-pedia.com/Fibular_Fracture' };
const SARTORIUS = { title: 'Britannica, Sartorius muscle', url: 'https://www.britannica.com/science/sartorius-muscle' };
const FIB_LONGUS = { title: 'Physiopedia, Peroneus (Fibularis) Longus', url: 'https://www.physio-pedia.com/Peroneal_(Fibularis)_Longus' };
const HAMSTRINGS = { title: 'Kenhub, Posterior thigh muscles', url: 'https://www.kenhub.com/en/library/anatomy/posterior-thigh-muscles' };
const HIP_THIGH = { title: 'Kenhub, Hip and thigh muscles', url: 'https://www.kenhub.com/en/library/anatomy/hip-and-thigh-muscles' };
const CALF = { title: 'Kenhub, Triceps surae muscle', url: 'https://www.kenhub.com/en/library/anatomy/triceps-surae-muscle' };
const MENISCUS = { title: 'NHS, Meniscus tear', url: 'https://www.nhs.uk/conditions/meniscus-tear/' };

export const MODULE_14_LESSONS: Lesson[] = [
  {
    id: 'm14-l1-knee',
    module: 14,
    code: '14.1',
    title: 'The knee joint',
    minutes: 20,
    reviewed: true,
    sources: [BONES, JOINTS, FIB_FRACTURE, MENISCUS],
    sections: [
      {
        id: 'm14-l1-bones',
        heading: 'Three bones make the knee, with a fourth alongside',
        paragraphs: [
          'The **femur** is the longest and strongest bone in the body, about a quarter of your height. At the knee it sits on the **tibia**, the big weight-bearing bone on the medial (inner) side of the leg.',
          'The **fibula** is the thin bone on the lateral (outer) side. It carries little or none of your weight. Its main job is giving muscles somewhere to attach.',
          'The **patella** (kneecap) is the largest **sesamoid bone** in the body: a bone that grows inside a tendon. It sits in the quadriceps tendon and protects it from rubbing.',
          'The knee is the largest joint in the body. It is really three joints sharing one capsule: kneecap on femur, and femur on the tibia on the inner and outer sides.',
        ],
        picture: 'A tall chef (the femur) standing on a sturdy table (the tibia). A thin walking stick (the fibula) leans against the outside of the table and takes hardly any of the weight. The chef carries a round dinner plate (the patella) tucked into the front of their apron strings (the quadriceps tendon).',
        memoryAid: { title: 'Fibula is the fib', text: 'The fibula looks like a proper leg bone but tells a fib: it carries little or none of your weight. The tibia does the real work, on the inside.' },
        onTheCouch: 'With a client supine, you can feel the patella move when the thigh muscles relax. The thin fibula is easy to feel at its head, just below the outer side of the knee.',
        simpler: 'The knee is where the femur (thigh bone) meets the tibia (shin bone), with the patella (kneecap) at the front. The fibula is the thin outer leg bone and carries little or none of the weight.',
      },
      {
        id: 'm14-l1-menisci',
        heading: 'A hinge with shock absorbers',
        paragraphs: [
          'The knee works mainly as a hinge, bending and straightening. It can only rotate when it is bent.',
          'When you fully straighten the knee, the femur turns slightly inwards and “locks” the joint, so you can stand without much muscle effort. A small muscle at the back, **popliteus**, turns it back to unlock the knee before you bend it.',
          'Between femur and tibia sit two C-shaped pads of **fibrocartilage**, the medial and lateral **menisci**. They are thick at the outer edge and thin at the inner edge. Parts of them heal poorly when torn.',
          'The **medial meniscus** is anchored to the capsule and the inner ligament, so it moves less and is injured far more often than the lateral one.',
        ],
        picture: 'Two orange slices (the menisci) lying on top of a table (the tibia), with the rounded ends of the femur resting in them like two eggs.',
        memoryAid: { title: 'Medial is stuck, so medial gets struck', text: 'The medial meniscus is tied down to the inner ligament. It can’t dodge out of the way, so it’s the one that tears more.' },
        onTheCouch: 'A client with an old meniscus tear may feel the knee click or give way. You work the muscles around the knee, but you don’t try to treat the meniscus itself. Ask about any surgery during consultation.',
        simpler: 'The knee is mostly a hinge. Two C-shaped cartilage pads, the menisci, cushion it. The inner (medial) one is tied down, so it gets injured more.',
      },
      {
        id: 'm14-l1-ligaments',
        heading: 'Two crossed ligaments, two side straps',
        paragraphs: [
          'Inside the knee, two cruciate (crossed) ligaments run between femur and tibia. The **anterior cruciate ligament** (**ACL**) tightens when the knee straightens and stops it bending backwards too far (**hyperextension**).',
          'The **posterior cruciate ligament** (**PCL**) is the stronger of the two. It stops the femur sliding forwards off the tibia when the knee is bent and bearing weight.',
          'Outside the capsule, the **tibial (medial) collateral ligament** and the **fibular (lateral) collateral ligament** stop the straight knee bending sideways or twisting.',
          'A hard blow to the outside of a straight knee can injure three structures in a row: the tibial collateral ligament, the medial meniscus and the ACL. This is called the “**terrible triad**”.',
        ],
        picture: 'Cross your index and middle fingers: those are the cruciates, crossing inside the knee. Now put a strap down each side of the knee like the side straps of a knee brace: those are the collaterals.',
        memoryAid: { title: 'Crossed in the middle, straps on the sides', text: 'Cruciate means crossed: ACL and PCL cross inside. Collaterals are the side straps: tibial on the inner side (the tibia’s side), fibular on the outer side (the fibula’s side).' },
        onTheCouch: 'Knee ligament injuries often happen in sport, for example when a runner twists or changes direction quickly. A client with a recent injury, swelling or a knee that gives way needs a medical assessment first. Massage of the surrounding muscles comes later, in the recovery phase.',
        simpler: 'The ACL and PCL cross inside the knee and stop it sliding or bending too far. The two collateral ligaments on the sides stop it bending sideways. A blow to the outside of the knee can hurt the inner ligament, the inner meniscus and the ACL together.',
      },
    ],
    questions: [
      {
        id: 'm14-q1-1',
        prompt: 'Which leg bone carries your body weight?',
        options: ['Fibula', 'Tibia', 'Patella', 'Talus'],
        answer: 1,
        explanation: 'The tibia, the table the chef stands on. The fibula tells a fib: it carries little or none of the weight. The patella is the kneecap, and the talus is in the ankle, below the leg.',
      },
      {
        id: 'm14-q1-2',
        prompt: 'What kind of bone is the patella?',
        options: ['A long bone', 'A sesamoid bone that sits inside a tendon', 'A flat bone of the pelvis', 'A carpal bone'],
        answer: 1,
        explanation: 'A sesamoid bone, the largest in the body, inside the quadriceps tendon. It isn’t a long bone like the femur, it isn’t part of the pelvis, and carpals are in the wrist.',
      },
      {
        id: 'm14-q1-3',
        prompt: 'Which meniscus is injured more often, and why?',
        options: ['Lateral, because it is thicker', 'Medial, because it is anchored and moves less', 'Lateral, because it is on the outside', 'Both equally'],
        answer: 1,
        explanation: 'The medial one: stuck, so it gets struck. It’s tied to the capsule and inner ligament, so it can’t move out of the way. Both menisci are thick at the outer edge, so thickness isn’t the reason, and the risk isn’t equal.',
      },
      {
        id: 'm14-q1-4',
        prompt: 'Which ligament stops the knee bending backwards too far?',
        options: ['Anterior cruciate ligament', 'Posterior cruciate ligament', 'Fibular collateral ligament', 'Patellar ligament'],
        answer: 0,
        explanation: 'The ACL, which tightens as the knee straightens. The PCL stops the femur sliding forward on a bent knee, the fibular collateral stops sideways bending, and the patellar ligament joins the kneecap to the tibia.',
      },
      {
        id: 'm14-q1-5',
        prompt: 'Which muscle unlocks the straight knee so it can bend?',
        options: ['Rectus femoris', 'Popliteus', 'Soleus', 'Sartorius'],
        answer: 1,
        explanation: 'Popliteus, the small key at the back of the knee. Rectus femoris straightens the knee, soleus works at the ankle, and sartorius bends the knee but isn’t the unlocker.',
      },
    ],
  },
  {
    id: 'm14-l2-thigh',
    module: 14,
    code: '14.2',
    title: 'Muscles that move the knee',
    minutes: 15,
    reviewed: true,
    sources: [MUSCLES, SARTORIUS, HAMSTRINGS, HIP_THIGH],
    sections: [
      {
        id: 'm14-l2-quads',
        heading: 'The quadriceps: four on the front',
        paragraphs: [
          'The **quadriceps femoris** is four muscles that straighten (extend) and steady the knee: rectus femoris, vastus lateralis, vastus medialis and vastus intermedius.',
          'Their shared tendon wraps the patella and carries on below it as the **patellar ligament**, which attaches to the **tibial tuberosity**, the bump at the top of the shin.',
          'Rectus femoris is the only one of the four that starts on the pelvis, so it crosses the hip too and helps lift the knee.',
        ],
        picture: 'A quad bike: four wheels, one engine. The three vastus muscles are wheels bolted to the femur. Rectus femoris is the one wheel that reaches up and hooks onto the pelvis.',
        memoryAid: { title: 'Quad bike: four wheels, one goes up', text: 'Quad means four. Three vastus (lateral, medial, intermedius) stay on the femur. Rectus femoris goes straight (“rectus”) up to the pelvis and crosses two joints.' },
        movements: {
          everyday: 'Getting up from the floor, walking downhill and pedalling a bike.',
          yoga: 'Holding Chair and Warrior poses. Rectus femoris lengthens at both ends in Dancer pose, with the knee bent and the hip extended.',
        },
        onTheCouch: 'Runners and cyclists load their quads heavily. Because rectus femoris crosses the hip, a stretch for it needs the hip extended as well as the knee bent.',
        simpler: 'The quadriceps are four muscles on the front of the thigh that straighten the knee. Rectus femoris also crosses the hip. They attach through the kneecap to the top of the shin.',
      },
      {
        id: 'm14-l2-hams',
        heading: 'The hamstrings: three on the back',
        paragraphs: [
          'The three hamstrings are **biceps femoris**, **semitendinosus** and **semimembranosus**. They bend (flex) the knee and help extend the hip.',
          'All three start at the ischial tuberosity, the sit bone from Module 13 (biceps femoris also has a second start point on the femur).',
          'Biceps femoris turns the leg outwards. The two “semi” muscles turn it inwards.',
          'Their tendons frame the **popliteal fossa**, the diamond-shaped hollow at the back of the knee.',
        ],
        picture: 'A three-string hammock hung from the sit bones down to just below the knee. Sit down hard and you tug all three strings at once.',
        memoryAid: { title: 'Two semis and a bicep', text: 'Two “semi” twins (semitendinosus, semimembranosus) turn the leg in. One biceps femoris turns it out. All three hang from the iSIT-chium (the short head of biceps femoris also grabs the femur).' },
        movements: {
          everyday: 'Bending to load the dishwasher, and slowing the leg down as you run.',
          yoga: 'Lengthening in Forward Fold and in the front leg of Pyramid pose. Working in the standing leg of Warrior 3.',
        },
        onTheCouch: 'Work the hamstring bellies above the knee and keep pressure gentle in the popliteal fossa itself. Tight hamstrings are common in runners and in clients who sit all day.',
        simpler: 'The three hamstrings on the back of the thigh bend the knee and help straighten the hip. They start at the sit bones. The hollow at the back of the knee is the popliteal fossa.',
      },
      {
        id: 'm14-l2-straps',
        heading: 'Two strap muscles: sartorius and gracilis',
        paragraphs: [
          '**Sartorius** is a long band from the ASIS (Module 13) across the front of the thigh to the inner side of the top of the tibia. It bends the knee and also bends, abducts and turns the hip outwards: the position for sitting cross-legged.',
          '**Gracilis** is a thin strap on the inner thigh. It adducts the thigh and helps bend the knee.',
        ],
        picture: 'A tailor sitting cross-legged on the floor sewing. Every part of that position, hip bent, turned out and knee bent, is sartorius at work.',
        memoryAid: { title: 'The tailor’s muscle', text: 'Sartor is Latin for tailor. Old-time tailors sat cross-legged on the floor to sew, and sartorius is the muscle that puts you in that pose. Gracilis is graceful and slim, a thin strap on the inside of the thigh.' },
        movements: {
          everyday: 'Sartorius: crossing your ankle over your knee to tie a shoelace. Gracilis: squeezing the knees together.',
          yoga: 'Sartorius helps place the lifted leg in Tree and sit you in Easy pose, cross-legged. Gracilis lengthens in wide-legged folds.',
        },
        onTheCouch: 'Sartorius runs diagonally over the front of the thigh, so your strokes along the quads cross over it. Gracilis sits with the adductors, so the inner thigh needs clear consent and draping.',
        simpler: 'Sartorius runs across the front of the thigh and lets you sit cross-legged. Gracilis is a thin strap on the inner thigh that pulls the legs together and helps bend the knee.',
      },
    ],
    questions: [
      {
        id: 'm14-q2-1',
        prompt: 'Which quadriceps muscle also crosses the hip?',
        options: ['Vastus lateralis', 'Vastus medialis', 'Rectus femoris', 'Vastus intermedius'],
        answer: 2,
        explanation: 'Rectus femoris, the quad bike wheel that goes up to the pelvis. All three vastus muscles start on the femur, so they only cross the knee.',
      },
      {
        id: 'm14-q2-2',
        prompt: 'Where do the hamstrings start?',
        options: ['ASIS', 'Ischial tuberosity', 'Iliac crest', 'Tibial tuberosity'],
        answer: 1,
        explanation: 'The ischial tuberosity, the sit bones. The ASIS is where sartorius starts, the iliac crest is the top of the pelvis, and the tibial tuberosity is where the quads finish.',
      },
      {
        id: 'm14-q2-3',
        prompt: 'What is the main action of the quadriceps at the knee?',
        options: ['Bend it', 'Straighten it', 'Rotate it', 'Lock it sideways'],
        answer: 1,
        explanation: 'They straighten (extend) it. Bending is the hamstrings’ job, the tempting mix-up. Rotation happens only with the knee bent, and sideways stability comes from the collateral ligaments.',
      },
      {
        id: 'm14-q2-4',
        prompt: 'Which muscle lets you sit cross-legged?',
        options: ['Gracilis', 'Sartorius', 'Semimembranosus', 'Vastus medialis'],
        answer: 1,
        explanation: 'Sartorius: bends the hip and knee and turns the hip out. Gracilis pulls the legs together, semimembranosus is a hamstring, and vastus medialis straightens the knee.',
      },
    ],
  },
  {
    id: 'm14-l3-ankle',
    module: 14,
    code: '14.3',
    title: 'Ankle and foot',
    minutes: 20,
    reviewed: true,
    sources: [BONES, JOINTS, MUSCLES, FIBULARIS, FIB_LONGUS, CALF],
    sections: [
      {
        id: 'm14-l3-bones',
        heading: 'The bones of the ankle and foot',
        paragraphs: [
          'Each lower limb has 30 bones, the same as the upper limb.',
          'The bumps on either side of your ankle are the **medial malleolus** (end of the tibia) and the **lateral malleolus** (end of the fibula).',
          'The foot has 7 **tarsals**, 5 **metatarsals** and 14 phalanges. The **talus** takes the body’s weight from the tibia, and the **calcaneus** is the heel bone.',
          'Three arches, the medial and lateral **longitudinal arches** and the transverse arch, help absorb shock when you stand and move.',
        ],
        picture: 'Two bookends (the malleoli) holding a block (the talus) between them, so it can tip forwards and back but not slide sideways.',
        memoryAid: { title: 'Seven in the foot, eight in the wrist', text: 'Tarsals 7, carpals 8. The metatarsals (5) and phalanges (14) match the hand exactly. Count 30 bones in the leg, 30 in the arm.' },
        onTheCouch: 'The malleoli are easy landmarks on either side of the ankle. Work around them gently rather than pressing on the bone.',
        simpler: 'The ankle bumps are the ends of the tibia (inside) and fibula (outside). The foot has 7 tarsals, 5 metatarsals and 14 toe bones. The talus takes weight from the leg and the calcaneus is the heel.',
      },
      {
        id: 'm14-l3-joints',
        heading: 'Up and down at the ankle, in and out below it',
        paragraphs: [
          'The ankle joint proper (**talocrural joint**) is where the talus meets the tibia and fibula. It is a hinge, so it only allows **dorsiflexion** (toes up) and **plantar flexion** (toes down).',
          'Turning the sole inwards (inversion) and outwards (**eversion**) happens mainly at the **subtalar joint**, between the talus and the calcaneus, just below the ankle.',
          'On the inner side, the **deltoid ligament** resists too much eversion. On the outer side, three ligaments resist too much inversion: the anterior talofibular, posterior talofibular and calcaneofibular ligaments.',
          'The most common ankle injury is an **inversion sprain**, rolling over onto the outside of the foot. The **anterior talofibular ligament** (**ATFL**) is the one most often injured, then the **calcaneofibular ligament**.',
        ],
        picture: 'Stepping off a kerb and rolling your ankle so the sole turns in. All the stretch goes onto the outside of the ankle, and the first rope to snap is the front one, the ATFL.',
        memoryAid: { title: 'ATFL: Always Tears First', text: 'In the classic rolled ankle (inversion), the Anterior TaloFibular Ligament is the one that Always Tears First.' },
        onTheCouch: 'Ask every sporty client about old ankle sprains. A recently sprained, swollen ankle needs time and medical advice first. Later, massage of the calf and fibularis muscles can help as part of recovery.',
        simpler: 'The ankle joint is a hinge for pointing the foot up and down. Turning the sole in and out happens just below it. Rolling the ankle inwards is the most common sprain, and the ATFL on the outside is the usual ligament hurt.',
      },
      {
        id: 'm14-l3-muscles',
        heading: 'Three compartments of the lower leg',
        paragraphs: [
          'The front (anterior) compartment, including **tibialis anterior**, is mainly responsible for dorsiflexion: lifting the toes up.',
          'The outer (lateral) compartment has **fibularis longus** and **fibularis brevis**. Both evert the foot, and fibularis longus also helps plantar flex and supports the arches. Their tendons run behind the lateral malleolus.',
          'The back (posterior) compartment is mainly responsible for plantar flexion. Its superficial muscles, gastrocnemius and soleus, join into the **calcaneal (Achilles) tendon** on the heel. Gastrocnemius starts on the femur, so it crosses the knee too. Soleus helps keep you steady and upright when you stand.',
        ],
        picture: 'Pressing the accelerator pedal: toes down is the calf (posterior compartment). Lifting your foot off to hover over the brake is tibialis anterior at the front.',
        memoryAid: { title: 'Front lifts, back presses, side kicks out', text: 'Anterior compartment lifts the toes. Posterior compartment presses the pedal. Lateral (fibularis, on the fibula side) kicks the sole outwards.' },
        movements: {
          everyday: 'Front: clearing a kerb. Back: standing on tiptoe. Side: staying upright on cobbles or a rocky path.',
          yoga: 'Side and front muscles keep the ankle steady in Tree. The back muscles lengthen in Downward Dog.',
        },
        onTheCouch: 'Runners often have very tight calves. Because gastrocnemius crosses the knee and soleus doesn’t, stretch gastrocnemius with the knee straight and soleus with the knee bent.',
        simpler: 'Front leg muscles lift the toes. Side muscles (fibularis) turn the sole outwards. Back muscles, gastrocnemius and soleus, point the toes through the Achilles tendon.',
      },
    ],
    questions: [
      {
        id: 'm14-q3-1',
        prompt: 'Which movements does the ankle (talocrural) joint allow?',
        options: ['Inversion and eversion', 'Dorsiflexion and plantar flexion', 'Rotation', 'Abduction and adduction'],
        answer: 1,
        explanation: 'Dorsiflexion and plantar flexion: it’s a hinge. Inversion and eversion are the tempting answer, but they happen mainly at the subtalar joint below. Rotation and abduction aren’t movements of this hinge.',
      },
      {
        id: 'm14-q3-2',
        prompt: 'A footballer rolls their ankle so the sole turns inwards. Which ligament is most likely injured?',
        options: ['Deltoid ligament', 'Anterior talofibular ligament', 'Anterior cruciate ligament', 'Patellar ligament'],
        answer: 1,
        explanation: 'The ATFL: Always Tears First in an inversion sprain. The deltoid ligament is on the inner side and resists eversion, the opposite. The ACL and patellar ligament are at the knee.',
      },
      {
        id: 'm14-q3-3',
        prompt: 'Which muscles turn the sole outwards (eversion)?',
        options: ['Fibularis longus and brevis', 'Tibialis anterior', 'Gastrocnemius and soleus', 'Popliteus'],
        answer: 0,
        explanation: 'The fibularis muscles, on the fibula side, kicking out. Tibialis anterior lifts the toes, gastrocnemius and soleus point the foot down, and popliteus unlocks the knee.',
      },
      {
        id: 'm14-q3-4',
        prompt: 'Which calf muscle crosses the knee as well as the ankle?',
        options: ['Soleus', 'Gastrocnemius', 'Tibialis posterior', 'Fibularis brevis'],
        answer: 1,
        explanation: 'Gastrocnemius, which starts on the femur. Soleus starts below the knee on the tibia and fibula, which is why you stretch it with the knee bent. Tibialis posterior and fibularis brevis also start below the knee.',
      },
      {
        id: 'm14-q3-5',
        prompt: 'How many tarsal bones are in each foot?',
        options: ['5', '7', '8', '14'],
        answer: 1,
        explanation: 'Seven tarsals. Eight is the carpals in the wrist, the classic swap. Five is the metatarsals and 14 the phalanges.',
      },
    ],
  },
];
