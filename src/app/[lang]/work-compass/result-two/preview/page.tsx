'use client';

import C from './ResultPreview.module.scss';
import Link from 'next/link';

import ProfessionCard from '@/components/container/ProfessionCard';
import { useAppSelector } from '@/hooks/storeHooks';

import POne from '/public/images/bg1.jpg';
import PTwo from '/public/images/bg2.jpg';
import PThree from '/public/images/bg3.jpg';

const page = ({ params }: { params: { lang: string } }) => {
  const { translations } = useAppSelector((state) => state.common);

  return (
    <div
      className={`page page--blue content-top ${C.listVisible} ${
        params.lang === 'ar' || params.lang === 'fa' ? C.rtl : ''
      }`}
    >
      {translations ? (
        <div className={C.resultPage}>
          <div className={C.contentTop}>
            <h1>{translations.compass_result_in_future}</h1>
            <div className={C.professionList}>
              <ProfessionCard
                data={{
                  external_url: '/',
                  id: 1,
                  image: POne,
                  long_descrption: 'Long description',
                  name: 'Preview',
                  percentage: '100%',
                }}
                size={1}
                changeSelection={() => {}}
                activeCard={0}
              />
              <ProfessionCard
                data={{
                  external_url: '/',
                  id: 1,
                  image: PTwo,
                  long_descrption: 'Long description',
                  name: 'Preview',
                  percentage: '100%',
                }}
                size={1}
                changeSelection={() => {}}
                activeCard={0}
              />
              <ProfessionCard
                data={{
                  external_url: '/',
                  id: 1,
                  image: PThree,
                  long_descrption: 'Long description',
                  name: 'Preview',
                  percentage: '100%',
                }}
                size={1}
                changeSelection={() => {}}
                activeCard={0}
              />
            </div>
          </div>

          <div className={C.footer}>
            <div className={C.whiteWrapper}>
              <div className={C.buildingQuiz}>
                <p>{translations.compass_result_test_knowledge} </p>
                <Link
                  href={`/${params.lang}/building-quiz`}
                  className="btn btn--lightGreen"
                >
                  <i className="icon icon-arrow-right"></i>
                  {translations.compass_result_building}
                </Link>
              </div>
            </div>

            <button type="button" aria-label="view all">
              <i className={`icon icon-minus`}></i>
              {translations.compass_result_hide_jobs}
            </button>

            <div className={C.professionListFull}>
              <ProfessionCard
                data={{
                  external_url: '/',
                  id: 1,
                  image: POne,
                  long_descrption:
                    '<p><strong>Maskinförare</strong> använder anläggnings­maskiner för att gräva och göra plats för hus ochvägar. De vanligaste maskinerna är grävmaskin och hjullastare.</p>',
                  name: 'Preview',
                  percentage: '100%',
                }}
                size={1}
                changeSelection={() => {}}
                activeCard={1}
              />
              <ProfessionCard
                data={{
                  external_url: '/',
                  id: 1,
                  image: PTwo,
                  long_descrption: 'Long description',
                  name: 'Preview',
                  percentage: '100%',
                }}
                size={1}
                changeSelection={() => {}}
                activeCard={0}
              />
              <ProfessionCard
                data={{
                  external_url: '/',
                  id: 1,
                  image: PThree,
                  long_descrption: 'Long description',
                  name: 'Preview',
                  percentage: '100%',
                }}
                size={1}
                changeSelection={() => {}}
                activeCard={0}
              />
              <ProfessionCard
                data={{
                  external_url: '/',
                  id: 1,
                  image: PTwo,
                  long_descrption: 'Long description',
                  name: 'Preview',
                  percentage: '100%',
                }}
                size={1}
                changeSelection={() => {}}
                activeCard={0}
              />
              <ProfessionCard
                data={{
                  external_url: '/',
                  id: 1,
                  image: PThree,
                  long_descrption: 'Long description',
                  name: 'Preview',
                  percentage: '100%',
                }}
                size={1}
                changeSelection={() => {}}
                activeCard={0}
              />
            </div>
          </div>
        </div>
      ) : (
        <></>
      )}
    </div>
  );
};

export default page;
