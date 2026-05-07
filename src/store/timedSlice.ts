import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface ITimeProfession {
  id: number;
  name: string;
  slug: string | null;
}
export interface ITimeAnswers {
  id: number;
  title: string;
  status: string;
}
export interface ITimedQuizData {
  id: number;
  title: string | null;
  slug: string | null;
  image: string | null;
  video: string | null;
  show_video: number;
  item_image: string;
  what_is_text: string;
  profession: ITimeProfession;
  is_bubble: string;
  is_what: string;
  answers: ITimeAnswers[];
}

export interface ITimeQuizSettings {
  time_question_score_for_correct_answer: string;
  time_question_score_time: string;
  time_question_image_display_time: string;
}

const initialState: {
  loading: boolean;
  quizData: ITimedQuizData[];
  activeQuestion: ITimedQuizData | null;
  quizSettings: ITimeQuizSettings | null;
  remainingTime: number;
} = {
  loading: false,
  quizData: [],
  activeQuestion: null,
  quizSettings: null,
  remainingTime: 0,
};

const untimedSlice = createSlice({
  name: 'timedQuizState',
  initialState: initialState,
  reducers: {
    setTimedQuizLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setTimedQuizData: (state, action: PayloadAction<ITimedQuizData[]>) => {
      state.quizData = action.payload;
      // localStorage.setItem('timeQuizData', JSON.stringify(action.payload));
    },
    setActiveTimedQuiz: (state, action: PayloadAction<ITimedQuizData>) => {
      state.activeQuestion = action.payload;
    },
    setTimeQuizSettings: (state, action: PayloadAction<ITimeQuizSettings>) => {
      state.quizSettings = action.payload;
    },
    setRemainingTime: (state, action: PayloadAction<number>) => {
      state.remainingTime = action.payload;
    },
  },
});

export const {
  setTimedQuizLoading,
  setTimedQuizData,
  setActiveTimedQuiz,
  setTimeQuizSettings,
  setRemainingTime,
} = untimedSlice.actions;
export default untimedSlice.reducer;
