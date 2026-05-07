'use client';

import { store } from '@/store';
import { ILanguageData, setAvailableLanguages } from '@/store/homeSlice';
import { useEffect, useRef } from 'react';

const LanguageLoader = ({ data }: { data: ILanguageData[] }) => {
  const loaded = useRef(false);

  useEffect(() => {
    if (!loaded.current) {
      store.dispatch(setAvailableLanguages(data));

      loaded.current = true;
    }
  }, [data]);

  return null;
};

export default LanguageLoader;
