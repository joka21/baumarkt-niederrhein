// Alle Förderzahlen des Förderrechners – nur hier, nirgends sonst im Code oder in Texten.
// Jeder Wert trägt seinen Gültigkeitszeitraum (ISO-Datum, beide Grenzen einschließlich).
// Fehlt "von", gilt der Wert laufend; fehlt "bis", gilt er ohne Ablaufdatum.
// Gibt es für ein Datum keinen Wert, zeigt der Rechner einen Warnhinweis statt eines Betrags.
// Quelle der Werte: Bauauftrag docs/BAUAUFTRAG-foerderrechner.md, Abschnitt 8.
// Am 09.12.2026 gegen die offiziellen Quellen geprüft (Liste QUELLEN unten, sichtbar im Rechner):
// Richtlinie BEG EM (Nr. 3a, 8.3.1, 8.4.1 bis 8.4.7, 8.6), KfW-Seite 458 und Infografik,
// BAFA-Seiten Gebäudehülle, Fachplanung und Energieberatung, § 35c EStG und § 52 Abs. 35a EStG,
// NRW.BANK-Produktseiten. Ergebnis und Abweichungen: lib/staedte/TODO-foerderung.md.

export type Zeitwert<T> = { wert: T; von?: string; bis?: string };

/** Wert, der am Datum (ISO "JJJJ-MM-TT") gilt, sonst undefined. */
export function wertAm<T>(werte: readonly Zeitwert<T>[], datum: string): T | undefined {
  return werte.find((w) => (!w.von || w.von <= datum) && (!w.bis || datum <= w.bis))?.wert;
}

/** Stand der Förderregeln, erscheint im Pflichthinweis. */
export const STAND_DER_REGELN = "2026-12-09";

/** Offizielle Quellen der Förderwerte, sichtbar unter dem Rechner. */
export const QUELLEN: { titel: string; url: string }[] = [
  {
    titel: "KfW: Heizungsförderung für Privatpersonen (458)",
    url: "https://www.kfw.de/inlandsfoerderung/Privatpersonen/Bestehende-Immobilie/F%C3%B6rderprodukte/Heizungsf%C3%B6rderung-f%C3%BCr-Privatpersonen-Wohngeb%C3%A4ude-(458)/",
  },
  {
    titel: "BMWE: Richtlinie BEG Einzelmaßnahmen vom 17. August 2026, BAnz AT 27.08.2026 B1 (PDF)",
    url: "https://www.bundesanzeiger.de/pub/publication/jLXvW09kHTQoDINAdoC/content/jLXvW09kHTQoDINAdoC/BAnz%20AT%2027.08.2026%20B1.pdf?inline",
  },
  {
    titel: "BAFA: Einzelmaßnahmen an der Gebäudehülle",
    url: "https://www.bafa.de/DE/Energie/Effiziente_Gebaeude/Sanierung_Wohngebaeude/Gebaeudehuelle/gebaeudehuelle_node.html",
  },
  {
    titel: "BAFA: Energieberatung für Wohngebäude",
    url: "https://www.bafa.de/DE/Energie/Energieberatung/Energieberatung_Wohngebaeude/energieberatung_wohngebaeude_node.html",
  },
  {
    titel: "BMWE: Konsultationsentwurf Wertschöpfungsanforderungen für Wärmepumpen, November 2026 (PDF)",
    url: "https://www.energiewechsel.de/KAENEF/Redaktion/DE/Downloads/konsultation-beg-wertschoepfungsanforderung.pdf?__blob=publicationFile&v=3",
  },
  {
    titel: "§ 35c EStG (gesetze-im-internet.de)",
    url: "https://www.gesetze-im-internet.de/estg/__35c.html",
  },
  {
    titel: "NRW.BANK: Eigentumsförderung – Modernisierung",
    url: "https://www.nrwbank.de/de/foerderung/foerderprodukte/15342/eigentumsfoerderung---modernisierung.html",
  },
  {
    titel: "NRW.BANK.Gebäudesanierung",
    url: "https://www.nrwbank.de/de/foerderung/foerderprodukte/15603/nrwbank-gebaeudesanierung.html",
  },
];

// ---------------------------------------------------------------------------
// Heizung (KfW 458)

export type EinkommensStufe = {
  id: "bis30" | "bis40" | "bis50" | "bis60" | "ueber60";
  /** Beschriftung der Antwort in Frage E6 */
  label: string;
  /** Einkommensbonus in Prozentpunkten ohne Kind unter 18 */
  ohneKind: number;
  /** Einkommensbonus in Prozentpunkten mit Kind unter 18 */
  mitKind: number;
};

export const HEIZUNG = {
  /** Kostenobergrenze erste Wohneinheit in Euro */
  kostenobergrenze: [
    { wert: 28_000, von: "2026-07-21", bis: "2027-01-31" },
    { wert: 27_250, von: "2027-02-01", bis: "2027-07-31" },
    // Angekündigt laut KfW, Stand 01.12.2026. Quelle: KfW-Infografik Juli 2026,
    // https://www.kfw.de/PDF/Download-Center/Förderprogramme-(Inlandsförderung)/PDF-Dokumente/Infografik_Heizungsförderung_Anpassungen_Juli_2026.pdf
    // Nach dem 31.12.2030 ist kein Wert hinterlegt: Die Heizung wird dann nicht berechnet.
    { wert: 26_500, von: "2027-08-01", bis: "2028-01-31" },
    { wert: 25_750, von: "2028-02-01", bis: "2028-07-31" },
    { wert: 25_000, von: "2028-08-01", bis: "2029-01-31" },
    { wert: 24_250, von: "2029-02-01", bis: "2029-07-31" },
    { wert: 23_500, von: "2029-08-01", bis: "2030-01-31" },
    { wert: 22_750, von: "2030-02-01", bis: "2030-07-31" },
    { wert: 22_000, von: "2030-08-01", bis: "2030-12-31" },
  ],
  /** Grundförderung in Prozentpunkten */
  grundfoerderung: [{ wert: 30, von: "2026-07-21" }],
  /** Klimageschwindigkeitsbonus in Prozentpunkten */
  klimabonus: [
    { wert: 16, von: "2026-07-21", bis: "2027-01-31" },
    { wert: 12, von: "2027-02-01", bis: "2027-07-31" },
    // Angekündigt laut KfW, Stand 01.12.2026. Quellen: KfW-Pressemitteilung vom 08.07.2026,
    // https://www.kfw.de/%C3%9Cber-die-KfW/Newsroom/Aktuelles/Pressemitteilungen-Details_900928.html
    // und Verbraucherzentrale NRW. Ab 01.08.2028 entfällt der Bonus (0, ohne Enddatum).
    { wert: 8, von: "2027-08-01", bis: "2028-01-31" },
    { wert: 4, von: "2028-02-01", bis: "2028-07-31" },
    { wert: 0, von: "2028-08-01" },
  ],
  /** Klimabonus bei Gas- und Biomasseheizung (keine Etagenheizung): Inbetriebnahme
   *  mindestens so viele Jahre zurück (Frage E5) */
  klimabonusMindestalterJahre: [{ wert: 20, von: "2026-07-21" }],
  /** Familienzuschlag: Kind jünger als so viele Jahre, mit Kindergeld (Frage E7) */
  familienzuschlagKindUnterJahren: [{ wert: 18, von: "2026-07-21" }],
  /** Einkommensbonus nach zu versteuerndem Haushaltseinkommen */
  einkommensbonus: [
    {
      von: "2026-07-21",
      wert: [
        { id: "bis30", label: "bis 30.000 €", ohneKind: 40, mitKind: 40 },
        { id: "bis40", label: "30.001 bis 40.000 €", ohneKind: 30, mitKind: 40 },
        { id: "bis50", label: "40.001 bis 50.000 €", ohneKind: 10, mitKind: 30 },
        { id: "bis60", label: "50.001 bis 60.000 €", ohneKind: 0, mitKind: 10 },
        { id: "ueber60", label: "über 60.000 €", ohneKind: 0, mitKind: 0 },
      ] as EinkommensStufe[],
    },
  ],
  /** Deckel der Summe der Sätze; bei Einkommensbonus in Höhe von "abEinkommensbonus" gilt "hoch" */
  // Quellen: KfW, https://www.kfw.de/inlandsfoerderung/Bundesförderung-für-effiziente-Gebäude/Anpassungen-2026/
  // („Obergrenze von maximal 70 %“), und KfW-Infografik Juli 2026 (siehe kostenobergrenze):
  // „80 % Zuschuss maximale Förderung“ bis 30.000 € Einkommen.
  deckel: [{ wert: { regel: 70, hoch: 80, abEinkommensbonus: 40 }, von: "2026-07-21" }],
} satisfies Record<string, Zeitwert<unknown>[]>;

// ---------------------------------------------------------------------------
// Gebäudehülle (BAFA)

export const HUELLE = {
  /** Fördersatz in Prozent */
  foerdersatz: [{ wert: 15 }],
  /** Kostenobergrenze in Euro ohne Sanierungsfahrplan */
  grenzeOhneIsfp: [{ wert: 30_000 }],
  /** Kostenobergrenze in Euro mit Sanierungsfahrplan */
  grenzeMitIsfp: [{ wert: 60_000 }],
  /** iSFP-Bonus in Prozent auf den Anteil der Kosten über "grenzeOhneIsfp" */
  isfpBonus: [{ wert: 5, von: "2026-07-21" }],
} satisfies Record<string, Zeitwert<unknown>[]>;

// ---------------------------------------------------------------------------
// Gebäude

export const GEBAEUDE = {
  /** Mindestalter in Jahren, ab dem die Bestandsförderung in der Regel greift (Frage E2) */
  mindestalterBestandJahre: [{ wert: 5 }],
} satisfies Record<string, Zeitwert<unknown>[]>;

// ---------------------------------------------------------------------------
// Steuerermäßigung (§ 35c EStG)

export const STEUER = {
  /** Satz in Prozent der Kosten */
  satz: [{ wert: 20 }],
  /** Höchstbetrag der Ermäßigung je Objekt in Euro, für alle Blöcke zusammen */
  hoechstbetrag: [{ wert: 40_000 }],
  /** Verteilung in Prozent der Kosten auf drei Jahre (Summe = Satz) */
  verteilung: [{ wert: [7, 7, 6] }],
  /** Mindestalter des Gebäudes in Jahren (Frage E2: "älter als …") */
  mindestalterJahre: [{ wert: 10 }],
} satisfies Record<string, Zeitwert<unknown>[]>;

// ---------------------------------------------------------------------------
// Hinweise ohne Betrag in der Summe

export const NEBENFOERDERUNG = {
  /** Energieberatung: Prozent des Honorars, höchstens Euro (Ein- und Zweifamilienhaus) */
  energieberatung: [{ wert: { satz: 50, hoechstens: 650 } }],
  /** Fachplanung und Baubegleitung: Prozent von höchstens "kostenHoechstens" Euro */
  baubegleitung: [{ wert: { satz: 50, kostenHoechstens: 5_000 } }],
} satisfies Record<string, Zeitwert<unknown>[]>;

export const NRW_BANK = {
  /** Eigentumsförderung Modernisierung, Förderjahr 2026 (Förderrichtlinie vom 23.03.2026,
   *  NRW.BANK-Produktseite geprüft 09.12.2026). Werte für 2027 sind noch nicht veröffentlicht;
   *  ab 01.01.2027 zeigt der Hinweis deshalb keine Zahlen. Das frühere Einkommensbeispiel
   *  (57.000 € brutto) ist entfernt: auf den offiziellen Seiten nicht belegt. */
  eigentumsfoerderung: [
    {
      von: "2026-01-01",
      bis: "2026-12-31",
      wert: {
        darlehenHoechstens: 220_000,
        zinsAnfangProzent: 0,
        jahreZinsAnfang: 5,
        zinsDanachProzent: 0.5,
        erlassGruppeAProzent: 25,
        erlassMitZuschlaegenProzent: 50,
      },
    },
  ],
  /** NRW.BANK.Gebäudesanierung: Darlehen bis Euro, für Privatpersonen mit selbst genutztem
   *  Wohneigentum (Produktseite, Konditionen vom 09.12.2026) */
  gebaeudesanierung: [{ wert: { darlehenHoechstens: 150_000 } }],
} satisfies Record<string, Zeitwert<unknown>[]>;

/** Chancenprüfer der NRW.BANK (Link in Hinweis H1, keine Förderzahl) */
export const NRW_BANK_CHANCENPRUEFER =
  "https://www.nrwbank.de/de/info-und-service/tools-und-rechner/chancenpruefer/";

export const SOLARPFLICHT = {
  /** NRW: Pflicht bei kompletter Erneuerung der Dachhaut */
  nrw: [{ wert: { abDatum: "2026-01-01", flaecheProzent: 30, pauschalKwp: 3 }, von: "2026-01-01" }],
} satisfies Record<string, Zeitwert<unknown>[]>;

// ---------------------------------------------------------------------------
// Angekündigte Änderungen ohne festes Datum.
// Solange "startdatum" null ist, wird damit NICHT gerechnet; das Ergebnis zeigt nur einen
// Hinweis. Steht ein Datum fest, muss zuerst die Rechnung erweitert werden (der Rechner
// fragt die Art der neuen Heizung bisher nicht ab) – erst danach das Datum eintragen.

export const ANGEKUENDIGT = {
  /** KfW 458: Wertschöpfungsbonus für Wärmepumpen. Richtlinie BEG EM Nr. 8.4.1 c und 8.4.6:
   *  "ab dem ersten Quartal 2027", ohne Tag; KfW (Seite Anpassungen 2026, 09.12.2026): "soll"
   *  im 1. Quartal 2027 eingeführt werden. Kein festes Datum, daher nur Hinweis. */
  waermepumpe: {
    startdatum: null as string | null,
    /** ursprünglich von der KfW angekündigt, für den Hinweistext ("für das …") */
    zeitraum: "erste Quartal 2027",
    /** geplanter Start laut Regelungsentwurf des BMWE (Konsultation November/Dezember 2026,
     *  Nr. 4.1.3.3: "ab dem 01.07.2027"; geprüft 09.12.2026),
     *  https://www.energiewechsel.de/KAENEF/Redaktion/DE/Downloads/konsultation-beg-wertschoepfungsanforderung.pdf
     *  Nur Text für den Hinweis; gerechnet wird erst, wenn startdatum gesetzt ist. */
    geplanterStart: "1. Juli 2027",
    /** Grundförderung neu in Prozentpunkten, für alle */
    grundfoerderung: 15,
    /** Bonus für Geräte aus der EU und gleichgestellten Märkten in Prozentpunkten */
    wertschoepfungsbonus: 15,
  },
  /** BAFA: Bonus für Worst Performing Buildings (WPB), nur Dämmung (Nr. 5.1 a), nicht Fenster.
   *  Richtlinie BEG EM Nr. 8.4.3: "ab dem ersten Quartal 2027" 5 Prozentpunkte, mit iSFP, höchstens
   *  drei Anträge; BAFA: "Ab voraussichtlich Q1 2027". Kein festes Datum, daher nur Hinweis. */
  daemmbonus: {
    startdatum: null as string | null,
    /** erwarteter Zeitraum für den Hinweistext ("ab dem …") */
    zeitraum: "ersten Quartal 2027",
    /** zusätzlicher Fördersatz in Prozent */
    bonus: 5,
  },
};

// ---------------------------------------------------------------------------
// Richtwerte zum Antippen in den Kostenfeldern (Euro, keine Förderzahlen)

export const RICHTWERTE = {
  heizung: [20_000, 30_000, 40_000],
  huelle: [15_000, 35_000, 60_000],
} as const;

/**
 * Parameter, aus denen Beträge berechnet werden, nach Teil der Rechnung.
 * Fehlt am Datum ein Wert der Heizung, wird nur die Heizung nicht berechnet; fehlt einer der
 * Hülle, nur die Hülle. Fehlt ein gemeinsamer Wert, gibt es insgesamt nur den Warnhinweis.
 */
export const RECHENPARAMETER: Record<"gemeinsam" | "heizung" | "huelle", readonly Zeitwert<unknown>[][]> = {
  gemeinsam: [...Object.values(GEBAEUDE), ...Object.values(STEUER)],
  heizung: Object.values(HEIZUNG),
  huelle: Object.values(HUELLE),
};
