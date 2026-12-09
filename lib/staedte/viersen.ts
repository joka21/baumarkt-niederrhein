import type { Baumarkt, Fachmarkt, Stadtseite } from "@/lib/staedte/typen";

// Stadtseite Viersen: /baumarkt-viersen
//
// ENTWURF (freigegeben: false): noindex, nicht in Sitemap, Menü oder Übersicht verlinkt.
// Live schalten: Angaben prüfen, offene TODOs klären, freigegeben auf true, stand anpassen.
//
// Recherche vom 09.12.2026, nur Angaben von den offiziellen Seiten der Märkte bzw.
// Betreiber. Branchenverzeichnisse sind keine Quelle. Offene Punkte: docs/STADTSEITEN-TODO.md.

const MO_FR: Baumarkt["oeffnungszeiten"][number]["tage"] = ["Mo", "Di", "Mi", "Do", "Fr"];
const MO_SA: Baumarkt["oeffnungszeiten"][number]["tage"] = [...MO_FR, "Sa"];

const maerkte: Baumarkt[] = [
  {
    geprueft: true,
    name: "OBI Markt Viersen",
    strasse: "Kölnische Straße 30",
    plz: "41747",
    ort: "Viersen",
    // TODO: Stadtteil nicht auf der Marktseite genannt.
    stadtteil: "",
    oeffnungszeiten: [{ tage: MO_SA, von: "07:00", bis: "20:00" }],
    sortiment:
      "Bau- und Gartenmarkt mit Baustoffhalle, Holzzuschnitt, Farbmischservice, Mietgeräten und Mietanhängern.",
    website: "https://www.obi.de/markt/viersen",
    telefon: "02162 530190",
    quelle: "https://www.obi.de/markt/viersen, geprüft 09.12.2026",
  },
  {
    geprueft: true,
    name: "hagebaumarkt Viersen-Dülken",
    strasse: "Albertstraße 10",
    plz: "41751",
    ort: "Viersen",
    stadtteil: "Dülken",
    oeffnungszeiten: [
      { tage: MO_FR, von: "08:00", bis: "19:00" },
      { tage: ["Sa"], von: "08:00", bis: "18:00" },
    ],
    sortiment:
      "Baumarkt mit Gartencenter und Baustoffen, Holzzuschnitt, Farbmischservice, Mietgeräten, Schärf- und Schlüsseldienst.",
    website: "https://www.swertz-bauzentrum.de/standorte/hagebaumaerkte/viersen",
    telefon: "02162 53013-0",
    quelle:
      "https://www.swertz-bauzentrum.de/standorte/hagebaumaerkte/viersen und hagebau.de (sn109046), geprüft 09.12.2026",
  },
];

const fachmaerkte: Fachmarkt[] = [
  {
    // TODO: Öffnungszeiten und Telefon weichen ab. Swertz-Seite: Mo–Fr 07:00–17:30,
    // Tel. 02162 43669-0; hagebau.de: Mo–Fr 07:00–18:00, Tel. 02162 7147. Übernommen ist
    // die Betreiberseite. Ebenfalls offen: Verkauf an Privatkunden (steht nicht ausdrücklich da).
    geprueft: true,
    kategorie: "Baustoffe",
    name: "Paul Swertz Bauzentrum Viersen",
    strasse: "Feldstraße 12",
    plz: "41749",
    ort: "Viersen",
    stadtteil: "Süchteln",
    oeffnungszeiten: [
      { tage: MO_FR, von: "07:00", bis: "17:30" },
      { tage: ["Sa"], von: "07:30", bis: "13:00" },
    ],
    sortiment:
      "Baustoffe für Dach, Fassade, Roh- und Innenausbau, Werkzeug-Fachmarkt, Farbmischservice, Lieferservice.",
    website: "https://www.swertz-bauzentrum.de/standorte/bauzentrum/viersen",
    telefon: "02162 43669-0",
    quelle:
      "https://www.swertz-bauzentrum.de/standorte/bauzentrum/viersen, geprüft 09.12.2026 (hagebau.de sn150002 weicht ab)",
  },
  {
    // TODO: hagebau.de nennt abweichend Mo–Fr 08:30–18:30, Sa 09:00–14:00. Übernommen sind
    // die Verkaufszeiten der Betreiberseite. Stadtteil nicht genannt.
    geprueft: true,
    kategorie: "Fliesen",
    name: "Schmidt-Rudersdorf Viersen",
    strasse: "Freudenbergstraße 1",
    plz: "41749",
    ort: "Viersen",
    stadtteil: "",
    oeffnungszeiten: [
      { tage: MO_FR, von: "07:30", bis: "18:30" },
      { tage: ["Sa"], von: "08:00", bis: "14:00" },
    ],
    hinweis: "Ausstellung auch So 11:00–16:00 Uhr, dann ohne Beratung und Verkauf",
    sortiment: "Fliesen und Naturstein mit Ausstellung, Kamine, Liefer- und Verladeservice.",
    website: "https://www.schmidt-rudersdorf.de/standorte/viersen",
    telefon: "02162 816360",
    quelle:
      "https://www.schmidt-rudersdorf.de/standorte/viersen, geprüft 09.12.2026 (hagebau.de sn183111 weicht ab)",
  },
];

export const viersen: Stadtseite = {
  slug: "viersen",
  pfad: "baumarkt-viersen",
  name: "Viersen",
  freigegeben: false,
  stand: "2026-12-09",
  nachbarstaedte: ["moenchengladbach", "krefeld", "kempen", "brueggen"],
  seoTitel: "Baumarkt Viersen: alle Baumärkte mit Öffnungszeiten | Baumarkt Niederrhein",
  seoBeschreibung:
    "Baumärkte in Viersen und Dülken mit Adresse und Öffnungszeiten, dazu Baustoffhandel und Fliesen in Süchteln und Viersen. Geprüft auf den Seiten der Märkte.",
  h1: "Baumärkte in Viersen",
  einleitung: [
    "In Viersen gibt es zwei Baumärkte: OBI an der Kölnischen Straße und den hagebaumarkt in Dülken. Für Baustoffe in größeren Mengen kommt das Bauzentrum in Süchteln dazu.",
    "Hier findest du Adressen, Öffnungszeiten und Services der Märkte, dazu Förderung und Energieberatung für deine Sanierung.",
  ],
  bild: "/bilder/startseite-altbau-sanieren-niederrhein.webp",
  bildAlt:
    "Gezeichnetes Klinkerhaus mit Gerüst und Solaranlage auf dem Dach, davor ein Paar mit einem Bauplan",
  maerkte,
  fachmaerkte,
  umland: [],
  foerderprogramme: [],
  energieberatung: [],
};
