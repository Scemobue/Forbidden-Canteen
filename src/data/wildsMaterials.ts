// Materiali di forgiatura ufficiali in italiano allineati a Kiranico & Gamertw
import { MATERIAL_CATEGORY_ICONS } from "./riseIcons";
import type { ArmorPieceCrafting, CraftingMaterial, RankCode } from "../types";

const PIECE_NAMES: Record<number, string> = {
  0: "Testa",
  1: "Busto",
  2: "Braccia",
  3: "Vita",
  4: "Gambe",
};

export function getMaterialIconUrl(materialName: string): string {
  const n = materialName.toLowerCase();
  if (
    n.includes("gemma") ||
    n.includes("rubino") ||
    n.includes("midollo") ||
    n.includes("cristallo wylk") ||
    n.includes("cuore") ||
    n.includes("zaffiro") ||
    n.includes("acquisfera") ||
    n.includes("nodulo") ||
    n.includes("gioiello") ||
    n.includes("cervella") ||
    n.includes("bulbo") ||
    n.includes("perla")
  ) {
    return MATERIAL_CATEGORY_ICONS.plate;
  }
  if (n.includes("piastra") || n.includes("mantello") || n.includes("cornea") || n.includes("pleura")) {
    return MATERIAL_CATEGORY_ICONS.mantle;
  }
  if (n.includes("corazza") || n.includes("carapace") || n.includes("guscio") || n.includes("sc. ribelle")) {
    return MATERIAL_CATEGORY_ICONS.carapace;
  }
  if (n.includes("scaglia") || n.includes("squama") || n.includes("cielolama")) {
    return MATERIAL_CATEGORY_ICONS.scale;
  }
  if (
    n.includes("pelle") ||
    n.includes("pelliccia") ||
    n.includes("peliccia") ||
    n.includes("pelo") ||
    n.includes("criniera") ||
    n.includes("cuoio") ||
    n.includes("velo") ||
    n.includes("vello") ||
    n.includes("ciglia") ||
    n.includes("tessuto") ||
    n.includes("stoffa") ||
    n.includes("tappeto")
  ) {
    return MATERIAL_CATEGORY_ICONS.hide;
  }
  if (n.includes("osso") || n.includes("teschio") || n.includes("mascella") || n.includes("sterno") || n.includes("corno")) {
    return MATERIAL_CATEGORY_ICONS.bone;
  }
  if (
    n.includes("artiglio") ||
    n.includes("zanna") ||
    n.includes("dente") ||
    n.includes("aculeo") ||
    n.includes("becco") ||
    n.includes("chela") ||
    n.includes("mandibola") ||
    n.includes("cesoia") ||
    n.includes("grinfia") ||
    n.includes("fenditore") ||
    n.includes("bisturi") ||
    n.includes("spuntone") ||
    n.includes("scalco") ||
    n.includes("baffo") ||
    n.includes("pungiglione")
  ) {
    return MATERIAL_CATEGORY_ICONS.claw;
  }
  if (n.includes("ala") || n.includes("membrana") || n.includes("piuma") || n.includes("pinna") || n.includes("crest") || n.includes("cresta") || n.includes("orecchio") || n.includes("tentacolo") || n.includes("testa")) {
    return MATERIAL_CATEGORY_ICONS.wing;
  }
  if (n.includes("coda")) {
    return MATERIAL_CATEGORY_ICONS.tail;
  }
  if (n.includes("sacca") || n.includes("ghiandola")) {
    return MATERIAL_CATEGORY_ICONS.sac;
  }
  if (n.includes("fluido") || n.includes("brodo") || n.includes("olio") || n.includes("muco") || n.includes("veleno") || n.includes("sangue") || n.includes("bollischiuma")) {
    return MATERIAL_CATEGORY_ICONS.fluid;
  }
  if (n.includes("ragnatela") || n.includes("seta") || n.includes("bozzolo")) {
    return MATERIAL_CATEGORY_ICONS.spiderweb;
  }
  if (
    n.includes("minerale") ||
    n.includes("ferro") ||
    n.includes("machalite") ||
    n.includes("dragonite") ||
    n.includes("carbalite") ||
    n.includes("fucium") ||
    n.includes("gracium") ||
    n.includes("glacium") ||
    n.includes("cristallo") ||
    n.includes("orichalcite") ||
    n.includes("dreugite") ||
    n.includes("pietra") ||
    n.includes("nerobrace") ||
    n.includes("vite") ||
    n.includes("pedale")
  ) {
    return MATERIAL_CATEGORY_ICONS.ore;
  }
  if (
    n.includes("wylk") ||
    n.includes("artian") ||
    n.includes("reliquia") ||
    n.includes("simbolo") ||
    n.includes("marchio") ||
    n.includes("certif") ||
    n.includes("biglietto") ||
    n.includes("buono") ||
    n.includes("catalogo") ||
    n.includes("schizzo") ||
    n.includes("dati") ||
    n.includes("replica") ||
    n.includes("moneta") ||
    n.includes("poster") ||
    n.includes("progetto") ||
    n.includes("ricettario") ||
    n.includes("frammento")
  ) {
    return MATERIAL_CATEGORY_ICONS.dracolite;
  }
  return MATERIAL_CATEGORY_ICONS.scale;
}

const EXACT_ARMOR_CRAFTING: Record<string, { zennyCost: number; materials: CraftingMaterial[] }> = {
  "Speranza::L::0": {
    "zennyCost": 100,
    "materials": []
  },
  "Speranza::L::1": {
    "zennyCost": 100,
    "materials": []
  },
  "Speranza::L::2": {
    "zennyCost": 100,
    "materials": []
  },
  "Speranza::L::3": {
    "zennyCost": 100,
    "materials": []
  },
  "Speranza::L::4": {
    "zennyCost": 100,
    "materials": []
  },
  "Speranza::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Osso resistente",
        "quantity": 2
      },
      {
        "name": "Minerale ferroso",
        "quantity": 1
      }
    ]
  },
  "Speranza::H::1": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Osso resistente",
        "quantity": 1
      },
      {
        "name": "Cristallo terra",
        "quantity": 1
      }
    ]
  },
  "Speranza::H::2": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Osso resistente",
        "quantity": 2
      },
      {
        "name": "Cristallo terra",
        "quantity": 1
      }
    ]
  },
  "Speranza::H::3": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Osso resistente",
        "quantity": 1
      },
      {
        "name": "Minerale ferroso",
        "quantity": 1
      }
    ]
  },
  "Speranza::H::4": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Osso resistente",
        "quantity": 3
      }
    ]
  },
  "Cuoio::L::0": {
    "zennyCost": 100,
    "materials": []
  },
  "Cuoio::L::1": {
    "zennyCost": 100,
    "materials": []
  },
  "Cuoio::L::2": {
    "zennyCost": 100,
    "materials": []
  },
  "Cuoio::L::3": {
    "zennyCost": 100,
    "materials": []
  },
  "Cuoio::L::4": {
    "zennyCost": 100,
    "materials": []
  },
  "Cuoio::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Pelle di guardiano",
        "quantity": 1
      }
    ]
  },
  "Cuoio::H::1": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Pelle di guardiano",
        "quantity": 1
      },
      {
        "name": "Minerale machalite",
        "quantity": 1
      }
    ]
  },
  "Cuoio::H::2": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Pelle di guardiano",
        "quantity": 1
      },
      {
        "name": "Minerale machalite",
        "quantity": 1
      }
    ]
  },
  "Cuoio::H::3": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Pelle di guardiano",
        "quantity": 1
      }
    ]
  },
  "Cuoio::H::4": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Pelle di guardiano",
        "quantity": 1
      },
      {
        "name": "Minerale machalite",
        "quantity": 1
      }
    ]
  },
  "Cotta di maglia::L::0": {
    "zennyCost": 100,
    "materials": []
  },
  "Cotta di maglia::L::1": {
    "zennyCost": 100,
    "materials": []
  },
  "Cotta di maglia::L::2": {
    "zennyCost": 100,
    "materials": []
  },
  "Cotta di maglia::L::3": {
    "zennyCost": 100,
    "materials": []
  },
  "Cotta di maglia::L::4": {
    "zennyCost": 100,
    "materials": []
  },
  "Cotta di maglia::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Scaglia di guardiano",
        "quantity": 1
      },
      {
        "name": "Glacium",
        "quantity": 1
      }
    ]
  },
  "Cotta di maglia::H::1": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Scaglia di guardiano",
        "quantity": 1
      }
    ]
  },
  "Cotta di maglia::H::2": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Scaglia di guardiano",
        "quantity": 1
      },
      {
        "name": "Glacium",
        "quantity": 1
      }
    ]
  },
  "Cotta di maglia::H::3": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Scaglia di guardiano",
        "quantity": 1
      }
    ]
  },
  "Cotta di maglia::H::4": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Scaglia di guardiano",
        "quantity": 1
      },
      {
        "name": "Glacium",
        "quantity": 1
      }
    ]
  },
  "Osso::L::0": {
    "zennyCost": 100,
    "materials": [
      {
        "name": "Osso misterioso",
        "quantity": 1
      }
    ]
  },
  "Osso::L::1": {
    "zennyCost": 100,
    "materials": [
      {
        "name": "Osso misterioso",
        "quantity": 1
      }
    ]
  },
  "Osso::L::2": {
    "zennyCost": 100,
    "materials": [
      {
        "name": "Osso misterioso",
        "quantity": 1
      }
    ]
  },
  "Osso::L::3": {
    "zennyCost": 100,
    "materials": [
      {
        "name": "Osso misterioso",
        "quantity": 1
      }
    ]
  },
  "Osso::L::4": {
    "zennyCost": 100,
    "materials": [
      {
        "name": "Osso misterioso",
        "quantity": 1
      }
    ]
  },
  "Osso::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Osso di qualità",
        "quantity": 1
      },
      {
        "name": "Ghiacciosso congelato",
        "quantity": 1
      }
    ]
  },
  "Osso::H::1": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Osso di qualità",
        "quantity": 1
      },
      {
        "name": "Oleosso bruciato",
        "quantity": 1
      }
    ]
  },
  "Osso::H::2": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Osso di qualità",
        "quantity": 1
      },
      {
        "name": "Ghiacciosso congelato",
        "quantity": 1
      }
    ]
  },
  "Osso::H::3": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Osso di qualità",
        "quantity": 1
      },
      {
        "name": "Osso di guardiano",
        "quantity": 1
      }
    ]
  },
  "Osso::H::4": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Osso di qualità",
        "quantity": 1
      },
      {
        "name": "Oleosso bruciato",
        "quantity": 1
      }
    ]
  },
  "Bulaqchi::L::0": {
    "zennyCost": 100,
    "materials": [
      {
        "name": "Bulaqchi: corazza",
        "quantity": 2
      }
    ]
  },
  "Bulaqchi::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Bulaqchi: carapace",
        "quantity": 5
      }
    ]
  },
  "Talioth::L::2": {
    "zennyCost": 100,
    "materials": [
      {
        "name": "Talioth: scaglia",
        "quantity": 1
      },
      {
        "name": "Zanna affilata",
        "quantity": 1
      }
    ]
  },
  "Talioth::H::2": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Talioth: scaglia+",
        "quantity": 3
      },
      {
        "name": "Zanna appuntita",
        "quantity": 2
      }
    ]
  },
  "Chatacabra::L::0": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Chatacabra: scaglia",
        "quantity": 2
      },
      {
        "name": "Chatacabra: mandibola",
        "quantity": 1
      }
    ]
  },
  "Chatacabra::L::1": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Chatacabra: scaglia",
        "quantity": 2
      },
      {
        "name": "Chatacabra: pelle",
        "quantity": 2
      },
      {
        "name": "Chatacabra: corazza",
        "quantity": 1
      }
    ]
  },
  "Chatacabra::L::2": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Chatacabra: pelle",
        "quantity": 2
      },
      {
        "name": "Chatacabra: corazza",
        "quantity": 1
      }
    ]
  },
  "Chatacabra::L::3": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Chatacabra: certificato",
        "quantity": 1
      },
      {
        "name": "Chatacabra: scaglia",
        "quantity": 2
      },
      {
        "name": "Chatacabra: mandibola",
        "quantity": 1
      },
      {
        "name": "Zanna affilata",
        "quantity": 1
      }
    ]
  },
  "Chatacabra::L::4": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Chatacabra: mandibola",
        "quantity": 1
      },
      {
        "name": "Chatacabra: corazza",
        "quantity": 1
      },
      {
        "name": "Osso misterioso",
        "quantity": 1
      }
    ]
  },
  "Chatacabra::H::0": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Chatacabra: scaglia+",
        "quantity": 2
      },
      {
        "name": "Chatacabra: mandibola+",
        "quantity": 1
      },
      {
        "name": "Osso resistente",
        "quantity": 1
      }
    ]
  },
  "Chatacabra::H::1": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Chatacabra: certificato S",
        "quantity": 1
      },
      {
        "name": "Chatacabra: carapace",
        "quantity": 2
      },
      {
        "name": "Osso di qualità",
        "quantity": 1
      }
    ]
  },
  "Chatacabra::H::2": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Chatacabra: scaglia+",
        "quantity": 2
      },
      {
        "name": "Chatacabra: pelle+",
        "quantity": 2
      },
      {
        "name": "Chatacabra: mandibola+",
        "quantity": 1
      },
      {
        "name": "Chatacabra: carapace",
        "quantity": 1
      }
    ]
  },
  "Chatacabra::H::3": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Chatacabra: certificato S",
        "quantity": 1
      },
      {
        "name": "Chatacabra: pelle+",
        "quantity": 3
      },
      {
        "name": "Chatacabra: carapace",
        "quantity": 1
      }
    ]
  },
  "Chatacabra::H::4": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Chatacabra: certificato S",
        "quantity": 1
      },
      {
        "name": "Chatacabra: scaglia+",
        "quantity": 2
      },
      {
        "name": "Chatacabra: mandibola+",
        "quantity": 1
      },
      {
        "name": "Pterowyvern: pelle+",
        "quantity": 1
      }
    ]
  },
  "Quematrice::L::0": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Quematrice: certificato",
        "quantity": 1
      },
      {
        "name": "Quematrice: coda",
        "quantity": 1
      },
      {
        "name": "Quematrice: fluido",
        "quantity": 1
      },
      {
        "name": "Minerale ferroso",
        "quantity": 1
      }
    ]
  },
  "Quematrice::L::1": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Quematrice: fluido",
        "quantity": 1
      },
      {
        "name": "Quematrice: cresta",
        "quantity": 1
      },
      {
        "name": "Quematrice: coda",
        "quantity": 1
      }
    ]
  },
  "Quematrice::L::2": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Quematrice: scaglia",
        "quantity": 2
      },
      {
        "name": "Quematrice: fluido",
        "quantity": 1
      }
    ]
  },
  "Quematrice::L::3": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Quematrice: pelle",
        "quantity": 2
      },
      {
        "name": "Quematrice: cresta",
        "quantity": 1
      }
    ]
  },
  "Quematrice::L::4": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Quematrice: scaglia",
        "quantity": 2
      },
      {
        "name": "Quematrice: pelle",
        "quantity": 2
      },
      {
        "name": "Quematrice: cresta",
        "quantity": 1
      }
    ]
  },
  "Quematrice::H::0": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Quematrice: certificato S",
        "quantity": 1
      },
      {
        "name": "Quematrice: fluido+",
        "quantity": 2
      },
      {
        "name": "Quematrice: pelle+",
        "quantity": 2
      },
      {
        "name": "Osso di qualità",
        "quantity": 1
      }
    ]
  },
  "Quematrice::H::1": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Quematrice: certificato S",
        "quantity": 1
      },
      {
        "name": "Quematrice: cresta+",
        "quantity": 1
      },
      {
        "name": "Quematrice: coda",
        "quantity": 1
      },
      {
        "name": "Pietra del fuoco",
        "quantity": 1
      }
    ]
  },
  "Quematrice::H::2": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Quematrice: scaglia+",
        "quantity": 3
      },
      {
        "name": "Quematrice: pelle+",
        "quantity": 3
      },
      {
        "name": "Quematrice: fluido+",
        "quantity": 1
      },
      {
        "name": "Quematrice: cresta+",
        "quantity": 1
      }
    ]
  },
  "Quematrice::H::3": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Quematrice: certificato S",
        "quantity": 1
      },
      {
        "name": "Quematrice: pelle+",
        "quantity": 2
      },
      {
        "name": "Quematrice: cresta+",
        "quantity": 1
      }
    ]
  },
  "Quematrice::H::4": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Quematrice: scaglia+",
        "quantity": 3
      },
      {
        "name": "Quematrice: fluido+",
        "quantity": 1
      },
      {
        "name": "Osso affilato",
        "quantity": 1
      }
    ]
  },
  "Lega::L::0": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Minerale machalite",
        "quantity": 1
      },
      {
        "name": "Minerale ferroso",
        "quantity": 1
      }
    ]
  },
  "Lega::L::1": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Minerale machalite",
        "quantity": 1
      },
      {
        "name": "Minerale ferroso",
        "quantity": 1
      }
    ]
  },
  "Lega::L::2": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Minerale machalite",
        "quantity": 1
      },
      {
        "name": "Minerale ferroso",
        "quantity": 1
      }
    ]
  },
  "Lega::L::3": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Minerale machalite",
        "quantity": 1
      },
      {
        "name": "Cristallo terra",
        "quantity": 1
      }
    ]
  },
  "Lega::L::4": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Minerale machalite",
        "quantity": 1
      },
      {
        "name": "Cristallo terra",
        "quantity": 1
      }
    ]
  },
  "Lega::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Carbalite",
        "quantity": 1
      },
      {
        "name": "Dragonite",
        "quantity": 3
      }
    ]
  },
  "Lega::H::1": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Carbalite",
        "quantity": 1
      },
      {
        "name": "Dragonite",
        "quantity": 2
      }
    ]
  },
  "Lega::H::2": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Carbalite",
        "quantity": 1
      },
      {
        "name": "Dragonite",
        "quantity": 3
      }
    ]
  },
  "Lega::H::3": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Carbalite",
        "quantity": 1
      },
      {
        "name": "Dragonite",
        "quantity": 2
      }
    ]
  },
  "Lega::H::4": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Carbalite",
        "quantity": 1
      },
      {
        "name": "Dragonite",
        "quantity": 2
      }
    ]
  },
  "Piragill::L::4": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Piragill: pinna",
        "quantity": 1
      },
      {
        "name": "Minerale machalite",
        "quantity": 1
      }
    ]
  },
  "Piragill::H::4": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Piragill: pinna+",
        "quantity": 3
      },
      {
        "name": "Carbalite",
        "quantity": 2
      }
    ]
  },
  "Vespoid::L::0": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Vespoid: corazza",
        "quantity": 1
      },
      {
        "name": "Osso misterioso",
        "quantity": 1
      }
    ]
  },
  "Vespoid::L::1": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Vespoid: corazza",
        "quantity": 1
      },
      {
        "name": "Osso misterioso",
        "quantity": 1
      }
    ]
  },
  "Vespoid::L::2": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Vespoid: corazza",
        "quantity": 1
      },
      {
        "name": "Vespoid: ala",
        "quantity": 1
      }
    ]
  },
  "Vespoid::L::3": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Vespoid: corazza",
        "quantity": 1
      },
      {
        "name": "Fluido di mostro",
        "quantity": 1
      }
    ]
  },
  "Vespoid::L::4": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Vespoid: corazza",
        "quantity": 1
      },
      {
        "name": "Vespoid: ala",
        "quantity": 1
      }
    ]
  },
  "Vespoid::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Vespoid: carapace",
        "quantity": 2
      },
      {
        "name": "Brodo di mostro",
        "quantity": 3
      }
    ]
  },
  "Vespoid::H::1": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Vespoid: carapace",
        "quantity": 2
      },
      {
        "name": "Vespoid: ala interna",
        "quantity": 2
      }
    ]
  },
  "Vespoid::H::2": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Vespoid: carapace",
        "quantity": 2
      },
      {
        "name": "Vespoid: ala interna",
        "quantity": 3
      }
    ]
  },
  "Vespoid::H::3": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Vespoid: carapace",
        "quantity": 2
      },
      {
        "name": "Osso di qualità",
        "quantity": 2
      }
    ]
  },
  "Vespoid::H::4": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Vespoid: carapace",
        "quantity": 2
      },
      {
        "name": "Osso di qualità",
        "quantity": 1
      }
    ]
  },
  "Gajau::L::4": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Gajau: pelle",
        "quantity": 1
      }
    ]
  },
  "Gajau::H::4": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Gajau: pelle",
        "quantity": 3
      },
      {
        "name": "Brodo di mostro",
        "quantity": 5
      }
    ]
  },
  "Lala Barina::L::0": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Lala Barina: inflorescenza",
        "quantity": 2
      },
      {
        "name": "Lala Barina: muco",
        "quantity": 1
      }
    ]
  },
  "Lala Barina::L::1": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Lala Barina: inflorescenza",
        "quantity": 2
      },
      {
        "name": "Lala Barina: corazza",
        "quantity": 2
      },
      {
        "name": "Lala Barina: aculeo",
        "quantity": 1
      }
    ]
  },
  "Lala Barina::L::2": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Lala Barina: corazza",
        "quantity": 2
      },
      {
        "name": "Lala Barina: artiglio",
        "quantity": 1
      }
    ]
  },
  "Lala Barina::L::3": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Lala Barina: muco",
        "quantity": 1
      },
      {
        "name": "Lala Barina: artiglio",
        "quantity": 1
      },
      {
        "name": "Lala Barina: aculeo",
        "quantity": 1
      }
    ]
  },
  "Lala Barina::L::4": {
    "zennyCost": 200,
    "materials": [
      {
        "name": "Lala Barina: certificato",
        "quantity": 1
      },
      {
        "name": "Lala Barina: inflorescenza",
        "quantity": 2
      },
      {
        "name": "Lala Barina: muco",
        "quantity": 1
      },
      {
        "name": "Fluido di mostro",
        "quantity": 1
      }
    ]
  },
  "Lala Barina::H::0": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Lala Barina: certificato S",
        "quantity": 1
      },
      {
        "name": "Lala Barina: carapace",
        "quantity": 3
      },
      {
        "name": "Lala Barina: artiglio+",
        "quantity": 2
      }
    ]
  },
  "Lala Barina::H::1": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Lala Barina: inflorescenza+",
        "quantity": 2
      },
      {
        "name": "Lala Barina: carapace",
        "quantity": 2
      },
      {
        "name": "Lala Barina: muco+",
        "quantity": 1
      },
      {
        "name": "Lala Barina: aculeo+",
        "quantity": 1
      }
    ]
  },
  "Lala Barina::H::2": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Lala Barina: certificato S",
        "quantity": 1
      },
      {
        "name": "Lala Barina: artiglio+",
        "quantity": 1
      },
      {
        "name": "Lala Barina: aculeo+",
        "quantity": 1
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Lala Barina::H::3": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Lala Barina: inflorescenza+",
        "quantity": 2
      },
      {
        "name": "Lala Barina: muco+",
        "quantity": 2
      },
      {
        "name": "Carbalite",
        "quantity": 2
      }
    ]
  },
  "Lala Barina::H::4": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Lala Barina: certificato S",
        "quantity": 1
      },
      {
        "name": "Lala Barina: inflorescenza+",
        "quantity": 2
      },
      {
        "name": "Lala Barina: muco+",
        "quantity": 1
      },
      {
        "name": "Novacristallo",
        "quantity": 1
      }
    ]
  },
  "Conga::L::0": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Congalala: artiglio",
        "quantity": 2
      },
      {
        "name": "Pelle vibrante",
        "quantity": 1
      }
    ]
  },
  "Conga::L::1": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Congalala: pelle",
        "quantity": 2
      },
      {
        "name": "Congalala: artiglio",
        "quantity": 1
      },
      {
        "name": "Pelle vibrante",
        "quantity": 1
      }
    ]
  },
  "Conga::L::2": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Congalala: zanna",
        "quantity": 1
      },
      {
        "name": "Pelle vibrante",
        "quantity": 1
      },
      {
        "name": "Minerale machalite",
        "quantity": 1
      }
    ]
  },
  "Conga::L::3": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Congalala: pelle",
        "quantity": 2
      },
      {
        "name": "Congalala: zanna",
        "quantity": 1
      }
    ]
  },
  "Conga::L::4": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Congalala: certificato",
        "quantity": 1
      },
      {
        "name": "Congalala: pelle",
        "quantity": 1
      },
      {
        "name": "Congalala: zanna",
        "quantity": 1
      },
      {
        "name": "Conga: pelle",
        "quantity": 1
      }
    ]
  },
  "Conga::H::0": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Congalala: pelle+",
        "quantity": 2
      },
      {
        "name": "Congalala: zanna+",
        "quantity": 1
      },
      {
        "name": "Osso resistente",
        "quantity": 1
      }
    ]
  },
  "Conga::H::1": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Congalala: pelle+",
        "quantity": 2
      },
      {
        "name": "Congalala: artiglio+",
        "quantity": 2
      },
      {
        "name": "Congalala: zanna+",
        "quantity": 1
      },
      {
        "name": "Pelle vibrante+",
        "quantity": 1
      }
    ]
  },
  "Conga::H::2": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Congalala: certificato S",
        "quantity": 1
      },
      {
        "name": "Pelle vibrante+",
        "quantity": 1
      },
      {
        "name": "Conga: pelle+",
        "quantity": 2
      }
    ]
  },
  "Conga::H::3": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Congalala: certificato S",
        "quantity": 1
      },
      {
        "name": "Congalala: artiglio+",
        "quantity": 3
      },
      {
        "name": "Pelle vibrante+",
        "quantity": 1
      }
    ]
  },
  "Conga::H::4": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Congalala: certificato S",
        "quantity": 1
      },
      {
        "name": "Congalala: pelle+",
        "quantity": 2
      },
      {
        "name": "Congalala: zanna+",
        "quantity": 1
      },
      {
        "name": "Zanna appuntita",
        "quantity": 1
      }
    ]
  },
  "Balahara::L::0": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Balahara: scaglia",
        "quantity": 2
      },
      {
        "name": "Balahara: teschio",
        "quantity": 1
      }
    ]
  },
  "Balahara::L::1": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Balahara: scaglia",
        "quantity": 2
      },
      {
        "name": "Balahara: corazza",
        "quantity": 1
      },
      {
        "name": "Balahara: coda",
        "quantity": 1
      }
    ]
  },
  "Balahara::L::2": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Balahara: teschio",
        "quantity": 1
      },
      {
        "name": "Balahara: coda",
        "quantity": 1
      },
      {
        "name": "Sacca acquatica",
        "quantity": 1
      }
    ]
  },
  "Balahara::L::3": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Balahara: certificato",
        "quantity": 1
      },
      {
        "name": "Balahara: scaglia",
        "quantity": 2
      },
      {
        "name": "Balahara: corazza",
        "quantity": 1
      },
      {
        "name": "Balahara: perla nera",
        "quantity": 1
      }
    ]
  },
  "Balahara::L::4": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Balahara: corazza",
        "quantity": 2
      },
      {
        "name": "Balahara: teschio",
        "quantity": 1
      }
    ]
  },
  "Balahara::H::0": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Balahara: certificato S",
        "quantity": 1
      },
      {
        "name": "Balahara: carapace",
        "quantity": 2
      },
      {
        "name": "Balahara: teschio+",
        "quantity": 1
      }
    ]
  },
  "Balahara::H::1": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Balahara: scaglia+",
        "quantity": 2
      },
      {
        "name": "Balahara: teschio+",
        "quantity": 1
      },
      {
        "name": "Osso affilato",
        "quantity": 1
      }
    ]
  },
  "Balahara::H::2": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Balahara: scaglia+",
        "quantity": 2
      },
      {
        "name": "Balahara: carapace",
        "quantity": 2
      },
      {
        "name": "Balahara: teschio+",
        "quantity": 1
      },
      {
        "name": "Balahara: coda",
        "quantity": 1
      }
    ]
  },
  "Balahara::H::3": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Balahara: certificato S",
        "quantity": 1
      },
      {
        "name": "Balahara: teschio+",
        "quantity": 1
      },
      {
        "name": "Sacca torrente",
        "quantity": 1
      }
    ]
  },
  "Balahara::H::4": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Balahara: certificato S",
        "quantity": 1
      },
      {
        "name": "Balahara: scaglia+",
        "quantity": 2
      },
      {
        "name": "Balahara: carapace",
        "quantity": 2
      },
      {
        "name": "Balahara: perla nera",
        "quantity": 1
      }
    ]
  },
  "Doshaguma::L::0": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Doshaguma: pelliccia",
        "quantity": 2
      },
      {
        "name": "Doshaguma: pelle",
        "quantity": 2
      },
      {
        "name": "Doshaguma: zanna",
        "quantity": 1
      },
      {
        "name": "Corazza di erbivoro",
        "quantity": 1
      }
    ]
  },
  "Doshaguma::L::1": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Doshaguma: pelliccia",
        "quantity": 2
      },
      {
        "name": "Doshaguma: artiglio",
        "quantity": 1
      }
    ]
  },
  "Doshaguma::L::2": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Doshaguma: pelle",
        "quantity": 2
      },
      {
        "name": "Doshaguma: zanna",
        "quantity": 1
      }
    ]
  },
  "Doshaguma::L::3": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Doshaguma: artiglio",
        "quantity": 1
      },
      {
        "name": "Doshaguma: zanna",
        "quantity": 2
      },
      {
        "name": "Osso resistente",
        "quantity": 1
      }
    ]
  },
  "Doshaguma::L::4": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Doshaguma: certificato",
        "quantity": 1
      },
      {
        "name": "Doshaguma: pelliccia",
        "quantity": 2
      },
      {
        "name": "Doshaguma: artiglio",
        "quantity": 1
      },
      {
        "name": "Osso bruto",
        "quantity": 1
      }
    ]
  },
  "Doshaguma::H::0": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Doshaguma: certificato S",
        "quantity": 2
      },
      {
        "name": "Doshaguma: zanna+",
        "quantity": 3
      },
      {
        "name": "Osso di qualità",
        "quantity": 2
      }
    ]
  },
  "Doshaguma::H::1": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Doshaguma: certificato S",
        "quantity": 1
      },
      {
        "name": "Doshaguma: pelle+",
        "quantity": 5
      },
      {
        "name": "Doshaguma: zanna+",
        "quantity": 2
      },
      {
        "name": "Carapace di erbivoro",
        "quantity": 2
      }
    ]
  },
  "Doshaguma::H::2": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Doshaguma: pelliccia+",
        "quantity": 3
      },
      {
        "name": "Doshaguma: artiglio+",
        "quantity": 2
      },
      {
        "name": "Doshaguma: zanna+",
        "quantity": 2
      },
      {
        "name": "Osso resistente grande",
        "quantity": 3
      }
    ]
  },
  "Doshaguma::H::3": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Doshaguma: certificato S",
        "quantity": 1
      },
      {
        "name": "Doshaguma: pelliccia+",
        "quantity": 5
      },
      {
        "name": "Doshaguma: artiglio+",
        "quantity": 3
      },
      {
        "name": "Gemma bestiale",
        "quantity": 1
      }
    ]
  },
  "Doshaguma::H::4": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Doshaguma: pelliccia+",
        "quantity": 3
      },
      {
        "name": "Doshaguma: pelle+",
        "quantity": 4
      },
      {
        "name": "Doshaguma: artiglio+",
        "quantity": 2
      },
      {
        "name": "Zanna appuntita",
        "quantity": 2
      }
    ]
  },
  "Lingotto::L::0": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Dragonite",
        "quantity": 1
      },
      {
        "name": "Minerale machalite",
        "quantity": 1
      }
    ]
  },
  "Lingotto::L::1": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Dragonite",
        "quantity": 1
      },
      {
        "name": "Cristallo terra",
        "quantity": 1
      }
    ]
  },
  "Lingotto::L::2": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Dragonite",
        "quantity": 1
      },
      {
        "name": "Minerale machalite",
        "quantity": 1
      }
    ]
  },
  "Lingotto::L::3": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Dragonite",
        "quantity": 1
      },
      {
        "name": "Cristallo terra",
        "quantity": 1
      }
    ]
  },
  "Lingotto::L::4": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Dragonite",
        "quantity": 1
      },
      {
        "name": "Pietra del fuoco",
        "quantity": 1
      }
    ]
  },
  "Lingotto::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Fucium",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 2
      },
      {
        "name": "Minerale lavico",
        "quantity": 1
      }
    ]
  },
  "Lingotto::H::1": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Fucium",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 1
      },
      {
        "name": "Glacium",
        "quantity": 4
      }
    ]
  },
  "Lingotto::H::2": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Fucium",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 2
      },
      {
        "name": "Cristallo luce",
        "quantity": 2
      }
    ]
  },
  "Lingotto::H::3": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Fucium",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 3
      },
      {
        "name": "Novacristallo",
        "quantity": 1
      }
    ]
  },
  "Lingotto::H::4": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Fucium",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 1
      },
      {
        "name": "Pietra del fuoco",
        "quantity": 2
      }
    ]
  },
  "Kranodath::L::1": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Kranodath: teschio",
        "quantity": 1
      },
      {
        "name": "Oleosso bruciato",
        "quantity": 1
      }
    ]
  },
  "Kranodath::H::1": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Kranodath: teschio+",
        "quantity": 4
      },
      {
        "name": "Minerale lavico",
        "quantity": 2
      }
    ]
  },
  "Comaqchi::L::0": {
    "zennyCost": 400,
    "materials": [
      {
        "name": "Comaqchi: corazza",
        "quantity": 2
      }
    ]
  },
  "Comaqchi::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Comaqchi: carapace",
        "quantity": 5
      }
    ]
  },
  "Rompopolo::L::0": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Rompopolo: pelle",
        "quantity": 2
      },
      {
        "name": "Rompopolo: artiglio",
        "quantity": 1
      },
      {
        "name": "Rompopolo: becco",
        "quantity": 1
      }
    ]
  },
  "Rompopolo::L::1": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Rompopolo: pelle",
        "quantity": 2
      },
      {
        "name": "Pelle velenosa maculata",
        "quantity": 1
      }
    ]
  },
  "Rompopolo::L::2": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Pelle velenosa maculata",
        "quantity": 1
      },
      {
        "name": "Rompopolo: becco",
        "quantity": 1
      },
      {
        "name": "Sacca velenosa",
        "quantity": 1
      }
    ]
  },
  "Rompopolo::L::3": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Rompopolo: certificato",
        "quantity": 1
      },
      {
        "name": "Rompopolo: pelle",
        "quantity": 2
      },
      {
        "name": "Pelle velenosa maculata",
        "quantity": 1
      },
      {
        "name": "Dragonite",
        "quantity": 1
      }
    ]
  },
  "Rompopolo::L::4": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Rompopolo: artiglio",
        "quantity": 2
      },
      {
        "name": "Rompopolo: becco",
        "quantity": 1
      }
    ]
  },
  "Rompopolo::H::0": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Rompopolo: certificato S",
        "quantity": 1
      },
      {
        "name": "Rompopolo: artiglio+",
        "quantity": 3
      },
      {
        "name": "Rompopolo: becco+",
        "quantity": 1
      }
    ]
  },
  "Rompopolo::H::1": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Rompopolo: pelle+",
        "quantity": 2
      },
      {
        "name": "Pelle velenosa maculata+",
        "quantity": 2
      },
      {
        "name": "Osso affilato",
        "quantity": 1
      }
    ]
  },
  "Rompopolo::H::2": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Rompopolo: pelle+",
        "quantity": 2
      },
      {
        "name": "Rompopolo: artiglio+",
        "quantity": 2
      },
      {
        "name": "Pelle velenosa maculata+",
        "quantity": 1
      },
      {
        "name": "Rompopolo: becco+",
        "quantity": 1
      }
    ]
  },
  "Rompopolo::H::3": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Rompopolo: certificato S",
        "quantity": 1
      },
      {
        "name": "Rompopolo: pelle+",
        "quantity": 2
      },
      {
        "name": "Pelle velenosa maculata+",
        "quantity": 2
      },
      {
        "name": "Kranodath: teschio+",
        "quantity": 1
      }
    ]
  },
  "Rompopolo::H::4": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Rompopolo: certificato S",
        "quantity": 1
      },
      {
        "name": "Rompopolo: becco+",
        "quantity": 2
      },
      {
        "name": "Sacca tossica",
        "quantity": 1
      }
    ]
  },
  "Nerscylla::L::0": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Nerscylla: certificato",
        "quantity": 1
      },
      {
        "name": "Pelle gommosa",
        "quantity": 1
      },
      {
        "name": "Nerscylla: chela",
        "quantity": 1
      },
      {
        "name": "Sacca soporifera",
        "quantity": 1
      }
    ]
  },
  "Nerscylla::L::1": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Nerscylla: artiglio",
        "quantity": 2
      },
      {
        "name": "Nerscylla: spuntone",
        "quantity": 1
      }
    ]
  },
  "Nerscylla::L::2": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Nerscylla: corazza",
        "quantity": 2
      },
      {
        "name": "Nerscylla: artiglio",
        "quantity": 1
      },
      {
        "name": "Nerscylla: spuntone",
        "quantity": 1
      }
    ]
  },
  "Nerscylla::L::3": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Nerscylla: chela",
        "quantity": 1
      },
      {
        "name": "Nerscylla: spuntone",
        "quantity": 1
      },
      {
        "name": "Pelle gommosa",
        "quantity": 1
      }
    ]
  },
  "Nerscylla::L::4": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Nerscylla: corazza",
        "quantity": 2
      },
      {
        "name": "Nerscylla: chela",
        "quantity": 1
      }
    ]
  },
  "Nerscylla::H::0": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Nerscylla: carapace",
        "quantity": 2
      },
      {
        "name": "Nerscylla: cesoia",
        "quantity": 1
      },
      {
        "name": "Brodo di mostro",
        "quantity": 2
      }
    ]
  },
  "Nerscylla::H::1": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Nerscylla: certificato S",
        "quantity": 1
      },
      {
        "name": "Nerscylla: cesoia",
        "quantity": 1
      },
      {
        "name": "Nerscylla: artiglio+",
        "quantity": 2
      },
      {
        "name": "Gemma wyvern rapace",
        "quantity": 1
      }
    ]
  },
  "Nerscylla::H::2": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Nerscylla: carapace",
        "quantity": 3
      },
      {
        "name": "Nerscylla: artiglio+",
        "quantity": 3
      },
      {
        "name": "Nerscylla: cesoia",
        "quantity": 1
      },
      {
        "name": "Nerscylla: spuntone+",
        "quantity": 1
      }
    ]
  },
  "Nerscylla::H::3": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Nerscylla: certificato S",
        "quantity": 1
      },
      {
        "name": "Nerscylla: artiglio+",
        "quantity": 2
      },
      {
        "name": "Nerscylla: spuntone+",
        "quantity": 2
      },
      {
        "name": "Comaqchi: carapace",
        "quantity": 2
      }
    ]
  },
  "Nerscylla::H::4": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Nerscylla: certificato S",
        "quantity": 1
      },
      {
        "name": "Nerscylla: spuntone+",
        "quantity": 1
      },
      {
        "name": "Pelle gommosa+",
        "quantity": 2
      },
      {
        "name": "Sacca comatosa",
        "quantity": 1
      }
    ]
  },
  "Hirabami::L::0": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Hirabami: membrana",
        "quantity": 1
      },
      {
        "name": "Hirabami: artiglio coda",
        "quantity": 1
      },
      {
        "name": "Sacca siderale",
        "quantity": 1
      }
    ]
  },
  "Hirabami::L::1": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Hirabami: pelle",
        "quantity": 2
      },
      {
        "name": "Hirabami: artiglio coda",
        "quantity": 1
      }
    ]
  },
  "Hirabami::L::2": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Hirabami: scaglia",
        "quantity": 2
      },
      {
        "name": "Hirabami: membrana",
        "quantity": 1
      }
    ]
  },
  "Hirabami::L::3": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Hirabami: scaglia",
        "quantity": 2
      },
      {
        "name": "Hirabami: pelle",
        "quantity": 1
      },
      {
        "name": "Hirabami: artiglio coda",
        "quantity": 1
      }
    ]
  },
  "Hirabami::L::4": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Hirabami: certificato",
        "quantity": 1
      },
      {
        "name": "Hirabami: scaglia",
        "quantity": 2
      },
      {
        "name": "Hirabami: membrana",
        "quantity": 1
      },
      {
        "name": "Ghiacciosso congelato",
        "quantity": 1
      }
    ]
  },
  "Hirabami::H::0": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Hirabami: certificato S",
        "quantity": 1
      },
      {
        "name": "Hirabami: pelle+",
        "quantity": 3
      },
      {
        "name": "Hirabami: artiglio coda+",
        "quantity": 2
      }
    ]
  },
  "Hirabami::H::1": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Hirabami: certificato S",
        "quantity": 1
      },
      {
        "name": "Hirabami: artiglio coda+",
        "quantity": 1
      },
      {
        "name": "Sacca congelante",
        "quantity": 1
      }
    ]
  },
  "Hirabami::H::2": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Hirabami: certificato S",
        "quantity": 1
      },
      {
        "name": "Hirabami: scaglia+",
        "quantity": 2
      },
      {
        "name": "Hirabami: membrana+",
        "quantity": 1
      },
      {
        "name": "Gemma wyvern",
        "quantity": 1
      }
    ]
  },
  "Hirabami::H::3": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Hirabami: scaglia+",
        "quantity": 2
      },
      {
        "name": "Hirabami: membrana+",
        "quantity": 1
      },
      {
        "name": "Osso affilato",
        "quantity": 1
      }
    ]
  },
  "Hirabami::H::4": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Hirabami: scaglia+",
        "quantity": 2
      },
      {
        "name": "Hirabami: pelle+",
        "quantity": 2
      },
      {
        "name": "Hirabami: membrana+",
        "quantity": 2
      },
      {
        "name": "Hirabami: artiglio coda+",
        "quantity": 1
      }
    ]
  },
  "Ajarakan::L::0": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Ajarakan: certificato",
        "quantity": 1
      },
      {
        "name": "Ajarakan: coda",
        "quantity": 1
      },
      {
        "name": "Ajarakan: gioiello",
        "quantity": 1
      },
      {
        "name": "Ajarakan: midollo",
        "quantity": 1
      }
    ]
  },
  "Ajarakan::L::1": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Ajarakan: scaglia",
        "quantity": 2
      },
      {
        "name": "Ajarakan: gioiello",
        "quantity": 1
      }
    ]
  },
  "Ajarakan::L::2": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Ajarakan: scaglia",
        "quantity": 2
      },
      {
        "name": "Ajarakan: corazza",
        "quantity": 2
      },
      {
        "name": "Ajarakan: cresta",
        "quantity": 1
      }
    ]
  },
  "Ajarakan::L::3": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Ajarakan: corazza",
        "quantity": 2
      },
      {
        "name": "Ajarakan: cresta",
        "quantity": 1
      }
    ]
  },
  "Ajarakan::L::4": {
    "zennyCost": 500,
    "materials": [
      {
        "name": "Ajarakan: gioiello",
        "quantity": 1
      },
      {
        "name": "Ajarakan: cresta",
        "quantity": 1
      },
      {
        "name": "Ajarakan: coda",
        "quantity": 1
      }
    ]
  },
  "Ajarakan::H::0": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Ajarakan: certificato S",
        "quantity": 1
      },
      {
        "name": "Ajarakan: carapace",
        "quantity": 5
      },
      {
        "name": "Ajarakan: cresta+",
        "quantity": 4
      },
      {
        "name": "Oleosso bruciato",
        "quantity": 2
      }
    ]
  },
  "Ajarakan::H::1": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Ajarakan: scaglia+",
        "quantity": 5
      },
      {
        "name": "Ajarakan: gioiello+",
        "quantity": 3
      },
      {
        "name": "Osso resistente grande",
        "quantity": 3
      }
    ]
  },
  "Ajarakan::H::2": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Ajarakan: certificato S",
        "quantity": 1
      },
      {
        "name": "Ajarakan: gioiello+",
        "quantity": 2
      },
      {
        "name": "Ajarakan: scaglia+",
        "quantity": 3
      },
      {
        "name": "Ajarakan: bulbo",
        "quantity": 1
      }
    ]
  },
  "Ajarakan::H::3": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Ajarakan: certificato S",
        "quantity": 2
      },
      {
        "name": "Ajarakan: cresta+",
        "quantity": 2
      },
      {
        "name": "Ajarakan: coda",
        "quantity": 2
      },
      {
        "name": "Ajarakan: midollo",
        "quantity": 1
      }
    ]
  },
  "Ajarakan::H::4": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Ajarakan: scaglia+",
        "quantity": 6
      },
      {
        "name": "Ajarakan: carapace",
        "quantity": 6
      },
      {
        "name": "Ajarakan: gioiello+",
        "quantity": 4
      },
      {
        "name": "Ajarakan: cresta+",
        "quantity": 3
      }
    ]
  },
  "Seikret G.::L::3": {
    "zennyCost": 700,
    "materials": [
      {
        "name": "Seikret guardiano: piuma",
        "quantity": 2
      },
      {
        "name": "Osso di guardiano",
        "quantity": 1
      }
    ]
  },
  "Seikret G.::H::3": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Seikret guardiano: piuma+",
        "quantity": 4
      },
      {
        "name": "Osso di guardiano",
        "quantity": 4
      }
    ]
  },
  "Uth Duna::L::0": {
    "zennyCost": 1000,
    "materials": [
      {
        "name": "Uth Duna: certificato",
        "quantity": 1
      },
      {
        "name": "Uth Duna: scaglia",
        "quantity": 2
      },
      {
        "name": "Uth Duna: piastra",
        "quantity": 1
      },
      {
        "name": "Sangue di guardiano",
        "quantity": 1
      }
    ]
  },
  "Uth Duna::L::1": {
    "zennyCost": 1000,
    "materials": [
      {
        "name": "Uth Duna: ciglia",
        "quantity": 1
      },
      {
        "name": "Uth Duna: tentacolo",
        "quantity": 1
      },
      {
        "name": "Uth Duna: artiglio",
        "quantity": 2
      },
      {
        "name": "Scaglia di guardiano",
        "quantity": 1
      }
    ]
  },
  "Uth Duna::L::2": {
    "zennyCost": 1000,
    "materials": [
      {
        "name": "Uth Duna: pelle",
        "quantity": 2
      },
      {
        "name": "Uth Duna: tentacolo",
        "quantity": 1
      },
      {
        "name": "Pelle di guardiano",
        "quantity": 1
      }
    ]
  },
  "Uth Duna::L::3": {
    "zennyCost": 1000,
    "materials": [
      {
        "name": "Uth Duna: scaglia",
        "quantity": 2
      },
      {
        "name": "Uth Duna: ciglia",
        "quantity": 1
      }
    ]
  },
  "Uth Duna::L::4": {
    "zennyCost": 1000,
    "materials": [
      {
        "name": "Uth Duna: scaglia",
        "quantity": 2
      },
      {
        "name": "Uth Duna: pelle",
        "quantity": 2
      },
      {
        "name": "Uth Duna: artiglio",
        "quantity": 1
      }
    ]
  },
  "Uth Duna::H::0": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Uth Duna: certificato S",
        "quantity": 1
      },
      {
        "name": "Uth Duna: scaglia+",
        "quantity": 4
      },
      {
        "name": "Uth Duna: ciglia+",
        "quantity": 4
      },
      {
        "name": "Uth Duna: gemma acqua",
        "quantity": 1
      }
    ]
  },
  "Uth Duna::H::1": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Uth Duna: scaglia+",
        "quantity": 6
      },
      {
        "name": "Uth Duna: pelle+",
        "quantity": 6
      },
      {
        "name": "Uth Duna: ciglia+",
        "quantity": 3
      },
      {
        "name": "Sacca torrente",
        "quantity": 3
      }
    ]
  },
  "Uth Duna::H::2": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Uth Duna: scaglia+",
        "quantity": 5
      },
      {
        "name": "Uth Duna: ciglia+",
        "quantity": 3
      },
      {
        "name": "Uth Duna: artiglio+",
        "quantity": 3
      },
      {
        "name": "Osso granitico",
        "quantity": 2
      }
    ]
  },
  "Uth Duna::H::3": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Uth Duna: certificato S",
        "quantity": 2
      },
      {
        "name": "Uth Duna: tentacolo+",
        "quantity": 4
      },
      {
        "name": "Uth Duna: artiglio+",
        "quantity": 5
      },
      {
        "name": "Uth Duna: piastra",
        "quantity": 1
      }
    ]
  },
  "Uth Duna::H::4": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Uth Duna: certificato S",
        "quantity": 2
      },
      {
        "name": "Uth Duna: pelle+",
        "quantity": 5
      },
      {
        "name": "Uth Duna: tentacolo+",
        "quantity": 4
      },
      {
        "name": "Piragill: pinna+",
        "quantity": 2
      }
    ]
  },
  "Rey Dau::L::0": {
    "zennyCost": 1000,
    "materials": [
      {
        "name": "Rey Dau: scaglia",
        "quantity": 2
      },
      {
        "name": "Rey Dau: corazza",
        "quantity": 2
      },
      {
        "name": "Rey Dau: cornotuono",
        "quantity": 1
      }
    ]
  },
  "Rey Dau::L::1": {
    "zennyCost": 1000,
    "materials": [
      {
        "name": "Rey Dau: scaglia",
        "quantity": 2
      },
      {
        "name": "Rey Dau: bisturi",
        "quantity": 1
      }
    ]
  },
  "Rey Dau::L::2": {
    "zennyCost": 1000,
    "materials": [
      {
        "name": "Rey Dau: bisturi",
        "quantity": 1
      },
      {
        "name": "Rey Dau: cornotuono",
        "quantity": 1
      },
      {
        "name": "Rey Dau: coda",
        "quantity": 1
      },
      {
        "name": "Scaglia di guardiano",
        "quantity": 1
      }
    ]
  },
  "Rey Dau::L::3": {
    "zennyCost": 1000,
    "materials": [
      {
        "name": "Rey Dau: corazza",
        "quantity": 2
      },
      {
        "name": "Rey Dau: cornotuono",
        "quantity": 1
      },
      {
        "name": "Pelle di guardiano",
        "quantity": 1
      },
      {
        "name": "Pterowyvern: pelle",
        "quantity": 1
      }
    ]
  },
  "Rey Dau::L::4": {
    "zennyCost": 1000,
    "materials": [
      {
        "name": "Rey Dau: certificato",
        "quantity": 1
      },
      {
        "name": "Rey Dau: coda",
        "quantity": 1
      },
      {
        "name": "Rey Dau: piastra",
        "quantity": 1
      },
      {
        "name": "Sangue di guardiano",
        "quantity": 1
      }
    ]
  },
  "Rey Dau::H::0": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Rey Dau: certificato S",
        "quantity": 2
      },
      {
        "name": "Rey Dau: carapace",
        "quantity": 5
      },
      {
        "name": "Rey Dau: cornotuono lampo",
        "quantity": 4
      },
      {
        "name": "Bulaqchi: carapace",
        "quantity": 2
      }
    ]
  },
  "Rey Dau::H::1": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Rey Dau: certificato S",
        "quantity": 2
      },
      {
        "name": "Rey Dau: cornotuono lampo",
        "quantity": 2
      },
      {
        "name": "Rey Dau: coda",
        "quantity": 2
      },
      {
        "name": "Rey Dau: piastra",
        "quantity": 1
      }
    ]
  },
  "Rey Dau::H::2": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Rey Dau: certificato S",
        "quantity": 1
      },
      {
        "name": "Rey Dau: bisturi lampo",
        "quantity": 2
      },
      {
        "name": "Rey Dau: scaglia+",
        "quantity": 3
      },
      {
        "name": "Rey Dau: gemma lampo",
        "quantity": 1
      }
    ]
  },
  "Rey Dau::H::3": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Rey Dau: scaglia+",
        "quantity": 5
      },
      {
        "name": "Rey Dau: carapace",
        "quantity": 6
      },
      {
        "name": "Rey Dau: bisturi lampo",
        "quantity": 3
      },
      {
        "name": "Osso granitico",
        "quantity": 3
      }
    ]
  },
  "Rey Dau::H::4": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Rey Dau: scaglia+",
        "quantity": 6
      },
      {
        "name": "Rey Dau: bisturi lampo",
        "quantity": 4
      },
      {
        "name": "Rey Dau: cornotuono lampo",
        "quantity": 3
      },
      {
        "name": "Cristallo luce",
        "quantity": 3
      }
    ]
  },
  "Nu Udra::L::0": {
    "zennyCost": 1000,
    "materials": [
      {
        "name": "Nu Udra: pelle",
        "quantity": 2
      },
      {
        "name": "Nu Udra: spuntone",
        "quantity": 1
      },
      {
        "name": "Nu Udra: corno",
        "quantity": 1
      }
    ]
  },
  "Nu Udra::L::1": {
    "zennyCost": 1000,
    "materials": [
      {
        "name": "Nu Udra: certificato",
        "quantity": 1
      },
      {
        "name": "Nu Udra: pelle",
        "quantity": 2
      },
      {
        "name": "Nu Udra: fluido cerebrale",
        "quantity": 1
      },
      {
        "name": "Sangue di guardiano",
        "quantity": 1
      }
    ]
  },
  "Nu Udra::L::2": {
    "zennyCost": 1000,
    "materials": [
      {
        "name": "Nu Udra: pelle",
        "quantity": 2
      },
      {
        "name": "Nu Udra: oliomuco",
        "quantity": 1
      }
    ]
  },
  "Nu Udra::L::3": {
    "zennyCost": 1000,
    "materials": [
      {
        "name": "Nu Udra: oliomuco",
        "quantity": 1
      },
      {
        "name": "Nu Udra: tentacolo",
        "quantity": 1
      },
      {
        "name": "Nu Udra: corno",
        "quantity": 1
      },
      {
        "name": "Scaglia di guardiano",
        "quantity": 1
      }
    ]
  },
  "Nu Udra::L::4": {
    "zennyCost": 1000,
    "materials": [
      {
        "name": "Nu Udra: spuntone",
        "quantity": 2
      },
      {
        "name": "Nu Udra: tentacolo",
        "quantity": 1
      },
      {
        "name": "Pelle di guardiano",
        "quantity": 1
      },
      {
        "name": "Oleosso bruciato",
        "quantity": 1
      }
    ]
  },
  "Nu Udra::H::0": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Nu Udra: pelle+",
        "quantity": 6
      },
      {
        "name": "Nu Udra: spuntone+",
        "quantity": 6
      },
      {
        "name": "Nu Udra: oliomuco+",
        "quantity": 3
      },
      {
        "name": "Reliquia dragosso",
        "quantity": 1
      }
    ]
  },
  "Nu Udra::H::1": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Nu Udra: certificato S",
        "quantity": 2
      },
      {
        "name": "Nu Udra: tentacolo+",
        "quantity": 4
      },
      {
        "name": "Nu Udra: corno+",
        "quantity": 5
      },
      {
        "name": "Nu Udra: fluido cerebrale",
        "quantity": 1
      }
    ]
  },
  "Nu Udra::H::2": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Nu Udra: certificato S",
        "quantity": 2
      },
      {
        "name": "Nu Udra: spuntone+",
        "quantity": 5
      },
      {
        "name": "Nu Udra: tentacolo+",
        "quantity": 4
      },
      {
        "name": "Kranodath: teschio+",
        "quantity": 2
      }
    ]
  },
  "Nu Udra::H::3": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Nu Udra: pelle+",
        "quantity": 5
      },
      {
        "name": "Nu Udra: oliomuco+",
        "quantity": 3
      },
      {
        "name": "Nu Udra: corno+",
        "quantity": 3
      },
      {
        "name": "Sacca infernale",
        "quantity": 2
      }
    ]
  },
  "Nu Udra::H::4": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Nu Udra: certificato S",
        "quantity": 1
      },
      {
        "name": "Nu Udra: pelle+",
        "quantity": 4
      },
      {
        "name": "Nu Udra: oliomuco+",
        "quantity": 4
      },
      {
        "name": "Nu Udra: gemma fuoco",
        "quantity": 1
      }
    ]
  },
  "Doshaguma G.::L::0": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Doshaguma G: pelliccia",
        "quantity": 2
      },
      {
        "name": "Doshaguma G: pelle",
        "quantity": 2
      },
      {
        "name": "Doshaguma G: zanna",
        "quantity": 1
      }
    ]
  },
  "Doshaguma G.::L::1": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Doshaguma G: pelliccia",
        "quantity": 2
      },
      {
        "name": "Doshaguma G: artiglio",
        "quantity": 1
      }
    ]
  },
  "Doshaguma G.::L::2": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Doshaguma G: pelle",
        "quantity": 2
      },
      {
        "name": "Doshaguma G: zanna",
        "quantity": 1
      }
    ]
  },
  "Doshaguma G.::L::3": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Doshaguma G: certificato",
        "quantity": 1
      },
      {
        "name": "Doshaguma G: pelliccia",
        "quantity": 2
      },
      {
        "name": "Doshaguma G: artiglio",
        "quantity": 1
      },
      {
        "name": "Sangue di guardiano",
        "quantity": 1
      }
    ]
  },
  "Doshaguma G.::L::4": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Doshaguma G: artiglio",
        "quantity": 1
      },
      {
        "name": "Doshaguma G: zanna",
        "quantity": 1
      },
      {
        "name": "Pelle di guardiano",
        "quantity": 1
      }
    ]
  },
  "Doshaguma G.::H::0": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Doshaguma G: certificato S",
        "quantity": 2
      },
      {
        "name": "Doshaguma G: artiglio+",
        "quantity": 2
      },
      {
        "name": "Doshaguma G: zanna+",
        "quantity": 3
      },
      {
        "name": "Sangue di guardiano+",
        "quantity": 2
      }
    ]
  },
  "Doshaguma G.::H::1": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Doshaguma G: peliccia+",
        "quantity": 3
      },
      {
        "name": "Doshaguma G: artiglio+",
        "quantity": 2
      },
      {
        "name": "Pelle di guardiano+",
        "quantity": 3
      }
    ]
  },
  "Doshaguma G.::H::2": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Doshaguma G: certificato S",
        "quantity": 1
      },
      {
        "name": "Doshaguma G: peliccia+",
        "quantity": 5
      },
      {
        "name": "Doshaguma G: artiglio+",
        "quantity": 3
      },
      {
        "name": "Gemma bestiale",
        "quantity": 1
      }
    ]
  },
  "Doshaguma G.::H::3": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Doshaguma G: peliccia+",
        "quantity": 3
      },
      {
        "name": "Doshaguma G: pelle+",
        "quantity": 4
      },
      {
        "name": "Doshaguma G: zanna+",
        "quantity": 2
      },
      {
        "name": "Osso resistente",
        "quantity": 2
      }
    ]
  },
  "Doshaguma G.::H::4": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Doshaguma G: certificato S",
        "quantity": 1
      },
      {
        "name": "Doshaguma G: pelle+",
        "quantity": 5
      },
      {
        "name": "Doshaguma G: zanna+",
        "quantity": 2
      },
      {
        "name": "Seikret guardiano: piuma+",
        "quantity": 2
      }
    ]
  },
  "Rathalos G.::L::0": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Rathalos G: certificato",
        "quantity": 1
      },
      {
        "name": "Rathalos G: scaglia",
        "quantity": 2
      },
      {
        "name": "Rathalos G: corazza",
        "quantity": 1
      },
      {
        "name": "Rathalos G: piastra",
        "quantity": 1
      }
    ]
  },
  "Rathalos G.::L::1": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Rathalos G: corazza",
        "quantity": 2
      },
      {
        "name": "Rathalos G: membrana",
        "quantity": 1
      }
    ]
  },
  "Rathalos G.::L::2": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Rathalos G: scaglia",
        "quantity": 2
      },
      {
        "name": "Rathalos G: corazza",
        "quantity": 2
      },
      {
        "name": "Rathalos G: coda",
        "quantity": 1
      }
    ]
  },
  "Rathalos G.::L::3": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Rathalos G: scaglia",
        "quantity": 2
      },
      {
        "name": "Rathalos G: membrana",
        "quantity": 1
      }
    ]
  },
  "Rathalos G.::L::4": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Rathalos G: membrana",
        "quantity": 1
      },
      {
        "name": "Rathalos G: coda",
        "quantity": 1
      },
      {
        "name": "Scaglia di guardiano",
        "quantity": 1
      }
    ]
  },
  "Rathalos G.::H::0": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Rathalos G: certificato S",
        "quantity": 1
      },
      {
        "name": "Rathalos G: carapace",
        "quantity": 5
      },
      {
        "name": "Rathalos G: ala",
        "quantity": 2
      },
      {
        "name": "Novacristallo",
        "quantity": 1
      }
    ]
  },
  "Rathalos G.::H::1": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Rathalos G: scaglia+",
        "quantity": 5
      },
      {
        "name": "Rathalos G: ala",
        "quantity": 2
      },
      {
        "name": "Scaglia di guardiano+",
        "quantity": 3
      }
    ]
  },
  "Rathalos G.::H::2": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Rathalos G: certificato S",
        "quantity": 1
      },
      {
        "name": "Rathalos G: scaglia+",
        "quantity": 6
      },
      {
        "name": "Rathalos G: carapace",
        "quantity": 5
      },
      {
        "name": "Rathalos G: rubino",
        "quantity": 1
      }
    ]
  },
  "Rathalos G.::H::3": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Rathalos G: scaglia+",
        "quantity": 6
      },
      {
        "name": "Rathalos G: carapace",
        "quantity": 6
      },
      {
        "name": "Rathalos G: ala",
        "quantity": 2
      },
      {
        "name": "Rathalos G: coda",
        "quantity": 2
      }
    ]
  },
  "Rathalos G.::H::4": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Rathalos G: certificato S",
        "quantity": 2
      },
      {
        "name": "Rathalos G: ala",
        "quantity": 2
      },
      {
        "name": "Rathalos G: piastra",
        "quantity": 1
      },
      {
        "name": "Sacca infernale",
        "quantity": 5
      }
    ]
  },
  "Ebano G.::L::0": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Ebano G: artiglio",
        "quantity": 1
      },
      {
        "name": "Ebano G: zanna",
        "quantity": 1
      },
      {
        "name": "Ebano G: coda",
        "quantity": 1
      }
    ]
  },
  "Ebano G.::L::1": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Ebano G: tendine",
        "quantity": 2
      },
      {
        "name": "Ebano G: zanna",
        "quantity": 1
      }
    ]
  },
  "Ebano G.::L::2": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Ebano G: scaglia",
        "quantity": 2
      },
      {
        "name": "Ebano G: tendine",
        "quantity": 2
      },
      {
        "name": "Ebano G: zanna",
        "quantity": 1
      }
    ]
  },
  "Ebano G.::L::3": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Ebano G: certificato",
        "quantity": 1
      },
      {
        "name": "Ebano G: coda",
        "quantity": 1
      },
      {
        "name": "Ebano G: artiglio",
        "quantity": 1
      },
      {
        "name": "Ebano G: piastra",
        "quantity": 1
      }
    ]
  },
  "Ebano G.::L::4": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Ebano G: scaglia",
        "quantity": 2
      },
      {
        "name": "Ebano G: artiglio",
        "quantity": 1
      }
    ]
  },
  "Ebano G.::H::0": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Ebano G: scaglia+",
        "quantity": 6
      },
      {
        "name": "Ebano G: tendine+",
        "quantity": 6
      },
      {
        "name": "Ebano G: artiglio+",
        "quantity": 4
      },
      {
        "name": "Ebano G: zanna+",
        "quantity": 3
      }
    ]
  },
  "Ebano G.::H::1": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Ebano G: scaglia+",
        "quantity": 5
      },
      {
        "name": "Ebano G: artiglio+",
        "quantity": 3
      },
      {
        "name": "Scaglia di guardiano+",
        "quantity": 3
      }
    ]
  },
  "Ebano G.::H::2": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Ebano G: certificato S",
        "quantity": 1
      },
      {
        "name": "Ebano G: artiglio+",
        "quantity": 2
      },
      {
        "name": "Ebano G: scaglia+",
        "quantity": 3
      },
      {
        "name": "Ebano G: gemma",
        "quantity": 1
      }
    ]
  },
  "Ebano G.::H::3": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Ebano G: certificato S",
        "quantity": 2
      },
      {
        "name": "Ebano G: zanna+",
        "quantity": 2
      },
      {
        "name": "Ebano G: coda",
        "quantity": 2
      },
      {
        "name": "Ebano G: piastra",
        "quantity": 1
      }
    ]
  },
  "Ebano G.::H::4": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Ebano G: certificato S",
        "quantity": 1
      },
      {
        "name": "Ebano G: tendine+",
        "quantity": 5
      },
      {
        "name": "Ebano G: zanna+",
        "quantity": 4
      },
      {
        "name": "Osso di guardiano",
        "quantity": 2
      }
    ]
  },
  "Xu Wu::L::0": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Xu Wu: pelle",
        "quantity": 2
      },
      {
        "name": "Cornea dorata",
        "quantity": 2
      },
      {
        "name": "Xu Wu: zanna",
        "quantity": 1
      },
      {
        "name": "Osso di guardiano",
        "quantity": 1
      }
    ]
  },
  "Xu Wu::L::1": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Cornea dorata",
        "quantity": 2
      },
      {
        "name": "Xu Wu: tentacolo",
        "quantity": 1
      }
    ]
  },
  "Xu Wu::L::2": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Xu Wu: pelle",
        "quantity": 2
      },
      {
        "name": "Xu Wu: artiglio",
        "quantity": 1
      }
    ]
  },
  "Xu Wu::L::3": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Xu Wu: certificato",
        "quantity": 1
      },
      {
        "name": "Xu Wu: pelle",
        "quantity": 2
      },
      {
        "name": "Xu Wu: artiglio",
        "quantity": 1
      },
      {
        "name": "Xu Wu: fluido cerebrale",
        "quantity": 1
      }
    ]
  },
  "Xu Wu::L::4": {
    "zennyCost": 800,
    "materials": [
      {
        "name": "Xu Wu: artiglio",
        "quantity": 1
      },
      {
        "name": "Xu Wu: tentacolo",
        "quantity": 1
      },
      {
        "name": "Xu Wu: zanna",
        "quantity": 1
      }
    ]
  },
  "Xu Wu::H::0": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Xu Wu: certificato S",
        "quantity": 2
      },
      {
        "name": "Xu Wu: tentacolo+",
        "quantity": 4
      },
      {
        "name": "Xu Wu: zanna+",
        "quantity": 5
      },
      {
        "name": "Xu Wu: fluido cerebrale",
        "quantity": 1
      }
    ]
  },
  "Xu Wu::H::1": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Xu Wu: certificato S",
        "quantity": 1
      },
      {
        "name": "Xu Wu: pelle+",
        "quantity": 4
      },
      {
        "name": "Xu Wu: artiglio+",
        "quantity": 4
      },
      {
        "name": "Xu Wu: gemma ombra",
        "quantity": 1
      }
    ]
  },
  "Xu Wu::H::2": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Xu Wu: pelle+",
        "quantity": 6
      },
      {
        "name": "Cornea dorata+",
        "quantity": 6
      },
      {
        "name": "Xu Wu: artiglio+",
        "quantity": 3
      },
      {
        "name": "Xu Wu: zanna+",
        "quantity": 3
      }
    ]
  },
  "Xu Wu::H::3": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Xu Wu: pelle+",
        "quantity": 5
      },
      {
        "name": "Xu Wu: artiglio+",
        "quantity": 3
      },
      {
        "name": "Seikret guardiano: piuma+",
        "quantity": 2
      }
    ]
  },
  "Xu Wu::H::4": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Xu Wu: certificato S",
        "quantity": 1
      },
      {
        "name": "Cornea dorata+",
        "quantity": 5
      },
      {
        "name": "Xu Wu: tentacolo+",
        "quantity": 4
      },
      {
        "name": "Sacca torrente",
        "quantity": 2
      }
    ]
  },
  "Arkveld G.::L::0": {
    "zennyCost": 1500,
    "materials": [
      {
        "name": "Sangue di guardiano",
        "quantity": 1
      },
      {
        "name": "Rathalos G: membrana",
        "quantity": 2
      },
      {
        "name": "Scaglia di guardiano",
        "quantity": 1
      }
    ]
  },
  "Arkveld G.::L::1": {
    "zennyCost": 1500,
    "materials": [
      {
        "name": "Sangue di guardiano",
        "quantity": 1
      },
      {
        "name": "Ebano G: artiglio",
        "quantity": 2
      },
      {
        "name": "Osso di guardiano",
        "quantity": 3
      }
    ]
  },
  "Arkveld G.::L::2": {
    "zennyCost": 1500,
    "materials": [
      {
        "name": "Sangue di guardiano",
        "quantity": 1
      },
      {
        "name": "Scaglia di guardiano",
        "quantity": 2
      },
      {
        "name": "Seikret guardiano: piuma",
        "quantity": 2
      }
    ]
  },
  "Arkveld G.::L::3": {
    "zennyCost": 1500,
    "materials": [
      {
        "name": "Sangue di guardiano",
        "quantity": 1
      },
      {
        "name": "Doshaguma G: artiglio",
        "quantity": 2
      },
      {
        "name": "Pelle di guardiano",
        "quantity": 1
      }
    ]
  },
  "Arkveld G.::L::4": {
    "zennyCost": 1500,
    "materials": [
      {
        "name": "Sangue di guardiano",
        "quantity": 1
      },
      {
        "name": "Pelle di guardiano",
        "quantity": 2
      }
    ]
  },
  "Arkveld G.::H::0": {
    "zennyCost": 10000,
    "materials": [
      {
        "name": "Marchio del cacciatore III",
        "quantity": 1
      },
      {
        "name": "Arkveld: scaglia+",
        "quantity": 6
      },
      {
        "name": "Pelle di guardiano+",
        "quantity": 5
      },
      {
        "name": "Uth Duna: gemma acqua",
        "quantity": 1
      }
    ]
  },
  "Arkveld G.::H::1": {
    "zennyCost": 10000,
    "materials": [
      {
        "name": "Marchio del cacciatore III",
        "quantity": 1
      },
      {
        "name": "Arkveld: vello bianco",
        "quantity": 3
      },
      {
        "name": "Arkveld: gemma",
        "quantity": 1
      },
      {
        "name": "Sangue di guardiano+",
        "quantity": 3
      }
    ]
  },
  "Arkveld G.::H::2": {
    "zennyCost": 10000,
    "materials": [
      {
        "name": "Marchio del cacciatore III",
        "quantity": 1
      },
      {
        "name": "Arkveld: piastra corazza",
        "quantity": 6
      },
      {
        "name": "Arkveld: vello bianco",
        "quantity": 3
      },
      {
        "name": "Jin Dahaad: gemma ghiaccio",
        "quantity": 1
      }
    ]
  },
  "Arkveld G.::H::3": {
    "zennyCost": 10000,
    "materials": [
      {
        "name": "Marchio del cacciatore III",
        "quantity": 1
      },
      {
        "name": "Arkveld: scaglia+",
        "quantity": 4
      },
      {
        "name": "Arkveld: guscio duro",
        "quantity": 4
      },
      {
        "name": "Rey Dau: gemma lampo",
        "quantity": 1
      }
    ]
  },
  "Arkveld G.::H::4": {
    "zennyCost": 10000,
    "materials": [
      {
        "name": "Marchio del cacciatore III",
        "quantity": 1
      },
      {
        "name": "Arkveld: piastra corazza",
        "quantity": 4
      },
      {
        "name": "Scaglia di guardiano+",
        "quantity": 5
      },
      {
        "name": "Nu Udra: gemma fuoco",
        "quantity": 1
      }
    ]
  },
  "Kut-Ku::H::0": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Kut-Ku: scaglia+",
        "quantity": 2
      },
      {
        "name": "Kut-Ku: ala",
        "quantity": 2
      },
      {
        "name": "Osso affilato",
        "quantity": 1
      }
    ]
  },
  "Kut-Ku::H::1": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Yian Kut-Ku: certificato S",
        "quantity": 1
      },
      {
        "name": "Kut-Ku: scaglia+",
        "quantity": 2
      },
      {
        "name": "Kut-Ku: ala",
        "quantity": 1
      },
      {
        "name": "Minerale lavico",
        "quantity": 1
      }
    ]
  },
  "Kut-Ku::H::2": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Yian Kut-Ku: certificato S",
        "quantity": 1
      },
      {
        "name": "Kut-Ku: carapace",
        "quantity": 3
      },
      {
        "name": "Becco gigante",
        "quantity": 1
      }
    ]
  },
  "Kut-Ku::H::3": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Yian Kut-Ku: certificato S",
        "quantity": 1
      },
      {
        "name": "Becco gigante",
        "quantity": 3
      },
      {
        "name": "Kut-Ku: orecchio",
        "quantity": 1
      },
      {
        "name": "Sacca infernale",
        "quantity": 1
      }
    ]
  },
  "Kut-Ku::H::4": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Kut-Ku: scaglia+",
        "quantity": 2
      },
      {
        "name": "Kut-Ku: carapace",
        "quantity": 2
      },
      {
        "name": "Kut-Ku: ala",
        "quantity": 1
      },
      {
        "name": "Kut-Ku: orecchio",
        "quantity": 1
      }
    ]
  },
  "Gypceros::H::0": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Gypceros: certificato S",
        "quantity": 1
      },
      {
        "name": "Gypceros: ala",
        "quantity": 2
      },
      {
        "name": "Gypceros: testa",
        "quantity": 1
      }
    ]
  },
  "Gypceros::H::1": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Pelle gommosa+",
        "quantity": 2
      },
      {
        "name": "Gypceros: ala",
        "quantity": 1
      },
      {
        "name": "Gypceros: coda",
        "quantity": 1
      },
      {
        "name": "Gypceros: testa",
        "quantity": 1
      }
    ]
  },
  "Gypceros::H::2": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Pelle gommosa+",
        "quantity": 2
      },
      {
        "name": "Gypceros: coda",
        "quantity": 1
      },
      {
        "name": "Osso affilato",
        "quantity": 1
      }
    ]
  },
  "Gypceros::H::3": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Gypceros: certificato S",
        "quantity": 1
      },
      {
        "name": "Pelle gommosa+",
        "quantity": 2
      },
      {
        "name": "Gypceros: coda",
        "quantity": 1
      },
      {
        "name": "Novacristallo",
        "quantity": 1
      }
    ]
  },
  "Gypceros::H::4": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Gypceros: certificato S",
        "quantity": 1
      },
      {
        "name": "Gypceros: testa",
        "quantity": 1
      },
      {
        "name": "Sacca tossica",
        "quantity": 1
      }
    ]
  },
  "Rathian::H::0": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Rathian: scaglia+",
        "quantity": 2
      },
      {
        "name": "Rathian: membrana",
        "quantity": 2
      },
      {
        "name": "Osso affilato",
        "quantity": 2
      }
    ]
  },
  "Rathian::H::1": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Rathian: certificato S",
        "quantity": 1
      },
      {
        "name": "Rathian: scaglia+",
        "quantity": 2
      },
      {
        "name": "Rathian: rubino",
        "quantity": 1
      }
    ]
  },
  "Rathian::H::2": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Rathian: scaglia+",
        "quantity": 3
      },
      {
        "name": "Rathian: carapace",
        "quantity": 3
      },
      {
        "name": "Rathian: spuntone+",
        "quantity": 2
      },
      {
        "name": "Sacca tossica",
        "quantity": 2
      }
    ]
  },
  "Rathian::H::3": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Rathian: certificato S",
        "quantity": 1
      },
      {
        "name": "Rathian: carapace",
        "quantity": 1
      },
      {
        "name": "Rath: bulbo",
        "quantity": 1
      }
    ]
  },
  "Rathian::H::4": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Rathian: certificato S",
        "quantity": 1
      },
      {
        "name": "Rathian: carapace",
        "quantity": 2
      },
      {
        "name": "Rathian: membrana",
        "quantity": 2
      },
      {
        "name": "Reliquia dragosso",
        "quantity": 1
      }
    ]
  },
  "Tonante G.::H::0": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Tonante G: certificato",
        "quantity": 1
      },
      {
        "name": "Tonante G: pelle+",
        "quantity": 5
      },
      {
        "name": "Tonante G: osso nasale+",
        "quantity": 4
      },
      {
        "name": "Sacca tonante",
        "quantity": 3
      }
    ]
  },
  "Tonante G.::H::1": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Tonante G: certificato",
        "quantity": 2
      },
      {
        "name": "Tonante G: osso nasale+",
        "quantity": 4
      },
      {
        "name": "Tonante G: zanna+",
        "quantity": 4
      },
      {
        "name": "Gemma wyvern",
        "quantity": 1
      }
    ]
  },
  "Tonante G.::H::2": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Tonante G: scaglia+",
        "quantity": 5
      },
      {
        "name": "Tonante G: zanna+",
        "quantity": 3
      },
      {
        "name": "Pelle di guardiano+",
        "quantity": 3
      }
    ]
  },
  "Tonante G.::H::3": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Tonante G: certificato",
        "quantity": 1
      },
      {
        "name": "Tonante G: scaglia+",
        "quantity": 3
      },
      {
        "name": "Tonante G: zanna+",
        "quantity": 2
      },
      {
        "name": "Tonante G: gemma",
        "quantity": 1
      }
    ]
  },
  "Tonante G.::H::4": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Tonante G: scaglia+",
        "quantity": 6
      },
      {
        "name": "Tonante G: pelle+",
        "quantity": 6
      },
      {
        "name": "Tonante G: coda",
        "quantity": 2
      },
      {
        "name": "Sangue di guardiano+",
        "quantity": 2
      }
    ]
  },
  "Rathalos::H::0": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Rathalos: scaglia+",
        "quantity": 5
      },
      {
        "name": "Rathalos: ala",
        "quantity": 3
      },
      {
        "name": "Osso affilato",
        "quantity": 3
      }
    ]
  },
  "Rathalos::H::1": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Rathalos: scaglia+",
        "quantity": 6
      },
      {
        "name": "Rathalos: carapace",
        "quantity": 6
      },
      {
        "name": "Rathalos: coda",
        "quantity": 2
      },
      {
        "name": "Reliquia dragosso",
        "quantity": 1
      }
    ]
  },
  "Rathalos::H::2": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Rathalos: certificato S",
        "quantity": 1
      },
      {
        "name": "Rathalos: scaglia+",
        "quantity": 4
      },
      {
        "name": "Rathalos: rubino",
        "quantity": 1
      },
      {
        "name": "Sacca infernale",
        "quantity": 3
      }
    ]
  },
  "Rathalos::H::3": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Rathalos: certificato S",
        "quantity": 2
      },
      {
        "name": "Rathalos: carapace",
        "quantity": 3
      },
      {
        "name": "Rath: bulbo",
        "quantity": 1
      },
      {
        "name": "Pietra del fuoco",
        "quantity": 2
      }
    ]
  },
  "Rathalos::H::4": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Rathalos: certificato S",
        "quantity": 1
      },
      {
        "name": "Rathalos: carapace",
        "quantity": 5
      },
      {
        "name": "Rathalos: ala",
        "quantity": 4
      },
      {
        "name": "Pterowyvern: pelle+",
        "quantity": 2
      }
    ]
  },
  "Gravios::H::0": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Gravios: carapace",
        "quantity": 5
      },
      {
        "name": "Gravios: pleura+",
        "quantity": 3
      },
      {
        "name": "Osso affilato",
        "quantity": 3
      }
    ]
  },
  "Gravios::H::1": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Gravios: certificato S",
        "quantity": 1
      },
      {
        "name": "Gravios: ala",
        "quantity": 3
      },
      {
        "name": "Gemma wyvern",
        "quantity": 1
      },
      {
        "name": "Pietra del fuoco",
        "quantity": 2
      }
    ]
  },
  "Gravios::H::2": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Gravios: certificato S",
        "quantity": 2
      },
      {
        "name": "Gravios: carapace",
        "quantity": 4
      },
      {
        "name": "Gravios: cervella",
        "quantity": 1
      },
      {
        "name": "Minerale lavico",
        "quantity": 1
      }
    ]
  },
  "Gravios::H::3": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Gravios: certificato S",
        "quantity": 1
      },
      {
        "name": "Gravios: ala",
        "quantity": 5
      },
      {
        "name": "Gravios: pleura+",
        "quantity": 4
      },
      {
        "name": "Kranodath: teschio+",
        "quantity": 2
      }
    ]
  },
  "Gravios::H::4": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Gravios: carapace",
        "quantity": 6
      },
      {
        "name": "Gravios: ala",
        "quantity": 6
      },
      {
        "name": "Gravios: teschio",
        "quantity": 2
      },
      {
        "name": "Sacca comatosa",
        "quantity": 3
      }
    ]
  },
  "Blango::H::0": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Blangonga: pelle+",
        "quantity": 3
      },
      {
        "name": "Blangonga: zanna+",
        "quantity": 4
      },
      {
        "name": "Blangonga: coda",
        "quantity": 2
      },
      {
        "name": "Osso colossale",
        "quantity": 2
      }
    ]
  },
  "Blango::H::1": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Blangonga: certificato S",
        "quantity": 2
      },
      {
        "name": "Blangonga: baffo",
        "quantity": 3
      },
      {
        "name": "Blango: pelle+",
        "quantity": 2
      }
    ]
  },
  "Blango::H::2": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Blangonga: certificato S",
        "quantity": 1
      },
      {
        "name": "Blangonga: pelle+",
        "quantity": 5
      },
      {
        "name": "Blangonga: coda",
        "quantity": 3
      },
      {
        "name": "Gemma bestiale",
        "quantity": 1
      }
    ]
  },
  "Blango::H::3": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Blangonga: certificato S",
        "quantity": 1
      },
      {
        "name": "Blangonga: zanna+",
        "quantity": 5
      },
      {
        "name": "Blangonga: baffo",
        "quantity": 2
      },
      {
        "name": "Sacca congelante",
        "quantity": 3
      }
    ]
  },
  "Blango::H::4": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Blangonga: pelle+",
        "quantity": 3
      },
      {
        "name": "Blangonga: coda",
        "quantity": 2
      },
      {
        "name": "Blangonga: baffo",
        "quantity": 2
      },
      {
        "name": "Osso resistente grande",
        "quantity": 3
      }
    ]
  },
  "Commissione::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Biglietto commissione",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 2
      },
      {
        "name": "Chatacabra: scaglia+",
        "quantity": 5
      }
    ]
  },
  "Commissione::H::1": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Biglietto commissione",
        "quantity": 1
      },
      {
        "name": "Gracium",
        "quantity": 2
      },
      {
        "name": "Lala Barina: inflorescenza+",
        "quantity": 5
      }
    ]
  },
  "Commissione::H::2": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Biglietto commissione",
        "quantity": 1
      },
      {
        "name": "Osso affilato",
        "quantity": 2
      },
      {
        "name": "Balahara: scaglia+",
        "quantity": 5
      }
    ]
  },
  "Commissione::H::3": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Biglietto commissione",
        "quantity": 1
      },
      {
        "name": "Osso resistente",
        "quantity": 2
      },
      {
        "name": "Doshaguma: pelliccia+",
        "quantity": 5
      }
    ]
  },
  "Commissione::H::4": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Biglietto commissione",
        "quantity": 1
      },
      {
        "name": "Osso di qualità",
        "quantity": 2
      },
      {
        "name": "Quematrice: scaglia+",
        "quantity": 5
      }
    ]
  },
  "Kunafa::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Dalthydon: lana",
        "quantity": 1
      },
      {
        "name": "Talioth: scaglia+",
        "quantity": 2
      }
    ]
  },
  "Kunafa::H::1": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Dalthydon: lana",
        "quantity": 1
      },
      {
        "name": "Zanna appuntita",
        "quantity": 1
      }
    ]
  },
  "Kunafa::H::3": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Dalthydon: lana",
        "quantity": 1
      },
      {
        "name": "Zanna appuntita",
        "quantity": 1
      }
    ]
  },
  "Kunafa::H::4": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Dalthydon: lana",
        "quantity": 1
      },
      {
        "name": "Talioth: scaglia+",
        "quantity": 2
      }
    ]
  },
  "Azuz::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Pelle conciata di Azuz",
        "quantity": 1
      },
      {
        "name": "Oleosso bruciato",
        "quantity": 2
      }
    ]
  },
  "Azuz::H::1": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Pelle conciata di Azuz",
        "quantity": 1
      },
      {
        "name": "Minerale lavico",
        "quantity": 1
      }
    ]
  },
  "Azuz::H::4": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Pelle conciata di Azuz",
        "quantity": 1
      },
      {
        "name": "Pietra del fuoco",
        "quantity": 2
      }
    ]
  },
  "Suja::H::3": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Tessuti di Suja",
        "quantity": 3
      },
      {
        "name": "Fucium",
        "quantity": 5
      }
    ]
  },
  "Sild::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Cotone di Sild",
        "quantity": 2
      },
      {
        "name": "Seikret guardiano: piuma+",
        "quantity": 3
      }
    ]
  },
  "Sild::H::1": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Cotone di Sild",
        "quantity": 2
      },
      {
        "name": "Seikret guardiano: piuma+",
        "quantity": 3
      }
    ]
  },
  "Putrefatto::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Stoffa sinistra",
        "quantity": 1
      },
      {
        "name": "Pterowyvern: pelle+",
        "quantity": 1
      },
      {
        "name": "Osso di qualità",
        "quantity": 1
      }
    ]
  },
  "Putrefatto::H::1": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Stoffa sinistra",
        "quantity": 1
      },
      {
        "name": "Pterowyvern: pelle+",
        "quantity": 1
      },
      {
        "name": "Osso di qualità",
        "quantity": 1
      }
    ]
  },
  "Putrefatto::H::2": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Stoffa sinistra",
        "quantity": 1
      },
      {
        "name": "Pterowyvern: pelle+",
        "quantity": 1
      },
      {
        "name": "Osso di qualità",
        "quantity": 1
      }
    ]
  },
  "Putrefatto::H::3": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Stoffa sinistra",
        "quantity": 1
      },
      {
        "name": "Carapace di erbivoro",
        "quantity": 1
      },
      {
        "name": "Osso colossale",
        "quantity": 1
      }
    ]
  },
  "Putrefatto::H::4": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Stoffa sinistra",
        "quantity": 1
      },
      {
        "name": "Carapace di erbivoro",
        "quantity": 1
      },
      {
        "name": "Osso colossale",
        "quantity": 1
      }
    ]
  },
  "Farfalla::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Mosca-corno",
        "quantity": 1
      },
      {
        "name": "Vespoid: ala interna",
        "quantity": 1
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Farfalla::H::1": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Mosca-corno",
        "quantity": 1
      },
      {
        "name": "Vespoid: ala interna",
        "quantity": 1
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Farfalla::H::2": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Mosca-corno",
        "quantity": 1
      },
      {
        "name": "Vespoid: ala interna",
        "quantity": 1
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Farfalla::H::3": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Mosca-corno",
        "quantity": 1
      },
      {
        "name": "Vespoid: ala interna",
        "quantity": 1
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Farfalla::H::4": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Mosca-corno",
        "quantity": 1
      },
      {
        "name": "Vespoid: ala interna",
        "quantity": 1
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Scarabeo::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Mosca-corno",
        "quantity": 1
      },
      {
        "name": "Vespoid: carapace",
        "quantity": 1
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Scarabeo::H::1": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Mosca-corno",
        "quantity": 1
      },
      {
        "name": "Vespoid: carapace",
        "quantity": 1
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Scarabeo::H::2": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Mosca-corno",
        "quantity": 1
      },
      {
        "name": "Vespoid: carapace",
        "quantity": 1
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Scarabeo::H::3": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Mosca-corno",
        "quantity": 1
      },
      {
        "name": "Vespoid: carapace",
        "quantity": 1
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Scarabeo::H::4": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Mosca-corno",
        "quantity": 1
      },
      {
        "name": "Vespoid: carapace",
        "quantity": 1
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Ipermetallo::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Scarti di drearisite",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 1
      },
      {
        "name": "Kranodath: teschio+",
        "quantity": 1
      }
    ]
  },
  "Ipermetallo::H::1": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Scarti di drearisite",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 1
      },
      {
        "name": "Kranodath: teschio+",
        "quantity": 1
      }
    ]
  },
  "Ipermetallo::H::2": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Scarti di drearisite",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 1
      },
      {
        "name": "Oleosso bruciato",
        "quantity": 1
      }
    ]
  },
  "Ipermetallo::H::3": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Scarti di drearisite",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 1
      },
      {
        "name": "Oleosso bruciato",
        "quantity": 1
      }
    ]
  },
  "Ipermetallo::H::4": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Scarti di drearisite",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 1
      },
      {
        "name": "Kranodath: teschio+",
        "quantity": 1
      }
    ]
  },
  "Battaglia::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Scaglia cicatrice",
        "quantity": 1
      },
      {
        "name": "Blango: pelle+",
        "quantity": 1
      },
      {
        "name": "Ghiacciosso congelato",
        "quantity": 1
      }
    ]
  },
  "Battaglia::H::1": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Scaglia cicatrice",
        "quantity": 1
      },
      {
        "name": "Osso colossale",
        "quantity": 1
      },
      {
        "name": "Ghiacciosso congelato",
        "quantity": 1
      }
    ]
  },
  "Battaglia::H::2": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Scaglia cicatrice",
        "quantity": 1
      },
      {
        "name": "Osso colossale",
        "quantity": 1
      },
      {
        "name": "Ghiacciosso congelato",
        "quantity": 1
      }
    ]
  },
  "Battaglia::H::3": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Scaglia cicatrice",
        "quantity": 1
      },
      {
        "name": "Osso colossale",
        "quantity": 1
      },
      {
        "name": "Reliquia dragosso",
        "quantity": 1
      }
    ]
  },
  "Battaglia::H::4": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Scaglia cicatrice",
        "quantity": 1
      },
      {
        "name": "Blango: pelle+",
        "quantity": 1
      },
      {
        "name": "Ghiacciosso congelato",
        "quantity": 1
      }
    ]
  },
  "Melahoa::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Grande ibisco",
        "quantity": 1
      },
      {
        "name": "Seikret guardiano: piuma+",
        "quantity": 1
      },
      {
        "name": "Cristallo luce",
        "quantity": 1
      }
    ]
  },
  "Melahoa::H::1": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Grande ibisco",
        "quantity": 1
      },
      {
        "name": "Seikret guardiano: piuma+",
        "quantity": 1
      },
      {
        "name": "Cristallo luce",
        "quantity": 1
      }
    ]
  },
  "Melahoa::H::2": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Grande ibisco",
        "quantity": 1
      },
      {
        "name": "Seikret guardiano: piuma+",
        "quantity": 1
      },
      {
        "name": "Cristallo luce",
        "quantity": 1
      }
    ]
  },
  "Melahoa::H::3": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Grande ibisco",
        "quantity": 1
      },
      {
        "name": "Seikret guardiano: piuma+",
        "quantity": 1
      },
      {
        "name": "Cristallo luce",
        "quantity": 1
      }
    ]
  },
  "Melahoa::H::4": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Grande ibisco",
        "quantity": 1
      },
      {
        "name": "Seikret guardiano: piuma+",
        "quantity": 1
      },
      {
        "name": "Novacristallo",
        "quantity": 1
      }
    ]
  },
  "Artian::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Gracium",
        "quantity": 5
      },
      {
        "name": "Cristallo frenetico",
        "quantity": 1
      },
      {
        "name": "Novacristallo",
        "quantity": 1
      }
    ]
  },
  "Artian::H::1": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Gracium",
        "quantity": 5
      },
      {
        "name": "Frammento frenetico",
        "quantity": 2
      },
      {
        "name": "Cristallo terra",
        "quantity": 10
      }
    ]
  },
  "Artian::H::2": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Gracium",
        "quantity": 5
      },
      {
        "name": "Cristallo frenetico",
        "quantity": 1
      },
      {
        "name": "Reliquia dragosso",
        "quantity": 1
      }
    ]
  },
  "Artian::H::3": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Gracium",
        "quantity": 5
      },
      {
        "name": "Frammento frenetico",
        "quantity": 2
      },
      {
        "name": "Minerale lavico",
        "quantity": 1
      }
    ]
  },
  "Artian::H::4": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Gracium",
        "quantity": 5
      },
      {
        "name": "Cristallo frenetico",
        "quantity": 1
      },
      {
        "name": "Sangue di guardiano+",
        "quantity": 3
      }
    ]
  },
  "Dober::H::0": {
    "zennyCost": 6000,
    "materials": [
      {
        "name": "Osso granitico",
        "quantity": 3
      },
      {
        "name": "Osso colossale",
        "quantity": 4
      },
      {
        "name": "Oleosso bruciato",
        "quantity": 3
      }
    ]
  },
  "Dober::H::1": {
    "zennyCost": 6000,
    "materials": [
      {
        "name": "Osso granitico",
        "quantity": 3
      },
      {
        "name": "Osso colossale",
        "quantity": 4
      },
      {
        "name": "Reliquia dragosso",
        "quantity": 1
      }
    ]
  },
  "Dober::H::2": {
    "zennyCost": 6000,
    "materials": [
      {
        "name": "Osso granitico",
        "quantity": 4
      },
      {
        "name": "Osso resistente",
        "quantity": 4
      },
      {
        "name": "Osso di guardiano",
        "quantity": 3
      },
      {
        "name": "Rath: bulbo",
        "quantity": 1
      }
    ]
  },
  "Dober::H::3": {
    "zennyCost": 6000,
    "materials": [
      {
        "name": "Osso granitico",
        "quantity": 4
      },
      {
        "name": "Osso affilato",
        "quantity": 4
      },
      {
        "name": "Ghiacciosso congelato",
        "quantity": 3
      },
      {
        "name": "Ajarakan: bulbo",
        "quantity": 1
      }
    ]
  },
  "Dober::H::4": {
    "zennyCost": 6000,
    "materials": [
      {
        "name": "Osso granitico",
        "quantity": 5
      },
      {
        "name": "Osso resistente grande",
        "quantity": 4
      },
      {
        "name": "Osso di qualità",
        "quantity": 3
      },
      {
        "name": "Gravios: cervella",
        "quantity": 1
      }
    ]
  },
  "Damasco::H::0": {
    "zennyCost": 6000,
    "materials": [
      {
        "name": "Fucium",
        "quantity": 4
      },
      {
        "name": "Pelle di guardiano+",
        "quantity": 3
      },
      {
        "name": "Frammento frenetico",
        "quantity": 3
      },
      {
        "name": "Gemma wyvern rapace",
        "quantity": 1
      }
    ]
  },
  "Damasco::H::1": {
    "zennyCost": 6000,
    "materials": [
      {
        "name": "Fucium",
        "quantity": 5
      },
      {
        "name": "Sangue di guardiano+",
        "quantity": 2
      },
      {
        "name": "Carbalite",
        "quantity": 5
      },
      {
        "name": "Gemma wyvern",
        "quantity": 1
      }
    ]
  },
  "Damasco::H::2": {
    "zennyCost": 6000,
    "materials": [
      {
        "name": "Fucium",
        "quantity": 4
      },
      {
        "name": "Pelle di guardiano+",
        "quantity": 4
      },
      {
        "name": "Gracium",
        "quantity": 4
      },
      {
        "name": "Gemma bestiale",
        "quantity": 1
      }
    ]
  },
  "Damasco::H::3": {
    "zennyCost": 6000,
    "materials": [
      {
        "name": "Fucium",
        "quantity": 3
      },
      {
        "name": "Scaglia di guardiano+",
        "quantity": 4
      },
      {
        "name": "Novacristallo",
        "quantity": 1
      }
    ]
  },
  "Damasco::H::4": {
    "zennyCost": 6000,
    "materials": [
      {
        "name": "Fucium",
        "quantity": 3
      },
      {
        "name": "Scaglia di guardiano+",
        "quantity": 3
      },
      {
        "name": "Minerale lavico",
        "quantity": 1
      }
    ]
  },
  "Dahaad::H::0": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Jin Dahaad: certificato S",
        "quantity": 2
      },
      {
        "name": "Jin Dahaad: scaglia+",
        "quantity": 3
      },
      {
        "name": "Jin Dahaad: artiglio+",
        "quantity": 4
      },
      {
        "name": "Gemma wyvern",
        "quantity": 1
      }
    ]
  },
  "Dahaad::H::1": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Jin Dahaad: scaglia+",
        "quantity": 5
      },
      {
        "name": "Jin Dahaad: carapace",
        "quantity": 6
      },
      {
        "name": "Jin Dahaad: criopiastra",
        "quantity": 3
      },
      {
        "name": "Osso granitico",
        "quantity": 3
      }
    ]
  },
  "Dahaad::H::2": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Jin Dahaad: certificato S",
        "quantity": 1
      },
      {
        "name": "Jin Dahaad: carapace",
        "quantity": 5
      },
      {
        "name": "Jin Dahaad: artiglio+",
        "quantity": 4
      },
      {
        "name": "Gracium",
        "quantity": 3
      }
    ]
  },
  "Dahaad::H::3": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Jin Dahaad: criopiastra",
        "quantity": 2
      },
      {
        "name": "Jin Dahaad: corno",
        "quantity": 3
      },
      {
        "name": "Jin Dahaad: gemma ghiaccio",
        "quantity": 1
      },
      {
        "name": "Sacca congelante",
        "quantity": 3
      }
    ]
  },
  "Dahaad::H::4": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Jin Dahaad: scaglia+",
        "quantity": 6
      },
      {
        "name": "Jin Dahaad: criopiastra",
        "quantity": 4
      },
      {
        "name": "Jin Dahaad: corno",
        "quantity": 2
      },
      {
        "name": "Comaqchi: carapace",
        "quantity": 2
      }
    ]
  },
  "Gore Magala::H::0": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Gore Magala: certificato S",
        "quantity": 2
      },
      {
        "name": "Gore Magala: antenna+",
        "quantity": 2
      },
      {
        "name": "Gore Magala: ala+",
        "quantity": 4
      },
      {
        "name": "Gemma wyvern",
        "quantity": 1
      }
    ]
  },
  "Gore Magala::H::1": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Gore Magala: scaglia+",
        "quantity": 6
      },
      {
        "name": "Gore Magala: carapace",
        "quantity": 6
      },
      {
        "name": "Gore Magala: bisturi",
        "quantity": 2
      },
      {
        "name": "Gore Magala: coda",
        "quantity": 2
      }
    ]
  },
  "Gore Magala::H::2": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Gore Magala: certificato S",
        "quantity": 2
      },
      {
        "name": "Gore Magala: carapace",
        "quantity": 5
      },
      {
        "name": "Gore Magala: antenna+",
        "quantity": 2
      },
      {
        "name": "Cristallo frenetico",
        "quantity": 2
      }
    ]
  },
  "Gore Magala::H::3": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Gore Magala: scaglia+",
        "quantity": 5
      },
      {
        "name": "Gore Magala: bisturi",
        "quantity": 3
      },
      {
        "name": "Gore Magala: ala+",
        "quantity": 3
      },
      {
        "name": "Frammento frenetico",
        "quantity": 2
      }
    ]
  },
  "Gore Magala::H::4": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Gore Magala: certificato S",
        "quantity": 1
      },
      {
        "name": "Gore Magala: scaglia+",
        "quantity": 3
      },
      {
        "name": "Gore Magala: ala+",
        "quantity": 4
      },
      {
        "name": "Gore Magala: gemma",
        "quantity": 1
      }
    ]
  },
  "Arkveld::H::0": {
    "zennyCost": 10000,
    "materials": [
      {
        "name": "Arkveld: scaglia+",
        "quantity": 5
      },
      {
        "name": "Arkveld: piastra corazza",
        "quantity": 3
      },
      {
        "name": "Arkveld: vello bianco",
        "quantity": 2
      },
      {
        "name": "Arkveld: corno+",
        "quantity": 3
      }
    ]
  },
  "Arkveld::H::1": {
    "zennyCost": 10000,
    "materials": [
      {
        "name": "Arkveld: certificato S",
        "quantity": 2
      },
      {
        "name": "Arkveld: scaglia+",
        "quantity": 3
      },
      {
        "name": "Arkveld: piastra corazza",
        "quantity": 4
      },
      {
        "name": "Arkveld: guscio duro",
        "quantity": 4
      }
    ]
  },
  "Arkveld::H::2": {
    "zennyCost": 10000,
    "materials": [
      {
        "name": "Arkveld: certificato S",
        "quantity": 2
      },
      {
        "name": "Arkveld: guscio duro",
        "quantity": 3
      },
      {
        "name": "Arkveld: corno+",
        "quantity": 2
      },
      {
        "name": "Gemma wyvern",
        "quantity": 1
      }
    ]
  },
  "Arkveld::H::3": {
    "zennyCost": 10000,
    "materials": [
      {
        "name": "Arkveld: certificato S",
        "quantity": 1
      },
      {
        "name": "Arkveld: piastra corazza",
        "quantity": 3
      },
      {
        "name": "Arkveld: vello bianco",
        "quantity": 3
      },
      {
        "name": "Arkveld: gemma",
        "quantity": 1
      }
    ]
  },
  "Arkveld::H::4": {
    "zennyCost": 10000,
    "materials": [
      {
        "name": "Arkveld: scaglia+",
        "quantity": 6
      },
      {
        "name": "Arkveld: piastra corazza",
        "quantity": 5
      },
      {
        "name": "Arkveld: guscio duro",
        "quantity": 2
      },
      {
        "name": "Arkveld: coda",
        "quantity": 2
      }
    ]
  },
  "Gilda::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Moneta Chata",
        "quantity": 3
      },
      {
        "name": "Moneta apogeo",
        "quantity": 1
      },
      {
        "name": "Nerscylla: carapace",
        "quantity": 2
      }
    ]
  },
  "Gilda::H::1": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Moneta Chata",
        "quantity": 3
      },
      {
        "name": "Moneta apogeo",
        "quantity": 1
      },
      {
        "name": "Congalala: pelle+",
        "quantity": 2
      }
    ]
  },
  "Gilda::H::2": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Moneta Chata",
        "quantity": 3
      },
      {
        "name": "Moneta apogeo",
        "quantity": 1
      },
      {
        "name": "Pelle gommosa+",
        "quantity": 2
      }
    ]
  },
  "Gilda::H::3": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Moneta Chata",
        "quantity": 3
      },
      {
        "name": "Moneta apogeo",
        "quantity": 1
      },
      {
        "name": "Rathian: scaglia+",
        "quantity": 2
      }
    ]
  },
  "Gilda::H::4": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Moneta Chata",
        "quantity": 3
      },
      {
        "name": "Moneta apogeo",
        "quantity": 1
      },
      {
        "name": "Kut-Ku: scaglia+",
        "quantity": 2
      }
    ]
  },
  "Re drago::H::0": {
    "zennyCost": 8000,
    "materials": [
      {
        "name": "Marchio del cacciatore III",
        "quantity": 3
      },
      {
        "name": "Sangue di guardiano+",
        "quantity": 3
      },
      {
        "name": "Gemma wyvern",
        "quantity": 1
      }
    ]
  },
  "Addetto::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Moneta Rathian",
        "quantity": 2
      },
      {
        "name": "Moneta Chata",
        "quantity": 1
      },
      {
        "name": "Moneta apogeo",
        "quantity": 1
      },
      {
        "name": "Doshaguma: pelle+",
        "quantity": 2
      }
    ]
  },
  "Addetto::H::1": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Moneta Rathian",
        "quantity": 2
      },
      {
        "name": "Moneta Chata",
        "quantity": 1
      },
      {
        "name": "Moneta apogeo",
        "quantity": 1
      },
      {
        "name": "Gravios: carapace",
        "quantity": 2
      }
    ]
  },
  "Addetto::H::2": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Moneta Rathian",
        "quantity": 2
      },
      {
        "name": "Moneta Chata",
        "quantity": 1
      },
      {
        "name": "Moneta apogeo",
        "quantity": 1
      },
      {
        "name": "Blangonga: pelle+",
        "quantity": 2
      }
    ]
  },
  "Addetto::H::3": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Moneta Rathian",
        "quantity": 2
      },
      {
        "name": "Moneta Chata",
        "quantity": 1
      },
      {
        "name": "Moneta apogeo",
        "quantity": 1
      },
      {
        "name": "Tonante G: pelle+",
        "quantity": 2
      }
    ]
  },
  "Addetto::H::4": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Moneta Rathian",
        "quantity": 2
      },
      {
        "name": "Moneta Chata",
        "quantity": 1
      },
      {
        "name": "Moneta apogeo",
        "quantity": 1
      },
      {
        "name": "Rathalos: scaglia+",
        "quantity": 2
      }
    ]
  },
  "Orecchino goloso::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Moneta Chata",
        "quantity": 5
      },
      {
        "name": "Moneta apogeo",
        "quantity": 3
      },
      {
        "name": "Carbalite",
        "quantity": 4
      },
      {
        "name": "Pietra del fuoco",
        "quantity": 2
      }
    ]
  },
  "Orecchini impegno::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Moneta Rathian",
        "quantity": 5
      },
      {
        "name": "Moneta apogeo",
        "quantity": 3
      },
      {
        "name": "Gracium",
        "quantity": 3
      },
      {
        "name": "Fucium",
        "quantity": 3
      }
    ]
  },
  "Mizutsune::H::0": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Mizutsune: scaglia+",
        "quantity": 5
      },
      {
        "name": "Bollischiuma+",
        "quantity": 3
      },
      {
        "name": "Piragill: pinna+",
        "quantity": 2
      }
    ]
  },
  "Mizutsune::H::1": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Mizutsune: certif. S",
        "quantity": 2
      },
      {
        "name": "Mizutsune: artiglio+",
        "quantity": 3
      },
      {
        "name": "Mizutsune: pinna+",
        "quantity": 5
      },
      {
        "name": "Gemma wyvern",
        "quantity": 1
      }
    ]
  },
  "Mizutsune::H::2": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Mizutsune: scaglia+",
        "quantity": 6
      },
      {
        "name": "Mizutsune: violpelo+",
        "quantity": 6
      },
      {
        "name": "Bollischiuma+",
        "quantity": 3
      },
      {
        "name": "Mizutsune: pinna+",
        "quantity": 3
      }
    ]
  },
  "Mizutsune::H::3": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Mizutsune: certif. S",
        "quantity": 1
      },
      {
        "name": "Mizutsune: violpelo+",
        "quantity": 5
      },
      {
        "name": "Mizutsune: artiglio+",
        "quantity": 3
      },
      {
        "name": "Sacca torrente",
        "quantity": 2
      }
    ]
  },
  "Mizutsune::H::4": {
    "zennyCost": 5000,
    "materials": [
      {
        "name": "Mizutsune: certif. S",
        "quantity": 1
      },
      {
        "name": "Mizutsune: scaglia+",
        "quantity": 4
      },
      {
        "name": "Bollischiuma+",
        "quantity": 4
      },
      {
        "name": "Mizutsune: acquisfera",
        "quantity": 1
      }
    ]
  },
  "Numinoso::H::0": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Cristalsquama Zoh Shia",
        "quantity": 6
      },
      {
        "name": "Guzzartiglio Zoh Shia",
        "quantity": 2
      },
      {
        "name": "Cristalcorno Zoh Shia",
        "quantity": 2
      },
      {
        "name": "Osso di guardiano",
        "quantity": 5
      }
    ]
  },
  "Numinoso::H::1": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Zoh Shia: certif. S",
        "quantity": 1
      },
      {
        "name": "Stratoguscio Zoh Shia",
        "quantity": 5
      },
      {
        "name": "Massa di nerobrace",
        "quantity": 3
      },
      {
        "name": "Sangue di guardiano+",
        "quantity": 3
      }
    ]
  },
  "Numinoso::H::2": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Zoh Shia: certif. S",
        "quantity": 2
      },
      {
        "name": "Cristalsquama Zoh Shia",
        "quantity": 5
      },
      {
        "name": "Guzzartiglio Zoh Shia",
        "quantity": 3
      },
      {
        "name": "Arkveld: gemma",
        "quantity": 1
      }
    ]
  },
  "Numinoso::H::3": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Stratoguscio Zoh Shia",
        "quantity": 6
      },
      {
        "name": "Massa di nerobrace",
        "quantity": 3
      },
      {
        "name": "Cristalcorno Zoh Shia",
        "quantity": 3
      },
      {
        "name": "S. biancob. artif.",
        "quantity": 1
      }
    ]
  },
  "Numinoso::H::4": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Cristalsquama Zoh Shia",
        "quantity": 3
      },
      {
        "name": "Guzzartiglio Zoh Shia",
        "quantity": 4
      },
      {
        "name": "Cristalcoda Zoh Shia",
        "quantity": 1
      },
      {
        "name": "Gore Magala: gemma",
        "quantity": 1
      }
    ]
  },
  "Lagiacrus::H::0": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Lagiacrus: pelle+",
        "quantity": 5
      },
      {
        "name": "Lagiacrus: elettraculeo",
        "quantity": 3
      },
      {
        "name": "Lagiacrus: corno+",
        "quantity": 2
      },
      {
        "name": "Cristallo luce",
        "quantity": 2
      }
    ]
  },
  "Lagiacrus::H::1": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Lagiacrus: pelle+",
        "quantity": 6
      },
      {
        "name": "Lagiacrus: scaglia+",
        "quantity": 6
      },
      {
        "name": "Lagiacrus: elettraculeo",
        "quantity": 3
      },
      {
        "name": "Lagiacrus: coda",
        "quantity": 1
      }
    ]
  },
  "Lagiacrus::H::2": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Lagiacrus: certificato S",
        "quantity": 1
      },
      {
        "name": "Lagiacrus: scaglia+",
        "quantity": 5
      },
      {
        "name": "Lagiacrus: artiglio+",
        "quantity": 3
      },
      {
        "name": "Lagiacrus: zaffiro",
        "quantity": 1
      }
    ]
  },
  "Lagiacrus::H::3": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Lagiacrus: certificato S",
        "quantity": 2
      },
      {
        "name": "Lagiacrus: artiglio+",
        "quantity": 4
      },
      {
        "name": "Lagiacrus: corno+",
        "quantity": 3
      },
      {
        "name": "Lagiacrus: zaffiro",
        "quantity": 1
      }
    ]
  },
  "Lagiacrus::H::4": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Lagiacrus: certificato S",
        "quantity": 1
      },
      {
        "name": "Lagiacrus: pelle+",
        "quantity": 4
      },
      {
        "name": "Lagiacrus: elettraculeo",
        "quantity": 4
      },
      {
        "name": "Lagiacrus: zaffiro",
        "quantity": 1
      }
    ]
  },
  "Seregios::H::0": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Seregios: certificato S",
        "quantity": 1
      },
      {
        "name": "Seregios: cielolama",
        "quantity": 5
      },
      {
        "name": "Seregios: grinfia",
        "quantity": 3
      },
      {
        "name": "Reliquia dragosso",
        "quantity": 1
      }
    ]
  },
  "Seregios::H::1": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Seregios: scaglia",
        "quantity": 5
      },
      {
        "name": "Seregios: scalco",
        "quantity": 3
      },
      {
        "name": "Seregios: fenditore",
        "quantity": 2
      },
      {
        "name": "Seregios: sc. ribelle",
        "quantity": 1
      }
    ]
  },
  "Seregios::H::2": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Seregios: certificato S",
        "quantity": 2
      },
      {
        "name": "Seregios: grinfia",
        "quantity": 3
      },
      {
        "name": "Seregios: fenditore",
        "quantity": 3
      },
      {
        "name": "Seregios: sc. ribelle",
        "quantity": 1
      }
    ]
  },
  "Seregios::H::3": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Seregios: scaglia",
        "quantity": 6
      },
      {
        "name": "Seregios: cielolama",
        "quantity": 6
      },
      {
        "name": "Seregios: scalco",
        "quantity": 3
      },
      {
        "name": "Seregios: impalatore",
        "quantity": 1
      }
    ]
  },
  "Seregios::H::4": {
    "zennyCost": 7000,
    "materials": [
      {
        "name": "Seregios: certificato S",
        "quantity": 1
      },
      {
        "name": "Seregios: scaglia",
        "quantity": 4
      },
      {
        "name": "Seregios: scalco",
        "quantity": 4
      },
      {
        "name": "Seregios: sc. ribelle",
        "quantity": 1
      }
    ]
  },
  "Gogmazios::H::0": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Gogmazios: certificato S",
        "quantity": 1
      },
      {
        "name": "Gogmazios: bastione",
        "quantity": 7
      },
      {
        "name": "Gogmazios: fortezza",
        "quantity": 3
      },
      {
        "name": "Gemmadrago bellicosa",
        "quantity": 1
      }
    ]
  },
  "Gogmazios::H::1": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Gogmazios: certificato S",
        "quantity": 1
      },
      {
        "name": "Gogmazios: ala fibra",
        "quantity": 6
      },
      {
        "name": "Petrolio drag. addensato",
        "quantity": 4
      },
      {
        "name": "Gogmazios: sfregio",
        "quantity": 5
      }
    ]
  },
  "Gogmazios::H::2": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Gogmazios: certificato S",
        "quantity": 1
      },
      {
        "name": "Gogmazios: punticoda",
        "quantity": 2
      },
      {
        "name": "Gogmazios: trinciatori",
        "quantity": 2
      },
      {
        "name": "Gemmadrago bellicosa",
        "quantity": 1
      }
    ]
  },
  "Gogmazios::H::3": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Gogmazios: certificato S",
        "quantity": 1
      },
      {
        "name": "Gogmazios: bastione",
        "quantity": 6
      },
      {
        "name": "Petrolio drag. addensato",
        "quantity": 5
      },
      {
        "name": "Gogmazios: punticoda",
        "quantity": 2
      }
    ]
  },
  "Gogmazios::H::4": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Gogmazios: certificato S",
        "quantity": 1
      },
      {
        "name": "Gogmazios: ala fibra",
        "quantity": 5
      },
      {
        "name": "Gogmazios: fortezza",
        "quantity": 4
      },
      {
        "name": "Gogmazios: trinciatori",
        "quantity": 3
      }
    ]
  },
  "Rey Dau γ::H::0": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Rey Dau: certif. γ",
        "quantity": 1
      },
      {
        "name": "Rey Dau: scaglia+",
        "quantity": 5
      },
      {
        "name": "Rey Dau: cornotuono lampo",
        "quantity": 3
      },
      {
        "name": "Gemma wyvern",
        "quantity": 2
      }
    ]
  },
  "Rey Dau γ::H::1": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Rey Dau: certif. γ",
        "quantity": 1
      },
      {
        "name": "Rey Dau: carapace",
        "quantity": 6
      },
      {
        "name": "Rey Dau: bisturi lampo",
        "quantity": 3
      },
      {
        "name": "Rey Dau: piastra",
        "quantity": 2
      }
    ]
  },
  "Rey Dau γ::H::2": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Rey Dau: certif. γ",
        "quantity": 1
      },
      {
        "name": "Rey Dau: scaglia+",
        "quantity": 3
      },
      {
        "name": "Rey Dau: bisturi lampo",
        "quantity": 4
      },
      {
        "name": "Rey Dau: gemma lampo",
        "quantity": 1
      }
    ]
  },
  "Rey Dau γ::H::3": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Rey Dau: certif. γ",
        "quantity": 1
      },
      {
        "name": "Rey Dau: scaglia+",
        "quantity": 6
      },
      {
        "name": "Rey Dau: carapace",
        "quantity": 5
      },
      {
        "name": "Rey Dau: bisturi lampo",
        "quantity": 2
      }
    ]
  },
  "Rey Dau γ::H::4": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Rey Dau: certif. γ",
        "quantity": 1
      },
      {
        "name": "Rey Dau: cornotuono lampo",
        "quantity": 2
      },
      {
        "name": "Rey Dau: coda",
        "quantity": 2
      },
      {
        "name": "Novacristallo",
        "quantity": 2
      }
    ]
  },
  "Uth Duna γ::H::0": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Uth Duna: certificato γ",
        "quantity": 1
      },
      {
        "name": "Uth Duna: scaglia+",
        "quantity": 5
      },
      {
        "name": "Uth Duna: ciglia+",
        "quantity": 3
      },
      {
        "name": "Gemma wyvern",
        "quantity": 2
      }
    ]
  },
  "Uth Duna γ::H::1": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Uth Duna: certificato γ",
        "quantity": 1
      },
      {
        "name": "Uth Duna: pelle+",
        "quantity": 6
      },
      {
        "name": "Uth Duna: artiglio+",
        "quantity": 3
      },
      {
        "name": "Uth Duna: piastra",
        "quantity": 2
      }
    ]
  },
  "Uth Duna γ::H::2": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Uth Duna: certificato γ",
        "quantity": 1
      },
      {
        "name": "Uth Duna: scaglia+",
        "quantity": 6
      },
      {
        "name": "Uth Duna: pelle+",
        "quantity": 5
      },
      {
        "name": "Uth Duna: artiglio+",
        "quantity": 2
      }
    ]
  },
  "Uth Duna γ::H::3": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Uth Duna: certificato γ",
        "quantity": 1
      },
      {
        "name": "Uth Duna: scaglia+",
        "quantity": 3
      },
      {
        "name": "Uth Duna: artiglio+",
        "quantity": 4
      },
      {
        "name": "Uth Duna: gemma acqua",
        "quantity": 1
      }
    ]
  },
  "Uth Duna γ::H::4": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Uth Duna: certificato γ",
        "quantity": 1
      },
      {
        "name": "Uth Duna: ciglia+",
        "quantity": 2
      },
      {
        "name": "Uth Duna: tentacolo+",
        "quantity": 2
      },
      {
        "name": "Reliquia dragosso",
        "quantity": 2
      }
    ]
  },
  "Nu Udra γ::H::0": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Nu Udra: certificato γ",
        "quantity": 1
      },
      {
        "name": "Nu Udra: tentacolo+",
        "quantity": 2
      },
      {
        "name": "Nu Udra: corno+",
        "quantity": 2
      },
      {
        "name": "Minerale lavico",
        "quantity": 2
      }
    ]
  },
  "Nu Udra γ::H::1": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Nu Udra: certificato γ",
        "quantity": 1
      },
      {
        "name": "Nu Udra: pelle+",
        "quantity": 5
      },
      {
        "name": "Nu Udra: spuntone+",
        "quantity": 3
      },
      {
        "name": "Gemma bestiale",
        "quantity": 2
      }
    ]
  },
  "Nu Udra γ::H::2": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Nu Udra: certificato γ",
        "quantity": 1
      },
      {
        "name": "Nu Udra: pelle+",
        "quantity": 3
      },
      {
        "name": "Nu Udra: oliomuco+",
        "quantity": 4
      },
      {
        "name": "Nu Udra: gemma fuoco",
        "quantity": 1
      }
    ]
  },
  "Nu Udra γ::H::3": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Nu Udra: certificato γ",
        "quantity": 1
      },
      {
        "name": "Nu Udra: pelle+",
        "quantity": 5
      },
      {
        "name": "Nu Udra: tentacolo+",
        "quantity": 3
      },
      {
        "name": "Nu Udra: gemma fuoco",
        "quantity": 1
      }
    ]
  },
  "Nu Udra γ::H::4": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Nu Udra: certificato γ",
        "quantity": 1
      },
      {
        "name": "Nu Udra: spuntone+",
        "quantity": 6
      },
      {
        "name": "Nu Udra: oliomuco+",
        "quantity": 4
      },
      {
        "name": "Nu Udra: fluido cerebrale",
        "quantity": 2
      }
    ]
  },
  "Dahaad γ::H::0": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Jin Dahaad: certificato γ",
        "quantity": 1
      },
      {
        "name": "Jin Dahaad: scaglia+",
        "quantity": 6
      },
      {
        "name": "Jin Dahaad: corno",
        "quantity": 3
      },
      {
        "name": "Jin Dahaad: gemma ghiaccio",
        "quantity": 1
      }
    ]
  },
  "Dahaad γ::H::1": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Jin Dahaad: certificato γ",
        "quantity": 1
      },
      {
        "name": "Jin Dahaad: carapace",
        "quantity": 6
      },
      {
        "name": "Jin Dahaad: artiglio+",
        "quantity": 3
      },
      {
        "name": "Jin Dahaad: coda",
        "quantity": 2
      }
    ]
  },
  "Dahaad γ::H::2": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Jin Dahaad: certificato γ",
        "quantity": 1
      },
      {
        "name": "Jin Dahaad: corno",
        "quantity": 3
      },
      {
        "name": "Jin Dahaad: coda",
        "quantity": 3
      },
      {
        "name": "Gracium",
        "quantity": 3
      }
    ]
  },
  "Dahaad γ::H::3": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Jin Dahaad: certificato γ",
        "quantity": 1
      },
      {
        "name": "Jin Dahaad: artiglio+",
        "quantity": 4
      },
      {
        "name": "Jin Dahaad: criopiastra",
        "quantity": 3
      },
      {
        "name": "Jin Dahaad: gemma ghiaccio",
        "quantity": 1
      }
    ]
  },
  "Dahaad γ::H::4": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Jin Dahaad: certificato γ",
        "quantity": 1
      },
      {
        "name": "Jin Dahaad: scaglia+",
        "quantity": 6
      },
      {
        "name": "Jin Dahaad: carapace",
        "quantity": 4
      },
      {
        "name": "Gemma wyvern",
        "quantity": 2
      }
    ]
  },
  "Onda di sakura::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Fiordanza",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 3
      }
    ]
  },
  "Onda di sakura::H::1": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Fiordanza",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 1
      }
    ]
  },
  "Onda di sakura::H::2": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Fiordanza",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 2
      }
    ]
  },
  "Onda di sakura::H::3": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Fiordanza",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 1
      }
    ]
  },
  "Onda di sakura::H::4": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Fiordanza",
        "quantity": 1
      },
      {
        "name": "Carbalite",
        "quantity": 2
      }
    ]
  },
  "Floreale::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto floreale",
        "quantity": 1
      },
      {
        "name": "Lala Barina: muco+",
        "quantity": 3
      },
      {
        "name": "Bulaqchi: carapace",
        "quantity": 4
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Floreale::H::1": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto floreale",
        "quantity": 1
      },
      {
        "name": "Lala Barina: artiglio+",
        "quantity": 2
      },
      {
        "name": "Vespoid: ala interna",
        "quantity": 3
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Floreale::H::2": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto floreale",
        "quantity": 1
      },
      {
        "name": "Lala Barina: carapace",
        "quantity": 3
      },
      {
        "name": "Vespoid: carapace",
        "quantity": 4
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Floreale::H::3": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto floreale",
        "quantity": 1
      },
      {
        "name": "Lala Barina: aculeo+",
        "quantity": 2
      },
      {
        "name": "Mosca-corno",
        "quantity": 3
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Floreale::H::4": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto floreale",
        "quantity": 1
      },
      {
        "name": "Lala Barina: inflorescenza+",
        "quantity": 3
      },
      {
        "name": "Comaqchi: carapace",
        "quantity": 4
      },
      {
        "name": "Brodo di mostro",
        "quantity": 1
      }
    ]
  },
  "Afi::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Festardente",
        "quantity": 1
      },
      {
        "name": "Pietra del fuoco",
        "quantity": 1
      }
    ]
  },
  "Afi::H::1": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Festardente",
        "quantity": 1
      },
      {
        "name": "Dragonite",
        "quantity": 4
      }
    ]
  },
  "Afi::H::2": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Festardente",
        "quantity": 1
      },
      {
        "name": "Minerale lavico",
        "quantity": 1
      }
    ]
  },
  "Afi::H::3": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Festardente",
        "quantity": 1
      },
      {
        "name": "Dragonite",
        "quantity": 4
      }
    ]
  },
  "Afi::H::4": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Festardente",
        "quantity": 1
      },
      {
        "name": "Pietra del fuoco",
        "quantity": 1
      }
    ]
  },
  "Sommozzatore::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto immersione",
        "quantity": 1
      },
      {
        "name": "Gypceros: testa",
        "quantity": 1
      },
      {
        "name": "Rompopolo: becco+",
        "quantity": 3
      },
      {
        "name": "Cristallo luce",
        "quantity": 2
      }
    ]
  },
  "Sommozzatore::H::1": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto immersione",
        "quantity": 1
      },
      {
        "name": "Pelle gommosa+",
        "quantity": 3
      },
      {
        "name": "Gypceros: coda",
        "quantity": 2
      },
      {
        "name": "Rompopolo: artiglio+",
        "quantity": 2
      }
    ]
  },
  "Sommozzatore::H::2": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto immersione",
        "quantity": 1
      },
      {
        "name": "Gypceros: ala",
        "quantity": 3
      },
      {
        "name": "Rompopolo: artiglio+",
        "quantity": 2
      },
      {
        "name": "Pelle velenosa maculata+",
        "quantity": 2
      }
    ]
  },
  "Sommozzatore::H::3": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto immersione",
        "quantity": 1
      },
      {
        "name": "Pelle gommosa+",
        "quantity": 2
      },
      {
        "name": "Gypceros: coda",
        "quantity": 2
      },
      {
        "name": "Rompopolo: pelle+",
        "quantity": 4
      }
    ]
  },
  "Sommozzatore::H::4": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto immersione",
        "quantity": 1
      },
      {
        "name": "Pelle gommosa+",
        "quantity": 3
      },
      {
        "name": "Rompopolo: pelle+",
        "quantity": 4
      },
      {
        "name": "Pelle velenosa maculata+",
        "quantity": 1
      }
    ]
  },
  "Viandante Onirico::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Ognissogni",
        "quantity": 1
      },
      {
        "name": "Gracium",
        "quantity": 1
      }
    ]
  },
  "Viandante Onirico::H::1": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Ognissogni",
        "quantity": 1
      },
      {
        "name": "Ghiacciosso congelato",
        "quantity": 2
      }
    ]
  },
  "Viandante Onirico::H::2": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Ognissogni",
        "quantity": 1
      },
      {
        "name": "Gracium",
        "quantity": 1
      }
    ]
  },
  "Viandante Onirico::H::3": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Ognissogni",
        "quantity": 1
      },
      {
        "name": "Ghiacciosso congelato",
        "quantity": 2
      }
    ]
  },
  "Viandante Onirico::H::4": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Ognissogni",
        "quantity": 1
      },
      {
        "name": "Gracium",
        "quantity": 1
      }
    ]
  },
  "Raccolto::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Raccolto",
        "quantity": 1
      },
      {
        "name": "Hirabami: scaglia+",
        "quantity": 4
      },
      {
        "name": "Hirabami: artiglio coda+",
        "quantity": 2
      },
      {
        "name": "Osso affilato",
        "quantity": 1
      }
    ]
  },
  "Raccolto::H::1": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Raccolto",
        "quantity": 1
      },
      {
        "name": "Hirabami: pelle+",
        "quantity": 4
      },
      {
        "name": "Hirabami: membrana+",
        "quantity": 2
      },
      {
        "name": "Ghiacciosso congelato",
        "quantity": 1
      }
    ]
  },
  "Raccolto::H::2": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Raccolto",
        "quantity": 1
      },
      {
        "name": "Hirabami: membrana+",
        "quantity": 3
      },
      {
        "name": "Brodo di mostro",
        "quantity": 2
      },
      {
        "name": "Oleosso bruciato",
        "quantity": 1
      }
    ]
  },
  "Raccolto::H::3": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Raccolto",
        "quantity": 1
      },
      {
        "name": "Hirabami: scaglia+",
        "quantity": 5
      },
      {
        "name": "Hirabami: pelle+",
        "quantity": 5
      },
      {
        "name": "Osso affilato",
        "quantity": 1
      }
    ]
  },
  "Raccolto::H::4": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Raccolto",
        "quantity": 1
      },
      {
        "name": "Hirabami: artiglio coda+",
        "quantity": 3
      },
      {
        "name": "Cristallo terra",
        "quantity": 5
      },
      {
        "name": "Reliquia dragosso",
        "quantity": 1
      }
    ]
  },
  "Cerimoniale::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Luminalia",
        "quantity": 1
      },
      {
        "name": "Novacristallo",
        "quantity": 1
      }
    ]
  },
  "Cerimoniale::H::1": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Luminalia",
        "quantity": 1
      },
      {
        "name": "Fucium",
        "quantity": 3
      }
    ]
  },
  "Cerimoniale::H::2": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Luminalia",
        "quantity": 1
      },
      {
        "name": "Cristallo luce",
        "quantity": 1
      }
    ]
  },
  "Cerimoniale::H::3": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Luminalia",
        "quantity": 1
      },
      {
        "name": "Fucium",
        "quantity": 3
      }
    ]
  },
  "Cerimoniale::H::4": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Luminalia",
        "quantity": 1
      },
      {
        "name": "Cristallo luce",
        "quantity": 1
      }
    ]
  },
  "Orione::H::0": {
    "zennyCost": 8000,
    "materials": [
      {
        "name": "Biglietto Orione",
        "quantity": 1
      },
      {
        "name": "Marchio del cacciatore III",
        "quantity": 1
      },
      {
        "name": "Blangonga: pelle+",
        "quantity": 6
      },
      {
        "name": "Gemma bestiale",
        "quantity": 1
      }
    ]
  },
  "Orione::H::1": {
    "zennyCost": 8000,
    "materials": [
      {
        "name": "Biglietto Orione",
        "quantity": 1
      },
      {
        "name": "Marchio del cacciatore III",
        "quantity": 1
      },
      {
        "name": "Blangonga: pelle+",
        "quantity": 9
      },
      {
        "name": "Blangonga: zanna+",
        "quantity": 4
      }
    ]
  },
  "Orione::H::2": {
    "zennyCost": 8000,
    "materials": [
      {
        "name": "Biglietto Orione",
        "quantity": 1
      },
      {
        "name": "Marchio del cacciatore III",
        "quantity": 1
      },
      {
        "name": "Blangonga: pelle+",
        "quantity": 5
      },
      {
        "name": "Gemma bestiale",
        "quantity": 1
      }
    ]
  },
  "Orione::H::3": {
    "zennyCost": 8000,
    "materials": [
      {
        "name": "Biglietto Orione",
        "quantity": 1
      },
      {
        "name": "Marchio del cacciatore III",
        "quantity": 1
      },
      {
        "name": "Blangonga: pelle+",
        "quantity": 7
      },
      {
        "name": "Blangonga: coda",
        "quantity": 3
      }
    ]
  },
  "Orione::H::4": {
    "zennyCost": 8000,
    "materials": [
      {
        "name": "Biglietto Orione",
        "quantity": 1
      },
      {
        "name": "Marchio del cacciatore III",
        "quantity": 1
      },
      {
        "name": "Blangonga: pelle+",
        "quantity": 8
      },
      {
        "name": "Blangonga: baffo",
        "quantity": 5
      }
    ]
  },
  "Akuma::H::0": {
    "zennyCost": 25000,
    "materials": [
      {
        "name": "Biglietto SF6",
        "quantity": 5
      },
      {
        "name": "Ajarakan: scaglia+",
        "quantity": 3
      },
      {
        "name": "Ajarakan: gioiello+",
        "quantity": 1
      }
    ]
  },
  "Akuma::H::1": {
    "zennyCost": 25000,
    "materials": []
  },
  "Akuma::H::2": {
    "zennyCost": 25000,
    "materials": []
  },
  "Akuma::H::3": {
    "zennyCost": 25000,
    "materials": []
  },
  "Akuma::H::4": {
    "zennyCost": 25000,
    "materials": []
  },
  "Armatura malevola::H::0": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Dati Omega 1.0",
        "quantity": 1
      },
      {
        "name": "Vite Omega",
        "quantity": 6
      },
      {
        "name": "Molla Omega",
        "quantity": 3
      },
      {
        "name": "Pedale Omega",
        "quantity": 3
      }
    ]
  },
  "Armatura malevola::H::1": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Dati Omega 1.0",
        "quantity": 1
      },
      {
        "name": "Molla Omega",
        "quantity": 5
      },
      {
        "name": "Pedale Omega",
        "quantity": 3
      },
      {
        "name": "Novacristallo",
        "quantity": 2
      }
    ]
  },
  "Armatura malevola::H::2": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Dati Omega 1.0",
        "quantity": 1
      },
      {
        "name": "Vite Omega",
        "quantity": 4
      },
      {
        "name": "Lente Omega",
        "quantity": 3
      },
      {
        "name": "Nodulo Omega",
        "quantity": 1
      }
    ]
  },
  "Armatura malevola::H::3": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Dati Omega 1.0",
        "quantity": 1
      },
      {
        "name": "Molla Omega",
        "quantity": 4
      },
      {
        "name": "Asse Omega",
        "quantity": 3
      },
      {
        "name": "Nodulo Omega",
        "quantity": 1
      }
    ]
  },
  "Armatura malevola::H::4": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Dati Omega 1.0",
        "quantity": 1
      },
      {
        "name": "Vite Omega",
        "quantity": 5
      },
      {
        "name": "Lente Omega",
        "quantity": 2
      },
      {
        "name": "Asse Omega",
        "quantity": 2
      }
    ]
  },
  "Tenuta Omega::H::0": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Dati Omega 2.0",
        "quantity": 1
      },
      {
        "name": "Vite Omega",
        "quantity": 6
      },
      {
        "name": "Pedale Omega",
        "quantity": 3
      },
      {
        "name": "Lagiacrus: zaffiro",
        "quantity": 1
      }
    ]
  },
  "Tenuta Omega::H::1": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Dati Omega 1.0",
        "quantity": 1
      },
      {
        "name": "Molla Omega",
        "quantity": 7
      },
      {
        "name": "Nodulo Omega",
        "quantity": 1
      },
      {
        "name": "Arkveld: gemma",
        "quantity": 1
      }
    ]
  },
  "Tenuta Omega::H::2": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Dati Omega 2.0",
        "quantity": 1
      },
      {
        "name": "Vite Omega",
        "quantity": 6
      },
      {
        "name": "Lente Omega",
        "quantity": 3
      },
      {
        "name": "S. biancob. artif.",
        "quantity": 1
      }
    ]
  },
  "Tenuta Omega::H::3": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Dati Omega 2.0",
        "quantity": 1
      },
      {
        "name": "Vite Omega",
        "quantity": 6
      },
      {
        "name": "Asse Omega",
        "quantity": 3
      },
      {
        "name": "Mizutsune: acquisfera",
        "quantity": 1
      }
    ]
  },
  "Tenuta Omega::H::4": {
    "zennyCost": 12000,
    "materials": [
      {
        "name": "Dati Omega 1.0",
        "quantity": 1
      },
      {
        "name": "Molla Omega",
        "quantity": 7
      },
      {
        "name": "Nodulo Omega",
        "quantity": 1
      },
      {
        "name": "Seregios: sc. ribelle",
        "quantity": 1
      }
    ]
  },
  "Mimofita::H::0": {
    "zennyCost": 3000,
    "materials": [
      {
        "name": "Buono mimofita",
        "quantity": 2
      },
      {
        "name": "Kut-Ku: scaglia+",
        "quantity": 4
      },
      {
        "name": "Congalala: pelle+",
        "quantity": 2
      }
    ]
  },
  "Copricapo spedizione::H::0": {
    "zennyCost": 3500,
    "materials": [
      {
        "name": "Buono copricapo esplorazione",
        "quantity": 3
      },
      {
        "name": "Rathian: scaglia+",
        "quantity": 4
      },
      {
        "name": "Osso affilato",
        "quantity": 2
      },
      {
        "name": "Novacristallo",
        "quantity": 1
      }
    ]
  },
  "Strigiorana::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto strigiorana",
        "quantity": 3
      },
      {
        "name": "Quematrice: cresta+",
        "quantity": 3
      },
      {
        "name": "Osso affilato",
        "quantity": 5
      }
    ]
  },
  "Velo nero::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Velo nero",
        "quantity": 3
      },
      {
        "name": "Tonante G: osso nasale+",
        "quantity": 3
      },
      {
        "name": "Sangue di guardiano+",
        "quantity": 2
      },
      {
        "name": "Osso di guardiano",
        "quantity": 5
      }
    ]
  },
  "Occhiali da stratega::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Novacristallo",
        "quantity": 1
      },
      {
        "name": "Cristallo luce",
        "quantity": 2
      },
      {
        "name": "Minerale lavico",
        "quantity": 1
      },
      {
        "name": "Pietra del fuoco",
        "quantity": 2
      }
    ]
  },
  "Occhiali quadrati::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Novacristallo",
        "quantity": 1
      },
      {
        "name": "Cristallo luce",
        "quantity": 2
      },
      {
        "name": "Gracium",
        "quantity": 2
      },
      {
        "name": "Glacium",
        "quantity": 4
      }
    ]
  },
  "Benda nera::H::0": {
    "zennyCost": 6000,
    "materials": [
      {
        "name": "Catalogo Fiordanza",
        "quantity": 2
      },
      {
        "name": "Marchio del cacciatore II",
        "quantity": 2
      },
      {
        "name": "Xu Wu: pelle+",
        "quantity": 5
      },
      {
        "name": "Stoffa sinistra",
        "quantity": 2
      }
    ]
  },
  "Occhiali del buio::H::0": {
    "zennyCost": 6000,
    "materials": [
      {
        "name": "Catalogo Fiordanza",
        "quantity": 2
      },
      {
        "name": "Marchio del cacciatore II",
        "quantity": 2
      },
      {
        "name": "Cornea dorata+",
        "quantity": 4
      },
      {
        "name": "Fucium",
        "quantity": 4
      }
    ]
  },
  "Occhiali tondi::H::0": {
    "zennyCost": 6000,
    "materials": [
      {
        "name": "Catalogo Fiordanza",
        "quantity": 2
      },
      {
        "name": "Marchio del cacciatore II",
        "quantity": 2
      },
      {
        "name": "Xu Wu: artiglio+",
        "quantity": 3
      },
      {
        "name": "Fucium",
        "quantity": 4
      }
    ]
  },
  "Felyne fasullo::H::0": {
    "zennyCost": 2500,
    "materials": [
      {
        "name": "Biglietto Felyne",
        "quantity": 3
      },
      {
        "name": "Quematrice: pelle+",
        "quantity": 6
      },
      {
        "name": "Quematrice: fluido+",
        "quantity": 4
      },
      {
        "name": "Osso affilato",
        "quantity": 5
      }
    ]
  },
  "Collana con piuma::H::1": {
    "zennyCost": 6000,
    "materials": [
      {
        "name": "Biglietto collana",
        "quantity": 3
      },
      {
        "name": "Nu Udra: pelle+",
        "quantity": 5
      },
      {
        "name": "Nu Udra: tentacolo+",
        "quantity": 2
      },
      {
        "name": "Nu Udra: oliomuco+",
        "quantity": 3
      }
    ]
  },
  "Giacca cuor di falco::H::1": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Bulaqchi: carapace",
        "quantity": 1
      },
      {
        "name": "Moneta Rathian",
        "quantity": 1
      },
      {
        "name": "Chatacabra: scaglia+",
        "quantity": 1
      },
      {
        "name": "Piragill: pinna+",
        "quantity": 1
      }
    ]
  },
  "Occhiali sospesi::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Catalogo Festardente",
        "quantity": 2
      },
      {
        "name": "Marchio del cacciatore I",
        "quantity": 2
      },
      {
        "name": "Rathian: carapace",
        "quantity": 4
      },
      {
        "name": "Carbalite",
        "quantity": 4
      }
    ]
  },
  "Occhiali incantevoli::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Catalogo Festardente",
        "quantity": 2
      },
      {
        "name": "Marchio del cacciatore I",
        "quantity": 2
      },
      {
        "name": "Congalala: pelle+",
        "quantity": 4
      },
      {
        "name": "Carbalite",
        "quantity": 4
      }
    ]
  },
  "Doshagumaschera::H::0": {
    "zennyCost": 4000,
    "materials": [
      {
        "name": "Schizzo di Doshaguma",
        "quantity": 3
      },
      {
        "name": "Doshaguma: pelliccia+",
        "quantity": 5
      },
      {
        "name": "Doshaguma: pelle+",
        "quantity": 5
      },
      {
        "name": "Doshaguma: zanna+",
        "quantity": 4
      }
    ]
  },
  "Muffole da gatto::H::2": {
    "zennyCost": 6000,
    "materials": [
      {
        "name": "Biglietto muffole",
        "quantity": 3
      },
      {
        "name": "Marchio del cacciatore II",
        "quantity": 3
      },
      {
        "name": "Ebano G: artiglio+",
        "quantity": 3
      },
      {
        "name": "Pelle di guardiano+",
        "quantity": 4
      }
    ]
  },
  "Gelidron::H::0": {
    "zennyCost": 8000,
    "materials": [
      {
        "name": "Catalogo Ognissogni",
        "quantity": 1
      },
      {
        "name": "Marchio del cacciatore III",
        "quantity": 1
      },
      {
        "name": "Pelle gommosa+",
        "quantity": 5
      },
      {
        "name": "Osso affilato",
        "quantity": 3
      }
    ]
  },
  "Gelidron::H::1": {
    "zennyCost": 8000,
    "materials": [
      {
        "name": "Catalogo Ognissogni",
        "quantity": 1
      },
      {
        "name": "Marchio del cacciatore III",
        "quantity": 1
      },
      {
        "name": "Gypceros: coda",
        "quantity": 3
      },
      {
        "name": "Osso affilato",
        "quantity": 3
      }
    ]
  },
  "Occhiali da aviatore::H::0": {
    "zennyCost": 8000,
    "materials": [
      {
        "name": "Catalogo Ognissogni",
        "quantity": 2
      },
      {
        "name": "Marchio del cacciatore III",
        "quantity": 2
      },
      {
        "name": "Gypceros: testa",
        "quantity": 2
      },
      {
        "name": "Novacristallo",
        "quantity": 1
      }
    ]
  },
  "Montatura gattina::H::0": {
    "zennyCost": 8000,
    "materials": [
      {
        "name": "Catalogo Ognissogni",
        "quantity": 2
      },
      {
        "name": "Marchio del cacciatore III",
        "quantity": 2
      },
      {
        "name": "Gypceros: ala",
        "quantity": 4
      },
      {
        "name": "Gemma wyvern rapace",
        "quantity": 1
      }
    ]
  },
  "Maschera scheletrica::H::0": {
    "zennyCost": 8000,
    "materials": [
      {
        "name": "Biglietto teschio",
        "quantity": 3
      },
      {
        "name": "Gypceros: testa",
        "quantity": 2
      },
      {
        "name": "Nerscylla: carapace",
        "quantity": 5
      },
      {
        "name": "Frammento frenetico",
        "quantity": 5
      }
    ]
  },
  "Catena benedetta::H::3": {
    "zennyCost": 8000,
    "materials": [
      {
        "name": "Catalogo Luminalia",
        "quantity": 2
      },
      {
        "name": "Marchio del cacciatore III",
        "quantity": 2
      },
      {
        "name": "Rathalos G: ala",
        "quantity": 3
      },
      {
        "name": "Rathalos: ala",
        "quantity": 3
      }
    ]
  },
  "Occhio analitico::H::0": {
    "zennyCost": 8000,
    "materials": [
      {
        "name": "Catalogo Luminalia",
        "quantity": 2
      },
      {
        "name": "Marchio del cacciatore III",
        "quantity": 2
      },
      {
        "name": "Rathalos G: scaglia+",
        "quantity": 5
      },
      {
        "name": "Rathalos G: rubino",
        "quantity": 1
      }
    ]
  },
  "Visore a specchio::H::0": {
    "zennyCost": 8000,
    "materials": [
      {
        "name": "Catalogo Luminalia",
        "quantity": 2
      },
      {
        "name": "Marchio del cacciatore III",
        "quantity": 2
      },
      {
        "name": "Rathalos: scaglia+",
        "quantity": 5
      },
      {
        "name": "Rathalos: rubino",
        "quantity": 1
      }
    ]
  },
  "Wudwud impaziente::H::0": {
    "zennyCost": 8000,
    "materials": [
      {
        "name": "Replica Wudwud",
        "quantity": 3
      },
      {
        "name": "Marchio del cacciatore III",
        "quantity": 3
      },
      {
        "name": "Mizutsune: acquisfera",
        "quantity": 1
      },
      {
        "name": "Balahara: perla nera",
        "quantity": 2
      }
    ]
  }
};

export function getPieceCrafting(
  armorName: string,
  rank: RankCode,
  slot: number
): ArmorPieceCrafting {
  const pieceName = PIECE_NAMES[slot] || "Pezzo";
  const key = `${armorName}::${rank}::${slot}`;
  const exact = EXACT_ARMOR_CRAFTING[key];
  if (exact) {
    return {
      slot,
      pieceName,
      zennyCost: exact.zennyCost,
      materials: exact.materials,
    };
  }
  return {
    slot,
    pieceName,
    zennyCost: rank === "L" ? 500 : 2500,
    materials: [],
  };
}
