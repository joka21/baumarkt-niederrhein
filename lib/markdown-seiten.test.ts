import { describe, expect, it } from "vitest";
import { anMarkernTeilen, entwurfsLinksAufloesen, haeufigeFragen } from "./markdown-seiten";

describe("Links auf Entwürfe", () => {
  const md = "Siehe [Übersicht](/foerderung), [Dämmung](/altbau-sanieren/daemmung-foerderung#ablauf) und [KfW](/altbau-sanieren/heizungsfoerderung-kfw-458) sowie [extern](https://www.kfw.de/foerderung).";
  it("macht Links auf Entwürfe zu Text, andere bleiben", () => {
    const aus = entwurfsLinksAufloesen(md, ["/foerderung", "/altbau-sanieren/daemmung-foerderung"]);
    expect(aus).toBe(
      "Siehe Übersicht, Dämmung und [KfW](/altbau-sanieren/heizungsfoerderung-kfw-458) sowie [extern](https://www.kfw.de/foerderung)."
    );
  });
  it("ändert ohne Entwürfe nichts", () => {
    expect(entwurfsLinksAufloesen(md, [])).toBe(md);
  });
});

describe("Häufige Fragen aus dem sichtbaren Abschnitt", () => {
  const md = [
    "## Was gilt?",
    "",
    "**Keine Frage hier?** Steht nicht im FAQ-Abschnitt.",
    "",
    "## Häufige Fragen",
    "",
    "**Gibt es 80 %?** Nein. Nur mit [geringem Einkommen](/x).",
    "",
    "**Zweite Frage?** Antwort mit **fett**.",
    "",
    "Kein Frageabsatz.",
    "",
    "## Danach",
    "",
    "**Auch keine?** Nicht mehr im Abschnitt.",
  ].join("\n");

  it("liest nur Fragen aus dem Abschnitt Häufige Fragen, als reinen Text", () => {
    expect(haeufigeFragen(md)).toEqual([
      { frage: "Gibt es 80 %?", antwort: "Nein. Nur mit geringem Einkommen." },
      { frage: "Zweite Frage?", antwort: "Antwort mit fett." },
    ]);
  });
  it("ohne Abschnitt keine Fragen", () => {
    expect(haeufigeFragen("## Anderes\n\n**Frage?** Antwort")).toEqual([]);
  });
});

describe("Marker", () => {
  it("teilt Text an Markern", () => {
    expect(anMarkernTeilen("A\n\n<!-- foerderrechner-kasten -->\n\nB", ["foerderrechner-kasten"])).toEqual([
      { art: "text", text: "A" },
      { art: "marker", name: "foerderrechner-kasten" },
      { art: "text", text: "B" },
    ]);
  });
});
