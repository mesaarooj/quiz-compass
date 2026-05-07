'use client';

import { useAppSelector } from '@/hooks/storeHooks';
import C from './Footer.module.scss';
import { useEffect, useState, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

const FooterPoints = () => {
  const { answerActive, translations } = useAppSelector(
    (state) => state.common,
  );
  const { currentLevel, unTimedRecords: answerRecords } = useAppSelector(
    (state) => state.gameStats,
  );
  const [points, setPoints] = useState([10, 8, 5, 3, 1]);

  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!translations) return;

    const newPoints = [
      +translations.quiz_no_10,
      +translations.quiz_no_8,
      +translations.quiz_no_5,
      +translations.quiz_no_3,
      +translations.quiz_no_1,
    ];

    setPoints(newPoints);
  }, [translations]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.to('[class*="active"]', {
        keyframes: {
          scale: [1, 1.3, 1, 1.5, 1],
        },
        duration: 1,
      });
    }, container);

    return () => ctx.revert();
  }, [currentLevel]);

  const renderPoint = (point: number) => {
    if (point === currentLevel || point < currentLevel) return point;

    if (point > currentLevel) {
      const record = answerRecords.find((record) => record.points === point);
      if (!record) return point;

      const answeredCorrectly = record?.answeredCorrectly;

      return (
        <>{!answeredCorrectly ? <i className="icon icon-close" /> : point}</>
      );
    }
  };

  return (
    <div
      className={`${C.footer} ${answerActive ? C.hide : ''}`}
      ref={container}
    >
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className={C.points}>
              <ul>
                {points.map((point, index) => {
                  return (
                    <li
                      className={`${point === currentLevel ? C.active : ''}`}
                      key={index}
                    >
                      <p>{renderPoint(point)}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterPoints;
