import type {
  Baumarkt,
  Fachmarkt,
  FachmarktKategorie,
  Stadtseite,
  Wochentag,
} from "@/lib/staedte/typen";
import { krefeld } from "@/lib/staedte/krefeld";
import { moenchengladbach } from "@/lib/staedte/moenchengladbach";

// Städte mit Baumarkt-Übersicht. Eine Stadt erscheint erst auf der Seite,
// wenn ihre Stadtseite /baumaerkte/[slug] live ist.

export type Stadt = {
  slug: string;
  name: string;
  live: boolean;
};

export const STAEDTE: Stadt[] = [
  { slug: "moenchengladbach", name: "Mönchengladbach", live: false },
  { slug: "krefeld", name: "Krefeld", live: false },
  { slug: "neuss", name: "Neuss", live: false },
  { slug: "wesel", name: "Wesel", live: false },
  { slug: "moers", name: "Moers", live: false },
  { slug: "kleve", name: "Kleve", live: false },
  { slug: "viersen", name: "Viersen", live: false },
];

export function getLiveStaedte(): Stadt[] {
  return STAEDTE.filter((s) => s.live);
}

// ---------------------------------------------------------------------------
// Stadtseiten /baumarkt-<stadt> (Vorlage components/StadtSeite.tsx).
// Neue Stadt: Datei nach dem Muster von moenchengladbach.ts anlegen und hier eintragen.
// Die Liste STAEDTE oben (Startseite, Menü) ist davon unabhängig.

export const STADTSEITEN: Stadtseite[] = [moenchengladbach, krefeld];

export function stadtseiteNachPfad(pfad: string): Stadtseite | null {
  return STADTSEITEN.find((s) => s.pfad === pfad) ?? null;
}

/** Freigegebene Stadtseiten für Sitemap und llms.txt. */
export function freigegebeneStadtseiten(): Stadtseite[] {
  return STADTSEITEN.filter((s) => s.freigegeben);
}

export function stadtseitenUrl(seite: Stadtseite): string {
  return `/${seite.pfad}`;
}

/** Nur geprüfte Einträge. Sicherheitsnetz: Einträge mit "TODO" gelten nie als geprüft. */
export function nurGeprueft<T extends { geprueft: boolean }>(eintraege: T[]): T[] {
  return eintraege.filter((e) => e.geprueft && !JSON.stringify(e).includes('"TODO"'));
}

/** Anker für einen Stadtteil, z. B. "Odenkirchen" → "stadtteil-odenkirchen". */
export function stadtteilAnker(stadtteil: string): string {
  const slug = stadtteil
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `stadtteil-${slug}`;
}

/**
 * Märkte nach Stadtteil, Stadtteile alphabetisch. Innerhalb eines Stadtteils bleibt die
 * Reihenfolge der Eingabe erhalten (auf der Stadtseite: erst Baumärkte, dann Fachmärkte).
 */
export function maerkteNachStadtteil<T extends Pick<Baumarkt, "stadtteil">>(
  maerkte: T[]
): [string, T[]][] {
  const gruppen = new Map<string, T[]>();
  for (const markt of maerkte) {
    gruppen.set(markt.stadtteil, [...(gruppen.get(markt.stadtteil) ?? []), markt]);
  }
  return [...gruppen.entries()].sort(([a], [b]) => a.localeCompare(b, "de"));
}

/** Reihenfolge der Kategorien auf der Seite. */
const KATEGORIEN: FachmarktKategorie[] = [
  "Baustoffe",
  "Holz",
  "Fliesen",
  "Bad",
  "Boden & Renovierung",
  "Farben",
];

/** Fachmärkte nach Kategorie, in fester Reihenfolge, nur Kategorien mit Einträgen. */
export function fachmaerkteNachKategorie(
  fachmaerkte: Fachmarkt[]
): [FachmarktKategorie, Fachmarkt[]][] {
  return KATEGORIEN.map((k): [FachmarktKategorie, Fachmarkt[]] => [
    k,
    fachmaerkte.filter((f) => f.kategorie === k),
  ]).filter(([, liste]) => liste.length > 0);
}

const WOCHE: Wochentag[] =["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

export const SCHEMA_TAG: Record<Wochentag, string> = {
  Mo: "Monday",
  Di: "Tuesday",
  Mi: "Wednesday",
  Do: "Thursday",
  Fr: "Friday",
  Sa: "Saturday",
  So: "Sunday",
};

/** "Mo, Di, Mi, Do, Fr" → "Mo–Fr"; Lücken bleiben sichtbar, z. B. "Mo–Mi, Fr". */
export function tageText(tage: Wochentag[]): string {
  const sortiert = [...new Set(tage)].sort((a, b) => WOCHE.indexOf(a) - WOCHE.indexOf(b));
  const bloecke: Wochentag[][] = [];
  for (const tag of sortiert) {
    const letzter = bloecke.at(-1);
    if (letzter && WOCHE.indexOf(tag) === WOCHE.indexOf(letzter.at(-1)!) + 1) letzter.push(tag);
    else bloecke.push([tag]);
  }
  return bloecke
    .map((b) => (b.length > 2 ? `${b[0]}–${b.at(-1)}` : b.join(", ")))
    .join(", ");
}
