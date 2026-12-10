import type { ArmorVariant, RankCode } from "../types";

export interface MetaSetPiece {
  slot: 0 | 1 | 2 | 3 | 4;
  slotLabel: "Testa" | "Busto" | "Braccia" | "Vita" | "Gambe";
  armorId: number;
  armorName: string;
  monsterIconSlug: string;
  rank: RankCode;
  variantBadge: ArmorVariant;
  highlightSkill: string;
}

export interface MetaSetBuild {
  id: string;
  title: string;
  buildType: "Set Misto" | "Set Misto Elementale" | "Set Misto Difensivo";
  weaponName: string;
  weaponTag: string;
  summary: string;
  activatedBonuses: string[];
  pieces: MetaSetPiece[];
}

export const WILDS_META_SETS: MetaSetBuild[] = [
  {
    id: "meta-ls-frenzy-fulgur",
    title: "Frenesia & Vigore Critico",
    buildType: "Set Misto",
    weaponName: "Spada Lunga",
    weaponTag: "Affinità & Fendente Rosso",
    summary:
      "L'abbinamento endgame più solido per mantenere Massima potenza attiva durante gli affondi grazie alla seconda barra vigore di Tonante G. e al bonus affinità di Gore Magala.",
    activatedBonuses: [
      "Sopruso del Gore Magala (2 pz)",
      "Tempra di Anjanath tonante (2 pz)",
      "Massima potenza · Istigatore · Antivirus",
    ],
    pieces: [
      {
        slot: 0,
        slotLabel: "Testa",
        armorId: 32,
        armorName: "Tonante G.",
        monsterIconSlug: "Guardian_Fulgur_Anjanath",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Istigatore +2",
      },
      {
        slot: 1,
        slotLabel: "Busto",
        armorId: 52,
        armorName: "Arkveld",
        monsterIconSlug: "Arkveld",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Punto debole +1",
      },
      {
        slot: 2,
        slotLabel: "Braccia",
        armorId: 32,
        armorName: "Tonante G.",
        monsterIconSlug: "Guardian_Fulgur_Anjanath",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Massima potenza +1",
      },
      {
        slot: 3,
        slotLabel: "Vita",
        armorId: 51,
        armorName: "Gore Magala",
        monsterIconSlug: "Gore_Magala",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Atleta +2",
      },
      {
        slot: 4,
        slotLabel: "Gambe",
        armorId: 51,
        armorName: "Gore Magala",
        monsterIconSlug: "Gore_Magala",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Antivirus +1 · Antisussulto +1",
      },
    ],
  },
  {
    id: "meta-gs-arkveld-zoh",
    title: "Spettro Bianco & Rigenera",
    buildType: "Set Misto",
    weaponName: "Spadone",
    weaponTag: "Fendente Caricato & Offset",
    summary:
      "Unisce la doppia rigenerazione di Fame dell'Arkveld e Battito Zoh Shia per scambiare colpi in Carica Vera senza mai interrompere la pressione offensiva.",
    activatedBonuses: [
      "Fame dell'Arkveld (2 pz)",
      "Battito Zoh Shia (2 pz)",
      "Punto debole · Istigatore",
    ],
    pieces: [
      {
        slot: 0,
        slotLabel: "Testa",
        armorId: 53,
        armorName: "Numinoso",
        monsterIconSlug: "Zoh_Shia",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Istigatore +1 · Guarigione +1",
      },
      {
        slot: 1,
        slotLabel: "Busto",
        armorId: 52,
        armorName: "Arkveld",
        monsterIconSlug: "Arkveld",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Punto debole +1",
      },
      {
        slot: 2,
        slotLabel: "Braccia",
        armorId: 31,
        armorName: "Arkveld G.",
        monsterIconSlug: "Guardian_Arkveld",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Punto debole +2",
      },
      {
        slot: 3,
        slotLabel: "Vita",
        armorId: 52,
        armorName: "Arkveld",
        monsterIconSlug: "Arkveld",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Punto debole +2 · Guarigione +1",
      },
      {
        slot: 4,
        slotLabel: "Gambe",
        armorId: 53,
        armorName: "Numinoso",
        monsterIconSlug: "Zoh_Shia",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Contrattacco +1 · Guarigione +1",
      },
    ],
  },
  {
    id: "meta-db-ebony-burst",
    title: "Catena Continua & Schivata",
    buildType: "Set Misto Elementale",
    weaponName: "Doppie Lame",
    weaponTag: "Danza Demoniaca Elementale",
    summary:
      "Massimizza Catena e l'estensione Forza Odogaron ebano per raffiche elementali incessanti, completata dalla mobilità di Rey Dau, Gore Magala e Mizutsune.",
    activatedBonuses: [
      "Forza Odogaron ebano (2 pz)",
      "Catena Lv 5 · Massima potenza",
      "Atleta · Super resistenza",
    ],
    pieces: [
      {
        slot: 0,
        slotLabel: "Testa",
        armorId: 30,
        armorName: "Ebano G.",
        monsterIconSlug: "Guardian_Ebony_Odogaron",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Catena +2",
      },
      {
        slot: 1,
        slotLabel: "Busto",
        armorId: 22,
        armorName: "Rey Dau",
        monsterIconSlug: "Rey_Dau",
        rank: "H",
        variantBadge: "α",
        highlightSkill: "Massima potenza +2 · Super resistenza +1",
      },
      {
        slot: 2,
        slotLabel: "Braccia",
        armorId: 30,
        armorName: "Ebano G.",
        monsterIconSlug: "Guardian_Ebony_Odogaron",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Catena +1 · Angelo custode +1",
      },
      {
        slot: 3,
        slotLabel: "Vita",
        armorId: 51,
        armorName: "Gore Magala",
        monsterIconSlug: "Gore_Magala",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Atleta +2",
      },
      {
        slot: 4,
        slotLabel: "Gambe",
        armorId: 54,
        armorName: "Mizutsune",
        monsterIconSlug: "Mizutsune",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Catena +2",
      },
    ],
  },
  {
    id: "meta-cb-gog-artillery",
    title: "Fiale & Ascia Selvaggia",
    buildType: "Set Misto Elementale",
    weaponName: "Lama Caricata",
    weaponTag: "Scarica Fiale & Savage Axe",
    summary:
      "Combinazione ad alto rendimento per fiale elementali e d'impatto: Apocalisse Gogma di Gogmazios spinge Massima potenza e Flusso di adrenalina insieme a Istigatore e Forza latente.",
    activatedBonuses: [
      "Apocalisse Gogma (2 pz)",
      "Massima potenza · Istigatore",
      "Punto debole · Forza latente",
    ],
    pieces: [
      {
        slot: 0,
        slotLabel: "Testa",
        armorId: 49,
        armorName: "Dahaad",
        monsterIconSlug: "Jin_Dahaad",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Istigatore +1",
      },
      {
        slot: 1,
        slotLabel: "Busto",
        armorId: 57,
        armorName: "Gogmazios",
        monsterIconSlug: "Gogmazios",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Flusso di adrenalina +2 · Pasto veloce +2",
      },
      {
        slot: 2,
        slotLabel: "Braccia",
        armorId: 57,
        armorName: "Gogmazios",
        monsterIconSlug: "Gogmazios",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Massima potenza +2 · Istigatore +1",
      },
      {
        slot: 3,
        slotLabel: "Vita",
        armorId: 55,
        armorName: "Lagiacrus",
        monsterIconSlug: "Lagiacrus",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Punto debole +1 · Massima potenza +1",
      },
      {
        slot: 4,
        slotLabel: "Gambe",
        armorId: 58,
        armorName: "Armatura malevola",
        monsterIconSlug: "Omega_Planetes",
        rank: "H",
        variantBadge: "α",
        highlightSkill: "Forza latente +2 · Risentimento +1",
      },
    ],
  },
  {
    id: "meta-bow-rey-seregios",
    title: "Voltaggio & Passo Fulmineo",
    buildType: "Set Misto",
    weaponName: "Arco",
    weaponTag: "Vigore Continuo & Schivata",
    summary:
      "Pensato per mantenere Forza latente attiva più a lungo con Rey Dau γ e la sinergia schivata/stamina di Seregios e Gore Magala.",
    activatedBonuses: [
      "Voltaggio Rey Dau (2 pz)",
      "Tenacia del Seregios (2 pz)",
      "Forza latente · Flusso di adrenalina · Schivata",
    ],
    pieces: [
      {
        slot: 0,
        slotLabel: "Testa",
        armorId: 64,
        armorName: "Rey Dau γ",
        monsterIconSlug: "Rey_Dau",
        rank: "H",
        variantBadge: "γ",
        highlightSkill: "Punto debole +1 · Massima potenza +1 · Super resistenza +1",
      },
      {
        slot: 1,
        slotLabel: "Busto",
        armorId: 51,
        armorName: "Gore Magala",
        monsterIconSlug: "Gore_Magala",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Schivata +2",
      },
      {
        slot: 2,
        slotLabel: "Braccia",
        armorId: 64,
        armorName: "Rey Dau γ",
        monsterIconSlug: "Rey_Dau",
        rank: "H",
        variantBadge: "γ",
        highlightSkill: "Schivata estesa +2",
      },
      {
        slot: 3,
        slotLabel: "Vita",
        armorId: 56,
        armorName: "Seregios",
        monsterIconSlug: "Seregios",
        rank: "H",
        variantBadge: "β",
        highlightSkill: "Schivata +1 · Istigatore +1",
      },
      {
        slot: 4,
        slotLabel: "Gambe",
        armorId: 56,
        armorName: "Seregios",
        monsterIconSlug: "Seregios",
        rank: "H",
        variantBadge: "α",
        highlightSkill: "Flusso di adrenalina +2 · Istigatore +1 · Resistenza sanguinamento +1",
      },
    ],
  },
];
