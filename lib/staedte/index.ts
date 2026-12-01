import type {
  Baumarkt,
  Fachmarkt,
  FachmarktKategorie,
  Stadtseite,
  Wochentag,
} from "@/lib/staedte/typen";
import { krefeld } from "@/lib/staedte/krefeld";
import { moenchengladbach } from "@/lib/staedte/moenchengladbach";

// ---------------------------------------------------------------------------
// Stadtseiten /baumarkt-<stadt> (Vorlage components/StadtSeite.tsx).
// Neue Stadt: Datei nach dem Muster von moenchengladbach.ts anlegen und hier eintragen.
// Geplant: Neuss, Wesel, Moers, Kleve, Viersen.
//
// Einziger Schalter ist "freigegeben" in der Datei der Stadt. Freigegebene Seiten werden
// indexiert und erscheinen in Sitemap, llms.txt, im Menü "Baumärkte" und auf der Startseite.

export const STADTSEITEN: Stadtseite[] = [moenchengladbach, krefeld];

export function stadtseiteNachPfad(pfad: string): Stadtseite | null {
  return STADTSEITEN.find((s) => s.pfad === pfad) ?? null;
}

/** Freigegebene (= live geschaltete) Stadtseiten, in der Reihenfolge von STADTSEITEN. */
export function freigegebeneStadtseiten(): Stadtseite[] {
  return STADTSEITEN.filter((s) => s.freigegeben);
}

export function stadtseitenUrl(seite: Stadtseite): string {
  return `/${seite.pfad}`;
}

/**
 * Kurzinfo aus den geprüften Einträgen, z. B. "3 Baumärkte und 5 Fachmärkte mit Adresse
 * und Öffnungszeiten". null, wenn es noch keine geprüften Märkte gibt.
 */
export function stadtseiteKurzinfo(seite: Stadtseite): string | null {
  const anzahl = (n: number, eins: string, mehr: string) => `${n} ${n === 1 ? eins : mehr}`;
  const teile = [
    nurGeprueft(seite.maerkte).length,
    nurGeprueft(seite.fachmaerkte).length,
  ].flatMap((n, i) =>
    n === 0 ? [] : [i === 0 ? anzahl(n, "Baumarkt", "Baumärkte") : anzahl(n, "Fachmarkt", "Fachmärkte")]
  );
  return teile.length === 0 ? null : `${teile.join(" und ")} mit Adresse und Öffnungszeiten`;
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
