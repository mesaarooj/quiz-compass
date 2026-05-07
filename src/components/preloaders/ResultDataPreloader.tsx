import { useAppDispatch } from '@/hooks/storeHooks';
import { useEffect, useRef } from 'react';
import { IResultData } from '../container/ProfessionCard';
import { setResultData } from '@/store/compassSlice';

const ResultDataPreloader = ({ data }: { data: IResultData[] }) => {
  const loader = useRef(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!loader.current) {
      if (!data || data.length === 0) return;

      dispatch(setResultData(data));

      loader.current = true;
    }
  }, [data]);

  return null;
};

export default ResultDataPreloader;
