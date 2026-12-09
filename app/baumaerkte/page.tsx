import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { mailtoLink } from "@/lib/kontakt";
import { BASE_URL } from "@/lib/redaktion";
import { BAUMAERKTE_META } from "@/lib/seiten";
import {
  freigegebeneStadtseiten,
  STADTSEITEN,
  stadtseiteKurzinfo,
  stadtseitenUrl,
} from "@/lib/staedte";
import { BAUMAERKTE_URL } from "@/lib/weiterleitungen";

// Übersicht aller Stadtseiten, Ziel des Menüpunkts "Baumärkte" und des alten
// Kategorie-Filters /?kategorie=… (lib/weiterleitungen.ts).
// Verlinkt nur freigegebene Städte; Entwürfe stehen ohne Link unter "In Vorbereitung".

export const metadata: Metadata = {
  title: { absolute: BAUMAERKTE_META.titel },
  description: BAUMAERKTE_META.beschreibung,
  alternates: { canonical: BAUMAERKTE_URL },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: BAUMAERKTE_URL,
    siteName: "Baumarkt Niederrhein",
    title: BAUMAERKTE_META.titel,
    description: BAUMAERKTE_META.beschreibung,
  },
};

const TEXTLINK = "text-primary-strong underline underline-offset-2 hover:opacity-80";

export default function Baumaerkte() {
  const staedte = freigegebeneStadtseiten();
  const inVorbereitung = STADTSEITEN.filter((s) => !s.freigegeben).map((s) => s.name);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: `${BASE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Baumärkte",
            item: `${BASE_URL}${BAUMAERKTE_URL}`,
          },
        ],
      },
      ...(staedte.length > 0
        ? [
            {
              "@type": "ItemList",
              name: "Baumärkte nach Stadt",
              numberOfItems: staedte.length,
              itemListElement: staedte.map((s, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: `Baumarkt ${s.name}`,
                url: `${BASE_URL}${stadtseitenUrl(s)}`,
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-text-muted-strong">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="transition-colors hover:text-primary-strong">
                Startseite
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <span aria-current="page" className="text-text">
                Baumärkte
              </span>
            </li>
          </ol>
        </nav>

        <h1 className="text-text">Baumärkte am Niederrhein</h1>
        <p className="mt-6 text-lg leading-relaxed text-text">
          Baumärkte und Fachmärkte nach Stadt, mit Adresse und Öffnungszeiten. Wir tragen nur
          Märkte ein, deren Angaben wir auf der Website des Marktes geprüft haben.
        </p>

        {staedte.length > 0 && (
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {staedte.map((stadt) => {
              const info = stadtseiteKurzinfo(stadt);
              return (
                <li key={stadt.slug}>
                  <Link
                    href={stadtseitenUrl(stadt)}
                    className="flex h-full items-start justify-between gap-3 rounded-2xl border border-stroke p-6 text-text transition-colors hover:border-primary-strong hover:text-primary-strong"
                  >
                    <span>
                      <span className="block text-h5">Baumarkt {stadt.name}</span>
                      {info && (
                        <span className="mt-1 block text-body-sm text-text-muted-strong">
                          {info}
                        </span>
                      )}
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        {inVorbereitung.length > 0 && (
          <section aria-labelledby="vorbereitung-titel" className="mt-12 border-t border-stroke pt-8">
            <h2 id="vorbereitung-titel">In Vorbereitung</h2>
            <p className="mt-4">
              Für diese Städte prüfen wir gerade die Angaben: {inVorbereitung.join(", ")}.
            </p>
          </section>
        )}

        <p className="mt-12 rounded-2xl border border-stroke p-6 text-body-sm text-text-muted-strong">
          Angaben ohne Gewähr. Dein Markt fehlt oder etwas stimmt nicht?{" "}
          <a href={mailtoLink("Fehler melden: Baumärkte")} className={TEXTLINK}>
            Schreib uns
          </a>
          . Du hast einen Handwerksbetrieb?{" "}
          <Link href="/fuer-anbieter" className={TEXTLINK}>
            Für Betriebe
          </Link>
        </p>
      </main>

      <Footer />
    </>
  );
}
