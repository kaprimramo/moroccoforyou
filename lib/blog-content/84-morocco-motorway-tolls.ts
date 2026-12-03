import { BLOG_POSTS, pex, type BlogPost } from '@/lib/blog';

const SLUG_EN = 'morocco-motorway-tolls-prices';
const SLUG_FR = 'peage-autoroute-maroc-tarifs';
const SLUG_AR = 'rusum-al-tariq-al-sayyar-fi-al-maghrib';
const ALTERNATES = { en: SLUG_EN, fr: SLUG_FR, ar: SLUG_AR } as const;
const COVER = pex(30532036);
const WA = `<a href="https://wa.me/212634276534">WhatsApp +212 634 276 534</a>`;
const ADM = 'https://www.adm.co.ma/fr/grille-tarifaire-sur-le-reseau';

const EN: BlogPost = {
  slug: SLUG_EN,
  lang: 'en',
  metaTitle: 'Morocco Motorway Tolls 2027: Rabat, Casablanca, Tangier, Fes Prices',
  metaDescription: 'Morocco motorway tolls for a car in 2027 from ADM\'s official grid: Casablanca-Rabat 25 MAD, Rabat-Fes 52 MAD, Rabat-Tangier about 82-92 MAD. Cash, Jawaz and tips from Rabat airport.',
  title: 'Morocco Motorway Tolls 2027: Real ADM Prices for Rabat, Casablanca, Tangier, Fes and Marrakech',
  description: `Quick answer: on Morocco's motorways a standard car pays about 25 MAD from Casablanca to Rabat, 52 MAD from Rabat to Fes, roughly 82-92 MAD from Rabat to Tangier and 83-89 MAD from Casablanca to Marrakech. These figures come from the official toll grid of Autoroutes du Maroc (ADM). Pay in cash dirhams or with a Jawaz pass.`,
  keyword: 'morocco motorway tolls',
  coverImage: COVER,
  coverAlt: 'Motorway in Morocco with a toll plaza, the road from Rabat to Tangier and Fes',
  publishedISO: '2026-12-03',
  updatedISO: '2026-12-03',
  author: 'Omar L. — Casablanca Local & Morocco Road Trip Specialist',
  readingMinutes: 7,
  intro: `Quick answer: on Morocco's motorways a standard car (class 1) pays about <strong>25 MAD from Casablanca to Rabat</strong>, <strong>52 MAD from Rabat to Fes</strong>, roughly <strong>82-92 MAD from Rabat to Tangier</strong> and <strong>83-89 MAD from Casablanca to Marrakech</strong>. Every figure in this 2027 guide comes from the <a href="${ADM}">official toll grid of Autoroutes du Maroc (ADM)</a>, the company that runs the network. You pay in cash dirhams or with a Jawaz electronic pass. If you <a href="/rent-a-car/rabat-airport/">rent a car at Rabat-Salé Airport (RBA)</a>, the A1 and A2 motorways start a few minutes from the terminal, so these are the tolls you will meet first.`,
  sections: [
    {
      heading: 'Morocco Toll Prices at a Glance (Car, Class 1)',
      paragraphs: [
        `ADM publishes one price for each pair of toll stations on a corridor. The table below turns that grid into the trips travellers ask us about most. Where a trip crosses two corridors, the price is the sum of both sections. Amounts are in Moroccan dirhams (MAD) for a standard passenger car.`,
      ],
      table: {
        caption: 'Morocco motorway tolls 2027 for a car, from the ADM grid',
        headers: ['Trip', 'Toll for a car', 'How it adds up'],
        rows: [
          ['Casablanca - Rabat', '25 MAD', 'One section on the A1'],
          ['Casablanca - Mohammed V Airport', '7 MAD', 'Airport motorway'],
          ['Rabat - Kenitra', '14 MAD', 'One section'],
          ['Rabat - Fes', '52-57 MAD', 'Sidi Allal El Bahraoui to Fes (Fes Centre 55, Fes Est 57)'],
          ['Rabat - Tangier', 'About 82-92 MAD', '14 MAD Rabat-Kenitra + 68 MAD (Tanger Ouest) or 78 MAD (Tanger Est)'],
          ['Rabat - Tanger Med port', 'About 103 MAD', '14 MAD + 89 MAD Kenitra Nord - Port Tanger Med'],
          ['Casablanca - Tangier', 'About 107-117 MAD', 'Casablanca-Rabat + Rabat-Kenitra + Kenitra-Tangier'],
          ['Casablanca - Marrakech', '83-89 MAD', 'Nouaceur to Marrakech (Palmeraie 83, Targa 89)'],
          ['Casablanca - Agadir', 'About 172 MAD', '167 MAD Nouaceur-Amskroud + 5 MAD to Agadir'],
          ['Marrakech - Agadir', 'About 79-98 MAD', '74-93 MAD to Amskroud depending on the Marrakech station, + 5 MAD'],
          ['Fes - Meknes', '14-23 MAD', 'Depends on the Fes and Meknes stations'],
          ['Fes - Oujda', '100-106 MAD', 'Depends on the Fes station'],
          ['Casablanca - El Jadida', '31-35 MAD', 'El Jadida Est or El Jadida Sud'],
        ],
      },
    },
    {
      heading: 'Tolls From Rabat-Salé Airport (RBA)',
      paragraphs: [
        `Rabat-Salé Airport sits close to the motorway network. Heading south, you join the A1 to Casablanca. Heading north, you take the A1 towards Kenitra, Larache, Asilah and Tangier. Heading east, the A2 goes to Meknes, Fes and on to Oujda. For a road trip that starts at the airport, these are the tolls to plan for:`,
      ],
      list: [
        `<strong>RBA to Fes</strong>: about 52-57 MAD. See our <a href="/blog/rabat-to-fes-by-car/">Rabat to Fes by car guide</a> for the route and the best stops.`,
        `<strong>RBA to Tangier</strong>: about 82-92 MAD. Details in <a href="/blog/rabat-to-tangier-by-car/">Rabat to Tangier by car</a>.`,
        `<strong>RBA to Casablanca</strong>: 25 MAD on the A1, the busiest motorway in the country.`,
        `<strong>RBA to Chefchaouen</strong>: motorway tolls only on the part you drive on the A1 or A2, then national roads with no toll. See <a href="/blog/rabat-to-chefchaouen-by-car/">Rabat to Chefchaouen by car</a>.`,
      ],
      callout: {
        label: '🚗 Car rental at Rabat-Salé Airport (RBA)',
        body: `MoroccoForYou Cars hands over your car at the arrivals exit of Rabat-Salé Airport, from MAD 250 per day with unlimited mileage. <a href="/rent-a-car/rabat-airport/">See the cars and prices</a> or message us on ${WA}.`,
      },
    },
    {
      heading: 'How to Pay: Cash or Jawaz',
      paragraphs: [
        `<strong>Cash in dirhams</strong> works at every toll plaza. Keep small notes and coins in the car, because a 200 MAD note for a 25 MAD toll slows the lane down.`,
        `<strong>Jawaz</strong> is ADM's electronic toll pass. A small tag on the windscreen lets you use the dedicated Jawaz lanes without stopping, and the toll is taken from a prepaid balance. It is worth it if you drive the motorways often or travel during busy holiday weekends, when the cash lanes queue.`,
        `On some sections you take a ticket when you join the motorway and pay when you leave it; on others, such as Casablanca-Rabat, you pay a fixed amount at a plaza on the road. Either way, the amount is shown before you pay.`,
      ],
    },
    {
      heading: 'Why Other Websites Show Different Toll Prices',
      paragraphs: [
        `Search for Morocco tolls and you will find very different numbers for the same trip, for example 23, 25, 30 or 38 MAD for Casablanca-Rabat. There are three reasons. Some sites copy an older ADM PDF with lower amounts. Some round or estimate. And in 2025 and 2026 the press reported that a toll increase was being considered, which led some sites to publish increases as if they had already happened.`,
        `The only reliable source is the <a href="${ADM}">grid that ADM publishes on its website</a>. It is the grid we used for this guide in December 2026. If ADM changes its prices, the new amounts will also be posted at the toll plazas.`,
      ],
    },
    {
      heading: 'Vehicle Classes',
      paragraphs: [
        `ADM's grid has three classes. A standard passenger car, which is what you get from a car rental agency, pays the class 1 price used everywhere in this guide. Larger vehicles such as vans and trucks pay class 2 or class 3, which costs roughly 40 to 100 percent more. For example, Casablanca-Rabat is 25 MAD in class 1, 36 MAD in class 2 and 43 MAD in class 3.`,
      ],
    },
    {
      heading: 'Budget Tips for a Morocco Road Trip',
      paragraphs: [
        `Tolls are a small part of a road trip budget compared with fuel and the rental itself. A week that combines Rabat, Fes, Chefchaouen and Tangier usually adds up to about 150-250 MAD of tolls, depending on how many motorway sections you drive. Fuel prices in Morocco change twice a month, so check the current price at the pump rather than relying on an old figure.`,
        `For the rules of the road, speed limits and police checks, read our guide to <a href="/blog/driving-in-morocco-tips-for-tourists/">driving in Morocco as a tourist</a>.`,
      ],
    },
  ],
  faqs: [
    { question: 'How much is the toll from Casablanca to Rabat?', answer: `25 MAD for a standard car (class 1) according to ADM's published grid.` },
    { question: 'How much is the toll from Rabat to Fes?', answer: `About 52 MAD to Fes, 55 MAD to Fes Centre and 57 MAD to Fes Est for a car. The tolled section starts at Sidi Allal El Bahraoui on the A2.` },
    { question: 'How much is the toll from Rabat to Tangier?', answer: `About 82-92 MAD for a car: 14 MAD from Rabat to Kenitra, then 68 MAD to Tanger Ouest or 78 MAD to Tanger Est.` },
    { question: 'How much is the toll from Casablanca to Marrakech?', answer: `83 to 89 MAD for a car, depending on the Marrakech exit (Palmeraie, Tamensourte or Targa).` },
    { question: 'Can I pay Moroccan tolls by card?', answer: `Cash in dirhams is the method that works at every plaza, so always carry some. Regular drivers use the Jawaz electronic pass.` },
    { question: 'Did Morocco increase motorway tolls in 2026?', answer: `ADM's published grid, checked in December 2026, still shows 25 MAD for Casablanca-Rabat. Reports of large increases came from press coverage of a possible revision. Always check ADM's grid or the amount shown at the plaza.` },
    { question: 'Is there a toll from Rabat-Salé Airport?', answer: `No toll to leave the airport. You pay tolls only on the motorway sections you drive, such as the A1 to Casablanca or Tangier and the A2 to Fes.` },
  ],
  peopleAlsoAsk: [
    { question: 'Are motorways in Morocco free?', answer: `No. The motorways run by ADM are toll roads. National roads (routes nationales) have no toll.` },
    { question: 'What is Jawaz in Morocco?', answer: `Jawaz is ADM's electronic toll pass. A windscreen tag lets you use dedicated lanes and pay from a prepaid balance.` },
    { question: 'What is the speed limit on Moroccan motorways?', answer: `120 km/h for cars, unless signs show a lower limit.` },
  ],
  relatedDestinations: ['rabat', 'fes', 'tangier'],
  relatedPosts: ['rabat-to-fes-by-car', 'rabat-to-tangier-by-car', 'casablanca-to-rabat-by-car', 'driving-in-morocco-tips-for-tourists'],
  alternates: ALTERNATES,
};

const FR: BlogPost = {
  slug: SLUG_FR,
  lang: 'fr',
  metaTitle: 'Péage Autoroute Maroc 2027 : Tarifs Rabat, Casablanca, Tanger, Fès',
  metaDescription: 'Tarifs péage autoroute Maroc 2027 en voiture selon la grille officielle ADM : Casablanca-Rabat 25 MAD, Rabat-Fès 52 MAD, Rabat-Tanger environ 82-92 MAD. Espèces, Jawaz, conseils.',
  title: 'Péage Autoroute Maroc 2027 : les Vrais Tarifs ADM pour Rabat, Casablanca, Tanger, Fès et Marrakech',
  description: `Réponse rapide : sur les autoroutes marocaines, une voiture paie environ 25 MAD de Casablanca à Rabat, 52 MAD de Rabat à Fès, environ 82-92 MAD de Rabat à Tanger et 83-89 MAD de Casablanca à Marrakech, d'après la grille officielle d'Autoroutes du Maroc (ADM). Paiement en espèces ou avec le Pass Jawaz.`,
  keyword: 'péage autoroute maroc',
  coverImage: COVER,
  coverAlt: 'Autoroute au Maroc avec une gare de péage, route de Rabat vers Tanger et Fès',
  publishedISO: '2026-12-03',
  updatedISO: '2026-12-03',
  author: 'Omar L. — Local Casablancais & Spécialiste Road Trip Maroc',
  readingMinutes: 7,
  intro: `Réponse rapide : sur les autoroutes marocaines, une voiture (classe 1) paie environ <strong>25 MAD de Casablanca à Rabat</strong>, <strong>52 MAD de Rabat à Fès</strong>, environ <strong>82-92 MAD de Rabat à Tanger</strong> et <strong>83-89 MAD de Casablanca à Marrakech</strong>. Tous les chiffres de ce guide 2027 viennent de la <a href="${ADM}">grille tarifaire officielle d'Autoroutes du Maroc (ADM)</a>, la société qui gère le réseau. Vous payez en dirhams en espèces ou avec le Pass Jawaz. Si vous <a href="/fr/rent-a-car/rabat-airport/">louez une voiture à l'aéroport Rabat-Salé (RBA)</a>, l'A1 et l'A2 sont à quelques minutes du terminal : ce sont les premiers péages que vous croiserez.`,
  sections: [
    {
      heading: 'Tarifs des Péages au Maroc en Bref (Voiture, Classe 1)',
      paragraphs: [
        `ADM publie un prix pour chaque paire de gares sur un même axe. Le tableau ci-dessous traduit cette grille en trajets que nos clients demandent le plus. Quand un trajet passe par deux axes, le prix est la somme des deux tronçons. Montants en dirhams (MAD) pour une voiture de tourisme.`,
      ],
      table: {
        caption: 'Péage autoroute Maroc 2027 en voiture, d\'après la grille ADM',
        headers: ['Trajet', 'Péage en voiture', 'Détail'],
        rows: [
          ['Casablanca - Rabat', '25 MAD', 'Un tronçon sur l\'A1'],
          ['Casablanca - Aéroport Mohammed V', '7 MAD', 'Autoroute de l\'aéroport'],
          ['Rabat - Kénitra', '14 MAD', 'Un tronçon'],
          ['Rabat - Fès', '52-57 MAD', 'Sidi Allal El Bahraoui - Fès (Fès Centre 55, Fès Est 57)'],
          ['Rabat - Tanger', 'Environ 82-92 MAD', '14 MAD Rabat-Kénitra + 68 MAD (Tanger Ouest) ou 78 MAD (Tanger Est)'],
          ['Rabat - Port Tanger Med', 'Environ 103 MAD', '14 MAD + 89 MAD Kénitra Nord - Port Tanger Med'],
          ['Casablanca - Tanger', 'Environ 107-117 MAD', 'Casablanca-Rabat + Rabat-Kénitra + Kénitra-Tanger'],
          ['Casablanca - Marrakech', '83-89 MAD', 'Nouaceur - Marrakech (Palmeraie 83, Targa 89)'],
          ['Casablanca - Agadir', 'Environ 172 MAD', '167 MAD Nouaceur-Amskroud + 5 MAD jusqu\'à Agadir'],
          ['Marrakech - Agadir', 'Environ 79-98 MAD', '74-93 MAD jusqu\'à Amskroud selon la gare de Marrakech, + 5 MAD'],
          ['Fès - Meknès', '14-23 MAD', 'Selon les gares de Fès et Meknès'],
          ['Fès - Oujda', '100-106 MAD', 'Selon la gare de Fès'],
          ['Casablanca - El Jadida', '31-35 MAD', 'El Jadida Est ou El Jadida Sud'],
        ],
      },
    },
    {
      heading: 'Péages depuis l\'Aéroport Rabat-Salé (RBA)',
      paragraphs: [
        `L'aéroport Rabat-Salé est proche du réseau autoroutier. Vers le sud, l'A1 mène à Casablanca. Vers le nord, l'A1 file vers Kénitra, Larache, Asilah et Tanger. Vers l'est, l'A2 dessert Meknès, Fès puis Oujda. Pour un road trip qui part de l'aéroport, voici les péages à prévoir :`,
      ],
      list: [
        `<strong>RBA - Fès</strong> : environ 52-57 MAD. Voir notre guide <a href="/blog/rabat-fes-en-voiture/">Rabat Fès en voiture</a> pour la route et les étapes.`,
        `<strong>RBA - Tanger</strong> : environ 82-92 MAD. Détails dans <a href="/blog/rabat-tanger-en-voiture/">Rabat Tanger en voiture</a>.`,
        `<strong>RBA - Casablanca</strong> : 25 MAD sur l'A1, l'autoroute la plus fréquentée du pays.`,
        `<strong>RBA - Chefchaouen</strong> : péage seulement sur la partie autoroute (A1 ou A2), puis routes nationales sans péage. Voir <a href="/blog/rabat-chefchaouen-en-voiture/">Rabat Chefchaouen en voiture</a>.`,
      ],
      callout: {
        label: '🚗 Location voiture aéroport Rabat-Salé (RBA)',
        body: `MoroccoForYou Cars vous remet la voiture à la sortie des arrivées de l'aéroport Rabat-Salé, dès 250 MAD par jour avec kilométrage illimité. <a href="/fr/rent-a-car/rabat-airport/">Voir les voitures et les prix</a> ou écrivez-nous sur ${WA}.`,
      },
    },
    {
      heading: 'Comment Payer : Espèces ou Jawaz',
      paragraphs: [
        `<strong>Les espèces en dirhams</strong> sont acceptées à toutes les gares. Gardez des petites coupures et de la monnaie : un billet de 200 MAD pour un péage de 25 MAD ralentit la file.`,
        `<strong>Jawaz</strong> est le télépéage d'ADM. Un badge collé sur le pare-brise permet d'emprunter les voies Jawaz sans s'arrêter, et le péage est débité d'un solde prépayé. Utile si vous roulez souvent sur autoroute ou pendant les grands week-ends, quand les voies espèces sont chargées.`,
        `Sur certains tronçons, vous prenez un ticket en entrant sur l'autoroute et payez en sortant ; sur d'autres, comme Casablanca-Rabat, vous payez un montant fixe à une gare sur la route. Dans les deux cas, le montant est affiché avant de payer.`,
      ],
    },
    {
      heading: 'Pourquoi d\'Autres Sites Donnent d\'Autres Tarifs',
      paragraphs: [
        `En cherchant les péages au Maroc, on trouve des chiffres très différents pour le même trajet, par exemple 23, 25, 30 ou 38 MAD pour Casablanca-Rabat. Trois raisons : certains sites recopient un ancien PDF d'ADM aux montants plus bas, d'autres arrondissent ou estiment, et en 2025-2026 la presse a évoqué une hausse possible des péages, que certains sites ont publiée comme si elle était déjà appliquée.`,
        `La seule source fiable est la <a href="${ADM}">grille publiée par ADM sur son site</a>. C'est celle que nous avons utilisée pour ce guide en décembre 2026. Si ADM change ses prix, les nouveaux montants seront aussi affichés aux gares de péage.`,
      ],
    },
    {
      heading: 'Les Classes de Véhicules',
      paragraphs: [
        `La grille ADM compte trois classes. Une voiture de tourisme, comme celles des agences de location, paie le tarif de classe 1 utilisé dans tout ce guide. Les véhicules plus grands (fourgons, camions) paient la classe 2 ou 3, soit environ 40 à 100 % de plus. Exemple : Casablanca-Rabat coûte 25 MAD en classe 1, 36 MAD en classe 2 et 43 MAD en classe 3.`,
      ],
    },
    {
      heading: 'Conseils Budget pour un Road Trip au Maroc',
      paragraphs: [
        `Les péages pèsent peu dans le budget comparés au carburant et à la location. Une semaine entre Rabat, Fès, Chefchaouen et Tanger revient en général à environ 150-250 MAD de péages, selon le nombre de tronçons d'autoroute. Les prix du carburant au Maroc changent deux fois par mois : vérifiez le prix à la pompe plutôt qu'un vieux chiffre.`,
        `Pour le code de la route, les limitations et les contrôles, lisez notre guide <a href="/blog/conduire-au-maroc-conseils-touristes/">conduire au Maroc</a>.`,
      ],
    },
  ],
  faqs: [
    { question: 'Combien coûte le péage Casablanca Rabat ?', answer: `25 MAD pour une voiture (classe 1) selon la grille publiée par ADM.` },
    { question: 'Combien coûte le péage Rabat Fès ?', answer: `Environ 52 MAD jusqu'à Fès, 55 MAD jusqu'à Fès Centre et 57 MAD jusqu'à Fès Est en voiture. Le tronçon payant commence à Sidi Allal El Bahraoui sur l'A2.` },
    { question: 'Combien coûte le péage Rabat Tanger ?', answer: `Environ 82-92 MAD en voiture : 14 MAD de Rabat à Kénitra, puis 68 MAD jusqu'à Tanger Ouest ou 78 MAD jusqu'à Tanger Est.` },
    { question: 'Combien coûte le péage Casablanca Marrakech ?', answer: `83 à 89 MAD en voiture selon la sortie à Marrakech (Palmeraie, Tamensourte ou Targa).` },
    { question: 'Peut-on payer le péage par carte au Maroc ?', answer: `Les espèces en dirhams fonctionnent à toutes les gares : gardez-en toujours. Les conducteurs réguliers utilisent le Pass Jawaz.` },
    { question: 'Le péage a-t-il augmenté au Maroc en 2026 ?', answer: `La grille publiée par ADM, consultée en décembre 2026, indique toujours 25 MAD pour Casablanca-Rabat. Les annonces de fortes hausses venaient d'articles sur une révision possible. Vérifiez toujours la grille ADM ou le montant affiché à la gare.` },
    { question: 'Y a-t-il un péage en sortant de l\'aéroport Rabat-Salé ?', answer: `Non. Vous payez seulement les tronçons d'autoroute empruntés, comme l'A1 vers Casablanca ou Tanger et l'A2 vers Fès.` },
  ],
  peopleAlsoAsk: [
    { question: 'Les autoroutes sont-elles gratuites au Maroc ?', answer: `Non. Les autoroutes gérées par ADM sont payantes. Les routes nationales n'ont pas de péage.` },
    { question: 'Qu\'est-ce que le Pass Jawaz ?', answer: `Le télépéage d'ADM : un badge sur le pare-brise pour passer par les voies dédiées et payer depuis un solde prépayé.` },
    { question: 'Quelle est la vitesse maximale sur autoroute au Maroc ?', answer: `120 km/h pour les voitures, sauf panneau indiquant une limite plus basse.` },
  ],
  relatedDestinations: ['rabat', 'fes', 'tangier'],
  relatedPosts: ['rabat-fes-en-voiture', 'rabat-tanger-en-voiture', 'casablanca-rabat-en-voiture', 'conduire-au-maroc-conseils-touristes'],
  alternates: ALTERNATES,
};

const AR: BlogPost = {
  slug: SLUG_AR,
  lang: 'ar',
  metaTitle: 'رسوم الطريق السيار في المغرب 2027: الرباط، الدار البيضاء، طنجة، فاس',
  metaDescription: 'رسوم الطريق السيار في المغرب 2027 للسيارة حسب جدول ADM الرسمي: الدار البيضاء-الرباط 25 درهماً، الرباط-فاس 52 درهماً، الرباط-طنجة نحو 82-92 درهماً. نقداً أو بجواز.',
  title: 'رسوم الطريق السيار في المغرب 2027: الأسعار الحقيقية من ADM للرباط والدار البيضاء وطنجة وفاس ومراكش',
  description: 'إجابة سريعة: على الطرق السيارة المغربية تؤدي السيارة نحو 25 درهماً من الدار البيضاء إلى الرباط، و52 درهماً من الرباط إلى فاس، ونحو 82-92 درهماً من الرباط إلى طنجة، و83-89 درهماً من الدار البيضاء إلى مراكش، حسب الجدول الرسمي للشركة الوطنية للطرق السيارة (ADM). الأداء نقداً أو ببطاقة جواز.',
  keyword: 'رسوم الطريق السيار المغرب',
  coverImage: COVER,
  coverAlt: 'طريق سيار في المغرب مع محطة أداء، الطريق من الرباط إلى طنجة وفاس',
  publishedISO: '2026-12-03',
  updatedISO: '2026-12-03',
  author: 'عمر ل. — مقيم في الدار البيضاء ومتخصص في الرحلات البرية بالمغرب',
  readingMinutes: 7,
  intro: `إجابة سريعة: على الطرق السيارة المغربية تؤدي السيارة العادية (الصنف 1) نحو <strong>25 درهماً من الدار البيضاء إلى الرباط</strong>، و<strong>52 درهماً من الرباط إلى فاس</strong>، ونحو <strong>82-92 درهماً من الرباط إلى طنجة</strong>، و<strong>83-89 درهماً من الدار البيضاء إلى مراكش</strong>. كل الأرقام في هذا الدليل لعام 2027 مأخوذة من <a href="${ADM}">جدول التعرفة الرسمي للشركة الوطنية للطرق السيارة (ADM)</a> التي تسيّر الشبكة. الأداء بالدرهم نقداً أو ببطاقة جواز. وإذا <a href="/ar/rent-a-car/rabat-airport/">استأجرت سيارة في مطار الرباط-سلا (RBA)</a>، فالطريقان السياران A1 وA2 على بعد دقائق من المحطة، وهذه أول رسوم ستصادفها.`,
  sections: [
    {
      heading: 'أسعار رسوم الطريق السيار باختصار (سيارة، الصنف 1)',
      paragraphs: [
        'تنشر ADM سعراً لكل زوج من محطات الأداء على المحور نفسه. يحوّل الجدول التالي هذا الجدول الرسمي إلى الرحلات التي يسأل عنها زبائننا أكثر. عندما تمر الرحلة بمحورين، يكون السعر مجموع المقطعين. المبالغ بالدرهم المغربي لسيارة سياحية.',
      ],
      table: {
        caption: 'رسوم الطريق السيار في المغرب 2027 للسيارة حسب جدول ADM',
        headers: ['الرحلة', 'الرسوم للسيارة', 'التفصيل'],
        rows: [
          ['الدار البيضاء - الرباط', '25 درهماً', 'مقطع واحد على A1'],
          ['الدار البيضاء - مطار محمد الخامس', '7 دراهم', 'الطريق السيار للمطار'],
          ['الرباط - القنيطرة', '14 درهماً', 'مقطع واحد'],
          ['الرباط - فاس', '52-57 درهماً', 'سيدي علال البحراوي - فاس (فاس المركز 55، فاس الشرق 57)'],
          ['الرباط - طنجة', 'نحو 82-92 درهماً', '14 درهماً الرباط-القنيطرة + 68 (طنجة الغربية) أو 78 (طنجة الشرقية)'],
          ['الرباط - ميناء طنجة المتوسط', 'نحو 103 دراهم', '14 + 89 درهماً القنيطرة الشمالية - ميناء طنجة المتوسط'],
          ['الدار البيضاء - طنجة', 'نحو 107-117 درهماً', 'الدار البيضاء-الرباط + الرباط-القنيطرة + القنيطرة-طنجة'],
          ['الدار البيضاء - مراكش', '83-89 درهماً', 'النواصر - مراكش (النخيل 83، تاركة 89)'],
          ['الدار البيضاء - أكادير', 'نحو 172 درهماً', '167 درهماً النواصر-أمسكرود + 5 دراهم إلى أكادير'],
          ['مراكش - أكادير', 'نحو 79-98 درهماً', '74-93 درهماً إلى أمسكرود حسب محطة مراكش + 5 دراهم'],
          ['فاس - مكناس', '14-23 درهماً', 'حسب محطتي فاس ومكناس'],
          ['فاس - وجدة', '100-106 دراهم', 'حسب محطة فاس'],
          ['الدار البيضاء - الجديدة', '31-35 درهماً', 'الجديدة الشرق أو الجديدة الجنوب'],
        ],
      },
    },
    {
      heading: 'الرسوم انطلاقاً من مطار الرباط-سلا (RBA)',
      paragraphs: [
        'مطار الرباط-سلا قريب من شبكة الطرق السيارة. جنوباً يقودك A1 إلى الدار البيضاء، وشمالاً يتجه A1 نحو القنيطرة والعرائش وأصيلة وطنجة، وشرقاً يخدم A2 مكناس وفاس ثم وجدة. هذه هي الرسوم التي تحتاج إلى حسابها لرحلة تبدأ من المطار:',
      ],
      list: [
        '<strong>من المطار إلى فاس</strong>: نحو 52-57 درهماً. اطلع على دليلنا <a href="/blog/min-al-ribat-ila-fas-bis-sayyara/">من الرباط إلى فاس بالسيارة</a> للطريق والتوقفات.',
        '<strong>من المطار إلى طنجة</strong>: نحو 82-92 درهماً. التفاصيل في <a href="/blog/min-al-ribat-ila-tanja-bis-sayyara/">من الرباط إلى طنجة بالسيارة</a>.',
        '<strong>من المطار إلى الدار البيضاء</strong>: 25 درهماً على A1، أكثر الطرق السيارة ازدحاماً في البلاد.',
        '<strong>من المطار إلى شفشاون</strong>: رسوم فقط على جزء الطريق السيار (A1 أو A2)، ثم طرق وطنية بلا رسوم. اطلع على <a href="/blog/min-al-ribat-ila-shafshawan-bis-sayyara/">من الرباط إلى شفشاون بالسيارة</a>.',
      ],
      callout: {
        label: '🚗 تأجير السيارات في مطار الرباط-سلا (RBA)',
        body: `تسلّمك MoroccoForYou Cars السيارة عند مخرج الوصول في مطار الرباط-سلا، ابتداءً من 250 درهماً في اليوم مع كيلومترات غير محدودة. <a href="/ar/rent-a-car/rabat-airport/">اطلع على السيارات والأسعار</a> أو راسلنا عبر ${WA}.`,
      },
    },
    {
      heading: 'كيف تؤدي: نقداً أو بجواز',
      paragraphs: [
        '<strong>النقد بالدرهم</strong> مقبول في كل محطات الأداء. احتفظ بأوراق نقدية صغيرة وقطع نقدية، لأن ورقة 200 درهم لأداء 25 درهماً تبطئ الممر.',
        '<strong>جواز</strong> هو نظام الأداء الإلكتروني لـ ADM. شارة صغيرة على الزجاج الأمامي تتيح لك المرور من ممرات جواز دون توقف، وتُخصم الرسوم من رصيد مسبق الدفع. مفيد إذا كنت تستعمل الطريق السيار كثيراً أو تسافر في عطل نهاية الأسبوع المزدحمة.',
        'في بعض المقاطع تأخذ تذكرة عند الدخول إلى الطريق السيار وتؤدي عند الخروج، وفي أخرى مثل الدار البيضاء-الرباط تؤدي مبلغاً ثابتاً في محطة على الطريق. وفي الحالتين يظهر المبلغ قبل الأداء.',
      ],
    },
    {
      heading: 'لماذا تعرض مواقع أخرى أسعاراً مختلفة',
      paragraphs: [
        'عند البحث عن رسوم الطريق السيار في المغرب تجد أرقاماً مختلفة جداً للرحلة نفسها، مثل 23 أو 25 أو 30 أو 38 درهماً للدار البيضاء-الرباط. هناك ثلاثة أسباب: بعض المواقع تنقل ملف PDF قديماً من ADM بمبالغ أقل، وبعضها يقرّب أو يقدّر، وفي 2025 و2026 تحدثت الصحافة عن زيادة محتملة في الرسوم، فنشرتها بعض المواقع كأنها طُبقت فعلاً.',
        `المصدر الموثوق الوحيد هو <a href="${ADM}">الجدول الذي تنشره ADM على موقعها</a>، وهو ما اعتمدناه في هذا الدليل في دجنبر 2026. وإذا غيّرت ADM أسعارها، تُعلَن المبالغ الجديدة أيضاً في محطات الأداء.`,
      ],
    },
    {
      heading: 'أصناف المركبات',
      paragraphs: [
        'يضم جدول ADM ثلاثة أصناف. السيارة السياحية، مثل سيارات وكالات الكراء، تؤدي سعر الصنف 1 المستعمل في هذا الدليل كله. المركبات الأكبر مثل الشاحنات الصغيرة والشاحنات تؤدي الصنف 2 أو 3، أي أكثر بنحو 40 إلى 100 في المائة. مثال: الدار البيضاء-الرباط بـ25 درهماً في الصنف 1، و36 في الصنف 2، و43 في الصنف 3.',
      ],
    },
    {
      heading: 'نصائح للميزانية في رحلة برية بالمغرب',
      paragraphs: [
        'الرسوم جزء صغير من الميزانية مقارنة بالوقود والكراء. أسبوع بين الرباط وفاس وشفشاون وطنجة يكلف عادة نحو 150-250 درهماً من الرسوم حسب عدد مقاطع الطريق السيار. أسعار الوقود في المغرب تتغير مرتين في الشهر، فتحقق من السعر في المحطة بدل رقم قديم.',
        'لقواعد السير والسرعة والمراقبة، اقرأ دليلنا <a href="/blog/qiyadat-al-sayyara-fi-al-maghrib/">القيادة في المغرب</a>.',
      ],
    },
  ],
  faqs: [
    { question: 'كم رسوم الطريق السيار من الدار البيضاء إلى الرباط؟', answer: '25 درهماً للسيارة العادية (الصنف 1) حسب الجدول المنشور من ADM.' },
    { question: 'كم رسوم الطريق السيار من الرباط إلى فاس؟', answer: 'نحو 52 درهماً إلى فاس، و55 إلى فاس المركز، و57 إلى فاس الشرق للسيارة. يبدأ المقطع المؤدى عنه في سيدي علال البحراوي على A2.' },
    { question: 'كم رسوم الطريق السيار من الرباط إلى طنجة؟', answer: 'نحو 82-92 درهماً للسيارة: 14 درهماً من الرباط إلى القنيطرة، ثم 68 إلى طنجة الغربية أو 78 إلى طنجة الشرقية.' },
    { question: 'كم رسوم الطريق السيار من الدار البيضاء إلى مراكش؟', answer: 'من 83 إلى 89 درهماً للسيارة حسب مخرج مراكش (النخيل، تامنصورت أو تاركة).' },
    { question: 'هل يمكن أداء الرسوم بالبطاقة البنكية؟', answer: 'النقد بالدرهم يعمل في كل المحطات، فاحمل منه دائماً. السائقون المنتظمون يستعملون بطاقة جواز.' },
    { question: 'هل ارتفعت رسوم الطريق السيار في المغرب سنة 2026؟', answer: 'الجدول المنشور من ADM، الذي اطلعنا عليه في دجنبر 2026، ما زال يعرض 25 درهماً للدار البيضاء-الرباط. أخبار الزيادات الكبيرة جاءت من مقالات عن مراجعة محتملة. تحقق دائماً من جدول ADM أو من المبلغ المعروض في المحطة.' },
    { question: 'هل توجد رسوم عند الخروج من مطار الرباط-سلا؟', answer: 'لا. تؤدي فقط عن مقاطع الطريق السيار التي تسلكها، مثل A1 نحو الدار البيضاء أو طنجة وA2 نحو فاس.' },
  ],
  peopleAlsoAsk: [
    { question: 'هل الطرق السيارة في المغرب مجانية؟', answer: 'لا. الطرق السيارة التي تسيّرها ADM بأداء، أما الطرق الوطنية فبدون رسوم.' },
    { question: 'ما هي بطاقة جواز؟', answer: 'نظام الأداء الإلكتروني لـ ADM: شارة على الزجاج الأمامي للمرور من الممرات المخصصة والأداء من رصيد مسبق.' },
    { question: 'ما السرعة القصوى على الطريق السيار في المغرب؟', answer: '120 كم/س للسيارات، ما لم تشر علامة إلى حد أقل.' },
  ],
  relatedDestinations: ['rabat', 'fes', 'tangier'],
  relatedPosts: ['min-al-ribat-ila-fas-bis-sayyara', 'min-al-ribat-ila-tanja-bis-sayyara', 'min-dar-al-bayda-ila-al-ribat-bis-sayyara', 'qiyadat-al-sayyara-fi-al-maghrib'],
  alternates: ALTERNATES,
};

BLOG_POSTS.push(EN, FR, AR);
