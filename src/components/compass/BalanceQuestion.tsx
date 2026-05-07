import {
  ICompassQuizAnswer,
  ICompassQuizSingleData,
} from '@/store/compassSlice';
import PriorityImage from '../container/PriorityImage';
import TextOptions from '../game/compass/TextOptions';
import C from './CompassCommon.module.scss';

const BalanceQuestion = ({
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
        <div className={C.multiChoiceAnswers}>
          <div className={C.title}>
            <h1>{!feedback ? activeQuestion.title : feedback}</h1>
          </div>
          {activeQuestion.image && (
            <div className={C.balance}>
              <PriorityImage
                src={activeQuestion.image}
                alt={activeQuestion.slug}
                width={161}
                height={111}
              />
            </div>
          )}
          {!feedback && (
            <div className={C.answerRow}>
              {answers?.map((answer, index) => (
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
          {/* : (
                    <div className={C.buttonContainer}>
                      <button
                        className="btn btn--green"
                        onClick={() => setCheckedIndex(-1)}
                      >
                        Change Answer
                      </button>
                    </div>
                  ) */}
        </div>
      ) : (
        <p>No data found!</p>
      )}
    </>
  );
};

export default BalanceQuestion;
