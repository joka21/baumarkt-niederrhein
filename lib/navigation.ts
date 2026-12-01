import { freigegebeneStadtseiten, stadtseitenUrl } from "@/lib/staedte";
import { FOERDERRECHNER_OEFFENTLICH, FOERDERRECHNER_URL } from "@/lib/foerderung/sichtbarkeit";

export type NavLink = { label: string; href: string };

/**
 * Ziel des Menüpunkts "Baumärkte": bei genau einer freigegebenen Stadt direkt deren
 * Stadtseite, ab zwei Städten die Übersicht auf der Startseite (/#baumaerkte).
 * Ohne freigegebene Stadt gibt es den Menüpunkt nicht.
 */
export function baumaerkteZiel(): string | null {
  const staedte = freigegebeneStadtseiten();
  if (staedte.length === 0) return null;
  return staedte.length === 1 ? stadtseitenUrl(staedte[0]) : "/#baumaerkte";
}

// Hauptmenü für Kopf- und Fußzeile.
export function getHauptmenue(): NavLink[] {
  const baumaerkte = baumaerkteZiel();
  return [
    ...(baumaerkte ? [{ label: "Baumärkte", href: baumaerkte }] : []),
    { label: "Altbau sanieren", href: "/altbau-sanieren" },
    ...(FOERDERRECHNER_OEFFENTLICH ? [{ label: "Förderrechner", href: FOERDERRECHNER_URL }] : []),
    { label: "Ratgeber", href: "/ratgeber" },
    { label: "Über uns", href: "/ueber-uns" },
    { label: "Für Betriebe", href: "/fuer-anbieter" },
  ];
}
