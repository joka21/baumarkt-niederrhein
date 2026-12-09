import type {
  Baumarkt,
  Energieberatung,
  Fachmarkt,
  Foerderprogramm,
  Stadtseite,
  UmlandMarkt,
} from "@/lib/staedte/typen";

// Stadtseite Krefeld: /baumarkt-krefeld
//
// Freigegeben seit 01.12.2026: Die Seite wird indexiert und steht automatisch in Sitemap,
// llms.txt, im Menü "Baumärkte" und auf der Startseite. Bei Änderungen stand anpassen.
//
// Recherche vom 01.12.2026, Angaben von den offiziellen Seiten der Märkte, der Stadt und
// der Verbraucherzentrale. Quellen und offene Punkte, auch zu Fachmärkten und Umland:
// docs/RECHERCHE-krefeld.md.
//
// Stadtteile (09.12.2026) nach amtlichen Daten der Stadt Krefeld (KRZN, Open Data):
// Hauskoordinaten https://ckan.open.nrw.de/dataset/adressen-stadt-krefeld-odp, je Adresse
// dem Stadtteil aus dem WFS Kommunalbezirke (Layer skre_stadtteile) zugeordnet. Namen in
// der amtlichen Schreibweise. BAUHAUS Untergath bleibt ohne Stadtteil. Der Dießemer Bruch liegt in drei Stadtteilen: gerade
// Hausnummern 10–180 = Oppum, ungerade ab 55 = Dießem/Lehmheide.

const MO_SA: Baumarkt["oeffnungszeiten"][number]["tage"] = ["Mo", "Di", "Mi", "Do", "Fr", "Sa"];

const maerkte: Baumarkt[] = [
  {
    geprueft: true,
    name: "BAUHAUS Krefeld-Mevissenstraße",
    strasse: "Mevissenstraße 75",
    plz: "47803",
    ort: "Krefeld",
    stadtteil: "Kempener Feld",
    oeffnungszeiten: [{ tage: MO_SA, von: "07:00", bis: "20:00" }],
    sortiment:
      "Großes Fachcentrum mit Drive-in-Arena und Profi-Depot, Holzzuschnitt und Farbmischcenter.",
    website: "https://www.bauhaus.info/fc/krefeld-mevissenstrasse/633",
    telefon: "02151 65505-0",
    quelle: "bauhaus.info, Fachcentrum-Seite, geprüft 01.12.2026",
  },
  {
    geprueft: true,
    name: "BAUHAUS Krefeld-Untergath",
    strasse: "Untergath 89",
    plz: "47805",
    ort: "Krefeld",
    // Ohne Stadtteil, Entscheidung Jo (09.12.2026): Adresse wie bei BAUHAUS angegeben,
    // Untergath 89 fehlt im amtlichen Adressbestand. Keinen Stadtteil ableiten.
    stadtteil: "",
    oeffnungszeiten: [{ tage: MO_SA, von: "08:00", bis: "20:00" }],
    sortiment:
      "Fachcentrum mit Stadtgarten, Holzzuschnitt, Farbmischcenter, Schlüssel- und Schärfdienst.",
    website: "https://www.bauhaus.info/fc/krefeld-untergath/541",
    telefon: "02151 3738-0",
    quelle: "https://www.bauhaus.info/fc/krefeld-untergath/541, geprüft 01.12.2026 und erneut 09.12.2026",
  },
  {
    geprueft: true,
    name: "HORNBACH Krefeld",
    strasse: "Mevissenstraße 45",
    plz: "47803",
    ort: "Krefeld",
    stadtteil: "Kempener Feld",
    oeffnungszeiten: [{ tage: MO_SA, von: "07:00", bis: "20:00" }],
    sortiment: "Bau- und Gartenmarkt mit Baustoffen, Holz, Farben und Gartencenter.",
    website: "https://www.hornbach.de/mein-markt/baumarkt-hornbach-krefeld/",
    quelle:
      "hornbach.de, Marktseite, geprüft 01.12.2026 (dort zusätzlich: an Feiertagen geschlossen)",
  },
];

const MO_FR: Baumarkt["oeffnungszeiten"][number]["tage"] = ["Mo", "Di", "Mi", "Do", "Fr"];

// Fachmärkte: docs/RECHERCHE-krefeld.md, Abschnitt 2.
const fachmaerkte: Fachmarkt[] = [
  // --- Geprüft (Angaben von der Anbieterseite, 01.12.2026) ---
  {
    geprueft: true,
    kategorie: "Baustoffe",
    name: "BAUEN+LEBEN Krefeld-Bockum",
    strasse: "Glockenspitz 50",
    plz: "47800",
    ort: "Krefeld",
    stadtteil: "Bockum",
    oeffnungszeiten: [
      { tage: MO_FR, von: "07:00", bis: "18:00" },
      { tage: ["Sa"], von: "08:00", bis: "13:00" },
    ],
    sortiment: "Baustoffe",
    website: "https://bauenundleben.de/krefeld-bockum",
    quelle: "bauenundleben.de, Standortseite, geprüft 01.12.2026",
  },
  {
    geprueft: true,
    kategorie: "Baustoffe",
    name: "BAUEN+LEBEN Krefeld-Dießem",
    strasse: "Dießemer Bruch 167",
    plz: "47805",
    ort: "Krefeld",
    stadtteil: "Dießem/Lehmheide",
    oeffnungszeiten: [
      { tage: MO_FR, von: "07:00", bis: "17:00" },
      { tage: ["Sa"], von: "08:00", bis: "13:00" },
    ],
    sortiment: "Baustoffe, Beton to go",
    website: "https://bauenundleben.de/krefeld-diessem-ch/",
    telefon: "02151 6503630",
    quelle: "bauenundleben.de, Standortseite, geprüft 01.12.2026",
  },
  {
    geprueft: true,
    kategorie: "Fliesen",
    name: "Fliesenmax Krefeld",
    strasse: "Dießemer Bruch 150",
    plz: "47805",
    ort: "Krefeld",
    stadtteil: "Oppum",
    oeffnungszeiten: [
      { tage: MO_FR, von: "07:30", bis: "18:00" },
      { tage: ["Sa"], von: "09:00", bis: "15:00" },
    ],
    sortiment: "Fliesen, Designböden, Sanitär, Wandfarben",
    website: "https://www.fliesenmax.de/fliesen-krefeld.html",
    telefon: "02151 5247515",
    quelle: "fliesenmax.de, Standortseite, geprüft 01.12.2026; Stadtteil laut amtlichen Daten (09.12.2026)",
  },
  {
    geprueft: true,
    kategorie: "Bad",
    name: "badpunkt Krefeld – Zimmer und Kellermann",
    strasse: "Ritterstraße 5",
    plz: "47805",
    ort: "Krefeld",
    stadtteil: "Dießem/Lehmheide",
    oeffnungszeiten: [
      { tage: ["Mo", "Di", "Mi", "Do"], von: "08:00", bis: "17:00" },
      { tage: ["Fr"], von: "08:00", bis: "15:00" },
    ],
    hinweis: "Samstag nach Vereinbarung",
    sortiment: "Badausstellung",
    website: "https://www.badpunkt.de/ausstellungen/zimmer-und-kellermann/krefeld/",
    telefon: "02151 8053-0",
    quelle: "badpunkt.de, Ausstellungsseite, geprüft 01.12.2026; Stadtteil laut amtlichen Daten (09.12.2026)",
  },
  {
    geprueft: true,
    kategorie: "Boden & Renovierung",
    name: "tedox Krefeld",
    strasse: "Dießemer Bruch 130",
    plz: "47805",
    ort: "Krefeld",
    stadtteil: "Oppum",
    oeffnungszeiten: [
      { tage: MO_FR, von: "09:00", bis: "20:00" },
      { tage: ["Sa"], von: "09:00", bis: "19:00" },
    ],
    hinweis: "24. und 31.12.: 09:00–14:00 Uhr",
    sortiment: "Boden, Tapeten, Malerbedarf",
    website: "https://www.tedox.de/standorte/krefeld",
    telefon: "02151 645350",
    quelle: "tedox.de, Standortseite, geprüft 01.12.2026; Stadtteil laut amtlichen Daten (09.12.2026)",
  },

  // --- Offen (nur aus Branchenverzeichnissen bekannt, vor Verwendung prüfen) ---
  {
    // Öffnungszeiten nur laut Verzeichnis. Es fehlen Adresse und Website.
    geprueft: false,
    kategorie: "Fliesen",
    name: "Fliesen Kempfer (Volker Kempfer GmbH)",
    strasse: "TODO",
    plz: "TODO",
    ort: "TODO",
    stadtteil: "TODO",
    oeffnungszeiten: [
      { tage: MO_FR, von: "07:30", bis: "18:00" },
      { tage: ["Sa"], von: "10:00", bis: "14:00" },
    ],
    sortiment: "Fliesen, laut Eigendarstellung 1.300 m² Ausstellung",
    website: "TODO",
    quelle: "Branchenverzeichnis; offen: Adresse, Website",
  },
  {
    // Es fehlen offizielle Öffnungszeiten und der Stadtteil.
    geprueft: false,
    kategorie: "Fliesen",
    name: "Fliesenfachgeschäft Hülsmann",
    strasse: "Grüner Dyk 55",
    plz: "47803",
    ort: "Krefeld",
    stadtteil: "TODO",
    oeffnungszeiten: [],
    sortiment: "Fliesen",
    website: "https://franz-huelsmann.de",
    telefon: "02151 953900",
    quelle: "Branchenverzeichnis; offen: Öffnungszeiten offiziell, Stadtteil",
  },
  {
    // Offizielle Website war nicht erreichbar. Es fehlen Zeiten, Website und Stadtteil.
    geprueft: false,
    kategorie: "Boden & Renovierung",
    name: "Hammer Krefeld",
    strasse: "Blumentalstraße 151–155",
    plz: "47803",
    ort: "Krefeld",
    stadtteil: "TODO",
    oeffnungszeiten: [],
    sortiment: "Boden, Farbe, Tapete",
    website: "TODO",
    telefon: "02151 899950",
    quelle: "Branchenverzeichnis; offizielle Website nicht erreichbar",
  },
  {
    // Bekannt ist nur „Mevissenstraße“. Es fehlen Hausnummer, PLZ, Zeiten, Website, Stadtteil.
    geprueft: false,
    kategorie: "Boden & Renovierung",
    name: "Teppich Center Krefeld (Opiola)",
    strasse: "TODO",
    plz: "TODO",
    ort: "Krefeld",
    stadtteil: "TODO",
    oeffnungszeiten: [],
    sortiment: "Bodenbeläge",
    website: "TODO",
    quelle: "Branchenverzeichnis; offen: Hausnummer, Zeiten",
  },
  {
    // Offen: Öffnungszeiten, Website, Stadtteil und ob an Privatkunden verkauft wird.
    geprueft: false,
    kategorie: "Holz",
    name: "Wilfried Koch KG",
    strasse: "Dießemer Bruch 134",
    plz: "47805",
    ort: "Krefeld",
    stadtteil: "TODO",
    oeffnungszeiten: [],
    sortiment: "Holz, Furniere, Platten",
    website: "TODO",
    quelle: "Branchenverzeichnis; offen: Zeiten, Verkauf an Privat?",
  },
];

// Ketten ohne Markt in Krefeld: docs/RECHERCHE-krefeld.md, Abschnitt 3.
const umland: UmlandMarkt[] = [
  {
    geprueft: true,
    name: "OBI Kempen",
    strasse: "Kleinbahnstraße 32",
    plz: "47906",
    ort: "Kempen",
    oeffnungszeiten: [{ tage: MO_SA, von: "08:00", bis: "20:00" }],
    website: "https://www.obi.de/markt/kempen",
    quelle: "obi.de, Marktseite, geprüft 01.12.2026",
  },
  {
    geprueft: true,
    name: "toom Neukirchen-Vluyn",
    strasse: "Inneboltstraße 99",
    plz: "47506",
    ort: "Neukirchen-Vluyn",
    oeffnungszeiten: [{ tage: MO_SA, von: "07:00", bis: "20:00" }],
    website: "https://toom.de/m/neukirchen-vluyn/",
    telefon: "02845 941971-0",
    quelle: "toom.de, Marktseite, geprüft 01.12.2026",
  },
];

const foerderprogramme: Foerderprogramm[] = [
  {
    // Bewusst nicht angezeigt: Laut Stadt sind beide Fördertöpfe ausgeschöpft (allgemeiner
    // Topf seit 04.12.2024, Stadtseite zuletzt aktualisiert 25.03.2026). Die FAQ der Vorlage
    // würde es sonst als verfügbare Förderung nennen. Wieder auf true, sobald neue Mittel da sind.
    geprueft: false,
    titel: "Klimafreundliches Wohnen in Krefeld",
    traeger: "Stadt Krefeld",
    beschreibung:
      "Zuschüsse für Photovoltaik, Balkonkraftwerke, Batteriespeicher, Wallboxen sowie Dach- und Fassadenbegrünung. Antragsberechtigt sind Eigentümerinnen und Eigentümer, für Balkonkraftwerke auch Mieterinnen und Mieter.",
    url: "https://www.krefeld.de/klimafreundlicheswohnen",
    quelle: "krefeld.de/klimafreundlicheswohnen, geprüft 01.12.2026: beide Töpfe ausgeschöpft",
  },
];

const energieberatung: Energieberatung[] = [
  {
    geprueft: true,
    name: "Verbraucherzentrale NRW, Beratungsstelle Krefeld",
    beschreibung:
      "Unabhängige Energieberatung zu Modernisierung, erneuerbaren Energien und Fördermitteln. In der Beratungsstelle, per Telefon oder Video kostenfrei, zu Hause 40 Euro. Termine über 0800 809802400.",
    url: "https://www.verbraucherzentrale.nrw/beratungsstellen/krefeld",
    adresse: "Petersstraße 55, 47798 Krefeld",
    quelle:
      "verbraucherzentrale.nrw (Seite Beratungsstelle Krefeld mit Angebot Energieberatung; Preise und Terminnummer von den Energieberatungsseiten der VZ NRW), geprüft 01.12.2026",
  },
];

export const krefeld: Stadtseite = {
  slug: "krefeld",
  pfad: "baumarkt-krefeld",
  name: "Krefeld",
  freigegeben: true,
  stand: "2026-12-09",
  nachbarstaedte: ["moenchengladbach", "viersen", "moers", "kempen", "neuss"],
  seoTitel: "Baumarkt Krefeld: alle Baumärkte mit Öffnungszeiten | Baumarkt Niederrhein",
  seoBeschreibung:
    "BAUHAUS und HORNBACH in Krefeld mit Adresse und Öffnungszeiten, dazu Fliesen, Baustoffe und Bodenbedarf am Dießemer Bruch und in Bockum. Geprüft auf den Seiten der Märkte.",
  h1: "Baumärkte in Krefeld",
  // Freigegeben von Jo am 09.12.2026. "drei" geprüft: OBI, toom und hagebaumarkt haben laut
  // offizieller Marktliste bzw. Sitemap der Ketten keinen Markt in Krefeld (09.12.2026).
  einleitung: [
    "In Krefeld gibt es drei große Baumärkte: BAUHAUS und HORNBACH liegen beide an der Mevissenstraße, ein zweiter BAUHAUS an der Untergath. Für Fliesen, Baustoffe und Bodenbeläge lohnen sich die Fachmärkte am Dießemer Bruch und in Bockum. Unten findest du alle Adressen und Öffnungszeiten – und wenn du sanieren willst, auch Förderung und Energieberatung in Krefeld.",
  ],
  bild: "/bilder/startseite-altbau-sanieren-niederrhein.webp",
  bildAlt:
    "Gezeichnetes Klinkerhaus mit Gerüst und Solaranlage auf dem Dach, davor ein Paar mit einem Bauplan",
  maerkte,
  fachmaerkte,
  umland,
  foerderprogramme,
  energieberatung,
};
