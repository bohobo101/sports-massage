import type { Lesson } from './types';

/**
 * Module 35: Assessment toolkit: end feel, movement tests, special tests, press test and spinal exercises
 * Written in our own words. Facts checked by Claude against the sources listed in each lesson on 30 Dec 2026.
 */
const ENDFEEL = { title: 'Physiotutors, Passive range of motion of the knee (end feel table)', url: 'https://book.physiotutors.com/content/knee-assessment/basic-assessment-of-the-knee/passive-range-of-motion-prom-of-the-knee/' };
const POSTURE = { title: 'Czaprowski and others 2018, Non-structural misalignments of body posture (open access)', url: 'https://europepmc.org/article/PMC/PMC5836359' };
const KTW = { title: 'Physiotutors, Weight-bearing lunge (knee to wall) test', url: 'https://book.physiotutors.com/content/ankle-and-foot-assessment/basic-assessment-of-the-ankle-and-foot/weight-bearing-lunge-test-or-wall-test/' };
const STEP = { title: 'Physiotutors, Decline step-down test', url: 'https://book.physiotutors.com/content/knee-assessment/patella-testspatellofemoral-pain-syndrome/decline-step-down-test-patellofemoral-pain-syndrome/' };
const PFPT = { title: 'Clinical tests of step-up, step-down and squat in patellofemoral pain (open access)', url: 'https://europepmc.org/article/PMC/PMC13319674' };
const ASLR = { title: 'Physiotutors, Active straight leg raise test', url: 'https://book.physiotutors.com/content/sacroiliac-joint-assessment/sacroiliac-joint-pain-provocation-tests/active-straight-leg-raise-test/' };
const WALL = { title: 'The clinical utility of the seated wall angel as a test with scoring (open access)', url: 'https://europepmc.org/article/PMC/PMC11446728' };
const SCRATCH = { title: 'Physiotutors, Apley scratch test', url: 'https://book.physiotutors.com/content/shoulder-assessment/basic-assessment/apley-scratch-test-dawnbarns-test/' };
const FMSTESTS = { title: 'Lockie and others 2015, Functional movement screen and athletic performance (open access)', url: 'https://europepmc.org/article/PMC/PMC4314603' };
const FMSREV = { title: 'Evaluation of the functional movement screen as an injury prediction tool, 2015 (open access)', url: 'https://europepmc.org/article/PMC/PMC4622382' };
const BUMP = { title: 'Prospective assessment of clinical tests used to evaluate tibial stress fracture, 2022 (open access)', url: 'https://europepmc.org/article/PMC/PMC9486277' };
const THOMP = { title: 'Physiotutors, Thompson test', url: 'https://book.physiotutors.com/content/ankle-and-foot-assessment/achilles-tendon-rupture/thompson-test/' };
const TILT = { title: 'Physiotutors, Talar tilt test', url: 'https://book.physiotutors.com/content/ankle-and-foot-assessment/inversion-trauma-and-lateral-ankle-sprain/talar-tilt-test/' };
const WIND = { title: 'Physiotutors, Windlass test', url: 'https://book.physiotutors.com/content/ankle-and-foot-assessment/plantar-fasciitis/windlass-test/' };
const DRAWER = { title: 'Physiotutors, Anterior drawer test of the knee', url: 'https://book.physiotutors.com/content/knee-assessment/anterior-cruciate-ligament-injury/anterior-drawer-test-of-the-knee/' };
const LACH = { title: 'Physiotutors, Lachman test', url: 'https://book.physiotutors.com/content/knee-assessment/anterior-cruciate-ligament-injury/lachman-richie-trillat-lachman-trillat-test/' };
const ACLSTUDY = { title: 'Comparison of clinical tests for ACL tears (open access)', url: 'https://europepmc.org/article/PMC/PMC12695428' };
const VALG = { title: 'Physiotutors, Valgus stress test', url: 'https://book.physiotutors.com/content/knee-assessment/collateral-ligament-injury/valgus-stress-test-medial-collateral-ligament/' };
const APLEY = { title: 'Physiotutors, Apley test for the meniscus', url: 'https://book.physiotutors.com/content/knee-assessment/meniscus-injury/apley-stress-test/' };
const MENOI = { title: 'AAOS OrthoInfo, Meniscus tears', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/meniscus-tears/' };
const THOMAS = { title: 'Physiotutors, Thomas test', url: 'https://book.physiotutors.com/content/hip-assessment/muscle-testing-of-the-hip/thomas-test-iliopsoas-length/' };
const KENDALL = { title: 'Physiotutors, Kendall test for rectus femoris length', url: 'https://book.physiotutors.com/content/hip-assessment/muscle-testing-of-the-hip/kendall-test-rectus-femoris-contracture-test-rectus-femoris-length/' };
const OBER = { title: 'Physiotutors, Ober’s test', url: 'https://book.physiotutors.com/content/hip-assessment/muscle-testing-of-the-hip/obers-test-tensor-fascia-latae-iliotibial-band-itb-length/' };
const ITB = { title: 'The iliotibial band: a complex structure with versatile functions, 2022 (open access)', url: 'https://europepmc.org/article/PMC/PMC9023415' };
const SLUMP = { title: 'Physiotutors, Slump test', url: 'https://book.physiotutors.com/content/lumbar-spine-assessment/lumbosacral-radicular-syndrome/slump-test/' };
const EMPTY = { title: 'Physiotutors, Empty can (Jobe) test', url: 'https://book.physiotutors.com/content/shoulder-assessment/muscle-testing-of-the-shoulder/empty-can-jobe-test-supraspinatus/' };
const BEAR = { title: 'Physiotutors, Bear hug test', url: 'https://book.physiotutors.com/content/shoulder-assessment/muscle-testing-of-the-shoulder/bear-hug-test-subscapularis/' };
const NEER = { title: 'Physiotutors, Neer test', url: 'https://book.physiotutors.com/content/shoulder-assessment/shoulder-impingement-subacromial-pain-syndrome/neer-test/' };
const PHALEN = { title: 'Physiotutors, Phalen’s test', url: 'https://book.physiotutors.com/content/wrist-and-hand/carpal-tunnel-syndrome-cts/phalens-test/' };
const MILL = { title: 'Physiotutors, Mill’s test', url: 'https://book.physiotutors.com/content/elbow-assessment/epicondylitis-of-the-elbow/mills-test-lateral-epicondylitis-tennis-elbow/' };
const COZEN = { title: 'Physiotutors, Cozen’s test', url: 'https://book.physiotutors.com/content/elbow-assessment/epicondylitis-of-the-elbow/cozens-test-lateral-epicondylitis-tennis-elbow/' };
const ISCH = { title: 'Effect of ischemic compression on myofascial pain syndrome, review 2022 (open access)', url: 'https://europepmc.org/article/PMC/PMC9434898' };
const MCK = { title: 'StatPearls 2025, McKenzie back exercises (summary)', url: 'https://europepmc.org/article/MED/30969542' };
const WILL = { title: 'StatPearls 2025, Williams back exercises (summary)', url: 'https://europepmc.org/article/MED/31855385' };
const MCKREV = { title: 'McKenzie method compared to manual therapy for chronic low back pain, review 2019 (open access)', url: 'https://europepmc.org/article/PMC/PMC6944795' };

export const MODULE_35_LESSONS: Lesson[] = [
  {
    id: 'm35-l1-arts-toolkit',
    module: 35,
    code: '35.1',
    title: 'ARTS, the plumb line and end feel',
    minutes: 20,
    reviewed: true,
    sources: [ENDFEEL, POSTURE],
    sections: [
      {
        id: 'm35-l1-arts',
        heading: 'ARTS: four questions in order',
        paragraphs: [
          'Your course groups the hands-on assessment into **ARTS**. **Asymmetry**: what looks different between left and right? **Range**: how far does it move, actively, passively and against resistance? **Tenderness**: what do you feel, and where is it sore? **Special tests**: which extra test would answer the question you have left?',
          'Special tests come last for a reason. They only make sense once you have listened, looked, moved and felt. A test without a question is just a trick.',
          'Palpation has its own tools: flat fingers for surface tissue, finger pads for detail, a pincer grip to roll a muscle, a flat hand for larger areas, the elbow for depth, and the back of the hand to compare warmth.',
        ],
        picture: 'A detective with four notebooks: look, move, feel, then test.',
        memoryAid: { title: 'ARTS', text: 'Asymmetry, Range, Tenderness, Special tests.' },
        onTheCouch: 'Write the four letters down the side of your notes and fill in each line every time. Test the comfortable side first, so the client knows what normal feels like.',
        simpler: 'Look for differences, check movement, feel for sore places, then do an extra test if you still have a question.',
      },
      {
        id: 'm35-l1-plumb',
        heading: 'The plumb line',
        paragraphs: [
          'A **plumb line** is a string with a weight on it, so it hangs perfectly straight. Real or imagined, it gives you something to compare a person with.',
          'From the side, line it up just in front of the ankle. In balanced standing it passes close to the ear, the point of the shoulder, the hip and the knee. From behind it runs down the middle, so you can compare ears, shoulders, the lower tips of the shoulder blades, the dimples at the back of the pelvis, the creases under the buttocks and the creases behind the knees.',
          'A difference is worth writing down. It is not automatically a problem.',
        ],
        picture: 'Hanging a picture with a spirit level. You are only seeing what tilts, not blaming the picture.',
        memoryAid: { title: 'Ear, shoulder, hip, knee, ankle', text: 'Say it from the top down as you scan.' },
        onTheCouch: 'Ask the client to march on the spot and then stand naturally. If you say “stand up straight”, you will only see their best behaviour.',
        simpler: 'Imagine a straight string beside the person. See which parts are in front of it, behind it, higher or lower.',
      },
      {
        id: 'm35-l1-endfeel',
        heading: 'End feel: how a joint says stop',
        paragraphs: [
          '**End feel** is what your hands notice at the very end of a passive movement. It tells you what is stopping the joint.',
          'Normal ones: **hard**, bone meeting bone, as when the elbow straightens. **Soft tissue approximation**, muscle squashing on muscle, as when the knee or elbow bends. **Tissue stretch**, a firm but springy stop, as when the ankle bends up. Your course splits this into **firm** (muscle or tendon) and **capsular** (leathery, from the joint capsule).',
          'Warning ones: **empty**, where the client stops you because of pain before you feel any barrier. **Spasm**, where the muscle grabs suddenly. **Springy block**, a bounce before the end, as in a torn meniscus. Hard or leathery stops are also abnormal when they arrive too early, as with bony spurs or a frozen shoulder.',
        ],
        picture: 'Closing doors. One shuts on its frame, one shuts on a cushion, one stretches a bungee, and one bounces back because a shoe is in the way.',
        memoryAid: { title: 'Bone, squash, stretch', text: 'Three normal stops. Empty, grab and bounce are the three to refer.' },
        onTheCouch: 'Move slowly and support the limb. Compare with the other side. An empty end feel or a springy block means stop, record it and refer.',
        simpler: 'At the end of a movement, feel what stops you. Bone, squash and stretch are normal. Pain, a grab or a bounce are not.',
      },
    ],
    questions: [
      {
        id: 'm35-q1-1',
        prompt: 'What does ARTS stand for?',
        options: ['Ankle, rib, thigh, spine', 'Asymmetry, range, tenderness, special tests', 'Ask, rest, treat, stretch', 'Active, resisted, tested, sore'],
        answer: 1,
        explanation: 'ARTS is a running order: look for differences, check movement, feel, and then use a special test if you still need one.',
      },
      {
        id: 'm35-q1-2',
        prompt: 'Bending the knee stops because the calf meets the thigh. Which end feel is this?',
        options: ['Hard, bone on bone', 'Empty', 'Springy block', 'Soft tissue approximation'],
        answer: 3,
        explanation: 'Muscle meets muscle, so the stop feels soft. It is the normal end feel for bending the knee.',
      },
      {
        id: 'm35-q1-3',
        prompt: 'A knee bounces back before it is fully straight. What might this end feel suggest?',
        options: ['A meniscus tear blocking the joint', 'A normal elbow', 'Strong hamstrings', 'A healthy joint capsule'],
        answer: 0,
        explanation: 'A springy block is abnormal and is linked with something in the way, such as a torn meniscus. Refer it.',
      },
      {
        id: 'm35-q1-4',
        prompt: 'What is an empty end feel?',
        options: ['The joint feels loose and painless', 'Bone stops the movement', 'The client stops you because of pain before you meet any barrier', 'The muscle is relaxed'],
        answer: 2,
        explanation: 'Nothing solid has stopped the movement. The pain has. That can mean an acute problem, so do not push on.',
      },
    ],
  },
  {
    id: 'm35-l2-everyday',
    module: 35,
    code: '35.2',
    title: 'Everyday movement tests',
    minutes: 20,
    reviewed: true,
    sources: [KTW, STEP, PFPT, ASLR, WALL, SCRATCH],
    sections: [
      {
        id: 'm35-l2-functional',
        heading: 'Functional tests: borrow the client’s own life',
        paragraphs: [
          'A **functional test** copies something from daily life. It shows what the problem stops the client doing, gives you a goal, and gives you something to repeat later to show progress.',
          'Match the test to the task. Stairs or getting into a bath: step onto a step, or try a small single leg squat. Getting out of a chair: sit to stand. Reaching a shelf or brushing hair: reach overhead, or the **Apley scratch test**, with one hand over the shoulder and the other up the back.',
          'Watch the ankle bend, the knee line, whether the pelvis tips, and whether the body leans to dodge the hard part. “Can now put socks on standing up” is a better result than “feels looser”.',
        ],
        picture: 'A driving test on the roads you actually drive, not on a race track.',
        memoryAid: { title: 'Task, test, retest', text: 'Pick their task, test it, treat, then test it again.' },
        onTheCouch: 'Ask, “What can you not do that you would like to do?” Use that as your first and last test of the session.',
        simpler: 'Copy a daily job, such as stairs or reaching up. Watch how they do it. Do it again after treatment.',
      },
      {
        id: 'm35-l2-lower',
        heading: 'Step-down, knee to wall and squat',
        paragraphs: [
          '**Step-down test:** the client stands on a low step on one leg and slowly lowers the other heel towards the floor. You watch control. It often brings on kneecap pain in people who have it.',
          '**Knee to wall test:** a half-kneeling or standing lunge facing a wall. The client drives the front knee to touch the wall while the heel stays down. Measure from the big toe to the wall and compare sides. Around 12 cm is a commonly used mark for good ankle bend. A pinch at the front suggests the joint. A stretch at the back suggests soleus.',
          '**Squat:** shows hips, knees and ankles working together. Heels lifting often points to the ankles.',
        ],
        picture: 'A lift going down smoothly, not dropping the last floor.',
        memoryAid: { title: 'Heel down, knee to wall', text: 'If the heel comes up, it does not count.' },
        onTheCouch: 'Hold a wall or stay close enough to steady them. Stop at pain. Write down centimetres and side, because “a bit stiff” cannot be compared next time.',
        simpler: 'Lower slowly off a step to test control. Push the knee to a wall with the heel down to test the ankle. Squat to test everything together.',
      },
      {
        id: 'm35-l2-upper',
        heading: 'Straight leg raise, neck and wall angel',
        paragraphs: [
          '**Active straight leg raise:** the client lies on their back and lifts one straight leg. There are two versions. In the movement screen you see how high the leg goes, which shows hamstring length and control. In the pelvic version they lift each leg just 5 cm. If it is painful and pressing the pelvis together makes it easier, the pelvic joints may need a physiotherapist’s check. It is done lying on the back, not the front.',
          '**Neck mobility:** active movements only. Chin to chest, look up, turn each way, ear to each shoulder. Do them slowly and stop with any dizziness, faintness or arm tingling.',
          '**Wall angel:** the client leans against a wall and slides the arms up and down, trying to keep contact. It shows how the shoulders and upper back move. It is also a useful exercise.',
        ],
        picture: 'Making a snow angel standing up, with a wall instead of snow.',
        memoryAid: { title: 'Back for the leg, wall for the wings', text: 'Lie on the back for the leg raise. Stand on the wall for the angel.' },
        onTheCouch: 'Never push a neck to its end. Let the client move and just watch. Dizziness, faintness, or tingling or numbness with neck movement means stop and get medical help.',
        simpler: 'Lift a straight leg lying on the back. Move the neck gently and let the client do the work. Slide the arms up a wall to see how the shoulders move.',
      },
    ],
    questions: [
      {
        id: 'm35-q2-1',
        prompt: 'What makes a functional test useful?',
        options: ['It gives a medical diagnosis', 'It copies a real task and can be repeated to show progress', 'It always needs a machine', 'It must hurt to count'],
        answer: 1,
        explanation: 'Functional tests show what the client can and cannot do, and repeating them shows change.',
      },
      {
        id: 'm35-q2-2',
        prompt: 'In the knee to wall test, what must not happen?',
        options: ['The knee bending', 'The toes pointing at the wall', 'The hands touching the wall', 'The heel lifting off the floor'],
        answer: 3,
        explanation: 'If the heel lifts, the ankle is no longer being tested. Light hands on the wall are fine for balance.',
      },
      {
        id: 'm35-q2-3',
        prompt: 'How should the client lie for the active straight leg raise?',
        options: ['On the back', 'On the front', 'On the side', 'Sitting up'],
        answer: 0,
        explanation: 'It is done lying on the back, lifting one straight leg at a time.',
      },
      {
        id: 'm35-q2-4',
        prompt: 'A client feels dizzy when looking up during neck movement. What do you do?',
        options: ['Push a little further', 'Massage the front of the neck', 'Stop, and arrange medical advice', 'Ask them to do it faster'],
        answer: 2,
        explanation: 'Dizziness with neck movement is a warning sign. Stop, do not treat the neck, and refer.',
      },
    ],
  },
  {
    id: 'm35-l3-screening',
    module: 35,
    code: '35.3',
    title: 'Movement screening: the seven FMS tests and common faults',
    minutes: 20,
    reviewed: true,
    sources: [FMSTESTS, FMSREV],
    sections: [
      {
        id: 'm35-l3-seven',
        heading: 'The functional movement screen',
        paragraphs: [
          'The **functional movement screen**, or FMS, looks at seven movements: **deep squat**, **hurdle step**, **in-line lunge**, **shoulder mobility**, **active straight leg raise**, **trunk stability push-up** and **rotary stability**.',
          'Each is scored from 0 to 3. Three is excellent, two means it is done with some help or compensation, one means it cannot be done properly, and **zero means it hurt**. The highest total is 21. Pain always scores zero, however neat it looks, and needs following up.',
          'Be honest about what it can do. A review found that the score does not reliably predict who will get injured. Use it to see how someone moves and to start a conversation, not to tell the future.',
        ],
        picture: 'A talent show with seven rounds and a judge holding cards marked 0, 1, 2 and 3.',
        memoryAid: { title: 'Squat, step, lunge, reach, raise, push, roll', text: 'Seven moves: three standing, two for flexibility, two for the trunk.' },
        onTheCouch: 'The FMS needs a kit and training. You can still borrow the ideas: a squat, a lunge, a reach and a push-up tell you plenty with no equipment.',
        simpler: 'Seven movements are each scored 0 to 3. Zero means pain. The score shows how someone moves today, not who will get hurt.',
      },
      {
        id: 'm35-l3-faults',
        heading: 'Common faults and what your course links them to',
        paragraphs: [
          '**Knees fall inwards** (valgus collapse) in a squat or lunge: your course links it to weak gluteus medius, tight adductors or poor foot control.',
          '**Upper body folds forwards** or the **heels lift**: linked to stiff ankles, stiff hip flexors or a stiff upper back.',
          '**Lower back sags** (lumbar hyperextension) in a push-up or bird dog: linked to weak trunk control. In the **bird dog** (hands and knees, reaching the opposite arm and leg), a **hip roll** means the pelvis tips to one side. In a **plank**, look for a straight line that sags or pikes.',
          'These are starting ideas, not verdicts. Test the idea. If you think the ankles are stopping the squat, put a small wedge under the heels and look again.',
        ],
        picture: 'A chain of people passing buckets. The one who spills is not always the one who is slow.',
        memoryAid: { title: 'Knees in, chest down, heels up, back sag', text: 'Four faults to scan, in that order.' },
        onTheCouch: 'Pick one fault, work on one likely cause, and retest straight away. If nothing changes, choose a different cause. That is clinical reasoning in one minute.',
        simpler: 'Look for knees falling in, chest dropping, heels lifting or the back sagging. Guess one reason, work on it, then look again.',
      },
    ],
    questions: [
      {
        id: 'm35-q3-1',
        prompt: 'What does a score of 0 mean in the FMS?',
        options: ['The movement was perfect', 'The movement caused pain', 'The client was too tall', 'The test was skipped for time'],
        answer: 1,
        explanation: 'Any pain during a test scores zero, whatever the movement looked like, and it needs following up.',
      },
      {
        id: 'm35-q3-2',
        prompt: 'What is the highest total FMS score?',
        options: ['7', '14', '100', '21'],
        answer: 3,
        explanation: 'There are seven tests, each worth up to three points.',
      },
      {
        id: 'm35-q3-3',
        prompt: 'What did the review say about the FMS and injury?',
        options: ['It does not reliably predict who will be injured', 'It predicts every injury', 'It prevents injuries by itself', 'It only works for children'],
        answer: 0,
        explanation: 'The review found the evidence did not support it as a predictor of injury. It is still a tidy way to look at movement.',
      },
      {
        id: 'm35-q3-4',
        prompt: 'Heels lift in a squat, but with a wedge under them the squat is easy. What does that suggest?',
        options: ['The hips have no strength', 'The shoulders are tight', 'Stiff ankles are part of the problem', 'The client is not trying'],
        answer: 2,
        explanation: 'The wedge gives the ankles the bend they were missing. If the squat improves, ankle mobility was probably limiting it.',
      },
    ],
  },
  {
    id: 'm35-l4-tests-foot',
    module: 35,
    code: '35.4',
    title: 'Special tests: ankle and foot',
    minutes: 15,
    reviewed: true,
    sources: [BUMP, THOMP, TILT, WIND],
    sections: [
      {
        id: 'm35-l4-rules',
        heading: 'Four rules for every special test',
        paragraphs: [
          'One: explain and get consent. Two: test the good side first. Three: stop at the client’s usual pain, because you have your answer. Four: write down the test, the side and exactly what happened.',
          '**Positive** means the test brought on the familiar problem or showed a difference. It does not mean “diagnosis made”. Every test misses some people and wrongly flags others.',
          'You do not need to test an injury that already needs a hospital. If you suspect a fracture, a rupture or a clot, refer instead of testing.',
        ],
        picture: 'A smoke alarm. It can go off for burnt toast, and it can stay silent with a flat battery.',
        memoryAid: { title: 'Ask, other side, stop, scribe', text: 'The four rules in four words.' },
        onTheCouch: 'Say: “Tell me if this brings on your pain, and point to where.” The place they point to matters as much as the pain.',
        simpler: 'Explain, check the good side first, stop when it hurts, and write it down. A positive test is a clue, not proof.',
      },
      {
        id: 'm35-l4-ankle',
        heading: 'Bump, Thompson, talar tilt and windlass',
        paragraphs: [
          '**Bump test** (also called heel percussion): support the leg just above the ankle and tap the heel with the heel of your hand. Pain in the shin, ankle or heel bone may mean a fracture. In a study of shin stress fractures a positive test was quite convincing, but it missed many, so a negative test does not clear anyone.',
          '**Thompson test:** the client lies face down with feet off the end. Squeeze the calf. The foot should point. If it does not, the Achilles tendon may be ruptured. Refer urgently.',
          '**Talar tilt test:** with the foot hanging, tip the heel inwards, first with the foot slightly pointed, then level, then bent up. Pain or extra gapping compared with the other side suggests a ligament injury. The level position tests the **calcaneofibular ligament**. Tipping the heel outwards tests the **deltoid ligament**.',
          '**Windlass test:** the client stands with the ball of the foot on the edge of a step, toes free. Bend the big toe up. Pain along the sole or at the heel suggests the plantar fascia is irritated.',
        ],
        picture: 'A ship’s windlass winding up an anchor rope. Bending the big toe winds the sole tight.',
        memoryAid: { title: 'Bump bone, squeeze Achilles, tilt ligament, wind fascia', text: 'One tissue for each test.' },
        onTheCouch: 'In the Thompson test, squeeze both calves. The healthy foot shows you how much pointing to expect.',
        simpler: 'Tap the heel for bone. Squeeze the calf for the Achilles. Tip the heel for ligaments. Bend the big toe for the sole.',
      },
    ],
    questions: [
      {
        id: 'm35-q4-1',
        prompt: 'What is a positive Thompson test?',
        options: ['The foot points when the calf is squeezed', 'The foot does not point when the calf is squeezed', 'The big toe tingles', 'The heel feels warm'],
        answer: 1,
        explanation: 'With an intact Achilles tendon the squeeze makes the foot point. If nothing happens, the tendon may be ruptured.',
      },
      {
        id: 'm35-q4-2',
        prompt: 'A bump test is negative, but the runner still has sharp pain on one spot of the shin. What should you do?',
        options: ['Rule out a fracture completely', 'Give deep friction on the spot', 'Tell them to run through it', 'Refer anyway, because the test misses many stress fractures'],
        answer: 3,
        explanation: 'The heel percussion test missed many stress fractures in the study, so a negative result cannot clear someone with a worrying story.',
      },
      {
        id: 'm35-q4-3',
        prompt: 'Which ligament is tested by tipping the heel inwards with the foot level?',
        options: ['Calcaneofibular', 'Deltoid', 'Anterior cruciate', 'Medial collateral'],
        answer: 0,
        explanation: 'In the level position, tipping inwards stresses the calcaneofibular ligament on the outer side. Tipping outwards stresses the deltoid ligament on the inner side.',
      },
      {
        id: 'm35-q4-4',
        prompt: 'What does the windlass test tighten?',
        options: ['The iliotibial band', 'The biceps tendon', 'The plantar fascia', 'The patellar tendon'],
        answer: 2,
        explanation: 'Bending the big toe up winds the plantar fascia tight. If it is irritated, that brings on the pain.',
      },
    ],
  },
  {
    id: 'm35-l5-tests-knee',
    module: 35,
    code: '35.5',
    title: 'Special tests: the knee',
    minutes: 15,
    reviewed: true,
    sources: [DRAWER, LACH, ACLSTUDY, VALG, APLEY, MENOI],
    sections: [
      {
        id: 'm35-l5-cruciate',
        heading: 'Anterior drawer and Lachman: testing the ACL',
        paragraphs: [
          '**Anterior drawer test:** the client lies on their back with the knee bent to 90 degrees and the foot flat. The foot is held steady. Pull the top of the shin forwards. Extra slide compared with the other knee, with a soft, mushy stop, suggests an ACL tear.',
          '**Lachman test:** the knee is only bent to about 20 to 30 degrees. One hand steadies the thigh and the other draws the shin forwards. Again, look for extra slide and a soft stop.',
          'Lachman is usually the better test, because the hamstrings cannot hold the shin back so easily. In one study it picked up about 88 per cent of tears, and the anterior drawer about 78 per cent. The drawer test is not reliable in a freshly injured, swollen knee.',
        ],
        picture: 'Pulling out a kitchen drawer. It should stop with a clunk, not keep sliding on mush.',
        memoryAid: { title: 'Drawer at 90, Lachman at 30', text: 'Lachman is the lazy one: barely bent.' },
        onTheCouch: 'These need practice with your tutor before you use them. A knee that popped, swelled and gave way should be referred whatever the test says.',
        simpler: 'Pull the shin forwards. If it slides too far and stops softly, the front ligament may be torn. Lachman is done with the knee only slightly bent.',
      },
      {
        id: 'm35-l5-collateral',
        heading: 'Valgus stress and Apley',
        paragraphs: [
          '**Valgus stress test:** the client lies on their back. One hand is on the outer side of the thigh and the other holds the shin just above the ankle. Gently open the inner side of the knee, first straight and then slightly bent, about 20 to 30 degrees. Pain or gapping on the inner side suggests an MCL injury. The slightly bent position tests the MCL most directly.',
          '**Apley’s test:** the client lies face down with the knee bent to 90 degrees. First lift the shin gently away and rotate it. Then press down through the shin and rotate again. If pressing and rotating hurts more than lifting and rotating, think of the **meniscus**.',
          'The **McMurray test** is another one doctors use for the meniscus. The knee is bent, then straightened with a twist, feeling for a click with pain.',
        ],
        picture: 'Grinding pepper. Press and twist, and see if the mill complains.',
        memoryAid: { title: 'Lift for ligament, press for pad', text: 'Pain when lifting suggests ligament. Pain when pressing suggests the meniscus pad.' },
        onTheCouch: 'Do not do Apley’s on someone with an obviously swollen or locked knee. Tenderness along the joint line plus a twisting story is often enough reason to refer.',
        simpler: 'Open the inner side of the knee to test the MCL. Press and twist to test the meniscus. If it hurts, refer.',
      },
    ],
    questions: [
      {
        id: 'm35-q5-1',
        prompt: 'How much is the knee bent for the Lachman test?',
        options: ['90 degrees', 'About 20 to 30 degrees', 'Fully straight', 'As far as it will go'],
        answer: 1,
        explanation: 'Lachman uses a slight bend. The anterior drawer uses 90 degrees.',
      },
      {
        id: 'm35-q5-2',
        prompt: 'What suggests an ACL tear in these tests?',
        options: ['The shin will not move at all', 'The kneecap clicks', 'The foot points', 'The shin slides further forwards than on the other side, with a soft stop'],
        answer: 3,
        explanation: 'The ACL normally stops the shin sliding forwards. If it is torn, there is more slide and the stop feels mushy.',
      },
      {
        id: 'm35-q5-3',
        prompt: 'In Apley’s test, pain on pressing and twisting points towards which structure?',
        options: ['The meniscus', 'The Achilles tendon', 'The sciatic nerve', 'The patellar tendon'],
        answer: 0,
        explanation: 'Pressing down squashes the meniscus between the bones. Pain that is worse with lifting and twisting points to a ligament instead.',
      },
      {
        id: 'm35-q5-4',
        prompt: 'The valgus stress test looks for injury to which ligament?',
        options: ['Lateral collateral', 'Posterior cruciate', 'Medial collateral', 'Calcaneofibular'],
        answer: 2,
        explanation: 'Opening the inner side of the knee stretches the medial collateral ligament.',
      },
    ],
  },
  {
    id: 'm35-l6-tests-hip',
    module: 35,
    code: '35.6',
    title: 'Special tests: hip and spine',
    minutes: 15,
    reviewed: true,
    sources: [THOMAS, KENDALL, OBER, ITB, SLUMP],
    sections: [
      {
        id: 'm35-l6-thomas',
        heading: 'The Thomas test: hip flexor length',
        paragraphs: [
          'The client lies on their back at the end of the couch and hugs one knee to the chest until the lower back is flat. The other leg hangs. You watch the hanging leg.',
          '**Thigh lifts off the couch:** the deep hip flexors, iliopsoas, may be short. **Knee straightens instead of hanging at about 90 degrees:** rectus femoris may be short. **Thigh drifts outwards:** the TFL and iliotibial band may be short.',
          'Keep the pelvis still. If the back arches, the test is not telling you the truth. Its reliability varies between testers, so compare left and right and do not rely on it alone.',
        ],
        picture: 'A seesaw. Hug one knee and see if the other end pops up.',
        memoryAid: { title: 'Up, out, straight', text: 'Up is psoas, out is TFL, straight is rectus femoris.' },
        onTheCouch: 'Stand by the couch and help the client down safely. Offer a towel for modesty. Retest after your treatment to see if the thigh hangs lower.',
        simpler: 'Hug one knee and let the other leg hang. If the thigh lifts, the deep hip flexor may be tight. If the knee straightens, the front thigh may be tight.',
      },
      {
        id: 'm35-l6-ober',
        heading: 'Ober’s test',
        paragraphs: [
          'The client lies on their side with the tested leg on top. Bend the lower leg for balance. Hold the pelvis still, lift the top leg up and slightly back, and let it lower towards the couch. If it stays up, your course calls the TFL and iliotibial band tight.',
          'Here is the twist. When researchers checked, the test seemed to be limited mostly by the hip joint capsule and gluteus medius and minimus, not the iliotibial band. So a positive result means “stiff at the outer hip”. It does not prove a tight band.',
          'Your course handout describes this test with wording that belongs to the Thomas test, about the lower leg hanging. Learn it as above.',
        ],
        picture: 'A drawbridge that will not come all the way down. The bridge is not always the part that is stuck.',
        memoryAid: { title: 'Ober goes over and down', text: 'Leg over, back, and down.' },
        onTheCouch: 'Do not let the pelvis roll back. That is the most common way to get a false answer. Work the gluteals and TFL, then retest.',
        simpler: 'Lying on the side, the top leg should drop towards the couch. If it stays up, the outer hip is stiff. That is not always the iliotibial band.',
      },
      {
        id: 'm35-l6-slump',
        heading: 'A quick reminder: the slump test',
        paragraphs: [
          'You met the slump test earlier in the nerve tension lesson. The client sits, rounds the back, drops the chin, then straightens a knee and bends the ankle up. If it brings on their usual shooting pain or tingling, and looking up eases it, a nerve is probably sensitive.',
          'A stretch behind the thigh alone is normal. The change when the head moves is what matters, because moving the head cannot stretch the hamstring.',
        ],
        picture: 'A string running from head to heel. Loosen it at the top and the pull at the bottom fades.',
        memoryAid: { title: 'Head up, pain down', text: 'If lifting the head eases the leg, think nerve.' },
        onTheCouch: 'Do this slowly and stop at the first familiar symptom. Do not stretch an irritated nerve as treatment. New numbness or weakness goes to a GP.',
        simpler: 'Slump, chin down, straighten the knee. If looking up makes the leg pain better, a nerve is involved.',
      },
    ],
    questions: [
      {
        id: 'm35-q6-1',
        prompt: 'In the Thomas test the thigh lays flat, but the knee will not hang at 90 degrees. Which muscle may be short?',
        options: ['Iliopsoas', 'Rectus femoris', 'Gluteus maximus', 'Soleus'],
        answer: 1,
        explanation: 'Rectus femoris crosses the hip and the knee. If it is short, the knee straightens. A lifting thigh would point to iliopsoas.',
      },
      {
        id: 'm35-q6-2',
        prompt: 'Why should the pelvis stay still in the Thomas test?',
        options: ['It makes the test faster', 'It relaxes the calf', 'It tests the neck', 'An arching back hides the true result'],
        answer: 3,
        explanation: 'If the pelvis tips, the thigh can look flat even when the hip flexors are short.',
      },
      {
        id: 'm35-q6-3',
        prompt: 'What does research suggest limits movement in Ober’s test?',
        options: ['The hip capsule and the smaller gluteal muscles', 'Only the iliotibial band', 'The Achilles tendon', 'The knee ligaments'],
        answer: 0,
        explanation: 'Studies found that the capsule, gluteus medius and gluteus minimus had more effect than the iliotibial band.',
      },
      {
        id: 'm35-q6-4',
        prompt: 'Which finding suggests a nerve in the slump test?',
        options: ['The hamstring feels stretched', 'The back feels warm', 'Looking up eases the leg symptoms', 'The knee clicks'],
        answer: 2,
        explanation: 'Moving the head changes the tension on the nerves but not on the hamstrings. If the leg changes, the nerve is likely to be involved.',
      },
    ],
  },
  {
    id: 'm35-l7-tests-arm',
    module: 35,
    code: '35.7',
    title: 'Special tests: shoulder, elbow and wrist',
    minutes: 20,
    reviewed: true,
    sources: [EMPTY, BEAR, NEER, MILL, COZEN, PHALEN],
    sections: [
      {
        id: 'm35-l7-shoulder',
        heading: 'Empty can, bear hug and Neer',
        paragraphs: [
          '**Empty can test:** arms raised to shoulder height and slightly forwards, thumbs down, as if emptying a drink. You press down gently and the client resists. Weakness or pain suggests **supraspinatus**.',
          '**Bear hug test:** the hand rests on the opposite shoulder with the elbow pointing forwards. The client presses down, or keeps the hand there while you try to lift it. Weakness or pain suggests **subscapularis**.',
          '**Neer test:** steady the shoulder blade with one hand. With the other, turn the arm in and lift it forwards and up as far as it goes. Familiar pain suggests irritated tissue under the acromion.',
          'None of these is strong alone. Neer, for example, only changes the odds a little. They are more useful together, with a good history.',
        ],
        picture: 'Empty the can, hug the bear, reach for the ceiling.',
        memoryAid: { title: 'Can for supra, bear for subscap', text: 'Neer is near the ear: the arm goes right up.' },
        onTheCouch: 'Start with light pressure. Pain and weakness are different findings, so record which one you saw. Real weakness after an injury should be referred.',
        simpler: 'Thumbs down and press tests the top cuff muscle. Hand on the other shoulder tests the front one. Arm right up tests for pinching.',
      },
      {
        id: 'm35-l7-elbow',
        heading: 'Mill’s, Cozen’s and Phalen’s',
        paragraphs: [
          '**Mill’s test** for tennis elbow: turn the client’s palm down, bend the wrist, and straighten the elbow. Pain at the outer elbow is positive. You do the moving.',
          '**Cozen’s test** is its partner. The client makes a fist and lifts the wrist back while you resist. Pain at the outer elbow is positive. They do the work.',
          'For golfer’s elbow, turn it round: resist the client bending the wrist towards the palm and look for pain on the inner side.',
          '**Phalen’s test** for carpal tunnel: the backs of the hands are pressed together with the wrists fully bent for 60 seconds. Tingling in the thumb, index, middle and half of the ring finger is positive. That is the **median nerve**. Your handout names the radial nerve here, which is a slip.',
        ],
        picture: 'Phalen’s is an upside-down prayer.',
        memoryAid: { title: 'Mill moves, Cozen contracts', text: 'Mill’s is passive stretch. Cozen’s is active effort.' },
        onTheCouch: 'Time Phalen’s with a clock and stop when tingling starts. Long-lasting numbness, or a thumb muscle that is getting thinner, goes to a GP.',
        simpler: 'Stretch the wrist down to test tennis elbow. Hold the wrists bent for a minute to test carpal tunnel. Tingling in the thumb side means the median nerve.',
      },
    ],
    questions: [
      {
        id: 'm35-q7-1',
        prompt: 'Which muscle does the empty can test mainly look at?',
        options: ['Subscapularis', 'Supraspinatus', 'Biceps', 'Trapezius'],
        answer: 1,
        explanation: 'Thumbs down at shoulder height loads supraspinatus. Bear hug looks at subscapularis.',
      },
      {
        id: 'm35-q7-2',
        prompt: 'Where is the hand placed in the bear hug test?',
        options: ['On top of the head', 'Behind the back', 'On the hip', 'On the opposite shoulder'],
        answer: 3,
        explanation: 'The hand rests on the opposite shoulder and the client holds or presses it there.',
      },
      {
        id: 'm35-q7-3',
        prompt: 'Which nerve is involved when Phalen’s test is positive?',
        options: ['Median', 'Radial', 'Ulnar', 'Sciatic'],
        answer: 0,
        explanation: 'The median nerve runs through the carpal tunnel and supplies the thumb, index, middle and half of the ring finger.',
      },
      {
        id: 'm35-q7-4',
        prompt: 'What is the difference between Mill’s and Cozen’s tests?',
        options: ['Mill’s is for the knee and Cozen’s is for the hip', 'Mill’s tests the inner elbow and Cozen’s tests the wrist bones', 'Mill’s is a passive stretch and Cozen’s is a resisted effort', 'There is no difference'],
        answer: 2,
        explanation: 'Both look for tennis elbow pain. In Mill’s you move the arm, and in Cozen’s the client pushes against you.',
      },
    ],
  },
  {
    id: 'm35-l8-press',
    module: 35,
    code: '35.8',
    title: 'The ten-second press test and trigger point release',
    minutes: 15,
    reviewed: true,
    sources: [ISCH],
    sections: [
      {
        id: 'm35-l8-test',
        heading: 'The ten-second press test',
        paragraphs: [
          'Your course uses a **ten-second press test** to decide what to do with a sore spot. Agree a scale where 0 is nothing and 10 is unbearable. Press slowly until the client says about 7. Hold for ten seconds, or up to 20 if the spot has been there a long time. Ask what happens.',
          '**Pain goes up:** treat it as irritated. Let go straight away and do not press there again. **Pain stays the same:** your course reads this as thickened or scarred tissue and moves to frictions. **Pain fades:** your course reads this as a trigger point, ready for release.',
          'You can also press, then recheck movement. If a joint moves better afterwards, that muscle was probably part of the restriction.',
          'This is a rule of thumb from teaching, not a proven test. It cannot confirm inflammation or scar tissue, and 7 is a ceiling, not a target. Many clients do well with less.',
        ],
        picture: 'A lift button. Press and hold, then see if you go up, stay or go down.',
        memoryAid: { title: 'Up stop, same rub, down hold', text: 'Up: let go. Same: friction. Down: trigger point release.' },
        onTheCouch: 'Agree a stop word first. Watch the face, the breath and the hands, because some people will say “fine” while gripping the couch.',
        simpler: 'Press for ten seconds. If it gets worse, stop. If it stays the same, consider friction. If it fades, hold it as a trigger point.',
      },
      {
        id: 'm35-l8-methods',
        heading: 'Two ways to release a trigger point',
        paragraphs: [
          'Warm the area first with effleurage and petrissage. Use supported fingers, thumbs or an elbow.',
          '**Method 1, hold and follow:** press to the agreed level and hold for about 20 seconds. As the pain fades, press a little more to bring it back to the same level. Carry on for up to 90 seconds.',
          '**Method 2, press and release:** press for 5 seconds, ease off for 2 without losing contact, and repeat for up to 2 minutes. Your course suggests this for stubborn spots.',
          'Finish with effleurage, movement and a gentle stretch. What does the research say? This kind of pressure helps people tolerate pressure on the spot, but it did not clearly reduce the pain they reported. So promise “it may feel easier”, not “it will be cured”.',
        ],
        picture: 'Method 1 is leaning on a slow door until it opens. Method 2 is knocking politely again and again.',
        memoryAid: { title: '20 and follow, 5 on 2 off', text: 'The numbers for each method.' },
        onTheCouch: 'Keep to one or two spots each session, and warn the client they may be sore for a day or two. Avoid the front of the neck, bony points and anywhere that tingles.',
        simpler: 'Hold the spot and follow it as it eases, or press and release again and again. Keep it bearable. Finish with smooth strokes.',
      },
      {
        id: 'm35-l8-cycle',
        heading: 'The pain-spasm-pain cycle',
        paragraphs: [
          'Your course explains some lasting tension with the **pain-spasm-pain cycle**. Something hurts, the muscle tightens to guard it, the tight muscle hurts, and round it goes.',
          'It is a simple model, useful for explaining why calming things down can help at any point in the circle: less pain, less guarding, more movement. It is not the full story of persistent pain, which also involves sleep, stress, beliefs and how the nervous system handles messages.',
        ],
        picture: 'A dog barking at its own echo.',
        memoryAid: { title: 'Hurt, grip, hurt', text: 'Break the circle anywhere.' },
        onTheCouch: 'Slow breathing, warmth, an unhurried pace and a clear explanation all help someone stop guarding.',
        simpler: 'Pain makes muscles tighten, and tight muscles can hurt. Calming any part of the circle can help the rest.',
      },
    ],
    questions: [
      {
        id: 'm35-q8-1',
        prompt: 'Pain increases during the ten-second press. What do you do?',
        options: ['Press harder', 'Release at once and do not press there again', 'Hold for two minutes', 'Switch to your elbow'],
        answer: 1,
        explanation: 'Rising pain means the tissue is irritated. Take the pressure off and avoid direct work there.',
      },
      {
        id: 'm35-q8-2',
        prompt: 'According to your course, what does fading pain in the press test suggest?',
        options: ['A broken bone', 'A torn ligament', 'An infection', 'A trigger point that is responding'],
        answer: 3,
        explanation: 'Your course reads a fading response as a trigger point and moves on to release techniques.',
      },
      {
        id: 'm35-q8-3',
        prompt: 'Which pattern is method 2?',
        options: ['Press for 5 seconds, ease for 2, and repeat', 'Hold for 20 seconds and follow', 'Rub quickly for 10 minutes', 'Tap with the fingertips'],
        answer: 0,
        explanation: 'Method 2 is press and release. Method 1 is a longer hold that follows the pain as it fades.',
      },
      {
        id: 'm35-q8-4',
        prompt: 'What does research say about this kind of pressure on trigger points?',
        options: ['It cures pain for life', 'It has never been studied', 'It raised tolerance to pressure but did not clearly reduce reported pain', 'It always makes pain worse'],
        answer: 2,
        explanation: 'The review found better pressure tolerance but no clear benefit for self-reported pain, so be modest in what you promise.',
      },
    ],
  },
  {
    id: 'm35-l9-spine-exercise',
    module: 35,
    code: '35.9',
    title: 'McKenzie and Williams exercises',
    minutes: 15,
    reviewed: true,
    sources: [MCK, WILL, MCKREV],
    sections: [
      {
        id: 'm35-l9-mck',
        heading: 'McKenzie: usually bending back',
        paragraphs: [
          '**McKenzie exercises** come from a physiotherapist, Robin McKenzie, who developed them in the 1950s. They are best known for **extension**, gently arching the back, but the full method is an assessment system. It finds the direction that makes the symptoms move out of the leg and back towards the spine. That is called **centralisation**, and it is a good sign.',
          'The course version builds up slowly. Lie face down for five minutes, with a pillow under the tummy if needed. Prop up on the elbows for five minutes, as if reading a book. Then do ten press-ups with the hips staying on the floor. Finish by practising sitting tall.',
          'A review found it eased long-lasting back pain in the short term and helped function in the longer term. It works best when the direction suits the person.',
        ],
        picture: 'A seal on a rock: flat, then propped, then chest up.',
        memoryAid: { title: 'Leg to low back is good', text: 'Pain moving up towards the spine is good. Pain moving further down the leg means stop.' },
        onTheCouch: 'Exercises for a disc problem should come from a physiotherapist or doctor. You can support the plan: help the client remember the steps and watch for pain spreading down the leg.',
        simpler: 'McKenzie exercises often bend the back gently backwards. If leg pain moves up towards the back, good. If it goes further down, stop.',
      },
      {
        id: 'm35-l9-will',
        heading: 'Williams: bending forwards',
        paragraphs: [
          '**Williams exercises** are named after a doctor, Paul Williams. They go the other way: **flexion**, bending the lower back forwards, with work for the abdominals and gluteals.',
          'They were designed for people whose backs hurt when they lean back. That fits a deep lower back curve or facet joint pain. Your course’s version is done lying on the back with knees bent: flatten the back into the floor and hold for five, add a head lift, push one knee against the hand, then hug both knees in.',
          'Compare the two. McKenzie is often used when bending forwards is the problem. Williams is used when leaning back is the problem. Neither suits everyone.',
        ],
        picture: 'McKenzie is a seal, Williams is a woodlouse curling up.',
        memoryAid: { title: 'Williams folds, McKenzie lifts', text: 'W for wrap up, M for making a seal shape.' },
        onTheCouch: 'Ask which way feels better, bending or leaning back, and respect it. Never push through pain. Refer for leg weakness, numbness, or bladder or bowel changes.',
        simpler: 'Williams exercises curl the back forwards. They can suit people who hurt when they lean back.',
      },
    ],
    questions: [
      {
        id: 'm35-q9-1',
        prompt: 'What is centralisation?',
        options: ['Pain spreading down to the foot', 'Leg pain moving back towards the spine', 'Moving the couch to the middle of the room', 'Tightening the abdominals'],
        answer: 1,
        explanation: 'Centralisation means the symptoms draw in towards the spine. It is a hopeful sign in the McKenzie method.',
      },
      {
        id: 'm35-q9-2',
        prompt: 'Which movement are Williams exercises based on?',
        options: ['Extension', 'Rotation', 'Side bending', 'Flexion'],
        answer: 3,
        explanation: 'Williams exercises bend the lower back forwards. McKenzie exercises are best known for extension.',
      },
      {
        id: 'm35-q9-3',
        prompt: 'A client doing prone press-ups feels pain spreading further down the leg. What should they do?',
        options: ['Stop, and go back to whoever gave the exercises', 'Do twice as many', 'Push higher', 'Hold their breath'],
        answer: 0,
        explanation: 'Pain moving further down the leg is the opposite of what you want. The direction may be wrong for them.',
      },
      {
        id: 'm35-q9-4',
        prompt: 'A client’s back hurts on leaning back but feels fine curled up. Which approach was designed with this pattern in mind?',
        options: ['McKenzie extension', 'Lachman', 'Williams', 'Ober'],
        answer: 2,
        explanation: 'Williams flexion exercises were designed to avoid painful extension. A physiotherapist should confirm what suits the client.',
      },
    ],
  },
];
