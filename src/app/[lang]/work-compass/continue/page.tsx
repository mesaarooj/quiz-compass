'use client';

import C from './Continue.module.scss';
import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ICompassResultPayload, fetchResult } from '@/service/compassService';
import CompassComponent from '@/components/container/CompassComponent';
import { setResultData } from '@/store/compassSlice';
import Loading from '@/components/container/Loading';

const page = ({ params }: { params: { lang: string } }) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { userData, lang, groupData, translations } = useAppSelector(
    (state) => state.common,
  );
  const { result } = useAppSelector((state) => state.compass);
  const { compassRecords } = useAppSelector((state) => state.gameStats);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!userData || !compassRecords || compassRecords.length === 0) {
      setLoading(true);

      router.replace(`/${params.lang}`);

      return;
    }

    return () => {
      setLoading(false);
    };
  }, [userData, compassRecords]);

  useEffect(() => {
    if (!loading) return;
    let timer: NodeJS.Timeout;

    if (result && result.length !== 0) {
      const professionData = result[0];

      timer = setTimeout(() => {
        router.replace(
          `/${params.lang}/work-compass/result?professionImage=${professionData.image}&professionName=${professionData.name}`,
        );
      }, 3000);
    }

    return () => {
      clearTimeout(timer);
    };
  }, [result, loading]);

  return translations ? (
    <div
      className={`page page--blue background--blueGrad ${C.container} ${
        params.lang === 'ar' || params.lang === 'fa' ? C.rtl : ''
      }`}
    >
      {!loading ? (
        <div className={C.continuePage}>
          <div className={C.iconHolder}>
            <i className="icon icon-check"></i>
          </div>
          <h1>{translations.compass_complete_question_done}</h1>
          <h2>{translations.compass_complete_see_future}</h2>
          <button className="btn btn--purple" onClick={() => setLoading(true)}>
            {translations.compass_complete_lets_go}
          </button>
          {errorMsg && (
            <div className="errorMsg">
              <p>{errorMsg}</p>
            </div>
          )}
          <div onClick={() => router.back()} className={C.backBtn} dir="ltr">
            <span className={C.linkIcon}>
              <i className="icon icon-arrow-left"></i>
            </span>
            {translations.compass_complete_back}
          </div>
        </div>
      ) : (
        <Loading />
      )}
    </div>
  ) : (
    <></>
  );
};

export default page;
