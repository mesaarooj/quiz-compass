'use client';
import { useEffect, useRef, useState } from 'react';
import C from './CompassResult.module.scss';
import Link from 'next/link';

import ProfessionCard from '@/components/container/ProfessionCard';
import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import {
  ICompassResultPayload,
  fetchResultComplete,
} from '@/service/compassService';
import { setResultData } from '@/store/compassSlice';
import LoadingIcon from '@/components/ui/LoadingIcon';
import { updateUserData } from '@/service/quizService';

const CompassResult = () => {
  const dispatch = useAppDispatch();

  const [showFullList, setShowFullList] = useState(false);

  const { result } = useAppSelector((state) => state.compass);
  const { userData, groupName } = useAppSelector((state) => state.common);
  const { compassRecords } = useAppSelector((state) => state.gameStats);
  const { translations, groupData, lang, compassUserAttemptId } =
    useAppSelector((state) => state.common);
  const [loading, setLoading] = useState<boolean>(false);

  const [activeCard, setActiveCard] = useState<number>(-1);

  const changeSelection = (id: number) => {
    setActiveCard(id);
  };

  const firstTimeRef = useRef(false);

  useEffect(() => {
    if (!firstTimeRef.current) {
      firstTimeRef.current = true;
      return;
    }
    if (!userData) return;
    let payload: ICompassResultPayload = {
      language: lang,
      is_new: null,
      quizData: [compassRecords[compassRecords.length - 1]],
      user_id: userData!.id,
      compassUserAttemptId: compassUserAttemptId,
    };

    if (groupData) {
      payload = {
        ...payload,
        userGroupId: groupData.id,
      };
    }

    setLoading(true);
    fetchResultComplete(payload)
      .then((responseData) => {
        if (responseData.data && responseData.data.length !== 0) {
          dispatch(setResultData(responseData.data));
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [lang]);

  const handleQuizLinkClick = () => {
    if (userData) {
      updateUserData({
        id: userData.id,
        language: lang,
        token: userData.token,
        group_user_id: +userData.group_user_id,
        clicked_quiz_from_compass: true,
      });
    }
  };

  return result?.length > 0 && !loading ? (
    <div
      className={`page page--blue content-top ${
        showFullList ? C.listVisible : ''
      } ${lang === 'ar' || lang === 'fa' ? C.rtl : ''}`}
    >
      {translations ? (
        <div className={C.resultPage}>
          <div className={C.contentTop}>
            <h1>{translations.compass_result_in_future}</h1>
            <div className={C.professionList}>
              {result?.length > 0 &&
                result
                  .map((item, index) => {
                    return (
                      <ProfessionCard
                        data={item}
                        size={result.length}
                        key={item.id}
                        changeSelection={changeSelection}
                        activeCard={activeCard}
                      />
                    );
                  })
                  .slice(0, 3)}
            </div>
          </div>

          <div className={C.footer}>
            <div className={C.whiteWrapper}>
              <div className={C.buildingQuiz}>
                <p>{translations.compass_result_test_knowledge} </p>
                <Link
                  href={`//${process.env.BUILDING_URL}${
                    groupName ? `/${groupName}` : ''
                  }${`${
                    userData && userData.token ? `?token=${userData.token}` : ''
                  }`}`}
                  className="btn btn--lightGreen"
                  onClick={handleQuizLinkClick}
                >
                  <i className="icon icon-arrow-right"></i>
                  {translations.compass_result_building}
                </Link>
              </div>
            </div>

            <button
              type="button"
              aria-label="view all"
              onClick={() => setShowFullList((show) => !show)}
            >
              <i
                className={`icon icon-${!showFullList ? 'plus' : 'minus'}`}
              ></i>
              {!showFullList
                ? translations.compass_result_how_match
                : translations.compass_result_hide_jobs}
            </button>

            <div className={C.professionListFull}>
              {result?.length > 0 &&
                result.map((item, index) => {
                  // if (index <= 2) return <></>; code to above repeated first 3 result
                  return (
                    <ProfessionCard
                      data={item}
                      size={result.length}
                      key={item.id}
                      changeSelection={changeSelection}
                      activeCard={activeCard}
                    />
                  );
                })}
            </div>
          </div>
        </div>
      ) : (
        <></>
      )}
    </div>
  ) : (
    <>
      {!loading ? (
        <div className={`page page--blue ${C.errorContainer}`}>
          <p>Unable to get the result. Please try again later.</p>
          <Link
            href={{
              pathname: `/${lang}`,
              query:
                groupData && groupData.id
                  ? {
                      groupId: groupData.id,
                    }
                  : {},
            }}
            className="btn btn--blue"
          >
            Retry
          </Link>
        </div>
      ) : (
        <div className={`page page--blue`}>
          <LoadingIcon />
        </div>
      )}
    </>
  );
};

export default CompassResult;
