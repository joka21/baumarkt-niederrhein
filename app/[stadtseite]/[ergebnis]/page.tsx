import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ERGEBNISSE, type Ergebnis } from "@/lib/anfragen/konfiguration";
import { KONTAKT_EMAIL, mailtoLink } from "@/lib/kontakt";
import { GEWERKSEITEN, gewerkseiteNachPfad, gewerkseitenUrl } from "@/lib/gewerke";

// Ergebnisseiten des Anfrageformulars: /<gewerk-seite>/danke und /<gewerk-seite>/fehler.
// Nur für Gewerk-Seiten, statisch erzeugt, nie im Index.
export const dynamicParams = false;

// Beide Segmente hier erzeugen ("bottom up"): nur Gewerk-Seiten bekommen Ergebnisseiten.
export function generateStaticParams() {
  return GEWERKSEITEN.flatMap((s) => ERGEBNISSE.map((ergebnis) => ({ stadtseite: s.pfad, ergebnis })));
}

const TEXT = (gewerk: string, stadt: string): Record<Ergebnis, { titel: string; absatz: string }> => ({
  danke: {
    titel: "Danke, deine Anfrage ist angekommen",
    absatz: `Wir geben deine Anfrage an einen geprüften ${gewerk}betrieb aus ${stadt} weiter.`,
  },
  fehler: {
    titel: "Deine Anfrage konnte nicht gesendet werden",
    absatz:
      "Bitte prüfe deine Angaben und versuch es noch einmal. Wenn es wieder nicht klappt, schreib uns gern eine E-Mail.",
  },
});

export const metadata: Metadata = {
  title: "Anfrage",
  robots: { index: false, follow: false },
};

export default async function AnfrageErgebnis({
  params,
}: {
  params: Promise<{ stadtseite: string; ergebnis: string }>;
}) {
  const { stadtseite, ergebnis } = await params;
  const seite = gewerkseiteNachPfad(stadtseite);
  if (!seite || !ERGEBNISSE.includes(ergebnis as Ergebnis)) notFound();
  const text = TEXT(seite.gewerk, seite.stadt)[ergebnis as Ergebnis];

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 md:py-16">
        <h1>{text.titel}</h1>
        <p className="mt-6">{text.absatz}</p>
        {ergebnis === "fehler" && (
          <p className="mt-4">
            E-Mail:{" "}
            <a
              href={mailtoLink(`Anfrage ${seite.gewerk} ${seite.stadt}`)}
              className="text-primary-strong underline underline-offset-2 hover:opacity-80"
            >
              {KONTAKT_EMAIL}
            </a>
          </p>
        )}
        <Link
          href={ergebnis === "fehler" ? `${gewerkseitenUrl(seite)}#anfrage-formular` : gewerkseitenUrl(seite)}
          className="mt-8 inline-flex items-center justify-center rounded-full bg-primary-strong px-7 py-3.5 text-button text-surface transition-opacity hover:opacity-90"
        >
          Zurück zu {seite.gewerk} {seite.stadt}
        </Link>
      </main>
      <Footer />
    </>
  );
}
