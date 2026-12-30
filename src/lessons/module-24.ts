import type { Lesson } from './types';

/**
 * Module 24: Spinal and pelvic-hip conditions.
 * Topics from the Level 4 learner manual, written in our own words. Facts checked by Claude against the sources below on 30 Dec 2026.
 * Claims with no source found were removed or are worded as practice advice.
 */
const DISC = { title: 'Physiopedia, Disc Herniation', url: 'https://www.physio-pedia.com/Disc_Herniation' };
const NHS_DISC = { title: 'NHS, Slipped disc', url: 'https://www.nhs.uk/conditions/slipped-disc/' };
const AAOS_DISC = { title: 'American Academy of Orthopaedic Surgeons, Herniated disk in the lower back', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/herniated-disk-in-the-lower-back/' };
const OPENSTAX_COLUMN = { title: 'OpenStax Anatomy and Physiology, 7.3 The Vertebral Column', url: 'https://openstax.org/books/anatomy-and-physiology/pages/7-3-the-vertebral-column' };
const WAD = { title: 'Physiopedia, Whiplash Associated Disorders', url: 'https://www.physio-pedia.com/Whiplash_Associated_Disorders' };
const NHS_WHIPLASH = { title: 'NHS, Whiplash', url: 'https://www.nhs.uk/conditions/whiplash/' };
const QTF = { title: 'Reliability of the Quebec Task Force whiplash grades, 2021 (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/34658390/' };
const LCS = { title: 'Physiopedia, Lower Crossed Syndrome', url: 'https://www.physio-pedia.com/Lower_Crossed_Syndrome' };
const SCIATIC = { title: 'Physiopedia, Sciatica', url: 'https://www.physio-pedia.com/Sciatica' };
const NHS_SCIATICA = { title: 'NHS, Sciatica', url: 'https://www.nhs.uk/conditions/sciatica/' };
const STATPEARLS = { title: 'StatPearls, Sciatica', url: 'https://www.ncbi.nlm.nih.gov/books/NBK507908/' };
const OPENSTAX_NERVOUS = { title: 'OpenStax Anatomy and Physiology, 13.4 The Peripheral Nervous System', url: 'https://openstax.org/books/anatomy-and-physiology/pages/13-4-the-peripheral-nervous-system' };

export const MODULE_24_LESSONS: Lesson[] = [
  {
    id: 'm24-l1-disc',
    module: 24,
    code: '24.1',
    title: 'Disc herniation: the slipped disc',
    minutes: 20,
    reviewed: true,
    sources: [DISC, NHS_DISC, AAOS_DISC, NHS_SCIATICA, OPENSTAX_COLUMN],
    sections: [
      {
        id: 'm24-l1-what',
        heading: 'What a disc is, and what goes wrong',
        paragraphs: [
          'Between most vertebrae sits a disc: a tough outer ring, called the **annulus fibrosus**, around a soft centre, called the **nucleus pulposus**. Module 11 has the building blocks if you need a refresher.',
          'In a **disc herniation**, the outer ring tears or weakens and the soft centre pushes out. If it presses on a nerve root, the nerve sends pain, tingling or numbness along its path into the leg or arm.',
        ],
        picture: 'A jam doughnut squeezed too hard at one side. The jam finds the weak spot and oozes out, and it may press on the nearby nerve.',
        memoryAid: { title: 'Ring holds, jelly leaks', text: 'The annulus is the ring. The nucleus is the jelly. A torn ring lets the jelly press on a nerve.' },
        onTheCouch: 'The pain may build up over time or start suddenly after an injury. Ask which it was, where the pain travels, and whether there is tingling, numbness or weakness.',
        simpler: 'A disc is a cushion between two bones in the spine. Its tough outer ring can tear, and the soft middle can push out and press on a nerve. That can cause pain, tingling or numbness down a leg or arm.',
      },
      {
        id: 'm24-l1-signs',
        heading: 'Signs that point to a herniation',
        paragraphs: [
          'Low back pain is often the first symptom. If the disc presses on a nerve, the client may also have sharp pain down the back of one leg, tingling, numbness or weakness. Coughing, sneezing or moving can make sciatic pain worse.',
          'Many people with a slipped disc have no symptoms at all, and most people with one get better slowly without surgery. Gentle activity helps recovery.',
        ],
        picture: 'A map of the leg with a route traced down it, from the lower back to the foot, like a bus journey with several stops.',
        memoryAid: { title: 'Shoots, tingles, weakens', text: 'Pain that shoots down one leg, tingling or numbness, and weakness all suggest a nerve is involved.' },
        onTheCouch: 'Call 999 or go to A&E for numbness around the bottom or genitals, loss of feeling in the legs, or loss of bladder or bowel control. Suggest a GP if the pain is no better after a few weeks.',
        simpler: 'A slipped disc can cause back pain, and sometimes pain, tingling or weakness down one leg. Many people never know they have one. Numbness around the bottom, or loss of bladder or bowel control, is an emergency.',
      },
    ],
    questions: [
      {
        id: 'm24-q1-1',
        prompt: 'What is the soft centre of a disc called?',
        options: ['Annulus fibrosus', 'Nucleus pulposus', 'Vertebral canal', 'Synovial membrane'],
        answer: 1,
        explanation: 'The nucleus pulposus is the soft centre. The annulus fibrosus is the tough outer ring, and the synovial membrane belongs to joints, not discs.',
      },
      {
        id: 'm24-q1-2',
        prompt: 'Which set of symptoms suggests that a disc is irritating a nerve?',
        options: ['An ache across both shoulders', 'Sharp pain down the back of one leg, with tingling in the foot', 'A bruise on the thigh', 'Itchy skin on the back'],
        answer: 1,
        explanation: 'Pain that travels down one leg with tingling suggests a nerve is involved. A shoulder ache, a bruise or itchy skin does not follow the path of a nerve from the lower back.',
      },
      {
        id: 'm24-q1-3',
        prompt: 'A client with back pain has new weakness and numbness in one leg. What is the right action?',
        options: ['Treat it as a normal massage case', 'Refer for medical assessment', 'Stretch the leg hard', 'Ignore it if the pain is low'],
        answer: 1,
        explanation: 'Weakness with numbness suggests a nerve is affected, so refer. Low pain is not reassuring here. If both legs, the bladder or the bowel are affected, it is an emergency.',
      },
      {
        id: 'm24-q1-4',
        prompt: 'Which statement about slipped discs is true?',
        options: ['They always cause pain', 'They always need surgery', 'Many people have one without any symptoms', 'Complete bed rest is the best treatment'],
        answer: 2,
        explanation: 'Many people never know they have one. Surgery is not usually needed, and gentle activity helps people recover more quickly than long rest.',
      },
    ],
  },
  {
    id: 'm24-l2-whiplash',
    module: 24,
    code: '24.2',
    title: 'Whiplash: grades 0 to IV',
    minutes: 20,
    reviewed: true,
    sources: [WAD, NHS_WHIPLASH, QTF],
    sections: [
      {
        id: 'm24-l2-what',
        heading: 'What whiplash is',
        paragraphs: [
          '**Whiplash** is a neck injury caused by sudden movement of the head. Traffic accidents are the most common cause, but slips, falls and sports injuries can do it too.',
          'Common symptoms are neck pain, stiffness, headaches, and pain or muscle spasm in the shoulders and arms. They can take several hours to start. Most people get better within two to three months, though some have symptoms for longer.',
        ],
        picture: 'A bobblehead toy on a bumpy road. The head has no seatbelt, so it flies about on the way to the stop.',
        memoryAid: { title: 'Snap now, sore later', text: 'The head moves suddenly, and the soreness can take hours to arrive.' },
        onTheCouch: 'Ask how the injury happened and when the symptoms started. Everyday movement helps recovery, and the NHS advises against a neck collar or long rest.',
        simpler: 'Whiplash is a neck injury from sudden movement of the head, often in a car crash. The pain and stiffness can take hours to start. Most people get better in two to three months.',
      },
      {
        id: 'm24-l2-grades',
        heading: 'The grades',
        paragraphs: [
          'Whiplash is often graded from 0 to IV. **Grade 0** has no complaint or signs. **Grade I** has neck pain or stiffness with no physical signs. **Grade II** adds physical signs such as reduced movement and tender spots.',
          '**Grade III** adds neurological signs such as weakness, reduced reflexes or numbness. **Grade IV** is a fracture or dislocation. Grades III and IV need medical referral, and so does any grade where you are unsure.',
        ],
        picture: 'A ladder with five rungs. Each rung up adds a worse sign, and the top rung needs an ambulance, not a massage couch.',
        memoryAid: { title: 'Zero to Four, the nerves at Three', text: 'Nothing at zero. Pain only at one. Physical signs at two. Nerve signs at three. Break at four.' },
        onTheCouch: 'Weakness, pins and needles, trouble walking or an electric shock feeling after a neck injury need urgent medical advice. Do not treat. Grading takes training, and a 2021 study found that clinicians often disagreed.',
        simpler: 'Whiplash is graded from 0 to IV. Grade I is pain only. Grade II adds physical signs. Grade III adds nerve signs, and grade IV is a fracture or dislocation. Grades III and IV need a doctor.',
      },
    ],
    questions: [
      {
        id: 'm24-q2-1',
        prompt: 'What causes whiplash?',
        options: ['Sitting still for a long time', 'Sudden movement of the head', 'Sleeping without a pillow', 'Slow neck stretches'],
        answer: 1,
        explanation: 'Whiplash comes from sudden movement of the head, as in a car crash. Sitting still or an awkward night may cause a stiff neck, but that is not whiplash.',
      },
      {
        id: 'm24-q2-2',
        prompt: 'Which grade adds neurological signs such as weakness or numbness?',
        options: ['Grade 0', 'Grade I', 'Grade II', 'Grade III'],
        answer: 3,
        explanation: 'Grade III is where neurological signs appear. Grade I has pain only and Grade II adds physical signs such as reduced movement.',
      },
      {
        id: 'm24-q2-3',
        prompt: 'Which grade is a fracture or dislocation?',
        options: ['Grade II', 'Grade III', 'Grade IV', 'Grade I'],
        answer: 2,
        explanation: 'Grade IV is a fracture or dislocation. Grade III is easy to mix up with it, but that one means nerve signs. Both need medical care.',
      },
      {
        id: 'm24-q2-4',
        prompt: 'A client was in a car crash this morning and feels fine. What should you tell them?',
        options: ['They cannot have whiplash', 'Symptoms can take several hours to start', 'They should wear a collar just in case', 'They should rest in bed for a week'],
        answer: 1,
        explanation: 'Whiplash symptoms can take hours to appear, so feeling fine now does not rule it out. The NHS advises against collars and against resting the neck for long.',
      },
    ],
  },
  {
    id: 'm24-l3-lower-cross',
    module: 24,
    code: '24.3',
    title: 'Lower cross pattern and the pelvis',
    minutes: 20,
    reviewed: true,
    sources: [LCS, OPENSTAX_COLUMN],
    sections: [
      {
        id: 'm24-l3-pattern',
        heading: 'The pattern, not a single muscle',
        paragraphs: [
          'The **lower crossed pattern** is a theory from the physician Vladimir Janda. It says that the hip flexors and lower back extensors tend to be tight, while the deep abdominals and gluteal muscles tend to be weak.',
          'It is a pattern to look for, not a diagnosis. There are no agreed tests that confirm it, and many people with this posture have no pain, so judge it alongside the client’s symptoms and movement.',
        ],
        picture: 'A big letter X drawn over someone standing side on. One line joins the two tight areas, and the other line joins the two weak ones.',
        memoryAid: { title: 'X marks the pelvis', text: 'Tight line: hip flexors to lower back. Weak line: belly to buttocks. They cross at the pelvis.' },
        onTheCouch: 'If you see a pelvis tipped forwards and a deep curve in the lower back, note it. Then look at how the client moves before you decide it matters.',
        simpler: 'The lower crossed pattern is a common set of tight and weak muscles around the hips and lower back. The front of the hip and lower back tend to be tight, and the deep belly and buttocks tend to be weak.',
      },
      {
        id: 'm24-l3-pelvis',
        heading: 'What the pelvis has to do with the back',
        paragraphs: [
          'The pelvis joins the spine to the legs. In Janda’s theory, the tight and weak muscles tip the front of the pelvis downwards, which is called an **anterior pelvic tilt**. The lower back then curves inwards more, which is called increased **lumbar lordosis**.',
          'This has not been shown to be a cause of pain. Treat it as one possible part of the picture, and be careful not to tell clients that their posture is wrong or damaged.',
        ],
        picture: 'A bowl of soup held at the hips. Tip the front of the bowl down, soup spills over your toes, and your lower back arches.',
        memoryAid: { title: 'Bowl tips, back dips', text: 'The front of the pelvis tips down, and the curve in the lower back deepens.' },
        onTheCouch: 'Ask the client to stand side on, so you can see the pelvis and lower back together. Describe what you see in plain, kind words.',
        simpler: 'The pelvis is like a bowl. If the front tips down, the lower back curves in more. Lots of people stand like this with no pain, so it is something to notice, not a fault.',
      },
    ],
    questions: [
      {
        id: 'm24-q3-1',
        prompt: 'In the lower crossed pattern, which muscles tend to be tight?',
        options: ['Deep abdominals and gluteals', 'Hip flexors and lower back extensors', 'Calf muscles only', 'Neck flexors only'],
        answer: 1,
        explanation: 'Hip flexors and lower back extensors tend to be tight. The deep abdominals and gluteals tend to be weak, which is the opposite.',
      },
      {
        id: 'm24-q3-2',
        prompt: 'In Janda’s theory, what happens to the lower back when the front of the pelvis tips down?',
        options: ['The inward curve deepens', 'The curve disappears', 'The vertebrae get shorter', 'Nothing changes'],
        answer: 0,
        explanation: 'The lower back curves inwards more, which is called increased lumbar lordosis. A flatter back goes with the pelvis tipping the other way.',
      },
      {
        id: 'm24-q3-3',
        prompt: 'Is the lower crossed pattern a diagnosis?',
        options: ['Yes, always', 'No, it is a pattern to look for alongside symptoms', 'Yes, but only in athletes', 'No, because it is always painless'],
        answer: 1,
        explanation: 'It is a pattern to look for, not a diagnosis. Many people show it without pain, so judgement needs the symptoms and movement too.',
      },
      {
        id: 'm24-q3-4',
        prompt: 'A client has a tipped pelvis but no pain and moves well. What is the best response?',
        options: ['Tell them their posture is damaging their back', 'Note it, and do not treat it as a fault', 'Refer them urgently', 'Diagnose lower crossed syndrome'],
        answer: 1,
        explanation: 'Many people stand like this without pain, so note it and move on. Calling it damage is untrue and could worry them, and the pattern is not a diagnosis.',
      },
    ],
  },
  {
    id: 'm24-l4-sciatica',
    module: 24,
    code: '24.4',
    title: 'Sciatic irritation and referral signs',
    minutes: 20,
    reviewed: true,
    sources: [SCIATIC, NHS_SCIATICA, STATPEARLS, OPENSTAX_NERVOUS],
    sections: [
      {
        id: 'm24-l4-what',
        heading: 'Sciatic irritation',
        paragraphs: [
          '**Sciatica** is pain that follows the sciatic nerve, usually from the buttock down the back of one leg, and often into the foot. Tingling, numbness and weakness can come with it. Back pain on its own is probably not sciatica.',
          'A slipped disc is the most common cause, but there are others, in the spine and outside it. The sciatic nerve is the largest nerve in the body. Its roots leave the spine from L4 to S3, and it is made of the tibial and fibular nerves.',
        ],
        picture: 'A long garden hose with a kink somewhere along its length. The water backs up, and the pressure is felt far from the kink.',
        memoryAid: { title: 'L4 to S3, down past the knee', text: 'The roots run from L4 to S3, and the nerve carries on down the leg.' },
        onTheCouch: 'Note the route of the pain, from the buttock to the foot, and whether it changes with sitting, bending or standing.',
        simpler: 'Sciatica is pain that follows the sciatic nerve, from the buttock down the back of one leg. A slipped disc is the most common cause, but there are others.',
      },
      {
        id: 'm24-l4-referral',
        heading: 'Referral signs you must not miss',
        paragraphs: [
          'Send the client to A&E, or call 999, for sciatica on both sides, severe or worsening weakness or numbness in both legs, numbness around the genitals or bottom, or new problems with bladder or bowel control. These can be signs of serious nerve compression.',
          'Suggest a GP if the pain is getting worse, stops normal activities, or has not improved after a few weeks. Otherwise the usual advice is to keep moving, because sciatica usually settles in a few weeks to a few months.',
        ],
        picture: 'A traffic light with a very clear warning sign. Red means stop and refer at once.',
        memoryAid: { title: 'Bladder, bottom, both legs', text: 'Bladder or bowel changes, numbness around the bottom, or trouble in both legs: hospital now.' },
        onTheCouch: 'Ask the client to tell you about any bladder or bowel changes, in private and in plain words. Do not treat until you have checked.',
        simpler: 'Some signs need hospital straight away: new bladder or bowel problems, numbness around the bottom or genitals, or symptoms in both legs. For ordinary sciatica, keep moving, and see a GP if it is not improving after a few weeks.',
      },
    ],
    questions: [
      {
        id: 'm24-q4-1',
        prompt: 'Which nerve is most associated with sciatica?',
        options: ['Radial nerve', 'Sciatic nerve', 'Ulnar nerve', 'Median nerve'],
        answer: 1,
        explanation: 'The sciatic nerve runs down the back of the leg. The radial, ulnar and median nerves serve the arm.',
      },
      {
        id: 'm24-q4-2',
        prompt: 'A client has new bladder problems and numbness around the bottom. What should you do?',
        options: ['Massage the lower back', 'Send them to A&E or call 999', 'Book a follow-up in a month', 'Ask them to stretch'],
        answer: 1,
        explanation: 'These are emergency signs of nerve compression that need hospital care now. Massage, stretching or waiting could cost them lasting nerve function.',
      },
      {
        id: 'm24-q4-3',
        prompt: 'Why is pain along the sciatic nerve not proof of where the problem started?',
        options: ['Nerves cannot carry pain', 'The cause may be further up the nerve, often in the spine', 'The pain is always in the foot', 'Sciatica is a skin problem'],
        answer: 1,
        explanation: 'The pain is felt along the nerve, but the cause is often a disc in the lower back. Nerves do carry pain, and the foot is only one place it may be felt.',
      },
      {
        id: 'm24-q4-4',
        prompt: 'What does the NHS advise for ordinary sciatica with no emergency signs?',
        options: ['Long periods lying down', 'Carrying on with normal activities as much as possible', 'Avoiding all exercise', 'Going straight to A&E'],
        answer: 1,
        explanation: 'Movement helps recovery, even if it hurts a little. Long rest slows things down, and A&E is for the emergency signs such as bladder changes or symptoms in both legs.',
      },
    ],
  },
];
