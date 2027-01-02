// Données du site Kriseis. Ce fichier est le seul à mettre à jour pour faire vivre le site.
// Pages de dossier (kriseis.eu/dossiers/<id>/) et sitemap : générées depuis ce fichier par « node outils/pages-dossiers.js ». Relancer la commande après chaque modification (une action GitHub le fait aussi après fusion).
// zones : codes pays ISO 3166 numériques (carte) ; places : lieux ponctuels.
// map : réglages de la carte thématique (légende, statuts datés des pays, repères, encadrés datés). Styles : fillGreen, fillRed, fillBlue, fillOchre, hatchRed, hatchGreen, outlineGreen, outlineOchre, outlineRed ; légende "eu" et "star" en plus.
// rel : "off" = source officielle ; "press" = média ; "analyse" = centre de recherche ; "claim" = allégation non confirmée.
// nouveaux : identifiants des dossiers modifiés lors de la dernière mise à jour quotidienne (points clignotants sur la carte) ; [] si rien de neuf.
// events[].ll : [longitude, latitude] facultatif du lieu que concerne le fait, avec lieu/lieu_en ; le point du dossier sur la carte se place sur le fait le plus récent qui en a un (sinon point fixe).
// Bilingue : chaque texte français a son équivalent anglais dans un champ suffixé _en (title_en, change_en, watch_en, text_en, name_en, t_en) ; dans la légende : [style, "texte FR", "texte EN"]. Toute nouvelle entrée doit fournir les deux langues ; à défaut, le site affiche le français.
// spots : repères ponctuels sur la carte (lieu à suivre), rattachés à un dossier : label/label_en (libellé), lieu/lieu_en (infobulle), ll [lon, lat], nouveau (clignote). À retirer quand le sujet retombe.
// change / change_en : « Ce qui a changé », en puces courtes (demande de JP, 23/12/2026) : liste de textes « Sujet (JJ/MM) : fait », les plus récents d'abord, 2 à 7 puces ; garder l'attribution et les réserves (« non vérifié », « selon… »). Remplacer les puces dépassées au lieu d'en ajouter : le détail reste dans events. Un simple texte s'affiche encore en paragraphe.
// essentiel : encadré « L'essentiel » en tête de l'accueil = les points élémentaires du jour, en puces, nombre libre, sans hashtag. RÈGLE (JP, 23/12/2026) : au moins un point de source officielle (rel "off") chaque jour ; sans fait officiel du jour, prendre une décision ou une échéance officielle proche, datée clairement ; ne rien inventer. t = le fait, dit précisément (sa conséquence vérifiable au besoin, jamais d'opinion) ; src/url/rel = source. Mis à jour à chaque revue et dans la journée quand JP fournit de nouvelles infos. Les échéances de ces dossiers datées du jour ou du lendemain ne sont pas répétées dans « Prochaines échéances ».
// essentiel.items[].type et d : OBLIGATOIRES pour chaque point (choix de JP, 30/12/2026), affichés en tête du point. type = "mil" (Militaire), "dip" (Diplomatie), "pol" (Politique), "fin" (Finances) ou "ene" (Énergie) ; d = date réelle du fait (AAAA-MM-JJ), jamais celle de la publication ; d2 = dernier jour si le fait s'étale. Une date future affiche « à venir » d'elle-même. Autre type nécessaire : l'ajouter dans TYPES (index.html), en français et en anglais.
// dossiers[].echeances (facultatif, dossier Élections, 20/12/2026) : tableau « Échéances » de la page du dossier = ces lignes + les échéances de l'agenda rattachées au dossier ; mêmes champs que l'agenda (d, d2, k, t/t_en, src, url, rel) ; dtxt/dtxt_en remplace la date affichée (fenêtre, saison), d ne sert alors qu'au tri ; d null = à déterminer. Les dates passées disparaissent d'elles-mêmes.
// chiffres : bandeau « Chiffres clés » au-dessus de L'essentiel (validé par JP le 19/12/2026) : v = valeur, t = libellé court, tip = infobulle, src/url/date = source datée. calc "jours" = compteur automatique depuis le 24/02/2022 (jour 1). Les autres chiffres sont vérifiés CHAQUE JOUR par la revue quotidienne auprès de leur source primaire (dernière vérification complète : 02/01/2027) ; date = date réelle de la donnée, jamais la date de vérification. Pertes militaires : décomptes nominatifs (minimums), estimations en note.
// events[].cit (facultatif, demande de JP, 23/12/2026) : citation exacte affichée sous le fait. t = texte MOT POUR MOT dans la langue d'origine, sans guillemets ; lang = "fr", "en"… ; fr / en = traduction par Kriseis dans l'autre langue du site (signalée comme telle à l'écran ; inutile si t est déjà dans cette langue) ; who/who_en = auteur et fonction ; date = date des propos si elle diffère de celle du fait ; src/src_en + url = page où la citation se lit, si ce n'est pas la source du fait. Jamais de citation tirée d'un résumé ou retraduite : la lire dans le texte d'origine et la confirmer sur une seconde page ; au moindre doute, ne pas la mettre. Coupe signalée par […].
// rappels : onglet « Rappel des faits » (validé par JP le 26/12/2026), affiché dans l'ordre du tableau. Une fiche = une affirmation déjà très diffusée, de n'importe quel camp. id = ancre du lien direct (#rappel-<id>) ; title = l'affirmation, sans guillemets ; verdict = "faux", "trompeur", "nondemontre" (pas prouvé à ce jour, enquête ou procès en cours), "inverifiable" ou "exact" ; question:true = question posée par Kriseis (titre sans guillemets, verdict "non", `cit` = une prise de position dans le débat) ; text = le constat en une ou deux phrases ; verif = date de vérification ; cit = citation exacte (mêmes règles que events[].cit) ; plus (facultatif) = précisions b (début en gras) + t ; facts = faits datés, du plus ancien au plus récent (date, h = titre, t) ; sections (facultatif) = compléments après les faits : h + items (date_txt = repère affiché, h, t, srcs) ; exact = ce qui est exact ; inconnu = ce qu'on ne sait pas. srcs = sources (src/src_en, url, rel).
window.KRISEIS = {
  "updated": "2027-01-02",
  "chiffres": {
    "note": "Tués identifiés : noms recensés un par un, donc des minimums. Estimations des renseignements occidentaux pour la Russie : plus de 600 000 tués (MI6, 05/12/2026), environ 700 000 (OTAN, 07/12/2026).",
    "note_en": "Identified dead: names counted one by one, hence minimums. Western intelligence estimates for Russia: over 600,000 killed (MI6, 05/12/2026), about 700,000 (NATO, 07/12/2026).",
    "items": [
      { "calc": "jours", "t": "jours de guerre en Ukraine", "t_en": "days of war in Ukraine", "tip": "Depuis l'invasion russe à grande échelle du 24/02/2022 (jour 1)", "tip_en": "Since Russia's full-scale invasion of 24/02/2022 (day 1)" },
      { "v": "454 Md€", "v_en": "€454bn", "t": "défense UE-27 en 2026 (prév.)", "t_en": "EU-27 defence, 2026 (proj.)", "tip": "Dépenses de défense des 27 prévues en 2026, 2,4 % du PIB", "tip_en": "EU-27 defence spending projected for 2026, 2.4% of GDP", "src": "AED", "src_en": "EDA", "date": "16/07/2026", "url": "https://eda.europa.eu/news-and-events/news/2026/07/16/eu-defence-spending---418-billion-in-2025--projected-to--454-billion-in-2026" },
      { "v": "> 300 000", "v_en": "> 300,000", "t": "militaires russes tués identifiés", "t_en": "Russian soldiers killed (identified)", "src": "Mediazona/BBC", "date": "18/12/2026", "url": "https://en.zona.media/article/2026/12/18/casualties_eng-trl" },
      { "v": "115 952", "v_en": "115,952", "t": "militaires ukrainiens tués identifiés", "t_en": "Ukrainian soldiers killed (identified)", "tip": "Plus 105 788 disparus ; données au 25/10/2026", "tip_en": "Plus 105,788 missing; data as of 25/10/2026", "src": "UALosses", "date": "au 25/10/2026", "date_en": "as of 25/10/2026", "url": "https://ualosses.org/en/" },
      { "v": "18 342", "v_en": "18,342", "t": "civils tués", "t_en": "civilians killed", "tip": "Chiffre vérifié par la mission de l'ONU (HRMMU) depuis février 2022, donc un minimum ; plus 59 290 blessés", "tip_en": "Figure verified by the UN mission (HRMMU) since February 2022, hence a minimum; plus 59,290 injured", "src": "ONU", "src_en": "UN", "date": "au 30/11/2026", "date_en": "as of 30/11/2026", "url": "https://ukraine.ohchr.org/sites/default/files/2026-12/Ukraine_protection_of_civilians_in_armed_conflict_November_ENG.pdf" },
      { "v": "4,38 M", "v_en": "4.38m", "t": "réfugiés protégés dans l'UE", "t_en": "refugees protected in the EU", "tip": "Personnes ayant fui l'Ukraine, sous protection temporaire au 31/10/2026", "tip_en": "People who fled Ukraine, under temporary protection as of 31/10/2026", "src": "Eurostat", "date": "au 31/10/2026", "date_en": "as of 31/10/2026", "url": "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261222-3" }
    ]
  },
  "essentiel": {
    "date": "2027-01-02",
    "items": [
      {
        "type": "mil",
        "d": "2027-01-02",
        "t": "Soumy : une frappe russe touche un immeuble d'habitation quelques heures après la fin de la trêve. Bilan provisoire des secours ukrainiens : 11 blessés, dont deux enfants, et 54 personnes secourues.",
        "t_en": "Sumy: a Russian strike hits an apartment building a few hours after the truce ends. Provisional toll from Ukrainian rescuers: 11 injured, including two children, and 54 people rescued.",
        "srcs": [
          {
            "src": "UNN, d'après le service des situations d'urgence",
            "src_en": "UNN, citing the State Emergency Service",
            "rel": "press",
            "url": "https://unn.ua/en/news/in-sumy-54-people-were-rescued-after-a-russian-strike-on-an-apartment-building-children-are-among-the-injured"
          },
          {
            "src": "Ukrinform, d'après l'administration régionale",
            "src_en": "Ukrinform, citing the regional administration",
            "rel": "press",
            "url": "https://www.ukrinform.net/rubric-ato/4201075-russian-attack-on-sumy-injures-three-people-including-teenager.html"
          }
        ],
        "dossier": "guerre-ukraine"
      },
      {
        "type": "mil",
        "d": "2027-01-01",
        "d2": "2027-01-02",
        "t": "Ukraine : l'armée de l'air recense 107 drones d'attaque russes et des missiles entre le 1er janvier à 17 h et le 2 à 7 h (heure de Bruxelles), période où la trêve a pris fin. 92 drones abattus ou neutralisés, neuf sites touchés. Bilan provisoire, non vérifié.",
        "t_en": "Ukraine: the Air Force counts 107 Russian attack drones, plus missiles, between 17:00 on 1 January and 07:00 on 2 January (Brussels time), a period during which the truce ended. 92 drones shot down or neutralised, nine sites hit. Provisional tally, not verified.",
        "srcs": [
          {
            "src": "LB.ua (en ukrainien)",
            "src_en": "LB.ua (in Ukrainian)",
            "rel": "press",
            "url": "https://lb.ua/society/2027/01/02/792626_unochi_rf_atakuvala_ukrayinu_107.html"
          },
          {
            "src": "Inshe TV (en ukrainien)",
            "src_en": "Inshe TV (in Ukrainian)",
            "rel": "press",
            "url": "https://inshe.tv/suspilstvo/2027-01-02/1036075/"
          }
        ],
        "dossier": "guerre-ukraine"
      },
      {
        "type": "mil",
        "d": "2027-01-01",
        "t": "Trêve du Nouvel An : elle a pris fin à 22 h 01 (heure de Bruxelles). Kyiv recense 9 775 violations russes en 48 heures, avec 16 civils tués et 44 blessés. Moscou en imputait 4 007 à l'Ukraine à la mi-journée. Décomptes non vérifiés.",
        "t_en": "New Year truce: it ended at 22:01 (Brussels time). Kyiv counts 9,775 Russian violations in 48 hours, with 16 civilians killed and 44 injured. Moscow attributed 4,007 to Ukraine at midday. Counts not verified.",
        "srcs": [
          {
            "src": "Kyiv Independent (Yahoo News), d'après l'état-major",
            "src_en": "Kyiv Independent (Yahoo News), citing the General Staff",
            "rel": "press",
            "url": "https://www.yahoo.com/news/world/articles/passes-without-mass-russian-attack-050841772.html"
          },
          {
            "src": "Kommersant, d'après le ministère russe de la Défense (en russe)",
            "src_en": "Kommersant, citing the Russian Defence Ministry (in Russian)",
            "rel": "claim",
            "url": "https://www.kommersant.ru/doc/9227745"
          }
        ],
        "dossier": "guerre-ukraine"
      },
      {
        "type": "mil",
        "d": "2027-01-01",
        "t": "Finlande : le pays rejoint la surveillance aérienne intégrée de l'OTAN, neuf jours après avoir abattu un missile russe. Il partage désormais ses données avec ses alliés et décide toujours seul de l'emploi de la force.",
        "t_en": "Finland: the country joins NATO's integrated air surveillance, nine days after shooting down a Russian missile. It now shares its data with its allies and still decides alone on the use of force.",
        "srcs": [
          {
            "src": "Yle (en finnois)",
            "src_en": "Yle (in Finnish)",
            "rel": "press",
            "url": "https://yle.fi/a/74-20264557"
          },
          {
            "src": "UNN",
            "rel": "press",
            "url": "https://unn.ua/en/news/after-the-incident-involving-a-russian-missile-finland-joined-natos-integrated-air-and-missile-defense-system"
          }
        ],
        "dossier": "hybride"
      },
      {
        "type": "pol",
        "d": "2027-01-01",
        "t": "Danemark : dans ses vœux, la Première ministre, Mette Frederiksen, s'attend à ce que la Russie intensifie sa guerre hybride en Europe, par des cyberattaques et des sabotages.",
        "t_en": "Denmark: in her New Year address, Prime Minister Mette Frederiksen expects Russia to intensify its hybrid war in Europe, with cyberattacks and sabotage.",
        "srcs": [
          {
            "src": "Cabinet de la Première ministre danoise, texte du discours (en danois)",
            "src_en": "Danish Prime Minister's Office, text of the speech (in Danish)",
            "rel": "off",
            "url": "https://stm.dk/statsministeren/nytaarstaler-siden-1940/statsminister-mette-frederiksens-nytaarstale-1-januar-2027/"
          }
        ],
        "dossier": "hybride"
      },
      {
        "type": "dip",
        "d": "2027-01-01",
        "t": "Sanctions : la Lituanie, qui préside le Conseil de l'UE depuis le 1er janvier, vise l'adoption d'un 23e paquet contre la Russie d'ici au 24 février, selon Deutsche Welle.",
        "t_en": "Sanctions: Lithuania, which has held the presidency of the Council of the EU since 1 January, aims to have a 23rd package against Russia adopted by 24 February, according to Deutsche Welle.",
        "srcs": [
          {
            "src": "Censor.net, d'après Deutsche Welle",
            "src_en": "Censor.net, citing Deutsche Welle",
            "rel": "press",
            "url": "https://censor.net/en/news/4041678/lithuania-seeks-to-secure-new-sanctions-package-against-russia-by-february-24"
          },
          {
            "src": "Présidence lituanienne du Conseil de l'UE",
            "src_en": "Lithuanian Presidency of the Council of the EU",
            "rel": "off",
            "url": "https://lithuanian-presidency.consilium.europa.eu/en/"
          }
        ],
        "dossier": "sanctions"
      },
      {
        "type": "ene",
        "d": "2027-01-01",
        "t": "GNL russe : l'UE interdit désormais aussi les importations sous contrat à long terme. Les contrats courts l'étaient depuis le 25 avril 2026.",
        "t_en": "Russian LNG: the EU now also bans imports under long-term contracts. Short-term contracts had been banned since 25 April 2026.",
        "srcs": [
          {
            "src": "Parlement européen, OEIL",
            "src_en": "European Parliament, OEIL",
            "rel": "off",
            "url": "https://oeil.europarl.europa.eu/oeil/en/procedure-document-summary/pdf?id=1885505"
          },
          {
            "src": "Commission européenne (représentation à Chypre)",
            "src_en": "European Commission (Representation in Cyprus)",
            "rel": "off",
            "url": "https://cyprus.representation.ec.europa.eu/news/eu-agrees-permanently-stop-russian-gas-imports-and-phase-out-russian-oil-2025-12-03_en"
          }
        ],
        "dossier": "energie-russe"
      }
    ]
  },
  "nouveaux": [
    "guerre-ukraine",
    "sanctions",
    "hybride",
    "groenland"
  ],
  "spots": [
    {
      "label": "Kaliningrad",
      "label_en": "Kaliningrad",
      "lieu": "Kaliningrad : projet russe d'armée de plus de 40 000 hommes selon Kiev (ISW, 15/12)",
      "lieu_en": "Kaliningrad: planned Russian army of over 40,000 according to Kyiv (ISW, 15/12)",
      "ll": [
        20.51,
        54.71
      ],
      "dossier": "guerre-ukraine",
      "nouveau": false
    }
  ],
  "agenda": [
    {
      "d": "2026-12-11",
      "k": "ann",
      "t": "Ambassadeurs des 27 : accord sur le 22e paquet de sanctions",
      "t_en": "EU ambassadors: agreement on the 22nd sanctions package",
      "dossier": "sanctions",
      "src": "Euronews",
      "url": "https://www.euronews.com/2026/12/11/eu-sanctions-russias-banks-soldiers-and-athletes-as-bulgaria-lifts-veto",
      "rel": "press",
      "s": "Sanctions : accord",
      "s_en": "Sanctions: agreement"
    },
    {
      "d": "2026-12-14",
      "k": "off",
      "t": "Conseil Affaires étrangères de l'UE : accord politique des ministres sur le 22e paquet de sanctions",
      "t_en": "EU Foreign Affairs Council: ministers' political agreement on the 22nd sanctions package",
      "dossier": "sanctions",
      "src": "SEAE",
      "url": "https://www.eeas.europa.eu/eeas/foreign-affairs-council-press-conference-high-representative-kaja-kallas-7_en",
      "rel": "off",
      "s": "Conseil Affaires étrangères",
      "s_en": "Foreign Affairs Council"
    },
    {
      "d": "2026-12-14",
      "d2": "2026-12-15",
      "k": "ann",
      "t": "Lecture définitive de la loi « résilience » (NIS 2, REC, DORA) : texte de CMP adopté par l'Assemblée nationale le 14, vote du Sénat le 15",
      "t_en": "Final reading of the \"resilience\" bill (NIS 2, CER, DORA): joint committee text adopted by the National Assembly on 14th, Senate vote on 15th",
      "dossier": "resilience",
      "src": "Datan (données de l'Assemblée nationale)",
      "url": "https://datan.fr/votes/legislature-17/vote_10427",
      "rel": "press",
      "s": "NIS 2",
      "s_en": "NIS 2"
    },
    {
      "d": "2026-12-15",
      "k": "ann",
      "t": "Conférences d'adhésion Ukraine-Moldavie prévues ce jour : non tenues (clusters 4 et 5)",
      "t_en": "Ukraine-Moldova accession conferences planned for this day: not held (clusters 4 and 5)",
      "dossier": "elargissement",
      "src": "New Union Post",
      "url": "https://newunionpost.eu/2026/12/15/ukraine-moldova-eu-accession-delays/",
      "rel": "press",
      "s": "Adhésion : report",
      "s_en": "Accession: postponed"
    },
    {
      "d": "2026-12-17",
      "k": "off",
      "t": "Allocations provisoires du second appel SAFE : 12,7 milliards d'euros à dix États membres",
      "t_en": "Tentative allocations of the second SAFE call: €12.7 billion to ten Member States",
      "dossier": "safe",
      "src": "Commission européenne, DG DEFIS",
      "url": "https://defence-industry-space.ec.europa.eu/commission-announces-tentative-allocation-remaining-eur127-billion-under-safe-2026-12-17_en",
      "rel": "off",
      "s": "Allocations SAFE",
      "s_en": "SAFE allocations"
    },
    {
      "d": "2026-12-16",
      "k": "off",
      "t": "Conseil européen ramené à la seule journée du 16 décembre (dîner avec Narendra Modi, nominations à la BCE). Budget pluriannuel reporté à la seconde moitié de janvier 2027",
      "t_en": "European Council cut to a single day, 16 December (dinner with Narendra Modi, ECB appointments). Multiannual budget postponed to the second half of January 2027",
      "dossier": "ukraine-financement",
      "src": "Conseil européen",
      "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/10/17-18-december-european-council-statement-by-the-spokesperson-for-the-president-of-the-european-council/",
      "rel": "off",
      "s": "Conseil européen (16/12)",
      "s_en": "European Council (16/12)"
    },
    {
      "d": "2026-12-17",
      "k": "off",
      "t": "Fin de la procédure écrite d'adoption du 22e paquet de sanctions",
      "t_en": "End of the written procedure to adopt the 22nd sanctions package",
      "dossier": "sanctions",
      "src": "Kyiv Independent",
      "url": "https://kyivindependent.com/eu-ministers-endorse-22nd-package-of-russia-sanctions-but-denmark-disappointed-with-where-it-fell-short/",
      "rel": "press",
      "s": "22e paquet : adoption",
      "s_en": "22nd package: adoption"
    },
    {
      "d": "2026-12-22",
      "k": "ann",
      "t": "Conseil d'administration du FMI : environ 1,6 milliard de dollars approuvés pour l'Ukraine",
      "t_en": "IMF Executive Board: about $1.6 billion approved for Ukraine",
      "dossier": "ukraine-financement",
      "src": "Reuters (Investing.com)",
      "url": "https://www.investing.com/news/economy-news/imf-approves-16-billion-for-ukraine-as-russian-attacks-strain-economy-5100875",
      "rel": "press",
      "s": "FMI : 1,6 Md$",
      "s_en": "IMF: $1.6bn"
    },
    {
      "d": "2026-12-23",
      "k": "off",
      "t": "Espagne : sessions constitutives des nouvelles Cortes, avant les consultations du roi et l'investiture",
      "t_en": "Spain: constituent sessions of the new Cortes, ahead of the King's consultations and the investiture",
      "dossier": "elections",
      "src": "La Moncloa",
      "url": "https://www.lamoncloa.gob.es/consejodeministros/referencias/Paginas/2026/20261005-referencia-convocatoria-elecciones.aspx",
      "rel": "off",
      "s": "Cortes espagnoles",
      "s_en": "Spanish Cortes"
    },
    {
      "d": "2026-12-24",
      "k": "ann",
      "t": "Trêve annoncée par Moscou : suspension des frappes du 24/12 à 0 h 01 au 26/12 à 0 h 01 (heure de Moscou)",
      "t_en": "Truce announced by Moscow: strikes halted from 00:01 on 24 Dec to 00:01 on 26 Dec (Moscow time)",
      "dossier": "guerre-ukraine",
      "src": "Euronews",
      "url": "https://www.euronews.com/2026/12/14/russian-defence-ministry-confirms-holiday-ceasefires",
      "rel": "press",
      "s": "Trêve de Noël",
      "s_en": "Christmas truce",
      "d2": "2026-12-25"
    },
    {
      "d": "2026-12-27",
      "k": "off",
      "t": "Serbie : élection présidentielle anticipée ; Radomir Saičić élu dès le premier tour, selon les résultats provisoires",
      "t_en": "Serbia: early presidential election; Radomir Saičić elected in the first round, according to provisional results",
      "dossier": "elections",
      "src": "AFP (Korea Times)",
      "url": "https://www.koreatimes.co.kr/world/20261228/student-backed-professor-radomir-saicic-wins-serbia-presidential-vote",
      "rel": "press",
      "s": "Présidentielle serbe",
      "s_en": "Serbian president"
    },
    {
      "d": "2026-12-28",
      "d2": "2026-12-29",
      "k": "off",
      "t": "Espagne : consultations du roi Felipe VI avec les partis en vue de l'investiture",
      "t_en": "Spain: King Felipe VI's consultations with the parties ahead of the investiture",
      "dossier": "elections",
      "src": "ESdiario",
      "url": "https://www.esdiario.com/nacional/261223/206479/rey-activa-cuenta-atras-investidura-feijoo-hay-fecha-ronda-consultas.html",
      "rel": "press",
      "s": "Consultations du roi",
      "s_en": "King's consultations"
    },
    {
      "d": "2026-12-29",
      "k": "ann",
      "t": "Italie : le Conseil des ministres approuve le décret-loi prolongeant jusqu'au 31 décembre 2027 le cadre de l'aide militaire à l'Ukraine",
      "t_en": "Italy: the cabinet approves the decree-law extending the framework for military aid to Ukraine until 31 December 2027",
      "dossier": "guerre-ukraine",
      "src": "Fanpage (en italien)",
      "src_en": "Fanpage (in Italian)",
      "rel": "press",
      "url": "https://www.fanpage.it/politica/decreto-ucraina-via-libera-del-cdm-al-provvedimento-per-gli-aiuti-a-kiev-cosa-prevede-il-testo/",
      "s": "Italie : décret Ukraine",
      "s_en": "Italy: Ukraine decree"
    },
    {
      "d": "2026-12-30",
      "k": "ann",
      "t": "Échange de prisonniers en Bélarus : 700 de chaque côté, dernière étape de l'accord d'Abou Dhabi",
      "t_en": "Prisoner exchange in Belarus: 700 from each side, final stage of the Abu Dhabi deal",
      "dossier": "guerre-ukraine",
      "src": "Interfax-Ukraine",
      "rel": "press",
      "url": "https://en.interfax.com.ua/news/general/1259411.html",
      "s": "Échange de prisonniers",
      "s_en": "Prisoner exchange",
      "d2": "2026-12-31"
    },
    {
      "d": "2026-12-30",
      "k": "ann",
      "t": "Trêve du Nouvel An : 48 heures, du 30/12 à 22 h 01 au 1/01 à 22 h 01 (heure de Bruxelles)",
      "t_en": "New Year truce: 48 hours, from 22:01 on 30 Dec to 22:01 on 1 Jan (Brussels time)",
      "dossier": "guerre-ukraine",
      "src": "ThePage (en ukrainien)",
      "url": "https://thepage.ua/ua/news/grafik-peremirya-na-svyata-utochnili-dati-i-chas-za-kiyevom",
      "rel": "press",
      "s": "Trêve du Nouvel An",
      "s_en": "New Year truce",
      "d2": "2027-01-01",
      "src_en": "ThePage (in Ukrainian)"
    },
    {
      "d": "2027-01-01",
      "k": "off",
      "t": "La Lituanie prend la présidence du Conseil de l'UE",
      "t_en": "Lithuania takes over the EU Council presidency",
      "src": "Conseil de l'UE (programme du trio)",
      "url": "https://irish-presidency.consilium.europa.eu/en/programme/trio-programme-1-july-2026-31-december-2027/",
      "rel": "off",
      "s": "Présidence lituanienne",
      "s_en": "Lithuanian presidency"
    },
    {
      "d": "2027-01-01",
      "k": "off",
      "t": "Interdiction du GNL russe sous contrat à long terme",
      "t_en": "Ban on Russian LNG under long-term contracts",
      "dossier": "energie-russe",
      "src": "Parlement européen, OEIL",
      "url": "https://oeil.europarl.europa.eu/oeil/en/procedure-document-summary/pdf?id=1885505",
      "rel": "off",
      "s": "GNL russe",
      "s_en": "Russian LNG"
    },
    {
      "d": "2027-01-05",
      "k": "ann",
      "t": "Trêve du Noël orthodoxe : 48 heures, du 5/01 à 22 h 01 au 7/01 à 22 h 01 (heure de Bruxelles)",
      "t_en": "Orthodox Christmas truce: 48 hours, from 22:01 on 5 Jan to 22:01 on 7 Jan (Brussels time)",
      "dossier": "guerre-ukraine",
      "src": "ThePage (en ukrainien)",
      "url": "https://thepage.ua/ua/news/grafik-peremirya-na-svyata-utochnili-dati-i-chas-za-kiyevom",
      "rel": "press",
      "s": "Trêve du Noël orthodoxe",
      "s_en": "Orthodox Christmas truce",
      "d2": "2027-01-07",
      "src_en": "ThePage (in Ukrainian)"
    },
    {
      "d": "2027-01-07",
      "approx": true,
      "k": "ann",
      "t": "Échange de prisonniers supplémentaire : environ 500 de chaque côté, selon Kyiv",
      "t_en": "Additional prisoner exchange: around 500 from each side, according to Kyiv",
      "dossier": "guerre-ukraine",
      "src": "Suspilne (en ukrainien)",
      "src_en": "Suspilne (in Ukrainian)",
      "rel": "press",
      "url": "https://suspilne.media/1471803-ukraina-ta-rf-domovilis-pro-dodatkovij-etap-obminu-na-pocatku-sicna/",
      "s": "Échange de prisonniers",
      "s_en": "Prisoner exchange"
    },
    {
      "d": "2027-01-12",
      "d2": "2027-01-13",
      "k": "ann",
      "t": "Espagne : débat d'investiture d'Alberto Núñez Feijóo au Congrès",
      "t_en": "Spain: investiture debate of Alberto Núñez Feijóo in Congress",
      "dossier": "elections",
      "src": "Demócrata (en espagnol)",
      "src_en": "Demócrata (in Spanish)",
      "url": "https://www.democrata.es/politica/debate-investidura-feijoo-12-13-enero/",
      "rel": "press",
      "s": "Investiture en Espagne",
      "s_en": "Spanish investiture"
    },
    {
      "d": "2027-01-30",
      "k": "off",
      "t": "Allemagne : l'Assemblée fédérale élit le président de la République fédérale",
      "t_en": "Germany: the Federal Convention elects the Federal President",
      "dossier": "elections",
      "src": "Bundestag",
      "url": "https://www.bundestag.de/presse/pressemitteilungen/2026/pm-260226-bundesversammlung-1150358",
      "rel": "off",
      "s": "Président allemand",
      "s_en": "German president"
    },
    {
      "d": "2027-03-07",
      "k": "off",
      "t": "Estonie : élections législatives (Riigikogu), vote électronique anticipé du 1er au 6 mars",
      "t_en": "Estonia: general election (Riigikogu), early e-voting from 1 to 6 March",
      "dossier": "elections",
      "src": "Commission électorale estonienne",
      "src_en": "Estonian Electoral Commission",
      "url": "https://www.valimised.ee/en/riigikogu-elections-2027",
      "rel": "off",
      "s": "Législatives estoniennes",
      "s_en": "Estonian election"
    },
    {
      "d": "2027-04-11",
      "k": "off",
      "t": "Présidentielle française, premier tour",
      "t_en": "French presidential election, first round",
      "dossier": "elections",
      "src": "info.gouv.fr",
      "url": "https://www.info.gouv.fr/actualite/presidentielle-2027-date-a-retenir-et-informations-cles",
      "rel": "off",
      "s": "Présidentielle, 1er tour",
      "s_en": "French election, 1st round"
    },
    {
      "d": "2027-04-18",
      "k": "off",
      "t": "Finlande : élections législatives (vote anticipé du 7 au 13 avril)",
      "t_en": "Finland: general election (early voting from 7 to 13 April)",
      "dossier": "elections",
      "src": "Ville d'Helsinki",
      "src_en": "City of Helsinki",
      "url": "https://www.hel.fi/en/decision-making/get-involved/elections-and-voting/parliamentary-elections-2027",
      "rel": "off",
      "s": "Législatives finlandaises",
      "s_en": "Finnish election"
    },
    {
      "d": "2027-04-25",
      "k": "off",
      "t": "Présidentielle française, second tour",
      "t_en": "French presidential election, second round",
      "dossier": "elections",
      "src": "info.gouv.fr",
      "url": "https://www.info.gouv.fr/actualite/presidentielle-2027-date-a-retenir-et-informations-cles",
      "rel": "off",
      "s": "Présidentielle, 2nd tour",
      "s_en": "French election, 2nd round"
    },
    {
      "d": "2027-07-01",
      "k": "ann",
      "t": "Second rapport de l'ACER sur le gaz russe",
      "t_en": "Second ACER report on Russian gas",
      "dossier": "energie-russe",
      "src": "ACER",
      "url": "https://www.acer.europa.eu/news/acer-tracks-remaining-russian-gas-contracts-eu-during-phase-out-russian-gas-imports",
      "rel": "off",
      "s": "Rapport ACER gaz russe",
      "s_en": "ACER Russian gas report"
    },
    {
      "d": "2027-09-25",
      "k": "ann",
      "t": "Slovaquie : élections législatives, date annoncée par le président du Parlement, Richard Raši",
      "t_en": "Slovakia: general election, date announced by the Speaker, Richard Raši",
      "dossier": "elections",
      "src": "Edition.mv (d'après STVR)",
      "src_en": "Edition.mv (via STVR)",
      "url": "https://edition.mv/world/55210",
      "rel": "press",
      "s": "Législatives slovaques",
      "s_en": "Slovak election"
    },
    {
      "d": "2029-12-19",
      "k": "off",
      "t": "Échéance des sanctions économiques de l'UE contre la Russie (décision (PESC) 2026/2847)",
      "t_en": "Expiry of EU economic sanctions on Russia (Decision (CFSP) 2026/2847)",
      "dossier": "sanctions",
      "src": "EUR-Lex",
      "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026D2847",
      "rel": "off",
      "s": "Échéance des sanctions éco.",
      "s_en": "Economic sanctions expiry"
    },
    {
      "d": "2027-09-30",
      "d2": "2027-11-01",
      "k": "off",
      "t": "Interdiction du gaz russe par gazoduc sous contrat à long terme (30 septembre si le remplissage des stocks de gaz est en bonne voie, 1er novembre au plus tard)",
      "t_en": "Ban on Russian pipeline gas under long-term contracts (30 September if gas storage filling is on track, 1 November at the latest)",
      "dossier": "energie-russe",
      "src": "Parlement européen, OEIL",
      "url": "https://oeil.europarl.europa.eu/oeil/en/procedure-document-summary/pdf?id=1885505",
      "rel": "off",
      "s": "Fin du gaz russe par gazoduc",
      "s_en": "End of Russian pipeline gas"
    },
    {
      "d": "2027-02-15",
      "k": "off",
      "t": "SAFE : date limite des plans nationaux d'investissement du second appel (dix États)",
      "t_en": "SAFE: deadline for national investment plans under the second call (ten Member States)",
      "dossier": "safe",
      "src": "Commission européenne, DG DEFIS",
      "url": "https://defence-industry-space.ec.europa.eu/commission-announces-tentative-allocation-remaining-eur127-billion-under-safe-2026-12-17_en",
      "rel": "off",
      "s": "Plans SAFE",
      "s_en": "SAFE plans"
    },
    {
      "d": "2027-01-21",
      "k": "ann",
      "t": "Sommet européen sur le budget 2028-2034 : António Costa vise un accord à l'unanimité (le Conseil européen du 16/12 a aussi renvoyé à sa prochaine réunion les besoins de financement de l'Ukraine)",
      "t_en": "EU summit on the 2028-2034 budget: António Costa seeks a unanimous deal (the 16/12 European Council also referred Ukraine's financing needs to its next meeting)",
      "dossier": "ukraine-financement",
      "src": "Brussels Signal",
      "url": "https://brusselssignal.eu/2026/12/costa-vows-eu-budget-deal-for-sure-in-january-after-record-short-summit/",
      "rel": "press",
      "s": "Sommet budget UE",
      "s_en": "EU budget summit"
    },
    {
      "d": "2027-01-28",
      "k": "off",
      "t": "Conférence pour la reconstruction de l'Ukraine à Tallinn (28-29 janvier)",
      "t_en": "Ukraine Recovery Conference in Tallinn (28-29 January)",
      "dossier": "ukraine-financement",
      "src": "Conseil européen, conclusions du 16/12",
      "src_en": "European Council, conclusions of 16/12",
      "url": "https://www.consilium.europa.eu/media/pfmelf4j/european-council-2026-12-16-en.pdf",
      "rel": "off",
      "s": "Conférence de Tallinn",
      "s_en": "Tallinn conference"
    },
    {
      "d": "2027-03-19",
      "k": "off",
      "t": "Entrée en application de l'interdiction de services aux pétroliers et méthaniers assurés (P&I) en Russie, même non inscrits sur la liste (22e paquet)",
      "t_en": "Ban on services to oil and LNG tankers with Russian P&I insurance starts to apply, even if unlisted (22nd package)",
      "dossier": "sanctions",
      "src": "West P&I",
      "url": "https://www.westpandi.com/news-and-resources/news/december-2026/sanctions-eu-adopts-22nd-russia-sanctions-package/",
      "rel": "press",
      "s": "Pétroliers assurés en Russie",
      "s_en": "Russian-insured tankers"
    }
  ],
  "dossiers": [
    {
      "id": "elections",
      "zones": [],
      "places": [],
      "title": "Élections en Europe",
      "title_en": "Elections in Europe",
      "article": {
        "t": "Présidentielle 2027 : les candidats et l'aide à l'Ukraine",
        "t_en": "French presidential election 2027: the candidates and aid to Ukraine (in French)",
        "url": "/dossiers/elections/presidentielle-2027-ukraine/"
      },
      "status": "actif",
      "since": "2026-12-20",
      "updated": "2026-12-29",
      "change": [
        "Espagne (29/12) : le roi propose Alberto Núñez Feijóo comme candidat ; débat d'investiture les 12 et 13 janvier. Vox annonce son soutien, sans accord de programme à ce stade.",
        "Serbie (28/12) : Radomir Saičić, candidat du mouvement étudiant, remporte la présidentielle dès le premier tour avec 84,82 % des voix, selon les résultats préliminaires de la commission électorale (99,13 % des bureaux) ; participation d'environ 33 %.",
        "Serbie (23/12) : Dejan Šoškić, proposé par la Liste étudiante, est chargé de former le gouvernement.",
        "Espagne (23/12) : Cayetana Álvarez de Toledo (PP) est élue présidente du Congrès avec 186 voix ; Vox obtient la première vice-présidence.",
        "Grèce (15/12) : Kyriakos Mitsotakis annonce des élections au printemps 2027.",
        "Estonie (14/12) : Kristen Michal renonce à un nouveau mandat de Premier ministre ; législatives le 7 mars."
      ],
      "change_en": [
        "Spain (29/12): the King proposes Alberto Núñez Feijóo as candidate; investiture debate on 12 and 13 January. Vox announces its support, with no programme agreement at this stage.",
        "Serbia (28/12): Radomir Saičić, the student movement's candidate, wins the presidential election in the first round with 84.82% of the vote, according to the electoral commission's preliminary results (99.13% of polling stations); turnout of about 33%.",
        "Serbia (23/12): Dejan Šoškić, proposed by the Student List, is named prime minister-designate.",
        "Spain (23/12): Cayetana Álvarez de Toledo (PP) is elected President of Congress with 186 votes; Vox gets the first vice-presidency.",
        "Greece (15/12): Kyriakos Mitsotakis announces an election in spring 2027.",
        "Estonia (14/12): Kristen Michal will not seek a new term as prime minister; general election on 7 March."
      ],
      "watch": [
        "Serbie : résultats définitifs de la présidentielle, puis vote du Parlement sur le gouvernement, attendu en janvier",
        "Investiture d'Alberto Núñez Feijóo en Espagne : débat les 12 et 13 janvier, accord de programme avec Vox et place de ce parti au gouvernement",
        "Nouvelle prolongation, ou non, de la loi martiale en Ukraine avant le 29 janvier",
        "Date exacte des législatives grecques, polonaises et italiennes",
        "Ingérences étrangères signalées pendant les campagnes (voir le dossier Menaces hybrides)"
      ],
      "watch_en": [
        "Serbia: final results of the presidential election, then Parliament's vote on the government, expected in January",
        "Investiture of Alberto Núñez Feijóo in Spain: debate on 12 and 13 January, programme agreement with Vox and that party's place in government",
        "Whether martial law in Ukraine is extended again before 29 January",
        "Exact dates of the Greek, Polish and Italian general elections",
        "Foreign interference reported during the campaigns (see the Hybrid threats file)"
      ],
      "echeances": [
        {
          "d": "2027-01-12",
          "d2": "2027-01-13",
          "k": "ann",
          "t": "Espagne : débat d'investiture d'Alberto Núñez Feijóo au Congrès, premier vote attendu le 13",
          "t_en": "Spain: investiture debate of Alberto Núñez Feijóo in Congress, first vote expected on the 13th",
          "src": "Demócrata (en espagnol)",
          "src_en": "Demócrata (in Spanish)",
          "url": "https://www.democrata.es/politica/debate-investidura-feijoo-12-13-enero/",
          "rel": "press"
        },
        {
          "d": "2027-01-29",
          "k": "off",
          "t": "Ukraine : fin de la loi martiale en vigueur, sauf nouvelle prolongation. La loi ukrainienne interdit toute élection présidentielle tant qu'elle s'applique",
          "t_en": "Ukraine: current martial law ends unless extended again. Ukrainian law bars any presidential election while it applies",
          "src": "Verkhovna Rada (portail officiel)",
          "src_en": "Verkhovna Rada (official portal)",
          "url": "https://www.rada.gov.ua/news/news_fr/276211.html",
          "rel": "off"
        },
        {
          "d": "2027-04-01",
          "dtxt": "Printemps 2027",
          "dtxt_en": "Spring 2027",
          "k": "ann",
          "t": "Grèce : législatives au printemps, selon Kyriakos Mitsotakis (15/12/2026) ; jour non fixé",
          "t_en": "Greece: general election in spring, according to Kyriakos Mitsotakis (15/12/2026); day not set",
          "src": "Greek Reporter",
          "url": "https://greekreporter.com/2026/12/15/greece-elections-spring-mitsotakis/",
          "rel": "press"
        },
        {
          "d": "2027-10-17",
          "d2": "2027-11-11",
          "dtxt": "17/10-11/11/2027",
          "k": "ind",
          "t": "Pologne : législatives, à une date choisie par le président Karol Nawrocki dans cette fenêtre (sauf élections anticipées)",
          "t_en": "Poland: general election, on a date chosen by President Karol Nawrocki within this window (barring a snap election)",
          "src": "Notes from Poland",
          "url": "https://notesfrompoland.com/2026/10/15/everything-you-need-to-know-one-year-ahead-of-polands-parliamentary-elections/",
          "rel": "press"
        },
        {
          "d": "2027-12-22",
          "dtxt": "D'ici décembre 2027",
          "dtxt_en": "By December 2027",
          "k": "ind",
          "t": "Italie : législatives au plus tard en décembre (fin de la législature le 13/10/2027) ; jour non fixé",
          "t_en": "Italy: general election by December at the latest (parliament's term ends on 13/10/2027); day not set",
          "src": "TuttoItalia",
          "url": "https://www.tuttoitalia.ch/news/elections-in-italy-in-2027-and-2028-all-the-dates-that-matter-to-italians-abroad",
          "rel": "press"
        },
        {
          "d": null,
          "k": "tbd",
          "t": "Ukraine : élection présidentielle (reportée depuis 2024 en raison de la loi martiale)",
          "t_en": "Ukraine: presidential election (postponed since 2024 because of martial law)"
        }
      ],
      "events": [
        {
          "date": "2026-12-29",
          "text": "Espagne : le roi Felipe VI propose Alberto Núñez Feijóo (PP) comme candidat à la présidence du gouvernement. La présidente du Congrès, Cayetana Álvarez de Toledo, fixe le débat d'investiture aux 12 et 13 janvier, avec un premier vote attendu le 13. Vox annonce son soutien : avec 133 députés PP et 52 Vox, le candidat dispose de 185 voix, pour une majorité absolue de 176. Les deux partis négocient encore un programme et l'entrée éventuelle de Vox au gouvernement.",
          "text_en": "Spain: King Felipe VI proposes Alberto Núñez Feijóo (PP) as candidate for prime minister. The President of Congress, Cayetana Álvarez de Toledo, sets the investiture debate for 12 and 13 January, with a first vote expected on the 13th. Vox announces its support: with 133 PP and 52 Vox deputies, the candidate has 185 votes, against an absolute majority of 176. The two parties are still negotiating a programme and Vox's possible entry into government.",
          "src": "Infobae (agences, en espagnol)",
          "src_en": "Infobae (agencies, in Spanish)",
          "rel": "press",
          "url": "https://www.infobae.com/espana/agencias/2026/12/29/el-rey-propone-a-feijoo-que-se-someta-al-debate-de-investidura-para-ser-designado-presidente-del-gobierno/",
          "srcs": [
            {
              "src": "Infobae (agences, en espagnol)",
              "src_en": "Infobae (agencies, in Spanish)",
              "rel": "press",
              "url": "https://www.infobae.com/espana/agencias/2026/12/29/el-rey-propone-a-feijoo-que-se-someta-al-debate-de-investidura-para-ser-designado-presidente-del-gobierno/"
            },
            {
              "src": "Demócrata (en espagnol)",
              "src_en": "Demócrata (in Spanish)",
              "rel": "press",
              "url": "https://www.democrata.es/politica/debate-investidura-feijoo-12-13-enero/"
            },
            {
              "src": "Libertad Digital (en espagnol)",
              "src_en": "Libertad Digital (in Spanish)",
              "rel": "press",
              "url": "https://www.libertaddigital.com/espana/2026-12-29/ya-hay-fecha-para-el-debate-de-investidura-de-alberto-nunez-feijoo-7510935/"
            }
          ],
          "ll": [
            -3.7,
            40.42
          ],
          "lieu": "Madrid",
          "lieu_en": "Madrid"
        },
        {
          "date": "2026-12-28",
          "text": "Serbie : la commission électorale adopte à l'unanimité les résultats préliminaires de la présidentielle, portant sur 99,13 % des bureaux. Radomir Saičić obtient 84,82 % des voix (1 800 550), devant Ivica Dačić (8,47 %) et Bogoljub Karić (4,17 %). Huit bureaux font l'objet d'une décision d'annulation ; les résultats définitifs restent à publier.",
          "text_en": "Serbia: the electoral commission unanimously adopts the preliminary results of the presidential election, covering 99.13% of polling stations. Radomir Saičić takes 84.82% of the vote (1,800,550), ahead of Ivica Dačić (8.47%) and Bogoljub Karić (4.17%). Voting is annulled at eight polling stations; final results are yet to be published.",
          "src": "B92 (en serbe)",
          "src_en": "B92 (in Serbian)",
          "url": "https://www.b92.net/info/politika/297520/rik-saopstio-preeliminarne-rezultate-predsednickih-izbora/vest",
          "rel": "press",
          "ll": [
            20.46,
            44.82
          ],
          "lieu": "Belgrade",
          "lieu_en": "Belgrade"
        },
        {
          "date": "2026-12-28",
          "text": "Espagne : le roi Felipe VI ouvre les consultations avec les partis. Il doit recevoir le 29 décembre Santiago Abascal (Vox), Francina Armengol (PSOE), puis Alberto Núñez Feijóo (PP), qu'il devrait proposer comme candidat à l'investiture. Bildu, ERC, Junts, le BNG et Adelante Andalucía ne participent pas.",
          "text_en": "Spain: King Felipe VI opens consultations with the parties. On 29 December he is due to receive Santiago Abascal (Vox), Francina Armengol (PSOE), then Alberto Núñez Feijóo (PP), whom he is expected to propose as candidate for prime minister. Bildu, ERC, Junts, BNG and Adelante Andalucía are not taking part.",
          "src": "Euronews (en espagnol)",
          "src_en": "Euronews (in Spanish)",
          "url": "https://es.euronews.com/2026/12/28/felipe-vi-inicia-la-ronda-de-consultas-para-la-investidura-de-feijoo",
          "rel": "press",
          "srcs": [
            {
              "src": "Euronews (en espagnol)",
              "src_en": "Euronews (in Spanish)",
              "rel": "press",
              "url": "https://es.euronews.com/2026/12/28/felipe-vi-inicia-la-ronda-de-consultas-para-la-investidura-de-feijoo"
            },
            {
              "src": "The Objective (en espagnol)",
              "src_en": "The Objective (in Spanish)",
              "rel": "press",
              "url": "https://theobjective.com/espana/2026-12-28/rey-consultas-investidura-feijoo-en-directo/directo/"
            }
          ],
          "ll": [
            -3.7,
            40.42
          ],
          "lieu": "Madrid",
          "lieu_en": "Madrid"
        },
        {
          "date": "2026-12-28",
          "text": "Serbie : Radomir Saičić, professeur de chimie soutenu par le mouvement étudiant, remporte l'élection présidentielle anticipée dès le premier tour. Il obtient 84,75 % des voix, devant Ivica Dačić (8,5 %) et Bogoljub Karić (4,19 %), selon les résultats provisoires de la commission électorale, portant sur 98,5 % des bureaux. La participation est d'environ 33 %, contre près de 70 % aux législatives d'octobre. Ses deux rivaux, Aleksandar Vučić et Ursula von der Leyen le félicitent. Il soutient des réformes liées à l'UE, mais s'oppose à des sanctions contre la Russie.",
          "text_en": "Serbia: Radomir Saičić, a chemistry professor backed by the student movement, wins the early presidential election in the first round. He takes 84.75% of the vote, ahead of Ivica Dačić (8.5%) and Bogoljub Karić (4.19%), according to the electoral commission's provisional results from 98.5% of polling stations. Turnout is about 33%, against nearly 70% in October's parliamentary election. His two rivals, Aleksandar Vučić and Ursula von der Leyen congratulate him. He supports EU-related reforms but opposes sanctions on Russia.",
          "src": "Mondo (en serbe)",
          "src_en": "Mondo (in Serbian)",
          "url": "https://mondo.rs/Info/Politika/a2332805/preliminarni-rezultati-predsednickih-izbora.html",
          "rel": "press",
          "srcs": [
            {
              "src": "Mondo (en serbe)",
              "src_en": "Mondo (in Serbian)",
              "rel": "press",
              "url": "https://mondo.rs/Info/Politika/a2332805/preliminarni-rezultati-predsednickih-izbora.html"
            },
            {
              "src": "AFP (Korea Times)",
              "rel": "press",
              "url": "https://www.koreatimes.co.kr/world/20261228/student-backed-professor-radomir-saicic-wins-serbia-presidential-vote"
            },
            {
              "src": "N1 (en serbe)",
              "src_en": "N1 (in Serbian)",
              "rel": "press",
              "url": "https://n1info.rs/vesti/ko-je-sve-cestitao-saicicu/"
            },
            {
              "src": "Irish Times",
              "rel": "press",
              "url": "https://www.irishtimes.com/world/europe/2026/12/27/serbias-student-movement-declares-radomir-saicic-winner-of-presidential-election/"
            }
          ],
          "ll": [
            20.46,
            44.82
          ],
          "lieu": "Belgrade",
          "lieu_en": "Belgrade"
        },
        {
          "date": "2026-12-27",
          "text": "Serbie : élection présidentielle anticipée, bureaux ouverts de 7 h à 20 h. 6 448 150 électeurs sont inscrits et 8 307 bureaux prévus, dont 81 à l'étranger. Le Parti progressiste serbe (SNS) d'Aleksandar Vučić, qui a démissionné de la présidence le 27 septembre, ne soutient aucun des trois candidats. Si aucun n'obtient la majorité des voix, un second tour oppose les deux premiers dans les 15 jours suivant la décision qui l'ordonne.",
          "text_en": "Serbia: early presidential election, with polls open from 7 a.m. to 8 p.m. There are 6,448,150 registered voters and 8,307 polling stations, 81 of them abroad. The Serbian Progressive Party (SNS) of Aleksandar Vučić, who resigned as president on 27 September, backs none of the three candidates. If none wins a majority of votes, a run-off between the top two is held within 15 days of the decision ordering it.",
          "src": "Beta",
          "url": "https://beta.rs/content/258386-srbija-danas-bira-predsednika-pravo-glasa-ima-6-448-150-gradana",
          "rel": "press",
          "srcs": [
            {
              "src": "Beta",
              "rel": "press",
              "url": "https://beta.rs/content/258386-srbija-danas-bira-predsednika-pravo-glasa-ima-6-448-150-gradana"
            },
            {
              "src": "Republika",
              "rel": "press",
              "url": "https://www.republika.rs/vesti/politika/790834/predsednicki-izbori-srbija-predsednik"
            }
          ],
          "ll": [
            20.46,
            44.82
          ],
          "lieu": "Belgrade",
          "lieu_en": "Belgrade"
        },
        {
          "date": "2026-12-25",
          "text": "Serbie : le silence électoral commence à 0 h, jusqu'à la fermeture des bureaux de vote le 27 décembre à 20 h. Trois candidats figurent sur le bulletin de l'élection présidentielle : Bogoljub Karić, Ivica Dačić et Radomir Saičić (« Les étudiants gagnent de nouveau ») ; Zorana Mihajlović s'est retirée. Un second tour oppose les deux premiers si aucun n'obtient plus de la moitié des voix.",
          "text_en": "Serbia: election silence begins at midnight, until polls close on 27 December at 8 p.m. Three candidates are on the presidential ballot: Bogoljub Karić, Ivica Dačić and Radomir Saičić (\"Students Win Again\"); Zorana Mihajlović has withdrawn. A run-off between the top two is held if none wins more than half of the votes.",
          "src": "Danas",
          "url": "https://www.danas.rs/vesti/politika/izborna-tisina-predsednicki-izbori/",
          "rel": "press",
          "srcs": [
            {
              "src": "Danas",
              "rel": "press",
              "url": "https://www.danas.rs/vesti/politika/izborna-tisina-predsednicki-izbori/"
            },
            {
              "src": "KoSSev",
              "rel": "press",
              "url": "https://kossev.info/rik-utvrdio-redosled-predsednickih-kandidata-karic-prvi-dacic-drugi-saicic-treci/"
            }
          ],
          "ll": [
            20.46,
            44.82
          ],
          "lieu": "Belgrade",
          "lieu_en": "Belgrade"
        },
        {
          "date": "2026-12-23",
          "text": "Espagne : la Maison du roi fixe aux 28 et 29 décembre les consultations de Felipe VI avec les partis en vue de l'investiture. Santiago Abascal (Vox), Francina Armengol (PSOE) et Alberto Núñez Feijóo (PP) seront reçus le 29.",
          "text_en": "Spain: the Royal Household sets King Felipe VI's consultations with the parties ahead of the investiture for 28 and 29 December. Santiago Abascal (Vox), Francina Armengol (PSOE) and Alberto Núñez Feijóo (PP) will be received on the 29th.",
          "src": "ESdiario",
          "url": "https://www.esdiario.com/nacional/261223/206479/rey-activa-cuenta-atras-investidura-feijoo-hay-fecha-ronda-consultas.html",
          "rel": "press",
          "srcs": [
            {
              "src": "ESdiario",
              "rel": "press",
              "url": "https://www.esdiario.com/nacional/261223/206479/rey-activa-cuenta-atras-investidura-feijoo-hay-fecha-ronda-consultas.html"
            },
            {
              "src": "Navarra Información",
              "rel": "press",
              "url": "https://www.navarrainformacion.es/2026/12/23/el-rey-abrira-el-lunes-la-ronda-de-consultas-para-la-investidura-del-presidente-del-gobierno/"
            }
          ],
          "ll": [
            -3.7,
            40.42
          ],
          "lieu": "Madrid",
          "lieu_en": "Madrid"
        },
        {
          "date": "2026-12-23",
          "text": "Serbie : Dejan Šoškić, ancien gouverneur de la banque centrale, est chargé de former le gouvernement par le président par intérim, Aleksandar Čupić, sur proposition de la Liste étudiante, qui a obtenu 140 sièges sur 250 aux législatives du 25 octobre. Le vote du Parlement est attendu en janvier. L'élection présidentielle anticipée a lieu le 27 décembre, après la démission d'Aleksandar Vučić.",
          "text_en": "Serbia: Dejan Šoškić, a former central bank governor, is named prime minister-designate by acting president Aleksandar Čupić, on the proposal of the Student List, which won 140 of 250 seats in the 25 October parliamentary election. Parliament's vote is expected in January. The early presidential election takes place on 27 December, following Aleksandar Vučić's resignation.",
          "src": "AP (WSLS)",
          "url": "https://www.wsls.com/business/2026/12/23/serbias-student-movement-nominates-former-central-bank-governor-soskic-for-prime-minister/",
          "rel": "press",
          "srcs": [
            {
              "src": "AP (WSLS)",
              "rel": "press",
              "url": "https://www.wsls.com/business/2026/12/23/serbias-student-movement-nominates-former-central-bank-governor-soskic-for-prime-minister/"
            },
            {
              "src": "RFE/RL",
              "rel": "press",
              "url": "https://www.rferl.org/a/serbia-baric-explosion-russia-student-list/33926468.html"
            }
          ],
          "ll": [
            20.46,
            44.82
          ],
          "lieu": "Belgrade",
          "lieu_en": "Belgrade"
        },
        {
          "date": "2026-12-23",
          "text": "Espagne : les nouvelles Cortes sont constituées. Cayetana Álvarez de Toledo (PP) est élue présidente du Congrès des députés avec 186 voix, contre 157 pour la socialiste Francina Armengol ; Pepa Millán (Vox) devient première vice-présidente. Alberto Núñez Feijóo dit à ses députés prévoir son investiture la semaine du 11 janvier ; la Maison du roi n'a pas encore fixé la date des consultations.",
          "text_en": "Spain: the new Cortes are constituted. Cayetana Álvarez de Toledo (PP) is elected President of the Congress of Deputies with 186 votes, against 157 for Socialist Francina Armengol; Pepa Millán (Vox) becomes first vice-president. Alberto Núñez Feijóo tells his deputies he expects his investiture in the week of 11 January; the Royal Household has not yet set a date for the consultations.",
          "src": "Moncloa.com",
          "url": "https://www.moncloa.com/2026/12/23/presidenta-congreso-alvarez-toledo-3492622",
          "rel": "press",
          "srcs": [
            {
              "src": "Moncloa.com",
              "rel": "press",
              "url": "https://www.moncloa.com/2026/12/23/presidenta-congreso-alvarez-toledo-3492622"
            },
            {
              "src": "Infobae (d'après EFE)",
              "src_en": "Infobae (via EFE)",
              "rel": "press",
              "url": "https://www.infobae.com/espana/agencias/2026/12/23/feijoo-preve-que-su-investidura-sea-la-semana-del-11-de-enero/"
            }
          ],
          "ll": [
            -3.7,
            40.42
          ],
          "lieu": "Madrid",
          "lieu_en": "Madrid"
        },
        {
          "date": "2026-12-22",
          "text": "Espagne : le Parti populaire désigne Cayetana Álvarez de Toledo pour présider le Congrès des députés et reconduit Pedro Rollán à la tête du Sénat, à la veille de la constitution des chambres. Le chef de Vox, Santiago Abascal, déclare que « l'investiture est faite » et que ses voix serviront au départ de Pedro Sánchez, mais n'exclut pas d'arriver aux consultations du roi sans accord de programme et ne dit pas si Vox entrera au gouvernement.",
          "text_en": "Spain: the People's Party picks Cayetana Álvarez de Toledo to preside over the Congress of Deputies and keeps Pedro Rollán at the head of the Senate, on the eve of the chambers' constitution. Vox leader Santiago Abascal says \"the investiture is done\" and that his votes will serve to remove Pedro Sánchez, but does not rule out reaching the King's consultations without a programme agreement and does not say whether Vox will join the government.",
          "src": "elDiario.es",
          "url": "https://www.eldiario.es/politica/feijoo-elige-cayetana-alvarez-toledo-presidenta-congreso_1_13753468.html",
          "rel": "press",
          "srcs": [
            {
              "src": "elDiario.es",
              "rel": "press",
              "url": "https://www.eldiario.es/politica/feijoo-elige-cayetana-alvarez-toledo-presidenta-congreso_1_13753468.html"
            },
            {
              "src": "Infobae (d'après Europa Press)",
              "src_en": "Infobae (via Europa Press)",
              "rel": "press",
              "url": "https://www.infobae.com/espana/agencias/2026/12/22/abascal-da-por-hecha-la-investidura-de-feijoo-y-cree-pp-y-vox-podrian-llegar-a-las-consultas-con-el-rey-sin-acuerdo/"
            }
          ],
          "ll": [
            -3.7,
            40.42
          ],
          "lieu": "Madrid",
          "lieu_en": "Madrid"
        },
        {
          "date": "2026-12-21",
          "text": "Espagne : selon des sources des deux partis, le Parti populaire et Vox concluent un premier accord sur les bureaux des deux chambres, constitués le 23 décembre : le PP présiderait le Congrès des députés et le Sénat, Vox obtiendrait une vice-présidence et un secrétariat au bureau du Congrès. L'accord ne porte pas sur l'investiture d'Alberto Núñez Feijóo ni sur l'entrée de Vox au gouvernement, encore en négociation.",
          "text_en": "Spain: according to sources in both parties, the People's Party and Vox reach a first agreement on the governing bureaus of the two chambers, to be constituted on 23 December: the PP would preside over the Congress of Deputies and the Senate, while Vox would get a vice-presidency and a secretary post on the Congress bureau. The deal does not cover Alberto Núñez Feijóo's investiture or Vox joining the government, both still under negotiation.",
          "src": "elDiario.es",
          "url": "https://www.eldiario.es/politica/pp-presidira-congreso-senado-llegar-primer-acuerdo-vox_1_13751086.html",
          "rel": "press",
          "ll": [
            -3.7,
            40.42
          ],
          "lieu": "Madrid",
          "lieu_en": "Madrid"
        },
        {
          "date": "2026-02-26",
          "text": "La présidente du Bundestag, Julia Klöckner, convoque la 18e Assemblée fédérale le samedi 30 janvier 2027 pour élire le successeur de Frank-Walter Steinmeier à la présidence de l'Allemagne.",
          "text_en": "Bundestag President Julia Klöckner convenes the 18th Federal Convention on Saturday 30 January 2027 to elect Frank-Walter Steinmeier's successor as President of Germany.",
          "src": "Bundestag",
          "url": "https://www.bundestag.de/presse/pressemitteilungen/2026/pm-260226-bundesversammlung-1150358",
          "rel": "off",
          "ll": [
            13.38,
            52.52
          ],
          "lieu": "Berlin",
          "lieu_en": "Berlin"
        },
        {
          "date": "2026-10-25",
          "text": "Le président du Parlement slovaque, Richard Raši, annonce des législatives le 25 septembre 2027, selon la radio-télévision publique STVR.",
          "text_en": "The Speaker of the Slovak parliament, Richard Raši, announces a general election on 25 September 2027, according to public broadcaster STVR.",
          "src": "Edition.mv (d'après STVR)",
          "src_en": "Edition.mv (via STVR)",
          "url": "https://edition.mv/world/55210",
          "rel": "press",
          "ll": [
            17.11,
            48.15
          ],
          "lieu": "Bratislava",
          "lieu_en": "Bratislava"
        },
        {
          "date": "2026-10-26",
          "text": "La Rada ukrainienne prolonge la loi martiale et la mobilisation de 90 jours, jusqu'au 29 janvier 2027 (293 voix pour la loi martiale). La loi ukrainienne interdit l'élection présidentielle tant que la loi martiale s'applique.",
          "text_en": "Ukraine's Rada extends martial law and mobilisation by 90 days, until 29 January 2027 (293 votes for martial law). Ukrainian law bars the presidential election while martial law applies.",
          "src": "Ukrainska Pravda",
          "url": "https://www.pravda.com.ua/eng/news/2026/10/26/8059735/",
          "rel": "press",
          "ll": [
            30.52,
            50.45
          ],
          "lieu": "Kyiv",
          "lieu_en": "Kyiv"
        },
        {
          "date": "2026-11-29",
          "text": "Législatives anticipées en Espagne : le Parti populaire obtient 132 sièges, le PSOE 116 et Vox 52 (sur 350). Sans majorité, Alberto Núñez Feijóo a besoin de Vox ; Pedro Sánchez reste chef du gouvernement par intérim.",
          "text_en": "Snap general election in Spain: the People's Party wins 132 seats, PSOE 116 and Vox 52 (out of 350). Without a majority, Alberto Núñez Feijóo needs Vox; Pedro Sánchez remains acting prime minister.",
          "src": "LSE European Politics",
          "url": "https://blogs.lse.ac.uk/europpblog/2026/12/01/what-happened-in-spains-2026-general-election/",
          "rel": "analyse",
          "ll": [
            -3.7,
            40.42
          ],
          "lieu": "Madrid",
          "lieu_en": "Madrid"
        },
        {
          "date": "2026-12-14",
          "text": "Estonie : le Premier ministre Kristen Michal annonce qu'il ne sera pas le candidat de son Parti de la réforme au poste de Premier ministre aux législatives de mars 2027 ; l'ancien ministre des Affaires étrangères Urmas Paet le remplace. Le parti est en retrait dans les sondages.",
          "text_en": "Estonia: Prime Minister Kristen Michal says he will not be his Reform Party's candidate for prime minister in the March 2027 general election; former foreign minister Urmas Paet replaces him. The party is trailing in the polls.",
          "src": "Reuters (The Star)",
          "url": "https://www.thestar.com.my/news/world/2026/12/14/estonia039s-prime-minister-michal-says-he-won039t-seek-new-term-as-pm-in-2027-election",
          "rel": "press",
          "ll": [
            24.75,
            59.44
          ],
          "lieu": "Tallinn",
          "lieu_en": "Tallinn"
        },
        {
          "date": "2026-12-15",
          "text": "Grèce : devant le Parlement, à l'issue du débat budgétaire, Kyriakos Mitsotakis annonce des élections législatives au printemps 2027 et écarte un scrutin anticipé.",
          "text_en": "Greece: in parliament, at the close of the budget debate, Kyriakos Mitsotakis announces a general election in spring 2027 and rules out an early vote.",
          "src": "Greek Reporter",
          "url": "https://greekreporter.com/2026/12/15/greece-elections-spring-mitsotakis/",
          "rel": "press",
          "ll": [
            23.73,
            37.98
          ],
          "lieu": "Athènes",
          "lieu_en": "Athens"
        }
      ]
    },
    {
      "id": "guerre-ukraine",
      "zones": [],
      "places": [
        {
          "name": "Kyiv",
          "name_en": "Kyiv",
          "lat": 50.45,
          "lon": 30.52
        }
      ],
      "title": "Guerre en Ukraine",
      "title_en": "War in Ukraine",
      "status": "actif",
      "since": "2026-12-16",
      "updated": "2027-01-02",
      "change": [
        "Nuit après la trêve (02/01) : Kyiv recense 107 drones d'attaque et des missiles russes, 92 drones abattus ou neutralisés et neuf sites touchés (bilan provisoire à 7 h) ; Moscou affirme avoir abattu 91 drones ukrainiens ; décomptes non vérifiés.",
        "Soumy (02/01) : une frappe russe touche un immeuble quelques heures après la fin de la trêve ; 11 blessés, dont deux enfants, selon un bilan provisoire des secours.",
        "Trêve du Nouvel An (01/01) : terminée à 22 h 01 (heure de Bruxelles). Kyiv recense 9 775 violations russes, avec 16 civils tués et 44 blessés ; Moscou en imputait 4 007 à l'Ukraine le 1er janvier à la mi-journée ; décomptes non vérifiés.",
        "Lgov, région russe de Koursk (31/12) : le bilan de l'attaque du 30, attribuée à l'Ukraine, monte à 23 morts, selon le gouverneur ; non vérifié, sans commentaire de Kyiv.",
        "Vœux de Volodymyr Zelensky (31/12) : 1 200 km² repris en 2026, selon lui ; Gripen attendus en février.",
        "Prisonniers (31/12) : 350 militaires échangés de chaque côté, comme la veille, selon Kyiv et Moscou ; puis environ 500 de chaque côté autour du 7 janvier, selon Kyiv.",
        "Pourparlers (30/12) : après un appel entre Vladimir Poutine et Donald Trump, le Kremlin évoque de nouvelles discussions à Abou Dhabi dès janvier ; aucune date fixée."
      ],
      "change_en": [
        "Night after the truce (02/01): Kyiv counts 107 Russian attack drones plus missiles, with 92 drones shot down or neutralised and nine sites hit (provisional tally at 07:00); Moscow says it shot down 91 Ukrainian drones; counts not verified.",
        "Sumy (02/01): a Russian strike hits an apartment building a few hours after the truce ends; 11 injured, including two children, according to a provisional toll from rescuers.",
        "New Year truce (01/01): ended at 22:01 (Brussels time). Kyiv counts 9,775 Russian violations, with 16 civilians killed and 44 injured; Moscow attributed 4,007 to Ukraine at midday on 1 January; counts not verified.",
        "Lgov, Russia's Kursk region (31/12): the toll of the attack of the 30th, attributed to Ukraine, rises to 23 dead, according to the governor; not verified, with no comment from Kyiv.",
        "Volodymyr Zelensky's New Year address (31/12): 1,200 km² retaken in 2026, he says; Gripens expected in February.",
        "Prisoners (31/12): 350 servicemen exchanged from each side, as on the previous day, according to Kyiv and Moscow; then around 500 from each side around 7 January, according to Kyiv.",
        "Talks (30/12): after a call between Vladimir Putin and Donald Trump, the Kremlin raises the prospect of new discussions in Abu Dhabi as early as January; no date set."
      ],
      "watch": [
        "Attaque russe de la nuit du 1er au 2 janvier : bilan définitif, sites touchés, dont Soumy",
        "Usine aéronautique de Smolensk : étendue des dégâts de la frappe confirmée par Kyiv (nuit du 27 au 28 décembre)",
        "Réseau électrique ukrainien : retour à la normale après la frappe du 30 décembre",
        "Kaliningrad : redéploiement effectif ou non de troupes russes (projet d'armée de plus de 40 000 hommes selon Kiev)",
        "Échanges de prisonniers : nouvelle étape, environ 500 de chaque côté autour du 7 janvier",
        "Respect de la trêve du Noël orthodoxe, du 5 au 7 janvier (22 h 01, heure de Bruxelles), y compris en mer Noire",
        "Garanties de sécurité américaines : suites de la condition posée par Jared Kushner (cadre entre l'Europe et la Russie)",
        "Arrivée des avions Gripen, annoncée pour février par Volodymyr Zelensky",
        "Premier tir de l'intercepteur Freyja (fin 2026 ou début 2027, selon l'Élysée)",
        "Nouveau cycle de pourparlers à Abou Dhabi, possible dès janvier selon le Kremlin (date à déterminer)",
        "Mer Noire : nouvelles frappes de drones près des côtes roumaines et mise en service, attendue en janvier, des équipements antidrones envoyés par des alliés de l'OTAN",
        "Lgov (région de Koursk) : réaction de Kyiv et vérification indépendante du bilan"
      ],
      "watch_en": [
        "Russian attack on the night of 1 to 2 January: final toll and sites hit, including Sumy",
        "Smolensk aviation plant: extent of the damage from the strike confirmed by Kyiv (night of 27 to 28 December)",
        "Ukrainian power grid: return to normal after the strike of 30 December",
        "Kaliningrad: whether Russian troops are actually redeployed (planned army of over 40,000 according to Kyiv)",
        "Prisoner exchanges: next stage, around 500 from each side around 7 January",
        "Compliance with the Orthodox Christmas truce, from 5 to 7 January (22:01, Brussels time), including in the Black Sea",
        "US security guarantees: follow-up to the condition set by Jared Kushner (framework between Europe and Russia)",
        "Arrival of the Gripen aircraft, announced for February by Volodymyr Zelensky",
        "First firing of the Freyja interceptor (late 2026 or early 2027, according to the Élysée)",
        "New round of talks in Abu Dhabi, possible as early as January according to the Kremlin (date to be determined)",
        "Black Sea: further drone strikes near the Romanian coast and entry into service, expected in January, of counter-drone equipment sent by NATO allies",
        "Lgov (Kursk region): Kyiv's reaction and independent verification of the toll"
      ],
      "events": [
        {
          "date": "2027-01-02",
          "text": "Ukraine : l'armée de l'air recense 107 drones d'attaque russes, dont 46 à réaction, et des missiles guidés Kh-59/69 (nombre non précisé), lancés depuis le 1er janvier à 17 h (heure de Bruxelles). Selon son bilan provisoire du 2 janvier à 7 h, 92 drones sont abattus ou neutralisés et neuf sites sont touchés ; l'attaque se poursuivait alors. Décompte ukrainien, non vérifié.",
          "text_en": "Ukraine: the Air Force counts 107 Russian attack drones, 46 of them jet-powered, and Kh-59/69 guided missiles (number not specified), launched since 17:00 on 1 January (Brussels time). According to its provisional tally at 07:00 on 2 January, 92 drones were shot down or neutralised and nine sites were hit; the attack was still under way at that time. Ukrainian count, not verified.",
          "src": "LB.ua, d'après l'armée de l'air (en ukrainien)",
          "src_en": "LB.ua, citing the Air Force (in Ukrainian)",
          "rel": "press",
          "url": "https://lb.ua/society/2027/01/02/792626_unochi_rf_atakuvala_ukrayinu_107.html",
          "srcs": [
            {
              "src": "LB.ua, d'après l'armée de l'air (en ukrainien)",
              "src_en": "LB.ua, citing the Air Force (in Ukrainian)",
              "rel": "press",
              "url": "https://lb.ua/society/2027/01/02/792626_unochi_rf_atakuvala_ukrayinu_107.html"
            },
            {
              "src": "Inshe TV, d'après l'armée de l'air (en ukrainien)",
              "src_en": "Inshe TV, citing the Air Force (in Ukrainian)",
              "rel": "press",
              "url": "https://inshe.tv/suspilstvo/2027-01-02/1036075/"
            }
          ]
        },
        {
          "date": "2027-01-02",
          "text": "Russie : le ministère de la Défense affirme avoir abattu 91 drones ukrainiens dans la nuit au-dessus de 11 régions, dont Krasnodar et la Crimée annexée, et de la mer Noire. Dans la région de Voronej, des débris ont endommagé une voiture ; aucune victime n'est signalée par les autorités régionales. Affirmation russe, non vérifiée.",
          "text_en": "Russia: the Defence Ministry says it shot down 91 Ukrainian drones overnight over 11 regions, including Krasnodar and annexed Crimea, and over the Black Sea. In the Voronezh region, debris damaged a car; regional authorities report no casualties. Russian claim, not verified.",
          "src": "Kommersant, d'après le ministère russe de la Défense (en russe)",
          "src_en": "Kommersant, citing the Russian Defence Ministry (in Russian)",
          "rel": "claim",
          "url": "https://www.kommersant.ru/doc/9227882",
          "srcs": [
            {
              "src": "Kommersant, d'après le ministère russe de la Défense (en russe)",
              "src_en": "Kommersant, citing the Russian Defence Ministry (in Russian)",
              "rel": "claim",
              "url": "https://www.kommersant.ru/doc/9227882"
            },
            {
              "src": "Ridus, d'après le ministère russe de la Défense (en russe)",
              "src_en": "Ridus, citing the Russian Defence Ministry (in Russian)",
              "rel": "claim",
              "url": "https://www.ridus.ru/sily-pvo-za-noch-unichtozhili-91-bespilotnik-vsu-nad-regionami-rossii-1031694.html"
            }
          ]
        },
        {
          "date": "2027-01-02",
          "text": "Soumy : quelques heures après la fin de la trêve du Nouvel An, une frappe russe touche un immeuble de neuf étages dans la nuit. Bilan provisoire du service ukrainien des situations d'urgence : 11 blessés, dont deux enfants, et 54 personnes secourues. Au moins huit immeubles et 20 voitures sont endommagés, selon l'administration régionale, qui n'a pas encore précisé l'arme employée.",
          "text_en": "Sumy: a few hours after the New Year truce ends, a Russian strike hits a nine-storey residential building overnight. Provisional toll from Ukraine's State Emergency Service: 11 injured, including two children, and 54 people rescued. At least eight apartment buildings and 20 cars are damaged, according to the regional administration, which has not yet specified the weapon used.",
          "src": "UNN, d'après le service des situations d'urgence",
          "src_en": "UNN, citing the State Emergency Service",
          "rel": "press",
          "url": "https://unn.ua/en/news/in-sumy-54-people-were-rescued-after-a-russian-strike-on-an-apartment-building-children-are-among-the-injured",
          "srcs": [
            {
              "src": "UNN, d'après le service des situations d'urgence",
              "src_en": "UNN, citing the State Emergency Service",
              "rel": "press",
              "url": "https://unn.ua/en/news/in-sumy-54-people-were-rescued-after-a-russian-strike-on-an-apartment-building-children-are-among-the-injured"
            },
            {
              "src": "Ukrinform, d'après l'administration régionale",
              "src_en": "Ukrinform, citing the regional administration",
              "rel": "press",
              "url": "https://www.ukrinform.net/rubric-ato/4201075-russian-attack-on-sumy-injures-three-people-including-teenager.html"
            }
          ],
          "ll": [
            34.8,
            50.91
          ],
          "lieu": "Soumy",
          "lieu_en": "Sumy"
        },
        {
          "date": "2027-01-02",
          "text": "Russie : le gouverneur de la région de Rostov, Iouri Sloussar, affirme que plusieurs drones ont été abattus dans la nuit dans les districts de Tchertkovo et de Kamensk. Aucune victime ni aucun dégât au sol n'est signalé à ce stade. Affirmation russe, non vérifiée.",
          "text_en": "Russia: the governor of the Rostov region, Yuri Slyusar, says several drones were shot down overnight in the Chertkovo and Kamensk districts. No casualties or damage on the ground are reported at this stage. Russian claim, not verified.",
          "src": "RIA Novosti, d'après le gouverneur (agence russe, en russe)",
          "src_en": "RIA Novosti, citing the governor (Russian agency, in Russian)",
          "rel": "claim",
          "url": "https://ria.ru/20270102/ataka-2142900258.html",
          "srcs": [
            {
              "src": "RIA Novosti, d'après le gouverneur (agence russe, en russe)",
              "src_en": "RIA Novosti, citing the governor (Russian agency, in Russian)",
              "rel": "claim",
              "url": "https://ria.ru/20270102/ataka-2142900258.html"
            }
          ]
        },
        {
          "date": "2027-01-01",
          "text": "La trêve du Nouvel An s'achève à 22 h 01 (heure de Bruxelles). L'état-major ukrainien recense 9 775 violations russes en 48 heures, avec 16 civils tués et 44 blessés, mais aucune frappe de missile ni bombe aérienne. Le ministère russe de la Défense imputait 4 007 violations à l'Ukraine dans son bilan du 1er janvier à la mi-journée. Décomptes non vérifiés de source indépendante.",
          "text_en": "The New Year truce ends at 22:01 (Brussels time). The Ukrainian General Staff counts 9,775 Russian violations in 48 hours, with 16 civilians killed and 44 injured, but no missile strikes or aerial bombs. The Russian Defence Ministry attributed 4,007 violations to Ukraine in its midday tally on 1 January. Counts not independently verified.",
          "src": "Kyiv Independent (Yahoo News), d'après l'état-major",
          "src_en": "Kyiv Independent (Yahoo News), citing the General Staff",
          "rel": "press",
          "url": "https://www.yahoo.com/news/world/articles/passes-without-mass-russian-attack-050841772.html",
          "srcs": [
            {
              "src": "Kyiv Independent (Yahoo News), d'après l'état-major",
              "src_en": "Kyiv Independent (Yahoo News), citing the General Staff",
              "rel": "press",
              "url": "https://www.yahoo.com/news/world/articles/passes-without-mass-russian-attack-050841772.html"
            },
            {
              "src": "Inshe TV, d'après l'état-major (en ukrainien)",
              "src_en": "Inshe TV, citing the General Staff (in Ukrainian)",
              "rel": "press",
              "url": "https://inshe.tv/suspilstvo/2027-01-02/1036059/"
            },
            {
              "src": "Kommersant, d'après le ministère russe de la Défense (en russe)",
              "src_en": "Kommersant, citing the Russian Defence Ministry (in Russian)",
              "rel": "claim",
              "url": "https://www.kommersant.ru/doc/9227745"
            }
          ]
        },
        {
          "date": "2027-01-01",
          "text": "Trêve du Nouvel An : l'état-major ukrainien recense 5 726 violations russes entre le début de la trêve et le 1er janvier à 7 h (heure de Bruxelles), dont 4 681 frappes de drones, 990 bombardements et 55 assauts, avec 6 civils tués et 15 blessés. Ce décompte n'est pas vérifié de source indépendante.",
          "text_en": "New Year truce: the Ukrainian General Staff counts 5,726 Russian violations between the start of the truce and 07:00 (Brussels time) on 1 January, including 4,681 drone strikes, 990 shellings and 55 assaults, with 6 civilians killed and 15 injured. This count is not independently verified.",
          "src": "Ukrpohliad, communiqué de l'état-major (en ukrainien)",
          "src_en": "Ukrpohliad, General Staff statement (in Ukrainian)",
          "rel": "press",
          "url": "https://ukrpohliad.org/news/operatyvna-informacziya-genshtabu-zsu-stanom-na-0800-01-01-2027-shhodo-vidbyttya-rosijskogo-vtorgnennya-i-porushennya-vorogom-rezhymu-prypynennya-vognyu.html",
          "srcs": [
            {
              "src": "Ukrpohliad, communiqué de l'état-major (en ukrainien)",
              "src_en": "Ukrpohliad, General Staff statement (in Ukrainian)",
              "rel": "press",
              "url": "https://ukrpohliad.org/news/operatyvna-informacziya-genshtabu-zsu-stanom-na-0800-01-01-2027-shhodo-vidbyttya-rosijskogo-vtorgnennya-i-porushennya-vorogom-rezhymu-prypynennya-vognyu.html"
            },
            {
              "src": "Objectiv, d'après l'état-major (en ukrainien)",
              "src_en": "Objectiv, citing the General Staff (in Ukrainian)",
              "rel": "press",
              "url": "https://www.objectiv.tv/uk/objectively/2027/01/01/u-novorichne-peremir-ya-rf-namagalasya-prorvatisya-na-harkivshhini-dvichi"
            }
          ]
        },
        {
          "date": "2027-01-01",
          "text": "Ukraine : des coupures d'électricité tournantes sont programmées dans une partie des régions pour le premier jour de l'année, annonce le gestionnaire du réseau, Ukrenergo. Entre 1,5 et 4 groupes de consommateurs sont coupés en même temps, selon la région et l'heure. Les réparations se poursuivent pendant les fêtes et l'ampleur des coupures peut changer.",
          "text_en": "Ukraine: rolling power cuts are scheduled in some regions for the first day of the year, grid operator Ukrenergo announces. Between 1.5 and 4 consumer groups are cut off at the same time, depending on the region and time of day. Repairs continue over the holiday and the scale of the cuts may change.",
          "src": "ZN.ua, d'après Ukrenergo (en ukrainien)",
          "src_en": "ZN.ua, citing Ukrenergo (in Ukrainian)",
          "rel": "press",
          "url": "https://zn.ua/ukr/energetics/v-ukrenerho-sprohnozuvali-shcho-bude-zi-svitlom-1-sichnja.html",
          "srcs": [
            {
              "src": "ZN.ua, d'après Ukrenergo (en ukrainien)",
              "src_en": "ZN.ua, citing Ukrenergo (in Ukrainian)",
              "rel": "press",
              "url": "https://zn.ua/ukr/energetics/v-ukrenerho-sprohnozuvali-shcho-bude-zi-svitlom-1-sichnja.html"
            },
            {
              "src": "Censor.net, d'après Ukrenergo (en ukrainien)",
              "src_en": "Censor.net, citing Ukrenergo (in Ukrainian)",
              "rel": "press",
              "url": "https://censor.net/biz/news/4041442/u-pershyi-den-novoho-roku-svitla-bude-menshe-vidkliuchatymut-vid-1-5-do-4-cherh-odnochasno-ukrenerho"
            }
          ]
        },
        {
          "date": "2026-12-31",
          "text": "Trêve du Nouvel An : l'état-major ukrainien recense 3 940 violations russes entre le début de la trêve et le 31 décembre à 19 h (heure de Bruxelles), dont 3 142 attaques de drones et 750 bombardements, avec 3 civils tués et 11 blessés. Le ministère russe de la Défense impute 420 violations à l'Ukraine. Ces décomptes ne sont pas vérifiés de source indépendante. Le commandement américain en Europe ne signale aucune frappe à longue portée, mais des périodes d'activité sur la ligne de front.",
          "text_en": "New Year truce: the Ukrainian General Staff counts 3,940 Russian violations between the start of the truce and 19:00 (Brussels time) on 31 December, including 3,142 drone attacks and 750 shellings, with 3 civilians killed and 11 injured. The Russian Defence Ministry attributes 420 violations to Ukraine. These counts are not independently verified. US European Command reports no long-range strikes, but periods of activity along the front line.",
          "src": "Ukrinform, d'après l'état-major (en ukrainien)",
          "src_en": "Ukrinform, citing the General Staff (in Ukrainian)",
          "rel": "press",
          "url": "https://ukrinform.ua/rubric-ato/4200805-rosia-majze-cotiri-tisaci-raziv-porusila-novoricne-peremira-genstab.html",
          "srcs": [
            {
              "src": "Ukrinform, d'après l'état-major (en ukrainien)",
              "src_en": "Ukrinform, citing the General Staff (in Ukrainian)",
              "rel": "press",
              "url": "https://ukrinform.ua/rubric-ato/4200805-rosia-majze-cotiri-tisaci-raziv-porusila-novoricne-peremira-genstab.html"
            },
            {
              "src": "Rossiïskaïa Gazeta, d'après le ministère russe de la Défense (en russe)",
              "src_en": "Rossiyskaya Gazeta, citing the Russian Defence Ministry (in Russian)",
              "rel": "claim",
              "url": "https://rg.ru/2026/12/31/minoborony-rossii-opublikovalo-zaiavlenie-o-nachale-peremiriia-v-zone-svo.html"
            },
            {
              "src": "UA.News, d'après le commandement américain en Europe",
              "src_en": "UA.News, citing US European Command",
              "rel": "press",
              "url": "https://ua.news/en/war-vs-rf/ssha-zafiksuvali-aktivnist-na-fronti-pid-chas-novorichnogo-peremiria"
            }
          ]
        },
        {
          "date": "2026-12-31",
          "text": "Kharkiv : pendant la trêve, un drone russe Molniya frappe une voiture vers 13 h (heure locale) dans le district Nemychlianskyï. Un enfant est tué, son père et un autre enfant sont blessés, selon le maire, Ihor Terekhov. Un second drone vise le même endroit moins d'une heure plus tard.",
          "text_en": "Kharkiv: during the truce, a Russian Molniya drone hits a car at around 1 p.m. (local time) in the Nemyshlianskyi district. A child is killed, and the child's father and another child are injured, according to Mayor Ihor Terekhov. A second drone targets the same spot less than an hour later.",
          "src": "Kyiv Independent",
          "rel": "press",
          "url": "https://kyivindependent.com/child-killed-2-other-people-injured-in-kharkiv-as-russia-violates-new-years-ceasefire/",
          "srcs": [
            {
              "src": "Kyiv Independent",
              "rel": "press",
              "url": "https://kyivindependent.com/child-killed-2-other-people-injured-in-kharkiv-as-russia-violates-new-years-ceasefire/"
            },
            {
              "src": "Gwara Media",
              "rel": "press",
              "url": "https://gwaramedia.com/en/breaking-russia-violates-new-year-ceasefire-killing-child-in-kharkiv/"
            }
          ],
          "ll": [
            36.23,
            49.99
          ],
          "lieu": "Kharkiv",
          "lieu_en": "Kharkiv"
        },
        {
          "date": "2026-12-31",
          "text": "Région de Koursk (Russie) : le bilan de l'attaque du 30 décembre à Lgov, attribuée à l'Ukraine, monte à 23 morts, selon le gouverneur, Alexandre Khinchteïn. Huit policiers figurent parmi les victimes, selon le ministère russe de l'Intérieur. Kyiv n'avait pas commenté le 31 décembre, selon Meduza ; bilan non vérifié de source indépendante.",
          "text_en": "Kursk region (Russia): the toll of the 30 December attack on Lgov, attributed to Ukraine, rises to 23 dead, according to Governor Alexander Khinshtein. Eight police officers are among the victims, according to the Russian Interior Ministry. Kyiv had not commented as of 31 December, according to Meduza; toll not independently verified.",
          "src": "Interfax (agence russe)",
          "src_en": "Interfax (Russian agency)",
          "rel": "claim",
          "url": "https://www.interfax.ru/russia/1139973",
          "srcs": [
            {
              "src": "Interfax (agence russe)",
              "src_en": "Interfax (Russian agency)",
              "rel": "claim",
              "url": "https://www.interfax.ru/russia/1139973"
            },
            {
              "src": "Meduza",
              "rel": "press",
              "url": "https://meduza.io/en/feature/2026/12/31/moscow-and-kyiv-begin-new-year-s-truce-a-day-after-ukrainian-strike-kills-23-in-russian-city"
            }
          ],
          "ll": [
            35.27,
            51.66
          ],
          "lieu": "Lgov (Russie)",
          "lieu_en": "Lgov (Russia)"
        },
        {
          "date": "2026-12-31",
          "text": "Dans ses vœux, Volodymyr Zelensky affirme que l'Ukraine a repris 1 200 km² et près de 60 localités en 2026, et que 3 738 personnes sont rentrées de captivité dans l'année. Il annonce l'arrivée d'avions Gripen en février et des négociations avec Washington sur 100 F-16 neufs. Il dit vouloir lancer en 2027 le programme antibalistique Freyja.",
          "text_en": "In his New Year address, Volodymyr Zelensky says Ukraine retook 1,200 km² and almost 60 settlements in 2026, and that 3,738 people returned from captivity during the year. He announces the arrival of Gripen aircraft in February and negotiations with Washington on 100 new F-16s. He says he wants to launch the Freyja anti-ballistic programme in 2027.",
          "src": "Présidence ukrainienne",
          "src_en": "Ukrainian Presidency",
          "rel": "off",
          "url": "https://www.president.gov.ua/en/news/novorichne-privitannya-prezidenta-ukrayini-volodimira-zelens-108061",
          "srcs": [
            {
              "src": "Présidence ukrainienne",
              "src_en": "Ukrainian Presidency",
              "rel": "off",
              "url": "https://www.president.gov.ua/en/news/novorichne-privitannya-prezidenta-ukrayini-volodimira-zelens-108061"
            },
            {
              "src": "Kyiv Independent",
              "rel": "press",
              "url": "https://kyivindependent.com/ukraine-brought-home-3-738-people-from-russian-captivity-in-2026-zelensky-says-in-new-years-address/"
            }
          ],
          "ll": [
            30.52,
            50.45
          ],
          "lieu": "Kyiv",
          "lieu_en": "Kyiv"
        },
        {
          "date": "2026-12-31",
          "text": "Dans ses vœux, Vladimir Poutine qualifie de héros les militaires engagés en Ukraine et leur assure que la Russie vaincra.",
          "text_en": "In his New Year address, Vladimir Putin calls the servicemen fighting in Ukraine heroes and assures them that Russia will win.",
          "src": "Meduza",
          "rel": "press",
          "url": "https://meduza.io/en/news/2026/12/31/putin-tells-russian-troops-together-we-will-win-in-new-year-s-address",
          "srcs": [
            {
              "src": "Meduza",
              "rel": "press",
              "url": "https://meduza.io/en/news/2026/12/31/putin-tells-russian-troops-together-we-will-win-in-new-year-s-address"
            },
            {
              "src": "AFP (Arab News)",
              "rel": "press",
              "url": "https://www.arabnews.com/world/russia-ukraine-new-year-truce-appears-to-hold-3018462"
            }
          ],
          "ll": [
            37.62,
            55.75
          ],
          "lieu": "Moscou",
          "lieu_en": "Moscow"
        },
        {
          "date": "2026-12-31",
          "text": "Dans ses vœux, Emmanuel Macron appelle à poursuivre le soutien militaire et financier européen à l'Ukraine. Il juge la trêve fragile et souhaite qu'elle devienne un armistice.",
          "text_en": "In his New Year address, Emmanuel Macron calls for continued European military and financial support for Ukraine. He describes the truce as fragile and hopes it will become an armistice.",
          "src": "Madar (d'après RFI)",
          "src_en": "Madar (citing RFI, in French)",
          "rel": "press",
          "url": "https://fr.madar.mr/actualites/international/france-macron-last-new-year-address-history-will-judge-ukraine-truce-social-media-ban-under-15-presidential-election-20270101",
          "srcs": [
            {
              "src": "Madar (d'après RFI)",
              "src_en": "Madar (citing RFI, in French)",
              "rel": "press",
              "url": "https://fr.madar.mr/actualites/international/france-macron-last-new-year-address-history-will-judge-ukraine-truce-social-media-ban-under-15-presidential-election-20270101"
            },
            {
              "src": "ANI (The Reader)",
              "rel": "press",
              "url": "https://thereader.ai/news/world/emmanuel-macron-calls-for-continued-european-military-financial-support-to-ukraine-in-new-year-address-6b371f6dc9431ca119adbc2e"
            }
          ],
          "ll": [
            2.35,
            48.86
          ],
          "lieu": "Paris",
          "lieu_en": "Paris"
        },
        {
          "date": "2026-12-31",
          "text": "Échange de prisonniers, second jour : 350 militaires ukrainiens rentrent de captivité, annonce Volodymyr Zelensky. Deux avions les avaient conduits au matin à Gomel, au Bélarus. Le ministère russe de la Défense annonce le retour de 350 militaires russes, soit 700 de chaque côté en deux jours.",
          "text_en": "Prisoner exchange, second day: 350 Ukrainian servicemen return from captivity, Volodymyr Zelensky announces. Two planes had taken them to Gomel, Belarus, in the morning. The Russian Defence Ministry announces the return of 350 Russian servicemen, making 700 from each side over two days.",
          "src": "LIGA.net (en ukrainien)",
          "src_en": "LIGA.net (in Ukrainian)",
          "rel": "press",
          "url": "https://news.liga.net/ua/war/news/chetvertyi-etap-velykoho-obminu-z-polonu-povernulysia-shche-350-zakhysnykiv",
          "srcs": [
            {
              "src": "LIGA.net (en ukrainien)",
              "src_en": "LIGA.net (in Ukrainian)",
              "rel": "press",
              "url": "https://news.liga.net/ua/war/news/chetvertyi-etap-velykoho-obminu-z-polonu-povernulysia-shche-350-zakhysnykiv"
            },
            {
              "src": "BelTA (agence d'État bélarusse, en russe)",
              "src_en": "BelTA (Belarusian state agency, in Russian)",
              "rel": "press",
              "url": "https://belta.by/politics/view/ukrainskih-voennoplennyh-na-dvuh-il-76-dostavili-v-gomelskij-aeroport-dlja-dalnejshego-obmena-817924-2026/"
            },
            {
              "src": "24 Kanal (en ukrainien)",
              "src_en": "24 Kanal (in Ukrainian)",
              "rel": "press",
              "url": "https://24tv.ua/do-gomelya-pribuv-litak-dlya-drugogo-dnya-velikogo-obminu-polonenimi_n3236355"
            },
            {
              "src": "Interfax (agence russe)",
              "src_en": "Interfax (Russian agency)",
              "rel": "press",
              "url": "https://www.interfax.ru/russia/1139953"
            }
          ],
          "ll": [
            30.98,
            52.43
          ],
          "lieu": "Gomel (Bélarus)",
          "lieu_en": "Gomel (Belarus)"
        },
        {
          "date": "2026-12-31",
          "text": "Trêve du Nouvel An : l'émissaire américain Jared Kushner écrit sur X, vers 1 h 15 (heure de Bruxelles), que la trêve est en vigueur et que l'objectif est de rendre cette paix permanente.",
          "text_en": "New Year truce: US envoy Jared Kushner writes on X, at around 01:15 (Brussels time), that the truce is in force and that the goal is to make this peace permanent.",
          "src": "UNN (en anglais)",
          "src_en": "UNN",
          "rel": "press",
          "url": "https://unn.ua/en/news/our-goal-is-to-make-this-peace-permanent-the-us-is-monitoring-the-new-years-ceasefire-between-ukraine-and-the-russian-federation",
          "srcs": [
            {
              "src": "UNN (en anglais)",
              "src_en": "UNN",
              "rel": "press",
              "url": "https://unn.ua/en/news/our-goal-is-to-make-this-peace-permanent-the-us-is-monitoring-the-new-years-ceasefire-between-ukraine-and-the-russian-federation"
            },
            {
              "src": "Interfax (agence russe)",
              "src_en": "Interfax (Russian agency)",
              "rel": "press",
              "url": "https://www.interfax.ru/world/1139905"
            }
          ]
        },
        {
          "date": "2026-12-31",
          "text": "Allemagne : dans son allocution du Nouvel An, dont le texte est diffusé à l'avance, le chancelier Friedrich Merz réaffirme le soutien de son pays à l'Ukraine face à l'agression russe. Il estime que ce soutien sert aussi la sécurité de l'Allemagne et de l'Europe. L'allocution est diffusée le 31 décembre au soir.",
          "text_en": "Germany: in his New Year address, whose text was released in advance, Chancellor Friedrich Merz reaffirms his country's support for Ukraine against Russian aggression. He says this support also serves the security of Germany and Europe. The address is broadcast on the evening of 31 December.",
          "src": "ZDF (en allemand)",
          "src_en": "ZDF (in German)",
          "rel": "press",
          "url": "https://zdfheute.de/politik/deutschland/friedrich-merz-bundeskanzler-neujahrsansprache-fuer-2027-100.html",
          "srcs": [
            {
              "src": "ZDF (en allemand)",
              "src_en": "ZDF (in German)",
              "rel": "press",
              "url": "https://zdfheute.de/politik/deutschland/friedrich-merz-bundeskanzler-neujahrsansprache-fuer-2027-100.html"
            },
            {
              "src": "t-online (dpa, en allemand)",
              "src_en": "t-online (dpa, in German)",
              "rel": "press",
              "url": "https://www.t-online.de/nachrichten/deutschland/innenpolitik/id_101598066/merz-in-neujahrsansprache-keine-spaltung-zulassen-.html"
            }
          ]
        },
        {
          "date": "2026-12-31",
          "text": "Ukraine : l'alimentation électrique s'améliore après l'attaque de la veille. Les coupures d'urgence sont levées à Kyiv, à Kharkiv et dans leurs régions, où s'appliquent de nouveau des coupures programmées, selon les distributeurs DTEK et Kharkivoblenergo. À Dnipro, des coupures de stabilisation sont maintenues. Le réseau reste dans une situation difficile.",
          "text_en": "Ukraine: power supply improves after the previous day's attack. Emergency cuts are lifted in Kyiv, Kharkiv and their regions, where scheduled cuts apply again, according to the distributors DTEK and Kharkivoblenergo. In Dnipro, stabilisation cuts remain in place. The grid is still in a difficult situation.",
          "src": "Slovo i Dilo (en ukrainien)",
          "src_en": "Slovo i Dilo (in Ukrainian)",
          "rel": "press",
          "url": "https://www.slovoidilo.ua/2026/12/31/novyna/suspilstvo/kyyevi-ta-shhe-dvox-oblasnyx-centrax-skasuvaly-avarijni-vidklyuchennya-svitla-yaka-sytuacziya-rehionax"
        },
        {
          "date": "2026-12-31",
          "text": "Russie : le gouverneur de la région de Rostov, Iouri Sloussar, affirme que des drones ont été détruits dans la nuit à Kamensk-Chakhtinski et dans le district de Neklinovski. L'heure n'est pas précisée : on ignore si c'était avant ou après le début de la trêve. Affirmation non vérifiée de source indépendante.",
          "text_en": "Russia: the governor of the Rostov region, Yury Slyusar, says drones were destroyed overnight in Kamensk-Shakhtinsky and in the Neklinovsky district. No time is given: it is not known whether this was before or after the truce began. Claim not independently verified.",
          "src": "Interfax (agence russe)",
          "src_en": "Interfax (Russian agency)",
          "rel": "claim",
          "url": "https://www.interfax.ru/russia/1139910"
        },
        {
          "date": "2026-12-30",
          "text": "Trêve du Nouvel An : elle entre en vigueur à 22 h 01 (heure de Bruxelles), pour 48 heures. C'est la deuxième des trois trêves négociées par les États-Unis. L'état-major ukrainien annonce qu'il la respecte sur tout le territoire et en mer Noire, et que Kyiv répondra à toute violation. Pendant la trêve de Noël, il avait compté 7 383 violations russes ; Moscou accusait aussi Kyiv de l'avoir enfreinte.",
          "text_en": "New Year truce: it takes effect at 22:01 (Brussels time) for 48 hours. It is the second of three truces brokered by the United States. The Ukrainian General Staff says it is observing it across the whole territory and in the Black Sea, and that Kyiv will respond to any violation. During the Christmas truce it had counted 7,383 Russian violations; Moscow also accused Kyiv of breaching it.",
          "src": "Meduza",
          "rel": "press",
          "url": "https://meduza.io/en/news/2026/12/31/new-year-s-ceasefire-between-russia-and-ukraine-takes-effect",
          "srcs": [
            {
              "src": "Meduza",
              "rel": "press",
              "url": "https://meduza.io/en/news/2026/12/31/new-year-s-ceasefire-between-russia-and-ukraine-takes-effect"
            },
            {
              "src": "LIGA.net (en ukrainien)",
              "src_en": "LIGA.net (in Ukrainian)",
              "rel": "press",
              "url": "https://news.liga.net/ua/war/news/startuvalo-novorichne-peremyria-mizh-ukrainoiu-ta-rosiieiu"
            }
          ]
        },
        {
          "date": "2026-12-30",
          "text": "Vladimir Poutine et Donald Trump s'entretiennent par téléphone pendant 40 minutes, à l'initiative de Moscou. Selon le conseiller du Kremlin Iouri Ouchakov, de nouveaux pourparlers entre Russes et Ukrainiens, sous l'égide des États-Unis, pourraient se tenir à Abou Dhabi dès janvier. Vladimir Poutine dit vouloir un règlement global plutôt qu'un cessez-le-feu de courte durée. Aucune date n'est fixée.",
          "text_en": "Vladimir Putin and Donald Trump speak by phone for 40 minutes, at Moscow's initiative. According to Kremlin aide Yuri Ushakov, new US-brokered talks between Russians and Ukrainians could be held in Abu Dhabi as early as January. Vladimir Putin says he wants a comprehensive settlement rather than a short-term ceasefire. No date has been set.",
          "src": "Al-Monitor (Reuters)",
          "rel": "press",
          "url": "https://www.al-monitor.com/originals/2026/12/us-working-new-round-russia-ukraine-peace-talks-january-kremlin-says",
          "srcs": [
            {
              "src": "Al-Monitor (Reuters)",
              "rel": "press",
              "url": "https://www.al-monitor.com/originals/2026/12/us-working-new-round-russia-ukraine-peace-talks-january-kremlin-says"
            },
            {
              "src": "The Moscow Times",
              "rel": "press",
              "url": "https://www.themoscowtimes.com/2026/12/30/trump-and-putin-discuss-ukraine-war-attack-on-cuba-in-latest-phone-call-a812644"
            }
          ]
        },
        {
          "date": "2026-12-30",
          "text": "Échange de prisonniers : la Russie et l'Ukraine remettent chacune 350 militaires au poste frontière de Novaïa Gouta, entre le Bélarus et l'Ukraine. Le second volet, de même ampleur, est prévu le 31 décembre. Une étape supplémentaire, d'environ 500 prisonniers de chaque côté, est annoncée autour du 7 janvier par Davyd Arakhamia, chef du groupe parlementaire présidentiel ukrainien.",
          "text_en": "Prisoner exchange: Russia and Ukraine each hand over 350 servicemen at the Novaya Guta crossing on the Belarus-Ukraine border. The second part, of the same size, is due on 31 December. An additional stage, of around 500 prisoners from each side, is announced for around 7 January by Davyd Arakhamia, leader of Ukraine's presidential parliamentary group.",
          "src": "Meduza",
          "rel": "press",
          "url": "https://meduza.io/en/news/2026/12/30/russia-and-ukraine-swap-350-prisoners-each-at-the-belarusian-border-continuing-the-war-s-largest-exchange",
          "srcs": [
            {
              "src": "Meduza",
              "rel": "press",
              "url": "https://meduza.io/en/news/2026/12/30/russia-and-ukraine-swap-350-prisoners-each-at-the-belarusian-border-continuing-the-war-s-largest-exchange"
            },
            {
              "src": "Suspilne (en ukrainien)",
              "src_en": "Suspilne (in Ukrainian)",
              "rel": "press",
              "url": "https://suspilne.media/1471803-ukraina-ta-rf-domovilis-pro-dodatkovij-etap-obminu-na-pocatku-sicna/"
            }
          ]
        },
        {
          "date": "2026-12-30",
          "text": "Région de Koursk (Russie) : une attaque attribuée à l'Ukraine fait 18 morts, dont une enfant de 4 ans, et 40 blessés à Lgov, selon le gouverneur, Alexandre Khinchteïn. Un magasin d'alimentation et des locaux de la police sont touchés, et plusieurs policiers figurent parmi les morts. Kyiv n'avait pas commenté le 30 au soir. Le Kyiv Independent indique ne pas pouvoir vérifier ces affirmations.",
          "text_en": "Kursk region (Russia): an attack attributed to Ukraine kills 18 people, including a 4-year-old girl, and injures 40 in Lgov, according to the governor, Alexander Khinshtein. A grocery store and police premises are hit, and several police officers are among the dead. Kyiv had not commented by the evening of the 30th. The Kyiv Independent says it cannot verify these claims.",
          "src": "Kyiv Independent",
          "rel": "claim",
          "url": "https://kyivindependent.com/russian-governor-claims-ukrainian-attack-on-kursk-oblast-killed-18-injured-40/",
          "srcs": [
            {
              "src": "Kyiv Independent",
              "rel": "claim",
              "url": "https://kyivindependent.com/russian-governor-claims-ukrainian-attack-on-kursk-oblast-killed-18-injured-40/"
            },
            {
              "src": "Interfax (agence russe)",
              "src_en": "Interfax (Russian agency)",
              "rel": "claim",
              "url": "https://www.interfax.ru/russia/1139879"
            }
          ],
          "ll": [
            35.26,
            51.66
          ],
          "lieu": "Lgov (Russie)",
          "lieu_en": "Lgov (Russia)"
        },
        {
          "date": "2026-12-30",
          "text": "Ukraine : la Russie lance 15 missiles balistiques, 40 missiles de croisière et 350 drones d'attaque entre la veille au soir et 11 h 30 (heure de Kyiv). 2 missiles balistiques, 38 missiles de croisière et 310 drones sont abattus ou neutralisés, selon l'armée de l'air. Le réseau électrique est visé : des coupures touchent 12 régions et les centrales nucléaires doivent réduire leur production, selon le ministère de l'Énergie.",
          "text_en": "Ukraine: Russia launches 15 ballistic missiles, 40 cruise missiles and 350 attack drones between the previous evening and 11:30 (Kyiv time). 2 ballistic missiles, 38 cruise missiles and 310 drones are shot down or neutralised, according to the Air Force. The power grid is targeted: outages affect 12 regions and nuclear power plants have to reduce output, according to the Energy Ministry.",
          "src": "LB.ua, d'après l'armée de l'air (en ukrainien)",
          "src_en": "LB.ua, citing the Air Force (in Ukrainian)",
          "rel": "press",
          "url": "https://lb.ua/society/2026/12/30/792012_vechora_vivtorka_ppo_zbila_dvi.html",
          "srcs": [
            {
              "src": "LB.ua, d'après l'armée de l'air (en ukrainien)",
              "src_en": "LB.ua, citing the Air Force (in Ukrainian)",
              "rel": "press",
              "url": "https://lb.ua/society/2026/12/30/792012_vechora_vivtorka_ppo_zbila_dvi.html"
            },
            {
              "src": "Radio Svoboda (en ukrainien)",
              "src_en": "Radio Svoboda (in Ukrainian)",
              "rel": "press",
              "url": "https://www.radiosvoboda.org/a/news-povitriani-syly-ataka-rf/33930675.html"
            },
            {
              "src": "Censor.net, d'après le ministère de l'Énergie",
              "src_en": "Censor.net, citing the Energy Ministry",
              "rel": "press",
              "url": "https://censor.net/en/news/4041321/russia-launched-massive-attack-on-energy-sector-overnight-and-this-morning-situation-is-most"
            }
          ]
        },
        {
          "date": "2026-12-30",
          "text": "Kryvyï Rih : la ville est entièrement privée d'électricité après les frappes de la nuit et 223 mineurs restent bloqués sous terre. Tous sont remontés à la surface dans la journée, annonce le chef de l'administration militaire de la ville, Oleksandr Vilkoul.",
          "text_en": "Kryvyi Rih: the city loses all power after the overnight strikes and 223 miners are trapped underground. All are brought back to the surface during the day, the head of the city's military administration, Oleksandr Vilkul, announces.",
          "src": "Gazeta.ua (en ukrainien)",
          "src_en": "Gazeta.ua (in Ukrainian)",
          "rel": "press",
          "url": "https://gazeta.ua/articles/np/_usi-223-shahtari-na-poverhni-u-krivomu-rozi-zavershili-ryatuvalnu-operaciyu-pislya-blekautu/1265319",
          "srcs": [
            {
              "src": "Gazeta.ua (en ukrainien)",
              "src_en": "Gazeta.ua (in Ukrainian)",
              "rel": "press",
              "url": "https://gazeta.ua/articles/np/_usi-223-shahtari-na-poverhni-u-krivomu-rozi-zavershili-ryatuvalnu-operaciyu-pislya-blekautu/1265319"
            },
            {
              "src": "Al Jazeera",
              "rel": "press",
              "url": "https://www.aljazeera.com/news/2026/12/30/russian-attacks-on-ukraine-kill-at-least-one-trap-miners-underground"
            }
          ],
          "ll": [
            33.39,
            47.91
          ],
          "lieu": "Kryvyï Rih",
          "lieu_en": "Kryvyi Rih"
        },
        {
          "date": "2026-12-30",
          "text": "Région de Kherson : un homme de 67 ans est tué par un drone à Doudtchany vers 16 h 45. Vers 20 h 20, un drone frappe un appartement du centre de Kherson : une fillette de 12 jours est blessée très grièvement et deux femmes, dont sa mère, sont hospitalisées, selon le chef de l'administration militaire régionale, Oleksandr Prokoudine. Heures de Kyiv, avant la trêve.",
          "text_en": "Kherson region: a 67-year-old man is killed by a drone in Dudchany at around 16:45. At around 20:20, a drone strikes a flat in central Kherson: a 12-day-old girl is critically injured and two women, including her mother, are taken to hospital, according to the head of the regional military administration, Oleksandr Prokudin. Kyiv times, before the truce.",
          "src": "NV (en ukrainien)",
          "src_en": "NV (in Ukrainian)",
          "rel": "press",
          "url": "https://nv.ua/ukr/ukraine/events/ataka-rf-na-hersonshchinu-u-seli-dudchani-vnaslidok-udaru-drona-zaginuv-cholovik-shche-odin-poraneniy-50672209.html",
          "srcs": [
            {
              "src": "NV (en ukrainien)",
              "src_en": "NV (in Ukrainian)",
              "rel": "press",
              "url": "https://nv.ua/ukr/ukraine/events/ataka-rf-na-hersonshchinu-u-seli-dudchani-vnaslidok-udaru-drona-zaginuv-cholovik-shche-odin-poraneniy-50672209.html"
            },
            {
              "src": "Censor.net (en ukrainien)",
              "src_en": "Censor.net (in Ukrainian)",
              "rel": "press",
              "url": "https://censor.net/ua/news/4041488/rosiiskyi-dron-vluchyv-u-kvartyru-v-khersoni-poraneno-12-denne-nemovlia-ta-dvokh-doroslykh"
            }
          ],
          "ll": [
            32.62,
            46.64
          ],
          "lieu": "Kherson",
          "lieu_en": "Kherson"
        },
        {
          "date": "2026-12-30",
          "text": "Kyiv : la Russie frappe la capitale avec des missiles balistiques dans la nuit, quelques heures avant la trêve du Nouvel An. Quatre personnes sont blessées, dont une adolescente de 14 ans, selon le maire, Vitali Klitschko. Un établissement social est touché dans le district Dniprovskyi et des débris tombent sur des garages dans celui de Darnytskyi. Bilan provisoire.",
          "text_en": "Kyiv: Russia strikes the capital with ballistic missiles overnight, hours before the New Year truce. Four people are injured, including a 14-year-old girl, according to Mayor Vitali Klitschko. A social services facility is hit in the Dniprovskyi district and debris falls on garages in the Darnytskyi district. Provisional toll.",
          "src": "UNN (en ukrainien)",
          "src_en": "UNN (in Ukrainian)",
          "rel": "press",
          "url": "https://unn.ua/news/vnaslidok-nichnykh-udariv-po-kyievu-poraneno-4-liudyny-sered-nykh-14-richna-divchyna",
          "srcs": [
            {
              "src": "UNN (en ukrainien)",
              "src_en": "UNN (in Ukrainian)",
              "rel": "press",
              "url": "https://unn.ua/news/vnaslidok-nichnykh-udariv-po-kyievu-poraneno-4-liudyny-sered-nykh-14-richna-divchyna"
            },
            {
              "src": "Censor.net (en ukrainien)",
              "src_en": "Censor.net (in Ukrainian)",
              "rel": "press",
              "url": "https://censor.net/ua/news/4041279/udar-rf-balistykoiu-po-kyievu-chetvero-postrazhdalykh-sered-nykh-dytyna"
            },
            {
              "src": "Kyiv Independent",
              "rel": "press",
              "url": "https://kyivindependent.com/russia-attacks-kyiv-with-ballistic-missiles-strikes-building/"
            }
          ],
          "ll": [
            30.52,
            50.45
          ],
          "lieu": "Kyiv",
          "lieu_en": "Kyiv"
        },
        {
          "date": "2026-12-30",
          "text": "Région de Kyiv : une personne est tuée et une autre blessée à Boryspil lors de l'attaque de la nuit, selon l'administration militaire régionale. Trois immeubles d'habitation sont endommagés et un incendie est éteint dans des entrepôts ; des dégâts sont aussi signalés dans le district de Brovary.",
          "text_en": "Kyiv region: one person is killed and another injured in Boryspil in the overnight attack, according to the regional military administration. Three residential buildings are damaged and a fire is put out at warehouses; damage is also reported in the Brovary district.",
          "src": "UNN",
          "rel": "press",
          "url": "https://unn.ua/en/news/russian-attack-on-the-kyiv-region-claims-one-life-causes-destruction-in-two-districts",
          "srcs": [
            {
              "src": "UNN",
              "rel": "press",
              "url": "https://unn.ua/en/news/russian-attack-on-the-kyiv-region-claims-one-life-causes-destruction-in-two-districts"
            },
            {
              "src": "APA",
              "rel": "press",
              "url": "https://en.apa.az/europe/one-killed-four-injured-in-russian-missile-attack-on-kyiv-and-surrounding-region-545318"
            }
          ],
          "ll": [
            30.95,
            50.35
          ],
          "lieu": "Boryspil",
          "lieu_en": "Boryspil"
        },
        {
          "date": "2026-12-30",
          "text": "Région de Dnipropetrovsk : des drones russes, dont des drones FPV, attaquent cinq districts dans la nuit. Une station-service est endommagée à Pavlohrad, un bâtiment communal brûle dans le district de Samar et un centre de loisirs est touché dans celui de Kryvyï Rih, selon le chef de l'administration militaire régionale, Oleksandr Hanja. Aucune victime n'est signalée à ce stade.",
          "text_en": "Dnipropetrovsk region: Russian drones, including FPV drones, attack five districts overnight. A petrol station is damaged in Pavlohrad, a municipal building burns in the Samar district and a leisure centre is hit in the Kryvyi Rih district, according to the head of the regional military administration, Oleksandr Hanzha. No casualties are reported at this stage.",
          "src": "Dnipro Operatyvnyi (en ukrainien)",
          "src_en": "Dnipro Operatyvnyi (in Ukrainian)",
          "rel": "press",
          "url": "https://dnepr.express/ua/post/droni-atakuvali-pyat-rajoniv-dnipropetrovshini-stalisya-pozhezhi-poshkodzheno-azs",
          "srcs": [
            {
              "src": "Dnipro Operatyvnyi (en ukrainien)",
              "src_en": "Dnipro Operatyvnyi (in Ukrainian)",
              "rel": "press",
              "url": "https://dnepr.express/ua/post/droni-atakuvali-pyat-rajoniv-dnipropetrovshini-stalisya-pozhezhi-poshkodzheno-azs"
            },
            {
              "src": "Pogliad (en ukrainien)",
              "src_en": "Pogliad (in Ukrainian)",
              "rel": "press",
              "url": "https://www.poglyad.info/2026/12/30/vnochi-vorog-atakuvav-pyat-rajoniv-oblasti-v-kamyanskomu-mynulos-bez-vorozhyh-obstriliv/"
            }
          ]
        },
        {
          "date": "2026-12-30",
          "text": "Russie : le ministère de la Défense dit avoir abattu 69 drones ukrainiens dans la nuit, au-dessus des régions de Belgorod, Briansk, Koursk, Rostov et Krasnodar, de la Crimée occupée et des mers Noire et d'Azov, contre 21 la nuit précédente ; chiffre non vérifié de source indépendante.",
          "text_en": "Russia: the Defence Ministry says it shot down 69 Ukrainian drones overnight, over the Belgorod, Bryansk, Kursk, Rostov and Krasnodar regions, occupied Crimea and the Black and Azov Seas, against 21 the previous night; figure not independently verified.",
          "src": "Kommersant (média russe)",
          "src_en": "Kommersant (Russian media)",
          "url": "https://www.kommersant.ru/doc/9226901",
          "rel": "claim"
        },
        {
          "date": "2026-12-29",
          "text": "Échange de prisonniers : Donald Trump annonce que 1 400 prisonniers, 700 de chaque côté, seront échangés en Bélarus les 30 et 31 décembre. Le négociateur russe, Vladimir Medinski, confirme 700 militaires russes. C'est la dernière étape de l'accord négocié à Abou Dhabi, qui porte sur plus de 3 400 prisonniers en décembre.",
          "text_en": "Prisoner exchange: Donald Trump announces that 1,400 prisoners, 700 from each side, will be exchanged in Belarus on 30 and 31 December. Russian negotiator Vladimir Medinsky confirms 700 Russian servicemen. It is the final stage of the deal negotiated in Abu Dhabi, covering more than 3,400 prisoners in December.",
          "src": "ABC News",
          "rel": "press",
          "url": "https://abcnews.com/Politics/trump-touts-us-brokered-russia-ukraine-prisoner-swap/story?id=139236391",
          "srcs": [
            {
              "src": "ABC News",
              "rel": "press",
              "url": "https://abcnews.com/Politics/trump-touts-us-brokered-russia-ukraine-prisoner-swap/story?id=139236391"
            },
            {
              "src": "Interfax-Ukraine",
              "rel": "press",
              "url": "https://en.interfax.com.ua/news/general/1259411.html"
            }
          ]
        },
        {
          "date": "2026-12-29",
          "text": "La Commission européenne juge profondément préoccupante la menace d'une nouvelle frappe russe massive. Son porte-parole, Christian Wigand, affirme que de nouvelles attaques renforceraient la détermination de l'UE à adopter d'autres sanctions, et dénonce l'intensification des frappes entre les trêves.",
          "text_en": "The European Commission describes the threat of a new massive Russian strike as deeply troubling. Its spokesperson, Christian Wigand, says further attacks would strengthen the EU's resolve to adopt more sanctions, and denounces the intensified strikes between the truces.",
          "src": "LB.ua",
          "rel": "press",
          "url": "https://en.lb.ua/news/2026/12/29/56774_european_commission_threatens.html",
          "srcs": [
            {
              "src": "LB.ua",
              "rel": "press",
              "url": "https://en.lb.ua/news/2026/12/29/56774_european_commission_threatens.html"
            },
            {
              "src": "Kurs (en ukrainien)",
              "src_en": "Kurs (in Ukrainian)",
              "rel": "press",
              "url": "https://kurs.com.ua/novost/1494406-es-poperediv-rosiju-pro-novi-sankciyi-cherez-posilennja-atak-na-ukrayinu"
            }
          ]
        },
        {
          "date": "2026-12-28",
          "text": "Roumanie : le gouvernement approuve une contribution de 300 millions de lei (environ 60 millions d'euros selon la presse roumaine) au mécanisme PURL de l'OTAN, qui finance l'achat d'armes américaines pour l'Ukraine. C'est sa deuxième, après 50 millions d'euros en 2025.",
          "text_en": "Romania: the government approves a contribution of 300 million lei (about €60 million according to Romanian press) to NATO's PURL mechanism, which funds purchases of US weapons for Ukraine. It is its second, after €50 million in 2025.",
          "src": "Income Magazine (en roumain), d'après le gouvernement",
          "src_en": "Income Magazine (in Romanian), citing the government",
          "rel": "press",
          "url": "https://incomemagazine.ro/guvernul-a-aprobat-contributia-voluntara-a-romaniei-la-mecanismul-prioritised-ukraine-requirement-list-de-300-milioane-de-lei/",
          "srcs": [
            {
              "src": "Income Magazine (en roumain), d'après le gouvernement",
              "src_en": "Income Magazine (in Romanian), citing the government",
              "rel": "press",
              "url": "https://incomemagazine.ro/guvernul-a-aprobat-contributia-voluntara-a-romaniei-la-mecanismul-prioritised-ukraine-requirement-list-de-300-milioane-de-lei/"
            },
            {
              "src": "Atlas News (en roumain)",
              "src_en": "Atlas News (in Romanian)",
              "rel": "press",
              "url": "https://www.atlasnews.ro/fondul-de-rezerva-guvern-ucraina-purl/"
            }
          ],
          "ll": [
            26.1,
            44.43
          ],
          "lieu": "Bucarest",
          "lieu_en": "Bucharest"
        },
        {
          "date": "2026-12-29",
          "text": "Italie : le Conseil des ministres approuve un décret-loi qui prolonge jusqu'au 31 décembre 2027 le cadre légal de l'aide militaire à l'Ukraine, sans préciser les types ni les quantités de matériel. Le Parlement doit le convertir en loi dans les 60 jours. Matteo Salvini (Lega) affirme que le gouvernement s'est engagé à n'envoyer aucune nouvelle arme d'ici la fin de la législature ; selon Il Post, on ignore si cet engagement a été mis par écrit.",
          "text_en": "Italy: the cabinet approves a decree-law extending the legal framework for military aid to Ukraine until 31 December 2027, without specifying types or quantities of equipment. Parliament must convert it into law within 60 days. Matteo Salvini (Lega) says the government has committed to sending no new weapons before the end of the legislature; according to Il Post, it is not known whether this commitment was put in writing.",
          "src": "Fanpage (en italien)",
          "src_en": "Fanpage (in Italian)",
          "url": "https://www.fanpage.it/politica/decreto-ucraina-via-libera-del-cdm-al-provvedimento-per-gli-aiuti-a-kiev-cosa-prevede-il-testo/",
          "rel": "press",
          "srcs": [
            {
              "src": "Fanpage (en italien)",
              "src_en": "Fanpage (in Italian)",
              "rel": "press",
              "url": "https://www.fanpage.it/politica/decreto-ucraina-via-libera-del-cdm-al-provvedimento-per-gli-aiuti-a-kiev-cosa-prevede-il-testo/"
            },
            {
              "src": "Il Post (en italien)",
              "src_en": "Il Post (in Italian)",
              "rel": "press",
              "url": "https://www.ilpost.it/2026/12/29/decreto-ucraina-compromesso-elezioni"
            }
          ]
        },
        {
          "date": "2026-12-29",
          "text": "Ukraine : la Russie lance 169 drones d'attaque dans la nuit (depuis la veille au soir), dont 129 Shahed à réaction ; 130 sont abattus ou neutralisés à 7 h 30 (heure de Kyiv), selon l'armée de l'air ukrainienne. Des impacts sont enregistrés sur 23 sites et des débris tombent sur 14 autres. L'attaque se poursuivait à cette heure ; bilan provisoire.",
          "text_en": "Ukraine: Russia launches 169 attack drones overnight (since the previous evening), including 129 jet-powered Shaheds; 130 are shot down or neutralised by 7:30 (Kyiv time), according to the Ukrainian Air Force. Impacts are recorded at 23 sites and debris falls at 14 others. The attack was still under way at that time; provisional figures.",
          "src": "ArmyInform (en ukrainien)",
          "src_en": "ArmyInform (in Ukrainian)",
          "url": "https://armyinform.com.ua/2026/12/29/syly-oborony-perehopyly-vnochi-130-vorozhyh-bpla/",
          "rel": "off"
        },
        {
          "date": "2026-12-29",
          "text": "Région de Kirovohrad : des drones russes frappent dans la nuit un site d'infrastructure et des habitations ; un incendie est éteint. Un homme est blessé dans la commune de Znamianka, annonce le gouverneur, Andriï Raïkovytch.",
          "text_en": "Kirovohrad region: Russian drones strike an infrastructure site and homes overnight; a fire is put out. One man is injured in the Znamianka community, Governor Andriy Raikovych announces.",
          "src": "LB.ua (en ukrainien)",
          "src_en": "LB.ua (in Ukrainian)",
          "url": "https://lb.ua/society/2026/12/29/791710_rosiyski_viyska_atakuvali.html",
          "rel": "press"
        },
        {
          "date": "2026-12-29",
          "text": "Région de Dnipropetrovsk : des drones et une bombe guidée russes frappent dans la nuit les districts de Synelnykove et de Pavlohrad. Des maisons sont endommagées ou détruites par le feu, selon l'administration militaire régionale ; aucune victime n'est signalée.",
          "text_en": "Dnipropetrovsk region: Russian drones and a guided bomb strike the Synelnykove and Pavlohrad districts overnight. Houses are damaged or destroyed by fire, according to the regional military administration; no casualties are reported.",
          "src": "LB.ua (en ukrainien)",
          "src_en": "LB.ua (in Ukrainian)",
          "url": "https://lb.ua/society/2026/12/29/791712_rf_atakuvala_dva_rayon.html",
          "rel": "press"
        },
        {
          "date": "2026-12-29",
          "text": "Russie : dans un entretien à l'agence Interfax, le ministre des Affaires étrangères, Sergueï Lavrov, affirme que l'exigence d'un retour de l'OTAN à sa configuration de 1997, formulée par Moscou en 2021, reste d'actualité. Il veut en faire un sujet de négociation sur la sécurité en Europe, si des discussions avec l'Occident s'ouvrent.",
          "text_en": "Russia: in an interview with the Interfax news agency, Foreign Minister Sergey Lavrov says the demand that NATO return to its 1997 configuration, put forward by Moscow in 2021, remains relevant. He wants it to be a subject of negotiation on security in Europe, if talks with the West begin.",
          "src": "Interfax (agence russe)",
          "src_en": "Interfax (Russian agency)",
          "url": "https://www.interfax.ru/russia/1139512",
          "rel": "press"
        },
        {
          "date": "2026-12-29",
          "text": "Russie : le ministère de la Défense dit avoir abattu 21 drones ukrainiens dans la nuit, au-dessus de la région de Briansk et de la Crimée occupée, contre 198 la nuit précédente ; chiffre non vérifié de source indépendante.",
          "text_en": "Russia: the Defence Ministry says it shot down 21 Ukrainian drones overnight, over the Bryansk region and occupied Crimea, against 198 the previous night; figure not independently verified.",
          "src": "Kommersant (média russe)",
          "src_en": "Kommersant (Russian media)",
          "url": "https://www.kommersant.ru/doc/9226092",
          "rel": "claim"
        },
        {
          "date": "2026-12-28",
          "text": "Chostka (région de Soumy) : un drone russe frappe l'entrée d'un abri et tue trois personnes, une femme de 52 ans et deux hommes de 34 et 48 ans ; plusieurs personnes sont blessées, annonce le gouverneur, Oleh Hryhorov. Bilan provisoire, les recherches étaient encore en cours dans la soirée.",
          "text_en": "Shostka (Sumy region): a Russian drone strikes the entrance to a shelter and kills three people, a 52-year-old woman and two men aged 34 and 48; several people are injured, Governor Oleh Hryhorov announces. Provisional toll, as the search was still under way in the evening.",
          "src": "Kyiv Independent",
          "url": "https://kyivindependent.com/3-killed-after-russian-drone-strikes-entrance-to-shelter-in-shostka-officials-say/",
          "rel": "press",
          "srcs": [
            {
              "src": "Kyiv Independent",
              "rel": "press",
              "url": "https://kyivindependent.com/3-killed-after-russian-drone-strikes-entrance-to-shelter-in-shostka-officials-say/"
            },
            {
              "src": "Interfax-Ukraine (en ukrainien)",
              "src_en": "Interfax-Ukraine (in Ukrainian)",
              "rel": "press",
              "url": "https://interfax.com.ua/news/general/1258937.html"
            }
          ],
          "ll": [
            33.47,
            51.86
          ],
          "lieu": "Chostka (Ukraine)",
          "lieu_en": "Shostka (Ukraine)"
        },
        {
          "date": "2026-12-28",
          "text": "Barvinkove (région de Kharkiv) : une attaque russe tue quatre personnes, trois hommes et une femme, dans deux voitures civiles vers 10 h 30 (heure locale), annonce le parquet régional. Il s'agirait de drones à réaction, selon les premiers éléments. Des maisons et un immeuble sont endommagés.",
          "text_en": "Barvinkove (Kharkiv region): a Russian attack kills four people, three men and a woman, in two civilian cars at about 10:30 a.m. (local time), the regional prosecutor's office announces. Jet-powered drones were used, according to preliminary findings. Houses and an apartment building are damaged.",
          "src": "5 Kanal (en ukrainien)",
          "src_en": "5 Kanal (in Ukrainian)",
          "url": "https://www.5.ua/regiony/rosiiski-okupanty-udaryly-po-barvinkovomu-na-kharkivshchyni-zahynuly-chetvero-liudei-388347.html",
          "rel": "press",
          "srcs": [
            {
              "src": "5 Kanal (en ukrainien)",
              "src_en": "5 Kanal (in Ukrainian)",
              "rel": "press",
              "url": "https://www.5.ua/regiony/rosiiski-okupanty-udaryly-po-barvinkovomu-na-kharkivshchyni-zahynuly-chetvero-liudei-388347.html"
            },
            {
              "src": "Infocity Kharkiv (en ukrainien)",
              "src_en": "Infocity Kharkiv (in Ukrainian)",
              "rel": "press",
              "url": "https://infocity.kharkiv.ua/proisshestvija/rosijski-bezpilotnyky-atakuvaly-kharkivshchynu-zahynuly-chetvero-liudej-foto/"
            }
          ],
          "ll": [
            37.02,
            48.91
          ],
          "lieu": "Barvinkove (Ukraine)",
          "lieu_en": "Barvinkove (Ukraine)"
        },
        {
          "date": "2026-12-28",
          "text": "Échange de prisonniers : 700 Ukrainiens doivent rentrer de captivité le 30 décembre, annonce le négociateur ukrainien David Arakhamia, selon qui les listes sont établies avec Moscou. La Russie avait annoncé un échange de 700 contre 700 avant le Nouvel An ; la date du 30 repose sur cette seule déclaration.",
          "text_en": "Prisoner exchange: 700 Ukrainians are due to return from captivity on 30 December, Ukrainian negotiator David Arakhamia announces, saying the lists have been agreed with Moscow. Russia had announced a 700-for-700 exchange before the New Year; the 30 December date rests on this statement alone.",
          "src": "Censor.net",
          "url": "https://censor.net/en/news/4040990/prisoner-exchange-will-take-place-on-30-december-700-defenders-will-be-returned-servant-of-people",
          "rel": "claim",
          "srcs": [
            {
              "src": "Censor.net",
              "rel": "press",
              "url": "https://censor.net/en/news/4040990/prisoner-exchange-will-take-place-on-30-december-700-defenders-will-be-returned-servant-of-people"
            },
            {
              "src": "Kyiv Independent",
              "rel": "press",
              "url": "https://kyivindependent.com/ukraine-war-latest-putin-confesses-to-missile-incursion-in-call-with-finnish-president/"
            }
          ]
        },
        {
          "date": "2026-12-28",
          "text": "L'état-major ukrainien confirme la frappe de la nuit sur l'usine aéronautique de Smolensk, qui fabrique selon lui des missiles Kh-59 et des composants de Kh-101. Il fait état d'explosions et d'un incendie ; l'étendue des dégâts reste à évaluer. Côté russe, le gouverneur ne confirme que des dégâts sur un « site industriel », sans le nommer.",
          "text_en": "Ukraine's General Staff confirms the overnight strike on the Smolensk aviation plant, which it says makes Kh-59 missiles and components for the Kh-101. It reports explosions and a fire; the extent of the damage is still being assessed. On the Russian side, the governor confirms only damage to an \"industrial facility\", without naming it.",
          "src": "Voice of America (en russe)",
          "src_en": "Voice of America (in Russian)",
          "url": "https://www.golosameriki.com/a/ukraine-strikes-on-russia/8241004.html",
          "rel": "press",
          "srcs": [
            {
              "src": "Voice of America (en russe)",
              "src_en": "Voice of America (in Russian)",
              "rel": "press",
              "url": "https://www.golosameriki.com/a/ukraine-strikes-on-russia/8241004.html"
            },
            {
              "src": "Kyiv Independent",
              "rel": "press",
              "url": "https://kyivindependent.com/ukraine-war-latest-putin-confesses-to-missile-incursion-in-call-with-finnish-president/"
            }
          ],
          "ll": [
            32.05,
            54.78
          ],
          "lieu": "Smolensk (Russie)",
          "lieu_en": "Smolensk (Russia)"
        },
        {
          "date": "2026-12-28",
          "text": "Volodymyr Zelensky avertit que la Russie prépare une nouvelle frappe massive, avec environ 70 missiles, contre les infrastructures. Il affirme qu'un important lot de missiles pour les systèmes de défense aérienne NASAMS, promis et approuvé, n'est toujours pas livré, et demande des signaux clairs à Moscou, surtout de la part des États-Unis.",
          "text_en": "Volodymyr Zelensky warns that Russia is preparing a new massive strike, with around 70 missiles, against infrastructure. He says a large package of missiles for NASAMS air defence systems, promised and approved, has still not been delivered, and calls for clear signals to Moscow, above all from the United States.",
          "src": "UNN",
          "url": "https://unn.ua/en/news/a-large-package-of-missiles-for-nasams-has-still-not-been-delivered-zelenskyy-made-a-statement-amid-russias-preparations-for-a-new-strike-on-ukraine",
          "rel": "press",
          "srcs": [
            {
              "src": "UNN",
              "rel": "press",
              "url": "https://unn.ua/en/news/a-large-package-of-missiles-for-nasams-has-still-not-been-delivered-zelenskyy-made-a-statement-amid-russias-preparations-for-a-new-strike-on-ukraine"
            },
            {
              "src": "Euronews",
              "rel": "press",
              "url": "https://www.euronews.com/2026/12/28/russian-overnight-strikes-kill-at-least-four-in-ukraine-and-trigger-blackout-in-kyiv"
            }
          ]
        },
        {
          "date": "2026-12-28",
          "text": "Russie : dans un entretien à l'agence TASS, le ministre des Affaires étrangères, Sergueï Lavrov, rejette un cessez-le-feu permanent, que Kyiv demanderait selon lui pour regrouper et reconstituer ses forces. Il affirme que, faute d'accord, les opérations militaires se poursuivront indépendamment des négociations. Une deuxième trêve est prévue du 31 décembre au 2 janvier (heure de Moscou).",
          "text_en": "Russia: in an interview with the TASS agency, Foreign Minister Sergey Lavrov rejects a permanent ceasefire, which he claims Kyiv wants in order to regroup and restore its forces. He says that without an agreement, military operations will continue regardless of the negotiations. A second truce is planned from 31 December to 2 January (Moscow time).",
          "src": "Interaffairs (MID, en russe)",
          "src_en": "Interaffairs (Russian MFA)",
          "url": "https://interaffairs.ru/news/show/58517",
          "rel": "press",
          "srcs": [
            {
              "src": "Interaffairs (MID, en russe)",
              "src_en": "Interaffairs (Russian MFA)",
              "rel": "press",
              "url": "https://interaffairs.ru/news/show/58517"
            },
            {
              "src": "Reuters (Business Recorder)",
              "rel": "press",
              "url": "https://www.brecorder.com/news/40455604/russia-wont-agree-to-a-permanent-ceasefire-lavrov-tells-tass"
            }
          ],
          "cit": {
            "t": "Мы на это не пойдем.",
            "lang": "ru",
            "fr": "Nous ne l'accepterons pas.",
            "en": "We will not agree to this.",
            "who": "Sergueï Lavrov, ministre russe des Affaires étrangères",
            "who_en": "Sergey Lavrov, Russian Foreign Minister"
          }
        },
        {
          "date": "2026-12-28",
          "text": "Zaporijjia : une frappe russe détruit une maison dans la nuit et tue trois personnes, deux femmes et un homme, dans le district Dniprovskyï. Une femme de 70 ans est blessée dans le district Chevtchenkivskyï, annonce le chef par intérim de l'administration militaire régionale, Mykhaïlo Semikine.",
          "text_en": "Zaporizhzhia: a Russian strike destroys a house overnight and kills three people, two women and a man, in the Dniprovskyi district. A 70-year-old woman is injured in the Shevchenkivskyi district, the acting head of the regional military administration, Mykhailo Semikin, announces.",
          "src": "Censor.net (en ukrainien)",
          "src_en": "Censor.net (in Ukrainian)",
          "url": "https://censor.net/ua/news/4040861/nichna-ataka-rf-na-zaporizhzhia-pid-zavalamy-znaishly-tila-trokh-liudei",
          "rel": "press",
          "srcs": [
            {
              "src": "Censor.net (en ukrainien)",
              "src_en": "Censor.net (in Ukrainian)",
              "rel": "press",
              "url": "https://censor.net/ua/news/4040861/nichna-ataka-rf-na-zaporizhzhia-pid-zavalamy-znaishly-tila-trokh-liudei"
            },
            {
              "src": "Inform.zp.ua (en ukrainien)",
              "src_en": "Inform.zp.ua (in Ukrainian)",
              "rel": "press",
              "url": "https://www.inform.zp.ua/uk/2026/12/28/413053_nichnyj-obstril-zaporizhzhya-troye-lyudej-zagynuly-shhe-odna-zhinka-distala-poranennya"
            }
          ],
          "ll": [
            35.14,
            47.84
          ],
          "lieu": "Zaporijjia (Ukraine)",
          "lieu_en": "Zaporizhzhia (Ukraine)"
        },
        {
          "date": "2026-12-28",
          "text": "Russie : un site industriel est endommagé dans la nuit dans la région de Smolensk, sans victime, annonce le gouverneur, Vassili Anokhine, sans nommer le site. Selon le média Astra, qui a analysé des vidéos, et des canaux de suivi ukrainiens, il s'agit de l'usine aéronautique de Smolensk, qui fabrique des missiles de croisière Kh-59. Kyiv ne s'est pas exprimée à ce stade et l'étendue des dégâts est inconnue.",
          "text_en": "Russia: an industrial facility is damaged overnight in the Smolensk region, with no casualties, the governor, Vasily Anokhin, announces, without naming the site. According to the outlet Astra, which analysed videos, and Ukrainian monitoring channels, it is the Smolensk aviation plant, which makes Kh-59 cruise missiles. Kyiv has not commented at this stage and the extent of the damage is unknown.",
          "src": "Kommersant (média russe)",
          "src_en": "Kommersant (Russian media)",
          "url": "https://www.kommersant.ru/doc/9225391",
          "rel": "claim",
          "srcs": [
            {
              "src": "Kommersant (média russe)",
              "src_en": "Kommersant (Russian media)",
              "rel": "press",
              "url": "https://www.kommersant.ru/doc/9225391"
            },
            {
              "src": "Meduza (en russe)",
              "src_en": "Meduza (in Russian)",
              "rel": "press",
              "url": "https://meduza.io/news/2026/12/28/v-rostovskoy-oblasti-i-stavropolskom-krae-povrezhdeny-zhilye-doma-posle-udara-vsu-est-postradavshie-telegram-kanaly-soobschayut-chto-v-smolenskoy-oblasti-atakovan-aviazavod"
            },
            {
              "src": "Kyiv Independent",
              "rel": "claim",
              "url": "https://kyivindependent.com/ukrainian-missiles-reportedly-strike-russian-aerospace-plant-in-smolensk/"
            }
          ],
          "ll": [
            32.04,
            54.78
          ],
          "lieu": "Smolensk (Russie)",
          "lieu_en": "Smolensk (Russia)"
        },
        {
          "date": "2026-12-28",
          "text": "Russie : des drones blessent six personnes à Rostov-sur-le-Don, dont cinq sont hospitalisées, et provoquent des incendies dans des bâtiments administratifs et un immeuble, selon le gouverneur, Iouri Slioussar. À Nevinnomyssk (kraï de Stavropol), dont la zone industrielle est visée, trois personnes sont légèrement blessées, selon le gouverneur, Vladimir Vladimirov.",
          "text_en": "Russia: drones injure six people in Rostov-on-Don, five of whom are hospitalised, and start fires in administrative buildings and an apartment block, according to the governor, Yury Slyusar. In Nevinnomyssk (Stavropol Krai), where the industrial zone is targeted, three people are lightly injured, according to the governor, Vladimir Vladimirov.",
          "src": "Meduza (en russe)",
          "src_en": "Meduza (in Russian)",
          "url": "https://meduza.io/news/2026/12/28/v-rostovskoy-oblasti-i-stavropolskom-krae-povrezhdeny-zhilye-doma-posle-udara-vsu-est-postradavshie-telegram-kanaly-soobschayut-chto-v-smolenskoy-oblasti-atakovan-aviazavod",
          "rel": "press",
          "srcs": [
            {
              "src": "Meduza (en russe)",
              "src_en": "Meduza (in Russian)",
              "rel": "press",
              "url": "https://meduza.io/news/2026/12/28/v-rostovskoy-oblasti-i-stavropolskom-krae-povrezhdeny-zhilye-doma-posle-udara-vsu-est-postradavshie-telegram-kanaly-soobschayut-chto-v-smolenskoy-oblasti-atakovan-aviazavod"
            },
            {
              "src": "The Moscow Times (en russe)",
              "src_en": "The Moscow Times (in Russian)",
              "rel": "press",
              "url": "https://ru.themoscowtimes.com/2026/12/28/ukraina-udarila-po-proizvodyashchemu-krylatye-rakety-aviazavodu-v-smolenske-i-a815067"
            }
          ],
          "ll": [
            39.72,
            47.24
          ],
          "lieu": "Rostov-sur-le-Don (Russie)",
          "lieu_en": "Rostov-on-Don (Russia)"
        },
        {
          "date": "2026-12-28",
          "text": "Ukraine : la Russie lance 197 drones d'attaque dans la nuit (depuis 18 h la veille, heure de Kyiv), dont 155 Shahed à réaction ; 165 sont abattus ou neutralisés à 8 h, selon l'armée de l'air ukrainienne. Des impacts sont enregistrés sur 15 sites et des débris tombent sur 14 autres. Jusqu'à dix drones étaient encore en vol à cette heure : bilan provisoire, non vérifié de source indépendante.",
          "text_en": "Ukraine: Russia launches 197 attack drones overnight (from 6 p.m. the previous day, Kyiv time), including 155 jet-powered Shaheds; 165 are shot down or neutralised by 8 a.m., according to the Ukrainian Air Force. Hits are recorded at 15 sites and debris falls on 14 others. Up to ten drones were still in the air at that time: provisional toll, not independently verified.",
          "src": "ArmyInform (ministère ukrainien de la Défense)",
          "src_en": "ArmyInform (Ukrainian Defence Ministry)",
          "url": "https://armyinform.com.ua/2026/12/28/syly-ppo-vnochi-zbyly-129-reaktyvnyh-droniv/",
          "rel": "claim",
          "srcs": [
            {
              "src": "ArmyInform (ministère ukrainien de la Défense)",
              "src_en": "ArmyInform (Ukrainian Defence Ministry)",
              "rel": "claim",
              "url": "https://armyinform.com.ua/2026/12/28/syly-ppo-vnochi-zbyly-129-reaktyvnyh-droniv/"
            },
            {
              "src": "LB.ua (en ukrainien)",
              "src_en": "LB.ua (in Ukrainian)",
              "rel": "claim",
              "url": "https://lb.ua/society/2026/12/28/791442_sili_ppo_zneshkodili_165_197.html"
            }
          ]
        },
        {
          "date": "2026-12-28",
          "text": "Région de Dnipropetrovsk : des drones russes attaquent trois districts dans la nuit, selon l'administration militaire régionale. Une installation énergétique est endommagée dans le district de Kryvyï Rih, une entreprise est touchée à Synelnykove et des maisons brûlent dans la communauté de Vasylkivka. Aucune victime n'est signalée dans ce bilan.",
          "text_en": "Dnipropetrovsk region: Russian drones attack three districts overnight, according to the regional military administration. An energy facility is damaged in Kryvyi Rih district, a business is hit in Synelnykove and houses burn in the Vasylkivka community. No casualties are reported in this update.",
          "src": "Kstati+ (en ukrainien)",
          "src_en": "Kstati+ (in Ukrainian)",
          "url": "https://kstati.dp.ua/uk/politika/situaciya-na-dnipropetrovschini-na-ranok-28-grudnya-0",
          "rel": "press",
          "srcs": [
            {
              "src": "Kstati+ (en ukrainien)",
              "src_en": "Kstati+ (in Ukrainian)",
              "rel": "press",
              "url": "https://kstati.dp.ua/uk/politika/situaciya-na-dnipropetrovschini-na-ranok-28-grudnya-0"
            },
            {
              "src": "Kamenskoe.city (en ukrainien)",
              "src_en": "Kamenskoe.city (in Ukrainian)",
              "rel": "press",
              "url": "https://kamenskoe.city/news/view/nichni-obstrili-dnipropetrovshhini-28-grudnya-golovni-dani-vid-ova"
            }
          ]
        },
        {
          "date": "2026-12-28",
          "text": "Russie : le ministère de la Défense dit avoir abattu 198 drones ukrainiens dans la nuit au-dessus du pays, contre 153 la nuit précédente ; chiffre non vérifié de source indépendante.",
          "text_en": "Russia: the Defence Ministry says it shot down 198 Ukrainian drones overnight over the country, against 153 the previous night; figure not independently verified.",
          "src": "Ridus (média russe)",
          "src_en": "Ridus (Russian media)",
          "url": "https://www.ridus.ru/minoborony-soobshilo-o-198-sbityh-za-noch-ukrainskih-bespilotnikah-1027597.html",
          "rel": "claim",
          "srcs": [
            {
              "src": "Ridus (média russe)",
              "src_en": "Ridus (Russian media)",
              "rel": "claim",
              "url": "https://www.ridus.ru/minoborony-soobshilo-o-198-sbityh-za-noch-ukrainskih-bespilotnikah-1027597.html"
            },
            {
              "src": "News.ru (média russe)",
              "src_en": "News.ru (Russian media)",
              "rel": "claim",
              "url": "https://news.ru/regions/sily-pvo-unichtozhili-198-bpla-nad-rossiej-za-noch"
            }
          ]
        },
        {
          "date": "2026-12-27",
          "text": "Volodymyr Zelensky confirme que l'Ukraine a frappé dans la nuit l'usine Elektrodetal de Karatchev (région de Briansk), qui produit selon lui des composants des missiles Iskander et Kinjal. Il dit que seuls des missiles ukrainiens ont été employés : FP-5, Neptune, Sapsan et FP-7, ces deux derniers étant balistiques. Le gouverneur russe, Egor Kovaltchouk, confirme une frappe de missiles sur la ville, avec trois blessés et des bâtiments civils endommagés, sans mentionner l'usine. Reuters n'a pas pu vérifier la vidéo diffusée par le fabricant du FP-7.",
          "text_en": "Volodymyr Zelensky confirms that Ukraine struck the Elektrodetal plant in Karachev (Bryansk region) overnight, which he says makes components for Iskander and Kinzhal missiles. He says only Ukrainian missiles were used: FP-5, Neptune, Sapsan and FP-7, the last two being ballistic. The Russian governor, Egor Kovalchuk, confirms a missile strike on the town, with three injured and civilian buildings damaged, without mentioning the plant. Reuters could not verify the video released by the FP-7's manufacturer.",
          "src": "Reuters (GMA News)",
          "url": "https://www.gmanetwork.com/news/topstories/world/1013865/ukraine-strikes-russia-using-only-domestic-missiles-for-first-time-zelenskiy-says/story/",
          "rel": "claim",
          "srcs": [
            {
              "src": "Reuters (GMA News)",
              "rel": "press",
              "url": "https://www.gmanetwork.com/news/topstories/world/1013865/ukraine-strikes-russia-using-only-domestic-missiles-for-first-time-zelenskiy-says/story/"
            },
            {
              "src": "Kyiv Post",
              "rel": "press",
              "url": "https://www.kyivpost.com/post/94061"
            }
          ],
          "ll": [
            34.98,
            53.12
          ],
          "lieu": "Karatchev (Russie)",
          "lieu_en": "Karachev (Russia)"
        },
        {
          "date": "2026-12-27",
          "text": "Krementchouk : un drone russe frappe le matin un immeuble de cinq étages et en détruit en partie les deux derniers niveaux ; une autre frappe détruit ensuite une maison. Le bilan est d'un mort et 29 blessés, dont un enfant, selon le chef de l'administration régionale de Poltava, Vitaliï Diakivnytch.",
          "text_en": "Kremenchuk: a Russian drone hits a five-storey apartment building in the morning, severely damaging its two upper floors; another strike later destroys a house. The toll is one dead and 29 injured, including a child, according to the head of the Poltava regional administration, Vitalii Diakivnych.",
          "src": "Ukrinform (en ukrainien)",
          "src_en": "Ukrinform (in Ukrainian)",
          "url": "https://ukrinform.ua/rubric-regions/4199412-udar-rf-po-kremencuku-odna-ludina-zaginula-kilkist-poranenih-zrosla-do-29.html",
          "rel": "press",
          "srcs": [
            {
              "src": "Ukrinform (en ukrainien)",
              "src_en": "Ukrinform (in Ukrainian)",
              "rel": "press",
              "url": "https://ukrinform.ua/rubric-regions/4199412-udar-rf-po-kremencuku-odna-ludina-zaginula-kilkist-poranenih-zrosla-do-29.html"
            },
            {
              "src": "Kyiv Independent",
              "rel": "press",
              "url": "https://kyivindependent.com/russian-drone-attacks-on-residential-buildings-in-kremenchuk-kill-1-injure-26/"
            }
          ],
          "ll": [
            33.42,
            49.07
          ],
          "lieu": "Krementchouk (Ukraine)",
          "lieu_en": "Kremenchuk (Ukraine)"
        },
        {
          "date": "2026-12-27",
          "text": "Kyiv : des drones russes touchent en journée un immeuble de cinq étages du district Dniprovskyï, où une personne est tuée, puis une tour du district Desnianskyï. Huit personnes sont blessées dans la capitale au total, dont un adolescent de 13 ans, selon le maire, Vitali Klitschko.",
          "text_en": "Kyiv: Russian drones hit a five-storey apartment building in the Dniprovskyi district during the day, killing one person, then a high-rise in the Desnianskyi district. Eight people are injured in the capital in total, including a 13-year-old, according to the mayor, Vitali Klitschko.",
          "src": "ZN.ua (en ukrainien)",
          "src_en": "ZN.ua (in Ukrainian)",
          "url": "https://zn.ua/ukr/UKRAINE/druha-bahatopoverkhivka-za-den-rosijskij-dron-potsiliv-u-budinok-u-kijevi.html",
          "rel": "press",
          "srcs": [
            {
              "src": "ZN.ua (en ukrainien)",
              "src_en": "ZN.ua (in Ukrainian)",
              "rel": "press",
              "url": "https://zn.ua/ukr/UKRAINE/druha-bahatopoverkhivka-za-den-rosijskij-dron-potsiliv-u-budinok-u-kijevi.html"
            },
            {
              "src": "LB.ua (en ukrainien)",
              "src_en": "LB.ua (in Ukrainian)",
              "rel": "press",
              "url": "https://lb.ua/kyiv/2026/12/27/791346_kiievi_vnaslidok_ataki_rf_ie.html"
            }
          ],
          "ll": [
            30.52,
            50.45
          ],
          "lieu": "Kyiv",
          "lieu_en": "Kyiv"
        },
        {
          "date": "2026-12-27",
          "text": "Ukraine : la Russie lance encore 161 drones en journée, de 7 h à 18 h 30 (heure de Kyiv), dont 129 Shahed à réaction ; 127 sont abattus ou neutralisés et 17 sites sont touchés, selon l'armée de l'air ukrainienne. Bilan provisoire, non vérifié de source indépendante.",
          "text_en": "Ukraine: Russia launches another 161 drones during the day, from 7 a.m. to 6:30 p.m. (Kyiv time), including 129 jet-powered Shaheds; 127 are shot down or neutralised and 17 sites are hit, according to the Ukrainian Air Force. Provisional toll, not independently verified.",
          "src": "Interfax-Ukraine (en ukrainien)",
          "src_en": "Interfax-Ukraine (in Ukrainian)",
          "url": "https://interfax.com.ua/news/general/1258383.html",
          "rel": "claim",
          "srcs": [
            {
              "src": "Interfax-Ukraine (en ukrainien)",
              "src_en": "Interfax-Ukraine (in Ukrainian)",
              "rel": "claim",
              "url": "https://interfax.com.ua/news/general/1258383.html"
            },
            {
              "src": "Radio Svoboda (en ukrainien)",
              "src_en": "Radio Svoboda (in Ukrainian)",
              "rel": "claim",
              "url": "https://www.radiosvoboda.org/a/news-povitryani-syly-ataka-rosiya/33928763.html"
            }
          ]
        },
        {
          "date": "2026-12-27",
          "text": "Ukraine : les attaques russes ont fait au moins 10 morts et 36 blessés en une journée, selon les autorités régionales, dont quatre morts dans la région de Kharkiv et quatre dans celle de Donetsk (trois à Sloviansk). Kyiv et cinq régions subissent des coupures d'électricité, selon le ministère de l'Énergie.",
          "text_en": "Ukraine: Russian attacks killed at least 10 people and injured 36 in one day, according to regional authorities, including four dead in the Kharkiv region and four in the Donetsk region (three in Sloviansk). Kyiv and five regions face power cuts, according to the Energy Ministry.",
          "src": "Kyiv Independent",
          "url": "https://kyivindependent.com/russian-attacks-kill-10-injure-36-across-ukraine-over-past-day-leaving-six-regions-partially-without-power/",
          "rel": "press",
          "srcs": [
            {
              "src": "Kyiv Independent",
              "rel": "press",
              "url": "https://kyivindependent.com/russian-attacks-kill-10-injure-36-across-ukraine-over-past-day-leaving-six-regions-partially-without-power/"
            }
          ]
        },
        {
          "date": "2026-12-27",
          "text": "Ukraine : la Russie lance 229 drones dans la nuit (depuis 18 h la veille, heure de Kyiv), dont 144 Shahed à réaction ; 192 sont abattus ou neutralisés à 8 h, selon l'armée de l'air ukrainienne. Des impacts sont enregistrés sur 24 sites et des débris tombent sur 9 autres. Une quinzaine de drones étaient encore en vol à cette heure : bilan provisoire, non vérifié de source indépendante.",
          "text_en": "Ukraine: Russia launches 229 drones overnight (from 6 p.m. the previous day, Kyiv time), including 144 jet-powered Shaheds; 192 are shot down or neutralised by 8 a.m., according to the Ukrainian Air Force. Hits are recorded at 24 sites and debris falls on 9 others. About 15 drones were still in the air at that time: provisional toll, not independently verified.",
          "src": "ArmyInform (ministère ukrainien de la Défense)",
          "src_en": "ArmyInform (Ukrainian Defence Ministry)",
          "url": "https://armyinform.com.ua/2026/12/27/povitryani-syly-zsu-protyvnyk-vnochi-atakuvav-229-dronamy/",
          "rel": "claim",
          "srcs": [
            {
              "src": "ArmyInform (ministère ukrainien de la Défense)",
              "src_en": "ArmyInform (Ukrainian Defence Ministry)",
              "rel": "claim",
              "url": "https://armyinform.com.ua/2026/12/27/povitryani-syly-zsu-protyvnyk-vnochi-atakuvav-229-dronamy/"
            },
            {
              "src": "Censor.net (en ukrainien)",
              "src_en": "Censor.net (in Ukrainian)",
              "rel": "claim",
              "url": "https://censor.net/ua/news/4040777/nichna-ataka-na-ukrainu-27-hrudnia-zbyto-192-iz-229-vorozhykh-bpla"
            }
          ]
        },
        {
          "date": "2026-12-27",
          "text": "Région de Dnipropetrovsk : neuf drones russes attaquent la région dans la nuit, annonce le chef de l'administration militaire régionale, Oleksandr Hanja. Un homme de 27 ans est blessé dans le district de Dnipro. À Kryvyï Rih, une installation énergétique est touchée et des autobus sont endommagés par le feu ; des maisons brûlent dans le district de Synelnykove.",
          "text_en": "Dnipropetrovsk region: nine Russian drones attack the region overnight, the head of the regional military administration, Oleksandr Hanzha, announces. A 27-year-old man is injured in Dnipro district. In Kryvyi Rih, an energy facility is hit and buses are damaged by fire; houses burn in Synelnykove district.",
          "src": "Interfax-Ukraine",
          "url": "https://interfax.com.ua/news/general/1258305.html",
          "rel": "press",
          "srcs": [
            {
              "src": "Interfax-Ukraine",
              "rel": "press",
              "url": "https://interfax.com.ua/news/general/1258305.html"
            },
            {
              "src": "Nache Misto (en ukrainien)",
              "src_en": "Nashe Misto (in Ukrainian)",
              "rel": "press",
              "url": "https://nashemisto.dp.ua/2026/12/27/vnochi-u-dnipri-bulo-chutno-vybukhy-iaka-sytuatsiia-v-rehioni-na-ranok-27-hrudnia/"
            }
          ],
          "ll": [
            33.39,
            47.91
          ],
          "lieu": "Kryvyï Rih (Ukraine)",
          "lieu_en": "Kryvyi Rih (Ukraine)"
        },
        {
          "date": "2026-12-27",
          "text": "Russie : une attaque de drones blesse deux personnes dans la nuit dans le kraï de Krasnodar, à Anapa et à Goriatchi Klioutch, selon le gouverneur, Veniamine Kondratiev. À Novorossiïsk, le toit d'une école maternelle prend feu et trois immeubles sont endommagés. Le ministère russe de la Défense dit avoir abattu 153 drones ukrainiens dans la nuit au-dessus de neuf régions, dont la Crimée, annexée, et de la mer Noire ; chiffre non vérifié de source indépendante.",
          "text_en": "Russia: a drone attack injures two people overnight in Krasnodar Krai, in Anapa and Goryachy Klyuch, according to the governor, Veniamin Kondratyev. In Novorossiysk, the roof of a nursery school catches fire and three apartment buildings are damaged. Russia's Defence Ministry says it shot down 153 Ukrainian drones overnight over nine regions, including annexed Crimea, and the Black Sea; figure not independently verified.",
          "src": "Interfax (agence russe)",
          "src_en": "Interfax (Russian agency)",
          "url": "https://www.interfax.ru/russia/1139159",
          "rel": "claim",
          "srcs": [
            {
              "src": "Interfax (agence russe)",
              "src_en": "Interfax (Russian agency)",
              "rel": "claim",
              "url": "https://www.interfax.ru/russia/1139159"
            },
            {
              "src": "Obyektiv (média de Sébastopol, Crimée annexée)",
              "src_en": "Obyektiv (Sevastopol media, annexed Crimea)",
              "rel": "claim",
              "url": "https://obyektiv.press/news/153-bespilotnika-sbili-v-noch-na-27-dekabrya-nad-chernym-morem-krymom-i-esche-8-yu-regionami-rf/"
            }
          ],
          "ll": [
            37.77,
            44.72
          ],
          "lieu": "Novorossiïsk (Russie)",
          "lieu_en": "Novorossiysk (Russia)"
        },
        {
          "date": "2026-12-27",
          "text": "Front : dans son point du matin, l'état-major ukrainien recense 154 affrontements au cours de la journée écoulée, contre 74 dans le point de la veille ; le secteur de Pokrovsk est le plus touché (22 attaques). Il impute aux forces russes 4 240 drones kamikazes et 1 610 bombardements. Ces décomptes ne sont pas vérifiés de source indépendante.",
          "text_en": "Front line: in its morning update, Ukraine's General Staff records 154 clashes over the past day, against 74 in the previous day's update; the Pokrovsk sector is the most affected (22 attacks). It attributes 4,240 kamikaze drones and 1,610 shellings to Russian forces. These counts are not independently verified.",
          "src": "LB.ua (en ukrainien)",
          "src_en": "LB.ua (in Ukrainian)",
          "url": "https://lb.ua/society/2026/12/27/791290_genshtab_fronti_vidbulosya_154.html",
          "rel": "claim",
          "srcs": [
            {
              "src": "LB.ua (en ukrainien)",
              "src_en": "LB.ua (in Ukrainian)",
              "rel": "claim",
              "url": "https://lb.ua/society/2026/12/27/791290_genshtab_fronti_vidbulosya_154.html"
            }
          ]
        },
        {
          "date": "2026-12-26",
          "text": "Kyiv : le bilan de la frappe de la nuit passe à un mort et 14 blessés, dont quatre graves, selon le maire, Vitali Klitschko. Selon le président Volodymyr Zelensky, des centrales, le réseau de transport d'électricité et une station de pompage sont touchés, et au moins 3 000 immeubles sont sans chauffage après les deux dernières attaques ; la Russie a tiré 11 missiles balistiques. Il affirme, sur la foi du renseignement militaire ukrainien, que Moscou accumule des missiles pour une frappe massive dans les derniers jours de l'année ; cette prévision n'est pas vérifiable de source indépendante. Une aide d'urgence (générateurs, carburant) est convenue avec la présidente de la Commission européenne, dit-il.",
          "text_en": "Kyiv: the toll of the overnight strike rises to one dead and 14 injured, four of them seriously, according to the mayor, Vitali Klitschko. According to President Volodymyr Zelensky, power plants, the electricity transmission system and a pumping station are hit, and at least 3,000 apartment buildings are without heating after the last two attacks; Russia fired 11 ballistic missiles. Citing Ukrainian military intelligence, he says Moscow is stockpiling missiles for a massive strike in the last days of the year; this forecast cannot be independently verified. Emergency support (generators, fuel) has been agreed with the President of the European Commission, he says.",
          "src": "The Daily Star (AFP)",
          "url": "https://www.thedailystar.net/news/world/news/fighting-resumes-ukraine-truce-ends-4370536",
          "rel": "press",
          "srcs": [
            {
              "src": "The Daily Star (AFP)",
              "rel": "press",
              "url": "https://www.thedailystar.net/news/world/news/fighting-resumes-ukraine-truce-ends-4370536"
            },
            {
              "src": "LB.ua",
              "rel": "press",
              "url": "https://en.lb.ua/news/2026/12/26/56330_zelensky_russia_stockpiling.html"
            },
            {
              "src": "kyiv.news",
              "rel": "press",
              "url": "https://kyiv.news/energy/zelenskyi-kyiv-budynky-bez-opalennia/"
            }
          ],
          "ll": [
            30.52,
            50.45
          ],
          "lieu": "Kyiv",
          "lieu_en": "Kyiv"
        },
        {
          "date": "2026-12-26",
          "text": "Zaporijjia : dans la soirée, une attaque russe blesse quatre personnes, endommage des immeubles d'habitation et prive d'électricité plus de 50 000 abonnés, annonce l'administration militaire régionale ; bilan provisoire.",
          "text_en": "Zaporizhzhia: in the evening, a Russian attack injures four people, damages residential buildings and cuts power to more than 50,000 customers, the regional military administration announces; provisional toll.",
          "src": "inform.zp.ua",
          "url": "https://www.inform.zp.ua/uk/2026/12/27/412928_u-zaporizhzhi-vnaslidok-rosijskoyi-ata",
          "rel": "press",
          "srcs": [
            {
              "src": "inform.zp.ua",
              "rel": "press",
              "url": "https://www.inform.zp.ua/uk/2026/12/27/412928_u-zaporizhzhi-vnaslidok-rosijskoyi-ata"
            }
          ],
          "ll": [
            35.14,
            47.84
          ],
          "lieu": "Zaporijjia",
          "lieu_en": "Zaporizhzhia"
        },
        {
          "date": "2026-12-26",
          "text": "Ternopil : un drone russe détruit en partie les étages supérieurs d'un immeuble d'habitation et blesse une personne, selon le service ukrainien des situations d'urgence. Dix régions ont été visées après la fin de la trêve, selon le ministre des Affaires étrangères, Andrii Sybiha.",
          "text_en": "Ternopil: a Russian drone partly destroys the upper floors of a residential building and injures one person, according to Ukraine's State Emergency Service. Ten regions were targeted after the truce ended, according to Foreign Minister Andrii Sybiha.",
          "src": "Interfax-Ukraine",
          "url": "https://interfax.com.ua/news/general/1258176.html",
          "rel": "press",
          "srcs": [
            {
              "src": "Interfax-Ukraine",
              "rel": "press",
              "url": "https://interfax.com.ua/news/general/1258176.html"
            },
            {
              "src": "Kyiv Independent",
              "rel": "press",
              "url": "https://kyivindependent.com/russia-launches-ballistic-missile-at-kyiv-shortly-after-christmas-ceasefire-ends/"
            }
          ],
          "ll": [
            25.59,
            49.55
          ],
          "lieu": "Ternopil",
          "lieu_en": "Ternopil"
        },
        {
          "date": "2026-12-26",
          "text": "Russie : le gouverneur du kraï de Perm, Dmitri Makhonine, affirme que 48 drones ont été abattus dans la région ; il signale des dégâts mineurs sur des maisons et aucune victime. Le ministère russe de la Défense dit avoir abattu 172 drones ukrainiens entre 8 h et 20 h au-dessus de plusieurs régions. Ces chiffres ne sont pas vérifiés de source indépendante.",
          "text_en": "Russia: the governor of Perm Krai, Dmitry Makhonin, says 48 drones were shot down in the region; he reports minor damage to houses and no casualties. Russia's Defence Ministry says it shot down 172 Ukrainian drones between 8 a.m. and 8 p.m. over several regions. These figures are not independently verified.",
          "src": "59.ru (média russe)",
          "src_en": "59.ru (Russian media)",
          "url": "https://59.ru/text/gorod/2026/12/26/76860891/",
          "rel": "claim",
          "srcs": [
            {
              "src": "59.ru (média russe)",
              "src_en": "59.ru (Russian media)",
              "rel": "claim",
              "url": "https://59.ru/text/gorod/2026/12/26/76860891/"
            },
            {
              "src": "BryanskToday (média russe)",
              "src_en": "BryanskToday (Russian media)",
              "rel": "claim",
              "url": "https://bryansktoday.ru/article/278628"
            }
          ],
          "ll": [
            56.25,
            58.01
          ],
          "lieu": "Perm (Russie)",
          "lieu_en": "Perm (Russia)"
        },
        {
          "date": "2026-12-26",
          "text": "Kyiv : environ une heure après la fin de la première trêve, la Russie frappe la capitale avec des missiles balistiques, puis de nouveau vers 2 h 10 (heure de Kyiv). L'administration militaire compte 11 blessés ; un immeuble de cinq étages est endommagé dans le quartier de Desnianskyi. Selon le maire, Vitali Klitschko, une infrastructure est touchée et l'eau est coupée sur la rive gauche et une partie de la rive droite. Le ministère russe de la Défense dit avoir visé la centrale thermique TETs-4 « Darnytska » et touché un cargo se dirigeant vers Odessa avec, selon lui, du matériel militaire ; cette dernière affirmation n'est pas confirmée de source indépendante.",
          "text_en": "Kyiv: about an hour after the end of the first truce, Russia hits the capital with ballistic missiles, then again at around 2:10 a.m. (Kyiv time). The military administration counts 11 injured; a five-storey building is damaged in the Desnianskyi district. According to the mayor, Vitali Klitschko, an infrastructure facility is hit and water is cut off on the left bank and part of the right bank. Russia's Defence Ministry says it targeted the TETs-4 \"Darnytska\" thermal power plant and hit a cargo ship heading for Odesa with what it calls military cargo; the latter claim is not independently confirmed.",
          "src": "The Daily Star (AFP)",
          "url": "https://www.thedailystar.net/news/world/news/russian-missiles-target-kyiv-after-christmas-truce-ends-4369771",
          "rel": "press",
          "srcs": [
            {
              "src": "The Daily Star (AFP)",
              "rel": "press",
              "url": "https://www.thedailystar.net/news/world/news/russian-missiles-target-kyiv-after-christmas-truce-ends-4369771"
            },
            {
              "src": "Censor.NET",
              "rel": "press",
              "url": "https://censor.net/ua/news/4040667/rosiia-vdruhe-za-nich-atakuvala-kyiv-balistykoiu-poshkodzheno-zhytlovyi-budynok-11-postrazhdalykh"
            },
            {
              "src": "Vedomosti (média russe)",
              "src_en": "Vedomosti (Russian media)",
              "rel": "press",
              "url": "https://www.vedomosti.ru/politics/news/2026/12/26/1424175-zayavilo-udarah"
            }
          ],
          "ll": [
            30.52,
            50.45
          ],
          "lieu": "Kyiv",
          "lieu_en": "Kyiv"
        },
        {
          "date": "2026-12-26",
          "text": "Vinnytsia : dans la nuit, après la fin de la trêve, des drones d'attaque russes endommagent plusieurs entreprises, des logements et au moins 15 voitures sur un parking, annonce la cheffe de l'administration militaire régionale, Natalia Zabolotna. Deux personnes âgées sont soignées sur place pour une réaction aiguë au stress ; aucun autre blessé n'est signalé, bilan provisoire. Dans la région de Dnipropetrovsk, une attaque de drone provoque après minuit un incendie dans une maison de la commune de Slavhorod.",
          "text_en": "Vinnytsia: overnight, after the end of the truce, Russian attack drones damage several businesses, homes and at least 15 cars in a car park, the head of the regional military administration, Natalia Zabolotna, announces. Two elderly people are treated on site for acute stress reactions; no other injuries are reported, a provisional toll. In the Dnipropetrovsk region, a drone attack after midnight starts a fire in a house in the Slavhorod community.",
          "src": "Censor.NET",
          "url": "https://censor.net/ua/news/4040669/rosiia-atakuvala-vinnytsiu-dronamy-poshkodzheni-budynky-ta-infrastruktura",
          "rel": "press",
          "srcs": [
            {
              "src": "Censor.NET",
              "rel": "press",
              "url": "https://censor.net/ua/news/4040669/rosiia-atakuvala-vinnytsiu-dronamy-poshkodzheni-budynky-ta-infrastruktura"
            },
            {
              "src": "Vinnytsia.info",
              "rel": "press",
              "url": "https://vinnitsa.info/article/rosiyskyy-udar-po-vinnytsi-poshkodzheni-budynky-pidpryyemstva-15-avto-ye-postrazhdali"
            },
            {
              "src": "Dnipro Operatyvny",
              "rel": "press",
              "url": "https://dnepr.express/ru/post/bylo-gromko-v-dvuh-rajonah-kak-na-dnepropetrovshine-proshla-noch-na-26-dekabrya"
            }
          ],
          "ll": [
            28.47,
            49.23
          ],
          "lieu": "Vinnytsia",
          "lieu_en": "Vinnytsia"
        },
        {
          "date": "2026-12-26",
          "text": "Russie : le ministère de la Défense affirme avoir abattu 87 drones ukrainiens dans la nuit au-dessus de onze régions, dont la Crimée, annexée. Le gouverneur de la région de Rostov, Iouri Slioussar, en compte environ 50 dans la sienne ; aucune information sur des victimes ou des dégâts n'est disponible à ce stade. Ces chiffres ne sont pas vérifiés de source indépendante.",
          "text_en": "Russia: the Defence Ministry says it shot down 87 Ukrainian drones overnight over eleven regions, including annexed Crimea. The governor of the Rostov region, Yury Slyusar, counts about 50 in his region; no information on casualties or damage is available at this stage. These figures are not independently verified.",
          "src": "Vedomosti (média russe)",
          "src_en": "Vedomosti (Russian media)",
          "url": "https://www.vedomosti.ru/politics/news/2026/12/26/1424178-pvo-sbila",
          "rel": "claim",
          "srcs": [
            {
              "src": "Vedomosti (média russe)",
              "src_en": "Vedomosti (Russian media)",
              "rel": "claim",
              "url": "https://www.vedomosti.ru/politics/news/2026/12/26/1424178-pvo-sbila"
            },
            {
              "src": "MK Rostov (média russe)",
              "src_en": "MK Rostov (Russian media)",
              "rel": "claim",
              "url": "https://rostov.mk.ru/incident/2026/12/26/na-donu-nochyu-26-dekabrya-otrazili-massirovannuyu-ataku-bpla.html"
            }
          ]
        },
        {
          "date": "2026-12-26",
          "text": "Front : dans son point du matin, l'état-major ukrainien recense 74 affrontements au cours de la journée écoulée, contre 101 dans le point de la veille ; le secteur de Lyman est le plus touché (14 attaques). Il impute aux forces russes 4 223 drones kamikazes et 964 bombardements. Ces décomptes ne sont pas vérifiés de source indépendante.",
          "text_en": "Front line: in its morning update, Ukraine's General Staff records 74 clashes over the past day, against 101 in the previous day's update; the Lyman sector is the hardest hit (14 attacks). It attributes 4,223 kamikaze drones and 964 shellings to Russian forces. These counts are not independently verified.",
          "src": "LB.ua",
          "url": "https://lb.ua/society/2026/12/26/791078_vorog_prodovzhuie_tisk.html",
          "rel": "claim",
          "srcs": [
            {
              "src": "LB.ua",
              "rel": "claim",
              "url": "https://lb.ua/society/2026/12/26/791078_vorog_prodovzhuie_tisk.html"
            }
          ]
        },
        {
          "date": "2026-12-25",
          "text": "Russie : Vladimir Poutine signe le décret de conscription pour 2027 : 286 000 hommes de 18 à 30 ans seront appelés entre le 1er janvier et le 31 décembre, soit 25 000 de plus que le plan de 2026 (261 000) et 9 000 de moins qu'en 2025.",
          "text_en": "Russia: Vladimir Putin signs the conscription decree for 2027: 286,000 men aged 18 to 30 will be called up between 1 January and 31 December, 25,000 more than the 2026 plan (261,000) and 9,000 fewer than in 2025.",
          "src": "RBC (média russe)",
          "src_en": "RBC (Russian media)",
          "url": "https://www.rbc.ru/society/25/12/2026/6b2e4dde6c4db50ec3889ed1",
          "rel": "press",
          "srcs": [
            {
              "src": "RBC (média russe)",
              "src_en": "RBC (Russian media)",
              "rel": "press",
              "url": "https://www.rbc.ru/society/25/12/2026/6b2e4dde6c4db50ec3889ed1"
            },
            {
              "src": "Meduza (en russe)",
              "src_en": "Meduza (in Russian)",
              "rel": "press",
              "url": "https://meduza.io/news/2026/12/25/putin-podpisal-ukaz-o-prizyve-286-tysyach-chelovek-na-voennuyu-sluzhbu-v-2027-godu"
            }
          ],
          "ll": [
            37.62,
            55.75
          ],
          "lieu": "Moscou",
          "lieu_en": "Moscow"
        },
        {
          "date": "2026-12-25",
          "text": "Trêve : le commandement américain en Europe indique qu'aucune frappe majeure à longue portée n'a été signalée par les deux camps depuis le début du cessez-le-feu, qui s'achève à 22 h 01 (heure de Bruxelles). Sur le front, des violations sont signalées : la police ukrainienne fait état de deux morts et six blessés le 24 dans la région de Donetsk ; Moscou impute 3 556 violations à l'Ukraine sur l'ensemble de la trêve, décompte non vérifié. Le Kremlin dit n'avoir reçu aucune « proposition concrète » de prolongation.",
          "text_en": "Truce: the US European Command says no major long-range strikes have been reported by either side since the ceasefire began; it ends at 22:01 (Brussels time). Violations are reported along the front: Ukrainian police report two dead and six wounded on the 24th in the Donetsk region; Moscow attributes 3,556 violations to Ukraine over the whole truce, an unverified count. The Kremlin says it has received no \"concrete proposals\" for an extension.",
          "src": "Arab News (Reuters)",
          "url": "https://www.arabnews.com/world/christmas-ceasefire-is-holding-us-european-command-says-3017777",
          "rel": "press",
          "srcs": [
            {
              "src": "Arab News (Reuters)",
              "rel": "press",
              "url": "https://www.arabnews.com/world/christmas-ceasefire-is-holding-us-european-command-says-3017777"
            },
            {
              "src": "PBS (AP)",
              "rel": "press",
              "url": "https://www.pbs.org/newshour/world/russian-attack-kills-2-as-moscow-and-kyiv-trade-accusations-of-violating-christmas-ceasefire"
            },
            {
              "src": "Vedomosti (média russe)",
              "src_en": "Vedomosti (Russian media)",
              "rel": "press",
              "url": "https://www.vedomosti.ru/politics/news/2026/12/26/1424175-zayavilo-udarah"
            }
          ]
        },
        {
          "date": "2026-12-25",
          "text": "Trêve : la nuit du 24 au 25 décembre se passe sans alerte aérienne ni bombardement à Dnipro, selon la mairie ; les autorités de Kryvyï Rih, Nikopol et Kamianske signalent aussi une nuit calme. À Kharkiv, une alerte est déclenchée à 6 h 35 (heure de Bruxelles) en raison d'un drone d'attaque se dirigeant vers le quartier de Saltivka-Nord, selon le média local Objectiv.",
          "text_en": "Truce: the night of 24 to 25 December passes without air raid alerts or shelling in Dnipro, according to the city council; authorities in Kryvyi Rih, Nikopol and Kamianske also report a calm night. In Kharkiv, an alert is triggered at 06:35 (Brussels time) over an attack drone heading for the Northern Saltivka district, according to local outlet Objectiv.",
          "src": "Dnipro Operatyvny",
          "url": "https://dnepr.express/ua/post/bez-trivog-ta-obstriliv-yak-minula-nich-na-25-grudnya-u-dnipri-ta-oblasti",
          "rel": "press",
          "srcs": [
            {
              "src": "Dnipro Operatyvny",
              "rel": "press",
              "url": "https://dnepr.express/ua/post/bez-trivog-ta-obstriliv-yak-minula-nich-na-25-grudnya-u-dnipri-ta-oblasti"
            },
            {
              "src": "Nache Misto (Dnipro)",
              "src_en": "Nashe Misto (Dnipro)",
              "rel": "press",
              "url": "https://nashemisto.dp.ua/2026/12/25/nich-u-dnipri-mynula-bez-obstriliv-sytuatsiia-u-misti-na-ranok-25-hrudnia/"
            },
            {
              "src": "Objectiv (Kharkiv)",
              "rel": "press",
              "url": "https://www.objectiv.tv/uk/objectively/2026/12/25/rizdvyane-peremir-ya-u-stili-rf-vrantsi-na-harkiv-uzhe-letiv-bpla"
            }
          ],
          "ll": [
            35.05,
            48.46
          ],
          "lieu": "Dnipro",
          "lieu_en": "Dnipro"
        },
        {
          "date": "2026-12-25",
          "text": "Front : dans son point du matin, l'état-major ukrainien recense 101 affrontements au cours de la journée écoulée malgré la trêve, les secteurs de Kostiantynivka et de Pokrovsk étant les plus touchés (12 attaques chacun). Il impute aux forces russes 4 033 drones kamikazes et 665 bombardements. Ces décomptes ne sont pas vérifiés de source indépendante.",
          "text_en": "Front line: in its morning update, Ukraine's General Staff records 101 clashes over the past day despite the truce, with the Kostiantynivka and Pokrovsk sectors the hardest hit (12 attacks each). It attributes 4,033 kamikaze drones and 665 shellings to Russian forces. These counts are not independently verified.",
          "src": "ArmyInform (ministère ukrainien de la Défense)",
          "src_en": "ArmyInform (Ukrainian Defence Ministry)",
          "url": "https://armyinform.com.ua/2026/12/25/popry-zagalne-peremyrya-za-dobu-na-fronti-bulo-zafiksovano-101-boyezitknennya/",
          "rel": "claim",
          "srcs": [
            {
              "src": "ArmyInform (ministère ukrainien de la Défense)",
              "src_en": "ArmyInform (Ukrainian Defence Ministry)",
              "rel": "claim",
              "url": "https://armyinform.com.ua/2026/12/25/popry-zagalne-peremyrya-za-dobu-na-fronti-bulo-zafiksovano-101-boyezitknennya/"
            },
            {
              "src": "Censor.NET",
              "rel": "press",
              "url": "https://censor.net/ua/news/4040507/rf-prodovzhyla-boiovi-dii-pid-chas-peremyria-za-dobu-na-fronti-101-boiezitknennia"
            }
          ]
        },
        {
          "date": "2026-12-24",
          "text": "Trêve : Moscou et Kyiv s'accusent mutuellement de violations, mais aucune frappe de missiles, bombe aérienne ni attaque massive de drones russe n'est signalée depuis le début de la journée, selon le point de l'état-major ukrainien publié dans l'après-midi. Celui-ci recense plus de 100 violations russes, surtout dans la région de Donetsk, avec des morts et des blessés dont le nombre n'est pas précisé ; le ministère russe de la Défense en impute 346 à l'Ukraine. Vladimir Poutine juge la trêve « globalement » respectée. Ces décomptes ne sont pas vérifiés de source indépendante.",
          "text_en": "Truce: Moscow and Kyiv accuse each other of violations, but no Russian missile strikes, aerial bombs or mass drone attacks have been reported since the start of the day, according to the Ukrainian General Staff's afternoon update. It records more than 100 Russian violations, mostly in the Donetsk region, with an unspecified number of dead and wounded; Russia's Defence Ministry attributes 346 to Ukraine. Vladimir Putin says the truce is \"on the whole\" being observed. These counts are not independently verified.",
          "src": "Interfax-Ukraine",
          "url": "https://interfax.com.ua/news/general/1257591.html",
          "rel": "press",
          "srcs": [
            {
              "src": "Interfax-Ukraine",
              "rel": "press",
              "url": "https://interfax.com.ua/news/general/1257591.html"
            },
            {
              "src": "CBS News (AP)",
              "rel": "press",
              "url": "https://www.cbsnews.com/news/us-brokered-holiday-truce-begins-ukraine-and-russia/"
            },
            {
              "src": "Interfax (média russe)",
              "src_en": "Interfax (Russian media)",
              "rel": "press",
              "url": "https://www.interfax.ru/russia/1138784"
            }
          ]
        },
        {
          "date": "2026-12-24",
          "text": "Kramatorsk : une frappe russe sur une infrastructure critique, au premier jour de la trêve, prive toute la ville d'électricité et de gaz, annonce le maire, Oleksandr Hontcharenko ; l'eau était déjà coupée.",
          "text_en": "Kramatorsk: a Russian strike on critical infrastructure on the first day of the truce leaves the whole city without electricity and gas, mayor Oleksandr Honcharenko announces; water was already cut off.",
          "src": "LB.ua",
          "url": "https://lb.ua/society/2026/12/24/790690_rosiyani_vdarili_kritichniy.html",
          "rel": "press",
          "srcs": [
            {
              "src": "LB.ua",
              "rel": "press",
              "url": "https://lb.ua/society/2026/12/24/790690_rosiyani_vdarili_kritichniy.html"
            },
            {
              "src": "Censor.NET",
              "rel": "press",
              "url": "https://censor.net/ua/news/4040348/pershyi-den-peremyria-kramatorsk-povnistiu-znestrumleno-pislia-udaru-po-krytychnii-infrastrukturi"
            }
          ],
          "ll": [
            37.56,
            48.72
          ],
          "lieu": "Kramatorsk",
          "lieu_en": "Kramatorsk"
        },
        {
          "date": "2026-12-24",
          "text": "Prolongation : les dirigeants du Conseil européen, de la Commission, de la France, de l'Allemagne, de l'Italie, de la Pologne et du Royaume-Uni appellent à un cessez-le-feu complet et continu, sur terre, dans les airs et en mer, du 24 décembre au 8 janvier, et à un mécanisme de vérification. Le porte-parole du Kremlin, Dmitri Peskov, répond que seules trois trêves ont été convenues. Selon le négociateur ukrainien Davyd Arakhamia, le commandement américain en Europe assure le suivi de la trêve ; Moscou dit ne pas connaître ce mécanisme.",
          "text_en": "Extension: the leaders of the European Council, the Commission, France, Germany, Italy, Poland and the United Kingdom call for a full and continuous ceasefire on land, in the air and at sea from 24 December to 8 January, and for a verification mechanism. Kremlin spokesman Dmitry Peskov replies that only three truces have been agreed. According to Ukrainian negotiator Davyd Arakhamia, US European Command is monitoring the truce; Moscow says it is not aware of this mechanism.",
          "src": "Conseil européen",
          "src_en": "European Council",
          "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/24/statement-by-the-leaders-of-the-european-council-the-european-commission-france-germany-italy-poland-and-the-united-kingdom/",
          "rel": "off",
          "srcs": [
            {
              "src": "Conseil européen",
              "src_en": "European Council",
              "rel": "off",
              "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/24/statement-by-the-leaders-of-the-european-council-the-european-commission-france-germany-italy-poland-and-the-united-kingdom/"
            },
            {
              "src": "Gouvernement britannique",
              "src_en": "UK Government",
              "rel": "off",
              "url": "https://www.gov.uk/government/news/joint-statement-on-the-holiday-ceasefires-in-ukraine-24-december-2026"
            },
            {
              "src": "Interfax (média russe)",
              "src_en": "Interfax (Russian media)",
              "rel": "press",
              "url": "https://www.interfax.ru/russia/1138688"
            },
            {
              "src": "CBS News (AP)",
              "rel": "press",
              "url": "https://www.cbsnews.com/news/us-brokered-holiday-truce-begins-ukraine-and-russia/"
            }
          ]
        },
        {
          "date": "2026-12-24",
          "text": "F-16 : la Belgique transfère officiellement à l'Ukraine la propriété de dix avions de combat, annonce le ministre de la Défense, Theo Francken. Six sont livrés en état de vol, quatre serviront de pièces de rechange. La date de livraison n'est pas précisée.",
          "text_en": "F-16s: Belgium officially transfers ownership of ten fighter jets to Ukraine, Defence Minister Theo Francken announces. Six are to be handed over airworthy, four will be used for spare parts. No delivery date is given.",
          "src": "The Brussels Times",
          "url": "https://www.brusselstimes.com/brussels-2/2463096/belgium-hands-ukraine-ownership-of-ten-f-16s",
          "rel": "press",
          "srcs": [
            {
              "src": "The Brussels Times",
              "rel": "press",
              "url": "https://www.brusselstimes.com/brussels-2/2463096/belgium-hands-ukraine-ownership-of-ten-f-16s"
            },
            {
              "src": "Kyiv Post",
              "rel": "press",
              "url": "https://www.kyivpost.com/post/93874"
            }
          ]
        },
        {
          "date": "2026-12-24",
          "text": "Trêve : la nuit du 23 au 24 décembre se passe sans attaque russe dans la région de Dnipropetrovsk, annonce l'administration militaire régionale ; à Dnipro, aucune alerte aérienne n'a retenti. Dans la région de Kharkiv, des alertes liées à une menace de drones sont signalées le matin malgré la trêve, selon le média local Objectiv.",
          "text_en": "Truce: the night of 23 to 24 December passes without Russian attacks in the Dnipropetrovsk region, the regional military administration announces; in Dnipro, no air raid alert sounded. In the Kharkiv region, alerts over a drone threat are reported in the morning despite the truce, according to local outlet Objectiv.",
          "src": "Mezha",
          "url": "https://mezha.net/ua/news/mezha-c1f700467458a8396fab5985_nich_na_dnipropetrovshchini",
          "rel": "press",
          "srcs": [
            {
              "src": "Mezha",
              "rel": "press",
              "url": "https://mezha.net/ua/news/mezha-c1f700467458a8396fab5985_nich_na_dnipropetrovshchini"
            },
            {
              "src": "Nache Misto (Dnipro)",
              "src_en": "Nashe Misto (Dnipro)",
              "rel": "press",
              "url": "https://nashemisto.dp.ua/2026/12/24/u-dnipri-povitrianykh-tryvoh-protiahom-nochi-ne-bulo-sytuatsiia-u-misti-na-ranok-24-hrudnia/"
            },
            {
              "src": "Objectiv (Kharkiv)",
              "rel": "press",
              "url": "https://www.objectiv.tv/uk/objectively/2026/12/24/novini-harkova-24-grudnya-2026-roku-golovne-za-den"
            }
          ],
          "ll": [
            35.05,
            48.46
          ],
          "lieu": "Dnipro",
          "lieu_en": "Dnipro"
        },
        {
          "date": "2026-12-24",
          "text": "Trêve : à 0 h 33 (heure de Bruxelles), Donald Trump annonce sur Truth Social que le cessez-le-feu de Noël est en vigueur et dit attendre des deux camps qu'ils « honorent pleinement leurs engagements ». Il y voit la plus longue pause de fêtes depuis le début de la guerre ; The Daily Beast relève qu'il avait annoncé une trêve de trois jours en mai.",
          "text_en": "Truce: at 00:33 (Brussels time), Donald Trump announces on Truth Social that the Christmas ceasefire is in effect and says he expects both sides to \"fully honor their commitments\". He calls it the longest holiday pause since the war began; The Daily Beast notes that he had announced a three-day ceasefire in May.",
          "src": "Donald Trump (Truth Social)",
          "url": "https://truthsocial.com/@realDonaldTrump/posts/117838237324657769",
          "rel": "off",
          "srcs": [
            {
              "src": "Donald Trump (Truth Social)",
              "rel": "off",
              "url": "https://truthsocial.com/@realDonaldTrump/posts/117838237324657769"
            },
            {
              "src": "Business Standard (ANI)",
              "rel": "press",
              "url": "https://www.business-standard.com/world-news/trump-hails-russia-ukraine-christmas-truce-till-dec-26-as-longest-pause-126122400072_1.html"
            },
            {
              "src": "The Daily Beast",
              "rel": "press",
              "url": "https://www.thedailybeast.com/donald-trumps-russia-ukraine-christmas-truce-boast-contradicted-by-his-own-words"
            }
          ]
        },
        {
          "date": "2026-12-23",
          "text": "Trêve : le premier cessez-le-feu de 48 heures entre en vigueur à 22 h 01 (heure de Bruxelles), jusqu'au 25 décembre à la même heure. Le ministère russe de la Défense annonce l'arrêt des tirs d'artillerie et des frappes de missiles, de l'aviation et de drones, et promet une « réponse adéquate » à toute violation ; l'état-major ukrainien s'était engagé à respecter la trêve.",
          "text_en": "Truce: the first 48-hour ceasefire takes effect at 22:01 (Brussels time), until 25 December at the same time. Russia's Defence Ministry announces a halt to artillery fire and to missile, air and drone strikes, and promises an \"adequate response\" to any violation; Ukraine's General Staff had pledged to observe the truce.",
          "src": "Free Malaysia Today (AFP)",
          "url": "https://www.freemalaysiatoday.com/category/world/2026/12/24/ukraine-truce-starts-after-day-of-massive-russian-attacks-2",
          "rel": "press",
          "srcs": [
            {
              "src": "Free Malaysia Today (AFP)",
              "rel": "press",
              "url": "https://www.freemalaysiatoday.com/category/world/2026/12/24/ukraine-truce-starts-after-day-of-massive-russian-attacks-2"
            },
            {
              "src": "Interfax (média russe)",
              "src_en": "Interfax (Russian media)",
              "rel": "press",
              "url": "https://www.interfax.ru/russia/1138590"
            },
            {
              "src": "The Independent (Yahoo)",
              "rel": "press",
              "url": "https://uk.news.yahoo.com/ukraine-russia-war-latest-christmas-043210869.html"
            }
          ]
        },
        {
          "date": "2026-12-23",
          "text": "Kyiv : le bilan des attaques russes des 22 et 23 décembre passe à 10 morts et plus de 40 blessés, selon Oleksiy Bilochytsky, responsable de la police de patrouille (annonce publiée dans la nuit du 23 au 24).",
          "text_en": "Kyiv: the toll of the Russian attacks of 22 and 23 December rises to 10 dead and more than 40 injured, according to patrol police official Oleksiy Biloshytskyi (announced overnight from 23 to 24 December).",
          "src": "Slovo i Dilo",
          "url": "https://www.slovoidilo.ua/2026/12/24/novyna/bezpeka/kyyevi-znovu-zrosla-kilkist-zhertv-ta-postrazhdalyx-unaslidok-masovanoyi-ataky-rf",
          "rel": "press",
          "srcs": [
            {
              "src": "Slovo i Dilo",
              "rel": "press",
              "url": "https://www.slovoidilo.ua/2026/12/24/novyna/bezpeka/kyyevi-znovu-zrosla-kilkist-zhertv-ta-postrazhdalyx-unaslidok-masovanoyi-ataky-rf"
            },
            {
              "src": "My.ua (d'après UNN)",
              "src_en": "My.ua (via UNN)",
              "rel": "press",
              "url": "https://my.ua/uk/news/cluster/2026-12-23-kilkist-zagiblikh-unaslidok-ataki-na-kiyiv-zrosla-do-10"
            }
          ],
          "ll": [
            30.52,
            50.45
          ],
          "lieu": "Kyiv",
          "lieu_en": "Kyiv"
        },
        {
          "date": "2026-12-23",
          "text": "Kyiv : un drone frappe les bureaux principaux du Comité international de la Croix-Rouge et blesse légèrement une personne ; le CICR condamne l'attaque et précise que le bâtiment était clairement signalé et sa position notifiée. Le Canada convoque l'ambassadeur de Russie après une frappe de drone qui a endommagé, le 22 décembre, un immeuble logeant des diplomates canadiens ; aucun n'est blessé.",
          "text_en": "Kyiv: a drone hits the main offices of the International Committee of the Red Cross, lightly injuring one person; the ICRC condemns the strike and says the building was clearly marked and its location notified. Canada summons Russia's ambassador after a drone strike on 22 December damaged a building housing Canadian diplomats; none was hurt.",
          "src": "CICR",
          "src_en": "ICRC",
          "url": "https://www.icrc.org/en/news-release/ukraine-icrc-offices-kyiv-damaged-drone-one-staff-member-injured",
          "rel": "press",
          "srcs": [
            {
              "src": "CICR",
              "src_en": "ICRC",
              "rel": "press",
              "url": "https://www.icrc.org/en/news-release/ukraine-icrc-offices-kyiv-damaged-drone-one-staff-member-injured"
            },
            {
              "src": "Euronews",
              "rel": "press",
              "url": "https://www.euronews.com/2026/12/23/canada-summons-russian-ambassador-after-kyiv-strike-damages-diplomatic-building"
            }
          ],
          "ll": [
            30.52,
            50.45
          ],
          "lieu": "Kyiv",
          "lieu_en": "Kyiv"
        },
        {
          "date": "2026-12-23",
          "text": "Dans un entretien à Axios, Volodymyr Zelensky dit avoir averti Donald Trump, le 22 décembre, de l'imminence d'une attaque russe massive, et indique que Kyiv a proposé en privé de prolonger le cessez-le-feu au-delà du 8 janvier. Il doute que Vladimir Poutine accepte.",
          "text_en": "In an interview with Axios, Volodymyr Zelensky says he warned Donald Trump on 22 December that a massive Russian attack was imminent, and that Kyiv has privately proposed extending the ceasefire beyond 8 January. He doubts Vladimir Putin will agree.",
          "src": "Axios",
          "url": "https://www.axios.com/2026/12/23/zelensky-warned-trump-russian-attack-ceasefire",
          "rel": "press"
        },
        {
          "date": "2026-12-23",
          "text": "Kyiv : dans la journée, un missile russe frappe une route du district de Podil et tue cinq personnes, selon l'administration militaire de la ville ; 14 voitures brûlent. Ce bilan s'ajoute aux deux morts de la nuit. À l'échelle du pays, Reuters compte au moins 19 morts dans les attaques de la nuit et de la journée (bilan provisoire).",
          "text_en": "Kyiv: during the day, a Russian missile hits a road in the Podil district and kills five people, according to the city's military administration; 14 cars burn. This comes on top of the two overnight deaths. Nationwide, Reuters counts at least 19 dead in the overnight and daytime attacks (provisional toll).",
          "src": "AP (Yahoo)",
          "url": "https://www.yahoo.com/news/world/articles/10-killed-ukraine-hours-christmas-121310802.html",
          "rel": "press",
          "srcs": [
            {
              "src": "AP (Yahoo)",
              "rel": "press",
              "url": "https://www.yahoo.com/news/world/articles/10-killed-ukraine-hours-christmas-121310802.html"
            },
            {
              "src": "Reuters (AOL)",
              "rel": "press",
              "url": "https://www.aol.com/articles/russia-launches-heavy-missile-attack-090558000.html"
            },
            {
              "src": "BUG",
              "rel": "press",
              "url": "https://bug.org.ua/news/u-kyyevi-vnaslidok-raketnoyi-ataky-zagynuly-pyatero-lyudej-gorily-14-avtomobiliv-1078990/"
            }
          ],
          "ll": [
            30.5,
            50.47
          ],
          "lieu": "Kyiv (Podil)",
          "lieu_en": "Kyiv (Podil)"
        },
        {
          "date": "2026-12-23",
          "text": "Zaporijjia : les attaques russes de la matinée tuent quatre personnes, une femme de 34 ans et ses filles de 11 et 13 ans dans un quartier d'habitation, et un homme de 61 ans dans une station-service visée par un drone, selon le chef de l'administration régionale, Mykhaïlo Semikine. Dans la journée, un drone frappe un immeuble du district de Khortytsia et blesse neuf personnes, dont un enfant.",
          "text_en": "Zaporizhzhia: Russian attacks in the morning kill four people, a 34-year-old woman and her daughters aged 11 and 13 in a residential area, and a 61-year-old man at a petrol station targeted by a drone, according to the head of the regional administration, Mykhailo Semikin. During the day, a drone hits an apartment block in the Khortytsia district and injures nine people, including a child.",
          "src": "LB.ua",
          "url": "https://lb.ua/society/2026/12/23/790394_rosiya_terorizuie_zaporizhzhya.html",
          "rel": "press",
          "srcs": [
            {
              "src": "LB.ua",
              "rel": "press",
              "url": "https://lb.ua/society/2026/12/23/790394_rosiya_terorizuie_zaporizhzhya.html"
            },
            {
              "src": "Slovo i Dilo",
              "rel": "press",
              "url": "https://www.slovoidilo.ua/2026/12/23/novyna/bezpeka/zaporizhzhi-zrosla-kilkist-postrazhdalyx-cherez-ataku-rf-bahatopoverxivku"
            }
          ],
          "ll": [
            35.14,
            47.84
          ],
          "lieu": "Zaporijjia",
          "lieu_en": "Zaporizhzhia"
        },
        {
          "date": "2026-12-23",
          "text": "L'armée de l'air ukrainienne annonce que, du 22 décembre à 18 heures au 23 à 14 heures, la Russie a lancé 243 drones, 36 missiles de croisière Kh-101 et quatre missiles Kh-69, ainsi que des missiles balistiques dont elle ne donne pas le nombre. Elle dit avoir neutralisé 201 drones, 33 Kh-101 et les quatre Kh-69 (bilan provisoire). La région de Kyiv était la cible principale. Selon Volodymyr Zelensky, 36 missiles balistiques ont été tirés dans la nuit.",
          "text_en": "The Ukrainian Air Force announces that, from 18:00 on 22 December to 14:00 on the 23rd, Russia launched 243 drones, 36 Kh-101 cruise missiles and four Kh-69 missiles, as well as ballistic missiles whose number it does not give. It says it neutralised 201 drones, 33 Kh-101s and all four Kh-69s (provisional figures). The Kyiv region was the main target. According to Volodymyr Zelensky, 36 ballistic missiles were fired overnight.",
          "src": "LB.ua",
          "url": "https://lb.ua/society/2026/12/23/790494_sili_ppo_zbili_33_rosiyski.html",
          "rel": "press",
          "srcs": [
            {
              "src": "LB.ua",
              "rel": "press",
              "url": "https://lb.ua/society/2026/12/23/790494_sili_ppo_zbili_33_rosiyski.html"
            },
            {
              "src": "Fakty ICTV",
              "rel": "press",
              "url": "https://fakty.com.ua/ua/ukraine/20261223-rf-vypustyla-po-ukrayini-ponad-40-raket-i-243-drony-osnovnoyu-tsillyu-stala-kyyivshhyna/"
            },
            {
              "src": "Reuters (AOL)",
              "rel": "press",
              "url": "https://www.aol.com/articles/russia-launches-heavy-missile-attack-090558000.html"
            }
          ],
          "ll": [
            30.52,
            50.45
          ],
          "lieu": "Région de Kyiv",
          "lieu_en": "Kyiv region"
        },
        {
          "date": "2026-12-23",
          "text": "Trêve : le porte-parole du Kremlin, Dmitri Peskov, déclare que la Russie respectera la première trêve de 48 heures si l'Ukraine la respecte aussi, et qu'elle répondra « à grande échelle et sans délai » à toute violation. La trêve doit commencer le 23 décembre à 22 h 01 et s'achever le 25 à la même heure (heure de Bruxelles).",
          "text_en": "Truce: Kremlin spokesman Dmitry Peskov says Russia will observe the first 48-hour truce if Ukraine does too, and will respond \"on a large scale and without delay\" to any violation. The truce is due to start on 23 December at 22:01 and end on the 25th at the same time (Brussels time).",
          "src": "Reuters (AOL)",
          "url": "https://www.aol.com/articles/kremlin-says-russia-stick-holiday-113956000.html",
          "rel": "press",
          "srcs": [
            {
              "src": "Reuters (AOL)",
              "rel": "press",
              "url": "https://www.aol.com/articles/kremlin-says-russia-stick-holiday-113956000.html"
            },
            {
              "src": "Türkiye Today",
              "rel": "press",
              "url": "https://www.turkiyetoday.com/world/kremlin-vows-immediate-large-scale-response-to-any-christmas-truce-breach-3235126"
            }
          ],
          "ll": [
            37.62,
            55.75
          ],
          "lieu": "Moscou",
          "lieu_en": "Moscow"
        },
        {
          "date": "2026-12-23",
          "text": "Russie : le ministère de la Défense affirme avoir abattu 852 drones ukrainiens dans la nuit du 22 au 23 décembre, au-dessus de la région de Moscou, de 17 autres régions et de la Crimée occupée. Le maire de Moscou, Sergueï Sobianine, fait état de 50 drones abattus à l'approche de la capitale depuis minuit. Chiffres non vérifiés de façon indépendante.",
          "text_en": "Russia: the Defence Ministry claims to have shot down 852 Ukrainian drones overnight from 22 to 23 December, over the Moscow region, 17 other regions and occupied Crimea. Moscow mayor Sergei Sobyanin reports 50 drones shot down on approach to the capital since midnight. Figures not independently verified.",
          "src": "Interfax (média russe)",
          "src_en": "Interfax (Russian outlet)",
          "url": "https://www.interfax.ru/russia/1138355",
          "rel": "claim",
          "srcs": [
            {
              "src": "Interfax (média russe)",
              "src_en": "Interfax (Russian outlet)",
              "rel": "press",
              "url": "https://www.interfax.ru/russia/1138355"
            },
            {
              "src": "Vzgliad / Rambler (média russe)",
              "src_en": "Vzglyad / Rambler (Russian outlet)",
              "rel": "press",
              "url": "https://news.rambler.ru/moscow_city/57651546-chislo-sbityh-na-podlete-k-moskve-dronov-vsu-dostiglo-50/"
            }
          ],
          "ll": [
            37.62,
            55.75
          ],
          "lieu": "Moscou",
          "lieu_en": "Moscow"
        },
        {
          "date": "2026-12-23",
          "text": "Dnipropetrovsk : dans la nuit du 22 au 23 décembre, une bombe aérienne russe tue une femme de 58 ans dans la communauté de Tomakivka (district de Nikopol) et une autre attaque blesse un homme de 79 ans dans celle de Sursko-Lytovske (district de Dnipro), selon le chef de l'administration régionale, Oleksandr Hanja. Il fait ensuite état de deux autres morts, dans une voiture près de Synelnykove, rapporte Reuters.",
          "text_en": "Dnipropetrovsk: overnight from 22 to 23 December, a Russian aerial bomb kills a 58-year-old woman in the Tomakivka community (Nikopol district) and another attack injures a 79-year-old man in the Sursko-Lytovske community (Dnipro district), according to the head of the regional administration, Oleksandr Hanzha. He later reports two more deaths, in a car near Synelnykove, according to Reuters.",
          "src": "Dzerkalo Tyjnia (ZN.ua)",
          "url": "https://zn.ua/ukr/war/okupanti-atakuvali-dnipropetrovshchinu-je-zahibla-j-poranenij-poshkodzheno-budinki-ta-avto.html",
          "rel": "press",
          "srcs": [
            {
              "src": "Dzerkalo Tyjnia (ZN.ua)",
              "rel": "press",
              "url": "https://zn.ua/ukr/war/okupanti-atakuvali-dnipropetrovshchinu-je-zahibla-j-poranenij-poshkodzheno-budinki-ta-avto.html"
            },
            {
              "src": "Kamenskoe.city",
              "rel": "press",
              "url": "https://kamenskoe.city/news/view/na-dnipropetrovshhini-zaginula-zhinka-e-postrazhdalij-naslidki-nichnih-atak"
            },
            {
              "src": "Reuters (AOL)",
              "rel": "press",
              "url": "https://www.aol.com/articles/russia-launches-heavy-missile-attack-090558000.html"
            }
          ],
          "ll": [
            34.74,
            47.81
          ],
          "lieu": "Tomakivka (région de Dnipropetrovsk)",
          "lieu_en": "Tomakivka (Dnipropetrovsk region)"
        },
        {
          "date": "2026-12-23",
          "text": "Odessa : la Russie attaque la ville après minuit, puis de nouveau dans la matinée. Des infrastructures et un bâtiment annexe sont endommagés, les fenêtres d'une maison soufflées ; aucun blessé n'est signalé, selon le chef de l'administration militaire de la ville, Serhiy Lysak.",
          "text_en": "Odesa: Russia attacks the city after midnight, then again in the morning. Infrastructure and an outbuilding are damaged and a house's windows blown out; no injuries are reported, according to the head of the city's military administration, Serhii Lysak.",
          "src": "LB.ua",
          "url": "https://lb.ua/society/2026/12/23/790364_rosiya_vid_nochi_obstrilyuvala.html",
          "rel": "press",
          "srcs": [
            {
              "src": "LB.ua",
              "rel": "press",
              "url": "https://lb.ua/society/2026/12/23/790364_rosiya_vid_nochi_obstrilyuvala.html"
            },
            {
              "src": "Glavcom",
              "rel": "press",
              "url": "https://glavcom.ua/country/incidents/balistichna-ataka-na-kijiv-udari-po-odesi-ta-zaporizhzhju-holovne-za-nich-23-hrudnja-1164149.html"
            }
          ],
          "ll": [
            30.72,
            46.48
          ],
          "lieu": "Odessa",
          "lieu_en": "Odesa"
        },
        {
          "date": "2026-12-22",
          "text": "Kyiv : des missiles balistiques russes frappent la capitale dans la soirée. Bilan provisoire du service ukrainien des situations d'urgence le 23 au matin : deux morts et 18 blessés, portés à 20 blessés par la police nationale. Des immeubles, un établissement d'enseignement et des infrastructures sont touchés ; l'électricité, le chauffage et l'eau sont perturbés, notamment sur la rive gauche, selon le maire, Vitali Klitschko.",
          "text_en": "Kyiv: Russian ballistic missiles strike the capital in the evening. Provisional toll from Ukraine's State Emergency Service on the morning of the 23rd: two dead and 18 injured, raised to 20 injured by the National Police. Residential buildings, an educational institution and infrastructure are hit; electricity, heating and water are disrupted, notably on the left bank, according to Mayor Vitali Klitschko.",
          "src": "Ukrainski Novyny",
          "url": "https://ukranews.com/ua/news/1195648-rf-atakuvala-kyiv-balistykoiu-zahynuly-dvoie-liudei",
          "rel": "press",
          "srcs": [
            {
              "src": "Ukrainski Novyny",
              "rel": "press",
              "url": "https://ukranews.com/ua/news/1195648-rf-atakuvala-kyiv-balistykoiu-zahynuly-dvoie-liudei"
            },
            {
              "src": "Al Jazeera (AFP, Reuters)",
              "rel": "press",
              "url": "https://www.aljazeera.com/news/2026/12/23/russia-pounds-ukraines-kyiv-zaporizhzhia-ahead-of-christmas-ceasefire"
            },
            {
              "src": "AP (Yahoo)",
              "rel": "press",
              "url": "https://www.yahoo.com/news/world/articles/10-killed-ukraine-hours-christmas-121310802.html"
            }
          ],
          "ll": [
            30.52,
            50.45
          ],
          "lieu": "Kyiv",
          "lieu_en": "Kyiv"
        },
        {
          "date": "2026-12-22",
          "text": "Zaporijjia : des frappes russes de près de trois heures, dans la soirée, tuent sept personnes et en blessent neuf, dont un enfant, selon le bilan provisoire du ministère ukrainien de l'Intérieur le 23 au matin. Deux immeubles d'habitation et un bâtiment de la Croix-Rouge sont endommagés. Volodymyr Zelensky accuse la Russie de vouloir « couper Zaporijjia en deux ».",
          "text_en": "Zaporizhzhia: Russian strikes lasting nearly three hours in the evening kill seven people and injure nine, including a child, according to the provisional toll from Ukraine's Interior Ministry on the morning of the 23rd. Two residential buildings and a Red Cross building are damaged. Volodymyr Zelensky says Russia \"wants to split Zaporizhzhia in two\".",
          "src": "Al Jazeera (AFP, Reuters)",
          "url": "https://www.aljazeera.com/news/2026/12/23/russia-pounds-ukraines-kyiv-zaporizhzhia-ahead-of-christmas-ceasefire",
          "rel": "press",
          "srcs": [
            {
              "src": "Al Jazeera (AFP, Reuters)",
              "rel": "press",
              "url": "https://www.aljazeera.com/news/2026/12/23/russia-pounds-ukraines-kyiv-zaporizhzhia-ahead-of-christmas-ceasefire"
            },
            {
              "src": "ArmyInform",
              "rel": "press",
              "url": "https://armyinform.com.ua/2026/12/23/kilkist-zagyblyh-vnaslidok-rosijskyh-udariv-po-zaporizhzhyu-zrosla-do-7/"
            }
          ],
          "ll": [
            35.14,
            47.84
          ],
          "lieu": "Zaporijjia",
          "lieu_en": "Zaporizhzhia"
        },
        {
          "date": "2026-12-22",
          "text": "Volodymyr Zelensky annonce s'être entretenu par téléphone avec Donald Trump. Il dit préparer le cessez-le-feu des fêtes, compter sur le retour prochain de 700 Ukrainiens de plus et attendre bientôt des intercepteurs de défense aérienne, sans préciser de quantité ni de date.",
          "text_en": "Volodymyr Zelensky announces he has spoken with Donald Trump by phone. He says Ukraine is preparing for the holiday ceasefire, is counting on another 700 Ukrainians returning in the near future and expects air defence interceptors soon, without giving quantities or a date.",
          "src": "Mediaite",
          "url": "https://www.mediaite.com/media/news/zelensky-reveals-holiday-greetings-phone-call-with-trump-amid-shaky-relationship/",
          "rel": "press",
          "srcs": [
            {
              "src": "Mediaite",
              "rel": "press",
              "url": "https://www.mediaite.com/media/news/zelensky-reveals-holiday-greetings-phone-call-with-trump-amid-shaky-relationship/"
            },
            {
              "src": "Xinhua (agence d'État chinoise)",
              "src_en": "Xinhua (Chinese state agency)",
              "rel": "press",
              "url": "https://english.news.cn/20261223/3942c31f363b499a8ea474974544ed9e/c.html"
            }
          ]
        },
        {
          "date": "2026-12-21",
          "text": "Garanties de sécurité : dans une déclaration écrite à Politico, l'émissaire américain Jared Kushner indique que les États-Unis n'envisageront une garantie d'après-guerre à l'Ukraine qu'une fois connu un « cadre » convenu entre l'Europe et la Russie pour prévenir de futurs conflits. Le 22, des responsables européens de la défense cités anonymement rejettent ce lien ; Kyiv rappelle que la Coalition des volontaires exclut tout accord de sécurité élargi tant que la guerre se poursuit.",
          "text_en": "Security guarantees: in a written statement to Politico, US envoy Jared Kushner says the United States will consider a post-war guarantee for Ukraine only once a \"framework\" agreed between Europe and Russia to prevent future conflicts is known. On 22 December, European defence officials quoted anonymously reject the linkage; Kyiv points out that the Coalition of the Willing rules out any wider security deal while the war continues.",
          "src": "IntelliNews (d'après Politico)",
          "src_en": "IntelliNews (citing Politico)",
          "url": "https://www.intellinews.com/kushner-tells-europe-to-agree-security-deal-with-russia-before-us-guarantees-ukraine/",
          "rel": "press",
          "srcs": [
            {
              "src": "IntelliNews (d'après Politico)",
              "src_en": "IntelliNews (citing Politico)",
              "rel": "press",
              "url": "https://www.intellinews.com/kushner-tells-europe-to-agree-security-deal-with-russia-before-us-guarantees-ukraine/"
            },
            {
              "src": "Ukrainska Pravda / Yahoo (d'après Politico)",
              "src_en": "Ukrainska Pravda / Yahoo (citing Politico)",
              "rel": "press",
              "url": "https://www.yahoo.com/news/world/articles/european-officials-strongly-critical-kushner-192100267.html"
            }
          ]
        },
        {
          "date": "2026-12-22",
          "text": "Volodymyr Zelensky annonce, vidéo à l'appui, « la première frappe à cent pour cent réussie avec notre propre missile balistique » : un FP-7 du fabricant ukrainien Fire Point, contre une cible militaire russe qu'il ne précise pas. En octobre, il avait annoncé un premier emploi au combat du FP-7 sans dire si une cible avait été touchée. Affirmation non vérifiée de façon indépendante.",
          "text_en": "Volodymyr Zelensky announces, with a video, \"the first 100% effective strike with our own ballistic missile\": an FP-7 made by Ukraine's Fire Point, against a Russian military target he does not specify. In October, he had announced the FP-7's first combat use without saying whether a target had been hit. The claim has not been independently verified.",
          "src": "Euronews",
          "url": "https://www.euronews.com/2026/12/22/zelenskyy-claims-first-strike-on-russian-target-using-domestically-produced-missile",
          "rel": "claim",
          "srcs": [
            {
              "src": "Euronews",
              "rel": "press",
              "url": "https://www.euronews.com/2026/12/22/zelenskyy-claims-first-strike-on-russian-target-using-domestically-produced-missile"
            },
            {
              "src": "Meduza",
              "rel": "press",
              "url": "https://meduza.io/news/2026/12/22/zelenskiy-zayavil-chto-ukraina-vpervye-uspeshno-porazila-tsel-sobstvennoy-ballisticheskoy-raketoy-fp-7"
            }
          ]
        },
        {
          "date": "2026-12-22",
          "text": "Pont de Kertch : les trains de grande ligne restent suspendus sur le pont ; des trains de banlieue, qui y circulent de nouveau depuis le 21 décembre, relient Kertch à Taman et à Anapa, selon les autorités de transport de Crimée installées par Moscou. Le 21, le gouvernement russe avait annoncé le transport par bateau des passagers des trains entre la région de Krasnodar et la Crimée. Le service de sécurité ukrainien (SBU) avait affirmé le 20 avoir mis la voie ferrée hors service.",
          "text_en": "Kerch bridge: long-distance trains remain suspended on the bridge; suburban trains, running across it again since 21 December, link Kerch with Taman and Anapa, according to Crimea's Moscow-installed transport authorities. On 21 December, the Russian government had announced that passengers on trains between the Krasnodar region and Crimea would be carried by boat. Ukraine's Security Service (SBU) had claimed on 20 December to have put the railway out of action.",
          "src": "ForPost (média de Sébastopol)",
          "url": "https://sevastopol.su/news/mintrans-zapustil-cherez-krymskiy-most-dopolnitelnye-prigorodnye-poezda",
          "rel": "press",
          "srcs": [
            {
              "src": "ForPost (média de Sébastopol)",
              "src_en": "ForPost (Sevastopol outlet)",
              "rel": "press",
              "url": "https://sevastopol.su/news/mintrans-zapustil-cherez-krymskiy-most-dopolnitelnye-prigorodnye-poezda"
            },
            {
              "src": "RBC (média russe)",
              "src_en": "RBC (Russian outlet)",
              "rel": "press",
              "url": "https://www.rbc.ru/politics/21/12/2026/6b28eaf2b05ac210876bc6b7"
            },
            {
              "src": "LIGA.net",
              "rel": "press",
              "url": "https://news.liga.net/en/war/news/defense-forces-disabled-the-railway-section-of-the-kerch-bridge"
            }
          ],
          "ll": [
            36.51,
            45.31
          ],
          "lieu": "Pont de Kertch",
          "lieu_en": "Kerch bridge"
        },
        {
          "date": "2026-12-22",
          "text": "Dnipropetrovsk : des attaques russes menées dans la nuit du 21 au 22 décembre contre quatre districts font un mort dans la communauté de Bohdanivka, près de Pavlohrad, et un blessé de 87 ans à Marhanets, selon le chef de l'administration régionale, Oleksandr Hanja.",
          "text_en": "Dnipropetrovsk: overnight Russian attacks from 21 to 22 December on four districts kill one person in the Bohdanivka community, near Pavlohrad, and injure an 87-year-old in Marhanets, according to the head of the regional administration, Oleksandr Hanzha.",
          "src": "Dnipro Operatyvnyi",
          "url": "https://dnepr.express/ua/post/dniprovskij-ta-she-tri-rajoni-poterpali-vid-udariv-yak-minula-nich-na-22-grudnya",
          "rel": "press",
          "srcs": [
            {
              "src": "Dnipro Operatyvnyi",
              "rel": "press",
              "url": "https://dnepr.express/ua/post/dniprovskij-ta-she-tri-rajoni-poterpali-vid-udariv-yak-minula-nich-na-22-grudnya"
            },
            {
              "src": "Focus",
              "rel": "press",
              "url": "https://focus.ua/uk/voennye-novosti/779069-ataki-rf-na-ukrajinu-22-grudnya-ye-zhertvi-ta-ruynuvannya-fokus"
            }
          ],
          "ll": [
            35.87,
            48.53
          ],
          "lieu": "Région de Pavlohrad",
          "lieu_en": "Pavlohrad area"
        },
        {
          "date": "2026-12-22",
          "text": "L'armée de l'air ukrainienne annonce que la Russie a lancé 154 drones depuis le 21 décembre à 18 heures, dont 112 à réaction ; 114 sont abattus ou neutralisés à 8 heures (heure de Kyiv) le 22. Des impacts sont enregistrés sur 19 sites.",
          "text_en": "The Ukrainian Air Force announces that Russia has launched 154 drones since 6 pm on 21 December, 112 of them jet-powered; 114 are shot down or neutralised as of 8 am (Kyiv time) on 22 December. Hits are recorded at 19 sites.",
          "src": "LB.ua",
          "url": "https://lb.ua/society/2026/12/22/790124_vid_vechora_rf_atakuvala_154.html",
          "rel": "press",
          "srcs": [
            {
              "src": "LB.ua",
              "rel": "press",
              "url": "https://lb.ua/society/2026/12/22/790124_vid_vechora_rf_atakuvala_154.html"
            },
            {
              "src": "Censor.net",
              "rel": "press",
              "url": "https://censor.net/ua/news/4039907/nichna-ataka-22-hrudnia-ppo-zbyla-ta-podavyla-114-vorozhykh-bpla"
            }
          ]
        },
        {
          "date": "2026-12-22",
          "text": "Le ministère russe de la Défense affirme avoir abattu 73 drones ukrainiens dans la nuit au-dessus du territoire de Krasnodar, des régions de Briansk, Koursk et Smolensk, de la Crimée occupée et de la mer d'Azov. Chiffre non vérifié de façon indépendante.",
          "text_en": "Russia's Defence Ministry claims to have shot down 73 Ukrainian drones overnight over Krasnodar Krai, the Bryansk, Kursk and Smolensk regions, occupied Crimea and the Sea of Azov. The figure has not been independently verified.",
          "src": "Kuban 24 (média régional russe)",
          "src_en": "Kuban 24 (Russian regional media)",
          "url": "https://kuban24.tv/item/nad-azovskim-morem-kubanyu-i-eshhe-4-regionami-nochyu-22-dekabrya-sbili-73-bpla",
          "rel": "claim"
        },
        {
          "date": "2026-12-21",
          "text": "Kaliningrad : selon une analyse de l'AFP fondée sur des données de suivi aérien, au moins 24 vols militaires ont relié l'enclave à la Russie continentale en décembre, contre 6 à 9 par mois habituellement ; un avion-cargo An-124 a volé au moins une fois tous les quatre jours. Les données ne disent rien de la cargaison ni des effectifs transportés.",
          "text_en": "Kaliningrad: according to an AFP analysis based on flight-tracking data, at least 24 military flights linked the exclave with mainland Russia in December, compared with 6 to 9 a month usually; an An-124 cargo aircraft flew at least once every four days. The data say nothing about the cargo or personnel carried.",
          "src": "Kyiv Post (AFP)",
          "url": "https://www.kyivpost.com/post/93602",
          "rel": "press",
          "srcs": [
            {
              "src": "Kyiv Post (AFP)",
              "rel": "press",
              "url": "https://www.kyivpost.com/post/93602"
            }
          ],
          "ll": [
            20.51,
            54.71
          ],
          "lieu": "Kaliningrad",
          "lieu_en": "Kaliningrad"
        },
        {
          "date": "2026-12-21",
          "text": "Zaporijjia : les attaques russes tuent six personnes et en blessent 17 en 24 heures dans la région, selon les autorités locales. Volodymyr Zelensky déclare que les frappes de drones et de bombes aériennes contre la ville ont été multipliées ; selon le gouverneur Mykhaïlo Semikine, les ponts reliant les deux rives sont visés.",
          "text_en": "Zaporizhzhia: Russian attacks kill six people and injure 17 in 24 hours in the region, according to local authorities. Volodymyr Zelensky says drone and aerial bomb strikes on the city have increased severalfold; according to Governor Mykhailo Semikin, the bridges linking the two banks are being targeted.",
          "src": "Kyiv Independent",
          "url": "https://kyivindependent.com/russian-attacks-kill-6-injure-26-across-ukraine-over-past-day-as-moscow-continues-devastating-strikes-on-zaporizhzhia/",
          "rel": "press",
          "srcs": [
            {
              "src": "Kyiv Independent",
              "rel": "press",
              "url": "https://kyivindependent.com/russian-attacks-kill-6-injure-26-across-ukraine-over-past-day-as-moscow-continues-devastating-strikes-on-zaporizhzhia/"
            },
            {
              "src": "Arab News (AFP)",
              "rel": "press",
              "url": "https://www.arabnews.com/world/russian-attacks-on-zaporizhzhia-up-severalfold-zelensky-says-3017340"
            }
          ],
          "ll": [
            35.14,
            47.84
          ],
          "lieu": "Zaporijjia",
          "lieu_en": "Zaporizhzhia"
        },
        {
          "date": "2026-12-21",
          "text": "Trêves des fêtes : interrogé sur la proposition ukrainienne d'un cessez-le-feu continu jusqu'au 8 janvier, le porte-parole du Kremlin, Dmitri Peskov, dit ne pas en avoir connaissance : « Pour l'instant, nous partons du principe qu'il y aura trois périodes de cessez-le-feu ».",
          "text_en": "Holiday truces: asked about Ukraine's proposal for a continuous ceasefire until 8 January, Kremlin spokesman Dmitry Peskov says he is unaware of it: \"For now, we are proceeding on the assumption that there will be three ceasefire periods\".",
          "src": "TASS (agence d'État russe)",
          "url": "https://tass.com/politics/2238855",
          "rel": "press",
          "src_en": "TASS (Russian state agency)",
          "ll": [
            37.62,
            55.75
          ],
          "lieu": "Moscou",
          "lieu_en": "Moscow"
        },
        {
          "date": "2026-12-21",
          "text": "Roumanie : selon une source gouvernementale roumaine anonyme citée par Reuters, des alliés de l'OTAN ont envoyé ces deux dernières semaines des équipements de brouillage et d'interception de drones, qui devraient être opérationnels en janvier. Les pays fournisseurs ne sont pas nommés ; pas d'annonce officielle.",
          "text_en": "Romania: according to an unnamed Romanian government source quoted by Reuters, NATO allies have sent drone-jamming and interception equipment over the past two weeks, expected to be operational in January. The supplying countries are not named; there has been no official announcement.",
          "src": "Spotmedia (d'après Reuters)",
          "url": "https://spotmedia.ro/en/news/news/the-nato-decision-after-the-attacks-on-commercial-ships-in-the-black-sea-combat-systems-deployed-in-romania",
          "rel": "claim",
          "src_en": "Spotmedia (citing Reuters)",
          "ll": [
            26.1,
            44.43
          ],
          "lieu": "Roumanie",
          "lieu_en": "Romania"
        },
        {
          "date": "2026-12-19",
          "text": "F-16 : selon la radio-télévision publique néerlandaise NOS, qui cite des sources anonymes, les Pays-Bas envisagent d'assurer une partie de la maintenance des F-16 ukrainiens sur la base de Woensdrecht, au plus tôt au printemps, en raison de retards chez l'entreprise belge Sabena. Plus de 20 appareils y attendraient une révision. Dans une lettre au Parlement, le ministère de la Défense indique que la question est à l'étude ; aucune décision n'est prise.",
          "text_en": "F-16s: according to Dutch public broadcaster NOS, citing unnamed sources, the Netherlands is considering carrying out part of the maintenance of Ukrainian F-16s at Woensdrecht air base, in the spring at the earliest, because of delays at the Belgian company Sabena. More than 20 aircraft are reportedly awaiting overhaul there. In a letter to Parliament, the Defence Ministry says the matter is under review; no decision has been taken.",
          "src": "LIGA.net (d'après NOS)",
          "url": "https://news.liga.net/en/war/news/nos-the-netherlands-may-take-on-maintenance-of-f-16s-from-ukraine-due-to-belgiums-delay",
          "rel": "press",
          "srcs": [
            {
              "src": "LIGA.net (d'après NOS)",
              "src_en": "LIGA.net (via NOS)",
              "rel": "press",
              "url": "https://news.liga.net/en/war/news/nos-the-netherlands-may-take-on-maintenance-of-f-16s-from-ukraine-due-to-belgiums-delay"
            },
            {
              "src": "The Defense Post",
              "rel": "press",
              "url": "https://thedefensepost.com/2026/12/19/netherlands-explores-domestic-maintenance-for-ukrainian-f-16-fleet/"
            }
          ]
        },
        {
          "date": "2026-12-18",
          "text": "Des drones frappent trois navires de commerce dans les eaux territoriales roumaines, près de Sulina, à l'embouchure du Danube : l'Oris Sofi (Panama, en route vers le port ukrainien d'Izmaïl), le GMA Sultan (Togo) et le Queen B II (Chypre). Incendies à bord, le capitaine de l'Oris Sofi est blessé. Le 19, le président Nicușor Dan affirme que ce sont « sans aucun doute » des drones russes lancés depuis la Crimée ; la Russie dément toute implication. Le ministère roumain de la Défense indique que des F-16 ont abattu le 19 un drone entré dans l'espace aérien roumain.",
          "text_en": "Drones strike three merchant ships in Romanian territorial waters near Sulina, at the mouth of the Danube: the Oris Sofi (Panama, bound for Ukraine's port of Izmail), the GMA Sultan (Togo) and the Queen B II (Cyprus). Fires broke out on board; the Oris Sofi's captain was injured. On 19 December, President Nicușor Dan says they were \"without a doubt\" Russian drones launched from Crimea; Russia denies any involvement. Romania's defence ministry says F-16s shot down a drone that entered Romanian airspace on 19 December.",
          "src": "AP (ABC News)",
          "url": "https://abcnews.com/International/wireStory/romanian-president-blames-russia-drone-attacks-3-ships-139059914",
          "rel": "press",
          "srcs": [
            {
              "src": "AP (ABC News)",
              "rel": "press",
              "url": "https://abcnews.com/International/wireStory/romanian-president-blames-russia-drone-attacks-3-ships-139059914"
            },
            {
              "src": "Kyiv Independent",
              "rel": "press",
              "url": "https://kyivindependent.com/drones-strike-3-ships-off-romanias-black-sea-coast/"
            }
          ],
          "ll": [
            29.66,
            45.16
          ],
          "lieu": "Sulina (Roumanie)",
          "lieu_en": "Sulina (Romania)"
        },
        {
          "date": "2026-12-18",
          "text": "Volodymyr Zelensky déclare que Kyiv propose de poursuivre à Abou Dhabi les pourparlers tripartites avec les États-Unis et la Russie et s'attend à une réunion « après les fêtes du Nouvel An », si Washington la soutient. Il indique que l'Ukraine respectera les trêves des fêtes par réciprocité, y compris en mer Noire, et que Kyiv a proposé un cessez-le-feu continu du 24 décembre au 8 janvier, sans signal positif de Moscou à ce stade.",
          "text_en": "Volodymyr Zelensky says Kyiv proposes continuing the trilateral talks with the United States and Russia in Abu Dhabi and expects a meeting \"after the New Year holidays\", if Washington backs it. He says Ukraine will observe the holiday truces on a reciprocal basis, including in the Black Sea, and that Kyiv has proposed a continuous ceasefire from 24 December to 8 January, with no positive signal from Moscow so far.",
          "src": "Kyiv Post",
          "url": "https://www.kyivpost.com/post/93411",
          "rel": "press",
          "srcs": [
            {
              "src": "Kyiv Post",
              "rel": "press",
              "url": "https://www.kyivpost.com/post/93411"
            },
            {
              "src": "The Defense Post (d'après Ukrinform)",
              "src_en": "The Defense Post (citing Ukrinform)",
              "rel": "press",
              "url": "https://thedefensepost.com/2026/12/19/zelensky-wants-holiday-ceasefires-with-russia-extended-beyond-january-8/"
            }
          ]
        },
        {
          "date": "2026-12-17",
          "text": "Le porte-parole du Kremlin, Dmitri Peskov, déclare à Interfax que les trêves des fêtes s'appliqueront aussi à la mer Noire, « à condition, bien sûr, que l'Ukraine n'y mène aucune frappe ». Plus tôt le même jour, il avait relevé que l'annonce du ministère russe de la Défense ne mentionnait pas la mer Noire.",
          "text_en": "Kremlin spokesman Dmitry Peskov tells Interfax that the holiday truces will also apply to the Black Sea, \"provided, of course, that Ukraine doesn't carry out any strikes there\". Earlier the same day, he had noted that the Russian defence ministry's announcement did not mention the Black Sea.",
          "src": "The Moscow Times",
          "url": "https://www.themoscowtimes.com/2026/12/17/reversing-course-kremlin-says-holiday-ceasefire-includes-black-sea-a812550",
          "rel": "press"
        },
        {
          "date": "2026-12-15",
          "text": "Kaliningrad : selon le renseignement militaire ukrainien (HUR), cité par Volodymyr Zelensky, la Russie prévoit d'y créer une armée interarmes de plus de 40 000 hommes ; une source russe affirme qu'environ 3 000 militaires y ont été acheminés par avion depuis le 9 décembre. L'ISW juge que Moscou n'a très probablement pas 40 000 soldats disponibles : il devrait les prélever sur des secteurs du front comme le nord des régions de Soumy et de Kharkiv. L'ISW n'a pas constaté de redéploiement significatif.",
          "text_en": "Kaliningrad: according to Ukraine's military intelligence (HUR), cited by Volodymyr Zelensky, Russia plans to create a combined-arms army of over 40,000 troops there; a Russian source claims about 3,000 servicemembers have been flown in since 9 December. ISW assesses that Moscow very likely lacks 40,000 uncommitted troops and would have to draw them from front sectors such as northern Sumy and Kharkiv oblasts. ISW has not observed a significant redeployment.",
          "src": "ISW",
          "url": "https://understandingwar.org/research/russia-ukraine/russian-offensive-campaign-assessment-december-15-2026/",
          "rel": "analyse",
          "ll": [
            20.51,
            54.71
          ],
          "lieu": "Kaliningrad",
          "lieu_en": "Kaliningrad"
        },
        {
          "date": "2026-12-15",
          "text": "Frappe russe de missiles balistiques sur Kyiv dans la soirée : selon le maire Vitali Klitschko, 7 morts et 12 blessés ; le quartier d'Obolon est touché et le chauffage menacé dans les quartiers d'Obolon et de Podil.",
          "text_en": "Russian ballistic missile strike on Kyiv in the evening: according to Mayor Vitali Klitschko, 7 killed and 12 injured; the Obolon district is hit and heating is at risk in the Obolon and Podil districts.",
          "src": "Ukrainska Pravda",
          "url": "https://www.pravda.com.ua/eng/news/2026/12/15/8067939/",
          "rel": "press",
          "ll": [
            30.52,
            50.45
          ],
          "lieu": "Kyiv",
          "lieu_en": "Kyiv"
        },
        {
          "date": "2026-12-14",
          "text": "Le ministère russe de la Défense annonce la suspension de toutes les frappes sur l'Ukraine du 24 décembre à 0 h 01 au 26 décembre à 0 h 01 (heure de Moscou), puis du 31 décembre au 2 janvier et du 6 au 8 janvier, après un appel de Donald Trump à Vladimir Poutine.",
          "text_en": "The Russian defence ministry announces a halt to all strikes on Ukraine from 00:01 on 24 December to 00:01 on 26 December (Moscow time), then from 31 December to 2 January and from 6 to 8 January, after a call from Donald Trump to Vladimir Putin.",
          "src": "Euronews",
          "url": "https://www.euronews.com/2026/12/14/russian-defence-ministry-confirms-holiday-ceasefires",
          "rel": "press",
          "ll": [
            37.62,
            55.75
          ],
          "lieu": "Moscou",
          "lieu_en": "Moscow"
        },
        {
          "date": "2026-12-14",
          "text": "G20 de Doral (Floride) : intervenant en vidéo, Vladimir Poutine nie toute invasion de l'Ukraine et critique les sanctions ; Emmanuel Macron, Friedrich Merz et Andy Burnham l'appellent à mettre fin à la guerre. Volodymyr Zelensky n'était pas invité.",
          "text_en": "G20 in Doral (Florida): speaking by video, Vladimir Putin denies any invasion of Ukraine and criticises sanctions; Emmanuel Macron, Friedrich Merz and Andy Burnham urge him to end the war. Volodymyr Zelensky was not invited.",
          "src": "Malay Mail",
          "url": "https://www.malaymail.com/news/world/2026/12/15/putin-denies-invasion-in-rare-g20-video-call-as-leaders-condemn-ukraine-war/247220",
          "rel": "press",
          "ll": [
            -80.36,
            25.82
          ],
          "lieu": "Doral",
          "lieu_en": "Doral"
        },
        {
          "date": "2026-12-15",
          "text": "Kyiv et Moscou échangent 500 prisonniers de guerre de chaque côté au Bélarus : première étape du plus grand échange de la guerre, convenu à Abou Dhabi les 10 et 11 novembre. Volodymyr Zelensky annonce d'autres étapes « dans les prochains jours ».",
          "text_en": "Kyiv and Moscow exchange 500 prisoners of war on each side in Belarus: the first stage of the largest exchange of the war, agreed in Abu Dhabi on 10-11 November. Volodymyr Zelensky says further stages are expected \"in the coming days\".",
          "src": "Kyiv Independent",
          "url": "https://kyivindependent.com/ukraine-returns-500-pows-on-1st-day-of-largest-exchange-of-this-war-with-russia/",
          "rel": "press",
          "ll": [
            30.98,
            52.44
          ],
          "lieu": "Région de Gomel",
          "lieu_en": "Gomel region"
        },
        {
          "date": "2026-12-15",
          "text": "La « Déclaration de Doral » du G20, publiée par la Maison-Blanche, ne mentionne pas l'Ukraine : elle évoque seulement des « guerres et conflits en cours » et la liberté de navigation, notamment en mer Noire. Le Brésil ne figure pas parmi les signataires.",
          "text_en": "The G20 \"Doral Declaration\", released by the White House, does not mention Ukraine: it refers only to \"ongoing wars and conflicts\" and freedom of navigation, including in the Black Sea. Brazil is not among the signatories.",
          "src": "Maison-Blanche",
          "url": "https://www.whitehouse.gov/presidential-actions/2026/12/doral-declaration/",
          "rel": "off",
          "ll": [
            -80.36,
            25.82
          ],
          "lieu": "Doral",
          "lieu_en": "Doral",
          "src_en": "White House"
        },
        {
          "date": "2026-12-15",
          "text": "La commission d'enquête internationale indépendante de l'ONU sur l'Ukraine conclut que la Russie a commis le crime contre l'humanité de persécution en imposant son système scolaire et l'éducation militaro-patriotique dans les zones occupées, ainsi que le crime de guerre de traitement inhumain (161 entretiens).",
          "text_en": "The UN Independent International Commission of Inquiry on Ukraine concludes that Russia committed the crime against humanity of persecution by imposing its school system and military-patriotic education in occupied areas, as well as the war crime of inhuman treatment (161 interviews).",
          "src": "HCDH (ONU)",
          "url": "https://www.ohchr.org/en/press-releases/2026/12/un-commission-russian-authorities-committed-crime-against-humanity",
          "rel": "off",
          "ll": [
            6.14,
            46.2
          ],
          "lieu": "Genève",
          "lieu_en": "Geneva",
          "src_en": "OHCHR (UN)"
        },
        {
          "date": "2026-12-16",
          "text": "Emmanuel Macron réunit à Paris, avec Volodymyr Zelensky, la coalition chargée d'aider l'Ukraine à se protéger des missiles balistiques russes (réunion annoncée le 10 décembre).",
          "text_en": "Emmanuel Macron convenes in Paris, with Volodymyr Zelensky, the coalition set up to help Ukraine protect itself against Russian ballistic missiles (meeting announced on 10 December).",
          "src": "Reuters (The Star)",
          "url": "https://www.thestar.com.my/news/world/2026/12/11/missile-defence-coalition-to-meet-in-paris-on-wednesday-macron-says",
          "rel": "press",
          "ll": [
            2.35,
            48.86
          ],
          "lieu": "Paris",
          "lieu_en": "Paris"
        },
        {
          "date": "2026-12-16",
          "text": "Coalition antibalistique réunie à l'Élysée avec Volodymyr Zelensky. Calendrier présenté par l'Élysée pour l'intercepteur Freyja : premier tir fin 2026 ou début 2027, essais d'interception mi-2027, confirmation du concept industriel et début de production fin 2027 ; un représentant de l'état-major particulier le juge « extrêmement ambitieux ». La coalition, créée le 13 juillet, compte 11 membres selon l'Élysée.",
          "text_en": "Anti-ballistic coalition meets at the Élysée with Volodymyr Zelensky. Timetable presented by the Élysée for the Freyja interceptor: first firing in late 2026 or early 2027, interception tests in mid-2027, confirmation of the industrial concept and start of production in late 2027; a representative of the president's military staff calls it \"extremely ambitious\". The coalition, created on 13 July, has 11 members according to the Élysée.",
          "src": "Ukrinform",
          "rel": "press",
          "url": "https://www.ceskenoviny.cz/ukrinform/ukrajinsky/zprava.php?id=1472151",
          "ll": [
            2.35,
            48.87
          ],
          "lieu": "Paris",
          "lieu_en": "Paris"
        },
        {
          "date": "2026-12-16",
          "text": "Deuxième étape de l'échange : 502 soldats ukrainiens rentrent, soit 1 002 en deux jours, annonce Volodymyr Zelensky. Les émissaires américains Steve Witkoff et Jared Kushner sont présents à la frontière ukraino-bélarusse ; selon S. Witkoff, l'échange complet doit concerner 3 404 personnes. Selon Davyd Arakhamia, un accord préliminaire porte sur environ 700 personnes de plus avant la fin de l'année.",
          "text_en": "Second stage of the exchange: 502 Ukrainian soldiers return, 1,002 over two days, Volodymyr Zelensky announces. US envoys Steve Witkoff and Jared Kushner are present at the Ukraine-Belarus border; according to S. Witkoff, the full exchange is to cover 3,404 people. According to Davyd Arakhamia, a preliminary agreement covers about 700 more people before the end of the year.",
          "src": "Militarnyi",
          "rel": "press",
          "url": "https://militarnyi.com/en/news/ukraine-brings-home-502-more-defenders/",
          "ll": [
            30.98,
            51.9
          ],
          "lieu": "Frontière ukraino-bélarusse",
          "lieu_en": "Ukraine-Belarus border"
        },
        {
          "date": "2026-12-17",
          "text": "À Bruxelles, Volodymyr Zelensky et Ursula von der Leyen signent le protocole d'accord sur un partenariat stratégique UE-Ukraine dans l'industrie de défense (achats conjoints, production de moyens contre les drones et les missiles, contribution supplémentaire possible d'un milliard d'euros d'ici fin 2027). Il rencontre aussi António Costa, puis Mark Rutte à l'OTAN. La veille au soir, sur X, il jugeait « absurde » l'affirmation de Donald Trump selon laquelle il ne veut pas la paix : « Cela montre qu'il prend le parti de la Russie ».",
          "text_en": "In Brussels, Volodymyr Zelensky and Ursula von der Leyen sign the memorandum of understanding on an EU-Ukraine strategic defence industrial partnership (joint procurement, production of counter-drone and counter-missile capabilities, a possible additional €1 billion by the end of 2027). He also meets António Costa, then Mark Rutte at NATO. The previous evening, on X, he called Donald Trump's claim that he does not want peace \"nonsense\": \"It shows that he is taking Russia's side.\"",
          "src": "Présidence ukrainienne",
          "src_en": "Office of the President of Ukraine",
          "rel": "off",
          "url": "https://www.president.gov.ua/en/news/ukrayina-ta-yevrosoyuz-pidpisali-memorandum-pro-strategichne-107861",
          "ll": [
            4.35,
            50.85
          ],
          "lieu": "Bruxelles",
          "lieu_en": "Brussels"
        },
        {
          "date": "2026-12-19",
          "text": "Mer Noire : vers 16 h, des F-16 roumains abattent au-dessus de la mer Noire un drone entré dans l'espace aérien roumain, annonce le ministère roumain de la Défense, sans préciser son type ni son origine. La porte-parole de l'OTAN, Allison Hart, assure que l'Alliance reste aux côtés de la Roumanie après les frappes du 18 décembre près de Sulina, sans les attribuer formellement à la Russie.",
          "text_en": "Black Sea: at around 4 p.m., Romanian F-16s shoot down over the Black Sea a drone that had entered Romanian airspace, Romania's defence ministry announces, without specifying its type or origin. NATO spokesperson Allison Hart says the Alliance stands by Romania after the 18 December strikes near Sulina, without formally attributing them to Russia.",
          "src": "Kyiv Post",
          "url": "https://www.kyivpost.com/post/93479",
          "rel": "press"
        },
        {
          "date": "2026-12-20",
          "text": "Crimée : nouvelle attaque ukrainienne contre le pont de Kertch, la deuxième en trois jours. Le chef de l'administration installée par Moscou, Sergueï Aksionov, fait état de plus de 200 drones et missiles et de la suspension du trafic ; l'armée ukrainienne confirme une « attaque massive » de drones. L'ampleur des dégâts n'est pas vérifiable de façon indépendante.",
          "text_en": "Crimea: new Ukrainian attack on the Kerch bridge, the second in three days. The Moscow-installed head of Crimea, Sergei Aksyonov, reports more than 200 drones and missiles and the suspension of traffic; the Ukrainian army confirms a \"mass attack\" by drones. The extent of the damage cannot be independently verified.",
          "src": "ABC News (AFP)",
          "url": "https://www.abc.net.au/news/2026-12-21/ukraine-hits-crimea-bridge-again/107522344",
          "rel": "press",
          "ll": [
            36.51,
            45.3
          ],
          "lieu": "Pont de Crimée (Kertch)",
          "lieu_en": "Crimean Bridge (Kerch)"
        }
      ]
    },
    {
      "id": "ukraine-financement",
      "map": {
        "start": "2025-12-01",
        "legend": [
          [
            "fillGreen",
            "Bénéficiaire du prêt de l'UE",
            "Recipient of the EU loan"
          ],
          [
            "hatchRed",
            "Avoirs de la Banque centrale gelés",
            "Central Bank assets frozen"
          ],
          [
            "eu",
            "Union européenne (prêt sur emprunt commun)",
            "European Union (loan funded by joint borrowing)"
          ],
          [
            "star",
            "Décision du Conseil européen",
            "European Council decision"
          ]
        ],
        "statuses": {
          "643": [
            {
              "from": "2025-12-12",
              "s": "hatchRed"
            }
          ],
          "804": [
            {
              "from": "2025-12-19",
              "s": "fillGreen"
            }
          ]
        },
        "stars": [
          {
            "name": "Bruxelles",
            "ll": [
              4.383,
              50.843
            ],
            "from": "2025-12-19",
            "name_en": "Brussels"
          }
        ],
        "callouts": [
          {
            "anchor": [
              31,
              49.2
            ],
            "box": [
              790,
              250,
              200
            ],
            "title": "Ukraine",
            "items": [
              {
                "from": "2025-12-19",
                "d": "19/12/2025",
                "t": "Prêt de l'UE de 90 Md€ pour 2026-2027, financé par un emprunt européen.",
                "t_en": "EU loan of €90bn for 2026-2027, funded by European borrowing."
              },
              {
                "from": "2026-06-25",
                "d": "25/06/2026",
                "t": "Premiers versements : 3,2 Md€ d'aide budgétaire, puis 3,9 Md€ pour des drones.",
                "t_en": "First payments: €3.2bn in budget support, then €3.9bn for drones."
              },
              {
                "from": "2026-12-04",
                "d": "04/12/2026",
                "t": "19,9 Md€ versés au titre de la défense.",
                "t_en": "€19.9bn paid for defence."
              }
            ],
            "title_en": "Ukraine"
          },
          {
            "anchor": [
              38,
              56
            ],
            "box": [
              790,
              40,
              200
            ],
            "title": "Russie",
            "items": [
              {
                "from": "2025-12-12",
                "d": "12/12/2025",
                "t": "Avoirs de la Banque centrale gelés jusqu'à la fin de la guerre et au versement de réparations.",
                "t_en": "Central Bank assets frozen until the end of the war and the payment of reparations."
              }
            ],
            "title_en": "Russia"
          },
          {
            "anchor": [
              4.383,
              50.843
            ],
            "box": [
              15,
              300,
              210
            ],
            "title": "Bruxelles",
            "items": [
              {
                "from": "2025-12-19",
                "d": "19/12/2025",
                "t": "Prêt de réparations fondé sur les avoirs russes non retenu ; la Commission poursuit le travail.",
                "t_en": "Reparations loan based on Russian assets not adopted; the Commission continues the work."
              },
              {
                "from": "2026-11-18",
                "d": "18/11/2026",
                "t": "Proposition d'un prêt de 45 Md€ pour 2027, remboursable après réparations russes.",
                "t_en": "Proposed €45bn loan for 2027, repayable after Russian reparations."
              }
            ],
            "title_en": "Brussels"
          }
        ]
      },
      "zones": [
        "804",
        "643"
      ],
      "places": [
        {
          "name": "Bruxelles — Conseil européen",
          "lat": 50.8427,
          "lon": 4.383,
          "name_en": "Brussels — European Council"
        }
      ],
      "title": "Financement de l'Ukraine et avoirs russes gelés",
      "status": "actif",
      "since": "2025-12-12",
      "updated": "2026-12-31",
      "change": [
        "Soutien de 45 milliards pour 2027 (31/12) : pas d'accord avant la fin de l'année ; les dirigeants en rediscutent à partir du 21 janvier.",
        "Production d'armement (29/12) : Kyiv approuve un projet d'accord avec la Commission pour y consacrer 1 milliard d'euros du prêt de soutien, au titre de 2027.",
        "Prêt de soutien (22/12) : l'UE verse près de 10 milliards d'euros, dont 8,37 milliards pour la défense ; plus de 44,7 milliards versés sur les 45 prévus en 2026.",
        "FMI (22/12) : environ 1,6 milliard de dollars approuvé pour l'Ukraine ; total décaissé d'environ 3,9 milliards.",
        "Facilité pour l'Ukraine (17/12) : l'UE verse 2,9 milliards d'euros, dont 2,2 milliards au titre du prêt de soutien."
      ],
      "watch": [
        "Signature de l'accord entre Kyiv et la Commission sur le milliard d'euros destiné à la production d'armement (date à déterminer)",
        "Examen par le Conseil et le Parlement de la proposition de 45 Md€ pour 2027",
        "Sommet européen du 21 janvier 2027 sur le budget 2028-2034, auquel certains États lient le soutien de 2027",
        "Reliquat de 256 M€ de 2026, lié à des réformes restant à achever par l'Ukraine"
      ],
      "events": [
        {
          "date": "2026-12-31",
          "text": "L'année s'achève sans accord des États membres sur le soutien de 45 milliards d'euros à l'Ukraine pour 2027. Les dirigeants doivent reprendre la discussion à partir du 21 janvier, avec celle du budget 2028-2034. La Hongrie, la Tchéquie et la Slovaquie refusent de garantir de nouveaux emprunts pour Kyiv.",
          "text_en": "The year ends without an agreement among member states on the €45 billion support to Ukraine for 2027. Leaders are due to resume the discussion from 21 January, along with that on the 2028-2034 budget. Hungary, Czechia and Slovakia refuse to guarantee new borrowing for Kyiv.",
          "src": "EU Insider",
          "rel": "press",
          "url": "https://www.euinsider.eu/news/lithuania-eu-council-presidency-inherits-stalled-files-2027",
          "srcs": [
            {
              "src": "EU Insider",
              "rel": "press",
              "url": "https://www.euinsider.eu/news/lithuania-eu-council-presidency-inherits-stalled-files-2027"
            }
          ]
        },
        {
          "date": "2026-12-29",
          "text": "L'Ukraine affectera 1 milliard d'euros de l'enveloppe 2027 du prêt de soutien européen à la production d'armement : le gouvernement approuve le projet d'accord avec la Commission. Les fonds passeront par le volet ukrainien du programme européen pour l'industrie de la défense (EDIP) et viseront la défense aérienne et antimissile, les missiles et munitions, les drones et la lutte antidrones.",
          "text_en": "Ukraine will allocate €1 billion of its 2027 funding under the EU's Ukraine Support Loan to weapons production: the government approves the draft agreement with the Commission. The money will go through the Ukrainian strand of the European Defence Industry Programme (EDIP) and target air and missile defence, missiles and ammunition, drones and counter-drone systems.",
          "src": "Ministère ukrainien de la Défense",
          "src_en": "Ukrainian Ministry of Defence",
          "rel": "off",
          "url": "https://mod.gov.ua/en/news/1-billion-from-the-eu-defence-loan-to-go-towards-weapons-for-ukraine-s-defence-forces",
          "srcs": [
            {
              "src": "Ministère ukrainien de la Défense",
              "src_en": "Ukrainian Ministry of Defence",
              "rel": "off",
              "url": "https://mod.gov.ua/en/news/1-billion-from-the-eu-defence-loan-to-go-towards-weapons-for-ukraine-s-defence-forces"
            },
            {
              "src": "Ukrinform",
              "rel": "press",
              "url": "https://www.ukrinform.net/rubric-economy/4200088-ukraine-to-channel-1b-from-eu-loan-into-weapons-production.html"
            }
          ]
        },
        {
          "date": "2026-12-22",
          "text": "La Commission verse près de 10 milliards d'euros au titre du prêt de soutien à l'Ukraine : 8,37 milliards pour la défense (drones, munitions, défense aérienne et antimissile), dixième et dernière tranche de ce volet pour 2026, et 1,45 milliard d'assistance macrofinancière, dernière tranche de l'année. Plus de 44,7 milliards sont ainsi versés sur les 45 prévus en 2026.",
          "text_en": "The Commission disburses nearly €10 billion under the Ukraine Support Loan: €8.37 billion for defence (drones, ammunition, air and missile defence), the tenth and final instalment of this strand for 2026, and €1.45 billion in macro-financial assistance, the final instalment of the year. More than €44.7 billion of the €45 billion planned for 2026 has thus been paid.",
          "src": "Commission européenne, DG DEFIS",
          "src_en": "European Commission, DG DEFIS",
          "url": "https://defence-industry-space.ec.europa.eu/commission-disburses-nearly-eur10-billion-ukraine-under-eur90-billion-ukraine-support-loan-2026-12-22_en",
          "rel": "off",
          "srcs": [
            {
              "src": "Commission européenne, DG DEFIS",
              "src_en": "European Commission, DG DEFIS",
              "rel": "off",
              "url": "https://defence-industry-space.ec.europa.eu/commission-disburses-nearly-eur10-billion-ukraine-under-eur90-billion-ukraine-support-loan-2026-12-22_en"
            },
            {
              "src": "European Pravda",
              "rel": "press",
              "url": "https://www.eurointegration.com.ua/eng/news/2026/12/22/7252665/"
            }
          ]
        },
        {
          "date": "2026-12-22",
          "text": "Le conseil d'administration du FMI achève les deuxième et troisième revues du programme de prêt sur quatre ans et approuve environ 1,6 milliard de dollars pour l'Ukraine ; le total des décaissements atteint environ 3,9 milliards. Tous les critères quantitatifs de fin septembre sont respectés, quatre repères structurels sur six sont atteints. Le FMI prévoit un recul de l'économie ukrainienne de 0,8 % en 2026 et de 1 % en 2027.",
          "text_en": "The IMF Executive Board completes the second and third reviews of the four-year loan programme and approves about $1.6 billion for Ukraine; total disbursements reach about $3.9 billion. All end-September quantitative criteria are met, as are four of six structural benchmarks. The IMF expects Ukraine's economy to shrink by 0.8% in 2026 and 1% in 2027.",
          "src": "Reuters (Investing.com)",
          "url": "https://www.investing.com/news/economy-news/imf-approves-16-billion-for-ukraine-as-russian-attacks-strain-economy-5100875",
          "rel": "press",
          "srcs": [
            {
              "src": "Reuters (Investing.com)",
              "rel": "press",
              "url": "https://www.investing.com/news/economy-news/imf-approves-16-billion-for-ukraine-as-russian-attacks-strain-economy-5100875"
            },
            {
              "src": "Ukrinform",
              "rel": "press",
              "url": "https://www.ukrinform.net/rubric-economy/4198030-ukraine-to-receive-nearly-16-bn-from-imf-koretskyi.html"
            }
          ]
        },
        {
          "date": "2026-12-16",
          "text": "Conseil européen : les dirigeants saluent les versements du prêt de soutien de 90 milliards d'euros et reviendront sur les besoins de financement de l'Ukraine à leur prochaine réunion. António Costa indique qu'une décision sur le soutien supplémentaire pour 2027 et au-delà est attendue au Conseil européen de janvier.",
          "text_en": "European Council: leaders welcome the disbursements from the EUR 90 billion Ukraine Support Loan and will return to Ukraine's financing needs at their next meeting. António Costa says a decision on additional support for 2027 and beyond is expected at the January European Council.",
          "src": "Conseil européen",
          "src_en": "European Council",
          "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/17/remarks-by-president-antonio-costa-at-the-press-conference-following-the-european-council-meeting-of-16-december-2026/",
          "rel": "off",
          "ll": [
            4.35,
            50.85
          ],
          "lieu": "Bruxelles",
          "lieu_en": "Brussels",
          "cit": {
            "t": "And we are now discussing additional support for 2027 and beyond. We expect to take a decision on that at our European Council meeting in January.",
            "lang": "en",
            "fr": "Et nous discutons maintenant d'un soutien supplémentaire pour 2027 et au-delà. Nous prévoyons de prendre une décision à ce sujet lors de notre réunion du Conseil européen de janvier.",
            "who": "António Costa, président du Conseil européen",
            "who_en": "António Costa, President of the European Council"
          }
        },
        {
          "date": "2026-12-11",
          "text": "Le Conseil de l'UE approuve le dixième versement de la facilité pour l'Ukraine : un peu moins de 3 milliards d'euros, dont plus des deux tiers au titre du prêt de soutien à l'Ukraine. La décision fait suite à sept réformes ciblées, auxquelles s'ajoutent quatre étapes jusque-là en suspens et trois étapes achevées en avance. Une fois le versement effectué, l'Ukraine aura reçu plus de 43 milliards d'euros au titre du plan pour l'Ukraine depuis mi-2024.",
          "text_en": "The Council of the EU approves the tenth payment under the Ukraine Facility: just under €3 billion, more than two-thirds of it from the Ukraine Support Loan. The decision follows seven targeted reform steps, plus four previously outstanding steps and three steps completed ahead of schedule. Once paid, Ukraine will have received more than €43 billion under the Ukraine Plan since mid-2024.",
          "src": "Conseil de l'UE (communiqué), via Brussels Times",
          "url": "https://www.brusselstimes.com/2446368/eu-approves-e3b-payment-to-ukraine-amid-stringent-reform-demands",
          "rel": "press"
        },
        {
          "date": "2026-12-10",
          "text": "Le président du Conseil européen, António Costa, reporte la discussion sur le budget pluriannuel 2028-2034 à une réunion des dirigeants dans la seconde moitié de janvier 2027, l'Espagne, dont le gouvernement est démissionnaire, ne pouvant s'engager. Selon des sources européennes, la décision sur le soutien de 45 milliards d'euros à l'Ukraine pour 2027, liée politiquement au budget par certains États, est reportée d'autant. Le sommet des 17 et 18 décembre est réduit à la seule journée du 16.",
          "text_en": "European Council President António Costa postpones the discussion on the 2028-2034 multiannual budget to a leaders' meeting in the second half of January 2027, as Spain's caretaker government cannot commit. According to EU sources, the decision on the €45 billion support for Ukraine in 2027, politically linked to the budget by some member states, is postponed accordingly. The 17-18 December summit is cut to 16 December alone.",
          "src": "Conseil européen ; Eunews",
          "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/10/17-18-december-european-council-statement-by-the-spokesperson-for-the-president-of-the-european-council/",
          "rel": "off"
        },
        {
          "date": "2026-12-04",
          "text": "Neuvième versement du volet défense du prêt de soutien : 1,79 milliard d'euros (drones, munitions, défense aérienne). Le total versé au titre de la défense atteint 19,9 milliards d'euros ; environ 12,2 milliards restent disponibles sur l'enveloppe 2026 du prêt.",
          "src": "Commission européenne, DG DEFIS",
          "url": "https://defence-industry-space.ec.europa.eu/commission-disburses-nearly-eur18-billion-ukraine-drones-ammunition-and-air-and-anti-missile-defence-2026-12-04_en",
          "rel": "off",
          "text_en": "Ninth payment under the defence strand of the support loan: €1.79 billion (drones, ammunition, air defence). Total defence disbursements reach €19.9 billion; about €12.2 billion remains available in the loan's 2026 envelope."
        },
        {
          "date": "2026-11-18",
          "text": "La Commission propose jusqu'à 45 milliards d'euros de soutien supplémentaire pour 2027 (25 Md€ militaires, 20 Md€ d'aide budgétaire), financés par emprunt. L'Ukraine ne rembourserait le principal qu'après avoir reçu des réparations de la Russie ; l'UE se réserve le droit d'utiliser les avoirs russes immobilisés pour rembourser ces prêts.",
          "src": "Commission européenne",
          "url": "https://enlargement.ec.europa.eu/news/commission-proposes-eur45-billion-additional-financial-support-ukraine-2027-2026-11-18_en",
          "rel": "off",
          "text_en": "The Commission proposes up to €45 billion in additional support for 2027 (€25bn military, €20bn budget support), funded by borrowing. Ukraine would repay the principal only after receiving reparations from Russia; the EU reserves the right to use immobilised Russian assets to repay these loans."
        },
        {
          "date": "2026-06-30",
          "text": "Versement de 3,9 milliards d'euros pour l'achat de drones, premier paiement du volet défense.",
          "src": "Commission européenne, DG DEFIS",
          "url": "https://defence-industry-space.ec.europa.eu/eu-defence-industry/ukraine-support-loan_en",
          "rel": "off",
          "text_en": "Payment of €3.9 billion for drone procurement, the first payment under the defence strand."
        },
        {
          "date": "2026-06-25",
          "text": "Premier versement au titre du prêt de 90 milliards d'euros : 3,2 milliards d'euros d'aide budgétaire, annoncés par la présidente de la Commission à Gdańsk.",
          "src": "Euronews",
          "url": "https://www.euronews.com/my-europe/2026/06/25/von-der-leyen-announces-first-payment-to-ukraine-under-90-billion-loan",
          "rel": "press",
          "text_en": "First payment under the €90 billion loan: €3.2 billion in budget support, announced by the Commission President in Gdańsk."
        },
        {
          "date": "2026-04-23",
          "text": "Le Conseil adopte le dernier texte législatif du prêt, conclu en coopération renforcée entre 24 États membres ; 45 milliards d'euros deviennent accessibles pour 2026 (indicativement 60 Md€ pour la défense et 30 Md€ d'aide budgétaire sur 2026-2027).",
          "src": "SEAE",
          "url": "https://www.eeas.europa.eu/delegations/ukraine/council-finalises-%E2%82%AC90-billion-support-loan-ukraine_en",
          "rel": "off",
          "text_en": "The Council adopts the final legislative act for the loan, agreed through enhanced cooperation among 24 Member States; €45 billion becomes available for 2026 (indicatively €60bn for defence and €30bn in budget support over 2026-2027)."
        },
        {
          "date": "2025-12-19",
          "text": "Le Conseil européen décide d'un prêt de 90 milliards d'euros à l'Ukraine pour 2026-2027, financé par un emprunt de l'UE ; le texte est soutenu par 25 chefs d'État ou de gouvernement.",
          "src": "Conseil européen, EUCO 26/25",
          "url": "https://data.consilium.europa.eu/doc/document/ST-26-2025-INIT/en/pdf",
          "rel": "off",
          "text_en": "The European Council decides on a €90 billion loan to Ukraine for 2026-2027, funded by EU borrowing; the text is backed by 25 heads of state or government."
        },
        {
          "date": "2025-12-19",
          "text": "Faute d'accord, le prêt de réparations fondé sur les avoirs russes n'est pas retenu ; la Commission est chargée de poursuivre le travail.",
          "src": "Kyiv Post",
          "url": "https://www.kyivpost.com/post/66567",
          "rel": "press",
          "text_en": "For lack of agreement, the reparations loan based on Russian assets is not adopted; the Commission is tasked with continuing the work."
        },
        {
          "date": "2025-12-12",
          "text": "Un règlement du Conseil prolonge le gel des avoirs de la Banque centrale russe jusqu'à la fin de la guerre et au versement de réparations.",
          "src": "OSW (Varsovie)",
          "url": "https://www.osw.waw.pl/en/publikacje/analyses/2025-12-19/a-bitter-compromise-over-eus-financial-assistance-to-ukraine",
          "rel": "analyse",
          "text_en": "A Council regulation extends the freeze on Russian Central Bank assets until the end of the war and the payment of reparations."
        },
        {
          "date": "2026-12-15",
          "text": "Selon le Financial Times, le conseil d'administration du FMI doit approuver le 22 décembre une tranche de 1,6 milliard de dollars (troisième et quatrième tranches du programme de 8,1 milliards), portant les versements à 3,9 milliards.",
          "text_en": "According to the Financial Times, the IMF Executive Board is due to approve a $1.6 billion tranche on 22 December (third and fourth tranches of the $8.1 billion programme), bringing disbursements to $3.9 billion.",
          "src": "Kyiv Independent (d'après le FT)",
          "src_en": "Kyiv Independent (citing the FT)",
          "rel": "press",
          "url": "https://kyivindependent.com/imf-board-to-sign-1-6-billion-tranche-for-ukraine-next-week-ft-reports/"
        },
        {
          "date": "2026-12-17",
          "text": "La Commission verse 2,9 milliards d'euros à l'Ukraine, dixième versement de la facilité pour l'Ukraine, dont 2,2 milliards au titre du prêt de soutien à l'Ukraine. Le soutien total de l'UE au titre du plan pour l'Ukraine dépasse ainsi 43 milliards d'euros. Un milliard d'euros du prêt de soutien est réaffecté à l'instrument de soutien à l'Ukraine (défense).",
          "text_en": "The Commission disburses €2.9 billion to Ukraine, the tenth payment under the Ukraine Facility, of which €2.2 billion under the Ukraine Support Loan. Total EU support under the Ukraine Plan thus exceeds €43 billion. €1 billion of the Support Loan is shifted to the Ukraine Support Instrument (defence).",
          "src": "Commission européenne, DG ENEST",
          "src_en": "European Commission, DG ENEST",
          "rel": "off",
          "url": "https://enlargement.ec.europa.eu/news/commission-disburses-nearly-eur3-billion-under-ukraine-facility-and-signs-eu-ukraine-defence-2026-12-17_en",
          "ll": [
            4.35,
            50.85
          ],
          "lieu": "Bruxelles",
          "lieu_en": "Brussels"
        }
      ],
      "title_en": "Ukraine funding and frozen Russian assets",
      "change_en": [
        "€45 billion support for 2027 (31/12): no agreement before the end of the year; leaders resume talks from 21 January.",
        "Weapons production (29/12): Kyiv approves a draft agreement with the Commission to devote €1 billion of the Support Loan to it, from 2027 funding.",
        "Support Loan (22/12): the EU disburses nearly €10 billion, of which €8.37 billion for defence; more than €44.7 billion of the €45 billion planned for 2026 has been paid.",
        "IMF (22/12): about $1.6 billion approved for Ukraine; total disbursements of about $3.9 billion.",
        "Ukraine Facility (17/12): the EU disburses EUR 2.9 billion, of which EUR 2.2 billion under the Support Loan."
      ],
      "watch_en": [
        "Signing of the agreement between Kyiv and the Commission on the €1 billion for weapons production (date to be determined)",
        "Council and Parliament review of the €45bn proposal for 2027",
        "EU summit of 21 January 2027 on the 2028-2034 budget, to which some member states link 2027 support",
        "Remaining €256m for 2026, tied to reforms Ukraine has yet to complete"
      ],
      "prospective": {
        "q": "Les États membres s'accorderont-ils sur le soutien de 45 Md€ à l'Ukraine pour 2027 d'ici au 31 décembre 2026 ?",
        "q_en": "Will member states agree on the €45bn support to Ukraine for 2027 by 31 December 2026?",
        "deadline": "2026-12-31",
        "result": {
          "answer": "non",
          "date": "2026-12-31",
          "note": "Aucun accord au 31 décembre 2026 : la décision est renvoyée à la réunion des dirigeants du 21 janvier 2027 (EU Insider).",
          "note_en": "No agreement by 31 December 2026: the decision is deferred to the leaders' meeting of 21 January 2027 (EU Insider)."
        },
        "dates": [
          {
            "d": "2027-01-21",
            "k": "ann",
            "t": "Réunion des dirigeants sur le budget pluriannuel, auquel certains États lient le soutien de 2027, reportée au 21 janvier 2027.",
            "t_en": "Leaders' meeting on the multiannual budget, to which some member states link 2027 support, postponed to 21 January 2027.",
            "src": "Demócrata",
            "url": "https://www.democrata.es/en/international/costa-cites-the-eu-leaders-on-january-21-to-negotiate-the-budget-for-seven-years/",
            "rel": "press"
          },
          {
            "d": "2026-12-31",
            "k": "ann",
            "t": "Date limite pour conclure, selon une source européenne citée par la presse.",
            "t_en": "Deadline to conclude, according to an EU source quoted in the press.",
            "src": "Euromaidan Press",
            "url": "https://euromaidanpress.com/2026/11/27/eu-leaders-push-ukraines-e45-billion-loan-to-december-as-three-of-27-states-hold-out-germanys-merz-ties-the-blocs-budget-to-it/",
            "rel": "press"
          },
          {
            "d": null,
            "k": "tbd",
            "t": "Adoption des textes juridiques par le Conseil.",
            "t_en": "Adoption of the legal texts by the Council."
          }
        ],
        "scen": [
          {
            "t": "Accord à 27 avant le 31 décembre, malgré le report du Conseil européen",
            "t_en": "Agreement among all 27 before 31 December, despite the postponed European Council"
          },
          {
            "t": "Accord sans la participation de certains États, comme pour le prêt de 2026",
            "t_en": "Agreement without some member states taking part, as for the 2026 loan"
          },
          {
            "t": "Pas d'accord en 2026 : décision reportée",
            "t_en": "No agreement in 2026: decision postponed"
          }
        ]
      }
    },
    {
      "id": "elargissement",
      "map": {
        "start": "2026-06-01",
        "legend": [
          [
            "hatchGreen",
            "Candidats : Ukraine, Moldavie",
            "Candidates: Ukraine, Moldova"
          ],
          [
            "outlineOchre",
            "Hongrie : veto levé",
            "Hungary: veto lifted"
          ],
          [
            "outlineRed",
            "Hongrie : blocage",
            "Hungary: blocking"
          ],
          [
            "eu",
            "Union européenne",
            "European Union"
          ],
          [
            "star",
            "Conférences intergouvernementales",
            "Intergovernmental conferences"
          ]
        ],
        "statuses": {
          "348": [
            {
              "from": "2026-06-15",
              "s": "outlineOchre"
            },
            {
              "from": "2026-09-08",
              "s": "outlineRed"
            },
            {
              "from": "2026-10-14",
              "s": "outlineOchre"
            },
            {
              "from": "2026-10-20",
              "s": "outlineRed"
            },
            {
              "from": "2026-11-18",
              "s": "outlineOchre"
            }
          ],
          "498": [
            {
              "from": "2026-06-01",
              "s": "hatchGreen"
            }
          ],
          "804": [
            {
              "from": "2026-06-01",
              "s": "hatchGreen"
            }
          ]
        },
        "stars": [
          {
            "name": "Luxembourg",
            "ll": [
              6.13,
              49.61
            ],
            "from": "2026-10-14",
            "name_en": "Luxembourg"
          }
        ],
        "callouts": [
          {
            "anchor": [
              31,
              49.2
            ],
            "box": [
              790,
              228,
              200
            ],
            "title": "Ukraine et Moldavie",
            "items": [
              {
                "from": "2026-06-15",
                "d": "15/06/2026",
                "t": "Ouverture du premier cluster (« fondamentaux »).",
                "t_en": "Opening of the first cluster (\"fundamentals\")."
              },
              {
                "from": "2026-07-10",
                "d": "10/07/2026",
                "t": "Ouverture du cluster 6, à l'unanimité.",
                "t_en": "Opening of cluster 6, unanimously."
              },
              {
                "from": "2026-11-04",
                "d": "04/11/2026",
                "t": "Commission : conditions remplies pour ouvrir tous les clusters restants.",
                "t_en": "Commission: conditions met to open all remaining clusters."
              },
              {
                "from": "2026-12-18",
                "d": "18/12/2026",
                "t": "Ouverture des clusters 4 et 5 : les six sont ouverts.",
                "t_en": "Clusters 4 and 5 opened: all six are open."
              }
            ],
            "title_en": "Ukraine and Moldova"
          },
          {
            "anchor": [
              19.3,
              47.2
            ],
            "box": [
              15,
              150,
              220
            ],
            "title": "Hongrie",
            "items": [
              {
                "from": "2026-06-15",
                "d": "15/06/2026",
                "t": "Levée d'un veto de près de deux ans.",
                "t_en": "Lifts a veto of nearly two years."
              },
              {
                "from": "2026-09-08",
                "d": "08/09/2026",
                "t": "Bloque à nouveau les clusters 2 et 3 pour l'Ukraine.",
                "t_en": "Again blocks clusters 2 and 3 for Ukraine."
              },
              {
                "from": "2026-10-14",
                "d": "14/10/2026",
                "t": "Lève son veto : feu vert des 27 à Luxembourg.",
                "t_en": "Lifts its veto: green light from the 27 in Luxembourg."
              },
              {
                "from": "2026-10-20",
                "d": "20/10/2026",
                "t": "Bloque les deux derniers clusters (20/10, puis 10/11).",
                "t_en": "Blocks the last two clusters (20/10, then 10/11)."
              },
              {
                "from": "2026-11-18",
                "d": "18/11/2026",
                "t": "Lève ce blocage, selon des diplomates.",
                "t_en": "Lifts this block, according to diplomats."
              }
            ],
            "title_en": "Hungary"
          }
        ]
      },
      "zones": [
        "804",
        "498",
        "348"
      ],
      "places": [
        {
          "name": "Luxembourg — conférences intergouvernementales",
          "lat": 49.6116,
          "lon": 6.1319,
          "name_en": "Luxembourg — intergovernmental conferences"
        }
      ],
      "title": "Élargissement : Ukraine et Moldavie",
      "status": "actif",
      "since": "2026-06-15",
      "updated": "2027-01-01",
      "change": [
        "Présidence du Conseil de l'UE (01/01) : la Lituanie en prend la charge jusqu'au 30 juin, avec l'élargissement parmi ses priorités.",
        "Négociations (18/12) : l'UE ouvre les deux derniers clusters avec l'Ukraine et la Moldavie, après l'accord formel des 27 la veille ; les six clusters et les 33 chapitres sont désormais ouverts.",
        "Prochaine étape : clôture provisoire de premiers chapitres prévue en 2027 par la Commission, la Moldavie devant l'Ukraine, selon Agence Europe."
      ],
      "watch": [
        "Clôture provisoire des premiers chapitres en 2027 (feuille de route de la Commission, Moldavie devant l'Ukraine, selon Agence Europe)",
        "Critères intermédiaires sur l'État de droit, prochaine étape après l'ouverture des six clusters",
        "Découplage éventuel des candidatures moldave et ukrainienne",
        "Référendum hongrois promis sur l'adhésion de l'Ukraine en fin de négociation"
      ],
      "events": [
        {
          "date": "2027-01-01",
          "text": "La Lituanie prend la présidence du Conseil de l'UE, jusqu'au 30 juin 2027. L'élargissement, dont l'adhésion de l'Ukraine, et la sécurité figurent parmi ses priorités.",
          "text_en": "Lithuania takes over the presidency of the Council of the EU, until 30 June 2027. Enlargement, including Ukraine's accession, and security are among its priorities.",
          "src": "Présidence lituanienne du Conseil de l'UE",
          "src_en": "Lithuanian Presidency of the Council of the EU",
          "rel": "off",
          "url": "https://lithuanian-presidency.consilium.europa.eu/en/",
          "srcs": [
            {
              "src": "Présidence lituanienne du Conseil de l'UE",
              "src_en": "Lithuanian Presidency of the Council of the EU",
              "rel": "off",
              "url": "https://lithuanian-presidency.consilium.europa.eu/en/"
            },
            {
              "src": "LRT",
              "rel": "press",
              "url": "https://www.lrt.lt/en/news-in-english/19/3140295/eu-security-and-ukraine-s-accession-to-top-lithuania-s-2027-presidency-agenda"
            }
          ],
          "ll": [
            25.28,
            54.69
          ],
          "lieu": "Vilnius",
          "lieu_en": "Vilnius"
        },
        {
          "date": "2026-12-18",
          "text": "L'UE tient des conférences d'adhésion avec l'Ukraine et la Moldavie et ouvre les clusters 4 (transition verte et connectivité durable) et 5 (ressources, agriculture et cohésion). Les négociations sont désormais ouvertes sur les six clusters et les 33 chapitres pour les deux pays.",
          "text_en": "The EU holds accession conferences with Ukraine and Moldova and opens clusters 4 (green agenda and sustainable connectivity) and 5 (resources, agriculture and cohesion). Negotiations are now open on all six clusters and all 33 chapters for both countries.",
          "src": "Conseil de l'UE",
          "src_en": "Council of the EU",
          "url": "https://www.consilium.europa.eu/en/press/news/20261218-moldova-and-ukraine-accession-conferences/",
          "rel": "off"
        },
        {
          "date": "2026-12-16",
          "text": "Conseil européen : les dirigeants « attendent avec intérêt l'ouverture des clusters restants d'ici la fin de l'année » pour l'Ukraine et la Moldavie. Selon le président António Costa, l'UE est « en bonne voie » pour ouvrir tous les clusters avant la fin de l'année.",
          "text_en": "European Council: leaders \"look forward to the opening of the remaining clusters by the end of the year\" for Ukraine and Moldova. According to President António Costa, the EU is \"on track\" to open all clusters by the end of the year.",
          "src": "Conseil européen (conclusions EUCO 20/26)",
          "src_en": "European Council (conclusions EUCO 20/26)",
          "url": "https://data.consilium.europa.eu/doc/document/ST-20-2026-INIT/en/pdf",
          "rel": "off",
          "ll": [
            4.35,
            50.85
          ],
          "lieu": "Bruxelles",
          "lieu_en": "Brussels"
        },
        {
          "date": "2026-12-15",
          "text": "Pas de conférence d'adhésion avec l'Ukraine ni la Moldavie : les 27 n'ont pas approuvé les positions communes sur les clusters 4 et 5 (échec des ambassadeurs le 11 décembre). Aucune nouvelle date d'ouverture.",
          "text_en": "No accession conference with Ukraine or Moldova: the 27 have not approved the common positions on clusters 4 and 5 (ambassadors failed to agree on 11 December). No new opening date.",
          "src": "New Union Post",
          "url": "https://newunionpost.eu/2026/12/15/ukraine-moldova-eu-accession-delays/",
          "rel": "press"
        },
        {
          "date": "2026-12-10",
          "text": "Selon un responsable européen, 12 à 13 États membres sur 27 ne soutiennent pas encore les projets de positions communes nécessaires à l'ouverture des clusters 4 et 5 avec l'Ukraine (la Pologne demande des garanties pour ses agriculteurs et transporteurs, la France des clauses de sauvegarde agricoles). Leur approbation est inscrite à l'ordre du jour provisoire du Coreper II du 11 décembre, pour l'Ukraine comme pour la Moldavie. La conférence intergouvernementale pourrait se tenir plus tard qu'en marge du Conseil Affaires générales du 15 décembre.",
          "text_en": "According to an EU official, 12 to 13 of the 27 member states do not yet support the draft common positions needed to open clusters 4 and 5 with Ukraine (Poland wants guarantees for its farmers and hauliers, France agricultural safeguards). Their approval is on the provisional agenda of Coreper II on 11 December, for both Ukraine and Moldova. The intergovernmental conference might be held later than on the margins of the 15 December General Affairs Council.",
          "src": "European Pravda",
          "url": "https://www.eurointegration.com.ua/eng/news/2026/12/10/7251858",
          "rel": "press"
        },
        {
          "date": "2026-11-18",
          "text": "Selon des diplomates, la Hongrie lève son objection à l'ouverture des deux derniers clusters (agriculture, transition verte), qu'elle avait bloqués les 20 octobre et 10 novembre. Les ambassadeurs puis les ministres doivent encore adopter une position commune ; l'ouverture est attendue en décembre.",
          "src": "Kyiv Independent",
          "url": "https://kyivindependent.com/hungary-lifts-block-on-further-progress-for-ukraine-moldova-eu-membership-bids/",
          "rel": "press",
          "text_en": "According to diplomats, Hungary drops its objection to opening the last two clusters (agriculture, green agenda), which it had blocked on 20 October and 10 November. Ambassadors and then ministers must still adopt a common position; opening is expected in December."
        },
        {
          "date": "2026-11-04",
          "text": "Paquet élargissement de la Commission : l'Ukraine et la Moldavie remplissent les conditions pour ouvrir tous les clusters restants. Objectifs de clôture des négociations : début 2028 pour la Moldavie, fin 2028 pour l'Ukraine.",
          "src": "Commission européenne",
          "url": "https://enlargement.ec.europa.eu/news/2026-enlargement-package-shows-reform-commitment-delivers-progress-towards-eu-membership-2026-11-04_en",
          "rel": "off",
          "text_en": "Commission enlargement package: Ukraine and Moldova meet the conditions to open all remaining clusters. Targets for closing negotiations: early 2028 for Moldova, end of 2028 for Ukraine."
        },
        {
          "date": "2026-10-14",
          "text": "Lors de deux conférences intergouvernementales à Luxembourg, les 27 donnent leur feu vert à la poursuite des négociations ; la Hongrie lève son veto.",
          "src": "European Pravda",
          "url": "https://www.eurointegration.com.ua/eng/articles/2026/10/14/7247678/index.amp",
          "rel": "press",
          "text_en": "At two intergovernmental conferences in Luxembourg, the 27 give the green light to continue negotiations; Hungary lifts its veto."
        },
        {
          "date": "2026-09-08",
          "text": "La Hongrie bloque à nouveau l'ouverture des clusters 2 et 3 des négociations d'adhésion de l'Ukraine.",
          "src": "Ukrainska Pravda",
          "url": "https://www.pravda.com.ua/eng/news/2026/09/08/8052477/",
          "rel": "press",
          "text_en": "Hungary again blocks the opening of accession negotiation clusters 2 and 3 for Ukraine."
        },
        {
          "date": "2026-07-10",
          "text": "Les 27 s'accordent à l'unanimité pour ouvrir le cluster 6 avec l'Ukraine et la Moldavie.",
          "src": "Euronews",
          "url": "https://www.euronews.com/2026/07/10/eu-agrees-to-open-a-new-accession-cluster-with-ukraine-and-moldova",
          "rel": "press",
          "text_en": "The 27 unanimously agree to open cluster 6 with Ukraine and Moldova."
        },
        {
          "date": "2026-06-15",
          "text": "Ouverture du premier cluster (« fondamentaux ») avec l'Ukraine et la Moldavie, après la levée d'un veto hongrois de près de deux ans.",
          "src": "OSW (Varsovie)",
          "url": "https://www.osw.waw.pl/en/publikacja/34107/pdf",
          "rel": "analyse",
          "text_en": "Opening of the first cluster (\"fundamentals\") with Ukraine and Moldova, after a Hungarian veto of nearly two years was lifted."
        }
      ],
      "title_en": "Enlargement: Ukraine and Moldova",
      "change_en": [
        "Presidency of the Council of the EU (01/01): Lithuania takes over until 30 June, with enlargement among its priorities.",
        "Negotiations (18/12): the EU opens the last two clusters with Ukraine and Moldova, after the formal agreement of the 27 the day before; all six clusters and 33 chapters are now open.",
        "Next step: the Commission foresees the provisional closure of the first chapters in 2027, with Moldova ahead of Ukraine, according to Agence Europe."
      ],
      "watch_en": [
        "Provisional closure of the first chapters in 2027 (Commission roadmap, Moldova ahead of Ukraine, according to Agence Europe)",
        "Rule of law interim benchmarks, the next step once all six clusters are open",
        "Possible decoupling of the Moldovan and Ukrainian bids",
        "Hungarian referendum promised on Ukraine's accession at the end of negotiations"
      ],
      "prospective": {
        "q": "Un premier chapitre de négociation sera-t-il provisoirement clos avec l'Ukraine d'ici au 30 juin 2027 ?",
        "q_en": "Will a first negotiating chapter be provisionally closed with Ukraine by 30 June 2027?",
        "deadline": "2027-06-30",
        "result": null,
        "dates": [
          {
            "d": "2026-12-18",
            "k": "off",
            "t": "Question précédente tranchée : les clusters 4 et 5 ont été ouverts avec l'Ukraine et la Moldavie le 18 décembre 2026, avant l'échéance du 31 décembre.",
            "t_en": "Previous question settled: clusters 4 and 5 were opened with Ukraine and Moldova on 18 December 2026, before the 31 December deadline.",
            "src": "Conseil de l'UE",
            "url": "https://www.consilium.europa.eu/en/press/news/20261218-moldova-and-ukraine-accession-conferences/",
            "rel": "off"
          },
          {
            "d": "2027-02-28",
            "approx": true,
            "k": "ann",
            "t": "Fin des travaux sur les critères intermédiaires relatifs à l'État de droit, selon l'estimation du gouvernement ukrainien. Ces critères doivent être remplis avant toute clôture de chapitre.",
            "t_en": "Completion of work on the rule-of-law interim benchmarks, according to the Ukrainian government's estimate. These benchmarks must be met before any chapter can be closed.",
            "src": "Kyiv Independent",
            "url": "https://kyivindependent.com/ukraine-unlocks-all-six-eu-membership-clusters-as-focus-shifts-to-rule-of-law-reforms/",
            "rel": "press"
          },
          {
            "d": null,
            "k": "tbd",
            "t": "Évaluation par la Commission du respect des critères intermédiaires, puis décision des 27 sur la clôture provisoire de chapitres.",
            "t_en": "Commission assessment of the interim benchmarks, then decision by the 27 on the provisional closure of chapters."
          }
        ],
        "scen": [
          {
            "t": "Au moins un chapitre provisoirement clos avant le 30 juin 2027",
            "t_en": "At least one chapter provisionally closed before 30 June 2027"
          },
          {
            "t": "Critères intermédiaires remplis, mais aucun chapitre clos au 30 juin 2027",
            "t_en": "Interim benchmarks met, but no chapter closed by 30 June 2027"
          },
          {
            "t": "Critères intermédiaires toujours pas remplis au 30 juin 2027",
            "t_en": "Interim benchmarks still not met by 30 June 2027"
          }
        ]
      }
    },
    {
      "id": "safe",
      "map": {
        "start": "2025-05-01",
        "legend": [
          [
            "fillGreen",
            "Plan national approuvé le 15/01/2026 (1re vague)",
            "National plan approved on 15/01/2026 (first wave)"
          ],
          [
            "eu",
            "Union européenne",
            "European Union"
          ],
          [
            "star",
            "Commission européenne",
            "European Commission"
          ]
        ],
        "statuses": {
          "100": [
            {
              "from": "2026-01-15",
              "s": "fillGreen"
            }
          ],
          "191": [
            {
              "from": "2026-01-15",
              "s": "fillGreen"
            }
          ],
          "196": [
            {
              "from": "2026-01-15",
              "s": "fillGreen"
            }
          ],
          "208": [
            {
              "from": "2026-01-15",
              "s": "fillGreen"
            }
          ],
          "620": [
            {
              "from": "2026-01-15",
              "s": "fillGreen"
            }
          ],
          "642": [
            {
              "from": "2026-01-15",
              "s": "fillGreen"
            }
          ],
          "724": [
            {
              "from": "2026-01-15",
              "s": "fillGreen"
            }
          ],
          "056": [
            {
              "from": "2026-01-15",
              "s": "fillGreen"
            }
          ]
        },
        "stars": [
          {
            "name": "Bruxelles",
            "ll": [
              4.383,
              50.843
            ],
            "from": "2025-05-29",
            "name_en": "Brussels"
          }
        ],
        "callouts": [
          {
            "anchor": [
              4.383,
              50.843
            ],
            "box": [
              15,
              150,
              210
            ],
            "title": "Instrument SAFE",
            "items": [
              {
                "from": "2025-05-29",
                "d": "29/05/2025",
                "t": "Entrée en vigueur : jusqu'à 150 Md€ de prêts pour des achats de défense en commun.",
                "t_en": "Entry into force: up to €150bn in loans for joint defence procurement."
              },
              {
                "from": "2025-11-30",
                "d": "30/11/2025",
                "t": "19 États membres ont déposé un plan national.",
                "t_en": "19 Member States have submitted a national plan."
              },
              {
                "from": "2026-02-17",
                "d": "17/02/2026",
                "t": "16 plans sur 19 approuvés par les ministres.",
                "t_en": "16 of 19 plans approved by ministers."
              },
              {
                "from": "2026-05-29",
                "d": "29/05/2026",
                "t": "Premier versement : 6,6 Md€ pour la Pologne.",
                "t_en": "First payment: €6.6bn to Poland."
              },
              {
                "from": "2026-10-29",
                "d": "29/10/2026",
                "t": "13,5 Md€ versés à 11 États ; second appel pour 21,3 Md€.",
                "t_en": "€13.5bn paid to 11 states; second call for €21.3bn."
              }
            ],
            "title_en": "SAFE instrument"
          },
          {
            "anchor": [
              25,
              45.9
            ],
            "box": [
              790,
              400,
              200
            ],
            "title": "Première vague",
            "items": [
              {
                "from": "2026-01-15",
                "d": "15/01/2026",
                "t": "La Commission approuve 8 plans : Belgique, Bulgarie, Chypre, Croatie, Danemark, Espagne, Portugal, Roumanie.",
                "t_en": "The Commission approves 8 plans: Belgium, Bulgaria, Cyprus, Croatia, Denmark, Spain, Portugal, Romania."
              }
            ],
            "title_en": "First wave"
          }
        ]
      },
      "zones": [
        "056",
        "100",
        "196",
        "191",
        "208",
        "724",
        "620",
        "642"
      ],
      "places": [
        {
          "name": "Bruxelles — Commission européenne",
          "lat": 50.843,
          "lon": 4.382,
          "name_en": "Brussels — European Commission"
        }
      ],
      "title": "Réarmement européen : l'instrument SAFE",
      "status": "actif",
      "since": "2025-05-29",
      "updated": "2026-12-17",
      "change": [
        "Allocation provisoire (17/12) : les 12,7 milliards d'euros restants vont à dix États membres, dont près de 3,2 milliards pour la coopération avec l'Ukraine.",
        "Bilan : 21 États ont recours à plus de 141 milliards d'euros de prêts ; 18,3 milliards versés à 13 États au titre du premier appel."
      ],
      "watch": [
        "Plans nationaux d'investissement du second appel, attendus au plus tard le 15 février 2027",
        "Signature des 3 accords de prêt restants (date à déterminer)",
        "Fin des versements prévue au 31 décembre 2030"
      ],
      "events": [
        {
          "date": "2026-12-02",
          "text": "Neuf États membres (Chypre, Tchéquie, Danemark, Grèce, Hongrie, Lituanie, Roumanie, Slovaquie, Slovénie) demandent plus de 12,1 milliards d'euros sur l'enveloppe restante, dont près de 3,2 milliards pour la coopération avec l'Ukraine. La Commission annonce les allocations sous deux semaines.",
          "src": "Commission européenne, DG DEFIS",
          "url": "https://defence-industry-space.ec.europa.eu/commission-receives-expressions-interest-9-member-states-allocate-remaining-safe-loans-2026-12-02_en",
          "rel": "off",
          "text_en": "Nine Member States (Cyprus, Czechia, Denmark, Greece, Hungary, Lithuania, Romania, Slovakia, Slovenia) request more than €12.1 billion from the remaining envelope, including close to €3.2 billion for cooperation with Ukraine. The Commission will announce allocations within two weeks."
        },
        {
          "date": "2026-10-29",
          "text": "Les accords de prêt des 19 États participants sont approuvés et 16 sont signés ; près de 13,5 milliards d'euros ont été versés à 11 États. La Commission ouvre un second appel pour les 21,3 milliards d'euros non alloués.",
          "src": "Commission européenne, DG DEFIS",
          "url": "https://defence-industry-space.ec.europa.eu/commission-invites-member-states-use-eur213-billion-under-safe-boost-defence-readiness-and-support-2026-10-29_en",
          "rel": "off",
          "text_en": "Loan agreements for all 19 participating states are approved and 16 are signed; almost €13.5 billion has been paid to 11 states. The Commission opens a second call for the €21.3 billion not yet allocated."
        },
        {
          "date": "2026-05-29",
          "text": "La Pologne est le premier État à recevoir un versement : 6,6 milliards d'euros de préfinancement, sur une allocation totale de 43,7 milliards.",
          "src": "Commission européenne, DG DEFIS",
          "url": "https://defence-industry-space.ec.europa.eu/poland-receives-first-eu66-billion-payment-under-safe-2026-05-29_en",
          "rel": "off",
          "text_en": "Poland is the first state to receive a payment: €6.6 billion in pre-financing, out of a total allocation of €43.7 billion.",
          "cit": {
            "t": "Today’s €6.6 billion pre-financing for Poland under SAFE is a concrete step forward for our common security.",
            "lang": "en",
            "fr": "Le préfinancement de 6,6 milliards d'euros versé aujourd'hui à la Pologne au titre de SAFE est une avancée concrète pour notre sécurité commune.",
            "who": "Andrius Kubilius, commissaire européen à la Défense et à l'Espace",
            "who_en": "Andrius Kubilius, European Commissioner for Defence and Space"
          }
        },
        {
          "date": "2026-02-17",
          "text": "Les ministres approuvent 16 des 19 plans nationaux, ouvrant la voie aux premiers préfinancements.",
          "src": "Euronews",
          "url": "https://www.euronews.com/2026/02/17/ministers-greenlight-member-states-plans-worth-half-of-eus-150bn-defence-loan-scheme",
          "rel": "press",
          "text_en": "Ministers approve 16 of the 19 national plans, paving the way for the first pre-financing."
        },
        {
          "date": "2026-01-15",
          "text": "La Commission approuve les plans de huit États membres (Belgique, Bulgarie, Chypre, Croatie, Danemark, Espagne, Portugal, Roumanie).",
          "src": "Commission européenne, DG DEFIS",
          "url": "https://defence-industry-space.ec.europa.eu/commission-approves-first-wave-defence-funding-eight-member-states-under-safe-2026-01-15_en",
          "rel": "off",
          "text_en": "The Commission approves the plans of eight Member States (Belgium, Bulgaria, Cyprus, Croatia, Denmark, Spain, Portugal, Romania)."
        },
        {
          "date": "2025-11-30",
          "text": "Dix-neuf États membres ont déposé un plan national d'investissement pour obtenir un prêt.",
          "src": "Parlement européen, Legislative Train",
          "url": "https://www.europarl.europa.eu/legislative-train/theme-a-new-era-for-european-defence-and-security/file-security-action-for-europe-(safe)",
          "rel": "off",
          "text_en": "Nineteen Member States have submitted a national investment plan to obtain a loan."
        },
        {
          "date": "2025-05-29",
          "text": "Entrée en vigueur du règlement SAFE : jusqu'à 150 milliards d'euros de prêts pour des achats de défense en commun.",
          "src": "Conseil de l'UE",
          "url": "https://www.consilium.europa.eu/en/policies/safe/",
          "rel": "off",
          "text_en": "Entry into force of the SAFE regulation: up to €150 billion in loans for joint defence procurement."
        },
        {
          "date": "2026-12-17",
          "text": "La Commission adopte l'allocation provisoire des 12,7 milliards d'euros restants à dix États membres : Slovaquie (3 Md€), Roumanie (2,6 Md€), Tchéquie (2,34 Md€), Hongrie (1,69 Md€), Lituanie (1,44 Md€), Grèce (700 M€), Irlande (600 M€), Chypre (200 M€), Slovénie (100 M€), Danemark (6,6 M€). Près de 3,2 milliards doivent servir à la coopération de défense avec l'Ukraine. Au total, 21 États ont recours à plus de 141 milliards d'euros de prêts SAFE.",
          "text_en": "The Commission adopts the tentative allocation of the remaining €12.7 billion to ten Member States: Slovakia (€3bn), Romania (€2.6bn), Czechia (€2.34bn), Hungary (€1.69bn), Lithuania (€1.44bn), Greece (€700m), Ireland (€600m), Cyprus (€200m), Slovenia (€100m), Denmark (€6.6m). Almost €3.2 billion is to go to defence cooperation with Ukraine. In total, 21 Member States are taking up over €141 billion in SAFE loans.",
          "src": "Commission européenne, DG DEFIS",
          "src_en": "European Commission, DG DEFIS",
          "rel": "off",
          "url": "https://defence-industry-space.ec.europa.eu/commission-announces-tentative-allocation-remaining-eur127-billion-under-safe-2026-12-17_en",
          "ll": [
            4.35,
            50.85
          ],
          "lieu": "Bruxelles",
          "lieu_en": "Brussels"
        }
      ],
      "title_en": "European rearmament: the SAFE instrument",
      "change_en": [
        "Tentative allocation (17/12): the remaining €12.7 billion goes to ten Member States, including almost €3.2 billion for cooperation with Ukraine.",
        "Overall: 21 Member States are taking up over €141 billion in loans; €18.3 billion disbursed to 13 of them under the first call."
      ],
      "watch_en": [
        "National investment plans for the second call, due by 15 February 2027",
        "Signature of the 3 remaining loan agreements (date to be determined)",
        "End of disbursements scheduled for 31 December 2030"
      ],
      "prospective": {
        "q": "La Commission annoncera-t-elle les allocations provisoires du second appel SAFE d'ici au 31 décembre 2026 ?",
        "q_en": "Will the Commission announce the provisional allocations of the second SAFE call by 31 December 2026?",
        "deadline": "2026-12-31",
        "result": {
          "answer": "oui",
          "date": "2026-12-17",
          "note": "La Commission a annoncé le 17 décembre l'allocation provisoire de 12,7 milliards d'euros à dix États membres.",
          "note_en": "On 17 December, the Commission announced the tentative allocation of €12.7 billion to ten Member States."
        },
        "dates": [
          {
            "d": "2026-12-16",
            "approx": true,
            "k": "ann",
            "t": "Annonce des allocations provisoires, promise « dans les deux semaines » le 2 décembre.",
            "t_en": "Announcement of provisional allocations, promised \"within two weeks\" on 2 December.",
            "src": "Commission européenne, DG DEFIS",
            "url": "https://defence-industry-space.ec.europa.eu/commission-receives-expressions-interest-9-member-states-allocate-remaining-safe-loans-2026-12-02_en",
            "rel": "off"
          },
          {
            "d": null,
            "k": "tbd",
            "t": "Plans d'investissement des dix États bénéficiaires, puis préfinancement de 15 %.",
            "t_en": "Investment plans of the ten recipient states, then 15% pre-financing.",
            "src": "EU Perspectives",
            "url": "https://euperspectives.eu/2026/12/safe-defence-loans-nine-countries-e9bn-unclaimed-funds/",
            "rel": "press"
          },
          {
            "d": "2030-12-31",
            "k": "off",
            "t": "Fin prévue des versements.",
            "t_en": "Scheduled end of disbursements.",
            "src": "Parlement européen, Legislative Train",
            "url": "https://www.europarl.europa.eu/legislative-train/theme-a-new-era-for-european-defence-and-security/file-security-action-for-europe-(safe)",
            "rel": "off"
          }
        ],
        "scen": [
          {
            "t": "Annonce dans le délai promis (vers le 16 décembre)",
            "t_en": "Announcement within the promised timeframe (around 16 December)"
          },
          {
            "t": "Annonce plus tardive, avant le 31 décembre",
            "t_en": "Later announcement, before 31 December"
          },
          {
            "t": "Report en 2027",
            "t_en": "Postponed to 2027"
          }
        ]
      }
    },
    {
      "id": "sanctions",
      "map": {
        "start": "2026-04-01",
        "legend": [
          [
            "fillRed",
            "Pays visé par les sanctions de l'UE",
            "Country targeted by EU sanctions"
          ],
          [
            "eu",
            "Union européenne",
            "European Union"
          ],
          [
            "star",
            "Conseil de l'UE",
            "Council of the EU"
          ]
        ],
        "statuses": {
          "643": [
            {
              "from": "2026-04-01",
              "s": "fillRed"
            }
          ]
        },
        "stars": [
          {
            "name": "Bruxelles",
            "ll": [
              4.383,
              50.843
            ],
            "from": "2026-04-23",
            "name_en": "Brussels"
          }
        ],
        "callouts": [
          {
            "anchor": [
              38,
              56
            ],
            "box": [
              790,
              40,
              200
            ],
            "title": "Paquets de sanctions",
            "items": [
              {
                "from": "2026-04-23",
                "d": "23/04/2026",
                "t": "20e paquet : revenus énergétiques, finance et cryptomonnaies, commerce, contournement.",
                "t_en": "20th package: energy revenues, finance and cryptocurrencies, trade, circumvention."
              },
              {
                "from": "2026-06-15",
                "d": "15/06/2026",
                "t": "« Mini-paquet » : sanctions désormais adoptées en continu.",
                "t_en": "\"Mini-package\": sanctions now adopted on a rolling basis."
              },
              {
                "from": "2026-07-23",
                "d": "23/07/2026",
                "t": "21e paquet, le plus important en nombre d'inscriptions depuis quatre ans.",
                "t_en": "21st package, the largest in number of listings in four years."
              },
              {
                "from": "2026-10-12",
                "d": "12/10/2026",
                "t": "Record : 1 569 inscriptions (complexe militaro-industriel).",
                "t_en": "Record: 1,569 listings (military-industrial complex)."
              },
              {
                "from": "2026-11-23",
                "d": "23/11/2026",
                "t": "22e paquet proposé ; accord des ambassadeurs le 11/12.",
                "t_en": "22nd package proposed; ambassadors agree on 11/12."
              }
            ],
            "title_en": "Sanctions packages"
          },
          {
            "anchor": [
              4.383,
              50.843
            ],
            "box": [
              15,
              300,
              210
            ],
            "title": "Échéance",
            "items": [
              {
                "from": "2026-04-01",
                "d": "01/01/2027",
                "t": "L'interdiction de services aux méthaniers s'étend aux navires de pays tiers.",
                "t_en": "The ban on services to LNG carriers extends to third-country vessels."
              }
            ],
            "title_en": "Deadline"
          }
        ]
      },
      "zones": [
        "643"
      ],
      "places": [
        {
          "name": "Bruxelles — Conseil de l'UE",
          "lat": 50.8427,
          "lon": 4.383,
          "name_en": "Brussels — Council of the EU"
        }
      ],
      "title": "Sanctions de l'UE contre la Russie",
      "status": "actif",
      "since": "2026-04-23",
      "updated": "2027-01-01",
      "change": [
        "23e paquet (01/01) : la présidence lituanienne vise une adoption d'ici au 24 février, selon Deutsche Welle.",
        "Méthaniers (01/01) : l'interdiction de services s'étend à tous les navires opérant en Russie ou pour elle, quel que soit leur propriétaire (20e paquet).",
        "22e paquet (17/12) : 82 personnes et 81 entités inscrites, 64 institutions financières et 74 navires de la flotte fantôme de plus.",
        "Cryptoactifs : premier usage de l'outil anti-contournement contre des plateformes.",
        "Durée : sanctions économiques prolongées jusqu'au 19 décembre 2029, selon la décision publiée au Journal officiel."
      ],
      "watch": [
        "Proposition du 23e paquet, que la présidence lituanienne veut voir adopté d'ici au 24 février",
        "Réexamen des sanctions économiques, désormais au moins tous les 12 mois (échéance : 19 décembre 2029)",
        "Restrictions de visa pour l'ensemble des touristes russes : retirées du paquet, à rediscuter plus tard",
        "Effets de l'interdiction de services aux méthaniers, étendue le 1er janvier 2027, sur la flotte de Yamal"
      ],
      "events": [
        {
          "date": "2027-01-01",
          "text": "La Lituanie, qui préside le Conseil de l'UE depuis ce jour, vise l'adoption du 23e paquet de sanctions d'ici au 24 février, cinquième anniversaire de l'invasion à grande échelle, selon le service de presse de la présidence cité par Deutsche Welle. Elle souhaite aussi des règles de visa plus strictes pour les citoyens russes.",
          "text_en": "Lithuania, which takes over the presidency of the Council of the EU on this day, aims to have the 23rd sanctions package adopted by 24 February, the fifth anniversary of the full-scale invasion, according to the presidency's press office quoted by Deutsche Welle. It also wants stricter visa rules for Russian citizens.",
          "src": "Censor.net, d'après Deutsche Welle",
          "src_en": "Censor.net, citing Deutsche Welle",
          "rel": "press",
          "url": "https://censor.net/en/news/4041678/lithuania-seeks-to-secure-new-sanctions-package-against-russia-by-february-24",
          "srcs": [
            {
              "src": "Censor.net, d'après Deutsche Welle",
              "src_en": "Censor.net, citing Deutsche Welle",
              "rel": "press",
              "url": "https://censor.net/en/news/4041678/lithuania-seeks-to-secure-new-sanctions-package-against-russia-by-february-24"
            },
            {
              "src": "Shelter, d'après Deutsche Welle",
              "src_en": "Shelter, citing Deutsche Welle",
              "rel": "press",
              "url": "https://shelter.in.ua/en/world/lithuania-as-the-presiding-country-of-the-eu-council-will-push-for-a-new-package-of-sanctions-against-russia-ahead-of-the-fifth-anniversary-of-the-full-scale-invasion"
            }
          ]
        },
        {
          "date": "2027-01-01",
          "text": "L'interdiction européenne de fournir des services aux méthaniers s'étend à tous ceux qui opèrent en Russie ou pour elle, quel que soit leur propriétaire. Prévue par le 20e paquet, elle visait depuis avril 2026 les navires liés à la Russie. Les services de terminaux GNL à des entités russes sont aussi interdits à partir de cette date.",
          "text_en": "The EU ban on providing services to LNG carriers extends to all those operating in or for Russia, whoever owns them. Provided for in the 20th package, it had covered Russian-linked vessels since April 2026. LNG terminal services to Russian entities are also banned from this date.",
          "src": "Arendt (cabinet d'avocats)",
          "src_en": "Arendt (law firm)",
          "rel": "analyse",
          "url": "https://www.arendt.com/news-insights/news/eu-adopts-20th-package-of-restrictive-measures-against-russia/",
          "srcs": [
            {
              "src": "Arendt (cabinet d'avocats)",
              "src_en": "Arendt (law firm)",
              "rel": "analyse",
              "url": "https://www.arendt.com/news-insights/news/eu-adopts-20th-package-of-restrictive-measures-against-russia/"
            },
            {
              "src": "The Shipowners' Club",
              "rel": "analyse",
              "url": "https://www.shipownersclub.com/latest-updates/news/ig-circular-eu-20th-sanctions-package-against-russia/"
            }
          ]
        },
        {
          "date": "2026-12-14",
          "text": "Les ministres des Affaires étrangères approuvent politiquement le 22e paquet ; l'adoption formelle se fait par procédure écrite, jusqu'au 17 décembre. Le ministre danois Lars Løkke Rasmussen se dit « un peu déçu » par l'abandon des restrictions de visa visant les touristes russes.",
          "src": "Kyiv Independent",
          "url": "https://kyivindependent.com/eu-ministers-endorse-22nd-package-of-russia-sanctions-but-denmark-disappointed-with-where-it-fell-short/",
          "rel": "press",
          "text_en": "Foreign ministers politically approve the 22nd package; formal adoption is by written procedure, until 17 December. Danish minister Lars Løkke Rasmussen says he is \"a bit disappointed\" that visa restrictions on Russian tourists were dropped."
        },
        {
          "date": "2026-12-11",
          "text": "Les ambassadeurs des 27 s'accordent sur le 22e paquet après la levée des vetos bulgare et danois : banques, cryptoactifs, sportifs sous drapeau russe, interdiction de visa pour les militaires russes, flotte fantôme. Les sanctions existantes sont prolongées de 36 mois. Les restrictions de visa visant tous les touristes russes, réclamées par le Danemark, sont écartées pour l'instant.",
          "src": "Euronews",
          "url": "https://www.euronews.com/2026/12/11/eu-sanctions-russias-banks-soldiers-and-athletes-as-bulgaria-lifts-veto",
          "rel": "press",
          "text_en": "The 27 ambassadors agree on the 22nd package after Bulgaria and Denmark lift their vetoes: banks, crypto-assets, athletes under the Russian flag, visa ban for Russian military personnel, shadow fleet. Existing sanctions are extended by 36 months. Visa restrictions on all Russian tourists, sought by Denmark, are set aside for now."
        },
        {
          "date": "2026-12-09",
          "text": "Les ambassadeurs des 27 ne parviennent pas à l'unanimité sur le 22e paquet : la Bulgarie et le Danemark le bloquent encore. Nouvelle tentative annoncée avant la réunion des ministres des Affaires étrangères du lundi 14 décembre.",
          "src": "Euronews",
          "url": "https://www.euronews.com/2026/12/10/bulgaria-and-denmark-hold-up-new-eu-sanctions-package-against-russia",
          "rel": "press",
          "text_en": "EU ambassadors fail to reach unanimity on the 22nd package: Bulgaria and Denmark are still holding it up. A new attempt is planned before the foreign ministers' meeting on Monday 14 December."
        },
        {
          "date": "2026-11-23",
          "text": "La Commission présente le 22e paquet : interdiction de transactions étendue à une soixantaine de banques russes et exclusion de SWIFT, cryptoactifs, interdiction des équipes et athlètes sous drapeau russe, interdiction de visa pour les anciens combattants russes, services énergétiques (y compris l'électricité), plus de 70 navires de la flotte fantôme.",
          "src": "SEAE",
          "url": "https://www.eeas.europa.eu/delegations/ukraine/statement-president-von-der-leyen-22nd-package-sanctions-against-russia_en",
          "rel": "off",
          "text_en": "The Commission presents the 22nd package: transaction ban extended to some 60 Russian banks and removal from SWIFT, crypto-assets, ban on teams and athletes under the Russian flag, visa ban for Russian ex-combatants, energy services (including electricity), over 70 shadow fleet vessels.",
          "cit": {
            "t": "Our position is clear: we are giving Ukraine the strength to secure peace – and Russia every reason to choose it.",
            "lang": "en",
            "fr": "Notre position est claire : nous donnons à l'Ukraine la force d'obtenir la paix, et à la Russie toutes les raisons de la choisir.",
            "who": "Ursula von der Leyen, présidente de la Commission européenne",
            "who_en": "Ursula von der Leyen, President of the European Commission"
          }
        },
        {
          "date": "2026-11-16",
          "text": "Le Conseil inscrit 12 personnes et 101 entités : près de 50 banques russes, gestionnaires de raffineries et du terminal pétrolier de Saint-Pétersbourg, propriétaires de navires de la flotte fantôme et acheteurs de pétrole russe aux Émirats, en Chine, aux Seychelles et à Oman.",
          "src": "EU Neighbours East",
          "url": "https://euneighbourseast.eu/news/latest-news/eu-lists-113-individuals-and-entities-to-further-restrict-russias-ability-to-finance-war/",
          "rel": "off",
          "text_en": "The Council lists 12 individuals and 101 entities: nearly 50 Russian banks, operators of refineries and the St Petersburg oil terminal, owners of shadow fleet vessels and buyers of Russian oil in the UAE, China, the Seychelles and Oman."
        },
        {
          "date": "2026-10-12",
          "text": "Plus grande série d'inscriptions jamais adoptée : 1 569 cibles (826 entreprises du complexe militaro-industriel russe et 743 dirigeants). Près de 4 600 inscriptions au total sous ce régime.",
          "src": "SEAE",
          "url": "https://www.eeas.europa.eu/delegations/ukraine/russias-war-aggression-against-ukraine-eu-agrees-largest-ever-package-listings-targeting-almost-1600_en",
          "rel": "off",
          "text_en": "Largest set of listings ever adopted: 1,569 targets (826 companies in Russia's military-industrial complex and 743 executives). Close to 4,600 listings in total under this regime."
        },
        {
          "date": "2026-07-23",
          "text": "Adoption du 21e paquet de sanctions, présenté comme le plus important en nombre d'inscriptions depuis quatre ans.",
          "src": "SEAE",
          "url": "https://www.eeas.europa.eu/eeas/brick-brick-eu-dismantling-russias-war-economy_en",
          "rel": "off",
          "text_en": "Adoption of the 21st sanctions package, presented as the largest in number of listings in four years."
        },
        {
          "date": "2026-06-15",
          "text": "Adoption d'un « mini-paquet » : la Commission annonce des sanctions désormais adoptées en continu.",
          "src": "Mayer Brown",
          "url": "https://www.mayerbrown.com/es/insights/publications/2026/06/eu-adopts-mini-sanctions-package-against-russia",
          "rel": "analyse",
          "text_en": "Adoption of a \"mini-package\": the Commission announces that sanctions will now be adopted on a rolling basis."
        },
        {
          "date": "2026-04-23",
          "text": "Adoption du 20e paquet : revenus énergétiques, services financiers et cryptomonnaies, commerce, contournement.",
          "src": "SEAE",
          "url": "https://www.eeas.europa.eu/eeas/russian-energy-revenues-trade-crypto-and-military-industries-targeted-20th-round-eu-sanctions_en",
          "rel": "off",
          "text_en": "Adoption of the 20th package: energy revenues, financial services and cryptocurrencies, trade, circumvention."
        },
        {
          "date": "2026-12-17",
          "text": "Publication au Journal officiel de l'UE de la décision (PESC) 2026/2847 : la date d'expiration des sanctions économiques passe du 31 juillet 2027 au 19 décembre 2029 ; les mesures seront réexaminées au moins tous les 12 mois.",
          "text_en": "Council Decision (CFSP) 2026/2847 is published in the EU Official Journal: the expiry date of economic sanctions moves from 31 July 2027 to 19 December 2029; the measures will be reviewed at least every 12 months.",
          "src": "EUR-Lex (JO L, 2026/2847)",
          "src_en": "EUR-Lex (OJ L, 2026/2847)",
          "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026D2847",
          "rel": "off"
        },
        {
          "date": "2026-12-17",
          "text": "Le Conseil de l'UE adopte formellement le 22e paquet : 82 personnes et 81 entités inscrites (plus de 4 800 au total), interdiction de transactions pour 64 institutions financières supplémentaires, 74 navires de la flotte fantôme de plus (plus de 735), premier recours à l'outil anti-contournement visant les cryptoactifs (plateformes au Kirghizistan), refus de visa aux combattants russes. La durée des sanctions économiques passe de 12 à 36 mois ; elles sont prolongées jusqu'à fin décembre 2029, selon Eunews et LB.ua.",
          "text_en": "The EU Council formally adopts the 22nd package: 82 individuals and 81 entities listed (over 4,800 in total), transaction bans on 64 more financial institutions, 74 more shadow-fleet vessels (over 735), first use of the anti-circumvention tool targeting crypto-assets (platforms in Kyrgyzstan), visa refusals for Russian combatants. The duration of economic sanctions goes from 12 to 36 months; they are extended until the end of December 2029, according to Eunews and LB.ua.",
          "src": "Commission européenne (DG FISMA)",
          "src_en": "European Commission (DG FISMA)",
          "rel": "off",
          "url": "https://finance.ec.europa.eu/news/eu-adopts-22nd-package-sanctions-against-russia-2026-12-17_en",
          "ll": [
            4.35,
            50.85
          ],
          "lieu": "Bruxelles",
          "lieu_en": "Brussels",
          "cit": {
            "t": "Europe's economic pressure will continue as long as needed.",
            "lang": "en",
            "fr": "La pression économique de l'Europe se poursuivra aussi longtemps que nécessaire.",
            "who": "Kaja Kallas, haute représentante de l'UE pour les affaires étrangères",
            "who_en": "Kaja Kallas, EU High Representative for Foreign Affairs",
            "src": "Conseil de l'UE",
            "src_en": "Council of the EU",
            "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/17/22nd-package-of-sanctions-eu-extends-sanctions-for-three-more-years-and-cuts-off-russia-s-financial-networks-revenue-streams-and-access-to-the-eu/"
          }
        }
      ],
      "title_en": "EU sanctions against Russia",
      "change_en": [
        "23rd package (01/01): the Lithuanian presidency aims for adoption by 24 February, according to Deutsche Welle.",
        "LNG carriers (01/01): the ban on services extends to all vessels operating in or for Russia, whoever owns them (20th package).",
        "22nd package (17/12): 82 individuals and 81 entities listed, 64 more financial institutions and 74 more shadow-fleet vessels.",
        "Crypto-assets: first use of the anti-circumvention tool against platforms.",
        "Duration: economic sanctions extended until 19 December 2029, according to the decision published in the Official Journal."
      ],
      "watch_en": [
        "Proposal of the 23rd package, which the Lithuanian presidency wants adopted by 24 February",
        "Review of economic sanctions, now at least every 12 months (expiry: 19 December 2029)",
        "Visa restrictions on all Russian tourists: dropped from the package, to be discussed later",
        "Effects on the Yamal fleet of the ban on services to LNG carriers, extended on 1 January 2027"
      ],
      "prospective": {
        "q": "Le Conseil adoptera-t-il un 23e paquet de sanctions contre la Russie d'ici au 30 juin 2027 ?",
        "q_en": "Will the Council adopt a 23rd package of sanctions against Russia by 30 June 2027?",
        "deadline": "2027-06-30",
        "result": null,
        "dates": [
          {
            "d": "2026-12-17",
            "k": "off",
            "t": "Question précédente tranchée : le 22e paquet a été adopté le 17 décembre 2026, avant l'échéance du 31 décembre.",
            "t_en": "Previous question settled: the 22nd package was adopted on 17 December 2026, before the 31 December deadline.",
            "src": "Conseil de l'UE",
            "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/17/22nd-package-of-sanctions-eu-extends-sanctions-for-three-more-years-and-cuts-off-russia-s-financial-networks-revenue-streams-and-access-to-the-eu/",
            "rel": "off"
          },
          {
            "d": null,
            "k": "tbd",
            "t": "Proposition d'un 23e paquet par la Commission et la haute représentante (aucune date annoncée).",
            "t_en": "Proposal of a 23rd package by the Commission and the High Representative (no date announced)."
          },
          {
            "d": "2027-01-01",
            "k": "off",
            "t": "Interdiction des services aux méthaniers et brise-glaces de propriété étrangère opérant en Russie (20e paquet).",
            "t_en": "Ban on services to foreign-owned LNG carriers and icebreakers operating in Russia (20th package).",
            "src": "Baird Maritime",
            "url": "https://www.bairdmaritime.com/security/incidents/piracy/factbox-the-eus-20th-package-of-russia-sanctions-in-detail",
            "rel": "press"
          },
          {
            "d": "2027-02-24",
            "k": "ann",
            "t": "Objectif de la présidence lituanienne pour l'adoption du 23e paquet (cinquième anniversaire de l'invasion à grande échelle).",
            "t_en": "The Lithuanian presidency's target for adopting the 23rd package (fifth anniversary of the full-scale invasion).",
            "src": "Censor.net, d'après Deutsche Welle",
            "src_en": "Censor.net, citing Deutsche Welle",
            "rel": "press",
            "url": "https://censor.net/en/news/4041678/lithuania-seeks-to-secure-new-sanctions-package-against-russia-by-february-24"
          }
        ],
        "scen": [
          {
            "t": "Adoption d'un 23e paquet avant le 30 juin 2027",
            "t_en": "A 23rd package adopted before 30 June 2027"
          },
          {
            "t": "Paquet proposé mais toujours bloqué au 30 juin 2027",
            "t_en": "Package proposed but still blocked on 30 June 2027"
          },
          {
            "t": "Aucune proposition d'ici au 30 juin 2027",
            "t_en": "No proposal by 30 June 2027"
          }
        ]
      }
    },
    {
      "id": "energie-russe",
      "map": {
        "start": "2025-11-15",
        "legend": [
          [
            "fillRed",
            "Fournisseur visé par les interdictions",
            "Supplier targeted by the bans"
          ],
          [
            "eu",
            "Union européenne",
            "European Union"
          ],
          [
            "star",
            "Commission européenne",
            "European Commission"
          ]
        ],
        "statuses": {
          "643": [
            {
              "from": "2025-12-02",
              "s": "fillRed"
            }
          ]
        },
        "stars": [
          {
            "name": "Bruxelles",
            "ll": [
              4.383,
              50.843
            ],
            "from": "2025-12-02",
            "name_en": "Brussels"
          }
        ],
        "callouts": [
          {
            "anchor": [
              4.383,
              50.843
            ],
            "box": [
              15,
              120,
              210
            ],
            "title": "Le règlement",
            "items": [
              {
                "from": "2025-12-02",
                "d": "02/12/2025",
                "t": "Accord politique Parlement-Conseil sur la sortie du gaz russe.",
                "t_en": "Parliament-Council political agreement on phasing out Russian gas."
              },
              {
                "from": "2026-01-26",
                "d": "26/01/2026",
                "t": "Adoption formelle par les États membres.",
                "t_en": "Formal adoption by the Member States."
              },
              {
                "from": "2026-02-02",
                "d": "02/02/2026",
                "t": "Règlement (UE) 2026/261 publié au Journal officiel.",
                "t_en": "Regulation (EU) 2026/261 published in the Official Journal."
              },
              {
                "from": "2026-07-01",
                "d": "01/07/2026",
                "t": "ACER : le gaz russe pèse encore environ 12 % de la demande.",
                "t_en": "ACER: Russian gas still about 12% of demand."
              }
            ],
            "title_en": "The regulation"
          },
          {
            "anchor": [
              38,
              56
            ],
            "box": [
              790,
              40,
              200
            ],
            "title": "Déjà interdit",
            "items": [
              {
                "from": "2026-04-25",
                "d": "25/04/2026",
                "t": "GNL russe sous contrats à court terme.",
                "t_en": "Russian LNG under short-term contracts."
              },
              {
                "from": "2026-06-17",
                "d": "17/06/2026",
                "t": "Gaz russe par gazoduc sous contrats à court terme.",
                "t_en": "Russian pipeline gas under short-term contracts."
              }
            ],
            "title_en": "Already banned"
          },
          {
            "anchor": [
              30,
              52
            ],
            "box": [
              790,
              260,
              200
            ],
            "title": "Échéances 2027",
            "items": [
              {
                "from": "2025-12-02",
                "d": "01/01/2027",
                "t": "GNL russe sous contrat à long terme.",
                "t_en": "Russian LNG under long-term contracts."
              },
              {
                "from": "2025-12-02",
                "d": "30/09/2027",
                "t": "Gaz russe par gazoduc sous contrat à long terme (au plus tard le 01/11/2027, selon le remplissage des stocks).",
                "t_en": "Russian pipeline gas under long-term contracts (01/11/2027 at the latest, depending on storage levels)."
              }
            ],
            "title_en": "2027 deadlines"
          }
        ]
      },
      "zones": [
        "643"
      ],
      "places": [
        {
          "name": "Bruxelles — Commission européenne",
          "lat": 50.843,
          "lon": 4.382,
          "name_en": "Brussels — European Commission"
        }
      ],
      "title": "Sortie des énergies russes",
      "status": "actif",
      "since": "2025-12-02",
      "updated": "2027-01-01",
      "change": [
        "GNL (01/01) : l'interdiction européenne s'applique désormais aussi aux contrats à long terme ; l'UE a reçu 15,53 millions de tonnes de GNL russe en 2026, selon S&P Global Energy.",
        "Méthaniers de Yamal (30/12) : quatre navires sur 29 transportaient du GNL le 29 décembre, selon l'ONG Urgewald ; Novatek affirme avoir d'autres clients.",
        "Slovaquie (28/12) : reçu par Vladimir Poutine à Moscou, Robert Fico critique la fin des importations d'énergie russe décidée par l'UE, que son pays conteste en justice.",
        "GNL russe (28/12) : Moscou annonce le rediriger vers d'autres pays à partir de 2027 ; la part russe dans les importations de gaz de l'Europe passerait de 13 % à environ 6 %, selon les calculs de Reuters.",
        "GNL américain (24/12) : Washington prévoit d'en vendre pour 45 milliards de dollars à l'Europe en 13 ans, selon le Financial Times ; annonce officielle attendue.",
        "Importations : + 84 % de GNL russe dans l'UE en novembre sur un mois, selon le CREA.",
        "Pétrole (16/12) : le commissaire Dan Jørgensen maintient l'objectif de sortie d'ici à la fin de 2027 ; la proposition législative n'a pas de date."
      ],
      "watch": [
        "Destination des cargaisons de Yamal après l'interdiction du 1er janvier ; livraisons à des pays tiers possibles jusqu'au 25 juillet 2027 pour les anciens contrats",
        "30 septembre 2027 : interdiction du gaz russe par gazoduc sous contrat à long terme si le remplissage des stocks est en bonne voie ; 1er novembre 2027 au plus tard",
        "Proposition législative sur le pétrole russe, reportée (date à déterminer)",
        "Recours de la Hongrie et de la Slovaquie devant la Cour de justice",
        "Second rapport de l'ACER, attendu le 1er juillet 2027"
      ],
      "events": [
        {
          "date": "2027-01-01",
          "text": "L'interdiction d'importer du GNL russe dans l'UE s'étend aux contrats à long terme ; les contrats courts sont interdits depuis le 25 avril 2026. L'UE a reçu 15,53 millions de tonnes de GNL russe en 2026 (données au 30 décembre), soit 3 % de moins en un an, selon S&P Global Energy. Jusqu'au 25 juillet 2027, les entreprises européennes liées par d'anciens contrats peuvent encore livrer ce GNL à des pays tiers.",
          "text_en": "The ban on importing Russian LNG into the EU extends to long-term contracts; short-term contracts have been banned since 25 April 2026. The EU received 15.53 million tonnes of Russian LNG in 2026 (data as of 30 December), down 3% year on year, according to S&P Global Energy. Until 25 July 2027, European companies bound by older contracts may still deliver this LNG to third countries.",
          "src": "Parlement européen, OEIL",
          "src_en": "European Parliament, OEIL",
          "rel": "off",
          "url": "https://oeil.europarl.europa.eu/oeil/en/procedure-document-summary/pdf?id=1885505",
          "srcs": [
            {
              "src": "Parlement européen, OEIL",
              "src_en": "European Parliament, OEIL",
              "rel": "off",
              "url": "https://oeil.europarl.europa.eu/oeil/en/procedure-document-summary/pdf?id=1885505"
            },
            {
              "src": "Commission européenne (représentation à Chypre)",
              "src_en": "European Commission (Representation in Cyprus)",
              "rel": "off",
              "url": "https://cyprus.representation.ec.europa.eu/news/eu-agrees-permanently-stop-russian-gas-imports-and-phase-out-russian-oil-2025-12-03_en"
            },
            {
              "src": "TASS (agence russe)",
              "src_en": "TASS (Russian agency)",
              "rel": "press",
              "url": "https://tass.com/economy/2243501"
            },
            {
              "src": "S&P Global Energy",
              "rel": "press",
              "url": "https://spglobal.com/energy/en/news-research/latest-news/lng/123126-russian-lng-tankers-sail-full-steam-before-eu-ban-pulls-up-the-anchor"
            }
          ]
        },
        {
          "date": "2026-12-30",
          "text": "GNL russe : à deux jours de l'interdiction européenne, presque tous les 29 méthaniers qui desservent l'usine de Yamal sont vides ; seuls quatre transportaient du GNL le 29 décembre, selon l'ONG Urgewald, d'après des données de suivi de Kpler. Plusieurs navires sont regroupés au nord de la Norvège et en mer de Barents. L'exploitant, Novatek, affirme avoir d'autres clients.",
          "text_en": "Russian LNG: two days before the EU ban, almost all of the 29 carriers serving the Yamal plant are empty; only four were carrying LNG on 29 December, according to the NGO Urgewald, based on Kpler tracking data. Several ships are clustered off northern Norway and in the Barents Sea. The operator, Novatek, says it has other customers.",
          "src": "Kyiv Independent",
          "rel": "press",
          "url": "https://kyivindependent.com/russias-arctic-lng-fleet-is-empty-with-nowhere-to-go-days-before-eu-ban",
          "srcs": [
            {
              "src": "Kyiv Independent",
              "rel": "press",
              "url": "https://kyivindependent.com/russias-arctic-lng-fleet-is-empty-with-nowhere-to-go-days-before-eu-ban"
            },
            {
              "src": "EUobserver",
              "rel": "press",
              "url": "https://euobserver.com/262034/russian-lng-tankers-gather-off-norway-as-eu-sanctions-threaten-moscowa-arctic-gas-trade"
            }
          ]
        },
        {
          "date": "2026-12-28",
          "text": "Le Premier ministre slovaque, Robert Fico, rencontre Vladimir Poutine à Moscou et critique les décisions de l'UE sur la fin des importations d'énergie russe, que la Slovaquie conteste en justice. Il reconnaît toutefois que son pays doit s'y conformer. L'opposition slovaque dénonce un déplacement sans mandat du gouvernement.",
          "text_en": "Slovak Prime Minister Robert Fico meets Vladimir Putin in Moscow and criticises the EU's decisions to end Russian energy imports, which Slovakia is challenging in court. He acknowledges, however, that his country has to go along with them. The Slovak opposition denounces a trip made without a government mandate.",
          "src": "Euronews",
          "rel": "press",
          "url": "https://euronews.com/2026/12/28/slovak-pm-fico-criticises-eu-sanctions-as-he-meets-putin-in-moscow",
          "srcs": [
            {
              "src": "Euronews",
              "rel": "press",
              "url": "https://euronews.com/2026/12/28/slovak-pm-fico-criticises-eu-sanctions-as-he-meets-putin-in-moscow"
            },
            {
              "src": "The Moscow Times (Reuters)",
              "rel": "press",
              "url": "https://themoscowtimes.com/2026/12/28/slovak-pm-fico-putin-discuss-ukraine-and-energy-supplies-in-moscow-a812627"
            }
          ],
          "ll": [
            37.62,
            55.75
          ],
          "lieu": "Moscou",
          "lieu_en": "Moscow"
        },
        {
          "date": "2026-12-28",
          "text": "Russie : le vice-Premier ministre Alexandre Novak annonce que le GNL russe sera redirigé vers d'autres pays à partir de 2027, au moment où l'interdiction européenne entre en vigueur, le 1er janvier. Il estime que l'UE perdra 25 à 30 milliards de m³ par an et parle de « suicide énergétique ». Selon les calculs de Reuters, la part de la Russie dans les importations de gaz de l'Europe passerait de 13 % cette année à environ 6 %.",
          "text_en": "Russia: Deputy Prime Minister Alexander Novak announces that Russian LNG will be redirected to other countries from 2027, as the EU ban takes effect on 1 January. He estimates that the EU will lose 25 to 30 billion cubic metres a year and speaks of \"energy suicide\". According to Reuters calculations, Russia's share of Europe's gas imports would fall from 13% this year to about 6%.",
          "src": "Reuters (Euronext)",
          "url": "https://live.euronext.com/en/financial-news/russia-redirect-lng-supplies-away-europe-eu-ban-looms",
          "rel": "press",
          "srcs": [
            {
              "src": "Reuters (Euronext)",
              "rel": "press",
              "url": "https://live.euronext.com/en/financial-news/russia-redirect-lng-supplies-away-europe-eu-ban-looms"
            },
            {
              "src": "TAFS, d'après Anadolu",
              "src_en": "TAFS, citing Anadolu",
              "rel": "press",
              "url": "https://tafs.uz/en/2026/12/28/russia-says-lng-will-be-redirected-to-other-markets-from-january-1-2027"
            }
          ],
          "ll": [
            37.62,
            55.75
          ],
          "lieu": "Moscou",
          "lieu_en": "Moscow"
        },
        {
          "date": "2026-12-24",
          "text": "Les États-Unis prévoient de vendre 45 milliards de dollars de GNL à l'Europe en 13 ans, rapporte le Financial Times, qui cite l'ambassadeur américain en Belgique, Bill White. Il doit présenter ces projets dans les prochains jours, ainsi que l'ambition de Washington de remplacer le groupe russe Novatek, à l'approche de l'interdiction européenne du 1er janvier. Annonce non encore officialisée.",
          "text_en": "The United States plans to sell $45 billion of LNG to Europe over 13 years, the Financial Times reports, citing the US ambassador to Belgium, Bill White. He is due to present the plans in the coming days, along with Washington's bid to replace Russia's Novatek, as the EU ban of 1 January approaches. Not yet officially announced.",
          "src": "Reuters (Devdiscourse), d'après le FT",
          "src_en": "Reuters (Devdiscourse), citing the FT",
          "url": "https://www.devdiscourse.com/article/international/4025454-us-plans-45-billion-in-lng-sales-to-europe-over-next-13-years-ft-reports",
          "rel": "press"
        },
        {
          "date": "2026-12-16",
          "text": "Devant le Parlement européen, le commissaire à l'Énergie, Dan Jørgensen, affirme que l'UE est « déterminée à éliminer tout le pétrole russe » de son système énergétique d'ici à la fin de 2027. Il s'engage à présenter la proposition législative « dès que possible », sans donner de date. La part de la Russie dans les importations de pétrole de l'UE est passée de 26 % en 2021 à 2 % en 2025.",
          "text_en": "Before the European Parliament, Energy Commissioner Dan Jørgensen says the EU is \"determined to phase out all Russian oil\" from its energy system by the end of 2027. He commits to presenting the legislative proposal \"as soon as possible\", without giving a date. Russia's share of EU oil imports fell from 26% in 2021 to 2% in 2025.",
          "src": "Agence Europe",
          "url": "https://agenceurope.eu/en/bulletin/article/14005/29/dan-jorgensen-pledges-to-phase-out-all-russian-oil-imports-into-eu-by-end-of-2027-while-european-parliament-questions-feasibility",
          "rel": "press",
          "ll": [
            7.75,
            48.58
          ],
          "lieu": "Strasbourg",
          "lieu_en": "Strasbourg"
        },
        {
          "date": "2026-12-17",
          "text": "Une porte-parole de la Commission, Anna-Kaisa Itkonen, indique que les entreprises européennes peuvent légalement continuer d'acheter du GNL russe sous contrat à long terme jusqu'à l'entrée en vigueur de l'interdiction, le 1er janvier 2027.",
          "text_en": "A Commission spokesperson, Anna-Kaisa Itkonen, says European companies may legally keep buying Russian LNG under long-term contracts until the ban takes effect on 1 January 2027.",
          "src": "IntelliNews",
          "url": "https://www.intellinews.com/eu-says-buying-russian-lng-ahead-of-jan-1-long-term-ban-is-legal-as-imports-jump-84/",
          "rel": "press"
        },
        {
          "date": "2026-12-11",
          "text": "Selon le CREA, 18 cargaisons de GNL russe de Yamal (1,3 million de tonnes) sont déchargées dans l'UE en novembre 2026 : les importations de GNL russe de l'UE augmentent de 84 % sur un mois, avant l'interdiction du 1er janvier 2027.",
          "text_en": "According to CREA, 18 cargoes of Russian Yamal LNG (1.3 million tonnes) are unloaded in the EU in November 2026: EU imports of Russian LNG rise 84% month on month, ahead of the 1 January 2027 ban.",
          "src": "CREA",
          "url": "https://energyandcleanair.org/november-2026-monthly-analysis-of-russian-fossil-fuel-exports-and-sanctions/",
          "rel": "analyse"
        },
        {
          "date": "2026-12-03",
          "text": "Le ministre hongrois István Kapitány déclare viser novembre 2027 pour être en mesure d'approvisionner la Hongrie en gaz sans importations russes ; aucune date pour le pétrole (coopération avec la Croatie sur l'oléoduc Adria-JANAF).",
          "text_en": "Hungarian minister István Kapitány says Hungary aims to be able to supply itself with gas without Russian imports by November 2027; no date for oil (cooperation with Croatia on the Adria-JANAF pipeline).",
          "src": "Euronews (entretien)",
          "url": "https://www.euronews.com/2026/12/03/hungary-says-it-is-ready-to-ditch-russian-gas-by-november-2027",
          "rel": "press"
        },
        {
          "date": "2026-07-23",
          "text": "Accord sur le 21e paquet de sanctions, qui comprend une « dérogation pour les transferts de GNL » russe obtenue par la Grèce. Sa portée exacte (contrats, destinations, durée) diffère selon les sources : à déterminer.",
          "text_en": "Agreement on the 21st sanctions package, which includes a \"derogation for LNG transfers\" of Russian gas secured by Greece. Its exact scope (contracts, destinations, duration) differs between sources: to be determined.",
          "src": "Euronews",
          "url": "https://www.euronews.com/my-europe/2026/07/23/eu-agrees-new-sanctions-against-russia-as-greece-secures-lng-exemption",
          "rel": "press"
        },
        {
          "date": "2026-07-01",
          "text": "Premier rapport de suivi de l'ACER : le gaz russe représente encore environ 12 % de la demande de l'UE. Depuis le 18 mars 2026, les importations de GNL russe ont augmenté de 17 % et celles par gazoduc de 5 % sur un an ; l'agence juge trop tôt pour conclure.",
          "src": "ACER",
          "url": "https://www.acer.europa.eu/news/acer-tracks-remaining-russian-gas-contracts-eu-during-phase-out-russian-gas-imports",
          "rel": "off",
          "text_en": "First ACER monitoring report: Russian gas still accounts for about 12% of EU demand. Since 18 March 2026, Russian LNG imports rose 17% and pipeline imports 5% year on year; the agency says it is too early to draw conclusions."
        },
        {
          "date": "2026-06-17",
          "text": "Interdiction du gaz russe par gazoduc sous contrats à court terme conclus avant le 17 juin 2025.",
          "src": "Parlement européen, OEIL",
          "url": "https://oeil.europarl.europa.eu/oeil/en/procedure-document-summary/pdf?id=1885505",
          "rel": "off",
          "text_en": "Ban on Russian pipeline gas under short-term contracts concluded before 17 June 2025."
        },
        {
          "date": "2026-04-25",
          "text": "Interdiction du GNL russe sous contrats à court terme conclus avant le 17 juin 2025.",
          "src": "Parlement européen, OEIL",
          "url": "https://oeil.europarl.europa.eu/oeil/en/procedure-document-summary/pdf?id=1885505",
          "rel": "off",
          "text_en": "Ban on Russian LNG under short-term contracts concluded before 17 June 2025."
        },
        {
          "date": "2026-04-24",
          "text": "La Slovaquie saisit la Cour de justice de l'UE contre le règlement (affaire C-398/26), après la Hongrie en février : elle estime qu'il s'agit d'une sanction qui aurait exigé l'unanimité.",
          "src": "Kyiv Independent",
          "url": "https://kyivindependent.com/slovakia-takes-eu-to-court-over-russia-energy-phase-out/",
          "rel": "press",
          "text_en": "Slovakia brings an action against the regulation before the EU Court of Justice (case C-398/26), after Hungary in February: it argues it is a sanction that would have required unanimity."
        },
        {
          "date": "2026-03-24",
          "text": "La proposition législative visant à inscrire dans la loi la sortie du pétrole russe d'ici fin 2027, attendue mi-avril, est reportée sans nouvelle date en raison du contexte géopolitique.",
          "src": "Global News (Reuters)",
          "url": "https://globalnews.ca/news/11743503/eu-will-delay-proposal-to-permanently-ban-russian-oil-imports/",
          "rel": "press",
          "text_en": "The legislative proposal to enshrine the phase-out of Russian oil by end-2027 in law, expected in mid-April, is postponed with no new date due to the geopolitical context."
        },
        {
          "date": "2026-02-02",
          "text": "Publication au Journal officiel du règlement (UE) 2026/261 ; entrée en vigueur le lendemain.",
          "src": "Commission européenne",
          "url": "https://energy.ec.europa.eu/news/eu-takes-next-step-towards-energy-independence-russia-2026-02-02_en",
          "rel": "off",
          "text_en": "Publication of Regulation (EU) 2026/261 in the Official Journal; entry into force the following day."
        },
        {
          "date": "2026-01-26",
          "text": "Adoption formelle du règlement par les États membres.",
          "src": "Commission européenne",
          "url": "https://energy.ec.europa.eu/strategy/repowereu-roadmap_en",
          "rel": "off",
          "text_en": "Formal adoption of the regulation by the Member States."
        },
        {
          "date": "2025-12-02",
          "text": "Accord politique entre le Parlement européen et le Conseil sur la sortie du gaz russe.",
          "src": "Commission européenne",
          "url": "https://energy.ec.europa.eu/strategy/repowereu-roadmap_en",
          "rel": "off",
          "text_en": "Political agreement between the European Parliament and the Council on phasing out Russian gas."
        }
      ],
      "title_en": "Phasing out Russian energy",
      "change_en": [
        "LNG (01/01): the EU ban now also applies to long-term contracts; the EU received 15.53 million tonnes of Russian LNG in 2026, according to S&P Global Energy.",
        "Yamal carriers (30/12): four of 29 ships were carrying LNG on 29 December, according to the NGO Urgewald; Novatek says it has other customers.",
        "Slovakia (28/12): received by Vladimir Putin in Moscow, Robert Fico criticises the EU's decision to end Russian energy imports, which his country is challenging in court.",
        "Russian LNG (28/12): Moscow says it will redirect it to other countries from 2027; Russia's share of Europe's gas imports would fall from 13% to about 6%, according to Reuters calculations.",
        "US LNG (24/12): Washington plans to sell $45 billion of it to Europe over 13 years, according to the Financial Times; official announcement pending.",
        "Imports: Russian LNG into the EU up 84% month on month in November, according to CREA.",
        "Oil (16/12): Commissioner Dan Jørgensen restates the goal of a phase-out by the end of 2027; the legislative proposal has no date."
      ],
      "watch_en": [
        "Destination of Yamal cargoes after the 1 January ban; deliveries to third countries possible until 25 July 2027 under older contracts",
        "30 September 2027: ban on Russian pipeline gas under long-term contracts if storage filling is on track; 1 November 2027 at the latest",
        "Legislative proposal on Russian oil, postponed (date to be determined)",
        "Hungary's and Slovakia's actions before the Court of Justice",
        "Second ACER report, due 1 July 2027"
      ],
      "prospective": {
        "q": "La Commission présentera-t-elle sa proposition législative de sortie du pétrole russe d'ici au 30 juin 2027 ?",
        "q_en": "Will the Commission present its legislative proposal to phase out Russian oil by 30 June 2027?",
        "deadline": "2027-06-30",
        "result": null,
        "dates": [
          {
            "d": "2027-01-01",
            "k": "off",
            "t": "Interdiction du GNL russe sous contrat à long terme.",
            "t_en": "Ban on Russian LNG under long-term contracts.",
            "src": "Parlement européen, OEIL",
            "url": "https://oeil.europarl.europa.eu/oeil/en/procedure-document-summary/pdf?id=1885505",
            "rel": "off"
          },
          {
            "d": "2027-07-01",
            "k": "ann",
            "t": "Second rapport de suivi de l'ACER.",
            "t_en": "Second ACER monitoring report.",
            "src": "ACER",
            "url": "https://www.acer.europa.eu/news/acer-tracks-remaining-russian-gas-contracts-eu-during-phase-out-russian-gas-imports",
            "rel": "off"
          },
          {
            "d": "2027-09-30",
            "d2": "2027-11-01",
            "k": "off",
            "t": "Interdiction du gaz russe par gazoduc sous contrat à long terme : 30 septembre si le remplissage des stocks de gaz est en bonne voie, 1er novembre au plus tard.",
            "t_en": "Ban on Russian pipeline gas under long-term contracts: 30 September if gas storage filling is on track, 1 November at the latest.",
            "src": "Parlement européen, OEIL",
            "url": "https://oeil.europarl.europa.eu/oeil/en/procedure-document-summary/pdf?id=1885505",
            "rel": "off"
          },
          {
            "d": null,
            "k": "tbd",
            "t": "Proposition législative sur le pétrole russe, reportée en mars 2026 sans nouvelle date.",
            "t_en": "Legislative proposal on Russian oil, postponed in March 2026 with no new date.",
            "src": "Global News (Reuters)",
            "url": "https://globalnews.ca/news/11743503/eu-will-delay-proposal-to-permanently-ban-russian-oil-imports/",
            "rel": "press"
          },
          {
            "d": null,
            "k": "tbd",
            "t": "Décisions de la Cour de justice sur les recours de la Hongrie et de la Slovaquie.",
            "t_en": "Court of Justice rulings on the actions brought by Hungary and Slovakia."
          }
        ],
        "scen": [
          {
            "t": "Proposition présentée d'ici au 30 juin 2027",
            "t_en": "Proposal presented by 30 June 2027"
          },
          {
            "t": "Proposition encore reportée au-delà",
            "t_en": "Proposal postponed again beyond that date"
          },
          {
            "t": "Sortie du pétrole traitée par les seules sanctions, sans texte dédié",
            "t_en": "Oil phase-out handled through sanctions only, with no dedicated law"
          }
        ]
      }
    },
    {
      "id": "dissuasion",
      "map": {
        "start": "2025-12-01",
        "legend": [
          [
            "fillBlue",
            "France, puissance nucléaire",
            "France, nuclear power"
          ],
          [
            "outlineGreen",
            "Groupe de pilotage nucléaire avec la France",
            "Nuclear steering group with France"
          ],
          [
            "fillOchre",
            "A rejoint la « dissuasion avancée »",
            "Has joined \"forward deterrence\""
          ],
          [
            "star",
            "Île Longue, base des sous-marins nucléaires",
            "Île Longue, nuclear submarine base"
          ]
        ],
        "statuses": {
          "208": [
            {
              "from": "2026-12-03",
              "s": "outlineGreen"
            }
          ],
          "246": [
            {
              "from": "2026-09-14",
              "s": "fillOchre"
            }
          ],
          "250": [
            {
              "from": "2025-12-01",
              "s": "fillBlue"
            }
          ],
          "276": [
            {
              "from": "2026-03-02",
              "s": "outlineGreen"
            }
          ],
          "528": [
            {
              "from": "2026-10-14",
              "s": "outlineGreen"
            }
          ],
          "578": [
            {
              "from": "2026-05-27",
              "s": "fillOchre"
            }
          ],
          "616": [
            {
              "from": "2026-07-10",
              "s": "outlineGreen"
            }
          ],
          "752": [
            {
              "from": "2026-04-23",
              "s": "outlineGreen"
            }
          ],
          "826": [
            {
              "from": "2025-12-10",
              "s": "outlineGreen"
            }
          ],
          "056": [
            {
              "from": "2026-10-01",
              "s": "outlineGreen"
            }
          ]
        },
        "stars": [
          {
            "name": "Île Longue",
            "ll": [
              -4.509,
              48.307
            ],
            "from": "2026-03-02",
            "name_en": "Île Longue"
          }
        ],
        "callouts": [
          {
            "anchor": [
              -4.509,
              48.307
            ],
            "box": [
              355,
              630,
              260
            ],
            "title": "France",
            "items": [
              {
                "from": "2026-03-02",
                "d": "02/03/2026",
                "t": "Discours de l'Île Longue : la « dissuasion avancée » à dimension européenne.",
                "t_en": "Île Longue speech: \"forward deterrence\" with a European dimension."
              }
            ],
            "title_en": "France"
          },
          {
            "anchor": [
              17,
              63
            ],
            "box": [
              790,
              40,
              200
            ],
            "title": "Dissuasion avancée",
            "items": [
              {
                "from": "2026-05-27",
                "d": "27/05/2026",
                "t": "La Norvège la rejoint.",
                "t_en": "Norway joins."
              },
              {
                "from": "2026-09-14",
                "d": "14/09/2026",
                "t": "La Finlande la rejoint.",
                "t_en": "Finland joins."
              },
              {
                "from": "2026-12-02",
                "d": "02/12/2026",
                "t": "Cadres de coopération : Pays-Bas (02/12), Danemark (03/12).",
                "t_en": "Cooperation frameworks: Netherlands (02/12), Denmark (03/12)."
              }
            ],
            "title_en": "Forward deterrence"
          },
          {
            "anchor": [
              2.35,
              48.86
            ],
            "box": [
              15,
              40,
              210
            ],
            "title": "Groupes de pilotage",
            "items": [
              {
                "from": "2025-12-10",
                "d": "10/12/2025",
                "t": "Royaume-Uni",
                "t_en": "United Kingdom"
              },
              {
                "from": "2026-03-02",
                "d": "02/03/2026",
                "t": "Allemagne (déclaration conjointe)",
                "t_en": "Germany (joint declaration)"
              },
              {
                "from": "2026-04-23",
                "d": "23/04/2026",
                "t": "Suède",
                "t_en": "Sweden"
              },
              {
                "from": "2026-07-10",
                "d": "10/07/2026",
                "t": "Pologne",
                "t_en": "Poland"
              },
              {
                "from": "2026-10-01",
                "d": "01/10/2026",
                "t": "Belgique",
                "t_en": "Belgium"
              },
              {
                "from": "2026-10-14",
                "d": "14/10/2026",
                "t": "Pays-Bas",
                "t_en": "Netherlands"
              },
              {
                "from": "2026-10-27",
                "d": "27/10/2026",
                "t": "Finlande",
                "t_en": "Finland"
              },
              {
                "from": "2026-12-03",
                "d": "03/12/2026",
                "t": "Danemark",
                "t_en": "Denmark"
              }
            ],
            "title_en": "Steering groups"
          }
        ]
      },
      "zones": [
        "250",
        "276",
        "826",
        "752",
        "056",
        "528",
        "578",
        "246",
        "616",
        "208"
      ],
      "places": [
        {
          "name": "Île Longue — base des sous-marins nucléaires",
          "lat": 48.307,
          "lon": -4.509,
          "name_en": "Île Longue — nuclear submarine base"
        }
      ],
      "title": "Dissuasion nucléaire européenne",
      "status": "actif",
      "since": "2025-12-10",
      "updated": "2026-12-23",
      "change": [
        "Moscou (18/12) : la Russie dit suivre de près les programmes balistique et nucléaire français et évoque un risque d'affrontement direct avec l'OTAN.",
        "Sarmat (17/12) : Vladimir Poutine affirme qu'un premier régiment de ces missiles est en service de combat, sans vérification indépendante.",
        "Finlande et Suède (17/12) : il ordonne de préparer l'accueil de troupes supplémentaires près de ces deux pays.",
        "Dissuasion avancée (16/12) : la France et la Belgique adoptent un cadre de coopération, après les Pays-Bas (02/12) et le Danemark (03/12)."
      ],
      "watch": [
        "Nouvelles adhésions et nouveaux groupes de pilotage bilatéraux",
        "Exercices conjoints avec les forces stratégiques françaises"
      ],
      "events": [
        {
          "date": "2026-12-18",
          "text": "La porte-parole du ministère russe des Affaires étrangères, Maria Zakharova, affirme que Moscou suit « de la manière la plus attentive » le développement accéléré des programmes balistique et nucléaire français et prendra au besoin des mesures supplémentaires. Selon elle, les actions de Paris, dont les livraisons d'armes à l'Ukraine, risquent de mener à un affrontement militaire direct entre la Russie et l'OTAN. Position russe.",
          "text_en": "Russian Foreign Ministry spokeswoman Maria Zakharova says Moscow is following \"in the closest possible way\" the accelerated development of France's missile and nuclear programmes and will take additional measures if needed. According to her, Paris's actions, including arms deliveries to Ukraine, risk leading to a direct military clash between Russia and NATO. Russian position.",
          "src": "Interfax (média russe)",
          "src_en": "Interfax (Russian outlet)",
          "url": "https://www.interfax.ru/world/1137473",
          "rel": "claim",
          "srcs": [
            {
              "src": "Interfax (média russe)",
              "src_en": "Interfax (Russian outlet)",
              "rel": "press",
              "url": "https://www.interfax.ru/world/1137473"
            },
            {
              "src": "EADaily (média russe)",
              "src_en": "EADaily (Russian outlet)",
              "rel": "press",
              "url": "https://eadaily.com/ru/news/2026/12/18/zaharova-pro-ugrozy-iz-francii-znaem-a-pro-britaniyu-i-govorit-nechego"
            }
          ],
          "ll": [
            37.62,
            55.75
          ],
          "lieu": "Moscou",
          "lieu_en": "Moscow"
        },
        {
          "date": "2026-12-17",
          "text": "Devant le collège du ministère russe de la Défense, à Moscou, Vladimir Poutine affirme qu'un premier régiment de missiles intercontinentaux Sarmat est en service de combat et ordonne de préparer des infrastructures pour des troupes supplémentaires près des nouveaux membres de l'OTAN (Finlande et Suède). Le ministre Andreï Belooussov annonce deux sous-marins nucléaires Boreï-A de plus d'ici à 2030. Affirmations russes, sans vérification indépendante.",
          "text_en": "Before the Russian Defence Ministry board in Moscow, Vladimir Putin claims that a first regiment of Sarmat intercontinental missiles is on combat duty and orders infrastructure to be prepared for additional troops near NATO's newest members (Finland and Sweden). Minister Andrei Belousov announces two more Borei-A nuclear submarines by 2030. Russian claims, not independently verified.",
          "src": "Russia Matters (Harvard)",
          "url": "https://www.russiamatters.org/news/russia-review/russia-review-dec-11-18-2026",
          "rel": "claim",
          "ll": [
            37.62,
            55.75
          ],
          "lieu": "Moscou",
          "lieu_en": "Moscow"
        },
        {
          "date": "2026-12-16",
          "text": "Déclaration conjointe franco-belge d'Emmanuel Macron et du Premier ministre Bart De Wever : un cadre de coopération bilatérale sur la dissuasion avancée, dans le respect de l'indépendance de la dissuasion française, complémentaire de la mission nucléaire de l'OTAN, à laquelle la Belgique contribue avec des avions à double capacité.",
          "text_en": "Franco-Belgian joint statement by Emmanuel Macron and Prime Minister Bart De Wever: a framework for bilateral cooperation on forward deterrence, respecting the independence of the French deterrent and complementary to NATO's nuclear mission, to which Belgium contributes Dual Capable Aircraft.",
          "src": "Élysée",
          "url": "https://www.elysee.fr/en/emmanuel-macron/2026/12/16/joint-statement-on-strengthening-franco-belgian-cooperation-on-forward-deterrence",
          "rel": "off"
        },
        {
          "date": "2026-12-13",
          "text": "Vladimir Poutine affirme à la télévision d'État que le missile intercontinental lourd Sarmat est en service opérationnel depuis « deux mois ». Ni le lieu ni le nombre de missiles ne sont précisés ; aucune confirmation indépendante. Le développement accuse plusieurs années de retard, avec un essai jugé raté en 2024.",
          "src": "The Defense Post (d'après TASS)",
          "url": "https://thedefensepost.com/2026/12/14/russia-sarmat-nuclear-missile/",
          "rel": "claim",
          "text_en": "Vladimir Putin tells state TV that the Sarmat heavy intercontinental missile has been on combat duty for \"a couple of months\". Neither location nor number is given; no independent confirmation. Development is years behind schedule, with a test judged to have failed in 2024."
        },
        {
          "date": "2026-12-10",
          "text": "Le secrétaire général de l'OTAN, Mark Rutte, et les ambassadeurs des 32 Alliés visitent la base des sous-marins nucléaires de l'île Longue. Selon un diplomate de l'OTAN, l'objectif est de montrer que la dissuasion française est « forte, crédible, modernisée » et contribue à la sécurité de l'Alliance.",
          "text_en": "NATO Secretary General Mark Rutte and the ambassadors of the 32 Allies visit the Île Longue nuclear submarine base. According to a NATO diplomat, the aim is to show that French deterrence is \"strong, credible, modernised\" and contributes to Alliance security.",
          "src": "Reuters",
          "url": "https://kfgo.com/2026/12/10/natos-rutte-and-senior-diplomats-visit-french-nuclear-base/",
          "rel": "press"
        },
        {
          "date": "2026-12-10",
          "text": "Conférence de presse annuelle de Vladimir Poutine : il affirme que l'arsenal nucléaire russe surpasse largement celui des pays de l'OTAN et annonce un renforcement de la sécurité de l'enclave de Kaliningrad.",
          "text_en": "Vladimir Putin's annual press conference: he claims Russia's nuclear arsenal far exceeds that of NATO countries and announces stronger security for the Kaliningrad exclave.",
          "src": "CBS News",
          "url": "https://www.yahoo.com/news/world/articles/putin-touts-nuclear-arsenal-during-172525106.html",
          "rel": "claim"
        },
        {
          "date": "2026-12-10",
          "text": "Lors de la même conférence, Vladimir Poutine juge le potentiel nucléaire de la France « incomparable » avec celui des États-Unis et estime que seuls des « novices » peuvent envisager un parapluie nucléaire français ou britannique à la place du parapluie américain.",
          "text_en": "At the same press conference, Vladimir Putin calls France's nuclear potential \"incomparable\" with that of the United States and says only \"novices\" can consider a French or British nuclear umbrella replacing the American one.",
          "src": "AOL (dépêche)",
          "url": "https://www.aol.co.uk/articles/putin-issues-chilling-ww3-nuke-094500000.html",
          "rel": "claim"
        },
        {
          "date": "2026-12-03",
          "text": "Déclaration conjointe franco-danoise : un cadre de coopération en matière de dissuasion nucléaire, complémentaire de la mission nucléaire de l'OTAN. Un groupe de pilotage nucléaire franco-danois a tenu sa première réunion à Paris.",
          "src": "Élysée",
          "url": "https://www.elysee.fr/emmanuel-macron/2026/12/03/declaration-conjointe-sur-le-renforcement-de-la-cooperation-franco-danoise-en-matiere-de-dissuasion-avancee",
          "rel": "off",
          "text_en": "Franco-Danish joint statement: a framework for cooperation on nuclear deterrence, complementary to NATO's nuclear mission. A Franco-Danish nuclear steering group has held its first meeting in Paris."
        },
        {
          "date": "2026-12-02",
          "text": "Déclaration conjointe franco-néerlandaise, en marge du séminaire intergouvernemental : un cadre de coopération bilatérale sur la dissuasion avancée (dialogue structuré, options de coopération concrète entre les forces armées).",
          "src": "Élysée",
          "url": "https://www.elysee.fr/en/emmanuel-macron/2026/12/02/joint-statement-on-strengthening-franco-dutch-cooperation-on-forward-deterrence",
          "rel": "off",
          "text_en": "Franco-Dutch joint statement, on the margins of the intergovernmental seminar: a framework for bilateral cooperation on forward deterrence (structured dialogue, options for concrete cooperation between the armed forces)."
        },
        {
          "date": "2026-11-10",
          "text": "Le groupe de pilotage nucléaire franco-britannique, réuni à Londres, décide d'engager l'utilisation croisée d'installations d'essais souveraines. Le Royaume-Uni a participé à l'exercice nucléaire aéroporté français Rummy.",
          "src": "Élysée",
          "url": "https://www.elysee.fr/emmanuel-macron/2026/11/10/le-groupe-de-pilotage-franco-britannique-sur-le-nucleaire-fait-avancer-les-travaux-dans-le-cadre-de-la-declaration-de-northwood",
          "rel": "off",
          "text_en": "The Franco-British nuclear steering group, meeting in London, decides to begin reciprocal use of sovereign trials facilities. The UK took part in the French airborne nuclear exercise Rummy."
        },
        {
          "date": "2026-10-27",
          "text": "Première réunion du groupe de pilotage nucléaire franco-finlandais à Paris.",
          "src": "Élysée",
          "url": "https://www.elysee.fr/emmanuel-macron/2026/10/29/la-france-et-la-finlande-ont-tenu-leur-premiere-reunion-du-groupe-de-pilotage-nucleaire-a-paris-le-mardi-27-octobre",
          "rel": "off",
          "text_en": "First meeting of the Franco-Finnish nuclear steering group in Paris."
        },
        {
          "date": "2026-10-14",
          "text": "Première réunion du groupe de pilotage nucléaire franco-néerlandais à Paris.",
          "src": "Élysée",
          "url": "https://www.elysee.fr/emmanuel-macron/2026/10/15/la-france-et-les-pays-bas-ont-tenu-leur-premiere-reunion-du-groupe-de-pilotage-nucleaire-a-paris",
          "rel": "off",
          "text_en": "First meeting of the Franco-Dutch nuclear steering group in Paris."
        },
        {
          "date": "2026-10-01",
          "text": "L'Élysée annonce la première réunion du groupe de pilotage nucléaire franco-belge.",
          "src": "Élysée",
          "url": "https://www.elysee.fr/emmanuel-macron/2026/10/01/la-france-et-la-belgique-ont-tenu-leur-premiere-reunion-du-groupe-de-pilotage-nucleaire-a-paris",
          "rel": "off",
          "text_en": "The Élysée announces the first meeting of the Franco-Belgian nuclear steering group."
        },
        {
          "date": "2026-09-14",
          "text": "La Finlande rejoint la dissuasion avancée française.",
          "src": "Élysée",
          "url": "https://www.elysee.fr/emmanuel-macron/2026/09/14/declaration-conjointe-sur-la-participation-de-la-finlande-a-la-dissuasion-avancee-francaise",
          "rel": "off",
          "text_en": "Finland joins French forward deterrence."
        },
        {
          "date": "2026-07-17",
          "text": "Conseil franco-allemand de défense et de sécurité : consultations sur l'articulation entre capacités conventionnelles et dissuasion nucléaire.",
          "src": "Élysée",
          "url": "https://www.elysee.fr/emmanuel-macron/2026/07/17/conclusions-du-conseil-franco-allemand-de-defense-et-de-securite-du-17-juillet-2026",
          "rel": "off",
          "text_en": "Franco-German Defence and Security Council: consultations on how conventional capabilities and nuclear deterrence fit together."
        },
        {
          "date": "2026-07-10",
          "text": "Première réunion du groupe de pilotage nucléaire franco-polonais à Paris ; adoption d'une feuille de route commune.",
          "src": "Élysée",
          "url": "https://www.elysee.fr/en/emmanuel-macron/2026/07/10/france-and-poland-held-their-first-nuclear-steering-group-meeting-in-paris",
          "rel": "off",
          "text_en": "First meeting of the Franco-Polish nuclear steering group in Paris; adoption of a joint roadmap."
        },
        {
          "date": "2026-05-27",
          "text": "La Norvège rejoint la dissuasion avancée.",
          "src": "Vie publique",
          "url": "https://www.vie-publique.fr/en-bref/302309-dissuasion-avancee-evolution-doctrine-nucleaire-francaise",
          "rel": "off",
          "text_en": "Norway joins forward deterrence."
        },
        {
          "date": "2026-04-23",
          "text": "Premier groupe de pilotage nucléaire franco-suédois à Paris.",
          "src": "Élysée",
          "url": "https://www.elysee.fr/emmanuel-macron/2026/04/27/la-france-et-la-suede-ont-reuni-a-paris-le-groupe-de-pilotage-nucleaire",
          "rel": "off",
          "text_en": "First Franco-Swedish nuclear steering group in Paris."
        },
        {
          "date": "2026-03-02",
          "text": "Discours de l'Île Longue : le président de la République présente la « dissuasion avancée » à dimension européenne. Déclaration franco-allemande créant un groupe de pilotage nucléaire.",
          "src": "Élysée",
          "url": "https://www.elysee.fr/emmanuel-macron/2026/03/02/declaration-conjointe-du-president-macron-et-du-chancelier-merz",
          "rel": "off",
          "text_en": "Île Longue speech: the President of the Republic presents \"forward deterrence\" with a European dimension. Franco-German declaration creating a nuclear steering group.",
          "cit": {
            "t": "Cette coopération franco-allemande viendra compléter, et non remplacer, la dissuasion nucléaire de l'OTAN […]",
            "lang": "fr",
            "en": "This Franco-German cooperation will complement, not replace, NATO's nuclear deterrence […]",
            "who": "Déclaration conjointe d'Emmanuel Macron et de Friedrich Merz",
            "who_en": "Joint declaration by Emmanuel Macron and Friedrich Merz"
          }
        },
        {
          "date": "2025-12-10",
          "text": "Première réunion du groupe de pilotage nucléaire franco-britannique à Paris.",
          "src": "Élysée",
          "url": "https://www.elysee.fr/emmanuel-macron/2025/12/18/le-nouveau-groupe-de-pilotage-nucleaire-franco-britannique-sest-reuni-a-paris",
          "rel": "off",
          "text_en": "First meeting of the Franco-British nuclear steering group in Paris."
        }
      ],
      "title_en": "European nuclear deterrence",
      "change_en": [
        "Moscow (18/12): Russia says it is closely following France's missile and nuclear programmes and raises the risk of a direct clash with NATO.",
        "Sarmat (17/12): Vladimir Putin claims a first regiment of these missiles is on combat duty, without independent verification.",
        "Finland and Sweden (17/12): he orders preparations to host additional troops near these two countries.",
        "Forward deterrence (16/12): France and Belgium adopt a cooperation framework, after the Netherlands (02/12) and Denmark (03/12)."
      ],
      "watch_en": [
        "New members and new bilateral steering groups",
        "Joint exercises with French strategic forces"
      ],
      "prospective": {
        "q": "La France conclura-t-elle d'ici au 31 mars 2027 un nouveau cadre bilatéral de « dissuasion avancée » avec un État européen, après les Pays-Bas et le Danemark ?",
        "q_en": "Will France conclude a new bilateral \"forward deterrence\" framework with a European state by 31 March 2027, after the Netherlands and Denmark?",
        "deadline": "2027-03-31",
        "result": {
          "answer": "oui",
          "date": "2026-12-16",
          "note": "La France et la Belgique sont convenues le 16 décembre 2026 d'un cadre de coopération bilatérale sur la dissuasion avancée (déclaration conjointe, Élysée).",
          "note_en": "On 16 December 2026, France and Belgium agreed on a framework for bilateral cooperation on forward deterrence (joint statement, Élysée)."
        },
        "dates": [
          {
            "d": null,
            "k": "tbd",
            "t": "Prochaines réunions des groupes de pilotage nucléaire bilatéraux (pas de calendrier public).",
            "t_en": "Next meetings of the bilateral nuclear steering groups (no public schedule)."
          },
          {
            "d": "2027-04-11",
            "k": "off",
            "t": "Élection présidentielle française, premier tour (second tour le 25 avril 2027).",
            "t_en": "French presidential election, first round (second round on 25 April 2027).",
            "src": "info.gouv.fr",
            "url": "https://www.info.gouv.fr/actualite/presidentielle-2027-date-a-retenir-et-informations-cles",
            "rel": "off"
          }
        ],
        "scen": [
          {
            "t": "Au moins un nouveau cadre signé d'ici au 31 mars 2027",
            "t_en": "At least one new framework signed by 31 March 2027"
          },
          {
            "t": "Coopération poursuivie (réunions, exercices) sans nouveau cadre",
            "t_en": "Cooperation continues (meetings, exercises) without a new framework"
          },
          {
            "t": "Pause dans l'attente de l'élection présidentielle",
            "t_en": "Pause pending the presidential election"
          }
        ]
      }
    },
    {
      "id": "resilience",
      "zones": [
        "250",
        "528"
      ],
      "places": [],
      "title": "Résilience des nations face à un conflit majeur",
      "status": "actif",
      "since": "2025-11-17",
      "updated": "2026-12-24",
      "change": [
        "France (24/12) : la loi « résilience » (NIS 2, REC, DORA) est publiée au Journal officiel ; 18 secteurs et près de 15 000 entités concernés selon vie-publique.fr, plus de 18 000 selon Localtis ; de nombreuses modalités restent à fixer par décret.",
        "Lituanie (22/12) : le Parlement interdit aux citoyens russes et bélarusses d'acheter des biens immobiliers près de sites stratégiques."
      ],
      "watch": [
        "Publication des décrets d'application de la loi « résilience » (loi n° 2026-1234 du 23 décembre 2026)",
        "Réponse du Gouvernement aux 46 recommandations du Sénat",
        "Publication éventuelle de la Stratégie nationale de résilience, aujourd'hui classifiée",
        "Futur Plan de défense et de sécurité nationale (PDSN)"
      ],
      "events": [
        {
          "date": "2026-12-24",
          "text": "France : la loi n° 2026-1234 du 23 décembre 2026 relative à la résilience des infrastructures critiques et au renforcement de la cybersécurité est publiée au Journal officiel. Son titre II, consacré à la cybersécurité, classe de nombreuses collectivités territoriales parmi les entités « essentielles » ou « importantes ».",
          "text_en": "France: Law No. 2026-1234 of 23 December 2026 on critical infrastructure resilience and cybersecurity is published in the Official Journal. Its Title II, on cybersecurity, classifies many local authorities as \"essential\" or \"important\" entities.",
          "src": "Weka",
          "url": "https://www.weka.fr/actualite/securite/breve_juridique/cybersecurite-nis-2-publication-de-la-loi-resilience-les-collectivites-directement-concernees-232610/",
          "rel": "press",
          "srcs": [
            {
              "src": "Weka",
              "rel": "press",
              "url": "https://www.weka.fr/actualite/securite/breve_juridique/cybersecurite-nis-2-publication-de-la-loi-resilience-les-collectivites-directement-concernees-232610/"
            },
            {
              "src": "Sommaire du Journal officiel (Kohen Avocats)",
              "src_en": "Official Journal contents (Kohen Avocats)",
              "rel": "press",
              "url": "https://kohenavocats.com/journal-officiel/24-decembre-2026/"
            }
          ],
          "ll": [
            2.35,
            48.86
          ],
          "lieu": "Paris",
          "lieu_en": "Paris"
        },
        {
          "date": "2026-12-22",
          "text": "Lituanie : le Parlement interdit aux citoyens russes et bélarusses, même titulaires d'un permis de séjour permanent, et aux entreprises qu'ils possèdent ou contrôlent, d'acheter des biens immobiliers près de sites stratégiques, notamment militaires (88 voix pour, 4 abstentions, aucune contre). Les propriétaires actuels et les héritiers sont exemptés. Le texte doit entrer en vigueur le 1er janvier 2027, après signature du président.",
          "text_en": "Lithuania: Parliament bars Russian and Belarusian citizens, even those with permanent residence permits, and companies they own or control, from buying property near strategic sites, including military ones (88 votes in favour, 4 abstentions, none against). Current owners and heirs are exempt. The law is due to take effect on 1 January 2027, once signed by the president.",
          "src": "Kyiv Post",
          "url": "https://www.kyivpost.com/post/93717",
          "rel": "press",
          "srcs": [
            {
              "src": "Kyiv Post",
              "rel": "press",
              "url": "https://www.kyivpost.com/post/93717"
            },
            {
              "src": "The Brussels Times",
              "rel": "press",
              "url": "https://www.brusselstimes.com/belgium/2461500/lithuania-bans-belarusians-and-russians-from-buying-property-near-strategic-sites"
            }
          ],
          "ll": [
            25.28,
            54.69
          ],
          "lieu": "Vilnius",
          "lieu_en": "Vilnius"
        },
        {
          "date": "2026-12-15",
          "text": "Adoption définitive par le Parlement du projet de loi relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité : après l'Assemblée nationale le 14 décembre, le Sénat adopte le texte de la commission mixte paritaire le 15 décembre. Plus de 18 000 entités publiques et privées de 18 secteurs critiques (énergie, santé, transports…) sont concernées selon Localtis, près de 15 000 selon vie-publique.fr ; de nombreuses dispositions de NIS 2 sont renvoyées à des décrets.",
          "text_en": "Parliament gives final approval to the bill on critical infrastructure resilience and cybersecurity: after the National Assembly on 14 December, the Senate adopts the joint committee text on 15 December. More than 18,000 public and private entities in 18 critical sectors (energy, health, transport, etc.) are covered according to Localtis, nearly 15,000 according to vie-publique.fr; many NIS 2 provisions are left to decrees.",
          "src": "Banque des Territoires (Localtis)",
          "url": "https://www.banquedesterritoires.fr/cybersecurite-le-parlement-enfin-adopte-le-projet-de-loi",
          "rel": "press",
          "srcs": [
            {
              "src": "Banque des Territoires (Localtis)",
              "rel": "press",
              "url": "https://www.banquedesterritoires.fr/cybersecurite-le-parlement-enfin-adopte-le-projet-de-loi"
            },
            {
              "src": "vie-publique.fr",
              "rel": "off",
              "url": "https://www.vie-publique.fr/loi/295752-loi-resilience-infrastructures-critiques-cybersecurite-23-decembre-2026"
            }
          ],
          "ll": [
            2.35,
            48.86
          ],
          "lieu": "Paris",
          "lieu_en": "Paris"
        },
        {
          "date": "2026-12-10",
          "text": "Accord en commission mixte paritaire sur le projet de loi relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité (transposition des directives REC, NIS 2 et DORA). Le nombre d'entités soumises à des obligations renforcées passerait d'environ 500 à 15 000-18 000. Votes finaux : Assemblée nationale le 14 décembre, Sénat le 15 décembre.",
          "text_en": "Joint committee agreement on the bill on critical infrastructure resilience and cybersecurity (transposing the CER, NIS 2 and DORA directives). The number of entities subject to stronger obligations would rise from about 500 to 15,000-18,000. Final votes: National Assembly on 14 December, Senate on 15 December.",
          "src": "LCP",
          "url": "https://lcp.fr/actualites/cybersecurite-vers-l-adoption-definitive-du-projet-de-loi-cyber-resilience-446624",
          "rel": "press"
        },
        {
          "date": "2026-12-02",
          "text": "Sénat : rapport d'information n° 218 sur la résilience et la défense opérationnelle du territoire (rapporteurs Hugues Saury et Marie-Arlette Carlotti), adopté à l'unanimité par la commission des affaires étrangères et de la défense. Il formule 46 recommandations, dont la publication de la Stratégie nationale de résilience, la diffusion massive du guide « Tous responsables » et la publication annuelle des dépenses engagées au titre du « 1,5 % OTAN ».",
          "src": "Sénat",
          "url": "https://www.senat.fr/notice-rapport/2026/r26-218-notice.html",
          "rel": "off",
          "text_en": "French Senate: information report No. 218 on resilience and operational territorial defence (rapporteurs Hugues Saury and Marie-Arlette Carlotti), adopted unanimously by the Foreign Affairs and Defence Committee. It makes 46 recommendations, including publishing the National Resilience Strategy, distributing the \"Tous responsables\" guide on a large scale and publishing each year the spending counted towards the \"NATO 1.5%\"."
        },
        {
          "date": "2026-08-16",
          "text": "France : promulgation de la loi actualisant la programmation militaire 2024-2030. Elle crée l'état d'alerte de sécurité nationale, un régime d'exception activable par décret en cas de menace grave et actuelle.",
          "src": "Vie publique",
          "url": "https://www.vie-publique.fr/loi/302742-actualisation-lpm-2024-2030-etat-dalerte-de-securite-nationale",
          "rel": "off",
          "text_en": "France: the law updating the 2024-2030 military programming is enacted. It creates the national security alert state, an emergency regime that can be activated by decree in the event of a serious and current threat."
        },
        {
          "date": "2025-11-20",
          "text": "France : le SGDSN publie le guide « Tous responsables » pour préparer les citoyens aux crises majeures.",
          "src": "info.gouv.fr",
          "url": "https://www.info.gouv.fr/actualite/tous-responsables-un-guide-pour-mieux-faire-face-aux-risques",
          "rel": "off",
          "text_en": "France: the SGDSN publishes the \"Tous responsables\" guide to prepare citizens for major crises."
        },
        {
          "date": "2025-11-17",
          "text": "Pays-Bas : le gouvernement présente le livret « Bereid je voor op een noodsituatie » (campagne Denk vooruit), distribué dans plus de 8,5 millions de foyers entre le 25 novembre 2025 et le 10 janvier 2026.",
          "src": "Rijksoverheid",
          "url": "https://www.rijksoverheid.nl/actueel/nieuws/2025/11/17/minister-van-oosten-presenteert-informatieboekje-bereid-je-voor-op-een-noodsituatie",
          "rel": "off",
          "text_en": "Netherlands: the government presents the booklet \"Bereid je voor op een noodsituatie\" (Denk vooruit campaign), delivered to more than 8.5 million households between 25 November 2025 and 10 January 2026."
        }
      ],
      "title_en": "Nations' resilience in the face of a major conflict",
      "change_en": [
        "France (24/12): the \"resilience\" law (NIS 2, CER, DORA) is published in the Official Journal; 18 sectors and nearly 15,000 entities covered according to vie-publique.fr, more than 18,000 according to Localtis; many details are left to decrees.",
        "Lithuania (22/12): Parliament bars Russian and Belarusian citizens from buying property near strategic sites."
      ],
      "watch_en": [
        "Publication of the implementing decrees for the \"resilience\" law (Law No. 2026-1234 of 23 December 2026)",
        "Government response to the Senate's 46 recommendations",
        "Possible publication of the National Resilience Strategy, currently classified",
        "Future National Defence and Security Plan (PDSN)"
      ],
      "prospective": {
        "q": "Le Gouvernement rendra-t-il publique une version de la Stratégie nationale de résilience d'ici au 30 juin 2027 ?",
        "q_en": "Will the Government publish a version of the National Resilience Strategy by 30 June 2027?",
        "deadline": "2027-06-30",
        "result": null,
        "dates": [
          {
            "d": null,
            "k": "tbd",
            "t": "Réponse du Gouvernement aux 46 recommandations du Sénat (aucune échéance fixée).",
            "t_en": "Government response to the Senate's 46 recommendations (no deadline set).",
            "src": "Sénat",
            "url": "https://www.senat.fr/notice-rapport/2026/r26-218-notice.html",
            "rel": "off"
          },
          {
            "d": "2026-12-15",
            "k": "off",
            "t": "Lecture définitive du texte de CMP sur la loi « résilience » (Assemblée nationale le 14 décembre, Sénat le 15 décembre).",
            "t_en": "Final reading of the joint committee text on the \"resilience\" bill (National Assembly on 14 December, Senate on 15 December).",
            "src": "Sénat",
            "url": "https://www.senat.fr/travaux-parlementaires/structures-temporaires/commissions-mixtes-paritaires/detail-actualite/projet-de-loi-relatif-a-la-resilience-des-infrastructures-critiques-et-au-renforcement-de-la-cybersecurite-8772.html",
            "rel": "off"
          },
          {
            "d": "2027-04-11",
            "k": "off",
            "t": "Élection présidentielle française, premier tour (second tour le 25 avril 2027).",
            "t_en": "French presidential election, first round (second round on 25 April 2027).",
            "src": "info.gouv.fr",
            "url": "https://www.info.gouv.fr/actualite/presidentielle-2027-date-a-retenir-et-informations-cles",
            "rel": "off"
          }
        ],
        "scen": [
          {
            "t": "Publication d'une version publique de la stratégie",
            "t_en": "A public version of the strategy is published"
          },
          {
            "t": "Réponse du Gouvernement sans publication de la stratégie",
            "t_en": "Government responds without publishing the strategy"
          },
          {
            "t": "Aucune suite avant l'élection présidentielle",
            "t_en": "No follow-up before the presidential election"
          }
        ]
      }
    },
    {
      "id": "groenland",
      "zones": [
        "304",
        "208"
      ],
      "places": [
        {
          "name": "Narsarsuaq — future base américaine",
          "lat": 61.16,
          "lon": -45.43,
          "name_en": "Narsarsuaq — planned US base"
        },
        {
          "name": "Mestersvig — future base américaine",
          "lat": 72.24,
          "lon": -23.93,
          "name_en": "Mestersvig — planned US base"
        },
        {
          "name": "Pituffik — base spatiale américaine",
          "lat": 76.53,
          "lon": -68.7,
          "name_en": "Pituffik — US Space Base"
        }
      ],
      "title": "Groenland : accord de défense avec les États-Unis",
      "status": "actif",
      "since": "2026-09-22",
      "updated": "2027-01-01",
      "change": [
        "Accord de défense : en phase de mise en œuvre.",
        "Vœux de la Première ministre danoise (01/01) : Mette Frederiksen veut développer la coopération entre le Groenland, les îles Féroé et le Danemark.",
        "Vœux du roi du Danemark (31/12) : Frederik X estime que le royaume sort renforcé de l'accord conclu avec les États-Unis.",
        "Échanges avec Donald Trump (27/12) : le chef du gouvernement groenlandais dit avoir refusé quatre demandes d'entretien direct pendant la crise.",
        "Plan de crise (21/12) : le chef du gouvernement groenlandais révèle qu'un plan avait été préparé pour le cas où les États-Unis l'auraient capturé.",
        "Réponse à Donald Trump (16/12) : il lui reproche de parler du pays comme d'un bien que l'on peut posséder, après son « pour toujours »."
      ],
      "watch": [
        "Précisions américaines sur les bases de Narsarsuaq et Mestersvig",
        "Confirmation officielle de la date d'entrée en vigueur de l'accord, déjà effective selon DR",
        "Suites des réunions trilatérales de mise en œuvre"
      ],
      "events": [
        {
          "date": "2027-01-01",
          "text": "Dans son discours du Nouvel An, la Première ministre danoise, Mette Frederiksen, salue la fermeté et l'unité du royaume pendant la crise avec les États-Unis et rappelle que les Groenlandais décident seuls de leur avenir. Elle veut développer la coopération entre le Groenland, les îles Féroé et le Danemark.",
          "text_en": "In her New Year address, Danish Prime Minister Mette Frederiksen praises the kingdom's firmness and unity during the crisis with the United States and recalls that Greenlanders alone decide their future. She wants to develop cooperation between Greenland, the Faroe Islands and Denmark.",
          "src": "Cabinet de la Première ministre danoise, texte du discours (en danois)",
          "src_en": "Danish Prime Minister's Office, text of the speech (in Danish)",
          "rel": "off",
          "url": "https://stm.dk/statsministeren/nytaarstaler-siden-1940/statsminister-mette-frederiksens-nytaarstale-1-januar-2027/",
          "srcs": [
            {
              "src": "Cabinet de la Première ministre danoise, texte du discours (en danois)",
              "src_en": "Danish Prime Minister's Office, text of the speech (in Danish)",
              "rel": "off",
              "url": "https://stm.dk/statsministeren/nytaarstaler-siden-1940/statsminister-mette-frederiksens-nytaarstale-1-januar-2027/"
            },
            {
              "src": "KNR (en danois)",
              "src_en": "KNR (in Danish)",
              "rel": "press",
              "url": "https://knr.gl/da/nyheder/vi-gaar-videre-med-udvikle-samarbejdet-med-groenland"
            }
          ],
          "ll": [
            12.57,
            55.68
          ],
          "lieu": "Copenhague",
          "lieu_en": "Copenhagen"
        },
        {
          "date": "2026-12-31",
          "text": "Dans son discours du Nouvel An, le roi Frederik X estime que la diplomatie a tenu et que le royaume du Danemark sort renforcé de l'accord de défense signé le 22 septembre avec les États-Unis. Il rappelle que l'Europe a soutenu le Danemark et que de nombreux Groenlandais ont craint pour leur pays.",
          "text_en": "In his New Year address, King Frederik X says diplomacy held and the Kingdom of Denmark emerges stronger from the defence agreement signed with the United States on 22 September. He recalls that Europe stood by Denmark and that many Greenlanders feared for their country.",
          "src": "ALT for damerne, texte du discours (en danois)",
          "src_en": "ALT for damerne, text of the speech (in Danish)",
          "rel": "press",
          "url": "https://www.alt.dk/kongelige/kong-frederiks-nytarstale-kongens-nytarstale-2026/5874678",
          "srcs": [
            {
              "src": "ALT for damerne, texte du discours (en danois)",
              "src_en": "ALT for damerne, text of the speech (in Danish)",
              "rel": "press",
              "url": "https://www.alt.dk/kongelige/kong-frederiks-nytarstale-kongens-nytarstale-2026/5874678"
            },
            {
              "src": "nyheder.dk (en danois)",
              "src_en": "nyheder.dk (in Danish)",
              "rel": "press",
              "url": "https://www.nyheder.dk/indland/kongen-danmark-star-staerkere-tilbage-efter-gronland-aftale/2571468"
            }
          ],
          "ll": [
            12.57,
            55.68
          ],
          "lieu": "Copenhague",
          "lieu_en": "Copenhagen"
        },
        {
          "date": "2026-12-27",
          "text": "Dans un entretien au quotidien danois Politiken, le chef du gouvernement groenlandais, Jens-Frederik Nielsen, dit avoir refusé quatre demandes d'échange direct avec Donald Trump pendant la crise. Il estime que la politique étrangère doit passer par les canaux appropriés. Leur premier échange a eu lieu en septembre, à la signature de l'accord de défense.",
          "text_en": "In an interview with the Danish daily Politiken, Greenland's head of government, Jens-Frederik Nielsen, says he turned down four requests to speak directly with Donald Trump during the crisis. He says foreign policy must go through the proper channels. They first spoke in September, when the defence agreement was signed.",
          "src": "Anadolu, d'après Politiken",
          "src_en": "Anadolu, citing Politiken",
          "url": "https://www.aa.com.tr/en/europe/greenland-premier-says-he-rejected-talks-with-trump-4-times/4173720",
          "rel": "press",
          "srcs": [
            {
              "src": "Anadolu, d'après Politiken",
              "src_en": "Anadolu, citing Politiken",
              "rel": "press",
              "url": "https://www.aa.com.tr/en/europe/greenland-premier-says-he-rejected-talks-with-trump-4-times/4173720"
            },
            {
              "src": "CGTN (Xinhua)",
              "rel": "press",
              "url": "https://news.cgtn.com/news/2026-12-28/Greenland-s-leader-says-turned-down-4-requests-for-direct-Trump-talks-1TeFa9qAdPi/p.html"
            }
          ],
          "ll": [
            -51.72,
            64.18
          ],
          "lieu": "Nuuk",
          "lieu_en": "Nuuk"
        },
        {
          "date": "2026-12-21",
          "text": "Dans un entretien à la radio-télévision publique danoise DR, le chef du gouvernement groenlandais, Jens-Frederik Nielsen, révèle qu'un plan avait été préparé pour le cas où les États-Unis le captureraient, au plus fort de la crise. La crainte s'était accrue après la capture de Nicolás Maduro par les États-Unis en janvier ; il juge ces discussions « totalement macabres ».",
          "text_en": "In an interview with Danish public broadcaster DR, Greenland's head of government, Jens-Frederik Nielsen, reveals that a plan had been prepared in case the United States captured him at the height of the crisis. Fears had grown after the US capture of Nicolás Maduro in January; he calls those discussions \"utterly macabre\".",
          "src": "Euronews",
          "url": "https://www.euronews.com/2026/12/21/greenland-made-contingency-plan-for-possible-kidnap-of-pm-during-us-tensions",
          "rel": "press",
          "ll": [
            -51.72,
            64.18
          ],
          "lieu": "Nuuk",
          "lieu_en": "Nuuk"
        },
        {
          "date": "2026-12-16",
          "text": "Le chef du gouvernement groenlandais, Jens-Frederik Nielsen, répond sur Facebook à Donald Trump, qui a affirmé lors d'une conférence de presse au sommet du G20 : « Nous avons le Groenland maintenant, pour toujours ». Selon lui, le président américain « a une fois de plus parlé comme si notre pays était quelque chose que l'on peut prendre et posséder ».",
          "text_en": "Greenland's head of government, Jens-Frederik Nielsen, replies on Facebook to Donald Trump, who said at a G20 summit press conference: \"We have Greenland now, forever\". In his words, the US president \"has once again spoken as if our country is something that can be taken over and owned\".",
          "src": "The Copenhagen Post",
          "url": "https://cphpost.dk/2026-12-16/news/round-up/greenlands-leader-rebukes-trump-over-claim-that-us-owns-island-forever",
          "rel": "press",
          "ll": [
            -51.72,
            64.18
          ],
          "lieu": "Nuuk",
          "lieu_en": "Nuuk"
        },
        {
          "date": "2026-12-08",
          "text": "Première réunion de mise en œuvre entre diplomates groenlandais, danois et américains. Le lendemain, à Copenhague, le Premier ministre Jens-Frederik Nielsen déclare ne pas connaître « l'ampleur ni les intentions » des États-Unis pour les deux nouvelles bases.",
          "src": "The Local (AFP)",
          "url": "https://www.thelocal.dk/20261210/greenland-pm-needs-to-know-american-intentions-for-new-military-bases",
          "rel": "press",
          "text_en": "First implementation meeting between Greenlandic, Danish and US diplomats. The next day in Copenhagen, Prime Minister Jens-Frederik Nielsen says he does not know \"the scale or intentions\" of the US for the two new bases."
        },
        {
          "date": "2026-11-19",
          "text": "Le Parlement danois ratifie l'accord à l'unanimité (109 voix pour, aucune contre). L'accord entre en vigueur à la date de la note diplomatique adressée aux États-Unis. Selon la radio-télévision publique danoise DR, le document leur est envoyé le jour même et l'accord a pris effet ; aucune source officielle consultée ne donne la date.",
          "src": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/11/19/denmark-parliament-approves-security-deal-with-greenland-and-us",
          "rel": "press",
          "srcs": [
            {
              "src": "Al Jazeera",
              "rel": "press",
              "url": "https://www.aljazeera.com/news/2026/11/19/denmark-parliament-approves-security-deal-with-greenland-and-us"
            },
            {
              "src": "Daily Northern, d'après DR",
              "src_en": "Daily Northern, citing DR",
              "rel": "press",
              "url": "https://www.dailynorthern.com/39562/greenland-defence-deal-with-us-and-denmark-takes-effect/"
            }
          ],
          "text_en": "The Danish Parliament ratifies the agreement unanimously (109 votes in favour, none against). It enters into force on the date of the diplomatic note sent to the United States. According to Danish public broadcaster DR, the document is sent the same day and the agreement has taken effect; no official source consulted gives the date."
        },
        {
          "date": "2026-11-03",
          "text": "Le Parlement du Groenland approuve l'accord (16 voix pour, 7 abstentions).",
          "src": "Belfer Center",
          "url": "https://www.belfercenter.org/2026-us-greenland-defense-agreement-explained",
          "rel": "analyse",
          "text_en": "Greenland's Parliament approves the agreement (16 votes in favour, 7 abstentions)."
        },
        {
          "date": "2026-09-22",
          "text": "À New York, les États-Unis, le Danemark et le Groenland signent un accord qui complète celui de 1951. Il autorise deux nouvelles bases américaines, à Narsarsuaq (sud) et Mestersvig (est), en plus de Pituffik, et réaffirme la souveraineté danoise.",
          "src": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/9/22/us-signs-tremendous-arctic-security-deal-with-denmark-greenland",
          "rel": "press",
          "text_en": "In New York, the United States, Denmark and Greenland sign an agreement supplementing the 1951 accord. It allows two new US bases, at Narsarsuaq (south) and Mestersvig (east), in addition to Pituffik, and reaffirms Danish sovereignty."
        }
      ],
      "title_en": "Greenland: defence agreement with the United States",
      "change_en": [
        "Defence agreement: being implemented.",
        "Danish Prime Minister's New Year address (01/01): Mette Frederiksen wants to develop cooperation between Greenland, the Faroe Islands and Denmark.",
        "Danish King's New Year address (31/12): Frederik X says the kingdom emerges stronger from the agreement with the United States.",
        "Contacts with Donald Trump (27/12): Greenland's head of government says he turned down four requests for direct talks during the crisis.",
        "Crisis plan (21/12): Greenland's head of government reveals that a plan had been prepared in case the United States captured him.",
        "Reply to Donald Trump (16/12): he rebukes him for speaking of the country as something that can be owned, after his \"forever\" remark."
      ],
      "watch_en": [
        "US details on the Narsarsuaq and Mestersvig bases",
        "Official confirmation of the agreement's date of entry into force, already effective according to DR",
        "Follow-up to the trilateral implementation meetings"
      ],
      "prospective": {
        "q": "L'accord de défense entrera-t-il en vigueur d'ici au 31 mars 2027 ?",
        "q_en": "Will the defence agreement enter into force by 31 March 2027?",
        "deadline": "2027-03-31",
        "result": null,
        "dates": [
          {
            "d": null,
            "k": "tbd",
            "t": "Note diplomatique du Danemark aux États-Unis : l'accord entre en vigueur à sa date (article XII). Selon DR, elle a été envoyée et l'accord a pris effet ; confirmation officielle non trouvée au 30 décembre 2026.",
            "t_en": "Diplomatic note from Denmark to the United States: the agreement enters into force on its date (Article XII). According to DR, it has been sent and the agreement has taken effect; no official confirmation found as of 30 December 2026.",
            "src": "Maison-Blanche (texte de l'accord)",
            "url": "https://www.whitehouse.gov/briefings-statements/2026/09/agreement-between-the-government-of-the-united-states-of-america-and-the-government-of-the-kingdom-of-denmark-together-with-the-government-of-greenland-to-amend-and-supplement-the-agreement-of-27-apri/",
            "rel": "off"
          },
          {
            "d": null,
            "k": "tbd",
            "t": "Prochaine réunion trilatérale de mise en œuvre.",
            "t_en": "Next trilateral implementation meeting."
          }
        ],
        "scen": [
          {
            "t": "Entrée en vigueur, avec des précisions américaines sur les deux bases",
            "t_en": "Entry into force, with US details on the two bases"
          },
          {
            "t": "Entrée en vigueur sans précisions publiques sur les bases",
            "t_en": "Entry into force without public details on the bases"
          },
          {
            "t": "Notification retardée au-delà du 31 mars 2027",
            "t_en": "Notification delayed beyond 31 March 2027"
          }
        ]
      }
    },
    {
      "id": "hybride",
      "zones": [],
      "places": [
        {
          "name": "Mer Baltique",
          "name_en": "Baltic Sea",
          "lat": 57.5,
          "lon": 19.5
        }
      ],
      "title": "Menaces hybrides contre l'Europe",
      "title_en": "Hybrid threats against Europe",
      "status": "actif",
      "since": "2026-12-11",
      "updated": "2027-01-01",
      "change": [
        "Finlande (01/01) : le pays rejoint la surveillance aérienne intégrée de l'OTAN ; l'enquête sur le missile abattu le 23 décembre cherche à établir sa destination.",
        "Danemark (01/01) : Mette Frederiksen s'attend à une intensification de la guerre hybride russe, par des cyberattaques et des sabotages.",
        "Pologne (31/12) : Varsovie remet à Moscou une note de protestation, avec photos, après la chute d'un drone armé près de Hrubieszów le 26 ; Vladimir Poutine nie qu'il soit russe.",
        "Allemagne (30/12) : le parquet fédéral reprend l'enquête sur le projet d'incendie contre un fabricant de composants de drones ; il soupçonne une commande d'organes de l'État russe.",
        "Missile en Finlande (29/12) : lors d'une rencontre à Nuijamaa, les gardes-frontières russes reconnaissent un franchissement illégal de la frontière et présentent des excuses ; nouvelle réunion dans la première quinzaine de janvier.",
        "Finlande (28/12) : Vladimir Poutine reconnaît que le missile Kh-101 abattu le 23 était russe et invoque une défaillance technique ; il admet aussi qu'un An-124 est entré « trois minutes » dans l'espace aérien finlandais. Helsinki décidera d'autres mesures avec ses alliés.",
        "Explosions de Barič, Serbie (22/12) : selon le New York Times, qui cite des responsables occidentaux, des drones armés les auraient provoquées sur ordre de Moscou, qui dément ; éléments préliminaires, non vérifiés. Bilan : 20 morts."
      ],
      "change_en": [
        "Finland (01/01): the country joins NATO's integrated air surveillance; the investigation into the missile shot down on 23 December seeks to establish where it was heading.",
        "Denmark (01/01): Mette Frederiksen expects Russia to intensify its hybrid war, with cyberattacks and sabotage.",
        "Poland (31/12): Warsaw hands Moscow a protest note, with photos, after an armed drone fell near Hrubieszów on the 26th; Vladimir Putin denies it was Russian.",
        "Germany (30/12): the Federal Prosecutor takes over the investigation into the planned arson attack on a maker of drone components; it suspects the order came from Russian state bodies.",
        "Missile in Finland (29/12): at a meeting in Nuijamaa, Russian border guards acknowledge an unlawful border crossing and apologise; another meeting in the first half of January.",
        "Finland (28/12): Vladimir Putin acknowledges that the Kh-101 missile shot down on the 23rd was Russian and cites a technical malfunction; he also admits that an An-124 entered Finnish airspace for \"three minutes\". Helsinki will decide on further measures with its allies.",
        "Barič explosions, Serbia (22/12): according to the New York Times, citing Western officials, armed drones apparently caused them on the orders of Moscow, which denies it; preliminary, unverified evidence. Death toll: 20."
      ],
      "watch": [
        "Finlande : mesures annoncées avec l'UE et l'OTAN, nouvelle réunion des gardes-frontières finlandais et russes dans la première quinzaine de janvier, conclusions des enquêtes (missile, avion au large de Porvoo)",
        "Îles Féroé : position des pétroliers Listiga et Prisma et état du câble Shefa-2",
        "Pologne : confirmation du modèle et de l'explosif du drone tombé près de Hrubieszów le 26 décembre",
        "Allemagne : suites de l'enquête du parquet fédéral sur le projet d'incendie dans le sud du pays de Bade, et réaction de Moscou",
        "Serbie : conclusions de l'enquête sur les explosions de Barič (12 décembre) et position officielle de Belgrade sur la piste du GRU",
        "Enquête polonaise sur la cyberattaque contre Orlen (17 décembre) : attribution officielle ou non",
        "Suites judiciaires de l'affaire danoise (deux personnes inculpées de tentative de meurtre et d'aide à un service de renseignement étranger)",
        "Nouvelles inscriptions au régime de sanctions de l'UE contre les activités hybrides russes (118 personnes et 24 entités inscrites au 14 décembre)",
        "Attributions officielles des incidents en cours (drones, câbles sous-marins, sabotages)"
      ],
      "watch_en": [
        "Finland: measures announced with the EU and NATO, new meeting of Finnish and Russian border guards in the first half of January, findings of the investigations (missile, aircraft off Porvoo)",
        "Faroe Islands: position of the tankers Listiga and Prisma and condition of the Shefa-2 cable",
        "Poland: confirmation of the model and explosive of the drone that fell near Hrubieszów on 26 December",
        "Germany: follow-up to the Federal Prosecutor's investigation into the planned arson attack in southern Baden, and Moscow's reaction",
        "Serbia: findings of the investigation into the Barič explosions (12 December) and Belgrade's official position on the GRU lead",
        "Polish investigation into the cyberattack on Orlen (17 December): official attribution or not",
        "Judicial follow-up to the Danish case (two people charged with attempted murder and assisting a foreign intelligence service)",
        "New listings under the EU sanctions regime against Russia's hybrid activities (118 individuals and 24 entities listed as of 14 December)",
        "Official attributions of ongoing incidents (drones, undersea cables, sabotage)"
      ],
      "trackers": [
        {
          "name": "Sub-Threshold Warfare Tracker (Sahasec)",
          "url": "https://sahasec.org/tracker/",
          "t": "Incidents depuis 2022, classés selon leur niveau d'attribution (attribué officiellement, correspond au schéma…).",
          "t_en": "Incidents since 2022, classified by attribution level (officially attributed, fitting the pattern…)."
        }
      ],
      "prospective": {
        "q": "L'UE adoptera-t-elle de nouvelles sanctions au titre de son régime contre les activités hybrides russes d'ici au 31 mars 2027 ?",
        "q_en": "Will the EU adopt new sanctions under its regime against Russia's hybrid activities by 31 March 2027?",
        "deadline": "2027-03-31",
        "result": {
          "answer": "oui",
          "date": "2026-12-14",
          "note": "Le Conseil a inscrit huit personnes et trois entités le 14 décembre 2026 (décision PESC 2026/2774) ; ces inscriptions ne sont pas liées à l'affaire danoise.",
          "note_en": "The Council listed eight individuals and three entities on 14 December 2026 (CFSP Decision 2026/2774); these listings are not linked to the Danish case."
        },
        "dates": [
          {
            "d": null,
            "k": "tbd",
            "t": "Réponse européenne à l'affaire danoise : le président du Conseil européen a déclaré que ces actions « ne resteront pas sans réponse ».",
            "t_en": "European response to the Danish case: the European Council President said these actions \"will not go unanswered\".",
            "src": "Keystone-SDA",
            "url": "https://www.bluewin.ch/en/news/assassination-plot-danes-expel-russian-diplomat-li.3681301",
            "rel": "press"
          },
          {
            "d": "2027-10-09",
            "k": "off",
            "t": "Échéance du régime de sanctions de l'UE contre les activités hybrides russes, prolongé le 8 octobre 2026.",
            "t_en": "Expiry of the EU sanctions regime against Russia's hybrid activities, extended on 8 October 2026.",
            "src": "Conseil de l'UE",
            "url": "https://www.consilium.europa.eu/en/policies/sanctions-against-russia/timeline-sanctions-against-russia/",
            "rel": "off"
          }
        ],
        "scen": [
          {
            "t": "Nouvelles inscriptions liées à l'affaire danoise",
            "t_en": "New listings linked to the Danish case"
          },
          {
            "t": "Nouvelles inscriptions pour d'autres motifs (désinformation, cyber)",
            "t_en": "New listings on other grounds (disinformation, cyber)"
          },
          {
            "t": "Aucune nouvelle inscription d'ici au 31 mars 2027",
            "t_en": "No new listings by 31 March 2027"
          }
        ]
      },
      "events": [
        {
          "date": "2027-01-01",
          "text": "La Finlande rejoint la surveillance aérienne intégrée de l'OTAN (défense aérienne et antimissile). Elle accède aux données des radars, capteurs et avions de surveillance alliés et partage les siennes, mais décide toujours seule de l'emploi de la force. Un avion AWACS de l'OTAN est attendu dans le pays en janvier.",
          "text_en": "Finland joins NATO's integrated air surveillance (air and missile defence). It gains access to data from allied radars, sensors and surveillance aircraft and shares its own, but still decides alone on the use of force. A NATO AWACS aircraft is expected in the country in January.",
          "src": "Yle (en finnois)",
          "src_en": "Yle (in Finnish)",
          "rel": "press",
          "url": "https://yle.fi/a/74-20264557",
          "srcs": [
            {
              "src": "Yle (en finnois)",
              "src_en": "Yle (in Finnish)",
              "rel": "press",
              "url": "https://yle.fi/a/74-20264557"
            },
            {
              "src": "UNN",
              "rel": "press",
              "url": "https://unn.ua/en/news/after-the-incident-involving-a-russian-missile-finland-joined-natos-integrated-air-and-missile-defense-system"
            }
          ],
          "ll": [
            24.94,
            60.17
          ],
          "lieu": "Helsinki",
          "lieu_en": "Helsinki"
        },
        {
          "date": "2027-01-01",
          "text": "Finlande : le ministre de la Défense, Antti Häkkänen, indique que l'enquête nationale cherche à établir où se dirigeait le missile russe abattu le 23 décembre, sans s'en tenir aux explications de Moscou. Il s'attend à une hausse des actions hybrides russes en 2027.",
          "text_en": "Finland: Defence Minister Antti Häkkänen says the national investigation is seeking to establish where the Russian missile shot down on 23 December was heading, without relying on Moscow's explanations. He expects Russian hybrid activity to increase in 2027.",
          "src": "Yle (en finnois)",
          "src_en": "Yle (in Finnish)",
          "rel": "press",
          "url": "https://yle.fi/a/74-20264502",
          "srcs": [
            {
              "src": "Yle (en finnois)",
              "src_en": "Yle (in Finnish)",
              "rel": "press",
              "url": "https://yle.fi/a/74-20264502"
            },
            {
              "src": "UNN, d'après Yle",
              "src_en": "UNN, citing Yle",
              "rel": "press",
              "url": "https://unn.ua/en/news/finland-is-determining-the-true-target-of-the-russian-missile-and-is-not-relying-on-putins-explanations"
            }
          ],
          "ll": [
            24.94,
            60.17
          ],
          "lieu": "Helsinki",
          "lieu_en": "Helsinki"
        },
        {
          "date": "2027-01-01",
          "text": "Danemark : dans son discours du Nouvel An, la Première ministre, Mette Frederiksen, avertit que la Russie devrait encore s'en prendre à l'Europe et intensifier sa guerre hybride, par des cyberattaques et des sabotages.",
          "text_en": "Denmark: in her New Year address, Prime Minister Mette Frederiksen warns that Russia should be expected to attack into Europe again and to intensify its hybrid war, with cyberattacks and sabotage.",
          "src": "Cabinet de la Première ministre danoise, texte du discours (en danois)",
          "src_en": "Danish Prime Minister's Office, text of the speech (in Danish)",
          "rel": "off",
          "url": "https://stm.dk/statsministeren/nytaarstaler-siden-1940/statsminister-mette-frederiksens-nytaarstale-1-januar-2027/",
          "srcs": [
            {
              "src": "Cabinet de la Première ministre danoise, texte du discours (en danois)",
              "src_en": "Danish Prime Minister's Office, text of the speech (in Danish)",
              "rel": "off",
              "url": "https://stm.dk/statsministeren/nytaarstaler-siden-1940/statsminister-mette-frederiksens-nytaarstale-1-januar-2027/"
            }
          ],
          "ll": [
            12.57,
            55.68
          ],
          "lieu": "Copenhague",
          "lieu_en": "Copenhagen"
        },
        {
          "date": "2026-12-31",
          "text": "Pologne : Varsovie remet à la Russie une note de protestation, à Moscou et à Varsovie, avec des photos du drone tombé le 26 décembre près de Hrubieszów. Elle exige l'arrêt de ces actes et se réserve le droit de prendre toute mesure conforme au droit international. Vladimir Poutine nie que ce drone soit russe.",
          "text_en": "Poland: Warsaw delivers a protest note to Russia, in Moscow and in Warsaw, with photos of the drone that fell near Hrubieszów on 26 December. It demands an end to such acts and reserves the right to take any step consistent with international law. Vladimir Putin denies that the drone is Russian.",
          "src": "TVN24 (en polonais)",
          "src_en": "TVN24 (in Polish)",
          "rel": "press",
          "url": "https://tvn24.pl/polska/dron-pod-hrubieszowem-polski-rzad-wyslal-note-protestacyjna-do-rosji-ze-zdjeciami-szczatkow-maszyny-st9412758",
          "srcs": [
            {
              "src": "TVN24 (en polonais)",
              "src_en": "TVN24 (in Polish)",
              "rel": "press",
              "url": "https://tvn24.pl/polska/dron-pod-hrubieszowem-polski-rzad-wyslal-note-protestacyjna-do-rosji-ze-zdjeciami-szczatkow-maszyny-st9412758"
            },
            {
              "src": "Do Rzeczy (en polonais)",
              "src_en": "Do Rzeczy (in Polish)",
              "rel": "press",
              "url": "https://dorzeczy.pl/kraj/994518/ruch-msz-po-naruszeniu-polskiej-przestrzeni-powietrznej.html"
            },
            {
              "src": "Interia (en polonais)",
              "src_en": "Interia (in Polish)",
              "rel": "press",
              "url": "https://wydarzenia.interia.pl/kraj/news-polskie-msz-reaguje-po-incydencie-zwrocili-sie-do-rosji-doma,nId,23594900"
            }
          ],
          "ll": [
            23.89,
            50.81
          ],
          "lieu": "Hrubieszów (Pologne)",
          "lieu_en": "Hrubieszów (Poland)"
        },
        {
          "date": "2026-12-30",
          "text": "Allemagne : le parquet fédéral annonce avoir repris, le 29 décembre, l'enquête sur le projet d'incendie contre une entreprise du sud du pays de Bade. Il soupçonne deux Lettons, arrêtés le 20 décembre, d'avoir été chargés de l'attaque par un intermédiaire, pour le compte d'organes de l'État russe. L'entreprise fabrique des composants de drones pour des systèmes utilisés par l'armée allemande, d'autres pays de l'OTAN et l'Ukraine. Les suspects sont présumés innocents.",
          "text_en": "Germany: the Federal Prosecutor's Office announces that on 29 December it took over the investigation into the planned arson attack on a company in southern Baden. It suspects two Latvians, arrested on 20 December, of having been tasked with the attack by an intermediary on behalf of Russian state bodies. The company makes drone components for systems used by the German armed forces, other NATO countries and Ukraine. The suspects are presumed innocent.",
          "src": "Parquet fédéral allemand (GBA, en allemand)",
          "src_en": "German Federal Prosecutor (GBA, in German)",
          "rel": "off",
          "url": "https://www.presseportal.de/blaulicht/pm/14981/6418221",
          "srcs": [
            {
              "src": "Parquet fédéral allemand (GBA, en allemand)",
              "src_en": "German Federal Prosecutor (GBA, in German)",
              "rel": "off",
              "url": "https://www.presseportal.de/blaulicht/pm/14981/6418221"
            },
            {
              "src": "Stuttgarter Nachrichten (dpa, en allemand)",
              "src_en": "Stuttgarter Nachrichten (dpa, in German)",
              "rel": "press",
              "url": "https://www.stuttgarter-nachrichten.de/baden-wuerttemberg/kriminalitaet-anschlagsplan-in-suedbaden-bundesanwaltschaft-ermittelt-79906522.html"
            }
          ],
          "ll": [
            7.85,
            47.99
          ],
          "lieu": "Breisgau-Hochschwarzwald (Allemagne)",
          "lieu_en": "Breisgau-Hochschwarzwald (Germany)"
        },
        {
          "date": "2026-12-30",
          "text": "Moldavie : un drone à réaction traverse sans autorisation l'espace aérien pendant une minute, à 12 h 11 (heure locale), près d'Etulia, dans le sud du pays, puis repart vers l'Ukraine, annonce le ministère de la Défense. L'incident survient pendant une attaque russe massive contre l'Ukraine ; l'origine du drone n'est pas précisée.",
          "text_en": "Moldova: a jet-powered drone crosses the airspace without authorisation for one minute, at 12:11 (local time), near Etulia in the south of the country, then leaves towards Ukraine, the Defence Ministry announces. The incident occurs during a massive Russian attack on Ukraine; the drone's origin is not specified.",
          "src": "NewsMaker (en roumain)",
          "src_en": "NewsMaker (in Romanian)",
          "rel": "press",
          "url": "https://newsmaker.md/ro/o-drona-cu-propulsie-reactiva-a-survolat-spatiul-aerian-al-r-moldova-timp-de-1-minut-pe-30-decembrie",
          "srcs": [
            {
              "src": "NewsMaker (en roumain)",
              "src_en": "NewsMaker (in Romanian)",
              "rel": "press",
              "url": "https://newsmaker.md/ro/o-drona-cu-propulsie-reactiva-a-survolat-spatiul-aerian-al-r-moldova-timp-de-1-minut-pe-30-decembrie"
            },
            {
              "src": "Moldova Live",
              "rel": "press",
              "url": "https://moldovalive.md/jet-powered-drone-illegally-enters-moldovan-airspace/"
            }
          ],
          "ll": [
            28.45,
            45.53
          ],
          "lieu": "Etulia (Moldavie)",
          "lieu_en": "Etulia (Moldova)"
        },
        {
          "date": "2026-12-29",
          "text": "Finlande : des représentants des gardes-frontières finlandais et russes se rencontrent à Nuijamaa. Ils conviennent que l'entrée du missile, le 23 décembre, constitue un franchissement illégal de la frontière. La partie russe reconnaît un Kh-101, présente ses excuses et invoque une défaillance technique ; elle affirme avoir tenté de le détruire avant la frontière et avoir prévenu les autorités finlandaises. Une nouvelle réunion est prévue dans la première quinzaine de janvier.",
          "text_en": "Finland: Finnish and Russian border guard representatives meet in Nuijamaa. They agree that the missile's entry on 23 December was an unlawful crossing of the border. The Russian side acknowledges a Kh-101, apologises and cites a technical malfunction; it says it tried to destroy the missile before the border and warned the Finnish authorities. Another meeting is due in the first half of January.",
          "src": "LB.ua, d'après les gardes-frontières finlandais",
          "src_en": "LB.ua, citing the Finnish Border Guard",
          "rel": "press",
          "url": "https://en.lb.ua/news/2026/12/29/56778_finnish_russian_border_officials.html",
          "srcs": [
            {
              "src": "LB.ua, d'après les gardes-frontières finlandais",
              "src_en": "LB.ua, citing the Finnish Border Guard",
              "rel": "press",
              "url": "https://en.lb.ua/news/2026/12/29/56778_finnish_russian_border_officials.html"
            },
            {
              "src": "Daily Northern, d'après Yle",
              "src_en": "Daily Northern, citing Yle",
              "rel": "press",
              "url": "https://www.dailynorthern.com/43545/finland-and-russia-meet-after-russian-missile-crossed-border/"
            },
            {
              "src": "TASS (agence russe)",
              "src_en": "TASS (Russian agency)",
              "rel": "press",
              "url": "https://tass.com/world/2243135"
            }
          ],
          "ll": [
            28.53,
            60.96
          ],
          "lieu": "Nuijamaa (Finlande)",
          "lieu_en": "Nuijamaa (Finland)"
        },
        {
          "date": "2026-12-29",
          "text": "Finlande : le ministre de la Défense, Antti Häkkänen, autorise l'achat, pour 80 millions d'euros, d'un système de radars de détection de drones auprès du néerlandais Robin Radar Systems. L'achat s'inscrit dans un ensemble de mesures contre les menaces aériennes modernes.",
          "text_en": "Finland: Defence Minister Antti Häkkänen authorises the purchase, for €80 million, of a drone-detection radar system from the Dutch company Robin Radar Systems. It is part of a wider package against modern aerial threats.",
          "src": "Yle",
          "rel": "press",
          "url": "https://yle.fi/a/74-20264335",
          "srcs": [
            {
              "src": "Yle",
              "rel": "press",
              "url": "https://yle.fi/a/74-20264335"
            },
            {
              "src": "Euronews",
              "rel": "press",
              "url": "https://www.euronews.com/2026/12/29/finland-to-buy-80mn-anti-drone-radar-after-russian-missile-strays-across-border"
            }
          ]
        },
        {
          "date": "2026-12-28",
          "text": "Finlande : Vladimir Poutine reconnaît, lors d'un appel au président Alexander Stubb, que le missile abattu le 23 décembre était russe et l'attribue à une défaillance technique, indique la présidence finlandaise. Devant la presse, il parle d'un incident non intentionnel et promet une enquête ; il admet aussi qu'un avion An-124 est entré « trois minutes » dans l'espace aérien finlandais. Il nie en revanche qu'un drone russe soit entré en Pologne. Alexander Stubb exige un compte rendu complet et annonce que la Finlande décidera d'autres mesures avec ses alliés de l'UE et de l'OTAN.",
          "text_en": "Finland: in a call to President Alexander Stubb, Vladimir Putin acknowledges that the missile shot down on 23 December was Russian and blames a technical malfunction, the Finnish President's office says. Speaking to the press, he calls the incident unintentional and promises an investigation; he also admits that an An-124 aircraft entered Finnish airspace for \"three minutes\". He denies, however, that a Russian drone entered Poland. Alexander Stubb demands a full account and says Finland will decide on further measures with its EU and NATO allies.",
          "src": "Présidence de la République de Finlande",
          "src_en": "Office of the President of Finland",
          "url": "https://www.presidentti.fi/en/president-stubb-in-telephone-conversation-with-president-putin/",
          "rel": "off",
          "srcs": [
            {
              "src": "Présidence de la République de Finlande",
              "src_en": "Office of the President of Finland",
              "rel": "off",
              "url": "https://www.presidentti.fi/en/president-stubb-in-telephone-conversation-with-president-putin/"
            },
            {
              "src": "AP (PBS)",
              "rel": "press",
              "url": "https://www.pbs.org/newshour/world/putin-calls-russian-missile-crossing-into-finland-an-unintentional-incident"
            }
          ],
          "ll": [
            25.97,
            63.68
          ],
          "lieu": "Pyhäjärvi (Finlande)",
          "lieu_en": "Pyhäjärvi (Finland)"
        },
        {
          "date": "2026-12-28",
          "text": "Îles Féroé : deux pétroliers de la flotte fantôme russe sanctionnés par le Royaume-Uni, le Listiga et le Prisma, tournent depuis plusieurs jours à environ 80 km de l'archipel, près du câble sous-marin Shefa-2 qui le relie à l'Écosse. Leur signal de suivi s'interrompt le 28 décembre, selon la société norvégienne Varde ; ils ont quitté la zone vers le sud-ouest ce jour-là, d'après le Shetland Times, et aucun n'est passé au-dessus du câble, selon le Centre for Information Resilience ; ils en sont restés à au moins 20 milles nautiques (37 km), selon le directeur général de l'exploitant, cité par Daily Northern. Aucun dégât n'est signalé et l'intention des navires n'est pas établie.",
          "text_en": "Faroe Islands: two Russian shadow-fleet tankers sanctioned by the United Kingdom, the Listiga and the Prisma, have been circling for several days about 80 km from the archipelago, near the Shefa-2 undersea cable linking it to Scotland. Their tracking signal stops on 28 December, according to the Norwegian company Varde; they left the area heading south-west that day, the Shetland Times reports, and neither passed over the cable, according to the Centre for Information Resilience; they stayed at least 20 nautical miles (37 km) away from it, according to the operator's chief executive, quoted by Daily Northern. No damage is reported and the ships' intent is not established.",
          "src": "The National",
          "url": "https://www.thenationalnews.com/news/uk/2026/12/28/russian-shadow-fleet-tankers-go-dark-near-north-atlantic-deep-sea-cable/",
          "rel": "press",
          "srcs": [
            {
              "src": "The National",
              "rel": "press",
              "url": "https://www.thenationalnews.com/news/uk/2026/12/28/russian-shadow-fleet-tankers-go-dark-near-north-atlantic-deep-sea-cable/"
            },
            {
              "src": "The Shetland Times",
              "rel": "press",
              "url": "https://www.shetlandtimes.co.uk/news/suspicious-behaviour-russian-shadow-fleet-lingers-near-s-453667/"
            },
            {
              "src": "Maritime Executive",
              "rel": "press",
              "url": "https://maritime-executive.com/article/two-russia-linked-shadow-fleet-tankers-spotted-loitering-near-subsea-cable"
            },
            {
              "src": "Euromaidan Press",
              "rel": "press",
              "url": "https://euromaidanpress.com/2026/12/28/russian-tankers-go-nowhere-for-days-near-a-cable-to-britain-and-europe-learns-of-its-second-undersea-alarm-in-five-days/"
            },
            {
              "src": "Daily Northern",
              "rel": "press",
              "url": "https://www.dailynorthern.com/43535/both-tankers-leave-faroese-waters-vorn-says/"
            }
          ]
        },
        {
          "date": "2026-12-27",
          "text": "Moldavie : pendant une attaque russe contre l'Ukraine, un drone s'écrase et explose dans la nuit dans un champ près de Mihăileni (district de Briceni), à environ 250 mètres d'une habitation, sans faire de blessé signalé. La police y retrouve des fragments d'un drone de type Geran, dont des éléments de la charge explosive. Le ministère de la Défense recense trois survols non autorisés entre la nuit et la matinée, puis un quatrième à 19 h 28 côté transnistrien. Le ministère des Affaires étrangères juge ces incidents « inadmissibles » et demande à la Russie de respecter la souveraineté du pays.",
          "text_en": "Moldova: during a Russian attack on Ukraine, a drone crashes and explodes overnight in a field near Mihăileni (Briceni district), about 250 metres from a home, with no injuries reported. Police find fragments of a Geran-type drone there, including parts of the warhead. The Defence Ministry records three unauthorised overflights between the night and the morning, then a fourth at 7:28 p.m. on the Transnistrian side. The Foreign Ministry calls the incidents \"unacceptable\" and urges Russia to respect the country's sovereignty.",
          "src": "Kyiv Independent",
          "url": "https://kyivindependent.com/suspected-russian-drone-crashes-explodes-in-moldova-near-border-with-ukraine-amid-overnight-attack/",
          "rel": "press",
          "srcs": [
            {
              "src": "Kyiv Independent",
              "rel": "press",
              "url": "https://kyivindependent.com/suspected-russian-drone-crashes-explodes-in-moldova-near-border-with-ukraine-amid-overnight-attack/"
            },
            {
              "src": "TVR Moldova (en roumain)",
              "src_en": "TVR Moldova (in Romanian)",
              "rel": "press",
              "url": "https://tvrmoldova.md/article/5f8cad1a46b5da1e/incidente-inadmisibile-mae-condamna-survolurile-neautorizate-si-explozia-dronei-de-la-briceni.html"
            },
            {
              "src": "TVR Moldova (en roumain)",
              "src_en": "TVR Moldova (in Romanian)",
              "rel": "press",
              "url": "https://tvrmoldova.md/article/8a75dc773242e848/a-patra-drona-a-survolat-republica-moldova-in-ultimele-24-de-ore.html"
            }
          ],
          "ll": [
            27.08,
            48.36
          ],
          "lieu": "Briceni (Moldavie)",
          "lieu_en": "Briceni (Moldova)"
        },
        {
          "date": "2026-12-27",
          "text": "Pologne : le drone tombé la veille près de Hrubieszów portait une charge explosive, dont des éléments ont été retrouvés dans le cratère, annonce le parquet de Lublin. Il s'agit très probablement d'un Geran-5 russe à réaction, mais le modèle n'est pas formellement confirmé ; la nature de l'explosif reste à déterminer en laboratoire.",
          "text_en": "Poland: the drone that fell near Hrubieszów the previous day carried a warhead, parts of which were found in the crater, Lublin prosecutors announce. It is most likely a Russian jet-powered Geran-5, but the model is not formally confirmed; the type of explosive remains to be determined in the laboratory.",
          "src": "Rzeczpospolita (en polonais)",
          "src_en": "Rzeczpospolita (in Polish)",
          "url": "https://rp.pl/bezpieczenstwo/art45685981-dron-w-mietkiem-kolonii-mial-glowice-bojowa-prokuratura-najpewniej-gieran-5",
          "rel": "press",
          "srcs": [
            {
              "src": "Rzeczpospolita (en polonais)",
              "src_en": "Rzeczpospolita (in Polish)",
              "rel": "press",
              "url": "https://rp.pl/bezpieczenstwo/art45685981-dron-w-mietkiem-kolonii-mial-glowice-bojowa-prokuratura-najpewniej-gieran-5"
            },
            {
              "src": "Radio Lublin (en polonais)",
              "src_en": "Radio Lublin (in Polish)",
              "rel": "press",
              "url": "https://radio.lublin.pl/2026/12/upadek-drona-w-powiecie-hrubieszowskim-na-miejscu-pracuje-prokuratura-aktualizacja/"
            }
          ],
          "ll": [
            23.89,
            50.81
          ],
          "lieu": "Hrubieszów (Pologne)",
          "lieu_en": "Hrubieszów (Poland)"
        },
        {
          "date": "2026-12-26",
          "text": "Pologne : un drone viole l'espace aérien polonais à 19 h 24, pendant une attaque russe contre l'Ukraine, et s'écrase dans un champ à Miętkie-Kolonia, à environ 13 km au sud de Hrubieszów, sans faire de blessé. Le ministre de la Défense, Władysław Kosiniak-Kamysz, le dit « très probablement russe » ; il a volé environ deux minutes et demie et 20 km en Pologne. Selon le commandement opérationnel, le brouillage ukrainien l'a probablement dévié. Le parquet de Lublin enquête.",
          "text_en": "Poland: a drone violates Polish airspace at 7:24 p.m., during a Russian attack on Ukraine, and crashes in a field at Miętkie-Kolonia, about 13 km south of Hrubieszów, injuring no one. Defence Minister Władysław Kosiniak-Kamysz says it is \"most likely Russian\"; it flew for about two and a half minutes and 20 km inside Poland. According to the Operational Command, Ukrainian jamming probably diverted it. The Lublin prosecutor's office is investigating.",
          "src": "Wirtualna Polska (en polonais)",
          "src_en": "Wirtualna Polska (in Polish)",
          "url": "https://wiadomosci.wp.pl/rosyjski-dron-spadl-w-polsce-jest-komunikat-wojska-7365952730364320a",
          "rel": "press",
          "srcs": [
            {
              "src": "Wirtualna Polska (en polonais)",
              "src_en": "Wirtualna Polska (in Polish)",
              "rel": "press",
              "url": "https://wiadomosci.wp.pl/rosyjski-dron-spadl-w-polsce-jest-komunikat-wojska-7365952730364320a"
            },
            {
              "src": "Kyiv Independent",
              "rel": "press",
              "url": "https://kyivindependent.com/russian-drone-violates-polish-airspace-officials-say/"
            },
            {
              "src": "RMF24 (en polonais)",
              "src_en": "RMF24 (in Polish)",
              "rel": "press",
              "url": "https://www.rmf24.pl/regiony/lublin/news-upadek-drona-w-rejonie-wsi-mietkie-kolonia-prokuratura-rozpo,nIdn,1031811"
            }
          ],
          "ll": [
            23.89,
            50.81
          ],
          "lieu": "Hrubieszów (Pologne)",
          "lieu_en": "Hrubieszów (Poland)"
        },
        {
          "date": "2026-12-26",
          "text": "Mer Baltique : deux chasseurs polonais interceptent un avion de reconnaissance russe Il-20 au-dessus des eaux internationales, à environ 140 km au nord de Łeba. L'appareil volait sans plan de vol ni système d'identification actif ; l'espace aérien polonais n'a pas été violé, précise le ministre de la Défense.",
          "text_en": "Baltic Sea: two Polish fighters intercept a Russian Il-20 reconnaissance aircraft over international waters, about 140 km north of Łeba. The aircraft was flying without a flight plan or active identification system; Polish airspace was not violated, the defence minister says.",
          "src": "Kyiv Independent",
          "url": "https://kyivindependent.com/polish-fighter-jets-intercept-russian-aircraft-over-baltic-sea/",
          "rel": "press",
          "srcs": [
            {
              "src": "Kyiv Independent",
              "rel": "press",
              "url": "https://kyivindependent.com/polish-fighter-jets-intercept-russian-aircraft-over-baltic-sea/"
            },
            {
              "src": "Ukrinform",
              "rel": "press",
              "url": "https://www.ukrinform.net/rubric-ato/4199210-poland-says-russian-drone-violated-its-airspace.html"
            }
          ]
        },
        {
          "date": "2026-12-26",
          "text": "Finlande : des représentants des gardes-frontières finlandais et russes doivent se rencontrer en début de semaine pour établir comment un missile Kh-101 est entré en Finlande le 23 décembre, rapporte Yle. L'électronique de l'engin n'a subi que des dégâts mineurs ; les enquêteurs cherchent à reconstituer sa trajectoire et sa cible.",
          "text_en": "Finland: representatives of the Finnish and Russian border guards are due to meet early in the week to establish how a Kh-101 missile entered Finland on 23 December, Yle reports. The missile's electronics suffered only minor damage; investigators are trying to reconstruct its route and target.",
          "src": "Yle (en russe)",
          "src_en": "Yle (in Russian)",
          "url": "https://yle.fi/a/74-20264057",
          "rel": "press",
          "srcs": [
            {
              "src": "Yle (en russe)",
              "src_en": "Yle (in Russian)",
              "rel": "press",
              "url": "https://yle.fi/a/74-20264057"
            }
          ]
        },
        {
          "date": "2026-12-25",
          "text": "Finlande : l'engin abattu le 23 décembre est « très probablement » un missile de croisière russe Kh-101 chargé d'explosifs, annonce le président Alexander Stubb. Rien n'indique à ce stade un acte délibéré contre la Finlande, selon lui ; l'enquête continue. L'ambassadeur de Russie est convoqué. Le missile est détruit sur place par explosion contrôlée vers 17 h (heure locale). Moscou ne donne pas d'explication dans l'immédiat. Le secrétaire général de l'OTAN, Mark Rutte, parle d'un nouvel « incident dangereux » lié à la guerre russe contre l'Ukraine.",
          "text_en": "Finland: the object shot down on 23 December is \"highly likely\" a Russian Kh-101 cruise missile carrying explosives, President Alexander Stubb announces. Nothing so far points to a deliberate act against Finland, he says; the investigation continues. Russia's ambassador is summoned. The missile is destroyed on site in a controlled explosion at around 5 p.m. (local time). Moscow gives no immediate explanation. NATO Secretary General Mark Rutte calls it another \"dangerous incident\" stemming from Russia's war against Ukraine.",
          "src": "Yahoo (Reuters)",
          "url": "https://www.yahoo.com/news/articles/finlands-president-says-object-shot-105840901.html",
          "rel": "press",
          "srcs": [
            {
              "src": "Yahoo (Reuters)",
              "rel": "press",
              "url": "https://www.yahoo.com/news/articles/finlands-president-says-object-shot-105840901.html"
            },
            {
              "src": "CP24",
              "rel": "press",
              "url": "https://www.cp24.com/news/world/2026/12/25/finland-reports-new-suspected-russian-plane-violation-after-protest-over-downed-missile/"
            },
            {
              "src": "Yle (en finnois)",
              "src_en": "Yle (in Finnish)",
              "rel": "press",
              "url": "https://yle.fi/a/74-20263911/64-3-316568"
            },
            {
              "src": "LaPresse",
              "rel": "press",
              "url": "https://uk.lapresse.it/world-en/2026/12/25/finland-rutte-nato-the-downing-of-the-russian-object-is-yet-another-dangerous-incident/"
            }
          ],
          "ll": [
            25.97,
            63.68
          ],
          "lieu": "Pyhäjärvi (Finlande)",
          "lieu_en": "Pyhäjärvi (Finland)"
        },
        {
          "date": "2026-12-25",
          "text": "Finlande : un avion militaire russe est soupçonné d'avoir violé l'espace aérien finlandais dans la soirée, au-dessus du golfe de Finlande, au large de Porvoo, annonce le ministre de la Défense, Antti Häkkänen. Une enquête est ouverte ; elle est confiée aux gardes-frontières.",
          "text_en": "Finland: a Russian military aircraft is suspected of having violated Finnish airspace in the evening over the Gulf of Finland, off Porvoo, Defence Minister Antti Häkkänen announces. An investigation is opened, led by the Border Guard.",
          "src": "Yahoo (Reuters)",
          "url": "https://www.yahoo.com/news/articles/finlands-president-says-object-shot-105840901.html",
          "rel": "press",
          "srcs": [
            {
              "src": "Yahoo (Reuters)",
              "rel": "press",
              "url": "https://www.yahoo.com/news/articles/finlands-president-says-object-shot-105840901.html"
            },
            {
              "src": "Kyiv Post",
              "rel": "press",
              "url": "https://www.kyivpost.com/post/93989"
            },
            {
              "src": "Verkkouutiset (en finnois)",
              "src_en": "Verkkouutiset (in Finnish)",
              "rel": "press",
              "url": "https://www.verkkouutiset.fi/a/venajan-sotilaskoneen-epaillaan-loukanneen-suomen-ilmatilaa/"
            }
          ],
          "ll": [
            25.66,
            60.39
          ],
          "lieu": "Porvoo (Finlande)",
          "lieu_en": "Porvoo (Finland)"
        },
        {
          "date": "2026-12-24",
          "text": "Finlande : l'engin abattu la veille est retrouvé à 3 h 43 (heure locale) près de Pyhäjärvi. Les gardes-frontières vont neutraliser, recueillir et analyser les débris pour établir s'il s'agit d'un drone ou d'un missile, et son origine ; aucune conclusion n'est annoncée.",
          "text_en": "Finland: the object shot down the day before is found at 3:43 a.m. (local time) near Pyhäjärvi. The Border Guard will make safe, collect and analyse the debris to establish whether it is a drone or a missile, and its origin; no conclusion has been announced.",
          "src": "Yle",
          "url": "https://yle.fi/a/74-20263965",
          "rel": "press",
          "srcs": [
            {
              "src": "Yle",
              "rel": "press",
              "url": "https://yle.fi/a/74-20263965"
            },
            {
              "src": "Yle (en finnois)",
              "src_en": "Yle (in Finnish)",
              "rel": "press",
              "url": "https://yle.fi/a/74-20263911"
            }
          ],
          "ll": [
            25.97,
            63.68
          ],
          "lieu": "Pyhäjärvi (Finlande)",
          "lieu_en": "Pyhäjärvi (Finland)"
        },
        {
          "date": "2026-12-23",
          "text": "Finlande : un chasseur F/A-18 abat à 11 h 53 (heure locale), au-dessus de Pyhäjärvi, un drone ou un missile entré depuis la Russie à 11 h 18. Son type et son origine ne sont pas établis. Selon une source officielle citée par Helsingin Sanomat, les autorités partent de l'hypothèse d'un engin ukrainien ; le ministre de la Défense, Antti Häkkänen, n'écarte aucune piste. Les gardes-frontières enquêtent sur une violation du territoire.",
          "text_en": "Finland: at 11:53 (local time), an F/A-18 fighter shoots down over Pyhäjärvi a drone or missile that had entered from Russia at 11:18. Its type and origin are not established. According to an official source quoted by Helsingin Sanomat, the authorities' starting assumption is that it was Ukrainian; Defence Minister Antti Häkkänen rules nothing out. The Border Guard is investigating a territorial violation.",
          "src": "Yle",
          "url": "https://yle.fi/a/74-20263933",
          "rel": "press",
          "srcs": [
            {
              "src": "Yle",
              "rel": "press",
              "url": "https://yle.fi/a/74-20263933"
            },
            {
              "src": "Helsinki Times",
              "rel": "press",
              "url": "https://www.helsinkitimes.com/finland/finland-news/domestic/29636-finland-investigates-drone-or-missile-shot-down-after-crossing-russian-border.html"
            }
          ],
          "ll": [
            25.97,
            63.68
          ],
          "lieu": "Pyhäjärvi (Finlande)",
          "lieu_en": "Pyhäjärvi (Finland)"
        },
        {
          "date": "2026-12-22",
          "text": "Golfe de Finlande : selon la chroniqueuse Elisabeth Braw (Foreign Policy), un marin a averti début décembre les autorités finlandaises qu'un pétrolier de la flotte fantôme russe prévoyait de traîner son ancre sur des câbles sous-marins. Le navire a été surveillé jusqu'à l'Atlantique, sans signe de sabotage. L'authenticité de l'alerte n'a pas pu être vérifiée et aucune confirmation officielle n'est citée.",
          "text_en": "Gulf of Finland: according to columnist Elisabeth Braw (Foreign Policy), a seafarer warned Finnish authorities in early December that a Russian shadow fleet tanker planned to drag its anchor across undersea cables. The ship was monitored as far as the Atlantic, with no sign of sabotage. The tip could not be verified as genuine and no official confirmation is cited.",
          "src": "Foreign Policy",
          "url": "https://foreignpolicy.com/2026/12/22/baltic-sea-sabotage-russia-finland-shadow-fleet/",
          "rel": "claim",
          "srcs": [
            {
              "src": "Foreign Policy",
              "rel": "claim",
              "url": "https://foreignpolicy.com/2026/12/22/baltic-sea-sabotage-russia-finland-shadow-fleet/"
            },
            {
              "src": "LB.ua, d'après Foreign Policy",
              "src_en": "LB.ua, citing Foreign Policy",
              "rel": "press",
              "url": "https://en.lb.ua/news/2026/12/24/56062_finland_prevents_fresh_baltic.html"
            }
          ]
        },
        {
          "date": "2026-12-22",
          "text": "Allemagne : le parquet général de Stuttgart et la police criminelle du Bade-Wurtemberg annoncent avoir empêché un incendie criminel contre une entreprise du sud du pays de Bade. Deux Lettons de 26 et 34 ans, arrêtés le 20 décembre, sont en détention provisoire pour préparation d'un acte terroriste. Selon le ministère régional de l'Intérieur, l'entreprise produit des composants de drones utilisés en Ukraine. Les commanditaires ne sont pas identifiés ; la police n'exclut pas la Russie.",
          "text_en": "Germany: the Stuttgart public prosecutor general and Baden-Württemberg's criminal police say they prevented an arson attack on a company in southern Baden. Two Latvians aged 26 and 34, arrested on 20 December, are in pre-trial detention for preparing a terrorist offence. According to the state interior ministry, the company makes drone components used in Ukraine. Those who ordered it have not been identified; police do not rule out Russia.",
          "src": "Parquet général de Stuttgart et LKA du Bade-Wurtemberg",
          "src_en": "Stuttgart Public Prosecutor General and Baden-Württemberg LKA",
          "url": "https://www.presseportal.de/blaulicht/pm/110980/6415195",
          "rel": "off",
          "srcs": [
            {
              "src": "Parquet général de Stuttgart et LKA du Bade-Wurtemberg",
              "src_en": "Stuttgart Public Prosecutor General and Baden-Württemberg LKA",
              "rel": "off",
              "url": "https://www.presseportal.de/blaulicht/pm/110980/6415195"
            },
            {
              "src": "Tagesspiegel (dpa, AFP)",
              "rel": "press",
              "url": "https://www.tagesspiegel.de/gesellschaft/panorama/dpa-afp-ziel-offenbar-drohnenunternehmen-zwei-manner-wegen-verdachts-eines-geplanten-brandanschlags-festgenommen-16443774.html"
            }
          ],
          "ll": [
            7.85,
            47.99
          ],
          "lieu": "Breisgau-Hochschwarzwald (Allemagne)",
          "lieu_en": "Breisgau-Hochschwarzwald (Germany)"
        },
        {
          "date": "2026-12-22",
          "text": "Serbie : selon le New York Times, qui cite des responsables occidentaux, des drones armés auraient visé, sur ordre de la Russie, les entrepôts de TNT de l'usine Prva Iskra de Barič. Ces éléments sont présentés comme préliminaires ; l'identité des opérateurs des drones est inconnue. RFE/RL n'a pas pu vérifier la piste des drones. Le Kremlin dément ; les autorités serbes ne se sont pas prononcées sur un rôle russe.",
          "text_en": "Serbia: according to the New York Times, citing Western officials, armed drones apparently targeted, on Russia's orders, the TNT warehouses of the Prva Iskra plant in Barič. The evidence is described as preliminary; who operated the drones is unknown. RFE/RL could not verify the drone lead. The Kremlin denies it; Serbian authorities have not commented on a Russian role.",
          "src": "European Western Balkans",
          "url": "https://europeanwesternbalkans.com/2026/12/23/new-york-times-russia-apparently-ordered-a-drone-attack-on-baric/",
          "rel": "claim",
          "srcs": [
            {
              "src": "European Western Balkans",
              "rel": "press",
              "url": "https://europeanwesternbalkans.com/2026/12/23/new-york-times-russia-apparently-ordered-a-drone-attack-on-baric/"
            },
            {
              "src": "RFE/RL",
              "rel": "press",
              "url": "https://www.rferl.org/a/33926004.html"
            }
          ],
          "ll": [
            20.26,
            44.65
          ],
          "lieu": "Barič (Serbie)",
          "lieu_en": "Barič (Serbia)"
        },
        {
          "date": "2026-12-22",
          "text": "Serbie : le bilan des explosions de Barič passe à 20 morts, annonce le ministre de l'Intérieur, Ivica Dačić. L'équipe d'Eurojust est arrivée le 21 décembre ; selon le ministre, l'enquête reste serbe et les experts étrangers, consultatifs, n'ont pas accès aux informations classifiées. Aucune cause n'est annoncée.",
          "text_en": "Serbia: the death toll from the Barič explosions rises to 20, Interior Minister Ivica Dačić announces. The Eurojust team arrived on 21 December; according to the minister, the investigation remains Serbian and foreign experts, in an advisory role, have no access to classified information. No cause has been announced.",
          "src": "Euronews",
          "url": "https://www.euronews.com/2026/12/22/death-toll-from-serbian-explosives-factory-blasts-climbs-to-20-interior-minister-says",
          "rel": "press",
          "srcs": [
            {
              "src": "Euronews",
              "rel": "press",
              "url": "https://www.euronews.com/2026/12/22/death-toll-from-serbian-explosives-factory-blasts-climbs-to-20-interior-minister-says"
            },
            {
              "src": "Mondo",
              "rel": "press",
              "url": "https://mondo.rs/Info/Crna-hronika/a2329928/dacic-broj-zrtava-eksplozije-u-baricu-porastao-na-20.html"
            }
          ],
          "ll": [
            20.26,
            44.65
          ],
          "lieu": "Barič (Serbie)",
          "lieu_en": "Barič (Serbia)"
        },
        {
          "date": "2026-12-21",
          "text": "Pologne : le parquet national annonce l'inculpation pour sabotage et espionnage de quatre Polonais arrêtés le 19 novembre. Selon l'agence de sécurité intérieure (ABW), le GRU russe avait commandité, via un intermédiaire italien arrêté par les services lettons, l'incendie d'un entrepôt de Gdańsk stockant des pneus pour l'armée ukrainienne, déjoué ; deux des suspects sont aussi accusés de l'incendie, le 19 juillet à Riga, d'un bâtiment utilisé par une association d'aide aux Ukrainiens. Ils n'ont pas été jugés.",
          "text_en": "Poland: the National Prosecutor's Office announces sabotage and espionage charges against four Poles detained on 19 November. According to the Internal Security Agency (ABW), Russia's GRU ordered, through an Italian intermediary arrested by Latvia's security service, an arson attack on a Gdańsk warehouse storing tyres for the Ukrainian army, which was foiled; two of the suspects are also accused of the 19 July fire in Riga at a building used by a charity helping Ukrainians. They have not been tried.",
          "src": "24Kurier (PAP)",
          "url": "https://24kurier.pl/aktualnosci/kraj/czterej-polacy-zatrzymani-za-sabotaz-uslyszeli-zarzuty/",
          "rel": "press",
          "srcs": [
            {
              "src": "24Kurier (PAP)",
              "rel": "press",
              "url": "https://24kurier.pl/aktualnosci/kraj/czterej-polacy-zatrzymani-za-sabotaz-uslyszeli-zarzuty/"
            },
            {
              "src": "Notes from Poland",
              "rel": "press",
              "url": "https://notesfrompoland.com/2026/12/21/poland-says-it-has-foiled-planned-russian-arson-attack-on-ukrainian-supply-store/"
            }
          ],
          "ll": [
            18.65,
            54.35
          ],
          "lieu": "Gdańsk",
          "lieu_en": "Gdańsk"
        },
        {
          "date": "2026-12-21",
          "text": "Serbie : une équipe d'Eurojust est attendue pour appuyer l'enquête sur les explosions de Barič, après la demande d'aide internationale de Belgrade. La Commission européenne se dit « profondément préoccupée » par les informations sur un rôle du GRU et renvoie à l'enquête serbe. L'ambassadeur de Russie, Alexandre Botsan-Khartchenko, parle de « mensonge absolu ».",
          "text_en": "Serbia: a Eurojust team is due to arrive to support the investigation into the Barič explosions, after Belgrade's request for international assistance. The European Commission says it is \"deeply concerned\" by the reports of a GRU role and defers to the Serbian investigation. Russia's ambassador, Alexander Botsan-Kharchenko, calls the allegations \"an absolute lie\".",
          "src": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/12/21/russia-rejects-links-to-serbia-blast-as-eu-investigators-launch-probe",
          "rel": "press",
          "srcs": [
            {
              "src": "Al Jazeera",
              "rel": "press",
              "url": "https://www.aljazeera.com/news/2026/12/21/russia-rejects-links-to-serbia-blast-as-eu-investigators-launch-probe"
            },
            {
              "src": "The Guardian (AOL)",
              "rel": "press",
              "url": "https://www.aol.co.uk/articles/eu-sends-experts-serbia-help-124950000.html"
            }
          ],
          "ll": [
            20.26,
            44.65
          ],
          "lieu": "Barič (Serbie)",
          "lieu_en": "Barič (Serbia)"
        },
        {
          "date": "2026-12-21",
          "text": "Pologne : après les cyberattaques contre Orlen et Tauron, le ministère des Actifs de l'État présente 19 recommandations de cybersécurité aux entreprises publiques. Le ministre Wojciech Balczun évoque une « hausse drastique des cyberattaques contre les infrastructures de l'État ».",
          "text_en": "Poland: after the cyberattacks on Orlen and Tauron, the Ministry of State Assets presents 19 cybersecurity recommendations to state-owned companies. Minister Wojciech Balczun speaks of a \"drastic rise in cyberattacks on state infrastructure\".",
          "src": "CyberDefence24",
          "url": "https://cyberdefence24.pl/polityka-i-prawo/polska/rzad-reaguje-na-cyberataki-19-rekomendacji-dla-panstwowych-spolek",
          "rel": "press",
          "ll": [
            21.01,
            52.23
          ],
          "lieu": "Varsovie",
          "lieu_en": "Warsaw"
        },
        {
          "date": "2026-12-19",
          "text": "Serbie : selon le New York Times, le renseignement américain attribue au GRU, le renseignement militaire russe, les explosions du 12 décembre à l'usine d'explosifs Prva Iskra de Barič, près de Belgrade (au moins 16 morts et plus de 1 700 blessés). Les éléments à l'appui ne sont pas publics ; les autorités serbes n'ont pas annoncé de cause, n'excluent pas un sabotage et n'ont pas commenté.",
          "text_en": "Serbia: according to the New York Times, US intelligence attributes to the GRU, Russia's military intelligence, the 12 December explosions at the Prva Iskra explosives plant in Barič, near Belgrade (at least 16 dead and more than 1,700 injured). The supporting evidence is not public; Serbian authorities have not announced a cause, do not rule out sabotage and have not commented.",
          "src": "Vreme (d'après le New York Times)",
          "src_en": "Vreme (citing the New York Times)",
          "url": "https://vreme.com/en/vesti/njujork-tajms-gru-odgovoran-za-eksplozije-u-baricu/",
          "rel": "claim",
          "ll": [
            20.26,
            44.65
          ],
          "lieu": "Barič (Serbie)",
          "lieu_en": "Barič (Serbia)"
        },
        {
          "date": "2026-12-17",
          "text": "Finlande : le service de sécurité et de renseignement (Supo) avertit que des services de renseignement russes mènent des campagnes d'hameçonnage pour détourner les comptes Signal et d'autres messageries d'agents de l'État, notamment ceux chargés de la politique étrangère et de sécurité, de cadres d'entreprises de défense et de personnalités. Les attaquants se font passer pour le support de Signal ou pour des proches (codes QR) ; le chiffrement de Signal n'est pas cassé. Supo ne dit pas si des comptes ont été compromis.",
          "text_en": "Finland: the Security and Intelligence Service (Supo) warns that Russian intelligence services are running phishing campaigns to hijack Signal and other messaging accounts of government employees, especially those working on foreign and security policy, of defence company managers and of public figures. Attackers pose as Signal support or as acquaintances (QR codes); Signal's encryption is not broken. Supo does not say whether any accounts were compromised.",
          "src": "Supo",
          "src_en": "Supo (Finnish Security and Intelligence Service)",
          "url": "https://supo.fi/en/-/state-intelligence-gathering-in-messaging-applications-has-increased",
          "rel": "off",
          "ll": [
            24.94,
            60.17
          ],
          "lieu": "Finlande",
          "lieu_en": "Finland"
        },
        {
          "date": "2026-12-17",
          "text": "Roumanie : le service de renseignement (SRI) et le ministère de la Défense déclarent, dans un communiqué commun, avoir documenté et empêché ces derniers mois plusieurs tentatives de sabotage « coordonnées depuis la Fédération de Russie » : une base aérienne (fin novembre), des sites de production d'explosifs et de drones et des infrastructures énergétiques (décembre). Recrutement via des canaux Telegram ; aucune arrestation annoncée.",
          "text_en": "Romania: the intelligence service (SRI) and the defence ministry say in a joint statement they documented and prevented in recent months several sabotage attempts \"coordinated from the Russian Federation\": an air base (late November), explosives and drone production sites and energy infrastructure (December). Recruitment via Telegram channels; no arrests announced.",
          "src": "Euronews",
          "url": "https://www.euronews.com/2026/12/17/romania-uncovers-alleged-russian-plots-targeting-military-and-energy-sites",
          "rel": "press",
          "ll": [
            26.1,
            44.43
          ],
          "lieu": "Bucarest",
          "lieu_en": "Bucharest"
        },
        {
          "date": "2026-12-17",
          "text": "Pologne : une cyberattaque frappe le groupe pétrolier Orlen. Échanges de gaz suspendus à la Bourse polonaise de l'énergie, 30 stations-service fermées par précaution en Lituanie, perturbations chez Orlen Unipetrol (Tchéquie) ; les raffineries continuent de fonctionner. Donald Tusk réunit d'urgence le gouvernement, qui juge la situation « sérieuse ». Aucune attribution officielle : une source citée par l'AFP évoque « probablement » un groupe russe.",
          "text_en": "Poland: a cyberattack hits oil group Orlen. Gas trading suspended on the Polish Power Exchange, 30 petrol stations closed as a precaution in Lithuania, disruption at Orlen Unipetrol (Czechia); refineries keep running. Donald Tusk convenes an emergency government meeting; the government calls the situation \"serious\". No official attribution: a source quoted by AFP says a Russian group was \"probably\" behind it.",
          "src": "Euronews",
          "url": "https://www.euronews.com/2026/12/18/cyberattack-on-polish-oil-giant-orlen-disrupts-operations-in-three-european-countries",
          "rel": "press",
          "ll": [
            19.7,
            52.55
          ],
          "lieu": "Płock",
          "lieu_en": "Płock"
        },
        {
          "date": "2026-12-14",
          "text": "Le gouvernement britannique attribue au Centre 16 du FSB russe une cyberattaque menée en juin 2026 contre une cible du secteur énergétique britannique (« presque certainement », selon Londres ; impact limité, sans menace pour l'approvisionnement) et sanctionne cette unité. Londres et Varsovie attribuent à la même unité l'opération de décembre 2025 contre le réseau électrique polonais. Le Kremlin dément.",
          "text_en": "The UK government attributes to Russia's FSB Centre 16 a cyberattack carried out in June 2026 against a target in the UK energy sector (\"almost certainly\", according to London; limited impact, no threat to supply) and sanctions the unit. London and Warsaw attribute the December 2025 operation against Poland's power grid to the same unit. The Kremlin denies it.",
          "src": "Gouvernement britannique",
          "url": "https://www.gov.uk/government/news/uk-sanctions-russian-spies-behind-cyber-attack-on-britain",
          "rel": "off",
          "cit": {
            "t": "We will not tolerate state-backed attacks on our critical infrastructure or on our allies.",
            "lang": "en",
            "fr": "Nous ne tolérerons pas d'attaques soutenues par un État contre nos infrastructures critiques ou contre nos alliés.",
            "who": "Andy Burnham, Premier ministre britannique",
            "who_en": "Andy Burnham, UK Prime Minister"
          }
        },
        {
          "date": "2026-12-14",
          "text": "Le Conseil de l'UE inscrit huit personnes et trois entités pour manipulation de l'information et ingérence (dont Sergueï Kirienko, Tatiana Matveïeva, Sergueï Novikov et Vadim Petrovitch, hauts responsables de l'administration présidentielle russe ; l'Institut d'experts de recherche sociale, Readovka). Le régime compte désormais 118 personnes et 24 entités.",
          "text_en": "The Council of the EU lists eight individuals and three entities for foreign information manipulation and interference (including Sergey Kiriyenko, Tatiana Matveyeva, Sergey Novikov and Vadim Petrovich, senior officials of the Russian presidential administration; the Expert Institute for Social Research, Readovka). The regime now covers 118 individuals and 24 entities.",
          "src": "Conseil de l'UE",
          "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/14/russian-hybrid-threats-eu-lists-eight-individuals-and-three-entities-over-information-manipulation-and-interference-fimi/",
          "rel": "off"
        },
        {
          "date": "2026-12-14",
          "text": "Conférence annuelle du chef d'état-major britannique au RUSI : selon le Comité conjoint du renseignement (JIC), Vladimir Poutine intensifiera « très probablement » sa pression sur l'Ukraine en 2027 et la Russie devrait accroître ses attaques hybrides contre l'Europe, sans vouloir de guerre avec l'OTAN. La Russie aurait tiré 120 missiles hypersoniques Zircon en 2026 et augmenté de 42 % ses frappes de missiles balistiques de courte portée.",
          "src": "UNITED24 Media (d'après Reuters)",
          "url": "https://united24media.com/world/russia-likely-to-intensify-ukraine-attacks-and-hybrid-war-on-europe-in-2027-uk-warns-25192",
          "rel": "press",
          "text_en": "UK Chief of the Defence Staff's annual RUSI lecture: according to the Joint Intelligence Committee (JIC), Vladimir Putin \"will highly likely intensify his pressure on Ukraine\" in 2027 and Russia is likely to step up hybrid attacks on Europe, while not wanting war with NATO. Russia reportedly fired 120 Zircon hypersonic missiles in 2026 and increased short-range ballistic missile strikes by 42%."
        },
        {
          "date": "2026-11-26",
          "text": "Étude de l'IISS sur la guerre non conventionnelle de la Russie contre l'Europe : la campagne hybride s'intensifie, et les sanctions diplomatiques comme les attributions publiques n'ont pas eu d'effet dissuasif.",
          "text_en": "IISS study on Russia's unconventional war on Europe: the hybrid campaign is escalating, and diplomatic penalties and public attribution have had no deterrent effect.",
          "src": "IISS",
          "url": "https://www.iiss.org/globalassets/media-library---content--migration/files/research-papers/2026/11/russian-sabotage-2.0/iiss_russias-unconventional-war-on-europe-sabotage-deterrence-and-future-scenarios_26112026_.pdf",
          "rel": "analyse"
        },
        {
          "date": "2026-11-23",
          "text": "Pologne : un drone russe pénètre brièvement l'espace aérien national près de Dorohusk, pendant des frappes sur l'ouest de l'Ukraine. Incident attribué officiellement par les autorités polonaises.",
          "text_en": "Poland: a Russian drone briefly enters national airspace near Dorohusk during strikes on western Ukraine. Incident officially attributed by Polish authorities.",
          "src": "Sahasec (tracker)",
          "url": "https://sahasec.org/tracker/",
          "rel": "analyse"
        },
        {
          "date": "2026-11-20",
          "text": "Danemark : le service de renseignement PET accuse les services russes d'avoir préparé l'assassinat d'un rappeur ukraino-américain lors d'un concert près de Copenhague en septembre. Deux Danois sont inculpés de tentative de meurtre et d'aide à un service de renseignement étranger ; ils nient. Copenhague expulse l'attaché de défense russe ; Moscou conteste toute preuve.",
          "text_en": "Denmark: the PET intelligence service accuses Russian services of preparing the assassination of a Ukrainian-American rapper at a concert near Copenhagen in September. Two Danes are charged with attempted murder and assisting a foreign intelligence service; they deny it. Copenhagen expels Russia's defence attaché; Moscow disputes any evidence.",
          "src": "Al Jazeera",
          "url": "https://aljazeera.com/news/2026/11/21/denmark-expels-russian-diplomat-over-alleged-plot-to-kill-ukrainian-rapper",
          "rel": "press"
        },
        {
          "date": "2026-11-16",
          "text": "L'UE sanctionne 30 personnes et 2 entités pour manipulation de l'information et cyberactivités malveillantes, dont 24 personnes travaillant pour la Social Design Agency et le groupe NoName057(16), auteur d'attaques par déni de service contre des sites européens.",
          "text_en": "The EU sanctions 30 individuals and 2 entities for information manipulation and malicious cyber activities, including 24 people working for the Social Design Agency and the NoName057(16) group, behind denial-of-service attacks on European websites.",
          "src": "Conseil de l'UE",
          "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/11/16/russia-s-fimi-and-malicious-cyber-activities-council-imposes-sanctions-on-30-individuals-and-two-entities/",
          "rel": "off"
        },
        {
          "date": "2026-10-08",
          "text": "L'UE prolonge d'un an, jusqu'au 9 octobre 2027, son régime de sanctions contre les responsables des activités déstabilisatrices de la Russie.",
          "text_en": "The EU extends by one year, until 9 October 2027, its sanctions regime against those responsible for Russia's destabilising activities.",
          "src": "Conseil de l'UE",
          "url": "https://www.consilium.europa.eu/en/policies/sanctions-against-russia/timeline-sanctions-against-russia/",
          "rel": "off"
        },
        {
          "date": "2026-09-01",
          "text": "Le gouvernement allemand attribue publiquement à la Russie le projet de sabotage de l'aéroport de Leipzig/Halle (drone chargé d'explosif découvert en août).",
          "text_en": "The German government publicly attributes to Russia the sabotage plot at Leipzig/Halle airport (drone carrying explosives found in August).",
          "src": "Recorded Future",
          "url": "https://www.recordedfuture.com/blog/russia-new-generation-warfare",
          "rel": "analyse"
        }
      ]
    }
  ],
  "rappels": [
    {
      "id": "debut-guerre",
      "verif": "2026-12-27",
      "dossier": "guerre-ukraine",
      "verdict": "faux",
      "title": "C'est l'Ukraine qui a commencé la guerre",
      "title_en": "Ukraine started the war",
      "text": "La Russie est intervenue par la force en Crimée en février 2014, avant l'opération de Kyiv dans le Donbass. Elle a ensuite lancé l'invasion du 24 février 2022.",
      "text_en": "Russia intervened by force in Crimea in February 2014, before Kyiv's operation in the Donbas. It then launched the invasion of 24 February 2022.",
      "cit": {
        "t": "Это они развязали войну, а мы использовали силу и используем, чтобы ее остановить",
        "lang": "ru",
        "fr": "Ce sont eux qui ont déclenché la guerre ; nous, nous avons utilisé la force, et nous l'utilisons, pour l'arrêter",
        "en": "It was they who unleashed the war, while we used force, and are using it, to stop it",
        "who": "Vladimir Poutine, président de la Russie",
        "who_en": "Vladimir Putin, President of Russia",
        "date": "2023-02-21",
        "src": "Rossiïskaïa Gazeta, journal du gouvernement russe (en russe)",
        "src_en": "Rossiyskaya Gazeta, Russian government newspaper (in Russian)",
        "url": "https://rg.ru/2023/02/22/my-sami.html"
      },
      "plus": [
        {
          "b": "Qui est visé.",
          "b_en": "Who is meant.",
          "t": "« Eux » désigne Kyiv et les Occidentaux, d'après le contexte du discours.",
          "t_en": "“They” means Kyiv and the West, judging by the context of the speech."
        },
        {
          "b": "Encore récemment.",
          "b_en": "Again recently.",
          "t": "Le 19 novembre 2026, à Shenzhen, Vladimir Poutine répète que la Russie n'a pas commencé la guerre.",
          "t_en": "On 19 November 2026, in Shenzhen, Vladimir Putin repeated that Russia did not start the war.",
          "srcs": [
            {
              "src": "Kyiv Post",
              "src_en": "Kyiv Post",
              "url": "https://www.kyivpost.com/post/90606",
              "rel": "press"
            }
          ]
        },
        {
          "b": "Au-delà de Moscou.",
          "b_en": "Beyond Moscow.",
          "t": "Le 18 février 2025, Donald Trump dit à propos de l'Ukraine : « Vous n'auriez jamais dû la commencer » (en anglais : “You should have never started it”, traduit par Kriseis).",
          "t_en": "On 18 February 2025, Donald Trump said of Ukraine: “You should have never started it.”",
          "srcs": [
            {
              "src": "NBC News",
              "src_en": "NBC News",
              "url": "https://www.nbcnews.com/news/rcna192710",
              "rel": "press"
            }
          ]
        }
      ],
      "facts": [
        {
          "date": "2014-02-26",
          "h": "Crimée : la Russie intervient la première",
          "h_en": "Crimea: Russia intervenes first",
          "t": "Le Bureau du procureur de la Cour pénale internationale situe le début du conflit armé entre l'Ukraine et la Russie « au plus tard » à cette date (évaluation préliminaire, pas un jugement). Le 17 avril 2014, Vladimir Poutine reconnaît que des militaires russes ont soutenu les forces d'autodéfense de Crimée.",
          "t_en": "The Office of the Prosecutor of the International Criminal Court dates the start of the armed conflict between Ukraine and Russia to this day “at the latest” (a preliminary assessment, not a judgment). On 17 April 2014, Vladimir Putin acknowledged that Russian servicemen had backed Crimea's self-defence forces.",
          "srcs": [
            {
              "src": "CPI, rapport 2017, § 88 (en anglais)",
              "src_en": "ICC, 2017 report, para. 88",
              "url": "https://www.icc-cpi.int/sites/default/files/itemsDocuments/2017-PE-rep/2017-otp-rep-PE-Ukraine_ENG.pdf",
              "rel": "off"
            },
            {
              "src": "The Moscow Times, 17/04/2014",
              "src_en": "The Moscow Times, 17/04/2014",
              "url": "https://www.themoscowtimes.com/2014/04/17/putin-says-russian-forces-were-deployed-to-crimea-a34107",
              "rel": "press"
            }
          ]
        },
        {
          "date": "2014-04-13",
          "h": "Donbass : Kyiv annonce une opération militaire, après des prises de bâtiments",
          "h_en": "Donbas: Kyiv announces a military operation, after buildings are seized",
          "t": "L'ONU décrit des groupes armés organisés qui occupent des bâtiments publics dans l'est, puis l'opération « antiterroriste » annoncée par Kyiv le 13 avril. La Cour européenne des droits de l'homme juge que la Russie contrôlait effectivement les zones séparatistes à partir du 11 mai 2014.",
          "t_en": "The UN describes organised armed groups occupying public buildings in the east, then the “counter-terrorist” operation announced by Kyiv on 13 April. The European Court of Human Rights found that Russia had effective control over separatist-held areas from 11 May 2014.",
          "srcs": [
            {
              "src": "ONU, Haut-Commissariat aux droits de l'homme, 15/05/2014 (en anglais)",
              "src_en": "UN Human Rights Office, 15/05/2014",
              "url": "https://www.eu.dk/samling/20131/almdel/EUU/bilag/472/1374688.pdf",
              "rel": "off"
            },
            {
              "src": "CEDH, aperçu 2025",
              "src_en": "ECHR, 2025 overview (in French)",
              "url": "https://www.echr.coe.int/documents/d/echr/overview-2025-fra",
              "rel": "off"
            }
          ]
        },
        {
          "date": "2022-02-24",
          "h": "Invasion à grande échelle : une décision annoncée par Moscou",
          "h_en": "Full-scale invasion: a decision announced by Moscow",
          "t": "Vladimir Poutine annonce avoir pris la décision de mener une « opération militaire spéciale ». La Russie invoque la légitime défense devant l'ONU. Le 2 mars, l'Assemblée générale déplore « l'agression commise par la Fédération de Russie contre l'Ukraine », par 141 voix contre 5 et 35 abstentions.",
          "t_en": "Vladimir Putin announced that he had decided to conduct a “special military operation”. Russia invoked self-defence before the UN. On 2 March, the General Assembly deplored “the aggression by the Russian Federation against Ukraine”, by 141 votes to 5, with 35 abstentions.",
          "srcs": [
            {
              "src": "Lettre de la Russie à l'ONU, S/2022/154 (en russe)",
              "src_en": "Russia's letter to the UN, S/2022/154 (in Russian)",
              "url": "https://digitallibrary.un.org/record/3959647/files/S_2022_154-RU.pdf",
              "rel": "off"
            },
            {
              "src": "ONU, résolution ES-11/1",
              "src_en": "UN, resolution ES-11/1 (in French)",
              "url": "https://digitallibrary.un.org/record/3965290/files/A_RES_ES-11_1-FR.pdf",
              "rel": "off"
            }
          ]
        },
        {
          "date": "2022-03-16",
          "h": "Le « génocide » invoqué par Moscou : pas de preuve à ce stade, selon la Cour",
          "h_en": "The “genocide” alleged by Moscow: no evidence at this stage, says the Court",
          "t": "La Cour internationale de Justice indique qu'à ce stade de la procédure, elle « ne dispose pas d'éléments de preuve étayant l'allégation » russe d'un génocide en Ukraine. Elle ordonne à la Russie de suspendre ses opérations militaires, par 13 voix contre 2.",
          "t_en": "The International Court of Justice states that, at this stage of the proceedings, it is “not in possession of evidence substantiating the allegation” by Russia of genocide in Ukraine. It orders Russia to suspend its military operations, by 13 votes to 2.",
          "srcs": [
            {
              "src": "CIJ, ordonnance du 16/03/2022, § 59 et 86",
              "src_en": "ICJ, order of 16/03/2022, paras 59 and 86",
              "url": "https://api.icj-cij.org/sites/default/files/case-related/182/182-20220316-ord-01-00-bi.pdf",
              "rel": "off"
            }
          ]
        }
      ],
      "exact": {
        "t": "La guerre n'a pas débuté en 2022. Dans le Donbass, l'ONU estime à 14 200 à 14 400 le nombre de tués entre avril 2014 et fin 2021, tous camps confondus, dont au moins 3 404 civils. En 2021, elle recense 25 civils tués.",
        "t_en": "The war did not begin in 2022. In the Donbas, the UN puts the number of people killed between April 2014 and the end of 2021 at 14,200 to 14,400 on all sides, including at least 3,404 civilians. In 2021, it recorded 25 civilians killed.",
        "srcs": [
          {
            "src": "ONU, bilan au 31/12/2021 (en anglais)",
            "src_en": "UN, toll as of 31/12/2021",
            "url": "https://ukraine.un.org/en/download/96187/168060",
            "rel": "off"
          }
        ]
      },
      "inconnu": [
        {
          "t": "Qui a rompu le cessez-le-feu juste avant l'invasion : l'OSCE compte 2 158 violations dans la région de Donetsk entre les soirs du 18 et du 20 février 2022, sans désigner de responsable.",
          "t_en": "Who broke the ceasefire just before the invasion: the OSCE recorded 2,158 violations in Donetsk region between the evenings of 18 and 20 February 2022, without naming who was responsible.",
          "srcs": [
            {
              "src": "OSCE, 21/02/2022 (en anglais)",
              "src_en": "OSCE, 21/02/2022",
              "url": "https://www.osce.org/files/2022-02-20-21%20Daily%20Report_ENG.pdf",
              "rel": "off"
            }
          ]
        },
        {
          "t": "Ce que dira la justice sur le crime d'agression : le tribunal spécial prévu pour en juger ne fonctionne pas encore.",
          "t_en": "What the courts will say on the crime of aggression: the special tribunal planned to try it is not operating yet.",
          "srcs": [
            {
              "src": "Conseil de l'Europe, 22/09/2026 (en anglais)",
              "src_en": "Council of Europe, 22/09/2026",
              "url": "https://www.coe.int/en/web/special-tribunal-ukraine/frequently-asked-questions",
              "rel": "off"
            }
          ]
        },
        {
          "t": "La décision finale de la CIJ sur l'allégation de génocide : l'affaire est en cours.",
          "t_en": "The ICJ's final decision on the genocide allegation: the case is pending.",
          "srcs": [
            {
              "src": "CIJ, affaire 182",
              "src_en": "ICJ, case 182",
              "url": "https://icj-cij.org/case/182",
              "rel": "off"
            }
          ]
        }
      ],
      "sections": [
        {
          "h": "Les précédents : Moldavie et Géorgie",
          "h_en": "The precedents: Moldova and Georgia",
          "items": [
            {
              "date_txt": "Moldavie, depuis 1992",
              "date_txt_en": "Moldova, since 1992",
              "h": "Transnistrie : des militaires russes aux côtés des séparatistes",
              "h_en": "Transnistria: Russian servicemen alongside the separatists",
              "t": "La Cour européenne des droits de l'homme retient que des militaires russes ont combattu aux côtés des séparatistes en 1991-1992. En 2004, elle juge la Transnistrie sous « l'autorité effective, ou tout au moins sous l'influence décisive » de la Russie. En 2018, l'Assemblée générale de l'ONU demande le retrait des forces étrangères de Moldavie, par 64 voix contre 15 et 83 abstentions.",
              "t_en": "The European Court of Human Rights found that Russian servicemen fought alongside the separatists in 1991-1992. In 2004, it held that Transnistria was under Russia's effective authority, or at the very least its decisive influence. In 2018, the UN General Assembly called for the withdrawal of foreign forces from Moldova, by 64 votes to 15, with 83 abstentions.",
              "srcs": [
                {
                  "src": "CEDH, affaire Ilaşcu, note de juillet 2004",
                  "src_en": "ECHR, Ilaşcu case, July 2004 note (in French)",
                  "url": "https://ks.echr.coe.int/documents/d/echr-ks/clin_july_2004_fre",
                  "rel": "off"
                },
                {
                  "src": "ONU, résolution 72/282 (en anglais)",
                  "src_en": "UN, resolution 72/282",
                  "url": "https://digitallibrary.un.org/record/1632767?ln=fr",
                  "rel": "off"
                }
              ]
            },
            {
              "date_txt": "Géorgie, août 2008",
              "date_txt_en": "Georgia, August 2008",
              "h": "Ossétie du Sud et Abkhazie : une guerre, puis la reconnaissance par Moscou",
              "h_en": "South Ossetia and Abkhazia: a war, then recognition by Moscow",
              "t": "Selon l'enquête commandée par l'UE, le bombardement géorgien de Tskhinvali, dans la nuit du 7 au 8 août, a ouvert la guerre et n'était pas justifié. La riposte russe est allée bien au-delà des limites de la défense. Le 26 août, Moscou reconnaît l'indépendance des deux territoires. La Cour européenne des droits de l'homme y constate le contrôle effectif de la Russie après le 12 août.",
              "t_en": "According to the EU-commissioned inquiry, the Georgian shelling of Tskhinvali on the night of 7 to 8 August opened the war and was not justified. Russia's response went far beyond the limits of defence. On 26 August, Moscow recognised the independence of both territories. The European Court of Human Rights found that Russia had effective control there after 12 August.",
              "srcs": [
                {
                  "src": "Swissinfo, sur le rapport d'enquête européen de 2009 (en anglais)",
                  "src_en": "Swissinfo, on the 2009 EU-commissioned report",
                  "url": "https://www.swissinfo.ch/eng/demographics/report-says-no-side-blameless-in-south-ossetia/4292",
                  "rel": "press"
                },
                {
                  "src": "Irish Times, sur le même rapport (en anglais)",
                  "src_en": "Irish Times, on the same report",
                  "url": "https://www.irishtimes.com/news/georgia-blamed-for-war-as-russia-s-reaction-criticised-1.748369",
                  "rel": "press"
                },
                {
                  "src": "Déclaration du président russe, 26/08/2008, document OSCE (en anglais)",
                  "src_en": "Statement by the Russian President, 26/08/2008, OSCE document",
                  "url": "https://cdn.osce.org/sites/default/files/f/documents/d/6/33163.pdf",
                  "rel": "off"
                },
                {
                  "src": "CEDH, Géorgie c. Russie (II), analyse de l'American Journal of International Law (en anglais)",
                  "src_en": "ECHR, Georgia v. Russia (II), analysis in the American Journal of International Law",
                  "url": "https://www.cambridge.org/core/product/2B9B61486C215969C7FD63CACCB72A31/core-reader",
                  "rel": "analyse"
                }
              ]
            },
            {
              "date_txt": "Comparaison",
              "date_txt_en": "Comparison",
              "h": "Des méthodes communes, mais pas trois guerres identiques",
              "h_en": "Shared methods, but not three identical wars",
              "t": "Points communs : un appui armé à des territoires séparatistes et une présence militaire russe durable. En Géorgie comme dans le Donbass, Moscou a aussi reconnu l'indépendance de ces territoires et invoqué un « génocide », accusation que l'enquête européenne a jugée infondée pour la Géorgie. Différence majeure : en Géorgie, l'attaque géorgienne a ouvert la guerre ouverte ; en Ukraine, c'est la Russie qui a lancé l'invasion.",
              "t_en": "In common: armed support for separatist territories and a lasting Russian military presence. In Georgia as in the Donbas, Moscow also recognised the independence of these territories and alleged “genocide”, a claim the European inquiry found unfounded in Georgia's case. A major difference: in Georgia, the Georgian attack opened the full-scale fighting; in Ukraine, it was Russia that launched the invasion.",
              "srcs": [
                {
                  "src": "Déclaration du président russe, 26/08/2008, document OSCE (en anglais)",
                  "src_en": "Statement by the Russian President, 26/08/2008, OSCE document",
                  "url": "https://cdn.osce.org/sites/default/files/f/documents/d/6/33163.pdf",
                  "rel": "off"
                },
                {
                  "src": "Lettre de la Russie à l'ONU, S/2022/154 (en russe)",
                  "src_en": "Russia's letter to the UN, S/2022/154 (in Russian)",
                  "url": "https://digitallibrary.un.org/record/3959647/files/S_2022_154-RU.pdf",
                  "rel": "off"
                },
                {
                  "src": "Swissinfo, sur le rapport d'enquête européen de 2009 (en anglais)",
                  "src_en": "Swissinfo, on the 2009 EU-commissioned report",
                  "url": "https://www.swissinfo.ch/eng/demographics/report-says-no-side-blameless-in-south-ossetia/4292",
                  "rel": "press"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "nord-stream",
      "verif": "2026-12-27",
      "dossier": "guerre-ukraine",
      "verdict": "nondemontre",
      "title": "C'est l'Ukraine qui a saboté les gazoducs Nord Stream",
      "title_en": "Ukraine sabotaged the Nord Stream pipelines",
      "text": "C'est la thèse du parquet allemand, qui accuse un ancien officier ukrainien et son groupe d'avoir agi sur ordre d'organes de l'État ukrainien. Mais une accusation n'est pas un jugement : le procès est en cours et Kyiv dément.",
      "text_en": "This is the case made by German prosecutors, who accuse a former Ukrainian officer and his group of acting by order of Ukrainian state agencies. But an accusation is not a verdict: the trial is under way and Kyiv denies involvement.",
      "cit": {
        "t": "Those who blew up Nord Stream are the ones who shut down Druzhba: the Ukrainians.",
        "lang": "en",
        "fr": "Ceux qui ont fait sauter Nord Stream sont ceux qui ont fermé Droujba : les Ukrainiens.",
        "who": "Viktor Orbán, alors Premier ministre hongrois, cité en anglais",
        "who_en": "Viktor Orbán, then Prime Minister of Hungary",
        "date": "2026-02-19",
        "src": "EUobserver, 20/02/2026 (en anglais)",
        "src_en": "EUobserver, 20/02/2026",
        "url": "https://euobserver.com/203950/orban-bashes-ukraine-on-nord-stream-as-trump-tells-hungarians-how-to-vote"
      },
      "plus": [
        {
          "b": "Kyiv dément.",
          "b_en": "Kyiv denies involvement.",
          "t": "En août 2026, Volodymyr Zelensky répète que l'Ukraine n'est à l'origine ni de l'exécution ni de la conception de l'opération.",
          "t_en": "In August 2026, Volodymyr Zelenskyy repeated that Ukraine was behind neither the execution nor the conception of the operation.",
          "srcs": [
            {
              "src": "The Guardian, repris par AOL, 24/08/2026 (en anglais)",
              "src_en": "The Guardian, via AOL, 24/08/2026",
              "url": "https://www.aol.co.uk/articles/ukraine-war-briefing-nord-stream-011308000.html",
              "rel": "press"
            }
          ]
        },
        {
          "b": "D'autres accusations.",
          "b_en": "Other accusations.",
          "t": "En septembre 2022, un conseiller de la présidence ukrainienne accuse la Russie. En février 2024, Vladimir Poutine met en cause la CIA, sans présenter de preuve. Le parquet allemand n'a retenu aucune de ces deux thèses dans son accusation.",
          "t_en": "In September 2022, an adviser to Ukraine's presidential office accused Russia. In February 2024, Vladimir Putin pointed to the CIA, without presenting evidence. German prosecutors' charges adopt neither theory.",
          "srcs": [
            {
              "src": "Ukraïnska Pravda (en anglais), 27/09/2022",
              "src_en": "Ukrainska Pravda, 27/09/2022",
              "url": "https://www.pravda.com.ua/eng/news/2022/09/27/7369307/",
              "rel": "press"
            },
            {
              "src": "TASS, 09/02/2024 (en anglais)",
              "src_en": "TASS, 09/02/2024",
              "url": "https://tass.com/politics/1744035/amp",
              "rel": "claim"
            },
            {
              "src": "Meduza, 09/02/2024 (en anglais)",
              "src_en": "Meduza, 09/02/2024",
              "url": "https://meduza.io/en/feature/2024/02/09/tucker-carlson-asks-putin-about-war-in-ukraine-nord-stream-attack-and-jailed-u-s-journalist-evan-gershkovich-in-two-hour-interview",
              "rel": "press"
            },
            {
              "src": "Parquet fédéral allemand, 02/07/2026 (en anglais)",
              "src_en": "German Federal Prosecutor, 02/07/2026",
              "url": "https://www.generalbundesanwalt.de/SharedDocs/Pressemitteilungen/EN/2026/Pressemitteilung-vom-02-07-2026-engl.html?nn=677796",
              "rel": "off"
            }
          ]
        }
      ],
      "facts": [
        {
          "date": "2022-09-26",
          "h": "Des explosions endommagent Nord Stream 1 et 2",
          "h_en": "Explosions damage Nord Stream 1 and 2",
          "t": "Les deux gazoducs, qui relient la Russie à l'Allemagne par la mer Baltique, sont gravement endommagés par des charges explosives.",
          "t_en": "The two gas pipelines, which link Russia to Germany under the Baltic Sea, are severely damaged by explosive devices.",
          "srcs": [
            {
              "src": "Parquet fédéral allemand, 02/07/2026 (en anglais)",
              "src_en": "German Federal Prosecutor, 02/07/2026",
              "url": "https://www.generalbundesanwalt.de/SharedDocs/Pressemitteilungen/EN/2026/Pressemitteilung-vom-02-07-2026-engl.html?nn=677796",
              "rel": "off"
            }
          ]
        },
        {
          "date": "2024-02-07",
          "h": "La Suède, puis le Danemark, classent leur enquête",
          "h_en": "Sweden, then Denmark, close their investigations",
          "t": "Le parquet suédois se déclare incompétent. Le 26 février, la police de Copenhague conclut à un sabotage délibéré, mais sans base suffisante pour des poursuites au Danemark. Leurs communiqués ne désignent aucun auteur.",
          "t_en": "The Swedish prosecutor concludes that Sweden lacks jurisdiction. On 26 February, Copenhagen police conclude that the sabotage was deliberate, but that there is no sufficient basis for a criminal case in Denmark. Their statements name no perpetrator.",
          "srcs": [
            {
              "src": "Parquet suédois, 07/02/2024 (en anglais)",
              "src_en": "Swedish Prosecution Authority, 07/02/2024",
              "url": "https://www.aklagare.se/en/media/press-releases/2024/february/the-prosecutor-closes-the-swedish-investigation-concerning-gross-sabotage-against-nord-stream/",
              "rel": "off"
            },
            {
              "src": "The Moscow Times, 26/02/2024 (en anglais)",
              "src_en": "The Moscow Times, 26/02/2024",
              "url": "https://www.themoscowtimes.com/2024/02/26/denmark-closes-nord-stream-sabotage-probe-a84245/pdf",
              "rel": "press"
            }
          ]
        },
        {
          "date": "2025-12-10",
          "h": "La Cour fédérale allemande : très probablement l'œuvre d'un État étranger",
          "h_en": "Germany's Federal Court of Justice: very probably the work of a foreign state",
          "t": "En maintenant un suspect ukrainien en détention, la Cour estime que le groupe a « très probablement » agi pour le compte d'un « État étranger » (traduit par Kriseis). Elle n'affirme pas que cet État est l'Ukraine : elle ne raisonne sur ce point que par hypothèse. Cette décision porte sur la détention, pas sur la culpabilité.",
          "t_en": "In keeping a Ukrainian suspect in custody, the Court finds that the group “very probably” acted on behalf of a “foreign state” (translated by Kriseis). It does not state that this state is Ukraine: it reasons on that point only as a hypothesis. This is a ruling on detention, not on guilt.",
          "srcs": [
            {
              "src": "Cour fédérale de justice, décision StB 60/25 (en allemand)",
              "src_en": "Federal Court of Justice, decision StB 60/25 (in German)",
              "url": "https://www.hrr-strafrecht.de/hrr/2/25/stb-60-25.pdf",
              "rel": "off"
            },
            {
              "src": "Traduction anglaise non officielle, Just Security",
              "src_en": "Unofficial English translation, Just Security",
              "url": "https://www.justsecurity.org/wp-content/uploads/2026/11/BGH-Translation-1.pdf",
              "rel": "analyse"
            }
          ]
        },
        {
          "date": "2026-06-30",
          "h": "Le parquet allemand inculpe un ancien officier ukrainien",
          "h_en": "German prosecutors indict a former Ukrainian officer",
          "t": "Selon l'acte d'accusation, Serhii K. dirigeait un groupe de plongeurs embarqué sur un voilier affrété à Rostock, « sur ordre d'organes de l'État ukrainien » (traduit par Kriseis). But allégué : priver la Russie de ses revenus gaziers.",
          "t_en": "According to the indictment, Serhii K. led a group of divers on a sailing yacht chartered in Rostock, “acting by order of Ukrainian state agencies”. The alleged aim: to deprive Russia of its gas revenue.",
          "srcs": [
            {
              "src": "Parquet fédéral allemand, 02/07/2026 (en anglais)",
              "src_en": "German Federal Prosecutor, 02/07/2026",
              "url": "https://www.generalbundesanwalt.de/SharedDocs/Pressemitteilungen/EN/2026/Pressemitteilung-vom-02-07-2026-engl.html?nn=677796",
              "rel": "off"
            }
          ]
        },
        {
          "date": "2026-10-14",
          "h": "Le procès s'ouvre à Hambourg",
          "h_en": "The trial opens in Hamburg",
          "t": "L'accusé nie toute faute. Après la 16e journée d'audience, le 21 décembre, le procès est suspendu pour les fêtes. Aucun jugement n'est rendu.",
          "t_en": "The defendant denies any wrongdoing. After the 16th day of hearings, on 21 December, the trial paused for the holidays. No judgment has been handed down.",
          "srcs": [
            {
              "src": "Courthouse News, 14/10/2026 (en anglais)",
              "src_en": "Courthouse News, 14/10/2026",
              "url": "https://www.courthousenews.com/nord-stream-sabotage-trial-opens-against-ex-ukrainian-officer",
              "rel": "press"
            },
            {
              "src": "LTO, 21/12/2026 (en allemand)",
              "src_en": "LTO, 21/12/2026 (in German)",
              "url": "https://lto.de/recht/hintergruende/h/nord-stream-prozess-tag-16-richterin-glaubt-ukrainischem-zeugen-nicht-weihnachtsgeschenk?r=rss",
              "rel": "press"
            }
          ]
        }
      ],
      "exact": {
        "t": "Le sabotage est établi, et l'enquête allemande vise des Ukrainiens. Le communiqué du parquet ne met en cause ni la Russie ni les États-Unis. Selon Courthouse News, des responsables occidentaux avaient d'abord accusé la Russie, avant de prendre leurs distances avec cette thèse.",
        "t_en": "The sabotage is established, and the German investigation targets Ukrainians. The prosecutors' release accuses neither Russia nor the United States. According to Courthouse News, Western officials had first accused Russia, then backed away.",
        "srcs": [
          {
            "src": "Parquet fédéral allemand, 02/07/2026 (en anglais)",
            "src_en": "German Federal Prosecutor, 02/07/2026",
            "url": "https://www.generalbundesanwalt.de/SharedDocs/Pressemitteilungen/EN/2026/Pressemitteilung-vom-02-07-2026-engl.html?nn=677796",
            "rel": "off"
          },
          {
            "src": "Courthouse News, 14/10/2026 (en anglais)",
            "src_en": "Courthouse News, 14/10/2026",
            "url": "https://www.courthousenews.com/nord-stream-sabotage-trial-opens-against-ex-ukrainian-officer",
            "rel": "press"
          }
        ]
      },
      "inconnu": [
        {
          "t": "Si l'accusé est coupable : il est présumé innocent jusqu'au jugement.",
          "t_en": "Whether the defendant is guilty: he is presumed innocent until judgment.",
          "srcs": [
            {
              "src": "Courthouse News, 14/10/2026 (en anglais)",
              "src_en": "Courthouse News, 14/10/2026",
              "url": "https://www.courthousenews.com/nord-stream-sabotage-trial-opens-against-ex-ukrainian-officer",
              "rel": "press"
            }
          ]
        },
        {
          "t": "Si l'État ukrainien a donné l'ordre : le parquet l'affirme, Kyiv le nie, aucun tribunal ne l'a établi.",
          "t_en": "Whether the Ukrainian state gave the order: prosecutors say so, Kyiv denies it, and no court has established it.",
          "srcs": [
            {
              "src": "Parquet fédéral allemand, 02/07/2026 (en anglais)",
              "src_en": "German Federal Prosecutor, 02/07/2026",
              "url": "https://www.generalbundesanwalt.de/SharedDocs/Pressemitteilungen/EN/2026/Pressemitteilung-vom-02-07-2026-engl.html?nn=677796",
              "rel": "off"
            },
            {
              "src": "The Guardian, repris par AOL, 24/08/2026 (en anglais)",
              "src_en": "The Guardian, via AOL, 24/08/2026",
              "url": "https://www.aol.co.uk/articles/ukraine-war-briefing-nord-stream-011308000.html",
              "rel": "press"
            }
          ]
        },
        {
          "t": "Qui aurait donné cet ordre : le communiqué du parquet parle d'« organes de l'État » sans les nommer.",
          "t_en": "Who allegedly gave that order: the prosecutors' release refers to “state agencies” without naming them.",
          "srcs": [
            {
              "src": "Parquet fédéral allemand, 02/07/2026 (en anglais)",
              "src_en": "German Federal Prosecutor, 02/07/2026",
              "url": "https://www.generalbundesanwalt.de/SharedDocs/Pressemitteilungen/EN/2026/Pressemitteilung-vom-02-07-2026-engl.html?nn=677796",
              "rel": "off"
            }
          ]
        }
      ]
    },
    {
      "id": "promesse-otan",
      "verif": "2026-12-27",
      "dossier": "guerre-ukraine",
      "verdict": "trompeur",
      "title": "L'OTAN avait promis de ne pas s'élargir à l'Est",
      "title_en": "NATO had promised not to expand eastward",
      "text": "Des assurances orales ont bien été données en 1990, pendant les négociations sur l'Allemagne. Mais le traité signé cette année-là ne contient aucun engagement à ne pas élargir l'Alliance.",
      "text_en": "Oral assurances were indeed given in 1990, during the negotiations on Germany. But the treaty signed that year contains no commitment not to enlarge the Alliance.",
      "cit": {
        "t": "Данные нам обещания по нерасширению НАТО игнорируются",
        "lang": "ru",
        "fr": "Les promesses qui nous ont été faites de ne pas élargir l'OTAN sont ignorées",
        "en": "The promises made to us not to expand NATO are being ignored",
        "who": "Vladimir Poutine, président de la Russie",
        "who_en": "Vladimir Putin, President of Russia",
        "date": "2025-12-19",
        "src": "Meduza (en russe)",
        "src_en": "Meduza (in Russian)",
        "url": "https://meduza.io/feature/2025/12/19/chtoby-ne-bylo-voyny-k-nam-nado-otnositsya-s-uvazheniem-inoagentov-nikto-ne-sazhaet-internet-otklyuchayut-iz-za-dronov"
      },
      "facts": [
        {
          "date": "1990-02-09",
          "h": "Une assurance orale américaine, à propos de l'Allemagne",
          "h_en": "An oral US assurance, about Germany",
          "t": "Devant Mikhaïl Gorbatchev, le secrétaire d'État américain James Baker évoque une OTAN qui ne s'étendrait pas « d'un pouce vers l'est » si les États-Unis restaient présents dans une Allemagne membre de l'Alliance.",
          "t_en": "Speaking to Mikhail Gorbachev, US Secretary of State James Baker described a NATO that would not extend “one inch to the east” if the United States kept a presence in a Germany that was part of the Alliance.",
          "srcs": [
            {
              "src": "Compte rendu américain, National Security Archive (en anglais)",
              "src_en": "US memorandum, National Security Archive",
              "url": "https://nsarchive.gwu.edu/media/16116/ocr",
              "rel": "off"
            }
          ]
        },
        {
          "date": "1990-09-12",
          "h": "Le traité sur l'Allemagne ne dit rien de l'élargissement",
          "h_en": "The treaty on Germany says nothing about enlargement",
          "t": "Il interdit les forces étrangères et les armes nucléaires sur le territoire de l'ex-Allemagne de l'Est. Il ne mentionne ni l'OTAN ni son élargissement.",
          "t_en": "It bars foreign forces and nuclear weapons from the territory of the former East Germany. It mentions neither NATO nor its enlargement.",
          "srcs": [
            {
              "src": "Traité « 2+4 », article 5 (en anglais)",
              "src_en": "“Two Plus Four” Treaty, article 5",
              "url": "https://treaties.fcdo.gov.uk/data/Library2/pdf/1991-TS0088.pdf",
              "rel": "off"
            }
          ]
        },
        {
          "date": "1997-05-27",
          "h": "La Russie signe un texte sur le libre choix des États",
          "h_en": "Russia signs a text on states' freedom of choice",
          "t": "L'Acte fondateur OTAN-Russie reconnaît aux États le droit de « choisir les moyens d'assurer leur sécurité ». Il évoque de « nouveaux membres » de l'Alliance.",
          "t_en": "The NATO-Russia Founding Act recognises the right of states to choose how to ensure their own security. It refers to new members of the Alliance.",
          "srcs": [
            {
              "src": "OTAN, Acte fondateur",
              "src_en": "NATO, Founding Act (in French)",
              "url": "https://www.nato.int/cps/fr/natolive/official_texts_25470.htm",
              "rel": "off"
            }
          ]
        },
        {
          "date": "2014-10-16",
          "h": "Gorbatchev : le sujet n'a pas été discuté",
          "h_en": "Gorbachev: the subject was not discussed",
          "t": "L'ancien dirigeant soviétique affirme que l'élargissement de l'OTAN n'a « pas du tout » été discuté à l'époque. Il y voit pourtant une violation de l'esprit des assurances reçues en 1990.",
          "t_en": "The former Soviet leader said NATO enlargement was “not discussed at all” at the time. He nonetheless saw it as a violation of the spirit of the assurances received in 1990.",
          "srcs": [
            {
              "src": "Russia Beyond (en anglais)",
              "src_en": "Russia Beyond",
              "url": "https://www.rbth.com/international/2014/10/16/mikhail_gorbachev_i_am_against_all_walls_40673.html",
              "rel": "press"
            }
          ]
        }
      ],
      "exact": {
        "t": "Des responsables occidentaux ont tenu des propos rassurants en 1990. Le ministre ouest-allemand Hans-Dietrich Genscher a dit à son homologue soviétique que l'OTAN ne s'élargirait pas à l'Est.",
        "t_en": "Western officials did make reassuring statements in 1990. West German Foreign Minister Hans-Dietrich Genscher told his Soviet counterpart that NATO would not expand to the East.",
        "srcs": [
          {
            "src": "Bruno Tertrais, Vie publique",
            "src_en": "Bruno Tertrais, Vie publique (in French)",
            "url": "https://www.vie-publique.fr/parole-dexpert/284591-la-russie-face-lelargissement-de-lotan-par-bruno-tertrais",
            "rel": "analyse"
          }
        ]
      },
      "inconnu": [
        {
          "t": "La portée exacte des propos de 1990 : des chercheurs y voient un engagement, d'autres une remarque limitée à l'Allemagne de l'Est.",
          "t_en": "The exact scope of the 1990 statements: some scholars see a pledge, others a remark limited to East Germany.",
          "srcs": [
            {
              "src": "Steven Pifer, Just Security, 07/01/2026 (en anglais)",
              "src_en": "Steven Pifer, Just Security, 07/01/2026",
              "url": "https://www.justsecurity.org/128151/nato-promise-enlarge-putin/",
              "rel": "analyse"
            }
          ]
        }
      ],
      "sections": [
        {
          "h": "Le contexte : l'OTAN et ses membres",
          "h_en": "The context: NATO and its members",
          "items": [
            {
              "date_txt": "Depuis 1949",
              "date_txt_en": "Since 1949",
              "h": "Une alliance défensive",
              "h_en": "A defensive alliance",
              "t": "Une attaque contre un membre est considérée comme une attaque contre tous : c'est l'article 5. Il n'a été invoqué qu'une fois, après les attentats du 11 septembre 2001. En 2022, au sommet de Madrid, les Alliés écrivent que l'OTAN « est une alliance défensive et ne représente une menace pour aucun pays ».",
              "t_en": "An attack on one member is considered an attack on all: this is Article 5. It has been invoked only once, after the attacks of 11 September 2001. In 2022, at the Madrid summit, the Allies stated that NATO is a defensive alliance and poses no threat to any country.",
              "srcs": [
                {
                  "src": "OTAN, présentation",
                  "src_en": "NATO, overview (in French)",
                  "url": "https://www.nato.int/nato-welcome/index_fr.html",
                  "rel": "off"
                },
                {
                  "src": "OTAN, déclaration de Madrid, 29/06/2022",
                  "src_en": "NATO, Madrid Summit Declaration, 29/06/2022 (in French)",
                  "url": "https://www.nato.int/cps/fr/natohq/official_texts_196951.htm",
                  "rel": "off"
                }
              ]
            },
            {
              "date_txt": "7 novembre 2019",
              "date_txt_en": "7 November 2019",
              "h": "« Mort cérébrale » : la formule d'Emmanuel Macron",
              "h_en": "“Brain death”: Emmanuel Macron's phrase",
              "t": "« Ce qu'on est en train de vivre, c'est pour moi la mort cérébrale de l'OTAN », dit-il à The Economist. Il vise le manque de coordination politique entre Alliés, après l'offensive turque en Syrie, et non les moyens militaires. Le 31 mai 2023, il juge que Vladimir Poutine a réveillé l'Alliance « avec le pire des électrochocs ».",
              "t_en": "“What we are currently experiencing is, to me, the brain death of NATO” (translated by Kriseis), he told The Economist. He meant the lack of political coordination among Allies, after the Turkish offensive in Syria, not military capabilities. On 31 May 2023, he said Vladimir Putin had woken the Alliance with the worst of electroshocks.",
              "srcs": [
                {
                  "src": "The Economist, transcription française",
                  "src_en": "The Economist, transcript in French",
                  "url": "https://www.bruxelles2.eu/wp-content/uploads/itw-macron-transcript-@economist191106fr.pdf",
                  "rel": "press"
                },
                {
                  "src": "Élysée, discours de Bratislava",
                  "src_en": "Élysée, Bratislava speech (in French)",
                  "url": "https://www.elysee.fr/emmanuel-macron/2023/06/01/sommet-globsec-a-bratislava",
                  "rel": "off"
                }
              ]
            },
            {
              "date_txt": "Aujourd'hui",
              "date_txt_en": "Today",
              "h": "Des États sans arme nucléaire accueillent des troupes américaines",
              "h_en": "States without nuclear weapons host US troops",
              "t": "L'Allemagne (environ 37 500 militaires) et l'Italie (environ 12 900) en accueillent le plus dans ce cas en Europe, fin septembre 2026. Certains États le demandent : la Pologne a proposé en 2026 d'accueillir une base américaine permanente. La Finlande a conclu un accord de défense avec Washington pour renforcer sa sécurité.",
              "t_en": "Germany (about 37,500 personnel) and Italy (about 12,900) host the most among such states in Europe, as of the end of September 2026. Some states ask for it: in 2026, Poland offered to host a permanent US base. Finland concluded a defence agreement with Washington to strengthen its security.",
              "srcs": [
                {
                  "src": "Modern Diplomacy, avec Reuters, 09/12/2026 (en anglais)",
                  "src_en": "Modern Diplomacy, with Reuters, 09/12/2026",
                  "url": "https://moderndiplomacy.eu/2026/12/09/us-military-presence-in-europe-where-american-troops-are-based/",
                  "rel": "press"
                },
                {
                  "src": "Ministère polonais de la Défense, 18/06/2026 (en anglais)",
                  "src_en": "Polish Ministry of National Defence, 18/06/2026",
                  "url": "https://www.gov.pl/web/national-defence/deputy-prime-minister-w-kosiniak-kamysz-the-united-states-have-responded-positively-to-the-proposition-of-establishing-a-permanent-military-base-in-poland",
                  "rel": "off"
                },
                {
                  "src": "Gouvernement finlandais, 30/05/2024 (en anglais)",
                  "src_en": "Finnish Government, 30/05/2024",
                  "url": "https://valtioneuvosto.fi/en/-/government-proposal-on-defence-cooperation-agreement-between-finland-and-the-united-states-submitted-to-parliament",
                  "rel": "off"
                }
              ]
            },
            {
              "date_txt": "À noter",
              "date_txt_en": "Note",
              "h": "L'OTAN a aussi agi hors de l'article 5",
              "h_en": "NATO has also acted outside Article 5",
              "t": "En 1999, elle a mené 78 jours de frappes aériennes contre la Yougoslavie pendant la crise du Kosovo, sans qu'un de ses membres ait été attaqué.",
              "t_en": "In 1999, it carried out 78 days of air strikes on Yugoslavia during the Kosovo crisis, although no member had been attacked.",
              "srcs": [
                {
                  "src": "OTAN, campagne aérienne au Kosovo",
                  "src_en": "NATO, Kosovo air campaign (in French)",
                  "url": "https://www.nato.int/fr/what-we-do/operations-and-missions/kosovo-air-campaign-march-june-1999?selectedLocale=en",
                  "rel": "off"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "aide-ukraine-france",
      "verif": "2026-12-27",
      "dossier": "ukraine-financement",
      "verdict": "non",
      "question": true,
      "title": "L'aide à l'Ukraine ruine la France ?",
      "title_en": "Is aid to Ukraine ruining France?",
      "text": "L'aide a un coût réel, mais trop faible pour expliquer l'état des finances publiques. Même l'estimation la plus large, environ 6 milliards d'euros par an, équivaut à 0,35 % des dépenses publiques.",
      "text_en": "The aid has a real cost, but one too small to explain the state of public finances. Even the broadest estimate, about 6 billion euros a year, equals 0.35% of public spending.",
      "cit": {
        "t": "Nous n'avons plus les moyens financiers d'apporter une aide qui nous a coûté jusqu'à présent six milliards d'euros par an",
        "lang": "fr",
        "en": "We no longer have the financial means to provide aid that has so far cost us six billion euros a year",
        "who": "Marine Le Pen, candidate à la présidentielle, sur CNews",
        "who_en": "Marine Le Pen, presidential candidate, on CNews",
        "date": "2026-10-15",
        "src": "L'Express, repris par Orange, 16/10/2026",
        "src_en": "L'Express, via Orange, 16/10/2026 (in French)",
        "url": "https://actu.orange.fr/politique/je-n-ai-rien-contre-lui-je-viendrais-avec-plaisir-en-ukraine-marine-le-pen-qui-veut-stopper-l-aide-a-kiev-repond-a-volodymyr-zelensky-l-express-via-6medias-CNT000002sUUG6.html"
      },
      "plus": [
        {
          "b": "Son argument.",
          "b_en": "Her argument.",
          "t": "Elle met en avant l'état des finances publiques. Elle a aussi déclaré à la télévision flamande VRT : « la France est au bord du défaut ».",
          "t_en": "She points to the state of public finances. She also told the Flemish broadcaster VRT that France was on the verge of default.",
          "srcs": [
            {
              "src": "Belga, repris par Paris Match Belgique, 15/10/2026",
              "src_en": "Belga, via Paris Match Belgique, 15/10/2026 (in French)",
              "url": "https://www.parismatch.be/actualites/monde/2026/10/15/presidentielle-francaise-si-elle-arrive-a-lelysee-marine-le-pen-promet-de-couper-laide-a-lukraine-je-ne-prends-personne-en-traitre-EKOIX7JLGZBBTPVJXNLDVDTVXY/",
              "rel": "press"
            }
          ]
        },
        {
          "b": "Ce qu'elle propose.",
          "b_en": "What she proposes.",
          "t": "Arrêter l'aide financière, mais poursuivre l'aide militaire, éventuellement en matériel.",
          "t_en": "Ending financial aid, but continuing military aid, possibly including equipment.",
          "srcs": [
            {
              "src": "AFP, repris par Boursorama, 16/10/2026",
              "src_en": "AFP, via Boursorama, 16/10/2026 (in French)",
              "url": "https://www.boursorama.com/actualite-economique/actualites/suspension-de-l-aide-a-l-ukraine-le-pen-joue-l-apaisement-ses-lieutenants-montent-au-front-880ec05f04cc722af57919e38b6e5a04",
              "rel": "press"
            }
          ]
        }
      ],
      "facts": [
        {
          "date": "2021-12-31",
          "h": "Avant l'invasion, la dette dépasse déjà 2 800 milliards",
          "h_en": "Before the invasion, debt already exceeds 2,800 billion",
          "t": "La dette publique atteint 2 813,1 milliards d'euros, soit 112,9 % du PIB, deux mois avant le début de l'invasion russe.",
          "t_en": "Public debt stands at 2,813.1 billion euros, or 112.9% of GDP, two months before the start of the Russian invasion.",
          "srcs": [
            {
              "src": "Insee, dette publique fin 2021",
              "src_en": "Insee, public debt at end of 2021 (in French)",
              "url": "https://www.insee.fr/fr/statistiques/6324852",
              "rel": "off"
            }
          ]
        },
        {
          "date": "2025-12-31",
          "h": "Quatre ans plus tard, 647 milliards de dette en plus",
          "h_en": "Four years later, 647 billion more in debt",
          "t": "La dette atteint 3 460,5 milliards d'euros, soit 115,6 % du PIB. En 2025, les dépenses publiques s'élèvent à 1 714,1 milliards, le déficit à 152,5 milliards et les intérêts de la dette à 64,7 milliards.",
          "t_en": "Debt reaches 3,460.5 billion euros, or 115.6% of GDP. In 2025, public spending totals 1,714.1 billion, the deficit 152.5 billion and debt interest 64.7 billion.",
          "srcs": [
            {
              "src": "Insee, comptes publics 2025",
              "src_en": "Insee, 2025 public accounts (in French)",
              "url": "https://www.insee.fr/fr/statistiques/fichier/version-html/8956575/IR78-APU-ann%C3%A9e2025.pdf",
              "rel": "off"
            }
          ]
        },
        {
          "date": "2026-08-31",
          "h": "Entre 7,9 et 27,2 milliards d'aide depuis 2022",
          "h_en": "Between 7.9 and 27.2 billion in aid since 2022",
          "t": "L'Institut de Kiel compte 7,9 milliards d'euros d'aide française directe : 6,2 militaires, 0,9 humanitaire et 0,8 financière. Le total atteint 27,2 milliards avec la part de la France dans l'aide européenne, prêts comptés en entier.",
          "t_en": "The Kiel Institute counts 7.9 billion euros of direct French aid: 6.2 military, 0.9 humanitarian and 0.8 financial. The total reaches 27.2 billion with France's share of European aid, counting loans in full.",
          "srcs": [
            {
              "src": "Chiffres publics, d'après l'Institut de Kiel (données à fin août 2026)",
              "src_en": "Chiffres publics, based on the Kiel Institute (data to end of August 2026, in French)",
              "url": "https://chiffrespublics.fr/debats/aide-a-l-ukraine/",
              "rel": "analyse"
            },
            {
              "src": "BFMTV, repris par Yahoo, 16/10/2026",
              "src_en": "BFMTV, via Yahoo, 16/10/2026 (in French)",
              "url": "https://fr.news.yahoo.com/viendrais-plaisir-marine-pen-dit-054543123.html",
              "rel": "press"
            }
          ]
        }
      ],
      "sections": [
        {
          "h": "Les ordres de grandeur",
          "h_en": "Orders of magnitude",
          "items": [
            {
              "date_txt": "Calcul de Kriseis",
              "date_txt_en": "Kriseis calculation",
              "h": "Les « 6 milliards par an »",
              "h_en": "The “6 billion a year”",
              "t": "27,2 milliards sur quatre ans et demi donnent bien environ 6 milliards par an. Mais ce chiffre mêle dons, matériel militaire et prêts européens : ce n'est pas une dépense annuelle du budget français. L'aide financière directe, elle, totalise 0,8 milliard sur toute la période.",
              "t_en": "27.2 billion over four and a half years does come to about 6 billion a year. But this figure mixes grants, military equipment and European loans: it is not an annual expense in the French budget. Direct financial aid totals 0.8 billion over the whole period.",
              "srcs": [
                {
                  "src": "Chiffres publics, d'après l'Institut de Kiel (données à fin août 2026)",
                  "src_en": "Chiffres publics, based on the Kiel Institute (data to end of August 2026, in French)",
                  "url": "https://chiffrespublics.fr/debats/aide-a-l-ukraine/",
                  "rel": "analyse"
                },
                {
                  "src": "BFMTV, repris par Yahoo, 16/10/2026",
                  "src_en": "BFMTV, via Yahoo, 16/10/2026 (in French)",
                  "url": "https://fr.news.yahoo.com/viendrais-plaisir-marine-pen-dit-054543123.html",
                  "rel": "press"
                }
              ]
            },
            {
              "date_txt": "Calcul de Kriseis",
              "date_txt_en": "Kriseis calculation",
              "h": "Comparés au budget et à la dette",
              "h_en": "Compared with the budget and the debt",
              "t": "6 milliards équivalent à 0,35 % des dépenses publiques de 2025 et à environ 4 % du déficit. Même si les 27,2 milliards avaient été entièrement empruntés, ils ne représenteraient qu'environ 4 % de la hausse de la dette depuis fin 2021.",
              "t_en": "6 billion equals 0.35% of 2025 public spending and about 4% of the deficit. Even if the full 27.2 billion had been borrowed, it would account for only about 4% of the rise in debt since the end of 2021.",
              "srcs": [
                {
                  "src": "Insee, comptes publics 2025",
                  "src_en": "Insee, 2025 public accounts (in French)",
                  "url": "https://www.insee.fr/fr/statistiques/fichier/version-html/8956575/IR78-APU-ann%C3%A9e2025.pdf",
                  "rel": "off"
                },
                {
                  "src": "Insee, dette publique fin 2021",
                  "src_en": "Insee, public debt at end of 2021 (in French)",
                  "url": "https://www.insee.fr/fr/statistiques/6324852",
                  "rel": "off"
                },
                {
                  "src": "Chiffres publics, d'après l'Institut de Kiel (données à fin août 2026)",
                  "src_en": "Chiffres publics, based on the Kiel Institute (data to end of August 2026, in French)",
                  "url": "https://chiffrespublics.fr/debats/aide-a-l-ukraine/",
                  "rel": "analyse"
                }
              ]
            }
          ]
        }
      ],
      "exact": {
        "t": "L'aide coûte de l'argent public. En 2025, le soutien à l'Ukraine a entraîné 588 millions d'euros de surcoûts pour la Défense, et le Sénat relève qu'il n'est toujours pas budgété. La Facilité européenne pour l'Ukraine coûtera 2,9 milliards à la France sur 2024-2027.",
        "t_en": "The aid costs public money. In 2025, support for Ukraine led to 588 million euros in extra costs for Defence, and the Senate notes that it is still not budgeted for. The EU's Ukraine Facility will cost France 2.9 billion over 2024-2027.",
        "srcs": [
          {
            "src": "Sénat, rapport sur l'exécution du budget 2025, Défense",
            "src_en": "French Senate, report on 2025 budget execution, Defence (in French)",
            "url": "https://www.senat.fr/rap/l25-736-29/l25-736-291.pdf",
            "rel": "off"
          },
          {
            "src": "Sénat, rapport sur l'exécution du budget 2025, Affaires européennes",
            "src_en": "French Senate, report on 2025 budget execution, European affairs (in French)",
            "url": "https://www.senat.fr/rap/l25-736-233/l25-736-2331.pdf",
            "rel": "off"
          }
        ]
      },
      "inconnu": [
        {
          "t": "Le coût final des prêts européens : si l'Ukraine ne remboursait pas 33 milliards de prêts, la Cour des comptes estime le coût pour la France à 5,6 milliards, étalés sur plusieurs années.",
          "t_en": "The final cost of European loans: if Ukraine failed to repay 33 billion in loans, France's Court of Auditors puts the cost to France at 5.6 billion, spread over several years.",
          "srcs": [
            {
              "src": "Sénat, rapport sur l'exécution du budget 2025, Affaires européennes",
              "src_en": "French Senate, report on 2025 budget execution, European affairs (in French)",
              "url": "https://www.senat.fr/rap/l25-736-233/l25-736-2331.pdf",
              "rel": "off"
            }
          ]
        },
        {
          "t": "Le coût pour la France du nouveau prêt européen de 90 milliards : le rapport du Sénat ne le chiffre pas.",
          "t_en": "The cost to France of the new 90-billion EU loan: the Senate report gives no figure.",
          "srcs": [
            {
              "src": "Sénat, rapport sur l'exécution du budget 2025, Affaires européennes",
              "src_en": "French Senate, report on 2025 budget execution, European affairs (in French)",
              "url": "https://www.senat.fr/rap/l25-736-233/l25-736-2331.pdf",
              "rel": "off"
            }
          ]
        }
      ]
    },
    {
      "id": "reforme-ue-unanimite",
      "verif": "2026-12-28",
      "dossier": "elargissement",
      "verdict": "trompeur",
      "title": "L'Union européenne ne peut pas être réformée car il faut l'unanimité",
      "title_en": "The European Union cannot be reformed because unanimity is required",
      "text": "L'unanimité est bien exigée pour modifier les traités, ce qui rend toute grande réforme difficile. Mais elle ne l'a pas rendue impossible : cinq traités ont réformé l'Union entre 1987 et 2009. Et beaucoup de changements ne passent pas par les traités.",
      "text_en": "Unanimity is indeed required to amend the treaties, which makes any major reform difficult. But it has not made it impossible: five treaties reformed the Union between 1987 and 2009. And many changes do not require amending the treaties.",
      "cit": {
        "t": "on ne peut pas changer l'Europe puisqu'il faut l'unanimité des États membres",
        "lang": "fr",
        "en": "we cannot change Europe, since the unanimity of the member states is required",
        "who": "François Asselineau, président de l'UPR, sur Sud Radio",
        "who_en": "François Asselineau, president of the UPR party, on Sud Radio",
        "date": "2018-10-26",
        "src": "Public Sénat, 26/10/2018",
        "src_en": "Public Sénat, 26/10/2018 (in French)",
        "url": "https://www.publicsenat.fr/actualites/politique/francois-asselineau-prendra-la-tete-d-une-liste-aux-europeennes-pour-le-frexit"
      },
      "plus": [
        {
          "b": "Un argument pour le « Frexit ».",
          "b_en": "An argument for “Frexit”.",
          "t": "L'UPR s'appuie sur l'article 48 du traité sur l'Union européenne pour juger qu'une réorientation profonde « n'arrivera jamais ».",
          "t_en": "The UPR relies on Article 48 of the Treaty on European Union to argue that a profound change of direction will never happen.",
          "srcs": [
            {
              "src": "Europe 1, 26/10/2018",
              "src_en": "Europe 1, 26/10/2018 (in French)",
              "url": "https://www.europe1.fr/politique/francois-asselineau-prendra-la-tete-dune-liste-aux-europeennes-en-faveur-du-frexit-3787721",
              "rel": "press"
            },
            {
              "src": "Dossier de presse de l'UPR, 31/10/2019",
              "src_en": "UPR press kit, 31/10/2019 (in French)",
              "url": "https://upr.fr/post-img/uploads/2019/11/Dossier-de-presse-UPR-31-oct-2019-VF.pdf",
              "rel": "claim"
            }
          ]
        }
      ],
      "facts": [
        {
          "date": "1987-07-01",
          "h": "L'Acte unique ouvre une série de cinq réformes",
          "h_en": "The Single European Act opens a series of five reforms",
          "t": "Suivent les traités de Maastricht (1993), d'Amsterdam (1999), de Nice (2003) et de Lisbonne (2009). Tous ont dû être ratifiés par chaque État membre.",
          "t_en": "It is followed by the treaties of Maastricht (1993), Amsterdam (1999), Nice (2003) and Lisbon (2009). Each had to be ratified by every member state.",
          "srcs": [
            {
              "src": "Union européenne, les traités fondateurs",
              "src_en": "European Union, founding agreements (in French)",
              "url": "https://european-union.europa.eu/principles-countries-history/principles-and-values/founding-agreements_fr",
              "rel": "off"
            },
            {
              "src": "Article 48 du traité sur l'Union européenne (en anglais)",
              "src_en": "Article 48 of the Treaty on European Union",
              "url": "https://legislation.gov.uk/eut/teu/article/48/data.pdf",
              "rel": "off"
            }
          ]
        },
        {
          "date": "2005-05-29",
          "h": "La Constitution européenne échoue",
          "h_en": "The European Constitution fails",
          "t": "La France, puis les Pays-Bas, rejettent le projet par référendum. Il est abandonné, mais le traité de Lisbonne en reprend une partie. Ce traité entre en vigueur le 1er décembre 2009.",
          "t_en": "France, then the Netherlands, reject the draft by referendum. It is abandoned, but the Lisbon Treaty takes up part of it. That treaty enters into force on 1 December 2009.",
          "srcs": [
            {
              "src": "Vie publique, le traité de Lisbonne",
              "src_en": "Vie publique, the Lisbon Treaty (in French)",
              "url": "https://www.vie-publique.fr/node/20315",
              "rel": "off"
            }
          ]
        },
        {
          "date": "2013-05-01",
          "h": "Une révision ciblée des traités entre en vigueur",
          "h_en": "A targeted treaty revision enters into force",
          "t": "Les 27 États ont tous approuvé l'ajout qui autorise un mécanisme de stabilité pour la zone euro.",
          "t_en": "All 27 states approved the addition allowing a stability mechanism for the euro area.",
          "srcs": [
            {
              "src": "Journal officiel espagnol, 16/05/2013 (en espagnol)",
              "src_en": "Spanish official gazette, 16/05/2013 (in Spanish)",
              "url": "https://boe.es/boe/dias/2013/05/16/pdfs/BOE-A-2013-5126.pdf",
              "rel": "off"
            }
          ]
        },
        {
          "date": "2026-04-23",
          "h": "24 États avancent sans les trois autres",
          "h_en": "24 states move ahead without the other three",
          "t": "Le prêt de 90 milliards d'euros à l'Ukraine est finalisé en coopération renforcée. La Hongrie, la Slovaquie et la Tchéquie n'y participent pas.",
          "t_en": "The 90-billion-euro loan to Ukraine is finalised through enhanced cooperation. Hungary, Slovakia and Czechia do not take part.",
          "srcs": [
            {
              "src": "Conseil de l'UE, coopération renforcée",
              "src_en": "Council of the EU, enhanced cooperation (in French)",
              "url": "https://www.consilium.europa.eu/fr/policies/enhanced-cooperation/",
              "rel": "off"
            },
            {
              "src": "SEAE, 23/04/2026 (en anglais)",
              "src_en": "EEAS, 23/04/2026",
              "url": "https://www.eeas.europa.eu/delegations/ukraine/council-finalises-%E2%82%AC90-billion-support-loan-ukraine_en",
              "rel": "off"
            }
          ]
        },
        {
          "date": "2026-10-06",
          "h": "La Commission propose de réduire l'usage de l'unanimité",
          "h_en": "The Commission proposes less use of unanimity",
          "t": "Elle veut d'abord utiliser pleinement les traités actuels, et soutient leur modification « là où c'est nécessaire » (traduit par Kriseis). Le 16 octobre, les dirigeants demandent au Conseil d'analyser ces propositions, sans rien trancher sur l'unanimité.",
          "t_en": "It wants to make full use of the current treaties first, and supports changing them “where needed”. On 16 October, leaders ask the Council to analyse these proposals, without settling anything on unanimity.",
          "srcs": [
            {
              "src": "Commission européenne, COM(2026) 705, 06/10/2026 (en anglais)",
              "src_en": "European Commission, COM(2026) 705, 06/10/2026",
              "url": "https://commission.europa.eu/document/download/19022e79-d2b4-4d13-bdc6-0185da92856a_en?filename=COM-2026-705_en.pdf",
              "rel": "off"
            },
            {
              "src": "Conclusions du Conseil européen, 16/10/2026 (en anglais)",
              "src_en": "European Council conclusions, 16/10/2026",
              "url": "https://data.consilium.europa.eu/doc/document/ST-14-2026-INIT/en/pdf",
              "rel": "off"
            }
          ]
        }
      ],
      "sections": [
        {
          "h": "Changer sans modifier les traités",
          "h_en": "Changing without amending the treaties",
          "items": [
            {
              "date_txt": "Au quotidien",
              "date_txt_en": "Day to day",
              "h": "La majorité qualifiée est la règle générale",
              "h_en": "Qualified majority is the general rule",
              "t": "Environ 80 % des lois européennes sont adoptées ainsi : il faut 55 % des États, soit 15 sur 27, représentant 65 % de la population.",
              "t_en": "About 80% of EU laws are adopted this way: it takes 55% of member states, or 15 out of 27, representing 65% of the population.",
              "srcs": [
                {
                  "src": "Conseil de l'UE, majorité qualifiée (en anglais)",
                  "src_en": "Council of the EU, qualified majority",
                  "url": "https://www.consilium.europa.eu/en/council-eu/voting-system/qualified-majority/",
                  "rel": "off"
                }
              ]
            },
            {
              "date_txt": "À quelques-uns",
              "date_txt_en": "In smaller groups",
              "h": "Neuf États suffisent pour une coopération renforcée",
              "h_en": "Nine states are enough for enhanced cooperation",
              "t": "Le Parquet européen et le brevet unitaire sont nés ainsi. Le Conseil l'autorise à la majorité qualifiée, sauf en politique étrangère, où il faut l'unanimité.",
              "t_en": "The European Public Prosecutor's Office and the unitary patent were created this way. The Council authorises it by qualified majority, except in foreign policy, where unanimity is required.",
              "srcs": [
                {
                  "src": "Conseil de l'UE, coopération renforcée",
                  "src_en": "Council of the EU, enhanced cooperation (in French)",
                  "url": "https://www.consilium.europa.eu/fr/policies/enhanced-cooperation/",
                  "rel": "off"
                }
              ]
            },
            {
              "date_txt": "Les « passerelles »",
              "date_txt_en": "“Passerelle” clauses",
              "h": "Passer de l'unanimité à la majorité",
              "h_en": "Moving from unanimity to majority voting",
              "t": "Les traités le permettent dans certains domaines, sans révision. Mais il faut l'accord unanime des dirigeants, et un seul parlement national peut bloquer la clause générale. Aucune passerelle n'a été utilisée depuis 2009, selon Euronews.",
              "t_en": "The treaties allow this in some areas, without revision. But leaders must agree unanimously, and a single national parliament can block the general clause. No passerelle clause has been used since 2009, according to Euronews.",
              "srcs": [
                {
                  "src": "Article 48 du traité sur l'Union européenne (en anglais)",
                  "src_en": "Article 48 of the Treaty on European Union",
                  "url": "https://legislation.gov.uk/eut/teu/article/48/data.pdf",
                  "rel": "off"
                },
                {
                  "src": "Euronews, 02/04/2026 (en anglais)",
                  "src_en": "Euronews, 02/04/2026",
                  "url": "https://www.euronews.com/2026/04/02/passerelles-article-7-coffee-breaks-how-the-eu-works-around-the-veto",
                  "rel": "press"
                }
              ]
            }
          ]
        }
      ],
      "exact": {
        "t": "Les traités ne changent qu'avec l'accord de tous les États, puis la ratification de chacun. L'unanimité reste aussi la règle pour la politique étrangère, l'élargissement, le budget à long terme et une partie de la fiscalité. Un seul État peut donc bloquer.",
        "t_en": "The treaties change only with the agreement of all states, then ratification by each one. Unanimity also remains the rule for foreign policy, enlargement, the long-term budget and part of taxation. A single state can therefore block.",
        "srcs": [
          {
            "src": "Article 48 du traité sur l'Union européenne (en anglais)",
            "src_en": "Article 48 of the Treaty on European Union",
            "url": "https://legislation.gov.uk/eut/teu/article/48/data.pdf",
            "rel": "off"
          },
          {
            "src": "Vie publique, révision des traités",
            "src_en": "Vie publique, treaty revision (in French)",
            "url": "https://www.vie-publique.fr/fiches/20317-quelle-est-la-procedure-de-revision-du-traite-de-lisbonne",
            "rel": "off"
          },
          {
            "src": "Conseil de l'UE, système de vote (en anglais)",
            "src_en": "Council of the EU, voting system",
            "url": "https://www.consilium.europa.eu/en/council-eu/voting-system/",
            "rel": "off"
          }
        ]
      },
      "inconnu": [
        {
          "t": "Si les propositions d'octobre 2026 aboutiront : des diplomates cités anonymement par Euronews jugent leur adoption peu probable.",
          "t_en": "Whether the October 2026 proposals will succeed: diplomats quoted anonymously by Euronews consider their adoption unlikely.",
          "srcs": [
            {
              "src": "Euronews, 06/10/2026 (en anglais)",
              "src_en": "Euronews, 06/10/2026",
              "url": "https://www.euronews.com/2026/10/06/eu-commission-throws-down-the-gauntlet-to-member-states-on-reforming-the-bloc",
              "rel": "press"
            }
          ]
        },
        {
          "t": "Si un nouveau traité est possible à 27 : aucun calendrier de révision ne figure dans les conclusions d'octobre 2026.",
          "t_en": "Whether a new treaty is possible with 27 members: the October 2026 conclusions contain no timetable for a revision.",
          "srcs": [
            {
              "src": "Conclusions du Conseil européen, 16/10/2026 (en anglais)",
              "src_en": "European Council conclusions, 16/10/2026",
              "url": "https://data.consilium.europa.eu/doc/document/ST-14-2026-INIT/en/pdf",
              "rel": "off"
            }
          ]
        }
      ]
    }
  ],
  "doctrine": [
    {
      "date": "2026-12-01",
      "date_txt": "Kiel Policy Brief n° 221, décembre 2026",
      "date_txt_en": "Kiel Policy Brief No. 221, December 2026",
      "rel": "analyse",
      "author": "Kiel Institute (Moritz Schularick)",
      "author_en": "Kiel Institute (Moritz Schularick)",
      "title": "Europe's Defence in 2050",
      "title_en": "Europe's Defence in 2050",
      "keys": [
        "Avec près de 500 milliards d'euros en 2025, l'Europe est le deuxième budget de défense mondial, devant la Chine et derrière les États-Unis ; mais les États de l'UE n'ont consacré que 25 % de leurs dépenses de défense aux équipements et 3 à 4 % à la recherche et au développement.",
        "Dix lacunes capacitaires à combler sans les États-Unis, dont le commandement résilient, les drones produits en masse, la frappe dans la profondeur, la défense sol-air et antimissile, et les satellites ; coût estimé : 150 à 200 Md€ d'ici 2030 et environ 500 Md€ sur dix ans.",
        "Thèse centrale : la défense européenne de 2050 demande plus de haute technologie, plus d'échelle industrielle et plus d'intégration européenne ; l'argent ne suffit pas.",
        "Proposition : échanger des ressources budgétaires allemandes contre une intégration de la défense européenne, via des obligations européennes de défense à responsabilité solidaire ; il reproche à SAFE, comme à NextGenerationEU, de lever des fonds en commun pour les verser aux budgets nationaux, ce qui entretient la fragmentation."
      ],
      "keys_en": [
        "With close to €500 billion in 2025, Europe is the world's second-largest defence spender, ahead of China and behind the United States; but EU member states allocated only 25% of defence spending to equipment and 3-4% to research and development.",
        "Ten capability gaps to close without the United States, including resilient command and control, mass-produced drones, deep strike, air and missile defence, and satellites; estimated cost: €150-200 billion by 2030 and around €500 billion over ten years.",
        "Central thesis: Europe's defence in 2050 requires more high technology, greater industrial scale and European integration; money alone is not enough.",
        "Proposal: exchange German fiscal resources for European defence integration, through European defence bonds with joint and several liability; he criticises SAFE, like NextGenerationEU, for raising money in common and channelling it into national budgets, which perpetuates fragmentation."
      ],
      "url": "https://www.kielinstitut.de/fileadmin/Dateiverwaltung/IfW-Publications/fis-import/5710a6a8-af1e-4eb6-b801-15267682595a-KPB-221_EN.pdf",
      "dossiers": [
        "safe"
      ]
    },
    {
      "date": "2026-12-14",
      "date_txt": "Politique étrangère n° 4/2026",
      "date_txt_en": "Politique étrangère No. 4/2026",
      "rel": "analyse",
      "author": "Ifri (Guillaume Garnier)",
      "author_en": "Ifri (Guillaume Garnier)",
      "title": "L'OTAN dans cinq ans : une réflexion prospective",
      "title_en": "NATO in five years' time: a forward-looking reflection",
      "keys": [
        "Quatre seuils de désengagement américain, du retrait partiel au retrait total de l'Alliance ; scénario jugé le plus probable : un retrait modéré et ordonné, sous le point bas de 65 000 hommes de 2013-2014 (80 000 à 90 000 aujourd'hui).",
        "Fenêtre de vulnérabilité de 4 à 5 ans pour les Européens ; combler les capacités critiques (renseignement, transport stratégique, frappe dans la profondeur, défense sol-air) demanderait plutôt dix ans. Les Américains ne semblent pas prêts à lâcher le poste de SACEUR.",
        "Une sortie du commandement militaire intégré réduirait l'interopérabilité et l'influence de la France ; l'argument de 1966 est jugé anachronique.",
        "Atouts de la France : dissuasion indépendante, profondeur stratégique ultramarine, niches (espace, très haute altitude, grands fonds) et rôle de « corps de réserve stratégique » de l'OTAN."
      ],
      "keys_en": [
        "Four thresholds of US disengagement, from partial to full withdrawal from the Alliance; the most likely scenario is a moderate, orderly drawdown below the 2013-2014 low of 65,000 troops (80,000 to 90,000 today).",
        "A 4-to-5-year window of vulnerability for Europeans; closing the critical-enabler gaps (intelligence, strategic transport, deep strike, surface-to-air defence) would take closer to ten years. The Americans do not appear ready to give up the SACEUR post.",
        "Leaving the integrated military command would reduce France's interoperability and influence; the 1966 argument is judged anachronistic.",
        "French assets: independent nuclear deterrent, overseas strategic depth, niche capabilities (space, very high altitude, deep sea) and a role as NATO's \"strategic reserve corps\"."
      ],
      "url": "https://politique-etrangere.com/wp-content/uploads/2026/12/PE4-2026_Garnier.pdf",
      "dossiers": [
        "dissuasion",
        "groenland",
        "hybride"
      ]
    },
    {
      "date": "2026-12-02",
      "rel": "analyse",
      "author": "IISS (Ruben Stewart)",
      "author_en": "IISS (Ruben Stewart)",
      "title": "Testing Preparedness and Forward Defence in Europe: a 2029 Scenario",
      "title_en": "Testing Preparedness and Forward Defence in Europe: a 2029 Scenario",
      "keys": [
        "Exercice sur table d'une journée (septembre 2026) : 72 heures d'attaque russe contre l'Estonie en juillet 2029, un an après un cessez-le-feu en Ukraine. Hypothèse clé : l'Estonie dispose d'environ six mois d'alerte pour se préparer.",
        "Résultat : la Russie franchit la Narva et occupe environ 135 km², sans prendre de grande ville ni percer vers Tallinn. Les pertes sont lourdes des deux côtés : la 4e brigade britannique tombe à environ 40 % de son efficacité au combat.",
        "Dilemme de l'OTAN : défendre « chaque mètre » étire une ligne mince, et les réserves ne bougent qu'une fois l'effort principal russe identifié, donc après la prise d'une tête de pont, sous la menace des drones et des frappes.",
        "Limites reconnues par l'auteur : un seul scénario, trois jours, aucun test d'une alerte plus courte ; les résultats sont des jugements d'experts, pas des prévisions."
      ],
      "keys_en": [
        "One-day table-top exercise (September 2026): 72 hours of a Russian attack on Estonia in July 2029, a year after a ceasefire in Ukraine. Key assumption: Estonia has around six months of warning to prepare.",
        "Outcome: Russia crosses the Narva River and occupies approximately 135 km², without taking any major town or breaking through towards Tallinn. Losses are heavy on both sides: the 4th UK Brigade falls to approximately 40% of its combat effectiveness.",
        "NATO's dilemma: defending \"every metre\" stretches a thin line, and reserves can only move once the Russian main effort is clear, so after a foothold has been gained, and under the threat of drones and strikes.",
        "Limits acknowledged by the author: a single scenario, three days, no test of a shorter warning period; the results are expert judgements, not forecasts."
      ],
      "url": "https://www.iiss.org/globalassets/media-library---content--migration/files/research-papers/2026/12/testing-preparedness-and-forward-defence-in-europe-a-2029-scenario/iiss_testing-preparedness-and-forward-defence-in-europe-a-2029-scenario_02122026.pdf",
      "dossiers": []
    },
    {
      "date": "2026-12-02",
      "rel": "off",
      "author": "Sénat, commission des affaires étrangères et de la défense",
      "author_en": "French Senate, Foreign Affairs and Defence Committee",
      "title": "Rapport d'information n° 218 : défense opérationnelle du territoire et résilience de la Nation",
      "title_en": "Information report No. 218: operational territorial defence and national resilience",
      "keys": [
        "Constat d'impréparation de la population face aux menaces hybrides et à un conflit de haute intensité en Europe ; critique d'une « culture du secret ».",
        "46 recommandations, dont la publication de la Stratégie nationale de résilience et la diffusion massive du guide « Tous responsables ».",
        "Adopté à l'unanimité par la commission (rapporteurs Hugues Saury et Marie-Arlette Carlotti)."
      ],
      "keys_en": [
        "Finds the population unprepared for hybrid threats and high-intensity conflict in Europe; criticises a \"culture of secrecy\".",
        "46 recommendations, including publishing the National Resilience Strategy and distributing the \"Tous responsables\" guide on a large scale.",
        "Adopted unanimously by the committee (rapporteurs Hugues Saury and Marie-Arlette Carlotti)."
      ],
      "url": "https://www.senat.fr/notice-rapport/2026/r26-218-notice.html",
      "dossiers": [
        "resilience"
      ]
    },
    {
      "date": "2026-04-24",
      "date_txt": "European View, 2026 (annoncé par OPEWI le 24/04/2026)",
      "date_txt_en": "European View, 2026 (announced by OPEWI on 24/04/2026)",
      "rel": "analyse",
      "author": "Juha Vauhkonen, contre-amiral finlandais à la retraite, conseil consultatif d'OPEWI (revue du Martens Centre, think tank du PPE)",
      "author_en": "Juha Vauhkonen, retired Finnish rear admiral, OPEWI Advisory Council (journal of the Martens Centre, the EPP's think tank)",
      "title": "Russia and China: Reflections and security challenges for the Arctic region",
      "title_en": "Russia and China: Reflections and security challenges for the Arctic region",
      "keys": [
        "Selon l'auteur, la Russie est la principale menace à court terme pour l'Arctique européen, tandis que le rôle de la Chine y grandit ; l'article estime que la Russie pourra reconstituer ses forces 5 à 10 ans après la fin de la guerre en Ukraine.",
        "Prévision de l'auteur : la fonte du passage du Nord-Est amènera « bientôt » la marine chinoise à patrouiller dans les eaux européennes, peut-être avec la marine russe.",
        "Propositions : une stratégie arctique commune aux pays nordiques et baltes, un filtrage renforcé des investissements et des contrôles de sécurité dans la coopération scientifique.",
        "Limites relevées par Kriseis : un essai fondé surtout sur des sources secondaires, sans méthode exposée ; la prévision sur la marine chinoise n'a ni date précise ni source citée."
      ],
      "keys_en": [
        "According to the author, Russia is the main short-term threat to the European Arctic, while China's role there is growing; the article estimates that Russia will be able to rebuild its forces within 5 to 10 years of the end of the war in Ukraine.",
        "The author's forecast: the melting of the Northeast Passage will \"soon\" lead to the Chinese navy patrolling European waters, perhaps together with the Russian navy.",
        "Proposals: a common Arctic strategy for the Nordic and Baltic countries, stronger investment screening and security clearances in research cooperation.",
        "Limits noted by Kriseis: an essay based mostly on secondary sources, with no stated method; the forecast about the Chinese navy has neither a precise date nor a cited source."
      ],
      "url": "https://www.martenscentre.eu/wp-content/uploads/2026/03/10.pdf",
      "dossiers": [
        "groenland",
        "hybride"
      ]
    },
    {
      "date": "2025-07-14",
      "rel": "off",
      "author": "SGDSN (France)",
      "author_en": "SGDSN (France)",
      "title": "Revue nationale stratégique 2025",
      "title_en": "National Strategic Review 2025",
      "keys": [
        "Scénario central : la France et les Européens doivent être capables de mieux se défendre et de dissuader la Russie de mener une nouvelle agression sur le continent.",
        "Onze objectifs, dont une dissuasion nucléaire robuste et crédible et une « France unie et résiliente ».",
        "Hausse des budgets pour accélérer le réarmement et préparer une Nation résiliente, à l'horizon 2030."
      ],
      "keys_en": [
        "Central scenario: France and Europeans must be able to defend themselves better and deter Russia from a new aggression on the continent.",
        "Eleven objectives, including a robust and credible nuclear deterrent and a \"united and resilient France\".",
        "Higher budgets to speed up rearmament and prepare a resilient nation, by 2030."
      ],
      "url": "https://www.vie-publique.fr/rapport/299946-revue-nationale-strategique-2025",
      "dossiers": [
        "dissuasion",
        "resilience"
      ]
    },
    {
      "date": "2025-06-02",
      "rel": "off",
      "author": "Ministère de la Défense britannique",
      "author_en": "UK Ministry of Defence",
      "title": "Strategic Defence Review 2025 – Making Britain Safer: secure at home, strong abroad",
      "title_en": "Strategic Defence Review 2025 – Making Britain Safer: secure at home, strong abroad",
      "keys": [
        "Revue « de fond en comble » de la défense britannique, conduite par un comité indépendant.",
        "62 recommandations, toutes acceptées par le gouvernement.",
        "Priorité à l'OTAN et approche mobilisant l'ensemble de la société."
      ],
      "keys_en": [
        "A \"root-and-branch\" review of UK defence, led by an independent team of reviewers.",
        "62 recommendations, all accepted by the government.",
        "NATO-first policy and a whole-of-society approach."
      ],
      "url": "https://www.gov.uk/government/publications/the-strategic-defence-review-2025-making-britain-safer-secure-at-home-strong-abroad",
      "dossiers": [
        "resilience"
      ]
    },
    {
      "date": "2025-03-19",
      "rel": "off",
      "author": "Commission européenne et Haute représentante",
      "author_en": "European Commission and High Representative",
      "title": "Livre blanc sur la défense européenne – Préparation à l'horizon 2030",
      "title_en": "White Paper for European Defence – Readiness 2030",
      "keys": [
        "Objectif : une défense européenne pleinement prête d'ici 2030.",
        "Sept domaines capacitaires prioritaires retenus par le Conseil européen du 6 mars 2025, dont la défense aérienne et antimissile, l'artillerie et les munitions.",
        "Préparation aux scénarios les plus extrêmes : mobilité militaire, stocks, frontière terrestre avec la Russie et la Biélorussie. Accompagne le plan ReArm Europe, dont l'instrument SAFE."
      ],
      "keys_en": [
        "Goal: a fully ready European defence by 2030.",
        "Seven priority capability areas set by the European Council of 6 March 2025, including air and missile defence, artillery and ammunition.",
        "Readiness for worst-case scenarios: military mobility, stockpiling, the land border with Russia and Belarus. Accompanies the ReArm Europe plan, including the SAFE instrument."
      ],
      "url": "https://defence-industry-space.ec.europa.eu/eu-defence-industry/white-paper-european-defence-readiness-2030_en",
      "dossiers": [
        "safe"
      ]
    },
    {
      "date": "2022-06-29",
      "rel": "off",
      "author": "OTAN",
      "author_en": "NATO",
      "title": "Concept stratégique de l'OTAN 2022",
      "title_en": "NATO 2022 Strategic Concept",
      "keys": [
        "Document directeur de l'Alliance pour la décennie, adopté au sommet de Madrid.",
        "Désigne la Russie comme la menace la plus importante et la plus directe pour la sécurité des Alliés ; aborde la Chine pour la première fois.",
        "Réaffirme la défense collective selon une approche à 360 degrés et le caractère nucléaire de l'Alliance."
      ],
      "keys_en": [
        "The Alliance's guiding document for the decade, adopted at the Madrid Summit.",
        "Names Russia as the most significant and direct threat to Allied security; addresses China for the first time.",
        "Reaffirms collective defence based on a 360-degree approach and NATO as a nuclear alliance."
      ],
      "url": "https://www.nato.int/cps/en/natohq/topics_210907.htm",
      "dossiers": [
        "dissuasion"
      ]
    },
    {
      "date": "2026-11-26",
      "rel": "analyse",
      "author": "IISS",
      "author_en": "IISS",
      "title": "Russia's Unconventional War on Europe: Sabotage, Deterrence and Future Scenarios",
      "title_en": "Russia's Unconventional War on Europe: Sabotage, Deterrence and Future Scenarios",
      "keys": [
        "La campagne hybride russe contre l'Europe s'intensifie : sabotages, cyberattaques, menaces informationnelles.",
        "Les sanctions diplomatiques et les attributions publiques n'ont pas eu d'effet dissuasif sur cette « guerre par procuration ».",
        "Selon l'analyse, cette campagne n'a pas atteint son but : réduire le soutien européen à l'Ukraine."
      ],
      "keys_en": [
        "Russia's hybrid campaign against Europe is escalating: sabotage, cyberattacks, information threats.",
        "Diplomatic penalties and public attribution have had no deterrent effect on this \"war by proxy\".",
        "According to the analysis, the campaign has failed in its aim of reducing European support for Ukraine."
      ],
      "url": "https://www.iiss.org/globalassets/media-library---content--migration/files/research-papers/2026/11/russian-sabotage-2.0/iiss_russias-unconventional-war-on-europe-sabotage-deterrence-and-future-scenarios_26112026_.pdf",
      "dossiers": [
        "hybride"
      ]
    }
  ]
};
