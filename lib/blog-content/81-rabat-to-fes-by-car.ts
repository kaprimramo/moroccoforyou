import { BLOG_POSTS, pex, type BlogPost } from '@/lib/blog';

const SLUG_EN = 'rabat-to-fes-by-car';
const SLUG_FR = 'rabat-fes-en-voiture';
const SLUG_AR = 'min-al-ribat-ila-fas-bis-sayyara';
const ALTERNATES = { en: SLUG_EN, fr: SLUG_FR, ar: SLUG_AR } as const;
const COVER = pex(31027346);
const WA = `<a href="https://wa.me/212634276534">WhatsApp +212 634 276 534</a>`;

const EN: BlogPost = {
  slug: SLUG_EN,
  lang: 'en',
  metaTitle: 'Rabat to Fes by Car 2027: A2 Toll, 2-Hour Drive & Best Stops',
  metaDescription: 'Rabat to Fes by car in 2027: about 200 km on the A2, roughly 2 hours, 52 MAD toll. Car vs ONCF train, stops at Meknes and Volubilis, car rental at Rabat airport (RBA).',
  title: 'Rabat to Fes by Car (2027): A2 Route, 52 MAD Toll, Car vs Train and Stops at Meknes and Volubilis',
  description: `Quick answer: Rabat to Fes is about 200 km by road and takes roughly 2 hours on the A2 expressway. The toll is about 52 MAD for a standard car and fuel plus toll typically comes to 290-430 MAD. The train takes about 2 hours 55 minutes, so the car only wins when you want to stop at Meknes, Moulay Idriss or Volubilis on the way.`,
  keyword: 'rabat to fes by car',
  coverImage: COVER,
  coverAlt: 'Driving from Rabat to Fes by car on the A2 expressway towards Meknes and Volubilis',
  publishedISO: '2026-12-03',
  updatedISO: '2026-12-03',
  author: 'Omar L. — Casablanca Local & Morocco Road Trip Specialist',
  readingMinutes: 8,
  intro: `Quick answer: Rabat to Fes is about 200 km by road and takes roughly 2 hours on the A2 expressway, a straight and easy drive with one toll section. The toll for a standard car is about 52 MAD on ADM's grid, and fuel plus toll typically comes to 290-430 MAD for the whole trip. The train is a real alternative at about 2 hours 55 minutes and 90-190 MAD per person, so a car is worth it mainly when you want to stop at Meknes, Moulay Idriss or Volubilis on the way, or when you are two or more people with luggage. This guide covers the route, the real costs, the car-versus-train choice and the stops that are actually worth the detour. If you land at Rabat-Salé Airport, you can <a href="/rent-a-car/rabat-airport/">rent a car at Rabat airport (RBA)</a> with MoroccoForYou Cars and have it handed over at arrivals.`,
  sections: [
    {
      heading: 'Rabat to Fes by Car at a Glance',
      paragraphs: [
        `The route is one of the simplest long drives in Morocco: you join the A2 expressway out of Rabat and follow it east until Fes. The figures below combine published road data and routing estimates, so treat them as realistic ranges.`,
      ],
      table: {
        caption: 'Rabat to Fes by car: key facts 2027',
        headers: ['Detail', 'What to expect'],
        rows: [
          ['Distance', 'About 200-205 km by road (the A2 itself is about 190 km)'],
          ['Driving time', 'Roughly 2 hours to 2 hours 10 minutes without stops'],
          ['Road', 'A2 expressway: four-lane before the toll station at Sidi Allal El Bahraoui, then it bypasses Meknes'],
          ['Toll (standard car)', 'About 52 MAD for a car (Sidi Allal El Bahraoui - Fes section on ADM\'s grid)'],
          ['Fuel plus toll', 'Roughly 290-430 MAD for the whole trip'],
          ['From Rabat-Salé Airport', 'About 194 km and just under 2 hours'],
        ],
      },
    },
    {
      heading: 'Car, Train or Bus: Which Is Better?',
      paragraphs: [
        `The ONCF train runs hourly from Rabat-Ville to Fes in about 2 hours 53 minutes for roughly 90-190 MAD, and the CTM bus takes around 3 hours for about 95-180 MAD. Both are cheaper for a solo traveller. The car is faster door to door and the only option that lets you stop at Meknes and Volubilis without a second ticket or a taxi.`,
      ],
      table: {
        caption: 'Rabat to Fes: car vs train vs bus 2027',
        headers: ['Option', 'Time', 'Cost', 'Best for'],
        rows: [
          ['Rental car', 'About 2 hours', 'Fuel + toll roughly 290-430 MAD, plus the rental', 'Groups, luggage, stops on the way'],
          ['ONCF train', 'About 2 h 53 min, hourly', 'About 90-190 MAD per person', 'Solo travellers, no stops'],
          ['CTM bus', 'About 3 hours', 'About 95-180 MAD per person', 'Lowest cost'],
        ],
      },
    },
    {
      heading: 'The Route Step by Step',
      paragraphs: [
        `Leave Rabat on the A2 heading east. The first stretch is a four-lane expressway until the toll station at Sidi Allal El Bahraoui, after which the road continues as a toll motorway past Khemisset. It bypasses Meknes with two exits, then runs on to Fes. There is nothing complicated about the navigation: follow the A2 signs to Fes and set a destination in Google Maps or Waze before you leave.`,
        `Take the Meknes exit if you want to stop in the imperial city or continue to Moulay Idriss and Volubilis. Otherwise stay on the A2 to Fes and take the exit for the part of the city where your riad or hotel is.`,
      ],
    },
    {
      heading: 'Best Stops Between Rabat and Fes',
      paragraphs: [
        `The best stops all sit around Meknes, roughly two thirds of the way. Together they make a full, relaxed day if you leave Rabat in the morning.`,
      ],
      table: {
        caption: 'Best stops on the Rabat to Fes drive 2027',
        headers: ['Stop', 'Where', 'Why go', 'Time needed'],
        rows: [
          ['Meknes', 'About 150 km from Rabat, 2 hours', '<a href="https://whc.unesco.org/en/list/793/">UNESCO-listed</a> imperial city with gates, the old medina and royal stables', '2-3 hours'],
          ['Moulay Idriss Zerhoun', 'About 29 km north of Meknes, 74 km from Fes', 'Holy hillside town and the first Arab dynasty of Morocco', '1 hour'],
          ['Volubilis', 'About 4 km from Moulay Idriss, 70 km from Fes', '<a href="https://whc.unesco.org/en/list/836/">UNESCO Roman city</a> with mosaics and a triumphal arch', '1.5-2 hours'],
          ['Ifrane (from Fes)', 'A day trip south of Fes on mountain roads', 'Cedar forest and Barbary macaques', 'Half to full day'],
        ],
      },
    },
    {
      heading: 'A Sample Day: Rabat, Meknes, Volubilis and Fes',
      paragraphs: [
        `Leave Rabat at about 8 am. Reach Meknes by 10 am and spend two hours in the medina and around Bab Mansour. Drive to Moulay Idriss and Volubilis for the afternoon, then continue to Fes, about 70-75 km from Volubilis, and arrive before dark. Fes is hot in summer, with July and August highs averaging around 35 °C, so in summer start earlier and visit Volubilis in the morning.`,
        `If you want to take it slowly, split the trip over two days and sleep in Meknes. You gain an evening in the city and avoid driving after dark.`,
      ],
    },
    {
      heading: 'Driving Tips for Rabat to Fes',
      paragraphs: [
        `The A2 is well maintained, but long motorway drives still need a few habits that make the trip easier.`,
      ],
      list: [
        `Keep cash for the toll booths and carry small notes. Ask your rental agency whether the car has an electronic pass.`,
        `Respect posted speed limits. Police checks and speed controls are common on motorways and on the roads around Meknes.`,
        `Fill the tank before you leave Rabat or Meknes, and keep your rental papers and passport in the glovebox for any police check.`,
        `Avoid driving into Fes medina. Park outside the old city and take a taxi or walk the last stretch. Our <a href="/blog/fes-travel-guide/">Fes travel guide</a> covers where to stay and park.`,
        `Plan to arrive in daylight. Rural roads around Moulay Idriss and Volubilis can have pedestrians, bicycles and animals.`,
      ],
    },
    {
      heading: 'Renting a Car for Rabat to Fes',
      paragraphs: [
        `If you are flying into Rabat-Salé Airport, picking up your car at arrivals saves the transfer into town and puts you on the A2 within minutes. The drive from the airport to Fes is about 194 km and just under two hours.`,
      ],
      callout: {
        label: '🚗 Rent a car at Rabat-Salé Airport',
        body: `We deliver our rental cars to arrivals at Rabat-Salé Airport with a free meet & greet. Economy from 28€/day, insurance included. See our <a href="/blog/rabat-airport-car-rental-hidden-fees-avoid">Rabat airport car rental guide</a> for every model and what to watch for, or message us: ${WA}`,
      },
    },
  ],
  faqs: [
    {
      question: 'How far is Rabat from Fes by car?',
      answer: `About 200-205 km by road. The A2 expressway itself is about 190 km. Without stops the drive takes roughly 2 hours to 2 hours 10 minutes.`,
    },
    {
      question: 'How long does it take to drive from Rabat to Fes?',
      answer: `About 2 hours without stops. Add 3 to 4 hours if you stop at Meknes, Moulay Idriss and Volubilis, and allow extra time on weekends and holidays when the motorway is busier.`,
    },
    {
      question: 'How much is the toll from Rabat to Fes?',
      answer: `About 52 MAD for a standard car: that is the class 1 price of the Sidi Allal El Bahraoui - Fes section on <a href="https://www.adm.co.ma/fr/grille-tarifaire-sur-le-reseau">ADM's published toll grid</a>. Other routes: <a href="/blog/morocco-motorway-tolls-prices/">Morocco motorway tolls</a>. Keep cash for the toll.`,
    },
    {
      question: 'Is it cheaper to drive or take the train from Rabat to Fes?',
      answer: `For one person the train is cheaper, at roughly 90-190 MAD and about 2 hours 53 minutes. For two or more people with luggage, or if you want to stop at Meknes and Volubilis, a car usually works out better. Fuel plus toll comes to roughly 290-430 MAD.`,
    },
    {
      question: 'Which road do I take from Rabat to Fes?',
      answer: `The A2 expressway. It is four-lane before the toll station at Sidi Allal El Bahraoui, bypasses Meknes with two exits and ends at Fes. Follow the signs for Fes.`,
    },
    {
      question: 'What can I see between Rabat and Fes?',
      answer: `Meknes, Moulay Idriss Zerhoun and the Roman ruins of Volubilis are the main stops, all within roughly 70-75 km of Fes. From Fes you can add Ifrane and its cedar forest as a separate day trip.`,
    },
    {
      question: 'Can I drive from Rabat Airport to Fes?',
      answer: `Yes. From Rabat-Salé Airport it is about 194 km and just under two hours by road. You can collect a rental car at arrivals and join the A2 within minutes.`,
    },
    {
      question: 'Is it safe to drive from Rabat to Fes?',
      answer: `Yes. The A2 is a well-maintained motorway. Drive in daylight when you can, respect the posted speed limits, keep your rental papers with you, and take extra care on the rural roads around Moulay Idriss and Volubilis.`,
    },
  ],
  peopleAlsoAsk: [
    { question: 'How many hours is Rabat to Fes by car?', answer: `About 2 hours to 2 hours 10 minutes on the A2 expressway, without stops.` },
    { question: 'Is there a toll between Rabat and Fes?', answer: `Yes. The A2 is a toll motorway. The toll for a standard car is about 52 MAD on ADM's published grid.` },
    { question: 'Is the train from Rabat to Fes direct?', answer: `Yes. ONCF runs direct trains from Rabat-Ville to Fes roughly every hour, taking about 2 hours 53 minutes.` },
  ],
  relatedDestinations: ['rabat', 'fes'],
  relatedPosts: ['rabat-airport-car-rental-hidden-fees-avoid', 'how-to-get-from-rabat-airport-to-city-centre', 'rabat-travel-guide', 'casablanca-to-rabat-by-car'],
  alternates: ALTERNATES,
};

const FR: BlogPost = {
  slug: SLUG_FR,
  lang: 'fr',
  metaTitle: 'Rabat Fès en Voiture 2027 : Péage A2, 2 h de Route et Étapes',
  metaDescription: 'Rabat Fès en voiture en 2027 : environ 200 km sur l\'A2, 2 heures, péage 52 MAD. Voiture ou train ONCF, étapes à Meknès et Volubilis, location à l\'aéroport de Rabat.',
  title: 'Rabat Fès en Voiture (2027) : Route A2, Péage 52 MAD, Voiture ou Train et Étapes à Meknès et Volubilis',
  description: `Réponse rapide : Rabat-Fès fait environ 200 km par la route et prend environ 2 heures sur l'autoroute A2. Le péage est d'environ 52 MAD pour une voiture standard, et carburant plus péage reviennent en général à 290-430 MAD. Le train met environ 2 h 55 : la voiture est surtout utile si vous voulez vous arrêter à Meknès, Moulay Idriss ou Volubilis.`,
  keyword: 'rabat fès en voiture',
  coverImage: COVER,
  coverAlt: 'Rabat Fès en voiture sur l\'autoroute A2 vers Meknès et Volubilis',
  publishedISO: '2026-12-03',
  updatedISO: '2026-12-03',
  author: 'Omar L. — Local Casablancais & Spécialiste Road Trip Maroc',
  readingMinutes: 8,
  intro: `Réponse rapide : Rabat-Fès fait environ 200 km par la route et prend environ 2 heures sur l'autoroute A2, un trajet simple et direct avec un péage. Le péage d'une voiture standard est d'environ 52 MAD selon la grille ADM, et carburant plus péage reviennent en général à 290-430 MAD pour tout le trajet. Le train est une vraie alternative, environ 2 h 55 et 90-190 MAD par personne : la voiture vaut surtout la peine si vous voulez vous arrêter à Meknès, Moulay Idriss ou Volubilis, ou si vous êtes deux ou plus avec des bagages. Ce guide couvre la route, les vrais coûts, le choix voiture ou train, et les étapes qui méritent vraiment le détour. Si vous atterrissez à Rabat-Salé, vous pouvez <a href="/fr/rent-a-car/rabat-airport/">louer une voiture à l'aéroport Rabat-Salé (RBA)</a> avec MoroccoForYou Cars, remise aux arrivées.`,
  sections: [
    {
      heading: 'Rabat Fès en Voiture en un Coup d\'Œil',
      paragraphs: [
        `Le trajet est l'un des plus simples du Maroc : vous prenez l'autoroute A2 à la sortie de Rabat et vous la suivez vers l'est jusqu'à Fès. Les chiffres ci-dessous combinent des données routières publiées et des estimations d'itinéraire : ce sont des fourchettes réalistes.`,
      ],
      table: {
        caption: 'Rabat Fès en voiture : l\'essentiel 2027',
        headers: ['Détail', 'À quoi s\'attendre'],
        rows: [
          ['Distance', 'Environ 200-205 km par la route (l\'A2 elle-même fait environ 190 km)'],
          ['Durée', 'Environ 2 h à 2 h 10 sans arrêt'],
          ['Route', 'Autoroute A2 : quatre voies avant la gare de péage de Sidi Allal El Bahraoui, puis contournement de Meknès'],
          ['Péage (voiture standard)', 'Environ 52 MAD en voiture (tronçon Sidi Allal El Bahraoui - Fès, grille ADM)'],
          ['Carburant plus péage', 'Environ 290-430 MAD pour tout le trajet'],
          ['Depuis l\'aéroport Rabat-Salé', 'Environ 194 km et un peu moins de 2 heures'],
        ],
      },
    },
    {
      heading: 'Voiture, Train ou Bus : Que Choisir ?',
      paragraphs: [
        `Le train ONCF part toutes les heures de Rabat-Ville vers Fès en environ 2 h 53 pour 90-190 MAD, et le bus CTM prend environ 3 heures pour 95-180 MAD. Les deux sont moins chers pour un voyageur seul. La voiture est plus rapide de porte à porte et la seule option qui permet de s'arrêter à Meknès et Volubilis sans second billet ni taxi.`,
      ],
      table: {
        caption: 'Rabat Fès : voiture, train ou bus 2027',
        headers: ['Option', 'Durée', 'Coût', 'Idéal pour'],
        rows: [
          ['Voiture de location', 'Environ 2 h', 'Carburant + péage environ 290-430 MAD, plus la location', 'Groupes, bagages, étapes en route'],
          ['Train ONCF', 'Environ 2 h 53, toutes les heures', 'Environ 90-190 MAD par personne', 'Voyageurs seuls, sans arrêt'],
          ['Bus CTM', 'Environ 3 h', 'Environ 95-180 MAD par personne', 'Le moins cher'],
        ],
      },
    },
    {
      heading: 'L\'Itinéraire Pas à Pas',
      paragraphs: [
        `Quittez Rabat sur l'A2 en direction de l'est. Le premier tronçon est une voie rapide à quatre voies jusqu'à la gare de péage de Sidi Allal El Bahraoui, puis la route continue en autoroute à péage après Khémisset. Elle contourne Meknès avec deux sorties, puis file vers Fès. La navigation n'a rien de compliqué : suivez les panneaux Fès et entrez la destination dans Google Maps ou Waze avant de partir.`,
        `Prenez la sortie Meknès si vous voulez vous arrêter dans la ville impériale ou poursuivre vers Moulay Idriss et Volubilis. Sinon, restez sur l'A2 jusqu'à Fès et sortez vers le quartier de votre riad ou de votre hôtel.`,
      ],
    },
    {
      heading: 'Les Meilleures Étapes entre Rabat et Fès',
      paragraphs: [
        `Les meilleures étapes se concentrent autour de Meknès, aux deux tiers du trajet. Ensemble, elles font une journée complète et détendue si vous partez de Rabat le matin.`,
      ],
      table: {
        caption: 'Meilleures étapes sur la route Rabat-Fès 2027',
        headers: ['Étape', 'Où', 'Pourquoi y aller', 'Temps nécessaire'],
        rows: [
          ['Meknès', 'Environ 150 km de Rabat, 2 h', 'Ville impériale <a href="https://whc.unesco.org/en/list/793/">classée UNESCO</a>, portes monumentales, vieille médina et écuries royales', '2-3 h'],
          ['Moulay Idriss Zerhoun', 'Environ 29 km au nord de Meknès, 74 km de Fès', 'Ville sainte sur la colline, première dynastie arabe du Maroc', '1 h'],
          ['Volubilis', 'Environ 4 km de Moulay Idriss, 70 km de Fès', '<a href="https://whc.unesco.org/en/list/836/">Cité romaine classée UNESCO</a>, mosaïques et arc de triomphe', '1 h 30-2 h'],
          ['Ifrane (depuis Fès)', 'Excursion au sud de Fès par la montagne', 'Forêt de cèdres et macaques de Barbarie', 'Demi-journée à journée'],
        ],
      },
    },
    {
      heading: 'Une Journée Type : Rabat, Meknès, Volubilis et Fès',
      paragraphs: [
        `Partez de Rabat vers 8 h. Arrivez à Meknès vers 10 h et passez deux heures dans la médina et autour de Bab Mansour. Roulez ensuite vers Moulay Idriss et Volubilis l'après-midi, puis continuez vers Fès, à environ 70-75 km de Volubilis, et arrivez avant la nuit. Fès est chaude l'été, avec des maximales moyennes d'environ 35 °C en juillet et août : en été, partez plus tôt et visitez Volubilis le matin.`,
        `Si vous voulez prendre votre temps, répartissez le trajet sur deux jours et dormez à Meknès. Vous gagnez une soirée en ville et évitez de conduire de nuit.`,
      ],
    },
    {
      heading: 'Conseils de Conduite pour Rabat Fès',
      paragraphs: [
        `L'A2 est bien entretenue, mais un long trajet sur autoroute demande quelques réflexes qui facilitent le voyage.`,
      ],
      list: [
        `Gardez de l'argent liquide pour les péages et de la petite monnaie. Demandez à votre loueur si la voiture a un badge électronique.`,
        `Respectez les limitations de vitesse affichées. Les contrôles de police et de vitesse sont fréquents sur les autoroutes et autour de Meknès.`,
        `Faites le plein avant de quitter Rabat ou Meknès, et gardez les papiers de location et votre passeport dans la boîte à gants en cas de contrôle.`,
        `Évitez d'entrer dans la médina de Fès en voiture. Garez-vous en dehors de la vieille ville et prenez un taxi ou marchez le dernier tronçon. Notre <a href="/blog/guide-voyage-fes/">guide de Fès</a> explique où dormir et se garer.`,
        `Prévoyez d'arriver de jour. Les routes rurales autour de Moulay Idriss et de Volubilis peuvent comporter des piétons, des vélos et des animaux.`,
      ],
    },
    {
      heading: 'Louer une Voiture pour Rabat Fès',
      paragraphs: [
        `Si vous arrivez à l'aéroport Rabat-Salé, récupérer votre voiture à l'arrivée évite le transfert vers la ville et vous met sur l'A2 en quelques minutes. Le trajet de l'aéroport à Fès fait environ 194 km et dure un peu moins de deux heures.`,
      ],
      callout: {
        label: '🚗 Louer une voiture à l\'aéroport Rabat-Salé',
        body: `Nous livrons nos voitures de location à l'arrivée de l'aéroport Rabat-Salé avec accueil gratuit. Économique dès 28 €/jour, assurance incluse. Voyez notre <a href="/blog/location-voiture-aeroport-rabat-sale-frais-caches">guide location de voiture à l'aéroport de Rabat</a> pour chaque modèle et les points de vigilance, ou écrivez-nous : ${WA}`,
      },
    },
  ],
  faqs: [
    {
      question: 'Quelle est la distance entre Rabat et Fès en voiture ?',
      answer: `Environ 200-205 km par la route. L'autoroute A2 elle-même fait environ 190 km. Sans arrêt, le trajet dure environ 2 h à 2 h 10.`,
    },
    {
      question: 'Combien de temps faut-il pour aller de Rabat à Fès en voiture ?',
      answer: `Environ 2 heures sans arrêt. Ajoutez 3 à 4 heures si vous vous arrêtez à Meknès, Moulay Idriss et Volubilis, et prévoyez plus de temps le week-end et les jours fériés quand l'autoroute est plus chargée.`,
    },
    {
      question: 'Combien coûte le péage Rabat Fès ?',
      answer: `Environ 52 MAD pour une voiture standard : c'est le tarif classe 1 du tronçon Sidi Allal El Bahraoui - Fès sur <a href="https://www.adm.co.ma/fr/grille-tarifaire-sur-le-reseau">la grille publiée par ADM</a>. Autres trajets : <a href="/blog/peage-autoroute-maroc-tarifs/">péage autoroute Maroc</a>. Gardez de l'argent liquide pour le péage.`,
    },
    {
      question: 'Est-il moins cher de conduire ou de prendre le train de Rabat à Fès ?',
      answer: `Pour une personne, le train est moins cher, environ 90-190 MAD et 2 h 53. Pour deux personnes ou plus avec des bagages, ou si vous voulez vous arrêter à Meknès et Volubilis, la voiture revient en général mieux. Carburant plus péage coûtent environ 290-430 MAD.`,
    },
    {
      question: 'Quelle route prendre de Rabat à Fès ?',
      answer: `L'autoroute A2. Elle est à quatre voies avant la gare de péage de Sidi Allal El Bahraoui, contourne Meknès avec deux sorties et se termine à Fès. Suivez les panneaux Fès.`,
    },
    {
      question: 'Que voir entre Rabat et Fès ?',
      answer: `Meknès, Moulay Idriss Zerhoun et les ruines romaines de Volubilis sont les principales étapes, toutes à environ 70-75 km de Fès. Depuis Fès, vous pouvez ajouter Ifrane et sa forêt de cèdres en excursion séparée.`,
    },
    {
      question: 'Peut-on aller de l\'aéroport de Rabat à Fès en voiture ?',
      answer: `Oui. Depuis l'aéroport Rabat-Salé, il y a environ 194 km et un peu moins de deux heures de route. Vous pouvez récupérer une voiture de location à l'arrivée et rejoindre l'A2 en quelques minutes.`,
    },
    {
      question: 'Est-ce sûr de conduire de Rabat à Fès ?',
      answer: `Oui. L'A2 est une autoroute bien entretenue. Conduisez de jour quand c'est possible, respectez les limitations de vitesse, gardez vos papiers de location sur vous et soyez plus prudent sur les routes rurales autour de Moulay Idriss et de Volubilis.`,
    },
  ],
  peopleAlsoAsk: [
    { question: 'Combien d\'heures faut-il de Rabat à Fès en voiture ?', answer: `Environ 2 h à 2 h 10 sur l'autoroute A2, sans arrêt.` },
    { question: 'Y a-t-il un péage entre Rabat et Fès ?', answer: `Oui. L'A2 est une autoroute à péage. Le péage d'une voiture standard est d'environ 52 MAD selon la grille publiée par ADM.` },
    { question: 'Le train Rabat Fès est-il direct ?', answer: `Oui. L'ONCF fait circuler des trains directs de Rabat-Ville à Fès environ toutes les heures, en 2 h 53 environ.` },
  ],
  relatedDestinations: ['rabat', 'fes'],
  relatedPosts: ['location-voiture-aeroport-rabat-sale-frais-caches', 'aeroport-rabat-sale-centre-ville-taxi-bus-tram', 'casablanca-rabat-en-voiture'],
  alternates: ALTERNATES,
};

const AR: BlogPost = {
  slug: SLUG_AR,
  lang: 'ar',
  metaTitle: 'من الرباط إلى فاس بالسيارة 2027: أداء A2 وساعتان من الطريق والمحطات',
  metaDescription: 'القيادة من الرباط إلى فاس: نحو 200 كم على الطريق السيار A2 في ساعتين تقريباً، والأداء نحو 52 درهماً، السيارة أم القطار، وأفضل المحطات: مكناس ومولاي إدريس وليلي.',
  title: 'من الرباط إلى فاس بالسيارة (2027): الطريق A2 وأداء 52 درهماً والسيارة أم القطار ومحطات مكناس ووليلي',
  description: 'إجابة سريعة: تبعد الرباط عن فاس نحو 200 كم بالطريق وتستغرق الرحلة ساعتين تقريباً على الطريق السيار A2. الأداء نحو 52 درهماً لسيارة عادية، والوقود مع الأداء يبلغان عادة 290 إلى 430 درهماً. يستغرق القطار نحو ساعتين و55 دقيقة، فالسيارة مفيدة خصوصاً إن أردت التوقف في مكناس أو مولاي إدريس أو وليلي.',
  keyword: 'من الرباط إلى فاس بالسيارة',
  coverImage: COVER,
  coverAlt: 'القيادة من الرباط إلى فاس بالسيارة على الطريق السيار A2 نحو مكناس ووليلي',
  publishedISO: '2026-12-03',
  updatedISO: '2026-12-03',
  author: 'عمر ل. — مقيم في الدار البيضاء ومتخصص في الرحلات البرية بالمغرب',
  readingMinutes: 8,
  intro: 'إجابة سريعة: تبعد الرباط عن فاس نحو 200 كم بالطريق وتستغرق الرحلة ساعتين تقريباً على الطريق السيار A2، وهي رحلة سهلة ومباشرة فيها محطة أداء واحدة. أداء السيارة العادية نحو 52 درهماً، والوقود مع الأداء يبلغان عادة 290 إلى 430 درهماً للرحلة كاملة. القطار بديل حقيقي بنحو ساعتين و55 دقيقة وبين 90 و190 درهماً للشخص، فتستحق السيارة خصوصاً إن أردت التوقف في مكناس أو مولاي إدريس أو وليلي، أو كنتم شخصين فأكثر مع حقائب. يغطي هذا الدليل الطريق والتكاليف الحقيقية والمفاضلة بين السيارة والقطار والمحطات التي تستحق الانعطاف فعلاً. إذا كنت ستصل إلى مطار الرباط-سلا، يمكنك <a href="/ar/rent-a-car/rabat-airport/">استئجار سيارة في مطار الرباط-سلا (RBA)</a> مع MoroccoForYou Cars وتسلّمها عند الوصول.',
  sections: [
    {
      heading: 'من الرباط إلى فاس بالسيارة في نظرة سريعة',
      paragraphs: [
        'الطريق من أسهل الرحلات الطويلة في المغرب: تدخل الطريق السيار A2 عند الخروج من الرباط وتتبعه شرقاً حتى فاس. تجمع الأرقام أدناه بين بيانات طرق منشورة وتقديرات مسارات، فاعتبرها نطاقات واقعية.',
      ],
      table: {
        caption: 'من الرباط إلى فاس بالسيارة: أهم المعلومات 2027',
        headers: ['التفصيل', 'ما تتوقعه'],
        rows: [
          ['المسافة', 'نحو 200-205 كم بالطريق (والطريق السيار A2 نفسه نحو 190 كم)'],
          ['مدة القيادة', 'من ساعتين إلى ساعتين و10 دقائق تقريباً دون توقف'],
          ['الطريق', 'الطريق السيار A2: أربعة مسارات قبل محطة الأداء بسيدي علال البحراوي، ثم يتجاوز مكناس'],
          ['الأداء (سيارة عادية)', 'نحو 52 درهماً للسيارة (مقطع سيدي علال البحراوي - فاس حسب جدول ADM)'],
          ['الوقود مع الأداء', 'نحو 290-430 درهماً للرحلة كاملة'],
          ['من مطار الرباط سلا', 'نحو 194 كم وأقل من ساعتين بقليل'],
        ],
      },
    },
    {
      heading: 'السيارة أم القطار أم الحافلة: أيها أفضل؟',
      paragraphs: [
        'يسير قطار ONCF كل ساعة من الرباط المدينة إلى فاس في نحو ساعتين و53 دقيقة مقابل 90 إلى 190 درهماً تقريباً، وتستغرق حافلة سي تي إم نحو 3 ساعات مقابل 95 إلى 180 درهماً. كلاهما أرخص للمسافر وحده. السيارة أسرع من الباب إلى الباب، وهي الخيار الوحيد الذي يتيح التوقف في مكناس ووليلي دون تذكرة ثانية أو تاكسي.',
      ],
      table: {
        caption: 'من الرباط إلى فاس: السيارة أم القطار أم الحافلة 2027',
        headers: ['الخيار', 'المدة', 'التكلفة', 'الأنسب لـ'],
        rows: [
          ['سيارة إيجار', 'نحو ساعتين', 'الوقود + الأداء نحو 290-430 درهماً، إضافة إلى الإيجار', 'المجموعات والحقائب والتوقف في الطريق'],
          ['قطار ONCF', 'نحو ساعتين و53 دقيقة، كل ساعة', 'نحو 90-190 درهماً للشخص', 'المسافر وحده دون توقف'],
          ['حافلة سي تي إم', 'نحو 3 ساعات', 'نحو 95-180 درهماً للشخص', 'الأقل تكلفة'],
        ],
      },
    },
    {
      heading: 'الطريق خطوة بخطوة',
      paragraphs: [
        'اخرج من الرباط على الطريق السيار A2 متجهاً شرقاً. المقطع الأول طريق سريع بأربعة مسارات حتى محطة الأداء بسيدي علال البحراوي، ثم يتابع الطريق كطريق سيار بأداء بعد الخميسات. ويتجاوز مكناس بمخرجين، ثم يمتد إلى فاس. لا تعقيد في التنقل: اتبع لافتات فاس وحدد الوجهة في خرائط جوجل أو واز قبل الانطلاق.',
        'اخرج من مخرج مكناس إن أردت التوقف في المدينة الإمبراطورية أو متابعة الطريق إلى مولاي إدريس ووليلي. وإلا فابقَ على A2 حتى فاس واخرج نحو الحي الذي يوجد فيه رياضك أو فندقك.',
      ],
    },
    {
      heading: 'أفضل المحطات بين الرباط وفاس',
      paragraphs: [
        'أفضل المحطات كلها حول مكناس، على بعد ثلثي الطريق تقريباً. وتشكل معاً يوماً كاملاً مريحاً إن غادرت الرباط صباحاً.',
      ],
      table: {
        caption: 'أفضل المحطات على طريق الرباط فاس 2027',
        headers: ['المحطة', 'الموقع', 'لماذا تزورها', 'الوقت اللازم'],
        rows: [
          ['مكناس', 'نحو 150 كم من الرباط، ساعتان', 'مدينة إمبراطورية <a href="https://whc.unesco.org/en/list/793/">مصنفة لدى اليونسكو</a> بأبواب ضخمة ومدينة عتيقة وإسطبلات ملكية', '2-3 ساعات'],
          ['مولاي إدريس زرهون', 'نحو 29 كم شمال مكناس و74 كم من فاس', 'مدينة مقدسة على تلة وأول سلالة عربية في المغرب', 'ساعة'],
          ['وليلي', 'نحو 4 كم من مولاي إدريس و70 كم من فاس', '<a href="https://whc.unesco.org/en/list/836/">مدينة رومانية مصنفة لدى اليونسكو</a> بفسيفساء وقوس نصر', 'ساعة ونصف إلى ساعتين'],
          ['إفران (من فاس)', 'رحلة يوم جنوب فاس عبر طرق جبلية', 'غابة أرز وقرود المكاك', 'نصف يوم إلى يوم'],
        ],
      },
    },
    {
      heading: 'يوم نموذجي: الرباط ومكناس ووليلي وفاس',
      paragraphs: [
        'غادر الرباط نحو الثامنة صباحاً. تصل مكناس نحو العاشرة وتقضي ساعتين في المدينة العتيقة وحول باب المنصور. ثم تتجه إلى مولاي إدريس ووليلي بعد الظهر، وتتابع إلى فاس على بعد نحو 70-75 كم من وليلي، وتصل قبل الغروب. فاس حارة صيفاً، ومتوسط الحرارة القصوى نحو 35 درجة مئوية في يوليوز وغشت، فابدأ مبكراً صيفاً وزر وليلي صباحاً.',
        'وإن أردت التمهل فقسّم الرحلة على يومين وبِت في مكناس. تربح أمسية في المدينة وتتجنب القيادة ليلاً.',
      ],
    },
    {
      heading: 'نصائح القيادة من الرباط إلى فاس',
      paragraphs: [
        'الطريق السيار A2 جيد الصيانة، لكن الرحلات الطويلة على الطرق السيارة تحتاج بعض العادات التي تسهل الرحلة.',
      ],
      list: [
        'احتفظ بنقود للأداء وبأوراق صغيرة. واسأل وكالة الإيجار هل في السيارة جهاز أداء إلكتروني.',
        'التزم بحدود السرعة المعلنة. مراقبة الشرطة والسرعة شائعة على الطرق السيارة وحول مكناس.',
        'املأ الخزان قبل مغادرة الرباط أو مكناس، واحتفظ بأوراق الإيجار وجواز السفر في مكان قريب لأي مراقبة.',
        'تجنب دخول المدينة العتيقة بفاس بالسيارة. اركن خارج المدينة القديمة وخذ تاكسي أو امشِ المقطع الأخير. يشرح <a href="/blog/dalil-safar-fas/">دليل السفر إلى فاس</a> أين تقيم وأين تركن.',
        'خطط للوصول نهاراً. قد توجد في الطرق القروية حول مولاي إدريس ووليلي مشاة ودراجات وحيوانات.',
      ],
    },
    {
      heading: 'استئجار سيارة للرحلة من الرباط إلى فاس',
      paragraphs: [
        'إن كنت تصل إلى مطار الرباط سلا فاستلام السيارة عند الوصول يوفر الانتقال إلى المدينة ويضعك على A2 في دقائق. المسافة من المطار إلى فاس نحو 194 كم وأقل من ساعتين بقليل.',
      ],
      callout: {
        label: '🚗 استأجر سيارة في مطار الرباط سلا',
        body: `نوصل سيارات الإيجار إلى قاعة الوصول بمطار الرباط سلا مع استقبال مجاني. اقتصادية من 28 يورو لليوم مع التأمين. راجع <a href="/blog/istijar-sayyara-matar-ribat-sala-rusum-khafiya">دليل استئجار السيارات بمطار الرباط</a> لكل الموديلات وما يجب الانتباه إليه، أو راسلنا: ${WA}`,
      },
    },
  ],
  faqs: [
    { question: 'كم تبعد الرباط عن فاس بالسيارة؟', answer: 'نحو 200-205 كم بالطريق. والطريق السيار A2 نفسه نحو 190 كم. دون توقف تستغرق الرحلة من ساعتين إلى ساعتين و10 دقائق تقريباً.' },
    { question: 'كم تستغرق القيادة من الرباط إلى فاس؟', answer: 'نحو ساعتين دون توقف. أضف 3 إلى 4 ساعات إن توقفت في مكناس ومولاي إدريس ووليلي، وخصص وقتاً أطول في عطل نهاية الأسبوع والأعياد حين يزداد الازدحام.' },
    { question: 'كم أداء الطريق السيار من الرباط إلى فاس؟', answer: 'نحو 52 درهماً لسيارة عادية، وهو سعر الصنف 1 لمقطع سيدي علال البحراوي - فاس في <a href="https://www.adm.co.ma/fr/grille-tarifaire-sur-le-reseau">جدول ADM المنشور</a>. احتفظ بنقود للأداء. مسارات أخرى: <a href="/blog/rusum-al-tariq-al-sayyar-fi-al-maghrib/">رسوم الطريق السيار في المغرب</a>.' },
    { question: 'هل القيادة أرخص أم القطار من الرباط إلى فاس؟', answer: 'للشخص الواحد القطار أرخص، نحو 90-190 درهماً وساعتان و53 دقيقة. لشخصين أو أكثر مع حقائب، أو إن أردت التوقف في مكناس ووليلي، فالسيارة تكون عادة أفضل. الوقود مع الأداء نحو 290-430 درهماً.' },
    { question: 'أي طريق أسلك من الرباط إلى فاس؟', answer: 'الطريق السيار A2. هو بأربعة مسارات قبل محطة الأداء بسيدي علال البحراوي، ويتجاوز مكناس بمخرجين وينتهي في فاس. اتبع لافتات فاس.' },
    { question: 'ماذا أزور بين الرباط وفاس؟', answer: 'مكناس ومولاي إدريس زرهون وآثار وليلي الرومانية هي المحطات الرئيسية، وكلها على بعد نحو 70-75 كم من فاس. ومن فاس يمكنك إضافة إفران وغابة الأرز كرحلة يوم منفصلة.' },
    { question: 'هل يمكنني القيادة من مطار الرباط إلى فاس؟', answer: 'نعم. من مطار الرباط سلا نحو 194 كم وأقل من ساعتين بقليل. يمكنك استلام سيارة إيجار عند الوصول والالتحاق بـ A2 في دقائق.' },
    { question: 'هل القيادة آمنة من الرباط إلى فاس؟', answer: 'نعم. الطريق السيار A2 جيد الصيانة. قد نهاراً متى أمكن والتزم بحدود السرعة واحتفظ بأوراق الإيجار معك، وكن أكثر حذراً على الطرق القروية حول مولاي إدريس ووليلي.' },
  ],
  peopleAlsoAsk: [
    { question: 'كم ساعة من الرباط إلى فاس بالسيارة؟', answer: 'من ساعتين إلى ساعتين و10 دقائق تقريباً على الطريق السيار A2 دون توقف.' },
    { question: 'هل يوجد أداء بين الرباط وفاس؟', answer: 'نعم. A2 طريق سيار بأداء. أداء السيارة العادية نحو 52 درهماً حسب جدول ADM المنشور.' },
    { question: 'هل القطار من الرباط إلى فاس مباشر؟', answer: 'نعم. تسير قطارات ONCF المباشرة من الرباط المدينة إلى فاس تقريباً كل ساعة، وتستغرق نحو ساعتين و53 دقيقة.' },
  ],
  relatedDestinations: ['rabat', 'fes'],
  relatedPosts: ['istijar-sayyara-matar-ribat-sala-rusum-khafiya', 'min-matar-al-ribat-sala-ila-wasat-al-madina', 'min-dar-al-bayda-ila-al-ribat-bis-sayyara'],
  alternates: ALTERNATES,
};

BLOG_POSTS.push(EN, FR, AR);