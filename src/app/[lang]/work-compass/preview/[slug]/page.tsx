'use client';

import { useEffect, useState } from 'react';

import C from './CompassPreview.module.scss';
import TextOptions from '@/components/game/compass/TextOptions';
import PriorityImage from '@/components/container/PriorityImage';
import ImageAnswer from '@/components/game/compass/ImageAnswer';
import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import { QuestionTypes } from '@/interface/CompassQuiz';
import { useRouter, useSearchParams } from 'next/navigation';
import { updatedCompassRecord } from '@/store/gameStatsSlice';

import { ICompassQuizSingleData } from '@/store/compassSlice';

const CompassLevel = ({ params }: { params: { lang: string } }) => {
  const router = useRouter();

  const { compassPreviewData } = useAppSelector((state) => state.preview);
  const [checkedIndex, setCheckedIndex] = useState(-1);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!compassPreviewData) {
      return router.push('/404');
    }
  }, [compassPreviewData]);

  useEffect(() => {
    if (checkedIndex === -1) return;

    if (compassPreviewData) {
      const feedback = compassPreviewData.answers.find(
        (answer) => answer.id === checkedIndex,
      );
      if (feedback) {
        setFeedback(feedback.title);
      }
    }
  }, [compassPreviewData, checkedIndex]);

  const handleClick = (answerId: number) => {
    setCheckedIndex(answerId);
  };

  const SingleImage = () => {
    const answers = compassPreviewData?.answers;

    return answers ? (
      <div className={C.singleImage}>
        <div className="background background--grad">
          <PriorityImage
            src={compassPreviewData.image as string}
            alt=""
            height={1080}
            width={1525}
          />
        </div>
        <div className={C.multiChoiceAnswers}>
          <div className={C.spaced}>
            <div className={C.title}>
              <h1>{!feedback ? compassPreviewData.title : feedback}</h1>
            </div>

            {!feedback && (
              <div className={C.answersContainer}>
                {answers.map((answer, index) => (
                  <TextOptions
                    key={answer.id}
                    data={answer}
                    checked={checkedIndex === answer.id}
                    inactive={checkedIndex > -1 && checkedIndex !== answer.id}
                    checkHandler={handleClick}
                    staticBackground={true}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    ) : (
      <p>No data found!</p>
    );
  };

  const BalanceQuestion = () => {
    const answers = compassPreviewData?.answers;

    return answers ? (
      <div className={C.multiChoiceAnswers}>
        <div className={C.title}>
          <h1>{!feedback ? compassPreviewData.title : feedback}</h1>
        </div>
        {compassPreviewData.image && (
          <div className={C.balance}>
            <PriorityImage
              src={compassPreviewData.image}
              alt={compassPreviewData.slug}
              width={161}
              height={111}
            />
          </div>
        )}
        {!feedback && (
          <div className={C.answerRow}>
            {answers?.map((answer, index) => (
              <TextOptions
                key={answer.id}
                data={answer}
                checked={checkedIndex === answer.id}
                inactive={checkedIndex > -1 && checkedIndex !== answer.id}
                checkHandler={handleClick}
                staticBackground={true}
              />
            ))}
          </div>
        )}
      </div>
    ) : (
      <p>No data found!</p>
    );
  };

  const TextOnly = () => {
    const answers = compassPreviewData?.answers;
    return answers ? (
      <div className={C.multiChoiceAnswers}>
        <div className={`${C.title} ${C.titleSpacing}`}>
          <h1>{!feedback ? compassPreviewData.title : feedback}</h1>
        </div>
        {!feedback && (
          <div className={C.answerRow}>
            {answers.map((answer, index) => (
              <TextOptions
                key={answer.id}
                data={answer}
                hasImage={false}
                checked={checkedIndex === answer.id}
                inactive={checkedIndex > -1 && checkedIndex !== answer.id}
                checkHandler={handleClick}
              />
            ))}
          </div>
        )}
      </div>
    ) : (
      <p>No data found!</p>
    );
  };

  const FourImage = () => {
    const answers = compassPreviewData?.answers;

    return answers ? (
      <div className={C.answersWithImage}>
        <div className={C.title}>
          <h1>{!feedback ? compassPreviewData.title : feedback}</h1>
        </div>
        {!feedback &&
          answers?.map((answer, index) => (
            <ImageAnswer
              key={answer.id}
              data={answer}
              fullWidth={+answer.image_type === 1}
              checked={checkedIndex === answer.id}
              inactive={checkedIndex > -1 && checkedIndex !== answer.id}
              checkHandler={() => handleClick(+answer.parent_id)}
            />
          ))}
      </div>
    ) : (
      <p>No data found!</p>
    );
  };

  const renderContents = (singleData: ICompassQuizSingleData | null) => {
    let content = <></>;

    if (!singleData) return content;

    if (+singleData.template_type === QuestionTypes.FourImages) {
      content = <FourImage />;
    } else if (
      +singleData.template_type === QuestionTypes.OptionalImage &&
      +singleData.is_background === 1
    ) {
      content = <SingleImage />;
    } else if (
      +singleData.template_type === QuestionTypes.OptionalImage &&
      singleData.image === null
    ) {
      content = <TextOnly />;
    } else if (+singleData.template_type === QuestionTypes.OptionalImage) {
      content = <BalanceQuestion />;
    } else {
    }

    return content;
  };

  return (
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
          {renderContents(compassPreviewData)}
        </div>
      </div>
    </div>
  );
};

export default CompassLevel;
