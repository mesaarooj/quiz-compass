'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import C from './CompassHome.module.scss';
import CompassComponent from '@/components/container/CompassComponent';
import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import { useEffect, useRef } from 'react';
import { resetCompassQuizRecords } from '@/store/gameStatsSlice';
import { shuffleArray } from '@/utils/shuffleArray';
import { setCompassData } from '@/store/compassSlice';
import Lottie from 'lottie-web';

const CompassHome = () => {
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  const { lang, translations } = useAppSelector((state) => state.common);
  const { quizData } = useAppSelector((state) => state.compass);

  const lottieRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lottieRef.current || !translations) return;

    Lottie.loadAnimation({
      container: lottieRef.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: translations.compass_intro_file as string,
    });
    return () => {
      Lottie.destroy();
    };
  }, [translations, lottieRef]);

  return translations ? (
    <div
      className={`page page--blue ${
        lang === 'ar' || lang === 'fa' ? C.rtl : ''
      }`}
    >
      <div className={C.compassContents}>
        <div className={C.compassWrapper}>
          <div ref={lottieRef}></div>
          {/* <CompassComponent /> */}
        </div>
        <div className={C.details}>
          <h1>{translations.compass_intro_finish_text}</h1>
          <h2>{translations.compass_intro_future_profession} </h2>

          <p>{translations.compass_intro_future_text}</p>

          <div
            className={C.note}
            dangerouslySetInnerHTML={{
              __html: translations.compass_intro_question_time,
            }}
          ></div>
          {quizData ? (
            <Link
              href={{
                pathname: `/${lang}/work-compass/${quizData[0]?.slug}`,
                query: {
                  quiz: 1,
                },
              }}
              className="btn btn--blue"
            >
              {translations.compass_intro_start_text}
            </Link>
          ) : (
            'No data found!'
          )}
        </div>
      </div>
    </div>
  ) : (
    <></>
  );
};

export default CompassHome;
