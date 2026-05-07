import localFont from 'next/font/local';

export const AdobeArabic = localFont({
  src: '../../public/fonts/AdobeArabic/AdobeArabic-Bold.woff2',
  display: 'swap',
  variable: '--AdobeArabic',
});
export const AdobeHebrew = localFont({
  src: [
    {
      path: '../../public/fonts/AdobeHebrew/AdobeHebrew-Bold.woff2',
      style: 'normal',
      weight: '600',
    },
    {
      path: '../../public/fonts/AdobeHebrew/AdobeHebrew-Regular.woff2',
      style: 'normal',
      weight: 'normal',
    },
  ],
  display: 'swap',
  variable: '--AdobeHebrew',
});
export const BarlowCondensed = localFont({
  src: [
    {
      path: '../../public/fonts/BarlowCondensed/BarlowCondensed-Regular.woff2',
      style: 'normal',
      weight: 'normal',
    },
    {
      path: '../../public/fonts/BarlowCondensed/BarlowCondensed-Bold.woff2',
      style: 'normal',
      weight: 'bold',
    },
  ],
  display: 'swap',
  variable: '--BarlowCondensed',
});
export const OpenSans = localFont({
  src: [
    {
      path: '../../public/fonts/OpenSans/OpenSans-Bold.woff2',
      style: 'normal',
      weight: 'bold',
    },
    {
      path: '../../public/fonts/OpenSans/OpenSans-ExtraBold.woff2',
      style: 'normal',
      weight: '900',
    },
    {
      path: '../../public/fonts/OpenSans/OpenSans-Light.woff2',
      style: 'normal',
      weight: '300',
    },
    {
      path: '../../public/fonts/OpenSans/OpenSans-Medium.woff2',
      style: 'normal',
      weight: '500',
    },
    {
      path: '../../public/fonts/OpenSans/OpenSans-Regular.woff2',
      style: 'normal',
      weight: 'normal',
    },
    {
      path: '../../public/fonts/OpenSans/OpenSans-SemiBold.woff2',
      style: 'normal',
      weight: '600',
    },
  ],
  display: 'swap',
  variable: '--OpenSans',
});

export const CustomFont = localFont({
  src: '../../public/fonts/Custom/icomoon.woff',
  display: 'block',
  variable: '--CustomFont',
});
