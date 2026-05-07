import { configureStore } from '@reduxjs/toolkit';
import home from './homeSlice';
import common from './commonSlice';
import gameStats from './gameStatsSlice';
import untimed from './untimedSlice';
import timed from './timedSlice';
import compass from './compassSlice';
import preview from './previewSlice';

export const store = configureStore({
  reducer: {
    home,
    common,
    gameStats,
    untimed,
    timed,
    compass,
    preview,
  },
  devTools: process.env.NODE_ENV === 'production' ? false : true,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
