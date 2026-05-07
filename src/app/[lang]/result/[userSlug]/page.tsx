import SharePreview from '@/components/container/SharePreview';
import PreloadResult from '@/components/preloaders/PreloadResult';
import { fetchResultById } from '@/service/compassService';

const page = async ({
  params,
  searchParams,
}: {
  params: { lang: string; userSlug: string };
  searchParams: { id: string };
}) => {
  const data = await fetchResultById(
    params.lang,
    params.userSlug,
    searchParams.id,
  );

  return (
    <>
      <PreloadResult data={data} />
      <SharePreview />
    </>
  );
};

export default page;
