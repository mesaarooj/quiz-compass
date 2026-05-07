import { IResultData } from '@/components/container/ProfessionCard';
import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface ICompassQuizAnswer {
  id: number;
  title: string | null;
  image: string;
  text_on_image: string;
  color: string;
  image_type: string;
  parent_id: string;
}

export interface ICompassQuizSingleData {
  id: number;
  parent_id: string;
  title: string;
  slug: string;
  image: string | null;
  template_type: string;
  is_background: string;
  is_bubble: string;
  answers: ICompassQuizAnswer[];
}
const initialState: {
  quizData: ICompassQuizSingleData[];
  result: IResultData[];
  loading: boolean;
  userResult: IResultData[];
  shuffleOrder: number[];
  oldShuffleOrder: number[];
} = {
  quizData: [],
  result: [],
  loading: false,
  userResult: [],
  shuffleOrder: [],
  oldShuffleOrder: [],
};

const compassSlice = createSlice({
  name: 'compass',
  initialState: initialState,
  reducers: {
    setCompassData: (
      state,
      action: PayloadAction<ICompassQuizSingleData[]>,
    ) => {
      state.quizData = action.payload;
      // localStorage.setItem('compassQuizData', JSON.stringify(action.payload));
    },
    setResultData: (state, action: PayloadAction<IResultData[]>) => {
      state.result = action.payload;
    },
    setUserResultData: (state, action: PayloadAction<IResultData[]>) => {
      state.userResult = action.payload;
    },
    setCompassCurrentAnswersOrder: (state, action: PayloadAction<number[]>) => {
      state.shuffleOrder = action.payload;
    },
    setOldOrder: (state, action: PayloadAction<number[]>) => {
      state.oldShuffleOrder = action.payload;
    },
  },
});

export const {
  setCompassData,
  setResultData,
  setUserResultData,
  setCompassCurrentAnswersOrder,
  setOldOrder,
} = compassSlice.actions;
export default compassSlice.reducer;
