'use client';

import PriorityImage from '@/components/container/PriorityImage';
import C from './AnswerPage.module.scss';
import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useAppSelector } from '@/hooks/storeHooks';

import useActiveProfession from '@/hooks/useActiveProfession';
import { useRouter } from 'next/navigation';

const AnswerPage = () => {
  const container = useRef<HTMLDivElement>(null);
  const { lang, userData, groupData, translations } = useAppSelector(
    (state) => state.common,
  );
  const activeProfession = useActiveProfession();
  const router = useRouter();

  const { quizData } = useAppSelector((state) => state.timed);
  const [hasQuizData, setHasQuizData] = useState(false);

  const { unTimedRecords } = useAppSelector((state) => state.gameStats);

  const pageContents = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!pageContents.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.to(pageContents.current, {
        opacity: 1,
        duration: 1,
      }).to(
        '.btn',
        {
          opacity: 1,
        },
        '-=0.5',
      );
    }, container);

    return () => ctx.revert();
  }, [activeProfession, pageContents]);

  useEffect(() => {
    if (quizData.length > 0) setHasQuizData(true);
  }, [quizData]);

  useEffect(() => {
    if (unTimedRecords.length === 0) {
      router.push(`/${lang}`);
    }
  }, [unTimedRecords]);

  return (
    <div
      className={`page page--blue background--blueGrad ${C.answerPage} ${
        lang === 'ar' || lang === 'fa' ? C.rtl : ''
      }`}
      ref={container}
    >
      <div className={`background responsiveBg`}>
        <div className={`imgWithGrad ${C.customGradient}`}>
          {activeProfession?.image && (
            <PriorityImage
              src={activeProfession?.image}
              alt="person graphic"
              height={391}
              width={198}
            />
          )}
        </div>
      </div>
      <div className={C.contents}>
        {activeProfession && (
          <div
            dangerouslySetInnerHTML={{
              __html: activeProfession.details as string,
            }}
            ref={pageContents}
          ></div>
        )}

        {translations ? (
          <Link
            href={{
              pathname: hasQuizData
                ? `/${lang}/building-quiz/timed-quiz`
                : `/${lang}/building-quiz/complete`,
            }}
            className="btn btn--blue"
          >
            {hasQuizData ? translations.facts_got_to_text : 'See Result'}
          </Link>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default AnswerPage;
