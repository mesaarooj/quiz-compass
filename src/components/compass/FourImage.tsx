import {
  ICompassQuizAnswer,
  ICompassQuizSingleData,
} from '@/store/compassSlice';
import ImageAnswer from '../game/compass/ImageAnswer';
import C from './CompassCommon.module.scss';

const FourImage = ({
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
    <div className={C.answersWithImage}>
      <div className={C.title}>
        <h1>{!feedback ? activeQuestion.title : feedback}</h1>
      </div>
      {!feedback &&
        answers?.map((answer, index) => (
          <ImageAnswer
            key={answer.parent_id}
            data={answer}
            fullWidth={+answer.image_type === 1}
            checked={checkedIndex === +answer.parent_id}
            inactive={checkedIndex > -1 && checkedIndex !== +answer.parent_id}
            checkHandler={() => handleClick(+answer.parent_id)}
          />
        ))}
    </div>
  ) : (
    <p>No data found!</p>
  );
};

export default FourImage;
