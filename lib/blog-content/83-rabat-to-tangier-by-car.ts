import { BLOG_POSTS, pex, type BlogPost } from '@/lib/blog';

const SLUG_EN = 'rabat-to-tangier-by-car';
const SLUG_FR = 'rabat-tanger-en-voiture';
const SLUG_AR = 'min-al-ribat-ila-tanja-bis-sayyara';
const ALTERNATES = { en: SLUG_EN, fr: SLUG_FR, ar: SLUG_AR } as const;
const COVER = pex(30532037);
const WA = `<a href="https://wa.me/212634276534">WhatsApp +212 634 276 534</a>`;

const EN: BlogPost = {
  slug: SLUG_EN,
  lang: 'en',
  metaTitle: 'Rabat to Tangier by Car (2027 Guide): A1 Route, Toll, Time & Car Rental at Rabat Airport',
  metaDescription: 'Rabat to Tangier by car: about 247 km on the A1 motorway in roughly 2 h 35. Toll, fuel cost, car vs Al Boraq train vs bus, and how to rent a car at Rabat-Salé Airport (RBA).',
  title: 'Rabat to Tangier by Car: A1 Route, Toll, Time and Car Rental at Rabat Airport (2027 Guide)',
  description: `Quick answer: Rabat to Tangier is about 247 km by road and takes roughly 2 hours 35 minutes on the A1 motorway. Fuel plus toll typically comes to around 340-490 MAD. The Al Boraq train is faster at about 1 hour 20, so a car makes sense for groups, luggage or stops at Larache and Asilah. You can rent a car at Rabat-Salé Airport (RBA) and be on the A1 within minutes.`,
  keyword: 'rabat to tangier by car',
  coverImage: COVER,
  coverAlt: 'Driving from Rabat to Tangier by car on the A1 motorway along the Atlantic coast',
  publishedISO: '2026-12-03',
  updatedISO: '2026-12-03',
  author: 'Omar L. — Casablanca Local & Morocco Road Trip Specialist',
  readingMinutes: 8,
  intro: `Quick answer: Rabat to Tangier is about 247 km by road and takes roughly 2 hours 35 minutes on the A1 motorway, with fuel plus toll typically around 340-490 MAD for the whole trip. The Al Boraq high-speed train is quicker at about 1 hour 20 minutes, so a car is worth it when you are two or more people, carry luggage, or want to stop at Larache or Asilah on the way. If you are landing at Rabat-Salé Airport (RBA), the simplest plan is to rent a car at the airport and join the A1 within minutes, with no need to go into town first. This 2027 guide covers the route, toll and costs, the car-versus-train choice, the best stops, and how car rental at Rabat airport works for this trip. If you land at Rabat-Salé Airport, you can <a href="/rent-a-car/rabat-airport/">rent a car at Rabat airport (RBA)</a> with MoroccoForYou Cars and have it handed over at arrivals.`,
  sections: [
    {
      heading: 'Rabat to Tangier by Car at a Glance',
      paragraphs: [
        `The drive is a straight run north on the A1 motorway, which links Rabat with Tangier via Kenitra, Larache and Asilah. It is one of the easiest long drives in Morocco. The figures below combine routing estimates and published data, so treat them as realistic ranges.`,
      ],
      table: {
        caption: 'Rabat to Tangier by car: key facts for 2027',
        headers: ['Detail', 'What to expect'],
        rows: [
          ['Distance', 'About 247 km by road'],
          ['Driving time', 'Roughly 2 h 35 to 2 h 40 without long stops'],
          ['Road', 'A1 motorway via Kenitra, Larache and Asilah'],
          ['Fuel plus toll', 'Roughly 340-490 MAD for the whole trip'],
          ['Toll', 'About 82-92 MAD for a car on ADM\'s grid (14 MAD Rabat-Kenitra + 68-78 MAD to Tangier), cash or Jawaz pass'],
          ['From Rabat-Salé Airport (RBA)', 'Close to the A1 junction, so you can join the motorway within minutes'],
        ],
      },
    },
    {
      heading: 'Car, Train or Bus: Which Is Better?',
      paragraphs: [
        `The Al Boraq high-speed train takes about 1 hour 20 from Rabat to Tangier for roughly 95-190 MAD. Note that Al Boraq stops at Rabat Agdal, not Rabat Ville, which only has classic trains. The CTM bus takes about 3 hours 35 for roughly 100-140 MAD. For one person with no luggage the train wins on time and price. A car wins when you travel in a group, carry bags, want to stop on the way, or continue beyond Tangier to Chefchaouen, Tetouan or the coast.`,
      ],
      table: {
        caption: 'Rabat to Tangier: car vs Al Boraq train vs bus 2027',
        headers: ['Option', 'Time', 'Cost', 'Best for'],
        rows: [
          ['Rental car', 'About 2 h 35', 'Fuel + toll roughly 340-490 MAD, plus the rental', 'Groups, luggage, stops, onward road trip'],
          ['Al Boraq train', 'About 1 h 20, hourly', 'About 95-190 MAD per person', 'Solo travellers, fastest city-to-city'],
          ['CTM bus', 'About 3 h 35', 'About 100-140 MAD per person', 'Lowest cost, no train change'],
        ],
      },
    },
    {
      heading: 'Toll and Cost on the A1',
      paragraphs: [
        `The A1 is a toll motorway run by Autoroutes du Maroc (ADM). On <a href="https://www.adm.co.ma/fr/grille-tarifaire-sur-le-reseau">ADM's published toll grid</a>, a standard car (class 1) pays 14 MAD between Rabat and Kenitra, then 68 MAD from Kenitra Nord to Tanger Ouest or 78 MAD to Tanger Est, so roughly 82-92 MAD for the whole drive depending on your exit (about 103 MAD if you continue to the Tanger Med port). Keep cash in dirhams or a Jawaz pass ready. All routes are in our <a href="/blog/morocco-motorway-tolls-prices/">Morocco motorway tolls guide</a>.`,
        `Routing estimates put fuel plus toll for a similar run at roughly 340-490 MAD. Ask your rental agency whether the car comes with a Jawaz electronic pass, which makes toll lanes faster in busy periods.`,
      ],
    },
    {
      heading: 'Best Stops on the Way',
      paragraphs: [
        `The A1 passes several places that make a good break on the road to Tangier.`,
      ],
      table: {
        caption: 'Best stops between Rabat and Tangier 2027',
        headers: ['Stop', 'Why go', 'Time needed'],
        rows: [
          ['Kenitra', 'Large city just north of Rabat, useful for fuel and a food break', '30-60 minutes'],
          ['Larache', 'Atlantic coast town with a calm medina and seafront', '1.5-2 hours'],
          ['Asilah', 'Whitewashed medina with murals above the ocean, close to Tangier', '1.5-2 hours'],
        ],
      },
    },
    {
      heading: 'Driving Tips for Rabat to Tangier',
      paragraphs: [
        `The A1 is a good road, but a few habits make a long motorway drive easier.`,
      ],
      list: [
        `Check the weather: strong winds have prompted ADM warnings on the Rabat-Tangier motorway, so slow down in gusts.`,
        `Keep cash for tolls, or ask for a Jawaz pass with the rental.`,
        `Respect speed limits. Police and speed checks are common on Moroccan motorways.`,
        `Fill the tank before you leave Rabat and keep your rental papers, passport and licence with you.`,
        `Avoid arriving in Tangier in the dark if you do not know the city, and park outside the medina.`,
      ],
    },
    {
      heading: 'Car Rental at Rabat Airport for the Tangier Trip',
      paragraphs: [
        `If you are flying into Rabat-Salé Airport (RBA), renting a car at the airport saves the transfer into town and puts you on the A1 within minutes. That is the quickest way to start a north Morocco road trip: Rabat to Tangier, then Chefchaouen. If you plan to drop the car in another city, ask us on WhatsApp whether that is possible for your dates before you book.`,
        `Typical questions for car rental at Rabat airport: bring your passport and valid licence, check the deposit and insurance terms, and photograph the car at pick-up. Our guide to Rabat airport car rental hidden fees explains exactly what to watch for.`,
      ],
      callout: {
        label: '🚗 Car rental at Rabat-Salé Airport (RBA)',
        body: `We deliver our rental cars to arrivals at Rabat-Salé Airport with a free meet & greet. Economy from 28€/day, insurance included. Read our <a href="/blog/rabat-airport-car-rental-hidden-fees-avoid">Rabat airport car rental guide</a> for every model and what to watch for, or message us: ${WA}`,
      },
    },
    {
      heading: 'Where to Go Next from Tangier',
      paragraphs: [
        `From Tangier you can continue to Chefchaouen, which is about 109-112 km and under two hours away. See our guide to <a href="/blog/rabat-to-chefchaouen-by-car">driving from Rabat to Chefchaouen</a> if you want to combine the two, or our guide to <a href="/blog/rabat-to-fes-by-car">driving from Rabat to Fes</a> for the imperial cities.`,
      ],
    },
  ],
  faqs: [
    {
      question: 'How far is Tangier from Rabat by car?',
      answer: `About 247 km by road via the A1 motorway.`,
    },
    {
      question: 'How long does it take to drive from Rabat to Tangier?',
      answer: `Roughly 2 hours 35 to 2 hours 40 minutes without long stops. Allow extra time on summer weekends and holidays when the A1 is busy.`,
    },
    {
      question: 'How much is the toll from Rabat to Tangier?',
      answer: `About 82-92 MAD for a standard car on ADM's published grid: 14 MAD Rabat-Kenitra plus 68-78 MAD from Kenitra Nord to Tangier, depending on the exit. Fuel plus toll typically comes to roughly 340-490 MAD for the whole trip. Pay in cash or with a Jawaz pass.`,
    },
    {
      question: 'Is it faster to take the train or drive from Rabat to Tangier?',
      answer: `The Al Boraq train is faster, at about 1 hour 20 minutes against about 2 hours 35 by car. A car is better for groups, luggage or stops.`,
    },
    {
      question: 'Which station do I use for Al Boraq in Rabat?',
      answer: `Rabat Agdal. Al Boraq high-speed trains stop at Rabat Agdal, while Rabat Ville is served only by classic trains.`,
    },
    {
      question: 'Can I rent a car at Rabat airport and drive to Tangier?',
      answer: `Yes. You can collect a rental car at Rabat-Salé Airport (RBA) and join the A1 within minutes. Ask about one-way drop-off before booking if you want to leave the car in another city.`,
    },
    {
      question: 'What are the best stops between Rabat and Tangier?',
      answer: `Larache and Asilah are the best coastal stops on the A1. Kenitra is a practical fuel and food break near Rabat.`,
    },
    {
      question: 'Is the A1 motorway safe?',
      answer: `Yes, it is a well-maintained toll motorway. Watch for strong winds, respect speed limits, and keep your rental papers with you.`,
    },
  ],
  peopleAlsoAsk: [
    { question: 'How many hours is Rabat to Tangier by car?', answer: `About 2 hours 35 to 2 hours 40 minutes on the A1 motorway.` },
    { question: 'How much does the train from Rabat to Tangier cost?', answer: `About 95-190 MAD for the Al Boraq high-speed train, which takes around 1 hour 20 minutes.` },
    { question: 'Is there a toll on the Rabat-Tangier motorway?', answer: `Yes. The A1 is a toll motorway: about 82-92 MAD for a car from Rabat to Tangier on ADM's grid.` },
  ],
  relatedDestinations: ['rabat', 'tangier'],
  relatedPosts: ['rabat-airport-car-rental-hidden-fees-avoid', 'rabat-to-chefchaouen-by-car', 'rabat-to-fes-by-car', 'how-to-get-from-rabat-airport-to-city-centre'],
  alternates: ALTERNATES,
};

const FR: BlogPost = {
  slug: SLUG_FR,
  lang: 'fr',
  metaTitle: 'Rabat Tanger en Voiture (Guide 2027) : Route A1, Péage, Durée et Location Aéroport Rabat',
  metaDescription: 'Rabat-Tanger en voiture : environ 247 km sur l\'A1 en 2 h 35. Péage, coût, voiture ou train Al Boraq ou bus, et location de voiture à l\'aéroport Rabat-Salé (RBA).',
  title: 'Rabat Tanger en Voiture : Route A1, Péage, Durée et Location à l\'Aéroport de Rabat (Guide 2027)',
  description: `Réponse rapide : Rabat-Tanger fait environ 247 km par la route et prend environ 2 h 35 sur l'autoroute A1. Carburant plus péage reviennent en général à environ 340-490 MAD. Le train Al Boraq est plus rapide, environ 1 h 20 : la voiture est utile pour un groupe, des bagages ou des étapes à Larache et Asilah. Vous pouvez louer une voiture à l'aéroport Rabat-Salé (RBA) et rejoindre l'A1 en quelques minutes.`,
  keyword: 'rabat tanger en voiture',
  coverImage: COVER,
  coverAlt: 'Rabat Tanger en voiture sur l\'autoroute A1 le long de la côte atlantique',
  publishedISO: '2026-12-03',
  updatedISO: '2026-12-03',
  author: 'Omar L. — Local Casablancais & Spécialiste Road Trip Maroc',
  readingMinutes: 8,
  intro: `Réponse rapide : Rabat-Tanger fait environ 247 km par la route et prend environ 2 h 35 sur l'autoroute A1, avec carburant plus péage en général autour de 340-490 MAD pour tout le trajet. Le train à grande vitesse Al Boraq est plus rapide, environ 1 h 20 : la voiture se justifie à deux ou plus, avec des bagages, ou pour s'arrêter à Larache ou Asilah. Si vous atterrissez à l'aéroport Rabat-Salé (RBA), le plus simple est de louer une voiture à l'aéroport et de rejoindre l'A1 en quelques minutes, sans passer par la ville. Ce guide 2027 couvre la route, le péage et les coûts, le choix voiture ou train, les meilleures étapes et la location de voiture à l'aéroport de Rabat pour ce trajet. Si vous atterrissez à Rabat-Salé, vous pouvez <a href="/fr/rent-a-car/rabat-airport/">louer une voiture à l'aéroport Rabat-Salé (RBA)</a> avec MoroccoForYou Cars, remise aux arrivées.`,
  sections: [
    {
      heading: 'Rabat Tanger en Voiture en un Coup d\'Œil',
      paragraphs: [
        `Le trajet est une ligne droite vers le nord sur l'autoroute A1, qui relie Rabat à Tanger via Kénitra, Larache et Asilah. C'est l'un des trajets longs les plus simples du Maroc. Les chiffres ci-dessous combinent estimations d'itinéraire et données publiées : ce sont des fourchettes réalistes.`,
      ],
      table: {
        caption: 'Rabat Tanger en voiture : l\'essentiel 2027',
        headers: ['Détail', 'À quoi s\'attendre'],
        rows: [
          ['Distance', 'Environ 247 km par la route'],
          ['Durée', 'Environ 2 h 35 à 2 h 40 sans longues pauses'],
          ['Route', 'Autoroute A1 via Kénitra, Larache et Asilah'],
          ['Carburant plus péage', 'Environ 340-490 MAD pour tout le trajet'],
          ['Péage', 'Environ 82-92 MAD en voiture selon la grille ADM (14 MAD Rabat-Kénitra + 68-78 MAD jusqu\'à Tanger), espèces ou Pass Jawaz'],
          ['Depuis l\'aéroport Rabat-Salé (RBA)', 'Proche de l\'échangeur de l\'A1 : vous rejoignez l\'autoroute en quelques minutes'],
        ],
      },
    },
    {
      heading: 'Voiture, Train ou Bus : Que Choisir ?',
      paragraphs: [
        `Le train à grande vitesse Al Boraq met environ 1 h 20 de Rabat à Tanger pour environ 95-190 MAD. Attention : Al Boraq s'arrête à Rabat Agdal, pas à Rabat Ville, desservie seulement par des trains classiques. Le bus CTM prend environ 3 h 35 pour 100-140 MAD. Pour une personne sans bagage, le train gagne en temps et en prix. La voiture gagne pour un groupe, avec des bagages, pour s'arrêter en route ou continuer au-delà de Tanger vers Chefchaouen, Tétouan ou la côte.`,
      ],
      table: {
        caption: 'Rabat Tanger : voiture, train Al Boraq ou bus 2027',
        headers: ['Option', 'Durée', 'Coût', 'Idéal pour'],
        rows: [
          ['Voiture de location', 'Environ 2 h 35', 'Carburant + péage environ 340-490 MAD, plus la location', 'Groupes, bagages, étapes, road trip'],
          ['Train Al Boraq', 'Environ 1 h 20, toutes les heures', 'Environ 95-190 MAD par personne', 'Voyageurs seuls, le plus rapide'],
          ['Bus CTM', 'Environ 3 h 35', 'Environ 100-140 MAD par personne', 'Le moins cher, sans correspondance'],
        ],
      },
    },
    {
      heading: 'Péage et Coût sur l\'A1',
      paragraphs: [
        `L'A1 est une autoroute à péage gérée par Autoroutes du Maroc (ADM). Selon <a href="https://www.adm.co.ma/fr/grille-tarifaire-sur-le-reseau">la grille tarifaire publiée par ADM</a>, une voiture (classe 1) paie 14 MAD entre Rabat et Kénitra, puis 68 MAD de Kénitra Nord à Tanger Ouest ou 78 MAD jusqu'à Tanger Est, soit environ 82-92 MAD pour tout le trajet selon la sortie (environ 103 MAD jusqu'au port Tanger Med). Gardez des dirhams en espèces ou un Pass Jawaz. Tous les trajets dans notre <a href="/blog/peage-autoroute-maroc-tarifs/">guide des péages au Maroc</a>.`,
        `Les estimations d'itinéraire situent carburant plus péage pour un trajet comparable autour de 340-490 MAD. Demandez à votre loueur si la voiture a un Pass Jawaz, qui accélère le passage aux périodes de pointe.`,
      ],
    },
    {
      heading: 'Les Meilleures Étapes en Route',
      paragraphs: [
        `L'A1 passe par plusieurs endroits qui font de bonnes pauses sur la route de Tanger.`,
      ],
      table: {
        caption: 'Meilleures étapes entre Rabat et Tanger 2027',
        headers: ['Étape', 'Pourquoi y aller', 'Temps nécessaire'],
        rows: [
          ['Kénitra', 'Grande ville au nord de Rabat, utile pour le carburant et une pause repas', '30-60 minutes'],
          ['Larache', 'Ville de la côte atlantique, médina calme et front de mer', '1 h 30-2 h'],
          ['Asilah', 'Médina blanchie avec fresques au-dessus de l\'océan, près de Tanger', '1 h 30-2 h'],
        ],
      },
    },
    {
      heading: 'Conseils de Conduite pour Rabat Tanger',
      paragraphs: [
        `L'A1 est une bonne route, mais quelques réflexes facilitent un long trajet sur autoroute.`,
      ],
      list: [
        `Vérifiez la météo : de forts vents ont déjà motivé des alertes d'ADM sur l'autoroute Rabat-Tanger, ralentissez dans les rafales.`,
        `Gardez des espèces pour les péages, ou demandez un Pass Jawaz avec la location.`,
        `Respectez les limitations de vitesse. Les contrôles de police et de vitesse sont fréquents sur les autoroutes marocaines.`,
        `Faites le plein avant de quitter Rabat et gardez papiers de location, passeport et permis sur vous.`,
        `Évitez d'arriver à Tanger de nuit si vous ne connaissez pas la ville, et garez-vous hors de la médina.`,
      ],
    },
    {
      heading: 'Location de Voiture à l\'Aéroport de Rabat pour Aller à Tanger',
      paragraphs: [
        `Si vous arrivez à l'aéroport Rabat-Salé (RBA), louer une voiture sur place évite le transfert vers la ville et vous met sur l'A1 en quelques minutes. C'est la façon la plus rapide de lancer un road trip dans le nord du Maroc : Rabat-Tanger, puis Chefchaouen. Si vous voulez rendre la voiture dans une autre ville, demandez-nous sur WhatsApp si c'est possible pour vos dates avant de réserver.`,
        `Questions fréquentes sur la location de voiture à l'aéroport de Rabat : prenez votre passeport et un permis valide, vérifiez la caution et l'assurance, et photographiez la voiture à la prise en charge. Notre guide sur les frais cachés de la location à l'aéroport de Rabat explique ce qu'il faut surveiller.`,
      ],
      callout: {
        label: '🚗 Location de voiture à l\'aéroport Rabat-Salé (RBA)',
        body: `Nous livrons nos voitures de location à l'arrivée de l'aéroport Rabat-Salé avec accueil gratuit. Économique dès 28 €/jour, assurance incluse. Lisez notre <a href="/blog/location-voiture-aeroport-rabat-sale-frais-caches">guide location de voiture à l'aéroport de Rabat</a> pour chaque modèle et les points de vigilance, ou écrivez-nous : ${WA}`,
      },
    },
    {
      heading: 'Où Aller Ensuite depuis Tanger',
      paragraphs: [
        `Depuis Tanger, vous pouvez continuer vers Chefchaouen, à environ 109-112 km et moins de deux heures. Voyez notre guide <a href="/blog/rabat-chefchaouen-en-voiture">Rabat Chefchaouen en voiture</a> pour combiner les deux, ou notre guide <a href="/blog/rabat-fes-en-voiture">Rabat Fès en voiture</a> pour les villes impériales.`,
      ],
    },
  ],
  faqs: [
    {
      question: 'Quelle est la distance entre Rabat et Tanger en voiture ?',
      answer: `Environ 247 km par la route via l'autoroute A1.`,
    },
    {
      question: 'Combien de temps faut-il pour aller de Rabat à Tanger en voiture ?',
      answer: `Environ 2 h 35 à 2 h 40 sans longues pauses. Prévoyez plus de temps les week-ends d'été et les jours fériés quand l'A1 est chargée.`,
    },
    {
      question: 'Combien coûte le péage Rabat Tanger ?',
      answer: `Environ 82-92 MAD pour une voiture selon la grille publiée par ADM : 14 MAD Rabat-Kénitra puis 68-78 MAD de Kénitra Nord à Tanger, selon la sortie. Carburant plus péage reviennent en général à environ 340-490 MAD pour tout le trajet. Payez en espèces ou avec un Pass Jawaz.`,
    },
    {
      question: 'Est-il plus rapide de prendre le train ou de conduire de Rabat à Tanger ?',
      answer: `Le train Al Boraq est plus rapide, environ 1 h 20 contre environ 2 h 35 en voiture. La voiture est meilleure pour un groupe, des bagages ou des étapes.`,
    },
    {
      question: 'Quelle gare utiliser pour Al Boraq à Rabat ?',
      answer: `Rabat Agdal. Les trains Al Boraq s'arrêtent à Rabat Agdal, tandis que Rabat Ville n'est desservie que par des trains classiques.`,
    },
    {
      question: 'Peut-on louer une voiture à l\'aéroport de Rabat et aller à Tanger ?',
      answer: `Oui. Vous pouvez récupérer une voiture de location à l'aéroport Rabat-Salé (RBA) et rejoindre l'A1 en quelques minutes. Renseignez-vous sur la restitution dans une autre ville avant de réserver.`,
    },
    {
      question: 'Quelles sont les meilleures étapes entre Rabat et Tanger ?',
      answer: `Larache et Asilah sont les meilleures étapes côtières sur l'A1. Kénitra est une pause pratique pour le carburant et un repas près de Rabat.`,
    },
    {
      question: 'L\'autoroute A1 est-elle sûre ?',
      answer: `Oui, c'est une autoroute à péage bien entretenue. Attention aux vents forts, respectez les limitations de vitesse et gardez vos papiers de location sur vous.`,
    },
  ],
  peopleAlsoAsk: [
    { question: 'Combien d\'heures faut-il de Rabat à Tanger en voiture ?', answer: `Environ 2 h 35 à 2 h 40 sur l'autoroute A1.` },
    { question: 'Combien coûte le train Rabat Tanger ?', answer: `Environ 95-190 MAD pour le train à grande vitesse Al Boraq, qui met environ 1 h 20.` },
    { question: 'Y a-t-il un péage sur l\'autoroute Rabat-Tanger ?', answer: `Oui. L'A1 est une autoroute à péage : environ 82-92 MAD en voiture de Rabat à Tanger selon la grille ADM.` },
  ],
  relatedDestinations: ['rabat', 'tangier'],
  relatedPosts: ['location-voiture-aeroport-rabat-sale-frais-caches', 'rabat-chefchaouen-en-voiture', 'rabat-fes-en-voiture'],
  alternates: ALTERNATES,
};

const AR: BlogPost = {
  slug: SLUG_AR,
  lang: 'ar',
  metaTitle: 'من الرباط إلى طنجة بالسيارة (دليل 2027): الطريق السيار A1 والأداء والمدة وكراء السيارات بمطار الرباط',
  metaDescription: 'من الرباط إلى طنجة بالسيارة: نحو 247 كم على الطريق السيار A1 في حوالي ساعتين و35 دقيقة. الأداء والتكلفة والسيارة أم قطار البراق أم الحافلة، وكيف تستأجر سيارة في مطار الرباط سلا.',
  title: 'من الرباط إلى طنجة بالسيارة: الطريق السيار A1 والأداء والمدة وكراء السيارات بمطار الرباط (دليل 2027)',
  description: 'إجابة سريعة: تبعد الرباط عن طنجة نحو 247 كم بالطريق وتستغرق الرحلة حوالي ساعتين و35 دقيقة على الطريق السيار A1. الوقود مع الأداء يبلغان عادة نحو 340 إلى 490 درهماً. قطار البراق أسرع بنحو ساعة و20 دقيقة، فالسيارة مناسبة للمجموعات والحقائب والتوقف في العرائش وأصيلة. يمكنك استئجار سيارة في مطار الرباط سلا والالتحاق بـ A1 في دقائق.',
  keyword: 'من الرباط إلى طنجة بالسيارة',
  coverImage: COVER,
  coverAlt: 'القيادة من الرباط إلى طنجة بالسيارة على الطريق السيار A1 على ساحل الأطلسي',
  publishedISO: '2026-12-03',
  updatedISO: '2026-12-03',
  author: 'عمر ل. — مقيم في الدار البيضاء ومتخصص في الرحلات البرية بالمغرب',
  readingMinutes: 8,
  intro: 'إجابة سريعة: تبعد الرباط عن طنجة نحو 247 كم بالطريق وتستغرق الرحلة حوالي ساعتين و35 دقيقة على الطريق السيار A1، والوقود مع الأداء عادة نحو 340 إلى 490 درهماً للرحلة كاملة. قطار البراق فائق السرعة أسرع بنحو ساعة و20 دقيقة، فالسيارة مفيدة إن كنتم شخصين فأكثر أو معكم حقائب أو أردتم التوقف في العرائش أو أصيلة. وإن كنت تصل إلى مطار الرباط سلا فأبسط خطة أن تستأجر سيارة في المطار وتلتحق بـ A1 في دقائق دون المرور بالمدينة. يغطي هذا الدليل لعام 2027 الطريق والأداء والتكاليف والمفاضلة بين السيارة والقطار وأفضل المحطات وكيفية كراء السيارة في مطار الرباط لهذه الرحلة. إذا كنت ستصل إلى مطار الرباط-سلا، يمكنك <a href="/ar/rent-a-car/rabat-airport/">استئجار سيارة في مطار الرباط-سلا (RBA)</a> مع MoroccoForYou Cars وتسلّمها عند الوصول.',
  sections: [
    {
      heading: 'من الرباط إلى طنجة بالسيارة في نظرة سريعة',
      paragraphs: [
        'الرحلة خط مستقيم شمالاً على الطريق السيار A1 الذي يربط الرباط بطنجة عبر القنيطرة والعرائش وأصيلة. وهي من أسهل الرحلات الطويلة في المغرب. تجمع الأرقام أدناه بين تقديرات مسارات وبيانات منشورة، فاعتبرها نطاقات واقعية.',
      ],
      table: {
        caption: 'من الرباط إلى طنجة بالسيارة: أهم المعلومات 2027',
        headers: ['التفصيل', 'ما تتوقعه'],
        rows: [
          ['المسافة', 'نحو 247 كم بالطريق'],
          ['مدة القيادة', 'حوالي ساعتين و35 إلى ساعتين و40 دقيقة دون توقفات طويلة'],
          ['الطريق', 'الطريق السيار A1 عبر القنيطرة والعرائش وأصيلة'],
          ['الوقود مع الأداء', 'نحو 340-490 درهماً للرحلة كاملة'],
          ['الأداء', 'نحو 82-92 درهماً للسيارة حسب جدول ADM (14 درهماً الرباط-القنيطرة + 68-78 درهماً إلى طنجة)، نقداً أو ببطاقة جواز'],
          ['من مطار الرباط سلا (RBA)', 'قريب من مدخل A1، فتلتحق بالطريق السيار في دقائق'],
        ],
      },
    },
    {
      heading: 'السيارة أم القطار أم الحافلة: أيها أفضل؟',
      paragraphs: [
        'يستغرق قطار البراق فائق السرعة نحو ساعة و20 دقيقة من الرباط إلى طنجة مقابل 95 إلى 190 درهماً تقريباً. انتبه: البراق يتوقف في الرباط أكدال وليس الرباط المدينة التي لا تخدمها إلا القطارات العادية. وتستغرق حافلة سي تي إم نحو 3 ساعات و35 دقيقة مقابل 100 إلى 140 درهماً. لشخص واحد دون حقائب يتفوق القطار في الوقت والسعر. وتتفوق السيارة للمجموعات ومع الحقائب وللتوقف في الطريق أو لمواصلة الرحلة بعد طنجة نحو شفشاون أو تطوان أو الساحل.',
      ],
      table: {
        caption: 'من الرباط إلى طنجة: السيارة أم قطار البراق أم الحافلة 2027',
        headers: ['الخيار', 'المدة', 'التكلفة', 'الأنسب لـ'],
        rows: [
          ['سيارة إيجار', 'نحو ساعتين و35 دقيقة', 'الوقود + الأداء نحو 340-490 درهماً، إضافة إلى الإيجار', 'المجموعات والحقائب والتوقف والرحلة البرية'],
          ['قطار البراق', 'نحو ساعة و20 دقيقة، كل ساعة', 'نحو 95-190 درهماً للشخص', 'المسافر وحده، الأسرع'],
          ['حافلة سي تي إم', 'نحو 3 ساعات و35 دقيقة', 'نحو 100-140 درهماً للشخص', 'الأقل تكلفة دون تغيير'],
        ],
      },
    },
    {
      heading: 'الأداء والتكلفة على الطريق السيار A1',
      paragraphs: [
        'الطريق السيار A1 طريق بأداء تسيّره الشركة الوطنية للطرق السيارة (ADM). حسب <a href="https://www.adm.co.ma/fr/grille-tarifaire-sur-le-reseau">جدول التعرفة المنشور من ADM</a>، تؤدي السيارة العادية (الصنف 1) 14 درهماً بين الرباط والقنيطرة، ثم 68 درهماً من القنيطرة الشمالية إلى طنجة الغربية أو 78 درهماً إلى طنجة الشرقية، أي نحو 82-92 درهماً للرحلة كاملة حسب المخرج (نحو 103 دراهم حتى ميناء طنجة المتوسط). احتفظ بدراهم نقداً أو ببطاقة جواز. كل المسارات في <a href="/blog/rusum-al-tariq-al-sayyar-fi-al-maghrib/">دليل رسوم الطريق السيار في المغرب</a>.',
        'تقدر المسارات الوقود مع الأداء لرحلة مماثلة بنحو 340-490 درهماً. اسأل وكالة الإيجار هل في السيارة بطاقة جواز، فهي تسرّع المرور في أوقات الذروة.',
      ],
    },
    {
      heading: 'أفضل المحطات في الطريق',
      paragraphs: [
        'يمر A1 بعدة أماكن تصلح استراحات جيدة في الطريق إلى طنجة.',
      ],
      table: {
        caption: 'أفضل المحطات بين الرباط وطنجة 2027',
        headers: ['المحطة', 'لماذا تزورها', 'الوقت اللازم'],
        rows: [
          ['القنيطرة', 'مدينة كبيرة شمال الرباط، مفيدة للوقود واستراحة الأكل', '30-60 دقيقة'],
          ['العرائش', 'مدينة على ساحل الأطلسي بمدينة عتيقة هادئة وكورنيش', 'ساعة ونصف إلى ساعتين'],
          ['أصيلة', 'مدينة عتيقة بيضاء بجداريات فوق المحيط وقريبة من طنجة', 'ساعة ونصف إلى ساعتين'],
        ],
      },
    },
    {
      heading: 'نصائح القيادة من الرباط إلى طنجة',
      paragraphs: [
        'الطريق السيار A1 طريق جيد، لكن بعض العادات تسهل الرحلة الطويلة على الطرق السيارة.',
      ],
      list: [
        'تحقق من الطقس: سبق أن أصدرت ADM تحذيرات من الرياح القوية على الطريق السيار الرباط طنجة، فخفف السرعة عند العواصف.',
        'احتفظ بنقود للأداء أو اطلب بطاقة جواز مع الإيجار.',
        'التزم بحدود السرعة. مراقبة الشرطة والسرعة شائعة على الطرق السيارة المغربية.',
        'املأ الخزان قبل مغادرة الرباط واحتفظ بأوراق الإيجار وجواز السفر والرخصة معك.',
        'تجنب الوصول إلى طنجة ليلاً إن لم تكن تعرف المدينة، واركن خارج المدينة العتيقة.',
      ],
    },
    {
      heading: 'كراء السيارات بمطار الرباط للرحلة إلى طنجة',
      paragraphs: [
        'إن كنت تصل إلى مطار الرباط سلا (RBA) فاستئجار سيارة في المطار يوفر الانتقال إلى المدينة ويضعك على A1 في دقائق. وهذه أسرع طريقة لبدء رحلة برية في شمال المغرب: الرباط طنجة ثم شفشاون. وإن أردت إعادة السيارة في مدينة أخرى فاسألنا عبر واتساب هل ذلك ممكن في تواريخك قبل الحجز.',
        'أسئلة شائعة عن كراء السيارات بمطار الرباط: أحضر جواز السفر ورخصة سياقة سارية، وتحقق من الضمان والتأمين، وصوّر السيارة عند الاستلام. يشرح دليلنا عن الرسوم الخفية في كراء السيارات بمطار الرباط ما يجب الانتباه إليه.',
      ],
      callout: {
        label: '🚗 كراء السيارات بمطار الرباط سلا (RBA)',
        body: `نوصل سيارات الإيجار إلى قاعة الوصول بمطار الرباط سلا مع استقبال مجاني. اقتصادية من 28 يورو لليوم مع التأمين. اقرأ <a href="/blog/istijar-sayyara-matar-ribat-sala-rusum-khafiya">دليل استئجار السيارات بمطار الرباط</a> لكل الموديلات وما يجب الانتباه إليه، أو راسلنا: ${WA}`,
      },
    },
    {
      heading: 'إلى أين بعد طنجة',
      paragraphs: [
        'من طنجة يمكنك المتابعة إلى شفشاون على بعد نحو 109-112 كم وأقل من ساعتين. راجع دليلنا <a href="/blog/min-al-ribat-ila-shafshawan-bis-sayyara">من الرباط إلى شفشاون بالسيارة</a> للجمع بين الوجهتين، أو دليلنا <a href="/blog/min-al-ribat-ila-fas-bis-sayyara">من الرباط إلى فاس بالسيارة</a> للمدن الإمبراطورية.',
      ],
    },
  ],
  faqs: [
    { question: 'كم تبعد طنجة عن الرباط بالسيارة؟', answer: 'نحو 247 كم بالطريق عبر الطريق السيار A1.' },
    { question: 'كم تستغرق القيادة من الرباط إلى طنجة؟', answer: 'حوالي ساعتين و35 إلى ساعتين و40 دقيقة دون توقفات طويلة. خصص وقتاً أطول في عطل نهاية الأسبوع الصيفية والأعياد حين يزداد الازدحام على A1.' },
    { question: 'كم أداء الطريق السيار من الرباط إلى طنجة؟', answer: 'نحو 82-92 درهماً للسيارة العادية حسب جدول ADM المنشور: 14 درهماً الرباط-القنيطرة ثم 68-78 درهماً من القنيطرة الشمالية إلى طنجة حسب المخرج. الوقود مع الأداء يبلغان عادة نحو 340-490 درهماً للرحلة كاملة. ادفع نقداً أو ببطاقة جواز.' },
    { question: 'هل القطار أسرع أم القيادة من الرباط إلى طنجة؟', answer: 'قطار البراق أسرع، نحو ساعة و20 دقيقة مقابل نحو ساعتين و35 دقيقة بالسيارة. السيارة أفضل للمجموعات والحقائب والتوقف.' },
    { question: 'أي محطة أستعمل للبراق في الرباط؟', answer: 'الرباط أكدال. قطارات البراق تتوقف في الرباط أكدال، بينما لا تخدم الرباط المدينة إلا القطارات العادية.' },
    { question: 'هل يمكنني استئجار سيارة في مطار الرباط والقيادة إلى طنجة؟', answer: 'نعم. يمكنك استلام سيارة إيجار في مطار الرباط سلا (RBA) والالتحاق بـ A1 في دقائق. اسأل عن إعادة السيارة في مدينة أخرى قبل الحجز.' },
    { question: 'ما أفضل المحطات بين الرباط وطنجة؟', answer: 'العرائش وأصيلة أفضل المحطات الساحلية على A1. والقنيطرة استراحة عملية للوقود والأكل قرب الرباط.' },
    { question: 'هل الطريق السيار A1 آمن؟', answer: 'نعم، هو طريق سيار بأداء وجيد الصيانة. انتبه للرياح القوية والتزم بحدود السرعة واحتفظ بأوراق الإيجار معك.' },
  ],
  peopleAlsoAsk: [
    { question: 'كم ساعة من الرباط إلى طنجة بالسيارة؟', answer: 'حوالي ساعتين و35 إلى ساعتين و40 دقيقة على الطريق السيار A1.' },
    { question: 'كم يكلف القطار من الرباط إلى طنجة؟', answer: 'نحو 95-190 درهماً لقطار البراق فائق السرعة الذي يستغرق نحو ساعة و20 دقيقة.' },
    { question: 'هل يوجد أداء على الطريق السيار الرباط طنجة؟', answer: 'نعم. A1 طريق سيار بأداء: نحو 82-92 درهماً للسيارة من الرباط إلى طنجة حسب جدول ADM.' },
  ],
  relatedDestinations: ['rabat', 'tangier'],
  relatedPosts: ['istijar-sayyara-matar-ribat-sala-rusum-khafiya', 'min-al-ribat-ila-shafshawan-bis-sayyara', 'min-al-ribat-ila-fas-bis-sayyara'],
  alternates: ALTERNATES,
};

BLOG_POSTS.push(EN, FR, AR);