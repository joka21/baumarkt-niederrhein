import { describe, expect, it } from "vitest";
import { hatJoLuecken, joLuecken, joLueckenBehandeln } from "./jo-luecken";

const TEXT = [
  "Erster Absatz. [JO: deine Einschätzung] Weiter im Text.",
  "",
  "[JO: lokaler Tipp]",
  "",
  "- Punkt eins",
  "- [JO: Foto?]",
  "",
  "Letzter Absatz.",
].join("\n");

describe("Jo-Lücken", () => {
  it("erkennt und listet Lücken", () => {
    expect(hatJoLuecken(TEXT)).toBe(true);
    expect(hatJoLuecken("Ohne Lücke [Link](/x)")).toBe(false);
    expect(joLuecken(TEXT)).toEqual(["[JO: deine Einschätzung]", "[JO: lokaler Tipp]", "[JO: Foto?]"]);
  });

  it("entfernt im Produktions-Build alle Lücken, auch ganze Zeilen", () => {
    const live = joLueckenBehandeln(TEXT, false);
    expect(hatJoLuecken(live)).toBe(false);
    expect(live).not.toContain("JO:");
    expect(live).toContain("Erster Absatz. Weiter im Text.");
    expect(live).toContain("- Punkt eins");
    expect(live).not.toMatch(/^- $/m);
    expect(live).not.toMatch(/\n{3,}/);
  });

  it("hebt Lücken lokal als Code hervor", () => {
    expect(joLueckenBehandeln(TEXT, true)).toContain("`[JO: lokaler Tipp]`");
  });

  it("lässt Text ohne Lücken unverändert", () => {
    expect(joLueckenBehandeln("Nur Text.\n\nZweiter.", false)).toBe("Nur Text.\n\nZweiter.");
  });
});
