import {
  ICompassQuizAnswer,
  ICompassQuizSingleData,
} from '@/store/compassSlice';
import PriorityImage from '../container/PriorityImage';
import TextOptions from '../game/compass/TextOptions';
import C from './CompassCommon.module.scss';

const SingleImage = ({
  activeQuizNumber,
  activeQuestion,
  feedback,
  answers,
  checkedIndex,
  handleClick,
}: {
  activeQuizNumber: number;
  activeQuestion: ICompassQuizSingleData;
  feedback: string;
  answers: ICompassQuizAnswer[];
  checkedIndex: number;
  handleClick: (answerId: number) => Promise<void>;
}) => {
  return (
    <>
      {answers ? (
        <div className={C.singleImage} key={activeQuizNumber}>
          <div className="background background--grad">
            <PriorityImage
              src={activeQuestion.image as string}
              alt=""
              height={1080}
              width={1525}
            />
          </div>
          <div className={C.multiChoiceAnswers}>
            <div className={C.spaced}>
              <div className={C.title}>
                <h1>{!feedback ? activeQuestion.title : feedback}</h1>
              </div>

              {!feedback && (
                <div className={C.answersContainer}>
                  {answers.map((answer, index) => (
                    <TextOptions
                      key={answer.parent_id}
                      data={answer}
                      checked={checkedIndex === +answer.parent_id}
                      inactive={
                        checkedIndex > -1 && checkedIndex !== +answer.parent_id
                      }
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
      )}
    </>
  );
};

export default SingleImage;
