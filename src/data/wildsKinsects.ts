import type { Kinsect } from "../types";

export const KINSECT_BONUS_DESCRIPTIONS: Record<string, string> = {
  "Bonus kinsetto: estrazione": "Consente di raccogliere fino a tre estratti contemporaneamente quando esegui attacchi caricati con il Kinsetto.",
  "Bonus estratto: recupero": "Aumenta la quantità di salute ripristinata dagli estratti verdi raccolti dal Kinsetto.",
  "Aumenta attacco: polvere": "Potenzia i danni generati dalle nubi di polvere lasciate dal Kinsetto.",
  "Bonus kinsetto: carica rapida": "Riduce sensibilmente il tempo di caricamento degli attacchi caricati del Kinsetto.",
  "Combo kinsetto bonus: elemento": "Incrementa i danni elementali inflitti dagli attacchi del Kinsetto e dagli attacchi coordinati.",
  "Aum. kins.: recupero resistenza": "Accelera il recupero della barra resistenza del Kinsetto quando viene richiamato o in volo.",
  "Aumenta attacco: punto debole": "Aumenta i danni inflitti dal Kinsetto quando colpisce le parti deboli o le ferite del mostro.",
};

export function getKinsectBonusDescription(bonus: string): string {
  return KINSECT_BONUS_DESCRIPTIONS[bonus] || "Bonus passivo ufficiale del Kinsetto.";
}

export function isInsectGlaiveClass(weaponClassName: string | null | undefined): boolean {
  return (weaponClassName || "").trim().toLowerCase() === "falcione insetto";
}

export const WILDS_KINSECTS: Kinsect[] = [
  {
    "slug": "mauldrone",
    "name": "Mauldrone",
    "attackType": "Impatto",
    "dustType": "Recupero",
    "bonuses": [
      "Bonus kinsetto: estrazione",
      "Bonus estratto: recupero"
    ],
    "power": {
      "min": 1,
      "max": 9
    },
    "speed": {
      "min": 1,
      "max": 9
    },
    "stamina": {
      "min": 1,
      "max": 8
    },
    "powderEffect": {
      "min": 1,
      "max": 13
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 1,
        "stamina": 1,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 2,
        "stamina": 2,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 3,
        "stamina": 3,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 4,
        "stamina": 4,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 5,
        "speed": 5,
        "stamina": 5,
        "powderEffect": 5
      },
      {
        "level": 6,
        "power": 6,
        "speed": 6,
        "stamina": 6,
        "powderEffect": 6
      },
      {
        "level": 7,
        "power": 7,
        "speed": 7,
        "stamina": 7,
        "powderEffect": 7
      },
      {
        "level": 8,
        "power": 8,
        "speed": 8,
        "stamina": 7,
        "powderEffect": 9
      },
      {
        "level": 9,
        "power": 9,
        "speed": 9,
        "stamina": 8,
        "powderEffect": 11
      },
      {
        "level": 10,
        "power": 9,
        "speed": 9,
        "stamina": 8,
        "powderEffect": 13
      }
    ]
  },
  {
    "slug": "vispervesp",
    "name": "Vispervesp",
    "attackType": "Impatto",
    "dustType": "Scoppio",
    "bonuses": [
      "Aumenta attacco: polvere",
      "Bonus kinsetto: carica rapida"
    ],
    "power": {
      "min": 1,
      "max": 9
    },
    "speed": {
      "min": 2,
      "max": 15
    },
    "stamina": {
      "min": 1,
      "max": 6
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 2,
        "stamina": 1,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 3,
        "stamina": 2,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 4,
        "stamina": 3,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 6,
        "stamina": 3,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 5,
        "speed": 8,
        "stamina": 4,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 6,
        "speed": 10,
        "stamina": 4,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 7,
        "speed": 12,
        "stamina": 5,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 8,
        "speed": 13,
        "stamina": 5,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 9,
        "speed": 14,
        "stamina": 6,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 9,
        "speed": 15,
        "stamina": 6,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "fiddlebrix",
    "name": "Fiddlebrix",
    "attackType": "Taglio",
    "dustType": "Scoppio",
    "bonuses": [
      "Bonus kinsetto: estrazione",
      "Bonus kinsetto: carica rapida"
    ],
    "power": {
      "min": 1,
      "max": 8
    },
    "speed": {
      "min": 1,
      "max": 7
    },
    "stamina": {
      "min": 2,
      "max": 15
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 1,
        "stamina": 2,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 2,
        "stamina": 3,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 3,
        "stamina": 4,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 4,
        "stamina": 6,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 5,
        "speed": 5,
        "stamina": 8,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 6,
        "speed": 5,
        "stamina": 10,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 7,
        "speed": 6,
        "stamina": 12,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 7,
        "speed": 6,
        "stamina": 13,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 8,
        "speed": 7,
        "stamina": 14,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 8,
        "speed": 7,
        "stamina": 15,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "imperatrice",
    "name": "Imperatrice",
    "attackType": "Taglio",
    "dustType": "Recupero",
    "bonuses": [
      "Aumenta attacco: polvere",
      "Bonus kinsetto: carica rapida"
    ],
    "power": {
      "min": 1,
      "max": 15
    },
    "speed": {
      "min": 1,
      "max": 6
    },
    "stamina": {
      "min": 2,
      "max": 9
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 1,
        "stamina": 2,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 2,
        "stamina": 3,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 2,
        "stamina": 4,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 3,
        "stamina": 5,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 6,
        "speed": 3,
        "stamina": 6,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 8,
        "speed": 4,
        "stamina": 7,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 10,
        "speed": 4,
        "stamina": 8,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 12,
        "speed": 5,
        "stamina": 8,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 14,
        "speed": 5,
        "stamina": 9,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 15,
        "speed": 6,
        "stamina": 9,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "ladypavise",
    "name": "Ladypavise",
    "attackType": "Impatto",
    "dustType": "Paralisi",
    "bonuses": [
      "Combo kinsetto bonus: elemento",
      "Aum. kins.: recupero resistenza"
    ],
    "power": {
      "min": 1,
      "max": 7
    },
    "speed": {
      "min": 1,
      "max": 10
    },
    "stamina": {
      "min": 2,
      "max": 13
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 1,
        "stamina": 2,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 2,
        "stamina": 3,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 3,
        "stamina": 4,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 4,
        "stamina": 5,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 5,
        "speed": 5,
        "stamina": 6,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 5,
        "speed": 6,
        "stamina": 7,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 6,
        "speed": 7,
        "stamina": 8,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 6,
        "speed": 8,
        "stamina": 9,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 7,
        "speed": 9,
        "stamina": 11,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 7,
        "speed": 10,
        "stamina": 13,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "scarabon",
    "name": "Scarabon",
    "attackType": "Impatto",
    "dustType": "Veleno",
    "bonuses": [
      "Bonus kinsetto: estrazione",
      "Aumenta attacco: punto debole"
    ],
    "power": {
      "min": 1,
      "max": 10
    },
    "speed": {
      "min": 1,
      "max": 9
    },
    "stamina": {
      "min": 1,
      "max": 9
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 1,
        "stamina": 1,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 2,
        "stamina": 2,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 3,
        "stamina": 3,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 4,
        "stamina": 4,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 5,
        "speed": 5,
        "stamina": 5,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 6,
        "speed": 6,
        "stamina": 6,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 7,
        "speed": 7,
        "stamina": 7,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 8,
        "speed": 8,
        "stamina": 8,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 9,
        "speed": 9,
        "stamina": 9,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 10,
        "speed": 9,
        "stamina": 9,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "gullshad",
    "name": "Gullshad",
    "attackType": "Impatto",
    "dustType": "Recupero",
    "bonuses": [
      "Bonus kinsetto: estrazione",
      "Aumenta attacco: punto debole"
    ],
    "power": {
      "min": 1,
      "max": 6
    },
    "speed": {
      "min": 2,
      "max": 13
    },
    "stamina": {
      "min": 2,
      "max": 9
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 2,
        "stamina": 2,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 3,
        "stamina": 3,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 4,
        "stamina": 4,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 3,
        "speed": 5,
        "stamina": 5,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 4,
        "speed": 6,
        "stamina": 6,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 4,
        "speed": 7,
        "stamina": 7,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 5,
        "speed": 8,
        "stamina": 8,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 5,
        "speed": 9,
        "stamina": 8,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 6,
        "speed": 11,
        "stamina": 9,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 6,
        "speed": 13,
        "stamina": 9,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "arkmaiden",
    "name": "Arkmaiden",
    "attackType": "Impatto",
    "dustType": "Scoppio",
    "bonuses": [
      "Bonus kinsetto: estrazione",
      "Bonus kinsetto: carica rapida"
    ],
    "power": {
      "min": 1,
      "max": 8
    },
    "speed": {
      "min": 1,
      "max": 7
    },
    "stamina": {
      "min": 2,
      "max": 15
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 1,
        "stamina": 2,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 2,
        "stamina": 3,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 3,
        "stamina": 4,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 4,
        "stamina": 6,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 5,
        "speed": 5,
        "stamina": 8,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 6,
        "speed": 5,
        "stamina": 10,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 7,
        "speed": 6,
        "stamina": 12,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 7,
        "speed": 6,
        "stamina": 13,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 8,
        "speed": 7,
        "stamina": 14,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 8,
        "speed": 7,
        "stamina": 15,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "frattyx",
    "name": "Frattyx",
    "attackType": "Impatto",
    "dustType": "Recupero",
    "bonuses": [
      "Combo kinsetto bonus: elemento",
      "Bonus estratto: recupero"
    ],
    "power": {
      "min": 1,
      "max": 7
    },
    "speed": {
      "min": 3,
      "max": 14
    },
    "stamina": {
      "min": 1,
      "max": 9
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 3,
        "stamina": 1,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 4,
        "stamina": 2,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 5,
        "stamina": 3,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 6,
        "stamina": 4,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 4,
        "speed": 8,
        "stamina": 5,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 5,
        "speed": 10,
        "stamina": 6,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 5,
        "speed": 11,
        "stamina": 7,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 6,
        "speed": 12,
        "stamina": 8,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 6,
        "speed": 13,
        "stamina": 9,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 7,
        "speed": 14,
        "stamina": 9,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "liberix",
    "name": "Liberix",
    "attackType": "Impatto",
    "dustType": "Veleno",
    "bonuses": [
      "Combo kinsetto bonus: elemento",
      "Aum. kins.: recupero resistenza"
    ],
    "power": {
      "min": 3,
      "max": 14
    },
    "speed": {
      "min": 1,
      "max": 8
    },
    "stamina": {
      "min": 1,
      "max": 8
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 3,
        "speed": 1,
        "stamina": 1,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 4,
        "speed": 2,
        "stamina": 2,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 5,
        "speed": 3,
        "stamina": 3,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 6,
        "speed": 4,
        "stamina": 4,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 8,
        "speed": 5,
        "stamina": 5,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 10,
        "speed": 6,
        "stamina": 6,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 11,
        "speed": 7,
        "stamina": 7,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 12,
        "speed": 7,
        "stamina": 7,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 13,
        "speed": 8,
        "stamina": 8,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 14,
        "speed": 8,
        "stamina": 8,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "pseudocath",
    "name": "Pseudocath",
    "attackType": "Taglio",
    "dustType": "Scoppio",
    "bonuses": [
      "Aumenta attacco: polvere",
      "Bonus kinsetto: carica rapida"
    ],
    "power": {
      "min": 1,
      "max": 9
    },
    "speed": {
      "min": 2,
      "max": 15
    },
    "stamina": {
      "min": 1,
      "max": 6
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 2,
        "stamina": 1,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 3,
        "stamina": 2,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 4,
        "stamina": 3,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 6,
        "stamina": 3,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 5,
        "speed": 8,
        "stamina": 4,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 6,
        "speed": 10,
        "stamina": 4,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 7,
        "speed": 12,
        "stamina": 5,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 8,
        "speed": 13,
        "stamina": 5,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 9,
        "speed": 14,
        "stamina": 6,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 9,
        "speed": 15,
        "stamina": 6,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "cancadaman",
    "name": "Cancadaman",
    "attackType": "Taglio",
    "dustType": "Paralisi",
    "bonuses": [
      "Combo kinsetto bonus: elemento",
      "Aum. kins.: recupero resistenza"
    ],
    "power": {
      "min": 1,
      "max": 7
    },
    "speed": {
      "min": 1,
      "max": 10
    },
    "stamina": {
      "min": 2,
      "max": 13
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 1,
        "stamina": 2,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 2,
        "stamina": 3,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 3,
        "stamina": 4,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 4,
        "stamina": 5,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 5,
        "speed": 5,
        "stamina": 6,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 5,
        "speed": 6,
        "stamina": 7,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 6,
        "speed": 7,
        "stamina": 8,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 6,
        "speed": 8,
        "stamina": 9,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 7,
        "speed": 9,
        "stamina": 11,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 7,
        "speed": 10,
        "stamina": 13,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "ladytarge",
    "name": "Ladytarge",
    "attackType": "Impatto",
    "dustType": "Paralisi",
    "bonuses": [
      "Bonus kinsetto: estrazione",
      "Aumenta attacco: punto debole"
    ],
    "power": {
      "min": 1,
      "max": 8
    },
    "speed": {
      "min": 1,
      "max": 8
    },
    "stamina": {
      "min": 2,
      "max": 12
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 1,
        "stamina": 2,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 2,
        "stamina": 3,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 3,
        "stamina": 4,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 4,
        "stamina": 5,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 5,
        "speed": 5,
        "stamina": 6,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 6,
        "speed": 6,
        "stamina": 8,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 7,
        "speed": 7,
        "stamina": 10,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 7,
        "speed": 7,
        "stamina": 12,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 8,
        "speed": 8,
        "stamina": 12,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 8,
        "speed": 8,
        "stamina": 12,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "grancathar",
    "name": "Grancathar",
    "attackType": "Taglio",
    "dustType": "Recupero",
    "bonuses": [
      "Combo kinsetto bonus: elemento",
      "Bonus estratto: recupero"
    ],
    "power": {
      "min": 1,
      "max": 7
    },
    "speed": {
      "min": 3,
      "max": 14
    },
    "stamina": {
      "min": 1,
      "max": 9
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 3,
        "stamina": 1,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 4,
        "stamina": 2,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 5,
        "stamina": 3,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 6,
        "stamina": 4,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 4,
        "speed": 8,
        "stamina": 5,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 5,
        "speed": 10,
        "stamina": 6,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 5,
        "speed": 11,
        "stamina": 7,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 6,
        "speed": 12,
        "stamina": 8,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 6,
        "speed": 13,
        "stamina": 9,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 7,
        "speed": 14,
        "stamina": 9,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "alucanid-reale",
    "name": "Alucanid reale",
    "attackType": "Taglio",
    "dustType": "Veleno",
    "bonuses": [
      "Combo kinsetto bonus: elemento",
      "Aum. kins.: recupero resistenza"
    ],
    "power": {
      "min": 3,
      "max": 14
    },
    "speed": {
      "min": 1,
      "max": 8
    },
    "stamina": {
      "min": 1,
      "max": 8
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 3,
        "speed": 1,
        "stamina": 1,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 4,
        "speed": 2,
        "stamina": 2,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 5,
        "speed": 3,
        "stamina": 3,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 6,
        "speed": 4,
        "stamina": 4,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 8,
        "speed": 5,
        "stamina": 5,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 10,
        "speed": 6,
        "stamina": 6,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 11,
        "speed": 7,
        "stamina": 7,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 12,
        "speed": 7,
        "stamina": 7,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 13,
        "speed": 8,
        "stamina": 8,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 14,
        "speed": 8,
        "stamina": 8,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "bonnetfille",
    "name": "Bonnetfille",
    "attackType": "Impatto",
    "dustType": "Recupero",
    "bonuses": [
      "Aumenta attacco: polvere",
      "Bonus kinsetto: carica rapida"
    ],
    "power": {
      "min": 1,
      "max": 15
    },
    "speed": {
      "min": 1,
      "max": 6
    },
    "stamina": {
      "min": 2,
      "max": 9
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 1,
        "stamina": 2,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 2,
        "stamina": 3,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 2,
        "stamina": 4,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 3,
        "stamina": 5,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 6,
        "speed": 3,
        "stamina": 6,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 8,
        "speed": 4,
        "stamina": 7,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 10,
        "speed": 4,
        "stamina": 8,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 12,
        "speed": 5,
        "stamina": 8,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 14,
        "speed": 5,
        "stamina": 9,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 15,
        "speed": 6,
        "stamina": 9,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "alucanid",
    "name": "Alucanid",
    "attackType": "Taglio",
    "dustType": "Veleno",
    "bonuses": [
      "Bonus kinsetto: estrazione",
      "Aumenta attacco: punto debole"
    ],
    "power": {
      "min": 1,
      "max": 10
    },
    "speed": {
      "min": 1,
      "max": 9
    },
    "stamina": {
      "min": 1,
      "max": 9
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 1,
        "stamina": 1,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 2,
        "stamina": 2,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 3,
        "stamina": 3,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 4,
        "stamina": 4,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 5,
        "speed": 5,
        "stamina": 5,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 6,
        "speed": 6,
        "stamina": 6,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 7,
        "speed": 7,
        "stamina": 7,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 8,
        "speed": 8,
        "stamina": 8,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 9,
        "speed": 9,
        "stamina": 9,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 10,
        "speed": 9,
        "stamina": 9,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "omg",
    "name": "OMG",
    "attackType": "Taglio",
    "dustType": "Scoppio",
    "bonuses": [
      "Aumenta attacco: polvere",
      "Aumenta attacco: punto debole"
    ],
    "power": {
      "min": 1,
      "max": 6
    },
    "speed": {
      "min": 2,
      "max": 12
    },
    "stamina": {
      "min": 2,
      "max": 12
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 2,
        "stamina": 2,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 3,
        "stamina": 3,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 4,
        "stamina": 4,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 3,
        "speed": 5,
        "stamina": 5,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 4,
        "speed": 6,
        "stamina": 6,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 4,
        "speed": 8,
        "stamina": 8,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 5,
        "speed": 10,
        "stamina": 10,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 5,
        "speed": 12,
        "stamina": 12,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 6,
        "speed": 12,
        "stamina": 12,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 6,
        "speed": 12,
        "stamina": 12,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "culldrone",
    "name": "Culldrone",
    "attackType": "Taglio",
    "dustType": "Veleno",
    "bonuses": [
      "Bonus kinsetto: estrazione",
      "Bonus estratto: recupero"
    ],
    "power": {
      "min": 1,
      "max": 9
    },
    "speed": {
      "min": 1,
      "max": 9
    },
    "stamina": {
      "min": 1,
      "max": 8
    },
    "powderEffect": {
      "min": 1,
      "max": 13
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 1,
        "stamina": 1,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 2,
        "stamina": 2,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 3,
        "stamina": 3,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 4,
        "stamina": 4,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 5,
        "speed": 5,
        "stamina": 5,
        "powderEffect": 5
      },
      {
        "level": 6,
        "power": 6,
        "speed": 6,
        "stamina": 6,
        "powderEffect": 6
      },
      {
        "level": 7,
        "power": 7,
        "speed": 7,
        "stamina": 7,
        "powderEffect": 7
      },
      {
        "level": 8,
        "power": 8,
        "speed": 8,
        "stamina": 7,
        "powderEffect": 9
      },
      {
        "level": 9,
        "power": 9,
        "speed": 9,
        "stamina": 8,
        "powderEffect": 11
      },
      {
        "level": 10,
        "power": 9,
        "speed": 9,
        "stamina": 8,
        "powderEffect": 13
      }
    ]
  },
  {
    "slug": "rigiprayne",
    "name": "Rigiprayne",
    "attackType": "Taglio",
    "dustType": "Paralisi",
    "bonuses": [
      "Bonus kinsetto: estrazione",
      "Aumenta attacco: punto debole"
    ],
    "power": {
      "min": 1,
      "max": 8
    },
    "speed": {
      "min": 1,
      "max": 8
    },
    "stamina": {
      "min": 2,
      "max": 12
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 1,
        "stamina": 2,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 2,
        "stamina": 3,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 3,
        "stamina": 4,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 4,
        "speed": 4,
        "stamina": 5,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 5,
        "speed": 5,
        "stamina": 6,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 6,
        "speed": 6,
        "stamina": 8,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 7,
        "speed": 7,
        "stamina": 10,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 7,
        "speed": 7,
        "stamina": 12,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 8,
        "speed": 8,
        "stamina": 12,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 8,
        "speed": 8,
        "stamina": 12,
        "powderEffect": 15
      }
    ]
  },
  {
    "slug": "tagliavento",
    "name": "Tagliavento",
    "attackType": "Taglio",
    "dustType": "Recupero",
    "bonuses": [
      "Bonus kinsetto: estrazione",
      "Aumenta attacco: punto debole"
    ],
    "power": {
      "min": 1,
      "max": 6
    },
    "speed": {
      "min": 2,
      "max": 13
    },
    "stamina": {
      "min": 2,
      "max": 9
    },
    "powderEffect": {
      "min": 1,
      "max": 15
    },
    "levels": [
      {
        "level": 1,
        "power": 1,
        "speed": 2,
        "stamina": 2,
        "powderEffect": 1
      },
      {
        "level": 2,
        "power": 2,
        "speed": 3,
        "stamina": 3,
        "powderEffect": 2
      },
      {
        "level": 3,
        "power": 3,
        "speed": 4,
        "stamina": 4,
        "powderEffect": 3
      },
      {
        "level": 4,
        "power": 3,
        "speed": 5,
        "stamina": 5,
        "powderEffect": 4
      },
      {
        "level": 5,
        "power": 4,
        "speed": 6,
        "stamina": 6,
        "powderEffect": 6
      },
      {
        "level": 6,
        "power": 4,
        "speed": 7,
        "stamina": 7,
        "powderEffect": 8
      },
      {
        "level": 7,
        "power": 5,
        "speed": 8,
        "stamina": 8,
        "powderEffect": 10
      },
      {
        "level": 8,
        "power": 5,
        "speed": 9,
        "stamina": 8,
        "powderEffect": 12
      },
      {
        "level": 9,
        "power": 6,
        "speed": 11,
        "stamina": 9,
        "powderEffect": 14
      },
      {
        "level": 10,
        "power": 6,
        "speed": 13,
        "stamina": 9,
        "powderEffect": 15
      }
    ]
  }
];

export function getKinsectBySlug(slug: string | null | undefined): Kinsect | undefined {
  if (!slug) return undefined;
  return WILDS_KINSECTS.find((k) => k.slug === slug);
}
