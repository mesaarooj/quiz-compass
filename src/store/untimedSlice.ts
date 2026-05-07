import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { IProfessionData } from './commonSlice';

export interface IUntimedQuizData {
  id: number;
  title: string | null;
  slug: string;
  image: string | null;
  video: string | null;
  show_video: number;
  point: string;
  correctProfession: string;
  is_bubble: string;
}
const initialState: {
  loading: boolean;
  quizData: IUntimedQuizData[];
  activeQuestion: IUntimedQuizData | null;
  updatedProfessionList: IProfessionData[];
  excludedIds: number[];
  previousListOrder: number[];
} = {
  loading: false,
  quizData: [],
  activeQuestion: null,
  updatedProfessionList: [],
  excludedIds: [],
  previousListOrder: [],
};

const untimedSlice = createSlice({
  name: 'untimed',
  initialState: initialState,
  reducers: {
    setUntimedQuizLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setUntimedQuizData: (state, action: PayloadAction<IUntimedQuizData[]>) => {
      state.quizData = action.payload;
      // localStorage.setItem('untimeQuizData', JSON.stringify(action.payload));
    },
    setProfessionsToExclude: (state, action: PayloadAction<number[]>) => {
      state.excludedIds = action.payload;
    },
    setActiveUntimedQuiz: (state, action: PayloadAction<IUntimedQuizData>) => {
      state.activeQuestion = action.payload;
    },
    setUpdatedProfessionList: (
      state,
      action: PayloadAction<IProfessionData[]>,
    ) => {
      state.updatedProfessionList = action.payload;
    },
    setAnswerOrder: (state, action: PayloadAction<number[]>) => {
      state.previousListOrder = action.payload;
    },
  },
});

export const {
  setUntimedQuizData,
  setUntimedQuizLoading,
  setActiveUntimedQuiz,
  setUpdatedProfessionList,
  setProfessionsToExclude,
  setAnswerOrder,
} = untimedSlice.actions;
export default untimedSlice.reducer;
