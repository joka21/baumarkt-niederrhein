// Ein Schalter für die Sichtbarkeit des Förderrechners.
//
// false (bis zur Freigabe):
//   - /foerderrechner setzt noindex
//   - /foerderrechner steht nicht in der Sitemap
//   - kein Link im Hauptmenü (Kopf- und Fußzeile) und in den Altbau-Texten
//
// Zum Veröffentlichen nur hier auf true stellen.
export const FOERDERRECHNER_OEFFENTLICH = true;

export const FOERDERRECHNER_URL = "/foerderrechner";

/** Übersicht aller Förderwege (Inhalt: content/foerderung/uebersicht.md). */
export const FOERDERUNG_URL = "/foerderung";

// Freigabe der Übersicht. false: noindex, nicht in Sitemap, llms.txt, Menü und Startseite.
// Hier steht der Schalter, weil auch das Menü (Client-Komponente) ihn braucht. Das Frontmatter
// `freigegeben` in uebersicht.md muss dazu passen, sonst bricht der Build ab.
export const FOERDERUNG_FREIGEGEBEN = false;

// Vermittlung: Knopf "Betrieb aus deiner Stadt anfragen" unter dem Ergebnis des Rechners.
//
// Ausgeschaltet, bis es geprüfte Partnerbetriebe gibt. Zum Einschalten beide Werte setzen:
//   VERMITTLUNG_AKTIV = true und VERMITTLUNG_URL = Adresse des Anfrageformulars.
// Fehlt eins von beiden, erscheint kein Knopf (siehe vermittlungsLink).
export const VERMITTLUNG_AKTIV = false;
export const VERMITTLUNG_URL: string | null = null;

/** Ziel des Vermittlungs-Knopfs oder null, solange die Vermittlung aus ist. */
export function vermittlungsLink(
  aktiv: boolean = VERMITTLUNG_AKTIV,
  url: string | null = VERMITTLUNG_URL
): string | null {
  return aktiv && url ? url : null;
}
