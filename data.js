// Données du site Kriseis. Ce fichier est le seul à mettre à jour pour faire vivre le site.
// zones : codes pays ISO 3166 numériques (carte) ; places : lieux ponctuels.
// rel : "off" = source officielle ; "press" = média ; "analyse" = centre de recherche ; "claim" = allégation non confirmée.
window.KRISEIS = {
  updated: "2026-12-03",
  dossiers: [
    {
      id: "ukraine-financement",
      zones: ["804","643"],
      places: [{ name: "Bruxelles — Conseil européen", lat: 50.8427, lon: 4.3830 }],
      title: "Financement de l'Ukraine et avoirs russes gelés",
      status: "actif",
      since: "2025-12-12",
      updated: "2026-12-03",
      change: "Le prêt européen de 90 milliards d'euros couvre 2026 et 2027. Le projet de « prêt de réparations » adossé aux avoirs russes immobilisés reste à l'étude.",
      watch: [
        "Suite donnée au mandat de travail sur un prêt de réparations",
        "Prochain Conseil européen (date à confirmer)"
      ],
      events: [
        { date: "2025-12-19", text: "Le Conseil européen décide d'un prêt de 90 milliards d'euros à l'Ukraine pour 2026-2027, financé par un emprunt de l'UE ; le texte est soutenu par 25 chefs d'État ou de gouvernement.", src: "Conseil européen, EUCO 26/25", url: "https://data.consilium.europa.eu/doc/document/ST-26-2025-INIT/en/pdf", rel: "off" },
        { date: "2025-12-19", text: "Faute d'accord, le prêt de réparations fondé sur les avoirs russes n'est pas retenu ; la Commission est chargée de poursuivre le travail.", src: "Kyiv Post", url: "https://www.kyivpost.com/post/66567", rel: "press" },
        { date: "2025-12-12", text: "Un règlement du Conseil prolonge le gel des avoirs de la Banque centrale russe jusqu'à la fin de la guerre et au versement de réparations.", src: "OSW (Varsovie)", url: "https://www.osw.waw.pl/en/publikacje/analyses/2025-12-19/a-bitter-compromise-over-eus-financial-assistance-to-ukraine", rel: "analyse" }
      ]
    },
    {
      id: "elargissement",
      zones: ["804","498","348"],
      places: [{ name: "Luxembourg — conférences intergouvernementales", lat: 49.6116, lon: 6.1319 }],
      title: "Élargissement : Ukraine et Moldavie",
      status: "actif",
      since: "2026-06-15",
      updated: "2026-12-03",
      change: "La Hongrie a levé en octobre son veto sur la progression des négociations. L'UE évoque une conclusion possible des négociations avec la Moldavie dès 2028.",
      watch: [
        "Ouverture et clôture des clusters de négociation",
        "Découplage éventuel des candidatures moldave et ukrainienne",
        "Référendum hongrois promis sur l'adhésion de l'Ukraine en fin de négociation"
      ],
      events: [
        { date: "2026-10-14", text: "Lors de deux conférences intergouvernementales à Luxembourg, les 27 donnent leur feu vert à la poursuite des négociations ; la Hongrie lève son veto.", src: "European Pravda", url: "https://www.eurointegration.com.ua/eng/articles/2026/10/14/7247678/index.amp", rel: "press" },
        { date: "2026-09-08", text: "La Hongrie bloque à nouveau l'approbation des résultats d'examen des clusters 2 et 3 pour l'Ukraine.", src: "Ukrainska Pravda", url: "https://www.pravda.com.ua/eng/news/2026/09/08/8052477/", rel: "press" },
        { date: "2026-07-10", text: "Les 27 s'accordent à l'unanimité pour ouvrir le cluster 6 avec l'Ukraine et la Moldavie.", src: "Euronews", url: "https://www.euronews.com/2026/07/10/eu-agrees-to-open-a-new-accession-cluster-with-ukraine-and-moldova", rel: "press" },
        { date: "2026-06-15", text: "Ouverture du premier cluster (« fondamentaux ») avec l'Ukraine et la Moldavie, après la levée d'un veto hongrois de près de deux ans.", src: "OSW (Varsovie)", url: "https://www.osw.waw.pl/en/publikacja/34107/pdf", rel: "analyse" }
      ]
    },
    {
      id: "safe",
      zones: ["056","100","196","191","208","724","620","642"],
      places: [{ name: "Bruxelles — Commission européenne", lat: 50.8430, lon: 4.3820 }],
      title: "Réarmement européen : l'instrument SAFE",
      status: "actif",
      since: "2025-05-29",
      updated: "2026-12-03",
      change: "La quasi-totalité des plans nationaux a été validée début 2026 ; les premiers versements étaient annoncés pour le printemps 2026.",
      watch: [
        "Validation des plans nationaux restants",
        "Fin des versements prévue au 31 décembre 2030"
      ],
      events: [
        { date: "2026-02-17", text: "Les ministres approuvent 16 des 19 plans nationaux, ouvrant la voie aux premiers préfinancements.", src: "Euronews", url: "https://www.euronews.com/2026/02/17/ministers-greenlight-member-states-plans-worth-half-of-eus-150bn-defence-loan-scheme", rel: "press" },
        { date: "2026-01-15", text: "La Commission approuve les plans de huit États membres (Belgique, Bulgarie, Chypre, Croatie, Danemark, Espagne, Portugal, Roumanie).", src: "Commission européenne, DG DEFIS", url: "https://defence-industry-space.ec.europa.eu/commission-approves-first-wave-defence-funding-eight-member-states-under-safe-2026-01-15_en", rel: "off" },
        { date: "2025-11-30", text: "Dix-neuf États membres ont déposé un plan national d'investissement pour obtenir un prêt.", src: "Parlement européen, Legislative Train", url: "https://www.europarl.europa.eu/legislative-train/theme-a-new-era-for-european-defence-and-security/file-security-action-for-europe-(safe)", rel: "off" },
        { date: "2025-05-29", text: "Entrée en vigueur du règlement SAFE : jusqu'à 150 milliards d'euros de prêts pour des achats de défense en commun.", src: "Conseil de l'UE", url: "https://www.consilium.europa.eu/en/policies/safe/", rel: "off" }
      ]
    },
    {
      id: "sanctions",
      zones: ["643"],
      places: [{ name: "Bruxelles — Conseil de l'UE", lat: 50.8427, lon: 4.3830 }],
      title: "Sanctions de l'UE contre la Russie",
      status: "actif",
      since: "2026-04-23",
      updated: "2026-12-03",
      change: "L'UE alterne désormais grands paquets de sanctions et désignations adoptées « en continu ».",
      watch: [
        "Prochain paquet de sanctions (22e)",
        "1er janvier 2027 : l'interdiction de services aux méthaniers s'étend aux navires de pays tiers"
      ],
      events: [
        { date: "2026-07-23", text: "Adoption du 21e paquet de sanctions, présenté comme le plus important en nombre d'inscriptions depuis quatre ans.", src: "SEAE", url: "https://www.eeas.europa.eu/eeas/brick-brick-eu-dismantling-russias-war-economy_en", rel: "off" },
        { date: "2026-06-15", text: "Adoption d'un « mini-paquet » : la Commission annonce des sanctions désormais adoptées en continu.", src: "Mayer Brown", url: "https://www.mayerbrown.com/es/insights/publications/2026/06/eu-adopts-mini-sanctions-package-against-russia", rel: "analyse" },
        { date: "2026-04-23", text: "Adoption du 20e paquet : revenus énergétiques, services financiers et cryptomonnaies, commerce, contournement.", src: "SEAE", url: "https://www.eeas.europa.eu/eeas/russian-energy-revenues-trade-crypto-and-military-industries-targeted-20th-round-eu-sanctions_en", rel: "off" }
      ]
    },
    {
      id: "energie-russe",
      zones: ["643"],
      places: [{ name: "Bruxelles — Commission européenne", lat: 50.8430, lon: 4.3820 }],
      title: "Sortie des énergies russes",
      status: "actif",
      since: "2025-12-02",
      updated: "2026-12-03",
      change: "Les interdictions sur les contrats à court terme s'appliquent depuis 2026. Les contrats à long terme suivent en 2027.",
      watch: [
        "1er janvier 2027 : interdiction du GNL russe sous contrat à long terme",
        "30 septembre 2027 : interdiction du gaz russe par gazoduc sous contrat à long terme",
        "Proposition législative sur le pétrole russe (calendrier à vérifier)"
      ],
      events: [
        { date: "2026-06-17", text: "Interdiction du gaz russe par gazoduc sous contrats à court terme conclus avant le 17 juin 2025.", src: "Parlement européen, OEIL", url: "https://oeil.europarl.europa.eu/oeil/en/procedure-document-summary/pdf?id=1885505", rel: "off" },
        { date: "2026-04-25", text: "Interdiction du GNL russe sous contrats à court terme conclus avant le 17 juin 2025.", src: "Parlement européen, OEIL", url: "https://oeil.europarl.europa.eu/oeil/en/procedure-document-summary/pdf?id=1885505", rel: "off" },
        { date: "2026-02-02", text: "Publication au Journal officiel du règlement (UE) 2026/261 ; entrée en vigueur le lendemain.", src: "Commission européenne", url: "https://energy.ec.europa.eu/news/eu-takes-next-step-towards-energy-independence-russia-2026-02-02_en", rel: "off" },
        { date: "2026-01-26", text: "Adoption formelle du règlement par les États membres.", src: "Commission européenne", url: "https://energy.ec.europa.eu/strategy/repowereu-roadmap_en", rel: "off" },
        { date: "2025-12-02", text: "Accord politique entre le Parlement européen et le Conseil sur la sortie du gaz russe.", src: "Commission européenne", url: "https://energy.ec.europa.eu/strategy/repowereu-roadmap_en", rel: "off" }
      ]
    },
    {
      id: "dissuasion",
      zones: ["250","276","826","752","056","528","578","246"],
      places: [{ name: "Île Longue — base des sous-marins nucléaires", lat: 48.307, lon: -4.509 }],
      title: "Dissuasion nucléaire européenne",
      status: "actif",
      since: "2025-12-10",
      updated: "2026-12-03",
      change: "La « dissuasion avancée » s'étend : groupes de pilotage bilatéraux avec plusieurs partenaires, adhésions de la Norvège et de la Finlande.",
      watch: [
        "Nouvelles adhésions et nouveaux groupes de pilotage bilatéraux",
        "Exercices conjoints avec les forces stratégiques françaises"
      ],
      events: [
        { date: "2026-10-14", text: "Première réunion du groupe de pilotage nucléaire franco-néerlandais à Paris.", src: "Élysée", url: "https://www.elysee.fr/emmanuel-macron/2026/10/15/la-france-et-les-pays-bas-ont-tenu-leur-premiere-reunion-du-groupe-de-pilotage-nucleaire-a-paris", rel: "off" },
        { date: "2026-10-01", text: "L'Élysée annonce la première réunion du groupe de pilotage nucléaire franco-belge.", src: "Élysée", url: "https://www.elysee.fr/emmanuel-macron/2026/10/01/la-france-et-la-belgique-ont-tenu-leur-premiere-reunion-du-groupe-de-pilotage-nucleaire-a-paris", rel: "off" },
        { date: "2026-09-14", text: "La Finlande rejoint la dissuasion avancée française.", src: "Élysée", url: "https://www.elysee.fr/emmanuel-macron/2026/09/14/declaration-conjointe-sur-la-participation-de-la-finlande-a-la-dissuasion-avancee-francaise", rel: "off" },
        { date: "2026-07-17", text: "Conseil franco-allemand de défense et de sécurité : consultations sur l'articulation entre capacités conventionnelles et dissuasion nucléaire.", src: "Élysée", url: "https://www.elysee.fr/emmanuel-macron/2026/07/17/conclusions-du-conseil-franco-allemand-de-defense-et-de-securite-du-17-juillet-2026", rel: "off" },
        { date: "2026-05-27", text: "La Norvège rejoint la dissuasion avancée.", src: "Vie publique", url: "https://www.vie-publique.fr/en-bref/302309-dissuasion-avancee-evolution-doctrine-nucleaire-francaise", rel: "off" },
        { date: "2026-04-23", text: "Premier groupe de pilotage nucléaire franco-suédois à Paris.", src: "Élysée", url: "https://www.elysee.fr/emmanuel-macron/2026/04/27/la-france-et-la-suede-ont-reuni-a-paris-le-groupe-de-pilotage-nucleaire", rel: "off" },
        { date: "2026-03-02", text: "Discours de l'Île Longue : le président de la République présente la « dissuasion avancée » à dimension européenne. Déclaration franco-allemande créant un groupe de pilotage nucléaire.", src: "Élysée", url: "https://www.elysee.fr/emmanuel-macron/2026/03/02/declaration-conjointe-du-president-macron-et-du-chancelier-merz", rel: "off" },
        { date: "2025-12-10", text: "Première réunion du groupe de pilotage nucléaire franco-britannique à Paris.", src: "Élysée", url: "https://www.elysee.fr/emmanuel-macron/2025/12/18/le-nouveau-groupe-de-pilotage-nucleaire-franco-britannique-sest-reuni-a-paris", rel: "off" }
      ]
    }
  ]
};
