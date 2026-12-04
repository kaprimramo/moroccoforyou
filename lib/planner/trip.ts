// Shared types and helpers for the step-by-step AI trip planner
// (/planner/). The API streams the plan as JSON Lines: one "meta" line,
// one line per day, then an "end" line. When the traveller asks for a
// change, a "note" line comes first with a short answer.

import type { Locale } from '@/lib/i18n';
import { CARS } from '@/lib/cars';

export type TripAnswers = {
  arrival: 'rba' | 'cmn' | 'other' | 'unsure';
  days: number;
  group: 'solo' | 'couple' | 'family' | 'friends';
  interests: Array<'medina' | 'desert' | 'beach' | 'mountains' | 'food' | 'shopping'>;
  budget: 'budget' | 'mid' | 'luxury';
  extra: string;
  /** True when the traveller skipped the questions and only wrote a message. */
  free?: boolean;
};

export type TripStep = { time: string; title: string; detail: string };

export type TripMeta = {
  type: 'meta';
  title: string;
  summary: string;
  route: string[];
  carId: string;
  carWhy: string;
};

export type TripDay = {
  type: 'day';
  day: number;
  kind: string;
  title: string;
  driveKm: number | null;
  driveHours: number | null;
  tags: string[];
  steps: TripStep[];
  sleep: string;
  eat: string;
  tips: string[];
  gyg: string;
  link: string | null;
};

export type TripEnd = { type: 'end'; budget: string; nextStep: string };
export type TripNote = { type: 'note'; text: string };
export type TripLine = TripMeta | TripDay | TripEnd | TripNote;

export type TripPlan = { meta: TripMeta | null; days: TripDay[]; end: TripEnd | null };

export const MAX_DAYS = 14;

// ─── Our own guides the planner may link to ─────────────────────────────────
// Only these ids are accepted from the model, so a link can never be made up.

type Guide = { slugs: Record<Locale, string>; label: Record<Locale, string> };

export const GUIDES: Record<string, Guide> = {
  'rabat-airport': {
    slugs: { en: 'rabat-airport-guide-rba', fr: 'location-voiture-aeroport-rabat-rba', ar: 'dalil-matar-al-ribat-rba' },
    label: { en: 'Rabat-Salé Airport guide', fr: 'Guide de l’aéroport de Rabat-Salé', ar: 'دليل مطار الرباط سلا' },
  },
  'rabat-airport-city': {
    slugs: { en: 'how-to-get-from-rabat-airport-to-city-centre', fr: 'aeroport-rabat-sale-centre-ville-taxi-bus-tram', ar: 'min-matar-al-ribat-sala-ila-wasat-al-madina' },
    label: { en: 'Rabat airport to the city centre', fr: 'De l’aéroport de Rabat au centre-ville', ar: 'من مطار الرباط إلى وسط المدينة' },
  },
  'rabat-fes': {
    slugs: { en: 'rabat-to-fes-by-car', fr: 'rabat-fes-en-voiture', ar: 'min-al-ribat-ila-fas-bis-sayyara' },
    label: { en: 'Rabat to Fès by car', fr: 'Rabat – Fès en voiture', ar: 'من الرباط إلى فاس بالسيارة' },
  },
  'rabat-chefchaouen': {
    slugs: { en: 'rabat-to-chefchaouen-by-car', fr: 'rabat-chefchaouen-en-voiture', ar: 'min-al-ribat-ila-shafshawan-bis-sayyara' },
    label: { en: 'Rabat to Chefchaouen by car', fr: 'Rabat – Chefchaouen en voiture', ar: 'من الرباط إلى شفشاون بالسيارة' },
  },
  'rabat-tangier': {
    slugs: { en: 'rabat-to-tangier-by-car', fr: 'rabat-tanger-en-voiture', ar: 'min-al-ribat-ila-tanja-bis-sayyara' },
    label: { en: 'Rabat to Tangier by car', fr: 'Rabat – Tanger en voiture', ar: 'من الرباط إلى طنجة بالسيارة' },
  },
  'casablanca-rabat': {
    slugs: { en: 'casablanca-to-rabat-by-car', fr: 'casablanca-rabat-en-voiture', ar: 'min-dar-al-bayda-ila-al-ribat-bis-sayyara' },
    label: { en: 'Casablanca to Rabat by car', fr: 'Casablanca – Rabat en voiture', ar: 'من الدار البيضاء إلى الرباط بالسيارة' },
  },
  'casablanca-marrakech': {
    slugs: { en: 'casablanca-airport-to-marrakech-by-car', fr: 'aeroport-casablanca-marrakech-en-voiture', ar: 'min-matar-dar-al-bayda-ila-marrakesh-bis-sayyara' },
    label: { en: 'Casablanca airport to Marrakech by car', fr: 'Aéroport de Casablanca – Marrakech en voiture', ar: 'من مطار الدار البيضاء إلى مراكش بالسيارة' },
  },
  'casablanca-agadir': {
    slugs: { en: 'casablanca-to-agadir-by-car', fr: 'casablanca-agadir-en-voiture', ar: 'min-dar-al-bayda-ila-agadir-bis-sayyara' },
    label: { en: 'Casablanca to Agadir by car', fr: 'Casablanca – Agadir en voiture', ar: 'من الدار البيضاء إلى أكادير بالسيارة' },
  },
  'marrakech-fes': {
    slugs: { en: 'driving-from-marrakech-to-fes-self-drive', fr: 'route-marrakech-fes-voiture', ar: 'rihlat-marrakesh-fas-bis-sayyara' },
    label: { en: 'Marrakech to Fès by car', fr: 'Marrakech – Fès en voiture', ar: 'من مراكش إلى فاس بالسيارة' },
  },
  'marrakech-chefchaouen': {
    slugs: { en: 'marrakech-to-chefchaouen-by-car', fr: 'marrakech-a-chefchaouen-en-voiture', ar: 'min-marakish-ila-shafshawan-bis-sayyara' },
    label: { en: 'Marrakech to Chefchaouen by car', fr: 'Marrakech – Chefchaouen en voiture', ar: 'من مراكش إلى شفشاون بالسيارة' },
  },
  tolls: {
    slugs: { en: 'morocco-motorway-tolls-prices', fr: 'peage-autoroute-maroc-tarifs', ar: 'rusum-al-tariq-al-sayyar-fi-al-maghrib' },
    label: { en: 'Motorway tolls in Morocco', fr: 'Péages des autoroutes au Maroc', ar: 'رسوم الطرق السيارة في المغرب' },
  },
  driving: {
    slugs: { en: 'driving-in-morocco-tips-for-tourists', fr: 'conduire-au-maroc-conseils-touristes', ar: 'qiyadat-al-sayyara-fi-al-maghrib' },
    label: { en: 'Driving in Morocco: tips', fr: 'Conduire au Maroc : conseils', ar: 'القيادة في المغرب: نصائح' },
  },
  'first-time': {
    slugs: { en: 'morocco-travel-tips-first-time-visitors', fr: 'conseils-premier-voyage-au-maroc', ar: 'nasaeh-li-ziyarat-al-maghrib-li-awwal-marra' },
    label: { en: 'Tips for a first trip to Morocco', fr: 'Conseils pour un premier voyage', ar: 'نصائح لأول زيارة للمغرب' },
  },
  rabat: {
    slugs: { en: 'rabat-travel-guide', fr: 'guide-voyage-rabat', ar: 'dalil-safar-ribat' },
    label: { en: 'Rabat travel guide', fr: 'Guide de Rabat', ar: 'دليل الرباط' },
  },
  casablanca: {
    slugs: { en: 'casablanca-travel-guide', fr: 'guide-voyage-casablanca', ar: 'dalil-safar-dar-al-bayda' },
    label: { en: 'Casablanca travel guide', fr: 'Guide de Casablanca', ar: 'دليل الدار البيضاء' },
  },
  chefchaouen: {
    slugs: { en: 'chefchaouen-travel-guide', fr: 'guide-voyage-chefchaouen', ar: 'dalil-safar-shafshawan' },
    label: { en: 'Chefchaouen travel guide', fr: 'Guide de Chefchaouen', ar: 'دليل شفشاون' },
  },
  fes: {
    slugs: { en: 'fes-travel-guide', fr: 'guide-voyage-fes', ar: 'dalil-safar-fas' },
    label: { en: 'Fès travel guide', fr: 'Guide de Fès', ar: 'دليل فاس' },
  },
  'fes-medina': {
    slugs: { en: 'fes-medina-walking-tour-self-guided', fr: 'medina-de-fes-visite-libre-itineraire', ar: 'jawla-haura-fi-madinat-fas-al-atika' },
    label: { en: 'Self-guided walk in the Fès medina', fr: 'Visite libre de la médina de Fès', ar: 'جولة حرة في مدينة فاس العتيقة' },
  },
  marrakech: {
    slugs: { en: 'marrakech-travel-guide', fr: 'guide-voyage-marrakech', ar: 'dalil-safar-marakish' },
    label: { en: 'Marrakech travel guide', fr: 'Guide de Marrakech', ar: 'دليل مراكش' },
  },
  sahara: {
    slugs: { en: 'sahara-desert-morocco-travel-guide', fr: 'guide-voyage-sahara-maroc', ar: 'dalil-safar-sahara-maghrib' },
    label: { en: 'Sahara desert guide', fr: 'Guide du Sahara', ar: 'دليل الصحراء' },
  },
  essaouira: {
    slugs: { en: 'essaouira-travel-guide', fr: 'guide-voyage-essaouira', ar: 'dalil-safar-essaouira' },
    label: { en: 'Essaouira travel guide', fr: 'Guide d’Essaouira', ar: 'دليل الصويرة' },
  },
  tangier: {
    slugs: { en: 'tangier-travel-guide', fr: 'guide-voyage-tanger', ar: 'dalil-safar-tanja' },
    label: { en: 'Tangier travel guide', fr: 'Guide de Tanger', ar: 'دليل طنجة' },
  },
  agadir: {
    slugs: { en: 'agadir-travel-guide', fr: 'guide-voyage-agadir', ar: 'dalil-safar-agadir' },
    label: { en: 'Agadir travel guide', fr: 'Guide d’Agadir', ar: 'دليل أكادير' },
  },
  ouarzazate: {
    slugs: { en: 'ouarzazate-travel-guide', fr: 'guide-voyage-ouarzazate', ar: 'dalil-safar-warzazat' },
    label: { en: 'Ouarzazate travel guide', fr: 'Guide de Ouarzazate', ar: 'دليل ورزازات' },
  },
  imlil: {
    slugs: { en: 'imlil-atlas-mountains-travel-guide', fr: 'guide-voyage-imlil-atlas', ar: 'dalil-safar-imlil-atlas' },
    label: { en: 'Imlil and the Atlas mountains', fr: 'Imlil et le Haut Atlas', ar: 'إمليل وجبال الأطلس' },
  },
  surf: {
    slugs: { en: 'surf-morocco-complete-guide', fr: 'guide-complet-surf-maroc', ar: 'dalil-shamil-rukub-al-amwaj-maghrib' },
    label: { en: 'Surfing in Morocco', fr: 'Surfer au Maroc', ar: 'ركوب الأمواج في المغرب' },
  },
  'casablanca-chefchaouen': {
    slugs: { en: 'how-to-get-from-casablanca-to-chefchaouen', fr: 'comment-aller-de-casablanca-a-chefchaouen', ar: 'kayfiyat-at-tanaqol-min-al-dar-al-baida-ila-chefchaouen' },
    label: { en: 'Casablanca to Chefchaouen', fr: 'Casablanca – Chefchaouen', ar: 'من الدار البيضاء إلى شفشاون' },
  },
  'casablanca-airport-city': {
    slugs: { en: 'how-to-get-from-casablanca-airport-to-city-centre', fr: 'comment-aller-aeroport-casablanca-centre-ville', ar: 'kayfa-tasil-min-matar-al-dar-al-bayda-ila-al-madina' },
    label: { en: 'Casablanca airport to the city centre', fr: 'De l’aéroport de Casablanca au centre-ville', ar: 'من مطار الدار البيضاء إلى وسط المدينة' },
  },
  'merzouga-camps': {
    slugs: { en: 'merzouga-desert-camps-compared', fr: 'camps-desert-merzouga-compares', ar: 'mukhayamat-sahra-mirzuqa-fakhira' },
    label: { en: 'Merzouga desert camps compared', fr: 'Camps du désert de Merzouga comparés', ar: 'مقارنة مخيمات صحراء مرزوكة' },
  },
  'stay-chefchaouen': {
    slugs: { en: 'where-to-stay-chefchaouen-best-riads', fr: 'ou-dormir-chefchaouen-meilleurs-riads', ar: 'ayna-tuqim-shafshawan' },
    label: { en: 'Where to stay in Chefchaouen', fr: 'Où dormir à Chefchaouen', ar: 'أين تقيم في شفشاون' },
  },
  'stay-essaouira': {
    slugs: { en: 'where-to-stay-essaouira-best-riads', fr: 'ou-dormir-essaouira-meilleurs-riads', ar: 'ayna-tuqim-essaouira' },
    label: { en: 'Where to stay in Essaouira', fr: 'Où dormir à Essaouira', ar: 'أين تقيم في الصويرة' },
  },
  'stay-rabat': {
    slugs: { en: 'where-to-stay-rabat-best-hotels', fr: 'ou-dormir-rabat-meilleurs-hotels', ar: 'ayna-tuqim-al-ribat' },
    label: { en: 'Where to stay in Rabat', fr: 'Où dormir à Rabat', ar: 'أين تقيم في الرباط' },
  },
  'stay-tangier': {
    slugs: { en: 'where-to-stay-tangier-best-hotels', fr: 'ou-dormir-tanger-meilleurs-hotels', ar: 'ayna-tuqim-tanja' },
    label: { en: 'Where to stay in Tangier', fr: 'Où dormir à Tanger', ar: 'أين تقيم في طنجة' },
  },
  'stay-casablanca': {
    slugs: { en: 'where-to-stay-casablanca-best-hotels', fr: 'ou-dormir-casablanca-meilleurs-hotels', ar: 'ayna-tuqim-dar-al-bayda' },
    label: { en: 'Where to stay in Casablanca', fr: 'Où dormir à Casablanca', ar: 'أين تقيم في الدار البيضاء' },
  },
  'balloon': {
    slugs: { en: 'marrakech-hot-air-balloon-what-to-expect', fr: 'montgolfiere-marrakech-a-quoi-sattendre', ar: 'muntad-marrakesh-madha-tatawaqqa' },
    label: { en: 'Hot air balloon in Marrakech', fr: 'Montgolfière à Marrakech', ar: 'المنطاد في مراكش' },
  },
  'toubkal': {
    slugs: { en: 'mount-toubkal-trek-what-to-expect', fr: 'trek-toubkal-a-quoi-sattendre', ar: 'rihlat-toubkal-madha-tatawaqqa' },
    label: { en: 'The Mount Toubkal trek', fr: 'Le trek du Toubkal', ar: 'رحلة جبل توبقال' },
  },
  hammam: {
    slugs: { en: 'morocco-hammam-guide-tourists', fr: 'guide-hammam-maroc-touristes', ar: 'dalil-al-hammam-al-maghribi-lissuwwah' },
    label: { en: 'Hammam guide', fr: 'Guide du hammam', ar: 'دليل الحمام المغربي' },
  },
};

export function guideLink(id: string | null, locale: Locale): { href: string; label: string } | null {
  if (!id) return null;
  const g = GUIDES[id];
  if (!g) return null;
  const prefix = locale === 'en' ? '' : `/${locale}`;
  return { href: `${prefix}/blog/${g.slugs[locale]}/`, label: g.label[locale] };
}

// ─── Sanitising what the model sends ────────────────────────────────────────

const str = (v: unknown, max: number): string =>
  typeof v === 'string' ? v.trim().slice(0, max) : '';
const num = (v: unknown, max: number): number | null =>
  typeof v === 'number' && Number.isFinite(v) && v > 0 && v <= max ? Math.round(v * 10) / 10 : null;
const strList = (v: unknown, n: number, max: number): string[] =>
  Array.isArray(v) ? v.map((x) => str(x, max)).filter(Boolean).slice(0, n) : [];

/** Checks one parsed line and returns a clean copy, or null to drop it. */
export function cleanLine(raw: unknown): TripLine | null {
  if (!raw || typeof raw !== 'object') return null;
  const o = raw as Record<string, unknown>;
  switch (o.type) {
    case 'note': {
      const text = str(o.text, 600);
      return text ? { type: 'note', text } : null;
    }
    case 'meta': {
      const title = str(o.title, 120);
      if (!title) return null;
      const carId = CARS.some((c) => c.id === o.carId) ? (o.carId as string) : 'dacia-duster';
      return {
        type: 'meta',
        title,
        summary: str(o.summary, 260),
        route: strList(o.route, 10, 40),
        carId,
        carWhy: str(o.carWhy, 160),
      };
    }
    case 'day': {
      const day = typeof o.day === 'number' ? Math.round(o.day) : 0;
      const title = str(o.title, 90);
      if (day < 1 || day > MAX_DAYS || !title) return null;
      const steps = Array.isArray(o.steps)
        ? o.steps
            .map((s) => {
              const r = (s ?? {}) as Record<string, unknown>;
              return { time: str(r.time, 8), title: str(r.title, 80), detail: str(r.detail, 140) };
            })
            .filter((s) => s.title)
            .slice(0, 6)
        : [];
      const link = typeof o.link === 'string' && GUIDES[o.link] ? o.link : null;
      return {
        type: 'day',
        day,
        kind: str(o.kind, 40),
        title,
        driveKm: num(o.driveKm, 900),
        driveHours: num(o.driveHours, 14),
        tags: strList(o.tags, 3, 30),
        steps,
        sleep: str(o.sleep, 140),
        eat: str(o.eat, 140),
        tips: strList(o.tips, 2, 220),
        gyg: str(o.gyg, 60),
        link,
      };
    }
    case 'end':
      return { type: 'end', budget: str(o.budget, 300), nextStep: str(o.nextStep, 200) };
    default:
      return null;
  }
}

/** Adds a line to a plan. Days are kept in order, one per day number. */
export function addLine(plan: TripPlan, line: TripLine): TripPlan {
  if (line.type === 'meta') return { ...plan, meta: line };
  if (line.type === 'end') return { ...plan, end: line };
  if (line.type === 'day') {
    const days = plan.days.filter((d) => d.day !== line.day).concat(line);
    days.sort((a, b) => a.day - b.day);
    return { ...plan, days };
  }
  return plan;
}

export const EMPTY_PLAN: TripPlan = { meta: null, days: [], end: null };
