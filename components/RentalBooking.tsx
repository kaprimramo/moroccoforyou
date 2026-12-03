'use client';

import { useMemo, useState } from 'react';
import { CARS } from '@/lib/cars';
import { whatsappLink } from '@/lib/whatsapp';
import type { Locale } from '@/lib/i18n';

// Booking block of the airport rental pages, Rabat-Salé (RBA) and
// Casablanca (CMN) (design "V3"):
// dark hero, picker (optional car → dates → name), trust badges and a sticky
// bar on phones. No prices on purpose: they change with the season and are
// confirmed on WhatsApp for the customer's dates.

type Copy = {
  sub: string;
  cta: string;
  stats: [string, string][];
  ratingLabel: string;
  steps: [string, string, string];
  chooseCar: string;
  yourDates: string;
  pickup: string;
  return: string;
  name: string;
  namePlaceholder: string;
  sumCar: string;
  sumPickup: string;
  sumPrice: string;
  sumPriceValue: string;
  noCar: string;
  anyCar: string;
  send: string;
  sendNote: string;
  selected: string;
  category: Record<string, string>;
  transmission: Record<string, string>;
  badgesTitle: string;
  badges: [string, string][];
  message: (where: string, car: string, pickup: string, ret: string, name: string) => string;
};

const COPY: Record<Locale, Copy> = {
  en: {
    sub: 'Meet our agent with your name on a sign. Keys in about 15 minutes.',
    cta: 'Get my quote',
    stats: [['15 min', 'to your keys'], ['24/7', 'at arrivals'], ['Unlimited', 'kilometres']],
    ratingLabel: '600+ travelers',
    steps: ['1 Car', '2 Dates', '3 Send'],
    chooseCar: 'Choose your car',
    yourDates: 'Your dates',
    pickup: 'Pick-up',
    return: 'Return',
    name: 'Your name',
    namePlaceholder: 'e.g. Sarah Martin',
    sumCar: 'Car',
    sumPickup: 'Pick-up',
    sumPrice: 'Price',
    sumPriceValue: 'Sent with your quote',
    noCar: 'Any car (we suggest one)',
    anyCar: 'Any car, please suggest one',
    send: 'Send on WhatsApp',
    sendNote: 'No payment now · reply in under 1 hour',
    selected: 'Selected',
    category: { economy: 'Economy', compact: 'Compact', suv: 'SUV 4x4', premium: 'Premium', van: 'Van' },
    transmission: { manual: 'manual', automatic: 'automatic' },
    badgesTitle: 'Why travelers book with us',
    badges: [
      ['Insurance included', 'Basic cover in every rental'],
      ['No payment now', 'Pay only after confirmation'],
      ['Unlimited km', 'Drive anywhere in Morocco'],
      ['Meet & greet', 'Your name on a sign at RBA'],
      ['Reply in under 1h', 'Every day, 7 days a week'],
      ['EN · FR · AR', 'Talk to us in your language'],
    ],
    message: (where, car, p, r, n) =>
      [
        `Hi MoroccoForYou Cars! I’d like a quote at ${where}.`,
        n ? `Name: ${n}` : '',
        `Car: ${car}`,
        `Pick-up: ${p}`,
        `Return: ${r}`,
        'Please send availability and price.',
      ].filter(Boolean).join('\n'),
  },
  fr: {
    sub: 'Notre agent vous attend avec votre nom sur une pancarte. Les clés en 15 minutes environ.',
    cta: 'Obtenir mon devis',
    stats: [['15 min', 'pour vos clés'], ['24h/24', 'aux arrivées'], ['Illimité', 'kilométrage']],
    ratingLabel: '600+ voyageurs',
    steps: ['1 Voiture', '2 Dates', '3 Envoi'],
    chooseCar: 'Choisissez votre voiture',
    yourDates: 'Vos dates',
    pickup: 'Départ',
    return: 'Retour',
    name: 'Votre nom',
    namePlaceholder: 'ex. Sarah Martin',
    sumCar: 'Voiture',
    sumPickup: 'Remise',
    sumPrice: 'Prix',
    sumPriceValue: 'Envoyé avec votre devis',
    noCar: 'Peu importe (on vous conseille)',
    anyCar: 'Peu importe, conseillez-moi',
    send: 'Envoyer sur WhatsApp',
    sendNote: 'Aucun paiement maintenant · réponse en moins d’1 h',
    selected: 'Sélection',
    category: { economy: 'Citadine', compact: 'Compacte', suv: 'SUV 4x4', premium: 'Premium', van: 'Van' },
    transmission: { manual: 'manuelle', automatic: 'automatique' },
    badgesTitle: 'Pourquoi les voyageurs réservent chez nous',
    badges: [
      ['Assurance incluse', 'Couverture de base sur chaque location'],
      ['Aucun paiement maintenant', 'Vous payez après confirmation'],
      ['Kilométrage illimité', 'Roulez partout au Maroc'],
      ['Accueil personnalisé', 'Votre nom sur une pancarte à RBA'],
      ['Réponse en moins d’1 h', 'Tous les jours, 7j/7'],
      ['EN · FR · AR', 'Parlez-nous dans votre langue'],
    ],
    message: (where, car, p, r, n) =>
      [
        `Bonjour MoroccoForYou Cars ! Je souhaite un devis : ${where}.`,
        n ? `Nom : ${n}` : '',
        `Voiture : ${car}`,
        `Départ : ${p}`,
        `Retour : ${r}`,
        'Merci de m’envoyer la disponibilité et le prix.',
      ].filter(Boolean).join('\n'),
  },
  ar: {
    sub: 'يستقبلك وكيلنا ولافتة تحمل اسمك. تستلم المفاتيح في نحو 15 دقيقة.',
    cta: 'اطلب عرض السعر',
    stats: [['15 دقيقة', 'لاستلام المفاتيح'], ['24/7', 'في صالة الوصول'], ['غير محدودة', 'الكيلومترات']],
    ratingLabel: 'أكثر من 600 مسافر',
    steps: ['1 السيارة', '2 التواريخ', '3 الإرسال'],
    chooseCar: 'اختر سيارتك',
    yourDates: 'تواريخك',
    pickup: 'الاستلام',
    return: 'الإرجاع',
    name: 'اسمك',
    namePlaceholder: 'مثال: سارة أحمد',
    sumCar: 'السيارة',
    sumPickup: 'الاستلام',
    sumPrice: 'السعر',
    sumPriceValue: 'يُرسل مع العرض',
    noCar: 'أي سيارة (نقترح لك)',
    anyCar: 'أي سيارة، اقترحوا لي',
    send: 'أرسل عبر واتساب',
    sendNote: 'بدون دفع الآن · رد خلال أقل من ساعة',
    selected: 'اختيارك',
    category: { economy: 'اقتصادية', compact: 'مدمجة', suv: 'دفع رباعي', premium: 'فاخرة', van: 'فان' },
    transmission: { manual: 'يدوي', automatic: 'أوتوماتيك' },
    badgesTitle: 'لماذا يحجز المسافرون معنا',
    badges: [
      ['التأمين مشمول', 'تغطية أساسية في كل تأجير'],
      ['بدون دفع الآن', 'تدفع بعد التأكيد فقط'],
      ['كيلومترات غير محدودة', 'تجول في كل المغرب'],
      ['استقبال شخصي', 'اسمك على لافتة في المطار'],
      ['رد خلال أقل من ساعة', 'كل يوم، 7 أيام في الأسبوع'],
      ['EN · FR · AR', 'تحدث معنا بلغتك'],
    ],
    message: (where, car, p, r, n) =>
      [
        `مرحبًا MoroccoForYou Cars! أريد عرض سعر: ${where}.`,
        n ? `الاسم: ${n}` : '',
        `السيارة: ${car}`,
        `الاستلام: ${p}`,
        `الإرجاع: ${r}`,
        'أرجو إرسال التوفر والسعر.',
      ].filter(Boolean).join('\n'),
  },
};


type Airport = 'RBA' | 'CMN';
type AirportCopy = { chip: string; pickupValue: string; meetSub: string; where: string };

const AIRPORTS: Record<Airport, Record<Locale, AirportCopy>> = {
  RBA: {
    en: { chip: 'Agents at Rabat-Salé arrivals', pickupValue: 'RBA arrivals hall', meetSub: 'Your name on a sign at RBA', where: 'Rabat-Salé Airport (RBA)' },
    fr: { chip: 'Agents aux arrivées de Rabat-Salé', pickupValue: 'Hall des arrivées RBA', meetSub: 'Votre nom sur une pancarte à RBA', where: 'aéroport Rabat-Salé (RBA)' },
    ar: { chip: 'وكلاؤنا في صالة الوصول بالرباط-سلا', pickupValue: 'صالة الوصول RBA', meetSub: 'اسمك على لافتة في مطار الرباط-سلا', where: 'مطار الرباط-سلا (RBA)' },
  },
  CMN: {
    en: { chip: 'Agents at Casablanca arrivals', pickupValue: 'CMN arrivals hall', meetSub: 'Your name on a sign at CMN', where: 'Casablanca Mohammed V Airport (CMN)' },
    fr: { chip: 'Agents aux arrivées de Casablanca', pickupValue: 'Hall des arrivées CMN', meetSub: 'Votre nom sur une pancarte à CMN', where: 'aéroport Mohammed V de Casablanca (CMN)' },
    ar: { chip: 'وكلاؤنا في صالة الوصول بالدار البيضاء', pickupValue: 'صالة الوصول CMN', meetSub: 'اسمك على لافتة في مطار محمد الخامس', where: 'مطار محمد الخامس بالدار البيضاء (CMN)' },
  },
};

const ICONS = [
  <path key="a" d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z M9 12l2 2 4-4" />,
  <path key="b" d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M3 10h18" />,
  <path key="c" d="M6 21L9 3M18 21L15 3M12 6v2M12 11v2M12 16v2" />,
  <path key="d" d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />,
  <path key="e" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2" />,
  <path key="f" d="M4 5h16v11H9l-5 4z" />,
];

function Star() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="#F5B301" aria-hidden="true">
      <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" />
    </svg>
  );
}

function WaIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6z" />
    </svg>
  );
}

function dayISO(offset: number) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

export function RentalBooking({ locale, title, airport = 'RBA' }: { locale: Locale; title: string; airport?: Airport }) {
  const c = COPY[locale];
  const a = AIRPORTS[airport][locale];
  const [carId, setCarId] = useState<string | null>(null);
  const [touchedDates, setTouchedDates] = useState(false);
  const [pickup, setPickup] = useState(() => `${dayISO(1)}T14:00`);
  const [ret, setRet] = useState(() => `${dayISO(6)}T10:00`);
  const [name, setName] = useState('');

  const car = CARS.find((x) => x.id === carId);
  // The car is optional: a customer can send dates and name only, and we
  // suggest a car on WhatsApp.
  const done = [Boolean(car), touchedDates, name.trim() !== ''];
  const progress = Math.max(1, done.filter(Boolean).length) / 3;
  const carName = car ? car.name : c.noCar;
  const href = useMemo(
    () => whatsappLink(c.message(a.where, car ? car.name : c.anyCar, pickup.replace('T', ' '), ret.replace('T', ' '), name.trim())),
    [c, a, car, pickup, ret, name],
  );

  return (
    <div>
      <section className="bg-brand-night text-white">
        <div className="mx-auto max-w-5xl px-4 pb-16 pt-8 md:pb-24 md:pt-12">
          <p className="rba-chip inline-flex items-center gap-2 rounded-full border border-white/30 py-1.5 pe-3 ps-2.5 text-xs font-bold uppercase tracking-wider">
            <span className="rba-dot h-2 w-2 rounded-full bg-[#3DDC84]" />
            <span className="rba-shine">{a.chip}</span>
          </p>
          <h1 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">{title}</h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#C9CFDA] md:text-lg">{c.sub}</p>
          <div className="rba-up mt-4 inline-flex items-center gap-2.5 rounded-xl bg-white/10 px-3 py-2">
            <span role="img" aria-label="4.9 / 5" className="inline-flex gap-0.5">
              <Star /><Star /><Star /><Star /><Star />
            </span>
            <span className="text-sm font-extrabold">4.9</span>
            <span className="text-[13px] text-[#C9CFDA]">· {c.ratingLabel}</span>
          </div>
          <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-center">
            <a
              href="#rba-book"
              className="flex h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#25A162] px-6 text-base font-bold text-white hover:bg-[#1E8A53] md:w-auto"
            >
              <WaIcon />
              {c.cta}
            </a>
            <div className="grid grid-cols-3 gap-2 text-center md:w-[420px]">
              {c.stats.map(([big, small]) => (
                <div key={small} className="rounded-xl border border-[#2A3950] px-1 py-2.5">
                  <p className="text-base font-extrabold">{big}</p>
                  <p className="mt-0.5 text-[11px] text-[#C9CFDA]">{small}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="rba-book" className="relative mx-3 -mt-10 scroll-mt-20 rounded-2xl border border-[#E6E9EF] bg-white p-4 text-brand-night shadow-[0_10px_24px_rgba(15,27,45,0.08)] md:mx-auto md:max-w-4xl md:p-6">
        <div className="flex justify-between text-xs font-bold text-[#5B6575]">
          {c.steps.map((s, i) => (
            <span key={s} className={done[i] ? 'text-brand-night' : undefined}>
              {s}
            </span>
          ))}
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded bg-[#EEF0F4]">
          <div className="h-1 bg-brand-terracotta transition-[width] duration-300" style={{ width: `${progress * 100}%` }} />
        </div>

        <h2 className="mt-4 text-base font-extrabold">{c.chooseCar}</h2>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5 md:grid-cols-3">
          {CARS.map((x) => {
            const on = x.id === carId;
            return (
              <button
                key={x.id}
                type="button"
                aria-pressed={on}
                onClick={() => setCarId(x.id)}
                className={`rounded-xl border-2 bg-white p-2 text-start transition active:scale-[.97] ${on ? 'border-brand-terracotta' : 'border-[#E6E9EF] hover:border-brand-night/30'}`}
              >
                <span className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-[#EEF0F4]">
                  <img src={x.image} alt={x.name} width={400} height={300} loading="lazy" className="h-full w-full object-contain" />
                  {on && (
                    <span className="rba-check absolute end-1.5 top-1.5 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-brand-terracotta">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5" aria-hidden="true">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                  )}
                </span>
                <span className="mt-2 block text-sm font-bold">{x.name}</span>
                <span className="mt-0.5 block text-xs text-[#5B6575]">
                  {c.category[x.category]} · {c.transmission[x.transmission]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-2xl bg-brand-night p-4 text-white">
          <h2 className="text-base font-extrabold">{c.yourDates}</h2>
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-xs font-bold text-[#C9CFDA]">
              {c.pickup}
              <input
                type="datetime-local"
                value={pickup}
                onChange={(e) => { setPickup(e.target.value); setTouchedDates(true); }}
                onFocus={() => setTouchedDates(true)}
                className="box-border h-[46px] w-full min-w-0 max-w-full appearance-none rounded-lg border-0 bg-white px-3 text-[15px] text-brand-night"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs font-bold text-[#C9CFDA]">
              {c.return}
              <input
                type="datetime-local"
                value={ret}
                onChange={(e) => { setRet(e.target.value); setTouchedDates(true); }}
                onFocus={() => setTouchedDates(true)}
                className="box-border h-[46px] w-full min-w-0 max-w-full appearance-none rounded-lg border-0 bg-white px-3 text-[15px] text-brand-night"
              />
            </label>
          </div>
          <label className="mt-2.5 flex flex-col gap-1 text-xs font-bold text-[#C9CFDA]">
            {c.name}
            <input
              type="text"
              value={name}
              autoComplete="name"
              onChange={(e) => setName(e.target.value)}
              placeholder={c.namePlaceholder}
              className="h-[46px] w-full rounded-lg border-0 px-3 text-[15px] text-brand-night"
            />
          </label>
          <dl className="mt-4 space-y-1 rounded-xl bg-[#16243A] px-3.5 py-3 text-sm">
            <div className="flex justify-between gap-3"><dt className="text-[#C9CFDA]">{c.sumCar}</dt><dd className="font-bold">{carName}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-[#C9CFDA]">{c.sumPickup}</dt><dd className="font-bold">{a.pickupValue}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-[#C9CFDA]">{c.sumPrice}</dt><dd className="font-bold">{c.sumPriceValue}</dd></div>
          </dl>
          <a
            href={href}
            target="_blank"
            rel="noopener"
            className="mt-3.5 flex h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#25A162] text-base font-bold text-white hover:bg-[#1E8A53]"
          >
            <WaIcon />
            {c.send}
          </a>
          <p className="mt-2 text-center text-xs text-[#C9CFDA]">{c.sendNote}</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pt-8">
        <h2 className="text-base font-extrabold text-brand-night md:text-xl">{c.badgesTitle}</h2>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5 md:grid-cols-3">
          {c.badges.map(([title, rawSub], i) => {
            const sub = i === 3 ? a.meetSub : rawSub;
            return (
            <div key={title} className="flex items-start gap-2.5 rounded-xl border border-[#E6E9EF] bg-white p-3">
              <span className="flex h-[34px] w-[34px] flex-none items-center justify-center rounded-lg bg-[#E8F3EF]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B5E4D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {ICONS[i]}
                </svg>
              </span>
              <span>
                <span className="block text-[13px] font-extrabold text-brand-night">{title}</span>
                <span className="mt-0.5 block text-xs text-[#5B6575]">{sub}</span>
              </span>
            </div>
            );
          })}
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-[#E6E9EF] bg-white px-4 py-3 md:hidden">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] uppercase tracking-wider text-[#5B6575]">{c.selected}</p>
          <p className="truncate text-[15px] font-extrabold text-brand-night">{carName}</p>
        </div>
        <a href={href} target="_blank" rel="noopener" className="flex h-12 flex-none items-center rounded-xl bg-[#25A162] px-4 font-bold text-white">
          {c.cta}
        </a>
      </div>
    </div>
  );
}
