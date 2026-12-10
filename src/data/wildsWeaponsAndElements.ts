import {
  WEAPON_CLASSES_BASE,
  ELEMENT_TYPES_BASE,
  type WeaponClassInfo,
  type ElementTypeInfo,
} from "./riseIcons";

const WILDS_PLAYSTYLE_NOTES: Record<string, { roleTag?: string; playstyleNotes: string; coreSkills: string[] }> = {
  great_sword: {
    coreSkills: ["Disciplina", "Punto debole", "Occhio critico", "Bonus attacco", "Bonus critico", "Istigatore"],
    playstyleNotes:
      "In Monster Hunter Wilds puoi orientare i fendenti caricati in tempo reale con la Modalità Precisione ed eseguire Fendenti Offset per ribaltare i mostri.",
  },
  long_sword: {
    coreSkills: ["Rinfodero veloce", "Punto debole", "Bonus critico", "Massima potenza", "Istigatore", "Flusso di adrenalina"],
    playstyleNotes:
      "Con la barra spirito al livello Rosso sblocchi combo fluide e l'Elmo-spaccatore seguito dal Fendente di liberazione spirito per aprire e punire le Ferite.",
  },
  sword_and_shield: {
    coreSkills: ["Guardia offensiva", "Punto debole", "Bonus critico", "Istigatore", "Catena", "Flusso di adrenalina"],
    playstyleNotes:
      "Estrema versatilità in Wilds: parate perfette che innescano Scontri di Forza, Colpi Focus chirurgici sulle Ferite e fendenti scorrevoli per riposizionarti.",
  },
  dual_blades: {
    coreSkills: ["Maratoneta", "Atleta", "Catena", "Flusso di adrenalina", "Critico elementale", "Punto debole"],
    playstyleNotes:
      "La Schivata Demoniaca Perfetta potenzia attacchi e movimento; i Colpi Focus eseguono la spettacolare danza lungo la schiena del mostro rompendo più ferite.",
  },
  hammer: {
    coreSkills: ["Disciplina", "Battitore", "Punto debole", "Bonus critico", "Istigatore", "Massima potenza"],
    playstyleNotes:
      "Carica il Colpo Possente Rotante e usa il montante Offset per stordire i predatori delle Terre Proibite e frantumare le ferite sulla testa.",
  },
  hunting_horn: {
    coreSkills: ["Maestro del corno", "Battitore", "Punto debole", "Bonus attacco", "Istigatore", "Pasto veloce"],
    playstyleNotes:
      "Le Bolle d'Eco creano zone di risonanza sul terreno che amplificano melodie, danni elementali e cure mentre esegui i bis musicali.",
  },
  lance: {
    coreSkills: ["Guardia", "Guardia offensiva", "Ermetico", "Istigatore", "Punto debole", "Bonus critico"],
    playstyleNotes:
      "La Parata Perfetta e il Contrattacco Caricato mantengono una pressione incessante; ideale per innescare Scontri di Forza contro Cariche di Doshaguma e Arkveld.",
  },
  gunlance: {
    coreSkills: ["Artiglieria", "Bonus capacità", "Guardia", "Guardia offensiva", "Catena", "Istigatore"],
    playstyleNotes:
      "In Wilds la Lancia-Fucile brilla con i colpi a raffica multipla di Fuoco Wyvern e le combo a doppia esplosione del Paletto Wyvern.",
  },
  switch_axe: {
    coreSkills: ["Trasforma rapido", "Estendi potenza", "Contrattacco", "Punto debole", "Bonus critico", "Istigatore"],
    playstyleNotes:
      "Alterna Fendenti Offset in modalità Ascia e Scarica Elementale Completa in modalità Spada per accumulare energia e squarciare le ferite.",
  },
  charge_blade: {
    coreSkills: ["Bonus capacità", "Artiglieria", "Trasforma rapido", "Guardia offensiva", "Punto debole", "Catena"],
    playstyleNotes:
      "I Colpi Focus sulle Ferite caricano istantaneamente lo Scudo e potenziano l'Ascia Selvaggia (Savage Axe) per fendenti rotanti continui.",
  },
  insect_glaive: {
    coreSkills: ["Estendi potenza", "Atleta", "Catena", "Punto debole", "Bonus critico", "Antisussulto"],
    playstyleNotes:
      "Raccogli i tre estratti con il Kinsetto o tramite i Colpi Focus per scatenare la Spirale Ascendente e il fendente caricato discendente.",
  },
  light_bowgun: {
    coreSkills: ["Primo colpo", "Balistica", "Bonus munizioni speciali", "Catena", "Massima potenza", "Punto debole"],
    playstyleNotes:
      "La modalità Fuoco Rapido utilizza una barra energetica dedicata per scatenare raffiche perforanti o elementali mantenendo alta mobilità.",
  },
  heavy_bowgun: {
    coreSkills: ["Primo colpo", "Guardia", "Balistica", "Massima potenza", "Istigatore", "Punto debole"],
    playstyleNotes:
      "Integra uno scudo con Parata Perfetta automatica o manuale e la modalità Wyvernheart per raffiche ad altissimo DPS.",
  },
  bow: {
    coreSkills: ["Atleta", "Super resistenza", "Colpo tetrade", "Flusso di adrenalina", "Catena", "Punto debole"],
    playstyleNotes:
      "I Rivestimenti infiniti tramite barra inganno, le Frecce Guidate e i Colpi Focus simultanei su più ferite rendono l'Arco letale contro ogni wyvern.",
  },
};

export const WEAPON_CLASSES: WeaponClassInfo[] = WEAPON_CLASSES_BASE.map((w) => {
  const patch = WILDS_PLAYSTYLE_NOTES[w.id];
  const cleanDescription = w.description
    .replace(/Monster Hunter Rise/gi, "Monster Hunter Wilds")
    .replace(/Rise\s*&\s*Sunbreak/gi, "Monster Hunter Wilds");
  if (!patch) return { ...w, description: cleanDescription };
  return {
    ...w,
    description: cleanDescription,
    roleTag: patch.roleTag ?? w.roleTag,
    coreSkills: patch.coreSkills,
    playstyleNotes: patch.playstyleNotes,
  };
});

const WILDS_ELEMENT_MONSTERS: Record<string, { weakMonsters: string[]; keySkills: string[] }> = {
  raw: {
    weakMonsters: ["Efficace contro tutti i mostri senza resistenze specifiche", "Ideale per Spadone, Lancia-Fucile e Martello"],
    keySkills: ["Bonus attacco", "Occhio critico", "Punto debole", "Bonus critico", "Istigatore"],
  },
  fire: {
    weakMonsters: ["Lala Barina", "Congalala", "Nerscylla", "Hirabami", "Jin Dahaad", "Blangonga", "Gypceros"],
    keySkills: ["Attacco fuoco", "Critico elementale", "Catena", "Punto debole"],
  },
  water: {
    weakMonsters: ["Quematrice", "Ajarakan", "Nu Udra", "Gravios", "Ebano Guardiano", "Folgore Guardiano"],
    keySkills: ["Attacco acqua", "Critico elementale", "Catena", "Punto debole"],
  },
  thunder: {
    weakMonsters: ["Balahara", "Uth Duna", "Chatacabra", "Doshaguma", "Rathalos", "Doshaguma Guardiano"],
    keySkills: ["Attacco tuono", "Critico elementale", "Forza latente", "Punto debole"],
  },
  ice: {
    weakMonsters: ["Chatacabra", "Rey Dau", "Ajarakan", "Congalala", "Folgore Guardiano", "Xu Wu"],
    keySkills: ["Attacco ghiaccio", "Critico elementale", "Catena", "Punto debole"],
  },
  dragon: {
    weakMonsters: ["Arkveld", "Arkveld Guardiano", "Zoh Shia", "Rathian", "Rathalos", "Gore Magala", "Gravios"],
    keySkills: ["Attacco drago", "Critico elementale", "Catena", "Punto debole"],
  },
  blast: {
    weakMonsters: ["Gravios", "Nerscylla", "Balahara", "Chatacabra", "Doshaguma", "Ajarakan"],
    keySkills: ["Attacco scoppio", "Spaccamostri", "Bonus attacco", "Punto debole"],
  },
  poison: {
    weakMonsters: ["Uth Duna", "Rey Dau", "Nu Udra", "Doshaguma", "Congalala"],
    keySkills: ["Attacco veleno", "Incursione", "Bonus attacco", "Punto debole"],
  },
  paralysis: {
    weakMonsters: ["Arkveld", "Gore Magala", "Rey Dau", "Doshaguma", "Balahara", "Seregios"],
    keySkills: ["Attacco paralisi", "Incursione", "Istigatore", "Punto debole"],
  },
  sleep: {
    weakMonsters: ["Gravios", "Jin Dahaad", "Uth Duna", "Quematrice", "Doshaguma"],
    keySkills: ["Attacco sonno", "Bombardiere", "Punto debole"],
  },
};

export const ELEMENT_TYPES: ElementTypeInfo[] = ELEMENT_TYPES_BASE.map((el) => {
  const patch = WILDS_ELEMENT_MONSTERS[el.id];
  const baseEl =
    el.id === "raw"
      ? {
          ...el,
          name: "Attacco Fisico",
          description: el.description.replace(/potenza grezza/gi, "potenza fisica"),
        }
      : el;
  if (!patch) return baseEl;
  return {
    ...baseEl,
    weakMonsters: patch.weakMonsters,
    keySkills: patch.keySkills,
  };
});

export const ELEMENT_ICON_MAP: Record<string, string> = Object.fromEntries([
  ...ELEMENT_TYPES_BASE.filter((e) => e.icon).map((e) => [e.name, e.icon as string]),
  ...ELEMENT_TYPES.filter((e) => e.icon).map((e) => [e.name, e.icon as string]),
]);

export function getElementIcon(name: string): string {
  const lower = name.toLowerCase();
  const normalized = lower.includes("fisico") ? "raw" : lower;
  const found = ELEMENT_TYPES.find(
    (e) =>
      e.name.toLowerCase() === lower ||
      e.shortName.toLowerCase() === lower ||
      e.id.toLowerCase() === normalized
  );
  return found?.icon || found?.emoji || "⚔️";
}

export function getWeaponClass(name: string): WeaponClassInfo | undefined {
  const lower = name.toLowerCase();
  return WEAPON_CLASSES.find(
    (w) => w.name.toLowerCase() === lower || w.englishName.toLowerCase() === lower
  );
}
