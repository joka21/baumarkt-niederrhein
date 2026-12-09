import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BaumaerkteVorOrt from "@/components/BaumaerkteVorOrt";
import RedaktionsBox from "@/components/RedaktionsBox";
import StandDatum from "@/components/StandDatum";
import { haeufigeFragen } from "@/lib/markdown-seiten";
import { joLueckenBehandeln } from "@/lib/jo-luecken";
import { autorenSchema, BASE_URL } from "@/lib/redaktion";
import {
  ALTBAU_BASIS,
  PROJEKT_BASIS,
  seitentyp,
  seitenUrl,
  type AltbauSeite as Seite,
} from "@/lib/altbau";

export type Kruemel = { name: string; href: string };

function brotkrumen(seite: Seite): Kruemel[] {
  const typ = seitentyp(seite.slug);
  const pfad: Kruemel[] = [
    { name: "Startseite", href: "/" },
    { name: "Altbau sanieren", href: ALTBAU_BASIS },
  ];
  if (typ === "uebersicht") return pfad;
  if (typ === "etappe") pfad.push({ name: "Unser Projekt", href: PROJEKT_BASIS });
  pfad.push({ name: seite.titel, href: seitenUrl(seite.slug) });
  return pfad;
}

// Strukturierte Daten: WebPage bzw. Article plus BreadcrumbList, dazu FAQPage, wenn die Seite
// einen sichtbaren Abschnitt "Häufige Fragen" hat (gleicher Text wie auf der Seite).
function jsonLd(seite: Seite, pfad: Kruemel[], pfadUrl: string, artikel?: boolean) {
  const typ = seitentyp(seite.slug);
  const url = `${BASE_URL}${pfadUrl}`;
  const istArtikel = artikel ?? (typ === "loesung" || typ === "etappe");
  // Jo-Lücken wie in der Anzeige behandeln, damit das Schema nur Sichtbares enthält.
  const fragen = haeufigeFragen(joLueckenBehandeln(seite.inhalt));

  const seitenSchema = {
    "@type": istArtikel ? "Article" : "WebPage",
    ...(istArtikel
      ? {
          headline: seite.titel,
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          image: `${BASE_URL}${seite.bild ?? "/opengraph-image"}`,
        }
      : { name: seite.titel }),
    url,
    description: seite.seoBeschreibung,
    inLanguage: "de-DE",
    isPartOf: { "@id": `${BASE_URL}/#website` },
    // Autor ist Josef Kalenberg, Herausgeber die Organisation Baumarkt Niederrhein.
    ...autorenSchema,
    dateModified: seite.stand,
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: pfad.map((k, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: k.name,
      item: `${BASE_URL}${k.href === "/" ? "/" : k.href}`,
    })),
  };

  const faq =
    fragen.length > 0
      ? [
          {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            mainEntity: fragen.map((f) => ({
              "@type": "Question",
              name: f.frage,
              acceptedAnswer: { "@type": "Answer", text: f.antwort },
            })),
          },
        ]
      : [];

  return { "@context": "https://schema.org", "@graph": [seitenSchema, breadcrumb, ...faq] };
}

/** Seitenrahmen für alle Seiten unter /altbau-sanieren und die Förderübersicht. */
export default function AltbauSeite({
  seite,
  children,
  unterhalb,
  druckansicht = false,
  pfad = brotkrumen(seite),
  url = seitenUrl(seite.slug),
  artikel,
}: {
  seite: Seite;
  children: React.ReactNode;
  /** Navigation unterhalb des Inhalts ("Mehr zum Thema", Etappen). */
  unterhalb?: React.ReactNode;
  /** Markiert die Seite für die Druckansicht (siehe app/globals.css). */
  druckansicht?: boolean;
  /** Brotkrumen, wenn die Seite nicht unter /altbau-sanieren liegt. */
  pfad?: Kruemel[];
  /** Adresse der Seite, wenn sie nicht unter /altbau-sanieren liegt. */
  url?: string;
  /** Schema Article statt WebPage erzwingen (Standard nach Seitentyp). */
  artikel?: boolean;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(seite, pfad, url, artikel)) }}
      />

      <Header />

      <main
        className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6"
        {...(druckansicht ? { "data-druckansicht": "" } : {})}
      >
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-text-muted-strong">
          <ol className="flex flex-wrap items-center gap-1.5">
            {pfad.map((k, i) => {
              const letzter = i === pfad.length - 1;
              return (
                <li key={k.href} className="flex items-center gap-1.5">
                  {i > 0 && <span aria-hidden="true">›</span>}
                  {letzter ? (
                    <span aria-current="page" className="text-text">
                      {k.name}
                    </span>
                  ) : (
                    <Link href={k.href} className="transition-colors hover:text-primary-strong">
                      {k.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <article>
          {seite.bild && (
            <Image
              src={seite.bild}
              alt={seite.bildAlt ?? ""}
              width={1376}
              height={768}
              preload
              sizes="(min-width: 768px) 720px, 100vw"
              className="mb-8 h-auto w-full rounded-2xl"
            />
          )}
          <h1 className="text-text">{seite.titel}</h1>
          {/* Gleiche Quelle wie article:modified_time und dateModified */}
          <StandDatum datum={seite.stand} />
          <div className="mt-6">{children}</div>
        </article>

        {unterhalb}

        <BaumaerkteVorOrt />

        <RedaktionsBox />
      </main>

      <Footer />
    </>
  );
}

/** Liste "Mehr zum Thema" mit den übrigen Seiten des Bereichs. */
export function MehrZumThema({ seiten }: { seiten: Seite[] }) {
  if (seiten.length === 0) return null;
  return (
    <section aria-labelledby="mehr-titel" className="mt-12 border-t border-stroke pt-8">
      <h2 id="mehr-titel" className="text-h4">
        Mehr zum Thema
      </h2>
      <ul className="mt-4 space-y-3">
        {seiten.map((s) => (
          <li key={s.slug}>
            <Link
              href={seitenUrl(s.slug)}
              className="font-bold text-text transition-colors hover:text-primary-strong"
            >
              {s.titel}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
