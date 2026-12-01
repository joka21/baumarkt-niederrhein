import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GewerkSeite from "@/components/GewerkSeite";
import StadtSeite from "@/components/StadtSeite";
import { GEWERKSEITEN, gewerkseiteNachPfad, gewerkseitenUrl, istIndexierbar } from "@/lib/gewerke";
import { AUTOR_NAME } from "@/lib/redaktion";
import { STADTSEITEN, stadtseiteNachPfad, stadtseitenUrl } from "@/lib/staedte";

// Seiten auf erster Ebene aus Datendateien:
// - Stadtseiten /baumarkt-<stadt> (lib/staedte, Vorlage components/StadtSeite.tsx)
// - Gewerk-Seiten /<gewerk>-<stadt> (lib/gewerke, Vorlage components/GewerkSeite.tsx)
// Alle anderen Adressen auf erster Ebene laufen wie bisher in die 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...STADTSEITEN.map((s) => ({ stadtseite: s.pfad })),
    ...GEWERKSEITEN.map((s) => ({ stadtseite: s.pfad })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ stadtseite: string }>;
}): Promise<Metadata> {
  const { stadtseite } = await params;

  const gewerk = gewerkseiteNachPfad(stadtseite);
  if (gewerk) {
    const url = gewerkseitenUrl(gewerk);
    return {
      title: { absolute: gewerk.seoTitel },
      description: gewerk.seoBeschreibung,
      alternates: { canonical: url },
      // Erst indexieren, wenn freigegeben und keine [OFFEN: …]-Platzhalter mehr im Text.
      robots: { index: istIndexierbar(gewerk), follow: true },
      openGraph: {
        type: "article",
        locale: "de_DE",
        url,
        siteName: "Baumarkt Niederrhein",
        title: gewerk.seoTitel,
        description: gewerk.seoBeschreibung,
        modifiedTime: gewerk.stand,
        authors: [AUTOR_NAME],
      },
      twitter: {
        card: "summary_large_image",
        title: gewerk.seoTitel,
        description: gewerk.seoBeschreibung,
      },
    };
  }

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
  const gewerk = gewerkseiteNachPfad(stadtseite);
  if (gewerk) return <GewerkSeite seite={gewerk} />;
  const seite = stadtseiteNachPfad(stadtseite);
  if (!seite) notFound();
  return <StadtSeite seite={seite} />;
}
