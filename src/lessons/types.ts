/** Lesson content types. Content is written by hand, and every fact is checked against a cited source before it goes live (reviewed: true). */

export type Section = {
  /** Stable id, used to store votes and "I don't understand" requests */
  id: string;
  heading: string;
  paragraphs: string[];
  /** A silly picture to hold in your head */
  picture?: string;
  /** A short rhyme or mnemonic to remember the hard part */
  memoryAid?: { title: string; text: string };
  /** Muscle sections only: where these muscles work, or lengthen, in daily life and in common yoga poses */
  movements?: { everyday: string; yoga: string };
  /** How this shows up on the massage couch */
  onTheCouch?: string;
  /** Shown beside the original when the learner presses "I don't understand" */
  simpler: string;
};

export type Question = {
  id: string;
  prompt: string;
  options: string[];
  /** Index of the right option in `options` */
  answer: number;
  /** Full answer, shown after the quiz whether right or wrong */
  explanation: string;
  /** Other wordings of this question with the same answer idea. Used on a "Test me again" retest. Each variant has its own options and answer. */
  variants?: Omit<Question, 'id' | 'variants'>[];
};

export type Lesson = {
  id: string;
  module: number;
  /** Position in the module, for example "1.2" */
  code: string;
  title: string;
  minutes: number;
  sections: Section[];
  questions: Question[];
  sources: { title: string; url: string }[];
  /** False until every fact has been checked against the sources */
  reviewed: boolean;
};

export type Module = {
  number: number;
  title: string;
  lessons: string[];
  /** Massage practice, not anatomy: listed under its own heading so anatomy learners can skip it */
  practice?: boolean;
};
