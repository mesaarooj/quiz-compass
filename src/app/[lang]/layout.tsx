import Providers from '@/components/Providers';
import '@/styles/globals.scss';
import classes from './layout.module.scss';

import {
  AdobeArabic,
  AdobeHebrew,
  BarlowCondensed,
  CustomFont,
  OpenSans,
} from '@/utils/Fonts';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { fetchLanguages, fetchTranslation } from '@/service/homeService';
import LanguageLoader from '@/components/preloaders/LanguageLoader';

import TranslationsLoader from '@/components/preloaders/TranslationsLoader';
import { Metadata } from 'next';
import QuizLanguageChangeLoader from '@/components/preloaders/QuizLanguageChangeLoader';
import Script from 'next/script';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL as string),
  alternates: {
    canonical: '/',
    languages: {
      sv: '/sv',
      en: '/en',
      ar: '/ar',
      fa: '/fa',
    },
  },
  title: 'Quiz & Yrkeskompassen',
  description: 'Quiz & Yrkeskompassen',
  appleWebApp: {
    capable: true,
    title: 'Quiz & Yrkeskompassen',
    statusBarStyle: 'default',
    startupImage: '/images/logo.png',
  },
  openGraph: {
    title: 'Quiz & Yrkeskompassen',
    description: 'Quiz & Yrkeskompassen',
    images: [{ url: '/images/logo.png', width: 800, height: 800 }],
    type: 'website',
  },
};

const RootLayout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) => {
  const languages = fetchLanguages();
  const translations = fetchTranslation(params.lang);

  const [languageData, translationData] = await Promise.all([
    languages,
    translations,
  ]);

  return (
    <html
      lang={`${params.lang ?? 'en'}`}
      dir={params.lang === 'ar' || params.lang === 'fa' ? 'rtl' : 'ltr'}
      className={`${AdobeArabic.variable} ${AdobeHebrew.variable} ${BarlowCondensed.variable} ${CustomFont.variable} ${OpenSans.variable}`}
    >
      <Providers>
        <body className={classes.body} suppressHydrationWarning={true}>
          <LanguageLoader data={languageData} />
          <TranslationsLoader data={translationData} />
          {/* <CompassQuizLoader lang={params.lang} /> */}
          <QuizLanguageChangeLoader lang={params.lang} />

          <ScreenContainer params={params}>{children}</ScreenContainer>

          {process.env.ENV_TYPE === 'production' && (
            <>
              <Script
                async
                src="https://www.googletagmanager.com/gtag/js?id=G-VZ473CM2KT"
              />
              <Script id="google-analytics">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                  
                    gtag('config', 'G-VZ473CM2KT');
                `}
              </Script>
            </>
          )}
        </body>
      </Providers>
    </html>
  );
};
export default RootLayout;
