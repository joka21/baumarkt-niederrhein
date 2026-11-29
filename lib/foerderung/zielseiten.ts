import type { ZielSeite } from "@/components/foerderrechner/Ergebnis";
import { ladeSeite, seitenUrl } from "@/lib/altbau";

// Vorhandene Altbau-Seiten für "Nächste Schritte" im Ergebnis – nur, soweit sie existieren.
// Genutzt von /foerderrechner und der Startseite.
const ZIELSEITEN = [
  "energieberatung-isfp",
  "heizungsfoerderung-kfw-458",
  "solarpflicht-nrw",
  "fenster-lueftung",
  "checkliste",
];

export function zielSeiten(): ZielSeite[] {
  return ZIELSEITEN.flatMap((slug) => {
    const seite = ladeSeite(slug);
    return seite ? [{ slug, titel: seite.titel, url: seitenUrl(slug) }] : [];
  });
}
