import {
  CompassRecord,
  GameStats,
  LevelsData,
  TimedRecord,
  UntimedRecord,
} from '@/interface/GameStats';
import { PayloadAction, createSlice } from '@reduxjs/toolkit';

const initialState: GameStats = {
  unTimedRecords: [],
  timedRecords: [],
  compassRecords: [],
  currentProfessionId: null,
  currentProfessionParentId: null,
  previousLevel: null,
  currentLevel: 0,
  nextLevel: null,
  totalPoints: 0,
  activeQuizType: null,
};

const statsSlice = createSlice({
  name: 'gameStats',
  initialState: initialState,
  reducers: {
    updateUnTimedRecords: (state, action: PayloadAction<UntimedRecord>) => {
      const index = state.unTimedRecords.findIndex(
        (record) => record.points === action.payload.points,
      );

      if (index === -1) {
        state.unTimedRecords.push(action.payload);
      } else {
        state.unTimedRecords[index] = action.payload;
      }
    },
    updatedTimedRecord: (state, action: PayloadAction<TimedRecord>) => {
      const index = state.timedRecords.findIndex(
        (record) => record.level === action.payload.level,
      );

      if (index === -1) {
        state.timedRecords.push(action.payload);
      } else {
        state.timedRecords[index] = action.payload;
      }
    },
    updatedCompassRecord: (state, action: PayloadAction<CompassRecord>) => {
      const index = state.compassRecords.findIndex(
        (record) => record.questionId === action.payload.questionId,
      );

      if (index === -1) {
        state.compassRecords.push(action.payload);
      } else {
        state.compassRecords[index] = action.payload;
      }
    },
    resetBuildingQuizRecords: (state, action: PayloadAction<null>) => {
      state.unTimedRecords = [];
      state.timedRecords = [];
      state.compassRecords = [];
    },
    resetUnTimedQuizRecords: (state, action: PayloadAction<null>) => {
      state.unTimedRecords = [];
    },
    resetTimedQuizRecords: (state, action: PayloadAction<null>) => {
      state.timedRecords = [];
    },
    resetCompassQuizRecords: (state, action: PayloadAction<null>) => {
      state.compassRecords = [];
    },
    setLevels: (state, action: PayloadAction<LevelsData>) => {
      state.currentLevel = action.payload.current;
      state.nextLevel = action.payload.next;
      state.previousLevel = action.payload.previous;
    },
    incrementTotalPoints: (state, action: PayloadAction<number>) => {
      state.totalPoints = action.payload;
    },
    setActiveQuizType: (state, action: PayloadAction<number>) => {
      state.activeQuizType = action.payload;
    },
    setActiveProfession: (state, action: PayloadAction<string>) => {
      state.currentProfessionId = +action.payload;
    },
    setActiveProfessionParentId: (state, action: PayloadAction<number>) => {
      state.currentProfessionParentId = action.payload;
    },
  },
});

export const {
  updateUnTimedRecords,
  updatedTimedRecord,
  updatedCompassRecord,
  setLevels,
  incrementTotalPoints,
  setActiveQuizType,
  resetBuildingQuizRecords,
  setActiveProfession,
  setActiveProfessionParentId,
  resetTimedQuizRecords,
  resetCompassQuizRecords,
  resetUnTimedQuizRecords,
} = statsSlice.actions;
export default statsSlice.reducer;
