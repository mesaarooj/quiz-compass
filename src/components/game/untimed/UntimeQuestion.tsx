'use client';
import PriorityImage from '@/components/container/PriorityImage';
import C from './UntimeQuestion.module.scss';
import { IUntimedQuizData } from '@/store/untimedSlice';
import { useEffect, useRef } from 'react';
import Lottie from 'lottie-web';

const UntimeQuestion = ({
  data,
  bubbleLayout,
}: {
  data: IUntimedQuizData;
  bubbleLayout: boolean;
}) => {
  const lottieRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lottieRef.current || !data) return;

    Lottie.loadAnimation({
      container: lottieRef.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: data.video as string,
    });
    return () => {
      Lottie.destroy();
    };
  }, [data, lottieRef]);

  return bubbleLayout ? (
    <div className={`${C.graphics} ${C.bubbleContent}`}>
      <div className={C.bubbleContainer}>
        {data?.title !== null && data?.title !== '' && (
          <div className={C.bubble}>
            <PriorityImage
              src={'/images/graphics/border-top.svg'}
              alt="border top"
              height={70}
              width={400}
              className={C.bdrTop}
            />
            <h1>{data?.title}</h1>
            <PriorityImage
              src={'/images/graphics/border-bottom.svg'}
              alt="border top"
              height={70}
              width={400}
              className={C.bdrBtm}
            />
          </div>
        )}
      </div>
    </div>
  ) : (
    <div className={C.graphics}>
      <div className="imgWithGrad">
        {data.show_video === 0 && data.image && (
          <PriorityImage
            src={data.image}
            width={1920}
            height={1080}
            className={C.content}
          />
        )}

        {(data.show_video === 1 || data.show_video === 2) &&
          data.video &&
          (data.video.includes('.json') || data.video.includes('.lottie') ? (
            <div className={C.animation} ref={lottieRef}></div>
          ) : (
            <video
              key={data.id}
              autoPlay
              loop
              muted
              playsInline
              className={C.content}
              preload="auto"
              poster="/public/images/empty.png"
            >
              <source src={data.video} />
            </video>
          ))}
      </div>
    </div>
  );
};

export default UntimeQuestion;
