import C from './LoadingIcon.module.scss';
const LoadingIcon = () => {
  return (
    <div className={C.loadingIconHolder}>
      <div className={C.content}>
        <div className={C.ldsDefault}>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingIcon;
