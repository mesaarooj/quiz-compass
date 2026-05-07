'use client';
import C from './ProfessionCard.module.scss';

import PriorityImage from './PriorityImage';
import { useEffect, useState } from 'react';
import { colorArray } from '@/utils/ColorConstants';
import { useAppSelector } from '@/hooks/storeHooks';
import { StaticImageData } from 'next/image';
import { updateUserData } from '@/service/quizService';

export interface IResultData {
  external_url: string;
  id: number;
  image: string | StaticImageData;
  long_descrption: string;
  name: string;
  percentage: string;
}

const ProfessionCard = ({
  data,
  size = 0,
  changeSelection,
  activeCard,
}: {
  data: IResultData;
  size: number;
  changeSelection: (id: number) => void;
  activeCard: number;
}) => {
  const { translations, lang, userData } = useAppSelector(
    (state) => state.common,
  );
  const [showInfo, setShowInfo] = useState(false);
  const [colorData, setColorData] = useState(colorArray[0]);

  useEffect(() => {
    const colorData = colorArray[Math.floor(Math.random() * size)];

    if (colorData) {
      setColorData(colorData);
    }
  }, [size]);

  useEffect(() => {
    if (data.id === activeCard) {
      setShowInfo(true);
    } else {
      setShowInfo(false);
    }
  }, [activeCard]);

  const handleClick = (active: number, current: number) => {
    if (active === current) {
      changeSelection(-1);
    } else {
      changeSelection(data.id);
    }
  };

  const handleReadMoreClick = () => {
    if (userData) {
      updateUserData({
        id: userData.id,
        language: lang,
        token: userData.token,
        group_user_id: +userData.group_user_id,
        clicked_readmore_profession_from_compass: true,
      });
    }
  };

  return translations ? (
    <div
      className={`${C.card} ${lang === 'ar' || lang === 'fa' ? C.rtl : ''}`}
      onClick={() => handleClick(activeCard, data.id)}
    >
      <div className={C.thumb}>
        {!showInfo ? (
          <>
            <PriorityImage src={data.image} alt="" />
            <div className={C.name} style={{ backgroundColor: colorData.dark }}>
              <p>{data.name}</p>
            </div>
          </>
        ) : (
          <div
            className={`${C.detail} ${showInfo ? C.show : ''}`}
            style={{ backgroundColor: colorData.dark }}
          >
            <div
              dangerouslySetInnerHTML={{ __html: data.long_descrption }}
            ></div>
            {data.external_url && (
              <a
                href={`//${data.external_url}`}
                target="_blank"
                onClick={handleReadMoreClick}
              >
                {translations.compass_result_read_more}
                <span>
                  <i
                    className="icon icon-arrow-right"
                    style={{ color: colorData.dark }}
                  ></i>
                </span>
              </a>
            )}
          </div>
        )}
      </div>
      <div className={C.details}>
        <div className={C.percent} style={{ backgroundColor: colorData.dark }}>
          <h2>{parseInt(data.percentage) < 0 ? '0%' : data.percentage}</h2>
          <p>{translations.compass_result_match}</p>
        </div>
        <div className={C.info} style={{ backgroundColor: colorData.light }}>
          <i className="icon icon-info"></i>
          <p>{translations.compass_result_more_info}</p>
        </div>
      </div>
    </div>
  ) : (
    <></>
  );
};

export default ProfessionCard;
