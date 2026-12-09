import type { Baumarkt, Energieberatung, Fachmarkt, Foerderprogramm, Stadtseite } from "@/lib/staedte/typen";

// Stadtseite Mönchengladbach: /baumarkt-moenchengladbach
//
// ENTWURF (freigegeben: false): noindex, nicht in Sitemap, Menü oder Übersicht verlinkt.
// Live schalten: Angaben prüfen, offene TODOs klären, freigegeben auf true, stand anpassen.
//
// Recherche vom 09.12.2026, nur Angaben von den offiziellen Seiten der Märkte bzw.
// Betreiber. Branchenverzeichnisse sind keine Quelle. Offene Punkte: docs/STADTSEITEN-TODO.md.
// In der Search Console gesucht: „hagebaumarkt mönchengladbach“ (noch nicht belegt, s. TODO).

const MO_FR: Baumarkt["oeffnungszeiten"][number]["tage"] = ["Mo", "Di", "Mi", "Do", "Fr"];
const MO_SA: Baumarkt["oeffnungszeiten"][number]["tage"] = [...MO_FR, "Sa"];

const maerkte: Baumarkt[] = [
  {
    geprueft: true,
    name: "toom Baumarkt Mönchengladbach",
    strasse: "Lürriper Straße 208",
    plz: "41065",
    ort: "Mönchengladbach",
    // TODO: Stadtteil nicht auf der Marktseite genannt.
    stadtteil: "",
    oeffnungszeiten: [{ tage: MO_SA, von: "07:00", bis: "20:00" }],
    sortiment:
      "Baumarkt mit Holzzuschnitt, Farbmischservice, Mietgeräten, Miettransportern, Schlüssel- und Schärfdienst.",
    website: "https://toom.de/m/moenchengladbach",
    telefon: "02161 247631-0",
    quelle: "https://toom.de/m/moenchengladbach, geprüft 09.12.2026",
  },
  {
    geprueft: true,
    name: "HORNBACH Mönchengladbach Kuenkelstraße",
    strasse: "Kuenkelstraße 88",
    plz: "41063",
    ort: "Mönchengladbach",
    stadtteil: "Eicken",
    oeffnungszeiten: [{ tage: MO_SA, von: "07:00", bis: "20:00" }],
    sortiment:
      "Bau- und Gartenmarkt mit Holzzuschnitt, Farbmischservice, Mietservice und Anhängervermietung.",
    website: "https://www.hornbach.de/mein-markt/baumarkt-hornbach-m-gladbach-kuenkelstr/",
    // TODO: Telefon nicht auf der Marktseite lesbar (Seite zeigt Nummer eines anderen Markts).
    quelle:
      "https://www.hornbach.de/mein-markt/baumarkt-hornbach-m-gladbach-kuenkelstr/, geprüft 09.12.2026 (an Feiertagen geschlossen)",
  },
  {
    geprueft: true,
    name: "HORNBACH Mönchengladbach Reststrauch",
    strasse: "Reststrauch 305",
    plz: "41199",
    ort: "Mönchengladbach",
    // TODO: Stadtteil nicht auf der Marktseite genannt.
    stadtteil: "",
    oeffnungszeiten: [{ tage: MO_SA, von: "07:00", bis: "20:00" }],
    sortiment:
      "Bau- und Gartenmarkt mit Holzzuschnitt, Farbmischservice, Mietservice und Anhängervermietung.",
    website: "https://www.hornbach.de/mein-markt/baumarkt-hornbach-m-gladbach-reststrauch/",
    // TODO: Telefon nicht auf der Marktseite lesbar.
    quelle:
      "https://www.hornbach.de/mein-markt/baumarkt-hornbach-m-gladbach-reststrauch/, geprüft 09.12.2026 (an Feiertagen geschlossen)",
  },
  {
    // Offizielle Seite war beim Abruf gesperrt (HTTP 403). Erst nach Prüfung im Browser
    // eintragen: https://www.bauhaus.info/fc/moenchengladbach/879
    geprueft: false,
    name: "BAUHAUS Mönchengladbach",
    strasse: "TODO",
    plz: "TODO",
    ort: "Mönchengladbach",
    stadtteil: "",
    oeffnungszeiten: [],
    sortiment: "",
    website: "https://www.bauhaus.info/fc/moenchengladbach/879",
    quelle: "TODO",
  },
];

const fachmaerkte: Fachmarkt[] = [
  {
    geprueft: true,
    kategorie: "Baustoffe",
    name: "BAUEN+LEBEN Mönchengladbach-Pesch",
    strasse: "Folradstraße 11",
    plz: "41065",
    ort: "Mönchengladbach",
    stadtteil: "Pesch",
    oeffnungszeiten: [
      { tage: MO_FR, von: "06:00", bis: "17:00" },
      { tage: ["Sa"], von: "07:00", bis: "12:00" },
    ],
    hinweis: "Ausstellung Wohnwelt: Mo–Fr 07:30–17:00, Sa 08:00–13:00 Uhr",
    sortiment:
      "Baustoffe für Privatkunden und Profis, Beton to go, Farbmischservice, Bad- und Fliesenplanung, Lieferservice.",
    website: "https://bauenundleben.de/monchengladbach/",
    telefon: "02161 496900",
    quelle: "https://bauenundleben.de/monchengladbach/, geprüft 09.12.2026",
  },
  {
    // TODO: Sonderzeiten Weihnachten/Neujahr laut Seite nicht eindeutig zugeordnet, daher
    // nicht übernommen. Stadtteil nicht genannt ("im Westen Mönchengladbachs").
    geprueft: true,
    kategorie: "Fliesen",
    name: "KERAMUNDO Mönchengladbach",
    strasse: "Bahnstraße 35",
    plz: "41069",
    ort: "Mönchengladbach",
    stadtteil: "",
    oeffnungszeiten: [
      { tage: MO_FR, von: "07:30", bis: "17:30" },
      { tage: ["Sa"], von: "09:00", bis: "13:30" },
    ],
    hinweis: "Ausstellung auch So 14:00–17:00 Uhr",
    sortiment: "Fliesen, Parkett, Laminat und Vinyl mit Ausstellung und 3D-Badplanung.",
    website: "https://www.raabkarcher.de/a/standorte/keramundo/moenchengladbach",
    telefon: "02161 477680",
    quelle:
      "https://www.raabkarcher.de/a/standorte/keramundo/moenchengladbach, geprüft 09.12.2026 (Verkaufszeiten)",
  },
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
  stand: "2026-12-09",
  nachbarstaedte: ["viersen", "krefeld", "korschenbroich", "neuss"],
  seoTitel: "Baumarkt Mönchengladbach: alle Baumärkte mit Öffnungszeiten | Baumarkt Niederrhein",
  seoBeschreibung:
    "Baumärkte in Mönchengladbach mit Adresse und Öffnungszeiten: toom, HORNBACH und mehr, dazu Baustoffhandel und Fliesen. Geprüft auf den Seiten der Märkte.",
  h1: "Baumärkte in Mönchengladbach",
  einleitung: [
    "Du renovierst in Gladbach? In unserer Liste stehen toom an der Lürriper Straße und die beiden HORNBACH-Märkte an der Kuenkelstraße und am Reststrauch, dazu Baustoffe in Pesch.",
    "Hier findest du Adressen, Öffnungszeiten und Services der Märkte, dazu Förderung und Energieberatung für deine Sanierung.",
  ],
  bild: "/bilder/startseite-altbau-sanieren-niederrhein.webp",
  bildAlt:
    "Gezeichnetes Klinkerhaus mit Gerüst und Solaranlage auf dem Dach, davor ein Paar mit einem Bauplan",
  maerkte,
  fachmaerkte,
  umland: [],
  foerderprogramme,
  energieberatung,
};
