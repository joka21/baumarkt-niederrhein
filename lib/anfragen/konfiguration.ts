// Schalter und feste Werte für das Anfrageformular der Gewerk-Seiten.
//
// ANFRAGEN_AKTIV
//   false (bis zur Freigabe nach der Datenschutzprüfung):
//     - Formular sichtbar, aber gesperrt (kein Absenden möglich)
//     - die Server-Action nimmt nichts an, schreibt nichts in die Datenbank, schickt keine Mail
//     - Gewerk-Seiten bleiben noindex (gilt als offener Punkt, siehe lib/gewerke)
//   true: Formular nimmt Anfragen an.
//
// Vor dem Umstellen auf true:
//   1. Tabelle anfragen angelegt (db/mysql/006_anfragen.sql), vorher Backup der Live-Datenbank
//   2. SMTP-Variablen in der Server-.env (Namen in .env.example)
//   3. Datenschutzerklärung ergänzt, Einwilligungstext rechtlich geprüft
export const ANFRAGEN_AKTIV = false;

/** Status einer Anfrage, wie in der Spalte anfragen.status. */
export const ANFRAGE_STATUS = ["neu", "weitergeleitet", "auftrag", "kein_auftrag"] as const;
export type AnfrageStatus = (typeof ANFRAGE_STATUS)[number];

/** Ergebnisseiten nach dem Absenden: /<pfad>/danke bzw. /<pfad>/fehler (noindex). */
export const ERGEBNISSE = ["danke", "fehler"] as const;
export type Ergebnis = (typeof ERGEBNISSE)[number];
