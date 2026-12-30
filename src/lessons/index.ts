import { MODULE_1_LESSONS } from './module-01';
import { MODULE_2_LESSONS } from './module-02';
import { MODULE_3_LESSONS } from './module-03';
import { MODULE_4_LESSONS } from './module-04';
import { MODULE_5_LESSONS } from './module-05';
import { MODULE_6_LESSONS } from './module-06';
import { MODULE_7_LESSONS } from './module-07';
import { MODULE_8_LESSONS } from './module-08';
import { MODULE_9_LESSONS } from './module-09';
import { MODULE_10_LESSONS } from './module-10';
import { MODULE_11_LESSONS } from './module-11';
import { MODULE_12_LESSONS } from './module-12';
import { MODULE_13_LESSONS } from './module-13';
import { MODULE_14_LESSONS } from './module-14';
import { MODULE_15_LESSONS } from './module-15';
import { MODULE_16_LESSONS } from './module-16';
import { MODULE_17_LESSONS } from './module-17';
import { MODULE_18_LESSONS } from './module-18';
import { MODULE_19_LESSONS } from './module-19';
import { MODULE_20_LESSONS } from './module-20';
import { MODULE_21_LESSONS } from './module-21';
import { MODULE_22_LESSONS } from './module-22';
import { MODULE_23_LESSONS } from './module-23';
import { MODULE_24_LESSONS } from './module-24';
import { MODULE_25_LESSONS } from './module-25';
import { MODULE_26_LESSONS } from './module-26';
import { MODULE_27_LESSONS } from './module-27';
import { MODULE_28_LESSONS } from './module-28';
import { MODULE_29_LESSONS } from './module-29';
import { MODULE_30_LESSONS } from './module-30';
import { MODULE_31_LESSONS } from './module-31';
import { MODULE_32_LESSONS } from './module-32';
import { MODULE_33_LESSONS } from './module-33';
import { MODULE_34_LESSONS } from './module-34';
import { MODULE_35_LESSONS } from './module-35';
import { MODULE_36_LESSONS } from './module-36';
import { MODULE_37_LESSONS } from './module-37';
import { MODULE_38_LESSONS } from './module-38';
import { MODULE_39_LESSONS } from './module-39';
import { MODULE_40_LESSONS } from './module-40';
import { MODULE_41_LESSONS } from './module-41';
import { MODULE_42_LESSONS } from './module-42';
import { MODULE_43_LESSONS } from './module-43';
import { MODULE_44_LESSONS } from './module-44';
import type { Lesson, Module, Question } from './types';

/** Every lesson that is written and checked for the app. Other modules are in content/SYLLABUS.md. */
export const LESSONS: Lesson[] = [...MODULE_1_LESSONS, ...MODULE_2_LESSONS, ...MODULE_3_LESSONS, ...MODULE_4_LESSONS, ...MODULE_5_LESSONS, ...MODULE_6_LESSONS, ...MODULE_7_LESSONS, ...MODULE_8_LESSONS, ...MODULE_9_LESSONS, ...MODULE_10_LESSONS, ...MODULE_11_LESSONS, ...MODULE_12_LESSONS, ...MODULE_13_LESSONS, ...MODULE_14_LESSONS, ...MODULE_15_LESSONS, ...MODULE_16_LESSONS, ...MODULE_17_LESSONS, ...MODULE_18_LESSONS, ...MODULE_19_LESSONS, ...MODULE_20_LESSONS, ...MODULE_21_LESSONS, ...MODULE_22_LESSONS, ...MODULE_23_LESSONS, ...MODULE_24_LESSONS, ...MODULE_25_LESSONS, ...MODULE_26_LESSONS, ...MODULE_27_LESSONS, ...MODULE_28_LESSONS, ...MODULE_29_LESSONS, ...MODULE_30_LESSONS, ...MODULE_31_LESSONS, ...MODULE_32_LESSONS, ...MODULE_33_LESSONS, ...MODULE_34_LESSONS, ...MODULE_35_LESSONS, ...MODULE_36_LESSONS, ...MODULE_37_LESSONS, ...MODULE_38_LESSONS, ...MODULE_39_LESSONS, ...MODULE_40_LESSONS, ...MODULE_41_LESSONS, ...MODULE_42_LESSONS, ...MODULE_43_LESSONS, ...MODULE_44_LESSONS];

export const MODULES: Module[] = [
  { number: 1, title: 'Foundations', lessons: MODULE_1_LESSONS.map((l) => l.id) },
  { number: 2, title: 'Bones', lessons: MODULE_2_LESSONS.map((l) => l.id) },
  { number: 3, title: 'Joints', lessons: MODULE_3_LESSONS.map((l) => l.id) },
  { number: 4, title: 'Muscles', lessons: MODULE_4_LESSONS.map((l) => l.id) },
  { number: 5, title: 'Muscular system map', lessons: MODULE_5_LESSONS.map((l) => l.id) },
  { number: 6, title: 'Nervous system', lessons: MODULE_6_LESSONS.map((l) => l.id) },
  { number: 7, title: 'Cardiovascular system', lessons: MODULE_7_LESSONS.map((l) => l.id) },
  { number: 8, title: 'Lymphatic system', lessons: MODULE_8_LESSONS.map((l) => l.id) },
  { number: 9, title: 'Respiratory system', lessons: MODULE_9_LESSONS.map((l) => l.id) },
  { number: 10, title: 'Skin and fascia', lessons: MODULE_10_LESSONS.map((l) => l.id) },
  { number: 11, title: 'The spine', lessons: MODULE_11_LESSONS.map((l) => l.id) },
  { number: 12, title: 'Shoulder and upper limb', lessons: MODULE_12_LESSONS.map((l) => l.id) },
  { number: 13, title: 'Hip and pelvis', lessons: MODULE_13_LESSONS.map((l) => l.id) },
  { number: 14, title: 'Knee and ankle', lessons: MODULE_14_LESSONS.map((l) => l.id) },
  { number: 15, title: 'Movement and gait', lessons: MODULE_15_LESSONS.map((l) => l.id) },
  { number: 16, title: 'Inflammation and healing', lessons: MODULE_16_LESSONS.map((l) => l.id) },
  { number: 17, title: 'Common sports injuries', lessons: MODULE_17_LESSONS.map((l) => l.id) },
  { number: 18, title: 'Assessment and clinical reasoning', lessons: MODULE_18_LESSONS.map((l) => l.id) },
  { number: 19, title: 'Massage techniques and physiology', lessons: MODULE_19_LESSONS.map((l) => l.id) },
  { number: 20, title: 'Treatment planning', lessons: MODULE_20_LESSONS.map((l) => l.id) },
  { number: 21, title: 'Case studies and professional practice', lessons: MODULE_21_LESSONS.map((l) => l.id) },
  { number: 22, title: 'Functional movements', lessons: MODULE_22_LESSONS.map((l) => l.id) },
  { number: 23, title: 'Palpation and special tests', lessons: MODULE_23_LESSONS.map((l) => l.id) },
  { number: 24, title: 'Spinal and pelvic-hip conditions', lessons: MODULE_24_LESSONS.map((l) => l.id) },
  { number: 25, title: 'Shoulder, elbow, wrist and hand conditions', lessons: MODULE_25_LESSONS.map((l) => l.id) },
  { number: 26, title: 'Knee and ankle conditions', lessons: MODULE_26_LESSONS.map((l) => l.id) },
  { number: 27, title: 'Soft tissue techniques', lessons: MODULE_27_LESSONS.map((l) => l.id) },
  { number: 28, title: 'Corrective exercise', lessons: MODULE_28_LESSONS.map((l) => l.id) },
  { number: 29, title: 'Hand and chest conditions', lessons: MODULE_29_LESSONS.map((l) => l.id) },
  { number: 31, title: 'Wrist and knee conditions', lessons: MODULE_31_LESSONS.map((l) => l.id) },
  { number: 32, title: 'Posture patterns, and more spine and hip conditions', lessons: MODULE_32_LESSONS.map((l) => l.id) },
  { number: 33, title: 'More shoulder, elbow, forearm and finger injuries', lessons: MODULE_33_LESSONS.map((l) => l.id) },
  { number: 34, title: 'Knee ligaments and cartilage, lower leg and toes', lessons: MODULE_34_LESSONS.map((l) => l.id) },
  { number: 35, title: 'Assessment toolkit', lessons: MODULE_35_LESSONS.map((l) => l.id) },
  { number: 36, title: 'Face muscles, muscle shapes and tissue feel', lessons: MODULE_36_LESSONS.map((l) => l.id) },
  { number: 37, title: 'Hormones, digestion, kidneys and what massage really does', lessons: MODULE_37_LESSONS.map((l) => l.id) },
  { number: 44, title: 'Hands, feet, exercise extras and textbook words', lessons: MODULE_44_LESSONS.map((l) => l.id) },
  { number: 30, title: 'Working as a massage therapist', lessons: MODULE_30_LESSONS.map((l) => l.id), practice: true },
  { number: 38, title: 'Becoming a massage therapist', lessons: MODULE_38_LESSONS.map((l) => l.id), practice: true },
  { number: 39, title: 'Law, risk and germs', lessons: MODULE_39_LESSONS.map((l) => l.id), practice: true },
  { number: 40, title: 'Your room, your couch and your oils', lessons: MODULE_40_LESSONS.map((l) => l.id), practice: true },
  { number: 41, title: 'Reading the skin, and when not to massage', lessons: MODULE_41_LESSONS.map((l) => l.id), practice: true },
  { number: 42, title: 'Meeting, planning and treating the client', lessons: MODULE_42_LESSONS.map((l) => l.id), practice: true },
  { number: 43, title: 'Aftercare, records and growing as a therapist', lessons: MODULE_43_LESSONS.map((l) => l.id), practice: true },
];

export const lessonById = (id: string): Lesson | undefined => LESSONS.find((l) => l.id === id);

export const questionById = (id: string): { question: Question; lesson: Lesson } | undefined => {
  for (const lesson of LESSONS) {
    const question = lesson.questions.find((q) => q.id === id);
    if (question) return { question, lesson };
  }
  return undefined;
};

/** Pass mark for a lesson check. B3x chose 75% on 22 Dec 2026 instead of the playbook's 80%, because most checks have four questions and 80% meant getting all four right. */
export const PASS_MARK = 0.75;
export const passed = (score: number, total: number): boolean => score / total >= PASS_MARK;
