// כל תאריך כאן נבדק מול מקור ומוצג עם המקור. כותר בלי מקור לא נכנס.
export const GAMES_CHECKED_AT = "26 בנובמבר 2026";

export type Platform = "pc" | "ps5" | "xbox" | "switch2";
export const PLATFORM_LABEL: Record<Platform, string> = {
  pc: "PC", ps5: "PS5", xbox: "Xbox", switch2: "Switch 2",
};

export type Game = {
  id: string; name: string; accent: string;
  platforms: Platform[];
  dateText: string; sortDate: string;
  note: string;
  sourceUrl: string; sourceName: string;
};

export const OUT_NOW: Game[] = [
  {
    id: "gta-6", name: "Grand Theft Auto VI", accent: "#FF5CE1",
    platforms: ["ps5", "xbox"], dateText: "19 בנובמבר 2026", sortDate: "2026-11-19",
    note: "יצא לפני שבוע, אחרי שני דחיות.",
    sourceUrl: "https://www.rockstargames.com/newswire/article/ak3ak31a49a221/grand-theft-auto-vi-is-now-set-to-launch-november-19-2026",
    sourceName: "Rockstar Newswire",
  },
  {
    id: "wolverine", name: "Marvel's Wolverine", accent: "#FFD233",
    platforms: ["ps5"], dateText: "15 בספטמבר 2026", sortDate: "2026-09-15",
    note: "בלעדי ל-PS5. אין הודעה על גרסת PC.",
    sourceUrl: "https://www.gamesradar.com/uk/marvels-wolverine-guide", sourceName: "GamesRadar",
  },
  {
    id: "mw4", name: "Call of Duty: Modern Warfare 4", accent: "#FF8A1F",
    platforms: ["pc", "ps5", "xbox", "switch2"], dateText: "23 באוקטובר 2026", sortDate: "2026-10-23",
    note: "הראשון בסדרה שיוצא גם ל-Switch 2.",
    sourceUrl: "https://www.videogameschronicle.com/guide/new-game-release-dates/", sourceName: "VGC",
  },
  {
    id: "gears-eday", name: "Gears of War: E-Day", accent: "#46DCA0",
    platforms: ["pc", "xbox"], dateText: "6 באוקטובר 2026", sortDate: "2026-10-06",
    note: "פריקוול לסדרה, על Xbox ועל PC.",
    sourceUrl: "https://www.videogameschronicle.com/guide/new-game-release-dates/", sourceName: "VGC",
  },
  {
    id: "phantom-blade-zero", name: "Phantom Blade Zero", accent: "#FF3D7A",
    platforms: ["pc", "ps5"], dateText: "29 באוקטובר 2026", sortDate: "2026-10-29",
    note: "אקשן סיני במהירות גבוהה.",
    sourceUrl: "https://www.videogameschronicle.com/guide/new-game-release-dates/", sourceName: "VGC",
  },
  {
    id: "oot-remake", name: "The Legend of Zelda: Ocarina of Time", accent: "#5B8CFF",
    platforms: ["switch2"], dateText: "5 בנובמבר 2026", sortDate: "2026-11-05",
    note: "הרימייק של 2026. הקלאסיקה חזרה.",
    sourceUrl: "https://www.videogameschronicle.com/guide/new-game-release-dates/", sourceName: "VGC",
  },
];

export const COMING: Game[] = [
  {
    id: "dow4", name: "Warhammer 40,000: Dawn of War IV", accent: "#B07CFF",
    platforms: ["pc"], dateText: "3 בדצמבר 2026", sortDate: "2026-12-03",
    note: "אסטרטגיה, ל-PC בלבד.",
    sourceUrl: "https://www.videogameschronicle.com/guide/new-game-release-dates/", sourceName: "VGC",
  },
  {
    id: "aot3", name: "Attack on Titan 3", accent: "#4FE3DA",
    platforms: ["pc", "ps5", "xbox", "switch2"], dateText: "10 בדצמבר 2026", sortDate: "2026-12-10",
    note: "על כל הפלטפורמות באותו יום.",
    sourceUrl: "https://www.videogameschronicle.com/guide/new-game-release-dates/", sourceName: "VGC",
  },
  {
    id: "poe2", name: "Path of Exile 2", accent: "#FFA022",
    platforms: ["pc", "ps5", "xbox"], dateText: "11 בדצמבר 2026", sortDate: "2026-12-11",
    note: "יציאה מגרסת הגישה המוקדמת.",
    sourceUrl: "https://www.videogameschronicle.com/guide/new-game-release-dates/", sourceName: "VGC",
  },
];

// קיר הקלאסיקות: שמות בלבד. אין כאן תאריך, מחיר או דירוג, ולכן אין מה לאמת.
export const CLASSICS = [
  "Space Invaders", "Pac-Man", "Donkey Kong", "Super Mario Bros.", "Tetris",
  "Street Fighter II", "Sonic the Hedgehog", "Doom", "Mortal Kombat", "Chrono Trigger",
  "Final Fantasy VII", "Metal Gear Solid", "Half-Life", "StarCraft", "Ocarina of Time",
  "Pokémon אדום וכחול", "Resident Evil", "Tekken 3", "GoldenEye 007", "Diablo II",
  "Counter-Strike", "Grand Theft Auto: San Andreas", "Halo: Combat Evolved", "World of Warcraft",
  "Shadow of the Colossus", "Portal", "Minecraft", "Dark Souls", "The Last of Us", "Undertale",
];
