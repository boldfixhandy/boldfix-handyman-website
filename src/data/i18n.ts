import { EN_TRANSLATIONS, formatAddisTimeLabel, type LanguageCode, type SiteTranslations } from './i18nEn.ts';
import { AM_TRANSLATIONS } from './i18nAm.ts';

export type { LanguageCode, SiteTranslations };
export { EN_TRANSLATIONS, AM_TRANSLATIONS, formatAddisTimeLabel };
export const TRANSLATIONS: Record<LanguageCode, SiteTranslations> = {
  en: EN_TRANSLATIONS,
  am: AM_TRANSLATIONS,
};
