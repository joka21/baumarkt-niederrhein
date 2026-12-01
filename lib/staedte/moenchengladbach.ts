import type { Baumarkt, Energieberatung, Foerderprogramm, Stadtseite } from "@/lib/staedte/typen";

// Stadtseite Mönchengladbach: /baumarkt-moenchengladbach
//
// Live schalten: freigegeben auf true setzen (und stand aktualisieren). Dann wird die
// Seite indexiert und steht automatisch in Sitemap, llms.txt, im Menü "Baumärkte" und
// auf der Startseite.
//
// Alle Einträge unten sind Platzhalter. Ein Eintrag erscheint erst, wenn alle Felder
// aus einer verlässlichen Quelle (Website des Marktes bzw. der Stadt) ausgefüllt sind
// und geprueft auf true steht. In "quelle" notieren, woher die Angaben stammen.

// Vorlage für einen Markt: kopieren, ausfüllen, geprueft: true.
const MARKT_PLATZHALTER: Baumarkt = {
  geprueft: false,
  name: "TODO",
  strasse: "TODO",
  plz: "TODO",
  ort: "Mönchengladbach",
  stadtteil: "TODO",
  oeffnungszeiten: [{ tage: ["Mo", "Di", "Mi", "Do", "Fr", "Sa"], von: "TODO", bis: "TODO" }],
  sortiment: "TODO",
  website: "TODO",
  quelle: "TODO",
};

const maerkte: Baumarkt[] = [
  // In der Search Console gesucht: „hagebaumarkt mönchengladbach“. Vor dem Eintragen prüfen.
  { ...MARKT_PLATZHALTER },
  { ...MARKT_PLATZHALTER },
  { ...MARKT_PLATZHALTER },
];

const foerderprogramme: Foerderprogramm[] = [
  {
    geprueft: false,
    titel: "TODO",
    traeger: "TODO",
    beschreibung: "TODO",
    url: "TODO",
    quelle: "TODO",
  },
];

const energieberatung: Energieberatung[] = [
  {
    geprueft: false,
    name: "TODO",
    beschreibung: "TODO",
    url: "TODO",
    quelle: "TODO",
  },
];

export const moenchengladbach: Stadtseite = {
  slug: "moenchengladbach",
  pfad: "baumarkt-moenchengladbach",
  name: "Mönchengladbach",
  freigegeben: false,
  stand: "2026-11-30",
  seoTitel: "Baumarkt Mönchengladbach: Märkte, Öffnungszeiten & Sanierung",
  seoBeschreibung:
    "Baumärkte in Mönchengladbach im Überblick plus Förderung, Energieberatung und Betriebe für deine Sanierung.",
  h1: "Baumärkte und Sanieren in Mönchengladbach",
  einleitung: [
    "Du renovierst in Gladbach oder planst die Sanierung eines älteren Hauses? Hier findest du die Baumärkte in Mönchengladbach mit Adresse, Stadtteil und Öffnungszeiten.",
    "Dazu kommt, was für die Sanierung in MG zählt: Förderung, Energieberatung und die richtige Reihenfolge der Arbeiten.",
  ],
  bild: "/bilder/startseite-altbau-sanieren-niederrhein.webp",
  bildAlt:
    "Gezeichnetes Klinkerhaus mit Gerüst und Solaranlage auf dem Dach, davor ein Paar mit einem Bauplan",
  maerkte,
  fachmaerkte: [],
  umland: [],
  foerderprogramme,
  energieberatung,
};
