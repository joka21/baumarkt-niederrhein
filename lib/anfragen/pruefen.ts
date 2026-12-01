// Prüfung der Formulareingaben. Ohne Server- oder Pfad-Abhängigkeiten, damit testbar
// (lib/anfragen/pruefen.test.ts). Die Grenzen gelten zusätzlich zu den HTML-Attributen im
// Formular, weil diese im Browser umgangen werden können.

export type AnfrageEingabe = {
  pfad: string;
  name: string;
  email: string;
  telefon: string | null;
  plz: string;
  anliegen: string;
};

export type Pruefergebnis =
  | { ok: true; eingabe: AnfrageEingabe }
  | { ok: false; grund: "spam" | "einwilligung" | "ungueltig" };

/** Name des versteckten Köderfelds. Menschen sehen es nicht, Bots füllen es oft aus. */
export const KOEDERFELD = "website";

export const GRENZEN = {
  name: { min: 2, max: 200 },
  email: { max: 254 },
  telefon: { max: 50 },
  anliegen: { min: 10, max: 5000 },
} as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PLZ = /^\d{5}$/;
const TELEFON = /^[0-9 +()/-]+$/;

/** Wert eines Textfelds, getrimmt; leer = "". Dateien und fehlende Felder ergeben "". */
function feld(daten: FormData, name: string): string {
  const wert = daten.get(name);
  return typeof wert === "string" ? wert.trim() : "";
}

export function pruefeAnfrage(daten: FormData): Pruefergebnis {
  if (feld(daten, KOEDERFELD) !== "") return { ok: false, grund: "spam" };
  if (feld(daten, "einwilligung") !== "ja") return { ok: false, grund: "einwilligung" };

  const eingabe: AnfrageEingabe = {
    pfad: feld(daten, "pfad"),
    name: feld(daten, "name"),
    email: feld(daten, "email"),
    telefon: feld(daten, "telefon") || null,
    plz: feld(daten, "plz"),
    anliegen: feld(daten, "anliegen"),
  };

  const gueltig =
    eingabe.pfad !== "" &&
    eingabe.name.length >= GRENZEN.name.min &&
    eingabe.name.length <= GRENZEN.name.max &&
    eingabe.email.length <= GRENZEN.email.max &&
    EMAIL.test(eingabe.email) &&
    (eingabe.telefon === null ||
      (eingabe.telefon.length <= GRENZEN.telefon.max && TELEFON.test(eingabe.telefon))) &&
    PLZ.test(eingabe.plz) &&
    eingabe.anliegen.length >= GRENZEN.anliegen.min &&
    eingabe.anliegen.length <= GRENZEN.anliegen.max;

  return gueltig ? { ok: true, eingabe } : { ok: false, grund: "ungueltig" };
}
