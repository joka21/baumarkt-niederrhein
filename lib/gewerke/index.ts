import { ANFRAGEN_AKTIV } from "@/lib/anfragen/konfiguration";
import type { GewerkSeite } from "@/lib/gewerke/typen";
import { dachdeckerKrefeld } from "@/lib/gewerke/dachdecker-krefeld";

// ---------------------------------------------------------------------------
// Gewerk-Seiten /<gewerk>-<stadt> (Vorlage components/GewerkSeite.tsx).
// Neue Kombination (z. B. Dachdecker Mönchengladbach, Fensterbauer Krefeld): Datei nach dem
// Muster von dachdecker-krefeld.ts anlegen und hier eintragen. Die Route teilt sich
// app/[stadtseite] mit den Stadtseiten; Pfade dürfen sich nicht überschneiden.
//
// Bewusst nicht im Menü. Sitemap und llms.txt nehmen nur indexierbare Seiten auf.

export const GEWERKSEITEN: GewerkSeite[] = [dachdeckerKrefeld];

export function gewerkseiteNachPfad(pfad: string): GewerkSeite | null {
  return GEWERKSEITEN.find((s) => s.pfad === pfad) ?? null;
}

export function gewerkseitenUrl(seite: GewerkSeite): string {
  return `/${seite.pfad}`;
}

/** Marker für fehlende Inhalte, sichtbar im Text. */
export const OFFEN_MARKER = "[OFFEN:";

/** Sichtbarer Hinweis über dem Formular, solange ANFRAGEN_AKTIV false ist. */
export const FORMULAR_GESPERRT =
  "[OFFEN: Freischaltung des Anfrageformulars nach der Datenschutzprüfung. Bis dahin ist das Formular gesperrt und es werden keine Daten übertragen.]";

/**
 * Alle "[OFFEN: …]"-Platzhalter der Seite, in Reihenfolge des Vorkommens, ohne Doppelte.
 * Das gesperrte Formular zählt mit.
 */
export function offenePunkte(seite: GewerkSeite): string[] {
  const treffer = JSON.stringify(seite).match(/\[OFFEN:[^\]]*\]/g) ?? [];
  return [...new Set([...treffer, ...(ANFRAGEN_AKTIV ? [] : [FORMULAR_GESPERRT])])];
}

/**
 * Indexierbar = freigegeben und ohne offene Platzhalter. Nur diese Seiten stehen in
 * Sitemap und llms.txt; alle anderen sind erreichbar, aber noindex.
 */
export function istIndexierbar(seite: GewerkSeite): boolean {
  return seite.freigegeben && offenePunkte(seite).length === 0;
}

export function indexierbareGewerkseiten(): GewerkSeite[] {
  return GEWERKSEITEN.filter(istIndexierbar);
}

/** Markdown auf reinen Text für JSON-LD: Links → Linktext, Hervorhebungen weg. */
export function nurText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}
