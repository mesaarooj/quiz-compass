'use client';

import { useAppDispatch } from '@/hooks/storeHooks';
import { IGroupData, setGroupData, setGroupName } from '@/store/commonSlice';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

const GroupIdLoader = ({
  data,
  lang,
  slug,
}: {
  data: IGroupData;
  lang: string;
  slug: string;
}) => {
  const loader = useRef(false);
  const dispatch = useAppDispatch();
  const router = useRouter();

  useEffect(() => {
    if (!loader.current) {
      if (!data) return;

      // Remove Old
      localStorage.removeItem('groupData');

      // Add New
      localStorage.setItem('groupData', JSON.stringify(data));
      dispatch(setGroupData(data));
      dispatch(setGroupName(slug));
      router.replace(`/${lang}`);

      loader.current = true;
    }
  }, [data]);

  return null;
};

export default GroupIdLoader;
