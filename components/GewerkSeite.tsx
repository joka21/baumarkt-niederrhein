import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Markdown from "@/components/Markdown";
import RedaktionsBox from "@/components/RedaktionsBox";
import { sendeAnfrage } from "@/lib/anfragen/aktion";
import { ANFRAGEN_AKTIV } from "@/lib/anfragen/konfiguration";
import { GRENZEN, KOEDERFELD } from "@/lib/anfragen/pruefen";
import { FORMULAR_GESPERRT, gewerkseitenUrl, nurText } from "@/lib/gewerke";
import type { GewerkSeite as GewerkSeiteDaten, Partnerbetrieb } from "@/lib/gewerke/typen";
import { BASE_URL } from "@/lib/redaktion";
import { nurGeprueft, stadtseiteNachPfad, stadtseitenUrl } from "@/lib/staedte";

// Vorlage für alle Gewerk-Seiten /<gewerk>-<stadt>. Inhalte kommen aus lib/gewerke/<datei>.ts.
// Reiner Server-Code ohne Bild und ohne Client-JavaScript (PageSpeed).

const TEXTLINK = "text-primary-strong underline underline-offset-2 hover:opacity-80";
const ABSCHNITT = "mt-12 border-t border-stroke pt-8";
const FELD =
  "mt-1 block w-full rounded-xl border border-stroke bg-surface px-4 py-2.5 text-body text-text disabled:opacity-60";

function jsonLd(seite: GewerkSeiteDaten, stadtseite: { name: string; url: string } | null) {
  const url = `${BASE_URL}${gewerkseitenUrl(seite)}`;
  const kette = [
    { name: "Startseite", item: `${BASE_URL}/` },
    ...(stadtseite ? [{ name: stadtseite.name, item: `${BASE_URL}${stadtseite.url}` }] : []),
    { name: `${seite.gewerk} ${seite.stadt}`, item: url },
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: kette.map((k, i) => ({ "@type": "ListItem", position: i + 1, ...k })),
      },
      {
        "@type": "FAQPage",
        mainEntity: seite.faq.map((f) => ({
          "@type": "Question",
          name: f.frage,
          acceptedAnswer: { "@type": "Answer", text: nurText(f.antwort) },
        })),
      },
    ],
  };
}

function PartnerKarte({ partner }: { partner: Partnerbetrieb }) {
  return (
    <li className="rounded-2xl border border-stroke p-6">
      <p className="inline-block rounded-full border border-stroke px-2 py-0.5 text-body-sm font-bold uppercase tracking-wide text-text-muted-strong">
        Anzeige · Partner
      </p>
      <h3 className="mt-3 text-h5">{partner.name}</h3>
      <p className="mt-1 text-body-sm">{partner.adresse}</p>
      {partner.telefon && <p className="text-body-sm">Telefon: {partner.telefon}</p>}
      {partner.website && (
        <a
          href={partner.website}
          rel="noopener sponsored"
          className={`mt-2 inline-block text-body-sm ${TEXTLINK}`}
        >
          Website von {partner.name}
        </a>
      )}
    </li>
  );
}

/**
 * Anfrageformular, Versand über die Server-Action lib/anfragen/aktion.ts (ohne Client-JS).
 * Solange ANFRAGEN_AKTIV false ist, sind alle Felder gesperrt und das Formular hat kein
 * action-Ziel; die Server-Action lehnt zusätzlich selbst ab.
 */
function AnfrageFormular({ seite }: { seite: GewerkSeiteDaten }) {
  const gesperrt = !ANFRAGEN_AKTIV;
  return (
    <form
      id="anfrage-formular"
      action={gesperrt ? undefined : sendeAnfrage}
      className="mt-6 scroll-mt-24 rounded-2xl border border-stroke p-6"
    >
      <h3 className="text-h5">Deine Anfrage für einen {seite.gewerk}betrieb in {seite.stadt}</h3>
      {gesperrt && (
        <p role="note" className="mt-3 rounded-xl bg-secondary p-4 text-body-sm text-text">
          {FORMULAR_GESPERRT}
        </p>
      )}
      <fieldset disabled={gesperrt} className="mt-4 space-y-4">
        <legend className="sr-only">Deine Angaben</legend>
        <input type="hidden" name="pfad" value={seite.pfad} />
        {/* Köderfeld gegen Bots: für Menschen unsichtbar, muss leer bleiben */}
        <div aria-hidden="true" className="hidden">
          <label>
            Website
            <input name={KOEDERFELD} type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <label className="block text-body-sm font-bold">
          Name
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={GRENZEN.name.min}
            maxLength={GRENZEN.name.max}
            className={FELD}
          />
        </label>
        <label className="block text-body-sm font-bold">
          E-Mail
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={GRENZEN.email.max}
            className={FELD}
          />
        </label>
        <label className="block text-body-sm font-bold">
          Telefon <span className="font-normal text-text-muted-strong">(freiwillig)</span>
          <input
            name="telefon"
            type="tel"
            autoComplete="tel"
            maxLength={GRENZEN.telefon.max}
            className={FELD}
          />
        </label>
        <label className="block text-body-sm font-bold">
          Postleitzahl des Hauses
          <input
            name="plz"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            pattern="[0-9]{5}"
            required
            className={FELD}
          />
        </label>
        <label className="block text-body-sm font-bold">
          Worum geht es?
          <textarea
            name="anliegen"
            rows={4}
            required
            minLength={GRENZEN.anliegen.min}
            maxLength={GRENZEN.anliegen.max}
            className={FELD}
          />
        </label>
        <label className="flex items-start gap-3 text-body-sm">
          <input
            name="einwilligung"
            type="checkbox"
            value="ja"
            required
            className="mt-1 size-4 shrink-0"
          />
          <span>
            {seite.anfrage.einwilligung} Mehr dazu in der{" "}
            <Link href="/datenschutz" className={TEXTLINK}>
              Datenschutzerklärung
            </Link>
            .
          </span>
        </label>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-primary-strong px-7 py-3.5 text-button text-surface transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Anfrage senden
        </button>
      </fieldset>
    </form>
  );
}

/** Seitenrahmen für alle Gewerk-Seiten /<gewerk>-<stadt>. */
export default function GewerkSeite({ seite }: { seite: GewerkSeiteDaten }) {
  const stadt = seite.stadtseitePfad ? stadtseiteNachPfad(seite.stadtseitePfad) : null;
  // Brotkrume zur Stadtseite nur, wenn diese live ist.
  const stadtseite =
    stadt && stadt.freigegeben ? { name: `Baumarkt ${stadt.name}`, url: stadtseitenUrl(stadt) } : null;
  const partner = nurGeprueft(seite.anfrage.partner);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(seite, stadtseite)) }}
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
            {stadtseite && (
              <>
                <li aria-hidden="true">›</li>
                <li>
                  <Link href={stadtseite.url} className="transition-colors hover:text-primary-strong">
                    {stadtseite.name}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">›</li>
            <li>
              <span aria-current="page" className="text-text">
                {seite.gewerk} {seite.stadt}
              </span>
            </li>
          </ol>
        </nav>

        <article>
          <h1 className="text-text">{seite.h1}</h1>
          <p className="mt-3 text-body-sm text-text-muted-strong">
            Zuletzt geprüft: <time dateTime={seite.stand.slice(0, 7)}>{seite.zuletztGeprueft}</time>
          </p>

          <div className="text-lg">
            <Markdown>{seite.einleitung}</Markdown>
          </div>

          {seite.abschnitte.map((a) => (
            <section key={a.id} id={a.id} aria-labelledby={`${a.id}-titel`} className={`${ABSCHNITT} scroll-mt-24`}>
              <h2 id={`${a.id}-titel`}>{a.titel}</h2>
              {a.stand && (
                <p className="mt-2 text-body-sm text-text-muted-strong">Stand: {a.stand}</p>
              )}
              <Markdown>{a.text}</Markdown>

              {a.quellen && a.quellen.length > 0 && (
                <div className="mt-6">
                  <p className="text-body-sm font-bold">Quellen</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-body-sm">
                    {a.quellen.map((q) => (
                      <li key={q.url}>
                        <a href={q.url} rel="noopener" className={TEXTLINK}>
                          {q.titel}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {a.hinweisLink && (
                <div className="mt-6 rounded-2xl bg-secondary p-6">
                  {a.hinweisLink.beschreibung && <p>{a.hinweisLink.beschreibung}</p>}
                  <Link
                    href={a.hinweisLink.href}
                    className="mt-4 inline-flex items-center justify-center rounded-full bg-primary-strong px-7 py-3.5 text-button text-surface transition-opacity hover:opacity-90"
                  >
                    {a.hinweisLink.text}
                  </Link>
                </div>
              )}
            </section>
          ))}

          {/* Kosten: nur allgemeiner Text, danach zum Anfrageformular */}
          <section id="kosten" aria-labelledby="kosten-titel" className={`${ABSCHNITT} scroll-mt-24`}>
            <h2 id="kosten-titel">{seite.kosten.titel}</h2>
            <Markdown>{seite.kosten.text}</Markdown>
            <a
              href="#anfrage-formular"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-primary-strong px-7 py-3.5 text-button text-surface transition-opacity hover:opacity-90"
            >
              Zum Anfrageformular
            </a>
          </section>

          {/* Anfrage: Partnerbetriebe (Anzeige) und Formular */}
          <section id="anfrage" aria-labelledby="anfrage-titel" className={`${ABSCHNITT} scroll-mt-24`}>
            <h2 id="anfrage-titel">{seite.anfrage.titel}</h2>
            <Markdown>{seite.anfrage.text}</Markdown>
            {partner.length > 0 && (
              <p className="mt-4 text-body-sm text-text-muted-strong">
                Einträge von Partnerbetrieben sind als „Anzeige“ gekennzeichnet.
              </p>
            )}
            {partner.length > 0 && (
              <ul className="mt-6 space-y-4">
                {partner.map((p) => (
                  <PartnerKarte key={p.name} partner={p} />
                ))}
              </ul>
            )}
            <AnfrageFormular seite={seite} />
            <p className="mt-4 text-body-sm">
              Du führst selbst einen {seite.gewerk}betrieb in {seite.stadt}?{" "}
              <Link href="/fuer-anbieter" className={TEXTLINK}>
                Betrieb vormerken lassen
              </Link>
            </p>
          </section>

          {/* Häufige Fragen, auch als FAQPage im JSON-LD */}
          <section id="faq" aria-labelledby="faq-titel" className={`${ABSCHNITT} scroll-mt-24`}>
            <h2 id="faq-titel">Häufige Fragen</h2>
            {seite.faq.map((f) => (
              <div key={f.frage} className="mt-6">
                <h3 className="text-h5">{f.frage}</h3>
                <Markdown>{f.antwort}</Markdown>
              </div>
            ))}
          </section>
        </article>

        <RedaktionsBox />
      </main>

      <Footer />
    </>
  );
}
