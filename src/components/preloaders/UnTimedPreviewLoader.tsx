'use client';
import { useAppDispatch } from '@/hooks/storeHooks';
import { setUnTimePreviewData } from '@/store/previewSlice';
import { IUntimedQuizData } from '@/store/untimedSlice';
import { useEffect, useRef } from 'react';

const UnTimedPreviewLoader = ({ data }: { data: IUntimedQuizData }) => {
  const loader = useRef(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!loader.current) {
      if (!data) return;

      dispatch(setUnTimePreviewData(data));

      loader.current = true;
    }
  }, [data]);

  return null;
};

export default UnTimedPreviewLoader;
