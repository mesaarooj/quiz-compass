import { ITranslate } from '@/interface/translate';
import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface IProfessionData {
  id: number;
  parent_id: string;
  name: string;
  slug: string;
  image: string | null;
  bgImage: string | null;
  rightimagevideo: string;
  right_file_type: string;
  wrongImageVideo: string;
  wrong_file_type: string;
  description: string | null;
  details: string | null;
  status: string;
  external_url: string | null;
  long_descrption: string | null;
}
export interface IUserData {
  full_name: string;
  ip: string;
  token: string;
  group_user_id: string;
  language_id: string;
  updated_at?: string;
  created_at?: string;
  id: number;
}

export interface IGroupData {
  id: number;
  name: string;
  group_qr_id: number;
  group_qr_url: string;
  is_high_score_list: string;
}

export interface ICommonState {
  groupData: IGroupData | null;
  userData: IUserData | null;
  answerActive: boolean;
  lang: string;
  professionList: IProfessionData[];
  translations: ITranslate | null;
  loading: boolean;
  compassUserAttemptId: number | null;
  groupName: string | null;
}

const initialState: ICommonState = {
  groupData: null,
  userData: null,
  answerActive: false,
  lang: 'en',
  professionList: [],
  translations: null,
  loading: false,
  compassUserAttemptId: null,
  groupName: null,
};

const commonSlice = createSlice({
  name: 'common',
  initialState: initialState,
  reducers: {
    setAnswerActive: (state, action: PayloadAction<boolean>) => {
      state.answerActive = action.payload;
    },
    setLanguage: (state, action: PayloadAction<string>) => {
      state.lang = action.payload;
    },
    setTranslations: (state, action: PayloadAction<ITranslate>) => {
      state.translations = action.payload;
    },
    setGroupData: (state, action: PayloadAction<IGroupData>) => {
      state.groupData = action.payload;
      localStorage.setItem('groupData', JSON.stringify(action.payload));
    },
    setGroupName: (state, action: PayloadAction<string>) => {
      state.groupName = action.payload;
      localStorage.setItem('groupName', action.payload);
    },
    setUser: (state, action: PayloadAction<IUserData>) => {
      state.userData = action.payload;
      localStorage.setItem('userData', JSON.stringify(action.payload));
    },
    clearUser: (state, action: PayloadAction) => {
      state.userData = null;
      state.groupName = null;
      state.groupData = null;
    },
    setProfessionList: (state, action: PayloadAction<IProfessionData[]>) => {
      state.professionList = action.payload;
    },
    setProfessionLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setCompassUserAttemptId: (state, action: PayloadAction<number | null>) => {
      state.compassUserAttemptId = action.payload;
    },
  },
});

export const {
  setAnswerActive,
  setLanguage,
  setGroupData,
  setUser,
  setProfessionList,
  setProfessionLoading,
  setTranslations,
  setCompassUserAttemptId,
  setGroupName,
  clearUser,
} = commonSlice.actions;

export default commonSlice.reducer;
