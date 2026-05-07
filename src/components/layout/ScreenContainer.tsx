'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { setActiveQuizType } from '@/store/gameStatsSlice';
import Header from './Header';
import C from './ScreenContainer.module.scss';
import { useAppDispatch } from '@/hooks/storeHooks';
import { setLanguage } from '@/store/commonSlice';
// import ProgressBar from 'next-nprogress-bar';
import { COLORS } from '@/utils/ColorConstants';
import { EQuizTypes } from '@/interface/GameStats';

const ScreenContainer = ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) => {
  const pathName = usePathname();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (params.lang) {
      dispatch(setLanguage(params.lang));
    }
  }, [params]);

  useEffect(() => {
    let quiztype = null;

    dispatch(setActiveQuizType(EQuizTypes.Compass));
    quiztype = EQuizTypes.Compass;

    if (quiztype === null) return;
    localStorage.setItem('quizType', JSON.stringify(quiztype));
  }, [pathName]);

  return (
    <>
      {/* <ProgressBar
        height="6px"
        color={COLORS.green}
        options={{ showSpinner: false }}
        shallowRouting
        appDirectory
      /> */}
      <Header />
      <main>
        <section className={C.ScreenContents}>{children}</section>
      </main>
    </>
  );
};

export default ScreenContainer;
