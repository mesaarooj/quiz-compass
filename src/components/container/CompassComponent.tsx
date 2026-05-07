'use client';

import PriorityImage from './PriorityImage';
import C from './CompassComponent.module.scss';
import { useLayoutEffect, useRef, useState } from 'react';

import needleSvg from '/public/images/graphics/needle.svg';
import pointerImg from '/public/images/graphics/pointers.png';

const CompassComponent = () => {
  const [width, setWidth] = useState<string | number>('100%');
  const [height, setHeight] = useState<string | number>(0);

  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    setWidth(containerRef.current?.offsetWidth as number);
    setHeight(containerRef.current?.offsetWidth as number);
  }, []);

  return (
    <div
      className={C.compassContainer}
      ref={containerRef}
      // style={{ width: width, height: height }}
    >
      <div className={C.backgroundText}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          xmlSpace="preserve"
          viewBox="0 0 385.7 385.72"
        >
          <path
            id="a"
            fill="none"
            d="M368.72 192.86c0 97.13-78.74 175.86-175.86 175.86S16.99 289.98 16.99 192.86 95.73 16.99 192.86 16.99s175.86 78.74 175.86 175.87z"
          />
          <text width={385.7} height={385.72}>
            <textPath xlinkHref="#a" startOffset="0%">
              <tspan>
                ∙ MASKINFÖRAR ∙ BETONGARBETARE ∙ GOLVLÄGGARE ∙ UNDERTAKSMONTÖr ∙
                MURARE ∙ PLATTSÄTTARE ∙ STÄLLNINGSBYGGARE ∙ STENMONmonTÖR ∙ TAK-
                OCH TÄTSKIKTSMONTÖR
              </tspan>
            </textPath>
          </text>
        </svg>
      </div>
      <div className={C.foregroundText}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          xmlSpace="preserve"
          viewBox="0 0 385.7 385.72"
        >
          <path
            id="a"
            fill="none"
            d="M368.72 192.86c0 97.13-78.74 175.86-175.86 175.86S16.99 289.98 16.99 192.86 95.73 16.99 192.86 16.99s175.86 78.74 175.86 175.87z"
          />
          <text width={385.7} height={385.72}>
            <textPath xlinkHref="#a" startOffset="0%">
              <tspan>
                ∙ BELÄGGNINGSARBETARE ∙ BERGARBETARE ∙ VÄG- OCH
                ANLÄGGNINGSARBETARE ∙ ANLÄGGNINGSDYKARE ∙ KRANFÖRARE ∙
                TRÄARBETARE ∙ HÅLTAGARE
              </tspan>
            </textPath>
          </text>
        </svg>
      </div>
      <div className={C.needle}>
        <div className={C.needleContents}>
          <div className={C.needleHolder}>
            <PriorityImage
              src={needleSvg}
              alt="Compass Needle"
              height={1080}
              width={1080}
              className={C.needleImg}
            />
          </div>
          <div className={C.pointerHolder}>
            <PriorityImage
              src={pointerImg}
              alt="Compass Pointers"
              height={1080}
              width={1080}
              className={C.pointerImg}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompassComponent;
