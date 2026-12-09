import type { MetadataRoute } from "next";
import { artikelFuerSitemap } from "@/lib/artikel";
import { alleSeiten as altbauSeiten, ladeFoerderUebersicht } from "@/lib/altbau";
import {
  FOERDERRECHNER_OEFFENTLICH,
  FOERDERRECHNER_URL,
  FOERDERUNG_FREIGEGEBEN,
  FOERDERUNG_URL,
} from "@/lib/foerderung/sichtbarkeit";
import { STAND_DER_REGELN } from "@/lib/foerderung/parameter";
import { gewerkseitenUrl, indexierbareGewerkseiten } from "@/lib/gewerke";
import { freigegebeneStadtseiten, stadtseitenUrl } from "@/lib/staedte";
import { BAUMAERKTE_URL } from "@/lib/weiterleitungen";

const BASE_URL = "https://www.baumarkt-niederrhein.de";

// Statisch erzeugt, stündlich aktualisiert (ISR).
export const revalidate = 3600;

// Letzte inhaltliche Änderung der festen Seiten – bei Textänderungen anpassen.
const STAND = {
  fuerBetriebe: "2026-10-08",
  impressum: "2026-10-08",
  datenschutz: "2026-11-16",
  startseite: "2026-12-01",
  ueberUns: "2026-11-29",
  baumaerkte: "2026-12-09",
};

const spaetestes = (...daten: (string | null | undefined)[]) =>
  daten.filter(Boolean).sort().at(-1) ?? undefined;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await artikelFuerSitemap();

  const artikel = data.map((a) => ({
    slug: a.slug,
    stand: spaetestes(a.veroeffentlicht_am, a.aktualisiert_am),
  }));
  const neuesterArtikel = spaetestes(...artikel.map((a) => a.stand));

  return [
    { url: `${BASE_URL}/`, lastModified: spaetestes(neuesterArtikel, STAND.startseite) },
    { url: `${BASE_URL}/ratgeber`, lastModified: neuesterArtikel },
    ...artikel.map((a) => ({ url: `${BASE_URL}/ratgeber/${a.slug}`, lastModified: a.stand })),
    ...altbauSeiten()
      .sort((a, b) => a.url.localeCompare(b.url))
      .map((s) => ({ url: `${BASE_URL}${s.url}`, lastModified: s.stand })),
    ...(FOERDERRECHNER_OEFFENTLICH
      ? [{ url: `${BASE_URL}${FOERDERRECHNER_URL}`, lastModified: STAND_DER_REGELN }]
      : []),
    // Förderübersicht nur, wenn freigegeben (Schalter in lib/foerderung/sichtbarkeit.ts).
    ...(FOERDERUNG_FREIGEGEBEN
      ? [{ url: `${BASE_URL}${FOERDERUNG_URL}`, lastModified: ladeFoerderUebersicht()?.stand }]
      : []),
    // Übersicht: Stand der jüngsten freigegebenen Stadtseite. Entwürfe fehlen hier ganz.
    {
      url: `${BASE_URL}${BAUMAERKTE_URL}`,
      lastModified: spaetestes(...freigegebeneStadtseiten().map((s) => s.stand), STAND.baumaerkte),
    },
    ...freigegebeneStadtseiten().map((s) => ({
      url: `${BASE_URL}${stadtseitenUrl(s)}`,
      lastModified: s.stand,
    })),
    // Gewerk-Seiten nur, wenn freigegeben und ohne [OFFEN: …]-Platzhalter.
    ...indexierbareGewerkseiten().map((s) => ({
      url: `${BASE_URL}${gewerkseitenUrl(s)}`,
      lastModified: s.stand,
    })),
    { url: `${BASE_URL}/ueber-uns`, lastModified: STAND.ueberUns },
    { url: `${BASE_URL}/fuer-anbieter`, lastModified: STAND.fuerBetriebe },
    { url: `${BASE_URL}/impressum`, lastModified: STAND.impressum },
    { url: `${BASE_URL}/datenschutz`, lastModified: STAND.datenschutz },
  ];
}
