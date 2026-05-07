import CompassPreviewLoader from '@/components/preloaders/CompassPreviewLoader';
import { fetchCompassPreview } from '@/service/previewService';

const CompassQuizLayout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string; slug: string };
}) => {
  const data = await fetchCompassPreview(params.lang, params.slug);

  return (
    <>
      <CompassPreviewLoader data={data} />
      {children}
    </>
  );
};

export default CompassQuizLayout;
