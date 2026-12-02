// Business details shown on the public site. Edit here; the page updates everywhere.
import { TranslatorProfile } from '../../core/api.models';

export const CONTACT_EMAIL = 'support@fidelatranslations.ca';

export const PRICING = {
  perPage: 45,
  expressFee: 25,
  standardTurnaround: '2–3 business days',
  expressTurnaround: '24 hours',
};

/**
 * Always shown, in addition to the profiles published from the dashboard (which live in the API database).
 * Publish only with the translator's written consent and real credentials. Photo goes in /public.
 */
export const STATIC_TRANSLATORS: TranslatorProfile[] = [];

/** Shown with ?preview=translator when nobody is published yet, to review the layout. */
export const PREVIEW_TRANSLATOR: TranslatorProfile = {
  id: 0,
  full_name: 'Your name here',
  title: 'Certified Translator',
  association: 'ATIO — Association of Translators and Interpreters of Ontario',
  member_number: '0000',
  languages: ['Spanish → English', 'English → Spanish'],
  bio: 'Every Fidela translation is reviewed line by line against the original and certified by me before it reaches you.',
  published: true,
  photo_url: null,
};
