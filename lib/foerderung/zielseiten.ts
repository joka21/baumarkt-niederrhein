import type { ZielSeite } from "@/components/foerderrechner/Ergebnis";
import { ladeFoerderUebersicht, ladeFreigegebeneSeite, seitenUrl } from "@/lib/altbau";
import { FOERDERUNG_FREIGEGEBEN, FOERDERUNG_URL } from "@/lib/foerderung/sichtbarkeit";
import { freigegebeneStadtseiten, stadtseitenUrl } from "@/lib/staedte";

// Seiten für "Nächster Schritt" im Ergebnis – nur freigegebene, soweit sie existieren.
// Welche davon erscheinen, entscheidet passendeSeiten() in lib/foerderung/naechster-schritt.ts.
// Genutzt von /foerderrechner und der Startseite.
const ZIELSEITEN = [
  "energieberatung-isfp",
  "heizungsfoerderung-kfw-458",
  "daemmung-foerderung",
  "steuerbonus-35c",
  "solarpflicht-nrw",
  "fenster-lueftung",
  "checkliste",
];

export function zielSeiten(): ZielSeite[] {
  const uebersicht = FOERDERUNG_FREIGEGEBEN ? ladeFoerderUebersicht() : null;
  return [
    ...(uebersicht ? [{ slug: "foerderung", titel: uebersicht.titel, url: FOERDERUNG_URL }] : []),
    ...ZIELSEITEN.flatMap((slug) => {
      const seite = ladeFreigegebeneSeite(slug);
      return seite ? [{ slug, titel: seite.titel, url: seitenUrl(slug) }] : [];
    }),
  ];
}

/** Freigegebene Stadtseiten für den Verweis "in deiner Stadt" unter dem Ergebnis. */
export function zielStaedte(): { name: string; url: string }[] {
  return freigegebeneStadtseiten().map((s) => ({ name: s.name, url: stadtseitenUrl(s) }));
}
