import Link from 'next/link';
import { CARS } from '@/lib/cars';
import { dict } from '@/lib/dictionaries';
import { localizedUrl, SITE_URL, type Locale } from '@/lib/i18n';
import { destinationPath, homePath, rentACarPath } from '@/lib/paths';
import { CarCard } from '@/components/CarCard';
import { DatePicker } from '@/components/DatePicker';
import { TrustSignals } from '@/components/TrustSignals';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import { WhatsAppCTA } from '@/components/WhatsAppCTA';
import { LocaleShell } from '@/components/LocaleShell';
import { breadcrumbJsonLd, faqJsonLd, localBusinessJsonLd, LOCAL_BUSINESS_ID } from '@/lib/seo';
import { GygActivities } from '@/components/GygActivities';
import { gygQuery } from '@/lib/gyg';

const PATH = '/rent-a-car/casablanca-airport/';

const FAQS: Record<Locale, { question: string; answer: string }[]> = {
  en: [
    {
      question: 'Where do I pick up the car at Casablanca Airport?',
      answer: 'Our driver meets you in the arrivals hall of Casablanca Mohammed V Airport (CMN) with a MoroccoForYou Cars sign. Pickup is included free of charge 24/7.',
    },
    {
      question: 'What documents do I need to rent a car in Morocco?',
      answer: 'A valid driving licence held for at least 1 year, your passport or national ID, and a credit or debit card for the deposit. International driving permits are accepted but not required for most nationalities.',
    },
    {
      question: 'Is the mileage unlimited?',
      answer: 'Yes — all our rentals include unlimited mileage within Morocco.',
    },
    {
      question: 'Can I drop the car off in another city?',
      answer: 'Yes. One-way rentals are available to Marrakech, Fes, Agadir, Tangier, and other major cities. Additional fees may apply depending on the route.',
    },
    {
      question: 'Is the price in MAD or EUR?',
      answer: 'Prices on this page are shown in Moroccan Dirhams (MAD) with an indicative EUR equivalent. You can pay in either at pickup.',
    },
    {
      question: 'How much does it cost to rent a car at Casablanca Airport?',
      answer: 'Economy cars start from MAD 250/day (23EUR). Compact cars from MAD 250/day. SUV Dacia Duster from MAD 350/day (32EUR). All prices include unlimited mileage and basic insurance.',
    },
    {
      question: 'Can I rent a car at CMN without a credit card?',
      answer: 'Most agencies require a credit card for the deposit. MoroccoForYou Cars accepts debit cards on prior arrangement. Contact us on WhatsApp to discuss options.',
    },
    {
      question: 'Is it safe to drive in Morocco?',
      answer: 'Yes — Morocco has good paved roads between all major cities. The Casablanca-Marrakech motorway (A7) is fully dual carriageway. Drive on the right, speed limit 120 km/h on motorways.',
    },
  ],
  fr: [
    {
      question: "Où récupère-t-on la voiture à l'aéroport de Casablanca ?",
      answer: "Notre chauffeur vous accueille dans le hall des arrivées de l'aéroport Mohammed V (CMN) avec un panneau MoroccoForYou Cars. Accueil inclus 24/7.",
    },
    {
      question: 'Quels documents pour louer une voiture au Maroc ?',
      answer: "Un permis de conduire valide depuis au moins 1 an, passeport ou carte d'identité, et une carte bancaire pour la caution. Le permis international est accepté mais pas obligatoire pour la plupart des nationalités.",
    },
    {
      question: 'Le kilométrage est-il illimité ?',
      answer: 'Oui — toutes nos locations incluent le kilométrage illimité au Maroc.',
    },
    {
      question: 'Puis-je rendre la voiture dans une autre ville ?',
      answer: "Oui. Les locations aller simple sont possibles vers Rabat, Marrakech, Fès, Agadir, Tanger et d'autres grandes villes. Des frais peuvent s'appliquer.",
    },
    {
      question: 'Le prix est-il en MAD ou en EUR ?',
      answer: 'Les prix sont affichés en dirhams marocains (MAD) avec un équivalent indicatif en EUR. Paiement en MAD ou en EUR au retrait.',
    },
    {
      question: "Combien coûte la location d'une voiture à l'aéroport de Casablanca ?",
      answer: 'Les citadines démarrent à 250 MAD/jour (environ 23 €). SUV Dacia Duster à partir de 350 MAD/jour (environ 32 €). Kilométrage illimité et assurance de base inclus.',
    },
    {
      question: 'Puis-je louer sans carte de crédit ?',
      answer: 'La plupart des agences exigent une carte de crédit pour la caution. MoroccoForYou Cars accepte les cartes de débit sur arrangement préalable. Contactez-nous sur WhatsApp.',
    },
    {
      question: 'Est-il sûr de conduire au Maroc ?',
      answer: "Oui — le Maroc dispose de bonnes routes goudronnées entre toutes les grandes villes. L'autoroute Casablanca-Marrakech (A7) est en 2x2 voies. On roule à droite, limite 120 km/h sur autoroute.",
    },
  ],
  ar: [
    {
      question: 'أين أستلم السيارة في مطار الدار البيضاء؟',
      answer: 'يستقبلكم سائقنا في صالة الوصول بمطار محمد الخامس (CMN) حاملًا لافتة MoroccoForYou Cars. الاستقبال مجاني على مدار الساعة.',
    },
    {
      question: 'ما الوثائق المطلوبة لتأجير سيارة في المغرب؟',
      answer: 'رخصة سياقة سارية منذ سنة على الأقل، وجواز السفر أو البطاقة الوطنية، وبطاقة بنكية للضمان.',
    },
    {
      question: 'هل الكيلومترات غير محدودة؟',
      answer: 'نعم — جميع إيجاراتنا تشمل كيلومترات غير محدودة داخل المغرب.',
    },
    {
      question: 'هل يمكنني تسليم السيارة في مدينة أخرى؟',
      answer: 'نعم. الإيجار في اتجاه واحد متاح إلى الرباط ومراكش وفاس وأكادير وطنجة ومدن كبرى أخرى.',
    },
    {
      question: 'هل السعر بالدرهم أم باليورو؟',
      answer: 'الأسعار المعروضة بالدرهم المغربي (MAD) مع ما يعادلها باليورو. الدفع ممكن بالدرهم أو اليورو عند الاستلام.',
    },
    {
      question: 'كم يكلف استئجار سيارة في مطار الدار البيضاء؟',
      answer: 'السيارات الاقتصادية من 250 درهم/يوم (حوالي 23€). داسيا داستر SUV من 350 درهم/يوم (حوالي 32€).',
    },
    {
      question: 'هل يمكن الاستئجار بدون بطاقة ائتمان؟',
      answer: 'معظم الوكالات تشترط بطاقة ائتمان للضمان. MoroccoForYou Cars تقبل بطاقات الخصم بترتيب مسبق.',
    },
    {
      question: 'هل القيادة في المغرب آمنة؟',
      answer: 'نعم — المغرب يملك طرقًا معبدة جيدة بين جميع المدن الكبرى. القيادة على اليمين، والسرعة القصوى 120 كم/س على الطرق السيارة.',
    },
  ],
};

type CasaCopy = {
  fromPrice: string;
  bookTitle: string;
  bookSub: string;
  bookCta: string;
  bookMessage: string;
  infoTitle: string;
  info: string[];
  stats: [string, string][];
  findTitle: string;
  pickupLabel: string;
  pickupName: string;
  pickupAddress: string;
  phoneLabel: string;
  hoursLabel: string;
  hours: string;
  hoursSub: string;
  areaLabel: string;
  area: string;
  rabatTitle: string;
  rabatBody: string;
  rabatCta: string;
  helpMessage: string;
};

const CASA_COPY: Record<Locale, CasaCopy> = {
  en: {
    fromPrice: 'From MAD 250',
    bookTitle: 'Ready to book your car at CMN?',
    bookSub: 'Reply within 1 hour · Free airport meet and greet · From MAD 250/day',
    bookCta: 'Book on WhatsApp',
    bookMessage: "Hi MoroccoForYou Cars! I'd like to book a car at Casablanca Airport (CMN).",
    infoTitle: 'Car Rental at Casablanca Airport (CMN) — Everything You Need to Know',
    info: [
      "MoroccoForYou Cars offers meet-and-greet car rental at Casablanca Mohammed V Airport (CMN), Morocco's largest international airport. Your driver waits in arrivals with a name board, so you walk straight to your car without queuing at a counter.",
      'Economy cars start from <strong>MAD 250/day (about €23)</strong> with unlimited mileage and basic insurance included. Need a 4x4 for the Atlas Mountains or the Sahara? Our Dacia Duster starts from <strong>MAD 350/day (about €32)</strong>.',
      'One-way rentals are available from Casablanca Airport (CMN) to Rabat, Marrakech, Fes, Agadir and Tangier. A drop-off fee may apply depending on the route. The Casablanca-Marrakech motorway (A7) is about 240 km, roughly 2 h 30 of driving.',
      'All rentals include unlimited mileage within Morocco, airport meet-and-greet at CMN, roadside assistance and basic third-party insurance. Book on WhatsApp for a quick confirmation.',
    ],
    stats: [
      ['MAD 250', 'Economy from about €23/day'],
      ['24/7', 'Airport meet and greet'],
      ['∞', 'Unlimited mileage'],
    ],
    findTitle: 'Find Us at Casablanca Airport (CMN)',
    pickupLabel: 'Pickup location',
    pickupName: 'Casablanca Airport (CMN)',
    pickupAddress: 'Mohammed V International Airport, Casablanca, Morocco',
    phoneLabel: 'Phone / WhatsApp',
    hoursLabel: 'Opening hours',
    hours: 'Open 24/7',
    hoursSub: 'Airport pickups available any time',
    areaLabel: 'Service area',
    area: 'Casablanca · Rabat · Marrakech · Fes · Tangier · Agadir',
    rabatTitle: 'Flying into Rabat instead?',
    rabatBody: 'Rabat-Salé Airport (RBA) is our main location, with the same fleet and prices and the car handed over at arrivals.',
    rabatCta: 'Car rental at Rabat-Salé Airport (RBA)',
    helpMessage: "Hi MoroccoForYou Cars! I'd like a recommendation for a rental at Casablanca Airport.",
  },
  fr: {
    fromPrice: 'Dès 250 MAD',
    bookTitle: 'Prêt à réserver votre voiture à CMN ?',
    bookSub: 'Réponse en moins d’1 h · Accueil gratuit à l’aéroport · Dès 250 MAD/jour',
    bookCta: 'Réserver sur WhatsApp',
    bookMessage: 'Bonjour MoroccoForYou Cars ! Je souhaite réserver une voiture à l’aéroport de Casablanca (CMN).',
    infoTitle: 'Location de voiture à l’aéroport de Casablanca (CMN) — l’essentiel',
    info: [
      'MoroccoForYou Cars propose la location avec accueil personnalisé à l’aéroport Mohammed V de Casablanca (CMN), le plus grand aéroport international du Maroc. Votre chauffeur vous attend aux arrivées avec une pancarte à votre nom : pas de file au comptoir.',
      'Les citadines démarrent à <strong>250 MAD/jour (environ 23 €)</strong>, kilométrage illimité et assurance de base inclus. Besoin d’un 4x4 pour l’Atlas ou le Sahara ? Le Dacia Duster démarre à <strong>350 MAD/jour (environ 32 €)</strong>.',
      'La location aller simple est possible depuis l’aéroport de Casablanca (CMN) vers Rabat, Marrakech, Fès, Agadir et Tanger. Des frais de retour peuvent s’appliquer selon le trajet. L’autoroute Casablanca-Marrakech (A7) fait environ 240 km, soit environ 2 h 30 de route.',
      'Toutes les locations incluent le kilométrage illimité au Maroc, l’accueil à l’aéroport CMN, l’assistance routière et l’assurance responsabilité civile de base. Réservez sur WhatsApp pour une confirmation rapide.',
    ],
    stats: [
      ['250 MAD', 'Citadine dès environ 23 €/jour'],
      ['24/7', 'Accueil à l’aéroport'],
      ['∞', 'Kilométrage illimité'],
    ],
    findTitle: 'Nous trouver à l’aéroport de Casablanca (CMN)',
    pickupLabel: 'Lieu de prise en charge',
    pickupName: 'Aéroport de Casablanca (CMN)',
    pickupAddress: 'Aéroport international Mohammed V, Casablanca, Maroc',
    phoneLabel: 'Téléphone / WhatsApp',
    hoursLabel: 'Horaires',
    hours: 'Ouvert 24/7',
    hoursSub: 'Prise en charge à l’aéroport à toute heure',
    areaLabel: 'Zone de service',
    area: 'Casablanca · Rabat · Marrakech · Fès · Tanger · Agadir',
    rabatTitle: 'Vous arrivez plutôt à Rabat ?',
    rabatBody: 'L’aéroport Rabat-Salé (RBA) est notre agence principale : même flotte, mêmes prix, voiture remise aux arrivées.',
    rabatCta: 'Location voiture aéroport Rabat-Salé (RBA)',
    helpMessage: 'Bonjour MoroccoForYou Cars ! J’aimerais un conseil pour une location à l’aéroport de Casablanca.',
  },
  ar: {
    fromPrice: 'ابتداءً من 250 درهم',
    bookTitle: 'جاهز لحجز سيارتك في مطار CMN؟',
    bookSub: 'رد خلال أقل من ساعة · استقبال مجاني في المطار · ابتداءً من 250 درهم/يوم',
    bookCta: 'احجز عبر واتساب',
    bookMessage: 'مرحبًا MoroccoForYou Cars! أريد حجز سيارة في مطار الدار البيضاء (CMN).',
    infoTitle: 'تأجير السيارات في مطار الدار البيضاء (CMN) — كل ما تحتاج معرفته',
    info: [
      'تقدم MoroccoForYou Cars تأجير السيارات مع الاستقبال في مطار محمد الخامس بالدار البيضاء (CMN)، أكبر مطار دولي في المغرب. ينتظرك سائقنا في صالة الوصول بلافتة تحمل اسمك، فتصل إلى سيارتك دون انتظار عند الشباك.',
      'تبدأ السيارات الاقتصادية من <strong>250 درهم في اليوم (حوالي 23€)</strong> مع كيلومترات غير محدودة وتأمين أساسي. تحتاج 4x4 للأطلس أو الصحراء؟ داسيا داستر ابتداءً من <strong>350 درهم في اليوم (حوالي 32€)</strong>.',
      'الإيجار في اتجاه واحد متاح من مطار الدار البيضاء (CMN) إلى الرباط ومراكش وفاس وأكادير وطنجة، وقد تُطبَّق رسوم إرجاع حسب المسار. الطريق السيار الدار البيضاء-مراكش (A7) حوالي 240 كم، أي ساعتين ونصف تقريبًا.',
      'كل الإيجارات تشمل كيلومترات غير محدودة داخل المغرب، والاستقبال في مطار CMN، والمساعدة على الطريق، والتأمين الأساسي. احجز عبر واتساب لتأكيد سريع.',
    ],
    stats: [
      ['250 درهم', 'السيارة الاقتصادية من حوالي 23€/يوم'],
      ['24/7', 'استقبال في المطار'],
      ['∞', 'كيلومترات غير محدودة'],
    ],
    findTitle: 'موقعنا في مطار الدار البيضاء (CMN)',
    pickupLabel: 'مكان الاستلام',
    pickupName: 'مطار الدار البيضاء (CMN)',
    pickupAddress: 'مطار محمد الخامس الدولي، الدار البيضاء، المغرب',
    phoneLabel: 'الهاتف / واتساب',
    hoursLabel: 'أوقات العمل',
    hours: 'مفتوح 24/7',
    hoursSub: 'الاستلام في المطار في أي وقت',
    areaLabel: 'منطقة الخدمة',
    area: 'الدار البيضاء · الرباط · مراكش · فاس · طنجة · أكادير',
    rabatTitle: 'ستصل إلى الرباط بدلًا من ذلك؟',
    rabatBody: 'مطار الرباط-سلا (RBA) هو موقعنا الرئيسي، بنفس الأسطول والأسعار، والسيارة تُسلَّم عند الوصول.',
    rabatCta: 'تأجير السيارات في مطار الرباط-سلا (RBA)',
    helpMessage: 'مرحبًا MoroccoForYou Cars! أريد نصيحة لاستئجار سيارة في مطار الدار البيضاء.',
  },
};

// AutoRental references the canonical LocalBusiness by @id so search engines
// merge them into a single business entity instead of treating them as two.
const CAR_RENTAL_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'AutoRental',
  name: 'MoroccoForYou Cars — Casablanca Airport',
  url: `${SITE_URL}${PATH}`,
  areaServed: { '@type': 'Country', name: 'Morocco' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Aéroport Mohammed V',
    addressLocality: 'Casablanca',
    addressCountry: 'MA',
  },
  telephone: '+212634276534',
  priceRange: 'MAD 250 - MAD 1100 / day',
  parentOrganization: { '@type': 'Organization', name: 'MoroccoForYou' },
  isPartOf: { '@id': LOCAL_BUSINESS_ID },
};

export function RentACarView({ locale }: { locale: Locale }) {
  const t = dict(locale).rentACar;
  const tCommon = dict(locale);
  const c = CASA_COPY[locale];
  return (
    <LocaleShell locale={locale}>
      <JsonLd id="ld-autorental" data={CAR_RENTAL_JSONLD} />
      <JsonLd id="ld-localbusiness" data={localBusinessJsonLd()} />
      <JsonLd id="ld-faq-cars" data={faqJsonLd(FAQS[locale], locale)} />
      <JsonLd
        id="ld-breadcrumb-cars"
        data={breadcrumbJsonLd([
          { name: tCommon.notFound.home, url: localizedUrl(locale, '/') },
          { name: tCommon.nav.rentACar, url: localizedUrl(locale, PATH) },
          { name: t.locationName, url: localizedUrl(locale, PATH) },
        ])}
      />

      <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-4 pt-6 text-sm text-brand-night/60">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={homePath(locale)} className="hover:underline">
              {tCommon.notFound.home}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>{tCommon.nav.rentACar}</li>
          <li aria-hidden>/</li>
          <li className="font-medium text-brand-night">{t.locationName}</li>
        </ol>
      </nav>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-terracotta">
              {t.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold leading-tight text-brand-night md:text-5xl">
              {t.title}
            </h1>
            <p className="mt-4 text-lg text-brand-night/80">{t.subtitle}</p>
            <ul className="mt-5 grid gap-2 text-sm text-brand-night/90 sm:grid-cols-2">
              {t.features.map((f) => (
                <li key={f}>✓ {f}</li>
              ))}
            </ul>
          </div>
          <div className="self-start">
            <DatePicker locale={locale} />
            <p className="mt-3 text-xs text-brand-night/60">{t.note}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <TrustSignals
          locale={locale}
          signals={[
            { icon: '🚗', label: c.fromPrice, sub: `≈ €23 ${t.perDay}` },
            { icon: '🛬', label: t.features[0], sub: 'CMN 24/7' },
            { icon: '∞', label: t.features[1], sub: '' },
            { icon: '↩️', label: t.features[2], sub: '' },
          ]}
        />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-brand-night">{t.fleetTitle}</h2>
            <p className="mt-1 text-brand-night/70">{t.fleetSubtitle}</p>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CARS.map((car) => (
            <CarCard key={car.id} car={car} locale={locale} location="Casablanca Airport (CMN)" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-8">
        <div className="rounded-2xl bg-brand-terracotta/10 border border-brand-terracotta/20 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-bold text-brand-night text-lg">{c.bookTitle}</p>
            <p className="text-brand-night/70 text-sm mt-1">{c.bookSub}</p>
          </div>
          <WhatsAppCTA message={c.bookMessage} label={c.bookCta} />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10">
        <h2 className="font-display text-2xl font-bold text-brand-night mb-6">{c.infoTitle}</h2>
        <div className="space-y-4 text-brand-night/80 leading-relaxed">
          {c.info.map((p, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {c.stats.map(([big, small]) => (
            <div key={small} className="rounded-xl border border-brand-night/10 bg-white p-4 text-center">
              <p className="text-2xl font-bold text-brand-terracotta">{big}</p>
              <p className="text-sm text-brand-night/70 mt-1">{small}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10">
        <h2 className="font-display text-2xl font-bold text-brand-night mb-6">
          {c.findTitle}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl overflow-hidden border border-brand-night/10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13623.94930705058!2d-7.567062446346052!3d33.376427683483136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda63b8bc866083b%3A0xde7a9657dc6b95f1!2sMoroccoForYou!5e0!3m2!1sen!2sma!4v1780943917092!5m2!1sen!2sma"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="MoroccoForYou Cars — Casablanca Airport CMN"
            />
          </div>
          <div className="flex flex-col justify-center gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-terracotta mb-1">
                {c.pickupLabel}
              </p>
              <p className="font-semibold text-brand-night">{c.pickupName}</p>
              <p className="text-sm text-brand-night/70">{c.pickupAddress}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-terracotta mb-1">
                {c.phoneLabel}
              </p>
              <a 
                href="tel:+212634276534"
                dir="ltr"
                className="font-semibold text-brand-night hover:text-brand-terracotta"
              >
                +212 634 276 534
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-terracotta mb-1">
                {c.hoursLabel}
              </p>
              <p className="font-semibold text-brand-night">{c.hours}</p>
              <p className="text-sm text-brand-night/70">{c.hoursSub}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-terracotta mb-1">
                {c.areaLabel}
              </p>
              <p className="text-sm text-brand-night/70">{c.area}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <FAQ faqs={FAQS[locale]} locale={locale} title={t.faqTitle} />
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-10">
        <div className="rounded-2xl border border-brand-terracotta/20 bg-white p-6">
          <p className="font-semibold text-brand-night">{c.rabatTitle}</p>
          <p className="mt-1 text-sm text-brand-night/70">{c.rabatBody}</p>
          <Link
            href={rentACarPath(locale)}
            className="mt-3 inline-block text-sm font-semibold text-brand-oasis hover:underline"
          >
            {c.rabatCta} →
          </Link>
        </div>
      </section>

      <GygActivities locale={locale} query={gygQuery({ destinations: ['casablanca'] })} />

      <section className="mx-auto mb-16 max-w-4xl rounded-3xl bg-brand-night px-6 py-12 text-center text-brand-cream md:px-12">
        <h2 className="font-display text-3xl font-bold">{t.needHelpTitle}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-brand-cream/80">{t.needHelpSubtitle}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <WhatsAppCTA
            message={c.helpMessage}
            label={t.needHelpCta}
          />
          <Link
            href={destinationPath(locale, 'marrakech')}
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            {t.seeDestinations}
          </Link>
        </div>
      </section>
    </LocaleShell>
  );
}