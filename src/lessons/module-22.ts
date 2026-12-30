import type { Lesson } from './types';

/**
 * Module 22: Functional movements. Written 29 Dec 2026 in the teacher voice, after yoga-teacher feedback:
 * the muscles from earlier modules, grouped by what the body is doing, not by where they live.
 * Every fact was checked by Claude against the sources listed on each lesson, or follows from the muscle actions taught in Modules 5 and 11 to 14.
 * Memory aids are tied to the topic (B3x's rule, 9 Dec 2026).
 */
const HIP_LEG = { title: 'OpenStax Anatomy and Physiology, 11.6 Appendicular Muscles of the Pelvic Girdle and Lower Limbs', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs' };
const ARM = { title: 'OpenStax Anatomy and Physiology, 11.5 Muscles of the Pectoral Girdle and Upper Limbs', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs' };
const BACK = { title: 'OpenStax Anatomy and Physiology, 11.3 Axial Muscles of the Head, Neck, and Back', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-3-axial-muscles-of-the-head-neck-and-back' };
const ABDO = { title: 'OpenStax Anatomy and Physiology, 11.4 Axial Muscles of the Abdominal Wall and Thorax', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-4-axial-muscles-of-the-abdominal-wall-and-thorax' };
const SQUAT = { title: 'Straub and Powers (2024), A Biomechanical Review of the Squat Exercise', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10987311/' };
const LUNGE = { title: 'Muyor and others (2020), Muscle activity in the monopodal squat, forward lunge and lateral step-up', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7112217/' };
const FOLD = { title: 'Colloca and Hinrichs (2005), The lumbar erector spinae flexion-relaxation phenomenon: a review of literature', url: 'https://read.qxmd.com/read/16226632/the-biomechanical-and-clinical-significance-of-the-lumbar-erector-spinae-flexion-relaxation-phenomenon-a-review-of-literature' };
const ANKLE = { title: 'A preliminary study of ankle muscular strategy during single leg stance', url: 'https://eprints.um.edu.my/43446/' };
const YOGA = { title: 'Ni and others (2014), Core muscle function during specific yoga poses', url: 'https://pubmed.ncbi.nlm.nih.gov/24731894/' };
const PUSH = { title: 'Frontiers in Sports and Active Living (2024), systematic review of push-up muscle activity', url: 'https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2024.1385693/full' };
const SERRATUS = { title: 'Kenhub, Serratus anterior muscle', url: 'https://www.kenhub.com/en/library/anatomy/serratus-anterior-muscle' };
const COUPLE = { title: 'Physiopedia, Torque and Force Couples', url: 'https://www.physio-pedia.com/Torque_and_Force_Couples' };
const LATS = { title: 'Kenhub, Latissimus dorsi muscle', url: 'https://www.kenhub.com/en/library/anatomy/latissimus-dorsi-muscle' };
const OBLIQUE = { title: 'Kenhub, External abdominal oblique muscle', url: 'https://www.kenhub.com/en/library/anatomy/external-abdominal-oblique-muscle' };
const GMED = { title: 'Physiopedia, Gluteus Medius', url: 'https://www.physio-pedia.com/Gluteus_Medius' };

const BALANCE = { title: 'Borghi and others (2023), Involvement of myofascial spiral chains of the lower limb in semi-unipodal balance: a pilot study', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10457133/' };
const ABDUCTORS = { title: 'Optimizing Hip Abductor Strengthening for Lower Extremity Rehabilitation: A Narrative Review', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12372021/' };
const TRAPEZIUS = { title: 'Kenhub, Trapezius muscle', url: 'https://www.kenhub.com/en/library/anatomy/trapezius-muscle' };

export const MODULE_22_LESSONS: Lesson[] = [
  {
    id: 'm22-l1-movement-legs',
    module: 22,
    code: '22.1',
    title: 'Movement groups: hips and legs',
    minutes: 20,
    reviewed: true,
    sources: [HIP_LEG, BACK, SQUAT, YOGA, FOLD, LUNGE, GMED, ABDUCTORS, ANKLE, BALANCE],
    sections: [
      {
        id: 'm22-l1-squat',
        heading: 'The squat: Chair pose, and every chair you sit on',
        paragraphs: [
          'You have met these muscles by where they live. Now meet them again by what they do together. A **movement group** is a team of muscles that share one job, even when they live in different places.',
          'A **squat** bends the hips, knees and ankles at the same time. In yoga it’s Chair pose. In life it’s sitting down, standing up and getting off the loo.',
          'On the way down, the **quadriceps** and **gluteus maximus** lengthen while they work, like brakes. That’s an eccentric contraction (a muscle lengthening while it works), from Module 4. On the way up they shorten and push: the quads straighten the knees and gluteus maximus straightens the hips.',
          'The **erector spinae** stop your trunk from folding forwards. Pause halfway, as in Chair pose, and the whole team holds still but keeps working: an isometric contraction.',
        ],
        picture: 'The Queen, lowering herself onto a throne in a very heavy gown. She can’t flop. Her quads and glutes lower her slowly, and her back stays regal and upright all the way down.',
        memoryAid: { title: 'Queens Get Seats', text: 'Quadriceps, Gluteus maximus, Spinal erectors: the squat team. Picture the Queen sitting down slowly on her throne.' },
        onTheCouch: 'If a client says “it hurts getting out of a chair”, you now have a list to think through: quads, gluteus maximus, erector spinae, and the hip and knee joints they move. It’s a place to start looking, not a diagnosis.',
        simpler: 'Sitting down and standing up is a squat. The front of the thighs (quadriceps) and the buttocks (gluteus maximus) lower you slowly and push you back up. The back muscles keep your trunk from tipping forwards.',
      },
      {
        id: 'm22-l1-hinge',
        heading: 'The hinge: Forward Fold, and picking up your socks',
        paragraphs: [
          'A **hinge** folds you at the hips while the knees stay nearly straight. In yoga it’s Forward Fold. In life it’s leaning over to pick up a sock, and in the gym it’s a deadlift.',
          'The **hamstrings** start at the sit bones and cross the back of the hip, so folding forwards lengthens them. Together with **gluteus maximus** they control the way down, then pull the hips straight to bring you up. The **erector spinae** control the spine.',
          'Here’s a surprise. When people hang right down in a full forward bend, the erector spinae in the lower back often go quiet. The ligaments and discs, and the stretched muscles themselves, take more of the load. This is called the **flexion-relaxation phenomenon**.',
        ],
        picture: 'A garden gate on its side. The hips are the hinge, the trunk is the gate, and the hamstrings are the strong spring that stops it slamming open and pulls it shut again.',
        memoryAid: { title: 'Hinge Every Gate', text: 'Hamstrings, Erector spinae, Gluteus maximus: the hinge team, all on the back of the body. Squat bends the knees a lot, hinge hardly bends them.' },
        onTheCouch: 'A client who feels a pull behind the thighs in Forward Fold is feeling the hamstrings lengthen. Ask exactly where they feel it. Pins and needles, numbness or pain shooting down the leg is not a normal stretch, so stop and refer.',
        simpler: 'Bending forwards from the hips with nearly straight knees is a hinge. The hamstrings, buttocks and back muscles control the way down and pull you back up. All three are on the back of the body.',
      },
      {
        id: 'm22-l1-lunge',
        heading: 'The lunge: Warrior 1, and climbing stairs two at a time',
        paragraphs: [
          'In a **lunge** the two legs do different jobs. In yoga, think of Warrior 1 or Low Lunge.',
          'The front leg is doing a squat of its own. The **quadriceps** control the knee, and **gluteus maximus** controls the hip. **Gluteus medius** helps keep things steady from the side.',
          'The back leg is stretched out behind you, so that hip is extended. That lengthens the hip flexors at the front, mainly **iliopsoas**.',
          '**Rectus femoris** crosses the hip and the knee. In Low Lunge, bending the back knee as well stretches it at both ends.',
        ],
        picture: 'A fencer lunging. The front leg takes the fight, bent and braced. The back leg trails behind, and the front of that hip opens up like a door.',
        memoryAid: { title: 'Front leg fights, back hip unfolds', text: 'Front leg: quads and glutes are working. Back hip: iliopsoas and rectus femoris are lengthening.' },
        onTheCouch: 'Clients who sit all day may feel a strong stretch at the front of the back hip in a lunge. That’s the iliopsoas and rectus femoris area from Module 13. When a client says “lunges hurt”, always ask which leg, and whether it was in front or behind.',
        simpler: 'In a lunge, the front leg works like a squat, using the thigh and buttock muscles. The back leg is stretched behind you, which lengthens the muscles at the front of that hip.',
      },
      {
        id: 'm22-l1-balance',
        heading: 'The one-leg stand: Tree pose, and putting your trousers on',
        paragraphs: [
          'Standing on one leg looks like doing nothing. It isn’t. In yoga it’s Tree pose, and in life it’s half of every step you take.',
          '**Gluteus medius** on the standing leg keeps the pelvis level. You met it as the waiter’s tray in Lesson 15.2.',
          'Lower down, the ankle makes tiny corrections. **Fibularis longus**, on the outside of the lower leg, helps stop the ankle from rolling, with its partner **fibularis brevis**.',
          'The lifted leg in Tree is bent at the hip, turned out and bent at the knee. That’s the tailor’s position from Module 14, so **sartorius** helps to put it there.',
        ],
        picture: 'A flamingo in a waiter’s waistcoat. The hip holds the drinks tray dead level while the ankle wobbles about underneath, making constant tiny corrections.',
        memoryAid: { title: 'Hip holds, ankle wobbles', text: 'Gluteus medius on the standing side holds the pelvis level. Fibularis longus and the other ankle muscles make the wobbly little corrections.' },
        onTheCouch: 'Ask a client to stand on one leg beside the couch, with something to hold. Watch the pelvis and the ankle, compare both sides and write down what you see. Wobbling on its own doesn’t tell you which muscle is weak.',
        simpler: 'When you stand on one leg, gluteus medius on that side keeps your hips level. The muscles around the ankle make small corrections to stop you falling over.',
      },
    ],
    questions: [
      {
        id: 'm22-q1-1',
        prompt: 'Squat: what do the quadriceps do as you lower yourself slowly into Chair pose?',
        options: ['Shorten to pull you down', 'Lengthen while working, like a brake', 'Switch off and let gravity do it', 'Bend the knees'],
        answer: 1,
        explanation: 'They lengthen while working, an eccentric contraction. The quads can only straighten the knee, not bend it. Gravity does the lowering; the quads control how fast. If they switched off, you would drop onto the floor.',
      },
      {
        id: 'm22-q1-2',
        prompt: 'Squat: which team does “Queens Get Seats” stand for?',
        options: ['Quadriceps, gracilis, soleus', 'Quadratus lumborum, gluteus medius, sartorius', 'Quadriceps, gluteus maximus, spinal erectors', 'Quadriceps, gastrocnemius, semitendinosus'],
        answer: 2,
        explanation: 'Quads for the knees, gluteus maximus for the hips, spinal erectors for the trunk. Three other lists also start with Q, G and S, so the letters alone don’t settle it. The muscle team does. Gracilis and sartorius are slim strap muscles, and quadratus lumborum mainly side-bends and steadies the lower back.',
      },
      {
        id: 'm22-q1-3',
        prompt: 'Hinge: why does Forward Fold with nearly straight knees stretch the hamstrings?',
        options: ['They start at the sit bones and cross the back of the hip', 'They lift the knee towards the chest', 'They attach to the lumbar spine', 'They sit on the front of the thigh'],
        answer: 0,
        explanation: 'Folding forwards moves the sit bones away from the knee, so the hamstrings lengthen. Lifting the knee and attaching to the lumbar spine both describe iliopsoas. The front of the thigh is home to the quads.',
      },
      {
        id: 'm22-q1-4',
        prompt: 'Hinge: what often happens to the lower erector spinae when someone hangs right down in a full forward bend?',
        options: ['They work their hardest', 'They go quiet, and other tissues take more of the load', 'They bend the knees', 'They pull the trunk further down'],
        answer: 1,
        explanation: 'They often go quiet: the flexion-relaxation phenomenon. “Work their hardest” is the tempting one, because they do work on the way down. They don’t cross the knee, and they straighten the spine rather than pulling it down.',
      },
      {
        id: 'm22-q1-5',
        prompt: 'Lunge: which muscle is being lengthened at the front of the back hip?',
        options: ['Gluteus maximus', 'Biceps femoris', 'Iliopsoas', 'Tibialis anterior'],
        answer: 2,
        explanation: 'Iliopsoas flexes the hip, so extending the hip lengthens it: back hip unfolds. Gluteus maximus and biceps femoris are on the back of the hip and thigh. Tibialis anterior is on the shin and doesn’t reach the hip.',
      },
      {
        id: 'm22-q1-6',
        prompt: 'Lunge: a client in Low Lunge bends the back knee as well. Which muscle does that stretch further, because it crosses both the hip and the knee?',
        options: ['Rectus femoris', 'Vastus lateralis', 'Soleus', 'Gluteus medius'],
        answer: 0,
        explanation: 'Rectus femoris is the one quad that reaches up to the pelvis, so it is stretched at both ends. Vastus lateralis crosses only the knee, soleus only the ankle region, and gluteus medius only the hip.',
      },
      {
        id: 'm22-q1-7',
        prompt: 'One-leg stand: you’re in Tree pose on your left leg. Which muscle keeps your pelvis level?',
        options: ['Right gluteus medius', 'Left gluteus medius', 'Right sartorius', 'Left biceps femoris'],
        answer: 1,
        explanation: 'The left one: the standing side holds the tray. Right gluteus medius is the classic mix-up. The lifted right side is the one that drops, so people look there. Right sartorius helps position the lifted leg, and biceps femoris bends the knee and helps extend the hip.',
      },
      {
        id: 'm22-q1-8',
        prompt: 'One-leg stand: which muscle on the outside of the lower leg helps stop the ankle from rolling?',
        options: ['Fibularis longus', 'Gracilis', 'Semimembranosus', 'Vastus medialis'],
        answer: 0,
        explanation: 'Fibularis longus runs down the outside of the lower leg and turns the sole outwards, which resists an inward roll. Gracilis, semimembranosus and vastus medialis are all thigh muscles that don’t reach the ankle.',
      },
    ],
  },
  {
    id: 'm22-l2-movement-trunk-arms',
    module: 22,
    code: '22.2',
    title: 'Movement groups: trunk and arms',
    minutes: 20,
    reviewed: true,
    sources: [ARM, BACK, ABDO, HIP_LEG, PUSH, SERRATUS, TRAPEZIUS, YOGA, COUPLE, LATS, OBLIQUE],
    sections: [
      {
        id: 'm22-l2-push',
        heading: 'The push: Plank, and shoving a broken-down car',
        paragraphs: [
          'A **push** sends something away from your chest, or your chest away from the floor. In yoga it’s Plank and the slow lower into Low Plank (Chaturanga).',
          'The main movers are **pectoralis major**, the front (**anterior**) part of the **deltoid** and **triceps brachii**. Pecs and deltoid move the arm at the shoulder. Triceps straightens the elbow.',
          '**Serratus anterior** slides the shoulder blades forwards round the ribs and helps hold them against the ribcage.',
          'As you lower, the main movers lengthen under control, just like the quads in a squat. Meanwhile the abdominal muscles, including the **obliques**, stop your middle from sagging.',
        ],
        picture: 'You’re pushing a broken-down car. Chest, front of the shoulders and backs of the arms are all shoving, your shoulder blades slide forwards round your ribs, and your belly is braced so you don’t fold in the middle.',
        memoryAid: { title: 'The floor gets PATS', text: 'Pectoralis major, Anterior deltoid, Triceps, Serratus anterior: the push team. In Plank, your hands are giving the floor four firm pats.' },
        onTheCouch: 'A client who has just started press-ups or a lot of Chaturanga may be sore across the chest, the front of the shoulder and the back of the upper arm. That’s the push team. Check all of it, not only the spot they point to.',
        simpler: 'Pushing uses the chest (pectoralis major), the front of the shoulder (anterior deltoid) and the back of the arm (triceps). Serratus anterior moves the shoulder blades forwards, and the tummy muscles keep the body straight.',
      },
      {
        id: 'm22-l2-reach',
        heading: 'The reach: Downward Dog, and the top shelf',
        paragraphs: [
          'An overhead **reach** needs two things to move: the arm and the shoulder blade. In yoga you’ll see it in Downward Dog and in any pose with the arms up by the ears.',
          'The **deltoid** lifts the arm. **Serratus anterior** and the **trapezius** team up to swivel the shoulder blade so the socket turns upwards. This is called **upward rotation**, and without it the arm can’t go all the way up.',
          'The **latissimus dorsi** pulls a raised arm back down, so it has to lengthen to let the arm go up.',
          'Downward Dog adds the legs. The hips are bent, the knees are nearly straight and the heels reach for the floor, so the **hamstrings** and **gastrocnemius** lengthen too.',
        ],
        picture: 'Reaching for the biscuit tin on the top shelf. Your arm goes up, your shoulder blade swivels underneath like a satellite dish turning to the sky, and the lats down your side pay out like a rope.',
        memoryAid: { title: 'Lift and swivel, lats let go', text: 'Deltoid lifts the arm. Serratus anterior and trapezius swivel the blade. Latissimus dorsi has to let go and lengthen.' },
        onTheCouch: 'If a client can’t reach overhead comfortably, don’t look only at the shoulder joint. Watch the shoulder blade move from behind, compare sides, and think about the lats as well. Sudden loss of movement, or pain after a fall, needs referring.',
        simpler: 'To reach up, the deltoid lifts the arm while serratus anterior and trapezius turn the shoulder blade upwards. Latissimus dorsi has to stretch. Downward Dog also stretches the hamstrings and calves.',
      },
      {
        id: 'm22-l2-twist',
        heading: 'The twist: Seated Twist, and reversing the car',
        paragraphs: [
          'A **twist** turns the trunk in the transverse plane. In yoga it’s a Seated Twist. In life it’s looking over your shoulder to reverse the car.',
          'The obliques work as a diagonal pair. To turn to the right, the right **internal oblique** works with the left **external oblique**. To turn left, swap them over.',
          'So the internal oblique turns you towards its own side, and the external oblique turns you towards the opposite side. Their fibres run at different angles, but they work together as one diagonal pair across the belly.',
          'The back helps as well: the **erector spinae** mainly extend the spine, so they play a smaller part in turning.',
        ],
        picture: 'A sash across a pageant winner, running from the left ribs down to the right hip. Tighten the sash and the left shoulder is pulled round to the right.',
        memoryAid: { title: 'Same side inside, other side outside', text: 'Turning right? The right (same side) internal oblique and the left (other side) external oblique do it. Internal is inside, external is outside.' },
        onTheCouch: 'Golfers, tennis players and rowers who row on one side twist a lot. If turning one way is uncomfortable, remember the pair: the muscle working may be on the opposite side from the way they turn.',
        simpler: 'To twist to the right, you use the inner oblique on the right and the outer oblique on the left. To twist left, it’s the other way round. They work as a diagonal pair.',
      },
      {
        id: 'm22-l2-backbend',
        heading: 'The backbend: Cobra, and stretching after a long drive',
        paragraphs: [
          'A **backbend** extends the spine. In yoga, think of Cobra: lying on your front and lifting your chest.',
          'The **erector spinae** do the lifting, and in Cobra the arms can help by pressing into the floor. In poses that take the hips back too, such as Bridge, **gluteus maximus** extends the hips.',
          'The front of the body has to lengthen to allow it. **Rectus abdominis** curls you forwards, so bending backwards stretches it.',
          'This is the opposite of a sit-up. In a sit-up the front works and the back lengthens. In a backbend they swap jobs, like the agonist and antagonist pairs in Module 4.',
        ],
        picture: 'A cobra rising out of a snake charmer’s basket. All down its back, muscles pull it up. All down its belly, the skin unrolls like a carpet.',
        memoryAid: { title: 'Back works, front unrolls', text: 'Backbend: erector spinae work, rectus abdominis lengthens. Sit-up: front works, back lengthens.' },
        onTheCouch: 'Ask what a client feels in a backbend and where. A stretch down the front is expected. Pain in the lower back, or symptoms going down a leg, is a reason to stop testing that movement and think about referral.',
        simpler: 'In a backbend, the muscles along the spine (erector spinae) lift you and the tummy muscles (rectus abdominis) stretch. In a sit-up it is the other way round.',
      },
    ],
    questions: [
      {
        id: 'm22-q2-1',
        prompt: 'Push: which team gives the floor PATS?',
        options: ['Piriformis, adductors, TFL, sartorius', 'Pectoralis major, anterior deltoid, triceps, serratus anterior', 'Pectoralis minor, biceps, trapezius, supraspinatus', 'Psoas, abdominals, trapezius, soleus'],
        answer: 1,
        explanation: 'Pectoralis major, Anterior deltoid, Triceps, Serratus anterior. Piriformis and friends are hip muscles. Biceps bends the elbow, so it’s a pulling muscle. Psoas lifts the knee and soleus points the foot.',
      },
      {
        id: 'm22-q2-2',
        prompt: 'Push: a yoga student’s middle sags towards the floor in Plank. Which muscles should be holding it up?',
        options: ['Abdominal muscles, including the obliques', 'Rhomboids', 'Hamstrings', 'Biceps brachii'],
        answer: 0,
        explanation: 'The abdominals brace the front of the trunk against gravity. The rhomboids pull the shoulder blades together, the hamstrings bend the knee and extend the hip, and biceps brachii bends the elbow. None of those stops the belly dropping.',
      },
      {
        id: 'm22-q2-3',
        prompt: 'Reach: which pair swivels the shoulder blade upwards when you lift your arm overhead?',
        options: ['Rhomboids and latissimus dorsi', 'Pectoralis minor and biceps brachii', 'Serratus anterior and trapezius', 'Triceps and teres minor'],
        answer: 2,
        explanation: 'Serratus anterior and trapezius work as a pair to turn the socket upwards. The rhomboids turn the blade the other way, and latissimus dorsi pulls the arm down. Pectoralis minor pulls the shoulder forwards and down.',
      },
      {
        id: 'm22-q2-4',
        prompt: 'Reach: which muscle has to lengthen to let the arm go up overhead?',
        options: ['Deltoid', 'Latissimus dorsi', 'Supraspinatus', 'Serratus anterior'],
        answer: 1,
        explanation: 'Latissimus dorsi pulls a raised arm down, so it must let go and lengthen. The deltoid and supraspinatus lift the arm, and serratus anterior turns the shoulder blade, so those three are working to get it up there.',
      },
      {
        id: 'm22-q2-5',
        prompt: 'Twist: you look over your right shoulder to reverse the car. Which pair turns your trunk?',
        options: ['Right internal oblique and left external oblique', 'Left internal oblique and right external oblique', 'Both external obliques', 'Both internal obliques'],
        answer: 0,
        explanation: 'Same side inside, other side outside. The left internal and right external pair turns you left, which is the tempting swap. Two external or two internal obliques would pull in opposite directions, so their twists cancel out.',
      },
      {
        id: 'm22-q2-6',
        prompt: 'Twist: which plane does a Seated Twist happen in?',
        options: ['Sagittal', 'Frontal', 'Transverse', 'None of them'],
        answer: 2,
        explanation: 'Transverse, the plane of turning. Sagittal is for bending forwards and back, like Forward Fold and Cobra. Frontal is for side-to-side movements, like a side bend.',
      },
      {
        id: 'm22-q2-7',
        prompt: 'Backbend: in Cobra, what is rectus abdominis doing?',
        options: ['Lifting the chest off the floor', 'Lengthening as the front of the body opens', 'Turning the trunk', 'Extending the hips'],
        answer: 1,
        explanation: 'It lengthens: back works, front unrolls. Lifting the chest is the erector spinae, with help from the arms. Turning the trunk is mainly the obliques, and extending the hips is gluteus maximus.',
      },
      {
        id: 'm22-q2-8',
        prompt: 'Backbend: which muscle extends the hips to lift you into Bridge?',
        options: ['Gluteus maximus', 'Iliopsoas', 'Rectus femoris', 'Pectoralis major'],
        answer: 0,
        explanation: 'Gluteus maximus is the main hip extensor. Iliopsoas and rectus femoris both bend the hip, so Bridge lengthens them instead. Pectoralis major moves the arm.',
      },
    ],
  },
];
