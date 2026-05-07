import { IProfessionData } from '@/store/commonSlice';

export const saveProfessionInStorage = (professionList: IProfessionData[]) => {
  localStorage.setItem('allProfessionList', JSON.stringify(professionList));
  localStorage.setItem('activeProfessionList', JSON.stringify(professionList));
};
