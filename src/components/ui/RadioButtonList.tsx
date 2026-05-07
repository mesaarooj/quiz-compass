'use client';
import { useEffect, useState } from 'react';
import C from './RadioButtonList.module.scss';
import { useRouter, usePathname } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import LoadingIcon from './LoadingIcon';
import { updateUnTimedRecords } from '@/store/gameStatsSlice';
import { setAnswerOrder, setUpdatedProfessionList } from '@/store/untimedSlice';
import { setAnswerActive } from '@/store/commonSlice';

import { saveProfessionInStorage } from '@/service/localService';
import { postUntimedQuizData } from '@/service/quizService';
import { shuffleArray } from '@/utils/shuffleArray';

export enum Correctness {
  CORRECT,
  INCORRECT,
  UNANSWERED,
}

const RadioButtonList = ({
  name,
  onAnswerSubmit,
}: {
  name: string;
  onAnswerSubmit?: (value: boolean) => void;
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  const { nextLevel } = useAppSelector((state) => state.gameStats);
  const { translations, lang, userData, groupData, professionList } =
    useAppSelector((state) => state.common);
  const { activeQuestion, updatedProfessionList } = useAppSelector(
    (state) => state.untimed,
  );

  const [activeId, setActiveId] = useState(-1);
  const [isCorrect, setIsCorrect] = useState<number | null>(
    Correctness.UNANSWERED,
  );
  const [buttonClickable, setbuttonClickable] = useState(true);
  const [isPreview, setIsPreview] = useState(false);

  useEffect(() => {
    if (isCorrect === Correctness.UNANSWERED) return;

    if (activeQuestion) {
      dispatch(
        updateUnTimedRecords({
          questionId: activeQuestion.id,
          answerId: activeId,
          points: +activeQuestion.point!,
          answeredCorrectly: isCorrect === Correctness.CORRECT,
        }),
      );
      if (userData) {
        postUntimedQuizData(
          lang,
          userData.id,
          [
            {
              questionId: activeQuestion.id,
              answerId: activeId,
              isCorrect: isCorrect === Correctness.CORRECT ? 1 : 0,
              scoreId: +activeQuestion.point!,
            },
          ],
          groupData?.id,
        );
      }

      dispatch(setAnswerActive(false));

      if (nextLevel === -1) {
        router.replace(`/${lang}/answer`);
        return;
      }

      if (isCorrect === Correctness.CORRECT) {
        router.replace(
          `/${lang}/building-quiz/untimed-quiz/correct?points=${activeQuestion.point}`,
        );
        return;
      }
      if (isCorrect === Correctness.INCORRECT) {
        router.replace(`/${lang}/building-quiz/untimed-quiz/incorrect`);
      }
    }
  }, [isCorrect]);

  useEffect(() => {
    //Remove incorrect option from List
    if (!activeQuestion) return;

    if (activeId === -1 || isCorrect === Correctness.UNANSWERED) {
      setbuttonClickable(true);
      return;
    }
    setbuttonClickable(false);

    if (isCorrect === Correctness.INCORRECT) {
      let updatedProfessions = [...updatedProfessionList];

      updatedProfessions = updatedProfessions.filter(
        (profession) => profession.id !== activeId,
      );
      updatedProfessions = shuffleArray(updatedProfessions);
      const listWithAnswer = updatedProfessions.filter(
        (item) => item.id === +activeQuestion.correctProfession,
      );
      const listWithoutAnswer = updatedProfessions.filter(
        (item) => item.id !== +activeQuestion.correctProfession,
      );

      listWithoutAnswer.splice(0, 1);

      let combinedList = [...listWithAnswer, ...listWithoutAnswer];

      combinedList = shuffleArray(combinedList);

      dispatch(setUpdatedProfessionList(combinedList));

      const answerOrder = combinedList.map((item) => {
        return +item.parent_id;
      });

      dispatch(setAnswerOrder(answerOrder));
      saveProfessionInStorage(combinedList);
    }
  }, [isCorrect]);

  useEffect(() => {
    if (pathname.includes('preview')) {
      setIsPreview(true);
    } else {
      setIsPreview(false);
    }
  }, [pathname, professionList]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (activeQuestion && activeId === +activeQuestion.correctProfession) {
      setIsCorrect(Correctness.CORRECT);
      if (onAnswerSubmit) {
        onAnswerSubmit(true);
      }
    } else if (activeId === -1) {
      setIsCorrect(-1);
    } else {
      setIsCorrect(Correctness.INCORRECT);
    }
  };

  const setActive = (i: number) => {
    setActiveId(i);
  };

  return translations ? (
    <div
      className={`${C.formWrapper} ${
        lang === 'ar' || lang === 'fa' ? C.rtl : ''
      }`}
    >
      <form onSubmit={handleSubmit}>
        <div className={C.options}>
          {!isPreview
            ? updatedProfessionList?.map(({ name: label, description, id }) => (
                <label
                  className={C.container}
                  key={id}
                  onClick={() => setActive(+id)}
                >
                  <input type="radio" name={name} />
                  <span className={C.checkmark}></span>
                  <span className={C.label}>{label}</span>
                  {activeId === id && (
                    <span className={C.description}>{description}</span>
                  )}
                </label>
              ))
            : professionList
                ?.map(({ name: label, description, id }) => (
                  <label
                    className={C.container}
                    key={id}
                    onClick={() => setActive(+id)}
                  >
                    <input type="radio" name={name} />
                    <span className={C.checkmark}></span>
                    <span className={C.label}>{label}</span>
                    {activeId === id && (
                      <span className={C.description}>{description}</span>
                    )}
                  </label>
                ))
                .slice(0, 10)}
        </div>
        {buttonClickable ? (
          <button
            className={`btn btn--blue ${C.button}`}
            type="submit"
            aria-label="Submit Answer"
          >
            {translations.quiz_button_text}
          </button>
        ) : (
          <div className={C.loadingContainer}>
            <LoadingIcon />
          </div>
        )}
      </form>
    </div>
  ) : (
    <></>
  );
};

export default RadioButtonList;
