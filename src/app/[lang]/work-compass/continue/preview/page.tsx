'use client';

import C from './ContinuePreview.module.scss';
import { useAppSelector } from '@/hooks/storeHooks';

const page = ({ params }: { params: { lang: string } }) => {
  const { translations } = useAppSelector((state) => state.common);

  return translations ? (
    <div
      className={`page page--blue background--blueGrad ${C.container} ${
        params.lang === 'ar' || params.lang === 'fa' ? C.rtl : ''
      }`}
    >
      <div className={C.continuePage}>
        <div className={C.iconHolder}>
          <i className="icon icon-check"></i>
        </div>
        <h1>{translations.compass_complete_question_done}</h1>
        <h2>{translations.compass_complete_see_future}</h2>
        <button className="btn btn--purple">
          {translations.compass_complete_lets_go}
        </button>

        <div className={C.backBtn}>
          <span className={C.linkIcon}>
            <i className="icon icon-arrow-left"></i>
          </span>
          {translations.compass_complete_back}
        </div>
      </div>
    </div>
  ) : (
    <></>
  );
};

export default page;
