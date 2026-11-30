import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StadtSeite from "@/components/StadtSeite";
import { AUTOR_NAME } from "@/lib/redaktion";
import { STADTSEITEN, stadtseiteNachPfad, stadtseitenUrl } from "@/lib/staedte";

// Stadtseiten /baumarkt-<stadt>, nur die in lib/staedte/index.ts eingetragenen.
// Alle anderen Adressen auf erster Ebene laufen wie bisher in die 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return STADTSEITEN.map((s) => ({ stadtseite: s.pfad }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ stadtseite: string }>;
}): Promise<Metadata> {
  const { stadtseite } = await params;
  const seite = stadtseiteNachPfad(stadtseite);
  if (!seite) return {};

  const url = stadtseitenUrl(seite);
  return {
    title: { absolute: seite.seoTitel },
    description: seite.seoBeschreibung,
    alternates: { canonical: url },
    // Bis zur Freigabe (freigegeben in der Datendatei) nicht in den Index.
    robots: { index: seite.freigegeben, follow: true },
    openGraph: {
      type: "article",
      locale: "de_DE",
      url,
      siteName: "Baumarkt Niederrhein",
      title: seite.seoTitel,
      description: seite.seoBeschreibung,
      images: [seite.bild],
      modifiedTime: seite.stand,
      authors: [AUTOR_NAME],
    },
    twitter: {
      card: "summary_large_image",
      title: seite.seoTitel,
      description: seite.seoBeschreibung,
      images: [seite.bild],
    },
  };
}

export default async function Stadtseite({
  params,
}: {
  params: Promise<{ stadtseite: string }>;
}) {
  const { stadtseite } = await params;
  const seite = stadtseiteNachPfad(stadtseite);
  if (!seite) notFound();
  return <StadtSeite seite={seite} />;
}
