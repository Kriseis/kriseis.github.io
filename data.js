// Données du site Kriseis. Ce fichier est le seul à mettre à jour pour faire vivre le site.
// zones : codes pays ISO 3166 numériques (carte) ; places : lieux ponctuels.
// map : réglages de la carte thématique (légende, statuts datés des pays, repères, encadrés datés). Styles : fillGreen, fillRed, fillBlue, fillOchre, hatchRed, hatchGreen, outlineGreen, outlineOchre, outlineRed ; légende "eu" et "star" en plus.
// rel : "off" = source officielle ; "press" = média ; "analyse" = centre de recherche ; "claim" = allégation non confirmée.
// Bilingue : chaque texte français a son équivalent anglais dans un champ suffixé _en (title_en, change_en, watch_en, text_en, name_en, t_en) ; dans la légende : [style, "texte FR", "texte EN"]. Toute nouvelle entrée doit fournir les deux langues ; à défaut, le site affiche le français.
window.KRISEIS = {
  "updated": "2026-12-10",
  "dossiers": [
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
      "updated": "2026-12-03",
      "change": "Le prêt européen de 90 milliards d'euros couvre 2026 et 2027. Le projet de « prêt de réparations » adossé aux avoirs russes immobilisés reste à l'étude.",
      "watch": [
        "Suite donnée au mandat de travail sur un prêt de réparations",
        "Prochain Conseil européen (date à confirmer)"
      ],
      "events": [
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
        }
      ],
      "title_en": "Ukraine funding and frozen Russian assets",
      "change_en": "The €90 billion EU loan covers 2026 and 2027. The planned \"reparations loan\" backed by immobilised Russian assets is still under study.",
      "watch_en": [
        "Follow-up to the working mandate on a reparations loan",
        "Next European Council (date to be confirmed)"
      ]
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
              330,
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
      "updated": "2026-12-03",
      "change": "La Hongrie a levé en octobre son veto sur la progression des négociations. L'UE évoque une conclusion possible des négociations avec la Moldavie dès 2028.",
      "watch": [
        "Ouverture et clôture des clusters de négociation",
        "Découplage éventuel des candidatures moldave et ukrainienne",
        "Référendum hongrois promis sur l'adhésion de l'Ukraine en fin de négociation"
      ],
      "events": [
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
      "change_en": "In October, Hungary lifted its veto on progress in the negotiations. The EU mentions a possible conclusion of negotiations with Moldova as early as 2028.",
      "watch_en": [
        "Opening and closing of negotiating clusters",
        "Possible decoupling of the Moldovan and Ukrainian applications",
        "Hungarian referendum promised on Ukraine's accession at the end of negotiations"
      ]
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
      "updated": "2026-12-03",
      "change": "La quasi-totalité des plans nationaux a été validée début 2026 ; les premiers versements étaient annoncés pour le printemps 2026.",
      "watch": [
        "Validation des plans nationaux restants",
        "Fin des versements prévue au 31 décembre 2030"
      ],
      "events": [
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
        }
      ],
      "title_en": "European rearmament: the SAFE instrument",
      "change_en": "Almost all national plans were approved in early 2026; the first disbursements were announced for spring 2026.",
      "watch_en": [
        "Approval of the remaining national plans",
        "Disbursements scheduled to end on 31 December 2030"
      ]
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
      "updated": "2026-12-03",
      "change": "L'UE alterne désormais grands paquets de sanctions et désignations adoptées « en continu ».",
      "watch": [
        "Prochain paquet de sanctions (22e)",
        "1er janvier 2027 : l'interdiction de services aux méthaniers s'étend aux navires de pays tiers"
      ],
      "events": [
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
        }
      ],
      "title_en": "EU sanctions against Russia",
      "change_en": "The EU now alternates between large sanctions packages and listings adopted \"on a rolling basis\".",
      "watch_en": [
        "Next sanctions package (22nd)",
        "1 January 2027: the ban on services to LNG carriers extends to third-country vessels"
      ]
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
                "t": "Gaz russe par gazoduc sous contrat à long terme.",
                "t_en": "Russian pipeline gas under long-term contracts."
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
      "updated": "2026-12-03",
      "change": "Les interdictions sur les contrats à court terme s'appliquent depuis 2026. Les contrats à long terme suivent en 2027.",
      "watch": [
        "1er janvier 2027 : interdiction du GNL russe sous contrat à long terme",
        "30 septembre 2027 : interdiction du gaz russe par gazoduc sous contrat à long terme",
        "Proposition législative sur le pétrole russe (calendrier à vérifier)"
      ],
      "events": [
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
      "change_en": "Bans on short-term contracts have applied since 2026. Long-term contracts follow in 2027.",
      "watch_en": [
        "1 January 2027: ban on Russian LNG under long-term contracts",
        "30 September 2027: ban on Russian pipeline gas under long-term contracts",
        "Legislative proposal on Russian oil (timetable to be checked)"
      ]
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
              15,
              445,
              210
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
              90,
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
        "246"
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
      "updated": "2026-12-03",
      "change": "La « dissuasion avancée » s'étend : groupes de pilotage bilatéraux avec plusieurs partenaires, adhésions de la Norvège et de la Finlande.",
      "watch": [
        "Nouvelles adhésions et nouveaux groupes de pilotage bilatéraux",
        "Exercices conjoints avec les forces stratégiques françaises"
      ],
      "events": [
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
          "text_en": "Île Longue speech: the President of the Republic presents \"forward deterrence\" with a European dimension. Franco-German declaration creating a nuclear steering group."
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
      "change_en": "\"Forward deterrence\" is expanding: bilateral steering groups with several partners, and Norway and Finland joining.",
      "watch_en": [
        "New members and new bilateral steering groups",
        "Joint exercises with French strategic forces"
      ]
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
      "updated": "2026-12-10",
      "change": "Un rapport du Sénat juge le dispositif français de résilience trop secret et trop centralisé, et formule 46 recommandations, dont la publication de la Stratégie nationale de résilience.",
      "watch": [
        "Réponse du Gouvernement aux 46 recommandations du Sénat",
        "Publication éventuelle de la Stratégie nationale de résilience, aujourd'hui classifiée",
        "Futur Plan de défense et de sécurité nationale (PDSN)"
      ],
      "events": [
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
      "change_en": "A French Senate report finds France's resilience system too secretive and too centralised, and makes 46 recommendations, including publishing the National Resilience Strategy.",
      "watch_en": [
        "Government response to the Senate's 46 recommendations",
        "Possible publication of the National Resilience Strategy, currently classified",
        "Future National Defence and Security Plan (PDSN)"
      ]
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
      "updated": "2026-12-10",
      "change": "L'accord est en phase de mise en œuvre. Le Premier ministre groenlandais dit ignorer l'ampleur et les intentions américaines pour les deux nouvelles bases prévues, à Narsarsuaq et Mestersvig.",
      "watch": [
        "Précisions américaines sur les bases de Narsarsuaq et Mestersvig",
        "Entrée en vigueur de l'accord (notification diplomatique du Danemark aux États-Unis)",
        "Suites des réunions trilatérales de mise en œuvre"
      ],
      "events": [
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
          "text": "Le Parlement danois ratifie l'accord à l'unanimité (109 voix pour, aucune contre). L'accord entre en vigueur après notification diplomatique du Danemark aux États-Unis.",
          "src": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/11/19/denmark-parliament-approves-security-deal-with-greenland-and-us",
          "rel": "press",
          "text_en": "The Danish Parliament ratifies the agreement unanimously (109 votes in favour, none against). It enters into force once Denmark notifies the United States through a diplomatic note."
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
      "change_en": "The agreement is being implemented. Greenland's Prime Minister says he does not know the scale or US intentions for the two planned new bases, at Narsarsuaq and Mestersvig.",
      "watch_en": [
        "US details on the Narsarsuaq and Mestersvig bases",
        "Entry into force (Denmark's diplomatic notification to the United States)",
        "Follow-up to the trilateral implementation meetings"
      ]
    }
  ]
};
