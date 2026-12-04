import type { Locale } from '@/lib/i18n';
import type { TripAnswers } from './trip';

type Opt<T extends string | number> = { value: T; label: string; sub?: string };

export type TripCopy = {
  eyebrow: string;
  h1: string;
  intro: string;
  questionOf: (n: number, total: number) => string;
  timeLeft: string;
  back: string;
  skip: string;
  next: string;
  typeInstead: string;
  q: {
    arrival: { title: string; sub: string; options: Opt<TripAnswers['arrival']>[] };
    days: { title: string; sub: string; options: Opt<number>[] };
    group: { title: string; sub: string; options: Opt<TripAnswers['group']>[] };
    interests: { title: string; sub: string; options: Opt<TripAnswers['interests'][number]>[] };
    budget: { title: string; sub: string; options: Opt<TripAnswers['budget']>[] };
  };
  extraTitle: string;
  extraSub: string;
  extraPlaceholder: string;
  otherSub: string;
  otherPlaceholder: string;
  freeTitle: string;
  freeSub: string;
  freePlaceholder: string;
  create: string;
  writing: string;
  dayReady: (n: number) => string;
  ready: string;
  stats: { days: string; cities: string; km: string; activities: string };
  day: string;
  noDrive: string;
  drive: (km: number | null, h: number | null) => string;
  tipsTitle: string;
  sleep: string;
  eat: string;
  read: string;
  bookToday: string;
  via: string;
  moreActivities: string;
  activitiesLater: string;
  peace: { title: string; intro: string; items: { title: string; text: string }[]; book: string };
  car: { label: string; book: string; note: string };
  expert: string;
  pdf: string;
  copy: string;
  copied: string;
  restart: string;
  budgetTitle: string;
  chat: { title: string; chips: string[]; placeholder: string; send: string; updating: string };
  error: string;
  retry: string;
  disclaimer: string;
  airport: Record<TripAnswers['arrival'], string>;
  waCar: (car: string, title: string, days: number, airport: string) => string;
  waExpert: string;
};

const days = (word: string): Opt<number>[] => [3, 5, 7, 10, 14].map((n) => ({ value: n, label: `${n} ${word}` }));

export const TRIP_COPY: Record<Locale, TripCopy> = {
  en: {
    eyebrow: 'AI trip planner · free',
    h1: 'Your Morocco road trip, planned in 30 seconds',
    intro: 'Answer 5 quick questions. Get a day-by-day plan with drive times, local tips, activities and the right car.',
    questionOf: (n, t) => `Question ${n} of ${t}`,
    timeLeft: 'About 30 seconds',
    back: 'Back',
    skip: 'Skip',
    next: 'Next',
    typeInstead: 'Or just type what you want',
    q: {
      arrival: {
        title: 'Where do you land?',
        sub: 'Your car waits for you at arrivals.',
        options: [
          { value: 'rba', label: 'Rabat-Salé airport (RBA)' },
          { value: 'cmn', label: 'Casablanca airport (CMN)' },
          { value: 'other', label: 'Another city (Marrakech, Fes…)' },
          { value: 'unsure', label: 'Not sure yet' },
        ],
      },
      days: { title: 'How many days?', sub: 'You can change it later.', options: days('days') },
      group: {
        title: 'Who is travelling?',
        sub: 'So we set the right pace.',
        options: [
          { value: 'solo', label: 'Just me' },
          { value: 'couple', label: 'Couple' },
          { value: 'family', label: 'Family with kids' },
          { value: 'friends', label: 'Friends' },
        ],
      },
      interests: {
        title: 'What do you love?',
        sub: 'Pick as many as you like.',
        options: [
          { value: 'medina', label: 'Medinas & culture' },
          { value: 'desert', label: 'Sahara desert' },
          { value: 'beach', label: 'Beaches & ocean' },
          { value: 'mountains', label: 'Mountains & nature' },
          { value: 'food', label: 'Food & cooking' },
          { value: 'shopping', label: 'Souks & shopping' },
        ],
      },
      budget: {
        title: 'What is your budget?',
        sub: 'For rooms, food and activities.',
        options: [
          { value: 'budget', label: 'Small', sub: 'Simple guesthouses, local food' },
          { value: 'mid', label: 'Mid-range', sub: 'Nice riads and hotels' },
          { value: 'luxury', label: 'Luxury', sub: 'The best riads and hotels' },
        ],
      },
    },
    extraTitle: 'Anything else?',
    extraSub: 'Optional: your dates, a place you must see, a special occasion…',
    extraPlaceholder: 'e.g. honeymoon in May, we must see Chefchaouen',
    otherSub: 'Tell us where you land, and anything else that matters to you.',
    otherPlaceholder: 'e.g. we land in Marrakech in May and want the desert',
    freeTitle: 'Tell us about your trip',
    freeSub: 'Write it like a message to a friend. We fill in the rest.',
    freePlaceholder: 'e.g. 8 days in May, a couple, we land in Rabat, we want Chefchaouen and the desert',
    create: 'Create my plan',
    writing: 'Writing your plan…',
    dayReady: (n) => `Day ${n} is ready…`,
    ready: 'Your plan is ready',
    stats: { days: 'days', cities: 'stops', km: 'km', activities: 'tips' },
    day: 'Day',
    noDrive: 'No driving',
    drive: (km, h) => [km ? `~${km} km` : '', h ? `~${h} h` : ''].filter(Boolean).join(' · '),
    tipsTitle: 'Our local tips for today',
    sleep: 'Sleep',
    eat: 'Dinner',
    read: 'Read',
    bookToday: 'Book for today',
    via: 'via GetYourGuide',
    moreActivities: 'More activities',
    activitiesLater: 'Activities appear when the plan is complete.',
    peace: {
      title: 'Before you land: travel with peace of mind',
      intro: 'Morocco is easy to drive and people are welcoming. These few things make the first day stress-free.',
      items: [
        { title: 'Papers', text: 'Passport and driving licence in your hand luggage' },
        { title: 'SIM card', text: 'Buy a local SIM at the airport for maps and WhatsApp' },
        { title: 'Cash', text: 'Some dirhams for cafés, parking and small shops' },
        { title: 'Useful numbers', text: 'Police 19 · Gendarmerie 177 · Ambulance 15' },
      ],
      book: 'Ready to book? Message us on WhatsApp to reserve your car or a tour. We confirm your dates and pick-up.',
    },
    car: { label: 'Car for this trip', book: 'Book this car on WhatsApp', note: 'Your trip is added to the message' },
    expert: 'Send my plan to a local expert',
    pdf: 'Save as PDF',
    copy: 'Copy the plan',
    copied: 'Copied',
    restart: 'Start again',
    budgetTitle: 'Rough budget',
    chat: {
      title: 'Change your plan',
      chips: ['More relaxed', 'Cheaper', 'Add one day', 'Add the desert'],
      placeholder: 'Ask to change anything…',
      send: 'Send',
      updating: 'Updating your plan…',
    },
    error: 'The planner could not answer right now. Please try again.',
    retry: 'Try again',
    disclaimer: 'Plan written by AI as a starting point. Check opening times locally. Car bookings are confirmed by our team on WhatsApp.',
    airport: { rba: 'Rabat-Salé airport', cmn: 'Casablanca airport', other: 'Rabat-Salé or Casablanca airport', unsure: 'Rabat-Salé airport' },
    waCar: (car, title, d, airport) =>
      `Hello, I'd like to book the ${car} for my trip "${title}" (${d} days, pick-up at ${airport}). My dates are: `,
    waExpert: 'Hello, here is my trip plan from MoroccoForYou. Can you help me book it?',
  },
  fr: {
    eyebrow: 'Planificateur IA · gratuit',
    h1: 'Votre road trip au Maroc, planifié en 30 secondes',
    intro: 'Répondez à 5 questions rapides. Recevez un programme jour par jour avec les temps de route, des conseils locaux, des activités et la bonne voiture.',
    questionOf: (n, t) => `Question ${n} sur ${t}`,
    timeLeft: 'Environ 30 secondes',
    back: 'Retour',
    skip: 'Passer',
    next: 'Suivant',
    typeInstead: 'Ou écrivez simplement ce que vous voulez',
    q: {
      arrival: {
        title: 'Où atterrissez-vous ?',
        sub: 'Votre voiture vous attend à l’arrivée.',
        options: [
          { value: 'rba', label: 'Aéroport de Rabat-Salé (RBA)' },
          { value: 'cmn', label: 'Aéroport de Casablanca (CMN)' },
          { value: 'other', label: 'Une autre ville (Marrakech, Fès…)' },
          { value: 'unsure', label: 'Je ne sais pas encore' },
        ],
      },
      days: { title: 'Combien de jours ?', sub: 'Vous pourrez changer plus tard.', options: days('jours') },
      group: {
        title: 'Qui voyage ?',
        sub: 'Pour adapter le rythme.',
        options: [
          { value: 'solo', label: 'Seul(e)' },
          { value: 'couple', label: 'En couple' },
          { value: 'family', label: 'En famille avec enfants' },
          { value: 'friends', label: 'Entre amis' },
        ],
      },
      interests: {
        title: 'Qu’est-ce que vous aimez ?',
        sub: 'Choisissez-en autant que vous voulez.',
        options: [
          { value: 'medina', label: 'Médinas & culture' },
          { value: 'desert', label: 'Désert du Sahara' },
          { value: 'beach', label: 'Plages & océan' },
          { value: 'mountains', label: 'Montagne & nature' },
          { value: 'food', label: 'Cuisine & gastronomie' },
          { value: 'shopping', label: 'Souks & shopping' },
        ],
      },
      budget: {
        title: 'Quel est votre budget ?',
        sub: 'Pour l’hébergement, les repas et les activités.',
        options: [
          { value: 'budget', label: 'Petit', sub: 'Maisons d’hôtes simples, cuisine locale' },
          { value: 'mid', label: 'Moyen', sub: 'Jolis riads et hôtels' },
          { value: 'luxury', label: 'Luxe', sub: 'Les plus beaux riads et hôtels' },
        ],
      },
    },
    extraTitle: 'Autre chose ?',
    extraSub: 'Facultatif : vos dates, un lieu à ne pas manquer, une occasion spéciale…',
    extraPlaceholder: 'ex. voyage de noces en mai, on veut voir Chefchaouen',
    otherSub: 'Dites-nous où vous atterrissez, et tout ce qui compte pour vous.',
    otherPlaceholder: 'ex. on arrive à Marrakech en mai et on veut le désert',
    freeTitle: 'Parlez-nous de votre voyage',
    freeSub: 'Écrivez comme à un ami. Nous complétons le reste.',
    freePlaceholder: 'ex. 8 jours en mai, en couple, arrivée à Rabat, on veut Chefchaouen et le désert',
    create: 'Créer mon programme',
    writing: 'Rédaction de votre programme…',
    dayReady: (n) => `Jour ${n} prêt…`,
    ready: 'Votre programme est prêt',
    stats: { days: 'jours', cities: 'étapes', km: 'km', activities: 'conseils' },
    day: 'Jour',
    noDrive: 'Pas de route',
    drive: (km, h) => [km ? `~${km} km` : '', h ? `~${h} h` : ''].filter(Boolean).join(' · '),
    tipsTitle: 'Nos conseils locaux du jour',
    sleep: 'Nuit',
    eat: 'Dîner',
    read: 'À lire',
    bookToday: 'À réserver aujourd’hui',
    via: 'via GetYourGuide',
    moreActivities: 'Plus d’activités',
    activitiesLater: 'Les activités s’affichent quand le programme est terminé.',
    peace: {
      title: 'Avant d’atterrir : voyagez l’esprit tranquille',
      intro: 'Le Maroc est facile à parcourir en voiture et les gens sont accueillants. Ces quelques points rendent le premier jour serein.',
      items: [
        { title: 'Papiers', text: 'Passeport et permis de conduire dans votre bagage cabine' },
        { title: 'Carte SIM', text: 'Achetez une SIM locale à l’aéroport pour les cartes et WhatsApp' },
        { title: 'Espèces', text: 'Quelques dirhams pour les cafés, le parking et les petites boutiques' },
        { title: 'Numéros utiles', text: 'Police 19 · Gendarmerie 177 · Ambulance 15' },
      ],
      book: 'Prêt à réserver ? Écrivez-nous sur WhatsApp pour votre voiture ou une excursion. Nous confirmons vos dates et la prise en charge.',
    },
    car: { label: 'La voiture pour ce voyage', book: 'Réserver cette voiture sur WhatsApp', note: 'Votre voyage est ajouté au message' },
    expert: 'Envoyer mon programme à un expert local',
    pdf: 'Enregistrer en PDF',
    copy: 'Copier le programme',
    copied: 'Copié',
    restart: 'Recommencer',
    budgetTitle: 'Budget indicatif',
    chat: {
      title: 'Modifier votre programme',
      chips: ['Plus tranquille', 'Moins cher', 'Ajouter un jour', 'Ajouter le désert'],
      placeholder: 'Demandez n’importe quel changement…',
      send: 'Envoyer',
      updating: 'Mise à jour de votre programme…',
    },
    error: 'Le planificateur ne peut pas répondre pour le moment. Réessayez.',
    retry: 'Réessayer',
    disclaimer: 'Programme rédigé par une IA comme point de départ. Vérifiez les horaires sur place. Les réservations de voiture sont confirmées par notre équipe sur WhatsApp.',
    airport: { rba: 'l’aéroport de Rabat-Salé', cmn: 'l’aéroport de Casablanca', other: 'l’aéroport de Rabat-Salé ou de Casablanca', unsure: 'l’aéroport de Rabat-Salé' },
    waCar: (car, title, d, airport) =>
      `Bonjour, je souhaite réserver la ${car} pour mon voyage « ${title} » (${d} jours, prise en charge à ${airport}). Mes dates sont : `,
    waExpert: 'Bonjour, voici mon programme MoroccoForYou. Pouvez-vous m’aider à le réserver ?',
  },
  ar: {
    eyebrow: 'مخطط الرحلات بالذكاء الاصطناعي · مجاني',
    h1: 'رحلتك بالسيارة في المغرب، مخططة في 30 ثانية',
    intro: 'أجب عن 5 أسئلة سريعة، واحصل على برنامج يوماً بيوم مع مدة الطريق ونصائح محلية وأنشطة والسيارة المناسبة.',
    questionOf: (n, t) => `السؤال ${n} من ${t}`,
    timeLeft: 'حوالي 30 ثانية',
    back: 'رجوع',
    skip: 'تخطي',
    next: 'التالي',
    typeInstead: 'أو اكتب ببساطة ما تريد',
    q: {
      arrival: {
        title: 'أين تهبط طائرتك؟',
        sub: 'سيارتك في انتظارك عند الوصول.',
        options: [
          { value: 'rba', label: 'مطار الرباط سلا (RBA)' },
          { value: 'cmn', label: 'مطار الدار البيضاء (CMN)' },
          { value: 'other', label: 'مدينة أخرى (مراكش، فاس…)' },
          { value: 'unsure', label: 'لم أقرر بعد' },
        ],
      },
      days: { title: 'كم يوماً؟', sub: 'يمكنك التغيير لاحقاً.', options: days('أيام') },
      group: {
        title: 'من يسافر؟',
        sub: 'لنضبط إيقاع الرحلة.',
        options: [
          { value: 'solo', label: 'وحدي' },
          { value: 'couple', label: 'زوجان' },
          { value: 'family', label: 'عائلة مع أطفال' },
          { value: 'friends', label: 'أصدقاء' },
        ],
      },
      interests: {
        title: 'ماذا تحب؟',
        sub: 'اختر ما تشاء.',
        options: [
          { value: 'medina', label: 'المدن العتيقة والثقافة' },
          { value: 'desert', label: 'صحراء مرزوكة' },
          { value: 'beach', label: 'الشواطئ والمحيط' },
          { value: 'mountains', label: 'الجبال والطبيعة' },
          { value: 'food', label: 'الأكل والطبخ' },
          { value: 'shopping', label: 'الأسواق والتسوق' },
        ],
      },
      budget: {
        title: 'ما هي ميزانيتك؟',
        sub: 'للإقامة والأكل والأنشطة.',
        options: [
          { value: 'budget', label: 'محدودة', sub: 'دور ضيافة بسيطة وأكل محلي' },
          { value: 'mid', label: 'متوسطة', sub: 'رياضات وفنادق جميلة' },
          { value: 'luxury', label: 'فاخرة', sub: 'أفضل الرياضات والفنادق' },
        ],
      },
    },
    extraTitle: 'شيء آخر؟',
    extraSub: 'اختياري: تواريخك، مكان لا تريد تفويته، مناسبة خاصة…',
    extraPlaceholder: 'مثلاً: شهر عسل في ماي، نريد زيارة شفشاون',
    otherSub: 'أخبرنا أين تهبط، وأي شيء آخر يهمك.',
    otherPlaceholder: 'مثلاً: نصل إلى مراكش في ماي ونريد الصحراء',
    freeTitle: 'حدثنا عن رحلتك',
    freeSub: 'اكتب كما تكتب لصديق، ونحن نكمل الباقي.',
    freePlaceholder: 'مثلاً: 8 أيام في ماي، زوجان، نصل إلى الرباط، نريد شفشاون والصحراء',
    create: 'أنشئ برنامجي',
    writing: 'نكتب برنامجك…',
    dayReady: (n) => `اليوم ${n} جاهز…`,
    ready: 'برنامجك جاهز',
    stats: { days: 'أيام', cities: 'محطات', km: 'كلم', activities: 'نصائح' },
    day: 'اليوم',
    noDrive: 'بدون قيادة',
    drive: (km, h) => [km ? `~${km} كلم` : '', h ? `~${h} س` : ''].filter(Boolean).join(' · '),
    tipsTitle: 'نصائحنا المحلية لهذا اليوم',
    sleep: 'المبيت',
    eat: 'العشاء',
    read: 'اقرأ',
    bookToday: 'احجز لهذا اليوم',
    via: 'عبر GetYourGuide',
    moreActivities: 'أنشطة أخرى',
    activitiesLater: 'تظهر الأنشطة عند اكتمال البرنامج.',
    peace: {
      title: 'قبل الوصول: سافر وأنت مطمئن',
      intro: 'القيادة في المغرب سهلة والناس مضيافون. هذه الأمور البسيطة تجعل اليوم الأول بلا توتر.',
      items: [
        { title: 'الوثائق', text: 'جواز السفر ورخصة السياقة في حقيبة اليد' },
        { title: 'شريحة الهاتف', text: 'اشترِ شريحة محلية في المطار للخرائط وواتساب' },
        { title: 'النقود', text: 'بعض الدراهم للمقاهي والمواقف والمحلات الصغيرة' },
        { title: 'أرقام مفيدة', text: 'الشرطة 19 · الدرك 177 · الإسعاف 15' },
      ],
      book: 'جاهز للحجز؟ راسلنا على واتساب لحجز سيارتك أو جولة، ونؤكد لك التواريخ ومكان الاستلام.',
    },
    car: { label: 'السيارة المناسبة لهذه الرحلة', book: 'احجز هذه السيارة على واتساب', note: 'تُضاف رحلتك إلى الرسالة' },
    expert: 'أرسل برنامجي إلى خبير محلي',
    pdf: 'حفظ PDF',
    copy: 'نسخ البرنامج',
    copied: 'تم النسخ',
    restart: 'ابدأ من جديد',
    budgetTitle: 'ميزانية تقريبية',
    chat: {
      title: 'عدّل برنامجك',
      chips: ['إيقاع أهدأ', 'أرخص', 'أضف يوماً', 'أضف الصحراء'],
      placeholder: 'اطلب أي تعديل…',
      send: 'إرسال',
      updating: 'نحدّث برنامجك…',
    },
    error: 'تعذر على المخطط الرد الآن. حاول مرة أخرى.',
    retry: 'حاول مجدداً',
    disclaimer: 'برنامج كتبه الذكاء الاصطناعي كنقطة انطلاق. تحقق من أوقات الفتح محلياً. يؤكد فريقنا حجز السيارة على واتساب.',
    airport: { rba: 'مطار الرباط سلا', cmn: 'مطار الدار البيضاء', other: 'مطار الرباط سلا أو الدار البيضاء', unsure: 'مطار الرباط سلا' },
    waCar: (car, title, d, airport) =>
      `مرحباً، أريد حجز ${car} لرحلتي "${title}" (${d} أيام، الاستلام في ${airport}). تواريخي هي: `,
    waExpert: 'مرحباً، هذا برنامج رحلتي من MoroccoForYou. هل يمكنكم مساعدتي في حجزه؟',
  },
};
