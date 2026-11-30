import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { artikelFuerStartseite, kategorien } from "@/lib/artikel";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Foerderrechner from "@/components/foerderrechner/Foerderrechner";
import { ladeSeite, seitenUrl } from "@/lib/altbau";
import { FOERDERRECHNER_OEFFENTLICH, FOERDERRECHNER_URL } from "@/lib/foerderung/sichtbarkeit";
import { zielSeiten } from "@/lib/foerderung/zielseiten";
import {
  BASE_URL,
  BESCHREIBUNG,
  organisationSchema,
  personSchema,
  REDAKTION_NAME,
  UEBER_UNS_URL,
} from "@/lib/redaktion";
import { getLiveStaedte } from "@/lib/staedte";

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
  const staedte = getLiveStaedte();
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
        {/* 1. Einstieg mit Förderrechner */}
        <section aria-labelledby="einstieg" className="py-10 md:py-14">
          <div className="mx-auto max-w-3xl">
            <h1 id="einstieg">Energetisch sanieren am Niederrhein</h1>
            <p className="mt-4">
              Heizung tauschen, Dach dämmen, neue Fenster: Für vieles gibt es Geld von KfW und BAFA
              oder einen Steuervorteil. Rechne hier in ein paar Fragen aus, was für dein Haus drin
              ist. Deine Angaben bleiben in deinem Browser.
            </p>

            {FOERDERRECHNER_OEFFENTLICH ? (
              <>
                <noscript>
                  <p className="mt-6 rounded-xl border border-stroke p-4 text-text">
                    Der Förderrechner braucht JavaScript. Bitte schalte es für diese Seite ein.
                  </p>
                </noscript>
                <Foerderrechner seiten={zielSeiten()} />
                <p className="mt-4 text-body-sm text-text-muted-strong">
                  Der Rechner auch als eigene Seite:{" "}
                  <Link href={FOERDERRECHNER_URL} className={TEXTLINK}>
                    Förderrechner
                  </Link>
                </p>
              </>
            ) : (
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/altbau-sanieren" className={BUTTON_PRIMAER}>
                  Altbau sanieren am Niederrhein
                </Link>
              </div>
            )}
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
                Beispielhaus von 1964 spielen wir die Entscheidungen durch.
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

        {/* 5. Baumärkte nach Stadt – nur wenn mindestens eine Stadt live ist */}
        {staedte.length > 0 && (
          <section
            id="baumaerkte"
            aria-labelledby="baumaerkte-titel"
            className="scroll-mt-24 border-t border-stroke py-12 md:py-16"
          >
            <h2 id="baumaerkte-titel">Baumärkte in deiner Stadt</h2>
            <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {staedte.map((stadt) => (
                <li key={stadt.slug}>
                  <Link
                    href={`/baumaerkte/${stadt.slug}`}
                    className="flex h-full items-center justify-between gap-2 rounded-2xl border border-stroke p-5 text-text transition-colors hover:border-primary-strong hover:text-primary-strong"
                  >
                    <span className="font-bold">{stadt.name}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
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
