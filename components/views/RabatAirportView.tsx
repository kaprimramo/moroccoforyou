import Link from 'next/link';
import { CARS } from '@/lib/cars';
import { dict } from '@/lib/dictionaries';
import { localizedUrl, SITE_URL, type Locale } from '@/lib/i18n';
import { casablancaRentACarPath, homePath, plannerPath } from '@/lib/paths';
import { blogPath } from '@/lib/blog';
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

export const RABAT_AIRPORT_PATH = '/rent-a-car/rabat-airport/';

/** Rabat-Salé Airport (RBA) terminal, approximate. */
export const RBA_GEO = { lat: 34.0515, lng: -6.7515 };

const MIN_PRICE = Math.min(...CARS.map((c) => c.pricePerDayMAD));
const MIN_PRICE_EUR = Math.min(...CARS.map((c) => c.pricePerDayEUR));

type Guide = { slug: string; title: string; blurb: string };

type Copy = {
  locationName: string;
  breadcrumbRent: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  features: string[];
  note: string;
  priceSignal: string;
  pickupSignal: string;
  pickupSignalSub: string;
  fleetTitle: string;
  fleetSubtitle: string;
  bookTitle: string;
  bookSub: string;
  bookCta: string;
  bookMessage: string;
  answerTitle: string;
  answer: string[];
  tableCaption: string;
  tableHeaders: [string, string, string];
  tableRows: [string, string, string][];
  tableNote: string;
  whyTitle: string;
  why: { title: string; body: string }[];
  guidesTitle: string;
  guidesSubtitle: string;
  guides: Guide[];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  casaTitle: string;
  casaBody: string;
  casaCta: string;
  helpTitle: string;
  helpSubtitle: string;
  helpCta: string;
  helpMessage: string;
  plannerCta: string;
};

const COPY: Record<Locale, Copy> = {
  en: {
    locationName: 'Rabat-Salé Airport (RBA)',
    breadcrumbRent: 'Rent a car',
    eyebrow: 'MoroccoForYou Cars · Rabat',
    title: 'Car rental at Rabat-Salé Airport (RBA)',
    subtitle: `Rent a car at Rabat airport from MAD ${MIN_PRICE} / day (about €${MIN_PRICE_EUR}). Your car is handed over at the arrivals exit of Rabat-Salé Airport, with unlimited mileage and free cancellation up to 48 hours before pickup. Check availability and confirm on WhatsApp.`,
    features: [
      'Handover at RBA arrivals',
      'Unlimited mileage',
      'Free cancellation 48h',
      'English / French / Arabic support',
      'Pay in MAD or EUR',
      'One-way to Casablanca on request',
    ],
    note: 'No card needed to check availability. We confirm the car, price and handover time on WhatsApp.',
    priceSignal: `From MAD ${MIN_PRICE}`,
    pickupSignal: 'Rabat-Salé Airport',
    pickupSignalSub: 'RBA arrivals',
    fleetTitle: 'Cars available at Rabat airport',
    fleetSubtitle: 'Daily prices include basic insurance and unlimited mileage. Final price confirmed on WhatsApp for your dates.',
    bookTitle: 'Landing at Rabat-Salé? Book your car now.',
    bookSub: `Car waiting at RBA arrivals · From MAD ${MIN_PRICE}/day · Reply on WhatsApp`,
    bookCta: 'Book on WhatsApp',
    bookMessage: 'Hi MoroccoForYou Cars! I would like to rent a car at Rabat-Salé Airport (RBA).',
    answerTitle: 'Rent a car at Rabat-Salé Airport: the short answer',
    answer: [
      `MoroccoForYou Cars rents cars at <strong>Rabat-Salé Airport (RBA)</strong>, the airport that serves Rabat, Salé and Temara. Economy cars such as the Dacia Sandero or Renault Clio start from <strong>MAD ${MIN_PRICE} per day (about €${MIN_PRICE_EUR})</strong>, and the Dacia Duster 4x4 is available for mountain and desert trips. Every rental includes unlimited mileage within Morocco.`,
      'You send your flight details on WhatsApp, we confirm the car and the price, and the car is handed over to you at the arrivals exit. No counter queue, no hidden airport fee added at the desk. You can return the car at RBA or, on request, in Casablanca.',
      'Rabat-Salé Airport sits about 9-10 km by road from Rabat-Ville station, so with a car you reach the city centre in roughly 20-25 minutes, or join the A1 and A2 motorways towards Tangier, Fes or Casablanca straight from the airport.',
    ],
    tableCaption: 'Driving from Rabat-Salé Airport (RBA): typical distances and times',
    tableHeaders: ['Destination', 'Distance (approx.)', 'Driving time (approx.)'],
    tableRows: [
      ['Rabat city centre', '9-10 km', '20-25 min'],
      ['Casablanca', 'About 100 km', 'About 1 h 15'],
      ['Fes (A2)', 'About 200 km', 'About 2 h'],
      ['Tangier (A1)', 'About 247 km', 'About 2 h 35'],
      ['Chefchaouen', 'About 245 km', 'About 3 h 45'],
    ],
    tableNote: 'Estimates without long stops. Toll prices come from ADM’s published grid: for a car, about 25 MAD Rabat-Casablanca, 52 MAD to Fes and 82-92 MAD to Tangier.',
    whyTitle: 'Why rent at Rabat airport instead of taking a taxi',
    why: [
      { title: 'Cheaper than two taxi rides', body: 'The official airport taxi to Rabat downtown costs 150 MAD by day and 200 MAD by night. A rental car for the day costs about the same and stays with you for the whole trip.' },
      { title: 'Straight onto the motorways', body: 'From RBA you join the A1 to Tangier and the A2 to Fes and Meknes without driving through central Rabat.' },
      { title: 'Calmer than Casablanca', body: 'Rabat-Salé is a smaller airport with shorter queues, and Rabat traffic is easier for a first drive in Morocco.' },
    ],
    guidesTitle: 'Rabat airport and road-trip guides',
    guidesSubtitle: 'Free guides written by our team in Morocco.',
    guides: [
      { slug: 'how-to-get-from-rabat-airport-to-city-centre', title: 'Rabat-Salé Airport to the city centre', blurb: 'Taxi fares, bus, tram and when a car is the better choice.' },
      { slug: 'rabat-airport-car-rental-hidden-fees-avoid', title: 'Rabat airport car rental: hidden fees', blurb: 'Deposits, insurance and extras to check before you sign.' },
      { slug: 'rabat-airport-guide-rba', title: 'Rabat Airport (RBA) guide', blurb: 'Terminal, airlines and practical tips on arrival.' },
      { slug: 'rabat-to-fes-by-car', title: 'Rabat to Fes by car', blurb: 'A2 route, toll, time and the best stops.' },
      { slug: 'rabat-to-tangier-by-car', title: 'Rabat to Tangier by car', blurb: 'A1 route, toll and car vs Al Boraq train.' },
      { slug: 'rabat-to-chefchaouen-by-car', title: 'Rabat to Chefchaouen by car', blurb: 'Distance, time, cost and mountain-road tips.' },
    ],
    faqTitle: 'Car rental at Rabat airport: frequently asked questions',
    faqs: [
      { question: 'Where do I pick up my rental car at Rabat-Salé Airport?', answer: 'At the arrivals exit of Rabat-Salé Airport (RBA). You send us your flight number on WhatsApp and we agree the handover time with you before you land.' },
      { question: 'How much does it cost to rent a car at Rabat airport?', answer: `Economy cars start from MAD ${MIN_PRICE} per day (about €${MIN_PRICE_EUR}) and the Dacia Duster 4x4 from MAD 350 per day. Prices include basic insurance and unlimited mileage. The final price depends on dates and length of rental and is confirmed on WhatsApp.` },
      { question: 'What documents do I need?', answer: 'A driving licence held for at least one year, your passport or national ID card, and a card for the deposit. An international driving permit is accepted but not required for most nationalities.' },
      { question: 'Can I return the car in Casablanca or another city?', answer: 'Yes, one-way rentals to Casablanca and other major cities are possible on request. A drop-off fee may apply depending on the city.' },
      { question: 'Is the mileage unlimited?', answer: 'Yes. All our rentals include unlimited mileage within Morocco.' },
      { question: 'Is Rabat-Salé Airport better than Casablanca for renting a car?', answer: 'If your trip starts in Rabat or heads north to Tangier, Chefchaouen or Fes, landing at Rabat-Salé saves time: the airport is smaller and close to the A1 and A2 motorways. For Marrakech and the south, Casablanca (CMN) is usually closer.' },
    ],
    casaTitle: 'Landing in Casablanca instead?',
    casaBody: 'We also rent cars at Casablanca Mohammed V Airport (CMN), with the same fleet and prices.',
    casaCta: 'Car rental at Casablanca Airport',
    helpTitle: 'Not sure which car to take?',
    helpSubtitle: 'Tell us your dates and your route from Rabat. We will suggest the right car, for example a Duster for the Rif or the Atlas, and confirm the price.',
    helpCta: 'Ask on WhatsApp',
    helpMessage: 'Hi MoroccoForYou Cars! I land at Rabat-Salé Airport (RBA) and need advice on which car to rent.',
    plannerCta: 'Plan my trip from Rabat',
  },
  fr: {
    locationName: 'Aéroport Rabat-Salé (RBA)',
    breadcrumbRent: 'Location de voiture',
    eyebrow: 'MoroccoForYou Cars · Rabat',
    title: 'Location voiture aéroport Rabat-Salé (RBA)',
    subtitle: `Louez une voiture à l’aéroport de Rabat à partir de ${MIN_PRICE} MAD / jour (environ ${MIN_PRICE_EUR} €). La voiture vous est remise à la sortie des arrivées de l’aéroport Rabat-Salé, kilométrage illimité et annulation gratuite jusqu’à 48 h avant. Disponibilité et confirmation sur WhatsApp.`,
    features: [
      'Remise aux arrivées RBA',
      'Kilométrage illimité',
      'Annulation gratuite 48 h',
      'Support anglais / français / arabe',
      'Paiement en MAD ou EUR',
      'Retour à Casablanca sur demande',
    ],
    note: 'Aucune carte nécessaire pour vérifier la disponibilité. Nous confirmons la voiture, le prix et l’heure de remise sur WhatsApp.',
    priceSignal: `Dès ${MIN_PRICE} MAD`,
    pickupSignal: 'Aéroport Rabat-Salé',
    pickupSignalSub: 'Arrivées RBA',
    fleetTitle: 'Voitures disponibles à l’aéroport de Rabat',
    fleetSubtitle: 'Prix par jour avec assurance de base et kilométrage illimité. Prix final confirmé sur WhatsApp selon vos dates.',
    bookTitle: 'Vous atterrissez à Rabat-Salé ? Réservez votre voiture.',
    bookSub: `Voiture aux arrivées RBA · Dès ${MIN_PRICE} MAD/jour · Réponse sur WhatsApp`,
    bookCta: 'Réserver sur WhatsApp',
    bookMessage: 'Bonjour MoroccoForYou Cars ! Je souhaite louer une voiture à l’aéroport Rabat-Salé (RBA).',
    answerTitle: 'Location voiture aéroport Rabat-Salé : l’essentiel',
    answer: [
      `MoroccoForYou Cars loue des voitures à l’<strong>aéroport Rabat-Salé (RBA)</strong>, qui dessert Rabat, Salé et Témara. Les citadines comme la Dacia Sandero ou la Renault Clio démarrent à <strong>${MIN_PRICE} MAD par jour (environ ${MIN_PRICE_EUR} €)</strong>, et le Dacia Duster 4x4 est disponible pour la montagne et le désert. Toutes les locations incluent le kilométrage illimité au Maroc.`,
      'Vous envoyez votre vol sur WhatsApp, nous confirmons la voiture et le prix, et la voiture vous est remise à la sortie des arrivées. Pas de file au comptoir, pas de frais d’aéroport ajoutés au guichet. Retour à RBA ou, sur demande, à Casablanca.',
      'L’aéroport Rabat-Salé est à environ 9-10 km de la gare Rabat-Ville : en voiture, le centre est à 20-25 minutes environ, et vous rejoignez les autoroutes A1 et A2 vers Tanger, Fès ou Casablanca directement depuis l’aéroport.',
    ],
    tableCaption: 'Depuis l’aéroport Rabat-Salé (RBA) : distances et temps de route indicatifs',
    tableHeaders: ['Destination', 'Distance (env.)', 'Temps de route (env.)'],
    tableRows: [
      ['Centre de Rabat', '9-10 km', '20-25 min'],
      ['Casablanca', 'Environ 100 km', 'Environ 1 h 15'],
      ['Fès (A2)', 'Environ 200 km', 'Environ 2 h'],
      ['Tanger (A1)', 'Environ 247 km', 'Environ 2 h 35'],
      ['Chefchaouen', 'Environ 245 km', 'Environ 3 h 45'],
    ],
    tableNote: 'Estimations sans longs arrêts. Péages selon la grille publiée par ADM : en voiture, environ 25 MAD Rabat-Casablanca, 52 MAD jusqu’à Fès et 82-92 MAD jusqu’à Tanger.',
    whyTitle: 'Pourquoi louer à l’aéroport de Rabat plutôt que prendre un taxi',
    why: [
      { title: 'Moins cher que deux taxis', body: 'Le taxi officiel de l’aéroport vers le centre de Rabat coûte 150 MAD le jour et 200 MAD la nuit. Une voiture de location pour la journée coûte à peu près autant et reste avec vous tout le séjour.' },
      { title: 'Directement sur l’autoroute', body: 'Depuis RBA, vous prenez l’A1 vers Tanger et l’A2 vers Fès et Meknès sans traverser le centre de Rabat.' },
      { title: 'Plus calme que Casablanca', body: 'Rabat-Salé est un aéroport plus petit avec moins d’attente, et la circulation à Rabat est plus simple pour une première conduite au Maroc.' },
    ],
    guidesTitle: 'Guides aéroport de Rabat et road trips',
    guidesSubtitle: 'Guides gratuits écrits par notre équipe au Maroc.',
    guides: [
      { slug: 'aeroport-rabat-sale-centre-ville-taxi-bus-tram', title: 'Aéroport Rabat-Salé – centre-ville', blurb: 'Prix des taxis, bus, tram et quand préférer une voiture.' },
      { slug: 'location-voiture-aeroport-rabat-sale-frais-caches', title: 'Location à l’aéroport de Rabat : frais cachés', blurb: 'Caution, assurance et options à vérifier avant de signer.' },
      { slug: 'location-voiture-aeroport-rabat-rba', title: 'Guide de l’aéroport de Rabat (RBA)', blurb: 'Terminal, compagnies et conseils à l’arrivée.' },
      { slug: 'rabat-fes-en-voiture', title: 'Rabat Fès en voiture', blurb: 'Route A2, péage, durée et étapes.' },
      { slug: 'rabat-tanger-en-voiture', title: 'Rabat Tanger en voiture', blurb: 'Route A1, péage et voiture ou Al Boraq.' },
      { slug: 'rabat-chefchaouen-en-voiture', title: 'Rabat Chefchaouen en voiture', blurb: 'Distance, durée, coût et conseils de route.' },
    ],
    faqTitle: 'Location voiture aéroport Rabat : questions fréquentes',
    faqs: [
      { question: 'Où récupérer la voiture à l’aéroport Rabat-Salé ?', answer: 'À la sortie des arrivées de l’aéroport Rabat-Salé (RBA). Envoyez-nous votre numéro de vol sur WhatsApp et nous fixons l’heure de remise avant votre atterrissage.' },
      { question: 'Combien coûte une location de voiture à l’aéroport de Rabat ?', answer: `Les citadines démarrent à ${MIN_PRICE} MAD par jour (environ ${MIN_PRICE_EUR} €) et le Dacia Duster 4x4 à 350 MAD par jour. Assurance de base et kilométrage illimité inclus. Le prix final dépend des dates et de la durée, il est confirmé sur WhatsApp.` },
      { question: 'Quels documents faut-il ?', answer: 'Un permis de conduire de plus d’un an, votre passeport ou carte d’identité, et une carte pour la caution. Le permis international est accepté mais pas obligatoire pour la plupart des nationalités.' },
      { question: 'Puis-je rendre la voiture à Casablanca ou dans une autre ville ?', answer: 'Oui, la location aller simple vers Casablanca et d’autres grandes villes est possible sur demande. Des frais de retour peuvent s’appliquer selon la ville.' },
      { question: 'Le kilométrage est-il illimité ?', answer: 'Oui. Toutes nos locations incluent le kilométrage illimité au Maroc.' },
      { question: 'Vaut-il mieux louer à Rabat-Salé ou à Casablanca ?', answer: 'Si votre voyage commence à Rabat ou va vers le nord (Tanger, Chefchaouen, Fès), Rabat-Salé fait gagner du temps : aéroport plus petit, proche des autoroutes A1 et A2. Pour Marrakech et le sud, Casablanca (CMN) est souvent plus proche.' },
    ],
    casaTitle: 'Vous atterrissez plutôt à Casablanca ?',
    casaBody: 'Nous louons aussi des voitures à l’aéroport Mohammed V de Casablanca (CMN), même flotte et mêmes prix.',
    casaCta: 'Location à l’aéroport de Casablanca',
    helpTitle: 'Vous hésitez sur la voiture ?',
    helpSubtitle: 'Donnez-nous vos dates et votre itinéraire depuis Rabat. Nous vous conseillons la bonne voiture, par exemple un Duster pour le Rif ou l’Atlas, et confirmons le prix.',
    helpCta: 'Demander sur WhatsApp',
    helpMessage: 'Bonjour MoroccoForYou Cars ! J’atterris à l’aéroport Rabat-Salé (RBA) et j’ai besoin d’un conseil pour choisir une voiture.',
    plannerCta: 'Planifier mon voyage depuis Rabat',
  },
  ar: {
    locationName: 'مطار الرباط-سلا (RBA)',
    breadcrumbRent: 'تأجير السيارات',
    eyebrow: 'MoroccoForYou Cars · الرباط',
    title: 'تأجير السيارات في مطار الرباط-سلا (RBA)',
    subtitle: `استأجر سيارة في مطار الرباط ابتداءً من ${MIN_PRICE} درهم في اليوم (حوالي ${MIN_PRICE_EUR}€). نسلّمك السيارة عند مخرج الوصول في مطار الرباط-سلا، مع كيلومترات غير محدودة وإلغاء مجاني حتى 48 ساعة قبل الاستلام. التحقق من التوفر والتأكيد عبر واتساب.`,
    features: [
      'التسليم عند الوصول في RBA',
      'كيلومترات غير محدودة',
      'إلغاء مجاني خلال 48 ساعة',
      'دعم بالعربية والفرنسية والإنجليزية',
      'الدفع بالدرهم أو اليورو',
      'الإرجاع في الدار البيضاء عند الطلب',
    ],
    note: 'لا حاجة لبطاقة للتحقق من التوفر. نؤكد السيارة والسعر ووقت التسليم عبر واتساب.',
    priceSignal: `ابتداءً من ${MIN_PRICE} درهم`,
    pickupSignal: 'مطار الرباط-سلا',
    pickupSignalSub: 'صالة الوصول RBA',
    fleetTitle: 'السيارات المتوفرة في مطار الرباط',
    fleetSubtitle: 'الأسعار اليومية تشمل التأمين الأساسي والكيلومترات غير المحدودة. السعر النهائي يُؤكَّد عبر واتساب حسب تواريخك.',
    bookTitle: 'ستصل إلى مطار الرباط-سلا؟ احجز سيارتك الآن.',
    bookSub: `السيارة في انتظارك عند الوصول · ابتداءً من ${MIN_PRICE} درهم/يوم · الرد عبر واتساب`,
    bookCta: 'احجز عبر واتساب',
    bookMessage: 'مرحبًا MoroccoForYou Cars! أريد استئجار سيارة في مطار الرباط-سلا (RBA).',
    answerTitle: 'تأجير سيارة في مطار الرباط-سلا: الجواب المختصر',
    answer: [
      `تؤجر MoroccoForYou Cars السيارات في <strong>مطار الرباط-سلا (RBA)</strong>، المطار الذي يخدم الرباط وسلا وتمارة. تبدأ السيارات الاقتصادية مثل داسيا سانديرو أو رونو كليو من <strong>${MIN_PRICE} درهم في اليوم (حوالي ${MIN_PRICE_EUR}€)</strong>، وتتوفر داسيا داستر 4x4 لرحلات الجبال والصحراء. كل الإيجارات تشمل كيلومترات غير محدودة داخل المغرب.`,
      'ترسل لنا معلومات رحلتك عبر واتساب، نؤكد السيارة والسعر، ونسلّمك السيارة عند مخرج الوصول. لا طوابير عند الشباك ولا رسوم مطار مخفية. يمكن إرجاع السيارة في المطار أو في الدار البيضاء عند الطلب.',
      'يبعد مطار الرباط-سلا حوالي 9-10 كم عن محطة الرباط المدينة، فتصل بالسيارة إلى وسط المدينة في حوالي 20-25 دقيقة، أو تدخل مباشرة الطريق السيار A1 وA2 نحو طنجة أو فاس أو الدار البيضاء.',
    ],
    tableCaption: 'من مطار الرباط-سلا (RBA): مسافات وأوقات قيادة تقريبية',
    tableHeaders: ['الوجهة', 'المسافة (تقريبًا)', 'مدة القيادة (تقريبًا)'],
    tableRows: [
      ['وسط الرباط', '9-10 كم', '20-25 دقيقة'],
      ['الدار البيضاء', 'حوالي 100 كم', 'حوالي ساعة و15 دقيقة'],
      ['فاس (A2)', 'حوالي 200 كم', 'حوالي ساعتين'],
      ['طنجة (A1)', 'حوالي 247 كم', 'حوالي ساعتين و35 دقيقة'],
      ['شفشاون', 'حوالي 245 كم', 'حوالي 3 ساعات و45 دقيقة'],
    ],
    tableNote: 'تقديرات دون توقفات طويلة. رسوم الطريق السيار حسب جدول ADM المنشور: للسيارة حوالي 25 درهماً الرباط-الدار البيضاء، و52 درهماً إلى فاس، و82-92 درهماً إلى طنجة.',
    whyTitle: 'لماذا تستأجر في مطار الرباط بدل أخذ سيارة أجرة',
    why: [
      { title: 'أرخص من رحلتي تاكسي', body: 'سيارة الأجرة الرسمية من المطار إلى وسط الرباط تكلف 150 درهم نهارًا و200 درهم ليلًا. سيارة مستأجرة ليوم كامل تكلف تقريبًا نفس المبلغ وتبقى معك طوال الرحلة.' },
      { title: 'مباشرة إلى الطريق السيار', body: 'من مطار RBA تدخل الطريق السيار A1 نحو طنجة وA2 نحو فاس ومكناس دون المرور بوسط الرباط.' },
      { title: 'أهدأ من الدار البيضاء', body: 'مطار الرباط-سلا أصغر والانتظار فيه أقل، وحركة السير في الرباط أسهل لأول قيادة في المغرب.' },
    ],
    guidesTitle: 'أدلة مطار الرباط ورحلات الطريق',
    guidesSubtitle: 'أدلة مجانية كتبها فريقنا في المغرب.',
    guides: [
      { slug: 'min-matar-al-ribat-sala-ila-wasat-al-madina', title: 'من مطار الرباط-سلا إلى وسط المدينة', blurb: 'أسعار التاكسي والحافلة والترامواي ومتى تكون السيارة أفضل.' },
      { slug: 'istijar-sayyara-matar-ribat-sala-rusum-khafiya', title: 'تأجير السيارات في مطار الرباط: الرسوم المخفية', blurb: 'الضمان والتأمين والإضافات التي يجب التحقق منها.' },
      { slug: 'dalil-matar-al-ribat-rba', title: 'دليل مطار الرباط (RBA)', blurb: 'المحطة وشركات الطيران ونصائح عند الوصول.' },
      { slug: 'min-al-ribat-ila-fas-bis-sayyara', title: 'من الرباط إلى فاس بالسيارة', blurb: 'الطريق A2 والرسوم والمدة وأفضل التوقفات.' },
      { slug: 'min-al-ribat-ila-tanja-bis-sayyara', title: 'من الرباط إلى طنجة بالسيارة', blurb: 'الطريق A1 والرسوم والسيارة أم قطار البراق.' },
      { slug: 'min-al-ribat-ila-shafshawan-bis-sayyara', title: 'من الرباط إلى شفشاون بالسيارة', blurb: 'المسافة والمدة والتكلفة ونصائح الطريق.' },
    ],
    faqTitle: 'تأجير السيارات في مطار الرباط: أسئلة شائعة',
    faqs: [
      { question: 'أين أستلم السيارة في مطار الرباط-سلا؟', answer: 'عند مخرج الوصول في مطار الرباط-سلا (RBA). أرسل لنا رقم رحلتك عبر واتساب ونتفق على وقت التسليم قبل هبوطك.' },
      { question: 'كم يكلف استئجار سيارة في مطار الرباط؟', answer: `تبدأ السيارات الاقتصادية من ${MIN_PRICE} درهم في اليوم (حوالي ${MIN_PRICE_EUR}€) وداسيا داستر 4x4 من 350 درهم في اليوم. الأسعار تشمل التأمين الأساسي والكيلومترات غير المحدودة. السعر النهائي حسب التواريخ ومدة الإيجار ويُؤكَّد عبر واتساب.` },
      { question: 'ما الوثائق المطلوبة؟', answer: 'رخصة سياقة منذ سنة على الأقل، وجواز السفر أو البطاقة الوطنية، وبطاقة للضمان. رخصة السياقة الدولية مقبولة لكنها غير إلزامية لمعظم الجنسيات.' },
      { question: 'هل يمكن إرجاع السيارة في الدار البيضاء أو مدينة أخرى؟', answer: 'نعم، الإيجار في اتجاه واحد نحو الدار البيضاء ومدن كبرى أخرى ممكن عند الطلب. قد تُطبَّق رسوم إرجاع حسب المدينة.' },
      { question: 'هل الكيلومترات غير محدودة؟', answer: 'نعم. جميع إيجاراتنا تشمل كيلومترات غير محدودة داخل المغرب.' },
      { question: 'هل الأفضل الاستئجار في مطار الرباط-سلا أم الدار البيضاء؟', answer: 'إذا بدأت رحلتك من الرباط أو اتجهت شمالًا نحو طنجة أو شفشاون أو فاس، فمطار الرباط-سلا يوفر الوقت: مطار أصغر وقريب من الطريقين السيارين A1 وA2. أما لمراكش والجنوب فمطار الدار البيضاء (CMN) غالبًا أقرب.' },
    ],
    casaTitle: 'ستصل إلى الدار البيضاء بدلًا من ذلك؟',
    casaBody: 'نؤجر السيارات أيضًا في مطار محمد الخامس بالدار البيضاء (CMN)، بنفس الأسطول والأسعار.',
    casaCta: 'تأجير السيارات في مطار الدار البيضاء',
    helpTitle: 'محتار في اختيار السيارة؟',
    helpSubtitle: 'أخبرنا بتواريخك ومسارك من الرباط. سنقترح عليك السيارة المناسبة، مثل داستر للريف أو الأطلس، ونؤكد السعر.',
    helpCta: 'اسأل عبر واتساب',
    helpMessage: 'مرحبًا MoroccoForYou Cars! سأصل إلى مطار الرباط-سلا (RBA) وأحتاج نصيحة لاختيار السيارة.',
    plannerCta: 'خطط لرحلتي من الرباط',
  },
};

/** Exposed for page metadata (title/description) and the homepage. */
export function rabatAirportCopy(locale: Locale) {
  return COPY[locale];
}

const CAR_RENTAL_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'AutoRental',
  name: 'MoroccoForYou Cars — Rabat-Salé Airport (RBA)',
  url: `${SITE_URL}${RABAT_AIRPORT_PATH}`,
  areaServed: [
    { '@type': 'Airport', name: 'Rabat-Salé Airport', iataCode: 'RBA' },
    { '@type': 'City', name: 'Rabat' },
    { '@type': 'City', name: 'Salé' },
    { '@type': 'City', name: 'Temara' },
  ],
  telephone: '+212634276534',
  priceRange: `MAD ${MIN_PRICE} - MAD 1100 / day`,
  parentOrganization: { '@type': 'Organization', name: 'MoroccoForYou' },
  isPartOf: { '@id': LOCAL_BUSINESS_ID },
};

export function RabatAirportView({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const tCommon = dict(locale);
  const t = tCommon.rentACar;

  return (
    <LocaleShell locale={locale}>
      <JsonLd id="ld-autorental-rba" data={CAR_RENTAL_JSONLD} />
      <JsonLd id="ld-localbusiness" data={localBusinessJsonLd()} />
      <JsonLd id="ld-faq-rba" data={faqJsonLd(c.faqs, locale)} />
      <JsonLd
        id="ld-breadcrumb-rba"
        data={breadcrumbJsonLd([
          { name: tCommon.notFound.home, url: localizedUrl(locale, '/') },
          { name: c.locationName, url: localizedUrl(locale, RABAT_AIRPORT_PATH) },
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
          <li>{c.breadcrumbRent}</li>
          <li aria-hidden>/</li>
          <li className="font-medium text-brand-night">{c.locationName}</li>
        </ol>
      </nav>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-terracotta">{c.eyebrow}</p>
            <h1 className="mt-2 font-display text-4xl font-bold leading-tight text-brand-night md:text-5xl">
              {c.title}
            </h1>
            <p className="mt-4 text-lg text-brand-night/80">{c.subtitle}</p>
            <ul className="mt-5 grid gap-2 text-sm text-brand-night/90 sm:grid-cols-2">
              {c.features.map((f) => (
                <li key={f}>✓ {f}</li>
              ))}
            </ul>
          </div>
          <div className="self-start">
            <DatePicker locale={locale} location={c.locationName} />
            <p className="mt-3 text-xs text-brand-night/60">{c.note}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <TrustSignals
          locale={locale}
          signals={[
            { icon: '🚗', label: c.priceSignal, sub: `≈ €${MIN_PRICE_EUR} ${t.perDay}` },
            { icon: '🛬', label: c.pickupSignal, sub: c.pickupSignalSub },
            { icon: '∞', label: c.features[1], sub: '' },
            { icon: '↩️', label: c.features[2], sub: '' },
          ]}
        />
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10">
        <h2 className="mb-5 font-display text-2xl font-bold text-brand-night md:text-3xl">{c.answerTitle}</h2>
        <div className="space-y-4 leading-relaxed text-brand-night/80">
          {c.answer.map((p, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
          ))}
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-brand-night/10 bg-white">
          <table className="w-full text-sm">
            <caption className="px-4 pt-4 text-start font-semibold text-brand-night">{c.tableCaption}</caption>
            <thead>
              <tr className="text-start text-brand-night/60">
                {c.tableHeaders.map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 text-start font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.tableRows.map((row) => (
                <tr key={row[0]} className="border-t border-brand-night/10">
                  <th scope="row" className="px-4 py-3 text-start font-medium text-brand-night">
                    {row[0]}
                  </th>
                  <td className="px-4 py-3 text-brand-night/80">{row[1]}</td>
                  <td className="px-4 py-3 text-brand-night/80">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="px-4 pb-4 pt-2 text-xs text-brand-night/60">{c.tableNote}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-6">
          <h2 className="font-display text-3xl font-bold text-brand-night">{c.fleetTitle}</h2>
          <p className="mt-1 text-brand-night/70">{c.fleetSubtitle}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CARS.map((car) => (
            <CarCard key={car.id} car={car} locale={locale} location="Rabat-Salé Airport (RBA)" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-brand-terracotta/20 bg-brand-terracotta/10 p-6 sm:flex-row">
          <div>
            <p className="text-lg font-bold text-brand-night">{c.bookTitle}</p>
            <p className="mt-1 text-sm text-brand-night/70">{c.bookSub}</p>
          </div>
          <WhatsAppCTA message={c.bookMessage} label={c.bookCta} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="mb-6 font-display text-2xl font-bold text-brand-night md:text-3xl">{c.whyTitle}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {c.why.map((w) => (
            <div key={w.title} className="rounded-2xl border border-brand-night/10 bg-white p-5 shadow-sm">
              <p className="font-semibold text-brand-night">{w.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-brand-night/75">{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="font-display text-2xl font-bold text-brand-night md:text-3xl">{c.guidesTitle}</h2>
        <p className="mt-1 text-brand-night/70">{c.guidesSubtitle}</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.guides.map((g) => (
            <li key={g.slug}>
              <Link
                href={blogPath(locale, g.slug)}
                className="block h-full rounded-2xl border border-brand-night/10 bg-white p-5 shadow-sm transition hover:border-brand-terracotta"
              >
                <p className="font-semibold text-brand-night">{g.title}</p>
                <p className="mt-1 text-sm text-brand-night/70">{g.blurb}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <FAQ faqs={c.faqs} locale={locale} title={c.faqTitle} />
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-10">
        <div className="rounded-2xl border border-brand-night/10 bg-white p-6">
          <p className="font-semibold text-brand-night">{c.casaTitle}</p>
          <p className="mt-1 text-sm text-brand-night/70">{c.casaBody}</p>
          <Link
            href={casablancaRentACarPath(locale)}
            className="mt-3 inline-block text-sm font-semibold text-brand-oasis hover:underline"
          >
            {c.casaCta} →
          </Link>
        </div>
      </section>

      <GygActivities locale={locale} query={gygQuery({ destinations: ['rabat'] })} />

      <section className="mx-auto mb-16 max-w-4xl rounded-3xl bg-brand-night px-6 py-12 text-center text-brand-cream md:px-12">
        <h2 className="font-display text-3xl font-bold">{c.helpTitle}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-brand-cream/80">{c.helpSubtitle}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <WhatsAppCTA message={c.helpMessage} label={c.helpCta} />
          <Link
            href={plannerPath(locale)}
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            {c.plannerCta}
          </Link>
        </div>
      </section>
    </LocaleShell>
  );
}
