'use client';

import { useAppSelector } from '@/hooks/storeHooks';
import CompassComponent from './CompassComponent';
import C from './Loading.module.scss';
import { useEffect, useRef } from 'react';
import Lottie from 'lottie-web';

const Loading = () => {
  const { translations } = useAppSelector((state) => state.common);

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
    <div className={C.loadingContainer}>
      <div className={C.lottie}>
        <div ref={lottieRef}></div>
      </div>
      {/* <CompassComponent /> */}
      <div className={C.loadingMsg}>
        <p>{translations.compass_loading_text}</p>
      </div>
    </div>
  ) : (
    <></>
  );
};

export default Loading;
