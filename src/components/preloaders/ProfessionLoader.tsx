'use client';

import { useAppSelector } from '@/hooks/storeHooks';
import { saveProfessionInStorage } from '@/service/localService';
import { store } from '@/store';
import { IProfessionData, setProfessionList } from '@/store/commonSlice';

import { setUpdatedProfessionList } from '@/store/untimedSlice';
import { useEffect, useRef } from 'react';

const ProfessionLoader = ({ data }: { data: IProfessionData[] }) => {
  const loaded = useRef(false);

  useEffect(() => {
    if (!loaded.current) {
      const activeProfessions = data.filter(
        (profession) => +profession.status === 1,
      );

      store.dispatch(setProfessionList(activeProfessions));

      saveProfessionInStorage(activeProfessions);

      loaded.current = true;
    }
  }, [data]);

  return null;
};

export default ProfessionLoader;
