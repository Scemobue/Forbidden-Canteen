// Catalogo ufficiale armature di Monster Hunter Wilds allineato a https://mhwilds.kiranico.com/it/data/armor-series
// Totale: 105 set completi (177 serie Basso/Alto/α/β/γ).
import type { ArmorSet, ArmorVariant, RankCode } from "../types";
import { ELEMENT_ICON_MAP } from "./wildsWeaponsAndElements";

export interface RankMetaInfo {
  code: RankCode;
  label: string;
  shortLabel: string;
  subtitle: string;
  bannerImg: string;
  starsLabel: string;
  description: string;
  highlights: string[];
}

export const RANK_META: Record<RankCode, RankMetaInfo> = {
  L: {
    code: "L",
    label: "Basso Grado",
    shortLabel: "Basso",
    subtitle: "Missioni unità Avis",
    bannerImg: "/assets/aistudio/wilds_low_rank_a6632325.jpeg",
    starsLabel: "1★ – 4★",
    description:
      "Equipaggiamento iniziale e intermedio forgiato durante la campagna della Commissione nelle Piane Ventose, Foresta Scarlatta, Bacino Petrolifero, Picchi Gelidi e Rovine di Wyveria.",
    highlights: [
      "Introduce i primi Set Bonus dei Guardiani e dei predatori Alfa regionali",
      "Perfetto per padroneggiare Scontri di Forza, Fendenti Offset e Colpi Focus",
      "Richiede materiali base e certificati iniziali (Rarità 1–4)",
    ],
  },
  H: {
    code: "H",
    label: "Alto Grado",
    shortLabel: "Alto",
    subtitle: "Nuove missioni Gilda",
    bannerImg: "/assets/aistudio/MHWilds-Gogmazios_Key_Art_001_bf5437aa.webp",
    starsLabel: "5★ – 8★",
    description:
      "Armature definitive di Monster Hunter Wilds nelle versioni Alfa (α), Beta (β) e Arcitemprate Gamma (γ), fino alle minacce endgame ed eventi delle Terre Proibite.",
    highlights: [
      "Sblocca le potenti combinazioni α/β/γ con Set Bonus a 2 e 4 pezzi",
      "Include le armature di Numinoso (Zoh Shia), Arkveld, Gore Magala, Dahaad, Arcitemprati γ e Title Updates",
      "Richiede gemme rare, certificati γ, monete Arena e parti Temprate (Rarità 5–8)",
    ],
  },
};

export interface StarTier {
  id: string;
  label: string;
  rank: RankCode;
  description: string;
}

export const STAR_TIERS: StarTier[] = [
  { id: "1★", label: "1★ Rarità 1", rank: "L", description: "Equipaggiamento iniziale & primi mostri Piane Ventose" },
  { id: "2★", label: "2★ Rarità 2", rank: "L", description: "Foresta Scarlatta & Bacino Petrolifero" },
  { id: "3★", label: "3★ Rarità 3", rank: "L", description: "Predatori Alfa regionali & Picchi Gelidi" },
  { id: "4★", label: "4★ Rarità 4", rank: "L", description: "Rovine di Wyveria & apice Basso Grado" },
  { id: "5★", label: "5★ Rarità 5", rank: "H", description: "Primi incarichi Alto Grado, Arena & Festival (α / β)" },
  { id: "6★", label: "6★ Rarità 6", rank: "H", description: "Predatori e mostri classici potenziati (α / β)" },
  { id: "7★", label: "7★ Rarità 7", rank: "H", description: "Predatori Alfa, Guardiani & Gore Magala (α / β)" },
  { id: "8★", label: "8★ Rarità 8", rank: "H", description: "Arkveld, Numinoso, Arcitemprati γ, Gogmazios & Omega" },
];

export function getArmorTierBadge(armor: ArmorSet, rank: RankCode): string {
  const rarity = armor.skillsByRank[rank]?.rarity;
  if (rarity) return `${rarity}★`;
  return rank === "L" ? "2★" : "6★";
}

export function getArmorAvailableVariants(armor: ArmorSet, rank: RankCode): ArmorVariant[] {
  const listed = armor.skillsByRank[rank]?.availableVariants;
  if (listed && listed.length > 0) return listed;
  return ["α"];
}

export const WILDS_ARMORS: ArmorSet[] = [
  {
    "id": 1,
    "name": "Speranza",
    "emoji": "🧭",
    "ranks": [
      "L",
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Equipaggiamento Commissione (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 2,
      "H": 26
    },
    "resistances": {
      "fire": 1,
      "water": 0,
      "thunder": 1,
      "ice": 0,
      "dragon": 0
    },
    "recommendedWeapons": {
      "classes": [
        "Spada e Scudo",
        "Spada Lunga",
        "Balestra Leggera"
      ],
      "element": "Attacco Fisico",
      "elementIcon": ELEMENT_ICON_MAP["Attacco Fisico"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "summaryNote": "Set iniziale della spedizione nelle Piane Ventose.",
        "rarity": 1,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Maschera speranza",
          "Busto": "Cotta speranza",
          "Braccia": "Parabraccia speranza",
          "Vita": "Spira speranza",
          "Gambe": "Schinieri speranza"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Resistenza stordimento",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza stordimento",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Angelo custode",
            "level": 1
          }
        ]
      },
      "H": {
        "summaryNote": "Versione potenziata Alto Grado per versatilità e sopravvivenza.",
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Maschera speranza α",
          "Busto": "Cotta speranza α",
          "Braccia": "Parabraccia speranza α",
          "Vita": "Spira speranza α",
          "Gambe": "Schinieri speranza α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [
            1,
            1
          ],
          "Braccia": [
            1,
            1
          ],
          "Vita": [
            1
          ],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Angelo custode",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Resistenza veleno",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Resistenza sonno",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza stordimento",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Resistenza stordimento",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 2,
    "name": "Cuoio",
    "emoji": "🎒",
    "ranks": [
      "L",
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Set da Raccolta Botanica",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 2,
      "H": 26
    },
    "resistances": {
      "fire": 2,
      "water": 0,
      "thunder": 0,
      "ice": 0,
      "dragon": 0
    },
    "recommendedWeapons": {
      "classes": [
        "Spada e Scudo",
        "Doppie Lame"
      ],
      "element": "Attacco Fisico",
      "elementIcon": ELEMENT_ICON_MAP["Attacco Fisico"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "summaryNote": "Perfetto per raccogliere erbe, bacche e miele in spedizione.",
        "rarity": 1,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Copricapo di cuoio",
          "Busto": "Pettorina di cuoio",
          "Braccia": "Guanti di cuoio",
          "Vita": "Cintura di cuoio",
          "Gambe": "Pantaloni di cuoio"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Botanico",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Botanico",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Resistenza fame",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Botanico",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Botanico",
            "level": 1
          }
        ]
      },
      "H": {
        "summaryNote": "Massimizza la raccolta botanica in Alto Grado.",
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Copricapo di cuoio α",
          "Busto": "Cotta di cuoio α",
          "Braccia": "Guanti di cuoio α",
          "Vita": "Cintura di cuoio α",
          "Gambe": "Pantaloni di cuoio α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            1
          ],
          "Vita": [
            1,
            1
          ],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Botanico",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Botanico",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Estensione oggetti",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Botanico",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Resistenza fame",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza fame",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Resistenza fame",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Estensione oggetti",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 3,
    "name": "Cotta di maglia",
    "emoji": "⛏️",
    "ranks": [
      "L",
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Set da Estrazione Mineraria · Cotta",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 2,
      "H": 26
    },
    "resistances": {
      "fire": 0,
      "water": 2,
      "thunder": 0,
      "ice": 0,
      "dragon": 0
    },
    "recommendedWeapons": {
      "classes": [
        "Lancia",
        "Martello"
      ],
      "element": "Attacco Fisico",
      "elementIcon": ELEMENT_ICON_MAP["Attacco Fisico"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "summaryNote": "Ideale per estrarre minerali e accumulare ossa sul Seikret.",
        "rarity": 1,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Copricapo di cotta",
          "Busto": "Pettorina di cotta",
          "Braccia": "Guanti di cotta",
          "Vita": "Cintura di cotta",
          "Gambe": "Pantaloni di cotta"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Geologo",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Geologo",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Geologo",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Guarigione",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Guarigione",
            "level": 1
          }
        ]
      },
      "H": {
        "summaryNote": "Geologo al massimo livello + bonus gruppo raccolta.",
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Copricapo di cotta α",
          "Busto": "Armatura di cotta α",
          "Braccia": "Guanti di cotta α",
          "Vita": "Cintura di cotta α",
          "Gambe": "Pantaloni di cotta α"
        },
        "pieceSlots": {
          "Testa": [
            1,
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            1
          ],
          "Vita": [
            1
          ],
          "Gambe": [
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Geologo",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Geologo",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Resistenza ghiaccio",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Geologo",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Guarigione",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Guarigione",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza ghiaccio",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Guarigione",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 4,
    "name": "Lega",
    "emoji": "⚙️",
    "ranks": [
      "L",
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Set in Acciaio (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 6,
      "H": 32
    },
    "resistances": {
      "fire": -2,
      "water": 1,
      "thunder": -2,
      "ice": -2,
      "dragon": 1
    },
    "recommendedWeapons": {
      "classes": [
        "Spadone",
        "Lanciafucile",
        "Martello"
      ],
      "element": "Attacco Fisico",
      "elementIcon": ELEMENT_ICON_MAP["Attacco Fisico"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "summaryNote": "Ottimo set iniziale per difesa, rinfodero veloce e resistenza ai tremori.",
        "rarity": 1,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo in lega",
          "Busto": "Cotta in lega",
          "Braccia": "Parabraccia in lega",
          "Vita": "Spira in lega",
          "Gambe": "Schinieri in lega"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Rinfodero veloce",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Antisismico",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Antisismico",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Antisismico",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Rinfodero veloce",
            "level": 1
          }
        ]
      },
      "H": {
        "summaryNote": "Set metallico Alto Grado con abilità di supporto difensivo.",
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo in lega α",
          "Busto": "Cotta in lega α",
          "Braccia": "Parabraccia in lega α",
          "Vita": "Spira in lega α",
          "Gambe": "Schinieri in lega α"
        },
        "pieceSlots": {
          "Testa": [
            1,
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            1,
            1
          ],
          "Vita": [
            1
          ],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Rinfodero veloce",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Antisussulto",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Antisismico",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Antisismico",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Rinfodero veloce",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Rinfodero veloce",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Antisussulto",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 5,
    "name": "Osso",
    "emoji": "🦴",
    "ranks": [
      "L",
      "H"
    ],
    "materialIconType": "bone-white",
    "variantSubtitle": "Set Primordiale d'Ossa (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 4,
      "H": 32
    },
    "resistances": {
      "fire": 2,
      "water": 0,
      "thunder": 2,
      "ice": 0,
      "dragon": 2
    },
    "recommendedWeapons": {
      "classes": [
        "Corno da Caccia",
        "Martello",
        "Spadone",
        "Spadascia"
      ],
      "element": "Attacco Fisico",
      "elementIcon": ELEMENT_ICON_MAP["Attacco Fisico"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "summaryNote": "Ottimo a inizio gioco per Maratoneta, Spaccamostri e Pasto gratuito.",
        "rarity": 1,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo d'osso",
          "Busto": "Cotta d'osso",
          "Braccia": "Parabraccia d'osso",
          "Vita": "Spira d'osso",
          "Gambe": "Schinieri d'osso"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Maratoneta",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Maratoneta",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Resistenza stordimento",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Maratoneta",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Resistenza stordimento",
            "level": 1
          }
        ]
      },
      "H": {
        "summaryNote": "Variante α/β con Spaccamostri, Maratoneta e Pasto gratuito.",
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo d'osso α",
          "Busto": "Cotta d'osso α",
          "Braccia": "Parabraccia d'osso α",
          "Vita": "Spira d'osso α",
          "Gambe": "Schinieri d'osso α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            1
          ],
          "Vita": [
            1,
            1
          ],
          "Gambe": [
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Resistenza stordimento",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Maratoneta",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Resistenza stordimento",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Maratoneta",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Maratoneta",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Resistenza stordimento",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 7,
    "name": "Bulaqchi",
    "emoji": "🦟",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Bulaqchi",
    "variantSubtitle": "Occhiali Neopteron (Testa)",
    "availablePieces": [
      0
    ],
    "defense": {
      "L": 4,
      "H": 32
    },
    "resistances": {
      "fire": -4,
      "water": 1,
      "thunder": 1,
      "ice": -2,
      "dragon": 4
    },
    "recommendedWeapons": {
      "classes": [
        "Falcione Insetto",
        "Spada e Scudo"
      ],
      "element": "Veleno",
      "elementIcon": ELEMENT_ICON_MAP["Veleno"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 1,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Occhiali Bulaqchi"
        },
        "pieceSlots": {
          "Testa": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Entomologo",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Occhiali Bulaqchi α"
        },
        "pieceSlots": {
          "Testa": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Entomologo",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Punto debole",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Occhiali Bulaqchi β"
        },
        "betaPieceSlots": {
          "Testa": [
            2,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Entomologo",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 8,
    "name": "Talioth",
    "emoji": "🦎",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Talioth",
    "variantSubtitle": "Bracciali Predatore (Braccia)",
    "availablePieces": [
      2
    ],
    "defense": {
      "L": 4,
      "H": 32
    },
    "resistances": {
      "fire": 4,
      "water": -2,
      "thunder": -2,
      "ice": -2,
      "dragon": 2
    },
    "recommendedWeapons": {
      "classes": [
        "Doppie Lame",
        "Spada Lunga",
        "Arco"
      ],
      "element": "Paralisi",
      "elementIcon": ELEMENT_ICON_MAP["Paralisi"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 1,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Braccia": "Parabraccia Talioth"
        },
        "pieceSlots": {
          "Braccia": []
        },
        "skills": [
          {
            "piece": "Braccia",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Salto nel buio",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Braccia": "Parabraccia Talioth α"
        },
        "pieceSlots": {
          "Braccia": []
        },
        "skills": [
          {
            "piece": "Braccia",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Salto nel buio",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Catena",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Braccia": "Parabraccia Talioth β"
        },
        "betaPieceSlots": {
          "Braccia": [
            2,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Braccia",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Salto nel buio",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 9,
    "name": "Piragill",
    "emoji": "🐊",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Piragill",
    "variantSubtitle": "Schinieri Acquatici (Gambe)",
    "availablePieces": [
      4
    ],
    "defense": {
      "L": 4,
      "H": 32
    },
    "resistances": {
      "fire": -3,
      "water": 4,
      "thunder": -3,
      "ice": 1,
      "dragon": 1
    },
    "recommendedWeapons": {
      "classes": [
        "Lancia",
        "Lama Caricata"
      ],
      "element": "Acqua",
      "elementIcon": ELEMENT_ICON_MAP["Acqua"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 1,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Gambe": "Schinieri Piragill"
        },
        "pieceSlots": {
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Gambe",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Resistenza acqua",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Gambe": "Schinieri Piragill α"
        },
        "pieceSlots": {
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Gambe",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Mobilità acquatica/fango",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Resistenza acqua",
            "level": 2
          }
        ],
        "betaPieceNames": {
          "Gambe": "Schinieri Piragill β"
        },
        "betaPieceSlots": {
          "Gambe": [
            2
          ]
        },
        "betaSkills": [
          {
            "piece": "Gambe",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Mobilità acquatica/fango",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 10,
    "name": "Kranodath",
    "emoji": "🦖",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Kranodath",
    "variantSubtitle": "Cotta Ignifuga (Busto)",
    "availablePieces": [
      1
    ],
    "defense": {
      "L": 16,
      "H": 32
    },
    "resistances": {
      "fire": 4,
      "water": -2,
      "thunder": 0,
      "ice": -2,
      "dragon": 0
    },
    "recommendedWeapons": {
      "classes": [
        "Martello",
        "Spadone"
      ],
      "element": "Fuoco",
      "elementIcon": ELEMENT_ICON_MAP["Fuoco"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 3,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Busto": "Cotta Kranodath"
        },
        "pieceSlots": {
          "Busto": []
        },
        "skills": [
          {
            "piece": "Busto",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Antisussulto",
            "level": 2
          }
        ]
      },
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Busto": "Cotta Kranodath α"
        },
        "pieceSlots": {
          "Busto": []
        },
        "skills": [
          {
            "piece": "Busto",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Antisussulto",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Spaccamostri",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Busto": "Cotta Kranodath β"
        },
        "betaPieceSlots": {
          "Busto": [
            2
          ]
        },
        "betaSkills": [
          {
            "piece": "Busto",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Antisussulto",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 11,
    "name": "Comaqchi",
    "emoji": "🕷️",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Comaqchi",
    "variantSubtitle": "Maschera & Guanti Neopteron",
    "availablePieces": [
      0
    ],
    "defense": {
      "L": 16,
      "H": 32
    },
    "resistances": {
      "fire": -5,
      "water": 0,
      "thunder": 0,
      "ice": 3,
      "dragon": 3
    },
    "recommendedWeapons": {
      "classes": [
        "Doppie Lame",
        "Balestra Leggera"
      ],
      "element": "Sonno",
      "elementIcon": ELEMENT_ICON_MAP["Sonno"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 3,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Accessorio Comaqchi"
        },
        "pieceSlots": {
          "Testa": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Resistenza sonno",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Accessorio Comaqchi α"
        },
        "pieceSlots": {
          "Testa": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Resistenza sonno",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Incursione",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Accessorio Comaqchi β"
        },
        "betaPieceSlots": {
          "Testa": [
            2,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Resistenza sonno",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 12,
    "name": "Vespoid",
    "emoji": "🐝",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Vespoid",
    "variantSubtitle": "Set Completo Neopteron (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 4,
      "H": 32
    },
    "resistances": {
      "fire": -2,
      "water": 1,
      "thunder": 1,
      "ice": 1,
      "dragon": 2
    },
    "recommendedWeapons": {
      "classes": [
        "Arco",
        "Falcione Insetto",
        "Doppie Lame"
      ],
      "element": "Paralisi",
      "elementIcon": ELEMENT_ICON_MAP["Paralisi"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 1,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Vespoid",
          "Busto": "Cotta Vespoid",
          "Braccia": "Parabraccia Vespoid",
          "Vita": "Spira Vespoid",
          "Gambe": "Schinieri Vespoid"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Esperto di sopravvivenza",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Esperto di sopravvivenza",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Resistenza paralisi",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Resistenza paralisi",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Esperto di sopravvivenza",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Vespoid α",
          "Busto": "Cotta Vespoid α",
          "Braccia": "Parabraccia Vespoid α",
          "Vita": "Spira Vespoid α",
          "Gambe": "Schinieri Vespoid α"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [
            1
          ],
          "Braccia": [],
          "Vita": [
            1
          ],
          "Gambe": [
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Esperto di sopravvivenza",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Esperto di sopravvivenza",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Resistenza paralisi",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Resistenza paralisi",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Esperto di sopravvivenza",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Resistenza paralisi",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Vespoid β",
          "Busto": "Cotta Vespoid β",
          "Braccia": "Parabraccia Vespoid β",
          "Vita": "Spira Vespoid β",
          "Gambe": "Schinieri Vespoid β"
        },
        "betaPieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            1,
            1,
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            1,
            1,
            1
          ],
          "Gambe": [
            2,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Esperto di sopravvivenza",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Esperto di sopravvivenza",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Resistenza paralisi",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Resistenza paralisi",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Esperto di sopravvivenza",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 13,
    "name": "Gajau",
    "emoji": "🐟",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Gajios",
    "variantSubtitle": "Stivali Gajau (Gambe)",
    "availablePieces": [
      4
    ],
    "defense": {
      "L": 4,
      "H": 44
    },
    "resistances": {
      "fire": 0,
      "water": 5,
      "thunder": 0,
      "ice": 0,
      "dragon": 0
    },
    "recommendedWeapons": {
      "classes": [
        "Spada e Scudo",
        "Arco"
      ],
      "element": "Acqua",
      "elementIcon": ELEMENT_ICON_MAP["Acqua"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 1,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Gambe": "Stivali Gajau"
        },
        "pieceSlots": {
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Gambe",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Resistenza acqua",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Gambe": "Stivali Gajau α"
        },
        "pieceSlots": {
          "Gambe": [
            1,
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Gambe",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Resistenza acqua",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Campeggiatore",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 14,
    "name": "Chatacabra",
    "emoji": "🐸",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Chatacabra",
    "variantSubtitle": "Anfibio Corazzato (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 6,
      "H": 36
    },
    "resistances": {
      "fire": 1,
      "water": 2,
      "thunder": -3,
      "ice": -1,
      "dragon": 1
    },
    "huntingNotes": {
      "primaryWeakness": "Tuono / Ghiaccio",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Contundente",
      "bestHitzone": "Testa, Lingua & Zampe anteriori"
    },
    "recommendedWeapons": {
      "classes": [
        "Lancia",
        "Lanciafucile",
        "Martello"
      ],
      "element": "Tuono",
      "elementIcon": ELEMENT_ICON_MAP["Tuono"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 1,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Chatacabra",
          "Busto": "Cotta Chatacabra",
          "Braccia": "Parabraccia Chatacabra",
          "Vita": "Spira Chatacabra",
          "Gambe": "Schinieri Chatacabra"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Estensione oggetti",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Estensione oggetti",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Chatacabra α",
          "Busto": "Cotta Chatacabra α",
          "Braccia": "Parabraccia Chatacabra α",
          "Vita": "Spira Chatacabra α",
          "Gambe": "Schinieri Chatacabra α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [],
          "Braccia": [
            1
          ],
          "Vita": [
            1
          ],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Estensione oggetti",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Estensione oggetti",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Estensione oggetti",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Punto debole",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Chatacabra β",
          "Busto": "Cotta Chatacabra β",
          "Braccia": "Parabraccia Chatacabra β",
          "Vita": "Spira Chatacabra β",
          "Gambe": "Schinieri Chatacabra β"
        },
        "betaPieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            1,
            1,
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            1,
            1
          ],
          "Gambe": [
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Estensione oggetti",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Punto debole",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 15,
    "name": "Quematrice",
    "emoji": "🐓",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Quematrice",
    "variantSubtitle": "Wyvern Rapace Piroforo (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 6,
      "H": 36
    },
    "resistances": {
      "fire": 2,
      "water": -3,
      "thunder": 0,
      "ice": -1,
      "dragon": 0
    },
    "huntingNotes": {
      "primaryWeakness": "Acqua",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa, Collo & Coda"
    },
    "recommendedWeapons": {
      "classes": [
        "Spada Lunga",
        "Lama Caricata",
        "Spadascia"
      ],
      "element": "Acqua",
      "elementIcon": ELEMENT_ICON_MAP["Acqua"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 1,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Quematrice",
          "Busto": "Cotta Quematrice",
          "Braccia": "Parabraccia Quematrice",
          "Vita": "Spira Quematrice",
          "Gambe": "Schinieri Quematrice"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Antisussulto",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Resistenza fuoco",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Antisussulto",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Resistenza fuoco",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Antisussulto",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Quematrice α",
          "Busto": "Cotta Quematrice α",
          "Braccia": "Parabraccia Quematrice α",
          "Vita": "Spira Quematrice α",
          "Gambe": "Schinieri Quematrice α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [],
          "Braccia": [
            1,
            1
          ],
          "Vita": [],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Antisussulto",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Resistenza fuoco",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Antisussulto",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Resistenza fuoco",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Resistenza fuoco",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Antisussulto",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Schivata estesa",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Quematrice β",
          "Busto": "Cotta Quematrice β",
          "Braccia": "Parabraccia Quematrice β",
          "Vita": "Spira Quematrice β",
          "Gambe": "Schinieri Quematrice β"
        },
        "betaPieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            2,
            1
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            1,
            1,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Antisussulto",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Resistenza fuoco",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Antisussulto",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 16,
    "name": "Lala Barina",
    "emoji": "🌹",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Lala_Barina",
    "variantSubtitle": "Temnoceran Scarlatto (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 8,
      "H": 36
    },
    "resistances": {
      "fire": -3,
      "water": 3,
      "thunder": 0,
      "ice": 0,
      "dragon": 3
    },
    "huntingNotes": {
      "primaryWeakness": "Fuoco",
      "elementIcon": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAMAAACahl6sAAAABGdBTUEAALGPC/xhBQAAAwBQTFRFBAQEAAAAAQEBBAQEAQEBAgICBAQEAAAAAAAAAAAAAQEBAAAAAQEBAAAAAQEBAAAAAAAAAAAAAAAAAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAgICAAAAAAAAAgICAAAAAAAAAAAAAAAAAAAAAwUEuT4VZhwJCgAN8E4AAAYMhCoNThoN0jsNpS4L6D8KAwUACQYA7kQRAwMHBQIG8E0J2T8KVRsDRxUH50YO/EgNQRkA/0MCszMJ70MHyDUE/08K900N/FEAURIBVRkLyjwJlicA0DoBeCQE20ABnisBjSYDgScBXBQA80MAmSwG9kYKRQ8B/E8L7kgDRxkDvzUBGgsC1zkB+U8A00AEQxQBZBkASxMEZyACvTkEujQCMQsB/0kOWBYG6EcGMBEAPBMCKQwBJAcAVBwArDACxjoBojADVBUE40EBFwYA6UECThYIBwIADgEASxEAEQYD/E8DAAAMShsAWRgAfyEAdR8A9k0Fpy0AbiIA30AIVBMA/0QIhSMCAwMA+kwIVhgDiCkB/0QEAgAJbB4BtDIBRhcAjysBSxgAURcBRxQA/04GTBoCYh0AXRwAThsG9k0ABQAAAQIAVhMAURUABgAIVxYA/k0AThsAUxYC/0sK+EsAUBYD9EcB+0YAVxUCTRQA/EcFCgAAAAIHAAQEVhkA+kwFUhoAAgEABQUF+UgEAQAG/UYAThgA/08A/0wAVBcA/0cJ+kgA/0kG/EoEThYAAQAEBAQE+00BAwAEShcA/0wBUxYA/kcCURkAAAAHAAEFAAMC/EsA+ksA/0kE/0YA/0wG/UoH/0gHAAUABgAE/00D/0QA/0oI/0YGUBoA/EsC/0YC/UwAAwAC/0cG/koAAAEBURgD/EkA/0kC/kkABAAA/0oA/0oEBgAAAAAE/0gA/0cAAAIAAAMA/kcA/0oCAgAAAAAC/0kAAgMDAQAA/0cE/0oAAAEA/0kDURcAAgICAQEBUhgAAAAA/0gCOWT/XAAAACx0Uk5T2CU63z953FioKpeFXKyRY7ofaVGdBQmIRhe/ytYPM4DTpM/dcsTftdjd3wDTpGEhAAAgAElEQVR42u2dB1xTV///29q9h7VVcaKoob+nu8/TZZetttphl3XVvffeC7UoCoo4AXkYEpE9BBlJAFmBJJBFCAQIArk3G8zl5rk3CZf/uTfkhkfs3ygg/n6vnFdf+npZxn3nnPNd53O+9yHv/yPjITeIG8QN4gZxg7hB3CBuEDeIG8QN4gZxg7hB3CBuEDeIG8QN4gZxg7hB3CD/N0FeemXM80+OGzJkyNChY8Gf4wa+9vIrw1/9XwUyfMyTYz0YNuI2Y4LH2FHPvP6/AGTwC6OGek2wEW0EcVsQcrTZPB8fO2L4AwzyxKiRE8CDWgkbgLBZuyOAf7Zayb8Ap9f4Ic+89ACCDB4zhOFJPqy1jfjbQQJSf3TSjH/xAQMZNmI0w/6JX+8yD21/z2PrhGI8SCCvjhnrSVwlyP+onWH7/60s+/+htg85K6MfHJBXhnhQz9RGElgdS4f+yG8ZnevOaqO+knj8tQcEZNDzHhMcn7V9l9uh/sZkUf/omCoS/PEHY7O/Ps7TvpIIIr+wnjDl87QmFE2DoDQUxQwGoj7fZDJhYBQapWVlRqkhXGtINGw3JVITA75rwmMPAsiY8Z5tnes9KVRj4PMKIakRQNwwFZZ9HK6BoB271i5bsO7Qj0eOn3p/+s9Hjuw/8e6Xa+buCtAYrhPkjrpKjH0A/MjzXgxyLq5T6ymUIKA0gwGCUJPWhBmlxrlfLj5+cMOnSiWHo1bLZE1quEAWKfLVR2a9t0ybICWuEySL56D+Bhk8ypMyoTb7kreVhVei2NHtEC+jULNlwYHpP21NF8mKYViv13PNSglLovQpEArmFUfDW88Y2vakEdSMMF7pZ8/+0rgJhLXTftpZpAbtRxmFGQHEmsXrN6uLs2FEr0caBAJmeUEdGAKmENb7s4T6rMOrtVhl4dtW0hwwnunfEGX4i/ZokNyvditqJawoFL5n++pDP6ycfLaAqVf6Sapra80SiUKlUun1ZjPLv0oy0y998ger92gTTRoTFaGM6tdYa/iLXpTtvNrmsKMkC1qWMXfxBj+5XiesQkTy+HIBnF3HzI2vVirVrQpBeUWdTl2ugz9fbcR2SKUZRrAoPYf0Z/Q7eBzDHvA51xUVOGnObNwKdkStj5jT0dzUjEdLzIigAdY1qFTNFRVKSYjCfzkb+bykUtOmreRhheCbh/ZnGD+K4QiiIM3HiTwbpOXVA5O79sTmmLNmfQei6rhl5OKIGr4m8a1YLm5o/XATn/L11Dx69GM+AvyGw0MHZBgNaAZPkw8ZeGt/OcxK9xNx9bgKvhUEF3VcUchwjr46Pfu3RmNCZ4hiJTyG9RvIsKGezlCDZ8JsNyHoKHRx1amtclmIKJdbi+Mqxa0gSIdCIStnwzomJzr56J6LNiq0bCM8n+q3DHGEJ9EZ55HDYKyshDShSWt+/614Zjr7Wy7gUHdwm24FUV9RiNgIkl2n+mShMTEgkQrt24gJj/ZXqjtoCINyxTSIBjN+pF1zPGZ5tKLFn1XVgatxsJDUt4L8RyFjCzt0VfDMC/xQrVFjpTbIhCf6q/jw6HgQoHclCZAay+a+83mBSqjkCIWieBynOJpvBbkmK0c6qmrPLj9wFeNpUJTyOYwx/VVFecaL/CStnfaGHGjGlkObZQ365QpmgZwryNJdU+HNuLrlVhAJzkZ0tTM/+bkShMAZkJTMWBivefcTyDiGlUo0umQY4ckbZLBQ7qdn1+lr5S1CWKUo5nLJafnv4cuBs6vOfnKSZ0yCoPoAAGK7F4feKyCDR3qCieCVQQkQelSDmTLKTNtXffNJNLcV0Ss77jBYMCxmfnvwTepDuEpOqde4firQvT6BtFWJKFRYxkuqR43SetOWIzM+mckFs4Bz7gQiUArLKzbsgDq3l5XwHOvdPyDPMqgwxHhdk8HLqDfkE4VQ8vzsajG3CobLFdw7geTWytQb5lby7CUV8JNG9lPt97EBpN23EYWYRvM2X5OQGLD2oLpAKRTq4WJVk9p8J5DlIfL5c/lQYRtpJq4TNo9B/QPy2oA2K2WpTGhohgk7mphw4nBdwfJ0IVJc3KRqxe8IUsD5YBVfcxQlKcCEjH+4f6rxzzOut4GUw9ZGSCt5xoSMtLVLp5zVxb8lE+iaBE2ttVX4nUCyZ6yWmqBKjIoVbYxHvfsF5HlgdoGpIcttlYUGI6o5/3mdTpgu8heyRbiimVsllN0JZNaFNxL/xTcVUjPi9Wz/nI88w7A5SoOE1pCxZ8spMZIiMWcL2NFK85UKs1LdFHInkEMJe8IJo7aeDN8fH+HdLyAjAIctQIsmhGNSbdqNgGVLsnR+HS4OLqeuajLS/A71OVipVNLrae9+AXnCi0pkj97QYuFlkHbPqsN+6YjSVZCsr9QwG/59R2c8AH6S53Pe/QLyCFVgsEFGY2EGpnkbrfkQhpVqrqsgX8lq6wQn/5loDzRBBsIY4t0vIMM8qU+yzVgPQRkX04hDs75lXcGVPi5y4L5+gpkbdkk/JiejjSQZ6t0/ICNJRwxik1B+OHo0cft+0bzsmOW5MTJXZ0RcNfmnNXxIQ9UmQFro8Wr/gLxIplHkFtEkGSEetD8aSe/IZqbDda6CFBT4/pEYTmjt1Xfb+Je8+wXkNS/KgYC4gq8xGBMOLG/wlTOLdc0422UQn/0BprQ9STaqyNsLDuSeQIYPcNSt2tKgPYZDX2TPgxWg3pme7u8qiHrJjqSLxlCUmlbPp737B8TjOhEASuoaVPqRtLL+V3V2OuwqQEU1bPZB9MiMZQFpSTypkTryGe3dPyBkMVELYTcgdDu6fc+CD96KlgtdBVFIECRFr5D/nBCAYvVYJVnEmvBI/4C8zGhrIyAUlJpDiYTKNZ9mKfxhs6sgTD9zA26WHV6bVAbZNFg4afk8vPsFZJAHGVRgGh5GtGlNOyZllXPYkWKX94aPvkFSoTiFJVaiJkhaRvoixtiX+wNkHFVnMCbUG6WJ4cbjM+f5CrLUCldBWHW61njZrFUmkwYrq5fy7ecPXuNfu+8grzxOVddvFCZI03jGFSlMpb9SJRS5CuILN4jiszcYMRTi8+rTDETbVSoRYDz0wn0GGX+Vik3qtVZjpWbVe3q9UCRv0XFcBRHgsFKv+EVrJEJtfFSTRuXpbeCzucoYMvh+grzGILenlcA+4ickJryfJfZTZbPlKToXOZpDJGY2nF4awOdVaqTGeoPjzB3gXPUacx9BHOcfFzMMSeH7EJdDEscQfiKpyvpw2R6+yQShBBSK8k3oRaNBQ9H0qDR3dyD0QQ4B8TVb5vtl3y0IHoLr2ayNx/OWJUilRqxMU2+qN5neMJDnIjZbz2N5F0EG0ycgqBTVnpKJ2HcLUstWKdgSmVBSfXh63Jb8jERjUqXmqDHAai9sMUYPuy8go+jabqLBtIqNu26t6BBFBivkX+FCfcFbMtGnP64pM4KaBZQIEVc7D908Bt8HkEHOIykelLg+i/PVXS+tFljFjU6X+H0RLRLWRvvN+n2tNK3wI8y+36kq3cj7IM4c6Cy35xv/EO5mL7/rpZWtkotrVQiziclU6XTNPj4//eMjI5ooBWa4rfMYdHTfg3g4jw0qoaW1Imb1XVstHbtaJIQRGOaw5AJmQRZSnLtxjSG00KH+A/WtHpXjXQIZM8Ap3Uv8MkSeDrzC3YIoz1YVILIr1TqdksWSS3xZ5bBs2pkycrPbHMLTHhxYuQYyGlQ8LgYUalFIq8GWiqKvyHwLOno4gOAhJnprREAiL8mk4fPDKUnmvR7pugjyCBDKWA1lJq0RzeCv/rxVCQtYzJ6CMHVC+Vvfflii3VEWWgjO3uy6ubF9CvIkOfmGDHAWgoUbT83U1xaz5YKegsTL2BJ9wbdba4iEfOgiL41cXm3WAS/3Jch4ctovai8SBl7Alp+EQjNcUA33FCSXzRFXI29Fz1/LD4C2G9Ns1I6/OqAPQV4hS70gMjmKQTzT+bNV4mhVQbyupyBiFawUR0ti4PVtpiTMUNYpBvYc1XcgL1KqJSgpFNuuTZjUqowWcxUd+p6CVItCdGa2UKSP/NGoNUEZ1k4FrderfQbiQamWTHwN2OzLvr4G49xmbkePBzhJgQUynVAsnLUa4hUaqQM4UgY5sK9AHhlAHikBsYzmY+k//wGfvQYjHXCLssfmV+8vzr2SUhftf3b99gCTwUapvcDiGt9XIE9fp1wWZpBWSrE53Q/+OyIFiEjAZDZLcOC303UIjCAqBAGBO6kSaFFWqBpghFsrxxGdhCXOFXE55lo13EorIFgFqpyEpDRaj+31TB+BDO306qgxn5i7sps4Rt4CZ5ur/XVANcqRiHPhlJRckUjUCqvJ0arGs2QyWa6ioEDZIUiR6XXZzS0AsOUKbfWE4rqsSdvbIKeyfHQfgXhZ7Xc+NKFYYXA00i0Xv6aTV7OUHD+xBGmAOb5ZcMzW+UvWbzx+/Mj+/UeOH/9+49IfNv9WIRPCxS3XmAIdGKpWdQv9gehz9VlfrEZpEKttwPA+AXnFq/OGClBUf3wK7matdreazfEpKUygyMjVVayc9v7PB/YFBX627dy5oKKgoqKioMAFZyJOnNr46ddZ81KWs8w6GCaPr2sd31+OVwmy3sfSutzIGNgnIM/biwRWzKYx7phW180RtnTUClsjVS3+LXW5f35/vj0uLygo0xIRYbG0p6a2WywRyeuiogBR8oH1W5Vwk1qoAwfxOuc5vE+rUFn+9Vytc2ndWwHyIRe8CFmXsxpMN41rv/6229Kq5eQqYGGVUvb1pEOBecfy8kqjomosORE1NZmZNTU1qREll7dt21ZTs2hb3L5T89ORybnXimEdrVXh+sEqSYXgfL5zaRFeL/UFiAcpmiSjXy1hDMMV3R2hOkVVpZ/84clDX3429ZJlYnDjpthLp8+dCwuLJUdYVFR7REROzbng9rzZqy3fr5wyM1cH61poTyTWNSnV5Sc1XS+SjOgDkFcH2FMFK5qB8Y9k+Rd3E1kqcnFh9PzvM+MsqckRm4LBU7enlp4+DWajhpySTZdKLKU5ERGlOSWNjXklF/6cMlmo62imc34lXMGeh2zd5byaZCX6QsD8Ol0FyuAbTsKs8ltB2LmCkPL3Fi9qd3EsOpWeLUDYLLpMpJtRrDA3hRlCoXwMS6sng8fxfQAyhi4DFfL/9U1xdXe1qL8ka9q+nG2ugpSG/TJDwpRVO75fhXyBsLmyXwwEZCI1OuTvYgzufZCBDhAg9p57uLi2W/W9lqX/YWHg3mRXQYK/LDryYVYVnc8IdNGt5o6sSWmmwnoTiplIiaTt2d4HeZGWwdZDq2ZktXQDEcObT/yxYpvLINuitv1xPL2OzjAFwmi1HG/4dIs2ADJBmJYCeb7XQYYNdYCAm0WBksiObhp3Tszxz2JPh1lcBfm1KPXYH9N309avThjfIsfhGWsACDjW41MbflyvgzzsFCbfhC6A0/Ru+t3/fLP3u5yo2CiXQYJLI6aeW0pvdpXerFCbdaIzprI0fr3BRNWGhvY6yHCndTeZfowUcLudGfoc+C5zXdAml0GC9gWV1DSe+IDeYzgsSzHXFpyHMowAREua33sxWw+5aH0JcN3unSyBuVse8k3Ntgtnpp4LcxUk9bupRfu+zNzoBNExmdXKkB+35wOZjjGfciWMXgd5tsuEmA7uViropVXBZLUgiH7KO2GWiXmXclIt5AAPmhl8OWJd3KYvZ88uKsrLDCraVnR506ZNjZZ1sd8FbwpbF2X/utSJH2SzWUK4KRp4EtKb4NP33MT4EGqg8ivGsN4GeaEryPoCpYJOrMxMFrjeolu5+C9L6ulLllIHyIrA5MwvSxYemH7w5JIlS08ePH7g2Oyi0nWXw1InhrWvK2kkZ4X80pMFKWKhukHpADkYkIaa6gnM/tse7m2QMV1BTtZJmmkQTrmkQ6eA5/9Vcvr0pUuWTAdIbMTe2T9O+iDaT5yLw2qROHrG4fUn/vqr8RiIuSxRjSXtdpK8/bN2hwglcK0DZCkPgkz1GGYPU17vbZARNAg4XlpSJ+mgEyJzuRLvKFCc3NnYeCmnJLXGAbJt58I5LFgnVOAwmfQi+sjy5i8m7Vs0G6yunMvBJfavslgubG4IaY1vwh0gG/JBcgVptfbLWU/0HQgIUpbAEp1zRgQc2Fyg+D4wuPFYiWWipfOTtixa/EN2Q51ALY7ngqGWn41JiVSBk50zjcF5+6aeI1MU6itrDuuZzfEKtQPkB5QIRTsdIkG80IcgGABROu9KmZtwRFmXuz8wryS5Pc8JsncJrJohigQaldbW1o6Wlq+q4HJ9borweNy52LCpeetSO61X0Z/yBn08eWXJDvInikFoGpbfRyDOPYJhN5cWm5voEEXZpNJJBOIDRadLckpr6LVv+Xk5nMu6wmbBCLgxqWotjpRxWBy1Tn94f9wxEMjndO719jMbojt0FbpcGoTg56NpxkK7CvflvgSxngQgdPTLaWpCWCrliczk5JKaKMsKB8iGEH26j1Lng5srOBIO1+wX7w+qRLg8e9qFL9d91xhh6dxMgSdncGBcL6ZBbiSZAEi9vdLR6yBP0CBAFbRRwLpGp7rKK8VcGLlyPrOx0ZLTDnKnTZmpmSs+W3yF23xbOTncfHD1REvpOYdjzPu9WKAzI3bz24y3bsAyUCwc3HSnxgt959lRtO33SJaKLl7jXACiYtMgJZtqUjOPzf7l2t+AIOr5F/Jqck7/DYh6A5oPQEjzCzaJtdet1lNOP0Kg+7PMztqDygzSiKaUEw6Q0tjSxpLTgdObm5tvf4yATPl5Z3BErAMk7me4ATbD9IwshUxphgyMKqO0tfW6HxnmPJZOgxbu1iG0H1FJVGauOOWAAyQ17PSl5JrAk2q82b7sb81bhGdP5r371zEa5JcmBDeTwjX7jByEIINBm2aiVLS2p3ob5NWxNAgG7fRBdLTQTCBp6jD7pex3gEQBkImZZ5baQfDbgGT/sG5bCR0lx/1IgggcIK0/Q6AXhIkEAYnVPZwt3ClDfM4JkrZsZaQTJFuuUOn9mr6nQWIvXSq1FE36uxnJlWdvvrDJudnjDqWbcXMdPSMn2lAtZkIpEGJC76e6jzlAMgz8XfMLnGJ+mMUU6MXwSQdITWxOSdTpuI04fvs9wmTBMRcu1dCb/fJiEqQAd8xIXCLIrDAUo/yIR++DPOpQBRUa+GVzCnQ0iI6VItCJ4Wk0yKaS03sv7Tz1N5u9eZ6vXnT+3zX0Zt92HoDU0iD46kReAIShN6gbBL2fIYJivM1+KY0HYdCREJbT/JKPoGD/9o+g4BWXZkdFOB7wTx8YkbE7dCm+Ppxrupm0nBZRNuCHikpyaPN7PsasV0hUcHWrooElPryrEkWBrO0G5Q/7olXCSMeMEFqw26P/S+erBiRHMgMXlgbFZjoe8MB7kuzyapYPrMtGZAW+vk4QmAQpoetbJEiTRFWsbGpGuPDSSgi9aSPjB/KXjegDkOesdpFFpTagfsfhs/SM6MGSACtC8U1gY1hm6gp6E585tH5ztBqRhcBw7RefwPNuAaFnxAJAQNlXBYvZsJmZdQRF0ZtkIESJt17vA5CXrfYSuSapLN84XVfsXFo4SaKOP1R0OSr5cmPn851ecSbwwv7p609OOvj78R9PXaE9KCIBIOdKLM4Z+Y0CaRKpWll1zEXozZvkXFB7pC9Kpt7DBthP3iCjloftrFJ12SOUtxDNWfBucGYe7eiCU9cF/rHtu8C8uKLgBQfksNOBwh1gRmiQzM4ZaTILkS+yf9riaPZku8dLonc+ehtNnSoQqAFcO991mK6i4+BkgCRpSv95QXDRPseMtO/Lq9l37Fzmr5Z1e/eeOe68H9Msgbknii5Zui4tco/gtUI4WvS7s+kZ0NA+2Scgr1FqFxuKoRkQ9oufE6SFMlxNkR+c+C4o+bLjAScGvzs1Ngok51MzMzM3+sxwgjQBkE10WSgT+BEhsFpKlb5h5tcLDOBWu721DdAMvN4nIA8zKPNbiEHhfP7aWV33CA52fLG+7r320jx6RnJKSyNyohpja6amrvh1Q6S+C8iVE4FOkLzFfhSIOaS4ad6fGsMNDJhe+8Wre/DrLikfRlPtpQrzjVB4kuadLFYVrISz6ZKnvyqb882JBcGxJe3JEWGWvccaa4KiGi/FrgsK3ntiJeyUQ7XWrlwY1NjeWaNoDzrAbVVVcyWKdKVwyoVCXpfGZy/2EcgYL3A7DFRRDERlIrRs5RQ4pgNJp6NgeTS7+OwPR3YGZTaCo8PY2MzS5H37ciyWf//67s4lV3RONep/uP8FUrQflMWUzcAjwso5//xI4+yyN+DZPgKxi7AxwnQjP6ANO3I2vUBR7fTwKUJktwD+fP3UoKKo4HNR66LIc7aS0poVn+383kcW7wwfYfPhhUGXaZDAUxVIM67imIVMn9VlRsjZwu3eNByugDx/lbxAKTXlY/UZSVt+ENWpJK1OWQ0CM2NEMnjzwYVnPlu0iXzS0vbUnJydgUdmwdEsGqQCpIj7zp12gmzMRZphVcdM33mnMG2C0bm0BvYZyLDHSb2WEVxfMUA8aVirTiiKkdO5O6cZhs3XkNaOrUuPn68pOhOXd3lR3M6dBw5u/rbCH86lQWDRhuRzOSWOkumZOaIGNQDhFk/bYdAkOk91vQb3GYj3QC+rrd5IaAzS7ZqjN4+r5bCP85P2lcMt8eIU3+izMsFvn36zfuOpX3459f7/HI6fHCOvwBtoYEQ0p7ELSOafMlgCw2pk85qbb1S+7VQ+3KNm1jXd7wQyHzlaqMWOmjTGXUum6GZW0ccCoJlRdPQVWH2NrcD1cGRBZGQxomuoE8K5EtDfhfbsYkR8smhvxCUHyIWtOMxCipWf7zMmYW8akhwcjOF9CfIMw5pogArfzAfFJx5v2WZgOGn/wE6RVOlgULoT4XqdmtvcoZRI5LgQDwmBq+HI5V1A1i/oArL4N1jHaihOP695U4oZKlEHyL3qTF0U+Y+mtJMgELYmVb6pPfM5zOQIswXxy/1dV5sqI08VxW5rT/53VGOY5dyi41P8xTA86wJtrewtbxhP9S3IcC+7dvIqgYWaPjYmfyhqksWzRE0trqtNJdnHi2Ivt+dMbIw7fayx6KAM9tPNWrzDWVym7gA/6d23IKDLA6XLJazAdBkCPg48nFXFSomRqyNdB2EeyDt2uTTPUtJ4riTM8iezYfLKsO17/qsHaJvnq30N4j30uj0QOqq9erEywLB68xSzYDKuT3cZRDTr/L8bN9VMLDmWWnP5r4Vf+83b/MfR/Led8wF6ety7ftl1kMEP2W9Na8L5GOgUZFz2HpBpwr5yl3s9iA4nlzRuSi39qzEvLDhzf+7M+cu0hVB916Xl2YPrCq5f33vU3mIHlGeTNKjxTc2WjTKzcB7L5Yswomk1pWBGSlcEl/46+8z7dRvWJmqhDLRLK2PbeO/7AUJe1QVTwj8K1WdAAKVQ+4/NZ78IcRWkufXkoqhjl2pqVsSlRsy+8D9LdlXWY2l8Xpct4vnI/QGh2ogQOwxGTX2GSYrlhxuWLYVdtloK/cFFIMY/fW7Fd+vigs9//8+A+qOGNJPBubQYPbqNeFfXwEd4XaXbWecbsPA9CeenwSHzsoETr1VW4KpyhaQaVBvMygqOukCg4io56lymosPM4eAdPg1HFu3dlnw5ODgn4kLwmoQuGkb7z+xhd5S7u5j/2IDr9tbQIIg0GKEMXtqWI4ej2SmRV5bDOj0Og46r2Q1gqJoUSAeuNDfr9EC8bDZXgGRSuD8u6nRyTmnJvhWrt0CGrn2+ybtijB52R7nLng8vDKCamQB/ok1KAk18eXsC1h7ZClTLSK5ZqG9WpORKlEozeGy9skIiEYPha4YFggZdLbJy8eX2WEvwvomz1ybw+FiXPU5242OM876vIN6veFJKfJD6FpbxjZAGSsKwXRe+2f1trlyuVCvAhTa4TlCQkpuub+E2tZBq5aYCgRo3c+XTMmeD+kry6jW7TODQiE6kUGql9pjj7vuiDB5J+ngrIYU0bwBFuxGTSg0f7/jj+80xMhjBJZL4XIWiGVdKcLwVKMo5SkQXn86SwNmyORETSxes2fIvgpdRSWpOnFvEavMc6H3fQcBNJQZpLKWGo0ZTZTjoeFlZydeG83bMPvUDG271U6phEMU3KTgdQC1vVnIqFAVnz4pitk46sGrNFtAXLenGUcjESyx0+sHrtnvU9fcUxPsFsht8eCWEEZX1xJ4yvkEDGXmFGRn/WrX44J8xYnAvobVVLVYjcKts927lbz/NmX5i9a4EiB+u1RCVGWA2+DxeYZcYy/MV7/4B8R4E2nEYDeCJjAaDBsVAh8N6zICCTqyY4Y1VgYd+n/PTb2wmqfWfvv/EZ6t2XUQrNRAPxDVJRiAoNPG0oaFp9Ga3MYYO8+4vEHBsPdKr89UVtk430Nk3zJYPxHxp23fNnbtrhyYUMpn+5tUDdBLiNdDbux9BQNI43kY1iux8qDbH+x1IDgwKTQDN4SGQiGtv27Kf6mJO5VGjh3v3M4j3oIET2jpNsa3NRtA9sAkb6LABzCso5t7AMOy2HHb3YSMm9FYPjp61AB30POOhbq8PASC2G1qTls/X3jB05yDsl6Wpden13CDvBwKEjFlGkz0trNbO93F07hmT6YZWayL9Hnqz2zstbPbXX1i9XnzJ2/uBAQHZ/HNenp2BpOPSO0rqBk2mevI0Dbrdey3AncMJz/UqRu/0xH72RY8BbZ2tQUCN+CY4RbNhjj1z6yAPjbxGP/aqt/eDB0KGYKMemmC3q9iNm9BNIMfAbPbd3o2E4fH0S969P3qvk/+wF54b7cmgJsFGv/CFsmfOlvAMjyEjnvLuk9HLL4l4+Nmnx4328PBiTGBQw8tzvMfI0SNHjh03btRrLz86zLvPhvtdb24QN4gbxA3iBnGDuEHcIG4QN4gbxA3iBnGDuEHcIG27pDcAAAATSURBVG4QN4gbxA3iBnGD9PX4fzavp2gLgKmeAAAAAElFTkSuQmCC",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Addome floreale & Testa"
    },
    "recommendedWeapons": {
      "classes": [
        "Spada Lunga",
        "Doppie Lame",
        "Spada e Scudo"
      ],
      "element": "Fuoco",
      "elementIcon": ELEMENT_ICON_MAP["Fuoco"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 1,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Copricapo Barina",
          "Busto": "Cotta Barina",
          "Braccia": "Parabraccia Barina",
          "Vita": "Spira Barina",
          "Gambe": "Schinieri Barina"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Resistenza paralisi",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Resistenza paralisi",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Bonus cura",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Bonus cura",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Bonus cura",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Copricapo Barina α",
          "Busto": "Cotta Barina α",
          "Braccia": "Parabraccia Barina α",
          "Vita": "Spira Barina α",
          "Gambe": "Schinieri Barina α"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [
            2
          ],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Resistenza paralisi",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Bonus cura",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Bonus cura",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Resistenza paralisi",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Incursione",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Copricapo Barina β",
          "Busto": "Cotta Barina β",
          "Braccia": "Parabraccia Barina β",
          "Vita": "Spira Barina β",
          "Gambe": "Schinieri Barina β"
        },
        "betaPieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            2,
            1
          ],
          "Vita": [
            2,
            1
          ],
          "Gambe": [
            1,
            1,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Bonus cura",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Bonus cura",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Resistenza paralisi",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Schivata",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 17,
    "name": "Conga",
    "emoji": "🦍",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Congalala",
    "variantSubtitle": "Belva Zannuta Congalala (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 8,
      "H": 36
    },
    "resistances": {
      "fire": -3,
      "water": 1,
      "thunder": 1,
      "ice": -1,
      "dragon": 2
    },
    "huntingNotes": {
      "primaryWeakness": "Fuoco / Ghiaccio",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa & Zampe anteriori"
    },
    "recommendedWeapons": {
      "classes": [
        "Spada e Scudo",
        "Martello",
        "Spadascia"
      ],
      "element": "Fuoco",
      "elementIcon": ELEMENT_ICON_MAP["Fuoco"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 2,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Conga",
          "Busto": "Cotta Conga",
          "Braccia": "Parabraccia Conga",
          "Vita": "Spira Conga",
          "Gambe": "Schinieri Conga"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Fungomante",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Fungomante",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Resistenza fetore",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Resistenza fetore",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Fungomante",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Conga α",
          "Busto": "Cotta Conga α",
          "Braccia": "Parabraccia Conga α",
          "Vita": "Spira Conga α",
          "Gambe": "Schinieri Conga α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [],
          "Braccia": [],
          "Vita": [
            1
          ],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Intimidatore",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Pasto gratuito",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Intimidatore",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Fungomante",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Fungomante",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Pasto gratuito",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Fungomante",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Catena",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Conga β",
          "Busto": "Cotta Conga β",
          "Braccia": "Parabraccia Conga β",
          "Vita": "Spira Conga β",
          "Gambe": "Schinieri Conga β"
        },
        "betaPieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            1,
            1,
            1
          ],
          "Braccia": [
            1
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            2
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Intimidatore",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Intimidatore",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Fungomante",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Fungomante",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Catena",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 18,
    "name": "Balahara",
    "emoji": "🪱",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Balahara",
    "variantSubtitle": "Leviathan delle Dune (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 12,
      "H": 38
    },
    "resistances": {
      "fire": -1,
      "water": 2,
      "thunder": -3,
      "ice": 1,
      "dragon": 1
    },
    "huntingNotes": {
      "primaryWeakness": "Tuono",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Contundente",
      "bestHitzone": "Bocca, Testa & Coda"
    },
    "recommendedWeapons": {
      "classes": [
        "Spada e Scudo",
        "Arco",
        "Lancia"
      ],
      "element": "Tuono",
      "elementIcon": ELEMENT_ICON_MAP["Tuono"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 2,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Balahara",
          "Busto": "Cotta Balahara",
          "Braccia": "Parabraccia Balahara",
          "Vita": "Spira Balahara",
          "Gambe": "Schinieri Balahara"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Resistenza fame",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Rinfodero veloce",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Schivata estesa",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Schivata estesa",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Schivata estesa",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Balahara α",
          "Busto": "Cotta Balahara α",
          "Braccia": "Parabraccia Balahara α",
          "Vita": "Spira Balahara α",
          "Gambe": "Schinieri Balahara α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [],
          "Vita": [],
          "Gambe": [
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Geologo",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Geologo",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Schivata estesa",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Schivata estesa",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Schivata estesa",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Geologo",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Balahara β",
          "Busto": "Cotta Balahara β",
          "Braccia": "Parabraccia Balahara β",
          "Vita": "Spira Balahara β",
          "Gambe": "Schinieri Balahara β"
        },
        "betaPieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            1,
            1,
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            1,
            1
          ],
          "Gambe": [
            1,
            1,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Geologo",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Schivata estesa",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Schivata estesa",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 19,
    "name": "Doshaguma",
    "emoji": "🐻",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Doshaguma",
    "variantSubtitle": "Belva Alfa delle Piane (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 16,
      "H": 48
    },
    "resistances": {
      "fire": -3,
      "water": 2,
      "thunder": -1,
      "ice": -1,
      "dragon": 4
    },
    "huntingNotes": {
      "primaryWeakness": "Fuoco / Tuono",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa & Zampe anteriori"
    },
    "recommendedWeapons": {
      "classes": [
        "Spadone",
        "Lancia",
        "Martello",
        "Spada e Scudo"
      ],
      "element": "Fuoco",
      "elementIcon": ELEMENT_ICON_MAP["Fuoco"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "summaryNote": "Attiva Potenza di Doshaguma (2/4 pz) dopo Scontri di Forza o Offset.",
        "rarity": 2,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Doshaguma",
          "Busto": "Cotta Doshaguma",
          "Braccia": "Parabraccia Doshaguma",
          "Vita": "Spira Doshaguma",
          "Gambe": "Schinieri Doshaguma"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pasto gratuito",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pasto gratuito",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Guarigione",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Estensione oggetti",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Pasto gratuito",
            "level": 1
          }
        ]
      },
      "H": {
        "summaryNote": "Set Bonus Potenza di Doshaguma + Furia del predatore.",
        "rarity": 6,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Doshaguma α",
          "Busto": "Cotta Doshaguma α",
          "Braccia": "Parabraccia Doshaguma α",
          "Vita": "Spira Doshaguma α",
          "Gambe": "Schinieri Doshaguma α"
        },
        "pieceSlots": {
          "Testa": [
            2,
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            1
          ],
          "Gambe": [
            2,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pasto gratuito",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Resistenza stordimento",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Resistenza stordimento",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Forza latente",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Pasto gratuito",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Bonus cura",
            "level": 2
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Doshaguma β",
          "Busto": "Cotta Doshaguma β",
          "Braccia": "Parabraccia Doshaguma β",
          "Vita": "Spira Doshaguma β",
          "Gambe": "Schinieri Doshaguma β"
        },
        "betaPieceSlots": {
          "Testa": [
            2,
            1,
            1
          ],
          "Busto": [
            1,
            1,
            1
          ],
          "Braccia": [
            2,
            1
          ],
          "Vita": [
            2,
            2
          ],
          "Gambe": [
            2,
            1,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pasto gratuito",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Resistenza stordimento",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Resistenza stordimento",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Pasto gratuito",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Bonus cura",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 20,
    "name": "Uth Duna",
    "emoji": "🌊",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Uth_Duna",
    "variantSubtitle": "Predatore Alfa Foresta Scarlatta (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 26,
      "H": 60
    },
    "resistances": {
      "fire": -1,
      "water": 4,
      "thunder": -3,
      "ice": 0,
      "dragon": 0
    },
    "huntingNotes": {
      "primaryWeakness": "Tuono",
      "elementIcon": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAMAAACahl6sAAAABGdBTUEAALGPC/xhBQAAAwBQTFRFAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAAAAAAAAAAAAAAAAAQEBAAAAAQEBAgICAAAAAAAAAQEBAQEBAAAAAAAAAgICAAAAAgICAAAAAAAAAQEBAAAAAAAAAgICAAABAAAAAQEBAAABAAAAAAAAAAAAAAAAAAAAAAAAQ0wVMC8EJx0AysoU3esJcnkEjoMDCQcLPD0VT1gOBwcHrrQFfIAHNTQJMDAQ190AHBQPyNEC8fgOLCAB8fIRlZgEDQ4J6fAAwcgDLScB8f4FdHAL3uUQOzgAv8IKIRwA/P4Rg4MG6/EGyc8KMzcACAAFaW4BJSIAUlIBBgQN7uoJ5egIXl0ANjMBAAQI+foTnqIFFQ4BVEwEj5AE2NoMRUEBLi8ACgkATUUCfHoABAARbGUEqKoDFhQB3eUCEwgA0NkD7fMJCwAA/fgFPTMADQYAHhQA//cLZ2ACcm4A9fcABQAEAAMGSUkAAwMN8vADt7sF9v8AWlUC/f8B+vgA//oK8/kHAAAS8PYB/PoPAgEHAgUAQDsA//oC+P0J//sR//8SBwUABAMJBgAHZWUEBAAM+f8A//sB+v0ABAIABAcACAABAQIE//sI+f8F/PsGBAQA/foA//8PAwIF5OAE//8D+/sD//0N/f8G/P4JAQEGAwAEBAABMTMA//0LAgQA/PsK+vsA//oF/v4A//4EAAAMAwAFAwIA/f0EAAMC//wFNDEAAAAKBgAAAwAI//0J/PwA//8JAAQAAQIAAQADBQUF//8M/vwAAAUA/P4A+v8B//8EAQEAAAEDAwAC//sA//8KBAAAAAAI//8C//4AZmcAAwQD//0H+/8D/f8AAQAF//8HAAAF/f4A/v0FAQIA//wAAAAHDhEAAgABZ2UAAAEC//0DAAMAAwAAAAEF/v8E//8BAQAC//wC/v8B//4B//8F//8A/f8C//0E/v8D//4FAAIAAwMD//0AAAAEAgICAAACAQAAAQEBAAEA//4DAAAA8F155gAAAC90Uk5T7QRdjVh+cKJ5hkiaObMxY5JQuhkg3ypA0s0HqccOwcHd2PIU3d9MAsVGEt9orQCv3+iDAAAdbklEQVR42u2dd3gTV9b/2d1sSE+AkNCrHZtVMr/33d53Uza9V1JIb4QACZ0Ell5MN3GJq2zHnUg2xhY2IyNZtl8JSZYcaS1bkvlJu7FHRhaecRlp2uW+z4ysMeDAEwcBk/fxsfFfIM+HW84953zvmTHI/xEbMwoyCjIKMgoyCjIKMgoyCjIKMgoyCjIKMgoyCjIK8n8A5Pbbpt5z1Wzq1Kk3Tx0XFZCbZsGrZhyEdAuEd0cFZCykuatHEoSwoSE6IPEc5L9aIKTFzyerSR2s82LgPCMBidWRHR3sJRqJdfsONbFBGP4vjA7I+ODgGA9xQADrk0p9B33D7NAhn89X2gQu0SrJEiW5iySjCjJ9moymIUefPSIJZIYZA/UsM9zq8zKYS7YkFu3q6lgPogqCIONl4Q9sEUFYbBcgE7y64VMLYCQAykudWl+yEC0BtQejDIJMlUEIg2etwaT05oNshnPYiECOYRgagktd45ibrAZpPl+0QZDbZvHDMTQipkTAZGBdpLnr3K+OLre7xAzq/nOJVtLBQAjNGVEHQX4+CzZAKG7D+t8+d+wvx/7r8WPD7LXXjn39+O+/vUT74tuPvv1iHeqOPgjyUxlsGVrsvhffMdTYCtvPnGcV+Z0B3N9O9F+inUnxEEWPLGm+DCDInbP4EQkKexetX7jkj8kVinaDX5OrrSAUZ6JspzpPnxkI/bv7coAgd8wWRkT4gbIrnn90W6q1ZqCwKJuwED8qEGTC5LBnDAZhcxKEB3cvPtEX8OOnrEbLjwsE+cnMmMETUDPAMPL5lRuIMn9PIIAX/shAEOSeGEjzuzBgUGVCfXPzh3tP5dT4y20/OhDkRplwfDSXwHo2gfGq313c6Ekhkn98IMj1sQ0Q0kpUqYJuJYZWPbnh9WJj4EcIglw7kYPwM58XJHorm0isO/3pvZ6tP0YQ5K5ZUDwIfwndu5rfeoVwuAJ2uyfT0XcBc6V4bB7XnjMnDIYi4uRRgyRAkJtmc+EjJAdrFypB2mf3PZGcVZRcXnwi+UTrie/8TrUeLSg+1da66nBh5r62XkIaIMjts2kYZmlSMV2fe5kDv3nZ32fd4vL3XMA8h23+4ymWTEdKqstAaKQCgkyfHAPhHyAHu1k5BrZj+toD7z333p+/fu7rC9hz//Xce1//+bmvn/vL8mc35motUgFBkJtlNH+s7/J2HyxlMYyCtU4WrQRNFzCI1lIJrEmuVz79VHlnjUs6IMjYWP531KFeX1VSdz1ZApSlzIVjcIwEeSRJV6qf3ti3f09FsoRAkNtiaQjJXSona3KW6AHKKAFFUhcwN8noyERU/ptso8cSsOFSAkGumwg5FDBuilSSbhD0elUAvdCIsN1en3ph+p88uZrCXn8oU1IgfKwlZCS44fk7IaUXhNAMSDkgAaNOIPVu9dN9kQclNCH7Ydyg7ezsPMp/n8KPuvDyNn9nIe7JTMnvvLIgyJ0yIRN4Vgh8Tq4TQg781s1QJS3VbJIKS/qwqDgCosndX+iwVeTbBy3QGRhwDOApZdaKLdYcReAKgyB3zBYyEsM5whmXIEe6GbnTy7gzSLrqwzJC9Og9FeVEhafzeGvrUeHrVH9vb/lRa7HfgPsLCL//SoMgcyc1RCbSeQNC88lnKGfkpLtEB6vrfB82nt6viYDUWAhcU2EL1Axap6bC5g8MWEPaAn9u25HsKw6CTBkv+24QCGED5ADldNeyOhVz8E9Fnv7e4xEQhQPXnNTWZEaSDS68V2M7rWmvyfS3lxkaiSsPgiC/mDt3Lv/nHJs+Af5NSHaXeEtYdv72A2uO4r1+i7jtBsp6KhrLDLaTJ48KX/9jxFMCthChxTMdIWN59tUAuUBULCRcIGhhdLr5SfIPbRWtVos9OwJyurAzZeeprKWBzrD5cxy5+woVjo17DX77Hk2jZEDixnOQhjRkqt1QtV3+60BxssITyh2IgBhO2v2h5A1LImm9v7xPKnlu9aeLrftCrgLJgMRDJQSAxNLrQZ33yzViTO/X2LcWVpwyVOC52f4NK7zDtjvwVe+R/sCAVEDiZQwDVSVeL1sq7/Kt0e6MgJTvdwUGKhT7tJr2zRs+9WESB5kRo2RKOOh2BuvMGapHW4lW0X8UthO4PdSX3Zj60Io02CRtkBkyDkKOoRoAZu7yrXG5XEfEbTelon8LEbIfT35oiVdPqiQNEh9DQ6CClJllG6gv11g9rWVicmJrAB/ArYdrXA8toTDveiBlkJkxkIOgxN3Asuu3H1jT6yoK9XgiIFp/oB0vM9geepOq7tJRZgmDzJDxfp70OgE7v0n1qMFWpnF5NouHxU474SpqfPZNXwL/VyQ8teJjhF+NeYNYw3bVC/adyS6FpVjMDW/OVVg6k59dWY1WsRhJ10oWZGasmWJMEGKg+SAKvvVHAOzG9rJGA35a4cc1hmdXohwNw9V7OOfWuROmT7iWP5/R0gGJjwUAmiHnpnylKFjT+Lp4ttpp7dcQWgWRojAufdPXEn5ugUP4h+MG4zGJgMyIMQMyIwHKmc/qF2Av9OaIh0TbAFGhcOW4bFvxv69MY5ogxwmJsTk/HwzRwrlLThogM2QcBTNQVE6C5i7shSKPsS0CUoZrjIqQhViWv3SlGyNNwqxqgXN+hpwDIo2pxfsPxpyAUgDOd4N/FVsycdGjW/uPK1L6XCfz/7oyD2PyGBjkUeZMRYZAwlGMBEAE/2GCUA7y0EpmdfaAwp4ixuiny135eFm5/52VTWYz4Nw0DNJwzMyh6J8XunCSAAn7D8jJSYia9KsLCcVRwi6C9GoHcgZO97/zZHM3iaIA44OVOZPOyosL4yEFkEH/Ad0MmF+p/32o0GBoTCbEo0l7YY3f1fbOfV3eJh8ww2aag/Sss/75LcJ4SABkZixMYIAJJaG6mWJeDUUA/qewohxPxds7A/k5tsdeNAu7Fa/CoqFswtkgHCeAUMxXp0/iHuPVAomPTZMzbhh0oz5AqlY/JcYfhdlGba8huzDUaTG+cl9zyWA1goNwzC3IuSMCIyADp0JXC2SmDMoBkwB1oJap07+6Nl/MX1UY/eXZVofHofAvftFZWkULmSII4Zw7keEgEDrBV6dd/T39VwdkhoxLYBgz1AEg9y54tSC/XCzkpGrLjYoeDxEgfvWwDgVqjt93aRgcdOhDmb5BEDP4qt3Ve5VApsXSHONOgEDHJJINm8pCW4+KHh3vzVak2Il9tgcfhlgiBcJKlmDEoQ/VwCL5MPBVG9575mqAxM2MgUFeaabTUagXvFpmzzzcKNY/Ug3WHnunxv/YMRVZgsrJsKBQdOjDQCB4pQ3vvyogM4RktSmoAwwK0jY9Za8obzwjHk3wbIeH0Lhe+VrNkus5oBSW+pipyIVBXm47cipwFUDiY/nfxaFuABK9ab+3lPkN2mQic8h/eIh9/leWo8yXnwGMSYI05ObMGP4xE4Ttlwe5v60TT7nyIDNjgRJSCZTe3aTu9m4Si5whLaHRphrbcEtoj+3l1xYImyvHCSHH5O+qrkZO8dQ/e/29fVccJD6W0/FTS+lmdW75ptdF/6HdYmw82Tbg8BhzQ88sb2bpsGyY54iZIjmQuJkxQGdmTDod+EzXpd+01i5uu4TRr3FYHSn52b2fLHdWqoX8KfwDhHDMXOS7QfgZyl0VkLgZECohk6EEOiq9q+6lbS6PeDTRNGpsDo8nX2P7ZDfmZYODJawGOOYORGogcTNaeIGjSQmgt7Jb+dK2Iz0Osf6hPelwWOz+fcSO35F1OhMqhFEcfb5DHyqzzAnHI1cBJG4mH3hTUAdgYgLl3bTD1bPVUST6jzarx35GQ9z/LpMHyDpneGrB8x36kPEg3FUBmSEc/hKgTudNINM2vW6vcDn6RP9hHHB4/BrXJ+ua18M8jPTRQvl3znXIxUD43feKg8THCFOBUgKqkkr7f+U7/cTxojZxjbQ5UvL3EZ+8ZW5SN6CAdUIONsA5tyGSA4mXUU6KSqRI0Kxm897aEgHY4zjT29ibv6zVGOrMv3fdArHuDrngnKnIxUCEElcp3LFV4dlzxY7x8TLOzLRAqMKcCcD5QZboP2w5RsJgOGLV9Od27njJ5ztLQTBnPHJRkCBfzlZSz/j7bbbeKwMSNzOGTz8rAQDNFFb9VvmQ/ziC2zQaPBRq3DmwdpMzT33WDaPJF/3MMQ0wnDP+pyM51VB2RUB4/+FkoI4/AKZj1evWEmdyIiAFWg2+P2BxbbHtfUlX2Y2dpSCYglx8RPgBgeYDL9cUE61XJGYX/AfVooSU113Cqtbt6FQUiPorW7vG1m5z7bOlvpWH1bJdZ9Xdx90wbtxdF7KfzglrQUyqlzP3hzT2KwAS8R8Aetc7ofuDHTZrTU2WmPYx4BU2R3nbzk3dFEXqK8URCQs9Ln57juNon26RYWMoN+UKgIT9RyIEQbcTpH2wzZ6vqTGKjvD4UY9nf0Hjva9+5oZBrLr5bCXERUGCQugIS/Ur//7U4VVXQPkQ8R8qAEtg2u/KXzdqHEWp4mLv2efx7/TvXd3FqkkM+KrOftLgRTi4cHqF+081WLLBjrdddpBpEym3k6IoDJSmm7gP1p4vGDOm4MuMmtWVI71TVUJiGMBMvu6Muo7338Azn9L0eIhT/1BfJpC4+ImQYWgT1JGfOYHzg21PnQ9SVpRt3fuFu65jhFbP6hJRtxs9CMiO+k/fzsrJL7Y6Ov8BLg9I3MwgxdB81geU1mP6d3f4hymqtXbD5n+5zc0jvq7nO1jLklhlk7MSME71C7bC5CJH/vsJlwdkBp/ahToThFDdQa7bEfAP0+9mDpx4gQLkN9QIDTWxviaQsF2HQS9IZMhNj2TbthD/Zi8HSNy0mCB00joT5U2ggHvdDoW1fZh+dw/xqG9Xkg+M/G6u2UsBgDEkJneioKTy3R1b8a3/IC8DSFw8v+1SJgC9SRQk392BOzoDBeeDtH3opFl3BjnSu7mU+3NA/oFhEymdqUk134fB1xaf2fMPc/RB4mbwt/c43hEmUCBt97Z2gkjBh43IA82cjiMpddcI7dP0pjTSTcndujyvEiVVZAN131Lr5RiRaUE+6OYoHYAUTPvd2tfzNXjxcI37XvxwWzKBZ4ZGaFkPrKjMIFVscz0E3jqso8TH1n68SJ8edZBJE50UfzIhyVq1jty9NloXXuwBDZGdnW955FE10JPypnBuOBzBNPDhcXRB4qZNZJyUTmnKIJ3U58zue1+PFkhf4eZWbaig6NFPaxO9ZpAQVtoGwwH8kBI3SiBx8bTTmcCYAGR8oE6/e4frVLRAFMRa6+G+rF+ra5tMbk6Hhs9cg30AhAJpFEH4+IOiGE4HIfWZXv/4Nld7QbRAArgxx3HiT80gUaXrBnLv4GDQQssKGN2pFTctGITw/5t0kClxmty7d+zDNXi0QFobc/ytf3rel+Z1l3rrgaDfmnljrDC/6OiCCP6Dj2shk8ABsPwT3L8MT40WSLHFn/W2kzlE5kGQUMsACBsmT0fulvF3zs9S3UcBJG5m+MK0CcISjkx7/BNHu8a1J2ojQmieerupmurWAaVOx0A5DE7ic8M3TRJuzwejCDKNFqYqlcFQTpD2l7V7CU1uAe6JFshh19ufQn3HrlIn+g0Aqm44+/ZwvSReFoyEKVEBmTY7/FEkyOuorH/8mc4RWk2IUFQQNcfPB1jmOoH3EeXWnW/4KgFL1gm3AiANZ4s57ptlg/1L+JrKpYLETZstLDiOQzHANu1+RtE6Qkt1Zbv2GK3DjvsD7Zuz/asUyW+kA723OZEcDBNnnVV8v1FoBMBPMZq+RJC4eDpyE+EbjFIvf/CMp2+E1ns64PEMFPjPB9lorGnf4s9dlM5+Qx1Qq72whV+KsnNy9dfKBDHEpfcO4v0HRwtlC04NUPWvig2bT47QtCc2F+8v7xt2l7e4vG8fnrwofbvSTfkOqoT8V4PsvKZNdwkNM3jCSwIJ+4/Bw0IV2O7c/e1HX/xrhLZ69b9e+Pajl5cNi1tcgc6Nf1QnYkwa63Sa9fwONfGa8x+BvzBEBy9xsQ/6Dy58FUwHyC5nlXzEzXTSdSRZ+dozjmEePZNo++P8LtBkYlHnLlBNQzjrO552+gx+egWDt/5wkIj/COdpaJDmY6m0yhF3oDFj39S/9kmW9nwQ15asDb+ldrEwETpJMJ/loOy7aydjZTQMBi9hRAb9RxiEhl3dB9W0mfSNuHWOSb38mbbcYXFLlv+JFYBqagakl6kz16ZD2fUXeJCfTWy4hKkVF/Ef39doYdMf6i50EJCoSY1+oy9dvs1/WCEqsTuLHYctjVn2gSfe3w5Qed2gr6BlF64B3T0Ryu74gSBThPj8uy5KXqwzGUefPRQYbG4CZO27j5T1bT0pijSXEf02m0VheGJJNQYOoGR4HXKyGy/yNDeNvRX5YSA/iYfntgX7Pr3ihpq/hE8CpQtZJXB+sGOjYSA/O19cG31tG3s9mb/8d0sdllCaxztCOghlU39o5nPMxcdD8OZwJJNL8JxnjeDnYGFtB0hft7asf39Bhe2oWH/HC/bb2v/+5naszlxaygIBXXYzcllAbhbcEBzZIgnCczpwVclNoC7vg9ftxjNb8C0usUia4zpes2XpxxgAJU3pPrqD1xDMnoFcHpBJ4b2K40Y2t85pJNbsk1PsS1kexR5/hV9RJh77Gw0Vgb/+rVqPHmhq8jkBBls4OA25TCC3xvwgkODZJImwpHnTxoKeAF5ItLtc4tXWRge+9G9dHUCO5rEmwAAawslTLhcIMuWWG26Yd8O8efPm3TXve9oN8+YF6bOa7YEF3a9uq7Gebstu86doNeKhMSv0zpNk12efYh0YIOtICLlJ05HLBvKD7HZheh0EZJfK162v9q3e5k/BRUngQGOop8KlsVreebJSl8SC8HX3FghnT0CkBTJhUngu7iKB76DbrP7iEe2yfYF+sW5C9ONETm7FY/8NSEpVS3MRjtsRaYHMnRSeVhiZVGpCf9v90d5kose6c6gkV9xbbrTs++pFXV11V2mVsF83QDj7FkRaIFMmCy6Uo0mmFk3zql/Q7CfKtXaHPQLi2Fyg7dv6yn2VZDUJSusZyPGZhVl3ItICmTKZo8OK93o1i3XI12T5czSn2soM4iIPGO05mQ8+XA2oEiCvT8CEI6nsLkRaIMLRDHJ8Ru2QD12v+/Vefw1utRW1ucT8F27xOB48Bj5PUpWW1i8EdbCF44YHUlcbJHw0ExIFrNOr/jDLuozILDuusWlORkCO5u//5L0MPcPWlna7QQsIQhh7KyIxkBmy8N0P/mCjd6uezrLn+IkzhB1fdsYqghAvLwfV4FOSg0ydHqCQm3UdIjGQ8TE05NTAuwCoqwDqe7rXXqbtFe+vZyusGvx0cc0zjztBEgBhVRaEMPZ6RGIgNws9hA6pAKas7OpQv723omagV+yoiRe3GRpDHv/9u1mSOVS/S3D+fOLnNkRiIDfHCqd4ql59EK0G5Ns7CQWemi+OSI7tRGvjMtc/d7MLMijfQoyfgDSEMTciEgO5Z3a4NOMGtdvrMPXbeI5jlQMvMIrX9gps7YqcTz5I6MCwoI/t4oTYZfZURGIgY4XxaOCgGUvQY00P4KkBK16eiosJOU2hPWQ5sa4DeEHQqdJ18eKy4CUEUpcJ5EahnzGfNgILSKX6jeyUYld5v8HmOT4kLc/x7H1Lp6865KsqhZSQTpKNRyQGwjefDM8VyHRx6jdc+/qKNbYUaz8hRoSFe/Dil6B+O1O/0IRRsJTPtsxAJAbys9jBhGoLpEnmwBtFFiLZ1hnoy+w3iPfXHfayTaSeeR7oSbeZUfkgpKf9RGIg18v4DhUoABlsU+3n7y/Cs22aFDHbnprbaSwnDlv2vso4k543ifEjPXk6Ii2QnwsvKiBNB1kVU+1+fxGeg9uIfeIi3+/JtvZ77K0f+RhVs9cszD9+f5s0F5EWyHWycEudJHUzWE++v0FzeBW+1iBqU44fbkstM7YXvqBG00BpJUYPZpIn3YFIC+TaWL4CFIQkW9WCepds0FhrXOWnjGJt0TJgszmOZK2pgg0kMAmXjFsgDMbcgkgL5O6JgxVXHUli+hUbjmhzy08ZiDJxt3IE8EyFdY0PxQA8WKoUVD50cOJNiLRArpkoRKpByHUndOhXPGRbZTC0WntPHxFDW1d/uTb7w+ZKCOTyqtpgt3CbZ+INiLRArpEFI6lhuZdc8oRrVb6rzZ+qxduHmuXZHCeeVitBkGWdYBeK8itddg0iLZBxMqFCKlRJ2cqPH7JbiI2WwkKPzYKLQmZHju03TV3kN6yKrSarQR387orUVQW5k9+vIOgCkG2qr/74l+1G4shhUVti8HjaetsyLXvf9jFKNJwuaeF/RCeQiiLInUKXSdPCpiqgVKJvPqvNNBYPVZ8VjYEjuUW2lKwH1CTGy+0g5HgOWnY9Ii2Qm2bxTxYEvucPuFHs4186LMYtR4daIuxxEDarJtv/gNprJoGejASE0QqkogZyy+ywVt/tU4NqsHIpcbhnT6NNI1Zt/ccNqUcy8Td8ENVTXqwrrOy7eEXqaoDwhW9I881yGICl/e0dzxk8R1GmGRLZdGrxw4pTbxzw/sFMHVKjgOPrBjBmLCItkNsnCfciIeR01Ofkx0vPrEq1FhGagZ5IRNiffWq/pXdROtgFgPPLpirhZBKMuQeRFsiE2bysTfAgToA9+VdbysARG1GO2xxi/cPfuGz/ohUM1g3M+v/4aoWsezQDqaiATJg8eJeFg9BZ+eJj9pSavTUBhcsS0IhizdAe26IVbtJZWksCZj2D8QtkJiItkF9MDkKOBCa4IINt7nrxq5DCUCw2kEw+YuksaCUGamx/PODF8uoH+7Xw1FENpKIAMn1yA+RoE8roWKcJffgxRWZPLoEP3ZZWtDf2nlll3LDiAMUAebhJLn8wuaTK2mUAiYsXbnyRMCkB1LLvvdK47HDIYBCTDP6tRgNRoSCe+DSdRbuVXtjA+/MghJPnIpICiYsXzq9QT6u7zdWvPUb07cm0trWLL4cIEW1bjETyEyu+NMMDVRTKDfajudSKVNRBZoSlDfTnWDeY//CDmdqQx7oXJ0QQbdnpxmX9D71ZCbzKel+CfrCV9OxbEGmBjI+BYbGeCdXnHXswZ58h19CGl7vElwwVFeE5/c++6Sb1Haj8oAkTkkRB2U2ItEDGx8DBPl7NJHj8nyFFq4Mw9PpdW8Rdq02j6P37m+x6Najzdutgi/Durol3ItICuSd2UNhAQ5i0+37LVs3GwJHjnYHCAVE9Gir0P7sSlJieZxmKYpV8awRONg6RFggvYmthmr111aTPtPt+wpHVWBFRkdo0tvJ+7YnWGsPSjyu7MFQYt7CifdatiLRAxvKBVKlPzsJKde279xZ6cEe76/SgbbXv1BpTMi1t76w8QOq7TNygJoXmZl2LSAtkLK/tDqoPUcr6dPW6e4ty7H6DoTAih+05SRQ6LIWhpSuTaiklCIYzikEOxl6HSAvkNhmfL6G/yQNm4F33iH1fT41Dm7LKP2jFqYRNg59Y/OSBqqZdC6Fb0OLwFanrEWmB3CbjhPNuF9nwn+a3sjodngBeYDtxJNKB36Ddagkl/+rFSlKn8ppAQkTRcBsiLRA+US2sXTUgm9/K3lLox9tPulJziwOD5l+VaXEs/u+kOoz0toBBkWZL7FhEWiA/lwXp8Asdm+UdtYv3Fm/c2d4+ECocekld8uairMUP8zLlah0FElnhwCubikgL5LpZg0pYvn+W+ctjf15+7M/H3v3io9UffRGxj1Z/8dL7ThQ4TRBl3Cr+bi0XezMiLZBrJ0J6BErAiJqTG49IC+RuWcvIFMy8GKAFwvg4aYHcKjtXkfx9rAHChklTEEmBXBM7KJr93iMi1Nu5Sb9AJAUybhYXvhY0Er0s5IKXO5AaKcgNE8PJ55Fpymlu9h2IpEDmzaL5DC+E9Eik2ByMvQWRFMiUWZG3Ho1IHH8FAsIRgkyPHfGL5fmZNXEcIjGQQU3DCEFkP0UkB4JM/8XIbS4iQZAfjY2CjIKMgoyCjIKMgoyCjIKMglw++1/6HvfN/jn2dwAAAABJRU5ErkJggg==",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa & Velo acqueo (quando rotto)"
    },
    "recommendedWeapons": {
      "classes": [
        "Spada Lunga",
        "Lama Caricata",
        "Arco"
      ],
      "element": "Tuono",
      "elementIcon": ELEMENT_ICON_MAP["Tuono"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "summaryNote": "Set Bonus Copertura Uth Duna (potenzia difesa mentre usi i Mantelli).",
        "rarity": 4,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Duna",
          "Busto": "Cotta Duna",
          "Braccia": "Parabraccia Duna",
          "Vita": "Spira Duna",
          "Gambe": "Schinieri Duna"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [
            1
          ],
          "Braccia": [
            1
          ],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Forma perfetta",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Manutenzione",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Forma perfetta",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Manutenzione",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Manutenzione",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Mobilità acquatica/fango",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Forma perfetta",
            "level": 1
          }
        ]
      },
      "H": {
        "summaryNote": "Set α/β di fascia Apice per build Forma perfetta e difese Acqua top.",
        "rarity": 7,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Duna α",
          "Busto": "Cotta Duna α",
          "Braccia": "Parabraccia Duna α",
          "Vita": "Spira Duna α",
          "Gambe": "Schinieri Duna α"
        },
        "pieceSlots": {
          "Testa": [
            2,
            1
          ],
          "Busto": [
            3
          ],
          "Braccia": [
            2,
            1
          ],
          "Vita": [
            2,
            1
          ],
          "Gambe": [
            3
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Manutenzione",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Manutenzione",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Mobilità acquatica/fango",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Forma perfetta",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Rinfodero veloce",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Forma perfetta",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Mobilità acquatica/fango",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Forma perfetta",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Manutenzione",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Duna β",
          "Busto": "Cotta Duna β",
          "Braccia": "Parabraccia Duna β",
          "Vita": "Spira Duna β",
          "Gambe": "Schinieri Duna β"
        },
        "betaPieceSlots": {
          "Testa": [
            3,
            2
          ],
          "Busto": [
            3,
            1
          ],
          "Braccia": [
            3,
            1,
            1
          ],
          "Vita": [
            3,
            1
          ],
          "Gambe": [
            3,
            1,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Manutenzione",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Manutenzione",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Forma perfetta",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Rinfodero veloce",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Forma perfetta",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Forma perfetta",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 21,
    "name": "Rompopolo",
    "emoji": "🧪",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Rompopolo",
    "variantSubtitle": "Wyvern Brute del Bacino (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 18,
      "H": 36
    },
    "resistances": {
      "fire": 0,
      "water": -3,
      "thunder": 0,
      "ice": 0,
      "dragon": 1
    },
    "huntingNotes": {
      "primaryWeakness": "Acqua",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Contundente",
      "bestHitzone": "Testa, Lingua & Sacca dorsale"
    },
    "recommendedWeapons": {
      "classes": [
        "Martello",
        "Balestra Leggera",
        "Spada e Scudo"
      ],
      "element": "Acqua",
      "elementIcon": ELEMENT_ICON_MAP["Acqua"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 3,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Rompopolo",
          "Busto": "Cotta Rompopolo",
          "Braccia": "Parabraccia Rompopolo",
          "Vita": "Spira Rompopolo",
          "Gambe": "Schinieri Rompopolo"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Resistenza veleno",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza veleno",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Ampia area",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Rompopolo α",
          "Busto": "Cotta Rompopolo α",
          "Braccia": "Parabraccia Rompopolo α",
          "Vita": "Spira Rompopolo α",
          "Gambe": "Schinieri Rompopolo α"
        },
        "pieceSlots": {
          "Testa": [
            1,
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            1
          ],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Ampia area",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Resistenza veleno",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Resistenza veleno",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Ampia area",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Protezione udito",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Rompopolo β",
          "Busto": "Cotta Rompopolo β",
          "Braccia": "Parabraccia Rompopolo β",
          "Vita": "Spira Rompopolo β",
          "Gambe": "Schinieri Rompopolo β"
        },
        "betaPieceSlots": {
          "Testa": [
            2,
            1
          ],
          "Busto": [
            2
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            1
          ],
          "Gambe": [
            2
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Resistenza veleno",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Ampia area",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 22,
    "name": "Rey Dau",
    "emoji": "⚡",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Rey_Dau",
    "variantSubtitle": "Predatore Alfa Piane Ventose (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 26,
      "H": 60
    },
    "resistances": {
      "fire": 0,
      "water": -2,
      "thunder": 4,
      "ice": -3,
      "dragon": 0
    },
    "huntingNotes": {
      "primaryWeakness": "Ghiaccio / Acqua",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa (Corna Folgore) & Ali"
    },
    "recommendedWeapons": {
      "classes": [
        "Arco",
        "Doppie Lame",
        "Spada Lunga",
        "Spadascia"
      ],
      "element": "Ghiaccio",
      "elementIcon": ELEMENT_ICON_MAP["Ghiaccio"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "summaryNote": "Set Bonus Voltaggio Rey Dau (estende la durata di Forza latente).",
        "rarity": 4,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Rey",
          "Busto": "Cotta Rey",
          "Braccia": "Parabraccia Rey",
          "Vita": "Spira Rey",
          "Gambe": "Schinieri Rey"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [
            1
          ],
          "Vita": [
            1
          ],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Atleta",
            "level": 1
          }
        ]
      },
      "H": {
        "summaryNote": "Tra i migliori set Tuono & Critico dell'Alto Grado (α / β).",
        "rarity": 7,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Rey α",
          "Busto": "Cotta Rey α",
          "Braccia": "Parabraccia Rey α",
          "Vita": "Spira Rey α",
          "Gambe": "Schinieri Rey α"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [
            1,
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            3
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Forza latente",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Schivata estesa",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Massima potenza",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Forza latente",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Resistenza stordimento",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Super resistenza",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Resistenza stordimento",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Massima potenza",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Rey β",
          "Busto": "Cotta Rey β",
          "Braccia": "Parabraccia Rey β",
          "Vita": "Spira Rey β",
          "Gambe": "Schinieri Rey β"
        },
        "betaPieceSlots": {
          "Testa": [
            3
          ],
          "Busto": [
            2,
            1,
            1
          ],
          "Braccia": [
            3
          ],
          "Vita": [
            3,
            1
          ],
          "Gambe": [
            3,
            1,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Schivata estesa",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Massima potenza",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Forza latente",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza stordimento",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Forza latente",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 23,
    "name": "Nerscylla",
    "emoji": "🕸️",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Nerscylla",
    "variantSubtitle": "Temnoceran dei Picchi Gelidi (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 20,
      "H": 38
    },
    "resistances": {
      "fire": -2,
      "water": 2,
      "thunder": -2,
      "ice": 1,
      "dragon": 2
    },
    "huntingNotes": {
      "primaryWeakness": "Fuoco / Tuono",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Contundente",
      "bestHitzone": "Addome & Mantello dorsale"
    },
    "recommendedWeapons": {
      "classes": [
        "Lama Caricata",
        "Spada e Scudo",
        "Balestra Pesante"
      ],
      "element": "Fuoco",
      "elementIcon": ELEMENT_ICON_MAP["Fuoco"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 3,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Nerscylla",
          "Busto": "Cotta Nerscylla",
          "Braccia": "Parabraccia Nerscylla",
          "Vita": "Spira Nerscylla",
          "Gambe": "Schinieri Nerscylla"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Resistenza vincolo",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Resistenza veleno",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Resistenza vincolo",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza sonno",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Agguato",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Nerscylla α",
          "Busto": "Cotta Nerscylla α",
          "Braccia": "Parabraccia Nerscylla α",
          "Vita": "Spira Nerscylla α",
          "Gambe": "Schinieri Nerscylla α"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [
            1
          ],
          "Vita": [],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Resistenza vincolo",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Resistenza veleno",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Resistenza veleno",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Resistenza vincolo",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza sonno",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Senso di Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Resistenza sonno",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Nerscylla β",
          "Busto": "Cotta Nerscylla β",
          "Braccia": "Parabraccia Nerscylla β",
          "Vita": "Spira Nerscylla β",
          "Gambe": "Schinieri Nerscylla β"
        },
        "betaPieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            1,
            1,
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            1,
            1
          ],
          "Gambe": [
            2,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Resistenza vincolo",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Resistenza vincolo",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Mimetizzazione Neopteron",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Resistenza sonno",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 24,
    "name": "Hirabami",
    "emoji": "❄️",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Hirabami",
    "variantSubtitle": "Leviathan Volante Gelido (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 22,
      "H": 38
    },
    "resistances": {
      "fire": -3,
      "water": 2,
      "thunder": -2,
      "ice": 3,
      "dragon": 0
    },
    "huntingNotes": {
      "primaryWeakness": "Fuoco",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "A distanza",
      "bestHitzone": "Testa, Collo & Membrana coda"
    },
    "recommendedWeapons": {
      "classes": [
        "Falcione Insetto",
        "Doppie Lame",
        "Arco"
      ],
      "element": "Fuoco",
      "elementIcon": ELEMENT_ICON_MAP["Fuoco"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 3,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Copricapo Hirabami",
          "Busto": "Cotta Hirabami",
          "Braccia": "Parabraccia Hirabami",
          "Vita": "Spira Hirabami",
          "Gambe": "Schinieri Hirabami"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Guarigione",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Guarigione",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Resistenza ghiaccio",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza ghiaccio",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Resistenza ghiaccio",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Copricapo Hirabami α",
          "Busto": "Cotta Hirabami α",
          "Braccia": "Parabraccia Hirabami α",
          "Vita": "Spira Hirabami α",
          "Gambe": "Schinieri Hirabami α"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [
            1
          ],
          "Braccia": [],
          "Vita": [],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Schivata estesa",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Resistenza ghiaccio",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Forma perfetta",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Schivata",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Resistenza ghiaccio",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Forma perfetta",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Copricapo Hirabami β",
          "Busto": "Cotta Hirabami β",
          "Braccia": "Parabraccia Hirabami β",
          "Vita": "Spira Hirabami β",
          "Gambe": "Schinieri Hirabami β"
        },
        "betaPieceSlots": {
          "Testa": [
            1,
            1
          ],
          "Busto": [
            2
          ],
          "Braccia": [
            1,
            1
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            2
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Resistenza ghiaccio",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Forma perfetta",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 25,
    "name": "Ajarakan",
    "emoji": "🌋",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Ajarakan",
    "variantSubtitle": "Belva Fusa del Bacino (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 24,
      "H": 48
    },
    "resistances": {
      "fire": 3,
      "water": -3,
      "thunder": 1,
      "ice": -2,
      "dragon": 0
    },
    "huntingNotes": {
      "primaryWeakness": "Acqua / Ghiaccio",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Contundente",
      "bestHitzone": "Schiena fusa & Testa"
    },
    "recommendedWeapons": {
      "classes": [
        "Spadascia",
        "Martello",
        "Spadone"
      ],
      "element": "Acqua",
      "elementIcon": ELEMENT_ICON_MAP["Acqua"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 3,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Ajarakan",
          "Busto": "Cotta Ajarakan",
          "Braccia": "Parabraccia Ajarakan",
          "Vita": "Spira Ajarakan",
          "Gambe": "Schinieri Ajarakan"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Spaccamostri",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Bombardiere",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Spaccamostri",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Bombardiere",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Scalatore",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Bombardiere",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza scoppio",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Spaccamostri",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Resistenza scoppio",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Ajarakan α",
          "Busto": "Cotta Ajarakan α",
          "Braccia": "Parabraccia Ajarakan α",
          "Vita": "Spira Ajarakan α",
          "Gambe": "Schinieri Ajarakan α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            1
          ],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Risentimento",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Bombardiere",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Risentimento",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Resistenza scoppio",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Spaccamostri",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Bombardiere",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Spaccamostri",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Resistenza scoppio",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Spaccamostri",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Risentimento",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Ajarakan β",
          "Busto": "Cotta Ajarakan β",
          "Braccia": "Parabraccia Ajarakan β",
          "Vita": "Spira Ajarakan β",
          "Gambe": "Schinieri Ajarakan β"
        },
        "betaPieceSlots": {
          "Testa": [
            2,
            1
          ],
          "Busto": [
            2
          ],
          "Braccia": [
            2,
            1
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            1,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Bombardiere",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Risentimento",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Spaccamostri",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Bombardiere",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Spaccamostri",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Resistenza scoppio",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Spaccamostri",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 26,
    "name": "Nu Udra",
    "emoji": "🐙",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Nu_Udra",
    "variantSubtitle": "Predatore Alfa Bacino Petrolifero (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 26,
      "H": 60
    },
    "resistances": {
      "fire": 5,
      "water": -4,
      "thunder": 0,
      "ice": 1,
      "dragon": 0
    },
    "huntingNotes": {
      "primaryWeakness": "Acqua",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa, Mantello & Tentacoli anteriori"
    },
    "recommendedWeapons": {
      "classes": [
        "Spadascia",
        "Spada Lunga",
        "Lama Caricata",
        "Arco"
      ],
      "element": "Acqua",
      "elementIcon": ELEMENT_ICON_MAP["Acqua"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "summaryNote": "Set Bonus Ribelle Nu Udra (danno extra con Risentimento).",
        "rarity": 4,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Udra",
          "Busto": "Cotta Udra",
          "Braccia": "Parabraccia Udra",
          "Vita": "Spira Udra",
          "Gambe": "Schinieri Udra"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [],
          "Braccia": [
            1
          ],
          "Vita": [
            1
          ],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Pasto veloce",
            "level": 1
          }
        ]
      },
      "H": {
        "summaryNote": "Miglior set contro il Fuoco (+5/pezzo, +25 set) e build Risentimento Lv 5.",
        "rarity": 7,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Udra α",
          "Busto": "Cotta Udra α",
          "Braccia": "Parabraccia Udra α",
          "Vita": "Spira Udra α",
          "Gambe": "Schinieri Udra α"
        },
        "pieceSlots": {
          "Testa": [
            1,
            1
          ],
          "Busto": [
            1,
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            3
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Risentimento",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Contrattacco",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Pasto veloce",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Contrattacco",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Risentimento",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Paravento",
            "level": 2
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Udra β",
          "Busto": "Cotta Udra β",
          "Braccia": "Parabraccia Udra β",
          "Vita": "Spira Udra β",
          "Gambe": "Schinieri Udra β"
        },
        "betaPieceSlots": {
          "Testa": [
            2,
            2
          ],
          "Busto": [
            3,
            1,
            1
          ],
          "Braccia": [
            3,
            1
          ],
          "Vita": [
            3
          ],
          "Gambe": [
            3,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Contrattacco",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Pasto veloce",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Contrattacco",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Risentimento",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Paravento",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 27,
    "name": "Doshaguma G.",
    "emoji": "🛡️",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Guardian_Doshaguma",
    "variantSubtitle": "Doshaguma Guardiano (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 26,
      "H": 48
    },
    "resistances": {
      "fire": -3,
      "water": 2,
      "thunder": -1,
      "ice": -2,
      "dragon": 2
    },
    "huntingNotes": {
      "primaryWeakness": "Tuono / Drago",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Zampe anteriori & Testa (quando cariche di Wylk)"
    },
    "recommendedWeapons": {
      "classes": [
        "Spadone",
        "Lancia",
        "Martello"
      ],
      "element": "Tuono",
      "elementIcon": ELEMENT_ICON_MAP["Tuono"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "summaryNote": "Potenza di Doshaguma + Battito di guardiano.",
        "rarity": 4,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Doshaguma G.",
          "Busto": "Cotta Doshaguma G.",
          "Braccia": "Parabraccia Doshaguma G.",
          "Vita": "Spira Doshaguma G.",
          "Gambe": "Schinieri Doshaguma G."
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [],
          "Braccia": [
            1
          ],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Pelle di ferro",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Maratoneta",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Maratoneta",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Maratoneta",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Pelle di ferro",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Doshaguma G. α",
          "Busto": "Cotta Doshaguma G. α",
          "Braccia": "Parabraccia Doshaguma G. α",
          "Vita": "Spira Doshaguma G. α",
          "Gambe": "Schinieri Doshaguma G. α"
        },
        "pieceSlots": {
          "Testa": [
            2,
            1
          ],
          "Busto": [
            2,
            1
          ],
          "Braccia": [
            1,
            1,
            1
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Resistenza fame",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Atleta",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Pelle di ferro",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Pelle di ferro",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Eroismo",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Resistenza fame",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Atleta",
            "level": 2
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Doshaguma G. β",
          "Busto": "Cotta Doshaguma G. β",
          "Braccia": "Parabraccia Doshaguma G. β",
          "Vita": "Spira Doshaguma G. β",
          "Gambe": "Schinieri Doshaguma G. β"
        },
        "betaPieceSlots": {
          "Testa": [
            2,
            2,
            1
          ],
          "Busto": [
            2,
            2
          ],
          "Braccia": [
            2,
            2,
            1
          ],
          "Vita": [
            2,
            1
          ],
          "Gambe": [
            2,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Atleta",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Eroismo",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Atleta",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 28,
    "name": "Rathalos G.",
    "emoji": "🔥",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Guardian_Rathalos",
    "variantSubtitle": "Rathalos Guardiano (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 26,
      "H": 48
    },
    "resistances": {
      "fire": 3,
      "water": 1,
      "thunder": -2,
      "ice": 1,
      "dragon": -5
    },
    "huntingNotes": {
      "primaryWeakness": "Drago / Tuono",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa, Ali & Coda"
    },
    "recommendedWeapons": {
      "classes": [
        "Spada Lunga",
        "Falcione Insetto",
        "Spadone"
      ],
      "element": "Drago",
      "elementIcon": ELEMENT_ICON_MAP["Drago"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "summaryNote": "Fiamma Rathalos + Punto debole in Basso Grado.",
        "rarity": 4,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Rathalos G.",
          "Busto": "Cotta Rathalos G.",
          "Braccia": "Parabraccia Rathalos G.",
          "Vita": "Spira Rathalos G.",
          "Gambe": "Schinieri Rathalos G."
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [
            1
          ],
          "Braccia": [
            1
          ],
          "Vita": [
            1
          ],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Intimidatore",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Intimidatore",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Intimidatore",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Punto debole",
            "level": 1
          }
        ]
      },
      "H": {
        "summaryNote": "Ottimo set intermedio Alto Grado con Punto debole e Battito di guardiano.",
        "rarity": 6,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Rathalos G. α",
          "Busto": "Cotta Rathalos G. α",
          "Braccia": "Parabraccia Rathalos G. α",
          "Vita": "Spira Rathalos G. α",
          "Gambe": "Schinieri Rathalos G. α"
        },
        "pieceSlots": {
          "Testa": [
            1,
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            1,
            1
          ],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Esperto di sopravvivenza",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Intimidatore",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Intimidatore",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Esperto di sopravvivenza",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Paravento",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Paravento",
            "level": 2
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Rathalos G. β",
          "Busto": "Cotta Rathalos G. β",
          "Braccia": "Parabraccia Rathalos G. β",
          "Vita": "Spira Rathalos G. β",
          "Gambe": "Schinieri Rathalos G. β"
        },
        "betaPieceSlots": {
          "Testa": [
            2,
            2
          ],
          "Busto": [
            2
          ],
          "Braccia": [
            2,
            1,
            1
          ],
          "Vita": [
            2,
            2,
            1
          ],
          "Gambe": [
            2
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Intimidatore",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Paravento",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Paravento",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 29,
    "name": "Seikret G.",
    "emoji": "🪶",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Guardian_Seikret",
    "variantSubtitle": "Seikret Guardiano · Solo Vita (α / β in H)",
    "availablePieces": [
      3
    ],
    "defense": {
      "L": 22,
      "H": 44
    },
    "resistances": {
      "fire": 0,
      "water": 0,
      "thunder": 4,
      "ice": 0,
      "dragon": -3
    },
    "recommendedWeapons": {
      "classes": [
        "Doppie Lame",
        "Arco",
        "Falcione Insetto"
      ],
      "element": "Drago",
      "elementIcon": ELEMENT_ICON_MAP["Drago"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 4,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Vita": "Spira Seikret G."
        },
        "pieceSlots": {
          "Vita": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Vita",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Maestro saltatore",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Vita": "Spira Seikret G. α"
        },
        "pieceSlots": {
          "Vita": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Vita",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Maestro saltatore",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Protezione udito",
            "level": 2
          }
        ],
        "betaPieceNames": {
          "Vita": "Spira Seikret G. β"
        },
        "betaPieceSlots": {
          "Vita": [
            2,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Vita",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Maestro saltatore",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Protezione udito",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 30,
    "name": "Ebano G.",
    "emoji": "🩸",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Guardian_Ebony_Odogaron",
    "variantSubtitle": "Odogaron Ebano Guardiano (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 26,
      "H": 48
    },
    "resistances": {
      "fire": -2,
      "water": -3,
      "thunder": -2,
      "ice": -2,
      "dragon": 4
    },
    "huntingNotes": {
      "primaryWeakness": "Acqua",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa & Zampe anteriori"
    },
    "recommendedWeapons": {
      "classes": [
        "Doppie Lame",
        "Spada Lunga",
        "Lama Caricata",
        "Arco"
      ],
      "element": "Acqua",
      "elementIcon": ELEMENT_ICON_MAP["Acqua"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "summaryNote": "Forza Odogaron ebano + Catena.",
        "rarity": 4,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo d'ebano G.",
          "Busto": "Cotta d'ebano G.",
          "Braccia": "Parabraccia d'ebano G.",
          "Vita": "Spira d'ebano G.",
          "Gambe": "Schinieri d'ebano G."
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            1
          ],
          "Vita": [],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Resistenza sanguinamento",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza sanguinamento",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Resistenza sanguinamento",
            "level": 1
          }
        ]
      },
      "H": {
        "summaryNote": "Fondamentale per build Catena e danni elementali continui.",
        "rarity": 6,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo d'ebano G. α",
          "Busto": "Cotta d'ebano G. α",
          "Braccia": "Parabraccia d'ebano G. α",
          "Vita": "Spira d'ebano G. α",
          "Gambe": "Schinieri d'ebano G. α"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [
            2
          ],
          "Braccia": [],
          "Vita": [
            2
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Catena",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Resistenza sanguinamento",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Catena",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza sanguinamento",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Angelo custode",
            "level": 2
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo d'ebano G. β",
          "Busto": "Cotta d'ebano G. β",
          "Braccia": "Parabraccia d'ebano G. β",
          "Vita": "Spira d'ebano G. β",
          "Gambe": "Schinieri d'ebano G. β"
        },
        "betaPieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            2,
            2
          ],
          "Braccia": [
            2,
            1
          ],
          "Vita": [
            2,
            1
          ],
          "Gambe": [
            2,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Catena",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Angelo custode",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 31,
    "name": "Arkveld G.",
    "emoji": "⛓️",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Guardian_Arkveld",
    "variantSubtitle": "Arkveld Guardiano (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 30,
      "H": 66
    },
    "resistances": {
      "fire": 2,
      "water": 0,
      "thunder": -1,
      "ice": 0,
      "dragon": -4
    },
    "huntingNotes": {
      "primaryWeakness": "Drago",
      "elementIcon": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAMAAACahl6sAAAABGdBTUEAALGPC/xhBQAAAwBQTFRFBAQEAwMDBAQEAAAAAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAAAAAAAAAAAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGyZTOkV2PkBuTFB/eSQ3X2GYTFOLFgoOHgsRKyo3qTVN6lN3kjNNBwoXEBQfQBMcHiI2iTBFtT1YkCpFfSo/pjhRaSYzAgYRbXCmNxEaOD5dThsnbyc4MzhaDA4UkTFFCQYHSRggLhEX7FB3cHfCZmmiW2CTX2WdSU15cnuyaGyrOz5leH3IHwgJ8k91EggIhis+ZW6y0EZnDwIDYx0tU1iEWx0qbnK4P0Nn7UlwBgACrjtVQ0dtCxAeCAEEV1yQbXK2LgsR1EtqJggNxkRk4EtpcXe0MDRTGhwubHCuRkxtFRgoaHK3JitIAAQJBQEA6Udt3EZn5E1td3u/nDNKbHO/bHWtAAAMbXGyv0Beb3W+2UlnBAUMBAQAIyY+5Udr4Ett5kpudHnGcXm/aG+xa3W6BAAD6k5zZ3GvPkJl40xwbHS8BQAAAwAEAwIHa3S1HCEz6Exx20praXSvcHW42U5s4UZpAAAIKi5L4Uxs7Ux0Rkh4AQEGb3i4AgAF5U9x4klq3ExqBAABbHSzBQUF30lo3kpsP0hvbna0JyxBcHi8bHG1aXC5aXKzc3i64klt3EtscHS7aHS02UxqaHC03U1tAAMCbHK7AQIEAQIAdHm8AQADcna/bHS1a3K5AAEEa3OyanO5anG1AgIA3UhpAAECBwAA4EltAQED4Elqc3rBbXS57FByAAICanKzjS9HBAAAAAAFRElzAwMEa3WyAAMAa3S330hpaXGyAAQAbXW34EtranO2AQACanO030hs3EtqbHO3AgABAwID30pqAwAAAQEAAAAEa3O0AAIAAgICAAACAQAAAAEA3kpqAQEBa3K2AAAAxuQ+TgAAAC50Uk5T2dvfwbSUyJstnlRasaKAjL240sQiNdcDywhgd29NhqUcqxY6DidozdtB3t8wAAXSqawAAB3cSURBVHja7Z0JQBPX1oBbW2211rrvWveFyNv63vtf933v676rtS5V3J671qV1X5CCisCjiCICYllkkYeKgAJhk0UCAaVJk4ZgEgh7SCYzw+T+dyYhc5MwJISg/O/nKq7kzv3mnnPuOeeeufOA+39Je6APpA+kD6QPpA+kD6QPpA+kD6RXg4yf3s0ORk2c0htARk2dPLN7HUwGk3oByGQ3PeANmzXNuU+PmfvEWJ4M8B6ZcZ9B5j3UD+gBAPo5Tw4a0+VPD3pkLDC10Y/dV5CJ/WSAogCg9EAvG/5EVz/N0wNz6/fImPsGMu7JfnqaAVD0SGRgThdFfajpk3Rr1oOHZt4nkOkDQCLQw6HAL3pWKOrxLn1+Zr9Eip0R2MWcWfcFZNYcwKgHw0Lp4R/1o7tkRidSyIwwvbg9cR9ABvIoGS1PjI7QQPRfJ3Slh2EU/XFkRijQb+q9Bpk2lAeVgwLGe6qX0XcU/mlAF7qY4gYQEAreDPg33rAZ9xRk3nD6/smM16faeeAd7YK6T6A7QEnoiaWcVXnnQAaNNl+fJDwoDOMzI4Hj6oJoDGZUhJQBkmwmEAkbPv2egUA1NyupJkgCZPFBHoyYQAs80tFORs5hNEsCyGaPIIkHMjGj594jkAlzKGBeybDmZlIUpOHr6X9qlskcVvdZtCjpQVO8B0GK+CQ7I5RTJE6ADHFDOABFkEp5kAdpMqCysY528zCNAW+ERiLCAOCbrTD9y/C59wBkMo9Z+9ovzNdogEYoEdGSRQ+i3yAHJcvNaB9IEQk81kgQHaFdhdGjehwEcsiQZQzIlQINppRjxqVRRukdVPeJetp8U3pMKZCQSqUSAIslZfjIHgaZDH1uaPBZ0RIA4WJCqRRS7YvCnEcd6miqnll9gFIT1AqEQszc4ftGuz50Ro+CTODRko16SErh288sWYxJGIlg/MfJDq6GiYyjiQkF8jefeWUxqiMUrfEP9yTIrH5mBiHgx0v8tDnK17J+jTz8l4WsVIwd46DNYpoW+2Bf1oWn981vVcarmxFd6aLf1SWQQTx2IVaSQpIvD1r8ctaKi97Hnn4HWQfGO7Iatn+/aN362LNnvf0Pb5AneqhJvrO+cFdARo1GnCM5qPDgKxfvC/QP99x9zP8viKI6IBRT5rR/u9+6b/f4hHi3xH67jmzyyCljRYziTe8ZkGmzGT0wNYk8x0O48NWQtNJLcZv2BL6DhhX21X2WWUTxD9dnZXj6hGWs8PxAwI8/Ze4H2sYR43oE5OFEgOq5jBRueCnEuzTr0qXdpciMwGZ/KZlKsTNS7h0XWHo3zjMkaxmpXMPOCPzxSE+A9H/QInrAlcSGjSsiL6Wvv303Ky7kG9SJtZ9HeMjcj8e6QO+2Y/WRF495+vgs+0FuEZ7wxrseZLwbMw1m2Tol/PDwj1m7s9KyvL3T6hd8g5rProBUfJjmnXE2o608fI9nYOASIcshg4Z+9EhXg4wcDSwCU1C07vBHlzZl1f+4PisrbP2Fb9j/aZbZB5lt7kn9YeDFrPCMlvSw8GO7V2QtQ3SE/nrS1SBmc5mjFgEN4cef/9ICn/Twmoz69LttbWc/+ifqLNm3m2w8A970z2hJSmtrKy1ta6uJjFymVHqcgu606X95g1wLMsGt/bprRCSh54MNK2ND1vt4RzZ0BDKxCyBEOwjdamoi17+dKxThmNmtd9RyOQbyKM98YSEB50S58NULIWfDAi+2ldan325pO3vhn6jVsgsyhu0PPI+AQJIF3z6PaZQEG59MdiXIYPa6GhBfRCpffLq8NCwrqaHhNg1Sk24JYje4Gsd+L/G8f0NLUn2DiaRt94qN8700MjZi7DfTdSCPIalNAUauwV4LuRuW5VPqGWeckZqkC/tQH3yIvQ5nsPEM8YElSEas/8rFEjLH3JuDi4kjIOPGAuTCIr7wA58fN4VfvFgaFhnuWZ9eYwNiVxqmsP1pPrjQ0JJlBin1Cft2wYs/sD4XTI8/6iqQyajYqPnCDRsDPTf9WBNeE9bmnVV/tqatph4FAcCu3zoTEdW3LzS0QRDaaNEg4WFZ4ReWkBhyXwa6CGTKHAqZkXy+YF9sRtiluIzSY2GeafVOgTzKfq/ECBJnAmnL8s5o+HHjOhKZYd4814A8wSThMCHmIZSXqcncJRc847zL22W6pSUjLSk99h8UEJEkRTTRKTu7Uj2dHSa5zL+0wae+pb2/8Ky23ZE/rhTyNXylnlBq6IsPdAnIlOGM3yMKwigNqZEo528MLG0rT28zk8SVW4HYv/BcbpDyszWRGcfWLwEyDUxskK10ROo20hUgQ2i5gvknDUbqCWGT5JWP6ve01IdZgCTF/qMZjomkQBNNbdevmISALPFvQ0ECPSMj19d/dHg+FhQk0gA546hMcAHIuNntPq+IFBE/YOvW14dHtqVZg6yUwawnBCFot9FuImUQChJCg7DdZbTcDSv9MeQd0osGIZmrDx/TfZDxxmyAnoTzAUiM/GZF4Nm7pZE+CEhakk/syvcJJn9L0N9sF2Q8Yhle829pQ0BKw9LDA+vDYzfOV1I5uF7CzEjipO6DDNYbsxp8EE8QcuUGz/DY9eGRnhdRkHqfkJfe1xBmeznYblILAXnHv6U0iQWpyciCpjAyzP81UqnGqSDGXiZO7TbITB7jT+tBkUYj18h/+MuKrN0ZPns8a1iQrHBLEGA/aJ+AuCjvXKBBzP1tKq33Ka2v8Tz20nylugzOMJVIW+Bp3QWZyCwhMH5WC2EuDVu48ce4hothuyPjOgCh2kPEYXYNiJ71FN5ZYQHieTE8PSvp0qaGkLeVp3IIOoMJry4b312QoeZASiZR8om397RZtfr0ep+w+sDDC2Eeuokkm+gIdajdpYn13bBXYjfFlfqUmu+L6fezgf8QKIP5hHFDSTa4myDTzIGDlgiCqaxnYq1BkkwgfwMiQJhAHrIb/7OhJvaNJUh78wncuIF/ii8xbmOB2TO6B/IYm2zQBJGa+d9G2szIWRMIwYAw5neAPWs5EKAgl+LqbUG822KXYPF+EuPON6AmdQ/kCcTlIYBg2YUkW5Byn/RyGoQkNAwIvLC92zeVjf7Jb0I6BimNfVWIxxPMBj78Obl7IA+zCxe/jPB65kKWjWidLa+HIBv/rmkHAfZBkECN/M2fBmmw7jctrmX9Bj7cdwHG2oqh3QKZMZwVAXlR88KNxzoASatPTztmCWLPWD6MrCO/hVxq6ACkPOxS7DIMyqupQsSeAX7AUXc7F2ip5+trznKCSBAQe07eMCSx9AwNUm8DktR2KeQ3DMbujPnX6+0pSecgc/VmO0n4ScnXfj2WxAHy7d8lwAhCD3GmXaPOriNcILcvrVi5kKDNLzMGakh3QFBXAsixlbGRng1Wra2tIa4hI85zA4zpyHhjGp2yE5yOGYHoyL7Y9KSMTVnW/UKTnO6zjpCabc3U7oD0R+4cQS48fCwyq8Wmlda0ldbsXtcOQn9int0kCita+/YklZdeqrfuteFuWlLgByDG/H0jugMyGLmgpunN9d53s25bt5rbNS0tNaVGENJYY2NnY2MGAkLAnYm0mk0+1t3GXUyrCXkF8zNf307lUecgD7EcJAhaFnuxNN12Ru62tEDH4kOoHgwIbWbsbJNPY1MAEGRPeXmb7Yxk3C5vOfYqxu6X2Lk7nYKMmY2swKTmlacvtYXVWLW4OOa3SAhC0CDMSmzHwoxEQKiVULTiNqVb9tpSE1bjU7Pn8JoK9hsfcx5kCkBKNUjJvj2722zMb0NpG1yVSyM/BO0gwO4uImLVAUGDZGxKt+437mxSQ823G3JYkMnOg8xDN3bA4sN7LtWU37Vqt+GPixfDj70JlYiMFzmU/EWSKEDy0rG0tJZNPtb9XoQmwDv9eaRGZarTIOPmUuweVbxmYcavsb9+9GuH7cICMwjtHE2wm0Qxy9aawws+uuD/q791jwv8/WMXPL0EKUMd4TQInaGl2MKADa/89vJvL/7Wcfvn39bQixfJyJa9xQtJooDFrz0De33xZesO4T++vO/FD4Tsd44e5yzINHQ5VGJkIpHrhRFWjWQaJl+jgTktgIkY9CfsBgfsDfISCgWYQGjdrwSD4Y+QVCLbLiOdBUF1EgjXwBwKLDOLb/Kz+MEumM1NwDgjdrO1s1DRisf5orKcIut+1+B8fpk6nl1HZM1znQVBdRIU4UVwR5rki6wabmpEU5NxuaHsJ7YmsJJPqHP4eLwfbt2tqMnPTy3i85GsvP4xZ0EmIeYe5OB+8fGAr2y1ahKmaTQUu6lM2cs+TNajHhwRJBRqBNb9yvUeQgkQISPo3IR0BjIIBeGLcopwdX68xqoBYFVp5YBf1F+PLrQCL0yOYdb9Qp3ElBiJbrtPdhZkFlrOJIQFlBqNxIO0aiL6C2P+wE7J7M5BHkc6DpJICFLupbHuV0hHuVDxEJBHnF4Q0VtNKuFQ4ahxq+Zn0lL6/5jgmvbjhzscsoMyUVlRhVqttu5XnSMqU/vJypAhTHUJiDo/X9sEoqSETRMwv+YCCscrQCtz9zo3+agvCmJi8gUCMvigda9SHPYrULNuPNAPc82MwC84Slxr3aQxWm2MVAv/H6+oaFeTzl3uAWg8Qstia5FNtyL2su2t0yyTwyAYrQdQasgOWy5tdvEKczVK5yHicAQEfrhCGwVyrXuE9yUqCifl6BhmuAIEx+FIZQSBczQgg1/mMvlOY4dxo5EJgbJDaYM1Xtb9CQgg1WqjtOgYprhER6Au5OcTrQRHwytw42wwJdmTHI2rQIwa2l9CI7HuT0PkykkqOAYtDZnpCpAfvFrB0YMRZdYiUIEXFVVANQ/W4pTpiQO9nYDkUYCGutqj0rKyqIPW/R6NkBaViQikWlOvH+UKEECKtn7/++/wp037Bf78/D0aRA/DFspuEcdcFITcTvdq2+2qVfCfL0vRxxioua4AkUoPns/7+uMTdzpsx7/eGgVBWkGFsdCq00XYwvXh7/z66+MnThy37jHv+PGv9646yFotOwLruLKT2svXq+t0BqumE+vE8LcrZ8iYUyTZmq9nvMZOF+HxSGk9wL6qVNU2Joht+q29Vpv67yKAgsy6FyAv5J6iQdRG8/ukgxtvEOTPJ67VNioK7ILYiaBdAUL/25XL2KlTuUVAbRT/YZ3XtiCitetTCFJpH4T+yJB7AXKezFfnSgGzkUhRnZaV90d1ZPUnP5+uK9TVOQLyRE+CFOiMIO/SIFrAJLH1nW8sTEX7fWHbrSqdAyA0S/+eBSlgQJaXVRCtcEZMmbDO4uthSDgCtuT9HKDLFp+2CwJXqYFj7gHI50U4QUZQGpP8d2Lyx4yVmUWLkv3nxM8BimzdDUdAqHH3AGRpFFzcIIhRsvTj7SRnTCiyxLXZ2QcUhZUKR0SLmtGDIHQrMTRWfnaU0Ai0XrjRL9d3opczGdQoeRHZGhz8Hvx4I92BfWWnOtU8l4F8uZrUEFoSp+xGc0yxFhVD4nJCHfU/lY0GWwoXgwBHQeBQKg+9QGmIHICbVuEBnaYCYCq2CTIThHbVlUp4GxobDY4siJ358a4CaUzdIm2CUZIptqJGc7vcjzAZZYLCtWqvXWuNIAbHQEbeA5ATvx8k4EOFFe3PZkzqtLyFoggtHqPO3e4LRauxI+nqUNln9jQIHMaVta/D6jQR3r4vzuk2ThvOPLcn0IIogtxyp8RBZWfM77weBGlk5sNguLVtK/QAcbxdMd1GcSd+6ceT9VoYdAYvvVJS4uCM0CCj7gHIjr2XZSSGVxifMqGfge5YuOADNczDsDAqVwtWb6s1lJQ4ZrXoaXYJiAC/fE5x7TsDR7tx5/Mo6PtqkWfGnrRd3gdNbX9OIRimEQ9uuXmLqz+d4fSivH9bRIid+gsOgwCvnMvnogsOcV349JFPnhOAChF6C+eMfWTiqCkzaA9pzIwp02c9PtYNvTM5R9ee4wQRVxZU532ldT0INDOXs09eu8p14ZMpeVug9SWRyzL1fvDEkLEPPTRigKkSQ88m/HLIM6mhJ7lBfKtTXQRisT/SSkjP3zxZxzkjJxWpn76OCZD0uZ451CKRWf6AsaQEcXsFpJT/59QSzhkpoEGWa5tcAWKxYwUEUZeP7FBxzkh26KHU8xjZbLXDQAOgT5mxM6LEzvgmn9vBrSMFteeWu2ZGpqAcFQR+ee+1unNcF94fWnzz02dJNXpeC2UyNkaxsiQipPy/nlBUcc9I5umSvOWuUfYZaEiqJfRnkqMVnFarse70jtR3jxKosutlptxj+5kEbJUsyI+4fE61I0DF1Z/KUFe7961gl4jWOPTRdamAjPhrcgEnSGj2jeIjb2wXIJelWF0xH83Dgrz3VHTmlepQrv4UjXWZV3e6RrTGzUW3yKCLt3Xz/tCTCf/K/u6ArbXJLqjSZacufZ1Qa3Pgnk8u4GgwN42LgDo4YlXqzwEHFPttkxkqlbigQLxtf23qKkDiFm68kyC02TLfRCw4nzj6Vd6t2tDiq1erbGU7uzigJPvIgVVksBTk4lEkFwjIAV5Amkief+PcoujQ5BQbs6tS+OpUKt13io8/fVbWatnPdCdBZqKpX2mMAFv96cfVoQeKrxbY+o6ni8WF2Sl5m7dEYc0xiQKcm0OmkYGi5z7Ly045ea3AxgrqVHBKfMXilCuHfgJEDu4SELT0oQLPF2DKnZt/VlQlGL67ajOAqoTGwsarhUcOXcbIUxpCwAWCe2nif8CeXXp8UfXJRSfFyTbWSqGDc6Iq2HHnrYhmidoSxElfC1bL6pHH14l8Cjv4/YmfDSWFhVcTrAdQXFIoLk4Wp9zcthPD1MEEFwgJCC/i4Od7b50OrardUWmzwIrFKl9flU5x569HyXwBwC2U3Uk3Hm72sSB4riAmmMSf+yR1f4qq0HDI1u4bdAHJxQUlx7edl5PaYC6QVi3AXv/luk4RHVClyuwgxIW6rirwTf1yOyBypXoLcw5mOguCVINqW+GGFUjUbvnkZmHytZMl1gOohEPIrFVU6SpTkt/KkUVwW62cg3/aeyQh2bekUicWV9vcEJWvTuerit5SRAiwKFxiESGOdBZkKOtSBMNqE7j7Fpyz9LohNOCkjbUpUYkbU/an1B3Q7f84+vujnDqiJnf9slecoLh6/UjK1eSqWut+fFUK+CP6r14HJSSGRUnQdcl5kMHAVAKA5M9Xf3IlVJV5nWshK1aVlEQnf/rH/3C1P65NUJU0ijl9tuyAUNWRp96zvQV6MNTZvJb7LDfmBEaAnL4hOPhT8f6AaM6BKHSNhSUJm7+4ydG+OJCgysxUJXB93lB1RZF9YLutaMLjNSc7XS7r/jiz/4T6FvDRwFXHb1UFMOJUYjuOZB00apmKYh1HM1zPTjE0FhdzujpVVSl7z2MdrUNDna/7dZ8xQg+AhWhJCOWutcdVB7hAiuGMVFY2ius4WmFhYfb1RkUxt2gu+no5RnoBm7Ijt+ndAHGfPoeeDxkrW/ECLfbcl/urSjgGElDQmJlpKCy81VGrvXUrQaHQwc2hAi6Q6kVfLz0qpWzXId4Q9+6AwPNGaW1HKhXyvfTk5UNXOOMInbiRzudWcbTi0OIERYEqk+vzyXeeWk1GRNlwUIPduwcC1URPH3plXhi1gnyALU+urOQYSYmuQOyr4IwzoJqIIYiOE+SN7Vh+s1ZpDWLvhBT7IDMGWJxQg5ExGgG2689XKg0lHSdPdcUJCQkKbvNaSM8aJ0j2CyLgp8Ywa8Gyd9aKA8+zT+cxqp6ILiay99d+Ib5VkFnJGRh1tdVWhxakFNTt/5+jWspY9cW6JvDS/d27D+I+i2e0XIlU+2lkMDGy+rPUgh3XDuhcBaIKPX2r5Obmd49KcT0QWKyDDp3r5NApHP15Fse1MX/Etn5yc9HmgKuuAqk6rVAdSX2Lr8Xp5BFeYREyO3DSlmPnojxMr+6y9gysKS/107bogMpsV4HodlTvyFuVk8s8q4fjOHqGEM+Bs88cA5k2wOQ9JprlVpNTdHlbdmGKq0CyDUfylkfhdPktzcE+NwKv6ZozH5gGT22TGY+CNSWqwKkYgJ3fdrPKVSCK68nLd2ExMa0CmkNm4SuOcR2I+2NzjOdMJrZLFwlOEYKd25Jdpuyp/xbBaBqniw7xZpRjtENn7jh8UNiQB9u9YKPtkuf6+WnkO10mWvvf5ZPxMRVyOjsA5Yr1tRw8mMrxo9se51nGJa0UvGTw1kXRlSnfJWSerMysLMwUJzgsasliuBVcUBx6S5VwNbuyIAWuH3rr9YOefN4QdxeD0I9zIkd/ttIgFdrg7U99XAvzCCkKhSHTcM7g67BORFdmZsJsXGHotZOZxz85Y7N+GJ815j3u7nKQaSMsZoQu9M2pwInnlp64caPkkAom1QyFKUccBamsFOtUlYWF5ypvBJxYux1u8uZYrB+m48KHubseBJ6ZjM4Ifcdg7bUHuQumiFR1hSUw/2EocVhnVJmKBEVmYco1Rfbe74+SGr31+sGkvcdO6QkQ97kPAuu5h4knL/L8lz/fKCxs1EGvVuwoSGYjrMZpvF5y48TmLaSAAaAqUBAaZfQ89x4BcR/kRqHFkvCmUWVep+KJM2tPqMSZjSpdscNOpC46s6TRVxF94qkzxJoYsMu4fiBZc5me4nXhzPMuHpM7fg5yIUblvaQxhBf2+p8OfJGQWWgQJzgKElAAw8jizQd+eRaTqfOlJLN+6NH1HLh15QUYXT24eBYPzRrCHxqiCNb/VxB/WPtFJR1rOGx+oWkozPvsD4SMj5FSuuK6gpYrdv3Q8ya69yAIDH0B+ngiewTbs19tu1JdFVpnuP7doWQF597gtVrDvw4dKtx/si4gevPn221zJaYXHIB+Q9x7FIQ+hBnKFWWbQYw6s3TzFcMBRfZ+g7iYK06pzS4p1hVm14X6Htn72c5dpG1wTgsVfUZu1zicOW59As8U+1rAeGFQU84/tfdk9bVrdSVXObexE+qqb1UrrkWnvrF8NS7P7XhDiAJd5XDqAPyJbqatZ5SELFITXtrVb21Lrb4RXaXgDLi2Jd9adCM5Onvp1jIvSX5+hzniRMCb4H4PQMwaj5Ic1BIaTTCJrV617eMdodGcC+P1zOjq2uRPt0TsqtBIfsiPsM3wwp9uE93vCQgksdERKe7lBR+HiRJIt3++7cQRTpCUlCN5b7z7LElqI+BTYkRwRyrCc+LFQ06+tmP8aMoKBUKQmBcOR0eWbf38y2jOUo8rX/5pu5bMzVfTW7atRAczMtqZt1o5+yKVSXOsQPzgqx7KoL+CwQweuWvnG5wz8sX3u0iJB9xmJOVYmTbGVtEHzHO/hyDu04ebwhPL8/CBSC0gcWJrQEcFl0xdV94vGE7YJtspY4WBnjfYuVfCOP+OnpljmeCXWRz1bIyN2QG5xgViLHzu19/J4XTjrUnThtH5bfqFXDL0mSkjiKKrM2IshnrQ6RdAdeuFXLCuL9F0Jr7MEuSMoqszwkzKgFHu9wUEvrDOVPrDipYJpLirMwJnljdwnPt9AmEWeZnZz0NAkrs8I81zxndnJN19+97c2cCyxI8BEXCDcM2I28Pde6lit9+HOGUYT4aSGEFe6OqMdN25cjUIPHCvn6x9uwHKGK4mYJj1E2f1KDMjlsVDcON58Ez3+w/iPukB41t7mKLFroLQN2H2+O4PwiVvcZ0C7bDMuJjITCCcm6V11jOi5w2c5t5LQOh3WxmFiwL2QKxnRD90rktG4Kr36o6abXqdoAnkhKMgw8e59yoQ+nVOzPsdTSB3HBWtse69DORJUyGoPZAbvR/E+L7KroLM7oUzwtjgCKAPJuSX7/zL1IqZlpBA/0pXB4Ve+V1O5svIXg+iFQCYQz1/vL0aqBq2WthOn6Z/ra6+8fHvZWQ+6P0gcIjBp7Q79542NTh2FSSpPm0iyj7+ixT8XwBphccLqYPPf3G1vX13jm3XU/M27/0+GDS14r0ehBDIYUblvZ/OmNrOnefZtuXdt7766icMgkh7PQjM8sCjJ/Gi9hNnMEwOT8/C4CsTmbPqsIiDWmjVQESvBwnGSYFHPJC3nziDnGsUFRUllcphMisGJ2N6/4zkwFKC4BjzOVzsXoopywIfQIioIHuzjlDAmdYH0gdipz3eB9IH0gfy/wSEAhaJOkdbr4sQBxorW7tMMvy/BWREbwOZMmrevFGPzutye7S3gdzv1gfSB9IH0gfSB9IH0gfSB9IL2/8CcT9/xLss6boAAAAASUVORK5CYII=",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Lame-catena sulle ali & Testa"
    },
    "recommendedWeapons": {
      "classes": [
        "Spada Lunga",
        "Lama Caricata",
        "Spadone",
        "Lanciafucile"
      ],
      "element": "Drago",
      "elementIcon": ELEMENT_ICON_MAP["Drago"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "summaryNote": "Vitalità dell'Arkveld guardiano (cura rompendo Ferite) + Punto debole & Frustata.",
        "rarity": 4,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Arkveld G.",
          "Busto": "Cotta Arkveld G.",
          "Braccia": "Parabraccia Arkveld G.",
          "Vita": "Spira Arkveld G.",
          "Gambe": "Schinieri Arkveld G."
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [],
          "Braccia": [
            1
          ],
          "Vita": [
            1,
            1
          ],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Resistenza malus",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Resistenza malus",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Resistenza malus",
            "level": 1
          }
        ]
      },
      "H": {
        "summaryNote": "Set fondamentale Endgame: Punto debole Lv 5 + Frustata + cura sulle Ferite.",
        "rarity": 8,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Arkveld G. α",
          "Busto": "Cotta Arkveld G. α",
          "Braccia": "Parabraccia Arkveld G. α",
          "Vita": "Spira Arkveld G. α",
          "Gambe": "Schinieri Arkveld G. α"
        },
        "pieceSlots": {
          "Testa": [
            1,
            1
          ],
          "Busto": [],
          "Braccia": [
            1
          ],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Spaccamostri",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Frustata",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Resistenza malus",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Punto debole",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Resistenza malus",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Frustata",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Assorbi elementi",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Assorbi elementi",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Punto debole",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Arkveld G. β",
          "Busto": "Cotta Arkveld G. β",
          "Braccia": "Parabraccia Arkveld G. β",
          "Vita": "Spira Arkveld G. β",
          "Gambe": "Schinieri Arkveld G. β"
        },
        "betaPieceSlots": {
          "Testa": [
            3,
            1
          ],
          "Busto": [
            3
          ],
          "Braccia": [
            1,
            1,
            1
          ],
          "Vita": [
            2,
            1
          ],
          "Gambe": [
            2,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Spaccamostri",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Resistenza malus",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Punto debole",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Frustata",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Assorbi elementi",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Punto debole",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 32,
    "name": "Tonante G.",
    "emoji": "🌩️",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Guardian_Fulgur_Anjanath",
    "variantSubtitle": "Anjanath Folgore / Tonante Guardiano (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 48
    },
    "resistances": {
      "fire": -1,
      "water": -1,
      "thunder": 2,
      "ice": -3,
      "dragon": -2
    },
    "huntingNotes": {
      "primaryWeakness": "Acqua / Ghiaccio",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa, Ali nasali & Coda"
    },
    "recommendedWeapons": {
      "classes": [
        "Spada Lunga",
        "Lama Caricata",
        "Spadascia",
        "Martello"
      ],
      "element": "Ghiaccio",
      "elementIcon": ELEMENT_ICON_MAP["Ghiaccio"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "2 pezzi conferiscono Tempra di Anjanath tonante (barra vigore extra per Massima potenza).",
        "rarity": 6,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo tonante G. α",
          "Busto": "Cotta tonante G. α",
          "Braccia": "Parabraccia tonanti G. α",
          "Vita": "Spira tonante G. α",
          "Gambe": "Schinieri tonanti G. α"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [
            2
          ],
          "Braccia": [
            1
          ],
          "Vita": [
            1,
            1
          ],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Tempra di Anjanath tonante",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Istigatore",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Coalescenza",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Tempra di Anjanath tonante",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Massima potenza",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Coalescenza",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Tempra di Anjanath tonante",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Massima potenza",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Tempra di Anjanath tonante",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Massima potenza",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Tempra di Anjanath tonante",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Coalescenza",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Super resistenza",
            "level": 2
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo tonante G. β",
          "Busto": "Cotta tonante G. β",
          "Braccia": "Parabraccia tonanti G. β",
          "Vita": "Spira tonante G. β",
          "Gambe": "Schinieri tonanti G. β"
        },
        "betaPieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            2,
            1,
            1
          ],
          "Braccia": [
            2,
            2
          ],
          "Vita": [
            2,
            2
          ],
          "Gambe": [
            2,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Tempra di Anjanath tonante",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Istigatore",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Tempra di Anjanath tonante",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Massima potenza",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Tempra di Anjanath tonante",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Massima potenza",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Tempra di Anjanath tonante",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Tempra di Anjanath tonante",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Coalescenza",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Super resistenza",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 33,
    "name": "Lingotto",
    "emoji": "🧱",
    "ranks": [
      "L",
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Forgia Pesante in Dragonite (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 16,
      "H": 44
    },
    "resistances": {
      "fire": -2,
      "water": 0,
      "thunder": 3,
      "ice": -1,
      "dragon": 0
    },
    "recommendedWeapons": {
      "classes": [
        "Lancia",
        "Lanciafucile",
        "Balestra Pesante"
      ],
      "element": "Tuono",
      "elementIcon": ELEMENT_ICON_MAP["Tuono"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "rarity": 3,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo lingotto",
          "Busto": "Cotta lingotto",
          "Braccia": "Parabraccia lingotto",
          "Vita": "Spira lingotto",
          "Gambe": "Schinieri lingotto"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Paravento",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Resistenza stordimento",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Paravento",
            "level": 1
          }
        ]
      },
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo lingotto α",
          "Busto": "Cotta lingotto α",
          "Braccia": "Parabraccia lingotto α",
          "Vita": "Spira lingotto α",
          "Gambe": "Schinieri lingotto α"
        },
        "pieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            1,
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            1,
            1,
            1
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Angelo custode",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Paravento",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Resistenza stordimento",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Paravento",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Risentimento",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 34,
    "name": "Ipermetallo",
    "emoji": "⚒️",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Alta Lega / Ipermetallo (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 44
    },
    "resistances": {
      "fire": 0,
      "water": -1,
      "thunder": -2,
      "ice": 3,
      "dragon": 0
    },
    "recommendedWeapons": {
      "classes": [
        "Spada e Scudo",
        "Lancia",
        "Spadascia"
      ],
      "element": "Attacco Fisico",
      "elementIcon": ELEMENT_ICON_MAP["Attacco Fisico"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo in ipermetallo α",
          "Busto": "Cotta in ipermetallo α",
          "Braccia": "Parabraccia in ipermetallo α",
          "Vita": "Spira in ipermetallo α",
          "Gambe": "Schinieri in ipermetallo α"
        },
        "pieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            2
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Resistenza stordimento",
            "level": 3
          },
          {
            "piece": "Testa",
            "name": "Spaccamostri",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pelle di ferro",
            "level": 3
          },
          {
            "piece": "Busto",
            "name": "Spaccamostri",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Resistenza scoppio",
            "level": 3
          },
          {
            "piece": "Braccia",
            "name": "Spaccamostri",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Bombardiere",
            "level": 3
          },
          {
            "piece": "Vita",
            "name": "Mobilità acquatica/fango",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Antisussulto",
            "level": 3
          },
          {
            "piece": "Gambe",
            "name": "Resistenza sanguinamento",
            "level": 3
          }
        ]
      }
    }
  },
  {
    "id": 35,
    "name": "Battaglia",
    "emoji": "⚔️",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Corazza da Guerra della Gilda",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 44
    },
    "resistances": {
      "fire": 2,
      "water": -1,
      "thunder": -1,
      "ice": 0,
      "dragon": 0
    },
    "recommendedWeapons": {
      "classes": [
        "Spadone",
        "Spada Lunga",
        "Lanciafucile"
      ],
      "element": "Attacco Fisico",
      "elementIcon": ELEMENT_ICON_MAP["Attacco Fisico"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo da battaglia α",
          "Busto": "Cotta da battaglia α",
          "Braccia": "Parabraccia da battaglia α",
          "Vita": "Spira da battaglia α",
          "Gambe": "Schinieri da battaglia α"
        },
        "pieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            2
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Super resistenza",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Resistenza fame",
            "level": 3
          },
          {
            "piece": "Busto",
            "name": "Resistenza sonno",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Pasto gratuito",
            "level": 3
          },
          {
            "piece": "Vita",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Estensione oggetti",
            "level": 3
          },
          {
            "piece": "Vita",
            "name": "Resistenza vincolo",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Maratoneta",
            "level": 3
          },
          {
            "piece": "Gambe",
            "name": "Atleta",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 36,
    "name": "Dober",
    "emoji": "💀",
    "ranks": [
      "H"
    ],
    "materialIconType": "bone-white",
    "variantSubtitle": "Set Cerimoniale d'Ossa Colossali (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 56
    },
    "resistances": {
      "fire": -2,
      "water": 0,
      "thunder": -1,
      "ice": -1,
      "dragon": 4
    },
    "recommendedWeapons": {
      "classes": [
        "Martello",
        "Spadone",
        "Arco",
        "Corno da Caccia"
      ],
      "element": "Drago",
      "elementIcon": ELEMENT_ICON_MAP["Drago"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 7,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Dober α",
          "Busto": "Cotta Dober α",
          "Braccia": "Parabraccia Dober α",
          "Vita": "Spira Dober α",
          "Gambe": "Schinieri Dober α"
        },
        "pieceSlots": {
          "Testa": [
            3
          ],
          "Busto": [
            3,
            2
          ],
          "Braccia": [
            3
          ],
          "Vita": [
            3,
            1
          ],
          "Gambe": [
            2,
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Maratoneta",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Super resistenza",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Maratoneta",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Fungomante",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 37,
    "name": "Damasco",
    "emoji": "🏛️",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Forgia Regale in Gracium (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 56
    },
    "resistances": {
      "fire": 4,
      "water": -2,
      "thunder": 0,
      "ice": 0,
      "dragon": 0
    },
    "recommendedWeapons": {
      "classes": [
        "Spadone",
        "Lama Caricata",
        "Lanciafucile",
        "Arco"
      ],
      "element": "Attacco Fisico",
      "elementIcon": ELEMENT_ICON_MAP["Attacco Fisico"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Set iconico Alto Grado per Forma perfetta, Bonus difesa e protezione da malus.",
        "rarity": 7,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Damasco α",
          "Busto": "Cotta Damasco α",
          "Braccia": "Parabraccia Damasco α",
          "Vita": "Spira Damasco α",
          "Gambe": "Schinieri Damasco α"
        },
        "pieceSlots": {
          "Testa": [
            3,
            1
          ],
          "Busto": [
            2,
            2
          ],
          "Braccia": [
            3,
            1
          ],
          "Vita": [
            3,
            2
          ],
          "Gambe": [
            3
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Angelo custode",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Bonus cura",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Bonus cura",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Estensione oggetti",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 38,
    "name": "Putrefatto",
    "emoji": "☠️",
    "ranks": [
      "H"
    ],
    "materialIconType": "bone-white",
    "variantSubtitle": "Morte / Putrefatto (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 44
    },
    "resistances": {
      "fire": 3,
      "water": 2,
      "thunder": -2,
      "ice": 3,
      "dragon": 4
    },
    "recommendedWeapons": {
      "classes": [
        "Spadascia",
        "Falcione Insetto",
        "Spada Lunga"
      ],
      "element": "Drago",
      "elementIcon": ELEMENT_ICON_MAP["Drago"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Cervello putrefatto α",
          "Busto": "Muscolo putrefatto α",
          "Braccia": "Mani putrefatte α",
          "Vita": "Budella putrefatte α",
          "Gambe": "Tallone putrefatto α"
        },
        "pieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            2
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            2,
            1
          ],
          "Gambe": [
            2,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Intimidatore",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Resistenza stordimento",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 39,
    "name": "Kunafa",
    "emoji": "🏜️",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Vesti dei Pastori delle Piane (Testa/Busto/Vita)",
    "availablePieces": [
      0,
      1,
      3,
      4
    ],
    "defense": {
      "H": 44
    },
    "resistances": {
      "fire": 1,
      "water": 1,
      "thunder": 4,
      "ice": 1,
      "dragon": 1
    },
    "recommendedWeapons": {
      "classes": [
        "Corno da Caccia",
        "Spada e Scudo",
        "Arco"
      ],
      "element": "Tuono",
      "elementIcon": ELEMENT_ICON_MAP["Tuono"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Copricapo Kunafa α",
          "Busto": "Mantello Kunafa α",
          "Vita": "Fascia Kunafa α",
          "Gambe": "Gambali Kunafa α"
        },
        "pieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            2
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Ampia area",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Gregario",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pasto gratuito",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Gregario",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Pasto veloce",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Gregario",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Ampia area",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Gregario",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 40,
    "name": "Azuz",
    "emoji": "🔥",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Abiti della Forgia Everforge",
    "availablePieces": [
      0,
      1,
      4
    ],
    "defense": {
      "H": 44
    },
    "resistances": {
      "fire": 4,
      "water": 1,
      "thunder": 1,
      "ice": 1,
      "dragon": 1
    },
    "recommendedWeapons": {
      "classes": [
        "Martello",
        "Lanciafucile",
        "Spadone"
      ],
      "element": "Fuoco",
      "elementIcon": ELEMENT_ICON_MAP["Fuoco"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Copricapo Azuz α",
          "Busto": "Grembiule Azuz α",
          "Gambe": "Pantaloni Azuz α"
        },
        "pieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            1,
            1
          ],
          "Gambe": [
            2,
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Massima potenza",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Eroismo",
            "level": 3
          },
          {
            "piece": "Gambe",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Geologo",
            "level": 3
          }
        ]
      }
    }
  },
  {
    "id": 41,
    "name": "Suja",
    "emoji": "🎎",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Fascia della Vetta degli Accordi (Vita)",
    "availablePieces": [
      3
    ],
    "defense": {
      "H": 44
    },
    "resistances": {
      "fire": 1,
      "water": 1,
      "thunder": 1,
      "ice": 4,
      "dragon": 1
    },
    "recommendedWeapons": {
      "classes": [
        "Spada e Scudo",
        "Spada Lunga",
        "Lancia"
      ],
      "element": "Attacco Fisico",
      "elementIcon": ELEMENT_ICON_MAP["Attacco Fisico"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Fascia di Suja α famosissima per Angelo custode Lv 3 e 3 slot gioielli.",
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Vita": "Fascia Suja α"
        },
        "pieceSlots": {
          "Vita": [
            2,
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Vita",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Angelo custode",
            "level": 3
          }
        ]
      }
    }
  },
  {
    "id": 42,
    "name": "Sild",
    "emoji": "🕯️",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Vesti dei Custodi di Wyveria",
    "availablePieces": [
      0,
      1
    ],
    "defense": {
      "H": 44
    },
    "resistances": {
      "fire": 1,
      "water": 1,
      "thunder": 1,
      "ice": 1,
      "dragon": 4
    },
    "recommendedWeapons": {
      "classes": [
        "Corno da Caccia",
        "Spada e Scudo",
        "Balestra Leggera"
      ],
      "element": "Drago",
      "elementIcon": ELEMENT_ICON_MAP["Drago"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Cappuccio Sild α",
          "Busto": "Cappotto Sild α"
        },
        "pieceSlots": {
          "Testa": [
            2,
            1,
            1
          ],
          "Busto": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Botanico",
            "level": 3
          },
          {
            "piece": "Busto",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Ampia area",
            "level": 4
          }
        ]
      }
    }
  },
  {
    "id": 43,
    "name": "Kut-Ku",
    "emoji": "🐦",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Yian_Kut-Ku",
    "variantSubtitle": "Yian Kut-Ku (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 36
    },
    "resistances": {
      "fire": 3,
      "water": 0,
      "thunder": -2,
      "ice": -4,
      "dragon": 2
    },
    "huntingNotes": {
      "primaryWeakness": "Acqua / Ghiaccio",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Contundente",
      "bestHitzone": "Testa & Ventre"
    },
    "recommendedWeapons": {
      "classes": [
        "Martello",
        "Spada e Scudo",
        "Balestra Leggera"
      ],
      "element": "Acqua",
      "elementIcon": ELEMENT_ICON_MAP["Acqua"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Set iniziale Alto Grado con Istigatore, Atleta e Forza latente (α / β).",
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Kut-Ku α",
          "Busto": "Cotta Kut-Ku α",
          "Braccia": "Parabraccia Kut-Ku α",
          "Vita": "Spira Kut-Ku α",
          "Gambe": "Schinieri Kut-Ku α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            1
          ],
          "Vita": [],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Atleta",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Resistenza fuoco",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Resistenza fuoco",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Bonus cura",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Atleta",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Bonus cura",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Kut-Ku β",
          "Busto": "Cotta Kut-Ku β",
          "Braccia": "Parabraccia Kut-Ku β",
          "Vita": "Spira Kut-Ku β",
          "Gambe": "Schinieri Kut-Ku β"
        },
        "betaPieceSlots": {
          "Testa": [
            2,
            1
          ],
          "Busto": [
            2
          ],
          "Braccia": [
            2,
            1,
            1
          ],
          "Vita": [
            1
          ],
          "Gambe": [
            2,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Atleta",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Bonus cura",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Bonus cura",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 44,
    "name": "Gypceros",
    "emoji": "💡",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Gypceros",
    "variantSubtitle": "Wyvern Lampo Velenoso (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 36
    },
    "resistances": {
      "fire": -4,
      "water": 3,
      "thunder": 4,
      "ice": -1,
      "dragon": 1
    },
    "huntingNotes": {
      "primaryWeakness": "Fuoco",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Cresta, Testa & Coda"
    },
    "recommendedWeapons": {
      "classes": [
        "Spada e Scudo",
        "Doppie Lame",
        "Arco"
      ],
      "element": "Fuoco",
      "elementIcon": ELEMENT_ICON_MAP["Fuoco"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Set da resistenza con Risentimento Lv 4, Super resistenza e Maratoneta.",
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Gypceros α",
          "Busto": "Cotta Gypceros α",
          "Braccia": "Parabraccia Gypceros α",
          "Vita": "Spira Gypceros α",
          "Gambe": "Schinieri Gypceros α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [],
          "Vita": [
            1
          ],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Attacco a sorpresa",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Resistenza veleno",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Risentimento",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Resistenza veleno",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Maratoneta",
            "level": 2
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Gypceros β",
          "Busto": "Cotta Gypceros β",
          "Braccia": "Parabraccia Gypceros β",
          "Vita": "Spira Gypceros β",
          "Gambe": "Schinieri Gypceros β"
        },
        "betaPieceSlots": {
          "Testa": [
            1,
            1
          ],
          "Busto": [
            2
          ],
          "Braccia": [
            1
          ],
          "Vita": [
            2,
            1
          ],
          "Gambe": [
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Risentimento",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Maratoneta",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 45,
    "name": "Rathian",
    "emoji": "👑",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Rathian",
    "variantSubtitle": "Regina della Terra (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 38
    },
    "resistances": {
      "fire": 2,
      "water": 0,
      "thunder": -2,
      "ice": 0,
      "dragon": -3
    },
    "huntingNotes": {
      "primaryWeakness": "Drago / Tuono",
      "elementIcon": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAMAAACahl6sAAAABGdBTUEAALGPC/xhBQAAAwBQTFRFBAQEAwMDBAQEAAAAAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAAAAAAAAAAAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGyZTOkV2PkBuTFB/eSQ3X2GYTFOLFgoOHgsRKyo3qTVN6lN3kjNNBwoXEBQfQBMcHiI2iTBFtT1YkCpFfSo/pjhRaSYzAgYRbXCmNxEaOD5dThsnbyc4MzhaDA4UkTFFCQYHSRggLhEX7FB3cHfCZmmiW2CTX2WdSU15cnuyaGyrOz5leH3IHwgJ8k91EggIhis+ZW6y0EZnDwIDYx0tU1iEWx0qbnK4P0Nn7UlwBgACrjtVQ0dtCxAeCAEEV1yQbXK2LgsR1EtqJggNxkRk4EtpcXe0MDRTGhwubHCuRkxtFRgoaHK3JitIAAQJBQEA6Udt3EZn5E1td3u/nDNKbHO/bHWtAAAMbXGyv0Beb3W+2UlnBAUMBAQAIyY+5Udr4Ett5kpudHnGcXm/aG+xa3W6BAAD6k5zZ3GvPkJl40xwbHS8BQAAAwAEAwIHa3S1HCEz6Exx20praXSvcHW42U5s4UZpAAAIKi5L4Uxs7Ux0Rkh4AQEGb3i4AgAF5U9x4klq3ExqBAABbHSzBQUF30lo3kpsP0hvbna0JyxBcHi8bHG1aXC5aXKzc3i64klt3EtscHS7aHS02UxqaHC03U1tAAMCbHK7AQIEAQIAdHm8AQADcna/bHS1a3K5AAEEa3OyanO5anG1AgIA3UhpAAECBwAA4EltAQED4Elqc3rBbXS57FByAAICanKzjS9HBAAAAAAFRElzAwMEa3WyAAMAa3S330hpaXGyAAQAbXW34EtranO2AQACanO030hs3EtqbHO3AgABAwID30pqAwAAAQEAAAAEa3O0AAIAAgICAAACAQAAAAEA3kpqAQEBa3K2AAAAxuQ+TgAAAC50Uk5T2dvfwbSUyJstnlRasaKAjL240sQiNdcDywhgd29NhqUcqxY6DidozdtB3t8wAAXSqawAAB3cSURBVHja7Z0JQBPX1oBbW2211rrvWveFyNv63vtf933v676rtS5V3J671qV1X5CCisCjiCICYllkkYeKgAJhk0UCAaVJk4ZgEgh7SCYzw+T+dyYhc5MwJISg/O/nKq7kzv3mnnPuOeeeufOA+39Je6APpA+kD6QPpA+kD6QPpA+kD6RXg4yf3s0ORk2c0htARk2dPLN7HUwGk3oByGQ3PeANmzXNuU+PmfvEWJ4M8B6ZcZ9B5j3UD+gBAPo5Tw4a0+VPD3pkLDC10Y/dV5CJ/WSAogCg9EAvG/5EVz/N0wNz6/fImPsGMu7JfnqaAVD0SGRgThdFfajpk3Rr1oOHZt4nkOkDQCLQw6HAL3pWKOrxLn1+Zr9Eip0R2MWcWfcFZNYcwKgHw0Lp4R/1o7tkRidSyIwwvbg9cR9ABvIoGS1PjI7QQPRfJ3Slh2EU/XFkRijQb+q9Bpk2lAeVgwLGe6qX0XcU/mlAF7qY4gYQEAreDPg33rAZ9xRk3nD6/smM16faeeAd7YK6T6A7QEnoiaWcVXnnQAaNNl+fJDwoDOMzI4Hj6oJoDGZUhJQBkmwmEAkbPv2egUA1NyupJkgCZPFBHoyYQAs80tFORs5hNEsCyGaPIIkHMjGj594jkAlzKGBeybDmZlIUpOHr6X9qlskcVvdZtCjpQVO8B0GK+CQ7I5RTJE6ADHFDOABFkEp5kAdpMqCysY528zCNAW+ERiLCAOCbrTD9y/C59wBkMo9Z+9ovzNdogEYoEdGSRQ+i3yAHJcvNaB9IEQk81kgQHaFdhdGjehwEcsiQZQzIlQINppRjxqVRRukdVPeJetp8U3pMKZCQSqUSAIslZfjIHgaZDH1uaPBZ0RIA4WJCqRRS7YvCnEcd6miqnll9gFIT1AqEQszc4ftGuz50Ro+CTODRko16SErh288sWYxJGIlg/MfJDq6GiYyjiQkF8jefeWUxqiMUrfEP9yTIrH5mBiHgx0v8tDnK17J+jTz8l4WsVIwd46DNYpoW+2Bf1oWn981vVcarmxFd6aLf1SWQQTx2IVaSQpIvD1r8ctaKi97Hnn4HWQfGO7Iatn+/aN362LNnvf0Pb5AneqhJvrO+cFdARo1GnCM5qPDgKxfvC/QP99x9zP8viKI6IBRT5rR/u9+6b/f4hHi3xH67jmzyyCljRYziTe8ZkGmzGT0wNYk8x0O48NWQtNJLcZv2BL6DhhX21X2WWUTxD9dnZXj6hGWs8PxAwI8/Ze4H2sYR43oE5OFEgOq5jBRueCnEuzTr0qXdpciMwGZ/KZlKsTNS7h0XWHo3zjMkaxmpXMPOCPzxSE+A9H/QInrAlcSGjSsiL6Wvv303Ky7kG9SJtZ9HeMjcj8e6QO+2Y/WRF495+vgs+0FuEZ7wxrseZLwbMw1m2Tol/PDwj1m7s9KyvL3T6hd8g5rProBUfJjmnXE2o608fI9nYOASIcshg4Z+9EhXg4wcDSwCU1C07vBHlzZl1f+4PisrbP2Fb9j/aZbZB5lt7kn9YeDFrPCMlvSw8GO7V2QtQ3SE/nrS1SBmc5mjFgEN4cef/9ICn/Twmoz69LttbWc/+ifqLNm3m2w8A970z2hJSmtrKy1ta6uJjFymVHqcgu606X95g1wLMsGt/bprRCSh54MNK2ND1vt4RzZ0BDKxCyBEOwjdamoi17+dKxThmNmtd9RyOQbyKM98YSEB50S58NULIWfDAi+2ldan325pO3vhn6jVsgsyhu0PPI+AQJIF3z6PaZQEG59MdiXIYPa6GhBfRCpffLq8NCwrqaHhNg1Sk24JYje4Gsd+L/G8f0NLUn2DiaRt94qN8700MjZi7DfTdSCPIalNAUauwV4LuRuW5VPqGWeckZqkC/tQH3yIvQ5nsPEM8YElSEas/8rFEjLH3JuDi4kjIOPGAuTCIr7wA58fN4VfvFgaFhnuWZ9eYwNiVxqmsP1pPrjQ0JJlBin1Cft2wYs/sD4XTI8/6iqQyajYqPnCDRsDPTf9WBNeE9bmnVV/tqatph4FAcCu3zoTEdW3LzS0QRDaaNEg4WFZ4ReWkBhyXwa6CGTKHAqZkXy+YF9sRtiluIzSY2GeafVOgTzKfq/ECBJnAmnL8s5o+HHjOhKZYd4814A8wSThMCHmIZSXqcncJRc847zL22W6pSUjLSk99h8UEJEkRTTRKTu7Uj2dHSa5zL+0wae+pb2/8Ky23ZE/rhTyNXylnlBq6IsPdAnIlOGM3yMKwigNqZEo528MLG0rT28zk8SVW4HYv/BcbpDyszWRGcfWLwEyDUxskK10ROo20hUgQ2i5gvknDUbqCWGT5JWP6ve01IdZgCTF/qMZjomkQBNNbdevmISALPFvQ0ECPSMj19d/dHg+FhQk0gA546hMcAHIuNntPq+IFBE/YOvW14dHtqVZg6yUwawnBCFot9FuImUQChJCg7DdZbTcDSv9MeQd0osGIZmrDx/TfZDxxmyAnoTzAUiM/GZF4Nm7pZE+CEhakk/syvcJJn9L0N9sF2Q8Yhle829pQ0BKw9LDA+vDYzfOV1I5uF7CzEjipO6DDNYbsxp8EE8QcuUGz/DY9eGRnhdRkHqfkJfe1xBmeznYblILAXnHv6U0iQWpyciCpjAyzP81UqnGqSDGXiZO7TbITB7jT+tBkUYj18h/+MuKrN0ZPns8a1iQrHBLEGA/aJ+AuCjvXKBBzP1tKq33Ka2v8Tz20nylugzOMJVIW+Bp3QWZyCwhMH5WC2EuDVu48ce4hothuyPjOgCh2kPEYXYNiJ71FN5ZYQHieTE8PSvp0qaGkLeVp3IIOoMJry4b312QoeZASiZR8om397RZtfr0ep+w+sDDC2Eeuokkm+gIdajdpYn13bBXYjfFlfqUmu+L6fezgf8QKIP5hHFDSTa4myDTzIGDlgiCqaxnYq1BkkwgfwMiQJhAHrIb/7OhJvaNJUh78wncuIF/ii8xbmOB2TO6B/IYm2zQBJGa+d9G2szIWRMIwYAw5neAPWs5EKAgl+LqbUG822KXYPF+EuPON6AmdQ/kCcTlIYBg2YUkW5Byn/RyGoQkNAwIvLC92zeVjf7Jb0I6BimNfVWIxxPMBj78Obl7IA+zCxe/jPB65kKWjWidLa+HIBv/rmkHAfZBkECN/M2fBmmw7jctrmX9Bj7cdwHG2oqh3QKZMZwVAXlR88KNxzoASatPTztmCWLPWD6MrCO/hVxq6ACkPOxS7DIMyqupQsSeAX7AUXc7F2ip5+trznKCSBAQe07eMCSx9AwNUm8DktR2KeQ3DMbujPnX6+0pSecgc/VmO0n4ScnXfj2WxAHy7d8lwAhCD3GmXaPOriNcILcvrVi5kKDNLzMGakh3QFBXAsixlbGRng1Wra2tIa4hI85zA4zpyHhjGp2yE5yOGYHoyL7Y9KSMTVnW/UKTnO6zjpCabc3U7oD0R+4cQS48fCwyq8Wmlda0ldbsXtcOQn9int0kCita+/YklZdeqrfuteFuWlLgByDG/H0jugMyGLmgpunN9d53s25bt5rbNS0tNaVGENJYY2NnY2MGAkLAnYm0mk0+1t3GXUyrCXkF8zNf307lUecgD7EcJAhaFnuxNN12Ru62tEDH4kOoHgwIbWbsbJNPY1MAEGRPeXmb7Yxk3C5vOfYqxu6X2Lk7nYKMmY2swKTmlacvtYXVWLW4OOa3SAhC0CDMSmzHwoxEQKiVULTiNqVb9tpSE1bjU7Pn8JoK9hsfcx5kCkBKNUjJvj2722zMb0NpG1yVSyM/BO0gwO4uImLVAUGDZGxKt+437mxSQ823G3JYkMnOg8xDN3bA4sN7LtWU37Vqt+GPixfDj70JlYiMFzmU/EWSKEDy0rG0tJZNPtb9XoQmwDv9eaRGZarTIOPmUuweVbxmYcavsb9+9GuH7cICMwjtHE2wm0Qxy9aawws+uuD/q791jwv8/WMXPL0EKUMd4TQInaGl2MKADa/89vJvL/7Wcfvn39bQixfJyJa9xQtJooDFrz0De33xZesO4T++vO/FD4Tsd44e5yzINHQ5VGJkIpHrhRFWjWQaJl+jgTktgIkY9CfsBgfsDfISCgWYQGjdrwSD4Y+QVCLbLiOdBUF1EgjXwBwKLDOLb/Kz+MEumM1NwDgjdrO1s1DRisf5orKcIut+1+B8fpk6nl1HZM1znQVBdRIU4UVwR5rki6wabmpEU5NxuaHsJ7YmsJJPqHP4eLwfbt2tqMnPTy3i85GsvP4xZ0EmIeYe5OB+8fGAr2y1ahKmaTQUu6lM2cs+TNajHhwRJBRqBNb9yvUeQgkQISPo3IR0BjIIBeGLcopwdX68xqoBYFVp5YBf1F+PLrQCL0yOYdb9Qp3ElBiJbrtPdhZkFlrOJIQFlBqNxIO0aiL6C2P+wE7J7M5BHkc6DpJICFLupbHuV0hHuVDxEJBHnF4Q0VtNKuFQ4ahxq+Zn0lL6/5jgmvbjhzscsoMyUVlRhVqttu5XnSMqU/vJypAhTHUJiDo/X9sEoqSETRMwv+YCCscrQCtz9zo3+agvCmJi8gUCMvigda9SHPYrULNuPNAPc82MwC84Slxr3aQxWm2MVAv/H6+oaFeTzl3uAWg8Qstia5FNtyL2su2t0yyTwyAYrQdQasgOWy5tdvEKczVK5yHicAQEfrhCGwVyrXuE9yUqCifl6BhmuAIEx+FIZQSBczQgg1/mMvlOY4dxo5EJgbJDaYM1Xtb9CQgg1WqjtOgYprhER6Au5OcTrQRHwytw42wwJdmTHI2rQIwa2l9CI7HuT0PkykkqOAYtDZnpCpAfvFrB0YMRZdYiUIEXFVVANQ/W4pTpiQO9nYDkUYCGutqj0rKyqIPW/R6NkBaViQikWlOvH+UKEECKtn7/++/wp037Bf78/D0aRA/DFspuEcdcFITcTvdq2+2qVfCfL0vRxxioua4AkUoPns/7+uMTdzpsx7/eGgVBWkGFsdCq00XYwvXh7/z66+MnThy37jHv+PGv9646yFotOwLruLKT2svXq+t0BqumE+vE8LcrZ8iYUyTZmq9nvMZOF+HxSGk9wL6qVNU2Joht+q29Vpv67yKAgsy6FyAv5J6iQdRG8/ukgxtvEOTPJ67VNioK7ILYiaBdAUL/25XL2KlTuUVAbRT/YZ3XtiCitetTCFJpH4T+yJB7AXKezFfnSgGzkUhRnZaV90d1ZPUnP5+uK9TVOQLyRE+CFOiMIO/SIFrAJLH1nW8sTEX7fWHbrSqdAyA0S/+eBSlgQJaXVRCtcEZMmbDO4uthSDgCtuT9HKDLFp+2CwJXqYFj7gHI50U4QUZQGpP8d2Lyx4yVmUWLkv3nxM8BimzdDUdAqHH3AGRpFFzcIIhRsvTj7SRnTCiyxLXZ2QcUhZUKR0SLmtGDIHQrMTRWfnaU0Ai0XrjRL9d3opczGdQoeRHZGhz8Hvx4I92BfWWnOtU8l4F8uZrUEFoSp+xGc0yxFhVD4nJCHfU/lY0GWwoXgwBHQeBQKg+9QGmIHICbVuEBnaYCYCq2CTIThHbVlUp4GxobDY4siJ358a4CaUzdIm2CUZIptqJGc7vcjzAZZYLCtWqvXWuNIAbHQEbeA5ATvx8k4EOFFe3PZkzqtLyFoggtHqPO3e4LRauxI+nqUNln9jQIHMaVta/D6jQR3r4vzuk2ThvOPLcn0IIogtxyp8RBZWfM77weBGlk5sNguLVtK/QAcbxdMd1GcSd+6ceT9VoYdAYvvVJS4uCM0CCj7gHIjr2XZSSGVxifMqGfge5YuOADNczDsDAqVwtWb6s1lJQ4ZrXoaXYJiAC/fE5x7TsDR7tx5/Mo6PtqkWfGnrRd3gdNbX9OIRimEQ9uuXmLqz+d4fSivH9bRIid+gsOgwCvnMvnogsOcV349JFPnhOAChF6C+eMfWTiqCkzaA9pzIwp02c9PtYNvTM5R9ee4wQRVxZU532ldT0INDOXs09eu8p14ZMpeVug9SWRyzL1fvDEkLEPPTRigKkSQ88m/HLIM6mhJ7lBfKtTXQRisT/SSkjP3zxZxzkjJxWpn76OCZD0uZ451CKRWf6AsaQEcXsFpJT/59QSzhkpoEGWa5tcAWKxYwUEUZeP7FBxzkh26KHU8xjZbLXDQAOgT5mxM6LEzvgmn9vBrSMFteeWu2ZGpqAcFQR+ee+1unNcF94fWnzz02dJNXpeC2UyNkaxsiQipPy/nlBUcc9I5umSvOWuUfYZaEiqJfRnkqMVnFarse70jtR3jxKosutlptxj+5kEbJUsyI+4fE61I0DF1Z/KUFe7961gl4jWOPTRdamAjPhrcgEnSGj2jeIjb2wXIJelWF0xH83Dgrz3VHTmlepQrv4UjXWZV3e6RrTGzUW3yKCLt3Xz/tCTCf/K/u6ArbXJLqjSZacufZ1Qa3Pgnk8u4GgwN42LgDo4YlXqzwEHFPttkxkqlbigQLxtf23qKkDiFm68kyC02TLfRCw4nzj6Vd6t2tDiq1erbGU7uzigJPvIgVVksBTk4lEkFwjIAV5Amkief+PcoujQ5BQbs6tS+OpUKt13io8/fVbWatnPdCdBZqKpX2mMAFv96cfVoQeKrxbY+o6ni8WF2Sl5m7dEYc0xiQKcm0OmkYGi5z7Ly045ea3AxgrqVHBKfMXilCuHfgJEDu4SELT0oQLPF2DKnZt/VlQlGL67ajOAqoTGwsarhUcOXcbIUxpCwAWCe2nif8CeXXp8UfXJRSfFyTbWSqGDc6Iq2HHnrYhmidoSxElfC1bL6pHH14l8Cjv4/YmfDSWFhVcTrAdQXFIoLk4Wp9zcthPD1MEEFwgJCC/i4Od7b50OrardUWmzwIrFKl9flU5x569HyXwBwC2U3Uk3Hm72sSB4riAmmMSf+yR1f4qq0HDI1u4bdAHJxQUlx7edl5PaYC6QVi3AXv/luk4RHVClyuwgxIW6rirwTf1yOyBypXoLcw5mOguCVINqW+GGFUjUbvnkZmHytZMl1gOohEPIrFVU6SpTkt/KkUVwW62cg3/aeyQh2bekUicWV9vcEJWvTuerit5SRAiwKFxiESGOdBZkKOtSBMNqE7j7Fpyz9LohNOCkjbUpUYkbU/an1B3Q7f84+vujnDqiJnf9slecoLh6/UjK1eSqWut+fFUK+CP6r14HJSSGRUnQdcl5kMHAVAKA5M9Xf3IlVJV5nWshK1aVlEQnf/rH/3C1P65NUJU0ijl9tuyAUNWRp96zvQV6MNTZvJb7LDfmBEaAnL4hOPhT8f6AaM6BKHSNhSUJm7+4ydG+OJCgysxUJXB93lB1RZF9YLutaMLjNSc7XS7r/jiz/4T6FvDRwFXHb1UFMOJUYjuOZB00apmKYh1HM1zPTjE0FhdzujpVVSl7z2MdrUNDna/7dZ8xQg+AhWhJCOWutcdVB7hAiuGMVFY2ius4WmFhYfb1RkUxt2gu+no5RnoBm7Ijt+ndAHGfPoeeDxkrW/ECLfbcl/urSjgGElDQmJlpKCy81VGrvXUrQaHQwc2hAi6Q6kVfLz0qpWzXId4Q9+6AwPNGaW1HKhXyvfTk5UNXOOMInbiRzudWcbTi0OIERYEqk+vzyXeeWk1GRNlwUIPduwcC1URPH3plXhi1gnyALU+urOQYSYmuQOyr4IwzoJqIIYiOE+SN7Vh+s1ZpDWLvhBT7IDMGWJxQg5ExGgG2689XKg0lHSdPdcUJCQkKbvNaSM8aJ0j2CyLgp8Ywa8Gyd9aKA8+zT+cxqp6ILiay99d+Ib5VkFnJGRh1tdVWhxakFNTt/5+jWspY9cW6JvDS/d27D+I+i2e0XIlU+2lkMDGy+rPUgh3XDuhcBaIKPX2r5Obmd49KcT0QWKyDDp3r5NApHP15Fse1MX/Etn5yc9HmgKuuAqk6rVAdSX2Lr8Xp5BFeYREyO3DSlmPnojxMr+6y9gysKS/107bogMpsV4HodlTvyFuVk8s8q4fjOHqGEM+Bs88cA5k2wOQ9JprlVpNTdHlbdmGKq0CyDUfylkfhdPktzcE+NwKv6ZozH5gGT22TGY+CNSWqwKkYgJ3fdrPKVSCK68nLd2ExMa0CmkNm4SuOcR2I+2NzjOdMJrZLFwlOEYKd25Jdpuyp/xbBaBqniw7xZpRjtENn7jh8UNiQB9u9YKPtkuf6+WnkO10mWvvf5ZPxMRVyOjsA5Yr1tRw8mMrxo9se51nGJa0UvGTw1kXRlSnfJWSerMysLMwUJzgsasliuBVcUBx6S5VwNbuyIAWuH3rr9YOefN4QdxeD0I9zIkd/ttIgFdrg7U99XAvzCCkKhSHTcM7g67BORFdmZsJsXGHotZOZxz85Y7N+GJ815j3u7nKQaSMsZoQu9M2pwInnlp64caPkkAom1QyFKUccBamsFOtUlYWF5ypvBJxYux1u8uZYrB+m48KHubseBJ6ZjM4Ifcdg7bUHuQumiFR1hSUw/2EocVhnVJmKBEVmYco1Rfbe74+SGr31+sGkvcdO6QkQ97kPAuu5h4knL/L8lz/fKCxs1EGvVuwoSGYjrMZpvF5y48TmLaSAAaAqUBAaZfQ89x4BcR/kRqHFkvCmUWVep+KJM2tPqMSZjSpdscNOpC46s6TRVxF94qkzxJoYsMu4fiBZc5me4nXhzPMuHpM7fg5yIUblvaQxhBf2+p8OfJGQWWgQJzgKElAAw8jizQd+eRaTqfOlJLN+6NH1HLh15QUYXT24eBYPzRrCHxqiCNb/VxB/WPtFJR1rOGx+oWkozPvsD4SMj5FSuuK6gpYrdv3Q8ya69yAIDH0B+ngiewTbs19tu1JdFVpnuP7doWQF597gtVrDvw4dKtx/si4gevPn221zJaYXHIB+Q9x7FIQ+hBnKFWWbQYw6s3TzFcMBRfZ+g7iYK06pzS4p1hVm14X6Htn72c5dpG1wTgsVfUZu1zicOW59As8U+1rAeGFQU84/tfdk9bVrdSVXObexE+qqb1UrrkWnvrF8NS7P7XhDiAJd5XDqAPyJbqatZ5SELFITXtrVb21Lrb4RXaXgDLi2Jd9adCM5Onvp1jIvSX5+hzniRMCb4H4PQMwaj5Ic1BIaTTCJrV617eMdodGcC+P1zOjq2uRPt0TsqtBIfsiPsM3wwp9uE93vCQgksdERKe7lBR+HiRJIt3++7cQRTpCUlCN5b7z7LElqI+BTYkRwRyrCc+LFQ06+tmP8aMoKBUKQmBcOR0eWbf38y2jOUo8rX/5pu5bMzVfTW7atRAczMtqZt1o5+yKVSXOsQPzgqx7KoL+CwQweuWvnG5wz8sX3u0iJB9xmJOVYmTbGVtEHzHO/hyDu04ebwhPL8/CBSC0gcWJrQEcFl0xdV94vGE7YJtspY4WBnjfYuVfCOP+OnpljmeCXWRz1bIyN2QG5xgViLHzu19/J4XTjrUnThtH5bfqFXDL0mSkjiKKrM2IshnrQ6RdAdeuFXLCuL9F0Jr7MEuSMoqszwkzKgFHu9wUEvrDOVPrDipYJpLirMwJnljdwnPt9AmEWeZnZz0NAkrs8I81zxndnJN19+97c2cCyxI8BEXCDcM2I28Pde6lit9+HOGUYT4aSGEFe6OqMdN25cjUIPHCvn6x9uwHKGK4mYJj1E2f1KDMjlsVDcON58Ez3+w/iPukB41t7mKLFroLQN2H2+O4PwiVvcZ0C7bDMuJjITCCcm6V11jOi5w2c5t5LQOh3WxmFiwL2QKxnRD90rktG4Kr36o6abXqdoAnkhKMgw8e59yoQ+nVOzPsdTSB3HBWtse69DORJUyGoPZAbvR/E+L7KroLM7oUzwtjgCKAPJuSX7/zL1IqZlpBA/0pXB4Ve+V1O5svIXg+iFQCYQz1/vL0aqBq2WthOn6Z/ra6+8fHvZWQ+6P0gcIjBp7Q79542NTh2FSSpPm0iyj7+ixT8XwBphccLqYPPf3G1vX13jm3XU/M27/0+GDS14r0ehBDIYUblvZ/OmNrOnefZtuXdt7766icMgkh7PQjM8sCjJ/Gi9hNnMEwOT8/C4CsTmbPqsIiDWmjVQESvBwnGSYFHPJC3nziDnGsUFRUllcphMisGJ2N6/4zkwFKC4BjzOVzsXoopywIfQIioIHuzjlDAmdYH0gdipz3eB9IH0gfy/wSEAhaJOkdbr4sQBxorW7tMMvy/BWREbwOZMmrevFGPzutye7S3gdzv1gfSB9IH0gfSB9IH0gfSB9IL2/8CcT9/xLss6boAAAAASUVORK5CYII=",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa, Coda & Ali"
    },
    "recommendedWeapons": {
      "classes": [
        "Spada e Scudo",
        "Spada Lunga",
        "Lama Caricata"
      ],
      "element": "Drago",
      "elementIcon": ELEMENT_ICON_MAP["Drago"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Rathian α",
          "Busto": "Cotta Rathian α",
          "Braccia": "Parabraccia Rathian α",
          "Vita": "Spira Rathian α",
          "Gambe": "Schinieri Rathian α"
        },
        "pieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [],
          "Braccia": [],
          "Vita": [],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Guarigione",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Incursione",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Angelo custode",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Manutenzione",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Guarigione",
            "level": 2
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Rathian β",
          "Busto": "Cotta Rathian β",
          "Braccia": "Parabraccia Rathian β",
          "Vita": "Spira Rathian β",
          "Gambe": "Schinieri Rathian β"
        },
        "betaPieceSlots": {
          "Testa": [
            2,
            1
          ],
          "Busto": [
            1,
            1,
            1
          ],
          "Braccia": [
            1
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Guarigione",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 46,
    "name": "Rathalos",
    "emoji": "🐉",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Rathalos",
    "variantSubtitle": "Re dei Cieli (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 48
    },
    "resistances": {
      "fire": 3,
      "water": 1,
      "thunder": -2,
      "ice": 1,
      "dragon": -3
    },
    "huntingNotes": {
      "primaryWeakness": "Drago / Tuono",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa, Ali & Punta della coda"
    },
    "recommendedWeapons": {
      "classes": [
        "Spada Lunga",
        "Falcione Insetto",
        "Spadone",
        "Arco"
      ],
      "element": "Drago",
      "elementIcon": ELEMENT_ICON_MAP["Drago"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Set Bonus Fiamma Rathalos + Flusso di adrenalina e Punto debole.",
        "rarity": 6,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Rathalos α",
          "Busto": "Cotta Rathalos α",
          "Braccia": "Parabraccia Rathalos α",
          "Vita": "Spira Rathalos α",
          "Gambe": "Schinieri Rathalos α"
        },
        "pieceSlots": {
          "Testa": [
            1,
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            1,
            1
          ],
          "Vita": [],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Schivata",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Flusso di adrenalina",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Atleta",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Flusso di adrenalina",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Schivata",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Flusso di adrenalina",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Rathalos β",
          "Busto": "Cotta Rathalos β",
          "Braccia": "Parabraccia Rathalos β",
          "Vita": "Spira Rathalos β",
          "Gambe": "Schinieri Rathalos β"
        },
        "betaPieceSlots": {
          "Testa": [
            2,
            2
          ],
          "Busto": [
            1,
            1
          ],
          "Braccia": [
            2,
            1,
            1
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            2,
            2,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Flusso di adrenalina",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Atleta",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Flusso di adrenalina",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Schivata",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 47,
    "name": "Gravios",
    "emoji": "🪨",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Gravios",
    "variantSubtitle": "Wyvern Corazzato del Bacino (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 52
    },
    "resistances": {
      "fire": 4,
      "water": -3,
      "thunder": 1,
      "ice": 0,
      "dragon": -2
    },
    "huntingNotes": {
      "primaryWeakness": "Acqua / Drago",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "A distanza",
      "bestHitzone": "Addome (dopo la rottura) & Ali"
    },
    "recommendedWeapons": {
      "classes": [
        "Lancia",
        "Lanciafucile",
        "Balestra Pesante"
      ],
      "element": "Acqua",
      "elementIcon": ELEMENT_ICON_MAP["Acqua"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Set Bonus Protezione del Gravios (Corazza Impeccabile) + Forma perfetta Lv 5 e Guarigione.",
        "rarity": 6,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Gravios α",
          "Busto": "Cotta Gravios α",
          "Braccia": "Parabraccia Gravios α",
          "Vita": "Spira Gravios α",
          "Gambe": "Schinieri Gravios α"
        },
        "pieceSlots": {
          "Testa": [
            2,
            1
          ],
          "Busto": [
            2,
            1
          ],
          "Braccia": [
            1
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            2,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Protezione del Gravios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Forma perfetta",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Antisismico",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Protezione del Gravios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Forma perfetta",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Guarigione",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Protezione del Gravios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Forma perfetta",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Antisussulto",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Protezione del Gravios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Forma perfetta",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Antisussulto",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Protezione del Gravios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Antisismico",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Guarigione",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Gravios β",
          "Busto": "Cotta Gravios β",
          "Braccia": "Parabraccia Gravios β",
          "Vita": "Spira Gravios β",
          "Gambe": "Schinieri Gravios β"
        },
        "betaPieceSlots": {
          "Testa": [
            2,
            2
          ],
          "Busto": [
            2,
            2
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            2,
            1
          ],
          "Gambe": [
            2,
            2
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Protezione del Gravios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Forma perfetta",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Protezione del Gravios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Forma perfetta",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Guarigione",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Protezione del Gravios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Forma perfetta",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Protezione del Gravios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Forma perfetta",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Antisussulto",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Protezione del Gravios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Antisismico",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Guarigione",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 48,
    "name": "Blango",
    "emoji": "🐒",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Blangonga",
    "variantSubtitle": "Blangonga (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 48
    },
    "resistances": {
      "fire": -4,
      "water": 1,
      "thunder": 0,
      "ice": 4,
      "dragon": 0
    },
    "huntingNotes": {
      "primaryWeakness": "Fuoco",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa (Zanne) & Coda"
    },
    "recommendedWeapons": {
      "classes": [
        "Doppie Lame",
        "Corno da Caccia",
        "Spada e Scudo"
      ],
      "element": "Fuoco",
      "elementIcon": ELEMENT_ICON_MAP["Fuoco"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Set Bonus Spirito di Blangonga + Istigatore Lv 5 per il gioco in squadra.",
        "rarity": 6,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Blango α",
          "Busto": "Cotta Blango α",
          "Braccia": "Parabraccia Blango α",
          "Vita": "Spira Blango α",
          "Gambe": "Schinieri Blango α"
        },
        "pieceSlots": {
          "Testa": [
            1,
            1
          ],
          "Busto": [],
          "Braccia": [
            2
          ],
          "Vita": [
            1
          ],
          "Gambe": [
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Spirito di Blangonga",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Ampia area",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Contrattacco",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Spirito di Blangonga",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Istigatore",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Estensione oggetti",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Spirito di Blangonga",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Contrattacco",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Gregario",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Spirito di Blangonga",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Istigatore",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Spirito di Blangonga",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Contrattacco",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Blango β",
          "Busto": "Cotta Blango β",
          "Braccia": "Parabraccia Blango β",
          "Vita": "Spira Blango β",
          "Gambe": "Schinieri Blango β"
        },
        "betaPieceSlots": {
          "Testa": [
            2,
            1,
            1
          ],
          "Busto": [
            2
          ],
          "Braccia": [
            2,
            2
          ],
          "Vita": [
            1,
            1
          ],
          "Gambe": [
            2,
            2
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Spirito di Blangonga",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Ampia area",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Spirito di Blangonga",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Istigatore",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Spirito di Blangonga",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Contrattacco",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Spirito di Blangonga",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Istigatore",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Spirito di Blangonga",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Istigatore",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 49,
    "name": "Dahaad",
    "emoji": "🧊",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Jin_Dahaad",
    "variantSubtitle": "Jin Dahaad (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 60
    },
    "resistances": {
      "fire": -3,
      "water": 2,
      "thunder": -1,
      "ice": 2,
      "dragon": -1
    },
    "huntingNotes": {
      "primaryWeakness": "Fuoco",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Contundente",
      "bestHitzone": "Placche termiche dorsali, Testa & Zampe"
    },
    "recommendedWeapons": {
      "classes": [
        "Spadone",
        "Martello",
        "Lanciafucile",
        "Arco"
      ],
      "element": "Fuoco",
      "elementIcon": ELEMENT_ICON_MAP["Fuoco"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Set Bonus Rivolta di Jin Dahaad (+Attacco dopo Scontri/liberazioni) + Istigatore.",
        "rarity": 7,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Dahaad α",
          "Busto": "Cotta Dahaad α",
          "Braccia": "Parabraccia Dahaad α",
          "Vita": "Spira Dahaad α",
          "Gambe": "Schinieri Dahaad α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [
            3,
            1
          ],
          "Braccia": [],
          "Vita": [
            1,
            1
          ],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Rivolta di Jin Dahaad",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Rivolta di Jin Dahaad",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Adattabilità",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Resistenza vincolo",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Rivolta di Jin Dahaad",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Istigatore",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Adattabilità",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Rivolta di Jin Dahaad",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Antisismico",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Rivolta di Jin Dahaad",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Grazia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Istigatore",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Antisismico",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Dahaad β",
          "Busto": "Cotta Dahaad β",
          "Braccia": "Parabraccia Dahaad β",
          "Vita": "Spira Dahaad β",
          "Gambe": "Schinieri Dahaad β"
        },
        "betaPieceSlots": {
          "Testa": [
            2,
            2
          ],
          "Busto": [
            3,
            2
          ],
          "Braccia": [
            3
          ],
          "Vita": [
            1,
            1,
            1
          ],
          "Gambe": [
            2
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Rivolta di Jin Dahaad",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Rivolta di Jin Dahaad",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Adattabilità",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Resistenza vincolo",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Rivolta di Jin Dahaad",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Adattabilità",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Rivolta di Jin Dahaad",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Antisismico",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Rivolta di Jin Dahaad",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Furia del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Istigatore",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 50,
    "name": "Xu Wu",
    "emoji": "🥷",
    "ranks": [
      "L",
      "H"
    ],
    "monsterIconSlug": "Xu_Wu",
    "variantSubtitle": "Cefalopode Assassino di Wyveria (α / β in H)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "L": 26,
      "H": 48
    },
    "resistances": {
      "fire": 1,
      "water": 1,
      "thunder": 1,
      "ice": -3,
      "dragon": 2
    },
    "huntingNotes": {
      "primaryWeakness": "Ghiaccio",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Bocca centrale & Tentacoli anteriori"
    },
    "recommendedWeapons": {
      "classes": [
        "Spada Lunga",
        "Doppie Lame",
        "Falcione Insetto"
      ],
      "element": "Ghiaccio",
      "elementIcon": ELEMENT_ICON_MAP["Ghiaccio"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "L": {
        "summaryNote": "Set Basso Grado delle Rovine di Wyveria con Vigore di Xu Wu ed Eroismo.",
        "rarity": 4,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Xu Wu",
          "Busto": "Cotta Xu Wu",
          "Braccia": "Parabraccia Xu Wu",
          "Vita": "Spira Xu Wu",
          "Gambe": "Schinieri Xu Wu"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            1
          ],
          "Vita": [],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Massima potenza",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Massima potenza",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Massima potenza",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Super resistenza",
            "level": 1
          }
        ]
      },
      "H": {
        "summaryNote": "Vigore di Xu Wu (attacco extra dopo carne/razioni) + Eroismo & Adrenalina.",
        "rarity": 6,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Xu Wu α",
          "Busto": "Cotta Xu Wu α",
          "Braccia": "Parabraccia Xu Wu α",
          "Vita": "Spira Xu Wu α",
          "Gambe": "Schinieri Xu Wu α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [],
          "Braccia": [
            2,
            1
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            2,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Vigore di Xu Wu",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Flusso di adrenalina",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Vigore di Xu Wu",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Eroismo",
            "level": 3
          },
          {
            "piece": "Busto",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Vigore di Xu Wu",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Protezione udito",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Vigore di Xu Wu",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Eroismo",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Vigore di Xu Wu",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Flusso di adrenalina",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Agguato",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Xu Wu β",
          "Busto": "Cotta Xu Wu β",
          "Braccia": "Parabraccia Xu Wu β",
          "Vita": "Spira Xu Wu β",
          "Gambe": "Schinieri Xu Wu β"
        },
        "betaPieceSlots": {
          "Testa": [
            2,
            1
          ],
          "Busto": [
            1,
            1
          ],
          "Braccia": [
            2,
            2,
            1
          ],
          "Vita": [
            2,
            1,
            1
          ],
          "Gambe": [
            2,
            2,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Vigore di Xu Wu",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Flusso di adrenalina",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Vigore di Xu Wu",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Eroismo",
            "level": 3
          },
          {
            "piece": "Braccia",
            "name": "Vigore di Xu Wu",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Vigore di Xu Wu",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Vigore di Xu Wu",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Flusso di adrenalina",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 51,
    "name": "Gore Magala",
    "emoji": "🦇",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Gore_Magala",
    "variantSubtitle": "Eclissi della Frenesia (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 60
    },
    "resistances": {
      "fire": -2,
      "water": 3,
      "thunder": -1,
      "ice": 2,
      "dragon": -1
    },
    "huntingNotes": {
      "primaryWeakness": "Fuoco / Drago",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa (Corna in Frenesia) & Zampe anteriori"
    },
    "recommendedWeapons": {
      "classes": [
        "Spada Lunga",
        "Doppie Lame",
        "Spadascia",
        "Arco"
      ],
      "element": "Fuoco",
      "elementIcon": ELEMENT_ICON_MAP["Fuoco"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Set meta assoluto: Sopruso del Gore Magala + Antivirus + Coalescenza per affinità critica enorme.",
        "rarity": 7,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Gore Magala α",
          "Busto": "Cotta Gore Magala α",
          "Braccia": "Parabraccia Gore Magala α",
          "Vita": "Spira Gore Magala α",
          "Gambe": "Schinieri Gore Magala α"
        },
        "pieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            3
          ],
          "Braccia": [
            2,
            1
          ],
          "Vita": [
            3,
            1
          ],
          "Gambe": [
            3,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Sopruso del Gore Magala",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Schivata",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Coalescenza",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Sopruso del Gore Magala",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Schivata",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Antivirus",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Sopruso del Gore Magala",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Atleta",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Sopruso del Gore Magala",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Atleta",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Antivirus",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Sopruso del Gore Magala",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Antivirus",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Antisussulto",
            "level": 2
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Gore Magala β",
          "Busto": "Cotta Gore Magala β",
          "Braccia": "Parabraccia Gore Magala β",
          "Vita": "Spira Gore Magala β",
          "Gambe": "Schinieri Gore Magala β"
        },
        "betaPieceSlots": {
          "Testa": [
            3,
            1
          ],
          "Busto": [
            3,
            1
          ],
          "Braccia": [
            2,
            2
          ],
          "Vita": [
            3,
            2
          ],
          "Gambe": [
            3,
            1,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Sopruso del Gore Magala",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Coalescenza",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Sopruso del Gore Magala",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Schivata",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Sopruso del Gore Magala",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Sopruso del Gore Magala",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Atleta",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Sopruso del Gore Magala",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Antivirus",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Antisussulto",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 52,
    "name": "Arkveld",
    "emoji": "⛓️",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Arkveld",
    "variantSubtitle": "Spettro Bianco Liberato (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 66
    },
    "resistances": {
      "fire": 2,
      "water": 0,
      "thunder": -1,
      "ice": 0,
      "dragon": -3
    },
    "huntingNotes": {
      "primaryWeakness": "Drago",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Lame-catena sulle ali & Testa"
    },
    "recommendedWeapons": {
      "classes": [
        "Spadone",
        "Spada Lunga",
        "Lama Caricata",
        "Spadascia"
      ],
      "element": "Drago",
      "elementIcon": ELEMENT_ICON_MAP["Drago"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Set simbolico di Wilds: Fame dell'Arkveld (cura sui colpi continui) + Punto debole & Frustata.",
        "rarity": 8,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Arkveld α",
          "Busto": "Cotta Arkveld α",
          "Braccia": "Parabraccia Arkveld α",
          "Vita": "Spira Arkveld α",
          "Gambe": "Schinieri Arkveld α"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [
            2
          ],
          "Braccia": [
            2,
            2
          ],
          "Vita": [
            1
          ],
          "Gambe": [
            2,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Fame dell'Arkveld",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Conversione elementale",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Assorbi elementi",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Fame dell'Arkveld",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Assorbi elementi",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Fame dell'Arkveld",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Conversione elementale",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Guarigione",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Fame dell'Arkveld",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Punto debole",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Guarigione",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Fame dell'Arkveld",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Conversione elementale",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Rinfodero veloce",
            "level": 2
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Arkveld β",
          "Busto": "Cotta Arkveld β",
          "Braccia": "Parabraccia Arkveld β",
          "Vita": "Spira Arkveld β",
          "Gambe": "Schinieri Arkveld β"
        },
        "betaPieceSlots": {
          "Testa": [
            3,
            2,
            1
          ],
          "Busto": [
            3,
            2
          ],
          "Braccia": [
            2,
            2,
            1
          ],
          "Vita": [
            1,
            1
          ],
          "Gambe": [
            3,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Fame dell'Arkveld",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Conversione elementale",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Fame dell'Arkveld",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Fame dell'Arkveld",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Conversione elementale",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Fame dell'Arkveld",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Punto debole",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Guarigione",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Fame dell'Arkveld",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Conversione elementale",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Rinfodero veloce",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 53,
    "name": "Numinoso",
    "emoji": "🪽",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Zoh_Shia",
    "variantSubtitle": "Zoh Shia · Numinoso (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 68
    },
    "resistances": {
      "fire": -2,
      "water": 2,
      "thunder": 2,
      "ice": 0,
      "dragon": -4
    },
    "huntingNotes": {
      "primaryWeakness": "Drago",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa, Ali cristalline & Zampe anteriori"
    },
    "recommendedWeapons": {
      "classes": [
        "Spadone",
        "Lancia",
        "Spada Lunga",
        "Balestra Pesante"
      ],
      "element": "Drago",
      "elementIcon": ELEMENT_ICON_MAP["Drago"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Battito Zoh Shia (rigenerazione HP continua oltre la barra rossa) + Istigatore & Coalescenza.",
        "rarity": 8,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Corona numinosa α",
          "Busto": "Mantello numinoso α",
          "Braccia": "Parabraccia numinosi α",
          "Vita": "Cintura numinosa α",
          "Gambe": "Schinieri numinosi α"
        },
        "pieceSlots": {
          "Testa": [
            3,
            2
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [],
          "Gambe": [
            2,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Battito Zoh Shia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Guarigione",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Battito Zoh Shia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Istigatore",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Contrattacco",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Battito Zoh Shia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Assorbi elementi",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Coalescenza",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Battito Zoh Shia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Istigatore",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Coalescenza",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Battito Zoh Shia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Battito di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Assorbi elementi",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Contrattacco",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Guarigione",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Corona numinosa β",
          "Busto": "Mantello numinoso β",
          "Braccia": "Parabraccia numinosi β",
          "Vita": "Cintura numinosa β",
          "Gambe": "Schinieri numinosi β"
        },
        "betaPieceSlots": {
          "Testa": [
            3,
            2,
            1
          ],
          "Busto": [
            3
          ],
          "Braccia": [
            3,
            1
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            3,
            2
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Battito Zoh Shia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Guarigione",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Battito Zoh Shia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Istigatore",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Battito Zoh Shia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Assorbi elementi",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Battito Zoh Shia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Istigatore",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Coalescenza",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Battito Zoh Shia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Assorbi elementi",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Contrattacco",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Guarigione",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 54,
    "name": "Mizutsune",
    "emoji": "🫧",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Mizutsune",
    "variantSubtitle": "Leviathan delle Bolle (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 48
    },
    "resistances": {
      "fire": 0,
      "water": 2,
      "thunder": -3,
      "ice": 1,
      "dragon": -1
    },
    "huntingNotes": {
      "primaryWeakness": "Tuono / Drago",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Contundente",
      "bestHitzone": "Testa, Cresta dorsale & Coda"
    },
    "recommendedWeapons": {
      "classes": [
        "Doppie Lame",
        "Spada Lunga",
        "Arco",
        "Spada e Scudo"
      ],
      "element": "Tuono",
      "elementIcon": ELEMENT_ICON_MAP["Tuono"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Destrezza Mizutsune (Bolla Danzante) + Catena e Schivata.",
        "rarity": 6,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Mizutsune α",
          "Busto": "Cotta Mizutsune α",
          "Braccia": "Parabraccia Mizutsune α",
          "Vita": "Spira Mizutsune α",
          "Gambe": "Schinieri Mizutsune α"
        },
        "pieceSlots": {
          "Testa": [
            3
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            1
          ],
          "Vita": [
            2,
            1
          ],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Destrezza Mizutsune",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Schivata estesa",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Mobilità acquatica/fango",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Destrezza Mizutsune",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Catena",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Destrezza Mizutsune",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Schivata estesa",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Schivata",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Destrezza Mizutsune",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Atleta",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Destrezza Mizutsune",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Catena",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Forma perfetta",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Mizutsune β",
          "Busto": "Cotta Mizutsune β",
          "Braccia": "Parabraccia Mizutsune β",
          "Vita": "Spira Mizutsune β",
          "Gambe": "Schinieri Mizutsune β"
        },
        "betaPieceSlots": {
          "Testa": [
            3,
            2
          ],
          "Busto": [
            2,
            2
          ],
          "Braccia": [
            3
          ],
          "Vita": [
            3,
            2,
            1
          ],
          "Gambe": [
            3
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Destrezza Mizutsune",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Mobilità acquatica/fango",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Destrezza Mizutsune",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Destrezza Mizutsune",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Schivata estesa",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Schivata",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Destrezza Mizutsune",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Atleta",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Destrezza Mizutsune",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Pelle ammaliante",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Catena",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 55,
    "name": "Lagiacrus",
    "emoji": "🐊",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Lagiacrus",
    "variantSubtitle": "Signore dei Mari (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 64
    },
    "resistances": {
      "fire": -3,
      "water": 2,
      "thunder": 4,
      "ice": -1,
      "dragon": -2
    },
    "huntingNotes": {
      "primaryWeakness": "Fuoco / Drago",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa, Petto & Cristalli dorsali"
    },
    "recommendedWeapons": {
      "classes": [
        "Lancia",
        "Lama Caricata",
        "Spadascia",
        "Spadone"
      ],
      "element": "Fuoco",
      "elementIcon": ELEMENT_ICON_MAP["Fuoco"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Furia del Leviathan (scariche Tuono bonus) + Punto debole & Forza latente.",
        "rarity": 7,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Lagiacrus α",
          "Busto": "Cotta Lagiacrus α",
          "Braccia": "Parabraccia Lagiacrus α",
          "Vita": "Spira Lagiacrus α",
          "Gambe": "Schinieri Lagiacrus α"
        },
        "pieceSlots": {
          "Testa": [
            2,
            1
          ],
          "Busto": [
            2,
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            2,
            1,
            1
          ],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Furia del Leviathan",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Massima potenza",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Furia del Leviathan",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Resistenza tuono",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Furia del Leviathan",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Super resistenza",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Mobilità acquatica/fango",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Furia del Leviathan",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Massima potenza",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Mobilità acquatica/fango",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Furia del Leviathan",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Punto debole",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Resistenza tuono",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Lagiacrus β",
          "Busto": "Cotta Lagiacrus β",
          "Braccia": "Parabraccia Lagiacrus β",
          "Vita": "Spira Lagiacrus β",
          "Gambe": "Schinieri Lagiacrus β"
        },
        "betaPieceSlots": {
          "Testa": [
            3,
            2,
            1
          ],
          "Busto": [
            2,
            2,
            1
          ],
          "Braccia": [
            3
          ],
          "Vita": [
            2,
            2,
            1
          ],
          "Gambe": [
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Furia del Leviathan",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Massima potenza",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Furia del Leviathan",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Furia del Leviathan",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Super resistenza",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Furia del Leviathan",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Massima potenza",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Furia del Leviathan",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Punto debole",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Forza latente",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 56,
    "name": "Seregios",
    "emoji": "🦅",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Seregios",
    "variantSubtitle": "Wyvern delle Mille Lame (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 64
    },
    "resistances": {
      "fire": 4,
      "water": 0,
      "thunder": -3,
      "ice": -2,
      "dragon": 0
    },
    "huntingNotes": {
      "primaryWeakness": "Tuono / Ghiaccio",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa, Zampe & Coda"
    },
    "recommendedWeapons": {
      "classes": [
        "Spada Lunga",
        "Doppie Lame",
        "Spadascia",
        "Arco"
      ],
      "element": "Tuono",
      "elementIcon": ELEMENT_ICON_MAP["Tuono"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Tenacia del Seregios (ripristina affilatura con schivate perfette) + Flusso di adrenalina.",
        "rarity": 7,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Regios α",
          "Busto": "Cotta Regios α",
          "Braccia": "Parabraccia Regios α",
          "Vita": "Spira Regios α",
          "Gambe": "Schinieri Regios α"
        },
        "pieceSlots": {
          "Testa": [
            3
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            2
          ],
          "Gambe": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Tenacia del Seregios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Flusso di adrenalina",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Resistenza sanguinamento",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Contrattacco",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Tenacia del Seregios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Schivata",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Contrattacco",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Tenacia del Seregios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Flusso di adrenalina",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Schivata estesa",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Tenacia del Seregios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Schivata",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza sanguinamento",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Tenacia del Seregios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Maestria nelle arrampicate",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Flusso di adrenalina",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Resistenza sanguinamento",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Regios β",
          "Busto": "Cotta Regios β",
          "Braccia": "Parabraccia Regios β",
          "Vita": "Spira Regios β",
          "Gambe": "Schinieri Regios β"
        },
        "betaPieceSlots": {
          "Testa": [
            3,
            1,
            1
          ],
          "Busto": [
            2,
            1
          ],
          "Braccia": [
            3,
            1
          ],
          "Vita": [
            3,
            1,
            1
          ],
          "Gambe": [
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Tenacia del Seregios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Flusso di adrenalina",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Resistenza sanguinamento",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Tenacia del Seregios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Schivata",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Tenacia del Seregios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Flusso di adrenalina",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Tenacia del Seregios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Tenacia del Seregios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Strati di scaglie",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Flusso di adrenalina",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Istigatore",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 57,
    "name": "Gogmazios",
    "emoji": "🌋",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Gogmazios",
    "variantSubtitle": "Drago Antico Catrame & Zolfo (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 68
    },
    "resistances": {
      "fire": -4,
      "water": 3,
      "thunder": 0,
      "ice": 3,
      "dragon": -5
    },
    "huntingNotes": {
      "primaryWeakness": "Drago / Fuoco",
      "elementIcon": "data:image/png;base64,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",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa, Petto infuocato & Coda"
    },
    "recommendedWeapons": {
      "classes": [
        "Spadascia",
        "Lama Caricata",
        "Lanciafucile",
        "Arco"
      ],
      "element": "Drago",
      "elementIcon": ELEMENT_ICON_MAP["Drago"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Apocalisse Gogma (massima potenza elementale) + Catena, Coalescenza & Forma perfetta.",
        "rarity": 8,
        "availableVariants": [
          "α",
          "β"
        ],
        "pieceNames": {
          "Testa": "Elmo Gogmazios α",
          "Busto": "Cotta Gogmazios α",
          "Braccia": "Parabraccia Gogmazios α",
          "Vita": "Spira Gogmazios α",
          "Gambe": "Schinieri Gogmazios α"
        },
        "pieceSlots": {
          "Testa": [
            3,
            1
          ],
          "Busto": [
            3,
            2
          ],
          "Braccia": [
            2,
            1
          ],
          "Vita": [
            2,
            1,
            1
          ],
          "Gambe": [
            3,
            2,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Apocalisse Gogma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Battito Zoh Shia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Forma perfetta",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Assorbi elementi",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Apocalisse Gogma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Vigore di Xu Wu",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Flusso di adrenalina",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Pasto veloce",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Mobilità acquatica/fango",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Apocalisse Gogma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Tempra di Anjanath tonante",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Massima potenza",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Apocalisse Gogma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Forza Odogaron ebano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Catena",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Forma perfetta",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Apocalisse Gogma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Forma perfetta",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Istigatore",
            "level": 1
          }
        ],
        "betaPieceNames": {
          "Testa": "Elmo Gogmazios β",
          "Busto": "Cotta Gogmazios β",
          "Braccia": "Parabraccia Gogmazios β",
          "Vita": "Spira Gogmazios β",
          "Gambe": "Schinieri Gogmazios β"
        },
        "betaPieceSlots": {
          "Testa": [
            3,
            1
          ],
          "Busto": [
            3,
            2
          ],
          "Braccia": [
            2,
            1
          ],
          "Vita": [
            2,
            1,
            1
          ],
          "Gambe": [
            3,
            2,
            1
          ]
        },
        "betaSkills": [
          {
            "piece": "Testa",
            "name": "Apocalisse Gogma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Vitalità dell'Arkveld guardiano",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Forma perfetta",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Assorbi elementi",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Apocalisse Gogma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Fiamma Rathalos",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Flusso di adrenalina",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Pasto veloce",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Mobilità acquatica/fango",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Apocalisse Gogma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Spirito di Blangonga",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Massima potenza",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Apocalisse Gogma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Destrezza Mizutsune",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Catena",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Forma perfetta",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Apocalisse Gogma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Protezione del Gravios",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Forma perfetta",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Istigatore",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 58,
    "name": "Armatura malevola",
    "emoji": "🖤",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Omega_Planetes",
    "variantSubtitle": "Cavaliere Nero · Final Fantasy XIV (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 68
    },
    "resistances": {
      "fire": 2,
      "water": 0,
      "thunder": -2,
      "ice": 0,
      "dragon": 3
    },
    "huntingNotes": {
      "primaryWeakness": "Fuoco / Drago",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa / Zampe",
      "elementIcon": ELEMENT_ICON_MAP["Fuoco"] || ELEMENT_ICON_MAP["Drago"]
    },
    "recommendedWeapons": {
      "classes": [
        "Spadone",
        "Lama Caricata",
        "Spada Lunga"
      ],
      "element": "Drago",
      "elementIcon": ELEMENT_ICON_MAP["Drago"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Set collaborativo d'élite con Massima potenza, Risentimento, Istigatore & Punto debole.",
        "rarity": 8,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Borgognotta malevola α",
          "Busto": "Piastra malevola α",
          "Braccia": "Guanti malevoli α",
          "Vita": "Fiancali malevoli α",
          "Gambe": "Scarpe d'arme malevole α"
        },
        "pieceSlots": {
          "Testa": [
            1,
            1
          ],
          "Busto": [
            2
          ],
          "Braccia": [
            3
          ],
          "Vita": [
            3,
            2,
            1
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Anima del cavaliere nero",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Risentimento",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Massima potenza",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Anima del cavaliere nero",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Rinfodero veloce",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Forza latente",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Anima del cavaliere nero",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Massima potenza",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Anima del cavaliere nero",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Atleta",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Anima del cavaliere nero",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Forza latente",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 59,
    "name": "Artian",
    "emoji": "🛸",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Tecnologia Antica Rinata (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 44
    },
    "resistances": {
      "fire": 1,
      "water": -2,
      "thunder": -2,
      "ice": 2,
      "dragon": 3
    },
    "recommendedWeapons": {
      "classes": [
        "Lama Caricata",
        "Spadascia",
        "Balestra Leggera",
        "Arco"
      ],
      "element": "Paralisi",
      "elementIcon": ELEMENT_ICON_MAP["Paralisi"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "summaryNote": "Tecnologia antica per build elementali: Frustata, Coalescenza, Adattabilità e Resistenza malus.",
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Artian α",
          "Busto": "Cotta Artian α",
          "Braccia": "Parabraccia Artian α",
          "Vita": "Spira Artian α",
          "Gambe": "Schinieri Artian α"
        },
        "pieceSlots": {
          "Testa": [
            2,
            1
          ],
          "Busto": [
            2,
            1,
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Adattabilità",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Resistenza malus",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Paravento",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Protezione di guardiano",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Antisismico",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 60,
    "name": "Melahoa",
    "emoji": "🌺",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Ghirlanda Floreale delle Terre (α / β)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 44
    },
    "resistances": {
      "fire": 0,
      "water": 1,
      "thunder": 3,
      "ice": 0,
      "dragon": 0
    },
    "recommendedWeapons": {
      "classes": [
        "Corno da Caccia",
        "Spada e Scudo"
      ],
      "element": "Veleno",
      "elementIcon": ELEMENT_ICON_MAP["Veleno"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Cappello Melahoa α",
          "Busto": "Giacca Melahoa α",
          "Braccia": "Ramo Melahoa α",
          "Vita": "Foglie Melahoa α",
          "Gambe": "Radici Melahoa α"
        },
        "pieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            2
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Esperto di sopravvivenza",
            "level": 3
          },
          {
            "piece": "Testa",
            "name": "Resistenza veleno",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Manutenzione",
            "level": 3
          },
          {
            "piece": "Braccia",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Guarigione",
            "level": 3
          },
          {
            "piece": "Braccia",
            "name": "Resistenza paralisi",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Bonus cura",
            "level": 3
          },
          {
            "piece": "Vita",
            "name": "Resistenza sanguinamento",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Fungomante",
            "level": 3
          }
        ]
      }
    }
  },
  {
    "id": 61,
    "name": "Farfalla",
    "emoji": "🦋",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Farfalla · Bulaqchi / Insetto (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 44
    },
    "resistances": {
      "fire": -1,
      "water": -1,
      "thunder": 2,
      "ice": 0,
      "dragon": 2
    },
    "recommendedWeapons": {
      "classes": [
        "Falcione Insetto",
        "Doppie Lame",
        "Arco"
      ],
      "element": "Tuono",
      "elementIcon": ELEMENT_ICON_MAP["Tuono"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Vertex farfalla α",
          "Busto": "Torace farfalla α",
          "Braccia": "Brachia farfalla α",
          "Vita": "Elitre farfalla α",
          "Gambe": "Crura farfalla α"
        },
        "pieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            2
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Schivata estesa",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Schivata estesa",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Guarigione",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Schivata estesa",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Schivata",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Bonus cura",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 63,
    "name": "Gilda",
    "emoji": "⚜️",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Croce della Gilda · Arena (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 36
    },
    "resistances": {
      "fire": 0,
      "water": 0,
      "thunder": 0,
      "ice": 0,
      "dragon": 0
    },
    "recommendedWeapons": {
      "classes": [
        "Lancia",
        "Corno da Caccia",
        "Spada e Scudo"
      ],
      "element": "Attacco Fisico",
      "elementIcon": ELEMENT_ICON_MAP["Attacco Fisico"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Cerchietto della Gilda α",
          "Busto": "Abito della Gilda α",
          "Braccia": "Parabraccia della Gilda α",
          "Vita": "Spira della Gilda α",
          "Gambe": "Stivali della Gilda α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [
            2,
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            2,
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Grazia della gloria",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Antisussulto",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Resistenza vincolo",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Grazia della gloria",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Antisismico",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Grazia della gloria",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Antisussulto",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Antisismico",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Resistenza vincolo",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Grazia della gloria",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Paravento",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Grazia della gloria",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Antisismico",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Paravento",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 64,
    "name": "Rey Dau γ",
    "emoji": "⚡",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Rey_Dau",
    "variantSubtitle": "Rey Dau Arcitemprato (γ)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 68
    },
    "resistances": {
      "fire": 0,
      "water": -2,
      "thunder": 4,
      "ice": -3,
      "dragon": 0
    },
    "huntingNotes": {
      "primaryWeakness": "Ghiaccio",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Corna / Coda",
      "elementIcon": ELEMENT_ICON_MAP["Ghiaccio"]
    },
    "recommendedWeapons": {
      "classes": [
        "Arco",
        "Doppie Lame",
        "Spada Lunga"
      ],
      "element": "Ghiaccio",
      "elementIcon": ELEMENT_ICON_MAP["Ghiaccio"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 8,
        "availableVariants": [
          "γ"
        ],
        "pieceNames": {
          "Testa": "Elmo Rey γ",
          "Busto": "Cotta Rey γ",
          "Braccia": "Parabraccia Rey γ",
          "Vita": "Spira Rey γ",
          "Gambe": "Schinieri Rey γ"
        },
        "pieceSlots": {
          "Testa": [
            3
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            3,
            3
          ],
          "Vita": [],
          "Gambe": [
            3
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Massima potenza",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Forza latente",
            "level": 3
          },
          {
            "piece": "Braccia",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Schivata estesa",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Forza latente",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Massima potenza",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Voltaggio Rey Dau",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Super resistenza",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Resistenza stordimento",
            "level": 3
          }
        ]
      }
    }
  },
  {
    "id": 65,
    "name": "Uth Duna γ",
    "emoji": "🌊",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Uth_Duna",
    "variantSubtitle": "Uth Duna Arcitemprato (γ)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 68
    },
    "resistances": {
      "fire": -1,
      "water": 4,
      "thunder": -3,
      "ice": 0,
      "dragon": 0
    },
    "huntingNotes": {
      "primaryWeakness": "Tuono",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Testa / Velo dorsale",
      "elementIcon": ELEMENT_ICON_MAP["Tuono"]
    },
    "recommendedWeapons": {
      "classes": [
        "Spada e Scudo",
        "Lancia",
        "Falcione Insetto"
      ],
      "element": "Tuono",
      "elementIcon": ELEMENT_ICON_MAP["Tuono"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 8,
        "availableVariants": [
          "γ"
        ],
        "pieceNames": {
          "Testa": "Elmo Duna γ",
          "Busto": "Cotta Duna γ",
          "Braccia": "Parabraccia Duna γ",
          "Vita": "Spira Duna γ",
          "Gambe": "Schinieri Duna γ"
        },
        "pieceSlots": {
          "Testa": [
            2,
            2
          ],
          "Busto": [],
          "Braccia": [
            2
          ],
          "Vita": [
            3,
            3
          ],
          "Gambe": [
            3,
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Forma perfetta",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Forma perfetta",
            "level": 3
          },
          {
            "piece": "Busto",
            "name": "Protezione udito",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Manutenzione",
            "level": 3
          },
          {
            "piece": "Braccia",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Manutenzione",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Copertura Uth Duna",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Rinfodero veloce",
            "level": 3
          },
          {
            "piece": "Gambe",
            "name": "Istigatore",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 66,
    "name": "Nu Udra γ",
    "emoji": "🐙",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Nu_Udra",
    "variantSubtitle": "Nu Udra Arcitemprato (γ)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 68
    },
    "resistances": {
      "fire": 5,
      "water": -4,
      "thunder": 0,
      "ice": 1,
      "dragon": 0
    },
    "huntingNotes": {
      "primaryWeakness": "Acqua",
      "effectiveWeapon": "Taglio",
      "bestHitzone": "Tentacoli / Testa",
      "elementIcon": ELEMENT_ICON_MAP["Acqua"]
    },
    "recommendedWeapons": {
      "classes": [
        "Martello",
        "Spadascia",
        "Lancia-Fucile"
      ],
      "element": "Acqua",
      "elementIcon": ELEMENT_ICON_MAP["Acqua"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 8,
        "availableVariants": [
          "γ"
        ],
        "pieceNames": {
          "Testa": "Elmo Udra γ",
          "Busto": "Cotta Udra γ",
          "Braccia": "Parabraccia Udra γ",
          "Vita": "Spira Udra γ",
          "Gambe": "Schinieri Udra γ"
        },
        "pieceSlots": {
          "Testa": [
            1,
            1,
            1
          ],
          "Busto": [
            3,
            3
          ],
          "Braccia": [
            3,
            1,
            1
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Catena",
            "level": 3
          },
          {
            "piece": "Busto",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Contrattacco",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Risentimento",
            "level": 3
          },
          {
            "piece": "Vita",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Catena",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Ribelle Nu Udra",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Risentimento",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Contrattacco",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Pasto veloce",
            "level": 3
          }
        ]
      }
    }
  },
  {
    "id": 67,
    "name": "Dahaad γ",
    "emoji": "❄️",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Jin_Dahaad",
    "variantSubtitle": "Jin Dahaad Arcitemprato (γ)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 68
    },
    "resistances": {
      "fire": -3,
      "water": 2,
      "thunder": -1,
      "ice": 2,
      "dragon": -1
    },
    "huntingNotes": {
      "primaryWeakness": "Fuoco",
      "effectiveWeapon": "Contundente",
      "bestHitzone": "Piastre dorsali / Testa",
      "elementIcon": ELEMENT_ICON_MAP["Fuoco"]
    },
    "recommendedWeapons": {
      "classes": [
        "Spadone",
        "Corno da Caccia",
        "Balestra Pesante"
      ],
      "element": "Fuoco",
      "elementIcon": ELEMENT_ICON_MAP["Fuoco"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 8,
        "availableVariants": [
          "γ"
        ],
        "pieceNames": {
          "Testa": "Elmo Dahaad γ",
          "Busto": "Cotta Dahaad γ",
          "Braccia": "Parabraccia Dahaad γ",
          "Vita": "Spira Dahaad γ",
          "Gambe": "Schinieri Dahaad γ"
        },
        "pieceSlots": {
          "Testa": [
            3,
            3
          ],
          "Busto": [
            2,
            2
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            1
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Rivolta di Jin Dahaad",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Incursione",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Rivolta di Jin Dahaad",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Istigatore",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Rivolta di Jin Dahaad",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Coalescenza",
            "level": 3
          },
          {
            "piece": "Braccia",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Rivolta di Jin Dahaad",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Istigatore",
            "level": 3
          },
          {
            "piece": "Vita",
            "name": "Resistenza vincolo",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Rivolta di Jin Dahaad",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Anima del predatore",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Punto debole",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Incursione",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 68,
    "name": "Tenuta Omega",
    "emoji": "🤖",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Omega_Planetes",
    "variantSubtitle": "Omega Planetes · Collaborazione FF XIV (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 68
    },
    "resistances": {
      "fire": 3,
      "water": 0,
      "thunder": -3,
      "ice": 2,
      "dragon": -2
    },
    "huntingNotes": {
      "primaryWeakness": "Tuono",
      "effectiveWeapon": "Contundente",
      "bestHitzone": "Nucleo centrale / Zampe",
      "elementIcon": ELEMENT_ICON_MAP["Tuono"]
    },
    "recommendedWeapons": {
      "classes": [
        "Spada e Scudo",
        "Falcione Insetto",
        "Lancia"
      ],
      "element": "Tuono",
      "elementIcon": ELEMENT_ICON_MAP["Tuono"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 8,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Orecchino Omega α",
          "Busto": "Abito Omega α",
          "Braccia": "Parabraccia Omega α",
          "Vita": "Accessorio Omega α",
          "Gambe": "Gambali Omega α"
        },
        "pieceSlots": {
          "Testa": [
            3,
            2
          ],
          "Busto": [
            3,
            2
          ],
          "Braccia": [
            3,
            2
          ],
          "Vita": [
            3,
            2
          ],
          "Gambe": [
            3,
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Sintonia Omega",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Punto debole",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Sintonia Omega",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Spaccamostri",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Sintonia Omega",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Sintonia Omega",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Sintonia Omega",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Schivata",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 69,
    "name": "Scarabeo",
    "emoji": "🪲",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Bulaqchi",
    "variantSubtitle": "Scarabeo Re · Insetto (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 44
    },
    "resistances": {
      "fire": -1,
      "water": -1,
      "thunder": 2,
      "ice": 0,
      "dragon": 2
    },
    "recommendedWeapons": {
      "classes": [
        "Lancia",
        "Martello"
      ],
      "element": "Attacco Fisico",
      "elementIcon": ELEMENT_ICON_MAP["Attacco Fisico"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Vertex scarabeo α",
          "Busto": "Torace scarabeo α",
          "Braccia": "Brachia scarabeo α",
          "Vita": "Elitre scarabeo α",
          "Gambe": "Crura scarabeo α"
        },
        "pieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            2
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            2
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Resistenza sonno",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Resistenza paralisi",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Resistenza veleno",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza paralisi",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Saggezza impartita",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Resistenza veleno",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 70,
    "name": "Commissione",
    "emoji": "🧭",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Nave Mercantile & Commissione (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 44
    },
    "resistances": {
      "fire": 2,
      "water": 2,
      "thunder": 0,
      "ice": 0,
      "dragon": 0
    },
    "recommendedWeapons": {
      "classes": [
        "Lancia",
        "Lancia-Fucile"
      ],
      "element": "Attacco Fisico",
      "elementIcon": ELEMENT_ICON_MAP["Attacco Fisico"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo commissione α",
          "Busto": "Cotta commissione α",
          "Braccia": "Parabraccia commissione α",
          "Vita": "Spira commissione α",
          "Gambe": "Schinieri commissione α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            1
          ],
          "Vita": [
            1
          ],
          "Gambe": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Massima potenza",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Angelo custode",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Rinfodero veloce",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Manutenzione",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Protezione udito",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 71,
    "name": "Addetto",
    "emoji": "📜",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Arena della Gilda · Addetto (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 48
    },
    "resistances": {
      "fire": 2,
      "water": 2,
      "thunder": 2,
      "ice": 2,
      "dragon": 2
    },
    "recommendedWeapons": {
      "classes": [
        "Corno da Caccia",
        "Spada e Scudo"
      ],
      "element": "Attacco Fisico",
      "elementIcon": ELEMENT_ICON_MAP["Attacco Fisico"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Visore da addetto α",
          "Busto": "Abito da addetto α",
          "Braccia": "Parabraccia da addetto α",
          "Vita": "Cintura da addetto α",
          "Gambe": "Scarpe da addetto α"
        },
        "pieceSlots": {
          "Testa": [
            2,
            1
          ],
          "Busto": [
            2,
            1
          ],
          "Braccia": [
            2,
            1
          ],
          "Vita": [
            1
          ],
          "Gambe": [
            2,
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Grazia della gloria",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Angelo custode",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Bonus cura",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Gregario",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Grazia della gloria",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Esperto di sopravvivenza",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Grazia della gloria",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Manutenzione",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Esperto di sopravvivenza",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Gregario",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Grazia della gloria",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Manutenzione",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Bonus cura",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Grazia della gloria",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Manutenzione",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Gregario",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 72,
    "name": "Re drago",
    "emoji": "👑",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Rathalos",
    "variantSubtitle": "Moneta Apice Arena · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 60
    },
    "resistances": {
      "fire": 0,
      "water": 0,
      "thunder": 0,
      "ice": 0,
      "dragon": 0
    },
    "recommendedWeapons": {
      "classes": [
        "Spadone",
        "Martello",
        "Spada Lunga"
      ],
      "element": "Attacco Fisico",
      "elementIcon": ELEMENT_ICON_MAP["Attacco Fisico"] || ELEMENT_ICON_MAP["Attacco Fisico"]
    },
    "skillsByRank": {
      "H": {
        "rarity": 8,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Benda del Re drago α"
        },
        "pieceSlots": {
          "Testa": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Contrattacco",
            "level": 3
          }
        ]
      }
    }
  },
  {
    "id": 73,
    "name": "Orecchino goloso",
    "emoji": "🍖",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Arena Chatacabra · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 36
    },
    "resistances": {
      "fire": 0,
      "water": 0,
      "thunder": 0,
      "ice": 0,
      "dragon": 0
    },
    "skillsByRank": {
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Orecchino goloso α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Grazia della gloria",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pasto veloce",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Pasto gratuito",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 74,
    "name": "Orecchini impegno",
    "emoji": "💎",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Rathian",
    "variantSubtitle": "Arena Rathian · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 48
    },
    "resistances": {
      "fire": 0,
      "water": 0,
      "thunder": 0,
      "ice": 0,
      "dragon": 0
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Orecchini impegno α"
        },
        "pieceSlots": {
          "Testa": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Grazia della gloria",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Ampia area",
            "level": 4
          }
        ]
      }
    }
  },
  {
    "id": 75,
    "name": "Onda di sakura",
    "emoji": "🌸",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Festival Fiordanza · Evento (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 36
    },
    "resistances": {
      "fire": 2,
      "water": 2,
      "thunder": -3,
      "ice": 2,
      "dragon": 2
    },
    "skillsByRank": {
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Copricapo Onda di sakura α",
          "Busto": "Veste Onda di sakura α",
          "Braccia": "Parabraccia Onda di sakura α",
          "Vita": "Obi Onda di sakura α",
          "Gambe": "Hakama Onda di sakura α"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [
            2
          ],
          "Braccia": [
            2,
            1
          ],
          "Vita": [
            2,
            1
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Preghiera Fiordanza",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Incursione",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Adattabilità",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Preghiera Fiordanza",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Rinfodero veloce",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Preghiera Fiordanza",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Estensione oggetti",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Preghiera Fiordanza",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Rinfodero veloce",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Adattabilità",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Preghiera Fiordanza",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Incursione",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Estensione oggetti",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 76,
    "name": "Floreale",
    "emoji": "🌺",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Lala_Barina",
    "variantSubtitle": "Evento Floreale (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 36
    },
    "resistances": {
      "fire": 1,
      "water": 1,
      "thunder": 4,
      "ice": 1,
      "dragon": 1
    },
    "skillsByRank": {
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo floreale α",
          "Busto": "Pettorina floreale α",
          "Braccia": "Guanti floreali α",
          "Vita": "Cappotto floreale α",
          "Gambe": "Gambali floreali α"
        },
        "pieceSlots": {
          "Testa": [
            2,
            1
          ],
          "Busto": [
            2,
            1,
            1
          ],
          "Braccia": [
            1,
            1,
            1
          ],
          "Vita": [
            2,
            2
          ],
          "Gambe": [
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Resistenza paralisi",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Resistenza paralisi",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Resistenza veleno",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Entomologo",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Guarigione",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Resistenza veleno",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Guarigione",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 77,
    "name": "Afi",
    "emoji": "🔥",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Festival Festardente · Evento (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 36
    },
    "resistances": {
      "fire": 2,
      "water": -3,
      "thunder": 2,
      "ice": 2,
      "dragon": 2
    },
    "skillsByRank": {
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Corona Afi α",
          "Busto": "Top Afi α",
          "Braccia": "Parabraccia Afi α",
          "Vita": "Fascia Afi α",
          "Gambe": "Sandali Afi α"
        },
        "pieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            2
          ],
          "Braccia": [
            1
          ],
          "Vita": [],
          "Gambe": [
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Preghiera Festardente",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Bombardiere",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Resistenza fuoco",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Preghiera Festardente",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Eroismo",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Preghiera Festardente",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Catena",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Preghiera Festardente",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza scoppio",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Resistenza fuoco",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Preghiera Festardente",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Catena",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Bombardiere",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Resistenza scoppio",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 78,
    "name": "Sommozzatore",
    "emoji": "🤿",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Gypceros",
    "variantSubtitle": "Evento Immersione (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 36
    },
    "resistances": {
      "fire": 1,
      "water": 4,
      "thunder": 1,
      "ice": 1,
      "dragon": 1
    },
    "skillsByRank": {
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Maschera sommozzatore α",
          "Busto": "Muta sommozzatore α",
          "Braccia": "Guanti sommozzatore α",
          "Vita": "Cintura sommozzatore α",
          "Gambe": "Stivali sommozzatore α"
        },
        "pieceSlots": {
          "Testa": [
            2
          ],
          "Busto": [
            1,
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            1,
            1,
            1
          ],
          "Gambe": [
            2,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Agguato",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Resistenza fame",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Salto nel buio",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Maratoneta",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Mobilità acquatica/fango",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza fame",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Mobilità acquatica/fango",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Maratoneta",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 79,
    "name": "Viandante Onirico",
    "emoji": "🎃",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Festival Ognissogni · Evento (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 36
    },
    "resistances": {
      "fire": -3,
      "water": 2,
      "thunder": 2,
      "ice": 2,
      "dragon": 2
    },
    "skillsByRank": {
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo Viandante Onirico α",
          "Busto": "Cotta Viandante Onirico α",
          "Braccia": "Parabraccia Viandante Onirico α",
          "Vita": "Spira Viandante Onirico α",
          "Gambe": "Schinieri Viandante Onirico α"
        },
        "pieceSlots": {
          "Testa": [],
          "Busto": [
            2
          ],
          "Braccia": [
            2,
            1
          ],
          "Vita": [],
          "Gambe": [
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Preghiera Ognissogni",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Agguato",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Ampia area",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Preghiera Ognissogni",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Ampia area",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Resistenza sonno",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Preghiera Ognissogni",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Resistenza sonno",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Preghiera Ognissogni",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Agguato",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Preghiera Ognissogni",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Frustata",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Ampia area",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 80,
    "name": "Raccolto",
    "emoji": "🌾",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Hirabami",
    "variantSubtitle": "Evento Raccolto (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 36
    },
    "resistances": {
      "fire": 4,
      "water": 1,
      "thunder": 1,
      "ice": 1,
      "dragon": 1
    },
    "skillsByRank": {
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Flor Raccolto α",
          "Busto": "Tronco Raccolto α",
          "Braccia": "Trama Raccolto α",
          "Vita": "Hoja Raccolto α",
          "Gambe": "Raiz Raccolto α"
        },
        "pieceSlots": {
          "Testa": [
            1,
            1
          ],
          "Busto": [],
          "Braccia": [],
          "Vita": [
            1,
            1
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Botanico",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Risentimento",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Fungomante",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Atleta",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Fungomante",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Pasto gratuito",
            "level": 2
          },
          {
            "piece": "Vita",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Atleta",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Pasto gratuito",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Botanico",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Atleta",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Botanico",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 81,
    "name": "Cerimoniale",
    "emoji": "✨",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Festival Luminalia · Evento (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 36
    },
    "resistances": {
      "fire": 2,
      "water": 2,
      "thunder": 2,
      "ice": -3,
      "dragon": 2
    },
    "skillsByRank": {
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Elmo cerimoniale α",
          "Busto": "Cotta cerimoniale α",
          "Braccia": "Parabraccia cerimoniali α",
          "Vita": "Spira cerimoniale α",
          "Gambe": "Schinieri cerimoniali α"
        },
        "pieceSlots": {
          "Testa": [
            2,
            1
          ],
          "Busto": [
            1
          ],
          "Braccia": [
            2
          ],
          "Vita": [
            1,
            1
          ],
          "Gambe": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Preghiera Luminalia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Preghiera Luminalia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Busto",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Conversione elementale",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Resistenza drago",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Preghiera Luminalia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Forza latente",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Manutenzione",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Preghiera Luminalia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Vita",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Conversione elementale",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Angelo custode",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Resistenza drago",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Preghiera Luminalia",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Istigatore",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Manutenzione",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 82,
    "name": "Orione",
    "emoji": "❄️",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Blangonga",
    "variantSubtitle": "Evento Orione (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 66
    },
    "resistances": {
      "fire": 1,
      "water": 1,
      "thunder": 1,
      "ice": 4,
      "dragon": 1
    },
    "skillsByRank": {
      "H": {
        "rarity": 8,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Cappuccio Orione α",
          "Busto": "Giacca Orione α",
          "Braccia": "Parabraccia Orione α",
          "Vita": "Copriabito Orione α",
          "Gambe": "Stivali Orione α"
        },
        "pieceSlots": {
          "Testa": [
            3,
            3,
            1
          ],
          "Busto": [
            2,
            2,
            2
          ],
          "Braccia": [
            3,
            2,
            1
          ],
          "Vita": [
            2,
            2,
            2
          ],
          "Gambe": [
            2,
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Antisussulto",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Paravento",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Bonus cura",
            "level": 1
          },
          {
            "piece": "Braccia",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Bonus cura",
            "level": 2
          },
          {
            "piece": "Braccia",
            "name": "Paravento",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Protezione udito",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Scalatore",
            "level": 1
          },
          {
            "piece": "Gambe",
            "name": "Spirito del festival",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Protezione udito",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Antisussulto",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 83,
    "name": "Akuma",
    "emoji": "🥋",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Ajarakan",
    "variantSubtitle": "Street Fighter 6 · Evento SF6 (α)",
    "availablePieces": [
      0,
      1,
      2,
      3,
      4
    ],
    "defense": {
      "H": 48
    },
    "resistances": {
      "fire": 3,
      "water": -2,
      "thunder": 0,
      "ice": -2,
      "dragon": 3
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Juzu demoniaco α",
          "Busto": "Veste demoniaca α",
          "Braccia": "Fasce demoniache α",
          "Vita": "Cintura demoniaca α",
          "Gambe": "Pantaloni demoniaci α"
        },
        "pieceSlots": {
          "Testa": [
            2,
            2,
            1
          ],
          "Busto": [
            3,
            1
          ],
          "Braccia": [
            2,
            2,
            1
          ],
          "Vita": [
            3,
            1
          ],
          "Gambe": [
            2,
            2,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Maestro del pugno",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Spaccamostri",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Maestro del pugno",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Eroismo",
            "level": 3
          },
          {
            "piece": "Braccia",
            "name": "Maestro del pugno",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Braccia",
            "name": "Spaccamostri",
            "level": 1
          },
          {
            "piece": "Vita",
            "name": "Maestro del pugno",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Vita",
            "name": "Schivata",
            "level": 2
          },
          {
            "piece": "Gambe",
            "name": "Maestro del pugno",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Gambe",
            "name": "Spaccamostri",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 84,
    "name": "Mimofita",
    "emoji": "🍄",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Yian_Kut-Ku",
    "variantSubtitle": "Evento · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 36
    },
    "resistances": {
      "fire": -3,
      "water": 2,
      "thunder": -2,
      "ice": 2,
      "dragon": 2
    },
    "skillsByRank": {
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Mimofita α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Entomologo",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Agguato",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 85,
    "name": "Copricapo spedizione",
    "emoji": "🎩",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Rathian",
    "variantSubtitle": "Evento · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 40
    },
    "resistances": {
      "fire": 1,
      "water": 1,
      "thunder": 1,
      "ice": 1,
      "dragon": 1
    },
    "skillsByRank": {
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Copricapo spedizione α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Resistenza malus",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Coalescenza",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 86,
    "name": "Strigiorana",
    "emoji": "🦉",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Quematrice",
    "variantSubtitle": "Evento · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 36
    },
    "resistances": {
      "fire": -2,
      "water": 2,
      "thunder": 1,
      "ice": -2,
      "dragon": 3
    },
    "skillsByRank": {
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Strigiorana α"
        },
        "pieceSlots": {
          "Testa": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Cuoio scivoloso",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Ampia area",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Schivata estesa",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 87,
    "name": "Velo nero",
    "emoji": "🧣",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Guardian_Fulgur_Anjanath",
    "variantSubtitle": "Evento · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 48
    },
    "resistances": {
      "fire": -3,
      "water": 0,
      "thunder": 0,
      "ice": 1,
      "dragon": 5
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Velo nero α"
        },
        "pieceSlots": {
          "Testa": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Risentimento",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Resistenza drago",
            "level": 3
          }
        ]
      }
    }
  },
  {
    "id": 88,
    "name": "Occhiali da stratega",
    "emoji": "👓",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Occhiali da Raccolta · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 48
    },
    "resistances": {
      "fire": 2,
      "water": 2,
      "thunder": 2,
      "ice": 2,
      "dragon": 2
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Occhiali da stratega α"
        },
        "pieceSlots": {
          "Testa": [
            2,
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Geologo",
            "level": 3
          }
        ]
      }
    }
  },
  {
    "id": 89,
    "name": "Occhiali quadrati",
    "emoji": "🕶️",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Occhiali Botanici · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 48
    },
    "resistances": {
      "fire": 2,
      "water": 2,
      "thunder": 2,
      "ice": 2,
      "dragon": 2
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Occhiali quadrati α"
        },
        "pieceSlots": {
          "Testa": [
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Botanico",
            "level": 4
          },
          {
            "piece": "Testa",
            "name": "Campeggiatore",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 90,
    "name": "Benda nera",
    "emoji": "🏴‍☠️",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Xu_Wu",
    "variantSubtitle": "Evento Fiordanza · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 60
    },
    "resistances": {
      "fire": 3,
      "water": 2,
      "thunder": 0,
      "ice": 2,
      "dragon": 0
    },
    "skillsByRank": {
      "H": {
        "rarity": 7,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Benda nera α"
        },
        "pieceSlots": {
          "Testa": [
            3,
            3
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Resistenza fuoco",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 91,
    "name": "Occhiali del buio",
    "emoji": "🕶️",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Evento Fiordanza · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 60
    },
    "resistances": {
      "fire": 4,
      "water": 0,
      "thunder": 4,
      "ice": 2,
      "dragon": 0
    },
    "skillsByRank": {
      "H": {
        "rarity": 7,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Occhiali del buio α"
        },
        "pieceSlots": {
          "Testa": [
            3
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Resistenza stordimento",
            "level": 3
          },
          {
            "piece": "Testa",
            "name": "Attacco a sorpresa",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 92,
    "name": "Occhiali tondi",
    "emoji": "👓",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Xu_Wu",
    "variantSubtitle": "Evento Fiordanza · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 60
    },
    "resistances": {
      "fire": 0,
      "water": 4,
      "thunder": 2,
      "ice": 0,
      "dragon": 4
    },
    "skillsByRank": {
      "H": {
        "rarity": 7,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Occhiali tondi α"
        },
        "pieceSlots": {
          "Testa": [
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Resistenza malus",
            "level": 3
          }
        ]
      }
    }
  },
  {
    "id": 93,
    "name": "Felyne fasullo",
    "emoji": "🐱",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Quematrice",
    "variantSubtitle": "Evento Felyne · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 36
    },
    "resistances": {
      "fire": 2,
      "water": 2,
      "thunder": 2,
      "ice": 2,
      "dragon": 2
    },
    "skillsByRank": {
      "H": {
        "rarity": 5,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Felyne fasullo α"
        },
        "pieceSlots": {
          "Testa": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Gregario",
            "level": 5
          }
        ]
      }
    }
  },
  {
    "id": 94,
    "name": "Collana con piuma",
    "emoji": "🪶",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Nu_Udra",
    "variantSubtitle": "Evento · Solo Testa (α)",
    "availablePieces": [
      1
    ],
    "defense": {
      "H": 60
    },
    "resistances": {
      "fire": 0,
      "water": 0,
      "thunder": 0,
      "ice": 0,
      "dragon": 0
    },
    "skillsByRank": {
      "H": {
        "rarity": 7,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Busto": "Collana con piuma α"
        },
        "pieceSlots": {
          "Busto": []
        },
        "skills": [
          {
            "piece": "Busto",
            "name": "Eroismo",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Istigatore",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 95,
    "name": "Giacca cuor di falco",
    "emoji": "🧥",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Evento Gemma · Solo Busto (α)",
    "availablePieces": [
      1
    ],
    "defense": {
      "H": 48
    },
    "resistances": {
      "fire": 0,
      "water": 0,
      "thunder": 0,
      "ice": 0,
      "dragon": 0
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Busto": "Giacca cuor di falco α"
        },
        "pieceSlots": {
          "Busto": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Busto",
            "name": "Atleta",
            "level": 4
          },
          {
            "piece": "Busto",
            "name": "Rinfodero veloce",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 96,
    "name": "Occhiali sospesi",
    "emoji": "👓",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Rathian",
    "variantSubtitle": "Evento Festardente · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 48
    },
    "resistances": {
      "fire": 2,
      "water": 2,
      "thunder": 2,
      "ice": 2,
      "dragon": 2
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Occhiali sospesi α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Ampia area",
            "level": 5
          }
        ]
      }
    }
  },
  {
    "id": 97,
    "name": "Occhiali incantevoli",
    "emoji": "🕶️",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Congalala",
    "variantSubtitle": "Evento Festardente · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 48
    },
    "resistances": {
      "fire": 4,
      "water": 0,
      "thunder": 4,
      "ice": 0,
      "dragon": 2
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Occhiali incantevoli α"
        },
        "pieceSlots": {
          "Testa": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Fungomante",
            "level": 3
          }
        ]
      }
    }
  },
  {
    "id": 98,
    "name": "Doshagumaschera",
    "emoji": "🦁",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Doshaguma",
    "variantSubtitle": "Evento Arena · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 48
    },
    "resistances": {
      "fire": -3,
      "water": 2,
      "thunder": -1,
      "ice": -1,
      "dragon": 4
    },
    "skillsByRank": {
      "H": {
        "rarity": 6,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Doshagumaschera α"
        },
        "pieceSlots": {
          "Testa": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Potenza di Doshaguma",
            "level": 1,
            "isSetSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Forza latente",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Super resistenza",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Bonus cura",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 99,
    "name": "Muffole da gatto",
    "emoji": "🐾",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Guardian_Ebony_Odogaron",
    "variantSubtitle": "Evento · Solo Braccia (α)",
    "availablePieces": [
      2
    ],
    "defense": {
      "H": 60
    },
    "resistances": {
      "fire": 2,
      "water": 2,
      "thunder": 2,
      "ice": 2,
      "dragon": 2
    },
    "skillsByRank": {
      "H": {
        "rarity": 7,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Braccia": "Muffole da gatto α"
        },
        "pieceSlots": {
          "Braccia": [
            1
          ]
        },
        "skills": [
          {
            "piece": "Braccia",
            "name": "Estensione oggetti",
            "level": 3
          },
          {
            "piece": "Braccia",
            "name": "Bombardiere",
            "level": 3
          }
        ]
      }
    }
  },
  {
    "id": 100,
    "name": "Gelidron",
    "emoji": "🦎",
    "ranks": [
      "H"
    ],
    "materialIconType": "ore-white",
    "variantSubtitle": "Evento Ognissogni · Testa & Busto (α)",
    "availablePieces": [
      0,
      1
    ],
    "defense": {
      "H": 66
    },
    "resistances": {
      "fire": 4,
      "water": 2,
      "thunder": -4,
      "ice": -2,
      "dragon": 0
    },
    "skillsByRank": {
      "H": {
        "rarity": 8,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Maschera Gelidron α",
          "Busto": "Zaino Gelidron α"
        },
        "pieceSlots": {
          "Testa": [
            3,
            1,
            1
          ],
          "Busto": [
            3,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Pasto veloce",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Resistenza fame",
            "level": 1
          },
          {
            "piece": "Testa",
            "name": "Pasto gratuito",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Cuoio flessibile",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Busto",
            "name": "Pasto veloce",
            "level": 1
          },
          {
            "piece": "Busto",
            "name": "Resistenza fame",
            "level": 2
          },
          {
            "piece": "Busto",
            "name": "Pasto gratuito",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 101,
    "name": "Occhiali da aviatore",
    "emoji": "🕶️",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Gypceros",
    "variantSubtitle": "Evento Ognissogni · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 66
    },
    "resistances": {
      "fire": 2,
      "water": 2,
      "thunder": 2,
      "ice": 2,
      "dragon": 2
    },
    "skillsByRank": {
      "H": {
        "rarity": 8,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Occhiali da aviatore α"
        },
        "pieceSlots": {
          "Testa": [
            1,
            1,
            1
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Paravento",
            "level": 3
          },
          {
            "piece": "Testa",
            "name": "Manutenzione",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 102,
    "name": "Montatura gattina",
    "emoji": "🐱",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Gypceros",
    "variantSubtitle": "Evento Ognissogni · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 66
    },
    "resistances": {
      "fire": 2,
      "water": 0,
      "thunder": 4,
      "ice": 0,
      "dragon": 4
    },
    "skillsByRank": {
      "H": {
        "rarity": 8,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Montatura gattina α"
        },
        "pieceSlots": {
          "Testa": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Agguato",
            "level": 3
          },
          {
            "piece": "Testa",
            "name": "Schivata estesa",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Maestro saltatore",
            "level": 1
          }
        ]
      }
    }
  },
  {
    "id": 103,
    "name": "Maschera scheletrica",
    "emoji": "💀",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Nerscylla",
    "variantSubtitle": "Evento · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 66
    },
    "resistances": {
      "fire": -3,
      "water": -1,
      "thunder": -1,
      "ice": -1,
      "dragon": 2
    },
    "skillsByRank": {
      "H": {
        "rarity": 8,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Maschera scheletrica α"
        },
        "pieceSlots": {
          "Testa": [
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Intimidatore",
            "level": 3
          },
          {
            "piece": "Testa",
            "name": "Protezione udito",
            "level": 3
          }
        ]
      }
    }
  },
  {
    "id": 104,
    "name": "Catena benedetta",
    "emoji": "⛓️",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Guardian_Rathalos",
    "variantSubtitle": "Evento Luminalia · Solo Vita (α)",
    "availablePieces": [
      3
    ],
    "defense": {
      "H": 66
    },
    "resistances": {
      "fire": 2,
      "water": 2,
      "thunder": 0,
      "ice": -2,
      "dragon": 3
    },
    "skillsByRank": {
      "H": {
        "rarity": 8,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Vita": "Catena benedetta α"
        },
        "pieceSlots": {
          "Vita": [
            3
          ]
        },
        "skills": [
          {
            "piece": "Vita",
            "name": "Atleta",
            "level": 4
          },
          {
            "piece": "Vita",
            "name": "Angelo custode",
            "level": 3
          }
        ]
      }
    }
  },
  {
    "id": 105,
    "name": "Occhio analitico",
    "emoji": "👁️",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Guardian_Rathalos",
    "variantSubtitle": "Evento Luminalia · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 66
    },
    "resistances": {
      "fire": 4,
      "water": 2,
      "thunder": 4,
      "ice": 0,
      "dragon": 0
    },
    "skillsByRank": {
      "H": {
        "rarity": 8,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Occhio analitico α"
        },
        "pieceSlots": {
          "Testa": [
            2,
            2
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Punto debole",
            "level": 2
          }
        ]
      }
    }
  },
  {
    "id": 106,
    "name": "Visore a specchio",
    "emoji": "🥽",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Rathalos",
    "variantSubtitle": "Evento Luminalia · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 66
    },
    "resistances": {
      "fire": 0,
      "water": 0,
      "thunder": 2,
      "ice": 4,
      "dragon": 4
    },
    "skillsByRank": {
      "H": {
        "rarity": 8,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Visore a specchio α"
        },
        "pieceSlots": {
          "Testa": [
            3
          ]
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Schivata",
            "level": 4
          }
        ]
      }
    }
  },
  {
    "id": 107,
    "name": "Wudwud impaziente",
    "emoji": "🪵",
    "ranks": [
      "H"
    ],
    "monsterIconSlug": "Mizutsune",
    "variantSubtitle": "Evento · Solo Testa (α)",
    "availablePieces": [
      0
    ],
    "defense": {
      "H": 66
    },
    "resistances": {
      "fire": 2,
      "water": 2,
      "thunder": 2,
      "ice": 2,
      "dragon": 2
    },
    "skillsByRank": {
      "H": {
        "rarity": 8,
        "availableVariants": [
          "α"
        ],
        "pieceNames": {
          "Testa": "Wudwud impaziente α"
        },
        "pieceSlots": {
          "Testa": []
        },
        "skills": [
          {
            "piece": "Testa",
            "name": "Pelle tosta",
            "level": 1,
            "isGroupSkill": true
          },
          {
            "piece": "Testa",
            "name": "Fungomante",
            "level": 3
          },
          {
            "piece": "Testa",
            "name": "Protezione udito",
            "level": 2
          },
          {
            "piece": "Testa",
            "name": "Esperto di sopravvivenza",
            "level": 2
          }
        ]
      }
    }
  }
];
