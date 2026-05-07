import CompassHome from '@/components/container/CompassHome';
import CompassQuizHomeLoader from '@/components/preloaders/CompassQuizHomeDataLoader';
import PreloadUser from '@/components/preloaders/PreloadUser';

const page = async ({
  params,
  searchParams,
}: {
  params: { lang: string };
  searchParams: { token?: string };
}) => {
  return (
    <>
      <PreloadUser lang={params.lang} token={searchParams?.token} />
      <CompassQuizHomeLoader lang={params.lang} />
      <CompassHome />
    </>
  );
};

export default page;
