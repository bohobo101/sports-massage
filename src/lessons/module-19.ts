import type { Lesson } from './types';

/**
 * Module 19: Massage techniques and physiology. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 * Memory aids are tied to the topic (B3x's rule, 9 Dec 2026).
 */
const MASSAGE = { title: 'Physiopedia, Massage', url: 'https://www.physio-pedia.com/Massage' };
const WEERAPONG = { title: 'Weerapong, Hume and Kolt, The mechanisms of massage and effects on performance, muscle recovery and injury prevention, Sports Medicine (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/15730338/' };
const GUO = { title: 'Guo and others, Massage alleviates delayed onset muscle soreness after strenuous exercise, Frontiers in Physiology', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5623674/' };
const WILTSHIRE = { title: 'Wiltshire and others, Massage impairs postexercise muscle blood flow and “lactic acid” removal, Medicine and Science in Sports and Exercise (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/19997015/' };
const DFM = { title: 'Physiopedia, Deep Friction Massage', url: 'https://www.physio-pedia.com/Deep_Friction_Massage' };
const DFM_REVIEW = { title: 'Systematic review of deep friction massage for tendinopathy (PubMed 22234925)', url: 'https://pubmed.ncbi.nlm.nih.gov/22234925/' };
const HK_STR = { title: 'Human Kinetics, How soft tissue release works (excerpt from Johnson, Soft Tissue and Trigger Point Release)', url: 'https://us.humankinetics.com/blogs/excerpt/how-soft-tissue-release-works' };
const HK_STR_FACTORS = { title: 'Human Kinetics, Factors to consider for soft tissue release treatments (excerpt from Sanderson, Soft Tissue Release)', url: 'https://us.humankinetics.com/blogs/excerpt/factors-to-consider-for-soft-tissue-release-str-treatments' };
const AJIMSHA = { title: 'Ajimsha and others, Effectiveness of myofascial release: systematic review of randomized controlled trials (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/25603749/' };
const FRANKE = { title: 'Franke and others, Muscle energy technique for non-specific low back pain, Cochrane', url: 'https://www.cochrane.org/evidence/CD009852_muscle-energy-technique-met-non-specific-low-back-pain' };
const WIKI_MET = { title: 'Wikipedia, Muscle energy technique', url: 'https://en.wikipedia.org/wiki/Muscle_energy_technique' };
const HINDLE = { title: 'Hindle and others, Proprioceptive neuromuscular facilitation (PNF): its mechanisms and effects on range of motion and muscular function, Journal of Human Kinetics', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3588663/' };

const STROKES = { title: 'Comparing the effects of two Swedish massage techniques on the vital signs and anxiety of healthy women', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4979265/' };
const MASSAGE_BMJ = { title: 'Massage therapies, BMJ (open access copy)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1071543/' };

export const MODULE_19_LESSONS: Lesson[] = [
  {
    id: 'm19-l1-strokes',
    module: 19,
    code: '19.1',
    title: 'The five classic strokes',
    minutes: 15,
    reviewed: true,
    sources: [MASSAGE, STROKES, MASSAGE_BMJ],
    sections: [
      {
        id: 'm19-l1-glide-knead',
        heading: 'Effleurage and petrissage',
        paragraphs: [
          '**Classic (Swedish) massage** uses five main strokes: **effleurage**, **petrissage**, **friction**, **tapotement** and **vibration**.',
          'Effleurage is a gliding, stroking movement over the skin, usually towards the heart. It doesn’t try to move the muscle underneath. It is the stroke you use most, especially to open and close a session. You can use your palm, a soft fist or the backs of your fingers.',
          'Petrissage is kneading: you compress, pick up and release the soft tissue. Variations include squeezing, picking up, rolling and wringing. Use it when you want a deeper effect than effleurage.',
        ],
        picture: 'Effleurage: smoothing out a tablecloth with flat hands. Petrissage: kneading a big lump of bread dough, squeezing, lifting and rolling it.',
        memoryAid: { title: 'Effleurage glides, petrissage kneads', text: 'The names are French. Effleurer means to skim lightly, so effleurage glides over the surface. Pétrir means to knead, so petrissage is the bread-dough stroke.' },
        onTheCouch: 'Start a pre-event or recovery massage with long effleurage strokes up the leg towards the heart to warm the area and let the client relax, then move into petrissage on the calf and quads.',
        simpler: 'Effleurage is a smooth gliding stroke, usually towards the heart. Petrissage is kneading: squeeze, lift and release the muscle.',
      },
      {
        id: 'm19-l1-rub-tap-shake',
        heading: 'Friction, tapotement and vibration',
        paragraphs: [
          'Friction is a small, firm rubbing movement, often circular or across the grain of the tissue, aimed at deeper structures. Avoid it on fresh or inflamed injuries.',
          'Tapotement is rhythmic percussion: hacking, clapping, beating or pounding, often with quick alternating hands.',
          'Vibration is a rapid shaking or trembling of a body part, used for a short time.',
        ],
        picture: 'Friction: rubbing a stubborn stain on a shirt with your thumb. Tapotement: a drummer tapping out a fast beat. Vibration: a jelly wobbling on a plate.',
        memoryAid: { title: 'Every Player Feels Tension Vanish', text: 'The five strokes in order: Effleurage, Petrissage, Friction, Tapotement, Vibration. Every Player Feels Tension Vanish.' },
        onTheCouch: 'Brisk tapotement and quick effleurage suit a pre-event massage, when you want the athlete to feel lively. Friction goes on a specific spot, and never over a fresh, hot, swollen injury.',
        simpler: 'Friction is small firm rubbing on one spot. Tapotement is rhythmic tapping or hacking. Vibration is fast shaking. Don’t use friction on a fresh, inflamed injury.',
      },
    ],
    questions: [
      {
        id: 'm19-q1-1',
        prompt: 'Which stroke is a gliding movement over the skin, usually towards the heart?',
        options: ['Petrissage', 'Effleurage', 'Tapotement', 'Friction'],
        answer: 1,
        explanation: 'Effleurage glides (effleurer, to skim). Petrissage kneads, tapotement taps, and friction is small firm rubbing in one spot.',
      },
      {
        id: 'm19-q1-2',
        prompt: 'Which stroke is like kneading bread dough?',
        options: ['Effleurage', 'Vibration', 'Petrissage', 'Tapotement'],
        answer: 2,
        explanation: 'Petrissage (pétrir, to knead): compress, pick up and release. Effleurage is the tempting one because it’s also a main stroke, but it glides over the surface. Vibration shakes and tapotement taps.',
      },
      {
        id: 'm19-q1-3',
        prompt: 'Hacking and clapping are types of which stroke?',
        options: ['Tapotement', 'Petrissage', 'Effleurage', 'Friction'],
        answer: 0,
        explanation: 'Tapotement is percussion, the drummer’s stroke. Petrissage includes wringing and rolling, not hacking. Effleurage glides and friction rubs.',
      },
      {
        id: 'm19-q1-4',
        prompt: 'Where should you avoid friction?',
        options: ['On a healthy, warmed-up calf', 'On a fresh or inflamed injury', 'On the back', 'Anywhere after effleurage'],
        answer: 1,
        explanation: 'Avoid friction on fresh or inflamed injuries, as you learned with PEACE in Module 16. A healthy calf or back can take friction, and following effleurage is the normal order, not a reason to avoid it.',
      },
    ],
  },
  {
    id: 'm19-l2-effects',
    module: 19,
    code: '19.2',
    title: 'What massage does to the body',
    minutes: 15,
    reviewed: true,
    sources: [WEERAPONG, GUO],
    sections: [
      {
        id: 'm19-l2-four-ways',
        heading: 'Four possible ways massage works',
        paragraphs: [
          'A well-known review by Weerapong, Hume and Kolt sorted the proposed effects of massage into four groups.',
          '**Biomechanical**: pressure may make muscle more compliant (less stiff), increasing **range of motion**.',
          '**Physiological**: pressure may increase blood flow, rubbing may warm the muscle, and changes in heart rate, blood pressure and stress hormones may bring on a relaxed state.',
          '**Neurological**: depending on the technique, massage may make the nerves to the muscle more or less excitable.',
          '**Psychological**: less anxiety and better mood, which help relaxation.',
          'The authors were honest: many of these mechanisms are proposed rather than proven, and there is little scientific data on massage improving performance.',
        ],
        picture: 'Four doors into the same massage room, labelled Body, Blood, Brain and Mood. Some doors have a sign saying “proven”, and others say “we think so”.',
        memoryAid: { title: 'Body, blood, brain, mood', text: 'Biomechanical (body tissue), physiological (blood and heat), neurological (brain and nerves), psychological (mood). Four doors, not all fully proven.' },
        onTheCouch: 'When a client asks how massage helps, you can say it may ease stiffness, help them relax and lift their mood, and reduce soreness, without promising things the evidence doesn’t show.',
        simpler: 'Massage may work in four ways: on the tissue (less stiffness), on blood flow and warmth, on the nerves, and on mood. Many of these are still being researched.',
      },
      {
        id: 'm19-l2-soreness',
        heading: 'Where the evidence is strongest: soreness',
        paragraphs: [
          'The best support for sports massage is for muscle soreness. You met the Guo review in Module 17: massage after hard exercise was linked with less soreness at 24, 48 and 72 hours.',
          'That same review also found better muscle strength after massage. The older Weerapong review had found reduced soreness but no effect on lost muscle function, so the research is still developing.',
          'The psychological side counts too. A client who feels relaxed and looked after is in a better place to recover.',
        ],
        picture: 'A runner the day after a marathon, groaning on the stairs on one side. On the other side, a runner who had a massage, still stiff but walking down a bit more comfortably.',
        memoryAid: { title: 'Sore? Massage scores', text: 'The strongest evidence for sports massage is for soreness after hard exercise. That’s where it scores best.' },
        onTheCouch: 'Recovery massage the day after a race is a good use of your skills. Keep the pressure comfortable on sore muscles: you are easing soreness, not trying to break anything down.',
        simpler: 'The best evidence for sports massage is that it reduces muscle soreness after hard exercise. Effects on performance are less certain.',
      },
    ],
    questions: [
      {
        id: 'm19-q2-1',
        prompt: 'Which group of effects covers reduced anxiety and better mood?',
        options: ['Biomechanical', 'Physiological', 'Neurological', 'Psychological'],
        answer: 3,
        explanation: 'Psychological: the mood door. Biomechanical is about tissue stiffness, physiological about blood flow and warmth, and neurological about nerve excitability.',
      },
      {
        id: 'm19-q2-2',
        prompt: 'According to Weerapong and colleagues, how well proven are the mechanisms of massage?',
        options: ['Fully proven', 'Many are proposed, with little data on performance', 'Disproved completely', 'Only proven for the neck'],
        answer: 1,
        explanation: 'Many are proposed rather than proven, and there is little data on performance. “Fully proven” overstates it and “disproved” understates it. Nothing in the review limits it to the neck.',
      },
      {
        id: 'm19-q2-3',
        prompt: 'Where is the evidence for sports massage strongest?',
        options: ['Making athletes run faster', 'Reducing muscle soreness after hard exercise', 'Curing tendinopathy', 'Removing lactic acid'],
        answer: 1,
        explanation: 'Sore? Massage scores. Running faster isn’t well supported, tendinopathy needs load management, and lactic acid is next lesson’s myth.',
      },
      {
        id: 'm19-q2-4',
        prompt: 'Which is a proposed biomechanical effect of massage?',
        options: ['Better mood', 'Less muscle stiffness and more range of motion', 'Increased nerve excitability', 'Lower anxiety'],
        answer: 1,
        explanation: 'Biomechanical is the body tissue door: more compliant muscle, less stiffness, more range. Mood and anxiety are psychological, and nerve excitability is neurological.',
      },
    ],
  },
  {
    id: 'm19-l3-myths',
    module: 19,
    code: '19.3',
    title: 'Massage myths and honest claims',
    minutes: 15,
    reviewed: true,
    sources: [WILTSHIRE, DFM, DFM_REVIEW],
    sections: [
      {
        id: 'm19-l3-lactic',
        heading: 'Myth: massage flushes out lactic acid',
        paragraphs: [
          'Many people believe massage speeds up blood flow and flushes **lactic acid** out of tired muscles.',
          'Wiltshire and colleagues tested this in 2010. Twelve people did hard handgrip exercise, then recovered with rest, light exercise or massage (effleurage and petrissage). Blood flow in the forearm was highest with passive rest and lowest with massage, and massage slowed the removal of **lactate**.',
          'It was a small study of the forearm, and it measured blood flow and lactate rather than how people felt or performed. But it’s a good reason not to promise clients that massage “flushes out lactic acid”.',
        ],
        picture: 'A massage therapist with a plunger trying to flush lactic acid out of a leg, while a scientist with a clipboard shakes their head.',
        memoryAid: { title: 'Massage doesn’t flush', text: 'In the Wiltshire study, massage lowered forearm blood flow and slowed lactate removal. Remember from Module 17: lactate has an alibi for DOMS anyway.' },
        onTheCouch: 'If a client says “flush out my lactic acid”, explain kindly that lactate clears on its own, and that massage helps with soreness and relaxation instead.',
        simpler: 'Massage doesn’t flush out lactic acid. One study found it actually slowed lactate removal compared with rest. Lactate clears by itself anyway.',
      },
      {
        id: 'm19-l3-friction',
        heading: 'Deep friction: popular, but unproven',
        paragraphs: [
          '**Deep friction** massage, made famous by James Cyriax (Module 18), is used on tendons and ligaments. The idea is to keep tissue mobile and stop scar tissue sticking where it shouldn’t.',
          'A systematic review of deep friction for tendinopathy found some benefit alongside other treatments, but nobody has shown that friction works on its own. The studies were too different to combine, and therapists don’t all apply it the same way.',
          'That doesn’t mean never use it. It means be honest that the evidence is limited, and use it as one part of a plan alongside loading exercise.',
        ],
        picture: 'A shiny bottle labelled “Deep Friction: works wonders!” with a tiny print underneath reading “not proven on its own”.',
        memoryAid: { title: 'Popular is not proven', text: 'Lots of therapists use deep friction, but popularity isn’t evidence. Check the label before you make the claim.' },
        onTheCouch: 'If you use friction on an old tennis elbow, tell the client it may help as part of their plan, alongside the loading exercises from their physio, rather than promising it will fix it.',
        simpler: 'Deep friction is widely used on tendons and ligaments, but nobody has shown that it works on its own. Use it honestly, as one part of a plan.',
      },
    ],
    questions: [
      {
        id: 'm19-q3-1',
        prompt: 'What did Wiltshire and colleagues find about massage after hard exercise?',
        options: ['It doubled blood flow', 'It lowered forearm blood flow and slowed lactate removal compared with rest', 'It had no effect at all', 'It removed all lactate within a minute'],
        answer: 1,
        explanation: 'Massage doesn’t flush: blood flow and lactate removal were lower with massage than with passive rest. Doubling blood flow is the myth they were testing, and “no effect” misses that it actually slowed removal.',
      },
      {
        id: 'm19-q3-2',
        prompt: 'A client asks you to “flush out the lactic acid”. What is the most honest reply?',
        options: ['“Yes, that’s exactly what massage does”', '“Lactate clears on its own. Massage can help with soreness and relaxation”', '“Lactic acid causes all muscle pain”', '“You need a sports drink instead”'],
        answer: 1,
        explanation: 'Be honest: lactate clears by itself, and massage’s real strengths are soreness and relaxation. Agreeing repeats the myth, lactic acid doesn’t cause DOMS, and a sports drink isn’t the answer.',
      },
      {
        id: 'm19-q3-3',
        prompt: 'What did a systematic review say about deep friction massage for tendinopathy?',
        options: ['Strong evidence that it works', 'Some benefit alongside other treatments, but not shown to work on its own', 'It is dangerous and banned', 'It works better than exercise'],
        answer: 1,
        explanation: 'Popular is not proven: there was some benefit at the elbow and shoulder alongside other treatments, but friction hasn’t been shown to work on its own. That isn’t strong evidence, it isn’t banned, and the review didn’t show it beats exercise.',
      },
      {
        id: 'm19-q3-4',
        prompt: 'What was a limitation of the Wiltshire study?',
        options: ['It used thousands of people', 'It was a small forearm study that measured blood flow and lactate, not how people felt or performed', 'It didn’t use massage', 'It was done on horses'],
        answer: 1,
        explanation: 'Twelve people, forearm handgrip exercise, and it measured blood flow and lactate. It certainly used massage (effleurage and petrissage), on people, not horses.',
      },
    ],
  },
  {
    id: 'm19-l4-advanced',
    module: 19,
    code: '19.4',
    title: 'Advanced techniques',
    minutes: 15,
    reviewed: true,
    sources: [HK_STR, HK_STR_FACTORS, AJIMSHA, FRANKE, WIKI_MET, HINDLE],
    sections: [
      {
        id: 'm19-l4-str-mfr',
        heading: 'Soft tissue release and myofascial release',
        paragraphs: [
          '**Soft tissue release (STR)** targets one tight part of a muscle. When you stretch a whole muscle, the bendier parts do most of the stretching, and the tight spot may hardly change.',
          'So you **lock** part of the muscle: press it against the structures underneath with your thumbs, fingers, upper body or a massage tool. The lock acts like a **false insertion point**, so only the tissue between your lock and the end of the muscle stretches.',
          'Then the joint moves to take that tissue into stretch. In passive STR, you move the client’s body. In active STR, the client makes the movement themselves.',
          '**Myofascial release (MFR)** is slower and gentler: a low-load, long-duration stretch of the muscle and its fascia (Module 10). A 2015 review of trials found the research mixed in quality and results, though newer studies looked encouraging.',
        ],
        picture: 'STR: pinning a long elastic band to the table with your thumb, then pulling one end. Only the bit past your thumb stretches. MFR: easing cling film off a bowl, slowly, so it doesn’t tear.',
        memoryAid: { title: 'Lock, then stretch', text: 'STR is like a guitarist pressing one string onto a fret, so only that short length plays. Lock, then stretch. MFR is the slow one: low load, long time.' },
        onTheCouch: 'For a tight lower calf, lock the soleus low on the leg, then bring the client’s foot up towards their shin. Move the lock further down and repeat to work along the muscle.',
        simpler: 'STR: press and hold one part of the muscle, then stretch it, so only the bit past your lock stretches. MFR: a gentle, slow, long stretch of muscle and fascia. The evidence for MFR is mixed.',
      },
      {
        id: 'm19-l4-met-pnf',
        heading: 'Muscle energy and PNF: the client helps',
        paragraphs: [
          'Some techniques use the client’s own muscles. In **muscle energy technique (MET)**, which came from osteopathy, the client contracts a muscle against your resistance. Then you help stretch and relax it.',
          'There are two main types. In **post-isometric relaxation**, the tight muscle itself pushes against you without moving. In **reciprocal inhibition**, the opposite muscle (the antagonist) does the work, which helps the tight one relax.',
          '**PNF stretching** (proprioceptive neuromuscular facilitation) works in a similar way. In **contract-relax**, you take the muscle into stretch, the client pushes against the stretch without moving, then relaxes while you stretch it a little further. **Contract-relax-antagonist-contract** adds a push with the opposite muscle at the end.',
          'Be honest about the science. A Cochrane review found no convincing evidence that MET works on its own for low back pain. A review of PNF found it does improve range of motion, but why it works is still unproven. Done just before exercise, PNF can lower muscle performance, so it suits after training better than pre-event.',
        ],
        picture: 'A gentle tug of war: the client pulls for a few seconds, lets go, and the rope (their muscle) gives you a little more slack.',
        memoryAid: { title: 'Make Effort, Then stretch; Push, Nap, Further', text: 'MET: the client Makes Effort, Then you stretch. PNF: they Push, the muscle has a little Nap (relaxes), then you stretch it Further.' },
        onTheCouch: 'After a match, raise a client’s straight leg until they feel a hamstring stretch. Ask them to push their heel gently down into your shoulder for a few seconds, then relax and breathe out while you ease the leg a little higher.',
        simpler: 'MET and PNF both ask the client to push against you, then relax, so you can stretch a bit further. There’s little evidence that MET works on its own, and PNF just before exercise can lower performance.',
      },
    ],
    questions: [
      {
        id: 'm19-q4-1',
        prompt: 'In soft tissue release, what does your lock do?',
        options: ['It creates a false insertion point, so only part of the muscle stretches', 'It makes the whole muscle stretch evenly', 'It stops the joint moving at all', 'It warms the muscle like effleurage'],
        answer: 0,
        explanation: 'Lock, then stretch: only the tissue past your lock stretches. Stretching the whole muscle is the problem STR solves, the joint has to move for the stretch to happen, and warming is effleurage’s job.',
      },
      {
        id: 'm19-q4-2',
        prompt: 'In post-isometric relaxation, which muscle pushes against you?',
        options: ['The tight muscle itself', 'The opposite muscle (the antagonist)', 'No muscle: the client stays fully relaxed', 'A muscle on the other side of the body'],
        answer: 0,
        explanation: 'In post-isometric relaxation the tight muscle contracts without moving. The antagonist is tempting, but that’s reciprocal inhibition. MET always uses the client’s own effort, so it isn’t fully passive.',
      },
      {
        id: 'm19-q4-3',
        prompt: 'Which technique uses a low-load, long-duration stretch of muscle and fascia?',
        options: ['Soft tissue release', 'Myofascial release', 'Contract-relax', 'Tapotement'],
        answer: 1,
        explanation: 'MFR is the slow one: low load, long time. STR is tempting because it also stretches, but it uses a lock. Contract-relax uses a push from the client, and tapotement is quick tapping.',
      },
      {
        id: 'm19-q4-4',
        prompt: 'A sprinter asks for PNF stretching just before their race. Why might you suggest after training instead?',
        options: ['PNF flushes out the lactate they need for the race', 'PNF only works on cold muscles', 'PNF just before exercise can lower muscle performance', 'PNF must always follow deep friction'],
        answer: 2,
        explanation: 'A review found PNF before exercise reduced muscle performance, but not when done after. Massage and stretching don’t flush lactate (lesson 19.3), and PNF needs neither cold muscles nor friction first.',
      },
    ],
  },
];
