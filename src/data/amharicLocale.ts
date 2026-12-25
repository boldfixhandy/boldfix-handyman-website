import { AM_TRANSLATIONS } from './i18nAm.ts';
import { DEFAULT_FAQS_AM, MEMBERSHIP_PLANS_AM } from './defaultSiteConfigAm.ts';
import { MARQUEE_TASKS_AM, SERVICE_CATEGORIES_AM } from './servicesCatalogAm.ts';

export interface AmharicLocaleBundle {
  translations: typeof AM_TRANSLATIONS;
  servicesAm: typeof SERVICE_CATEGORIES_AM;
  marqueeAm: typeof MARQUEE_TASKS_AM;
  plansAm: typeof MEMBERSHIP_PLANS_AM;
  faqsAm: typeof DEFAULT_FAQS_AM;
}

export const AMHARIC_LOCALE_BUNDLE: AmharicLocaleBundle = {
  translations: AM_TRANSLATIONS,
  servicesAm: SERVICE_CATEGORIES_AM,
  marqueeAm: MARQUEE_TASKS_AM,
  plansAm: MEMBERSHIP_PLANS_AM,
  faqsAm: DEFAULT_FAQS_AM,
};
