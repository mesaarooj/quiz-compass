'use client';

import { useEffect, useRef } from 'react';
import { IResultData } from '../container/ProfessionCard';
import { useAppDispatch } from '@/hooks/storeHooks';
import { setUserResultData } from '@/store/compassSlice';

const PreloadResult = ({ data }: { data: IResultData[] }) => {
  const loaded = useRef(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!loaded.current) {
      if (!data || data.length === 0) return;

      dispatch(setUserResultData(data));

      loaded.current = true;
    }
  }, [loaded]);

  return null;
};

export default PreloadResult;
