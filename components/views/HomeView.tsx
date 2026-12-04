import Link from 'next/link';
import { DESTINATIONS } from '@/lib/destinations';
import { dict } from '@/lib/dictionaries';
import type { Locale } from '@/lib/i18n';
import { casablancaRentACarPath, destinationPath, homePath, plannerPath, rentACarPath } from '@/lib/paths';
import { blogPath } from '@/lib/blog';
import { DestinationCard } from '@/components/DestinationCard';
import { TrustSignals } from '@/components/TrustSignals';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import { WhatsAppCTA } from '@/components/WhatsAppCTA';
import { whatsappLink } from '@/lib/whatsapp';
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
            <div className="mt-8 flex w-full max-w-xl flex-col gap-3">
              <Link
                href={plannerPath(locale)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-terracotta to-brand-oasis px-6 py-4 text-base font-semibold text-white shadow-md transition hover:from-brand-night hover:to-brand-night"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5 shrink-0"><path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2zm7 11l.95 2.55L22.5 16.5l-2.55.95L19 20l-.95-2.55-2.55-.95 2.55-.95L19 13zM5 14l.7 1.8 1.8.7-1.8.7L5 19l-.7-1.8-1.8-.7 1.8-.7L5 14z" /></svg>
                {t.nav.planWithAi}
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href={rentACarPath(locale)}
                  className="group flex items-center gap-3 rounded-2xl border border-brand-night/10 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-terracotta/60 hover:shadow-md sm:p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-cream text-brand-terracotta">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5"><path d="M5 16V11l2-5h10l2 5v5H5z" /><path d="M7.5 16v2M16.5 16v2M5 11h14" /></svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-night/55">{t.nav.rentACar}</span>
                    <span className="block text-sm font-bold leading-snug text-brand-night">{t.nav.rentRabat}</span>
                  </span>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="ms-auto hidden h-4 w-4 shrink-0 text-brand-night/40 transition group-hover:translate-x-0.5 group-hover:text-brand-terracotta sm:block rtl:rotate-180"><path d="M9 6l6 6-6 6" /></svg>
                </Link>
                <Link
                  href={casablancaRentACarPath(locale)}
                  className="group flex items-center gap-3 rounded-2xl border border-brand-night/10 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-terracotta/60 hover:shadow-md sm:p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-cream text-brand-terracotta">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5"><path d="M5 16V11l2-5h10l2 5v5H5z" /><path d="M7.5 16v2M16.5 16v2M5 11h14" /></svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-night/55">{t.nav.rentACar}</span>
                    <span className="block text-sm font-bold leading-snug text-brand-night">{t.nav.rentCasablanca}</span>
                  </span>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="ms-auto hidden h-4 w-4 shrink-0 text-brand-night/40 transition group-hover:translate-x-0.5 group-hover:text-brand-terracotta sm:block rtl:rotate-180"><path d="M9 6l6 6-6 6" /></svg>
                </Link>
              </div>
              <a
                href={whatsappLink('Hi MoroccoForYou! I’d like help planning a Morocco trip.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#25D366] bg-white/70 px-6 py-3 text-sm font-semibold text-[#128C4B] transition hover:bg-[#25D366]/10"
              >
                <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M19.05 4.91A10 10 0 0 0 4.06 18.4L3 22l3.71-1.04A10 10 0 1 0 19.05 4.91Zm-7.04 15.16a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-2.2.62.59-2.14-.2-.32a8.2 8.2 0 1 1 6.29 3.16Zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.23-.08-.4-.13-.56.12-.16.25-.65.8-.8.97-.15.16-.3.18-.55.06-.25-.12-1.06-.39-2.02-1.24-.75-.66-1.25-1.48-1.4-1.74-.15-.25-.02-.39.11-.51.11-.12.25-.3.37-.45.13-.15.16-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42l-.47-.01a.9.9 0 0 0-.65.3 2.7 2.7 0 0 0-.84 2.02c0 1.19.87 2.34.99 2.5.12.16 1.7 2.6 4.13 3.65.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.47-.28Z" /></svg>
                {t.hero.ctaWhatsapp}
              </a>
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
