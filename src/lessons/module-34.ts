import type { Lesson } from './types';

/**
 * Module 34: Knee ligaments, cartilage and kneecap, lower leg and toes
 * Written in our own words. Facts checked by Claude against the sources listed in each lesson on 30 Dec 2026.
 */
const ACL = { title: 'AAOS OrthoInfo, Anterior cruciate ligament (ACL) injuries', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/anterior-cruciate-ligament-acl-injuries/' };
const PCL = { title: 'AAOS OrthoInfo, Posterior cruciate ligament injuries', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/posterior-cruciate-ligament-injuries/' };
const COLL = { title: 'AAOS OrthoInfo, Collateral ligament injuries', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/collateral-ligament-injuries/' };
const MENOI = { title: 'AAOS OrthoInfo, Meniscus tears', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/meniscus-tears/' };
const MENNHS = { title: 'NHS, Meniscus tear', url: 'https://www.nhs.uk/conditions/meniscus-tear/' };
const LOOSE = { title: 'NHS Tayside, Loose bodies in the knee', url: 'https://www.rightdecisions.scot.nhs.uk/nhs-tayside-refguide/surgery-and-orthopaedics/orthopaedic-and-trauma-surgery/knee/loose-bodies' };
const PFP = { title: 'AAOS OrthoInfo, Patellofemoral pain syndrome', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/patellofemoral-pain-syndrome/' };
const QREV = { title: 'A systematic review on quadriceps angle in relation to knee abnormalities, 2023 (open access)', url: 'https://europepmc.org/article/PMC/PMC9974941' };
const QSTUDY = { title: 'Q-angle in patellofemoral pain, 2016 (open access)', url: 'https://europepmc.org/article/PMC/PMC4812005' };
const JUMP = { title: 'Progressive tendon-loading exercise for patellar tendinopathy, randomised trial, 2021 (open access)', url: 'https://europepmc.org/article/PMC/PMC8070614' };
const PREPAT = { title: 'AAOS OrthoInfo, Prepatellar (kneecap) bursitis', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/prepatellar-kneecap-bursitis/' };
const AMI = { title: 'Arthrogenic muscle inhibition following knee injury or surgery, 2022 (open access)', url: 'https://europepmc.org/article/PMC/PMC11904826' };
const CALF = { title: 'Bryan Dixon 2009, Gastrocnemius vs. soleus strain (open access)', url: 'https://europepmc.org/article/PMC/PMC2697334' };
const DVT = { title: 'NHS, DVT (deep vein thrombosis)', url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/' };
const COMP = { title: 'NHS, Compartment syndrome', url: 'https://www.nhs.uk/conditions/compartment-syndrome/' };
const OICOMP = { title: 'AAOS OrthoInfo, Compartment syndrome', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/compartment-syndrome/' };
const HALLUX = { title: 'AAOS OrthoInfo, Hallux rigidus (stiff big toe)', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/stiff-big-toe-hallux-rigidus/' };
const INGROWN = { title: 'NHS, Ingrown toenail', url: 'https://www.nhs.uk/conditions/ingrown-toenail/' };
const NAIL = { title: 'Subungual hematoma, case report and review, 2023 (open access)', url: 'https://europepmc.org/article/PMC/PMC10726102' };
const MELAN = { title: 'NHS, Melanoma skin cancer: symptoms', url: 'https://www.nhs.uk/conditions/melanoma-skin-cancer/symptoms/' };

export const MODULE_34_LESSONS: Lesson[] = [
  {
    id: 'm34-l1-ligaments',
    module: 34,
    code: '34.1',
    title: 'The four knee ligaments: ACL, PCL, MCL and LCL',
    minutes: 20,
    reviewed: true,
    sources: [ACL, PCL, COLL],
    sections: [
      {
        id: 'm34-l1-cruciate',
        heading: 'The cruciates: the X inside the knee',
        paragraphs: [
          'Two ligaments cross like an X inside the knee. The **anterior cruciate ligament** (ACL) stops the shin sliding forwards from under the thigh, and it controls twisting. The **posterior cruciate ligament** (PCL) stops the shin sliding backwards. The PCL is stronger and is injured much less often.',
          'Most ACL injuries happen without anyone touching the person. They pivot, cut or land from a jump with the leg nearly straight. There may be a pop, swelling within a day, and a knee that gives way.',
          'PCL injuries usually need a powerful force, such as a bent knee hitting a car dashboard or a fall onto a bent knee. The bent knee can look as if the shin has sagged backwards.',
        ],
        picture: 'Two seat belts crossed inside the knee. The front one stops you flying forwards, and the back one stops you sliding back.',
        memoryAid: { title: 'ACL lands, PCL dashboard', text: 'Landing and twisting for the ACL. A blow to the bent shin for the PCL.' },
        onTheCouch: 'A pop, fast swelling and giving way means referral before any massage. After a diagnosis or surgery, follow the physiotherapist’s plan and help with thigh and calf tension only when they agree.',
        simpler: 'Two ligaments cross inside the knee. The front one often tears with a twist or landing. The back one needs a big knock. A swollen knee that gives way must be checked.',
      },
      {
        id: 'm34-l1-collateral',
        heading: 'The collaterals: the straps at the sides',
        paragraphs: [
          'The **medial collateral ligament** (MCL) is on the inner side, from femur to tibia. The **lateral collateral ligament** (LCL) is on the outer side, from femur to fibula. They stop the knee bending sideways.',
          'The MCL is hurt more often, because the outer side of the knee is more exposed to a knock, and that knock opens the inner side. The tender place tells you which strap it is.',
          '**Grade 1** is slightly stretched and the knee stays stable. **Grade 2** is a partial tear and the ligament is loose. **Grade 3** is a complete tear and the knee is unstable.',
        ],
        picture: 'Side straps on a rucksack. Push from one side and the strap on the other side takes the strain.',
        memoryAid: { title: 'Stretched, loose, gone', text: 'Grades 1, 2 and 3 in three words.' },
        onTheCouch: 'Do not work directly on a freshly injured ligament. Once it is healing and has been assessed, ease the adductors and quadriceps around an MCL injury, or the iliotibial band and hamstrings around the LCL.',
        simpler: 'The side straps of the knee stop it bending sideways. A knock on the outside stretches the inside strap. It is graded 1 to 3.',
      },
    ],
    questions: [
      {
        id: 'm34-q1-1',
        prompt: 'Which ligament stops the shin sliding forwards under the thigh?',
        options: ['Posterior cruciate ligament', 'Anterior cruciate ligament', 'Medial collateral ligament', 'Lateral collateral ligament'],
        answer: 1,
        explanation: 'The ACL holds the tibia back from sliding forwards. The PCL stops it sliding backwards, and the collaterals control side-to-side movement.',
      },
      {
        id: 'm34-q1-2',
        prompt: 'A knee hits the dashboard in a car crash. Which ligament is most at risk?',
        options: ['Anterior cruciate ligament', 'Lateral collateral ligament', 'Medial collateral ligament', 'Posterior cruciate ligament'],
        answer: 3,
        explanation: 'The blow drives the shin backwards on a bent knee, and the PCL is the ligament that resists that.',
      },
      {
        id: 'm34-q1-3',
        prompt: 'Why is the MCL injured more often than the LCL?',
        options: ['Knocks usually land on the outer side and open the inner side', 'It is the only ligament in the knee', 'It sits inside the joint', 'It attaches to the kneecap'],
        answer: 0,
        explanation: 'A blow to the outer knee pushes it inwards, which stretches the inner strap, the MCL.',
      },
      {
        id: 'm34-q1-4',
        prompt: 'What describes a grade 3 collateral ligament sprain?',
        options: ['A slight stretch with a stable knee', 'A bruise on the skin', 'A complete tear with an unstable knee', 'A partial tear that feels normal'],
        answer: 2,
        explanation: 'Grade 3 is a complete tear. Grade 1 is a mild stretch and grade 2 is a partial tear that leaves the ligament loose.',
      },
    ],
  },
  {
    id: 'm34-l2-meniscus',
    module: 34,
    code: '34.2',
    title: 'Torn cartilage and loose bodies: the knee that locks',
    minutes: 15,
    reviewed: true,
    sources: [MENOI, MENNHS, LOOSE],
    sections: [
      {
        id: 'm34-l2-men',
        heading: 'Meniscus tears',
        paragraphs: [
          'The two **menisci** are C-shaped pads of fibrocartilage between the thigh and shin. They absorb shock and steady the knee.',
          'In younger people a tear usually comes from twisting on a planted foot. In older people the pad has worn, and simply twisting while getting out of a chair can be enough. People often keep walking, or even playing, and the swelling builds over two or three days.',
          'Signs are pain along the joint line, stiffness, catching or **locking**, giving way, and not being able to bend or straighten fully. The outer third has a good blood supply and may heal. The inner two thirds has a poor supply and usually cannot.',
        ],
        picture: 'A rubber washer in a tap. Once it splits, the tap sticks, drips and jams.',
        memoryAid: { title: 'Outer heals, inner struggles', text: 'Blood reaches the edge, not the middle.' },
        onTheCouch: 'NHS advice for a fresh meniscus tear is not to massage the knee. Refer a locked knee, one that cannot take weight, or one that is hot and swollen. Later, work the thigh and calf, not the joint line.',
        simpler: 'The knee has two rubbery cushions. Twisting can tear one, and the knee may catch or lock. Do not massage it. Get it checked.',
      },
      {
        id: 'm34-l2-loose',
        heading: 'Loose bodies',
        paragraphs: [
          'A **loose body** is a small piece of cartilage, bone or both floating inside the joint. It can come from an injury, from wear, or sometimes for no clear reason.',
          'It can cause occasional sharp pain, crunching, giving way, and true locking if it gets trapped. Some people can feel a small lump that moves. Others have no symptoms at all.',
          'Repeated locking with a moving lump should be seen by a GP, who can arrange scans.',
        ],
        picture: 'A pebble in a door hinge. The door is fine until the pebble rolls into the gap.',
        memoryAid: { title: 'Lock, lump, look', text: 'Locking and a moving lump mean someone needs to look inside.' },
        onTheCouch: 'Never try to push the lump away or force a locked knee straight. Support it in the position it is in and refer.',
        simpler: 'A small bit has broken off and floats in the knee. Now and then it jams the joint. Refer, do not force it.',
      },
    ],
    questions: [
      {
        id: 'm34-q2-1',
        prompt: 'Which part of the meniscus is most likely to heal?',
        options: ['The inner two thirds', 'The outer third', 'All of it equally', 'None of it, ever'],
        answer: 1,
        explanation: 'The outer third has a rich blood supply. The inner two thirds has little, so tears there usually cannot heal.',
      },
      {
        id: 'm34-q2-2',
        prompt: 'What does true locking of the knee mean?',
        options: ['The knee cracks but moves freely', 'The thigh is tired after a run', 'The skin feels tight', 'Something is stopping the knee moving through its full range'],
        answer: 3,
        explanation: 'A torn meniscus flap or a loose body can jam in the joint and block movement. Cracking without pain or blocking is a different thing.',
      },
      {
        id: 'm34-q2-3',
        prompt: 'What does the NHS advise about massage for a fresh meniscus tear?',
        options: ['Do not massage the knee', 'Massage the joint line firmly', 'Use heat and massage together', 'Massage only at night'],
        answer: 0,
        explanation: 'NHS self-care advice says not to massage the knee, along with avoiding heat and alcohol at first.',
      },
      {
        id: 'm34-q2-4',
        prompt: 'A client’s knee is stuck half bent. What do you do?',
        options: ['Push it straight quickly', 'Use deep friction on the kneecap', 'Support it as it is and refer for urgent medical help', 'Ask them to jump on it'],
        answer: 2,
        explanation: 'Forcing a locked knee can cause more damage. Not being able to bend or straighten the leg is a reason for an urgent appointment or NHS 111.',
      },
    ],
  },
  {
    id: 'm34-l3-kneecap',
    module: 34,
    code: '34.3',
    title: 'The front of the knee: cartilage, tendon, bursa and wasting',
    minutes: 20,
    reviewed: true,
    sources: [PFP, QREV, QSTUDY, JUMP, PREPAT, AMI],
    sections: [
      {
        id: 'm34-l3-chondro',
        heading: 'Chondromalacia patellae and the Q angle',
        paragraphs: [
          '**Chondromalacia patellae** is softening and breakdown of the cartilage under the kneecap. Cartilage has no nerves, so it cannot hurt by itself. The pain comes from the lining of the joint and the bone underneath. People often have dull pain at the front with stairs, squats and long sitting.',
          'The **Q angle** is the angle between a line from the front of the hip bone (the ASIS) to the middle of the kneecap, and a line from the bump below the knee (the tibial tuberosity) through the middle of the kneecap. The average is about 14 degrees in men and 17 in women. Your course teaches that a wider angle pulls the kneecap outwards.',
          'Know that for your exam, but do not blame the angle. Research has not found that it reliably predicts knee pain, and it is measured in many different ways.',
        ],
        picture: 'A train on a track with rust under the wheels. The grinding you hear is not the metal hurting, it is the passengers complaining.',
        memoryAid: { title: 'Q for quads', text: 'The Q angle is the line of pull of the quadriceps.' },
        onTheCouch: 'Work the quadriceps, lateral thigh and hip, then point the client towards strengthening for the thigh and hip. Avoid pressing the kneecap down into the groove.',
        simpler: 'The cartilage under the kneecap can go soft. It hurts on stairs and after sitting. The Q angle is worth knowing for the exam, but it does not explain most knee pain.',
      },
      {
        id: 'm34-l3-tendon',
        heading: 'Patellar tendinopathy: jumper’s knee',
        paragraphs: [
          'The patellar tendon joins the kneecap to the shin. **Patellar tendinopathy**, or jumper’s knee, is pain in that tendon with load, usually right at the bottom tip of the kneecap. As many as 45 per cent of elite jumping athletes, such as basketball and volleyball players, have it.',
          'Loading exercise is the main treatment. In a trial, people did best with a programme that built up in stages: still holds first, then slow movements, then jumping, then sport. Pain was kept at a level they could accept.',
        ],
        picture: 'A bungee cord that has been used for too many jumps. It needs training back up, not lying in a drawer.',
        memoryAid: { title: 'Hold, move, jump, play', text: 'The four stages, in order.' },
        onTheCouch: 'Massage to the quadriceps can make loading more comfortable, but it does not replace it. Ask where one finger points. The lower tip of the kneecap suggests tendon. A wide hand over the whole front suggests kneecap joint pain.',
        simpler: 'Jumper’s knee is a sore tendon just below the kneecap. It gets better by slowly loading it more, in steps.',
      },
      {
        id: 'm34-l3-bursa',
        heading: 'Prepatellar bursitis: housemaid’s knee',
        paragraphs: [
          'A bursa sits between the kneecap and the skin. Lots of kneeling, or a knock, can make it swell. This is **prepatellar bursitis**. Plumbers, roofers, carpet layers and gardeners get it often.',
          'You see swelling on the front of the kneecap that is tender and may be warm. If there was a cut or bite, and there is redness, fever or chills, it may be infected and needs urgent care.',
        ],
        picture: 'A jelly on top of the kneecap that wobbles when you poke it. Do not poke it.',
        memoryAid: { title: 'Kneelers’ knee', text: 'Ask what they do for a living.' },
        onTheCouch: 'Leave the swelling alone and do not kneel the client. Work the quadriceps and suggest knee pads and a break from kneeling.',
        simpler: 'Kneeling a lot can make a cushion of fluid swell on the kneecap. Do not press it. Hot, red or feverish means get help.',
      },
      {
        id: 'm34-l3-wasting',
        heading: 'Why the thigh shrinks after a knee injury',
        paragraphs: [
          'After a knee injury, swelling and pain can make the nervous system turn the quadriceps down. The muscle is healthy, but the message does not get through. This is called **arthrogenic muscle inhibition**. The inner part near the kneecap, vastus medialis, often looks flatter first.',
          'The hamstrings can tighten at the same time, so the knee will not straighten fully. The answer is to switch the quadriceps back on early with simple exercises, such as gently tightening the thigh and feeling the kneecap slide up.',
        ],
        picture: 'A dimmer switch. The bulb works, but someone has turned the light down.',
        memoryAid: { title: 'The switch, not the bulb', text: 'The muscle is fine. The signal is dimmed.' },
        onTheCouch: 'Compare both thighs by eye, and with a tape measure at the same height on each side. Ask the client to tighten the thigh. If the muscle barely moves, that is a job for a physiotherapist.',
        simpler: 'After a knee injury the brain turns down the thigh muscle. It gets smaller and weaker. Early gentle thigh squeezes help switch it back on.',
      },
    ],
    questions: [
      {
        id: 'm34-q3-1',
        prompt: 'Why can damaged cartilage under the kneecap not hurt by itself?',
        options: ['It has no cells', 'It has no nerves', 'It is made of bone', 'It is too thick'],
        answer: 1,
        explanation: 'Articular cartilage has no nerves. The pain comes from the irritated joint lining and the bone beneath.',
      },
      {
        id: 'm34-q3-2',
        prompt: 'What does research say about the Q angle?',
        options: ['A wide angle always causes pain', 'It can only be measured with a scan', 'It measures the ankle', 'It does not reliably predict knee pain'],
        answer: 3,
        explanation: 'Studies have not supported a wide Q angle as a dependable cause of kneecap pain. Learn the definition, but treat it as one small clue.',
      },
      {
        id: 'm34-q3-3',
        prompt: 'Where does patellar tendinopathy usually hurt?',
        options: ['At the lower tip of the kneecap, with load', 'Behind the knee, at rest', 'Along the shin at night', 'On the outer hip'],
        answer: 0,
        explanation: 'It is load-related pain in the patellar tendon, usually where the tendon joins the lower tip of the kneecap.',
      },
      {
        id: 'm34-q3-4',
        prompt: 'What causes much of the early quadriceps wasting after a knee injury?',
        options: ['The muscle tearing away from the bone', 'Too much protein', 'The nervous system turning the muscle down', 'The kneecap growing larger'],
        answer: 2,
        explanation: 'This is arthrogenic muscle inhibition. The muscle is not getting its full signal, so it weakens and shrinks.',
      },
    ],
  },
  {
    id: 'm34-l4-calf',
    module: 34,
    code: '34.4',
    title: 'Calf pain: strain, clot or compartment?',
    minutes: 20,
    reviewed: true,
    sources: [CALF, DVT, COMP, OICOMP],
    sections: [
      {
        id: 'm34-l4-strain',
        heading: 'Calf strains',
        paragraphs: [
          'Two muscles make up most of the calf. **Gastrocnemius** crosses the knee and the ankle, and **soleus** lies underneath and crosses only the ankle.',
          'A gastrocnemius strain is usually sudden: a sprinter or tennis player pushes off with a straight knee and feels immediate pain, often in the inner side of the calf. A soleus strain is quieter. It builds up as tightness and is often felt lower or to the outer side.',
          'To tell them apart, change the knee. A straight knee loads gastrocnemius. A bent knee takes it off stretch and loads soleus. The Thompson test, in the special tests module, checks that the Achilles tendon is whole.',
        ],
        picture: 'Gastrocnemius shouts. Soleus grumbles.',
        memoryAid: { title: 'Straight for gastroc, bent for soleus', text: 'Test and stretch each one with the knee in its own position.' },
        onTheCouch: 'No massage in the first few days. When it is healing, start light and away from the tear, and work closer as comfort allows. But first rule out the next section, every single time.',
        simpler: 'The big calf muscle tears suddenly. The deep one gets sore slowly. A straight knee tests the big one, and a bent knee tests the deep one.',
      },
      {
        id: 'm34-l4-three',
        heading: 'Strain, DVT or compartment syndrome',
        paragraphs: [
          'A **DVT** is a blood clot in a deep vein, usually in the leg. It causes throbbing pain and swelling in one leg, skin that is red, blue or darker than usual, and swollen veins. Colour change can be harder to see on brown or black skin. Never massage a possible DVT, because a clot can travel to the lungs.',
          'Someone with DVT signs needs an urgent GP appointment or NHS 111. If they are also breathless or have chest pain, call 999.',
          '**Acute compartment syndrome** is severe pain after an injury, worse with stretch, in a tight, swollen muscle. It is a 999 emergency. The **chronic** kind comes on at a similar point in each run and goes away with rest. That needs a GP.',
          'Ask four questions. Was there one clear moment of injury? Is one leg swollen? Has there been a long journey, surgery, bed rest, pregnancy, hormone treatment or cancer? Does it only hurt with exercise?',
        ],
        picture: 'Three people limping into your clinic. One heard a pop, one got off a long flight, and one is fine until the third kilometre.',
        memoryAid: { title: 'Pop, plane, pace', text: 'A pop suggests strain, a plane suggests a clot, and pain at a certain pace or distance suggests compartment.' },
        onTheCouch: 'If you are not sure, do not massage. Say: “I would like a doctor to check this before I treat it.” Write down what you saw and what you advised.',
        simpler: 'Calf pain is not always a pulled muscle. A swollen, sore, discoloured leg may be a clot. Never massage it. Get help.',
      },
    ],
    questions: [
      {
        id: 'm34-q4-1',
        prompt: 'Which knee position puts more load on the soleus?',
        options: ['Fully straight', 'Bent', 'Locked back', 'It makes no difference'],
        answer: 1,
        explanation: 'Bending the knee takes gastrocnemius off stretch, so soleus does more of the work.',
      },
      {
        id: 'm34-q4-2',
        prompt: 'A client has throbbing pain and swelling in one calf after a long flight. What do you do?',
        options: ['Massage towards the heart', 'Stretch the calf strongly', 'Book them in for tomorrow', 'Do not massage, and tell them to get urgent medical advice'],
        answer: 3,
        explanation: 'These are signs of a possible DVT. A clot can travel to the lungs, so it needs an urgent GP appointment or NHS 111, and 999 if breathless or with chest pain.',
      },
      {
        id: 'm34-q4-3',
        prompt: 'A runner’s shin tightens at the same distance every run and eases with rest. What is this most like?',
        options: ['Chronic exertional compartment syndrome', 'Acute compartment syndrome', 'A new DVT', 'A fresh calf tear'],
        answer: 0,
        explanation: 'Pain that builds with exercise and goes away with rest fits the chronic type. A GP can arrange tests.',
      },
      {
        id: 'm34-q4-4',
        prompt: 'Which story fits a gastrocnemius strain best?',
        options: ['Tightness that builds up over several weeks', 'Pain only when sitting', 'Sudden pain on pushing off with a straight knee', 'Tingling in both feet'],
        answer: 2,
        explanation: 'Gastrocnemius strains are usually sudden and happen when the knee is straight and the ankle is bent up. A slow build is more typical of soleus.',
      },
    ],
  },
  {
    id: 'm34-l5-toes',
    module: 34,
    code: '34.5',
    title: 'Big toes and toenails',
    minutes: 15,
    reviewed: true,
    sources: [HALLUX, INGROWN, NAIL, MELAN],
    sections: [
      {
        id: 'm34-l5-hallux',
        heading: 'Hallux rigidus: the stiff big toe',
        paragraphs: [
          '**Hallux** is the big toe and **rigidus** means stiff. **Hallux rigidus** is arthritis at the base of the big toe. It is the most common arthritis in the foot and usually starts between 30 and 60 years old.',
          'Cartilage wears and a bony lump can grow on top of the joint, so the toe cannot bend up. Pushing off hurts, and many people roll onto the outer edge of the foot to avoid it. That changes the whole walk, so knees and hips can complain too.',
          'Shoes with a roomy toe area and a stiff or rocker sole help. High heels are not recommended.',
        ],
        picture: 'A door with a pebble under it. It opens so far and then stops dead.',
        memoryAid: { title: 'Rigid at push-off', text: 'The last bit of every step needs that toe.' },
        onTheCouch: 'Watch the client walk. If they avoid the big toe, gently see how far it bends and compare sides. Work the calf and the sole, do not force the toe, and suggest a podiatrist.',
        simpler: 'The big toe joint wears and goes stiff. Walking hurts when you push off. Roomy, stiff-soled shoes help.',
      },
      {
        id: 'm34-l5-nails',
        heading: 'Ingrown and bruised toenails',
        paragraphs: [
          'An **ingrown toenail** grows into the skin of the toe, usually the big toe. It is red, sore and swollen. Prevention is simple: cut nails straight across, not too short, and wear shoes that fit. Pus or feeling hot and shivery means infection and a GP. Anyone with diabetes should see a GP even for a mild one, because foot problems can be more serious for them.',
          'A **bruised nail** is blood trapped under the nail, called a **subungual haematoma**. It comes from a knock or from shoes that rub or are too tight, as many runners know. It can throb and look maroon, blue or black. Small ones often need no treatment. Large, very painful ones may need draining by a professional.',
          'A dark area under a nail that was not caused by an injury should be seen by a GP, because it can be a sign of skin cancer.',
        ],
        picture: 'A black toenail after a downhill half marathon, worn like a medal.',
        memoryAid: { title: 'Straight across, room to spare', text: 'Cut straight and leave space in front of the toes.' },
        onTheCouch: 'Always look at the feet before you massage them. Avoid sore or infected toes, never cut or treat nails, and wash your hands. Suggest a podiatrist or pharmacist.',
        simpler: 'Ingrown nails dig into the skin. Bruised nails have blood underneath. Do not treat either yourself. Send infection, or any nail problem with diabetes, to a GP.',
      },
    ],
    questions: [
      {
        id: 'm34-q5-1',
        prompt: 'Which part of walking is hardest with hallux rigidus?',
        options: ['Swinging the leg forwards', 'Pushing off from the toes', 'Standing still', 'Landing on the heel'],
        answer: 1,
        explanation: 'The big toe needs to bend up at push-off, and in hallux rigidus it cannot.',
      },
      {
        id: 'm34-q5-2',
        prompt: 'What is the best way to cut toenails to prevent ingrowing?',
        options: ['In a deep curve', 'As short as possible', 'Only at the corners', 'Straight across and not too short'],
        answer: 3,
        explanation: 'Cutting straight across and leaving a little length stops the edges digging into the skin.',
      },
      {
        id: 'm34-q5-3',
        prompt: 'What is a subungual haematoma?',
        options: ['Blood trapped under the nail', 'A bump on the top of the foot', 'An infection between the toes', 'A torn calf muscle'],
        answer: 0,
        explanation: 'Subungual means under the nail. It follows a knock or repeated rubbing from tight shoes.',
      },
      {
        id: 'm34-q5-4',
        prompt: 'A client with diabetes has a slightly sore ingrown toenail. What should you suggest?',
        options: ['Dig the corner out at home', 'Ignore it unless it bleeds', 'See a GP, even if it seems mild', 'Have a deep foot massage'],
        answer: 2,
        explanation: 'Foot problems can be more serious with diabetes, so the NHS advises seeing a GP.',
      },
    ],
  },
];
