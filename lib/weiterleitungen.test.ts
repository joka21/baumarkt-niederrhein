import { describe, expect, it } from "vitest";
import { istGeloeschterTestanbieter, zielFuerAlteUrl } from "./weiterleitungen";

const ziel = (pfad: string, query = "") => zielFuerAlteUrl(pfad, new URLSearchParams(query));

describe("istGeloeschterTestanbieter", () => {
  it("erkennt die gelöschten Testanbieter", () => {
    expect(istGeloeschterTestanbieter("/anbieter/gruenwerk-wenders-moers")).toBe(true);
    expect(istGeloeschterTestanbieter("/anbieter/sanitaer-sieben-krefeld")).toBe(true);
    expect(istGeloeschterTestanbieter("/anbieter/maler-rheinland")).toBe(true);
    expect(istGeloeschterTestanbieter("/anbieter/baudepot-vossen-kamp-lintfort/")).toBe(true);
  });

  it("lässt andere Adressen unter /anbieter in Ruhe", () => {
    expect(istGeloeschterTestanbieter("/anbieter")).toBe(false);
    expect(istGeloeschterTestanbieter("/anbieter/bodenjaeger")).toBe(false);
    expect(istGeloeschterTestanbieter("/anbieter/unbekannt")).toBe(false);
  });
});

describe("zielFuerAlteUrl", () => {
  it("leitet Team-Seiten auf Über uns", () => {
    expect(ziel("/team")).toBe("/ueber-uns");
    expect(ziel("/team/willi")).toBe("/ueber-uns");
    expect(ziel("/team/")).toBe("/ueber-uns");
  });

  it("leitet Anbieter nicht um", () => {
    expect(ziel("/anbieter/gruenwerk-wenders-moers")).toBeNull();
    expect(ziel("/anbieter")).toBeNull();
  });

  it("leitet den alten Kategorie-Filter der Startseite auf die Übersicht", () => {
    expect(ziel("/", "kategorie=elektro")).toBe("/baumaerkte");
    expect(ziel("/ratgeber", "kategorie=elektro")).toBe("/ratgeber");
    expect(ziel("/ratgeber", "kategorie=elektro&seite=2")).toBe("/ratgeber?seite=2");
  });

  it("leitet /agb aufs Impressum", () => {
    expect(ziel("/agb")).toBe("/impressum");
  });

  it("lässt andere Adressen in Ruhe", () => {
    expect(ziel("/")).toBeNull();
    expect(ziel("/baumarkt-krefeld")).toBeNull();
    expect(ziel("/teamwork")).toBeNull();
  });
});
