// Testfälle aus der Prüfung vom 09.12.2026 gegen die offiziellen Quellen
// (Richtlinie BEG EM vom 17. August 2026, BAnz AT 27.08.2026 B1, KfW 458, BAFA, § 35c EStG, NRW.BANK).
import { describe, expect, it } from "vitest";
import type { Antworten } from "./fragen";
import { passendeSeiten } from "./naechster-schritt";
import { NRW_BANK, QUELLEN, STAND_DER_REGELN, wertAm } from "./parameter";
import { rechnen } from "./rechnen";
import { vermittlungsLink } from "./sichtbarkeit";

function ergebnis(a: Antworten, datum: string) {
  const e = rechnen(a, datum);
  if (e.art !== "ergebnis") throw new Error(`Erwartet Ergebnis, bekommen: ${e.art}`);
  return e;
}

const oelSelbst = (kosten: number, e6: Antworten["e6"], e7?: boolean): Antworten => ({
  e1: "selbst",
  e2: "alt",
  e3: ["heizung"],
  e4: kosten,
  e5: "fossil",
  e5b: true,
  e6,
  e7,
});

describe("KfW 458: Stichtag 1. Februar 2027 (BEG EM Nr. 8.3.1, 8.4.4)", () => {
  it("31.01.2027: 46 % von 28.000 € = 12.880 €", () => {
    const e = ergebnis(oelSelbst(30_000, "ueber60"), "2027-01-31");
    expect(e.heizung?.obergrenze).toBe(28_000);
    expect(e.heizung?.satz).toEqual({ von: 46, bis: 46 });
    expect(e.heizung?.zuschuss.bis).toBe(12_880);
  });

  it("01.02.2027: 42 % von 27.250 € = 11.445 € (Beispiel im Wärmepumpen-Ratgeber)", () => {
    const e = ergebnis(oelSelbst(30_000, "ueber60"), "2027-02-01");
    expect(e.heizung?.obergrenze).toBe(27_250);
    expect(e.heizung?.satz).toEqual({ von: 42, bis: 42 });
    expect(e.heizung?.zuschuss.bis).toBe(11_445);
  });

  it("Grundförderung und Einkommensbonus bleiben am 01.02.2027 gleich", () => {
    const vorher = ergebnis({ ...oelSelbst(20_000, "bis50"), e5: "andere", e5b: undefined }, "2027-01-31");
    const nachher = ergebnis({ ...oelSelbst(20_000, "bis50"), e5: "andere", e5b: undefined }, "2027-02-01");
    expect(vorher.heizung?.satz).toEqual({ von: 40, bis: 40 });
    expect(nachher.heizung?.satz).toEqual({ von: 40, bis: 40 });
  });
});

describe("KfW 458: Höchstsatz 70 % oder 80 % (BEG EM Nr. 8.4)", () => {
  it("bis 30.000 € ohne Kind: 80 %", () => {
    expect(ergebnis(oelSelbst(28_000, "bis30"), "2026-12-09").heizung?.satz.bis).toBe(80);
  });
  it("30.001 bis 40.000 € ohne Kind: 76 % gedeckelt auf 70 %", () => {
    expect(ergebnis(oelSelbst(28_000, "bis40", false), "2026-12-09").heizung?.satz.bis).toBe(70);
  });
  it("30.001 bis 40.000 € mit Kind (Familienzuschlag): 80 %", () => {
    expect(ergebnis(oelSelbst(28_000, "bis40", true), "2026-12-09").heizung?.satz.bis).toBe(80);
  });
  it("40.001 bis 50.000 € mit Kind: 30 + 16 + 30 = 76 %, gedeckelt auf 70 %", () => {
    expect(ergebnis(oelSelbst(28_000, "bis50", true), "2026-12-09").heizung?.satz.bis).toBe(70);
  });
  it("Vermietet: nur Grundförderung 30 %, auch bei alter Ölheizung", () => {
    const e = ergebnis({ e1: "vermietet", e2: "alt", e3: ["heizung"], e4: 28_000 }, "2026-12-09");
    expect(e.heizung?.satz).toEqual({ von: 30, bis: 30 });
    expect(e.steuer).toBeUndefined();
  });
});

describe("BAFA Gebäudehülle: iSFP-Bonus nur über 30.000 € (BEG EM Nr. 8.4.2)", () => {
  const huelle = (kosten: number, isfp: boolean): Antworten => ({
    e1: "selbst",
    e2: "mittel",
    e3: ["fassade"],
    e8: kosten,
    e9: isfp,
  });
  it("genau 30.000 € mit iSFP: kein Bonus, 4.500 €", () => {
    const e = ergebnis(huelle(30_000, true), "2026-12-09");
    expect(e.huelle?.bonusBasis).toBe(0);
    expect(e.huelle?.zuschuss).toBe(4_500);
  });
  it("40.000 € mit iSFP: 15 % + 5 % auf 10.000 € = 6.500 €", () => {
    expect(ergebnis(huelle(40_000, true), "2026-12-09").huelle?.zuschuss).toBe(6_500);
  });
  it("40.000 € ohne iSFP: gedeckelt auf 30.000 €, 4.500 €", () => {
    const e = ergebnis(huelle(40_000, false), "2026-12-09");
    expect(e.huelle?.obergrenze).toBe(30_000);
    expect(e.huelle?.zuschuss).toBe(4_500);
  });
});

describe("Steuerbonus § 35c: 7 / 7 / 6 %", () => {
  it("30.000 € Fenster, Haus älter als zehn Jahre: 2.100 + 2.100 + 1.800 = 6.000 €", () => {
    const e = ergebnis(
      { e1: "selbst", e2: "alt", e3: ["fenster"], e8: 30_000, e9: false },
      "2026-12-09"
    );
    expect(e.steuer?.bloecke[0].betrag).toBe(6_000);
    expect(e.steuer?.bloecke[0].jahre).toEqual([2_100, 2_100, 1_800]);
    expect(e.steuer?.bloecke[0].hoeher).toBe("steuer");
  });
});

describe("Stand und Quellen", () => {
  it("Stand der Regeln ist der Tag der Prüfung", () => {
    expect(STAND_DER_REGELN).toBe("2026-12-09");
  });
  it("nur offizielle Quellen (KfW, BAFA, BMWE, Gesetze, NRW.BANK)", () => {
    const erlaubt = ["www.kfw.de", "www.bafa.de", "www.energiewechsel.de", "www.bundesanzeiger.de", "www.gesetze-im-internet.de", "www.nrwbank.de"];
    for (const q of QUELLEN) expect(erlaubt).toContain(new URL(q.url).hostname);
  });
  it("NRW.BANK-Eigentumsförderung: Werte nur für 2026, für 2027 noch keine", () => {
    expect(wertAm(NRW_BANK.eigentumsfoerderung, "2026-12-31")).toBeDefined();
    expect(wertAm(NRW_BANK.eigentumsfoerderung, "2027-01-01")).toBeUndefined();
  });
});

describe("Nächster Schritt", () => {
  const seiten = [
    "foerderung",
    "energieberatung-isfp",
    "heizungsfoerderung-kfw-458",
    "daemmung-foerderung",
    "steuerbonus-35c",
    "solarpflicht-nrw",
    "fenster-lueftung",
    "checkliste",
  ].map((slug) => ({ slug, titel: slug, url: `/${slug}` }));
  const slugs = (m: Parameters<typeof passendeSeiten>[1], steuer: boolean) =>
    passendeSeiten(seiten, m, steuer).map((s) => s.slug);

  it("Heizung ohne Steuerweg", () => {
    expect(slugs(["heizung"], false)).toEqual([
      "foerderung",
      "energieberatung-isfp",
      "heizungsfoerderung-kfw-458",
      "checkliste",
    ]);
  });
  it("Dach mit Steuerweg: Dämmung, Steuerbonus, Solarpflicht", () => {
    expect(slugs(["dach"], true)).toEqual([
      "foerderung",
      "energieberatung-isfp",
      "daemmung-foerderung",
      "steuerbonus-35c",
      "solarpflicht-nrw",
      "checkliste",
    ]);
  });
  it("Fenster: Fensterseite, keine Dämmseite", () => {
    expect(slugs(["fenster"], false)).toContain("fenster-lueftung");
    expect(slugs(["fenster"], false)).not.toContain("daemmung-foerderung");
  });
});

describe("Vermittlung bleibt aus", () => {
  it("Standard: kein Knopf", () => {
    expect(vermittlungsLink()).toBeNull();
  });
  it("nur mit Schalter und Adresse", () => {
    expect(vermittlungsLink(true, null)).toBeNull();
    expect(vermittlungsLink(false, "/anfrage")).toBeNull();
    expect(vermittlungsLink(true, "/anfrage")).toBe("/anfrage");
  });
});
