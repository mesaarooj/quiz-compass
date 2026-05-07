'use client';

import PriorityImage from '@/components/container/PriorityImage';
import C from './ImageAnswer.module.scss';

import { ICompassQuizAnswer } from '@/store/compassSlice';

interface IImageAnswerProps {
  data: ICompassQuizAnswer;
  fullWidth: boolean;
  checked: boolean;
  inactive: boolean;
  checkHandler: (index: number) => void;
}

const ImageAnswer = ({
  data,
  fullWidth = false,
  checked = false,
  inactive = false,
  checkHandler,
}: IImageAnswerProps) => {
  return (
    <div
      className={`${C.answer} ${C[`answer__${fullWidth ? 'full' : 'half'}`]} ${
        inactive ? C.inactive : ''
      }`}
      onClick={() => checkHandler(data.id)}
    >
      {checked && (
        <div className={C.checkIcon}>
          <i className="icon icon-check"></i>
        </div>
      )}
      <PriorityImage
        src={data.image}
        alt={data.text_on_image}
        height={fullWidth ? 720 : 400}
        width={fullWidth ? 400 : 400}
        loading={'lazy'}
      />
      <div className={`${C.caption}`} style={{ backgroundColor: data.color }}>
        <p>{data.text_on_image}</p>
      </div>
    </div>
  );
};

export default ImageAnswer;
