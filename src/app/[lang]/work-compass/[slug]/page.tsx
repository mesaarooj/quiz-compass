'use client';

import { useEffect, useState } from 'react';

import C from './CompassLevel.module.scss';
import TextOptions from '@/components/game/compass/TextOptions';
import PriorityImage from '@/components/container/PriorityImage';
import { COLORS } from '@/utils/ColorConstants';
import ImageAnswer from '@/components/game/compass/ImageAnswer';
import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import { QuestionTypes } from '@/interface/CompassQuiz';
import { useRouter, useSearchParams } from 'next/navigation';
import { setLevels, updatedCompassRecord } from '@/store/gameStatsSlice';
import FooterProgress from '@/components/layout/FooterProgress';

import { ICompassQuizSingleData, setResultData } from '@/store/compassSlice';
import {
  ICompassResultPayload,
  fetchResultComplete,
} from '@/service/compassService';
import { setCompassUserAttemptId } from '@/store/commonSlice';
import { IUpdateDataPayload, updateUserData } from '@/service/quizService';
import FourImage from '@/components/compass/FourImage';
import SingleImage from '@/components/compass/SingleImage';
import TextOnly from '@/components/compass/TextOnly';
import BalanceQuestion from '@/components/compass/BalanceQuestion';
// TODO: Clean this page
const CompassLevel = ({
  params,
}: {
  params: { lang: string; slug: string };
}) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const { quizData } = useAppSelector((state) => state.compass);
  const { userData, groupData, compassUserAttemptId } = useAppSelector(
    (state) => state.common,
  );
  const { compassRecords, currentLevel, nextLevel, previousLevel } =
    useAppSelector((state) => state.gameStats);

  const [checkedIndex, setCheckedIndex] = useState(-1);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [activeQuestion, setActiveQuestion] =
    useState<null | ICompassQuizSingleData>(null);
  const [activeQuizNumber, setActiveQuiz] = useState<number>(0);
  const [hasFeedBack, setHasFeedBack] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!userData) {
      router.replace(`/${params.lang}`);
      return;
    }
  }, [userData]);
  useEffect(() => {
    const quizNumber = searchParams.get('quiz');

    if (!quizNumber) return;
    setActiveQuiz(+quizNumber);
  }, [searchParams]);
  useEffect(() => {
    if (!activeQuizNumber) return;

    if (
      !activeQuizNumber ||
      !quizData ||
      isNaN(activeQuizNumber) ||
      activeQuizNumber > quizData.length
    ) {
      return router.push('/404');
    }

    let nextLevel = null;

    if (activeQuizNumber === quizData.length) {
      nextLevel = null;
    } else {
      nextLevel = activeQuizNumber + 1;
    }

    let prevlevel = null;
    if (activeQuizNumber <= 1) {
      prevlevel = null;
    } else {
      prevlevel = activeQuizNumber - 1;
    }

    dispatch(
      setLevels({
        current: activeQuizNumber,
        previous: prevlevel,
        next: nextLevel,
      }),
    );

    setActiveQuestion(quizData[activeQuizNumber - 1]);
  }, [activeQuizNumber, quizData]);
  //TODO: add later if continue after close browser
  // useEffect(() => {
  //   if (!compassRecords || compassRecords.length === 0) return;

  //   const saveGameState = {
  //     compassRecords,
  //     currentLevel,
  //     nextLevel,
  //     previousLevel,
  //   };

  //   localStorage.setItem('compassRecord', JSON.stringify(saveGameState));
  // }, [compassRecords, currentLevel, nextLevel, previousLevel]);

  useEffect(() => {
    if (!activeQuestion) return;

    // if (
    //   +activeQuestion.template_type === QuestionTypes.OptionalImage &&
    //   +activeQuestion.is_background === 0 &&
    //   activeQuestion.image !== null
    // ) {
    //   setHasFeedBack(true);
    // } else {
    //   setHasFeedBack(false);
    // }

    if (!compassRecords || compassRecords.length === 0) return;

    const answerExists = compassRecords.find(
      (answer) => answer.questionId === +activeQuestion.parent_id,
    );

    if (!answerExists) return;

    setCheckedIndex(answerExists.answerId);
  }, [activeQuestion, compassRecords]);

  useEffect(() => {
    if (checkedIndex === -1) return;

    if (activeQuestion) {
      const feedback = activeQuestion.answers.find(
        (answer) => +answer.parent_id === checkedIndex,
      );
      if (feedback && feedback.title) {
        setFeedback(feedback.title);
      }
    }
  }, [activeQuestion, checkedIndex]);

  const handleClick = async (answerId: number) => {
    if (!activeQuestion || !userData) return;

    //Setting correct answer
    setCheckedIndex(answerId);

    dispatch(
      updatedCompassRecord({
        questionId: +activeQuestion.parent_id,
        answerId: answerId,
        question_parent_id: +activeQuestion.parent_id,
        option_parent_id: answerId,
      }),
    );

    //Sending question data every time
    const correctAnswerData = activeQuestion.answers.find(
      (answer) => +answer.parent_id === answerId,
    );

    let payload: ICompassResultPayload = {
      language: params.lang,
      is_new: activeQuizNumber === 1 ? true : null,
      quizData: [
        {
          questionId: activeQuestion.id,
          answerId: correctAnswerData!.id,
          question_parent_id: +activeQuestion.parent_id,
          option_parent_id: answerId,
        },
      ],
      user_id: userData.id,
    };

    if (groupData) {
      payload = {
        ...payload,
        userGroupId: groupData.id,
      };
    }
    if (activeQuizNumber === 1) {
      payload = {
        ...payload,
        compassUserAttemptId: null,
      };
    }
    if (activeQuizNumber !== 1 && compassUserAttemptId) {
      payload = {
        ...payload,
        compassUserAttemptId: compassUserAttemptId,
      };
    }

    setLoading(true);
    const responseData = await fetchResultComplete(payload);
    setLoading(false);
    if (responseData && responseData.data && responseData.data.length !== 0) {
      dispatch(setResultData(responseData.data));
    }

    if (!compassUserAttemptId) {
      if (responseData && responseData.compassUserAttemptId) {
        dispatch(setCompassUserAttemptId(responseData.compassUserAttemptId));
      } else {
        dispatch(setCompassUserAttemptId(null));
      }
    }

    //Navigation based on next level availability

    //Checking id feedback exists
    const feedback = activeQuestion.answers.find(
      (answer) => +answer.parent_id === answerId,
    );
    let hasFeedBackTitle = false;
    if (feedback && feedback.title) {
      hasFeedBackTitle = true;
    }

    if (!nextLevel) {
      let data: IUpdateDataPayload = {
        id: userData.id,
        language: params.lang,
        token: userData.token,
        compass_completed: true,
      };

      if (groupData) {
        data = {
          ...data,
          group_user_id: groupData.id,
        };
      }
      updateUserData(data);

      if (hasFeedBackTitle) {
        setTimeout(() => {
          router.push(`/${params.lang}/work-compass/continue`);
        }, 3000);
      } else {
        router.push(`/${params.lang}/work-compass/continue`);
      }
    } else {
      // console.log('in here has more levels');

      if (hasFeedBackTitle) {
        setTimeout(() => {
          router.push(
            `/${params.lang}/work-compass/${
              quizData[nextLevel - 1].slug
            }?quiz=${nextLevel}`,
          );
        }, 3000);
      } else {
        router.push(
          `/${params.lang}/work-compass/${
            quizData[nextLevel - 1].slug
          }?quiz=${nextLevel}`,
        );
      }
    }

    // const currentQuizNumber = searchParams.get('quiz');
    // if (!currentQuizNumber) return;
  };

  return activeQuestion ? (
    <div
      className={`page page--blue ${C.compassPageContainer} ${
        params.lang === 'ar' || params.lang === 'fa' ? C.rtl : ''
      }`}
    >
      <div className={C.pageContents}>
        <div className={C.currentPage}>
          <p>
            {activeQuizNumber}/{quizData.length}
          </p>
        </div>

        <div className={C.compassPage}>
          {activeQuestion && (
            <>
              {+activeQuestion.template_type === QuestionTypes.FourImages ? (
                <FourImage
                  activeQuestion={activeQuestion}
                  activeQuizNumber={activeQuizNumber}
                  answers={activeQuestion.answers}
                  checkedIndex={checkedIndex}
                  feedback={feedback as string}
                  handleClick={handleClick}
                />
              ) : (
                <>
                  {+activeQuestion.template_type ===
                    QuestionTypes.OptionalImage && (
                    <>
                      {+activeQuestion.is_background === 1 ? (
                        <SingleImage
                          activeQuestion={activeQuestion}
                          activeQuizNumber={activeQuizNumber}
                          answers={activeQuestion.answers}
                          checkedIndex={checkedIndex}
                          feedback={feedback as string}
                          handleClick={handleClick}
                        />
                      ) : activeQuestion.image === null ? (
                        <TextOnly
                          activeQuestion={activeQuestion}
                          activeQuizNumber={activeQuizNumber}
                          answers={activeQuestion.answers}
                          checkedIndex={checkedIndex}
                          feedback={feedback as string}
                          handleClick={handleClick}
                        />
                      ) : (
                        <BalanceQuestion
                          activeQuestion={activeQuestion}
                          activeQuizNumber={activeQuizNumber}
                          answers={activeQuestion.answers}
                          checkedIndex={checkedIndex}
                          feedback={feedback as string}
                          handleClick={handleClick}
                        />
                      )}
                    </>
                  )}
                </>
              )}
            </>
          )}
        </div>
        <FooterProgress
          level={activeQuizNumber}
          activeQuestionId={+activeQuestion.parent_id}
          questions={quizData}
          loading={loading}
        />
      </div>
    </div>
  ) : (
    <></>
  );
};

export default CompassLevel;
