//Timed Quiz Questions
export type TimedAnswerData = {
  id: number | string;
  answer: string;
  isCorrect: boolean;
  points: number;
};

export type SingleQuestionData = {
  question: string;
  image: string;
  answers: TimedAnswerData[];
};

export type TimeQuizData = SingleQuestionData[];
