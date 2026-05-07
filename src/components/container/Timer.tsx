'use client';
import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  Dispatch,
  SetStateAction,
} from 'react';

import C from './Timer.module.scss';
import { COLORS } from '@/utils/ColorConstants';
import { TimerStatus } from '@/enum/timer';
import { gsap } from 'gsap';
import { usePathname, useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import { updatedTimedRecord } from '@/store/gameStatsSlice';
import { setRemainingTime } from '@/store/timedSlice';

export interface CountDown {
  count: number;
  progress: number;
  color: string;
}

type TimerProps = {
  timeInSeconds: number;
  currentStatus: TimerStatus;
  start: boolean;
  level: number;
  setElapsedTime: Dispatch<SetStateAction<number>>;
  setStatus?: (value: TimerStatus) => void;
};

const Timer = ({
  timeInSeconds,
  currentStatus = TimerStatus.Ticking,
  start = false,
  level,
  setElapsedTime,
  setStatus,
}: TimerProps) => {
  if (!timeInSeconds) return null;

  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const { activeQuestion } = useAppSelector((state) => state.timed);
  const { lang } = useAppSelector((state) => state.common);

  const [countdown, setCountdown] = useState({
    count: timeInSeconds,
    progress: 0,
    color: COLORS.statusGreen,
  });

  const timerRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  const [ctx, setCtx] = useState(() => gsap.context(() => {}, timerRef));

  useEffect(() => {
    if (!start) return;
    if (pathname.includes('preview')) {
    } else {
      if (!activeQuestion) {
        router.replace(`/${lang}`);
        return;
      }
    }

    ctx.add('bounce', () => {
      gsap.to(timerRef.current, {
        keyframes: {
          scale: [1, 1.1, 1, 1.3, 1],
        },
      });
    });

    ctx.add('rotate', () => {
      gsap.to(iconRef.current, {
        keyframes: {
          rotate: ['0deg', '18deg', '-18deg', '18deg', '-18deg', '0deg'],
        },
        duration: 2,
        ease: 'power4.out',
      });
    });

    //Start Timer
    let time = 1;
    let totalProgress = 0;
    let endTime = timeInSeconds;
    let color = COLORS.statusGreen;
    let count = timeInSeconds;
    let interval: NodeJS.Timer | null = null;

    if (currentStatus == TimerStatus.Ticking) {
      interval = setInterval(() => {
        time++;
        totalProgress = (100 / timeInSeconds) * time;
        count--;

        color = getColorStatus(totalProgress);

        if (count % 2 === 0) {
          ctx.bounce();
        }

        setCountdown({
          count: count,
          progress: totalProgress,
          color: color,
        });

        const elapsedSec = timeInSeconds - count;

        setElapsedTime(elapsedSec);
        dispatch(setRemainingTime(count));

        if (time === endTime) {
          if (currentStatus === TimerStatus.Ticking) {
            if (setStatus) {
              setStatus(TimerStatus.TimeUp);
            }
            if (!pathname.includes('preview')) {
              dispatch(
                updatedTimedRecord({
                  questionId: activeQuestion!.id,
                  timeElapsed: timeInSeconds,
                  level: level,
                  points: 0,
                  answerStatus: TimerStatus.TimeUp,
                  selectedAnswerId: 0,
                }),
              );
            }
          }
          if (interval) {
            clearInterval(interval);
          }
        }
      }, 1000);
    } else {
      if (interval) {
        clearInterval(interval);
      }
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
      setCountdown({
        count: timeInSeconds,
        progress: 0,
        color: COLORS.statusGreen,
      });
    };
  }, [start, currentStatus, activeQuestion, pathname]);

  useLayoutEffect(() => {
    if (timerRef.current) ctx.rotate && ctx.rotate();

    return () => ctx.revert();
  }, [currentStatus]);

  useLayoutEffect(() => {
    if (!start) return;

    const context = gsap.context(() => {
      gsap.to(timerRef.current, {
        opacity: 1,
      });
    }, timerRef);

    return () => context.revert();
  }, [start]);

  const getColorStatus = (progress: number) => {
    if (progress <= 25) {
      return COLORS.statusGreen;
    } else if (progress > 25 && progress <= 50) {
      return COLORS.statusPurple;
    } else if (progress > 50 && progress <= 75) {
      return COLORS.statusOrange;
    } else if (progress > 75 && progress <= 100) {
      return COLORS.statusRed;
    } else {
      return COLORS.white;
    }
  };

  const renderTimer = (status: TimerStatus, countdown: CountDown) => {
    let background = COLORS.white;
    let countdownColor = COLORS.secondary;
    let iconName = '';

    if (status === TimerStatus.Ticking) {
      background = `conic-gradient(${countdown.color} ${
        countdown.progress * 3.6
      }deg, ${COLORS.white} ${countdown.progress * 3.6}deg)`;
    }
    if (status === TimerStatus.AnsweredCorrect) {
      iconName = 'smile';
      countdownColor = COLORS.green;
      dispatch(setRemainingTime(0));
    }
    if (status === TimerStatus.AnsweredWrong) {
      iconName = 'x';
      countdownColor = COLORS.statusRed;
      dispatch(setRemainingTime(0));
    }
    if (status === TimerStatus.TimeUp) {
      iconName = 'caution';
      countdownColor = COLORS.statusRed;
      dispatch(setRemainingTime(0));
    }

    return (
      <div
        className={C.timer}
        style={{
          background: background,
        }}
        ref={timerRef}
      >
        <div
          className={C.countdown}
          style={{ backgroundColor: countdownColor }}
        >
          {status === TimerStatus.Ticking ? (
            <p>
              {countdown.count}
              <span>s</span>
            </p>
          ) : (
            <div className={`${C.icon} ${C[iconName]}`} ref={iconRef}>
              <i className={`icon icon-${iconName}`}></i>
            </div>
          )}
        </div>
      </div>
    );
  };

  return <>{renderTimer(currentStatus, countdown)}</>;
};

export default Timer;
