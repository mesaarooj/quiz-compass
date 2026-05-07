'use client';

import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import { fetchCompassQuizData } from '@/service/quizService';
import {
  ICompassQuizSingleData,
  setCompassCurrentAnswersOrder,
  setCompassData,
} from '@/store/compassSlice';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const QuizLanguageChangeLoader = ({ lang }: { lang: string }) => {
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const { shuffleOrder } = useAppSelector((state) => state.compass);

  useEffect(() => {
    if (shuffleOrder.length !== 0 && pathname !== `/${lang}`) {
      console.log('language changed');
      fetchCompassQuizData(lang)
        .then((data: ICompassQuizSingleData[]) => {
          let copyData = [...data];
          const shuffledFromOldData: ICompassQuizSingleData[] = [];
          for (let item of shuffleOrder) {
            const questionData = copyData.find(
              (question) => +question.parent_id === item,
            );
            if (questionData) {
              shuffledFromOldData.push(questionData);
            }
          }

          dispatch(setCompassData(shuffledFromOldData));
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, [lang]);

  return null;
};

export default QuizLanguageChangeLoader;
