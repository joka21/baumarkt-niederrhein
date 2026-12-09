import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import {
  FOERDERRECHNER_OEFFENTLICH,
  FOERDERUNG_FREIGEGEBEN,
  FOERDERUNG_URL,
} from "@/lib/foerderung/sichtbarkeit";
import { hatJoLuecken, joLuecken } from "@/lib/jo-luecken";
import { entwurfsLinksAufloesen } from "@/lib/markdown-seiten";
import { AUTOR_NAME } from "@/lib/redaktion";

// Bereich "Altbau sanieren": Inhalte liegen als Markdown in content/altbau-sanieren
// (Quelle: docs/altbau_texte_2026_v2.md) und werden beim Build gelesen.

const ORDNER = path.join(process.cwd(), "content", "altbau-sanieren");
// Übersicht /foerderung: gleiches Format, eigener Ordner.
const FOERDERUNG_DATEI = path.join(process.cwd(), "content", "foerderung", "uebersicht.md");

export const ALTBAU_BASIS = "/altbau-sanieren";
export const PROJEKT_BASIS = `${ALTBAU_BASIS}/unser-projekt`;

export type AltbauSeite = {
  slug: string;
  titel: string;
  seoTitel: string;
  seoBeschreibung: string;
  /** ISO-Datum der letzten inhaltlichen Änderung, z. B. "2026-10-27". */
  stand: string;
  reihenfolge: number;
  /** Titelbild unter public/, z. B. "/bilder/altbausanierung-kosten.webp" (optional). */
  bild?: string;
  /** Alt-Text zum Titelbild, Pflicht sobald ein Bild gesetzt ist. */
  bildAlt?: string;
  /**
   * false = Entwurf (Frontmatter `freigegeben: "nein"`): noindex, nicht in Sitemap, llms.txt
   * und Seitenlisten, Links darauf werden live zu Text. Fehlt das Feld, ist die Seite frei.
   */
  freigegeben: boolean;
  inhalt: string;
};

export type Seitentyp = "uebersicht" | "loesung" | "checkliste" | "projekt" | "etappe";

// Textlinks auf den Förderrechner stehen in den Markdown-Dateien zwischen
// <!-- foerderrechner --> und <!-- /foerderrechner -->. Sie erscheinen nur, wenn der
// Schalter in lib/foerderung/sichtbarkeit.ts an ist; sonst fällt der Block samt Leerzeile weg.
const FOERDERRECHNER_BLOCK = /\n*<!-- foerderrechner -->\n([\s\S]*?)\n<!-- \/foerderrechner -->/g;

function foerderrechnerLinks(inhalt: string): string {
  return inhalt.replace(FOERDERRECHNER_BLOCK, (_, satz: string) =>
    FOERDERRECHNER_OEFFENTLICH ? `\n\n${satz}` : ""
  );
}

// Einfaches Frontmatter: "schluessel: wert" je Zeile, Strings in doppelten Anführungszeichen.
function parse(datei: string): AltbauSeite {
  return parseText(fs.readFileSync(path.join(ORDNER, datei), "utf8"), datei);
}

function parseText(text: string, datei: string): AltbauSeite {
  const roh = text.replace(/\r\n/g, "\n");
  const treffer = roh.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!treffer) throw new Error(`Frontmatter fehlt in ${datei}`);

  const felder: Record<string, string> = {};
  for (const zeile of treffer[1].split("\n")) {
    const m = zeile.match(/^(\w+):\s*(.*)$/);
    if (!m) continue;
    const wert = m[2].trim();
    felder[m[1]] = wert.startsWith('"') ? (JSON.parse(wert) as string) : wert;
  }

  for (const feld of ["slug", "titel", "seoTitel", "seoBeschreibung", "stand", "reihenfolge"]) {
    if (!felder[feld]) throw new Error(`Feld "${feld}" fehlt in ${datei}`);
  }

  if (felder.bild && !felder.bildAlt) throw new Error(`Feld "bildAlt" fehlt in ${datei}`);

  if (felder.freigegeben && !["ja", "nein"].includes(felder.freigegeben)) {
    throw new Error(`Feld "freigegeben" in ${datei} muss "ja" oder "nein" sein`);
  }
  const freigegeben = felder.freigegeben !== "nein";
  // Jo-Lücken stehen nie live: Der Produktions-Build entfernt sie (components/Markdown.tsx).
  // Beim Deploy (deploy.sh setzt BAUMARKT_FREIGABE_PRUEFEN=1) bricht der Build zusätzlich ab,
  // wenn eine freigegebene Seite noch Lücken hat: Dann ist ihre Überarbeitung nicht fertig.
  if (freigegeben && hatJoLuecken(roh) && process.env.BAUMARKT_FREIGABE_PRUEFEN === "1") {
    throw new Error(`${datei} ist freigegeben, enthält aber Jo-Lücken: ${joLuecken(roh).join(", ")}`);
  }

  return {
    slug: felder.slug,
    titel: felder.titel,
    seoTitel: felder.seoTitel,
    seoBeschreibung: felder.seoBeschreibung,
    stand: felder.stand,
    reihenfolge: Number(felder.reihenfolge),
    ...(felder.bild ? { bild: felder.bild, bildAlt: felder.bildAlt } : {}),
    freigegeben,
    inhalt: foerderrechnerLinks(treffer[2]).trim(),
  };
}

/** Adressen aller Entwürfe (Altbau-Seiten und Förderübersicht). */
export function entwurfsUrls(): string[] {
  const altbau = alleDateien()
    .filter((s) => !s.freigegeben)
    .map((s) => seitenUrl(s.slug));
  return FOERDERUNG_FREIGEGEBEN ? altbau : [...altbau, FOERDERUNG_URL];
}

/** Im Produktions-Build: Links auf Entwürfe werden zu Text. Lokal bleiben sie klickbar. */
function mitEntwurfsLinks(seite: AltbauSeite): AltbauSeite {
  if (process.env.NODE_ENV !== "production") return seite;
  return { ...seite, inhalt: entwurfsLinksAufloesen(seite.inhalt, entwurfsUrls()) };
}

/** Übersicht /foerderung aus content/foerderung/uebersicht.md. */
export function ladeFoerderUebersicht(links = true): AltbauSeite | null {
  if (!fs.existsSync(FOERDERUNG_DATEI)) return null;
  const seite = parseText(fs.readFileSync(FOERDERUNG_DATEI, "utf8"), "uebersicht.md");
  if (seite.freigegeben !== FOERDERUNG_FREIGEGEBEN) {
    throw new Error(
      `uebersicht.md: freigegeben passt nicht zu FOERDERUNG_FREIGEGEBEN in lib/foerderung/sichtbarkeit.ts`
    );
  }
  return links ? mitEntwurfsLinks(seite) : seite;
}

export function ladeSeite(slug: string): AltbauSeite | null {
  const datei = `${slug}.md`;
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(path.join(ORDNER, datei))) return null;
  return mitEntwurfsLinks(parse(datei));
}

/** Wie ladeSeite, aber nur freigegebene Seiten (für Verweise von öffentlichen Seiten). */
export function ladeFreigegebeneSeite(slug: string): AltbauSeite | null {
  const seite = ladeSeite(slug);
  return seite?.freigegeben ? seite : null;
}

function alleDateien(): AltbauSeite[] {
  return fs
    .readdirSync(ORDNER)
    .filter((d) => d.endsWith(".md"))
    .map((d) => parse(d));
}

export function seitentyp(slug: string): Seitentyp {
  if (slug === "uebersicht") return "uebersicht";
  if (slug === "checkliste") return "checkliste";
  if (slug === "unser-projekt") return "projekt";
  if (/^etappe-\d+$/.test(slug)) return "etappe";
  return "loesung";
}

/** Seiten unter /altbau-sanieren/[slug]: Lösungsseiten und Checkliste, nach Reihenfolge.
 *  Mit Entwürfen, damit sie lokal und als noindex-Vorschau erreichbar sind. */
export function themenSeiten(): AltbauSeite[] {
  return alleDateien()
    .filter((s) => ["loesung", "checkliste"].includes(seitentyp(s.slug)))
    .sort((a, b) => a.reihenfolge - b.reihenfolge);
}

/** Übersicht, Lösungsseiten, Checkliste und Projekt (ohne Etappen), nach Reihenfolge.
 *  Nur freigegebene Seiten: Die Liste erscheint auf öffentlichen Seiten und in llms.txt. */
export function bereichsSeiten(): AltbauSeite[] {
  return alleDateien()
    .filter((s) => s.freigegeben && seitentyp(s.slug) !== "etappe")
    .sort((a, b) => a.reihenfolge - b.reihenfolge);
}

/** Etappen unter /altbau-sanieren/unser-projekt/[etappe], nach Reihenfolge. */
export function etappen(): AltbauSeite[] {
  return alleDateien()
    .filter((s) => seitentyp(s.slug) === "etappe")
    .sort((a, b) => a.reihenfolge - b.reihenfolge);
}

/** Alle freigegebenen Seiten des Bereichs mit ihrer Adresse (für die Sitemap). */
export function alleSeiten(): (AltbauSeite & { url: string })[] {
  return alleDateien()
    .filter((s) => s.freigegeben)
    .map((s) => ({ ...s, url: seitenUrl(s.slug) }));
}

export function seitenUrl(slug: string): string {
  switch (seitentyp(slug)) {
    case "uebersicht":
      return ALTBAU_BASIS;
    case "projekt":
      return PROJEKT_BASIS;
    case "etappe":
      return `${PROJEKT_BASIS}/${slug}`;
    default:
      return `${ALTBAU_BASIS}/${slug}`;
  }
}

export type ChecklistenPunkt = { nummer: string; text: string };
export type ChecklistenGruppe = { titel: string; punkte: ChecklistenPunkt[] };

/**
 * Zerlegt die Checkliste in den Text davor, die Gruppen mit ihren Punkten
 * ("- [ ] 01 …") und den Text danach.
 */
export function zerlegeCheckliste(inhalt: string): {
  vorher: string;
  gruppen: ChecklistenGruppe[];
  nachher: string;
} {
  const bloecke = inhalt.split(/\n(?=## )/);
  const vorher: string[] = [];
  const nachher: string[] = [];
  const gruppen: ChecklistenGruppe[] = [];

  for (const block of bloecke) {
    const zeilen = block.split("\n");
    const punkte = zeilen
      .map((z) => z.match(/^- \[ \] (\d{2}) (.+)$/))
      .filter((m): m is RegExpMatchArray => m !== null)
      .map((m) => ({ nummer: m[1], text: m[2] }));

    if (punkte.length > 0) {
      gruppen.push({ titel: zeilen[0].replace(/^## /, "").trim(), punkte });
    } else if (gruppen.length === 0) {
      vorher.push(block);
    } else {
      nachher.push(block);
    }
  }

  return { vorher: vorher.join("\n"), gruppen, nachher: nachher.join("\n") };
}

/** Metadaten einer Seite des Bereichs (Titel ohne Suffix, Canonical ohne Schrägstrich).
 *  Entwürfe bekommen noindex. */
export function altbauMetadata(seite: AltbauSeite, url = seitenUrl(seite.slug)): Metadata {
  return {
    title: { absolute: seite.seoTitel },
    description: seite.seoBeschreibung,
    alternates: { canonical: url },
    ...(seite.freigegeben ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      type: "article",
      locale: "de_DE",
      url,
      siteName: "Baumarkt Niederrhein",
      title: seite.seoTitel,
      description: seite.seoBeschreibung,
      // explizit setzen, sonst greift der siteweite Fallback nicht
      images: [seite.bild ?? "/opengraph-image"],
      modifiedTime: seite.stand,
      authors: [AUTOR_NAME],
    },
  };
}
