'use client';

import C from './CompassQuestionPreview.module.scss';

import { useAppSelector } from '@/hooks/storeHooks';

import PriorityImage from '@/components/container/PriorityImage';

import In from '/public/images/in.jpg';

import Both from '/public/images/both.jpg';
import { COLORS } from '@/utils/ColorConstants';

const CompassLevel = ({
  params,
}: {
  params: { lang: string; slug: string };
}) => {
  const { translations } = useAppSelector((state) => state.common);

  return translations ? (
    <div
      className={`page page--blue ${C.compassPageContainer} ${
        params.lang === 'ar' || params.lang === 'fa' ? C.rtl : ''
      }`}
    >
      <div className={C.pageContents}>
        <div className={C.currentPage}>
          <p>1/1</p>
        </div>
        <div className={C.compassPage}>
          <div className={C.answersWithImage}>
            <div className={C.title}>
              <h1>Which environment do you prefer to work in</h1>
            </div>

            <div className={`${C.answer} ${C[`answer__half`]}`}>
              <PriorityImage
                src={In}
                height={400}
                width={400}
                loading={'lazy'}
              />
              <div
                className={`${C.caption}`}
                style={{ backgroundColor: COLORS.statusRed }}
              >
                <p>Indoor?</p>
              </div>
            </div>
            <div className={`${C.answer} ${C[`answer__half`]}`}>
              <PriorityImage
                src={In}
                height={400}
                width={400}
                loading={'lazy'}
              />
              <div
                className={`${C.caption}`}
                style={{ backgroundColor: COLORS.green }}
              >
                <p>Outdoor?</p>
              </div>
            </div>
            <div className={`${C.answer} ${C[`answer__full`]}`}>
              <PriorityImage
                src={Both}
                height={720}
                width={400}
                loading={'lazy'}
              />
              <div
                className={`${C.caption}`}
                style={{ backgroundColor: COLORS.purple }}
              >
                <p>Both?</p>
              </div>
            </div>
          </div>
        </div>
        <div className={C.footer}>
          <div className={C.navButtons}>
            <div className={`${C.navButton} `}>
              <div className={C.iconHolder}>
                <i className="icon icon-arrow-left"></i>
              </div>
              <p>{translations.compass_question_back_text}</p>
            </div>
            <div className={`${C.navButton}`}>
              <div className={C.iconHolder}>
                <i className="icon icon-arrow-right"></i>
              </div>
              <p>{translations.compass_question_next_text}</p>
            </div>
          </div>

          <div className={C.pageProgress}>
            <div
              className={`${C.progressBlock} 
            ${C.active}`}
            ></div>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <></>
  );
};

export default CompassLevel;
