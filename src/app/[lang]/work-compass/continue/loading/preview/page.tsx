'use client';

import CompassComponent from '@/components/container/CompassComponent';
import { useAppSelector } from '@/hooks/storeHooks';
import Lottie from 'lottie-web';
import { useEffect, useRef } from 'react';
import C from './LoadingPreview.module.scss';

const LoadingPreview = ({ params }: { params: { lang: string } }) => {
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
    <div
      className={`page page--blue background--blueGrad ${C.container} ${
        params.lang === 'ar' || params.lang === 'fa' ? C.rtl : ''
      }`}
    >
      <div className={C.continuePage}>
        <div className={C.loadingContainer}>
          <div className={C.lottie}>
            <div ref={lottieRef}></div>
          </div>
          {/* <CompassComponent /> */}
          <div className={C.loadingMsg}>
            <p>{translations.compass_loading_text}</p>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <></>
  );
};

export default LoadingPreview;
