import { TimerStatus } from '@/enum/timer';

export type UntimedRecord = {
  questionId: number;
  points: number;
  answeredCorrectly: boolean;
  answerId: number;
};
export type TimedRecord = {
  questionId: number;
  level: number;
  points: number | null;
  answerStatus: TimerStatus;
  selectedAnswerId: number | string | null;
  timeElapsed: number;
};

export type CompassRecord = {
  questionId: number;
  answerId: number;
  question_parent_id: number;
  option_parent_id: number;
};

export enum EQuizTypes {
  UnTimed,
  Timed,
  Compass,
}

export type GameStats = {
  unTimedRecords: UntimedRecord[];
  timedRecords: TimedRecord[];
  compassRecords: CompassRecord[];
  currentProfessionId: number | null;
  currentProfessionParentId: number | null;
  currentLevel: number;
  previousLevel?: number | null;
  nextLevel: number | null;
  totalPoints: number;
  activeQuizType: EQuizTypes | null;
};

export type LevelsData = {
  current: number;
  next: number | null;
  previous?: number | null;
};
