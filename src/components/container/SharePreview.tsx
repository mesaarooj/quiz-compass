'use client';
import { useState } from 'react';
import C from './SharePreview.module.scss';
import Link from 'next/link';

import ProfessionCard from '@/components/container/ProfessionCard';
import { useAppSelector } from '@/hooks/storeHooks';
import LoadingIcon from '@/components/ui/LoadingIcon';

const SharePreview = () => {
  const [showFullList, setShowFullList] = useState(false);

  const { userResult } = useAppSelector((state) => state.compass);
  const { translations, groupData, lang } = useAppSelector(
    (state) => state.common,
  );

  const [activeCard, setActiveCard] = useState<number>(-1);

  const changeSelection = (id: number) => {
    setActiveCard(id);
  };

  return userResult?.length > 0 ? (
    <div
      className={`page page--blue content-top ${
        showFullList ? C.listVisible : ''
      } ${lang === 'ar' || lang === 'fa' ? C.rtl : ''}`}
    >
      {translations ? (
        <div className={C.resultPage}>
          <div className={C.contentTop}>
            <h1>Find out your construction future!</h1>
            <div className={C.notice}>
              <div
                dangerouslySetInnerHTML={{
                  __html:
                    `<p>My future profession is ###PROFESION NAME###. Which is yours? Do the Vocational Compass now and find out your construction future!</p>`
                      .replace('###PROFESION NAME###', userResult[0].name)
                      .replace('##LINK TO COMPASS###', ''),
                }}
              ></div>
              <Link
                href={{
                  pathname: `/${lang}`,
                }}
                className="btn btn--purple"
              >
                Do the work compass
              </Link>
            </div>
            <div className={C.professionList}>
              {userResult?.length > 0 &&
                userResult
                  .map((item, index) => {
                    return (
                      <ProfessionCard
                        data={item}
                        size={userResult.length}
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
                  href={`/${lang}/building-quiz`}
                  className="btn btn--lightGreen"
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
              {userResult?.length > 0 &&
                userResult.map((item, index) => {
                  // if (index <= 2) return <></>; code to above repeated first 3 result
                  return (
                    <ProfessionCard
                      data={item}
                      size={userResult.length}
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
      <div className={`page page--blue ${C.errorContainer}`}>
        <LoadingIcon />
      </div>
    </>
  );
};

export default SharePreview;
