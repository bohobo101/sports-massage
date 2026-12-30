import type { Lesson } from './types';

/**
 * Module 33: More shoulder, elbow, forearm and finger injuries
 * Written in our own words. Facts checked by Claude against the sources listed in each lesson on 30 Dec 2026.
 */
const RHYTHM = { title: 'Scibek and Carcia 2012, Assessment of scapulohumeral rhythm for scapular plane shoulder elevation', url: 'https://europepmc.org/article/PMC/PMC3377910' };
const OIDISL = { title: 'AAOS OrthoInfo, Dislocated shoulder', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/dislocated-shoulder/' };
const NHSDISL = { title: 'NHS, Dislocated shoulder', url: 'https://www.nhs.uk/conditions/dislocated-shoulder/' };
const ACJ = { title: 'AAOS OrthoInfo, Shoulder separation', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/shoulder-separation/' };
const BICEPS = { title: 'AAOS OrthoInfo, Biceps tendon tear at the shoulder', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/biceps-tendon-tear-at-the-shoulder/' };
const LUD = { title: 'Physiotutors, Ludington’s test', url: 'https://book.physiotutors.com/content/elbow-assessment/proximal-biceps-tendon-ruptures/ludingtons-test/' };
const GOLF = { title: 'AAOS OrthoInfo, Medial epicondylitis (golfer’s elbow)', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/medial-epicondylitis-golfers-elbow/' };
const OLEC = { title: 'AAOS OrthoInfo, Elbow (olecranon) bursitis', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/elbow-olecranon-bursitis/' };
const FINGER = { title: 'NHS, Finger pain', url: 'https://www.nhs.uk/conditions/hand-pain/finger-pain/' };
const MALLET = { title: 'AAOS OrthoInfo, Mallet finger', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/mallet-finger-baseball-finger/' };
const COMP = { title: 'NHS, Compartment syndrome', url: 'https://www.nhs.uk/conditions/compartment-syndrome/' };
const OICOMP = { title: 'AAOS OrthoInfo, Compartment syndrome', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/compartment-syndrome/' };

export const MODULE_33_LESSONS: Lesson[] = [
  {
    id: 'm33-l1-shoulder-injuries',
    module: 33,
    code: '33.1',
    title: 'Shoulder rhythm, dislocation and the AC joint',
    minutes: 20,
    reviewed: true,
    sources: [RHYTHM, OIDISL, NHSDISL, ACJ],
    sections: [
      {
        id: 'm33-l1-rhythm',
        heading: 'Scapulohumeral rhythm: the arm and blade as dance partners',
        paragraphs: [
          'When you lift your arm, two things move: the arm bone in its socket and the shoulder blade on the ribs. The way they share the work is called **scapulohumeral rhythm**.',
          'The partners do not share evenly all the way. In one study the shoulder blade gave only about 3 per cent of the movement in the first 30 degrees. Between 90 and 120 degrees it gave about half. Over the whole lift, the arm moved about 2.3 degrees for every 1 degree of the blade.',
          'Your course gives a rule of thumb: the arm moves first, and from about 70 to 80 degrees the arm and blade move as a unit. Many textbooks round the ratio to 2 to 1. Learn those for the exam, and remember that real shoulders vary.',
        ],
        picture: 'Two dancers. The arm starts a solo, then the shoulder blade joins in, and by shoulder height they are sharing the floor.',
        memoryAid: { title: 'Arm first, blade later', text: 'Two parts arm to one part blade, more or less.' },
        onTheCouch: 'Stand behind the client and watch both blades as they slowly raise and lower the arms. Look for one side that hitches up early, wings out or judders on the way down. Compare left with right before you decide anything.',
        simpler: 'To lift your arm, the arm bone starts and the shoulder blade joins in. If one blade moves very differently from the other, that is a clue.',
      },
      {
        id: 'm33-l1-disl',
        heading: 'Shoulder dislocation',
        paragraphs: [
          'A **dislocation** is when the ball comes completely out of the socket. A **subluxation** is when it comes partly out and often slips back. Most shoulders dislocate forwards, usually after a fall or collision with the arm raised away from the body.',
          'It is very painful, the shoulder may look deformed, and it will not move normally. The labrum, ligaments, tendons and nerves can be damaged too. Going out once makes it more likely to go out again. Repeated dislocation is called **chronic shoulder instability**.',
          'A dislocated shoulder needs A&E. Nobody should try to put it back in outside hospital, because that can damage tissues, nerves and blood vessels.',
        ],
        picture: 'A golf ball knocked off its tee.',
        memoryAid: { title: 'Out means A&E', text: 'Do not move it, do not push it, support it and go.' },
        onTheCouch: 'Support the arm as it is and get help. Later, with medical clearance, avoid stretching the arm up and back behind the head, and work around the shoulder while the physiotherapist rebuilds strength.',
        simpler: 'If the ball leaves the socket, the person needs hospital. Never try to put it back. After it has healed, the shoulder needs strength more than stretching.',
      },
      {
        id: 'm33-l1-acj',
        heading: 'The AC joint',
        paragraphs: [
          'The **acromioclavicular joint**, or AC joint, is where the collarbone meets the point of the shoulder. The usual injury is a fall directly on the shoulder. Doctors call it a shoulder separation, which is different from a dislocation.',
          '**Grade 1** is a sprain of the ligaments with no change in position. **Grade 2** tears the AC ligaments and partly stretches the next set, the coracoclavicular ligaments, with a small bump. **Grade 3** tears both sets completely, and there is a larger bump on top of the shoulder. Grades 4 to 6 are rarer and more severe.',
          'Most people get good function back without surgery, even when the bump stays.',
        ],
        picture: 'A shelf bracket working loose from the wall. A little loose, half off, then the shelf drops and the bracket sticks up.',
        memoryAid: { title: 'Bump grows with grade', text: 'None, small, large: 1, 2, 3.' },
        onTheCouch: 'Refer any fresh injury for assessment. Later, ease the upper trapezius, deltoid and pectorals, and keep direct pressure off the joint itself.',
        simpler: 'The AC joint is the bump on top of the shoulder. Falling on it can stretch or tear its ligaments. The bigger the bump, usually, the bigger the injury.',
      },
    ],
    questions: [
      {
        id: 'm33-q1-1',
        prompt: 'What happens in the first 30 degrees of lifting the arm?',
        options: ['Almost all the movement comes from the shoulder blade', 'Almost all the movement comes from the arm bone in its socket', 'Both move by exactly the same amount', 'Only the elbow moves'],
        answer: 1,
        explanation: 'In the study cited, the shoulder blade gave only about 3 per cent of the movement in the first 30 degrees. It joins in more as the arm rises.',
      },
      {
        id: 'm33-q1-2',
        prompt: 'A client falls at training. The shoulder looks deformed and they cannot move it. What should you do?',
        options: ['Pull the arm to put it back', 'Massage the deltoid to relax it', 'Ask them to swing the arm', 'Support the arm as it is and send them to A&E'],
        answer: 3,
        explanation: 'This may be a dislocation. Trying to put it back can damage nerves and blood vessels, so it needs hospital care.',
      },
      {
        id: 'm33-q1-3',
        prompt: 'Which description fits a grade 3 AC joint injury?',
        options: ['Both sets of ligaments are torn and there is a larger bump', 'The ligaments are sprained and nothing has moved', 'The ball has come out of the shoulder socket', 'The biceps tendon has torn'],
        answer: 0,
        explanation: 'In grade 3 the AC and coracoclavicular ligaments are both completely torn, so the collarbone sits noticeably high. A ball out of its socket is a dislocation.',
      },
      {
        id: 'm33-q1-4',
        prompt: 'What is a subluxation?',
        options: ['A complete fracture', 'A torn muscle belly', 'A partial dislocation', 'A swollen bursa'],
        answer: 2,
        explanation: 'In a subluxation the joint surfaces only partly separate, and they often slip back on their own.',
      },
    ],
  },
  {
    id: 'm33-l2-biceps',
    module: 33,
    code: '33.2',
    title: 'Biceps tendon tears: the Popeye arm',
    minutes: 15,
    reviewed: true,
    sources: [BICEPS, LUD],
    sections: [
      {
        id: 'm33-l2-tear',
        heading: 'What tears, and what you see',
        paragraphs: [
          'The biceps has two tendons at the shoulder. The **long head** attaches at the top of the socket and passes through the joint. The **short head** attaches to the coracoid process. The long head is the one that usually tears.',
          'Many tears follow slow wear with age and overuse. Others happen suddenly, lifting something heavy or falling on an outstretched arm.',
          'There may be a pop or snap, sharp pain in the upper arm, bruising, cramping, and weakness. The muscle can bunch up nearer the elbow. This bulge is called the **Popeye deformity**. The short head usually holds on, so most people can still use the arm.',
        ],
        picture: 'A roller blind whose top cord has snapped. The blind drops and bunches up at the bottom.',
        memoryAid: { title: 'Long head, long journey', text: 'It travels through the joint, so it wears out first.' },
        onTheCouch: 'A new bulge with bruising needs a medical check, not massage. If it is old and has been checked, gentle work on the upper arm and shoulder is usually about comfort and movement.',
        simpler: 'The biceps has two strings at the top. One can snap and the muscle drops into a bulge. People can usually still use the arm, but it needs checking.',
      },
      {
        id: 'm33-l2-test',
        heading: 'Ludington’s test',
        paragraphs: [
          '**Ludington’s test** compares the two long head tendons. The person clasps their hands on top of their head so that the arms are supported. You rest your fingers on the front of each upper arm, over the long head tendons.',
          'They gently tense and relax both biceps together. If you feel the tendon tighten on one side but not the other, the long head on the silent side may be torn.',
          'There is no good research on how accurate it is, so treat it as a clue. The visible bulge and the story are often clearer.',
        ],
        picture: 'Holding two strings of two kites. One tugs, the other hangs limp.',
        memoryAid: { title: 'Head, hands, hum', text: 'Hands on head, tense, and feel both tendons hum.' },
        onTheCouch: 'Ask first, use light fingertips, and never test a fresh, bruised, painful injury. Refer that one.',
        simpler: 'Hands on head, tense both arms, feel both tendons. If one side does not tighten, the tendon may be torn.',
      },
    ],
    questions: [
      {
        id: 'm33-q2-1',
        prompt: 'Which part of the biceps usually tears at the shoulder?',
        options: ['The short head tendon', 'The long head tendon', 'The tendon at the coracoid process', 'The whole muscle belly'],
        answer: 1,
        explanation: 'The long head travels through the shoulder joint, so it is more at risk. The short head, on the coracoid process, rarely tears.',
      },
      {
        id: 'm33-q2-2',
        prompt: 'What is the Popeye deformity?',
        options: ['A swollen sac on the tip of the elbow', 'A bump on top of the shoulder', 'A bent fingertip', 'A bulge in the upper arm where the biceps has dropped towards the elbow'],
        answer: 3,
        explanation: 'When the long head tears, the muscle bunches up lower in the arm. A swollen elbow tip is olecranon bursitis, and a bump on top of the shoulder is an AC joint injury.',
      },
      {
        id: 'm33-q2-3',
        prompt: 'What counts as a positive Ludington’s test?',
        options: ['The tendon does not tighten on the affected side', 'The fingers tingle', 'The elbow locks straight', 'The shoulder blade wings out'],
        answer: 0,
        explanation: 'You feel both long head tendons as the person tenses. If one side stays silent, the tendon may be torn.',
      },
      {
        id: 'm33-q2-4',
        prompt: 'Why can most people still use the arm after a long head tear?',
        options: ['The tendon grows back in a day', 'The biceps does nothing at the elbow', 'The short head is still attached', 'The triceps bends the elbow instead'],
        answer: 2,
        explanation: 'The second attachment, the short head, usually stays intact and keeps the biceps working.',
      },
    ],
  },
  {
    id: 'm33-l3-elbow',
    module: 33,
    code: '33.3',
    title: 'Golfer’s elbow and the swollen elbow tip',
    minutes: 15,
    reviewed: true,
    sources: [GOLF, OLEC],
    sections: [
      {
        id: 'm33-l3-golf',
        heading: 'Golfer’s elbow (medial epicondylitis)',
        paragraphs: [
          '**Golfer’s elbow** is pain on the inner side of the elbow. The muscles that bend the wrist and turn the palm down share a tendon attachment at the **medial epicondyle**, the bony bump on the inside. Repeating the same action wears that attachment.',
          'The pronator teres is the muscle most often involved, along with the wrist flexors. It is usual between 40 and 60 years old, and most people who have it do not play golf. Throwing, tennis, weightlifting and household jobs can all cause it.',
          'Pain or burning comes on slowly over weeks or months and can shoot down the forearm. The **ulnar nerve** runs just behind the bump. Tingling in the ring and little fingers means the nerve may be irritated.',
        ],
        picture: 'Wringing out a wet towel all day until the inner elbow complains.',
        memoryAid: { title: 'Inner for golf, outer for tennis', text: 'Golf is medial, tennis is lateral. Medial means nearer the middle.' },
        onTheCouch: 'Compare with tennis elbow by asking them to bend the wrist against your hand. If the inner elbow hurts, think golfer’s. Work the forearm flexors, keep pressure off the groove behind the bump, and stop if the little finger tingles.',
        simpler: 'Golfer’s elbow hurts on the inside of the elbow. Bending the wrist and gripping make it worse. Tingling in the little finger means a nerve is involved.',
      },
      {
        id: 'm33-l3-olec',
        heading: 'Olecranon bursitis',
        paragraphs: [
          'The **olecranon** is the bony tip of the elbow. A thin bursa sits over it. A knock, or leaning on it for a long time, can make it fill with fluid. This is **olecranon bursitis**.',
          'Swelling is often the first sign, and it can look like a soft egg on the tip of the elbow. Pain follows as it stretches, especially with pressure or bending. Gout and rheumatoid arthritis can also cause it.',
          'If it is red, hot and painful, it may be infected. Infection can spread into the bloodstream and make someone seriously ill, so it needs medical care the same day.',
        ],
        picture: 'A student leaning on their elbows through every exam until an egg appears.',
        memoryAid: { title: 'Hot, red, refer', text: 'A cool swelling can be seen by a GP. A hot, red one is urgent.' },
        onTheCouch: 'Never massage or squeeze the swelling. Check for heat, redness and broken skin. Pad the elbow on the couch, and suggest they stop leaning on it.',
        simpler: 'The cushion on the tip of the elbow swells up. Do not press it. If it is hot and red, get medical help that day.',
      },
    ],
    questions: [
      {
        id: 'm33-q3-1',
        prompt: 'Where is the pain in golfer’s elbow?',
        options: ['The outer side of the elbow', 'The inner side of the elbow', 'The tip of the elbow', 'The crease of the wrist'],
        answer: 1,
        explanation: 'Golfer’s elbow is medial, on the inner side. Tennis elbow is on the outer side, and swelling on the tip suggests bursitis.',
      },
      {
        id: 'm33-q3-2',
        prompt: 'Which movement against resistance usually brings on golfer’s elbow pain?',
        options: ['Lifting the back of the hand up', 'Straightening the knee', 'Shrugging the shoulders', 'Bending the wrist towards the palm'],
        answer: 3,
        explanation: 'The wrist flexors attach at the medial epicondyle, so resisted wrist flexion loads the sore tendon. Lifting the back of the hand tests the extensors, as in tennis elbow.',
      },
      {
        id: 'm33-q3-3',
        prompt: 'A client with golfer’s elbow reports tingling in the ring and little fingers. Which nerve is probably irritated?',
        options: ['Ulnar', 'Median', 'Radial', 'Sciatic'],
        answer: 0,
        explanation: 'The ulnar nerve passes just behind the medial epicondyle and serves the ring and little fingers. The median nerve serves the thumb side.',
      },
      {
        id: 'm33-q3-4',
        prompt: 'The tip of a client’s elbow is swollen, hot and red. What should you do?',
        options: ['Drain it by squeezing', 'Use deep friction around it', 'Do not massage it, and advise medical help the same day', 'Wrap it tightly and carry on'],
        answer: 2,
        explanation: 'Heat and redness suggest infection, which can spread. It needs prompt medical care.',
      },
    ],
  },
  {
    id: 'm33-l4-forearm-fingers',
    module: 33,
    code: '33.4',
    title: 'Forearm pressure and finger injuries',
    minutes: 15,
    reviewed: true,
    sources: [COMP, OICOMP, FINGER, MALLET],
    sections: [
      {
        id: 'm33-l4-forearm',
        heading: 'Compartment syndrome in the forearm',
        paragraphs: [
          'Muscles are packed into compartments wrapped in tough fascia that barely stretches. If pressure rises inside, blood flow drops. This is **compartment syndrome**. It is most common in the lower leg, but the forearm can have it too.',
          'The **chronic** kind comes on with exercise and goes with rest. Your course describes a “pumped” forearm in people who grip hard for long periods, with tight, firm tissue and sometimes numb fingers.',
          'The **acute** kind follows an injury, or a bandage or cast that is too tight. The pain is far worse than you would expect and worse still when the muscle is stretched. This is an emergency: call 999 or go to A&E.',
        ],
        picture: 'A sausage swelling inside a skin that will not stretch.',
        memoryAid: { title: 'Pain out of proportion', text: 'If the pain is much bigger than the injury, get help now.' },
        onTheCouch: 'Never massage an acutely tight, severely painful limb. For the exercise type, suggest a GP, and remember your own forearms: therapists grip for a living.',
        simpler: 'Swelling in a tight space cuts off blood. If it comes on suddenly with terrible pain, call 999. If it only comes with exercise, see a GP.',
      },
      {
        id: 'm33-l4-fingers',
        heading: 'Finger injuries',
        paragraphs: [
          'A **sprained finger** is painful, swollen and bruised, and hard to move or grip with. A sudden sharp pain with a pop or snap can mean a **broken finger**. Do not try to work out which is which by pulling it. Contact NHS 111 if a break is possible.',
          'In **mallet finger**, a blow to the fingertip tears the tendon that straightens it. The tip droops, and the person can push it up with the other hand but cannot lift it by itself. It needs a splint, ideally with treatment within a week. Without it, the finger can be left stiff or deformed.',
          'Early care for a simple sprain is rest, a wrapped ice pack for up to 20 minutes, and removing rings. After a few days, gentle movement helps to stop stiffness.',
        ],
        picture: 'A puppet finger whose top string has been cut. The tip nods and will not look up.',
        memoryAid: { title: 'Rings off, tip up?', text: 'Take rings off early. Then ask: can the tip lift itself?' },
        onTheCouch: 'Do not massage or pull a freshly injured finger. A drooping fingertip or a finger pointing the wrong way goes to a medical professional, however small it looks.',
        simpler: 'Fingers can be sprained, broken or have a snapped tendon. A drooping fingertip needs a splint quickly. When in doubt, get it checked.',
      },
    ],
    questions: [
      {
        id: 'm33-q4-1',
        prompt: 'Which story suggests acute compartment syndrome?',
        options: ['A mild ache the day after gardening', 'Severe pain after an injury that gets worse when the muscle is stretched', 'A click in the thumb without pain', 'Dry skin on the forearm'],
        answer: 1,
        explanation: 'Pain much bigger than expected, worse with stretch, after an injury or under a tight bandage is the classic warning. It is an emergency.',
      },
      {
        id: 'm33-q4-2',
        prompt: 'What happens to chronic (exertional) compartment pain when the person rests?',
        options: ['It always gets worse', 'It moves to the neck', 'It turns into a bruise', 'It goes away'],
        answer: 3,
        explanation: 'The chronic kind comes on with exercise and settles with rest. It still deserves a GP visit.',
      },
      {
        id: 'm33-q4-3',
        prompt: 'What is mallet finger?',
        options: ['A tear of the tendon that straightens the fingertip', 'A cyst in the palm', 'A break in the wrist', 'A trapped nerve at the elbow'],
        answer: 0,
        explanation: 'A blow to the fingertip tears the extensor tendon near its end, so the tip droops and will not lift by itself.',
      },
      {
        id: 'm33-q4-4',
        prompt: 'Why is it sensible to take rings off an injured finger early?',
        options: ['Metal slows healing', 'Rings cause infection', 'Swelling could make them too tight to remove', 'It makes the bone set'],
        answer: 2,
        explanation: 'Fingers swell, and a trapped ring can become very tight. The NHS advises removing jewellery from a painful finger.',
      },
    ],
  },
];
