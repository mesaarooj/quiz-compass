'use client';
import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import { fetchTimedQuizData } from '@/service/quizService';
import { IProfessionData } from '@/store/commonSlice';

import { ITimedQuizData, setTimedQuizData } from '@/store/timedSlice';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

const PreLoadTimeQuizData = ({ lang }: { lang: string }) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();

  const { currentProfessionId, currentProfessionParentId } = useAppSelector(
    (state) => state.gameStats,
  );
  const { professionList } = useAppSelector((state) => state.common);

  useEffect(() => {
    if (!currentProfessionId) {
      router.replace(`/${lang}/building-quiz`);
      return;
    }
    console.log('here');
    const previouslyActiveProfession = professionList.find(
      (profession: IProfessionData) =>
        +profession.parent_id === currentProfessionParentId,
    );

    fetchTimedQuizData(lang, previouslyActiveProfession!.id)
      .then((data) => {
        if (pathname.includes('/building-quiz/timed-quiz/preview')) return;

        console.log('data', data);

        dispatch(setTimedQuizData(data));
      })
      .catch((err) => {
        router.replace(`/${lang}/404`);
      });
  }, [lang, professionList]);

  return null;
};

export default PreLoadTimeQuizData;
