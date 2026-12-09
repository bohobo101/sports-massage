import type { Lesson } from './types';

/**
 * Module 17: Common sports injuries. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 * Memory aids are tied to the topic (B3x's rule, 9 Dec 2026).
 */
const NHS = { title: 'NHS, Sprains and strains', url: 'https://www.nhs.uk/conditions/sprains-and-strains/' };
const HAMSTRING = { title: 'Physiopedia, Hamstring Strain', url: 'https://www.physio-pedia.com/Hamstring_Muscle_Strain' };
const SPRAIN = { title: 'Physiopedia, Ligament Sprain', url: 'https://www.physio-pedia.com/Ligament_Sprain' };
const ATFL = { title: 'Physiopedia, Anterior Talo-Fibular Ligament (ATFL)', url: 'https://www.physio-pedia.com/Anterior_Talo-Fibular_Ligament_(ATFL)' };
const ANKLE = { title: 'Physiopedia, Management of Lateral Ankle Sprains', url: 'https://www.physio-pedia.com/Management_of_Lateral_Ankle_Sprains' };
const CONTINUUM = { title: 'Cook and Purdam, Is tendon pathology a continuum?, British Journal of Sports Medicine', url: 'https://bjsm.bmj.com/content/43/6/409' };
const KHAN = { title: 'Khan and others, Histopathology of common tendinopathies, Sports Medicine (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/10418074/' };
const DOMS = { title: 'Wikipedia, Delayed onset muscle soreness', url: 'https://en.wikipedia.org/wiki/Delayed_onset_muscle_soreness' };
const GUO = { title: 'Guo and others, Massage alleviates delayed onset muscle soreness after strenuous exercise, Frontiers in Physiology', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5623674/' };

export const MODULE_17_LESSONS: Lesson[] = [
  {
    id: 'm17-l1-strains',
    module: 17,
    code: '17.1',
    title: 'Muscle strains',
    minutes: 15,
    reviewed: true,
    sources: [NHS, HAMSTRING],
    sections: [
      {
        id: 'm17-l1-strain-or-sprain',
        heading: 'Strain or sprain?',
        paragraphs: [
          'These two words sound almost the same, and people mix them up all the time. A **strain** is an overstretched or torn muscle (a “pulled muscle”). A **sprain** is a torn or twisted **ligament**, the tissue that holds a joint together.',
          'The NHS says strains are most common in the feet, legs and back. Sprains are most common in the wrists, ankles, thumbs and knees.',
          'Both can give pain, tenderness, weakness, swelling or bruising, difficulty using the area, and muscle spasm or cramping. Because the symptoms overlap so much, where it hurts and how it happened are your best clues.',
        ],
        picture: 'A tug-of-war rope (strain: muscles pull) next to a twisted door hinge (sprain: the joint gets wrenched).',
        memoryAid: { title: 'T for Tug, P for Pivot', text: 'sTrain has a T for Tug: the muscle got pulled too far. sPrain has a P for Pivot: the joint got wrenched round and its ligament tore. You strain a muscle, you sprain a joint.' },
        onTheCouch: 'At consultation, ask “What were you doing when it happened?” A sudden sprint points to a muscle strain. A rolled ankle or a twisted knee points to a ligament sprain.',
        simpler: 'A strain is a pulled or torn muscle. A sprain is a twisted or torn ligament at a joint. The symptoms are similar, so ask where it hurts and how it happened.',
      },
      {
        id: 'm17-l1-grades',
        heading: 'Grades of strain, and the famous hamstring',
        paragraphs: [
          'Strains are usually graded from 1 to 3. Grade 1: just a few fibres are damaged, and strength is rarely affected. Grade 2: a partial tear. Grade 3: a complete tear, sometimes with a lump of muscle above a dip where the tear is.',
          'Newer systems such as the **British Athletics Muscle Injury Classification** use MRI scans to grade more precisely. The simple 1 to 3 scale is still what most clients will have heard.',
          'The hamstrings are a classic example. In sprinters, the long head of **biceps femoris** is the most commonly injured. Strains often happen when a muscle is overloaded while it is lengthening (an **eccentric contraction**, from Module 4).',
        ],
        picture: 'A rope with three levels of damage. Grade 1: a few threads frayed. Grade 2: half the rope torn. Grade 3: snapped clean in two, with the ends bunched up.',
        memoryAid: { title: 'Frayed, half, snapped', text: 'Grade 1, a few threads frayed. Grade 2, torn halfway. Grade 3, snapped right through. The bigger the number, the bigger the tear.' },
        onTheCouch: 'A sudden sharp pain at the back of the thigh while sprinting is a classic hamstring strain. If you can feel a gap or a bunched-up lump, or the client can’t walk normally, that may be a grade 3: don’t treat, refer.',
        simpler: 'Grade 1 is a few damaged fibres, grade 2 a partial tear, grade 3 a complete tear. The long head of biceps femoris is the hamstring that sprinters strain most often.',
      },
    ],
    questions: [
      {
        id: 'm17-q1-1',
        prompt: 'Which tissue is injured in a strain?',
        options: ['Ligament', 'Muscle', 'Bone', 'Cartilage'],
        answer: 1,
        explanation: 'Muscle: sTrain has a T for Tug, the pulled muscle. Ligament is the tempting one, but that’s a sprain. Bone injuries are fractures, and cartilage isn’t what “strain” means.',
      },
      {
        id: 'm17-q1-2',
        prompt: 'What is a grade 3 strain?',
        options: ['A few damaged fibres', 'A partial tear', 'A complete tear', 'Muscle soreness the day after exercise'],
        answer: 2,
        explanation: 'A complete tear: snapped right through. A few fibres is grade 1 and a partial tear is grade 2. Next-day soreness is DOMS, coming up in Lesson 17.4.',
      },
      {
        id: 'm17-q1-3',
        prompt: 'In sprinters, which hamstring is most commonly strained?',
        options: ['Semitendinosus', 'Semimembranosus', 'Long head of biceps femoris', 'Gluteus maximus'],
        answer: 2,
        explanation: 'The long head of biceps femoris. Semitendinosus and semimembranosus are the other two hamstrings, so they’re tempting, but they’re injured less often in sprinting. Gluteus maximus isn’t a hamstring at all.',
      },
      {
        id: 'm17-q1-4',
        prompt: 'A client felt a sudden pain at the back of the thigh while sprinting and you can feel a gap in the muscle. What should you do?',
        options: ['Deep massage to break up the tear', 'Stretch it hard', 'Don’t treat; refer, as it may be a complete tear', 'Tell them it’s just DOMS'],
        answer: 2,
        explanation: 'A gap suggests a grade 3 tear, which needs medical assessment. Deep massage and hard stretching could make a fresh tear worse. DOMS comes on gradually after exercise, not as a sudden sharp pain.',
      },
    ],
  },
  {
    id: 'm17-l2-sprains',
    module: 17,
    code: '17.2',
    title: 'Ligament sprains and the rolled ankle',
    minutes: 15,
    reviewed: true,
    sources: [SPRAIN, ATFL, ANKLE, NHS],
    sections: [
      {
        id: 'm17-l2-grades',
        heading: 'Grades of sprain',
        paragraphs: [
          'Sprains are also graded 1 to 3, and the key question is whether the joint stays stable.',
          'Grade 1: the ligament is stretched with only tiny tears, and the joint is stable. Grade 2: a partial tear, with more swelling and tenderness, and little or mild instability. Grade 3: a complete tear, and the joint is usually unstable.',
          'Sources describe the grades slightly differently, so treat them as a rough guide. A doctor or physio confirms the grade, sometimes with a scan.',
        ],
        picture: 'A garden gate held on by a strap. Grade 1: the strap is a bit stretched but the gate still shuts. Grade 2: the strap is half torn and the gate sags a little. Grade 3: the strap has snapped and the gate swings loose.',
        memoryAid: { title: 'Does the gate still shut?', text: 'Sprain grades are all about the gate. 1: shuts fine. 2: sags a bit. 3: swings loose. Stable, a bit wobbly, unstable.' },
        onTheCouch: 'If a client says a joint “gives way” or feels loose since an injury, the ligament may not be holding it. That needs assessment by a physio or doctor before you work on it.',
        simpler: 'Grade 1 sprain: ligament stretched, joint stable. Grade 2: partly torn, a bit unstable. Grade 3: fully torn, joint unstable.',
      },
      {
        id: 'm17-l2-ankle',
        heading: 'The rolled ankle',
        paragraphs: [
          'The commonest sprain you’ll meet is the **lateral ankle sprain**: rolling over on the outside of the ankle.',
          'It happens when the foot is forcefully inverted (sole turned inwards) while it is **plantarflexed** (pointed down), for example landing on someone’s foot.',
          'The **anterior talofibular ligament** (**ATFL**) is the most commonly injured ligament in the ankle, and the weakest of the lateral ligaments. It usually goes first, then the **calcaneofibular ligament** (CFL), then the **posterior talofibular ligament**.',
        ],
        picture: 'A footballer landing on a toe-pointed foot that tips over onto its outer edge. A little ATFL rope at the front of the ankle bone pings first and shouts “Always me!”',
        memoryAid: { title: 'ATFL: Always Tears First', text: 'In a rolled ankle the ATFL almost always goes first, and it is the ankle ligament injured most often. If the roll is worse, the damage moves backwards: anterior talofibular, then calcaneofibular, then posterior talofibular.' },
        onTheCouch: 'For a rolled ankle, gently feel just in front of and below the lateral malleolus (the bony bump on the outside) for where the client is tender. If it’s recent, hot and swollen, follow PEACE from Module 16. The NHS says to get help if the client can’t put any weight on it.',
        simpler: 'A rolled ankle happens when a pointed foot turns inwards. The ATFL, at the front of the outside ankle bone, is injured first and most often.',
      },
    ],
    questions: [
      {
        id: 'm17-q2-1',
        prompt: 'What mainly separates a grade 3 sprain from a grade 1?',
        options: ['The colour of the bruise', 'The ligament is fully torn and the joint is unstable', 'It involves a muscle', 'It only happens in the wrist'],
        answer: 1,
        explanation: 'Grade 3: the gate swings loose because the strap has snapped. Bruise colour doesn’t set the grade. A muscle injury would be a strain, and grade 3 sprains can happen in many joints, not just the wrist.',
      },
      {
        id: 'm17-q2-2',
        prompt: 'What foot position usually causes a lateral ankle sprain?',
        options: ['Eversion and dorsiflexion', 'Inversion and plantarflexion', 'Eversion and plantarflexion', 'Inversion and dorsiflexion'],
        answer: 1,
        explanation: 'Inversion (sole turned in) with plantarflexion (toes pointed): landing on a pointed foot that tips onto its outer edge. The options with eversion turn the sole outwards, the opposite way, and the dorsiflexion options have the toes pulled up rather than pointed.',
      },
      {
        id: 'm17-q2-3',
        prompt: 'Which ankle ligament is most commonly injured?',
        options: ['Calcaneofibular ligament', 'Posterior talofibular ligament', 'Anterior talofibular ligament', 'Deltoid ligament'],
        answer: 2,
        explanation: 'The ATFL: Always Tears First. The calcaneofibular is tempting because it’s often next in line, and the posterior talofibular is last. The deltoid ligament is on the inside of the ankle.',
      },
      {
        id: 'm17-q2-4',
        prompt: 'A client rolled their ankle 2 hours ago and can’t put any weight on it. What fits best?',
        options: ['Deep work on the ATFL', 'Advise them to get it checked, as NHS guidance says', 'Tell them to run it off', 'Stretch the ankle into inversion'],
        answer: 1,
        explanation: 'Not being able to bear weight is a reason the NHS gives to seek help. Deep work and stretching into inversion would stress a fresh injury, and running it off ignores a warning sign.',
      },
    ],
  },
  {
    id: 'm17-l3-tendinopathy',
    module: 17,
    code: '17.3',
    title: 'Tendinopathy',
    minutes: 15,
    reviewed: true,
    sources: [KHAN, CONTINUUM],
    sections: [
      {
        id: 'm17-l3-name',
        heading: 'Why we say tendinopathy, not tendinitis',
        paragraphs: [
          '**Tendinopathy** means a painful, poorly working tendon. You’ll often hear “**tendinitis**”, but “-itis” means inflammation.',
          'When researchers looked at overuse tendon problems under the microscope, they rarely found the classic inflammatory cells. They mostly found tissue that had broken down and was failing to heal. So “tendinopathy” became the preferred umbrella term.',
          'Common sites include the **Achilles tendon**, the **patellar tendon** (below the kneecap), the **rotator cuff**, and the forearm extensor tendons at the outside of the elbow (**tennis elbow**).',
        ],
        picture: 'A doctor peering down a microscope at a sore Achilles, looking for a fire (inflammation) and finding a frayed, untidy rope instead.',
        memoryAid: { title: 'No fire, just fraying', text: '“-itis” means fire. Overuse tendons usually show fraying, not fire, so call it tendin-o-pathy: a tendon that’s poorly, not one that’s burning.' },
        onTheCouch: 'A runner with a sore Achilles, a jumper with pain just below the kneecap, or a painter with pain at the outside of the elbow are all typical tendinopathy stories. Ask whether their training or workload has changed recently.',
        simpler: 'Overuse tendon problems usually aren’t inflamed, so “tendinopathy” is the better word. Common sites are the Achilles, the patellar tendon, the rotator cuff and the outside of the elbow.',
      },
      {
        id: 'm17-l3-continuum',
        heading: 'The continuum: load is the dial',
        paragraphs: [
          'Jill Cook and Craig Purdam described tendon problems as a continuum with three stages: **reactive tendinopathy**, **tendon disrepair**, and **degenerative tendinopathy**.',
          'Load (how much and how often the tendon is worked) is the main thing that moves a tendon along the continuum. Adding too much load too fast pushes it forwards. Reducing load, especially early on, may let it move back.',
          'Later the authors added that one tendon can have areas at different stages at once (“reactive on degenerative”). Researchers are still testing how useful the model is in clinic, so treat it as a helpful map, not a rule.',
        ],
        picture: 'A rope bridge. Too many people at once and the ropes start to strain (reactive). Keep overloading and they begin to fray (disrepair). Leave it long enough and patches rot (degenerative). Fewer people early on lets the ropes recover.',
        memoryAid: { title: 'React, fray, decay', text: 'Reactive, disrepair, degenerative: react, fray, decay. Load is the dial that moves the tendon along, and turning it down early can move it back.' },
        onTheCouch: 'Massage doesn’t replace load management. Encourage clients to stick with the loading programme their physio gave them, and suggest they see a physio if a tendon keeps flaring after training.',
        simpler: 'Tendon problems run along three stages: reactive, disrepair and degenerative. Load is the main thing that moves a tendon forwards or back.',
      },
    ],
    questions: [
      {
        id: 'm17-q3-1',
        prompt: 'Why is “tendinopathy” preferred to “tendinitis” for overuse tendon problems?',
        options: ['It is shorter', 'Classic inflammatory cells are rarely found in these tendons', 'Tendinitis only means the Achilles', 'They mean exactly the same'],
        answer: 1,
        explanation: 'No fire, just fraying: under the microscope, overuse tendons rarely show classic inflammation. It isn’t shorter, “tendinitis” isn’t limited to the Achilles, and the point is that they don’t mean the same.',
      },
      {
        id: 'm17-q3-2',
        prompt: 'What are the three stages of the tendon continuum, in order?',
        options: ['Degenerative, reactive, disrepair', 'Reactive, disrepair, degenerative', 'Bleeding, inflammation, remodelling', 'Disrepair, reactive, degenerative'],
        answer: 1,
        explanation: 'React, fray, decay: reactive, disrepair, degenerative. Two options shuffle the order. Bleeding, inflammation and remodelling are healing phases from Module 16, so that one is a tempting mix-up.',
      },
      {
        id: 'm17-q3-3',
        prompt: 'According to the continuum model, what mainly moves a tendon along the stages?',
        options: ['Massage', 'Load', 'Age alone', 'Diet'],
        answer: 1,
        explanation: 'Load is the dial. Massage may help symptoms but isn’t what the model names. Age and diet may play a part, but the model puts load at the centre.',
      },
      {
        id: 'm17-q3-4',
        prompt: 'Pain just below the kneecap in a volleyball player most likely involves which tendon?',
        options: ['Achilles tendon', 'Patellar tendon', 'Supraspinatus tendon', 'Biceps femoris tendon'],
        answer: 1,
        explanation: 'The patellar tendon runs just below the kneecap, and jumping loads it heavily. The Achilles is at the back of the ankle, supraspinatus is in the shoulder, and biceps femoris is at the back of the knee.',
      },
    ],
  },
  {
    id: 'm17-l4-doms',
    module: 17,
    code: '17.4',
    title: 'Muscle soreness after exercise (DOMS)',
    minutes: 15,
    reviewed: true,
    sources: [DOMS, GUO],
    sections: [
      {
        id: 'm17-l4-what',
        heading: 'What DOMS is',
        paragraphs: [
          '**DOMS** stands for **delayed onset muscle soreness**: the stiff, achy muscles you get a day or two after unaccustomed or hard exercise.',
          'It usually builds over the first day, peaks between 24 and 72 hours, and fades within about a week.',
          '**Eccentric** work (muscles lengthening under load, like walking or running downhill or lowering a heavy weight) causes the most DOMS. **Isometric** work causes less, and **concentric** work little or none.',
        ],
        picture: 'Someone striding happily down a big hill on Sunday, then on Tuesday walking down the stairs backwards, groaning, holding the banister.',
        memoryAid: { title: 'DOMS: Delayed, and Downhill', text: 'Two Ds. Delayed: the ache is worst at 1 to 3 days, not during the session. Downhill: running downhill and other eccentric work (muscles lengthening under load) cause the most.' },
        onTheCouch: 'Ask about recent exercise. Achy, tender muscles a day or two after a new or harder session that are easing day by day sound like DOMS. A sudden sharp pain during exercise sounds like a strain instead.',
        simpler: 'DOMS is the ache you get a day or two after hard or new exercise. It peaks at 1 to 3 days and goes within a week. Eccentric work like downhill running causes the most.',
      },
      {
        id: 'm17-l4-cause',
        heading: 'Not lactic acid, and where massage fits',
        paragraphs: [
          'A popular myth says DOMS is caused by **lactic acid**. But **lactate** returns to normal levels well before the soreness peaks, so it can’t be the cause.',
          'The leading explanation is tiny damage to muscle fibres, followed by an inflammatory response. The exact mechanism is still not fully understood.',
          'A 2017 review by Guo and colleagues pooled trials with 504 people. Massage after hard exercise was linked with less soreness at 24, 48 and 72 hours, and with better muscle strength. The authors say massage “could be effective”, so it’s a promising result rather than a guarantee.',
        ],
        picture: 'A lactic acid character with an alibi: “I left the party hours before the trouble started!” The real culprits are lots of tiny tears in the muscle fibres.',
        memoryAid: { title: 'Lactate has an alibi', text: 'Lactate is back to normal long before DOMS peaks. It left the scene early, so it can’t be the culprit. Look for tiny tears instead.' },
        onTheCouch: 'Post-event and recovery massage is one of the most common sports massage jobs. Massage for DOMS is backed by some evidence, but keep pressure comfortable on sore muscles and be honest that it helps rather than cures.',
        simpler: 'DOMS isn’t caused by lactic acid, which clears long before the soreness peaks. Tiny muscle damage is the likely cause. Research suggests massage can reduce DOMS.',
      },
    ],
    questions: [
      {
        id: 'm17-q4-1',
        prompt: 'When does DOMS usually peak?',
        options: ['During the exercise', 'Within an hour', 'Between 24 and 72 hours', 'After 2 weeks'],
        answer: 2,
        explanation: 'Between 24 and 72 hours: it’s Delayed. Pain during exercise or within an hour points to something else, like a strain. By 2 weeks DOMS should be long gone.',
      },
      {
        id: 'm17-q4-2',
        prompt: 'Which type of exercise causes the most DOMS?',
        options: ['Concentric', 'Eccentric', 'Isometric', 'Stretching only'],
        answer: 1,
        explanation: 'Eccentric: remember the two Ds, Delayed and Downhill. Isometric causes less and concentric very little. Gentle stretching alone isn’t a recognised big cause.',
      },
      {
        id: 'm17-q4-3',
        prompt: 'Why can’t lactic acid be the cause of DOMS?',
        options: ['It is only made in the heart', 'Lactate levels return to normal well before the soreness peaks', 'The body never makes lactate', 'It only builds up in bones'],
        answer: 1,
        explanation: 'Lactate has an alibi: it’s back to normal long before DOMS peaks. Working muscles do make lactate, so the other options are simply untrue.',
      },
      {
        id: 'm17-q4-4',
        prompt: 'What did the 2017 review by Guo and colleagues find about massage and DOMS?',
        options: ['Massage made soreness worse', 'Massage was linked with less soreness at 24 to 72 hours', 'Massage had no effect', 'Massage cured DOMS straight away'],
        answer: 1,
        explanation: 'Less soreness at 24, 48 and 72 hours, plus better strength. It didn’t find massage made things worse or did nothing, and “cured straight away” overstates a “could be effective” finding.',
      },
    ],
  },
];
