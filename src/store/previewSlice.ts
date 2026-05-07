import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { ITimedQuizData } from './timedSlice';
import { IUntimedQuizData } from './untimedSlice';
import { ICompassQuizSingleData } from './compassSlice';

const initialState: {
  timePreviewData: ITimedQuizData;
  untimePreviewData: IUntimedQuizData;
  compassPreviewData: ICompassQuizSingleData;
  loading: boolean;
} = {
  timePreviewData: {} as ITimedQuizData,
  untimePreviewData: {} as IUntimedQuizData,
  compassPreviewData: {} as ICompassQuizSingleData,
  loading: false,
};

const previewSlice = createSlice({
  name: 'preview',
  initialState: initialState,
  reducers: {
    setTimePreviewData: (state, action: PayloadAction<ITimedQuizData>) => {
      state.timePreviewData = action.payload;
    },
    setUnTimePreviewData: (state, action: PayloadAction<IUntimedQuizData>) => {
      state.untimePreviewData = action.payload;
    },
    setCompassPreviewData: (
      state,
      action: PayloadAction<ICompassQuizSingleData>,
    ) => {
      state.compassPreviewData = action.payload;
    },
  },
});

export const {
  setTimePreviewData,
  setUnTimePreviewData,
  setCompassPreviewData,
} = previewSlice.actions;
export default previewSlice.reducer;
