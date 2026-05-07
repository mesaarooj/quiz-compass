import { COLORS } from '@/utils/ColorConstants';
import C from './TextOptions.module.scss';
import { ICompassQuizAnswer } from '@/store/compassSlice';

export interface ITextOptions {
  data: ICompassQuizAnswer;
  checked: boolean;
  inactive: boolean;
  checkHandler: (index: number) => void;
  hasImage?: boolean;
  staticBackground?: boolean;
}

const TextOptions = ({
  data,
  checked,
  inactive,
  checkHandler,
  hasImage = true,
  staticBackground = false,
}: ITextOptions) => {
  return (
    <div
      className={`${C.answerBox}  ${inactive ? C.inactive : ''}`}
      style={{
        backgroundColor: !hasImage
          ? COLORS.purple
          : staticBackground
          ? COLORS.secondary
          : data.color,
      }}
      onClick={() => checkHandler(+data.parent_id)}
    >
      {checked && (
        <div className={C.checkIcon}>
          <i className="icon icon-check"></i>
        </div>
      )}
      <p>{data.text_on_image}</p>
    </div>
  );
};

export default TextOptions;
