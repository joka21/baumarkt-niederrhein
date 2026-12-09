import {
  FOERDERRECHNER_OEFFENTLICH,
  FOERDERRECHNER_URL,
  FOERDERUNG_FREIGEGEBEN,
  FOERDERUNG_URL,
} from "@/lib/foerderung/sichtbarkeit";
import { BAUMAERKTE_URL } from "@/lib/weiterleitungen";

export type NavLink = { label: string; href: string };

// Hauptmenü für Kopf- und Fußzeile. "Baumärkte" zeigt auf die Übersicht aller Städte.
// "Förderung" erscheint erst, wenn die Übersicht /foerderung freigegeben ist.
export function getHauptmenue(): NavLink[] {
  return [
    { label: "Baumärkte", href: BAUMAERKTE_URL },
    { label: "Altbau sanieren", href: "/altbau-sanieren" },
    ...(FOERDERUNG_FREIGEGEBEN ? [{ label: "Förderung", href: FOERDERUNG_URL }] : []),
    ...(FOERDERRECHNER_OEFFENTLICH ? [{ label: "Förderrechner", href: FOERDERRECHNER_URL }] : []),
    { label: "Ratgeber", href: "/ratgeber" },
    { label: "Über uns", href: "/ueber-uns" },
    { label: "Für Betriebe", href: "/fuer-anbieter" },
  ];
}
