import Link from 'next/link';
import { DESTINATIONS } from '@/lib/destinations';
import { dict } from '@/lib/dictionaries';
import type { Locale } from '@/lib/i18n';
import { destinationPath, homePath, plannerPath, rentACarPath } from '@/lib/paths';
import { blogPath } from '@/lib/blog';
import { DestinationCard } from '@/components/DestinationCard';
import { TrustSignals } from '@/components/TrustSignals';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import { WhatsAppCTA } from '@/components/WhatsAppCTA';
import { faqJsonLd, websiteJsonLd } from '@/lib/seo';
import { HERO_HOMEPAGE } from '@/lib/destination-media';
import { LocaleShell } from '@/components/LocaleShell';
import { pexelsSrcSet } from '@/lib/img';
import { GygActivities } from '@/components/GygActivities';

const HOME_FAQS: Record<Locale, { question: string; answer: string }[]> = {
  en: [
    {
      question: 'How does MoroccoForYou work?',
      answer:
        'Tell us your travel dates, interests, and pace via our AI planner or WhatsApp. We design a custom itinerary, book your hotels and private driver, and stay reachable in real time during your trip.',
    },
    {
      question: 'Can I rent a car at Rabat-Salé Airport (RBA)?',
      answer:
        'Yes. MoroccoForYou Cars hands over your car at the arrivals exit of Rabat-Salé Airport (RBA), from MAD 250 per day with unlimited mileage and free cancellation up to 48h before pickup. We also rent at Casablanca Airport (CMN).',
    },
    {
      question: 'Can I just rent a car without a full itinerary?',
      answer:
        'Yes. You can book only the car, at Rabat-Salé Airport or Casablanca Airport, directly on WhatsApp.',
    },
    {
      question: 'What languages do you speak?',
      answer: 'We support travelers in English, French, and Arabic — by WhatsApp, phone, and email.',
    },
    {
      question: 'Is Morocco safe to travel to?',
      answer:
        'Morocco is one of the safest countries in North Africa for tourism. We brief every traveler on local etiquette and stay on call throughout your trip.',
    },
  ],
  fr: [
    {
      question: 'Comment fonctionne MoroccoForYou ?',
      answer:
        'Dites-nous vos dates, vos envies et votre rythme via notre planificateur IA ou WhatsApp. Nous concevons un itinéraire sur mesure, réservons hôtels et chauffeur, et restons joignables pendant tout le voyage.',
    },
    {
      question: 'Puis-je louer une voiture à l’aéroport Rabat-Salé (RBA) ?',
      answer:
        'Oui. MoroccoForYou Cars vous remet la voiture à la sortie des arrivées de l’aéroport Rabat-Salé (RBA), dès 250 MAD par jour, kilométrage illimité et annulation gratuite jusqu’à 48 h avant. Nous louons aussi à l’aéroport de Casablanca (CMN).',
    },
    {
      question: 'Puis-je louer une voiture sans itinéraire complet ?',
      answer:
        'Oui. Vous pouvez réserver uniquement la voiture, à l’aéroport Rabat-Salé ou à Casablanca, directement sur WhatsApp.',
    },
    {
      question: 'Quelles langues parlez-vous ?',
      answer: 'Anglais, français et arabe — par WhatsApp, téléphone et e-mail.',
    },
    {
      question: 'Le Maroc est-il sûr pour voyager ?',
      answer:
        'Le Maroc est l’un des pays les plus sûrs d’Afrique du Nord pour le tourisme. Nous briefons chaque voyageur sur les usages locaux et restons joignables tout le séjour.',
    },
  ],
  ar: [
    {
      question: 'كيف يعمل MoroccoForYou؟',
      answer:
        'أخبرنا بتواريخ سفرك واهتماماتك وإيقاع رحلتك عبر مخططنا الذكي أو واتساب. نصمم لك برنامجًا مخصصًا، ونحجز الفنادق والسائق الخاص، ونبقى متاحين طوال الرحلة.',
    },
    {
      question: 'هل يمكنني استئجار سيارة في مطار الرباط-سلا (RBA)؟',
      answer:
        'نعم. تسلّمك MoroccoForYou Cars السيارة عند مخرج الوصول في مطار الرباط-سلا (RBA)، ابتداءً من 250 درهم في اليوم مع كيلومترات غير محدودة وإلغاء مجاني حتى 48 ساعة قبل الاستلام. نؤجر أيضًا في مطار الدار البيضاء (CMN).',
    },
    {
      question: 'هل يمكنني فقط استئجار سيارة بدون برنامج كامل؟',
      answer:
        'نعم. يمكنك حجز السيارة فقط، في مطار الرباط-سلا أو الدار البيضاء، مباشرة عبر واتساب.',
    },
    {
      question: 'ما اللغات التي تتحدثونها؟',
      answer: 'الإنجليزية والفرنسية والعربية — عبر واتساب والهاتف والبريد الإلكتروني.',
    },
    {
      question: 'هل المغرب آمن للسفر؟',
      answer:
        'المغرب من أكثر دول شمال أفريقيا أمانًا للسياحة. نقدّم لكل مسافر إحاطة بالعادات المحلية ونبقى متاحين طوال الرحلة.',
    },
  ],
};

type RabatBlock = {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  guides: { slug: string; title: string }[];
};

const RABAT_BLOCK: Record<Locale, RabatBlock> = {
  en: {
    eyebrow: 'Rabat-Salé Airport (RBA)',
    title: 'Landing at Rabat-Salé?',
    body: 'Your car can wait for you at the arrivals exit. From RBA you reach central Rabat in about 20-25 minutes, and the A1 and A2 motorways to Tangier, Fes and Casablanca start right next to the airport.',
    cta: 'Car rental at Rabat airport',
    guides: [
      { slug: 'how-to-get-from-rabat-airport-to-city-centre', title: 'Rabat airport to the city centre' },
      { slug: 'rabat-airport-car-rental-hidden-fees-avoid', title: 'Rabat airport car rental: hidden fees' },
      { slug: 'rabat-to-fes-by-car', title: 'Rabat to Fes by car' },
      { slug: 'rabat-to-tangier-by-car', title: 'Rabat to Tangier by car' },
      { slug: 'rabat-to-chefchaouen-by-car', title: 'Rabat to Chefchaouen by car' },
    ],
  },
  fr: {
    eyebrow: 'Aéroport Rabat-Salé (RBA)',
    title: 'Vous atterrissez à Rabat-Salé ?',
    body: 'Votre voiture peut vous attendre à la sortie des arrivées. Depuis RBA, le centre de Rabat est à environ 20-25 minutes, et les autoroutes A1 et A2 vers Tanger, Fès et Casablanca commencent juste à côté de l’aéroport.',
    cta: 'Location voiture aéroport Rabat',
    guides: [
      { slug: 'aeroport-rabat-sale-centre-ville-taxi-bus-tram', title: 'Aéroport de Rabat – centre-ville' },
      { slug: 'location-voiture-aeroport-rabat-sale-frais-caches', title: 'Location à l’aéroport de Rabat : frais cachés' },
      { slug: 'rabat-fes-en-voiture', title: 'Rabat Fès en voiture' },
      { slug: 'rabat-tanger-en-voiture', title: 'Rabat Tanger en voiture' },
      { slug: 'rabat-chefchaouen-en-voiture', title: 'Rabat Chefchaouen en voiture' },
    ],
  },
  ar: {
    eyebrow: 'مطار الرباط-سلا (RBA)',
    title: 'ستصل إلى مطار الرباط-سلا؟',
    body: 'يمكن أن تنتظرك سيارتك عند مخرج الوصول. من مطار RBA تصل إلى وسط الرباط في حوالي 20-25 دقيقة، والطريقان السياران A1 وA2 نحو طنجة وفاس والدار البيضاء يبدآن قرب المطار.',
    cta: 'تأجير السيارات في مطار الرباط',
    guides: [
      { slug: 'min-matar-al-ribat-sala-ila-wasat-al-madina', title: 'من مطار الرباط إلى وسط المدينة' },
      { slug: 'istijar-sayyara-matar-ribat-sala-rusum-khafiya', title: 'تأجير السيارات في مطار الرباط: الرسوم المخفية' },
      { slug: 'min-al-ribat-ila-fas-bis-sayyara', title: 'من الرباط إلى فاس بالسيارة' },
      { slug: 'min-al-ribat-ila-tanja-bis-sayyara', title: 'من الرباط إلى طنجة بالسيارة' },
      { slug: 'min-al-ribat-ila-shafshawan-bis-sayyara', title: 'من الرباط إلى شفشاون بالسيارة' },
    ],
  },
};

export function HomeView({ locale }: { locale: Locale }) {
  const t = dict(locale);
  const faqs = HOME_FAQS[locale];
  const rabat = RABAT_BLOCK[locale];

  return (
    <LocaleShell locale={locale}>
      <JsonLd data={faqJsonLd(faqs, locale)} id="ld-faq-home" />
      <JsonLd data={websiteJsonLd()} id="ld-website" />

      <section className="relative overflow-hidden bg-gradient-to-br from-brand-sand/40 via-brand-cream to-brand-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-terracotta">
              {t.hero.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-brand-night md:text-5xl">
              {t.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-brand-night/80">{t.hero.subtitle}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={plannerPath(locale)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-terracotta to-brand-oasis px-6 py-3 text-sm font-semibold text-white shadow-sm hover:from-brand-night hover:to-brand-night"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4 shrink-0"><path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2zm7 11l.95 2.55L22.5 16.5l-2.55.95L19 20l-.95-2.55-2.55-.95 2.55-.95L19 13zM5 14l.7 1.8 1.8.7-1.8.7L5 19l-.7-1.8-1.8-.7 1.8-.7L5 14z" /></svg>
                {t.nav.planWithAi}
              </Link>
              <Link
                href={rentACarPath(locale)}
                className="inline-flex items-center justify-center rounded-full border border-brand-night/20 bg-white px-6 py-3 text-sm font-semibold text-brand-night hover:border-brand-terracotta"
              >
                {t.hero.ctaRent}
              </Link>
              <WhatsAppCTA
                message="Hi MoroccoForYou! I’d like help planning a Morocco trip."
                label={t.hero.ctaWhatsapp}
                variant="outline"
              />
            </div>
            <p className="mt-4 text-xs text-brand-night/60">{t.hero.proof}</p>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl bg-brand-sand shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HERO_HOMEPAGE}
                srcSet={pexelsSrcSet(HERO_HOMEPAGE, [600, 900, 1200])}
                sizes="(min-width: 768px) 50vw, 100vw"
                alt="Atlas mountains and a kasbah at sunset — Morocco"
                width={1200}
                height={1500}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-4 shadow-lg md:block">
              <p className="text-xs uppercase tracking-wider text-brand-night/60">
                {t.hero.featuredEyebrow}
              </p>
              <p className="font-display text-lg font-semibold text-brand-night">
                {t.hero.featuredTitle}
              </p>
              <p className="text-sm text-brand-terracotta">{t.hero.featuredPrice}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16" aria-labelledby="rabat-airport-heading">
        <div className="grid gap-8 rounded-3xl border border-brand-terracotta/20 bg-white p-6 shadow-sm md:grid-cols-[1.1fr_1fr] md:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-terracotta">
              {rabat.eyebrow}
            </p>
            <h2
              id="rabat-airport-heading"
              className="mt-2 font-display text-3xl font-bold text-brand-night md:text-4xl"
            >
              {rabat.title}
            </h2>
            <p className="mt-3 text-brand-night/80">{rabat.body}</p>
            <Link
              href={rentACarPath(locale)}
              className="mt-5 inline-flex items-center justify-center rounded-full bg-brand-terracotta px-6 py-3 text-sm font-semibold text-white hover:bg-brand-night"
            >
              {rabat.cta}
            </Link>
          </div>
          <ul className="grid content-center gap-2">
            {rabat.guides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={blogPath(locale, g.slug)}
                  className="flex items-center justify-between gap-3 rounded-xl border border-brand-night/10 px-4 py-3 text-sm font-medium text-brand-night hover:border-brand-terracotta"
                >
                  <span>{g.title}</span>
                  <span aria-hidden className="text-brand-terracotta">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-brand-night md:text-4xl">
              {t.topDestinations.title}
            </h2>
            <p className="mt-2 text-brand-night/70">{t.topDestinations.subtitle}</p>
          </div>
          <Link
            href={destinationPath(locale, 'marrakech')}
            className="hidden whitespace-nowrap text-sm font-semibold text-brand-oasis hover:underline md:inline"
          >
            {t.topDestinations.seeAll}
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((d) => (
            <DestinationCard key={d.slug} destination={d} locale={locale} />
          ))}
        </div>
      </section>

      <section className="bg-white/60 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-3xl font-bold text-brand-night">
            {t.why.title}
          </h2>
          <p className="mt-2 text-center text-brand-night/70">{t.why.subtitle}</p>
          <div className="mt-8">
            <TrustSignals locale={locale} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <FAQ faqs={faqs} locale={locale} />
      </section>

      <GygActivities locale={locale} query="Morocco" />

      <section className="mx-auto mb-16 max-w-4xl rounded-3xl bg-brand-night px-6 py-12 text-center text-brand-cream md:px-12">
        <h2 className="font-display text-3xl font-bold">{t.bottomCta.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-brand-cream/80">{t.bottomCta.subtitle}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <WhatsAppCTA
            message="Hi MoroccoForYou! I’d like help planning a Morocco trip."
            label={t.bottomCta.start}
          />
          <Link
            href={homePath(locale)}
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            {t.bottomCta.browse}
          </Link>
        </div>
      </section>
    </LocaleShell>
  );
}
