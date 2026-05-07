'use client';

import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import { fetchCompassQuizData } from '@/service/quizService';
import {
  ICompassQuizSingleData,
  setCompassCurrentAnswersOrder,
  setCompassData,
} from '@/store/compassSlice';
import { shuffleArray } from '@/utils/shuffleArray';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { resetCompassQuizRecords } from '@/store/gameStatsSlice';

const CompassQuizHomeLoader = ({ lang }: { lang: string }) => {
  const dispatch = useAppDispatch();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === `/${lang}`) {
      console.log('first time loader');
      fetchCompassQuizData(lang)
        .then((data: ICompassQuizSingleData[]) => {
          dispatch(resetCompassQuizRecords(null));

          let copyData = [...data];
          const shuffledData: ICompassQuizSingleData[] = shuffleArray(copyData);
          dispatch(setCompassData(shuffledData));

          const answerOrder = shuffledData.map((item) => {
            return +item.parent_id;
          });

          dispatch(setCompassCurrentAnswersOrder(answerOrder));
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, [pathname]);

  return null;
};

export default CompassQuizHomeLoader;
