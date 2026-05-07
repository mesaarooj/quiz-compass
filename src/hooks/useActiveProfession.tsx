'use client';

import { useEffect, useState } from 'react';
import { useAppSelector } from './storeHooks';
import { IProfessionData } from '@/store/commonSlice';

const useActiveProfession = () => {
  const { lang, professionList } = useAppSelector((state) => state.common);
  const { currentProfessionId } = useAppSelector((state) => state.gameStats);

  const [activeProfession, setActiveProfessionInState] =
    useState<IProfessionData | null>(null);

  useEffect(() => {
    if (!professionList || !currentProfessionId) return;

    const activeProfession = professionList.find(
      (profession) => profession.id === currentProfessionId,
    );
    if (!activeProfession) return;
    setActiveProfessionInState(activeProfession);
  }, [professionList, currentProfessionId]);

  return activeProfession;
};

export default useActiveProfession;
