import type { Metadata } from "next";

// Titel und Beschreibungen fester Seiten. Die Seiten nutzen sie für ihre Metadaten,
// app/llms.txt liest sie mit, damit beide gleich bleiben.

export const FOERDERRECHNER_META = {
  titel: "Förderrechner Sanierung NRW: Zuschuss für Heizung und Dämmung",
  beschreibung:
    "Wie viel Förderung bekommst du für Heizungstausch, Dämmung und Fenster? Unser Rechner schätzt Zuschuss und Steuervorteil in wenigen Fragen, kostenlos und ohne Anmeldung.",
};

export const RATGEBER_META = {
  titel: "Ratgeber für Bauen und Renovieren",
  beschreibung:
    "Ratgeber für Bauen, Renovieren und Handwerk am Niederrhein: Böden, Fliesen, Kosten und Handwerkersuche, geschrieben von der Redaktion Baumarkt Niederrhein.",
};

export const UEBER_UNS_META = {
  titel: "Über uns",
  beschreibung:
    "Wer hinter Baumarkt Niederrhein steht: die Redaktion aus Krefeld, verantwortet von Josef Kalenberg. So entstehen unsere Texte zu Förderung, Altbau und energetischer Sanierung.",
};

export const BAUMAERKTE_META = {
  titel: "Baumärkte am Niederrhein: alle Städte im Überblick | Baumarkt Niederrhein",
  beschreibung:
    "Baumärkte und Fachmärkte am Niederrhein nach Stadt: Adressen, Öffnungszeiten und Services, geprüft auf den Websites der Märkte. Mit Stand-Datum je Stadt.",
};

/**
 * Metadaten einer festen Seite: Titel, Beschreibung, Canonical und passende Open-Graph-
 * und Twitter-Angaben. Ohne eigenes openGraph erbt eine Seite og:url "/" und den Titel der
 * Startseite aus dem Layout.
 */
export function seitenMetadata({
  titel,
  beschreibung,
  url,
}: {
  titel: string;
  beschreibung: string;
  url: string;
}): Metadata {
  const vollerTitel = `${titel} | Baumarkt Niederrhein`;
  return {
    title: titel,
    description: beschreibung,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "de_DE",
      url,
      siteName: "Baumarkt Niederrhein",
      title: vollerTitel,
      description: beschreibung,
    },
    twitter: { card: "summary_large_image", title: vollerTitel, description: beschreibung },
  };
}
