export const i18n = {
  defaultLocale: 'sv',
  locales: ['sv', 'en', 'fa', 'ar'],
} as const;

export type Locale = (typeof i18n)['locales'][number];
