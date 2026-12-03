// GetYourGuide partner helpers: picks the most relevant activity search
// for a page (city + topic), so each article shows matching tours.

export const GYG_PARTNER_ID = 'FMSVUZD';

/** Destination slug -> search term GetYourGuide understands. */
const CITY_QUERY: Record<string, string> = {
  marrakech: 'Marrakech',
  fes: 'Fes',
  chefchaouen: 'Chefchaouen',
  'sahara-merzouga': 'Merzouga',
  casablanca: 'Casablanca Hassan II Mosque',
  essaouira: 'Essaouira',
  tangier: 'Tangier',
  // Plain "Rabat" / "Casablanca" mostly returns trips leaving those cities
  // (Chefchaouen, Marrakech...). These terms keep results inside the city.
  rabat: 'Rabat city tour',
  agadir: 'Agadir',
  'ait-ben-haddou': 'Ait Benhaddou',
  ouarzazate: 'Ouarzazate',
  'atlas-imlil': 'Atlas Mountains',
  dakhla: 'Dakhla',
};

/** City names as they appear in titles (EN / FR / AR) -> destination slug. */
const CITY_PATTERNS: [RegExp, string][] = [
  [/marrak|مراكش/i, 'marrakech'],
  [/\bf[eè]s\b|fez\b|فاس/i, 'fes'],
  [/chefchaouen|chaouen|شفشاون/i, 'chefchaouen'],
  [/merzouga|sahara|désert|desert|الصحراء|مرزوكة/i, 'sahara-merzouga'],
  [/essaouira|الصويرة/i, 'essaouira'],
  [/tang(ier|er)|طنجة/i, 'tangier'],
  [/agadir|أكادير/i, 'agadir'],
  [/ait[- ]?ben[- ]?haddou|آيت بن حدو/i, 'ait-ben-haddou'],
  [/ouarzazate|ورزازات/i, 'ouarzazate'],
  [/imlil|toubkal|atlas|الأطلس/i, 'atlas-imlil'],
  [/dakhla|الداخلة/i, 'dakhla'],
  [/rabat|salé|الرباط/i, 'rabat'],
  [/casablanca|casa\b|الدار البيضاء/i, 'casablanca'],
];

/** Activity topics -> word appended to the city search. */
const TOPIC_PATTERNS: [RegExp, string][] = [
  [/hammam|حمام/i, 'hammam'],
  [/cooking|cuisine|cours de cuisine|طبخ/i, 'cooking class'],
  [/balloon|montgolfi|منطاد/i, 'hot air balloon'],
  [/quad|buggy|كواد/i, 'quad bike'],
  [/camel|chameau|dromadaire|جمل/i, 'camel ride'],
  [/surf|ركوب الأمواج/i, 'surf'],
  [/food tour|street food|gastronom/i, 'food tour'],
  [/hiking|trek|randonn/i, 'hiking'],
  [/hassan ii mosque|mosquée hassan|مسجد الحسن/i, 'Hassan II Mosque'],
  [/majorelle|ماجوريل/i, 'Majorelle Garden'],
  [/ouzoud|أوزود/i, 'Ouzoud waterfalls'],
  [/day trip|excursion|رحلة يوم/i, 'day trip'],
];

export function gygQuery(opts: {
  text?: string;
  destinations?: string[];
}): string {
  const text = opts.text ?? '';
  // Every city named in the text, with its position. A city right after
  // "to / à / vers / إلى" is the trip's destination and wins; otherwise
  // the first city named wins.
  const hits: { slug: string; at: number }[] = [];
  for (const [re, slug] of CITY_PATTERNS) {
    const m = re.exec(text);
    if (m) hits.push({ slug, at: m.index });
  }
  hits.sort((a, b) => a.at - b.at);
  const arrival = hits.find((h) => /(\bto\s|(^|\s)à\s|\bvers\s|إلى\s|[–—]\s?|[a-zé]-)$/i.test(text.slice(Math.max(0, h.at - 8), h.at)));
  // "Rabat Chefchaouen en voiture": a car-route title names the destination second.
  const isRoute = /by car|en voiture|بالسيارة/i.test(text);
  let city: string | undefined = (arrival ?? (isRoute && hits[1] ? hits[1] : hits[0]))?.slug;
  if (!city) city = opts.destinations?.find((d) => CITY_QUERY[d]);
  const cityTerm = city ? CITY_QUERY[city] : 'Morocco';
  const topic = TOPIC_PATTERNS.find(([re]) => re.test(text))?.[1];
  if (topic && topic.includes(cityTerm)) return topic;
  if (!topic) return cityTerm;
  const plain = city === 'rabat' ? 'Rabat' : city === 'casablanca' ? 'Casablanca' : cityTerm;
  return `${plain} ${topic}`;
}

export function gygLocale(locale: string): string {
  if (locale === 'fr') return 'fr-FR';
  // GetYourGuide has no Arabic interface; English is the closest fit.
  return 'en-US';
}

export function gygSearchUrl(query: string): string {
  return `https://www.getyourguide.com/s/?q=${encodeURIComponent(query)}&partner_id=${GYG_PARTNER_ID}`;
}
