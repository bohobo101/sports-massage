import type { Lesson } from './types';

/**
 * Module 16: Inflammation and healing. Written 9 Dec 2026 in the teacher voice.
 * Every fact was checked by Claude against the sources listed on each lesson. Claims that could not be checked were left out.
 * Memory aids are tied to the topic (B3x's rule, 9 Dec 2026).
 */
const INNATE = { title: 'OpenStax Anatomy and Physiology, 21.2 Barrier Defenses and the Innate Immune Response', url: 'https://openstax.org/books/anatomy-and-physiology/pages/21-2-barrier-defenses-and-the-innate-immune-response' };
const HEALING = { title: 'Physiopedia, Soft Tissue Healing', url: 'https://www.physio-pedia.com/Soft_Tissue_Healing' };
const PEACE = { title: 'Dubois and Esculier, Soft-tissue injuries simply need PEACE and LOVE, British Journal of Sports Medicine', url: 'https://bjsm.bmj.com/content/54/2/72.full' };
const NHS_SPRAINS = { title: 'NHS, Sprains and strains', url: 'https://www.nhs.uk/conditions/sprains-and-strains/' };
const PEACE_REVIEW = { title: 'Review of PEACE and LOVE, the new era of RICE in acute soft tissue injury management? A narrative review (2025)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12489226/' };

export const MODULE_16_LESSONS: Lesson[] = [
  {
    id: 'm16-l1-inflammation',
    module: 16,
    code: '16.1',
    title: 'Inflammation',
    minutes: 15,
    reviewed: true,
    sources: [INNATE],
    sections: [
      {
        id: 'm16-l1-signs',
        heading: 'The signs you can see and feel',
        paragraphs: [
          '**Inflammation** is the body’s response to damage. It doesn’t need an infection: a torn muscle or a sprained ankle sets it off too.',
          'The four classic signs are heat, redness, pain and swelling. Loss of function is sometimes added as a fifth.',
          'Inflammation is useful. It removes debris, walls off the area and brings in the **clotting factors** that start repair.',
        ],
        picture: 'Stubbing your toe on the bed. Within minutes it’s hot, red, throbbing, puffed up, and you can’t bend it properly.',
        memoryAid: { title: 'The stubbed toe check', text: 'Hot, red, hurts, puffy, and won’t work: heat, redness, pain, swelling and loss of function. If you can tick these off, you’re looking at inflammation.' },
        onTheCouch: 'If an area is hot, red and swollen, it is actively inflamed. Don’t massage directly over it. Ask what happened and when, and work elsewhere or refer if you are unsure.',
        simpler: 'Inflammation is how the body reacts to injury. The signs are heat, redness, pain, swelling and sometimes loss of function. It is part of healing, not just a problem.',
      },
      {
        id: 'm16-l1-why',
        heading: 'Why each sign happens',
        paragraphs: [
          'Damaged cells release chemicals. **Histamine** widens the local blood vessels (**vasodilation**), so more blood flows in. That extra blood causes the heat and redness.',
          'Histamine also makes the capillaries leaky. Plasma leaks into the tissue and becomes the swelling (**oedema**).',
          '**Prostaglandins** also widen vessels and are a major cause of the pain. Painkillers such as ibuprofen and aspirin work by reducing prostaglandin production.',
        ],
        picture: 'A motorway with extra lanes suddenly opened (vasodilation). More traffic pours in, the road gets hot and red with brake lights, and the leaky hard shoulder lets cars spill out onto the verge (swelling).',
        memoryAid: { title: 'Histamine opens the floodgates', text: 'Histamine: wider pipes (heat and redness) and leaky pipes (swelling). Prostaglandins: the pain messengers that ibuprofen turns down.' },
        onTheCouch: 'Clients sometimes take anti-inflammatory painkillers before a session. Pain is one of your guides to pressure, so ask about painkillers at consultation and be more cautious if they’ve taken some.',
        simpler: 'Histamine makes blood vessels wider (heat and redness) and leaky (swelling). Prostaglandins cause much of the pain. Ibuprofen works by reducing prostaglandins.',
      },
      {
        id: 'm16-l1-cells',
        heading: 'The clean-up crew, and when it goes on too long',
        paragraphs: [
          '**Neutrophils**, a type of white blood cell, arrive early. Then **macrophages** are called in to clear up the debris.',
          '**Acute inflammation** is a short-term response to an injury.',
          'If the cause isn’t sorted out, inflammation can become chronic. **Chronic inflammation** is linked with tissue destruction and **fibrosis** (extra scar-like tissue). Causes include persisting irritants and **autoimmune** conditions such as rheumatoid arthritis.',
        ],
        picture: 'After a party, the first friends to arrive grab the mess quickly (neutrophils). Then the professional cleaners turn up with hoovers and bin bags to finish the job (macrophages).',
        memoryAid: { title: 'Neutrophils first, macrophages mop up', text: 'Neutrophils are the nimble ones, in first. Macrophages (“macro” means big) follow for the big tidy.' },
        onTheCouch: 'A client with rheumatoid arthritis may have flare-ups. During a flare, affected joints are inflamed, so avoid working on them and follow their doctor’s advice.',
        simpler: 'Neutrophils arrive first, then macrophages clear up. Acute inflammation is short-term. Chronic inflammation goes on too long and can damage tissue.',
      },
    ],
    questions: [
      {
        id: 'm16-q1-1',
        prompt: 'Which is NOT one of the four classic signs of inflammation?',
        options: ['Heat', 'Redness', 'Swelling', 'Itching'],
        answer: 3,
        explanation: 'Itching isn’t on the list. The stubbed toe check is heat, redness, pain and swelling, with loss of function sometimes added as a fifth.',
      },
      {
        id: 'm16-q1-2',
        prompt: 'What causes the swelling in inflammation?',
        options: ['Fat building up', 'Leaky capillaries letting plasma into the tissue', 'Muscle spasm', 'Bone growth'],
        answer: 1,
        explanation: 'Leaky capillaries: histamine makes them let plasma out into the tissue. Fat, spasm and bone growth don’t cause the quick puffiness of an injury.',
      },
      {
        id: 'm16-q1-3',
        prompt: 'Which chemicals are a major cause of inflammatory pain, and are reduced by ibuprofen?',
        options: ['Prostaglandins', 'Histamine', 'Collagen', 'Neutrophils'],
        answer: 0,
        explanation: 'Prostaglandins, the pain messengers. Histamine is the tempting answer because it widens vessels too, but ibuprofen works on prostaglandins. Collagen is a structural protein and neutrophils are cells.',
      },
      {
        id: 'm16-q1-4',
        prompt: 'Which cells arrive early, and which come in to clear the debris?',
        options: ['Macrophages first, then neutrophils', 'Neutrophils first, then macrophages', 'Red blood cells, then platelets', 'Fibroblasts, then neutrophils'],
        answer: 1,
        explanation: 'Neutrophils first, macrophages mop up. Macrophages first is the same pair in the wrong order. Red cells and platelets aren’t the clean-up crew, and fibroblasts are the builders of the next lesson.',
      },
    ],
  },
  {
    id: 'm16-l2-healing',
    module: 16,
    code: '16.2',
    title: 'How soft tissue heals',
    minutes: 15,
    reviewed: true,
    sources: [HEALING],
    sections: [
      {
        id: 'm16-l2-phases',
        heading: 'Four overlapping phases',
        paragraphs: [
          'Bleeding: lasts roughly 6 to 8 hours after the injury (up to 24 hours for a crush injury).',
          'Inflammation: starts within 6 to 8 hours, peaks at 1 to 3 days, and settles over a few weeks.',
          '**Proliferation**: starts 24 to 48 hours after injury and lasts up to 2 to 3 weeks. New blood vessels grow in and new tissue is laid down.',
          '**Remodelling**: starts around the peak of proliferation and carries on for a long time, slowly organising the new tissue into a scar. The phases overlap rather than switching cleanly from one to the next.',
        ],
        picture: 'A burst water pipe in a house. First the leak (bleeding). Then the emergency crew and cleaners (inflammation). Then the builders put up new walls (proliferation). Finally the decorators spend months sanding, painting and tidying (remodelling).',
        memoryAid: { title: 'Leak, crew, builders, decorators', text: 'Bleeding (the leak), inflammation (the emergency crew), proliferation (the builders), remodelling (the decorators who take the longest).' },
        onTheCouch: 'Always ask when an injury happened. Days ago means you’re in the inflammation or early building phase. Weeks or months ago means remodelling, when the tissue is ready for more work.',
        simpler: 'Soft tissue heals in four overlapping stages: bleeding (hours), inflammation (days), building new tissue (up to a few weeks) and remodelling into a scar (a long time).',
      },
      {
        id: 'm16-l2-collagen',
        heading: 'Collagen: temporary first, stronger later',
        paragraphs: [
          '**Fibroblasts** are the builder cells. In proliferation they first make **type III collagen**, a quick, weaker type.',
          'As the tissue matures they make less type III and more of the stronger **type I collagen**.',
          'Even after remodelling, scar tissue rarely gets back the full strength of the original tissue.',
        ],
        picture: 'Builders put up scaffolding and temporary plywood (type III) to close the gap fast. Later it’s swapped for proper brick (type I). The wall is solid, but never quite as good as the original.',
        memoryAid: { title: 'Three is temporary, one is the one', text: 'Type III collagen goes in first as a quick patch. Type I is the strong one that replaces it.' },
        onTheCouch: 'This is why old injuries can feel different under your hands: a scar is never quite the same as the original tissue. Ask about old injuries when you feel a change in texture.',
        simpler: 'Builder cells called fibroblasts lay down weak type III collagen first, then swap it for stronger type I. Scar tissue rarely becomes as strong as the original.',
      },
    ],
    questions: [
      {
        id: 'm16-q2-1',
        prompt: 'What is the correct order of the healing phases?',
        options: ['Inflammation, bleeding, remodelling, proliferation', 'Bleeding, inflammation, proliferation, remodelling', 'Proliferation, bleeding, inflammation, remodelling', 'Bleeding, remodelling, inflammation, proliferation'],
        answer: 1,
        explanation: 'Leak, crew, builders, decorators: bleeding, inflammation, proliferation, remodelling. The others shuffle the order. Remember too that the phases overlap.',
      },
      {
        id: 'm16-q2-2',
        prompt: 'When does inflammation usually peak after an injury?',
        options: ['Within 1 hour', 'At 1 to 3 days', 'At 3 weeks', 'After 6 months'],
        answer: 1,
        explanation: 'At 1 to 3 days. In the first hour, bleeding is the main event. By 3 weeks, proliferation is finishing, and 6 months is deep into remodelling.',
      },
      {
        id: 'm16-q2-3',
        prompt: 'Which collagen is laid down first, as a quick patch?',
        options: ['Type I', 'Type III', 'Type II', 'Elastin'],
        answer: 1,
        explanation: 'Type III: three is temporary. Type I is the stronger one that replaces it later. Type II isn’t part of this healing story, and elastin is a different protein altogether.',
      },
      {
        id: 'm16-q2-4',
        prompt: 'How strong is a fully remodelled scar compared with the original tissue?',
        options: ['Always stronger', 'Exactly the same', 'Rarely as strong', 'It has no strength'],
        answer: 2,
        explanation: 'Rarely as strong: the brick wall is solid but never quite the original. “Stronger” and “the same” are hopeful myths, and a scar certainly has strength.',
      },
    ],
  },
  {
    id: 'm16-l3-peace-love',
    module: 16,
    code: '16.3',
    title: 'Helping healing: PEACE and LOVE',
    minutes: 15,
    reviewed: true,
    sources: [PEACE, PEACE_REVIEW, HEALING, NHS_SPRAINS],
    sections: [
      {
        id: 'm16-l3-peace',
        heading: 'Straight after injury: PEACE',
        paragraphs: [
          'Blaise Dubois and Jean-Francois Esculier wrote **PEACE** and **LOVE** for soft tissue injuries in the British Journal of Sports Medicine. Many people still learned the older **RICE** (rest, ice, compression, elevation).',
          'P is **Protect**: limit movement for about 1 to 3 days, letting pain guide you.',
          'E is **Elevate**: raise the limb above the heart. The evidence is weak, but the risk is low.',
          'A is Avoid anti-inflammatories. Inflammation is part of healing, and the authors say there is no high-quality evidence for ice on soft tissue injuries. Never tell a client to stop prescribed medicine.',
          'PEACE is a newer approach, and doctors don’t all agree on avoiding ice and anti-inflammatories. The NHS still advises ice for up to 20 minutes every 2 to 3 hours, and says ibuprofen can bring down swelling, so know both. It also says to avoid massage for the first couple of days.',
          'C is **Compress**, with tape or bandages, to limit swelling. E is Educate: active recovery beats passive treatment, and realistic expectations matter.',
        ],
        picture: 'A peace sign held up over a freshly sprained ankle resting on a cushion, wrapped in a bandage, with a little sign saying “let the crew work”.',
        memoryAid: { title: 'PEACE first, while the crew works', text: 'Protect, Elevate, Avoid anti-inflammatories, Compress, Educate. Keep the peace while inflammation does its job.' },
        onTheCouch: 'PEACE says to protect a fresh injury and avoid treatments that switch off inflammation. That means no deep work on a fresh injury. Educate the client, and refer if the injury looks serious.',
        simpler: 'For a fresh injury, PEACE: protect it, raise it, avoid anti-inflammatories, compress it and learn what to expect. It is a newer approach than RICE. The NHS still advises ice, so know both.',
      },
      {
        id: 'm16-l3-love',
        heading: 'After the first few days: LOVE',
        paragraphs: [
          'L is **Load**: bring back movement and exercise early, as symptoms allow.',
          'O is **Optimism**: positive expectations help, while fear and low mood can slow recovery.',
          'V is **Vascularisation**: start pain-free aerobic exercise a few days after injury to increase blood flow.',
          'E is Exercise: rebuild mobility, strength and balance.',
        ],
        picture: 'A heart-shaped running track. The client jogs gently round it (load and vascularisation), smiling (optimism), then does balance exercises in the middle (exercise).',
        memoryAid: { title: 'Fall back in LOVE with movement', text: 'Load, Optimism, Vascularisation, Exercise. After the peace comes the love: getting moving again.' },
        onTheCouch: 'This is where massage fits best, in the later healing phases alongside an active plan. Be the optimistic voice in the room, and encourage clients to keep up the exercises their physio gave them.',
        simpler: 'After the first days, LOVE: load the injury gradually, stay positive, get the blood flowing with gentle cardio, and do exercises to rebuild strength and balance.',
      },
    ],
    questions: [
      {
        id: 'm16-q3-1',
        prompt: 'In PEACE, what does the A stand for?',
        options: ['Apply ice', 'Avoid anti-inflammatories', 'Always rest', 'Assess'],
        answer: 1,
        explanation: 'Avoid anti-inflammatories, because inflammation is part of healing. “Apply ice” is the tempting one from RICE. The NHS still advises ice, but it isn’t part of PEACE. “Always rest” goes against loading early.',
      },
      {
        id: 'm16-q3-2',
        prompt: 'In LOVE, what does the V stand for?',
        options: ['Vascularisation', 'Velocity', 'Vibration', 'Visualisation'],
        answer: 0,
        explanation: 'Vascularisation: pain-free cardio to bring blood flow to the area. The others sound plausible but aren’t in the acronym.',
      },
      {
        id: 'm16-q3-3',
        prompt: 'A client sprained their ankle yesterday and it is hot and swollen. What fits best?',
        options: ['Deep friction massage on the ligament', 'PEACE: protect, elevate, compress, educate, and avoid deep work on the area', 'Ice for an hour, then run', 'Ignore it'],
        answer: 1,
        explanation: 'PEACE, and no deep work on a fresh injury. Deep friction on an acutely inflamed ligament goes against protect. An hour is far longer than the 20 minutes the NHS advises for ice, running is too soon, and ignoring it misses the chance to educate.',
      },
      {
        id: 'm16-q3-4',
        prompt: 'Why does optimism appear in LOVE?',
        options: ['It is just a nice word', 'Fear and low mood can slow recovery, while positive expectations help', 'It reduces swelling directly', 'It replaces exercise'],
        answer: 1,
        explanation: 'The authors note that fear, catastrophising and low mood can slow recovery. It’s not filler, it doesn’t act on swelling directly, and it works alongside exercise rather than replacing it.',
      },
    ],
  },
];
