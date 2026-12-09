import { artikelFuerSitemap } from "@/lib/artikel";
import { bereichsSeiten, etappen, ladeFoerderUebersicht, seitenUrl } from "@/lib/altbau";
import {
  FOERDERRECHNER_OEFFENTLICH,
  FOERDERRECHNER_URL,
  FOERDERUNG_FREIGEGEBEN,
  FOERDERUNG_URL,
} from "@/lib/foerderung/sichtbarkeit";
import { BASE_URL, UEBER_UNS_URL, VERANTWORTLICH } from "@/lib/redaktion";
import { BAUMAERKTE_META, FOERDERRECHNER_META, RATGEBER_META, UEBER_UNS_META } from "@/lib/seiten";
import { gewerkseitenUrl, indexierbareGewerkseiten } from "@/lib/gewerke";
import { freigegebeneStadtseiten, stadtseitenUrl } from "@/lib/staedte";
import { BAUMAERKTE_URL } from "@/lib/weiterleitungen";

// /llms.txt nach llmstxt.org. Erzeugt aus denselben Quellen wie die Sitemap
// (Markdown-Dateien, MySQL, feste Seiten), neue Seiten erscheinen also von selbst.
// Statisch erzeugt, stündlich aktualisiert (ISR) wie die Sitemap.
export const revalidate = 3600;

type Eintrag = { titel: string; url: string; beschreibung?: string | null };

// Zeilenumbrüche und eckige Klammern würden die Markdown-Liste bzw. den Linktext zerlegen.
const einzeilig = (text: string) => text.replace(/\s+/g, " ").trim();
const linktext = (text: string) => einzeilig(text).replace(/[[\]]/g, "");

function liste(eintraege: Eintrag[]): string {
  return eintraege
    .map((e) => {
      const link = `- [${linktext(e.titel)}](${BASE_URL}${e.url})`;
      return e.beschreibung ? `${link}: ${einzeilig(e.beschreibung)}` : link;
    })
    .join("\n");
}

export async function GET() {
  const artikel = await artikelFuerSitemap();
  const altbau = [...bereichsSeiten(), ...etappen().filter((s) => s.freigegeben)];
  const staedte = freigegebeneStadtseiten();
  const gewerke = indexierbareGewerkseiten();
  const foerderung = FOERDERUNG_FREIGEGEBEN ? ladeFoerderUebersicht() : null;

  const abschnitte: [string, Eintrag[]][] = [
    ...(foerderung
      ? [
          [
            "Förderung",
            [{ titel: foerderung.seoTitel, url: FOERDERUNG_URL, beschreibung: foerderung.seoBeschreibung }],
          ] as [string, Eintrag[]],
        ]
      : []),
    ...(FOERDERRECHNER_OEFFENTLICH
      ? [
          [
            "Förderrechner",
            [
              {
                titel: FOERDERRECHNER_META.titel,
                url: FOERDERRECHNER_URL,
                beschreibung: FOERDERRECHNER_META.beschreibung,
              },
            ],
          ] as [string, Eintrag[]],
        ]
      : []),
    [
      "Altbau sanieren",
      altbau.map((s) => ({ titel: s.seoTitel, url: seitenUrl(s.slug), beschreibung: s.seoBeschreibung })),
    ],
    [
      "Ratgeber",
      [
        { titel: RATGEBER_META.titel, url: "/ratgeber", beschreibung: RATGEBER_META.beschreibung },
        ...artikel.map((a) => ({
          titel: a.seo_titel || a.titel,
          url: `/ratgeber/${a.slug}`,
          beschreibung: a.seo_beschreibung || a.auszug,
        })),
      ],
    ],
    ...(staedte.length > 0
      ? [
          [
            "Baumärkte nach Stadt",
            [
              {
                titel: BAUMAERKTE_META.titel,
                url: BAUMAERKTE_URL,
                beschreibung: BAUMAERKTE_META.beschreibung,
              },
              ...staedte.map((s) => ({
              titel: s.seoTitel,
              url: stadtseitenUrl(s),
              beschreibung: s.seoBeschreibung,
              })),
            ],
          ] as [string, Eintrag[]],
        ]
      : []),
    ...(gewerke.length > 0
      ? [
          [
            "Handwerk nach Stadt",
            gewerke.map((s) => ({
              titel: s.seoTitel,
              url: gewerkseitenUrl(s),
              beschreibung: s.seoBeschreibung,
            })),
          ] as [string, Eintrag[]],
        ]
      : []),
    [
      "Über uns",
      [{ titel: UEBER_UNS_META.titel, url: UEBER_UNS_URL, beschreibung: UEBER_UNS_META.beschreibung }],
    ],
  ];

  const text = [
    "# Baumarkt Niederrhein",
    "",
    // Baumärkte und Betriebe erst nennen, wenn mindestens eine Stadtseite freigegeben ist.
    `> Ratgeber zum energetischen Sanieren am Niederrhein mit Förderrechner${
      staedte.length > 0 ? ", Altbau-Ratgebern und regionalen Baumärkten und Betrieben" : " und Altbau-Ratgebern"
    }. Redaktion in Krefeld, verantwortlich ${VERANTWORTLICH.name}.`,
    ...abschnitte.flatMap(([titel, eintraege]) => ["", `## ${titel}`, "", liste(eintraege)]),
    "",
  ].join("\n");

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
