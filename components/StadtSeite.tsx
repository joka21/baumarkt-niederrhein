import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RedaktionsBox from "@/components/RedaktionsBox";
import StandDatum from "@/components/StandDatum";
import { ladeFoerderUebersicht, ladeFreigegebeneSeite, seitenUrl } from "@/lib/altbau";
import { mailtoLink } from "@/lib/kontakt";
import {
  FOERDERRECHNER_OEFFENTLICH,
  FOERDERRECHNER_URL,
  FOERDERUNG_FREIGEGEBEN,
  FOERDERUNG_URL,
} from "@/lib/foerderung/sichtbarkeit";
import { BASE_URL } from "@/lib/redaktion";
import { FOERDERRECHNER_META } from "@/lib/seiten";
import {
  fachmaerkteNachKategorie,
  freigegebeneNachbarn,
  maerkteNachStadtteil,
  nurGeprueft,
  samstagsAmLaengsten,
  SCHEMA_TAG,
  stadtseitenUrl,
  stadtteilAnker,
  tageText,
} from "@/lib/staedte";
import { BAUMAERKTE_URL } from "@/lib/weiterleitungen";
import type {
  Baumarkt,
  FachmarktKategorie,
  Oeffnungszeit,
  Stadtseite,
} from "@/lib/staedte/typen";

const TEXTLINK = "text-primary-strong underline underline-offset-2 hover:opacity-80";

// Solaranlagen-Verordnung NRW, Quelle für den Stichtag der Solarpflicht (FAQ).
const SAN_VO_NRW =
  "https://recht.nrw.de/lrgv/rechtsverordnung/19062024-verordnung-zur-umsetzung-der-solaranlagen-pflicht-nach-ss-42a-und-ss/";
const ABSCHNITT = "mt-12 border-t border-stroke pt-8";

// Bestehende Ratgeber, auf die jede Stadtseite verweist (Titel aus den Markdown-Dateien).
// Nur freigegebene Seiten erscheinen; Entwürfe kommen nach ihrer Freigabe von selbst dazu.
const RATGEBER_SLUGS = [
  "reihenfolge",
  "heizungsfoerderung-kfw-458",
  "daemmung-foerderung",
  "steuerbonus-35c",
  "solarpflicht-nrw",
  "checkliste",
];

type Link_ = { titel: string; url: string; beschreibung: string };

function ratgeberLinks(): Link_[] {
  const altbau = RATGEBER_SLUGS.flatMap((slug) => {
    const seite = ladeFreigegebeneSeite(slug);
    return seite
      ? [{ titel: seite.titel, url: seitenUrl(slug), beschreibung: seite.seoBeschreibung }]
      : [];
  });
  const uebersicht = FOERDERUNG_FREIGEGEBEN ? ladeFoerderUebersicht() : null;
  const foerderung = uebersicht
    ? [{ titel: uebersicht.titel, url: FOERDERUNG_URL, beschreibung: uebersicht.seoBeschreibung }]
    : [];
  return FOERDERRECHNER_OEFFENTLICH
    ? [
        ...foerderung,
        {
          titel: "Förderrechner",
          url: FOERDERRECHNER_URL,
          beschreibung: FOERDERRECHNER_META.beschreibung,
        },
        ...altbau,
      ]
    : [...foerderung, ...altbau];
}

function marktAnker(markt: Baumarkt, index: number): string {
  return `markt-${index + 1}`;
}

function adresse(markt: Pick<Baumarkt, "strasse" | "plz" | "ort">): string {
  return `${markt.strasse}, ${markt.plz} ${markt.ort}`;
}

/**
 * Link zur Adresssuche auf OpenStreetMap. Datenschutzfreundlich: Auf unserer Seite wird
 * keine Karte geladen, erst der Klick öffnet openstreetmap.org.
 */
function kartenLink(markt: Pick<Baumarkt, "strasse" | "plz" | "ort">): string {
  return `https://www.openstreetmap.org/search?query=${encodeURIComponent(adresse(markt))}`;
}

const DATUM = new Intl.DateTimeFormat("de-DE", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-12-01" → "01.12.2026" */
function datumText(iso: string): string {
  return DATUM.format(new Date(`${iso}T12:00:00Z`));
}

function Zeiten({ zeiten }: { zeiten: Oeffnungszeit[] }) {
  return zeiten.map((o) => (
    <span key={`${o.tage.join()}-${o.von}`} className="block">
      {tageText(o.tage)} {o.von}–{o.bis} Uhr
    </span>
  ));
}

/** Kachel für einen Baumarkt oder Fachmarkt im Stadtgebiet. */
function MarktKarte({ markt, id }: { markt: Baumarkt & { hinweis?: string }; id: string }) {
  return (
    <li id={id} className="scroll-mt-24 rounded-2xl border border-stroke p-6">
      <h3 className="text-h5">{markt.name}</h3>
      {/* Nicht belegte Angaben bleiben leer und erscheinen nicht. */}
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-body-sm">
        <dt className="text-text-muted-strong">Adresse</dt>
        <dd>{adresse(markt)}</dd>
        {markt.stadtteil && (
          <>
            <dt className="text-text-muted-strong">Stadtteil</dt>
            <dd>{markt.stadtteil}</dd>
          </>
        )}
        {(markt.oeffnungszeiten.length > 0 || markt.hinweis) && (
          <>
            <dt className="text-text-muted-strong">Geöffnet</dt>
            <dd>
              <Zeiten zeiten={markt.oeffnungszeiten} />
              {markt.hinweis && <span className="block">{markt.hinweis}</span>}
            </dd>
          </>
        )}
        {markt.sortiment && (
          <>
            <dt className="text-text-muted-strong">Sortiment</dt>
            <dd>{markt.sortiment}</dd>
          </>
        )}
        {markt.telefon && (
          <>
            <dt className="text-text-muted-strong">Telefon</dt>
            <dd>{markt.telefon}</dd>
          </>
        )}
      </dl>
      <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-body-sm">
        <a href={markt.website} rel="noopener" className={TEXTLINK}>
          Website von {markt.name}
        </a>
        <a href={kartenLink(markt)} rel="noopener nofollow" className={TEXTLINK}>
          Auf der Karte (OpenStreetMap)
        </a>
      </p>
    </li>
  );
}

// Wie die Kategorien in Fließtext heißen ("Wo finde ich in Krefeld …?").
const KATEGORIE_IM_SATZ: Record<FachmarktKategorie, string> = {
  Baustoffe: "Baustoffe",
  Holz: "Holz",
  Fliesen: "Fliesen",
  Bad: "eine Badausstellung",
  "Boden & Renovierung": "Boden- und Renovierungsbedarf",
  Farben: "Farben",
};

/** "a", "a oder b", "a, b oder c" */
function aufzaehlung(teile: string[], wort: "und" | "oder"): string {
  return teile.length < 2 ? (teile[0] ?? "") : `${teile.slice(0, -1).join(", ")} ${wort} ${teile.at(-1)}`;
}

/** Eintrag der Stadtteil-Übersicht; kategorie nur bei Fachmärkten. */
type StadtteilEintrag = Pick<Baumarkt, "name" | "strasse" | "stadtteil"> & {
  anker: string;
  kategorie?: FachmarktKategorie;
};

function fachmarktAnker(index: number): string {
  return `fachmarkt-${index + 1}`;
}

// Strukturierte Daten: Brotkrumen und, sobald es geprüfte Märkte gibt, eine Liste von HardwareStores.
function jsonLd(seite: Stadtseite, maerkte: Baumarkt[]) {
  const url = `${BASE_URL}${stadtseitenUrl(seite)}`;
  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Startseite", item: `${BASE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Baumärkte", item: `${BASE_URL}${BAUMAERKTE_URL}` },
      { "@type": "ListItem", position: 3, name: `Baumarkt ${seite.name}`, item: url },
    ],
  };

  const liste =
    maerkte.length > 0
      ? [
          {
            "@type": "ItemList",
            name: `Baumärkte in ${seite.name}`,
            numberOfItems: maerkte.length,
            itemListElement: maerkte.map((m, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "HardwareStore",
                name: m.name,
                url: m.website,
                ...(m.telefon ? { telephone: m.telefon } : {}),
                address: {
                  "@type": "PostalAddress",
                  streetAddress: m.strasse,
                  postalCode: m.plz,
                  addressLocality: m.ort,
                  addressCountry: "DE",
                },
                openingHoursSpecification: m.oeffnungszeiten.map((o) => ({
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: o.tage.map((t) => SCHEMA_TAG[t]),
                  opens: o.von,
                  closes: o.bis,
                })),
              },
            })),
          },
        ]
      : [];

  return { "@context": "https://schema.org", "@graph": [breadcrumb, ...liste] };
}

function Frage({ frage, children }: { frage: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <h3 className="text-h5">{frage}</h3>
      <div className="mt-2">{children}</div>
    </div>
  );
}

/** Seitenrahmen für alle Stadtseiten /baumarkt-<stadt>. Zeigt nur geprüfte Einträge. */
export default function StadtSeite({ seite }: { seite: Stadtseite }) {
  const maerkte = nurGeprueft(seite.maerkte);
  const programme = nurGeprueft(seite.foerderprogramme);
  const beratung = nurGeprueft(seite.energieberatung);
  const anker = new Map(maerkte.map((m, i) => [m, marktAnker(m, i)]));
  const fachmaerkte = nurGeprueft(seite.fachmaerkte);
  const fachKategorien = fachmaerkteNachKategorie(fachmaerkte);
  const fachAnker = new Map(
    fachKategorien.flatMap(([, liste]) => liste).map((f, i) => [f, fachmarktAnker(i)])
  );
  // Übersicht nach Stadtteil: geprüfte Baumärkte und Fachmärkte, ohne Umland.
  const stadtteile = maerkteNachStadtteil<StadtteilEintrag>([
    ...maerkte.map((m) => ({ ...m, anker: anker.get(m)! })),
    ...fachKategorien
      .flatMap(([, liste]) => liste)
      .map((f) => ({ ...f, anker: fachAnker.get(f)! })),
  ]);
  const umland = nurGeprueft(seite.umland);
  const ratgeber = ratgeberLinks();
  const solar = ladeFreigegebeneSeite("solarpflicht-nrw");
  const heizung = ladeFreigegebeneSeite("heizungsfoerderung-kfw-458");
  const isfp = ladeFreigegebeneSeite("energieberatung-isfp");
  const samstag = samstagsAmLaengsten(maerkte);
  const nachbarn = freigegebeneNachbarn(seite);
  // Sprungmarken nach Typ, nur für Abschnitte mit Einträgen.
  const sprungmarken = [
    { anker: "maerkte-titel", text: "Baumärkte", anzahl: maerkte.length },
    { anker: "fachmaerkte-titel", text: "Fachmärkte", anzahl: fachmaerkte.length },
    { anker: "umland-titel", text: "Umland", anzahl: umland.length },
  ].filter((s) => s.anzahl > 0);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(seite, maerkte)) }}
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
              <Link href={BAUMAERKTE_URL} className="transition-colors hover:text-primary-strong">
                Baumärkte
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <span aria-current="page" className="text-text">
                Baumarkt {seite.name}
              </span>
            </li>
          </ol>
        </nav>

        <article>
          <Image
            src={seite.bild}
            alt={seite.bildAlt}
            width={1376}
            height={768}
            preload
            sizes="(min-width: 768px) 720px, 100vw"
            className="mb-8 h-auto w-full rounded-2xl"
          />
          <h1 className="text-text">{seite.h1}</h1>
          <StandDatum datum={seite.stand} />

          {/* a) Einleitung */}
          {seite.einleitung.map((absatz) => (
            <p key={absatz} className="mt-6 text-lg leading-relaxed text-text">
              {absatz}
            </p>
          ))}

          {/* Sprungmarken nach Typ (Baumarkt, Fachmarkt, Umland) */}
          {sprungmarken.length > 1 && (
            <nav aria-label="Märkte nach Typ" className="mt-6">
              <ul className="flex flex-wrap gap-2">
                {sprungmarken.map((s) => (
                  <li key={s.anker}>
                    <a
                      href={`#${s.anker}`}
                      className="inline-block rounded-full border border-stroke px-4 py-1.5 text-body-sm text-text transition-colors hover:border-primary-strong hover:text-primary-strong"
                    >
                      {s.text} ({s.anzahl})
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* b) Baumärkte */}
          <section aria-labelledby="maerkte-titel" className={ABSCHNITT}>
            <h2 id="maerkte-titel" className="scroll-mt-24">Baumärkte in {seite.name}</h2>
            {maerkte.length === 0 ? (
              <p className="mt-4">
                Die Liste der Baumärkte in {seite.name} ist im Aufbau. Wir tragen nur Märkte ein,
                deren Adresse und Öffnungszeiten wir geprüft haben.
              </p>
            ) : (
              <ul className="mt-6 space-y-4">
                {maerkte.map((m) => (
                  <MarktKarte key={anker.get(m)} markt={m} id={anker.get(m)!} />
                ))}
              </ul>
            )}
          </section>

          {/* c) Nach Stadtteil: geprüfte Bau- und Fachmärkte, Fachmärkte mit Kategorie */}
          {stadtteile.length > 0 && (
            <section aria-labelledby="stadtteile-titel" className={ABSCHNITT}>
              <h2 id="stadtteile-titel">Märkte nach Stadtteil</h2>
              <nav aria-label="Stadtteile" className="mt-4">
                <ul className="flex flex-wrap gap-2">
                  {stadtteile.map(([stadtteil]) => (
                    <li key={stadtteil}>
                      <a
                        href={`#${stadtteilAnker(stadtteil)}`}
                        className="inline-block rounded-full border border-stroke px-4 py-1.5 text-body-sm text-text transition-colors hover:border-primary-strong hover:text-primary-strong"
                      >
                        {stadtteil}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              {stadtteile.map(([stadtteil, liste]) => (
                <div key={stadtteil} id={stadtteilAnker(stadtteil)} className="mt-6 scroll-mt-24">
                  <h3 className="text-h5">{stadtteil}</h3>
                  <ul className="mt-2 list-disc pl-5">
                    {liste.map((m) => (
                      <li key={m.anker}>
                        <a href={`#${m.anker}`} className={TEXTLINK}>
                          {m.name}
                        </a>
                        , {m.strasse}
                        {m.kategorie && (
                          <span className="ml-2 inline-block rounded-full border border-stroke px-2 py-0.5 text-body-sm text-text-muted-strong">
                            Fachmarkt {m.kategorie}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          )}

          {/* c2) Fachmärkte im Stadtgebiet, nach Kategorie. Nicht in FAQ-Baumarktliste und JSON-LD. */}
          {fachmaerkte.length > 0 && (
            <section aria-labelledby="fachmaerkte-titel" className={ABSCHNITT}>
              <h2 id="fachmaerkte-titel" className="scroll-mt-24">Fachmärkte in {seite.name}</h2>
              <p className="mt-4">
                Fachhandel in {seite.name}, nach Sortiment geordnet. Wir tragen nur Fachmärkte ein,
                deren Adresse und Öffnungszeiten wir geprüft haben.
              </p>
              {fachKategorien.map(([kategorie, liste]) => (
                <div key={kategorie} className="mt-6">
                  <h3 className="text-h5">{kategorie}</h3>
                  <ul className="mt-4 space-y-4">
                    {liste.map((f) => (
                      <MarktKarte key={fachAnker.get(f)} markt={f} id={fachAnker.get(f)!} />
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          )}

          {/* c3) Baumärkte im Umland: Ketten ohne Markt im Stadtgebiet */}
          {umland.length > 0 && (
            <section aria-labelledby="umland-titel" className={ABSCHNITT}>
              <h2 id="umland-titel" className="scroll-mt-24">Baumärkte im Umland</h2>
              <p className="mt-4">
                Diese Ketten haben keinen Markt in {seite.name}, aber in Nachbarstädten:
              </p>
              <ul className="mt-4 space-y-3">
                {umland.map((u) => (
                  <li key={u.website}>
                    <a href={u.website} rel="noopener" className={`font-bold ${TEXTLINK}`}>
                      {u.name}
                    </a>
                    <span className="block text-body-sm">{adresse(u)}</span>
                    {u.oeffnungszeiten.length > 0 && (
                      <span className="block text-body-sm">
                        <Zeiten zeiten={u.oeffnungszeiten} />
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* d) Sanieren in der Stadt */}
          <section aria-labelledby="sanieren-titel" className={ABSCHNITT}>
            <h2 id="sanieren-titel">Sanieren in {seite.name}</h2>

            {programme.length > 0 && (
              <>
                <h3 className="mt-6 text-h5">Förderprogramme in {seite.name}</h3>
                <ul className="mt-2 space-y-3">
                  {programme.map((p) => (
                    <li key={p.url}>
                      <a href={p.url} rel="noopener" className={`font-bold ${TEXTLINK}`}>
                        {p.titel}
                      </a>{" "}
                      <span className="text-text-muted-strong">({p.traeger})</span>
                      <p className="mt-1 text-body-sm">{p.beschreibung}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {beratung.length > 0 && (
              <>
                <h3 className="mt-6 text-h5">Energieberatung vor Ort</h3>
                <ul className="mt-2 space-y-3">
                  {beratung.map((b) => (
                    <li key={b.url}>
                      <a href={b.url} rel="noopener" className={`font-bold ${TEXTLINK}`}>
                        {b.name}
                      </a>
                      {b.adresse && <span className="block text-body-sm">{b.adresse}</span>}
                      <p className="mt-1 text-body-sm">{b.beschreibung}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h3 className="mt-6 text-h5">Unsere Ratgeber zur Sanierung</h3>
            <ul className="mt-2 space-y-3">
              {ratgeber.map((r) => (
                <li key={r.url}>
                  <Link href={r.url} className={`font-bold ${TEXTLINK}`}>
                    {r.titel}
                  </Link>
                  <p className="mt-1 text-body-sm">{r.beschreibung}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* e) Betriebe */}
          <section aria-labelledby="betriebe-titel" className={ABSCHNITT}>
            <h2 id="betriebe-titel">Betriebe aus {seite.name}</h2>
            <p className="mt-4">
              Hier stellen wir bald Handwerksbetriebe aus {seite.name} vor.{" "}
              <Link href="/fuer-anbieter" className={TEXTLINK}>
                Dein Betrieb fehlt? Jetzt eintragen
              </Link>
            </p>
          </section>

          {/* f) Häufige Fragen, Antworten nur aus geprüften Daten und unseren Ratgebern */}
          <section aria-labelledby="faq-titel" className={ABSCHNITT}>
            <h2 id="faq-titel">Häufige Fragen</h2>

            {maerkte.length > 0 && (
              <Frage frage={`Welche Baumärkte gibt es in ${seite.name}?`}>
                <p>
                  In unserer Liste stehen{" "}
                  {maerkte.map((m, i) => (
                    <span key={anker.get(m)}>
                      {i > 0 && (i === maerkte.length - 1 ? " und " : ", ")}
                      {m.name}
                      {m.stadtteil && ` (${m.stadtteil})`}
                    </span>
                  ))}
                  . Adressen und Öffnungszeiten findest du oben.
                </p>
              </Frage>
            )}

            {/* Nur aus den geprüften Öffnungszeiten der Baumärkte, ab zwei Märkten mit Samstag */}
            {samstag && (
              <Frage frage={`Welcher Baumarkt in ${seite.name} hat samstags am längsten offen?`}>
                <p>
                  {samstag.maerkte.length === samstag.verglichen
                    ? `${samstag.verglichen === 2 ? "Beide" : `Alle ${samstag.verglichen}`} Baumärkte in unserer Liste haben samstags bis ${samstag.bis} Uhr geöffnet: ${aufzaehlung(
                        samstag.maerkte.map((m) => m.name),
                        "und"
                      )}.`
                    : `Am längsten, bis ${samstag.bis} Uhr, hat samstags ${aufzaehlung(
                        samstag.maerkte.map((m) => m.name),
                        "und"
                      )} geöffnet.`}{" "}
                  Feiertage und Sonderöffnungszeiten stehen auf den Websites der Märkte.
                </p>
              </Frage>
            )}

            {/* Frage und Antwort nur aus den geprüften Fachmärkten */}
            {fachKategorien.length > 0 && (
              <Frage
                frage={`Wo finde ich in ${seite.name} ${aufzaehlung(
                  fachKategorien.map(([k]) => KATEGORIE_IM_SATZ[k]),
                  "oder"
                )}?`}
              >
                {fachKategorien.map(([kategorie, liste]) => (
                  <p key={kategorie} className="mt-2 first:mt-0">
                    {fachKategorien.length > 1 && `${kategorie}: `}
                    {liste.map((f, i) => (
                      <span key={fachAnker.get(f)}>
                        {i > 0 && (i === liste.length - 1 ? " und " : ", ")}
                        <a href={`#${fachAnker.get(f)}`} className={TEXTLINK}>
                          {f.name}
                        </a>
                        {f.stadtteil && ` (${f.stadtteil})`}
                      </span>
                    ))}
                    .
                  </p>
                ))}
              </Frage>
            )}

            <Frage frage={`Gibt es in ${seite.name} Förderung für die Sanierung?`}>
              <p>
                Ja. Die Förderprogramme des Bundes gelten auch in {seite.name}, etwa die{" "}
                {heizung ? (
                  <Link href={seitenUrl(heizung.slug)} className={TEXTLINK}>
                    KfW-Heizungsförderung 458
                  </Link>
                ) : (
                  "KfW-Heizungsförderung 458"
                )}{" "}
                für eine neue Heizung und der{" "}
                {isfp ? (
                  <Link href={seitenUrl(isfp.slug)} className={TEXTLINK}>
                    BAFA-Zuschuss für die Energieberatung
                  </Link>
                ) : (
                  "BAFA-Zuschuss für die Energieberatung"
                )}
                .
                {programme.length > 0 && (
                  <>
                    {" "}
                    Dazu kommen in {seite.name}:{" "}
                    {programme.map((p) => `${p.titel} (${p.traeger})`).join(", ")}.
                  </>
                )}
                {FOERDERRECHNER_OEFFENTLICH && (
                  <>
                    {" "}
                    Was für dein Haus drin ist, zeigt der{" "}
                    <Link href={FOERDERRECHNER_URL} className={TEXTLINK}>
                      Förderrechner
                    </Link>
                    .
                  </>
                )}
              </p>
            </Frage>

            <Frage frage={`Muss ich in ${seite.name} bei einer Dachsanierung Solar einbauen?`}>
              {/* Wortlaut nach content/altbau-sanieren/solarpflicht-nrw.md, Stichtag nach SAN-VO NRW */}
              <p>
                In NRW gilt seit 2026 bei vollständiger Erneuerung der Dachhaut eines
                Bestandsgebäudes grundsätzlich eine Solarpflicht, wenn die gesetzlich festgelegten
                Voraussetzungen erfüllt sind. Die Solaranlagen-Verordnung NRW gilt für „Gebäude,
                bei denen die vollständige Erneuerung der Dachhaut nach dem 1. Januar 2026 begonnen
                wird“ (
                <a href={SAN_VO_NRW} rel="noopener" className={TEXTLINK}>
                  recht.nrw.de
                </a>
                ). Für Neubauten gelten eigene, bereits früher eingeführte Stichtage.
                {solar && (
                  <>
                    {" "}
                    Mehr dazu:{" "}
                    <Link href={seitenUrl(solar.slug)} className={TEXTLINK}>
                      {solar.titel}
                    </Link>
                  </>
                )}
              </p>
            </Frage>

            <Frage frage={`Wo bekomme ich in ${seite.name} eine Energieberatung?`}>
              {beratung.length > 0 ? (
                <p>
                  Vor Ort zum Beispiel bei {beratung.map((b) => b.name).join(", ")}. Für den
                  BAFA-Zuschuss muss die Beraterin oder der Berater in der
                  Energieeffizienz-Expertenliste der dena geführt sein.
                </p>
              ) : (
                <p>
                  Für den BAFA-Zuschuss muss die Beraterin oder der Berater in der
                  Energieeffizienz-Expertenliste der dena unter „Wohngebäude“ geführt sein, und
                  eine Begehung vor Ort ist Pflicht.
                  {isfp && (
                    <>
                      {" "}
                      Was die Beratung bringt:{" "}
                      <Link href={seitenUrl(isfp.slug)} className={TEXTLINK}>
                        {isfp.titel}
                      </Link>
                    </>
                  )}
                </p>
              )}
            </Frage>
          </section>

          {/* g) Weitere Städte: nur freigegebene Stadtseiten, dazu die Übersicht */}
          <section aria-labelledby="staedte-titel" className={ABSCHNITT}>
            <h2 id="staedte-titel">Baumärkte in anderen Städten</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {nachbarn.map((n) => (
                <li key={n.slug}>
                  <Link
                    href={stadtseitenUrl(n)}
                    className="inline-block rounded-full border border-stroke px-4 py-1.5 text-body-sm text-text transition-colors hover:border-primary-strong hover:text-primary-strong"
                  >
                    Baumarkt {n.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={BAUMAERKTE_URL}
                  className="inline-block rounded-full border border-stroke px-4 py-1.5 text-body-sm text-text transition-colors hover:border-primary-strong hover:text-primary-strong"
                >
                  Alle Städte
                </Link>
              </li>
            </ul>
          </section>

          {/* h) Haftungshinweis und Fehlermeldung */}
          <p className="mt-12 rounded-2xl border border-stroke p-6 text-body-sm text-text-muted-strong">
            Angaben ohne Gewähr, Stand: {datumText(seite.stand)}. Öffnungszeiten können sich
            ändern, an Feiertagen gelten oft andere Zeiten. Etwas stimmt nicht oder ein Markt
            fehlt?{" "}
            <a href={mailtoLink(`Fehler melden: Baumarkt ${seite.name}`)} className={TEXTLINK}>
              Fehler melden
            </a>
          </p>
        </article>

        <RedaktionsBox />
      </main>

      <Footer />
    </>
  );
}
