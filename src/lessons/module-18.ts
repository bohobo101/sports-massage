import type { Lesson } from './types';

/**
 * Module 18: Assessment and clinical reasoning. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 * Memory aids are tied to the topic (B3x's rule, 9 Dec 2026).
 */
const SOAP = { title: 'Physiopedia, SOAP Notes', url: 'https://www.physio-pedia.com/SOAP_Notes' };
const CYRIAX = { title: 'Wikipedia, James Cyriax', url: 'https://en.wikipedia.org/wiki/James_Cyriax' };
const HANCHARD = { title: 'Hanchard, Howe and Gilbert, Diagnosis of shoulder pain by history and selective tissue tension: agreement between assessors (Teesside University)', url: 'https://research.tees.ac.uk/en/publications/diagnosis-of-shoulder-pain-by-history-and-selective-tissue-tensio/' };
const RED_FLAGS = { title: 'Physiopedia, Red Flags in Spinal Conditions', url: 'https://www.physio-pedia.com/Red_Flags_in_Spinal_Conditions' };
const NIGHT_PAIN = { title: 'Night pain and red flags in back pain (PubMed 29509613)', url: 'https://pubmed.ncbi.nlm.nih.gov/29509613/' };
const CANCER_FLAG = { title: 'Downie and others, Red flags to screen for malignancy and fracture in patients with low back pain: systematic review, BMJ', url: 'https://repub.eur.nl/pub/72777' };
const CES = { title: 'Torbay and South Devon NHS Foundation Trust, Cauda Equina Syndrome', url: 'https://www.torbayandsouthdevon.nhs.uk/services/specialist-spinal-orthopaedic-physiotherapy-service/common-spinal-conditions/cauda-equina-syndrome/' };
const DVT = { title: 'NHS, Deep vein thrombosis (DVT)', url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/' };

const SOAP_WIKI = { title: 'Wikipedia, SOAP note', url: 'https://en.wikipedia.org/wiki/SOAP_note' };
const CYRIAX_RELIABILITY = { title: 'Hayes and Petersen, Reliability of classifications derived from Cyriax’s resisted testing (PubMed 12774998)', url: 'https://pubmed.ncbi.nlm.nih.gov/12774998/' };
const CYRIAX_ACCURACY = { title: 'Kuo and Hsieh, Validity of Cyriax’s functional examination for diagnosing shoulder pain (PubMed 31345419)', url: 'https://pubmed.ncbi.nlm.nih.gov/31345419/' };
const SCIATICA = { title: 'NHS, Sciatica', url: 'https://www.nhs.uk/conditions/sciatica/' };

export const MODULE_18_LESSONS: Lesson[] = [
  {
    id: 'm18-l1-consultation',
    module: 18,
    code: '18.1',
    title: 'The consultation and SOAP notes',
    minutes: 15,
    reviewed: true,
    sources: [SOAP, SOAP_WIKI],
    sections: [
      {
        id: 'm18-l1-story',
        heading: 'Let the client tell the story',
        paragraphs: [
          'Assessment starts before your hands touch anyone. The client’s own account of the problem is called the **subjective** part, because it comes from them.',
          'Useful questions: where is it, when did it start, how did it happen, what makes it better or worse, and has it changed? Also ask about their sport, training, work and health.',
          'Record what the client says factually, without judging. If they haven’t done their exercises, write that plainly rather than “client lazy”.',
        ],
        picture: 'A detective with a notebook sitting across from a client, asking “Where were you when the pain began?” and writing down every clue.',
        memoryAid: { title: 'Detective questions: where, when, how', text: 'Where does it hurt, when did it start, how did it happen? Then: what makes it better, what makes it worse? A good detective asks before they search.' },
        onTheCouch: 'A runner says their calf pain started last week after adding hill sessions, and it eases once they warm up. Those clues already point you towards a training load problem before you’ve touched the calf.',
        simpler: 'Start by asking the client about their problem: where, when, how it happened, and what makes it better or worse. Write down what they say without judging.',
      },
      {
        id: 'm18-l1-soap',
        heading: 'SOAP notes',
        paragraphs: [
          'Many therapists write up each session using **SOAP**: Subjective, Objective, Assessment, Plan.',
          'Subjective is the client’s account. Objective is what you observe, measure and test, in enough detail that another therapist could follow it. Assessment is your professional judgement and the reasoning behind it. Plan is what happens next: treatment, home exercises, how often, and any referral.',
          'Vague notes such as “client improving” or “continue treatment” are common mistakes. Say what improved and how you know.',
        ],
        picture: 'A bar of soap with four letters carved into it, S, O, A, P, being used to scrub a messy notebook clean.',
        memoryAid: { title: 'SOAP keeps your notes clean', text: 'Subjective (they say), Objective (you find), Assessment (you think), Plan (you do next). Say, find, think, do.' },
        onTheCouch: 'S: “Tight right hamstring since Saturday’s match.” O: “Straight leg raise right 60 degrees, left 75.” A: “Likely tightness after match, no signs of a tear.” P: “Massage today, review in one week, refer if sharp pain.”',
        simpler: 'SOAP notes: Subjective (what the client says), Objective (what you find), Assessment (what you think), Plan (what happens next).',
      },
    ],
    questions: [
      {
        id: 'm18-q1-1',
        prompt: 'In SOAP notes, what does the S stand for?',
        options: ['Symptoms', 'Subjective', 'Sport', 'Stretch'],
        answer: 1,
        explanation: 'Subjective: what the client says. “Symptoms” is tempting because the client does describe symptoms, but the S is the name for their whole account. Sport and stretch aren’t part of SOAP.',
      },
      {
        id: 'm18-q1-2',
        prompt: 'Which belongs in the Objective section?',
        options: ['“It hurts when I run”', 'Straight leg raise right 60 degrees, left 75', '“Likely hamstring tightness”', 'Review in one week'],
        answer: 1,
        explanation: 'A measurement you found is Objective. “It hurts when I run” is what the client says (Subjective), “likely hamstring tightness” is your judgement (Assessment), and “review in one week” is the Plan.',
      },
      {
        id: 'm18-q1-3',
        prompt: 'Which is a better note?',
        options: ['Client improving', 'Continue treatment', 'Pain on running down from 6 out of 10 to 3 out of 10 since last week', 'Client didn’t bother with exercises, lazy'],
        answer: 2,
        explanation: 'It says what improved and by how much. “Client improving” and “continue treatment” are the vague notes to avoid, and “lazy” is a judgement, not a fact.',
      },
      {
        id: 'm18-q1-4',
        prompt: 'Which question best fits the detective questions at the start of a consultation?',
        options: ['“How did it happen?”', '“Shall I start with deep tissue?”', '“Do you want oil or lotion?”', '“Is this your first sports massage?” only'],
        answer: 0,
        explanation: 'Where, when, how: “How did it happen?” is a key clue. Choosing a technique comes after you’ve gathered clues, oil or lotion is a comfort question, and asking only about previous massage misses the injury story.',
      },
    ],
  },
  {
    id: 'm18-l2-testing',
    module: 18,
    code: '18.2',
    title: 'Testing movement: active, passive, resisted',
    minutes: 15,
    reviewed: true,
    sources: [CYRIAX, HANCHARD, CYRIAX_RELIABILITY, CYRIAX_ACCURACY],
    sections: [
      {
        id: 'm18-l2-three-tests',
        heading: 'Three ways to move a joint',
        paragraphs: [
          'James Cyriax, a British doctor often called the father of **orthopaedic medicine**, developed a system called **selective tissue tension testing**.',
          '**Active movement**: the client moves the joint themselves. **Passive movement**: you move it while the client relaxes. **Resisted movement**: the client pushes against your hand while the joint stays still (an **isometric contraction**).',
          'The idea is that each test stresses different tissues. Contractile tissue means muscle and its tendon attachments. Inert tissue means structures that don’t contract, such as ligaments, the joint capsule and bursae.',
        ],
        picture: 'A puppet show. Active: the puppet dances by itself. Passive: you move the puppet’s strings while it goes floppy. Resisted: the puppet pushes against your hand but doesn’t move.',
        memoryAid: { title: 'They move, you move, nobody moves', text: 'Active: they move it. Passive: you move it while they relax. Resisted: they push, you hold, nobody moves. Only muscle can push, so resisted tests the muscle.' },
        onTheCouch: 'Before massaging a sore shoulder, try the three tests gently and compare with the other side. They help you decide what tissue to focus on, and whether you need to refer.',
        simpler: 'Active: the client moves. Passive: you move them while they relax. Resisted: they push against you and nothing moves. Each test stresses different tissues.',
      },
      {
        id: 'm18-l2-patterns',
        heading: 'Reading the patterns',
        paragraphs: [
          'Pain on resisted testing points to **contractile tissue** (muscle or tendon), because only contracting tissue is working hard while the joint stays still.',
          'Pain on active and passive movement in the same direction points to **inert tissue**, such as a ligament or the capsule, because it is stretched or squeezed either way.',
          'Pain on active movement in one direction and passive movement in the opposite direction points to contractile tissue: the muscle hurts when it works, and again when you stretch it.',
          'A health warning: studies of this system give mixed results. It did well for some shoulder problems and poorly for others, and different therapists testing the same person often don’t agree. Use it as a guide alongside the client’s story, not as a final answer.',
        ],
        picture: 'A hamstring that groans twice: once when the client bends the knee against your hand (working), and again when you lift the straight leg up (stretching, the opposite direction).',
        memoryAid: { title: 'Same way, ligament. Opposite way, muscle', text: 'Active and passive hurt the same way: suspect the ligament or capsule. Active one way, passive the other way: suspect the muscle. Resisted hurts: muscle again.' },
        onTheCouch: 'If resisted knee bending hurts the hamstring and a passive straight leg raise does too, the pattern points to the hamstring muscle. If the pattern doesn’t fit, or the client is in a lot of pain, refer.',
        simpler: 'Resisted pain suggests muscle or tendon. Active and passive pain in the same direction suggests ligament or capsule. These patterns are a guide, not proof.',
      },
    ],
    questions: [
      {
        id: 'm18-q2-1',
        prompt: 'In a resisted test, what happens?',
        options: ['The client relaxes and you move the joint', 'The client pushes against your hand while the joint stays still', 'The client moves the joint on their own', 'You stretch the joint as far as it goes'],
        answer: 1,
        explanation: 'Push me: the client pushes and nothing moves (isometric). If the client relaxes while you move the joint, that’s passive. If they move it on their own, that’s active, and stretching to the end of range isn’t a resisted test.',
      },
      {
        id: 'm18-q2-2',
        prompt: 'Which is inert tissue in Cyriax’s system?',
        options: ['Biceps muscle', 'A ligament', 'The Achilles tendon', 'A hamstring muscle'],
        answer: 1,
        explanation: 'A ligament can’t contract, so it’s inert. Muscles are contractile, and so are their tendons, which is why the Achilles is the tempting wrong answer.',
      },
      {
        id: 'm18-q2-3',
        prompt: 'Active and passive movement both hurt in the same direction. What does that suggest?',
        options: ['Muscle', 'Inert tissue such as ligament or capsule', 'Nothing at all', 'DOMS'],
        answer: 1,
        explanation: 'Same way, ligament. Muscle is suggested by active one way and passive the opposite way, or by pain on resisted testing. A painful pattern isn’t nothing, and DOMS is a general ache after exercise.',
      },
      {
        id: 'm18-q2-4',
        prompt: 'How certain is the Cyriax pattern system?',
        options: ['It is proven and always right', 'It is a useful guide, but studies give mixed results', 'It has been banned', 'It only works on the knee'],
        answer: 1,
        explanation: 'A guide, not proof: studies of its accuracy are mixed, and different therapists often don’t agree on the results. It isn’t always right, it hasn’t been banned, and it is used for many joints, including the shoulder.',
      },
    ],
  },
  {
    id: 'm18-l3-red-flags',
    module: 18,
    code: '18.3',
    title: 'Red flags: when to stop and refer',
    minutes: 15,
    reviewed: true,
    sources: [RED_FLAGS, CANCER_FLAG, NIGHT_PAIN, CES, SCIATICA, DVT],
    sections: [
      {
        id: 'm18-l3-what',
        heading: 'What red flags are',
        paragraphs: [
          '**Red flags** are signs and symptoms that might mean something serious, such as cancer, infection, a fracture or nerve compression, is behind the pain.',
          'Examples include a history of cancer, unexplained weight loss, fever or chills, and pain that doesn’t improve. Age over 50 adds to concern when combined with others.',
          'Red flags are screening aids, not a diagnosis. Some matter on their own: past cancer was the strongest single flag for spinal cancer in a BMJ review. Others mean less alone: in one study night pain wasn’t linked to any particular diagnosis. Several together should raise your suspicion.',
        ],
        picture: 'A football linesman raising a red flag. For a small flag, the referee takes a closer look. For a big one, the whistle blows and the game stops, even if it’s the only flag up.',
        memoryAid: { title: 'Big flags stop the game', text: 'Some flags stop the game alone: numb saddle, new bladder or bowel changes, suspected DVT. Back pain with past cancer: GP before treatment. Other flags: ask more, and refer if unsure.' },
        onTheCouch: 'A client over 50 with back pain who mentions they’ve lost weight without trying, and had cancer in the past, needs to see their GP before you treat. You’re not diagnosing: you’re noticing and referring.',
        simpler: 'Red flags are warning signs of something serious, like a history of cancer, unexplained weight loss or fever. Some mean stop and refer even on their own. For others, ask more, and refer if unsure.',
      },
      {
        id: 'm18-l3-emergencies',
        heading: 'Two you must never miss',
        paragraphs: [
          '**Cauda equina syndrome**: the bundle of nerves at the bottom of the spinal cord gets squashed. Warning signs include numbness or pins and needles around the genitals, bottom or inner thighs (**saddle numbness**), changes in bladder or bowel control, and weakness or numbness in both legs. It is an emergency: send the client to A&E straight away, because delay can cause permanent damage.',
          '**Deep vein thrombosis** (**DVT**): a blood clot in a deep vein, usually in the leg. Signs include throbbing pain, swelling and warm skin in one leg, usually the calf or thigh. The NHS says to get an urgent GP appointment or call 111, and to call 999 if there is also breathlessness or chest pain, because the clot may have travelled to the lungs.',
          'Never massage a leg you suspect has a DVT.',
        ],
        picture: 'A horse’s tail (cauda equina is Latin for horse’s tail) wrapped round a saddle. And a single swollen, red, hot calf glowing like a warning light.',
        memoryAid: { title: 'Saddle, bladder, legs: A&E now. Hot calf: hands off', text: 'Numb saddle, bladder or bowel changes, or weak legs: send them to A&E now. One hot, swollen, painful calf: don’t touch, get it checked urgently.' },
        onTheCouch: 'If a client with back pain mentions numbness around their bottom or trouble passing urine, stop and tell them to go to A&E today. If one calf is hot, swollen and painful, don’t massage it: send them for urgent medical advice.',
        simpler: 'Cauda equina syndrome (numb saddle area, bladder or bowel changes, weak legs) needs A&E now. A DVT (one hot, swollen, painful leg) needs urgent help, and never massage it.',
      },
    ],
    questions: [
      {
        id: 'm18-q3-1',
        prompt: 'What is the best way to think about red flags?',
        options: ['Each one proves serious disease', 'They are screening aids: some stop treatment alone, others mean ask more', 'They don’t matter for massage therapists', 'Only doctors need to know them'],
        answer: 1,
        explanation: 'Big flags stop the game: a numb saddle, new bladder or bowel changes or a suspected DVT is enough alone. For others, ask more, and refer if unsure. A flag doesn’t prove disease, and massage therapists are often the first to notice, so they matter to you.',
      },
      {
        id: 'm18-q3-2',
        prompt: 'A client with back pain mentions numbness around their bottom and trouble passing urine. What should you do?',
        options: ['Massage the lower back gently', 'Book them in for next week', 'Tell them to go to A&E straight away', 'Suggest a hot bath'],
        answer: 2,
        explanation: 'Saddle numbness plus bladder changes are warning signs of cauda equina syndrome, an emergency. Gentle massage, waiting a week or a hot bath all lose precious time.',
      },
      {
        id: 'm18-q3-3',
        prompt: 'Which set of signs fits a DVT?',
        options: ['Aching in both calves after a long run', 'Throbbing pain, swelling and warm skin in one calf', 'Stiff hamstrings the day after sprinting', 'A bruise on the shin after a kick'],
        answer: 1,
        explanation: 'One hot, swollen, painful calf. Aching in both calves after a run is more likely a normal exercise ache, stiff hamstrings the next day sounds like DOMS, and a bruise after a kick has an obvious cause.',
      },
      {
        id: 'm18-q3-4',
        prompt: 'A client with a suspected DVT also becomes breathless with chest pain. What does the NHS advise?',
        options: ['Book a GP appointment for next week', 'Call 999', 'Massage the calf to move the clot', 'Rest and see how it goes'],
        answer: 1,
        explanation: 'Call 999: the clot may have travelled to the lungs. A GP next week is far too slow, massaging could make things worse, and waiting is dangerous.',
      },
    ],
  },
];
