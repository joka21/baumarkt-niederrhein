// Datenmodell der Gewerk-Seiten (/<gewerk>-<stadt>, z. B. /dachdecker-krefeld).
// Eine Vorlage (components/GewerkSeite.tsx) plus eine Datendatei pro Kombination aus
// Gewerk und Stadt in lib/gewerke/, eingetragen in lib/gewerke/index.ts.
//
// Grundregel wie bei den Stadtseiten: Nichts erfinden. Was fehlt, steht als sichtbarer
// Platzhalter "[OFFEN: …]" im Text. Solange eine Seite noch "[OFFEN:" enthält, bleibt sie
// noindex und fehlt in Sitemap und llms.txt, auch wenn freigegeben auf true steht.
//
// Texte sind Markdown (Absätze, **fett**, Listen, [Links](…)). Interne Links immer aus den
// Konstanten bauen (FOERDERRECHNER_URL, seitenUrl(...), stadtseitenUrl(...)), nicht abtippen.
// Keine Kostenangaben, Preise oder Stundensätze.

/** Ein H2-Abschnitt der Seite. */
export type GewerkAbschnitt = {
  /** Anker ohne #, z. B. "foerderung". */
  id: string;
  titel: string;
  /** Markdown. */
  text: string;
  /** Optional: deutlich abgesetzter Verweis unter dem Text (z. B. auf den Förderrechner). */
  hinweisLink?: { text: string; href: string; beschreibung?: string };
  /** Optional: Quellen des Abschnitts, erscheinen als Liste unter dem Text. */
  quellen?: Quelle[];
  /** Optional: sichtbares Stand-Datum des Abschnitts, z. B. "Dezember 2026". */
  stand?: string;
};

export type Quelle = { titel: string; url: string };

/**
 * Partnerbetrieb (bezahlte Platzierung). Wird immer sichtbar als "Anzeige" gekennzeichnet.
 * Erscheint erst mit geprueft: true (Handwerksrolle geprüft, Vertrag liegt vor).
 */
export type Partnerbetrieb = {
  geprueft: boolean;
  name: string;
  /** Anschrift in einer Zeile. */
  adresse: string;
  website?: string;
  telefon?: string;
  /** Eintrag in der Handwerksrolle, z. B. Kammer und Datum der Prüfung (intern). */
  quelle?: string;
};

export type Frage = {
  frage: string;
  /** Markdown; im FAQPage-Schema wird der reine Text ausgegeben. */
  antwort: string;
};

export type GewerkSeite = {
  /** Pfadsegment ohne Schrägstrich, z. B. "dachdecker-krefeld". */
  pfad: string;
  /** Gewerk wie im Text und in der Brotkrumennavigation, z. B. "Dachdecker". */
  gewerk: string;
  /** Stadtname wie im Text, z. B. "Krefeld". */
  stadt: string;
  /** Pfad der passenden Stadtseite (lib/staedte), z. B. "baumarkt-krefeld"; für Brotkrumen. */
  stadtseitePfad?: string;
  /**
   * Schalter für Sitemap, llms.txt und Indexierung. Greift nur, wenn die Seite keine
   * "[OFFEN: …]"-Platzhalter mehr enthält. Nicht im Menü (bewusst).
   */
  freigegeben: boolean;
  /** ISO-Datum der letzten inhaltlichen Änderung (Sitemap, Metadaten). */
  stand: string;
  /** Sichtbar oben auf der Seite: "Zuletzt geprüft: <zuletztGeprueft>". */
  zuletztGeprueft: string;
  seoTitel: string;
  seoBeschreibung: string;
  h1: string;
  /** Einleitung, Markdown. */
  einleitung: string;
  abschnitte: GewerkAbschnitt[];
  /** Abschnitt "Was kostet …?" – nur allgemeiner Text, keine Zahlen. */
  kosten: { titel: string; text: string };
  anfrage: {
    titel: string;
    /** Markdown über der Partnerliste. */
    text: string;
    partner: Partnerbetrieb[];
    /**
     * Text der Pflicht-Checkbox; nennt den Verantwortlichen laut Impressum. Wird mit jeder
     * Anfrage gespeichert (anfragen.einwilligung_text). Reiner Text, kein Markdown.
     */
    einwilligung: string;
  };
  faq: Frage[];
};
