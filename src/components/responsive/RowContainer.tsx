import C from './RowContainer.module.scss';

const RowContainer = ({ children }: { children: React.ReactNode }) => {
  return <div className={C.levelContents}>{children}</div>;
};

export default RowContainer;
