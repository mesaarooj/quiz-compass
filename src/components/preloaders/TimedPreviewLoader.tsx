'use client';
import { useAppDispatch } from '@/hooks/storeHooks';
import { setTimePreviewData } from '@/store/previewSlice';
import { ITimedQuizData } from '@/store/timedSlice';
import { useEffect, useRef } from 'react';

const TimedPreviewLoader = ({ data }: { data: ITimedQuizData }) => {
  const loader = useRef(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!loader.current) {
      if (!data) return;

      dispatch(setTimePreviewData(data));

      loader.current = true;
    }
  }, [data]);

  return null;
};

export default TimedPreviewLoader;
