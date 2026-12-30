import type { Lesson } from './types';

/**
 * Module 20: Treatment planning. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 * Memory aids are tied to the topic (B3x's rule, 9 Dec 2026).
 */
const SMART = { title: 'Physiopedia, SMART Goals', url: 'https://www.physio-pedia.com/SMART_Goals' };
const GOALS = { title: 'Physiopedia, Goal Setting in Rehabilitation', url: 'https://www.physio-pedia.com/Goal_Setting_in_Rehabilitation' };
const BRUMMITT = { title: 'Brummitt, The role of massage in sports performance and rehabilitation, North American Journal of Sports Physical Therapy', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2953308/' };
const MINE = { title: 'Mine, Lei and Nakayama, Is pre-performance massage effective to improve maximal muscle strength and functional performance?, International Journal of Sports Physical Therapy', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6159489/' };
const DAKIC = { title: 'Dakić and others, The effects of massage therapy on sport and exercise performance: a systematic review, Sports', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10302181/' };
const HEALING = { title: 'Physiopedia, Soft Tissue Healing', url: 'https://www.physio-pedia.com/Soft_Tissue_Healing' };
const PEACE = { title: 'Dubois and Esculier, Soft-tissue injuries simply need PEACE and LOVE, British Journal of Sports Medicine', url: 'https://bjsm.bmj.com/content/54/2/72.full' };

const GOAL_REVIEW = { title: 'Levack and others, Goal setting for adults with acquired disability participating in rehabilitation, Cochrane review (PubMed 26189709)', url: 'https://pubmed.ncbi.nlm.nih.gov/26189709/' };
const SMART_GUIDE = { title: 'Bovend’Eerdt and others, Writing SMART rehabilitation goals: a practical guide (PubMed 19237435)', url: 'https://pubmed.ncbi.nlm.nih.gov/19237435/' };
const SOAP_WIKI = { title: 'Wikipedia, SOAP note', url: 'https://en.wikipedia.org/wiki/SOAP_note' };
const MUSCLE_HEALING = { title: 'Treatment of Skeletal Muscle Injury: A Review (2012), ISRN Orthopedics', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4063193/' };

export const MODULE_20_LESSONS: Lesson[] = [
  {
    id: 'm20-l1-goals',
    module: 20,
    code: '20.1',
    title: 'Setting goals with the client',
    minutes: 15,
    reviewed: true,
    sources: [GOALS, SMART, GOAL_REVIEW, SMART_GUIDE, SOAP_WIKI],
    sections: [
      {
        id: 'm20-l1-why-goals',
        heading: 'Why goals come first',
        paragraphs: [
          'A **treatment plan** starts with a goal. Goal setting points treatment towards a specific outcome. It may help people feel better and more confident, though a large review rated that evidence as very low quality, and it couldn’t say whether goals speed up physical recovery.',
          'Goal setting is a negotiation between you and the client (and sometimes their family or coach). It isn’t something you decide for them.',
          'Your assessment from Module 18 feeds straight into this: the client’s story and your findings tell you what is realistic.',
        ],
        picture: 'A satnav. Before it can plan a route, you have to type in a destination. No destination, no route.',
        memoryAid: { title: 'Destination before route', text: 'Agree where you’re going (the goal) with the client before you plan how to get there (the treatment).' },
        onTheCouch: 'Ask “What would you like to be able to do that you can’t do now?” A footballer might say “play 90 minutes without my hamstring tightening”. That’s their destination.',
        simpler: 'Agree a goal with the client before planning treatment. Goals are set together, not handed to the client.',
      },
      {
        id: 'm20-l1-smart',
        heading: 'Making goals SMART',
        paragraphs: [
          'A popular way to write goals is **SMART**: Specific, Measurable, Achievable, Relevant and Time-bound.',
          'One practical method builds a goal from up to four parts: the activity, any support needed, a measure of performance, and the time to get there.',
          '“Feel better” is a wish. “Run 5 km without calf pain within 6 weeks” is a SMART goal.',
        ],
        picture: 'A dartboard with a dart labelled “run 5 km pain-free in 6 weeks” in the bullseye, while “feel better” has missed the board completely.',
        memoryAid: { title: 'SMART hits the bullseye', text: 'Specific, Measurable, Achievable, Relevant, Time-bound. If you can’t tell when you’ve hit it, it isn’t SMART.' },
        onTheCouch: 'Write the SMART goal in the Plan part of your SOAP notes, and check progress against it at each session.',
        simpler: 'SMART goals are Specific, Measurable, Achievable, Relevant and Time-bound, like “run 5 km without calf pain within 6 weeks”.',
      },
    ],
    questions: [
      {
        id: 'm20-q1-1',
        prompt: 'What does the M in SMART stand for?',
        options: ['Massage', 'Measurable', 'Muscle', 'Motivating'],
        answer: 1,
        explanation: 'Measurable: you can tell when you’ve hit it. Motivating sounds plausible but isn’t in SMART, and massage and muscle are just topic words.',
      },
      {
        id: 'm20-q1-2',
        prompt: 'Which is a SMART goal?',
        options: ['Feel better', 'Get fitter soon', 'Run 5 km without calf pain within 6 weeks', 'Have lots of massages'],
        answer: 2,
        explanation: 'It is specific, measurable and has a time limit. “Feel better” and “get fitter soon” can’t be measured, and “have lots of massages” is a treatment, not an outcome.',
      },
      {
        id: 'm20-q1-3',
        prompt: 'Who sets the goals in treatment planning?',
        options: ['The therapist alone', 'The client and therapist together', 'The client’s coach alone', 'Nobody: goals aren’t needed'],
        answer: 1,
        explanation: 'Goal setting is a negotiation between the therapist and the client, sometimes with family or a coach too. Deciding alone, either way, misses the other person’s view, and goals do matter.',
      },
      {
        id: 'm20-q1-4',
        prompt: 'In SOAP notes, where does the client’s goal fit best?',
        options: ['Subjective only', 'Objective', 'Plan', 'It shouldn’t be written down'],
        answer: 2,
        explanation: 'The Plan sets out what happens next and what you’re aiming for. The goal may come from what the client says (Subjective), but it belongs in the plan. Objective is for your findings.',
      },
    ],
  },
  {
    id: 'm20-l2-timing',
    module: 20,
    code: '20.2',
    title: 'Timing: pre-event, post-event and between events',
    minutes: 15,
    reviewed: true,
    sources: [BRUMMITT, MINE, DAKIC],
    sections: [
      {
        id: 'm20-l2-pre',
        heading: 'Before the event',
        paragraphs: [
          'Sports massage research is usually grouped by timing: before an event, during performance, recovery afterwards, and rehabilitation of injuries.',
          'A 2018 review by Mine and colleagues found no evidence that massage before activity improves **maximal strength**, sprint or jump performance in young healthy people.',
          'Longer **pre-event** massage (more than about 9 minutes) tended to make strength, sprint and jump results worse. So pre-event massage should be short and should not be relied on to boost performance.',
        ],
        picture: 'A sprinter on the start line, half asleep on a massage couch after a long, slow, relaxing massage, while the others are already off down the track.',
        memoryAid: { title: 'Before the race, short and pacey', text: 'Pre-event: keep it short. Long massages before sprinting or jumping tended to make performance worse.' },
        onTheCouch: 'At a race, a pre-event massage should be brief and brisk, never a long, deep, relaxing session. Don’t try new techniques on an athlete just before they compete.',
        simpler: 'Massage before an event doesn’t seem to improve strength, sprinting or jumping, and long massages may make them worse. Keep pre-event massage short.',
      },
      {
        id: 'm20-l2-post',
        heading: 'After the event and in between',
        paragraphs: [
          'After hard exercise is where massage has the best support: reduced soreness (Guo, Module 17).',
          'A 2023 review by Dakić and colleagues concluded that using massage directly to improve performance is questionable. It may help more indirectly, by helping athletes recover, relax and stay focused.',
          'An older review by Brummitt found that evidence for sports massage is scarce, so plans should be based on what the client needs and how they respond, not on big promises.',
        ],
        picture: 'A runner crossing the finish line straight into a comfy chair, with a sign saying “recovery zone: this is where massage shines”.',
        memoryAid: { title: 'After the race is massage’s place', text: 'The best evidence is for soreness after hard exercise. Massage helps athletes recover and relax more than it boosts performance.' },
        onTheCouch: 'For a regular client with weekly training, book recovery sessions after their hardest days. Ask how they felt afterwards and adjust next time.',
        simpler: 'Massage is most useful after hard exercise, for soreness and relaxation. It doesn’t directly improve performance much.',
      },
    ],
    questions: [
      {
        id: 'm20-q2-1',
        prompt: 'What did the Mine review find about massage before activity in young healthy people?',
        options: ['It greatly improves sprint speed', 'No evidence it improves strength, sprint or jump performance', 'It doubles jump height', 'It prevents all injuries'],
        answer: 1,
        explanation: 'No evidence of improvement, and longer massages tended to make things worse. The other options are hopeful claims the review didn’t support.',
      },
      {
        id: 'm20-q2-2',
        prompt: 'What tended to happen with pre-event massage longer than about 9 minutes?',
        options: ['Better results', 'Worse strength, sprint and jump results', 'No change at all', 'Fewer injuries'],
        answer: 1,
        explanation: 'Longer pre-event massage tended to have negative effects. That’s why “before the race, short and pacey”. The review didn’t find better results or fewer injuries.',
      },
      {
        id: 'm20-q2-3',
        prompt: 'According to Dakić and colleagues, how does massage help athletes most?',
        options: ['Directly boosting performance', 'Indirectly, by helping recovery, relaxation and focus', 'Building muscle', 'Replacing training'],
        answer: 1,
        explanation: 'Indirectly: recovery, relaxation and focus. Directly boosting performance was judged questionable, and massage doesn’t build muscle or replace training.',
      },
      {
        id: 'm20-q2-4',
        prompt: 'A sprinter asks for a 30-minute deep massage just before their race. What fits the evidence best?',
        options: ['Do it: longer is better', 'Suggest a short, brisk session instead, and save longer work for after', 'Use deep friction on the hamstring', 'Refuse any massage at all'],
        answer: 1,
        explanation: 'Short and pacey before, longer work after. Long pre-event massage tended to worsen sprint results, deep friction before a race isn’t sensible, and a brief session is fine.',
      },
    ],
  },
  {
    id: 'm20-l3-putting-together',
    module: 20,
    code: '20.3',
    title: 'Matching treatment to the healing stage',
    minutes: 15,
    reviewed: true,
    sources: [HEALING, PEACE, MUSCLE_HEALING],
    sections: [
      {
        id: 'm20-l3-stage',
        heading: 'Let the healing stage choose',
        paragraphs: [
          'The healing phases from Module 16 are your best guide to what to do.',
          'In the first days (bleeding and **inflammation**, peaking at 1 to 3 days), follow **PEACE**: protect the area, and avoid deep work on it. You can still work on other areas.',
          'During **proliferation** (from about 24 to 48 hours up to 2 to 3 weeks), new tissue is being laid down. It is still the weaker type III collagen, so work gently around the area. A few days after the injury, start **LOVE** gently: pain-free movement and exercise.',
          '**Remodelling** then carries on for a long time. This is when the tissue is ready for firmer hands-on work, while the load and exercise of LOVE carry on.',
        ],
        picture: 'A building site. In the first days, there’s a “keep out” sign round the wet concrete. Later the builders are working and you can help carefully. Months on, the decorators are in and you can get stuck in.',
        memoryAid: { title: 'Wet concrete, keep off', text: 'First days: PEACE. After a few days: start LOVE gently. Weeks to months: firmer hands-on work.' },
        onTheCouch: 'Always ask when an injury happened. A hamstring strain from yesterday means no deep work on it. One from three months ago, now in remodelling, can be treated more firmly alongside their strengthening.',
        simpler: 'Use the healing stage to choose treatment. Fresh injuries: protect and avoid deep work. After a few days: start gentle movement. Older injuries in remodelling: more hands-on work alongside exercise.',
      },
      {
        id: 'm20-l3-review',
        heading: 'Treat, review, adjust',
        paragraphs: [
          'A plan is never fixed. At each session, check progress against the SMART goal and reassess.',
          'If things are improving, keep going and progress. If they aren’t, change the plan or refer.',
          'This loop of assess, plan, treat and review is what turns a massage into a treatment.',
        ],
        picture: 'A satnav recalculating: “You have left the planned route. Recalculating.” The destination stays the same, but the route changes.',
        memoryAid: { title: 'Recalculating', text: 'Assess, plan, treat, review. If you’re off route, recalculate: change the plan or refer, but keep the destination.' },
        onTheCouch: 'If a client’s calf pain is no better after a few sessions, don’t just repeat the same massage. Reassess, think about load and red flags, and refer to a physio or GP if needed.',
        simpler: 'Check progress every session. If it’s working, carry on. If not, change the plan or refer.',
      },
    ],
    questions: [
      {
        id: 'm20-q3-1',
        prompt: 'A client strained their calf yesterday. What fits best?',
        options: ['Deep work right on the strain', 'PEACE, no deep work on the area, and you can work elsewhere', 'Tapotement on the calf', 'Tell them to sprint it off'],
        answer: 1,
        explanation: 'Wet concrete, keep off: a day-old injury needs protecting. Deep work and tapotement on it go against PEACE, and sprinting would load it far too early.',
      },
      {
        id: 'm20-q3-2',
        prompt: 'When is tissue ready for firmer hands-on work alongside exercise?',
        options: ['In the first hour', 'At the peak of inflammation', 'During remodelling, weeks to months later', 'Never'],
        answer: 2,
        explanation: 'Remodelling is when the decorators are in. The first hour and the 1 to 3 day inflammation peak are the PEACE stage, and “never” ignores that old injuries benefit from work.',
      },
      {
        id: 'm20-q3-3',
        prompt: 'After several sessions, a client isn’t improving. What should you do?',
        options: ['Repeat exactly the same massage', 'Reassess, change the plan or refer', 'Press harder', 'Stop seeing them without explanation'],
        answer: 1,
        explanation: 'Recalculating: reassess, then change the plan or refer. Repeating or pressing harder ignores the warning, and dropping the client leaves them without help.',
      },
      {
        id: 'm20-q3-4',
        prompt: 'What is the right order of the treatment loop?',
        options: ['Treat, assess, plan, review', 'Assess, plan, treat, review', 'Plan, treat, assess, review', 'Review, treat, plan, assess'],
        answer: 1,
        explanation: 'Assess, plan, treat, review. Treating before assessing is the tempting shortcut, but you need the clues before you choose the route.',
      },
    ],
  },
];
