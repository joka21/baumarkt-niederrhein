// Datenmodell der Stadtseiten (/baumarkt-<stadt>). Jede Stadt ist eine Datei in
// lib/staedte/ und wird in lib/staedte/index.ts eingetragen.
//
// Grundregel: Nichts erfinden. Jeder Eintrag mit Fakten (Markt, Förderprogramm,
// Beratungsstelle) hat ein Feld "geprueft". Nur Einträge mit geprueft: true
// erscheinen auf der Seite, im JSON-LD und in den FAQ-Antworten.

export type Wochentag = "Mo" | "Di" | "Mi" | "Do" | "Fr" | "Sa" | "So";

/** Ein Zeitfenster, z. B. Mo–Fr 08:00–20:00. Uhrzeiten als "HH:MM". */
export type Oeffnungszeit = {
  tage: Wochentag[];
  von: string;
  bis: string;
};

export type Baumarkt = {
  /** Erst auf true setzen, wenn alle Angaben aus einer verlässlichen Quelle geprüft sind. */
  geprueft: boolean;
  name: string;
  strasse: string;
  plz: string;
  /** Ort laut Anschrift, meist der Stadtname. */
  ort: string;
  /** Stadtteil für "Baumärkte nach Stadtteil", z. B. "Rheydt". */
  stadtteil: string;
  oeffnungszeiten: Oeffnungszeit[];
  /** Sortiment-Schwerpunkt in einem kurzen Satz. */
  sortiment: string;
  /** Vollständige Adresse der Website des Marktes (https://…). */
  website: string;
  telefon?: string;
  /** Woher die Angaben stammen und wann geprüft (nur intern, wird nicht angezeigt). */
  quelle?: string;
};

/** Kategorien der Fachmärkte, zugleich Überschriften auf der Stadtseite. */
export type FachmarktKategorie =
  | "Baustoffe"
  | "Fliesen"
  | "Bad"
  | "Boden & Renovierung"
  | "Holz"
  | "Farben";

/**
 * Fachmarkt im Stadtgebiet (Fliesen, Bad, Baustoffe …). Eigener Abschnitt auf der Seite,
 * nicht in der Baumarkt-Liste, der FAQ „Welche Baumärkte …“ oder dem JSON-LD.
 */
export type Fachmarkt = Baumarkt & {
  kategorie: FachmarktKategorie;
  /** Zusatz wie „Samstag nach Vereinbarung“, erscheint unter den Öffnungszeiten. */
  hinweis?: string;
};

/**
 * Baumarkt einer Kette, die im Stadtgebiet keinen Markt hat. Die Nachbarstadt steht in
 * "ort". Keine Entfernungen angeben. Sortiment optional, weil die Seite das Umland nur
 * kurz zeigt.
 */
export type UmlandMarkt = Omit<Baumarkt, "stadtteil" | "sortiment"> & {
  sortiment?: string;
};

export type Foerderprogramm = {
  geprueft: boolean;
  titel: string;
  /** Wer fördert, z. B. "Stadt Mönchengladbach". */
  traeger: string;
  /** Ein bis zwei Sätze, nur Angaben aus der offiziellen Quelle. */
  beschreibung: string;
  /** Offizielle Seite des Programms. */
  url: string;
  quelle?: string;
};

export type Energieberatung = {
  geprueft: boolean;
  name: string;
  beschreibung: string;
  url: string;
  /** Anschrift in einer Zeile, optional. */
  adresse?: string;
  quelle?: string;
};

export type Stadtseite = {
  /** Kurzname für Anker und Bezüge, z. B. "moenchengladbach". */
  slug: string;
  /** Pfadsegment der Seite ohne Schrägstrich, z. B. "baumarkt-moenchengladbach". */
  pfad: string;
  /** Stadtname wie im Text, z. B. "Mönchengladbach". */
  name: string;
  /**
   * Einziger Schalter für eine Stadt.
   * false: Seite ist erreichbar, aber noindex und fehlt in Sitemap, llms.txt, Menü und Startseite.
   * true: Seite wird indexiert und erscheint automatisch in Sitemap, llms.txt, im Menü
   * "Baumärkte" und auf der Startseite.
   */
  freigegeben: boolean;
  /** ISO-Datum der letzten inhaltlichen Änderung, z. B. "2026-11-30". */
  stand: string;
  seoTitel: string;
  seoBeschreibung: string;
  h1: string;
  /** Einleitung, ein Eintrag je Absatz. */
  einleitung: string[];
  bild: string;
  bildAlt: string;
  maerkte: Baumarkt[];
  /** Fachmärkte im Stadtgebiet, eigener Abschnitt nach „Baumärkte nach Stadtteil“. */
  fachmaerkte: Fachmarkt[];
  /** Baumärkte in Nachbarstädten, eigener kurzer Abschnitt. */
  umland: UmlandMarkt[];
  foerderprogramme: Foerderprogramm[];
  energieberatung: Energieberatung[];
};
