'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import PriorityImage from '../container/PriorityImage';
import C from './Welcome.module.scss';
import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';

import quizImg from '/public/images/quiz.jpg';
import logoV from '/public/images/logo.png';
import { resetBuildingQuizRecords } from '@/store/gameStatsSlice';

const Welcome = () => {
  const container = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { languages } = useAppSelector((state) => state.home);
  const { lang, translations, groupData } = useAppSelector(
    (state) => state.common,
  );
  const [readMoreLink, setReadMoreLink] = useState<string | null>(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        '.btn',
        {
          opacity: 0,
        },
        {
          opacity: 1,
          stagger: 0.3,
        },
      );
    }, container);

    return () => ctx.revert();
  }, [translations]);

  useEffect(() => {
    if (!lang) return;

    if (pathname === `/${lang}`) {
      dispatch(resetBuildingQuizRecords(null));
    }
  }, [pathname, lang]);

  useEffect(() => {
    if (!languages || !lang) return;

    const activeLanguage = languages.find(
      (item) => item.code.toLowerCase() === lang,
    );

    if (!activeLanguage) return;

    setReadMoreLink(activeLanguage.link);
  }, [languages, lang]);

  return translations ? (
    <>
      <div
        className={`${C.quizSelector} ${
          lang === 'ar' || lang === 'fa' ? C.rtl : ''
        }`}
        ref={container}
      >
        <div className={`${C.quizeUI} ${C.quiz}`}>
          <div className={`background background--grad ${C.background}`}>
            <PriorityImage src={quizImg} width={600} height={484} />
          </div>
          <div className={C.starter}>
            <div className={C.logo}>
              <PriorityImage src={logoV} width={600} height={484} />
              <div className={C.title}>
                <h1>
                  <span>{translations.welcome_logo_number}</span>
                  {translations.welcome_logo_title}
                </h1>
              </div>
              <div className={C.subHeading}>
                <h2>{translations.welcome_logo_sub_heading}</h2>
              </div>
            </div>
            <div className={C.shortDescription}>
              <p>{translations.welcome_description}</p>
            </div>
            {readMoreLink && (
              <a href={`${readMoreLink}`} target="_blank" className={C.linkTxt}>
                <i className="icon icon-info"></i>{' '}
                {translations.welcome_read_more}
              </a>
            )}
            <div className={C.actionbtnContainer}>
              <Link
                href={`/${lang}/building-quiz`}
                className={`btn btn--blue ${C.actionBtns}`}
              >
                <i className="icon icon-arrow-right"></i>{' '}
                {translations.welcome_building_button}
              </Link>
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
                className={`btn btn--purple ${C.actionBtns}`}
              >
                <i className="icon icon-arrow-right"></i>{' '}
                {translations.welcome_compass_button}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  ) : (
    <></>
  );
};

export default Welcome;
