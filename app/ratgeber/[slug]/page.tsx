import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { andereArtikel, artikelNachSlug, artikelSlugs } from "@/lib/artikel";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BaumaerkteVorOrt from "@/components/BaumaerkteVorOrt";
import RedaktionsBox from "@/components/RedaktionsBox";
import StandDatum from "@/components/StandDatum";
import MarkdownMitBausteinen from "@/components/MarkdownMitBausteinen";
import { AUTOR_NAME, autorenSchema, BASE_URL, REDAKTION_NAME, UEBER_UNS_URL } from "@/lib/redaktion";

const datumFormat = new Intl.DateTimeFormat("de-DE", { dateStyle: "long" });

function formatDatum(wert: string | null): string | null {
  if (!wert) return null;
  const datum = new Date(wert);
  return Number.isNaN(datum.getTime()) ? null : datumFormat.format(datum);
}

// Statisch erzeugt, stündlich aktualisiert (ISR); neue Artikel werden beim ersten Aufruf erzeugt.
export const revalidate = 3600;

export async function generateStaticParams() {
  const zeilen = await artikelSlugs();
  return zeilen.map((a) => ({ slug: a.slug }));
}

const ladeArtikel = artikelNachSlug;

/** Stand eines Artikels: letzte Änderung, sonst Veröffentlichung. Quelle für Meta-Tag, Schema und Anzeige. */
function standVon(artikel: { aktualisiert_am: string | null; veroeffentlicht_am: string | null }) {
  return artikel.aktualisiert_am ?? artikel.veroeffentlicht_am;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artikel = await ladeArtikel(slug);
  if (!artikel) return { title: "Artikel nicht gefunden" };

  // seo_titel (max. 60 Zeichen) wird ohne Suffix verwendet.
  const titel = artikel.seo_titel || artikel.titel;
  const beschreibung = artikel.seo_beschreibung || artikel.auszug || undefined;
  const stand = standVon(artikel);

  return {
    title: artikel.seo_titel ? { absolute: artikel.seo_titel } : artikel.titel,
    description: beschreibung,
    alternates: { canonical: `/ratgeber/${slug}` },
    openGraph: {
      type: "article",
      locale: "de_DE",
      url: `/ratgeber/${slug}`,
      siteName: "Baumarkt Niederrhein",
      title: titel,
      description: beschreibung,
      // explizit setzen, sonst greift der siteweite Fallback nicht
      images: artikel.cover_url ? [artikel.cover_url] : ["/opengraph-image"],
      ...(artikel.veroeffentlicht_am ? { publishedTime: artikel.veroeffentlicht_am } : {}),
      ...(stand ? { modifiedTime: stand } : {}),
      authors: [AUTOR_NAME],
    },
  };
}

export default async function ArtikelSeite({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artikel = await ladeArtikel(slug);
  if (!artikel) notFound();

  const veroeffentlicht = formatDatum(artikel.veroeffentlicht_am);
  const stand = standVon(artikel);
  // Bis zu drei verwandte Artikel: gleiches Gewerk zuerst.
  const andereData = await andereArtikel(slug);
  const verwandt = andereData
    .map((a) => ({
      ...a,
      punkte: artikel.kategorie_slug && a.kategorie_slug === artikel.kategorie_slug ? 1 : 0,
    }))
    .sort((a, b) => b.punkte - a.punkte)
    .slice(0, 3);

  // Strukturierte Daten (BlogPosting + BreadcrumbList) – wiederverwendet das
  // bereits geladene artikel, kein zusaetzlicher Query.
  const articleUrl = `${BASE_URL}/ratgeber/${slug}`;
  const cover = artikel.cover_url ?? "/opengraph-image";
  const articleImage = cover.startsWith("/") ? `${BASE_URL}${cover}` : cover;

  const blogPosting = {
    "@type": "BlogPosting",
    headline: artikel.titel,
    url: articleUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
    image: articleImage,
    inLanguage: "de-DE",
    isPartOf: { "@id": `${BASE_URL}/#website` },
    // Autor ist Josef Kalenberg, Herausgeber die Organisation Baumarkt Niederrhein.
    ...autorenSchema,
    ...((artikel.seo_beschreibung || artikel.auszug)
      ? { description: artikel.seo_beschreibung || artikel.auszug }
      : {}),
    ...(artikel.veroeffentlicht_am
      ? { datePublished: artikel.veroeffentlicht_am }
      : {}),
    ...(stand ? { dateModified: stand } : {}),
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Startseite", item: `${BASE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Ratgeber", item: `${BASE_URL}/ratgeber` },
      { "@type": "ListItem", position: 3, name: artikel.titel, item: articleUrl },
    ],
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [blogPosting, breadcrumb],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        {/* Sichtbare Breadcrumb – spiegelt das JSON-LD BreadcrumbList */}
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-text-muted-strong">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="transition-colors hover:text-primary-strong">
                Startseite
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <Link
                href="/ratgeber"
                className="transition-colors hover:text-primary-strong"
              >
                Ratgeber
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <span aria-current="page" className="text-text">
                {artikel.titel}
              </span>
            </li>
          </ol>
        </nav>

        <article>
          {artikel.cover_url && (
            <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl">
              <Image
                src={artikel.cover_url}
                alt={artikel.titel}
                fill
                preload
                sizes="(min-width: 768px) 720px, 100vw"
                className="object-cover"
              />
            </div>
          )}

          <h1 className="text-text">
            {artikel.titel}
          </h1>

          {/* Gleiche Quelle wie article:modified_time und dateModified */}
          <StandDatum datum={stand} />

          <p className="mt-1 text-body-sm text-text-muted-strong">
            <Link href={UEBER_UNS_URL} className="transition-colors hover:text-primary-strong">
              {REDAKTION_NAME}
            </Link>
            {veroeffentlicht && artikel.veroeffentlicht_am && (
              <>
                {" · Veröffentlicht am "}
                <time dateTime={artikel.veroeffentlicht_am}>{veroeffentlicht}</time>
              </>
            )}
          </p>

          {artikel.auszug && (
            <p className="mt-6 text-lg leading-relaxed text-text">
              {artikel.auszug}
            </p>
          )}

          <div className="mt-6">
            <MarkdownMitBausteinen>{artikel.inhalt}</MarkdownMitBausteinen>
          </div>

          <BaumaerkteVorOrt />
          <RedaktionsBox />
        </article>

        {verwandt.length > 0 && (
          <section aria-labelledby="verwandt-titel" className="mt-12 border-t border-stroke pt-8">
            <h2 id="verwandt-titel" className="text-h4">
              Weitere Ratgeber
            </h2>
            <ul className="mt-4 space-y-3">
              {verwandt.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/ratgeber/${a.slug}`}
                    className="font-bold text-text transition-colors hover:text-primary-strong"
                  >
                    {a.titel}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
