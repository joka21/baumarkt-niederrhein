import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { mailtoLink } from "@/lib/kontakt";
import { FOERDERRECHNER_OEFFENTLICH, FOERDERRECHNER_URL } from "@/lib/foerderung/sichtbarkeit";
import {
  BASE_URL,
  organisationSchema,
  personSchema,
  REDAKTION_NAME,
  UEBER_UNS_URL,
  VERANTWORTLICH,
} from "@/lib/redaktion";

const BESCHREIBUNG =
  "Wer hinter Baumarkt Niederrhein steht: die Redaktion aus Krefeld, verantwortet von Josef Kalenberg. So entstehen unsere Texte zu Förderung, Altbau und energetischer Sanierung.";

export const metadata: Metadata = {
  title: "Über uns",
  description: BESCHREIBUNG,
  alternates: { canonical: UEBER_UNS_URL },
};

const TEXTLINK = "text-primary-strong underline underline-offset-2 hover:opacity-80";

export default function UeberUns() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        url: `${BASE_URL}${UEBER_UNS_URL}`,
        name: "Über uns",
        description: BESCHREIBUNG,
        inLanguage: "de-DE",
        isPartOf: { "@id": `${BASE_URL}/#website` },
        about: { "@id": organisationSchema["@id"] },
        mainEntity: { "@id": personSchema["@id"] },
      },
      organisationSchema,
      personSchema,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: `${BASE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Über uns", item: `${BASE_URL}${UEBER_UNS_URL}` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
                Über uns
              </span>
            </li>
          </ol>
        </nav>

        <h1 className="text-text">Über uns</h1>
        <p className="mt-4 text-lg font-medium text-text">
          Baumarkt Niederrhein erklärt, wie du ein Haus am Niederrhein energetisch sanierst: welche
          Förderung es gibt, in welcher Reihenfolge du vorgehst und womit du bei den Kosten rechnen
          musst.
        </p>

        <section aria-labelledby="wer" className="mt-12">
          <h2 id="wer" className="text-h4">
            Wer hier schreibt
          </h2>
          <p className="mt-3 leading-relaxed text-text">
            Alle Texte erscheinen unter dem Namen <strong>{REDAKTION_NAME}</strong>. Verantwortlich
            dafür ist {VERANTWORTLICH.name} aus {VERANTWORTLICH.ort}. Er schreibt und prüft die
            Ratgeber, pflegt die Förderregeln im Rechner und beantwortet Fragen und Hinweise von
            Leserinnen und Lesern. Baumarkt Niederrhein ist ein Projekt vom{" "}
            <a href="https://krefelder-laden.de" className={TEXTLINK}>
              Krefelder Laden
            </a>
            .
          </p>
        </section>

        <section aria-labelledby="wie" className="mt-12">
          <h2 id="wie" className="text-h4">
            Wie unsere Texte entstehen
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-text">
            <li>
              Förderbeträge und Bedingungen richten sich nach den Vorgaben von KfW, BAFA und dem
              Einkommensteuergesetz. Jede Seite und der Förderrechner nennen ihren Stand.
            </li>
            <li>
              Kosten sind Richtwerte oder Rechenbeispiele, keine Angebote. Unser Beispielhaus von
              1964 ist ein Rechenmodell, kein echtes Bauprojekt.
            </li>
            <li>
              Wir ersetzen keine Energieberatung, Statik oder Fachplanung. Wo es darauf ankommt,
              sagen wir das dazu.
            </li>
            <li>
              Findest du einen Fehler oder hat sich eine Regel geändert, korrigieren wir den Text
              und passen das Datum an.
            </li>
          </ul>
        </section>

        <section aria-labelledby="team-frueher" className="mt-12">
          <h2 id="team-frueher" className="text-h4">
            Und die Tiere?
          </h2>
          <p className="mt-3 leading-relaxed text-text">
            Früher standen hier sechs erfundene Tierfiguren als Autoren. Wir haben sie in den
            Ruhestand geschickt: Wer sich über Förderung und Sanierung informiert, soll wissen,
            wer wirklich hinter den Texten steht.
          </p>
        </section>

        <section aria-labelledby="kontakt" className="mt-12">
          <h2 id="kontakt" className="text-h4">
            Kontakt
          </h2>
          <p className="mt-3 leading-relaxed text-text">
            <a href={mailtoLink("Frage an die Redaktion")} className={TEXTLINK}>
              Schreib uns
            </a>
            , wenn dir ein Thema fehlt oder etwas nicht stimmt. Anschrift und Telefon findest du im{" "}
            <Link href="/impressum" className={TEXTLINK}>
              Impressum
            </Link>
            .
          </p>
          <p className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
            {FOERDERRECHNER_OEFFENTLICH && (
              <Link href={FOERDERRECHNER_URL} className={TEXTLINK}>
                Zum Förderrechner
              </Link>
            )}
            <Link href="/altbau-sanieren" className={TEXTLINK}>
              Altbau sanieren am Niederrhein
            </Link>
            <Link href="/ratgeber" className={TEXTLINK}>
              Alle Ratgeber
            </Link>
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}
