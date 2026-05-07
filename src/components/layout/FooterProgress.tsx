'use client';

import { useAppSelector } from '@/hooks/storeHooks';
import C from './FooterProgress.module.scss';

import { SingleQuestionData } from '@/interface/TimedQuiz';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ITimedQuizData } from '@/store/timedSlice';
import { ICompassQuizSingleData, setResultData } from '@/store/compassSlice';
import {
  ICompassResultPayload,
  fetchResultComplete,
} from '@/service/compassService';
import { useDispatch } from 'react-redux';
import { setCompassUserAttemptId } from '@/store/commonSlice';
import LoadingIcon from '../ui/LoadingIcon';
import { updateUserData } from '@/service/quizService';

const FooterProgress = ({
  level,
  questions,
  activeQuestionId,
  loading,
}: {
  level: number;
  questions: ICompassQuizSingleData[] | SingleQuestionData[] | ITimedQuizData[];
  activeQuestionId?: number;
  loading: boolean;
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();

  const { nextLevel, previousLevel, compassRecords } = useAppSelector(
    (state) => state.gameStats,
  );
  const { lang, translations, userData, groupData, compassUserAttemptId } =
    useAppSelector((state) => state.common);
  const { quizData } = useAppSelector((state) => state.compass);
  const [showArrows, setShowArrows] = useState(false);
  const [nextActive, setNextActive] = useState(false);
  // const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (pathname.includes('building-quiz')) {
      setShowArrows(false);
    }
    if (pathname.includes('work-compass')) {
      setShowArrows(true);
    }
  }, [pathname]);

  useEffect(() => {
    if (!compassRecords || !activeQuestionId) return;
    const questionExists = compassRecords.find(
      (question) => question.questionId === activeQuestionId,
    );

    if (questionExists) {
      setNextActive(true);
    } else {
      setNextActive(false);
    }
  }, [activeQuestionId, compassRecords]);

  const checkInactive = (active: boolean) => {
    let classname = '';
    if (!nextLevel && compassRecords.length !== quizData.length) {
      classname = C.inactive;
    }
    if (!active) {
      classname = C.inactive;
    }
    return classname;
  };
  const handlePreviousClick = async () => {
    if (!previousLevel) return;

    router.push(
      `/${lang}/work-compass/${
        quizData[previousLevel - 1].slug
      }?quiz=${previousLevel}`,
    );
  };

  const handleNextClick = async (id: number | null) => {
    // TODO: remove later if not used
    // //Sending question data every time
    // let payload: ICompassResultPayload = {
    //   language: lang,
    //   is_new: level === 1 ? true : null,
    //   quizData: [compassRecords[level - 1]],
    //   user_id: userData!.id,
    // };

    // if (groupData) {
    //   payload = {
    //     ...payload,
    //     userGroupId: groupData.id,
    //   };
    // }
    // if (level === 1) {
    //   payload = {
    //     ...payload,
    //     compassUserAttemptId: null,
    //   };
    // }
    // if (level !== 1 && id) {
    //   payload = {
    //     ...payload,
    //     compassUserAttemptId: id,
    //   };
    // }

    // setLoading(true);
    // const responseData = await fetchResultComplete(payload);
    // setLoading(false);
    // if (responseData && responseData.data && responseData.data.length !== 0) {
    //   dispatch(setResultData(responseData.data));
    // }

    // if (!id) {
    //   if (responseData && responseData.compassUserAttemptId) {
    //     dispatch(setCompassUserAttemptId(responseData.compassUserAttemptId));
    //   } else {
    //     dispatch(setCompassUserAttemptId(null));
    //   }
    // }

    //Navigation based on next level availability
    if (!nextLevel) {
      if (!compassRecords || compassRecords.length !== quizData.length) return;

      // if (userData) {
      //   updateUserData({
      //     id: userData.id,
      //     language: lang,
      //     token: userData.token,
      //     compass_completed: true,
      //   });
      // }
      router.push(`/${lang}/work-compass/continue`);
    } else {
      router.push(
        `/${lang}/work-compass/${
          quizData[nextLevel - 1].slug
        }?quiz=${nextLevel}`,
      );
    }
  };

  return translations ? (
    <div className={C.footer} dir="ltr">
      {showArrows && (
        <div className={C.navButtons}>
          <div
            className={`${C.navButton} ${!previousLevel ? C.inactive : ''}`}
            onClick={handlePreviousClick}
          >
            <div className={C.iconHolder}>
              <i className="icon icon-arrow-left"></i>
            </div>
            <p>{translations.compass_question_back_text}</p>
          </div>
          <div
            className={`${C.navButton} ${checkInactive(nextActive)}`}
            onClick={() => handleNextClick(compassUserAttemptId)}
          >
            {!loading ? (
              <>
                <div className={C.iconHolder}>
                  <i className="icon icon-arrow-right"></i>
                </div>
                <p>{translations.compass_question_next_text}</p>
              </>
            ) : (
              <LoadingIcon />
            )}
          </div>
        </div>
      )}
      <div className={C.pageProgress}>
        {questions?.map((question, index) => (
          <div
            className={`${C.progressBlock} 
            ${level === index + 1 ? C.active : ''}`}
            key={index}
          ></div>
        ))}
      </div>
    </div>
  ) : (
    <></>
  );
};

export default FooterProgress;
