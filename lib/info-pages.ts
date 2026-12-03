import type { Locale } from './i18n';

/** Content for the trust pages (About, Contact, Privacy). Body strings accept
 * the same inline tags as blog content (`<a>`, `<strong>`, `<em>`, `<br>`). */

export type InfoPageKey = 'about' | 'contact' | 'privacy';

export type InfoPage = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  updatedLabel: string;
};

export const INFO_PAGE_PATHS: Record<InfoPageKey, string> = {
  about: '/about/',
  contact: '/contact/',
  privacy: '/privacy/',
};

/** Last real content change, shown on the page and used in the sitemap. */
export const INFO_PAGES_UPDATED = '2026-12-03';

const WA = 'https://wa.me/212634276534';
const EMAIL = 'hello@moroccoforyou.com';

export const INFO_PAGES: Record<InfoPageKey, Record<Locale, InfoPage>> = {
  about: {
    en: {
      metaTitle: 'About MoroccoForYou — Car Rental at Rabat & Casablanca Airports',
      metaDescription:
        'Who runs MoroccoForYou: a Morocco-based car rental and travel service with its base in Casablanca, delivering cars to Rabat-Salé (RBA) and Casablanca (CMN) airports.',
      eyebrow: 'About us',
      title: 'About MoroccoForYou',
      intro:
        'MoroccoForYou is a small Morocco-based business run by <strong>Omar L.</strong>, who lives in the Casablanca area. We rent cars to travellers arriving at <strong>Rabat-Salé Airport (RBA)</strong> and <strong>Casablanca Mohammed V Airport (CMN)</strong>, and we publish free travel guides in English, French and Arabic.',
      sections: [
        {
          heading: 'What we do',
          paragraphs: [
            'Our base is in Casablanca, and we deliver cars to Rabat-Salé Airport, where the car is handed over to you at the arrivals exit. You book and confirm on WhatsApp, with no counter queue. See <a href="/rent-a-car/rabat-airport/">car rental at Rabat-Salé Airport</a> and <a href="/rent-a-car/casablanca-airport/">car rental at Casablanca Airport</a>.',
            'We also write practical guides on driving in Morocco, airport transfers, road trips from Rabat and Casablanca, and the main cities. They are free to read on <a href="/blog/">our blog</a>.',
          ],
        },
        {
          heading: 'How we write our guides',
          paragraphs: [
            'Every guide answers the main question first, then gives the details in tables and short FAQs. Distances, driving times, tolls and fares come from official sources where they exist, such as the national motorway company ADM, the airports authority ONDA and the rail operator ONCF, and from our own trips.',
            'Prices in Morocco change often, so we give realistic ranges and say so when a figure may have moved. Each article shows the date it was last updated. If you spot something out of date, tell us on WhatsApp and we will correct it.',
          ],
        },
        {
          heading: 'Our AI trip planner',
          paragraphs: [
            'The <a href="/planner/">trip planner</a> uses an AI model from OpenAI, guided by our own instructions about Moroccan routes, distances and travel times. It is a planning aid: always check opening hours and prices before you travel, and ask us on WhatsApp if you have a doubt.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [
            `WhatsApp: <a href="${WA}">+212 634 276 534</a><br>Email: <a href="mailto:${EMAIL}">${EMAIL}</a><br>Languages: English, French, Arabic. More on our <a href="/contact/">contact page</a>.`,
          ],
        },
      ],
      updatedLabel: 'Last updated',
    },
    fr: {
      metaTitle: 'À propos de MoroccoForYou — Location aux aéroports de Rabat et Casablanca',
      metaDescription:
        'Qui est derrière MoroccoForYou : un service de location de voiture et de voyage basé à Casablanca, avec livraison aux aéroports Rabat-Salé (RBA) et Casablanca (CMN).',
      eyebrow: 'À propos',
      title: 'À propos de MoroccoForYou',
      intro:
        'MoroccoForYou est une petite entreprise marocaine dirigée par <strong>Omar L.</strong>, qui vit dans la région de Casablanca. Nous louons des voitures aux voyageurs qui arrivent à l’<strong>aéroport Rabat-Salé (RBA)</strong> et à l’<strong>aéroport Mohammed V de Casablanca (CMN)</strong>, et nous publions des guides de voyage gratuits en anglais, français et arabe.',
      sections: [
        {
          heading: 'Ce que nous faisons',
          paragraphs: [
            'Notre base est à Casablanca et nous livrons les voitures à l’aéroport Rabat-Salé, où la voiture vous est remise à la sortie des arrivées. Réservation et confirmation sur WhatsApp, sans file au comptoir. Voir la <a href="/fr/rent-a-car/rabat-airport/">location voiture aéroport Rabat-Salé</a> et la <a href="/fr/rent-a-car/casablanca-airport/">location à l’aéroport de Casablanca</a>.',
            'Nous écrivons aussi des guides pratiques sur la conduite au Maroc, les transferts depuis les aéroports, les road trips depuis Rabat et Casablanca et les grandes villes. Ils sont gratuits sur <a href="/fr/blog/">notre blog</a>.',
          ],
        },
        {
          heading: 'Comment nous écrivons nos guides',
          paragraphs: [
            'Chaque guide répond d’abord à la question principale, puis donne les détails dans des tableaux et une courte FAQ. Les distances, temps de route, péages et tarifs viennent des sources officielles quand elles existent, comme la société des autoroutes ADM, l’office des aéroports ONDA et l’ONCF, et de nos propres trajets.',
            'Les prix changent souvent au Maroc : nous donnons des fourchettes réalistes et le signalons quand un chiffre peut avoir bougé. Chaque article indique sa date de mise à jour. Si vous voyez une information dépassée, écrivez-nous sur WhatsApp et nous la corrigerons.',
          ],
        },
        {
          heading: 'Notre planificateur IA',
          paragraphs: [
            'Le <a href="/fr/planner/">planificateur de voyage</a> utilise un modèle d’IA d’OpenAI, guidé par nos propres consignes sur les routes, distances et temps de trajet au Maroc. C’est une aide à la préparation : vérifiez toujours les horaires et les prix avant de partir, et posez-nous vos questions sur WhatsApp.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [
            `WhatsApp : <a href="${WA}">+212 634 276 534</a><br>E-mail : <a href="mailto:${EMAIL}">${EMAIL}</a><br>Langues : anglais, français, arabe. Plus d’infos sur notre <a href="/fr/contact/">page contact</a>.`,
          ],
        },
      ],
      updatedLabel: 'Dernière mise à jour',
    },
    ar: {
      metaTitle: 'من نحن — MoroccoForYou لتأجير السيارات في مطاري الرباط والدار البيضاء',
      metaDescription:
        'من يقف وراء MoroccoForYou: خدمة مغربية لتأجير السيارات والسفر مقرها الدار البيضاء، مع توصيل السيارات إلى مطار الرباط-سلا (RBA) ومطار الدار البيضاء (CMN).',
      eyebrow: 'من نحن',
      title: 'من نحن — MoroccoForYou',
      intro:
        'MoroccoForYou مشروع مغربي صغير يديره <strong>عمر ل.</strong> المقيم في منطقة الدار البيضاء. نؤجر السيارات للمسافرين القادمين إلى <strong>مطار الرباط-سلا (RBA)</strong> و<strong>مطار محمد الخامس بالدار البيضاء (CMN)</strong>، وننشر أدلة سفر مجانية بالإنجليزية والفرنسية والعربية.',
      sections: [
        {
          heading: 'ماذا نقدم',
          paragraphs: [
            'مقرنا في الدار البيضاء، ونوصل السيارات إلى مطار الرباط-سلا حيث نسلّمك السيارة عند مخرج الوصول. الحجز والتأكيد عبر واتساب، دون طوابير عند الشباك. اطلع على <a href="/ar/rent-a-car/rabat-airport/">تأجير السيارات في مطار الرباط-سلا</a> و<a href="/ar/rent-a-car/casablanca-airport/">تأجير السيارات في مطار الدار البيضاء</a>.',
            'نكتب أيضًا أدلة عملية عن القيادة في المغرب، والتنقل من المطارات، والرحلات البرية من الرباط والدار البيضاء، والمدن الكبرى. كلها مجانية على <a href="/ar/blog/">مدونتنا</a>.',
          ],
        },
        {
          heading: 'كيف نكتب أدلتنا',
          paragraphs: [
            'كل دليل يجيب أولًا عن السؤال الرئيسي، ثم يقدم التفاصيل في جداول وأسئلة شائعة قصيرة. المسافات وأوقات القيادة ورسوم الطرق السيارة والأسعار مأخوذة من المصادر الرسمية حين توجد، مثل الشركة الوطنية للطرق السيارة ADM والمكتب الوطني للمطارات ONDA والمكتب الوطني للسكك الحديدية ONCF، ومن رحلاتنا الخاصة.',
            'الأسعار في المغرب تتغير كثيرًا، لذلك نقدم نطاقات واقعية وننبه عندما يكون رقم ما قد تغير. كل مقال يعرض تاريخ آخر تحديث. إذا لاحظت معلومة قديمة، راسلنا عبر واتساب وسنصححها.',
          ],
        },
        {
          heading: 'مخطط الرحلات بالذكاء الاصطناعي',
          paragraphs: [
            'يستخدم <a href="/ar/planner/">مخطط الرحلات</a> نموذج ذكاء اصطناعي من OpenAI، موجهًا بتعليماتنا الخاصة حول الطرق والمسافات وأوقات التنقل في المغرب. هو أداة مساعدة للتخطيط: تحقق دائمًا من أوقات الفتح والأسعار قبل السفر، واسألنا عبر واتساب عند الشك.',
          ],
        },
        {
          heading: 'التواصل',
          paragraphs: [
            `واتساب: <a href="${WA}">+212 634 276 534</a><br>البريد الإلكتروني: <a href="mailto:${EMAIL}">${EMAIL}</a><br>اللغات: الإنجليزية، الفرنسية، العربية. المزيد في <a href="/ar/contact/">صفحة التواصل</a>.`,
          ],
        },
      ],
      updatedLabel: 'آخر تحديث',
    },
  },
  contact: {
    en: {
      metaTitle: 'Contact MoroccoForYou — WhatsApp +212 634 276 534',
      metaDescription:
        'Contact MoroccoForYou for car rental at Rabat-Salé (RBA) or Casablanca (CMN) airport: WhatsApp +212 634 276 534 or hello@moroccoforyou.com. English, French, Arabic.',
      eyebrow: 'Contact',
      title: 'Contact us',
      intro:
        'The fastest way to reach us is <strong>WhatsApp</strong>. Send your flight details and dates, and we confirm the car, the price and the handover time.',
      sections: [
        {
          heading: 'WhatsApp and email',
          paragraphs: [
            `WhatsApp: <a href="${WA}">+212 634 276 534</a><br>Email: <a href="mailto:${EMAIL}">${EMAIL}</a>`,
            'We answer in English, French and Arabic.',
          ],
        },
        {
          heading: 'Where we operate',
          paragraphs: [
            'Our base is in Casablanca. We hand over cars at <a href="/rent-a-car/rabat-airport/">Rabat-Salé Airport (RBA)</a> and <a href="/rent-a-car/casablanca-airport/">Casablanca Mohammed V Airport (CMN)</a>. One-way rentals to other major cities are possible on request.',
          ],
        },
        {
          heading: 'What to send us',
          paragraphs: [
            'Your arrival airport and flight number, pickup and return dates and times, the type of car you want, and where you plan to drive. If you are not sure which car fits your route, tell us your plan and we will suggest one.',
          ],
        },
      ],
      updatedLabel: 'Last updated',
    },
    fr: {
      metaTitle: 'Contact MoroccoForYou — WhatsApp +212 634 276 534',
      metaDescription:
        'Contactez MoroccoForYou pour louer une voiture à l’aéroport Rabat-Salé (RBA) ou Casablanca (CMN) : WhatsApp +212 634 276 534 ou hello@moroccoforyou.com.',
      eyebrow: 'Contact',
      title: 'Nous contacter',
      intro:
        'Le plus rapide est <strong>WhatsApp</strong>. Envoyez votre vol et vos dates, nous confirmons la voiture, le prix et l’heure de remise.',
      sections: [
        {
          heading: 'WhatsApp et e-mail',
          paragraphs: [
            `WhatsApp : <a href="${WA}">+212 634 276 534</a><br>E-mail : <a href="mailto:${EMAIL}">${EMAIL}</a>`,
            'Nous répondons en français, anglais et arabe.',
          ],
        },
        {
          heading: 'Où nous intervenons',
          paragraphs: [
            'Notre base est à Casablanca. Nous remettons les voitures à l’<a href="/fr/rent-a-car/rabat-airport/">aéroport Rabat-Salé (RBA)</a> et à l’<a href="/fr/rent-a-car/casablanca-airport/">aéroport Mohammed V de Casablanca (CMN)</a>. La location aller simple vers d’autres grandes villes est possible sur demande.',
          ],
        },
        {
          heading: 'Ce qu’il faut nous envoyer',
          paragraphs: [
            'Votre aéroport d’arrivée et numéro de vol, les dates et heures de prise et de retour, le type de voiture souhaité et votre itinéraire. Si vous hésitez sur la voiture, décrivez votre trajet et nous vous conseillerons.',
          ],
        },
      ],
      updatedLabel: 'Dernière mise à jour',
    },
    ar: {
      metaTitle: 'اتصل بنا — MoroccoForYou واتساب ‎+212 634 276 534',
      metaDescription:
        'تواصل مع MoroccoForYou لتأجير سيارة في مطار الرباط-سلا (RBA) أو الدار البيضاء (CMN): واتساب ‎+212 634 276 534 أو hello@moroccoforyou.com.',
      eyebrow: 'اتصل بنا',
      title: 'اتصل بنا',
      intro:
        'أسرع طريقة للتواصل معنا هي <strong>واتساب</strong>. أرسل معلومات رحلتك وتواريخك، ونؤكد لك السيارة والسعر ووقت التسليم.',
      sections: [
        {
          heading: 'واتساب والبريد الإلكتروني',
          paragraphs: [
            `واتساب: <a href="${WA}">+212 634 276 534</a><br>البريد الإلكتروني: <a href="mailto:${EMAIL}">${EMAIL}</a>`,
            'نجيب بالعربية والفرنسية والإنجليزية.',
          ],
        },
        {
          heading: 'أين نعمل',
          paragraphs: [
            'مقرنا في الدار البيضاء. نسلّم السيارات في <a href="/ar/rent-a-car/rabat-airport/">مطار الرباط-سلا (RBA)</a> و<a href="/ar/rent-a-car/casablanca-airport/">مطار محمد الخامس بالدار البيضاء (CMN)</a>. الإيجار في اتجاه واحد نحو مدن كبرى أخرى ممكن عند الطلب.',
          ],
        },
        {
          heading: 'ماذا ترسل لنا',
          paragraphs: [
            'مطار الوصول ورقم الرحلة، وتواريخ وأوقات الاستلام والإرجاع، ونوع السيارة الذي تريده، ومسار رحلتك. إذا لم تكن متأكدًا من السيارة المناسبة، أخبرنا بمسارك وسنقترح عليك.',
          ],
        },
      ],
      updatedLabel: 'آخر تحديث',
    },
  },
  privacy: {
    en: {
      metaTitle: 'Privacy Policy — MoroccoForYou',
      metaDescription:
        'How MoroccoForYou handles your data: WhatsApp bookings, Google Analytics, the AI trip planner (OpenAI) and third-party widgets, and how to ask for access or deletion.',
      eyebrow: 'Privacy',
      title: 'Privacy policy',
      intro:
        'This page explains what information MoroccoForYou collects when you use www.moroccoforyou.com or contact us, why, and what you can ask us to do with it.',
      sections: [
        {
          heading: 'Information you send us',
          paragraphs: [
            'When you contact us on WhatsApp or by email to book a car, we receive what you send: usually your name, phone number, flight details and rental dates, and at pickup the documents needed for the rental (driving licence and passport or ID). We use this only to answer you and to manage your rental. WhatsApp messages are also handled by WhatsApp (Meta) under its own privacy policy.',
          ],
        },
        {
          heading: 'Analytics',
          paragraphs: [
            'The site uses Google Analytics to count visits and see which pages are read. Google Analytics uses cookies and receives technical data such as your browser, device, approximate location and the pages you view. We use these statistics to improve the site, not to identify you.',
          ],
        },
        {
          heading: 'AI trip planner',
          paragraphs: [
            'If you use the <a href="/planner/">trip planner</a>, the text you type is sent to OpenAI to generate the answer. Do not enter passport numbers, card details or other sensitive information in the planner.',
          ],
        },
        {
          heading: 'Third-party content and hosting',
          paragraphs: [
            'Some pages load content from partners, such as the GetYourGuide activity widget and Google Maps, which may set their own cookies. Links to partner sites (for example hotels or tours) are covered by those sites’ own policies. The site is hosted by Vercel, which keeps standard server logs.',
          ],
        },
        {
          heading: 'Your choices and rights',
          paragraphs: [
            `We do not sell your data. You can ask us what information we hold about you, or ask us to correct or delete it, by writing to <a href="mailto:${EMAIL}">${EMAIL}</a> or on <a href="${WA}">WhatsApp</a>. You can also block or delete cookies in your browser settings.`,
          ],
        },
      ],
      updatedLabel: 'Last updated',
    },
    fr: {
      metaTitle: 'Politique de confidentialité — MoroccoForYou',
      metaDescription:
        'Comment MoroccoForYou traite vos données : réservations WhatsApp, Google Analytics, planificateur IA (OpenAI), widgets tiers, et comment demander l’accès ou la suppression.',
      eyebrow: 'Confidentialité',
      title: 'Politique de confidentialité',
      intro:
        'Cette page explique quelles informations MoroccoForYou recueille lorsque vous utilisez www.moroccoforyou.com ou nous contactez, pourquoi, et ce que vous pouvez nous demander.',
      sections: [
        {
          heading: 'Les informations que vous nous envoyez',
          paragraphs: [
            'Quand vous nous contactez sur WhatsApp ou par e-mail pour louer une voiture, nous recevons ce que vous envoyez : en général votre nom, votre numéro, votre vol et vos dates, puis à la remise les documents nécessaires à la location (permis et passeport ou carte d’identité). Nous les utilisons uniquement pour vous répondre et gérer la location. Les messages WhatsApp sont aussi traités par WhatsApp (Meta) selon sa propre politique.',
          ],
        },
        {
          heading: 'Mesure d’audience',
          paragraphs: [
            'Le site utilise Google Analytics pour compter les visites et voir quelles pages sont lues. Google Analytics utilise des cookies et reçoit des données techniques comme votre navigateur, votre appareil, votre localisation approximative et les pages consultées. Ces statistiques servent à améliorer le site, pas à vous identifier.',
          ],
        },
        {
          heading: 'Planificateur IA',
          paragraphs: [
            'Si vous utilisez le <a href="/fr/planner/">planificateur</a>, le texte saisi est envoyé à OpenAI pour générer la réponse. N’y saisissez pas de numéro de passeport, de carte bancaire ou d’autre information sensible.',
          ],
        },
        {
          heading: 'Contenus tiers et hébergement',
          paragraphs: [
            'Certaines pages chargent des contenus de partenaires, comme le widget d’activités GetYourGuide et Google Maps, qui peuvent déposer leurs propres cookies. Les liens vers des sites partenaires (hôtels, excursions) relèvent de leurs propres politiques. Le site est hébergé par Vercel, qui conserve des journaux serveur standards.',
          ],
        },
        {
          heading: 'Vos choix et vos droits',
          paragraphs: [
            `Nous ne vendons pas vos données. Vous pouvez nous demander quelles informations nous détenons sur vous, les faire corriger ou supprimer, en écrivant à <a href="mailto:${EMAIL}">${EMAIL}</a> ou sur <a href="${WA}">WhatsApp</a>. Vous pouvez aussi bloquer ou supprimer les cookies dans votre navigateur.`,
          ],
        },
      ],
      updatedLabel: 'Dernière mise à jour',
    },
    ar: {
      metaTitle: 'سياسة الخصوصية — MoroccoForYou',
      metaDescription:
        'كيف تتعامل MoroccoForYou مع بياناتك: الحجز عبر واتساب، Google Analytics، مخطط الرحلات بالذكاء الاصطناعي (OpenAI)، والأدوات الخارجية، وكيف تطلب الاطلاع أو الحذف.',
      eyebrow: 'الخصوصية',
      title: 'سياسة الخصوصية',
      intro:
        'توضح هذه الصفحة المعلومات التي تجمعها MoroccoForYou عند استخدامك لموقع www.moroccoforyou.com أو تواصلك معنا، ولماذا، وما الذي يمكنك أن تطلبه منا.',
      sections: [
        {
          heading: 'المعلومات التي ترسلها لنا',
          paragraphs: [
            'عندما تتواصل معنا عبر واتساب أو البريد الإلكتروني لحجز سيارة، نستلم ما ترسله: عادة اسمك ورقم هاتفك ومعلومات رحلتك وتواريخ الإيجار، ثم عند التسليم الوثائق اللازمة للإيجار (رخصة السياقة وجواز السفر أو البطاقة الوطنية). نستعملها فقط للرد عليك وتدبير الإيجار. تُعالَج رسائل واتساب أيضًا من طرف واتساب (Meta) وفق سياستها الخاصة.',
          ],
        },
        {
          heading: 'قياس الزيارات',
          paragraphs: [
            'يستخدم الموقع Google Analytics لعدّ الزيارات ومعرفة الصفحات المقروءة. يستعمل Google Analytics ملفات تعريف الارتباط ويتلقى بيانات تقنية مثل المتصفح والجهاز والموقع التقريبي والصفحات التي تزورها. نستعمل هذه الإحصاءات لتحسين الموقع، لا للتعرف عليك.',
          ],
        },
        {
          heading: 'مخطط الرحلات بالذكاء الاصطناعي',
          paragraphs: [
            'إذا استعملت <a href="/ar/planner/">مخطط الرحلات</a>، يُرسَل النص الذي تكتبه إلى OpenAI لإنشاء الجواب. لا تُدخل فيه رقم جواز السفر أو بيانات البطاقة البنكية أو أي معلومة حساسة.',
          ],
        },
        {
          heading: 'المحتوى الخارجي والاستضافة',
          paragraphs: [
            'تحمّل بعض الصفحات محتوى من شركاء، مثل أداة الأنشطة GetYourGuide وخرائط Google، وقد تضع ملفات تعريف ارتباط خاصة بها. الروابط نحو مواقع الشركاء (الفنادق والجولات) تخضع لسياساتها الخاصة. الموقع مستضاف لدى Vercel التي تحتفظ بسجلات خادم عادية.',
          ],
        },
        {
          heading: 'اختياراتك وحقوقك',
          paragraphs: [
            `لا نبيع بياناتك. يمكنك أن تسألنا عن المعلومات التي نحتفظ بها عنك، أو تطلب تصحيحها أو حذفها، بمراسلتنا على <a href="mailto:${EMAIL}">${EMAIL}</a> أو عبر <a href="${WA}">واتساب</a>. يمكنك أيضًا حظر ملفات تعريف الارتباط أو حذفها من إعدادات متصفحك.`,
          ],
        },
      ],
      updatedLabel: 'آخر تحديث',
    },
  },
};
