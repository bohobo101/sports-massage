import type { Lesson } from './types';

/**
 * Module 4: Muscles. Written 9 Dec 2026 in the teacher voice, from B3x's original course chats,
 * including the four deep dives (connective tissue, sliding filaments, fibre types, contraction types).
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 * Memory aids are tied to the topic (B3x's rule, 9 Dec 2026).
 */
const OVERVIEW = { title: 'OpenStax Anatomy and Physiology, 10.1 Overview of Muscle Tissues', url: 'https://openstax.org/books/anatomy-and-physiology/pages/10-1-overview-of-muscle-tissues' };
const SKELETAL = { title: 'OpenStax Anatomy and Physiology, 10.2 Skeletal Muscle', url: 'https://openstax.org/books/anatomy-and-physiology/pages/10-2-skeletal-muscle' };
const CONTRACTION = { title: 'OpenStax Anatomy and Physiology, 10.3 Muscle Fiber Contraction and Relaxation', url: 'https://openstax.org/books/anatomy-and-physiology/pages/10-3-muscle-fiber-contraction-and-relaxation' };
const TENSION = { title: 'OpenStax Anatomy and Physiology, 10.4 Nervous System Control of Muscle Tension', url: 'https://openstax.org/books/anatomy-and-physiology/pages/10-4-nervous-system-control-of-muscle-tension' };
const FIBRES = { title: 'OpenStax Anatomy and Physiology, 10.5 Types of Muscle Fibers', url: 'https://openstax.org/books/anatomy-and-physiology/pages/10-5-types-of-muscle-fibers' };
const ROLES = { title: 'OpenStax Anatomy and Physiology, 11.1 Interactions of Skeletal Muscles, Their Fascicle Arrangement, and Their Lever Systems', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-1-interactions-of-skeletal-muscles-their-fascicle-arrangement-and-their-lever-systems' };
const TRIGGER = { title: 'Physiopedia: Trigger Points', url: 'https://www.physio-pedia.com/Trigger_Points' };
const COMPRESSION = { title: 'Ischemic compression after trigger point injection affect the treatment of myofascial trigger points (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/24020035/' };

export const MODULE_4_LESSONS: Lesson[] = [
  {
    id: 'm4-l1-types-structure',
    module: 4,
    code: '4.1',
    title: 'Three muscle types and how a muscle is built',
    minutes: 20,
    reviewed: true,
    sources: [OVERVIEW, SKELETAL],
    sections: [
      {
        id: 'm4-l1-three-types',
        heading: 'Three kinds of muscle',
        paragraphs: [
          'Your body has three kinds of muscle tissue.',
          '**Skeletal muscle** pulls on bones to move you. It is **striated** (striped under a microscope) and it only contracts when a nerve tells it to, which is why you can move it at will.',
          '**Cardiac muscle** is found only in the heart. It is striated too, and its cells are linked so the whole heart contracts as one.',
          '**Smooth muscle** lines the walls of blood vessels, the gut and other organs. It has no stripes, and it works without you thinking about it.',
        ],
        picture: 'Three workers in different uniforms: a removal man in a striped shirt lifting boxes (skeletal), a drummer in a striped shirt keeping the beat (cardiac), and a plumber in a plain overall squeezing pipes (smooth).',
        memoryAid: { title: 'Bones, beat, bowels', text: 'Skeletal moves the bones. Cardiac keeps the beat. Smooth squeezes the bowels and blood vessels. Only skeletal answers when you call.' },
        onTheCouch: 'Sports massage works on skeletal muscle. When a client says their muscle feels tight, you’re feeling skeletal muscle and its wrappings, not smooth or cardiac muscle.',
        simpler: 'Skeletal muscle moves bones and is under your control. Cardiac muscle is the heart. Smooth muscle is in organs and blood vessels and works on its own.',
      },
      {
        id: 'm4-l1-hierarchy',
        heading: 'From whole muscle to the tiniest unit',
        paragraphs: [
          'A skeletal muscle is built like a set of nested bundles.',
          'The whole **muscle** is made of bundles called **fascicles**. Each fascicle is a bundle of muscle **fibres** (each fibre is one long muscle cell).',
          'Inside each fibre run long strands called **myofibrils**. Each myofibril is a chain of tiny repeating units called **sarcomeres**.',
          'The sarcomere is the unit that actually contracts. Everything bigger is just lots of sarcomeres working together.',
        ],
        picture: 'A string of sausages in a packet. Open the packet (muscle) and you find strings of links (fascicles). Each link (fibre) is stuffed with long strands (myofibrils), and each strand is made of tiny beads in a row (sarcomeres).',
        memoryAid: { title: 'Unpick a rope', text: 'Picture a thick ship’s rope and pull it apart. The whole rope is the muscle. It splits into bundles (fascicles). Each bundle splits into single strands (fibres, one muscle cell each). Each strand is packed with threads (myofibrils). Each thread is a chain of tiny links (sarcomeres). Rope, bundle, strand, thread, link: biggest to smallest.' },
        onTheCouch: 'Fibres are far too small to feel one by one. What your hands follow is the grain of the fascicles, so stroke along the line the muscle runs.',
        simpler: 'Muscle is made of fascicles, fascicles of fibres, fibres of myofibrils, and myofibrils of sarcomeres. The sarcomere is what contracts.',
      },
      {
        id: 'm4-l1-wrappings',
        heading: 'Three layers of wrapping',
        paragraphs: [
          'Each level of the bundle has its own wrapping of connective tissue.',
          '**Endomysium** wraps each single muscle fibre. **Perimysium** wraps each fascicle. **Epimysium** wraps the whole muscle.',
          'At the end of the muscle, the collagen in all three layers weaves into the tendon, and the tendon fuses with the periosteum on the bone. That’s how a contraction pulls the bone.',
          'These wrappings are continuous with the body’s wider network of fascia, which you’ll meet properly in Module 10.',
        ],
        picture: 'Russian dolls made of cling film. Each sausage (fibre) is cling-filmed, each bundle is bagged, and the whole lot is boxed.',
        memoryAid: { title: 'Endo in, peri around, epi on top', text: 'Endo means inside (an endoscope goes inside you). Peri means around (a perimeter goes around). Epi means on top (the epidermis is the top layer of skin).' },
        onTheCouch: 'Much of what your hands feel as tightness is these wrappings and the fascia around them, not just the contracting fibres inside.',
        simpler: 'Endomysium wraps a fibre, perimysium wraps a bundle, epimysium wraps the whole muscle. All three join the tendon, which joins the bone.',
      },
    ],
    questions: [
      {
        id: 'm4-q1-1',
        prompt: 'Which muscle type is striated and moves at will?',
        options: ['Smooth', 'Cardiac', 'Skeletal', 'All three'],
        answer: 2,
        explanation: 'Skeletal muscle is striated and contracts when you choose. Cardiac is striated too, which makes it tempting, but it beats without you deciding. Smooth muscle has no stripes.',
      },
      {
        id: 'm4-q1-2',
        prompt: 'Smallest to largest, which order is right?',
        options: ['Sarcomere, myofibril, fibre, fascicle, muscle', 'Fibre, sarcomere, fascicle, myofibril, muscle', 'Myofibril, sarcomere, fascicle, fibre, muscle', 'Fascicle, fibre, myofibril, sarcomere, muscle'],
        answer: 0,
        explanation: 'Unpick the rope and read it backwards: link (sarcomere), thread (myofibril), strand (fibre), bundle (fascicle), rope (muscle). The others muddle the order, often by putting the fascicle (a bundle of fibres) below the fibre.',
      },
      {
        id: 'm4-q1-3',
        prompt: 'Which layer wraps a whole muscle?',
        options: ['Endomysium', 'Perimysium', 'Epimysium', 'Periosteum'],
        answer: 2,
        explanation: 'Epi means on top, so the epimysium is the outer wrap of the whole muscle. Endomysium is inside, around one fibre. Perimysium goes around a fascicle. Periosteum wraps bone, not muscle.',
      },
      {
        id: 'm4-q1-4',
        prompt: 'What is the unit that actually contracts?',
        options: ['Fascicle', 'Sarcomere', 'Tendon', 'Epimysium'],
        answer: 1,
        explanation: 'The sarcomere is the contracting unit. A fascicle is a bundle of many fibres, a tendon attaches muscle to bone, and the epimysium is a wrapping.',
      },
    ],
  },
  {
    id: 'm4-l2-attachments-roles',
    module: 4,
    code: '4.2',
    title: 'Origin, insertion and team roles',
    minutes: 15,
    reviewed: true,
    sources: [ROLES, OVERVIEW],
    sections: [
      {
        id: 'm4-l2-origin-insertion',
        heading: 'Which end moves',
        paragraphs: [
          'A muscle attaches to bone at both ends, usually across a joint.',
          'The **origin** is the end fixed to the bone that stays steady. The **insertion** is the end attached to the bone that moves.',
          'When the muscle contracts, it pulls the insertion towards the origin. Muscles can pull on their attachments, but they can’t push.',
          'Biceps is the classic example. It flexes the elbow by pulling the forearm up towards the shoulder.',
        ],
        picture: 'A dog on a lead tied to a lamp post. The lamp post (origin) stays put. The dog (insertion) gets reeled in.',
        memoryAid: { title: 'Origin stays, insertion travels', text: 'The origin is where the muscle starts and stays. The insertion is the end that gets pulled in.' },
        onTheCouch: 'Knowing the two attachment points tells you where a muscle runs, so you can follow it with your hands and know which movement will stretch it.',
        simpler: 'The origin is the steady end. The insertion is the end that moves. A muscle pulls the insertion towards the origin. Muscles only pull.',
      },
      {
        id: 'm4-l2-roles',
        heading: 'Every movement is a team effort',
        paragraphs: [
          'The **agonist** (or prime mover) is the main muscle doing a movement. Lifting a cup, it’s biceps.',
          'The **antagonist** has the opposite action. Triceps straightens the elbow, so in a biceps curl it’s the antagonist: it lets go to allow the movement and helps control it.',
          'A **synergist** helps the agonist. Brachialis helps biceps bend the elbow.',
          'A **fixator** is a synergist that holds the bone at the agonist’s origin steady, so the agonist has a firm base to pull from.',
        ],
        picture: 'A crane on a lorry. The arm of the crane lifts (agonist), a helper winch adds power (synergist), a cable on the far side pays out slowly (antagonist), and the legs that fold down onto the road stop the lorry tipping (fixator).',
        memoryAid: { title: 'Feel it in your own arm', text: 'Lift a mug to your mouth and feel what happens. Biceps bulges and does the lift: agonist. Brachialis, underneath, helps: synergist. Triceps at the back goes soft and lets it happen: antagonist. The muscles round your shoulder blade hold it still so biceps has something firm to pull from: fixators.' },
        onTheCouch: 'When a movement is painful, think about the whole crew. The agonist is the obvious suspect, but the synergists and the antagonist are worth checking too.',
        simpler: 'Agonist does the main work. Antagonist does the opposite and lets go. Synergist helps. Fixator holds the base steady.',
      },
    ],
    questions: [
      {
        id: 'm4-q2-1',
        prompt: 'During a biceps curl, what role is triceps playing?',
        options: ['Agonist', 'Antagonist', 'Synergist', 'Fixator'],
        answer: 1,
        explanation: 'Triceps has the opposite action (it straightens the elbow), so it’s the antagonist and lets go to allow the curl. Biceps is the agonist, brachialis is a synergist, and a fixator steadies the base.',
      },
      {
        id: 'm4-q2-2',
        prompt: 'Which attachment usually moves when a muscle contracts?',
        options: ['Origin', 'Insertion', 'Both equally', 'Neither'],
        answer: 1,
        explanation: 'The insertion travels and the origin stays. “Both equally” is tempting because a muscle pulls on both ends, but one bone is held steady, so it’s the insertion end that moves.',
      },
      {
        id: 'm4-q2-3',
        prompt: 'A muscle that holds the bone at the agonist’s origin steady is called what?',
        options: ['Antagonist', 'Fixator', 'Insertion', 'Prime mover'],
        answer: 1,
        explanation: 'A fixator plants the feet, like the legs on a crane lorry. The antagonist opposes the movement, the insertion is an attachment not a role, and the prime mover is the agonist itself.',
      },
    ],
  },
  {
    id: 'm4-l3-sliding-filaments',
    module: 4,
    code: '4.3',
    title: 'How a muscle contracts, and what a knot might be',
    minutes: 20,
    reviewed: true,
    sources: [SKELETAL, CONTRACTION, TRIGGER, COMPRESSION],
    sections: [
      {
        id: 'm4-l3-cast',
        heading: 'The cast inside a sarcomere',
        paragraphs: [
          'Each sarcomere runs from one end wall, a **Z-disc**, to the next.',
          'Thin filaments of **actin** are anchored to the Z-discs and point towards the middle. Thick filaments of **myosin** sit in the middle and point out towards the Z-discs.',
          'Myosin is covered in little heads that can grab the actin.',
          'Nearby, a network called the **sarcoplasmic reticulum** stores calcium, ready to release it when the muscle is told to contract.',
        ],
        picture: 'A rowing boat. The myosin heads are the oars, and the actin is the water they pull against.',
        memoryAid: { title: 'Thin actin, thick myosin', text: 'Actin ends in “tin”: thin as tin foil. Myosin is Mighty and thick, with the heads that do the pulling.' },
        onTheCouch: 'You’ll never feel a sarcomere, but this picture explains the next section, and it’s the basis of the leading idea about muscle knots at the end of this lesson.',
        simpler: 'A sarcomere has thin actin filaments fixed to its end walls (Z-discs) and thick myosin filaments in the middle. Calcium is stored nearby.',
      },
      {
        id: 'm4-l3-sequence',
        heading: 'Grab, pull, let go, repeat',
        paragraphs: [
          'A nerve releases a chemical called **acetylcholine** where it meets the muscle. That sets off a signal that releases calcium from the sarcoplasmic reticulum.',
          'Calcium binds to a protein called **troponin**, which shifts a blocker called **tropomyosin** off the actin. Now the myosin heads can grab on, forming a **cross-bridge**.',
          'In the **power stroke**, each head pivots and pulls the actin towards the middle. Then a fresh molecule of **ATP** (the cell’s fuel) lets the head let go and reset, ready to grab again.',
          'The filaments don’t shrink: they slide past each other, pulling the Z-discs closer. This is the **sliding filament** model. When the nerve stops, calcium is pumped back and the muscle relaxes.',
          'Without ATP, the heads can’t let go. That’s why muscles stiffen after death (rigor mortis).',
        ],
        picture: 'Calcium is the key to the boathouse. It unlocks the gate (tropomyosin), the rowers dip their oars and pull, and every stroke needs a fresh sip of energy drink (ATP) to lift the oar out again.',
        memoryAid: { title: 'Calcium unlocks, ATP lets go', text: 'Calcium is the key that unlocks the actin. ATP is what lets the oar out of the water. No ATP, oars stuck: rigor mortis.' },
        onTheCouch: 'Remember that a muscle needs ATP to let go, not just to pull. That one fact is behind the energy-crisis idea about knots, coming up next.',
        simpler: 'A nerve signal releases calcium. Calcium uncovers the actin. Myosin grabs, pulls and lets go using ATP. The filaments slide and the muscle shortens.',
      },
      {
        id: 'm4-l3-knots',
        heading: 'What is a muscle knot?',
        paragraphs: [
          'A “knot” is usually what therapists call a **trigger point**: a very sensitive spot within a **taut band** of muscle. Pressing it hurts, and it can send pain somewhere else, called **referred pain**.',
          'You may feel a small nodule. Causes include overload, injury, stress, lack of exercise and poor posture.',
          'One leading idea is an energy crisis: a patch of sarcomeres stays contracted, squeezes its own small blood vessels and runs short of fuel, so it can’t let go. This is still debated, so be wary of anyone who claims certainty.',
          'Massage is one of the treatments used. Sustained pressure on the spot, often called **ischaemic compression**, has been studied with holds of about 30 to 90 seconds. The evidence on the best length is mixed: one small study favoured 90 seconds over 30, while another found no difference between 30 and 60 seconds.',
        ],
        picture: 'A small group of rowers who have run out of energy drink and are stuck with their oars jammed in the water, while the rest of the crew rows on.',
        memoryAid: { title: 'Stuck oars, steady pressure', text: 'A knot may be a patch of stuck oars that’s run out of fuel. Steady pressure, not pummelling, is the classic way to ask it to let go.' },
        onTheCouch: 'Ask the client to rate the pressure and stay at a level they can relax into. If pressing one spot sends pain elsewhere, note where: that referral pattern is useful information.',
        simpler: 'A muscle knot is usually a trigger point: a tender spot in a tight band that can refer pain elsewhere. One theory is a local energy shortage. Steady pressure is a common treatment.',
      },
    ],
    questions: [
      {
        id: 'm4-q3-1',
        prompt: 'What does calcium do to start a contraction?',
        options: ['It detaches myosin from actin', 'It binds troponin so tropomyosin moves off actin', 'It is the fuel for the power stroke', 'It shortens the actin filaments'],
        answer: 1,
        explanation: 'Calcium is the key: it binds troponin, which shifts tropomyosin off the actin so myosin can grab. Detaching myosin is ATP’s job, ATP is also the fuel, and the filaments never shorten, they slide.',
      },
      {
        id: 'm4-q3-2',
        prompt: 'Why do muscles stiffen in rigor mortis?',
        options: ['Too much calcium is pumped away', 'There is no ATP, so myosin heads can’t let go', 'The filaments shrink', 'The nerves keep firing'],
        answer: 1,
        explanation: 'Without ATP, the myosin heads stay locked onto actin. Pumping calcium away causes relaxation, not stiffness. Filaments don’t shrink, and nerves have stopped firing after death.',
      },
      {
        id: 'm4-q3-3',
        prompt: 'In the sliding filament model, what happens to the filaments themselves?',
        options: ['They shorten', 'They slide past each other', 'They dissolve', 'They lengthen'],
        answer: 1,
        explanation: 'The filaments keep their length and slide past each other, pulling the Z-discs closer. It’s tempting to think they shorten because the muscle shortens, but it’s the overlap that changes.',
      },
      {
        id: 'm4-q3-4',
        prompt: 'Pressing a trigger point in the shoulder sends pain up the neck. What is that called?',
        options: ['Referred pain', 'Rigor mortis', 'A cross-bridge', 'Muscle fatigue'],
        answer: 0,
        explanation: 'Pain felt away from the spot being pressed is referred pain, a classic sign of a trigger point. Rigor mortis is stiffness after death, a cross-bridge is myosin gripping actin, and fatigue is tiredness, not pain moving elsewhere.',
      },
    ],
  },
  {
    id: 'm4-l4-fibres-contractions',
    module: 4,
    code: '4.4',
    title: 'Fibre types and contraction types',
    minutes: 20,
    reviewed: true,
    sources: [FIBRES, TENSION],
    sections: [
      {
        id: 'm4-l4-fibre-types',
        heading: 'The tortoise, the all-rounder and the hare',
        paragraphs: [
          'Skeletal muscle fibres come in three main types, sorted by how fast they contract and how they make their fuel.',
          '**Slow oxidative** fibres contract slowly and use oxygen. They have lots of mitochondria, lots of blood vessels and plenty of **myoglobin** (an oxygen store), which makes them dark red. They resist fatigue, so they suit posture and holding joints steady.',
          '**Fast oxidative** fibres contract quickly but still mainly use oxygen. They’re paler, stronger than slow fibres and tire less than fast glycolytic ones. They suit fairly quick efforts that need some stamina. Everyday walking mainly uses slow oxidative fibres.',
          '**Fast glycolytic** fibres contract quickly and burn fuel without oxygen. They’re large, pale, powerful and tire fast, so they suit short, forceful bursts.',
          'Most muscles contain all three, in different mixes depending on the muscle’s main job.',
        ],
        picture: 'A race between a tortoise (slow oxidative), a steady jogger (fast oxidative) and a hare that sprints, then collapses after a minute (fast glycolytic).',
        memoryAid: { title: 'Red runs long, white burns out', text: 'Slow oxidative fibres are red and keep going. Fast glycolytic fibres are white and burn out fast. Fast oxidative sits in between.' },
        onTheCouch: 'Every muscle is a mix, and you can’t tell a client’s fibre mix by looking at them. What you can say is that postural work leans on the slow, tireless fibres.',
        simpler: 'Slow oxidative fibres are red, slow and tireless (posture). Fast oxidative are in between (quick efforts with some stamina). Fast glycolytic are white, powerful and tire quickly (bursts).',
      },
      {
        id: 'm4-l4-contraction-types',
        heading: 'Lifting, lowering and holding',
        paragraphs: [
          'A **concentric** contraction shortens the muscle as it works, like biceps lifting a weight.',
          'An **eccentric** contraction lengthens the muscle while it still works, lowering the load slowly and under control, like biceps letting the same weight down.',
          'Concentric and eccentric together are often called **isotonic** contractions, but strictly isotonic means constant tension, which muscles rarely produce. A curl, where the tension changes as the muscle shortens, is more accurately called **auxotonic**.',
          'An **isometric** contraction makes tension without moving the joint, like pushing against a weight that’s too heavy to shift. Iso means same: the muscle length and joint angle stay the same.',
        ],
        picture: 'One dumbbell, three moments: curling it up (concentric), lowering it slowly (eccentric), and straining against a dumbbell glued to the table (isometric).',
        memoryAid: { title: 'Concentric closes, eccentric extends, isometric stays', text: 'Concentric: the muscle’s ends come closer. Eccentric: they move apart while it works. Isometric: same length, nothing moves.' },
        onTheCouch: 'Ask which part of a movement hurts. Pain on lowering (going downstairs, sitting down slowly) points you towards eccentric work, which helps you plan your questions. It doesn’t make a diagnosis.',
        simpler: 'Concentric: the muscle shortens (lifting). Eccentric: it lengthens under control (lowering). Isometric: it works but nothing moves (holding).',
      },
    ],
    questions: [
      {
        id: 'm4-q4-1',
        prompt: 'Which fibre type is best for holding your posture all day?',
        options: ['Fast glycolytic', 'Slow oxidative', 'Fast oxidative', 'Smooth muscle'],
        answer: 1,
        explanation: 'Slow oxidative fibres are red, fatigue-resistant and suit posture. Fast glycolytic tire quickly, fast oxidative suit quick efforts that need some stamina, and smooth muscle isn’t a skeletal fibre type at all.',
      },
      {
        id: 'm4-q4-2',
        prompt: 'Why are slow oxidative fibres dark red?',
        options: ['They store a lot of myoglobin', 'They are full of glycogen', 'They have no blood supply', 'They are cardiac muscle'],
        answer: 0,
        explanation: 'Myoglobin, the oxygen store, gives them their red colour. Large glycogen stores belong to the pale fast glycolytic fibres, these fibres have a rich blood supply, and they’re skeletal, not cardiac.',
      },
      {
        id: 'm4-q4-3',
        prompt: 'Lowering a heavy box slowly to the floor uses which contraction?',
        options: ['Concentric', 'Eccentric', 'Isometric', 'None: the muscles relax'],
        answer: 1,
        explanation: 'Eccentric extends: the muscles lengthen while working to control the box. Concentric would lift it, isometric would hold it still, and fully relaxed muscles would just drop it.',
      },
      {
        id: 'm4-q4-4',
        prompt: 'Pushing against a wall that won’t move is which contraction?',
        options: ['Concentric', 'Eccentric', 'Isometric', 'Circumduction'],
        answer: 2,
        explanation: 'Isometric: tension without the joint moving. Concentric and eccentric both change the muscle’s length to move a load, and circumduction is a joint movement, not a contraction type.',
      },
    ],
  },
];
