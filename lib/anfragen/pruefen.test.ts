import { describe, expect, it } from "vitest";
import { pruefeAnfrage } from "./pruefen";

function formular(werte: Record<string, string>): FormData {
  const daten = new FormData();
  for (const [k, v] of Object.entries(werte)) daten.set(k, v);
  return daten;
}

const GUELTIG = {
  pfad: "dachdecker-krefeld",
  name: "Erika Muster",
  email: "erika@example.org",
  telefon: "",
  plz: "47803",
  anliegen: "Das Dach ist undicht und soll erneuert werden.",
  einwilligung: "ja",
  website: "",
};

describe("Anfrage prüfen", () => {
  it("nimmt eine vollständige Anfrage an, leeres Telefon wird null", () => {
    const ergebnis = pruefeAnfrage(formular(GUELTIG));
    expect(ergebnis).toEqual({
      ok: true,
      eingabe: {
        pfad: "dachdecker-krefeld",
        name: "Erika Muster",
        email: "erika@example.org",
        telefon: null,
        plz: "47803",
        anliegen: "Das Dach ist undicht und soll erneuert werden.",
      },
    });
  });

  it("ausgefülltes Köderfeld gilt als Spam", () => {
    expect(pruefeAnfrage(formular({ ...GUELTIG, website: "http://spam" }))).toEqual({
      ok: false,
      grund: "spam",
    });
  });

  it("ohne Einwilligung wird nichts angenommen", () => {
    const daten = formular(GUELTIG);
    daten.delete("einwilligung");
    expect(pruefeAnfrage(daten)).toEqual({ ok: false, grund: "einwilligung" });
  });

  it.each([
    ["plz", "4780"],
    ["plz", "47803a"],
    ["email", "keine-mail"],
    ["name", "E"],
    ["anliegen", "kurz"],
    ["telefon", "<script>"],
    ["pfad", ""],
  ])("ungültig: %s = %j", (feld, wert) => {
    expect(pruefeAnfrage(formular({ ...GUELTIG, [feld]: wert }))).toEqual({
      ok: false,
      grund: "ungueltig",
    });
  });
});
