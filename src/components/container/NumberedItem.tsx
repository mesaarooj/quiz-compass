'use client';
import { useAppSelector } from '@/hooks/storeHooks';
import C from './NumberedItem.module.scss';

const NumberedItem = ({
  label,
  index,
  color,
}: {
  label: string;
  index: number;
  color: string;
}) => {
  const { lang } = useAppSelector((state) => state.common);

  return (
    <div className={`${C.link} ${lang === 'ar' || lang === 'fa' ? C.rtl : ''}`}>
      <div className={C.linkItem}>
        <div className={C.linkNo} style={{ backgroundColor: color }}>
          <p>{index}</p>
        </div>
        <div className={C.label}>
          <p>{label}</p>
        </div>
      </div>
    </div>
  );
};

export default NumberedItem;
