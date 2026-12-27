// Articles rattachés à un dossier : une page par article, dossiers/<dossier>/<id>/index.html,
// générée par outils/pages-dossiers.js, avec un lien en haut de la page du dossier.
// Le lien dans le site (index.html) vient du champ `article` du dossier, dans data.js.
"use strict";
const PS = ["Public Sénat, 16/11/2026", "https://www.publicsenat.fr/actualites/international/aide-a-lukraine-que-proposent-les-candidats-a-la-presidentielle", "press"];
const LCP = ["LCP, 23/12/2026", "https://lcp.fr/actualites/la-france-doit-elle-continuer-a-aider-l-ukraine-ce-qu-en-pensent-les-candidats-a-la", "press"];

module.exports = [{
  dossier: "elections",
  id: "presidentielle-2027-ukraine",
  date: "2026-12-27",
  title: "Présidentielle 2027 : les candidats et l'aide à l'Ukraine",
  desc: "Poursuivre l'aide à l'Ukraine, l'arrêter, ou entre les deux : les positions de seize candidats déclarés à la présidentielle de 2027, avec leurs sources.",
  intro: [
    "La France doit-elle continuer à aider l'Ukraine ? À moins de quatre mois du premier tour, avancé au 11 avril 2027, sept candidats veulent poursuivre l'aide et trois veulent l'arrêter. Six autres défendent une position intermédiaire ou refusent de choisir un camp.",
    "Ce classement porte sur l'aide à l'Ukraine, et non sur un soutien à la Russie : nous n'avons trouvé aucun candidat qui se déclare en faveur de Moscou."
  ],
  introSrc: [["LCP, 23/12/2026 (dates du scrutin)", "https://lcp.fr/actualites/presidentielle-2027-les-dates-de-l-election-avancees-aux-11-et-25-avril-annonce-l-elysee", "press"]],
  groupes: [
    { titre: "Poursuivre l'aide", liste: [
      { n: "Raphaël Glucksmann", p: "Place publique", t: "Veut augmenter l'aide militaire et financière, en saisissant les avoirs russes gelés.", s: [PS] },
      { n: "Gabriel Attal", p: "Renaissance", t: "Veut poursuivre le soutien et mobiliser les avoirs russes : « Soutenir l'Ukraine, c'est investir pour la France ».", s: [LCP] },
      { n: "Édouard Philippe", p: "Horizons", t: "Promet un « soutien plein à l'Ukraine », qui a selon lui vocation à intégrer l'OTAN.", s: [PS, ["Programme relevé par Poligraph", "https://poligraph.fr/elections/presidentielle-2027/mesures/edouard-philippe-soutien-plein-a-l-ukraine-qui-a-vocation-a-integrer-l-otan-et-a-etre-arrimee-solidement-a-l-union-europeenne-la-france", "analyse"]] },
      { n: "Bruno Retailleau", p: "Les Républicains", t: "Veut maintenir l'aide à son niveau actuel. Il juge que la négociation ne s'ouvrira que lorsque Vladimir Poutine « aura été convaincu que militairement il ne peut pas gagner ».", s: [LCP] },
      { n: "David Lisnard", p: "Nouvelle Énergie", t: "Se dit « intransigeant dans le soutien à l'Ukraine », mais exclut l'envoi de troupes combattantes.", s: [LCP] },
      { n: "Dominique de Villepin", p: "La France humaniste", t: "Veut inscrire l'aide financière et militaire dans la durée.", s: [LCP] },
      { n: "Jean-Luc Mélenchon", p: "La France insoumise", t: "Soutient l'aide avec des limites : ni missiles à longue portée, ni troupes au sol, ni adhésion à l'Union européenne. Il a aussi proposé un référendum dans le Donbass. Le projet d'accord avec les Écologistes, approuvé depuis par leurs adhérents, prévoit des livraisons d'armes et la poursuite des sanctions. En mars 2024, LFI avait voté contre l'accord de sécurité franco-ukrainien.", s: [PS, ["Projet d'accord LFI-Écologistes", "https://www.lesecologistes.fr/document/5aaH2VyUySaU3GsMOg2Yvl/accord-coalition-v2.pdf"], ["LCP, vote de 2024", "https://lcp.fr/actualites/l-assemblee-nationale-soutient-largement-l-accord-avec-l-ukraine-sans-le-rn-qui-s", "press"]] }
    ] },
    { titre: "Arrêter l'aide", note: "Ces trois candidats critiquent aussi les sanctions contre la Russie.", liste: [
      { n: "Nicolas Dupont-Aignan", p: "Debout la France", t: "Veut couper tout soutien. Il demande la « fin des sanctions contre-productives qui ruinent la France » et une « réconciliation avec la Russie ». Interrogé sur la menace russe, il répond qu'elle existe pour l'Ukraine, mais pas pour la France ni pour l'Europe.", s: [["Discours de rentrée", "https://www.dupontaignan.fr/actualite/liberons-la-france-%C2%B7-discours-de-rentree-de-nicolas-dupont-aignan/"], PS, ["Liga.net, 22/11/2026", "https://news.liga.net/en/politics/news/a-french-presidential-candidate-promised-to-stop-aid-to-ukraine-on-his-first-day-in-office", "press"]] },
      { n: "Florian Philippot", p: "Les Patriotes", t: "Demande « la fin des livraisons d'armes et d'argent à l'Ukraine » et « la reprise du dialogue avec la Russie ». Son projet affirme que les sanctions « se sont retournées contre nous ».", s: [["Tract des Patriotes", "https://les-patriotes.fr/wp-content/uploads/2026/03/tractmacronukraine.pdf"], ["Projet 2026-2027, p. 17", "https://les-patriotes.fr/wp-content/uploads/2026/09/projet-pour-la-france-2026.pdf"]] },
      { n: "François Asselineau", p: "Union populaire républicaine", t: "Promet l'« arrêt immédiat de tout versement d'aides financières et militaires à l'Ukraine dès sa prise de fonction ». Son programme prévoit de mettre fin aux politiques de sanction, dont celles visant la Russie ; la formule date de 2022.", s: [["Discours de rentrée", "https://upr.fr/universites/discours-de-rentree-2026-de-francois-asselineau-la-liberation-nationale"], ["Programme relevé par Votons 2027", "https://votons-2027.fr/candidats/asselineau/programme/europe", "analyse"]] }
    ] },
    { titre: "Entre les deux", liste: [
      { n: "Marine Le Pen", p: "Rassemblement national", t: "Veut arrêter l'aide financière, mais continuer à fournir des armes, de la formation et de l'aide humanitaire. Elle dit vouloir honorer les engagements pris, dont le prêt européen de 90 milliards d'euros.", s: [["Business AM, 21/12/2026", "https://fr.businessam.be/la-candidate-a-la-presidence-francaise-marine-le-pen-souhaite-continuer-a-fournir-des-armes-a-lukraine-mais-exclut-toute-nouvelle-aide-financiere", "press"]] },
      { n: "Fabien Roussel", p: "Parti communiste français", t: "Juge qu'« il n'y aura pas de solution militaire » et demande une initiative diplomatique. Le PCF qualifie l'indépendance de l'Ukraine d'« inconditionnelle ».", s: [["Yeni Şafak, 18/09/2026", "https://fr.yenisafak.com/international/roussel-reclame-une-initiative-diplomatique-sur-lukraine-60339", "press"], ["Cahier du PCF relevé par Le Quizz du Berger", "https://www.quizz-du-berger.com/candidat/fabien-roussel", "analyse"]] },
      { n: "Natacha Polony", p: "Nous sommes la France", t: "Continuerait l'aide, car « l'Ukraine est agressée », mais la conditionne à des armes européennes et à un objectif de négociation.", s: [["BFMTV-RMC, 24/11/2026, via Orange", "https://actu.orange.fr/videos/france/l-ukraine-est-agressee-rappelle-natacha-polony-candidate-a-l-election-presidentielle-et-indique-qu-elle-continuera-d-aider-le-pays-si-elle-est-elue-CNT000002u1E5n.html", "press"], ["Observatoire 2027", "https://observatoire2027.fr/candidat/natacha-polony/", "analyse"]] },
      { n: "Teddy Riner", t: "Veut cesser « de donner de l'argent que nous n'avons pas », tout en assurant que la France soutiendra toujours « les pays opprimés ».", s: [["Boursorama, 26/11/2026", "https://www.boursorama.com/actualite-economique/actualites/ukraine-riner-persiste-macron-appelle-a-ne-pas-creer-de-doute-c0593fe1fce61c4761523cd4167e946c", "press"]] },
      { n: "Nathalie Arthaud", p: "Lutte ouvrière", t: "Critique les livraisons d'armes sans soutenir Moscou : « L'Ukraine est une proie, pas seulement pour Poutine ! Aussi pour les impérialistes occidentaux ».", s: [["Discours du 26/09/2026", "https://www.lutte-ouvriere.org/portail/brochures/meeting-26-septembre-2026-discours-nathalie-arthaud-197446.html"]] },
      { n: "Anasse Kazib", p: "Révolution permanente", t: "Le site de son organisation a demandé « l'arrêt immédiat de toutes les livraisons d'armes », tout en jugeant « réactionnaires » les objectifs de la guerre menée par Moscou. Nous n'avons pas trouvé de déclaration de lui en 2026 sur ce point.", s: [["Révolution permanente, article traduit, 22/01/2025", "https://www.revolutionpermanente.fr/Le-gouvernement-allemand-se-dechire-sur-la-guerre-en-Ukraine-Non-a-toutes-les-livraisons-d-armes"]] }
    ] },
    { titre: "À déterminer", liste: [
      { n: "Éric Zemmour", p: "Reconquête", t: "N'est pas classé, car les sources se contredisent. Public Sénat écrivait le 16 novembre qu'il voulait couper tout soutien. LCP indique le 23 décembre qu'il souhaite maintenir les livraisons d'armes. Il répète que « l'Ukraine, ce n'est pas la guerre de la France ».", s: [PS, LCP] }
    ], fin: "Les autres candidats déclarés, dont Delphine Batho, Olivier Becht, Selma Labib, Clara Egger et Juan Branco, ne sont pas classés, faute de positions suffisamment recoupées." }
  ],
  note: "Positions relevées au 27 décembre 2026. La liste des candidats reste provisoire : les parrainages doivent parvenir au Conseil constitutionnel au plus tard le 5 mars 2027 à 18 heures.",
  noteSrc: [["Toute l'Europe (candidats et parrainages)", "https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-qui-sont-les-candidats-deja-declares/", "press"]]
}];
