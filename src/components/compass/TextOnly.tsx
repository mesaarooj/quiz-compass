import {
  ICompassQuizAnswer,
  ICompassQuizSingleData,
} from '@/store/compassSlice';
import TextOptions from '../game/compass/TextOptions';
import C from './CompassCommon.module.scss';

const TextOnly = ({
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
  return answers ? (
    <div className={C.multiChoiceAnswers}>
      <div className={`${C.title} ${C.titleSpacing}`}>
        <h1>{!feedback ? activeQuestion.title : feedback}</h1>
      </div>

      {!feedback && (
        <div className={C.answerRow}>
          {answers.map((answer, index) => (
            <TextOptions
              key={answer.parent_id}
              data={answer}
              hasImage={false}
              checked={checkedIndex === +answer.parent_id}
              inactive={checkedIndex > -1 && checkedIndex !== +answer.parent_id}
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

export default TextOnly;
