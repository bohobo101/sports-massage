import type { Lesson } from './types';

/**
 * Module 12: Shoulder and upper limb. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 * Memory aids are tied to the topic (B3x's rule, 9 Dec 2026).
 */
const GIRDLE = { title: 'OpenStax Anatomy and Physiology, 8.1 The Pectoral Girdle', url: 'https://openstax.org/books/anatomy-and-physiology/pages/8-1-the-pectoral-girdle' };
const LIMB = { title: 'OpenStax Anatomy and Physiology, 8.2 Bones of the Upper Limb', url: 'https://openstax.org/books/anatomy-and-physiology/pages/8-2-bones-of-the-upper-limb' };
const JOINTS = { title: 'OpenStax Anatomy and Physiology, 9.6 Anatomy of Selected Synovial Joints', url: 'https://openstax.org/books/anatomy-and-physiology/pages/9-6-anatomy-of-selected-synovial-joints' };
const MUSCLES = { title: 'OpenStax Anatomy and Physiology, 11.5 Muscles of the Pectoral Girdle and Upper Limbs', url: 'https://openstax.org/books/anatomy-and-physiology/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs' };
const DISLOCATION = { title: 'OrthoInfo (American Academy of Orthopaedic Surgeons), Dislocated Shoulder', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/dislocated-shoulder/' };
const TENNIS_ELBOW = { title: 'NHS, Tennis elbow', url: 'https://www.nhs.uk/conditions/tennis-elbow/' };
const GOLFERS_ELBOW = { title: 'OrthoInfo (American Academy of Orthopaedic Surgeons), Medial Epicondylitis (Golfer’s Elbow)', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/medial-epicondylitis-golfers-elbow/' };

export const MODULE_12_LESSONS: Lesson[] = [
  {
    id: 'm12-l1-girdle',
    module: 12,
    code: '12.1',
    title: 'The shoulder girdle',
    minutes: 15,
    reviewed: true,
    sources: [GIRDLE, MUSCLES],
    sections: [
      {
        id: 'm12-l1-bones',
        heading: 'Two bones and a floating blade',
        paragraphs: [
          'The **pectoral (shoulder) girdle** is two bones on each side: the **clavicle** (collarbone) and the **scapula** (shoulder blade). The left and right girdles aren’t joined to each other, so each side moves on its own.',
          'The only bony joint between the whole arm and the trunk is the **sternoclavicular joint**, where the inner end of the clavicle meets the top of the **sternum**. At the outer end, the clavicle meets the **acromion** of the scapula at the **acromioclavicular (AC) joint**.',
          'The scapula isn’t attached to the ribs by a joint at all. It is held in place by muscles, which is why it can slide around so much.',
          'The clavicle is the most commonly broken bone in the body, usually from a fall onto outstretched arms or a blow to the side of the shoulder.',
        ],
        picture: 'A coat hanger (the clavicle) hooked onto the top of the sternum at one end, with a big flat surfboard (the scapula) dangling from the other end. The surfboard isn’t bolted to anything: it floats on the back of the ribs, held only by a crowd of muscles holding ropes.',
        memoryAid: { title: 'One bolt, one floating board', text: 'The sternoclavicular joint is the only bony bolt between arm and trunk. Everything else is muscle holding the surfboard on.' },
        onTheCouch: 'Because muscles hold the scapula on, tight or tired shoulder blade muscles change how the whole arm moves. When a client lies prone you can often see and feel the edges of the scapula and how it sits.',
        simpler: 'The shoulder girdle is the collarbone and shoulder blade. The collarbone joins the breastbone: that’s the only bony link between the arm and the body. The shoulder blade is held on by muscles only.',
      },
      {
        id: 'm12-l1-landmarks',
        heading: 'Landmarks on the shoulder blade',
        paragraphs: [
          'Across the back of the scapula runs a ridge called the **spine of the scapula**. The hollow above it is the **supraspinous fossa** and the hollow below it is the **infraspinous fossa**. The front surface, against the ribs, is the **subscapular fossa**.',
          'The spine ends at the acromion, the bony tip of the shoulder. The **coracoid process** is a hook at the front where chest and arm muscles attach. The **glenoid cavity** is the shallow socket where the **humerus** sits.',
        ],
        picture: 'A shield with a sword stuck across it. The blade of the sword is the spine. Above the sword is “supra” (on top) and below is “infra” (beneath). The sword handle sticks out at the top of the shoulder as the acromion.',
        memoryAid: { title: 'Supra on top, infra underneath, sub at the front', text: 'Supra means above the spine, infra means below it, sub means on the hidden side against the ribs. Name the hollow and you’ve named the muscle that lives there.' },
        onTheCouch: 'Find the spine of the scapula on a prone client and you have a map: the muscle above it lives in the supraspinous fossa, the one below it in the infraspinous fossa.',
        simpler: 'The shoulder blade has a ridge (the spine) across the back. Above it is the supraspinous hollow, below it is the infraspinous hollow. The tip of the shoulder is the acromion and the socket is the glenoid cavity.',
      },
      {
        id: 'm12-l1-movers',
        heading: 'The muscles that steer the shoulder blade',
        paragraphs: [
          'On the back: the **trapezius** pulls the shoulder blades together, shrugs the shoulders up, and helps extend the head. The **rhomboids** (major and minor) also pull the shoulder blades together, towards the spine.',
          'On the front: **serratus anterior** pulls the scapula forwards around the ribs, bringing the arm from the side of the body to the front. **Pectoralis minor** pulls the shoulder forwards and down.',
        ],
        picture: 'Rowing a boat. Pulling the oars back, the trapezius and rhomboids squeeze your shoulder blades together. Pushing the oars forward to reach for the next stroke, serratus anterior slides them forwards around your ribs.',
        memoryAid: { title: 'Row back, reach forward', text: 'Trapezius and rhomboids row back (squeeze blades together). Serratus anterior reaches forward (slides them apart, round the ribs).' },
        movements: {
          everyday: 'Trapezius and rhomboids: opening a heavy drawer. Serratus anterior: pushing a door or reaching forwards for a cup.',
          yoga: 'Serratus anterior holds the shoulder blades against the ribs in Plank. The trapezius and rhomboids draw them together when you clasp your hands behind your back.',
        },
        onTheCouch: 'The trapezius and rhomboids sit between the shoulder blades and the spine, a favourite spot for clients who sit hunched at a desk. Ask about work and training posture when this area feels tight.',
        simpler: 'The trapezius and rhomboids pull the shoulder blades back together. Serratus anterior pulls them forward around the ribs. Pectoralis minor pulls the shoulder forward and down.',
      },
    ],
    questions: [
      {
        id: 'm12-q1-1',
        prompt: 'What is the only bony joint between the arm and the trunk?',
        options: ['The acromioclavicular joint', 'The sternoclavicular joint', 'The glenohumeral joint', 'The scapula against the ribs'],
        answer: 1,
        explanation: 'The sternoclavicular joint, the one bolt. The AC joint joins the clavicle to the scapula, both part of the girdle. The glenohumeral joint joins the arm to the girdle, not the trunk, and the scapula has no joint with the ribs: muscles hold it.',
      },
      {
        id: 'm12-q1-2',
        prompt: 'Which bone is the most commonly fractured in the body?',
        options: ['Scapula', 'Clavicle', 'Humerus', 'Scaphoid'],
        answer: 1,
        explanation: 'The clavicle, often from a fall onto outstretched arms. The scaphoid is the tempting one, but it’s the most commonly broken carpal bone, not the most broken bone overall. The scapula and humerus break less often.',
      },
      {
        id: 'm12-q1-3',
        prompt: 'Where is the infraspinous fossa?',
        options: ['Above the spine of the scapula', 'Below the spine of the scapula', 'On the front of the scapula', 'On the humerus'],
        answer: 1,
        explanation: 'Below the spine: infra means beneath. Above the spine is the supraspinous fossa, and the front, against the ribs, is the subscapular fossa.',
      },
      {
        id: 'm12-q1-4',
        prompt: 'Which muscle slides the scapula forwards around the ribs?',
        options: ['Rhomboid major', 'Trapezius', 'Serratus anterior', 'Latissimus dorsi'],
        answer: 2,
        explanation: 'Serratus anterior, reaching forward. The rhomboids and trapezius do the opposite, rowing the blades back together. Latissimus dorsi moves the humerus, not mainly the scapula.',
      },
    ],
  },
  {
    id: 'm12-l2-shoulder-joint',
    module: 12,
    code: '12.2',
    title: 'The shoulder joint and rotator cuff',
    minutes: 15,
    reviewed: true,
    sources: [JOINTS, MUSCLES, DISLOCATION],
    sections: [
      {
        id: 'm12-l2-joint',
        heading: 'The most mobile joint in the body',
        paragraphs: [
          'The shoulder joint proper is the **glenohumeral joint**: the ball-shaped head of the humerus sitting in the glenoid cavity of the scapula. It’s a **ball-and-socket joint** and has the largest range of movement of any joint in the body.',
          'That freedom costs stability. The socket is shallow, deepened a little by a lip of fibrocartilage called the **glenoid labrum**. The main support comes from the muscles crossing the joint, not from bone or ligaments.',
          'Most shoulder dislocations happen forwards (anteriorly), often when the arm is raised away from the body. Two **bursae**, the subacromial and subscapular bursae, help prevent friction.',
        ],
        picture: 'A golf ball sitting on a tee. It can roll in any direction, which is brilliant for movement, but it would fall off in a breeze. The labrum is a little rubber ring round the tee, and the rotator cuff is a hand cupped round the ball holding it on.',
        memoryAid: { title: 'Golf ball on a tee', text: 'Big ball, small tee: lots of movement, little stability. Muscles, not bone, hold it on.' },
        onTheCouch: 'Because muscles hold the shoulder together, they work hard in throwing, swimming and racket sports. A client who has dislocated a shoulder before needs extra care with movement at the end of range.',
        simpler: 'The shoulder is a ball-and-socket joint with a very shallow socket. It moves more than any other joint, but that makes it less stable. Muscles do most of the work holding it together.',
      },
      {
        id: 'm12-l2-cuff',
        heading: 'The rotator cuff: four muscles that hug the ball',
        paragraphs: [
          'The **rotator cuff** is a ring of four muscles whose tendons connect the scapula to the humerus and hold the head of the humerus in its socket.',
          '**Supraspinatus** (in the supraspinous fossa, above the spine) abducts the arm. **Infraspinatus** (below the spine) laterally rotates the arm. **Teres minor** laterally rotates and extends the arm. **Subscapularis** (on the front of the scapula) medially rotates the arm.',
          'Bigger muscles do the heavy lifting: the **deltoid** is the main abductor of the arm, and **pectoralis major** and **latissimus dorsi** move the humerus too.',
        ],
        picture: 'Four friends sitting round the shoulder ball having a picnic, each holding onto it so it can’t roll away. Three sit on the back (supraspinatus, infraspinatus, teres minor) and one sits on the front (subscapularis).',
        memoryAid: { title: 'The cuff SITS on the shoulder', text: 'Supraspinatus, Infraspinatus, Teres minor, Subscapularis. The last S, subscapularis, sits on the front and turns the arm in. The I and T sit at the back and turn it out.' },
        movements: {
          everyday: 'Throwing, combing the back of your hair and tucking in your shirt behind you.',
          yoga: 'Steadying the ball in the socket in Downward Dog and Side Plank. Infraspinatus and teres minor roll the upper arms outwards in Mountain pose with the palms facing forwards.',
        },
        onTheCouch: 'You can reach infraspinatus and teres minor below the spine of the scapula on a prone client. Supraspinatus sits above the spine under the trapezius, and subscapularis is hidden on the front of the blade against the ribs.',
        simpler: 'Four muscles, the rotator cuff, hold the ball of the shoulder in its socket. Supraspinatus lifts the arm out to the side, infraspinatus and teres minor turn it outwards, and subscapularis turns it inwards.',
      },
    ],
    questions: [
      {
        id: 'm12-q2-1',
        prompt: 'What mainly holds the shoulder joint stable?',
        options: ['A deep bony socket', 'The muscles crossing it, including the rotator cuff', 'The clavicle', 'The ribs'],
        answer: 1,
        explanation: 'The muscles crossing it: the hand cupped round the golf ball. The socket is shallow, not deep, which is the whole problem. The clavicle and ribs don’t hold the humerus in place.',
      },
      {
        id: 'm12-q2-2',
        prompt: 'Which four muscles make up the rotator cuff?',
        options: ['Supraspinatus, infraspinatus, teres minor, subscapularis', 'Deltoid, trapezius, rhomboids, teres major', 'Biceps, triceps, brachialis, deltoid', 'Supraspinatus, infraspinatus, teres major, serratus anterior'],
        answer: 0,
        explanation: 'SITS: supraspinatus, infraspinatus, teres minor, subscapularis. The sneaky answer swaps in teres major, which is not in the cuff (it’s teres minor), and serratus anterior, which moves the scapula. The others are big movers, not the cuff.',
      },
      {
        id: 'm12-q2-3',
        prompt: 'Which rotator cuff muscle turns the arm inwards (medial rotation)?',
        options: ['Infraspinatus', 'Teres minor', 'Subscapularis', 'Supraspinatus'],
        answer: 2,
        explanation: 'Subscapularis, the one on the front. Infraspinatus and teres minor turn the arm outwards, the opposite, and supraspinatus abducts.',
      },
      {
        id: 'm12-q2-4',
        prompt: 'In which direction do most shoulder dislocations happen?',
        options: ['Upwards', 'Forwards (anteriorly)', 'Backwards', 'They never dislocate'],
        answer: 1,
        explanation: 'Forwards (anteriorly): the ball slides out of the front of the socket, often when the arm is raised away from the body. Upwards and backwards aren’t the usual direction, and “never” is wrong: the shoulder’s huge range of movement is exactly what makes it less stable.',
      },
      {
        id: 'm12-q2-5',
        prompt: 'What is the main abductor of the arm?',
        options: ['Deltoid', 'Subscapularis', 'Latissimus dorsi', 'Rhomboids'],
        answer: 0,
        explanation: 'The deltoid, with supraspinatus helping. Subscapularis medially rotates, latissimus dorsi moves the arm back, and the rhomboids move the scapula.',
      },
    ],
  },
  {
    id: 'm12-l3-elbow-hand',
    module: 12,
    code: '12.3',
    title: 'Elbow, forearm, wrist and hand',
    minutes: 15,
    reviewed: true,
    sources: [JOINTS, LIMB, MUSCLES, TENNIS_ELBOW, GOLFERS_ELBOW],
    sections: [
      {
        id: 'm12-l3-elbow',
        heading: 'The elbow: a hinge with a twist',
        paragraphs: [
          'The forearm has two bones: the radius on the thumb side (lateral) and the ulna on the little-finger side (medial). The **olecranon** of the ulna is the bony point of your elbow.',
          'The elbow joint is a hinge joint between the humerus and ulna, so it only bends and straightens. It’s supported by the **ulnar collateral ligament** on the inside and the **radial collateral ligament** on the outside.',
          'Just below, the **annular ligament** wraps round the head of the radius. This proximal **radioulnar joint** is a pivot joint that lets the radius roll over the ulna, turning the palm up (supination) or down (**pronation**).',
        ],
        picture: 'Holding a bowl of soup. Palm up to carry the soup is supination. Turn your palm down and you’ve poured it on the floor: pronation. The radius is the bone that rolls to do it, on the thumb side.',
        memoryAid: { title: 'Radius rolls, soup up', text: 'Radius on the thumb side, rolls round the ulna. Supination: palm up to hold soup. Pronation: palm down, soup gone.' },
        onTheCouch: 'Feel the olecranon at the back of a bent elbow and the two bony bumps either side of it on the humerus, the medial and lateral epicondyles. They are your landmarks for the forearm muscles.',
        simpler: 'The forearm has the radius (thumb side) and ulna (little finger side). The elbow is a hinge. A separate joint lets the radius roll to turn the palm up (supination) or down (pronation).',
      },
      {
        id: 'm12-l3-movers',
        heading: 'Who bends and straightens the elbow',
        paragraphs: [
          'Elbow flexors: biceps brachii, **brachialis** and **brachioradialis**. The biceps also crosses the shoulder, and it helps turn the palm up (supination).',
          'Elbow extensors: triceps brachii and the small **anconeus**.',
          'In the forearm, the superficial muscles on the front, which bend the wrist and fingers, start from the **medial epicondyle**. The superficial muscles on the back, which straighten the wrist and fingers, start from the **lateral epicondyle**.',
        ],
        picture: 'Lifting a pint glass to your mouth. The biceps bends the elbow and turns the glass upright, ready to drink. Push the glass away across the bar and the triceps straightens the arm.',
        memoryAid: { title: 'Flexors face in, extensors face out', text: 'Wrist flexors start on the medial (inside) epicondyle. Wrist extensors start on the lateral (outside) epicondyle. Golfer’s elbow hurts on the inside bump (flexors), tennis elbow on the outside bump (extensors).' },
        movements: {
          everyday: 'Bending: lifting a mug. Straightening: pushing a trolley. Wrist muscles: typing, gripping and opening jars.',
          yoga: 'The triceps straightens the elbows in Downward Dog. The wrist flexors lengthen when your weight is on flat hands in Plank.',
        },
        onTheCouch: 'Racket players and climbers use their wrist and finger muscles heavily. Tracing those muscles back to their common starting points on the epicondyles helps you understand where clients feel tightness around the elbow.',
        simpler: 'Biceps, brachialis and brachioradialis bend the elbow. Triceps straightens it. Forearm muscles that bend the wrist start on the inner elbow bump; ones that straighten it start on the outer bump.',
      },
      {
        id: 'm12-l3-hand',
        heading: 'Wrist and hand: 27 bones',
        paragraphs: [
          'Each upper limb has 30 bones: the humerus, the radius and ulna, then 8 **carpals** in the wrist, 5 **metacarpals** in the palm and 14 **phalanges** in the fingers and thumb.',
          'The **scaphoid** is the most commonly fractured carpal bone, often from a fall onto the hand.',
          'The carpal bones form the walls and floor of the **carpal tunnel**, and a band called the **flexor retinaculum** forms its roof. Nine tendons and a major nerve pass through it.',
        ],
        picture: 'A tunnel built under a bridge. The carpal bones are the bricks of the walls and floor, the flexor retinaculum is the road across the top, and nine tendon “trains” plus one nerve “cable” run through underneath.',
        memoryAid: { title: 'So Long To Pinky, Here Comes The Thumb', text: 'The 8 carpals in order: Scaphoid, Lunate, Triquetrum, Pisiform, Hamate, Capitate, Trapezoid, Trapezium. Trace it on your own wrist, palm up: start under the thumb on the row nearest your arm, walk across to the little finger, drop to the row nearer your fingers, and walk back to the thumb. Say the sentence as you go.' },
        onTheCouch: 'Your own hands are your tools, so this lesson is about you too. Looking after your wrists, with good technique and using forearms and body weight rather than just your thumbs, helps protect your own carpal tunnels.',
        simpler: 'The wrist has 8 small carpal bones, the palm has 5 metacarpals, and the fingers and thumb have 14 phalanges. The carpal tunnel is a passage at the wrist that tendons and a nerve run through.',
      },
    ],
    questions: [
      {
        id: 'm12-q3-1',
        prompt: 'Which forearm bone is on the thumb side?',
        options: ['Ulna', 'Radius', 'Humerus', 'Scaphoid'],
        answer: 1,
        explanation: 'The radius, the bone that rolls. The ulna is on the little-finger side, the humerus is the upper arm, and the scaphoid is a carpal bone in the wrist.',
      },
      {
        id: 'm12-q3-2',
        prompt: 'Turning the palm to face up is called…',
        options: ['Pronation', 'Supination', 'Flexion', 'Abduction'],
        answer: 1,
        explanation: 'Supination: palm up to hold the soup. Pronation is palm down, the opposite. Flexion and abduction are other movements from Module 3, not forearm rotation.',
      },
      {
        id: 'm12-q3-3',
        prompt: 'Which muscle straightens (extends) the elbow?',
        options: ['Biceps brachii', 'Brachialis', 'Triceps brachii', 'Brachioradialis'],
        answer: 2,
        explanation: 'Triceps brachii, pushing the pint away. Biceps, brachialis and brachioradialis are all elbow flexors: they bend it.',
      },
      {
        id: 'm12-q3-4',
        prompt: 'Where do the superficial wrist extensors start?',
        options: ['Medial epicondyle', 'Lateral epicondyle', 'Olecranon', 'Acromion'],
        answer: 1,
        explanation: 'The lateral epicondyle: extensors face out. The medial epicondyle is where the flexors start, the tempting swap. The olecranon is the point of the elbow and the acromion is the tip of the shoulder.',
      },
      {
        id: 'm12-q3-5',
        prompt: 'How many carpal bones are in each wrist?',
        options: ['5', '8', '14', '27'],
        answer: 1,
        explanation: 'Eight, one for each word of So Long To Pinky, Here Comes The Thumb. 5 is the metacarpals, 14 the phalanges, and 27 is the total for the wrist and hand together.',
      },
    ],
  },
];
