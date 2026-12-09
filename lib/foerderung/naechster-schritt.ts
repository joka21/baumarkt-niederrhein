// "Nächster Schritt" unter dem Ergebnis des Förderrechners: welche Ratgeber passen zu den
// Antworten? Reine Funktion, die Seitenliste kommt von zielSeiten() (nur freigegebene Seiten).

import type { Massnahme } from "./fragen";

export type Seitenverweis = { slug: string; titel: string; url: string };

const DAEMMUNG: Massnahme[] = ["dach", "fassade", "decke"];

/** Passt die Seite zu den gewählten Maßnahmen und zum Ergebnis? */
function passt(slug: string, massnahmen: Massnahme[], mitSteuer: boolean): boolean {
  switch (slug) {
    case "heizungsfoerderung-kfw-458":
      return massnahmen.includes("heizung");
    case "daemmung-foerderung":
      return massnahmen.some((m) => DAEMMUNG.includes(m));
    case "fenster-lueftung":
      return massnahmen.includes("fenster");
    case "solarpflicht-nrw":
      return massnahmen.includes("dach");
    case "steuerbonus-35c":
      return mitSteuer;
    default:
      // Übersicht, Energieberatung und Checkliste passen immer.
      return true;
  }
}

/** Passende Seiten in der Reihenfolge der Liste. mitSteuer: Das Ergebnis zeigt den Steuerweg. */
export function passendeSeiten<T extends Seitenverweis>(
  seiten: T[],
  massnahmen: Massnahme[],
  mitSteuer: boolean
): T[] {
  return seiten.filter((s) => passt(s.slug, massnahmen, mitSteuer));
}
