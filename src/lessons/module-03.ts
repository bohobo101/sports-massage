import type { Lesson } from './types';

/**
 * Module 3: Joints. Written 9 Dec 2026 in the teacher voice, from B3x's original course chats.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 * Memory aids are tied to the topic (B3x's rule, 9 Dec 2026).
 */
const CLASSES = { title: 'OpenStax Anatomy and Physiology, 9.1 Classification of Joints', url: 'https://openstax.org/books/anatomy-and-physiology/pages/9-1-classification-of-joints' };
const SYNOVIAL = { title: 'OpenStax Anatomy and Physiology, 9.4 Synovial Joints', url: 'https://openstax.org/books/anatomy-and-physiology/pages/9-4-synovial-joints' };
const CARTILAGE = { title: 'OpenStax Anatomy and Physiology, 4.3 Connective Tissue Supports and Protects', url: 'https://openstax.org/books/anatomy-and-physiology/pages/4-3-connective-tissue-supports-and-protects' };
const TENDON = { title: 'OpenStax Anatomy and Physiology, 10.2 Skeletal Muscle', url: 'https://openstax.org/books/anatomy-and-physiology/pages/10-2-skeletal-muscle' };
const NHS_SPRAINS = { title: 'NHS: Sprains and strains', url: 'https://www.nhs.uk/conditions/sprains-and-strains/' };
const MOVEMENTS = { title: 'OpenStax Anatomy and Physiology, 9.5 Types of Body Movements', url: 'https://openstax.org/books/anatomy-and-physiology/pages/9-5-types-of-body-movements' };

export const MODULE_3_LESSONS: Lesson[] = [
  {
    id: 'm3-l1-joint-types',
    module: 3,
    code: '3.1',
    title: 'Three kinds of joint',
    minutes: 15,
    reviewed: true,
    sources: [CLASSES],
    sections: [
      {
        id: 'm3-l1-what-joins',
        heading: 'What holds the bones together',
        paragraphs: [
          'A joint is any place where two bones meet. We sort joints by what fills the gap between the bones.',
          'In a **fibrous joint**, the bones are tied together by tough fibrous tissue. The sutures between the skull bones are the classic example.',
          'In a **cartilaginous joint**, the bones are joined by cartilage. Examples are the pubic symphysis at the front of the pelvis and the discs between your vertebrae.',
          'In a **synovial joint**, the bones aren’t directly joined at all. They meet inside a capsule filled with fluid. These are the most common joints in the body and they move freely: think knee, hip, shoulder, elbow.',
        ],
        picture: 'Three ways to join two planks of wood: stitch them with strong thread (fibrous), glue a rubber pad between them (cartilaginous), or put them in a sealed bag of oil so they slide (synovial).',
        memoryAid: { title: 'Fibrous fastens, cartilage cushions, synovial swings', text: 'Fibrous joints fasten bones tight. Cartilage joints cushion and give a little. Synovial joints swing freely.' },
        onTheCouch: 'Almost every joint you’ll stretch or move a client through is synovial. Fibrous and cartilaginous joints are there, but you won’t be taking them through a range of motion.',
        simpler: 'Fibrous joints are tied with tough tissue (skull). Cartilaginous joints are joined by cartilage (spinal discs). Synovial joints sit in a fluid-filled capsule and move freely (knee, shoulder).',
      },
      {
        id: 'm3-l1-how-much',
        heading: 'How much each one moves',
        paragraphs: [
          'There’s a second way to sort joints: by how much they move.',
          'A **synarthrosis** is immobile or nearly so, like the skull sutures. Its job is protection.',
          'An **amphiarthrosis** moves a little, like the discs between vertebrae or the pubic symphysis.',
          'A **diarthrosis** moves freely. Every synovial joint is a diarthrosis.',
        ],
        picture: 'A sealed jar lid (stuck), a wobbly table leg (moves a bit) and a swing door (moves freely).',
        memoryAid: { title: 'Sealed, amphibian, dancer', text: 'SYNarthrosis is Sealed shut. AMPHIarthrosis is like an amphibian, a bit of both: it moves a little. DIarthrosis Dances freely. S, A, D runs from least movement to most.' },
        onTheCouch: 'One spinal disc only allows a little movement, but add up all the discs in the spine and it bends a long way. That’s why you treat the spine as a chain, not one joint.',
        simpler: 'Some joints don’t move (skull), some move a little (spinal discs), and some move freely (synovial joints like the knee).',
      },
    ],
    questions: [
      {
        id: 'm3-q1-1',
        prompt: 'The sutures between skull bones are which type of joint?',
        options: ['Synovial', 'Cartilaginous', 'Fibrous', 'Ball and socket'],
        answer: 2,
        explanation: 'Sutures are fibrous joints: tough fibrous tissue fastens the skull bones tight. Synovial joints move freely, which the skull mustn’t, cartilaginous joints use cartilage, and ball and socket is a type of synovial joint.',
      },
      {
        id: 'm3-q1-2',
        prompt: 'What is special about a synovial joint?',
        options: ['The bones are fused', 'The bones meet in a fluid-filled capsule', 'The bones are stitched by fibres', 'It never moves'],
        answer: 1,
        explanation: 'In a synovial joint the bones aren’t directly joined: they meet inside a capsule of fluid, which lets them move freely. Fused or stitched bones describe fibrous joints, and “never moves” is the opposite of synovial.',
      },
      {
        id: 'm3-q1-3',
        prompt: 'An intervertebral disc allows a little movement. Which term fits?',
        options: ['Synarthrosis', 'Amphiarthrosis', 'Diarthrosis', 'Suture'],
        answer: 1,
        explanation: 'Amphiarthrosis moves A little. Synarthrosis is sealed (no movement), diarthrosis dances freely, and a suture is a skull joint.',
      },
    ],
  },
  {
    id: 'm3-l2-cartilage-synovial',
    module: 3,
    code: '3.2',
    title: 'Cartilage and inside a synovial joint',
    minutes: 20,
    reviewed: true,
    sources: [CARTILAGE, SYNOVIAL, TENDON, NHS_SPRAINS],
    sections: [
      {
        id: 'm3-l2-three-cartilages',
        heading: 'Three kinds of cartilage',
        paragraphs: [
          'Cartilage is a firm, bendy connective tissue. Its cells are called **chondrocytes**.',
          '**Hyaline cartilage** is the most common. It’s smooth and glassy, and it covers the ends of bones in moving joints. You also find it in the rib cage and the nose.',
          '**Fibrocartilage** is packed with thick bundles of collagen, so it’s tough. The menisci in the knee and the discs in the spine are fibrocartilage.',
          '**Elastic cartilage** has stretchy fibres, so it springs back into shape. Your outer ear is elastic cartilage.',
          'Cartilage has no blood supply of its own. Nutrients have to seep through it, which is why it heals very slowly.',
        ],
        picture: 'A glass marble on the end of a bone (hyaline), a tough rubber washer between two vertebrae (fibrocartilage), and a floppy ear you can fold and let go (elastic).',
        memoryAid: { title: 'Hyaline holds, fibro fights, elastic in ears', text: 'Hyaline holds the smooth ends of bones. Fibrocartilage fights the force in knees and discs. For elastic, try it now: fold the top of your ear forwards and let go. It springs straight back, because it’s made of elastic cartilage.' },
        onTheCouch: 'A client with a torn knee meniscus may be told it will heal slowly or not fully. Now you know why: fibrocartilage has no blood supply of its own.',
        simpler: 'Hyaline cartilage covers bone ends. Fibrocartilage is tough (knee menisci, spinal discs). Elastic cartilage bends (ear). Cartilage heals slowly because it has no blood supply.',
      },
      {
        id: 'm3-l2-inside',
        heading: 'Inside a synovial joint',
        paragraphs: [
          'Every synovial joint has the same basic kit.',
          'A **joint capsule** of fibrous tissue wraps the joint. Its inner lining, the **synovial membrane**, makes **synovial fluid**, which oils the joint and feeds the cartilage.',
          'The bone ends are capped with smooth hyaline **articular cartilage**.',
          '**Ligaments** are strong bands that tie bone to bone and stop the joint moving too far. **Tendons** are different: they tie muscle to bone.',
          'Many joints also have a **bursa**, a small fluid-filled sac that cuts friction where a tendon, muscle or skin rubs over bone.',
        ],
        picture: 'A sealed oil can (the capsule) with two polished marbles (cartilage-capped bone ends) rolling against each other inside, tied together with luggage straps (ligaments).',
        memoryAid: { title: 'Ligament links bones, tendon tugs', text: 'Ligament Links Bone to Bone: L, B, B. Tendon Tugs: the muscle tugs on the bone through its tendon. Bursa sounds like purse: a little purse of fluid.' },
        onTheCouch: 'A sprain is a stretched or torn ligament. A strain is a stretched or torn muscle. You’ll treat them differently, so knowing which tissue joins what matters from day one.',
        simpler: 'A synovial joint has a capsule, fluid to oil it, smooth cartilage on the bone ends, ligaments joining bone to bone, and sometimes a bursa to cut friction.',
      },
      {
        id: 'm3-l2-six-shapes',
        heading: 'Six shapes of synovial joint',
        paragraphs: [
          'Synovial joints come in six shapes, and the shape decides how they move.',
          '**Hinge**: like a door, one direction only. Elbow, knee, ankle and finger joints. **Pivot**: one bone turns around another, like C1 turning on C2 when you shake your head.',
          '**Condyloid**: an oval in an oval dish, as at the knuckles and wrist. **Saddle**: two curved surfaces fitting like a rider in a saddle, as at the base of the thumb.',
          '**Plane**: flat surfaces that glide, like the small bones of the wrist and ankle. **Ball and socket**: the hip and shoulder, which move in every direction.',
          'The shoulder has a shallow socket, so it’s the most mobile joint. The hip has a deep socket and strong ligaments, so it trades some movement for stability.',
        ],
        picture: 'A door hinge, a swivel chair, an egg in a spoon, a horse saddle, two plates sliding on a table, and a ball in a cup.',
        memoryAid: { title: 'Named after what they look like', text: 'Hinge like a door. Pivot like a swivel chair. Condyloid like an egg in a spoon. Saddle like a horse saddle. Plane like plates sliding. Ball and socket like a ball in a cup.' },
        onTheCouch: 'The shoulder’s shallow socket buys range but costs stability. That’s why the muscles around it work so hard, and why shoulder clients are so common.',
        simpler: 'Six shapes: hinge (elbow), pivot (top of neck), condyloid (knuckles), saddle (thumb), plane (wrist bones), ball and socket (hip, shoulder).',
      },
    ],
    questions: [
      {
        id: 'm3-q2-1',
        prompt: 'The menisci in the knee are made of which cartilage?',
        options: ['Hyaline', 'Elastic', 'Fibrocartilage', 'Bone'],
        answer: 2,
        explanation: 'Fibrocartilage fights the force, so it’s found in the knee menisci and spinal discs. Hyaline covers the bone ends inside the joint, which makes it tempting, but it isn’t the meniscus. Elastic is in the ear.',
      },
      {
        id: 'm3-q2-2',
        prompt: 'Why does cartilage heal slowly?',
        options: ['It has no blood supply of its own', 'It is made of bone', 'It has too many nerves', 'It is always moving'],
        answer: 0,
        explanation: 'Cartilage has no blood supply of its own, so nutrients have to seep through it slowly. It isn’t bone, and nerves and movement aren’t the reason it heals slowly.',
      },
      {
        id: 'm3-q2-3',
        prompt: 'What joins bone to bone?',
        options: ['Tendon', 'Ligament', 'Bursa', 'Synovial fluid'],
        answer: 1,
        explanation: 'Ligament Links Bone to Bone. Tendons are the tempting wrong answer: the muscle tugs on bone through them, so they join muscle to bone. A bursa cuts friction and synovial fluid oils the joint.',
      },
      {
        id: 'm3-q2-4',
        prompt: 'Which joint is the most mobile in the body?',
        options: ['Hip', 'Elbow', 'Shoulder', 'Knee'],
        answer: 2,
        explanation: 'The shoulder is a ball and socket with a shallow socket, so it moves the most. The hip is also ball and socket, but its deep socket trades movement for stability. The elbow and knee are hinges.',
      },
    ],
  },
  {
    id: 'm3-l3-movements',
    module: 3,
    code: '3.3',
    title: 'The six synovial movements',
    minutes: 20,
    reviewed: true,
    sources: [MOVEMENTS],
    sections: [
      {
        id: 'm3-l3-six',
        heading: 'Bend, straighten, away, back, twist, circle',
        paragraphs: [
          '**Flexion** bends a joint, making the angle smaller. **Extension** straightens it again. Both happen in the sagittal plane (forwards and backwards).',
          '**Abduction** moves a limb away from the midline. **Adduction** brings it back towards or across the midline. Both happen in the frontal plane (sideways).',
          '**Rotation** turns a bone around its own long axis. Medial rotation turns the front towards the midline; lateral rotation turns it away. This happens in the transverse plane.',
          '**Circumduction** moves a limb in a circle, like drawing a cone with your arm. It combines flexion, abduction, extension and adduction.',
        ],
        picture: 'Stand up and do the set: bend your elbow (flexion), straighten it (extension), star-jump your arm out (abduction), bring it back (adduction), turn your straight arm so the palm faces back (rotation), then draw a big circle (circumduction).',
        memoryAid: { title: 'Abduct takes it away, adduct adds it back', text: 'To abduct is to take away, so abduction takes the limb away from the midline. Adduction adds it back.' },
        onTheCouch: 'Range of motion is measured in these words. “Hip flexion limited on the right” tells another therapist exactly which movement to check.',
        simpler: 'Flexion bends, extension straightens. Abduction moves away from the midline, adduction moves back. Rotation twists. Circumduction draws a circle.',
      },
      {
        id: 'm3-l3-special',
        heading: 'The joints that break the pattern',
        paragraphs: [
          'At the ankle, lifting the top of the foot towards the shin is **dorsiflexion**. Pointing the toes down is **plantar flexion**.',
          'At the shoulder, every forward movement of the arm counts as flexion, even raising it straight up overhead.',
          'In the forearm, turning the palm up (forwards, in the anatomical position) is **supination**, and the radius and ulna lie side by side. Turning it down is **pronation**, and the radius crosses over the ulna.',
          '**Hyperextension** means extending a joint past its normal range. It often goes with injury, especially at hinge joints like the knee and elbow.',
        ],
        picture: 'Holding a bowl of soup in your upturned palm (supination). Tip your hand over and the soup goes everywhere: palm down, pronation.',
        memoryAid: { title: 'Supinate to carry soup', text: 'SUPination: palm up, carrying SOUP. Pronation: palm down, pouring it out.' },
        onTheCouch: 'Ask the client to point their toes and pull them back up. Their calf works in plantar flexion and stretches in dorsiflexion, which tells you how to position the foot when you work the calf.',
        simpler: 'Ankle: toes up is dorsiflexion, toes down is plantar flexion. Forearm: palm up is supination, palm down is pronation. Hyperextension goes past normal straight.',
      },
    ],
    questions: [
      {
        id: 'm3-q3-1',
        prompt: 'Lifting your arm out sideways to shoulder height is which movement?',
        options: ['Flexion', 'Abduction', 'Adduction', 'Rotation'],
        answer: 1,
        explanation: 'Abduction takes the arm away from the midline, sideways, in the frontal plane. Flexion would raise it forwards, adduction brings it back in, and rotation twists it without lifting it.',
      },
      {
        id: 'm3-q3-2',
        prompt: 'Pointing your toes down is called what?',
        options: ['Dorsiflexion', 'Plantar flexion', 'Extension', 'Pronation'],
        answer: 1,
        explanation: 'Plantar flexion points the toes down. Dorsiflexion is the opposite (toes up). Extension is the general word, but at the ankle we say plantar flexion and dorsiflexion instead, and pronation is a forearm movement in this lesson.',
      },
      {
        id: 'm3-q3-3',
        prompt: 'Turning the palm up to hold a bowl of soup is which movement?',
        options: ['Pronation', 'Supination', 'Circumduction', 'Abduction'],
        answer: 1,
        explanation: 'Supination carries the soup: palm up. Pronation pours it out, circumduction is a circle, and abduction moves away from the midline.',
      },
      {
        id: 'm3-q3-4',
        prompt: 'Drawing a big circle with your straight arm is which movement?',
        options: ['Rotation', 'Circumduction', 'Abduction', 'Hyperextension'],
        answer: 1,
        explanation: 'Circumduction draws a circle by combining flexion, abduction, extension and adduction. Rotation is tempting, but rotation twists a bone around its own long axis rather than drawing a circle with its end.',
      },
    ],
  },
];
