import type { Lesson } from './types';

/**
 * Module 10: Skin and fascia. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 * Fascial gliding and hyaluronan are a young research area: the lessons say where an idea is still a theory.
 */
const SKIN_LAYERS = { title: 'OpenStax Anatomy and Physiology, 5.1 Layers of the Skin', url: 'https://openstax.org/books/anatomy-and-physiology/pages/5-1-layers-of-the-skin' };
const SKIN_JOBS = { title: 'OpenStax Anatomy and Physiology, 5.3 Functions of the Integumentary System', url: 'https://openstax.org/books/anatomy-and-physiology/pages/5-3-functions-of-the-integumentary-system' };
const EPITHELIUM = { title: 'OpenStax Anatomy and Physiology, 4.2 Epithelial Tissue', url: 'https://openstax.org/books/anatomy-and-physiology/pages/4-2-epithelial-tissue' };
const SENSES = { title: 'OpenStax Anatomy and Physiology, 14.1 Sensory Perception', url: 'https://openstax.org/books/anatomy-and-physiology/pages/14-1-sensory-perception' };
const KENHUB_FASCIA = { title: 'Kenhub, Fascia', url: 'https://www.kenhub.com/en/library/anatomy/fascia' };
const RADIOPAEDIA_FASCIA = { title: 'Radiopaedia, Fascia', url: 'https://radiopaedia.org/articles/fascia' };
const PRATT = { title: 'Pratt (2021), Hyaluronan and the Fascial Frontier, International Journal of Molecular Sciences 22(13): 6845', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8269293' };
const FEDE = { title: 'Fede and others (2018), Quantification of hyaluronan in human fasciae, Journal of Anatomy 233(4): 552 to 556', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6131966' };
const DEEP_FASCIA = { title: 'Fede and others (2021), A Closer Look at the Cellular and Molecular Components of the Deep/Muscular Fasciae, International Journal of Molecular Sciences', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7866861/' };

export const MODULE_10_LESSONS: Lesson[] = [
  {
    id: 'm10-l1-skin-layers',
    module: 10,
    code: '10.1',
    title: 'The layers of the skin',
    minutes: 15,
    reviewed: true,
    sources: [SKIN_LAYERS, EPITHELIUM],
    sections: [
      {
        id: 'm10-l1-three',
        heading: 'Three layers, top to bottom',
        paragraphs: [
          'Skin is the first thing your hands touch on every client, so let’s get to know it. It has two layers of its own: the **epidermis** on top and the **dermis** underneath. Below those sits the **hypodermis**, which isn’t strictly part of the skin but is always taught with it.',
          '“Epi” means upon, so the epidermis sits upon the dermis. “Hypo” means under, so the hypodermis sits under it. The dermis is the meat in the sandwich.',
          'The hypodermis (also called the **subcutaneous layer**) is loose connective tissue and fat. It joins the skin to the **fascia** around your muscles and bones, and it stores fat, keeps you warm and cushions what’s underneath.',
        ],
        picture: 'A Victoria sponge. The thin icing on top is the epidermis. The thick, springy sponge is the dermis. The squishy layer of jam and cream underneath, holding it on the plate, is the hypodermis.',
        memoryAid: { title: 'Epi on top, hypo below', text: 'Epi is upon, hypo is under, dermis is the filling. Like a hypodermic needle: it goes under the skin.' },
        onTheCouch: 'When you glide oil over a client’s back you are moving across the epidermis, but the pressure travels down through the dermis and the cushiony hypodermis before it reaches muscle. A client with more hypodermis has more padding between your hands and their muscles.',
        simpler: 'Skin has a thin top layer (epidermis) and a thicker layer below (dermis). Under the skin is the hypodermis: fat and loose tissue that joins the skin to the muscles below.',
      },
      {
        id: 'm10-l1-epidermis',
        heading: 'The epidermis: a brick wall that rebuilds itself',
        paragraphs: [
          'The epidermis has no blood vessels of its own: it is **avascular**. It gets what it needs from the dermis below.',
          'New cells are made in the deepest layer, the **stratum basale**, and get pushed up towards the surface. On the way they fill with **keratin**, a tough protein, and by the time they reach the top layer, the **stratum corneum**, they are dead, flat and tightly packed. That top layer is usually 15 to 30 cells thick and is completely replaced in about 4 weeks.',
          'Most skin has four layers. Thick skin, found only on the palms, the soles of the feet and the fingers and toes, has a fifth, the **stratum lucidum**, a clear layer tucked just under the stratum corneum.',
          'From the surface down, the layers are: corneum, lucidum (thick skin only), granulosum, spinosum, basale.',
        ],
        picture: 'An escalator in a shopping centre. Brand new cells step on at the bottom floor (basale). As they ride up they put on heavier and heavier keratin armour, and by the top floor (corneum) they have fallen asleep in their armour and get brushed off the end.',
        memoryAid: { title: 'Come, Let’s Get Sun Burnt', text: 'Corneum, Lucidum, Granulosum, Spinosum, Basale: surface to deep. Lucidum only turns up on palms and soles, like a guest who only comes to the hands-and-feet party.' },
        onTheCouch: 'The skin flakes on your towel after a session are stratum corneum cells: dead, keratin-filled and ready to come off. And because the epidermis has no blood vessels, a tiny scrape that doesn’t bleed has probably only touched the epidermis.',
        simpler: 'The top layer of skin has no blood vessels. New cells are made at the bottom and move up, toughening with keratin and dying as they go. The dead top layer is replaced about every 4 weeks. Palms and soles have one extra layer.',
      },
      {
        id: 'm10-l1-dermis',
        heading: 'The dermis: the busy layer',
        paragraphs: [
          'The dermis is where the action is. It has two layers.',
          'The **papillary layer**, just under the epidermis, is loose connective tissue with small blood vessels, lymphatic capillaries, nerve fibres and touch receptors called **Meissner corpuscles**. It pushes little bumps (**dermal papillae**) up into the epidermis.',
          'The **reticular layer**, deeper and much thicker, is dense irregular connective tissue. Its **collagen** gives skin strength, and its **elastin** lets skin stretch and spring back. It is well supplied with blood vessels and nerves.',
        ],
        picture: 'A mattress. The papillary layer is the soft topper, full of wires (nerves) and little pipes (vessels). The reticular layer is the firm sprung base below: collagen is the strong fabric, elastin is the springs.',
        memoryAid: { title: 'Papillary is pipes and touch, reticular is rope and springs', text: 'Papillary (top): pipes and touch receptors. Reticular (bottom): collagen rope and elastin springs.' },
        onTheCouch: 'Gently pinch the skin on the back of a client’s hand and let go. The way it springs back flat is the elastin in the reticular dermis doing its job, and the strength that stops it tearing is the collagen.',
        simpler: 'The dermis has two parts. The top part (papillary) holds small blood vessels, nerves and touch receptors. The deeper part (reticular) is strong and stretchy because of collagen and elastin.',
      },
    ],
    questions: [
      {
        id: 'm10-q1-1',
        prompt: 'Which layer is NOT strictly part of the skin?',
        options: ['Epidermis', 'Dermis', 'Hypodermis', 'Stratum corneum'],
        answer: 2,
        explanation: 'The hypodermis: it sits under the skin and joins it to the fascia below. The epidermis and dermis are the two layers of skin itself, and the stratum corneum is the top layer of the epidermis, so it’s part of the skin too.',
      },
      {
        id: 'm10-q1-2',
        prompt: 'Where are new epidermal cells made?',
        options: ['Stratum corneum', 'Stratum basale', 'Reticular dermis', 'Hypodermis'],
        answer: 1,
        explanation: 'The stratum basale, the bottom floor of the escalator. The stratum corneum is the top, where cells are already dead. The reticular dermis and hypodermis are below the epidermis, so they don’t make epidermal cells.',
      },
      {
        id: 'm10-q1-3',
        prompt: 'A client grazes their knee and it doesn’t bleed. Which layer has probably been damaged?',
        options: ['Only the epidermis', 'The reticular dermis', 'The hypodermis', 'The deep fascia'],
        answer: 0,
        explanation: 'Only the epidermis, because it has no blood vessels. The dermis and hypodermis both have a good blood supply, so damage that deep would usually bleed.',
      },
      {
        id: 'm10-q1-4',
        prompt: 'Where would you find the stratum lucidum?',
        options: ['Everywhere on the body', 'Only on the back and shoulders', 'Only in thick skin: palms, soles, fingers and toes', 'Only in the dermis'],
        answer: 2,
        explanation: 'Only in thick skin: palms, soles and the digits, the hands-and-feet party guest. Most skin is thin skin with four layers, so not everywhere, and the back is thin skin. It’s an epidermis layer, not a dermis one.',
      },
      {
        id: 'm10-q1-5',
        prompt: 'What lets skin spring back after you pinch it?',
        options: ['Keratin', 'Elastin in the dermis', 'Fat in the hypodermis', 'Melanin'],
        answer: 1,
        explanation: 'Elastin, the springs in the reticular dermis. Keratin toughens the epidermis but doesn’t recoil, fat cushions and insulates, and melanin is skin pigment that protects against UV light.',
      },
    ],
  },
  {
    id: 'm10-l2-skin-jobs',
    module: 10,
    code: '10.2',
    title: 'What skin feels and does',
    minutes: 15,
    reviewed: true,
    sources: [SKIN_JOBS, SKIN_LAYERS, SENSES],
    sections: [
      {
        id: 'm10-l2-touch',
        heading: 'Touch receptors: your client’s skin is listening',
        paragraphs: [
          'Every stroke you make is read by receptors in your client’s skin. Three to know:',
          'Meissner corpuscles sit in the papillary dermis and detect light touch. They are most concentrated in the fingertips.',
          '**Pacinian corpuscles** sit in the deeper layers of the skin and detect vibration.',
          '**Merkel cells** sit in the stratum basale, the deepest layer of the epidermis, and are touch receptors too. Hair follicles also have nerve endings around their base that sense the hair being moved, and pain and temperature receptors are spread throughout the skin.',
        ],
        picture: 'A three-piece band in your client’s skin. Meissner is the light-fingered harpist near the top who notices the softest brush. Pacinian is the bass player down in the basement who only feels the buzz of vibration. Merkel is the drummer sitting right at the bottom of the epidermis keeping touch time.',
        memoryAid: { title: 'Meissner is mild, Pacinian is percussion', text: 'Meissner: mild, light touch, near the top. Pacinian: pulsing vibration and deep pressure, down deep. Merkel marks the spot: touch, at the base of the epidermis.' },
        onTheCouch: 'A feather-light first stroke still gets noticed, thanks to Meissner corpuscles, which is why a calm, confident first touch matters so much. Vibration techniques are talking mainly to the Pacinian corpuscles further down.',
        simpler: 'Skin has touch receptors. Meissner corpuscles near the surface feel light touch. Pacinian corpuscles deeper down feel vibration. Merkel cells at the bottom of the epidermis feel touch too.',
      },
      {
        id: 'm10-l2-heat',
        heading: 'Skin as the body’s radiator',
        paragraphs: [
          'Skin helps control body temperature, steered by the sympathetic nervous system from Module 6.',
          'When you are hot, small arteries (**arterioles**) in the dermis widen, so more blood flows near the surface and gives off heat. That’s why people go red when they exercise. Sweat glands also release sweat, which cools you as it evaporates. An active person can sweat roughly 0.7 to 1.5 litres an hour.',
          'When you are cold, those arterioles narrow to keep warm blood in the core, mostly in the fingers, toes and tip of the nose. That’s why cold skin can look pale.',
        ],
        picture: 'A house with radiators under every window. Hot day: open the windows (dilate) so the heat escapes, and run the sprinklers (sweat). Cold day: close the windows tight (constrict), starting with the ones furthest away, in the fingers and toes.',
        memoryAid: { title: 'Red to shed, white to keep it tight', text: 'Red skin: vessels wide, shedding heat. Pale skin: vessels tight, keeping heat in.' },
        onTheCouch: 'A client who arrives straight from a run will often be pink and sweaty: dermal arterioles wide open to dump heat. A client with icy, pale hands may just be cold, so a warm room and a blanket help before you start.',
        simpler: 'When hot, blood vessels in the skin widen to let heat out, so skin goes red, and sweat cools you. When cold, they narrow to keep heat in, so fingers and toes can go pale.',
      },
      {
        id: 'm10-l2-shield',
        heading: 'Skin as a shield',
        paragraphs: [
          'Skin protects you from germs, chemicals and the environment, and stops you drying out. Keratin and fatty molecules in the stratum corneum hold water in.',
          '**Melanin**, made by **melanocytes** in the stratum basale, protects against UV damage. Sweat even contains **dermicidin**, a natural antibiotic that helps stop microbes overgrowing on the skin.',
          'Skin also makes vitamin D when UV light hits it.',
        ],
        picture: 'A castle wall. The bricks are dead keratin cells, the mortar is waterproof fat, the archers on the battlements are dermicidin in sweat, and the sunshade over the top is melanin.',
        memoryAid: { title: 'Wall, waterproof, sunshade, vitamin D', text: 'Skin keeps germs out, water in, sun off, and makes vitamin D.' },
        onTheCouch: 'Because the skin is your client’s barrier, broken or infected skin is somewhere you don’t massage over. You’ll meet the full list of no-go areas in the pathology modules.',
        simpler: 'Skin keeps germs out and water in. Melanin protects against the sun, sweat has a natural germ-killer, and skin makes vitamin D in sunlight.',
      },
    ],
    questions: [
      {
        id: 'm10-q2-1',
        prompt: 'Which receptor detects light touch and is concentrated in the fingertips?',
        options: ['Pacinian corpuscle', 'Meissner corpuscle', 'Melanocyte', 'Sweat gland'],
        answer: 1,
        explanation: 'The Meissner corpuscle: mild, light touch, in the papillary dermis. Pacinian corpuscles are the tempting answer, but they sit deeper and detect vibration. Melanocytes make pigment and sweat glands cool you; neither is a touch receptor.',
      },
      {
        id: 'm10-q2-2',
        prompt: 'Which receptor mainly detects vibration?',
        options: ['Meissner corpuscle', 'Merkel cell', 'Pacinian corpuscle', 'Hair root plexus'],
        answer: 2,
        explanation: 'The Pacinian corpuscle, the bass player in the basement. Meissner corpuscles and Merkel cells detect touch, and the hair root plexus senses hairs being moved.',
      },
      {
        id: 'm10-q2-3',
        prompt: 'Why does skin go red during exercise?',
        options: ['Dermal arterioles widen to release heat', 'The epidermis gets thicker', 'Melanin is released', 'Arterioles narrow to save heat'],
        answer: 0,
        explanation: 'Dermal arterioles widen so more warm blood comes to the surface: red to shed. Arterioles narrowing is the opposite, keeping heat in, which makes skin pale. The epidermis doesn’t thicken in a workout, and melanin is a pigment that protects against UV light.',
      },
      {
        id: 'm10-q2-4',
        prompt: 'Which part of the nervous system steers sweating and skin blood flow?',
        options: ['The somatic nervous system', 'The sympathetic nervous system', 'The cerebellum', 'The spinal reflex arc'],
        answer: 1,
        explanation: 'The sympathetic nervous system, from Module 6. The somatic system controls voluntary muscle, the cerebellum coordinates movement, and a reflex arc is a quick automatic loop, not a temperature control system.',
      },
      {
        id: 'm10-q2-5',
        prompt: 'What does melanin do?',
        options: ['Detects vibration', 'Protects against UV damage', 'Lets skin stretch', 'Waterproofs the stratum corneum'],
        answer: 1,
        explanation: 'It protects against UV damage: the sunshade. Vibration is the Pacinian corpuscle’s job, stretch comes from elastin, and waterproofing comes from keratin and fatty molecules in the stratum corneum.',
      },
    ],
  },
  {
    id: 'm10-l3-fascia',
    module: 10,
    code: '10.3',
    title: 'Fascia and tissue glide',
    minutes: 20,
    reviewed: true,
    sources: [KENHUB_FASCIA, RADIOPAEDIA_FASCIA, PRATT, FEDE, DEEP_FASCIA, SKIN_LAYERS],
    sections: [
      {
        id: 'm10-l3-what',
        heading: 'What is fascia?',
        paragraphs: [
          'Fascia is a general name for sheets and sheaths of connective tissue that wrap, attach and separate the structures under your skin.',
          '**Superficial fascia** is the layer just under the dermis. It’s the same thing you met as the hypodermis: loose connective tissue and fat.',
          '**Deep fascia** is denser and tougher. It wraps around muscles, and it carries on inwards to join the **epimysium**, the muscle’s own outer wrapping that you met in Module 4. Well-known examples are the **fascia lata** around the thigh and the **plantar fascia** on the sole of the foot.',
          'Fascia protects and supports deeper structures, reduces friction between muscles, helps transmit movement from muscle to bone, and gives some muscles somewhere to attach.',
        ],
        picture: 'An orange. The peel is the skin. The soft white pith under the peel is the superficial fascia. The thin, tough skin around each segment is the deep fascia, and it holds each juicy segment (a muscle) in its own neat bag.',
        memoryAid: { title: 'Pith and segment skins', text: 'Superficial fascia is the pith (soft, fatty, under the peel). Deep fascia is the segment skins (tough, wraps each muscle).' },
        onTheCouch: 'Light, broad strokes work in the superficial layers. To reach deep fascia you need enough pressure to get down to the muscle surface, which is why deeper work uses forearms, knuckles or elbows rather than fingertips.',
        simpler: 'Fascia is connective tissue that wraps things under the skin. Superficial fascia is the soft fatty layer just under the skin. Deep fascia is tough and wraps around each muscle.',
      },
      {
        id: 'm10-l3-glide',
        heading: 'Tissue glide: why layers slide',
        paragraphs: [
          'Healthy tissues need to slide over each other when you move. Deep fascia is built in 2 to 3 layers of collagen fibres, and the fibres in neighbouring layers may run in different directions, with a very thin layer of loose connective tissue between them so they can slide.',
          'A slippery substance called **hyaluronan** (also called hyaluronic acid) sits between the deep fascia and the muscle, and in the loose tissue between the fascial layers. It acts as a lubricant so the layers can glide.',
          'Movement helps the body make and recycle hyaluronan. One theory is that when a body part is kept still for a long time, the hyaluronan gets thicker and stickier and the layers glide less well, which researchers call **densification**.',
          'Researchers have suggested that massage and warmth might help loosen sticky hyaluronan, but this is still a theory. The honest answer for a client is that we don’t know for certain yet.',
        ],
        picture: 'A stack of shirts in a drawer with a layer of hair gel between each one. Fresh gel: the shirts slide about easily. Leave the drawer shut for months and the gel goes gloopy and tacky, and the shirts start to stick together.',
        memoryAid: { title: 'Motion is lotion', text: 'Movement keeps the hyaluronan slippery. Stillness may make it sticky. Massage helping is a theory, not a fact (yet).' },
        onTheCouch: 'A client who has been in a cast or sat at a desk all week may feel stiff in a way that isn’t just the muscles. Encourage regular movement between sessions, and be honest that hands-on work loosening fascia is a promising idea that is still being researched.',
        simpler: 'Fascia layers and muscles need to slide over each other. A slippery substance called hyaluronan helps them glide. Movement keeps it slippery. Long stillness may make it sticky, but that is still being researched.',
      },
    ],
    questions: [
      {
        id: 'm10-q3-1',
        prompt: 'Superficial fascia is another name for…',
        options: ['The epidermis', 'The hypodermis', 'The epimysium', 'The plantar fascia'],
        answer: 1,
        explanation: 'The hypodermis, the pith under the peel. The epidermis is the top layer of skin, the epimysium is the muscle’s own wrapping (which deep fascia joins), and the plantar fascia is an example of deep fascia.',
      },
      {
        id: 'm10-q3-2',
        prompt: 'Which best describes deep fascia?',
        options: ['Soft fatty tissue just under the skin', 'Dense connective tissue that wraps muscles', 'The dead top layer of skin', 'A type of touch receptor'],
        answer: 1,
        explanation: 'Dense connective tissue that wraps muscles: the segment skins. Soft fatty tissue under the skin is superficial fascia, the tempting mix-up. The dead top layer is the stratum corneum, and fascia isn’t a receptor.',
      },
      {
        id: 'm10-q3-3',
        prompt: 'What does hyaluronan do in fascia?',
        options: ['Makes the tissue waterproof', 'Acts as a lubricant so layers can glide', 'Detects vibration', 'Gives the tissue its colour'],
        answer: 1,
        explanation: 'It acts as a lubricant, the hair gel between the shirts. Waterproofing is keratin and fat in the stratum corneum, vibration is the Pacinian corpuscle, and colour is melanin.',
      },
      {
        id: 'm10-q3-4',
        prompt: 'A client asks: “Does massage break down sticky fascia?” What’s the most accurate answer?',
        options: ['Yes, it’s been proven', 'No, fascia can’t change at all', 'It’s a promising theory, but not proven yet', 'Only if you use oil'],
        answer: 2,
        explanation: 'It’s a promising theory but not proven. The research review we used says the idea that massage and warmth reverse sticky hyaluronan is theoretical, so “proven” overclaims. Saying fascia can’t change goes too far the other way: movement clearly affects hyaluronan. Oil just reduces friction on the skin.',
      },
      {
        id: 'm10-q3-5',
        prompt: 'Which of these is a well-known example of deep fascia?',
        options: ['Fascia lata', 'Stratum basale', 'Meissner corpuscle', 'Papillary dermis'],
        answer: 0,
        explanation: 'The fascia lata, around the thigh. The stratum basale is the bottom layer of the epidermis, the Meissner corpuscle is a touch receptor, and the papillary dermis is the top part of the dermis.',
      },
    ],
  },
];
