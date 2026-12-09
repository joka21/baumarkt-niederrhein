import { describe, expect, it } from "vitest";
import { joKastenArt, knotenText } from "./jo-kasten";

describe("joKastenArt", () => {
  it("erkennt Tipp und Einschätzung am Anfang", () => {
    expect(joKastenArt("Jos Tipp: Frag nach.")).toBe("Jos Tipp");
    expect(joKastenArt("\n  Jos Einschätzung: Lohnt sich.")).toBe("Jos Einschätzung");
  });
  it("ignoriert normale Zitate und Erwähnungen mitten im Text", () => {
    expect(joKastenArt("Ein Zitat von Jo.")).toBeNull();
    expect(joKastenArt("Hier steht Jos Tipp: nicht am Anfang")).toBeNull();
    expect(joKastenArt("Jos Tipps sind gut")).toBeNull();
  });
});

describe("knotenText", () => {
  it("setzt den Text aus verschachtelten Knoten zusammen", () => {
    const knoten = {
      type: "element",
      children: [
        { type: "text", value: "\n" },
        {
          type: "element",
          children: [
            { type: "element", children: [{ type: "text", value: "Jos Tipp:" }] },
            { type: "text", value: " Text" },
          ],
        },
      ],
    };
    expect(knotenText(knoten)).toBe("\nJos Tipp: Text");
    expect(joKastenArt(knotenText(knoten))).toBe("Jos Tipp");
  });
});
