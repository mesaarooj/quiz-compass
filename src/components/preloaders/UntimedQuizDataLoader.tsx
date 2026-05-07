'use client';
import { useAppSelector } from '@/hooks/storeHooks';
import {
  fetchUntimedQuizData,
  fetchUntimedQuizDataById,
} from '@/service/quizService';
import { IProfessionData } from '@/store/commonSlice';
import {
  resetUnTimedQuizRecords,
  setActiveProfession,
  setActiveProfessionParentId,
} from '@/store/gameStatsSlice';
import {
  IUntimedQuizData,
  setAnswerOrder,
  setProfessionsToExclude,
  setUntimedQuizData,
  setUpdatedProfessionList,
} from '@/store/untimedSlice';
import { useEffect } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { saveProfessionInStorage } from '@/service/localService';
import { shuffleArray } from '@/utils/shuffleArray';

const UntimedQuizDataLoader = ({ lang }: { lang: string }) => {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { professionList } = useAppSelector((state) => state.common);
  const { excludedIds, updatedProfessionList, quizData, previousListOrder } =
    useAppSelector((state) => state.untimed);
  const { currentProfessionParentId } = useAppSelector(
    (state) => state.gameStats,
  );

  useEffect(() => {
    //Setting Quiz Data

    const inactiveIds: number[] = [...excludedIds];

    professionList.map((profession: IProfessionData) => {
      if (+profession.status === 0) {
        inactiveIds.push(+profession.id);
      }
    });

    dispatch(setProfessionsToExclude(inactiveIds));

    if (
      currentProfessionParentId &&
      pathname !== `/${lang}/building-quiz/untimed-quiz`
    ) {
      const previouslyActiveProfession = professionList.find(
        (profession: IProfessionData) =>
          +profession.parent_id === currentProfessionParentId,
      );

      fetchUntimedQuizDataById(lang, previouslyActiveProfession!.id)
        .then((untimedQuizData: IUntimedQuizData[]) => {
          dispatch(setUntimedQuizData(untimedQuizData));

          if (untimedQuizData[0]) {
            dispatch(setActiveProfession(untimedQuizData[0].correctProfession));
          }
        })
        .catch((err) => {
          console.log(err);
          router.replace('/404');
        });
    } else {
      fetchUntimedQuizData(lang, inactiveIds)
        .then((untimedQuizData: IUntimedQuizData[]) => {
          dispatch(setUntimedQuizData(untimedQuizData));

          if (untimedQuizData[0]) {
            dispatch(setActiveProfession(untimedQuizData[0].correctProfession));
            const existingProfession = professionList.find(
              (item) => item.id === +untimedQuizData[0].correctProfession,
            );

            if (existingProfession) {
              dispatch(
                setActiveProfessionParentId(+existingProfession.parent_id),
              );
            }
          }
        })
        .catch((err) => {
          console.log(err);
          router.replace('/404');
        });
    }
  }, [lang, professionList, pathname]);

  useEffect(() => {
    if (
      (!professionList || professionList.length === 0 || !quizData,
      quizData.length === 0)
    )
      return;

    const copyList = [...professionList];
    if (previousListOrder.length !== 0) {
      const shuffleToPreviousPosition: IProfessionData[] = [];

      for (let item of previousListOrder) {
        const professionData = copyList.find(
          (profession) => +profession.parent_id === item,
        );
        if (professionData) {
          shuffleToPreviousPosition.push(professionData);
        }
      }

      dispatch(setUpdatedProfessionList(shuffleToPreviousPosition));
    } else {
      const correctProfessionId = quizData[0].correctProfession;

      let professionListWithOutAnswer = copyList.filter(
        (item) => item.id !== +correctProfessionId,
      );
      professionListWithOutAnswer = shuffleArray(professionListWithOutAnswer);
      professionListWithOutAnswer = professionListWithOutAnswer.slice(0, 9);

      const answerProfessionData = copyList.filter(
        (item) => item.id === +correctProfessionId,
      );

      const combineList = [
        ...professionListWithOutAnswer,
        ...answerProfessionData,
      ];

      const shuffledList: IProfessionData[] = shuffleArray(combineList);

      dispatch(setUpdatedProfessionList(shuffledList));

      const answerOrder = shuffledList.map((item) => {
        return +item.parent_id;
      });

      dispatch(setAnswerOrder(answerOrder));
    }
  }, [professionList, quizData, previousListOrder, pathname]);

  return null;
};

export default UntimedQuizDataLoader;
