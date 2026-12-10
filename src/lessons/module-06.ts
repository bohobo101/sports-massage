import type { Lesson } from './types';

/**
 * Module 6: Nervous system. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 */
const BASICS = { title: 'OpenStax Anatomy and Physiology, 12.1 Basic Structure and Function of the Nervous System', url: 'https://openstax.org/books/anatomy-and-physiology/pages/12-1-basic-structure-and-function-of-the-nervous-system' };
const TISSUE = { title: 'OpenStax Anatomy and Physiology, 12.2 Nervous Tissue', url: 'https://openstax.org/books/anatomy-and-physiology/pages/12-2-nervous-tissue' };
const PNS = { title: 'OpenStax Anatomy and Physiology, 13.4 The Peripheral Nervous System', url: 'https://openstax.org/books/anatomy-and-physiology/pages/13-4-the-peripheral-nervous-system' };
const SCIATIC = { title: 'Kenhub: Sciatic nerve', url: 'https://www.kenhub.com/en/library/anatomy/the-sciatic-nerve' };
const NHS_SCIATICA = { title: 'NHS: Sciatica', url: 'https://www.nhs.uk/conditions/sciatica/' };
const DERMATOMES = { title: 'Physiopedia: Dermatomes', url: 'https://www.physio-pedia.com/Dermatomes' };
const SENSES = { title: 'OpenStax Anatomy and Physiology, 14.1 Sensory Perception', url: 'https://openstax.org/books/anatomy-and-physiology/pages/14-1-sensory-perception' };
const GATE = { title: 'Cleveland Clinic: Gate control theory of pain', url: 'https://health.clevelandclinic.org/gate-control-theory-of-pain' };
const REFLEX = { title: 'OpenStax Anatomy and Physiology, Chapter 14 introduction (the withdrawal reflex)', url: 'https://openstax.org/books/anatomy-and-physiology/pages/14-introduction' };
const SPINDLES = { title: 'Physiopedia: Muscle spindles', url: 'https://www.physio-pedia.com/Muscle_Spindles' };
const GTO = { title: 'Physiopedia: Golgi tendon organ', url: 'https://www.physio-pedia.com/Golgi_Tendon_Organ' };
const ANS = { title: 'OpenStax Anatomy and Physiology, 15.1 Divisions of the Autonomic Nervous System', url: 'https://openstax.org/books/anatomy-and-physiology/pages/15-1-divisions-of-the-autonomic-nervous-system' };

export const MODULE_6_LESSONS: Lesson[] = [
  {
    id: 'm6-l1-wiring',
    module: 6,
    code: '6.1',
    title: 'The wiring: nerve cells',
    minutes: 15,
    reviewed: true,
    sources: [BASICS, TISSUE],
    sections: [
      {
        id: 'm6-l1-cns-pns',
        heading: 'Head office and the cables',
        paragraphs: [
          'Every muscle you learnt in Module 5 does nothing until a nerve tells it to. So meet the boss. The nervous system has two parts. The **central nervous system** (**CNS**) is the brain and the spinal cord. The **peripheral nervous system** (**PNS**) is everything else: all the nerves branching out to your skin, muscles and organs.',
          'It has three basic jobs. Sensation: noticing what’s going on, inside and out. Integration: making sense of it. Response: doing something about it, such as moving a muscle.',
          'Responses come in two flavours. The **somatic nervous system** runs voluntary responses, the things you choose to do, like lifting a cup. The **autonomic nervous system** runs involuntary ones, like your heartbeat. More on autopilot in Lesson 6.4.',
        ],
        picture: 'Head office (the CNS) sits in a tall tower: the brain on the top floors, the spinal cord as the lift shaft running down the middle. From the lift shaft, phone cables (the PNS) run out to every shop in town: the skin, the muscles, the organs.',
        memoryAid: { title: 'Sense it, sort it, send it', text: 'Sensation, integration, response: sense it, sort it, send it. CNS is Central: brain and cord. PNS is Peripheral: everything else.' },
        onTheCouch: 'Your client feels your hands because the PNS carries that touch up to head office. Every stroke you give is a message, and the nervous system decides what to do with it.',
        simpler: 'The brain and spinal cord are the central nervous system. All the other nerves are the peripheral nervous system. The nervous system notices things, makes sense of them, then responds.',
      },
      {
        id: 'm6-l1-neuron',
        heading: 'The neuron: a tree with a very long tail',
        paragraphs: [
          'A nerve cell is called a **neuron**. It has three main parts. **Dendrites** are short, branching arms that receive messages from other neurons. The **cell body** (also called the soma) holds the nucleus, the cell’s control centre. The **axon** is a long fibre that carries the message away from the cell body to the next cell.',
          'At the end of the axon are the **axon terminals**. Where they meet the next cell is a junction called a **synapse**.',
          'Messages only travel one way: in through the dendrites, across the cell body, and down the axon.',
        ],
        picture: 'A tree pulled up by the roots and laid on its side. The bushy branches are the dendrites, catching gossip. The trunk’s base is the cell body. Then the trunk stretches into a ridiculously long tail (the axon), ending in little roots (the terminals) that whisper the gossip to the next tree.',
        memoryAid: { title: 'D, C, A: Dogs Chase Away', text: 'A message runs through a neuron like a dog chasing a ball: in at the Dendrites, through the Cell body, away down the Axon. Never backwards.' },
        onTheCouch: 'When your client says your pressure feels "nice and firm", that message has travelled dendrite to cell body to axon, neuron after neuron, all the way to the brain, in the blink of an eye.',
        simpler: 'A neuron is a nerve cell. Dendrites receive messages. The cell body holds the nucleus. The axon carries the message on to the next cell, which it meets at a synapse.',
      },
      {
        id: 'm6-l1-myelin',
        heading: 'Myelin: the insulation',
        paragraphs: [
          'Many axons are wrapped in a fatty coat called **myelin**. It works like the plastic coating on an electrical wire: it insulates the axon and helps signals travel along it.',
          'Myelin is made by helper cells called **glial cells**. In the PNS, a **Schwann cell** wraps around one section of one axon. In the CNS, an **oligodendrocyte** gives myelin to several axon sections at once.',
          'The myelin has small gaps along it, called **nodes of Ranvier**, which matter for how the signal moves.',
        ],
        picture: 'Your phone charger cable, with its plastic coating. Now imagine a tiny Schwann swan wrapping itself round and round one bit of the cable, like a feathery scarf. In the brain, an octopus (the oligodendrocyte) wraps several cables at once with its many arms.',
        memoryAid: { title: 'Swans out, octopus in', text: 'Out in the PNS, each Schwann swan wraps its wing round one cable. Inside the CNS, the oligodendrOctopus wraps its arms round many cables at once.' },
        onTheCouch: 'You won’t feel myelin under your hands, but it’s working every time your hands land. The insulated cables help carry the feeling of your touch from your client’s skin towards their brain.',
        simpler: 'Myelin is a fatty coat around many axons. Like the plastic on a wire, it insulates them and helps signals travel. Schwann cells make it outside the brain and spinal cord; oligodendrocytes make it inside.',
      },
    ],
    questions: [
      {
        id: 'm6-q1-1',
        prompt: 'Which of these is part of the central nervous system?',
        options: ['The sciatic nerve', 'The spinal cord', 'A nerve in the fingertip', 'A nerve in the calf muscle'],
        answer: 1,
        explanation: 'The spinal cord. The CNS is just the brain and spinal cord: head office and the lift shaft. The sciatic nerve and the nerves in the fingertip and calf are all cables running out to the shops, so they belong to the PNS.',
      },
      {
        id: 'm6-q1-2',
        prompt: 'Which part of a neuron receives messages from other neurons?',
        options: ['Axon', 'Axon terminal', 'Dendrites', 'Myelin'],
        answer: 2,
        explanation: 'The dendrites, the bushy branches that catch the gossip. The axon carries the message away, and the axon terminals pass it on at the end. Myelin is not part of the neuron’s message route at all; it is the insulation wrapped around the axon.',
      },
      {
        id: 'm6-q1-3',
        prompt: 'What does myelin do?',
        options: ['Insulates the axon and helps signals travel', 'Stores the cell’s nucleus', 'Receives messages from other cells', 'Makes a muscle contract'],
        answer: 0,
        explanation: 'It insulates the axon and helps signals travel, like the plastic on a cable. The nucleus lives in the cell body, receiving messages is the dendrites’ job, and myelin never moves a muscle itself.',
      },
      {
        id: 'm6-q1-4',
        prompt: 'Lifting a cup is a voluntary action. Which part of the nervous system runs it?',
        options: ['Autonomic nervous system', 'Somatic nervous system', 'Parasympathetic nervous system', 'Sympathetic nervous system'],
        answer: 1,
        explanation: 'The somatic nervous system runs voluntary responses. The autonomic system runs involuntary ones like your heartbeat, and sympathetic and parasympathetic are the two halves of the autonomic system, so they are tempting but wrong for the same reason.',
      },
    ],
  },
  {
    id: 'm6-l2-spinal-nerves',
    module: 6,
    code: '6.2',
    title: 'The spinal cord and spinal nerves',
    minutes: 15,
    reviewed: true,
    sources: [PNS, SCIATIC, NHS_SCIATICA, DERMATOMES],
    sections: [
      {
        id: 'm6-l2-31-pairs',
        heading: '31 pairs of cables',
        paragraphs: [
          'Thirty-one pairs of **spinal nerves** leave the spinal cord, one of each pair on the left and one on the right. Each is named after the level of the cord it comes out of.',
          'There are 8 **cervical** pairs (C1 to C8), 12 **thoracic** (T1 to T12), 5 **lumbar** (L1 to L5), 5 **sacral** (S1 to S5) and 1 **coccygeal** pair.',
          'Spot the sneaky one? You learnt 7 cervical vertebrae in Module 2, but there are 8 cervical nerves. The rest of the numbers match your spine.',
        ],
        picture: 'Your old friends the Cartels are back, transporting large ships of Coke. But in the neck, one extra cable has been smuggled on board: 8 nerves for 7 bones.',
        memoryAid: { title: 'One extra in the neck', text: 'Count the gaps, not the bones. The first neck nerve slips out above C1, between the skull and the atlas. Each one after comes out above its own bone, so you run out of bones at C7 and the eighth nerve exits below it. Neck 8, then 12, 5 and 5 match the spine, and the tail end gets just 1 pair: 31 pairs in all.' },
        onTheCouch: 'When a physio’s letter mentions "L5" or "C6", they mean a spinal level. Knowing the numbering means you can follow their notes and talk to them in their language.',
        simpler: 'There are 31 pairs of spinal nerves: 8 in the neck, 12 in the chest region, 5 in the lower back, 5 in the sacrum and 1 at the tailbone.',
      },
      {
        id: 'm6-l2-roots',
        heading: 'Back door in, front door out',
        paragraphs: [
          'Every spinal nerve is a **mixed nerve**: it carries sensory fibres (messages coming in) and motor fibres (orders going out).',
          'Close to the cord, each nerve splits into two roots. Sensory fibres enter through the back, called the **dorsal root**. Motor fibres leave through the front, called the **ventral root**.',
          'Messages heading in towards the CNS are called **afferent**. Orders heading out to the muscles are called **efferent**.',
        ],
        picture: 'A busy pub. Gossip (sensory news) comes in the back door, the dorsal door, where the bins are. Orders (motor commands) march out the front door, the ventral door, onto the high street.',
        memoryAid: { title: 'SAME DAVE', text: 'SAME: Sensory Afferent, Motor Efferent. DAVE: Dorsal Afferent, Ventral Efferent. Afferent Arrives, Efferent Exits.' },
        onTheCouch: 'Numbness or tingling is a sensory (afferent) problem. Weakness is a motor (efferent) one. When a client describes symptoms, you can already guess which kind of fibre is complaining.',
        simpler: 'Spinal nerves carry both sensory and motor fibres. Sensory messages come into the cord through the back (dorsal) root. Motor orders leave through the front (ventral) root.',
      },
      {
        id: 'm6-l2-sciatic',
        heading: 'The sciatic nerve: the motorway',
        paragraphs: [
          'Nerves from the neck, lower back and sacrum meet and mix in networks called plexuses. The **brachial plexus** (C4 to T1) supplies the arm. The **sacral plexus** (L4, L5 and S1 to S4) gives rise to the star of the show: the **sciatic nerve**.',
          'The sciatic nerve is the largest nerve in the human body. It leaves the pelvis, passes beneath the **piriformis** muscle (a deep muscle of the buttock), and runs down the back of the thigh. Just above the back of the knee it splits into two branches: the tibial nerve and the common fibular nerve.',
          '**Sciatica** is the name for symptoms when this nerve is irritated or compressed. The NHS describes pain, tingling, numbness or weakness, usually in the buttock and the back of one leg, often down to the foot.',
        ],
        picture: 'A six-lane motorway leaving the city through a tunnel under the buttock (the piriformis bridge), heading south down the back of the thigh, then splitting at the junction behind the knee into two A-roads.',
        memoryAid: { title: 'Sciatic, the biggest cable', text: 'Picture a thick rope leaving the lower back, slipping under piriformis in the buttock, running down the back of the thigh and splitting in two just above the back of the knee.' },
        onTheCouch: 'Some signs need emergency care, not massage. The NHS says to go to A&E or call 999 for sciatica on both sides, numbness around the genitals or bottom, or new problems controlling your bladder or bowel. Stop, don’t treat, and send the client straight for help.',
        simpler: 'The sciatic nerve is the body’s biggest nerve. It runs from the lower back, under a buttock muscle and down the back of the thigh, then splits in two near the knee. Sciatica is pain or tingling when this nerve is irritated.',
      },
      {
        id: 'm6-l2-dermatomes',
        heading: 'Dermatomes: the skin map',
        paragraphs: [
          'A **dermatome** is an area of skin supplied by the sensory fibres of a single spinal nerve. Put them all together and you get a map of the body in stripes.',
          'Therapists use this map to ask: does this patch of numbness match one spinal nerve? If it does, the problem may be at that nerve’s root, where it leaves the spine, rather than in the muscle you’re looking at.',
        ],
        picture: 'Your client is wearing a stripy jumper and leggings. Each stripe is plugged into its own socket on the spine. If one stripe goes fuzzy, you know which socket to look at.',
        memoryAid: { title: 'Derma means skin', text: 'Derma means skin (think dermatologist). A dermatome is one nerve’s patch of skin.' },
        onTheCouch: 'A client with numbness in a neat stripe down the leg might not have a "tight muscle" at all. A pattern that follows one dermatome can point to a nerve root problem, which is not yours to diagnose, so refer them to a GP or physio.',
        simpler: 'A dermatome is the patch of skin one spinal nerve feels for. If numbness follows that patch, the problem may be where the nerve leaves the spine.',
      },
    ],
    questions: [
      {
        id: 'm6-q2-1',
        prompt: 'How many pairs of cervical spinal nerves are there?',
        options: ['7', '8', '12', '5'],
        answer: 1,
        explanation: 'Eight. The Cartels smuggle one extra cable into the neck. Seven is the number of cervical vertebrae, which is why it is so tempting. Twelve is thoracic, and five is lumbar or sacral.',
      },
      {
        id: 'm6-q2-2',
        prompt: 'Which root carries sensory messages into the spinal cord?',
        options: ['Ventral root', 'Dorsal root', 'Motor root', 'Sciatic root'],
        answer: 1,
        explanation: 'The dorsal root: gossip comes in the back door (DAVE, Dorsal Afferent). The ventral root is the front door, where motor orders leave. There is no "motor root" or "sciatic root" by those names.',
      },
      {
        id: 'm6-q2-3',
        prompt: 'Where does the sciatic nerve run in the thigh?',
        options: ['Down the front of the thigh', 'Down the inner thigh', 'Down the back of the thigh', 'Down the outside of the shin'],
        answer: 2,
        explanation: 'Down the back of the thigh, after passing under the piriformis. The front of the thigh is quad territory, and the shin is below the knee, after the nerve has already split into its two branches.',
      },
      {
        id: 'm6-q2-4',
        prompt: 'A client with back pain mentions new numbness around their bottom and trouble controlling their bladder. What do you do?',
        options: ['Massage the lower back gently', 'Stretch the hamstrings', 'Book them in again next week', 'Stop and send them for urgent medical help'],
        answer: 3,
        explanation: 'Stop and send them for urgent help. The NHS lists these as reasons to go to A&E or call 999. Gentle massage, stretching or rebooking all delay care for a possible serious spinal problem.',
      },
    ],
  },
  {
    id: 'm6-l3-sensation-pain',
    module: 6,
    code: '6.3',
    title: 'Sensation and pain',
    minutes: 15,
    reviewed: true,
    sources: [SENSES, GATE],
    sections: [
      {
        id: 'm6-l3-receptors',
        heading: 'The body’s spies',
        paragraphs: [
          '**Sensory receptors** are the spies that report back to head office. Each kind listens for something different.',
          '**Mechanoreceptors** pick up physical stimuli such as pressure and vibration. **Thermoreceptors** notice heat and cold. **Chemoreceptors** detect chemicals, which is how you taste and smell. **Nociceptors** detect potentially damaging stimuli, which we feel as pain.',
        ],
        picture: 'A spy agency. Agent Mechano feels every press and buzz. Agent Thermo carries a thermometer. Agent Chemo sniffs everything. Agent Noci is the jumpy one who hits the alarm button whenever something might cause harm.',
        memoryAid: { title: 'Noci says no', text: 'Nociceptors say "no!" to harm. Mechano feels the machine-like push. Thermo feels temperature. Chemo tastes and smells.' },
        onTheCouch: 'Your massage strokes are a party for the mechanoreceptors. Firm pressure, gentle stroking and vibration techniques are all different messages for Agent Mechano.',
        simpler: 'Receptors are sensors. Mechanoreceptors feel pressure and vibration. Thermoreceptors feel temperature. Chemoreceptors detect chemicals. Nociceptors detect things that could cause harm, which we feel as pain.',
      },
      {
        id: 'm6-l3-proprioception',
        heading: 'Proprioception: the sixth sense',
        paragraphs: [
          'Close your eyes and touch your nose. How did your hand find it? **Proprioceptors**.',
          'A proprioceptor is a receptor near a moving part of the body that reports where the tissues are as they move. They’re found in muscles, tendons, joint capsules and ligaments.',
          'Two important ones live in and next to your muscles: **muscle spindles**, which sit in line with the muscle fibres, and **Golgi tendon organs**, which sit in the tendons. You’ll see what they do in Lesson 6.4.',
        ],
        picture: 'Your body has a built-in sat nav. Even in a pitch-black room, it knows exactly where your elbow is, because thousands of tiny proprioceptors keep shouting their position back to base.',
        memoryAid: { title: 'Proprio means one’s own', text: 'Proprio means "one’s own", as in property. Proprioception is knowing where your own body is.' },
        onTheCouch: 'When you move a client’s relaxed limb through a stretch, proprioceptors in the muscles, tendons and joint capsule report every bit of it. They know where that leg is, even with the client’s eyes shut and their face in the head cradle.',
        simpler: 'Proprioceptors are sensors in muscles, tendons, ligaments and joint capsules. They tell the brain where your body parts are and how they are moving, even with your eyes shut.',
      },
      {
        id: 'm6-l3-gate',
        heading: 'Gate control: why rubbing helps',
        paragraphs: [
          'You bang your elbow and, without thinking, you rub it. And it helps. Why?',
          'In 1965, Ronald Melzack and Patrick Wall proposed the **gate control theory** of pain. Large nerve fibres carry touch and pressure. Small nerve fibres carry pain and temperature. Touch and pressure stimulate the large fibres, and that activity helps "close the gate" on pain signals, so less pain gets through.',
        ],
        picture: 'A nightclub with one door. A crowd of loud touch-and-pressure signals (big bouncers) rushes the door and fills the doorway. The small, whiny pain signals behind them can’t squeeze through as easily.',
        memoryAid: { title: 'Rub the bump, close the gate', text: 'Big fibres carry touch, small fibres carry pain. Bang your shin, rub it, and the big touch fibres swing the gate shut on the pain.' },
        onTheCouch: 'Gate control is one reason touch can ease pain. Your hands are, quite literally, sending in the big bouncers.',
        simpler: 'Touch and pressure travel on big nerve fibres; pain travels on small ones. When you rub a sore spot, the touch signals help block some of the pain signals. This idea is called gate control.',
      },
    ],
    questions: [
      {
        id: 'm6-q3-1',
        prompt: 'Which receptor detects potentially damaging stimuli?',
        options: ['Mechanoreceptor', 'Nociceptor', 'Thermoreceptor', 'Proprioceptor'],
        answer: 1,
        explanation: 'The nociceptor: Noci says no. Mechanoreceptors feel pressure and vibration, thermoreceptors feel temperature, and proprioceptors report body position. Any of them can be near harm, but only nociceptors report it as pain.',
      },
      {
        id: 'm6-q3-2',
        prompt: 'Your client closes their eyes and still knows their knee is bent. Which sense is this?',
        options: ['Proprioception', 'Nociception', 'Chemoreception', 'Thermoreception'],
        answer: 0,
        explanation: 'Proprioception, the body’s sat nav. Nociception is about harm, chemoreception is taste and smell, and thermoreception is temperature. None of those tells you where your knee is.',
      },
      {
        id: 'm6-q3-3',
        prompt: 'According to gate control theory, why does rubbing a bumped elbow help?',
        options: ['It warms the skin so nociceptors switch off', 'It drains blood away from the bruise', 'Touch signals on large fibres help close the gate on pain', 'It stretches the muscle so it relaxes'],
        answer: 2,
        explanation: 'Touch on the large fibres helps close the gate on pain signals from the small fibres. Warming, draining blood and stretching sound plausible, but none of them is what the gate control theory describes.',
      },
    ],
  },
  {
    id: 'm6-l4-reflexes-autopilot',
    module: 6,
    code: '6.4',
    title: 'Reflexes and autopilot',
    minutes: 15,
    reviewed: true,
    sources: [REFLEX, SPINDLES, GTO, ANS],
    sections: [
      {
        id: 'm6-l4-reflex-arc',
        heading: 'Reflexes: the spinal cord’s shortcut',
        paragraphs: [
          'Touch a hot pan and your hand is off it before you’ve had time to say a rude word. That’s a **reflex**: an automatic response.',
          'Receptors in the skin sense the heat and early signs of tissue damage. The signal runs to the spinal cord, where it directly activates a motor neuron. That neuron tells the biceps to contract, and your arm pulls away.',
          'This path (receptor, sensory nerve, spinal cord, motor nerve, muscle) is called a **reflex arc**. The spinal cord handles it without waiting for orders from the brain’s top floors.',
        ],
        picture: 'A security guard on the ground floor of head office. He sees smoke and pulls the fire alarm himself. He doesn’t wait for the lift to the boss’s office on the top floor.',
        memoryAid: { title: 'Reflex skips the boss', text: 'Sense, spine, snap back. The reflex arc doesn’t wait for the boss upstairs: it takes the shortcut through the spinal cord.' },
        onTheCouch: 'A client who jerks away when you touch a tender spot isn’t being dramatic: that may be protective reflexes at work. Ease off, and communicate.',
        simpler: 'A reflex is an automatic movement. A signal goes from a sensor to the spinal cord and straight back out to a muscle, without the brain deciding first. Pulling your hand off a hot pan is an example.',
      },
      {
        id: 'm6-l4-spindles-gto',
        heading: 'Spindles and Golgi: the stretch guards',
        paragraphs: [
          'Muscle spindles sense how much a muscle is stretched and how fast. If it’s stretched suddenly, they trigger the **stretch reflex**: the muscle contracts, which helps protect it from being overstretched. They can also inhibit the opposite muscle, the antagonist, so it doesn’t add to the stretch. That’s called **reciprocal inhibition**.',
          'The knee jerk is the famous example. Tap the patellar tendon below the kneecap, the quads are stretched slightly, the spindles fire, and the lower leg kicks.',
          'Golgi tendon organs sit in the tendon, next to where it meets the muscle. They sense tension (force) rather than stretch. When they’re stimulated by a prolonged stretch, they make the stretched muscle relax.',
        ],
        picture: 'Two guards on a bungee rope. Spindle Steve watches the rope: stretch it fast and he yanks it back. Golgi Gail watches the anchor: if the pull lasts long enough, she says "fine, let it go", and the rope relaxes.',
        memoryAid: { title: 'Spindle tightens, Golgi lets go', text: 'Muscle spindles spot stretch and speed and say "tighten". Golgi tendon organs gauge tension and say "let go".' },
        onTheCouch: 'Spindles react to how fast a muscle is stretched, so a sudden, bouncy stretch can make a muscle tighten instead of letting go. Slow, held stretches give Golgi Gail time to help it relax.',
        simpler: 'Muscle spindles sense stretch. A sudden stretch makes the muscle contract to protect itself. Golgi tendon organs sense tension. A long, held stretch makes them relax the muscle.',
      },
      {
        id: 'm6-l4-autonomic',
        heading: 'Autopilot: fight or flight, rest and digest',
        paragraphs: [
          'The autonomic nervous system runs involuntary jobs. It has two main divisions that work in opposite directions.',
          'The **sympathetic** division is linked to the fight-or-flight response. Heart rate goes up, blood flow to skeletal muscles increases, and blood flow to the digestive system decreases, so digestion shuts down.',
          'The **parasympathetic** division is known as "rest and digest". It slows the heart rate and looks after digestion: the stomach, liver, pancreas, gall bladder and small intestine.',
        ],
        picture: 'Sympathetic: a meerkat on full alert, heart pounding, ready to bolt. Parasympathetic: a sloth after Sunday lunch, slow heartbeat, tummy gently gurgling.',
        memoryAid: { title: 'Sympathetic sprints, Para paddles', text: 'Sympathetic: fight or flight, sprint. Parasympathetic: rest and digest, paddle. S for stress, P for peace.' },
        onTheCouch: 'Ever had a client’s tummy gurgle halfway through a treatment? Digestion is a rest-and-digest job, so it’s a cheerful sign that side of the autopilot is on duty. Nothing to apologise for.',
        simpler: 'The autonomic nervous system runs things you don’t control. The sympathetic side gets you ready for action: faster heart, blood to the muscles, digestion paused. The parasympathetic side calms things down: slower heart, digestion back on.',
      },
    ],
    questions: [
      {
        id: 'm6-q4-1',
        prompt: 'In the hot pan reflex, where is the signal processed?',
        options: ['The top floors of the brain', 'The spinal cord', 'The muscle itself', 'The skin'],
        answer: 1,
        explanation: 'The spinal cord, which directly activates the motor neuron: the security guard on the ground floor. Waiting for the brain would be slower. The skin senses the heat and the muscle does the moving, but neither decides.',
      },
      {
        id: 'm6-q4-2',
        prompt: 'Which receptor makes a muscle contract when it is stretched suddenly?',
        options: ['Golgi tendon organ', 'Nociceptor', 'Muscle spindle', 'Thermoreceptor'],
        answer: 2,
        explanation: 'The muscle spindle, Spindle Steve, triggers the stretch reflex. The Golgi tendon organ does the opposite and relaxes the muscle under prolonged tension. Nociceptors and thermoreceptors report harm and temperature, not stretch.',
      },
      {
        id: 'm6-q4-3',
        prompt: 'Which receptor senses tension and helps a muscle relax during a long, held stretch?',
        options: ['Muscle spindle', 'Golgi tendon organ', 'Mechanoreceptor in the skin', 'Chemoreceptor'],
        answer: 1,
        explanation: 'The Golgi tendon organ, Golgi Gail at the anchor. The spindle senses stretch and tightens the muscle. Skin mechanoreceptors feel pressure on the skin, and chemoreceptors detect chemicals.',
      },
      {
        id: 'm6-q4-4',
        prompt: 'Which of these happens during the fight-or-flight response?',
        options: ['Heart rate slows down', 'Digestion speeds up', 'Blood flow to skeletal muscle increases', 'Blood flow to the digestive system increases'],
        answer: 2,
        explanation: 'Blood flow to skeletal muscle increases, ready for the meerkat to bolt. A slower heart and busier digestion are rest-and-digest (parasympathetic) jobs, and blood flow to the gut goes down, not up, in fight or flight.',
      },
    ],
  },
];
