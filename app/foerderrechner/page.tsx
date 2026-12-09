import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import Foerderrechner from "@/components/foerderrechner/Foerderrechner";
import { QuellenHinweis } from "@/components/foerderrechner/Ergebnis";
import { TEXTLINK } from "@/components/foerderrechner/stil";
import {
  FOERDERRECHNER_OEFFENTLICH,
  FOERDERRECHNER_URL,
  FOERDERUNG_FREIGEGEBEN,
  FOERDERUNG_URL,
} from "@/lib/foerderung/sichtbarkeit";
import { STAND_DER_REGELN } from "@/lib/foerderung/parameter";
import { zielSeiten, zielStaedte } from "@/lib/foerderung/zielseiten";

import { FOERDERRECHNER_META } from "@/lib/seiten";

const TITEL = FOERDERRECHNER_META.titel;
const BESCHREIBUNG = FOERDERRECHNER_META.beschreibung;

export const metadata: Metadata = {
  title: { absolute: TITEL },
  description: BESCHREIBUNG,
  alternates: { canonical: FOERDERRECHNER_URL },
  // Bis zur Freigabe nicht in Suchmaschinen (Schalter in lib/foerderung/sichtbarkeit.ts).
  robots: { index: FOERDERRECHNER_OEFFENTLICH, follow: true },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: FOERDERRECHNER_URL,
    siteName: "Baumarkt Niederrhein",
    title: TITEL,
    description: BESCHREIBUNG,
    images: ["/opengraph-image"],
  },
};

export default function FoerderrechnerSeite() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        <h1 className="text-text">Förderrechner: Was bekommst du für deine Sanierung?</h1>
        <p className="mt-4 text-text">
          Heizung tauschen, Dach dämmen, neue Fenster: Für vieles gibt es Geld von KfW und BAFA
          oder einen Steuervorteil. Beantworte ein paar kurze Fragen, wir schätzen, was für dich
          drin ist. Deine Angaben bleiben in deinem Browser.
        </p>
        <noscript>
          <p className="mt-6 rounded-xl border border-stroke p-4 text-text">
            Der Rechner braucht JavaScript. Bitte schalte es für diese Seite ein.
          </p>
        </noscript>
        <Foerderrechner seiten={zielSeiten()} staedte={zielStaedte()} />
        <QuellenHinweis stand={STAND_DER_REGELN} />
        {FOERDERUNG_FREIGEGEBEN && (
          <p className="mt-6 text-text">
            Alle Förderwege mit Bedingungen im Überblick:{" "}
            <Link href={FOERDERUNG_URL} className={TEXTLINK}>
              Förderung für die Sanierung in NRW
            </Link>
          </p>
        )}
      </main>
      <Footer />
    </>
  );
}
