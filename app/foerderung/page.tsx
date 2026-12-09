import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AltbauSeite, { MehrZumThema } from "@/components/AltbauSeite";
import MarkdownMitBausteinen from "@/components/MarkdownMitBausteinen";
import { altbauMetadata, bereichsSeiten, ladeFoerderUebersicht, ladeFreigegebeneSeite } from "@/lib/altbau";
import { FOERDERUNG_URL } from "@/lib/foerderung/sichtbarkeit";

// Übersicht aller Förderwege: Inhalt aus content/foerderung/uebersicht.md.
// Freigabe über `freigegeben` im Frontmatter (bis dahin noindex, nicht in Sitemap und Menü).

// Detailseiten zur Förderung zuerst, danach die übrigen Altbau-Seiten.
const DETAILSEITEN = [
  "heizungsfoerderung-kfw-458",
  "daemmung-foerderung",
  "steuerbonus-35c",
  "energieberatung-isfp",
  "fenster-lueftung",
  "solarpflicht-nrw",
];

export function generateMetadata(): Metadata {
  const seite = ladeFoerderUebersicht();
  return seite ? altbauMetadata(seite, FOERDERUNG_URL) : {};
}

export default function FoerderungSeite() {
  const seite = ladeFoerderUebersicht();
  if (!seite) notFound();

  const detail = DETAILSEITEN.flatMap((slug) => ladeFreigegebeneSeite(slug) ?? []);
  const weitere = [...detail, ...bereichsSeiten().filter((s) => !DETAILSEITEN.includes(s.slug))];

  return (
    <AltbauSeite
      seite={seite}
      url={FOERDERUNG_URL}
      artikel
      pfad={[
        { name: "Startseite", href: "/" },
        { name: seite.titel, href: FOERDERUNG_URL },
      ]}
      unterhalb={<MehrZumThema seiten={weitere} />}
    >
      <MarkdownMitBausteinen>{seite.inhalt}</MarkdownMitBausteinen>
    </AltbauSeite>
  );
}
