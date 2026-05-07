'use client';
import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';

import {
  setActiveProfession,
  setActiveProfessionParentId,
} from '@/store/gameStatsSlice';
import { IUntimedQuizData, setUntimedQuizData } from '@/store/untimedSlice';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

const UnTimeQuizLoader = ({ data }: { data: IUntimedQuizData[] }) => {
  const loaded = useRef(false);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const { lang, professionList } = useAppSelector((state) => state.common);

  useEffect(() => {
    if (!loaded.current) {
      if (!data || data.length === 0) router.replace('/404');

      if (pathname === `/${lang}/building-quiz/untimed-quiz`) {
        dispatch(setUntimedQuizData(data));

        if (data[0]) {
          dispatch(setActiveProfession(data[0].correctProfession));
          const existingProfession = professionList.find(
            (item) => item.id === +data[0].correctProfession,
          );
          if (existingProfession) {
            dispatch(
              setActiveProfessionParentId(+existingProfession.parent_id),
            );
          }
        }
        loaded.current = true;
      }
    }
  }, [data, lang]);

  return null;
};

export default UnTimeQuizLoader;
