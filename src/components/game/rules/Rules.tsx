'use client';

import Link from 'next/link';
import C from './Rules.module.scss';
import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Dropdown, DropdownProps } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import { IProfessionData } from '@/store/commonSlice';

import { fetchUntimedQuizDataById } from '@/service/quizService';
import {
  IUntimedQuizData,
  setAnswerOrder,
  setUntimedQuizData,
  setUpdatedProfessionList,
} from '@/store/untimedSlice';
import {
  setActiveProfession,
  setActiveProfessionParentId,
} from '@/store/gameStatsSlice';
import LoadingIcon from '@/components/ui/LoadingIcon';
import { shuffleArray } from '@/utils/shuffleArray';

export interface IRules {
  chapter: string | number;
  color: string;
  title: string;
  children: React.ReactNode;
  href: {
    pathname: string;
    query: {
      points?: number;
      level?: number;
    };
  };
  buttonText: string;
}

const Rules = ({
  chapter,
  color,
  title,
  children,
  href,
  buttonText,
}: IRules) => {
  const container = useRef<HTMLDivElement>(null);
  const dispatch = useAppDispatch();

  const { professionList, lang, translations } = useAppSelector(
    (state) => state.common,
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.to('[class*="header"]', {
        opacity: 1,
      })
        .to('[class*="rules"]', {
          opacity: 1,
        })
        .to('.btn', {
          opacity: 1,
        });
    }, container);

    return () => ctx.revert();
  }, [translations]);

  //TODO: Remove in production
  const [selectedProfession, setSelectedProfession] =
    useState<IProfessionData | null>(null);

  const handleProfession = async (profession: IProfessionData) => {
    setLoading(true);
    const oldProfession = selectedProfession;
    setSelectedProfession(profession);

    const timeQuizData: IUntimedQuizData[] = await fetchUntimedQuizDataById(
      lang,
      +profession.id,
    );
    setLoading(false);

    if (timeQuizData && timeQuizData.length === 5) {
      setErrorMsg(null);
      dispatch(setUntimedQuizData(timeQuizData));
      if (timeQuizData[0]) {
        dispatch(setActiveProfession(timeQuizData[0]?.correctProfession));

        const existingProfession = professionList.find(
          (item) => item.id === +timeQuizData[0].correctProfession,
        );

        if (existingProfession) {
          dispatch(setActiveProfessionParentId(+existingProfession.parent_id));
        }

        dispatch(setAnswerOrder([]));
      }
    } else {
      setSelectedProfession(oldProfession);
      setErrorMsg(
        'The selected profession does not have sufficient data.Please choose another profession.',
      );
    }
  };

  return translations ? (
    <div
      className={`${C.quizIntroPage} page page--blue background--blueGrad ${
        lang === 'ar' || lang === 'fa' ? C.rtl : ''
      }`}
      ref={container}
    >
      <div className="container-fluid">
        <div className="row">
          <div className="col-12 text-center">
            <div className={C.header}>
              <div className={C.numberBox} style={{ backgroundColor: color }}>
                <p>{chapter}</p>
              </div>
              <div className={C.title}>
                <p>{title}</p>
              </div>
            </div>

            <div className={C.rules}>{children}</div>
            <Dropdown drop="up" className={C.dropdownUp}>
              <Dropdown.Toggle className={`btn--blue ${C.tempButton}`}>
                {selectedProfession
                  ? selectedProfession.name
                  : 'Select a profession'}
              </Dropdown.Toggle>

              <Dropdown.Menu>
                {professionList.length > 0 &&
                  professionList.map((profession) => (
                    <Dropdown.Item
                      key={profession.id}
                      onClick={() => handleProfession(profession)}
                    >
                      {profession.name}
                    </Dropdown.Item>
                  ))}
              </Dropdown.Menu>
            </Dropdown>
            {errorMsg && <p className="errorMsg">{errorMsg}</p>}
            {!loading ? (
              <Link
                href={{
                  pathname: href.pathname,
                  query: href.query,
                }}
                replace={true}
                className={`btn btn--blue`}
              >
                {buttonText}
              </Link>
            ) : (
              <div className={C.loading}>
                <LoadingIcon />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  ) : (
    <></>
  );
};

export default Rules;
