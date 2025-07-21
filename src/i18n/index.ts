import i18n, { type ParseKeys } from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en';

export const resources = {
  en,
} as const;

const NS = [
  'common',
  'login',
  'validation',
  'errors',
  'header',
  'courses',
  'clients',
] as const;

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  ns: NS,
  interpolation: {
    escapeValue: false,
  },
});

type DefaultNS = ['common'];

export type i18nKey =
  | ParseKeys<typeof NS, { [key: string]: unknown }, DefaultNS>
  | TemplateStringsArray;

export default i18n;
