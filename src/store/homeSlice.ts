import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface ILanguageData {
  id: number;
  code: string;
  name: string;
  is_rtl: number;
  link: string;
}
export interface HomeState {
  data: string;
  languages: ILanguageData[];
}
const initialState: HomeState = {
  data: '',
  languages: [],
};

const homeSlice = createSlice({
  name: 'home',
  initialState: initialState,
  reducers: {
    setHome: (state, action: PayloadAction<string>) => {
      state.data = action.payload;
    },
    setAvailableLanguages: (state, action: PayloadAction<ILanguageData[]>) => {
      state.languages = action.payload;
    },
  },
});

export const { setHome, setAvailableLanguages } = homeSlice.actions;
export default homeSlice.reducer;
