import CompassResult from '@/components/game/compass/CompassResult';
import { ITranslate } from '@/interface/translate';
import { fetchTranslation } from '@/service/homeService';
// import { fetchProfessions } from '@/service/homeService';
// import { IProfessionData } from '@/store/commonSlice';
import { Metadata, ResolvingMetadata } from 'next';
import { headers } from 'next/headers';

type Props = {
  params: { lang: string };
  searchParams: { professionImage: string; professionName: string };
};

export const generateMetadata = async (
  { params, searchParams }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> => {
  if (!searchParams.professionImage) return {};
  const headersList = headers();
  let translations: ITranslate[];

  try {
    translations = await fetchTranslation(params.lang);

    return {
      title: 'Quiz & Yrkeskompassen | Result',
      description: `${translations[0].sms_text
        .replace('###PROFESION NAME###', searchParams.professionName)
        .replace('##LINK TO COMPASS###', process.env.APP_URL!)}`,
      openGraph: {
        title: 'Quiz & Yrkeskompassen | Result',
        description: `${translations[0].sms_text
          .replace('###PROFESION NAME###', searchParams.professionName)
          .replace('##LINK TO COMPASS###', process.env.APP_URL!)}`,
        url: `${process.env.APP_URL}/work-compass/result?professionImage=${searchParams.professionImage}&professionName=${searchParams.professionName}`,
        images: [
          {
            url: searchParams.professionImage,
            secureUrl: searchParams.professionImage,
            alt: 'Profession Image',
            type: 'image/jpg',
            width: 1200,
            height: 620,
          },
        ],
        type: 'website',
      },
    };
  } catch (error) {
    console.log(error);

    return {};
  }
};

const page = () => {
  return (
    <>
      <CompassResult />
    </>
  );
};

export default page;
