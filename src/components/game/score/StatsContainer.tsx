'use client';
import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import C from './StatsContainer.module.scss';
import { useEffect, useRef, useState } from 'react';

import { EQuizTypes } from '@/interface/GameStats';
import { TimerStatus } from '@/enum/timer';
import { gsap } from 'gsap';
import { incrementTotalPoints } from '@/store/gameStatsSlice';

const StatsContainer = ({status}:{status?: boolean}) => {
  const dispatch = useAppDispatch();
  const { unTimedRecords, timedRecords, activeQuizType } = useAppSelector(
    (state) => state.gameStats,
  );
  const { translations } = useAppSelector((state) => state.common);

  const [timedPoints, setTimedPoints] = useState(0);
  const [unTimedPoints, setUnTimedPoints] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);

  const [incrementPoint, setIncrementPoint] = useState(0);

  const pointAnimRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    //Points From UnTimedQUiz
    const pointsFromUnTimedQuiz = unTimedRecords.filter(
      (record) => record.answeredCorrectly,
    );

    let obtainedUntimedPoints = 0;

    for (let item of pointsFromUnTimedQuiz) {
      obtainedUntimedPoints += item.points;
    }
    setUnTimedPoints(obtainedUntimedPoints);

    //Points From TimedQuiz
    const pointsFromTimedQuiz = timedRecords.filter(
      (record) => record.answerStatus === TimerStatus.AnsweredCorrect,
    );
    let obtainedTimedPoints = 0;

    for (let item of pointsFromTimedQuiz) {
      obtainedTimedPoints += item.points!;
    }
    setTimedPoints(obtainedTimedPoints);
  }, [unTimedRecords, timedRecords, activeQuizType]);

  useEffect(() => {
    const oldTotal = totalPoints;

    const newTotal = unTimedPoints + timedPoints;

    const obtainedPoints = newTotal - oldTotal;

    setTotalPoints(newTotal);
    setIncrementPoint(obtainedPoints);
    dispatch(incrementTotalPoints(newTotal));
  }, [timedPoints, unTimedPoints]);

  useEffect(() => {

    if (incrementPoint === 0 || !pointAnimRef.current || !status) return;

    const context = gsap.context(() => {
      gsap.to(pointAnimRef.current, {
        keyframes: {
          '0%': {
            opacity: 0,
            scale: 1,
          },
          '17.5%': {
            opacity: 1,
            scale: 1.1,
          },
          '35%': {
            opacity: 1,
            scale: 1,
          },
          '52.5%': {
            opacity: 1,
            scale: 1.3,
          },
          '70%': {
            opacity: 1,
            scale: 1,
          },
          '100': {
            opacity: 0,
            scale: 1,
          },
        },
        duration: 1,
      });
    });

    return () => {
      context.revert();
    };
  }, [incrementPoint,status]);

  const renderCurrentTypePoints = (activeQuizType: EQuizTypes | null) => {
    let content = 0;

    if (activeQuizType === EQuizTypes.Timed) {
      content = timedPoints;
    }
    if (activeQuizType === EQuizTypes.UnTimed) {
      content = unTimedPoints;
    }

    return content;
  };

  return translations ? (
    <div className={C.stats}>
      <div className={C.points}>
        <p>
          {translations.quiz_points}{' '}
          <span>{renderCurrentTypePoints(activeQuizType)}</span>
        </p>
      </div>
      <div className={C.points}>
        <p>
          {translations.quiz_total_points} <span>{totalPoints}</span>
        </p>
      </div>

      <div className={C.acquiredPoints} ref={pointAnimRef}>
        <p>
          +{incrementPoint} {translations.quiz_points}
        </p>
      </div>
    </div>
  ) : (
    <></>
  );
};

export default StatsContainer;
