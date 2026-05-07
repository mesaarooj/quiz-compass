'use client';
import GroupIdLoader from '@/components/preloaders/GroupIdLoader';
import PreloadTokenUser from '@/components/preloaders/PreloadTokenUser';
import { useAppDispatch } from '@/hooks/storeHooks';
import { fetchGroupData } from '@/service/homeService';
import { clearUser } from '@/store/commonSlice';
import { useRouter } from 'next/navigation';

import { useEffect, useState } from 'react';

const page = ({
  params,
  searchParams,
}: {
  params: { lang: string; groupSlug: string };
  searchParams: { token?: string };
}) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [data, setData] = useState();

  const clearStorage = () => {
    localStorage.removeItem('userData');
    localStorage.removeItem('groupData');
    localStorage.removeItem('groupName');
    dispatch(clearUser());
  };

  useEffect(() => {
    if (!params.groupSlug) {
      router.push('/');
      return;
    }

    fetchGroupData(
      params.groupSlug,
      `${process.env.APP_URL}/${params.groupSlug}`,
    )
      .then((data) => {
        if (data) {
          console.log('data', data);
          setData(data);
        } else {
          throw Error('No module found');
        }
      })
      .catch((err) => {
        console.log(err);
        clearStorage();

        window.location.href = '/';
      });
  }, [params]);

  return (
    <>
      {searchParams && searchParams.token ? (
        <PreloadTokenUser token={searchParams.token} />
      ) : (
        <></>
      )}
      {data && (
        <GroupIdLoader data={data} lang={params.lang} slug={params.groupSlug} />
      )}
    </>
  );
};

export default page;
