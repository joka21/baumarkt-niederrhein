// Alte Adressen aus der Google Search Console. Wird von proxy.ts genutzt.
// Reine Funktionen ohne Imports, damit sie testbar bleiben.
//
// 301 in einem Schritt auf ein Ziel mit Status 200:
// - /team, /team/*: Seiten mit erfundenen Figuren, im November 2026 entfernt → /ueber-uns
// - /?kategorie=…: alter Filter der Startseite nach Gewerk → /baumaerkte (auf anderen
//   Pfaden wird nur der Parameter entfernt)
// - /agb: AGB-Seite, im November 2026 entfernt → /impressum
//
// 410 (Gone), keine Weiterleitung:
// - /anbieter/<slug> der 52 Testanbieter (Adressen *.example, fortlaufende Telefonnummern,
//   ein Besitzer-Account), im Oktober 2026 gelöscht. Liste aus
//   backups/anbieter-test-seed-2026-10-08.json. Andere Adressen unter /anbieter/ → 404.

export const BAUMAERKTE_URL = "/baumaerkte";

const GELOESCHTE_TESTANBIETER = new Set([
  "maler-rheinland",
  "fliesen-niederrhein",
  "bodenleger-schmitz-krefeld",
  "parkett-janssen-moenchengladbach",
  "bodenwerk-peters-moers",
  "bodenstudio-koesters-neuss",
  "bodenprofi-van-dyck-viersen",
  "malerbetrieb-huelsmann-kempen",
  "maler-tenbrink-geldern",
  "malermeister-lenssen-kleve",
  "malerwerkstatt-coenen-wesel",
  "farbwerk-bongartz-kamp-lintfort",
  "fliesen-pesch-dinslaken",
  "fliesenleger-heussen-goch",
  "fliesenstudio-verhaag-straelen",
  "fliesentechnik-thissen-nettetal",
  "naturstein-kueppers-toenisvorst",
  "trockenbau-straeter-willich",
  "innenausbau-hermes-korschenbroich",
  "ausbau-aretz-grevenbroich",
  "trockenbautechnik-esser-rheinberg",
  "akustikbau-goertz-xanten",
  "sanitaer-sieben-krefeld",
  "bad-und-heizung-beckers-moenchengladbach",
  "haustechnik-driessen-moers",
  "heizung-und-sanitaer-gerads-neuss",
  "installateur-houben-viersen",
  "elektro-optenberg-kempen",
  "elektrotechnik-viehausen-geldern",
  "elektroinstallation-bruns-kleve",
  "elektroservice-kannenberg-wesel",
  "lichttechnik-wienen-kamp-lintfort",
  "tischlerei-tacken-dinslaken",
  "schreinerei-hendricks-goch",
  "holzwerk-cox-straelen",
  "moebelwerkstatt-reinders-nettetal",
  "massivholz-goebbels-toenisvorst",
  "dachdeckerei-maassen-willich",
  "bedachungen-hoymann-korschenbroich",
  "dachtechnik-doerenkamp-grevenbroich",
  "dachbau-pothmann-rheinberg",
  "steildach-linnartz-xanten",
  "gartenbau-bocklenberg-krefeld",
  "galabau-geenen-moenchengladbach",
  "gruenwerk-wenders-moers",
  "gartenservice-hagen-neuss",
  "landschaftsbau-cremers-viersen",
  "baustoffe-faassen-kempen",
  "baucenter-roosen-geldern",
  "baufachhandel-stenmans-kleve",
  "baustoffhandel-daemen-wesel",
  "baudepot-vossen-kamp-lintfort",
]);

/** true für die Adresse eines gelöschten Testanbieters (Antwort 410). */
export function istGeloeschterTestanbieter(pathname: string): boolean {
  const slug = pathname.match(/^\/anbieter\/([^/]+)\/?$/)?.[1];
  return slug !== undefined && GELOESCHTE_TESTANBIETER.has(slug);
}

/** Ziel einer alten Adresse (301) oder null, wenn die Adresse nicht umgeleitet wird. */
export function zielFuerAlteUrl(pathname: string, searchParams: URLSearchParams): string | null {
  const pfad = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  if (pfad === "/team" || pfad.startsWith("/team/")) return "/ueber-uns";

  if (pfad === "/agb") return "/impressum";

  if (searchParams.has("kategorie")) {
    // Der Filter existierte nur auf der Startseite. Anderswo nur den Parameter entfernen.
    if (pfad === "/") return BAUMAERKTE_URL;
    const rest = new URLSearchParams(searchParams);
    rest.delete("kategorie");
    return rest.size > 0 ? `${pathname}?${rest}` : pathname;
  }

  return null;
}
