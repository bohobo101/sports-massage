import type { Lesson } from './types';

/**
 * Module 32: Posture patterns, and more spine and hip conditions
 * Written in our own words. Facts checked by Claude against the sources listed in each lesson on 30 Dec 2026.
 */
const POSTURE = { title: 'Czaprowski and others 2018, Non-structural misalignments of body posture in the sagittal plane (open access)', url: 'https://europepmc.org/article/PMC/PMC5836359' };
const LORD = { title: 'Cleveland Clinic, Lordosis (swayback)', url: 'https://my.clevelandclinic.org/health/diseases/23908-lordosis' };
const NHSKYPH = { title: 'NHS, Kyphosis', url: 'https://www.nhs.uk/conditions/kyphosis/' };
const OIKYPH = { title: 'AAOS OrthoInfo, Kyphosis (roundback) of the spine', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/kyphosis-roundback-of-the-spine/' };
const NHSSCOL = { title: 'NHS, Scoliosis', url: 'https://www.nhs.uk/conditions/scoliosis/' };
const UCS = { title: 'Review of corrective exercise for upper crossed syndrome (open access)', url: 'https://europepmc.org/article/PMC/PMC13326462' };
const FACET = { title: 'Cleveland Clinic, Facet arthropathy', url: 'https://my.clevelandclinic.org/health/diseases/facet-arthropathy' };
const SPONDY = { title: 'NHS, Spondylolisthesis', url: 'https://www.nhs.uk/conditions/spondylolisthesis/' };
const OISPOND = { title: 'AAOS OrthoInfo, Spondylolysis and spondylolisthesis', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/spondylolysis-and-spondylolisthesis/' };
const BACK = { title: 'NHS, Back pain', url: 'https://www.nhs.uk/conditions/back-pain/' };
const SIJ = { title: 'Cleveland Clinic, Sacroiliitis', url: 'https://my.clevelandclinic.org/health/diseases/17736-sacroiliitis' };
const PIRI = { title: 'Cleveland Clinic, Piriformis syndrome', url: 'https://my.clevelandclinic.org/health/diseases/23495-piriformis-syndrome' };
const FAIR = { title: 'Physiotutors, FAIR test', url: 'https://book.physiotutors.com/content/hip-assessment/deep-gluteal-syndrome/fair-test/' };
const STRAIN = { title: 'AAOS OrthoInfo, Hip strains', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/hip-strains/' };
const SPRAIN = { title: 'NHS, Sprains and strains', url: 'https://www.nhs.uk/conditions/sprains-and-strains/' };
const SPORTSH = { title: 'AAOS OrthoInfo, Sports hernia (athletic pubalgia)', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/sports-hernia-athletic-pubalgia/' };
const HERNIA = { title: 'NHS, Hernia', url: 'https://www.nhs.uk/conditions/hernia/' };
const SNAP = { title: 'AAOS OrthoInfo, Snapping hip', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/snapping-hip/' };
const HIPBURS = { title: 'AAOS OrthoInfo, Hip bursitis', url: 'https://orthoinfo.aaos.org/en/diseases--conditions/hip-bursitis/' };
const BURS = { title: 'NHS, Bursitis', url: 'https://www.nhs.uk/conditions/bursitis/' };

export const MODULE_32_LESSONS: Lesson[] = [
  {
    id: 'm32-l1-side-posture',
    module: 32,
    code: '32.1',
    title: 'Posture from the side: hollow, flat and sway back',
    minutes: 20,
    reviewed: true,
    sources: [POSTURE, LORD],
    sections: [
      {
        id: 'm32-l1-what',
        heading: 'What a posture type is, and what it is not',
        paragraphs: [
          'Stand a client sideways to you and the spine should make gentle curves: in at the neck, out at the upper back, in at the lower back. A **posture type** is a name for a common way those curves drift from the usual shape when someone stands relaxed.',
          'The four side-view types are **lordotic** (your course calls it hollow back), **kyphotic**, **flat back** and **sway back**. They describe habit and muscle balance. They are different from structural problems, where the bones themselves are shaped differently.',
          'A curve is not a fault in itself. A lower back curve of 40 to 60 degrees is typical, and most people with a deeper curve have no symptoms and need no treatment.',
        ],
        picture: 'Four people waiting at a bus stop, seen from the side: one sticks their bottom out, one is hunched over a phone, one is ironed flat, and one is leaning on an invisible bar with their hips.',
        memoryAid: { title: 'Name the shape first', text: 'Look at the curve, then the pelvis, then ask how the client feels. The shape alone is never the diagnosis.' },
        onTheCouch: 'Look at the client from the side in relaxed standing, and write down what you see in plain words. Treat posture as one clue next to their story and their movement.',
        simpler: 'People stand in different shapes. Four common side-view shapes have names. A shape can hint at which muscles are short or long, but it does not prove what is causing pain.',
      },
      {
        id: 'm32-l1-three',
        heading: 'Telling hollow, flat and sway apart',
        paragraphs: [
          '**Hollow back (lordotic):** the lower back curve is deeper and the pelvis tips forwards, like a bowl pouring water out of the front. Hip flexors and the lower back tend to be short. The abdominals, gluteus maximus and hamstrings tend to be long.',
          '**Flat back:** the lower back curve is flattened, and so is the lower part of the upper back. The pelvis is level or tips forwards less than usual. The hamstrings and gluteus maximus tend to be short, and the hip flexors long.',
          '**Sway back:** the whole pelvis slides forwards while the upper body drifts back behind it. The rounded part of the upper back is longer and reaches down into the top of the lower back.',
          'A warning about words. Some health websites use “swayback” as another name for a deep lower back curve. In posture assessment, sway back is its own type. If someone says it to you, ask which they mean.',
        ],
        picture: 'A bowl of water for the pelvis. Hollow back spills it out of the front, flat back keeps it level, and sway back carries the whole bowl forwards.',
        memoryAid: { title: 'Tip, flat, slide', text: 'Hollow back tips, flat back flattens, sway back slides.' },
        onTheCouch: 'Use the plumb line idea: imagine a string hanging past the ear, shoulder, hip, knee and ankle. In sway back, the hips are in front of the string and the chest is behind it.',
        simpler: 'Hollow back means a deep curve with the pelvis tipped forwards. Flat back means hardly any curve. Sway back means the hips have slid forwards and the chest has gone back.',
      },
    ],
    questions: [
      {
        id: 'm32-q1-1',
        prompt: 'From the side, a client’s pelvis tips forwards and the lower back curve is deep. Which type is this?',
        options: ['Flat back', 'Hollow back (lordotic)', 'Sway back', 'Scoliosis'],
        answer: 1,
        explanation: 'A deeper lower back curve with the pelvis tipped forwards is the lordotic, or hollow back, type. Flat back loses the curve, sway back slides the pelvis forwards, and scoliosis is a sideways curve.',
      },
      {
        id: 'm32-q1-2',
        prompt: 'What makes sway back different from hollow back?',
        options: ['The spine bends to one side', 'The lower back is completely straight and the pelvis tips up', 'The shoulders are at different heights', 'The whole pelvis slides forwards and the upper body drifts back'],
        answer: 3,
        explanation: 'In sway back the pelvis shifts forwards as a unit. In hollow back it tips instead. A sideways bend or uneven shoulders would make you think of scoliosis.',
      },
      {
        id: 'm32-q1-3',
        prompt: 'Which muscles tend to be short in a hollow back posture?',
        options: ['The hip flexors', 'The hamstrings', 'The abdominals', 'The gluteus maximus'],
        answer: 0,
        explanation: 'With the pelvis tipped forwards, the hip flexors sit in a shortened position. The hamstrings, abdominals and gluteus maximus tend to be lengthened.',
      },
      {
        id: 'm32-q1-4',
        prompt: 'A client has a deep lower back curve and no pain at all. What is the best thing to tell them?',
        options: ['Their back will soon be damaged', 'They must stop all exercise', 'Many people have a deeper curve with no symptoms and need no treatment', 'You can straighten the curve in one session'],
        answer: 2,
        explanation: 'Most people with a deeper curve have no symptoms and need no treatment. Frightening a client about their shape is unkind and not supported by the evidence.',
      },
    ],
  },
  {
    id: 'm32-l2-upper-back',
    module: 32,
    code: '32.2',
    title: 'Rounded, twisted and crossed: kyphosis, scoliosis and upper cross',
    minutes: 20,
    reviewed: true,
    sources: [NHSKYPH, OIKYPH, NHSSCOL, UCS, POSTURE],
    sections: [
      {
        id: 'm32-l2-kyphosis',
        heading: 'Kyphosis: the rounded upper back',
        paragraphs: [
          'Everyone’s upper back is slightly rounded. A natural curve is about 20 to 45 degrees. **Kyphosis** is the everyday name for a curve bigger than that, giving a hunched or rounded look.',
          '**Postural kyphosis** is the commonest type and often shows up in the teenage years. The curve is smooth, and it can often be straightened when the person is asked to stand tall. **Scheuermann’s kyphosis** is different: the front of the vertebrae grows more slowly than the back, so the bones become wedge-shaped. Kyphosis can also follow an injury, arthritis or osteoporosis.',
          'A severe curve can cause strong back pain and difficulty breathing. Anyone who thinks they have kyphosis should see a GP.',
        ],
        picture: 'A stack of square toast makes a straight tower. Cut each slice into a wedge and the tower bends. That is Scheuermann’s.',
        memoryAid: { title: 'Can they stand tall?', text: 'Postural rounding usually changes when they stand tall. Structural rounding does not.' },
        onTheCouch: 'Ask the client to stand as tall as they comfortably can. If the curve stays fixed, if it is new, or if the client is older or has osteoporosis, keep pressure light and suggest a GP visit. Offer extra pillows so they can lie comfortably.',
        simpler: 'Kyphosis means the upper back is more rounded than usual. Most often it is a habit and can be corrected by standing tall. Sometimes the bones have changed shape, and that needs a GP.',
      },
      {
        id: 'm32-l2-scoliosis',
        heading: 'Scoliosis: the curve that twists sideways',
        paragraphs: [
          '**Scoliosis** is where the spine twists and curves to the side. It can happen at any age but most often starts between 10 and 15 years old.',
          'Look for uneven shoulders, one shoulder or hip sticking out, ribs sticking out on one side, a lean to one side, or clothes that never hang straight. Adults with scoliosis are more likely than children to have back pain with it.',
          'It is usually not a sign of anything serious, and mild curves may need no treatment. General exercise is good and should not be avoided unless a doctor has advised it. It is not clear that back exercises improve the curve itself, so do not promise that massage will either.',
        ],
        picture: 'A coat on a wonky hanger. One shoulder is always lower and the hem never sits level.',
        memoryAid: { title: 'S is for sideways', text: 'Scoliosis goes sideways, and it twists too.' },
        onTheCouch: 'If you notice signs that nobody has checked before, calmly suggest a GP. If the client already knows, ask what is comfortable, support the hollows with pillows, and treat the sore muscles, not the curve.',
        simpler: 'Scoliosis is a spine that curves and twists sideways. It is often mild. Massage may ease sore muscles, but it does not straighten the spine.',
      },
      {
        id: 'm32-l2-upper',
        heading: 'Upper cross: the desk shape',
        paragraphs: [
          '**Upper crossed syndrome** describes three things together: the head pokes forwards, the shoulders round, and the upper back curve increases. The cross comes from drawing one line through the muscles that tend to be short and another through those that tend to be long.',
          'In this shape the pectorals, suboccipitals, sternocleidomastoid and scalenes tend to be short. The rhomboids, serratus anterior, and middle and lower trapezius tend to be long.',
          'Here is the honest part. A review of corrective exercise found that posture improved clearly, but pain and function did not improve reliably. So use the pattern to plan your work, and judge success by how the client feels and moves.',
        ],
        picture: 'A tortoise reading a phone: head out, shoulders round, shell curved.',
        memoryAid: { title: 'Front short, back long', text: 'The front of the chest is short and tight. The muscles between the shoulder blades are long and tired.' },
        onTheCouch: 'Work the chest and the back of the neck as well as the sore place between the shoulder blades. Match it with movement the client enjoys, and retest the movement they care about.',
        simpler: 'Upper cross is the desk shape: head forwards, shoulders round, upper back curved. The chest is often short and the upper back is often stretched.',
      },
    ],
    questions: [
      {
        id: 'm32-q2-1',
        prompt: 'Which sign suggests postural kyphosis instead of a structural one?',
        options: ['The curve never changes', 'The curve reduces when the person stands tall', 'The vertebrae are wedge-shaped', 'The spine twists to the side'],
        answer: 1,
        explanation: 'Postural kyphosis is smooth and can often be corrected by standing tall. Wedge-shaped vertebrae belong to Scheuermann’s kyphosis, and a sideways twist is scoliosis.',
      },
      {
        id: 'm32-q2-2',
        prompt: 'Which finding fits scoliosis?',
        options: ['Both shoulders rounding evenly', 'A flat lower back', 'Both feet turning out', 'Ribs or one shoulder sticking out on one side'],
        answer: 3,
        explanation: 'Scoliosis is a sideways curve with a twist, so one side looks different from the other. Even rounding of both shoulders is more like upper cross or kyphosis.',
      },
      {
        id: 'm32-q2-3',
        prompt: 'Which muscles tend to be short in the upper cross pattern?',
        options: ['Pectorals and suboccipitals', 'Rhomboids and lower trapezius', 'Hamstrings and gluteals', 'Serratus anterior and middle trapezius'],
        answer: 0,
        explanation: 'The front of the chest and the base of the skull tend to shorten. The rhomboids, serratus anterior, and middle and lower trapezius tend to be lengthened.',
      },
      {
        id: 'm32-q2-4',
        prompt: 'What does the evidence say about corrective exercise for upper cross?',
        options: ['It cures neck pain every time', 'It makes posture worse', 'Posture improves, but pain and function do not improve reliably', 'It has never been studied'],
        answer: 2,
        explanation: 'The review found clear posture changes but inconsistent benefits for pain and function. That is why you retest what matters to the client.',
      },
    ],
  },
  {
    id: 'm32-l3-facets',
    module: 32,
    code: '32.3',
    title: 'Facet joints, slipped vertebrae and everyday back pain',
    minutes: 20,
    reviewed: true,
    sources: [FACET, SPONDY, OISPOND, BACK],
    sections: [
      {
        id: 'm32-l3-facet',
        heading: 'Facet joint pain',
        paragraphs: [
          '**Facet joints** are the small joints at the back of the spine. They steady it and guide bending and twisting. Their ends are covered in cartilage. When that wears, the joint can become painful and stiff. This is called **facet arthropathy**.',
          'The clue is direction. Pain gets worse with **extension** (leaning back) and **rotation** (twisting). It sits near the spine, can ache or be sharp, and is tender when pressed. It can also be felt some distance away, which is called referred pain.',
          'It is more likely over the age of 45 and with physical work, past back injury or disc wear. In rare cases it can press on nerves or the spinal cord, causing weakness in the arms or legs, or bladder and bowel problems. That is an emergency.',
        ],
        picture: 'Roof tiles that overlap. Lean back and they press together. If the tiles are worn, they grind.',
        memoryAid: { title: 'Back and twist', text: 'Facets complain when you lean back and twist.' },
        onTheCouch: 'If leaning back and twisting is the sore direction, avoid positions that force the lower back into an arch. A pillow under the tummy in face-down lying can help.',
        simpler: 'Facet joints are little joints at the back of the spine. When they are worn, leaning back and twisting hurts most.',
      },
      {
        id: 'm32-l3-slip',
        heading: 'Spondylolisthesis: a vertebra that slips forwards',
        paragraphs: [
          'In **spondylolisthesis** (say spon-dee-low-lis-THEE-sis), one vertebra slips forwards. It is most common in the lower back. It is not the same as a slipped disc.',
          'The pain is often worse when standing or walking and eases with sitting or bending forwards. It can spread to the bottom or thighs, the hamstrings can be tight, and there can be numbness or tingling down one leg. Some people have no symptoms.',
          'In young people it can begin with **spondylolysis**, a stress fracture in a thin bridge of bone called the pars. Sports that repeatedly arch the back, such as gymnastics and weightlifting, make this more likely.',
        ],
        picture: 'A drawer in a chest of drawers that has slid out a little and will not sit flush.',
        memoryAid: { title: 'Listhesis means slip', text: 'Lysis is the crack. Listhesis is the slip.' },
        onTheCouch: 'A teenage gymnast with one-sided back pain on arching needs to see a doctor, not have deep massage. For someone already diagnosed, avoid forcing the back into extension and work with their physiotherapist’s advice.',
        simpler: 'One spine bone has slid forwards a little. Standing and arching often hurt. Sitting or bending forwards often helps. It needs a proper check before massage.',
      },
      {
        id: 'm32-l3-everyday',
        heading: 'Everyday back pain, and when it is not everyday',
        paragraphs: [
          'Back pain is very common and usually improves within a few weeks. Often there is no single clear cause. NHS treatment can include exercise and **manual therapy**, where a trained person massages and moves the muscles and joints.',
          'Suggest a GP when pain has not improved after a few weeks, is worse at night or after rest, comes from between the shoulder blades, comes with a change of shape or unexplained weight loss, or is worse on coughing or sneezing.',
          'Send the person for urgent help the same day if they are feverish or unwell with it. Call 999 or go to A&E for weakness, tingling or numbness in both legs, loss of feeling around the genitals or anus, new bladder or bowel changes, chest pain, or pain after a serious accident.',
        ],
        picture: 'Traffic lights. Green is ordinary ache that is easing. Amber is a GP. Red is both legs, saddle numbness, bladder or bowel.',
        memoryAid: { title: 'Both, below, bladder', text: 'Both legs, numbness below, and bladder or bowel changes: stop and send.' },
        onTheCouch: 'Ask the red flag questions every time, even with a client you know. If any answer is yes, do not massage. Explain why, and help them get care.',
        simpler: 'Most back pain gets better. If both legs are weak or numb, or the bladder, bowel or saddle area has changed, it is an emergency.',
      },
    ],
    questions: [
      {
        id: 'm32-q3-1',
        prompt: 'Which movements usually make facet joint pain worse?',
        options: ['Bending forwards while sitting', 'Leaning back and twisting', 'Lying still', 'Moving the ankles'],
        answer: 1,
        explanation: 'Extension and rotation press the facet joints together. Bending forwards usually takes the load off them.',
      },
      {
        id: 'm32-q3-2',
        prompt: 'What has happened in spondylolisthesis?',
        options: ['A disc has pushed out between two bones', 'The spine has twisted sideways', 'A hip muscle has torn', 'One vertebra has slipped forwards'],
        answer: 3,
        explanation: 'Spondylolisthesis is a forward slip of a vertebra. A disc problem and scoliosis are different conditions.',
      },
      {
        id: 'm32-q3-3',
        prompt: 'What often eases the pain of spondylolisthesis?',
        options: ['Sitting or bending forwards', 'Standing for a long time', 'Arching backwards', 'Walking uphill quickly'],
        answer: 0,
        explanation: 'Pain is often worse in standing or walking and relieved by sitting or bending forwards.',
      },
      {
        id: 'm32-q3-4',
        prompt: 'A client with back pain says both legs feel weak and they are struggling to pee. What do you do?',
        options: ['Give a firm lower back massage', 'Book them in next week', 'Stop, and get them emergency help', 'Stretch the hamstrings'],
        answer: 2,
        explanation: 'Weakness in both legs with bladder changes can mean pressure on the nerves at the base of the spine. This is a 999 or A&E situation.',
      },
    ],
  },
  {
    id: 'm32-l4-sij-piriformis',
    module: 32,
    code: '32.4',
    title: 'Buttock pain: the sacroiliac joint and piriformis',
    minutes: 15,
    reviewed: true,
    sources: [SIJ, PIRI, FAIR],
    sections: [
      {
        id: 'm32-l4-sij',
        heading: 'The sacroiliac joint',
        paragraphs: [
          'The two **sacroiliac joints** join the spine to the pelvis, where the sacrum meets the ilium. They are some of the biggest joints in the body. When one or both become inflamed, it is called **sacroiliitis**.',
          'Pain is felt in the low back and buttock and can spread to the hip or thigh. It is often worse after sitting or standing for a long time, or when turning the hips. Morning stiffness lasting more than an hour is an important clue.',
          'Arthritis is the main cause, including **ankylosing spondylitis**, where it can be an early sign. It can also happen in pregnancy, when hormones allow the joints to loosen.',
        ],
        picture: 'Two keystones, one on each side, wedged where the arch of the pelvis meets the column of the spine.',
        memoryAid: { title: 'Hour in the morning', text: 'Stiff for a few minutes is ordinary. Stiff for more than an hour is a reason to see a GP.' },
        onTheCouch: 'Ask how long morning stiffness lasts. A younger client with long morning stiffness and buttock pain should see a GP. Work gently around the gluteals, and never try to click the joint.',
        simpler: 'The sacroiliac joints link the spine and pelvis. When they are sore you feel it low down and in the buttock. Long morning stiffness needs a GP.',
      },
      {
        id: 'm32-l4-piri',
        heading: 'Piriformis syndrome',
        paragraphs: [
          'The **piriformis** is a flat, narrow muscle deep in the buttock. The sciatic nerve usually runs just underneath it. In **piriformis syndrome** the muscle presses on the nerve, causing aching, burning, tingling or numbness in the buttock and down the back of the leg.',
          'It feels a lot like sciatica from the back, but the squeeze is in the buttock. It is not very common. It is thought to cause only about 0.3 to 6 per cent of low back pain. Long sitting, climbing stairs, walking and running can bring it on.',
          'There is no single test that proves it. Doctors find it by ruling other causes out. In the **FAIR test** the person lies on the good side with the upper hip and knee bent to 90 degrees. The hip is moved across the body and turned inwards. Pain where the nerve meets the piriformis is a positive result.',
        ],
        picture: 'A hosepipe running under a doormat. If someone stands on the mat, the water struggles further down.',
        memoryAid: { title: 'FAIR squeeze', text: 'Flexion, ADduction, Internal Rotation: the FAIR position puts the piriformis on stretch.' },
        onTheCouch: 'Treatment can include rest, stretching and strengthening, and massage as an extra. Work the gluteals slowly first. If your pressure sends tingling down the leg, move off that spot. Numbness or weakness that is spreading needs a GP.',
        simpler: 'A small deep buttock muscle can press on the big nerve of the leg. It feels like sciatica. It is quite rare, so check for back problems first.',
      },
    ],
    questions: [
      {
        id: 'm32-q4-1',
        prompt: 'Which clue in sacroiliac pain should make you suggest a GP?',
        options: ['Feeling better after a short walk', 'Morning stiffness lasting more than an hour', 'Mild ache after gardening', 'Stiffness for two minutes on waking'],
        answer: 1,
        explanation: 'Stiffness lasting more than an hour points towards an inflammatory cause such as ankylosing spondylitis, and that needs medical assessment.',
      },
      {
        id: 'm32-q4-2',
        prompt: 'Where is the sciatic nerve squeezed in piriformis syndrome?',
        options: ['In the neck, by a disc', 'Behind the knee', 'At the ankle', 'In the buttock, by the piriformis'],
        answer: 3,
        explanation: 'The nerve usually runs under the piriformis, deep in the buttock, and that is where it is pressed.',
      },
      {
        id: 'm32-q4-3',
        prompt: 'What do the letters in the FAIR test stand for?',
        options: ['Flexion, adduction, internal rotation', 'Front, across, inner, rear', 'Flexion, abduction, external rotation', 'Foot, ankle, instep, rotation'],
        answer: 0,
        explanation: 'The hip is flexed, moved across the body and turned inwards. That lengthens the piriformis over the nerve.',
      },
      {
        id: 'm32-q4-4',
        prompt: 'Your pressure on the buttock sends tingling down the client’s leg. What should you do?',
        options: ['Press harder until it stops', 'Tell them it means it is working', 'Move off that spot and work more gently', 'Hold it for two minutes'],
        answer: 2,
        explanation: 'Tingling means you are irritating a nerve. Nerve symptoms are a reason to back off, not to push through.',
      },
    ],
  },
  {
    id: 'm32-l5-hip-groin',
    module: 32,
    code: '32.5',
    title: 'Groin strain, hernia, snapping hip and hip bursitis',
    minutes: 20,
    reviewed: true,
    sources: [STRAIN, SPRAIN, SPORTSH, HERNIA, SNAP, HIPBURS, BURS],
    sections: [
      {
        id: 'm32-l5-groin',
        heading: 'Groin and hip strains',
        paragraphs: [
          'A **hip strain** is an overstretched or torn muscle around the hip. The adductors on the inner thigh, the hip flexors at the front and the lower abdominals are often involved. The tear is frequently near the point where the muscle joins its tendon.',
          'It can happen suddenly, from a stretch, fall or blow, or slowly from repeated use. Once strained, the muscle is easier to injure again.',
          'For the first two to three days use **PRICE**: protection, rest, ice, compression and elevation. Avoid heat, alcohol and massage in those first days. Then start moving as soon as it can be done without pain stopping the movement.',
        ],
        picture: 'A new rope that has frayed where it meets the hook. The weak place is the join.',
        memoryAid: { title: 'PRICE before you pay', text: 'Protect, rest, ice, compress, elevate. Massage comes later.' },
        onTheCouch: 'Do not massage a fresh groin strain. Later, always explain, get consent, drape securely and offer a chaperone or a self-massage option, because this is a private area.',
        simpler: 'A groin strain is a pulled inner thigh or hip muscle. Rest and ice it for a few days. Massage waits until the early swelling stage is over.',
      },
      {
        id: 'm32-l5-hernias',
        heading: 'Hernia or “sports hernia”?',
        paragraphs: [
          'A true **hernia** is where part of an organ, such as the bowel, pushes through a weak spot in the muscle wall. An **inguinal hernia** appears in the groin and a **femoral hernia** at the top of the thigh near the groin. There may be a lump that gets bigger with a cough and smaller lying down, with a heavy, dragging feeling.',
          'Anyone who thinks they have a hernia should see a GP. If there is pain with a swollen tummy, vomiting, constipation or a high temperature, they need urgent help.',
          'A **sports hernia** is not a true hernia. It is a strain or tear in the soft tissue of the lower abdomen or groin, from twisting or changing direction hard. There is no bulge. It eases with rest, returns with sport, and hurts on a sit-up against resistance. Your course also calls it footballer’s hernia or Gilmore’s groin.',
        ],
        picture: 'A bicycle inner tube bulging through a split in the tyre is a true hernia. A frayed tyre with no bulge is a sports hernia.',
        memoryAid: { title: 'Bulge or no bulge', text: 'Bulge means a true hernia and a GP. No bulge, but groin pain with twisting, may be a sports hernia, and that needs assessing too.' },
        onTheCouch: 'Never press on or try to push back a lump in the groin. Keep off the area and refer.',
        simpler: 'A true hernia is something inside poking out through a weak spot. It makes a lump. A sports hernia is a tear with no lump. Both need a proper check.',
      },
      {
        id: 'm32-l5-snap',
        heading: 'Snapping hip',
        paragraphs: [
          '**Snapping hip** is a snap or pop felt when walking, getting up from a chair or swinging the leg. It happens when a tendon or muscle slides over a bump of bone.',
          'On the outside, the iliotibial band flicks over the **greater trochanter**. This is the most common place. At the front, it can be the rectus femoris or iliopsoas tendon. At the back, less often, a hamstring tendon catches on the sitting bone. Dancers are especially prone to it.',
          'It is usually painless and harmless, but it can lead to bursitis. Catching, locking or pain deep in the groin can mean a torn **labrum**, the cartilage rim of the socket, and that needs a medical check.',
        ],
        picture: 'A guitar string pulled over a knuckle: ping.',
        memoryAid: { title: 'Outside, front, back', text: 'Band on the outside, hip flexor at the front, hamstring at the back.' },
        onTheCouch: 'Ask the client to show you the snap, and feel where it happens with a flat hand. Work the muscles that feed that tendon, not the bony point.',
        simpler: 'A tendon flicks over a bump of bone and clicks. If it does not hurt, it is usually harmless. If the hip locks or hurts deep inside, refer.',
      },
      {
        id: 'm32-l5-bursa',
        heading: 'Hip bursitis',
        paragraphs: [
          'A **bursa** is a small sac of fluid that lets tissues slide over bone. In **trochanteric bursitis** the one over the bony point of the hip is sore. In **iliopsoas bursitis** the pain is in the groin.',
          'The outer type hurts at the point of the hip and down the outer thigh. It is worse at night, lying on that side, getting up from a chair, and with long walks, stairs or squats. It is more common in women and in middle age or later.',
          'First steps are rest from the things that annoy it, ice and time. See a GP if it has not improved after one to two weeks, if the joint cannot be moved, or if there is fever or feeling hot and shivery.',
        ],
        picture: 'A tiny water balloon between a shelf and a sliding door. Squash it all day and it swells.',
        memoryAid: { title: 'Night-side ache', text: 'Hurts at night on that side? Think bursa.' },
        onTheCouch: 'Do not press on the sore bursa. Position the client on the other side with a pillow between the knees, and work the muscles around it.',
        simpler: 'A bursa is a cushion of fluid. At the hip it can get sore, mostly at night when you lie on it. Leave the sore cushion alone and work around it.',
      },
    ],
    questions: [
      {
        id: 'm32-q5-1',
        prompt: 'What should be avoided in the first two to three days after a groin strain?',
        options: ['Ice wrapped in a towel', 'Massage and heat', 'Rest', 'A supportive bandage'],
        answer: 1,
        explanation: 'Heat, alcohol and massage can add to swelling in the first days. Ice, rest and compression are part of PRICE.',
      },
      {
        id: 'm32-q5-2',
        prompt: 'A client has a groin lump that grows when they cough and shrinks when they lie down. What should you do?',
        options: ['Push it back in', 'Use deep friction on it', 'Stretch the adductors hard', 'Keep off it and ask them to see a GP'],
        answer: 3,
        explanation: 'That is the usual story of a hernia. Never press on it. A GP needs to assess it, and vomiting, a swollen tummy or fever with it is urgent.',
      },
      {
        id: 'm32-q5-3',
        prompt: 'Which structure causes the most common type of snapping hip?',
        options: ['The iliotibial band moving over the greater trochanter', 'The patellar tendon under the kneecap', 'The Achilles tendon at the heel', 'The biceps tendon at the shoulder'],
        answer: 0,
        explanation: 'The iliotibial band sliding over the greater trochanter on the outer hip is the most common cause.',
      },
      {
        id: 'm32-q5-4',
        prompt: 'Which story best fits trochanteric bursitis?',
        options: ['Tingling in the thumb and first two fingers', 'Pain under the heel with the first steps of the day', 'Outer hip pain that is worse at night lying on that side', 'A bulge in the groin on coughing'],
        answer: 2,
        explanation: 'Pain at the point of the hip, worse at night and when lying on it, fits an irritated outer hip bursa.',
      },
    ],
  },
];
