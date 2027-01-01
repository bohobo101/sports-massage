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

const NHS_SHIN = { title: 'NHS, Shin splints', url: 'https://www.nhs.uk/conditions/shin-splints/' };
const MTSS = { title: 'Physiopedia, Medial Tibial Stress Syndrome', url: 'https://www.physio-pedia.com/Medial_Tibial_Stress_Syndrome' };
const RADIO_MTSS = { title: 'Radiopaedia, Medial tibial stress syndrome', url: 'https://radiopaedia.org/articles/10776' };
const GLOS_SF = { title: 'Gloucestershire Hospitals NHS, Caring for a stress fracture', url: 'https://www.gloshospitals.nhs.uk/documents/26002/Caring_for_a_stress_fracture_GHPI1576_03_26.pdf' };
const NHS_PF = { title: 'NHS, Plantar fasciitis', url: 'https://www.nhs.uk/conditions/plantar-fasciitis/' };
const CUH_ACH = { title: 'Cambridge University Hospitals NHS, Achilles tendon rupture', url: 'https://www.cuh.nhs.uk/patient-information/achilles-tendon-rupture/' };
const STG_ACH = { title: 'St George’s University Hospitals NHS, Achilles tendon rupture leaflet', url: 'https://www.stgeorges.nhs.uk/wp-content/uploads/2023/12/AAE_ATR_LP.pdf' };
const OUH_ACH = { title: 'Oxford University Hospitals NHS, Achilles tendon rupture leaflet', url: 'https://ulive.ouh.nhs.uk/media/u4ymsqg2/86567pachilles.pdf' };
const NHS_FS = { title: 'NHS, Frozen shoulder', url: 'https://www.nhs.uk/conditions/frozen-shoulder/' };
const PMC_FS = { title: 'Frozen shoulder: overview of clinical presentation and review of the current evidence base for management strategies (PMC)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7720362/' };
const PP_FS = { title: 'Physiopedia, Frozen Shoulder', url: 'https://www.physio-pedia.com/Frozen_Shoulder' };
const GOV_CONC = { title: 'GOV.UK, Landmark concussion guidance for grassroots sport published', url: 'https://www.gov.uk/government/news/landmark-concussion-guidance-for-grassroots-sport-published' };
const NHS_HEAD = { title: 'NHS, Head injury and concussion', url: 'https://www.nhs.uk/conditions/head-injury-and-concussion/' };
const MUSCLE_GRADES = { title: 'An update on the grading of muscle injuries: a narrative review (2016), Joints', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4914372/' };
const ANKLE_RTP = { title: 'Return to Play After a Lateral Ligament Ankle Sprain (2020), Current Reviews in Musculoskeletal Medicine', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7251008/' };
const CONTINUUM_REVIEW = { title: 'Continuum model of tendon pathology: where are we now? (2013), International Journal of Experimental Pathology', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3721455/' };
const MTSS_REVIEW = { title: 'Medial Tibial Stress Syndrome: A Scoping Review (2025), Cureus', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11958822/' };
const SF_REVIEW = { title: 'Stress fractures (2022), Archives of Endocrinology and Metabolism', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10118812/' };

export const MODULE_17_LESSONS: Lesson[] = [
  {
    id: 'm17-l1-strains',
    module: 17,
    code: '17.1',
    title: 'Muscle strains',
    minutes: 15,
    reviewed: true,
    sources: [NHS, HAMSTRING, MUSCLE_GRADES],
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
    sources: [SPRAIN, ATFL, ANKLE, NHS, ANKLE_RTP],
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
    sources: [KHAN, CONTINUUM, CONTINUUM_REVIEW],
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
  {
    id: 'm17-l5-shin-heel',
    module: 17,
    code: '17.5',
    title: 'Shin, bone and heel pain',
    minutes: 15,
    reviewed: true,
    sources: [NHS_SHIN, MTSS, RADIO_MTSS, MTSS_REVIEW, GLOS_SF, SF_REVIEW, NHS_PF],
    sections: [
      {
        id: 'm17-l5-shin',
        heading: 'Shin splints or stress fracture?',
        paragraphs: [
          '**Shin splints** is pain and tenderness along the shin, usually caused by exercise. Its medical name is **medial tibial stress syndrome (MTSS)**, because the pain sits along the inner (medial) edge of the lower part of the tibia.',
          'It’s more likely when someone starts exercising after a break, runs or jumps on hard surfaces, or has poor running technique. It isn’t serious and usually gets better within a few weeks.',
          'A **stress fracture** is a tiny crack in a bone from repeated stress. The tibia and the metatarsals in the foot are common sites. Researchers often describe MTSS as an early stage on the same path towards a tibial stress fracture.',
          'The clue is how spread out the pain is. Shin splints hurt along a long strip of bone, more than 5 cm. A stress fracture hurts in one small spot, and pressing that spot hurts. Its pain gets worse with running or jumping and eases with rest. Stress fractures don’t always show on an X-ray.',
        ],
        picture: 'Shin splints: a long, sore stripe painted down the inside of the shin with a paint roller. Stress fracture: one angry red dot made with a marker pen.',
        memoryAid: { title: 'Stripe or spot?', text: 'Shin splints are a stripe, a stress fracture is a spot. If the client can put one fingertip on the pain, think bone and refer.' },
        onTheCouch: 'A runner says their shin hurts. Ask them to show you. If they run their hand along a long stretch of the inner shin, that fits shin splints. If they point to one tender spot on the bone, stop and send them to their GP.',
        simpler: 'Shin splints: pain along a long stretch of the inner shin, from too much running. Stress fracture: a tiny crack, so the pain is in one spot that hurts to press. Spot pain means refer.',
      },
      {
        id: 'm17-l5-heel',
        heading: 'Plantar heel pain',
        paragraphs: [
          'The **plantar fascia** is the tough band under the foot that joins the heel bone to the toes. Straining it gives **plantar fasciitis**: pain on the bottom of the foot, around the heel and arch.',
          'The pain is usually worst with the first steps after sleeping or resting, and eases as you move about. Stretching the sole hurts too, such as raising the toes or climbing stairs.',
          'It’s more likely in people aged about 40 to 60, those who’ve just started exercising on hard surfaces, and those with tight calves. Standing a lot, poorly cushioned shoes and being overweight add to the risk.',
          'The NHS says to see a GP if it hasn’t improved after 2 weeks of self-care, if it’s severe or keeps coming back, if the foot tingles or goes numb, or if someone with diabetes has foot pain.',
        ],
        picture: 'A bowstring strung under the foot from heel to toes. First thing in the morning it’s stiff and twangs painfully, then loosens up as you walk.',
        memoryAid: { title: 'First steps hurt most', text: 'Plantar heel pain is a morning grump: worst on the first steps out of bed, better once it gets going.' },
        onTheCouch: 'Tight calves are a risk factor, so check the calves of a client with heel pain. If their foot tingles or feels numb, or they have diabetes, send them to their GP.',
        simpler: 'The plantar fascia runs under the foot from heel to toes. When it’s strained, the heel hurts most on the first steps in the morning. Tingling, numbness or diabetes means see a GP.',
      },
    ],
    questions: [
      {
        id: 'm17-q5-1',
        prompt: 'A runner points to one small spot on their shin bone that hurts when pressed. What should you think of first?',
        options: ['A stress fracture, so refer them', 'Shin splints, so massage the spot firmly', 'Plantar fasciitis', 'DOMS from their last run'],
        answer: 0,
        explanation: 'Stripe or spot: one tender spot on the bone suggests a stress fracture. Shin splints hurt along a long strip, more than 5 cm. Plantar fasciitis is under the heel, and DOMS is muscle soreness, not bone pain.',
      },
      {
        id: 'm17-q5-2',
        prompt: 'What is the medical name for shin splints?',
        options: ['Plantar fasciitis', 'Medial tibial stress syndrome', 'Lateral ankle sprain', 'Achilles tendinopathy'],
        answer: 1,
        explanation: 'The pain is on the inner (medial) edge of the tibia, from stress. A lateral ankle sprain is a ligament injury, and the other two are the heel and sole.',
      },
      {
        id: 'm17-q5-3',
        prompt: 'When is plantar heel pain usually at its worst?',
        options: ['Only when swimming', 'Only at night in bed', 'The first steps after sleeping or resting', 'Late in a long run, then gone by morning'],
        answer: 2,
        explanation: 'First steps hurt most, and it eases as you move about. Swimming is suggested as a gentle option, not a trigger, and night pain in bed isn’t its typical pattern.',
      },
      {
        id: 'm17-q5-4',
        prompt: 'A client with heel pain says their foot has started tingling. What should you do?',
        options: ['Massage deeper to break up the tissue', 'Tell them it’s normal for plantar fasciitis', 'Ask them to walk barefoot on hard floors', 'Suggest they see their GP'],
        answer: 3,
        explanation: 'The NHS lists tingling or loss of feeling in the foot as a reason to see a GP. Deeper massage won’t answer the question, tingling isn’t a normal sign, and walking barefoot on hard floors is one of the things to avoid.',
      },
    ],
  },
  {
    id: 'm17-l6-red-flags',
    module: 17,
    code: '17.6',
    title: 'Achilles rupture, frozen shoulder and concussion',
    minutes: 15,
    reviewed: true,
    sources: [CUH_ACH, STG_ACH, OUH_ACH, NHS_FS, PMC_FS, PP_FS, GOV_CONC, NHS_HEAD],
    sections: [
      {
        id: 'm17-l6-achilles',
        heading: 'Achilles tendon rupture',
        paragraphs: [
          'An **Achilles tendon rupture** is a partial or complete tear of the tendon at the back of the ankle. It often happens with a sudden push of the calf, such as sprinting.',
          'People often say it felt as if someone had kicked or hit them in the back of the heel or calf, and they turn round to find nobody there. There may be a snap or pop. Afterwards they struggle to walk and can’t stand on tiptoe.',
          'This needs the same day: A&E or an urgent care centre. Hospitals usually put the leg in a boot or cast with the toes pointing down.',
        ],
        picture: 'A footballer spins round to tell off whoever kicked them, and the pitch behind them is empty.',
        memoryAid: { title: 'Kicked by a ghost', text: 'If a client says “someone kicked me” and nobody did, think Achilles rupture. Can’t tiptoe? Off to A&E.' },
        onTheCouch: 'If a client limps in saying they felt a kick at the back of the ankle and can’t rise onto tiptoe, don’t massage. Send them to A&E straight away.',
        simpler: 'A ruptured Achilles feels like a kick in the back of the leg, sometimes with a snap. The client can’t stand on tiptoe. Send them to A&E the same day.',
      },
      {
        id: 'm17-l6-frozen',
        heading: 'Frozen shoulder',
        paragraphs: [
          '**Frozen shoulder** (adhesive capsulitis) makes the shoulder painful and stiff for months, sometimes years. The capsule around the glenohumeral joint (Module 12) thickens and tightens.',
          'It tends to move through stages. First it’s mainly painful (the freezing stage), then mainly stiff (frozen), then movement slowly comes back (thawing). Most people improve within 6 to 18 months, though thawing can take up to 2 years.',
          'It’s most common between 40 and 70, more common in women, and linked with diabetes. Pain is often worse at night. Both the movements the client does and the ones you do for them are reduced.',
        ],
        picture: 'A shoulder that goes through the weather: freezing (ow, it’s getting cold), frozen (solid ice, can’t move), thawing (dripping slowly back to life).',
        memoryAid: { title: 'Freezing, frozen, thawing', text: 'Hurts, then stuck, then slowly better. Like a winter pond.' },
        onTheCouch: 'A woman in her fifties with diabetes says her shoulder has been stiff and painful for months and keeps her awake. If she hasn’t seen her GP, suggest she does. Work gently within the movement she has, and don’t force the stiff joint.',
        simpler: 'Frozen shoulder is a painful, stiff shoulder that lasts months. It hurts first, then stiffens, then slowly frees up. It’s most common from 40 to 70, more in women and people with diabetes.',
      },
      {
        id: 'm17-l6-concussion',
        heading: 'Concussion',
        paragraphs: [
          '**Concussion** is a brain injury from a knock to the head or body. UK guidance for grassroots sport sums it up as “If in doubt, sit them out”.',
          'Anyone who might be concussed should be taken out of play straight away. Nobody should go back to sport within 24 hours of a suspected concussion, and they should call NHS 111 within 24 hours. A gradual return to work, school and sport is advised.',
          'Call 999 if they were knocked out and haven’t woken up, can’t stay awake, have a fit, have trouble walking, balancing, understanding or speaking, or their behaviour has changed. The NHS says not to play contact sport for at least 3 weeks after a head injury.',
        ],
        picture: 'A referee holding up a big sign: “If in doubt, sit them out”, while the player sits on the bench with an ice lolly.',
        memoryAid: { title: 'If in doubt, sit them out', text: 'It rhymes, and it’s the real slogan. Out today, no sport for 24 hours, and no contact sport for 3 weeks.' },
        onTheCouch: 'At a pitch-side event, a player who took a knock to the head wants a quick rub to get back on. Don’t treat them to send them back. Make sure they’re taken out of play and the team’s medical lead knows.',
        simpler: 'Concussion is a brain injury from a knock. If in doubt, sit them out: off the pitch now, no sport for 24 hours, call NHS 111, and 999 for red flags like a fit or not waking.',
      },
    ],
    questions: [
      {
        id: 'm17-q6-1',
        prompt: 'A client says it felt like someone kicked the back of their ankle, but nobody was there. They can’t stand on tiptoe. What should you do?',
        options: ['Send them to A&E the same day', 'Use deep friction on the tendon', 'Book them in again in a week', 'Tell them it’s just DOMS'],
        answer: 0,
        explanation: 'Kicked by a ghost and can’t tiptoe suggests an Achilles rupture, which needs A&E the same day. Friction or waiting a week would delay care, and DOMS doesn’t cause a sudden kick-like pain.',
      },
      {
        id: 'm17-q6-2',
        prompt: 'In frozen shoulder, which stage is mainly stiffness rather than pain?',
        options: ['Reactive', 'Frozen', 'Freezing', 'Thawing'],
        answer: 1,
        explanation: 'Freezing is mainly painful, frozen is mainly stiff, and thawing is when movement comes back. Reactive is a stage of the tendon continuum from lesson 17.3, not frozen shoulder.',
      },
      {
        id: 'm17-q6-3',
        prompt: 'What does “If in doubt, sit them out” mean in UK grassroots sport?',
        options: ['Only players who were knocked out need to stop', 'A quick massage can clear concussion', 'Anyone who might be concussed comes off straight away and doesn’t return within 24 hours', 'Players can return after a 10-minute rest'],
        answer: 2,
        explanation: 'Remove at once and no sport for 24 hours. A short rest isn’t enough, you don’t have to be knocked out to be concussed, and massage doesn’t treat a brain injury.',
      },
      {
        id: 'm17-q6-4',
        prompt: 'Which client is most typical of frozen shoulder?',
        options: ['A 20-year-old sprinter with a snap at the back of the ankle', 'A runner with one tender spot on the shin', 'A rugby player who was knocked out', 'A 55-year-old woman with diabetes and a stiff, painful shoulder for months'],
        answer: 3,
        explanation: 'Frozen shoulder is most common from 40 to 70, more in women and linked with diabetes. The others are an Achilles rupture, a possible stress fracture and a concussion.',
      },
    ],
  },
];
