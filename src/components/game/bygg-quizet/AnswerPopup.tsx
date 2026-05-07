import C from './AnswerPopup.module.scss';
import { setAnswerActive } from '@/store/commonSlice';
import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import RadioButtonList from '@/components/ui/RadioButtonList';

const AnswerPopup = ({onAnswerSubmit}: {
  onAnswerSubmit?: (value: boolean) => void
}) => {
  const dispatch = useAppDispatch();

  const { answerActive } = useAppSelector((state) => state.common);
  const closePopup = () => {
    dispatch(setAnswerActive(false));
  };

  return (
    <div className={`${C.answers} ${answerActive ? C.open : ''}`}>
      <button
        type="button"
        aria-label="close popup"
        className={C.closeBtn}
        onClick={closePopup}
      >
        <i className="icon icon-close"></i>
      </button>
      <RadioButtonList name="answer" onAnswerSubmit={onAnswerSubmit} />
    </div>
  );
};

export default AnswerPopup;
