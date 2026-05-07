'use client';
import { ITranslate } from '@/interface/translate';
import { setTranslations } from '@/store/commonSlice';
import { useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
const TranslationsLoader = ({ data }: { data: ITranslate[] }) => {
  const loaded = useRef(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!loaded.current) {
      if (!data) return;

      dispatch(setTranslations(data[0]));

      loaded.current = true;
    }
  }, [data]);

  return null;
};

export default TranslationsLoader;
