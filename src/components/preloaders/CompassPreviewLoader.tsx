'use client';
import { useAppDispatch } from '@/hooks/storeHooks';
import { ICompassQuizSingleData } from '@/store/compassSlice';
import { setCompassPreviewData } from '@/store/previewSlice';
import { useEffect, useRef } from 'react';

const CompassPreviewLoader = ({ data }: { data: ICompassQuizSingleData }) => {
  const loader = useRef(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!loader.current) {
      if (!data) return;

      dispatch(setCompassPreviewData(data));
      loader.current = true;
    }
  }, [data]);

  return null;
};

export default CompassPreviewLoader;
