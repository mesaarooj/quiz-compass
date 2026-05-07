'use client';
import { useAppDispatch } from '@/hooks/storeHooks';
import { ITimeQuizSettings, setTimeQuizSettings } from '@/store/timedSlice';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

const PreloadSettings = ({
  data,
  lang,
}: {
  data: ITimeQuizSettings[];
  lang: string;
}) => {
  const loader = useRef(false);
  const dispatch = useAppDispatch();
  const pathname = usePathname();

  const router = useRouter();

  useEffect(() => {
    if (!loader.current) {
      if (pathname.includes('/building-quiz/timed-quiz/preview')) return;

      if (!data && pathname !== `/${lang}/building-quiz/timed-quiz`) {
        router.replace(`/${lang}/building-quiz/timed-quiz`);
      }
      dispatch(setTimeQuizSettings(data[0]));

      loader.current = true;
    }
  }, [data]);

  return null;
};

export default PreloadSettings;
