import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { artikelFuerStartseite, kategorien } from "@/lib/artikel";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ladeSeite, seitenUrl } from "@/lib/altbau";
import {
  FOERDERRECHNER_OEFFENTLICH,
  FOERDERRECHNER_URL,
  FOERDERUNG_FREIGEGEBEN,
  FOERDERUNG_URL,
} from "@/lib/foerderung/sichtbarkeit";
import {
  BASE_URL,
  BESCHREIBUNG,
  organisationSchema,
  personSchema,
  REDAKTION_NAME,
  UEBER_UNS_URL,
} from "@/lib/redaktion";
import { freigegebeneStadtseiten, stadtseiteKurzinfo, stadtseitenUrl } from "@/lib/staedte";
import { BAUMAERKTE_URL } from "@/lib/weiterleitungen";

// Statisch erzeugt, stündlich aktualisiert (ISR).
export const revalidate = 3600;

const TITEL = "Energetisch sanieren am Niederrhein: Förderung berechnen";

export const metadata: Metadata = {
  title: { absolute: TITEL },
  description: BESCHREIBUNG,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "/",
    siteName: "Baumarkt Niederrhein",
    title: TITEL,
    description: BESCHREIBUNG,
  },
  twitter: {
    card: "summary_large_image",
    title: TITEL,
    description: BESCHREIBUNG,
  },
};

// Themen der energetischen Sanierung, in der Reihenfolge, in der sie meist anstehen.
const THEMEN = [
  "energieberatung-isfp",
  "reihenfolge",
  "heizungsfoerderung-kfw-458",
  "fenster-lueftung",
  "solarpflicht-nrw",
  "kosten",
];

const BUTTON_PRIMAER =
  "inline-flex items-center justify-center gap-2 rounded-full bg-primary-strong px-7 py-3.5 text-button text-surface transition-opacity hover:opacity-90";
const BUTTON_SEKUNDAER =
  "inline-flex items-center justify-center gap-2 rounded-full border border-primary-strong px-7 py-3.5 text-button text-primary-strong transition-opacity hover:opacity-80";
const TEXTLINK = "text-button text-primary-strong transition-opacity hover:opacity-80";

export default async function Home() {
  const [artikel, kategorienData] = await Promise.all([
    artikelFuerStartseite(),
    kategorien(),
  ]);
  const themaName = new Map(kategorienData.map((k) => [k.slug, k.name]));
  const neueArtikel = artikel.slice(0, 6);
  const staedte = freigegebeneStadtseiten();
  const themen = THEMEN.flatMap((slug) => {
    const seite = ladeSeite(slug);
    return seite ? [{ slug, titel: seite.titel, url: seitenUrl(slug) }] : [];
  });

  // Siteweites Marken-Schema (Organization, Person, WebSite) mit stabilen @id-Ankern.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { ...organisationSchema, description: BESCHREIBUNG, areaServed: "Niederrhein" },
      personSchema,
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        url: `${BASE_URL}/`,
        name: "Baumarkt Niederrhein",
        inLanguage: "de-DE",
        publisher: { "@id": organisationSchema["@id"] },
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

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6">
        {/* 1. Einstieg */}
        <section aria-labelledby="einstieg" className="py-10 md:py-14">
          <div className="mx-auto max-w-3xl">
            <h1 id="einstieg">Energetisch sanieren am Niederrhein</h1>
            <p className="mt-4">
              Heizung tauschen, Dach dämmen, neue Fenster: Für vieles gibt es Geld von KfW und BAFA
              oder einen Steuervorteil.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {FOERDERRECHNER_OEFFENTLICH && (
                <Link href={FOERDERRECHNER_URL} className={BUTTON_PRIMAER}>
                  Förderung berechnen
                </Link>
              )}
              {/* Übersicht aller Förderwege, sobald freigegeben */}
              {FOERDERUNG_FREIGEGEBEN && (
                <Link href={FOERDERUNG_URL} className={BUTTON_SEKUNDAER}>
                  Förderung 2027 im Überblick
                </Link>
              )}
              <Link
                href="/altbau-sanieren"
                className={FOERDERRECHNER_OEFFENTLICH ? BUTTON_SEKUNDAER : BUTTON_PRIMAER}
              >
                Altbau sanieren
              </Link>
            </div>
          </div>
        </section>

        {/* 2. Reihenfolge und Plan */}
        <section
          aria-labelledby="altbau-titel"
          className="grid gap-8 border-t border-stroke py-12 md:py-16 lg:grid-cols-2 lg:items-center"
        >
          <div>
            <div className="max-w-3xl">
              <h2 id="altbau-titel">Erst der Plan, dann die Maßnahme</h2>
              <p className="mt-4">
                Dach, Dämmung, Fenster, Heizung, Solar: Bei einer energetischen Sanierung hängt mehr
                zusammen, als man zuerst denkt. Wer mit der falschen Arbeit beginnt, verschenkt
                Förderung oder muss später wieder aufmachen.
              </p>
              <p className="mt-4">
                Wir zeigen, welche Fragen du zuerst klären solltest, in welcher Reihenfolge du
                vorgehst und wie du Kosten und Förderung sinnvoll zusammen betrachtest. An einem
                Musterhaus von 1964 (Rechenmodell, kein echtes Haus) rechnen wir die
                Entscheidungen durch.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/altbau-sanieren" className={BUTTON_PRIMAER}>
                Altbau sanieren am Niederrhein
              </Link>
              <Link href="/altbau-sanieren/checkliste" className={BUTTON_SEKUNDAER}>
                35-Punkte-Checkliste ansehen
              </Link>
            </div>
          </div>
          <Image
            src="/bilder/startseite-altbau-sanieren-niederrhein.webp"
            alt="Gezeichnetes Klinkerhaus mit Gerüst und Solaranlage auf dem Dach, davor ein Paar mit einem Bauplan"
            width={1376}
            height={768}
            sizes="(min-width: 1024px) 600px, 100vw"
            className="h-auto w-full rounded-2xl"
          />
        </section>

        {/* 3. Themen der energetischen Sanierung */}
        {themen.length > 0 && (
          <section aria-labelledby="themen-titel" className="border-t border-stroke py-12 md:py-16">
            <h2 id="themen-titel">Die wichtigsten Fragen zur Sanierung</h2>
            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {themen.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={t.url}
                    className="flex h-full items-start justify-between gap-3 rounded-2xl border border-stroke p-6 text-text transition-colors hover:border-primary-strong hover:text-primary-strong"
                  >
                    <span className="text-h5">{t.titel}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 4. Neu im Ratgeber */}
        {neueArtikel.length > 0 && (
          <section aria-labelledby="neu-titel" className="border-t border-stroke py-12 md:py-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="neu-titel">Neu im Ratgeber</h2>
              <Link href="/ratgeber" className={TEXTLINK}>
                Alle Ratgeber →
              </Link>
            </div>
            <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {neueArtikel.map((a) => {
                const thema = a.kategorie_slug ? themaName.get(a.kategorie_slug) : undefined;
                return (
                  <li key={a.slug}>
                    <Link
                      href={`/ratgeber/${a.slug}`}
                      className="group flex h-full flex-col rounded-2xl border border-stroke p-6 transition-colors hover:border-primary-strong"
                    >
                      {thema && <p className="text-body-sm text-text-muted-strong">{thema}</p>}
                      <h3 className="mt-2 text-h5 group-hover:text-primary-strong">{a.titel}</h3>
                      {a.auszug && <p className="mt-2 line-clamp-3 text-body-sm">{a.auszug}</p>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* 5. Baumärkte nach Stadt – nur freigegebene Stadtseiten, dazu Link zur Übersicht. */}
        {staedte.length > 0 && (
          <section
            id="baumaerkte"
            aria-labelledby="baumaerkte-titel"
            className="scroll-mt-24 border-t border-stroke py-12 md:py-16"
          >
            <h2 id="baumaerkte-titel">Baumärkte in deiner Stadt</h2>
            <p className="mt-4 max-w-3xl">
              Bau- und Fachmärkte mit Adresse und Öffnungszeiten, dazu Hinweise zum Sanieren vor
              Ort. Wir tragen nur Märkte ein, deren Angaben wir geprüft haben.
            </p>
            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {staedte.map((stadt) => {
                const info = stadtseiteKurzinfo(stadt);
                return (
                  <li key={stadt.slug}>
                    <Link
                      href={stadtseitenUrl(stadt)}
                      className="flex h-full items-start justify-between gap-3 rounded-2xl border border-stroke p-6 text-text transition-colors hover:border-primary-strong hover:text-primary-strong"
                    >
                      <span>
                        <span className="block text-h5">Baumärkte in {stadt.name}</span>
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
            <Link href={BAUMAERKTE_URL} className={`mt-6 inline-block ${TEXTLINK}`}>
              Alle Städte im Überblick →
            </Link>
          </section>
        )}

        {/* 6. Wer hier schreibt */}
        <section aria-labelledby="redaktion-titel" className="border-t border-stroke py-12 md:py-16">
          <div className="max-w-3xl">
            <h2 id="redaktion-titel">Wer hier schreibt</h2>
            <p className="mt-4">
              Alle Texte und der Förderrechner kommen von der {REDAKTION_NAME} aus Krefeld,
              verantwortet von Josef Kalenberg. Förderbeträge prüfen wir an den Vorgaben von KfW,
              BAFA und Finanzamt, jede Seite nennt ihren Stand.
            </p>
            <Link href={UEBER_UNS_URL} className={`mt-4 inline-block ${TEXTLINK}`}>
              Mehr über uns →
            </Link>
          </div>
        </section>

        {/* 7. Für Betriebe */}
        <section aria-labelledby="betriebe-titel" className="py-12 md:py-16">
          <div className="rounded-2xl bg-dark-surface p-8 text-surface md:p-12">
            <h2 id="betriebe-titel" className="text-h3">
              Du führst einen Betrieb am Niederrhein?
            </h2>
            <p className="mt-4 max-w-2xl">
              Handwerksbetriebe und Händler aus der Region können sich bei uns eintragen.
            </p>
            <Link href="/fuer-anbieter" className={`mt-6 ${BUTTON_PRIMAER}`}>
              Betrieb vormerken
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
