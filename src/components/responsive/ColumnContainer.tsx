import C from './ColumnContainer..module.scss';

const ColumnContainer = ({ children }: { children: React.ReactNode }) => {
  return <div className={C.levelContents}>{children}</div>;
};

export default ColumnContainer;
