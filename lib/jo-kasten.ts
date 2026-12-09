// Jos Beiträge stehen im Markdown als Zitat, das mit einem fett gesetzten Etikett beginnt:
//   > **Jos Tipp:** …
//   > **Jos Einschätzung:** …
// Die Seite zeigt sie als hervorgehobenen Kasten statt als normales Zitat.

export type JoKastenArt = "Jos Tipp" | "Jos Einschätzung";

const ARTEN: JoKastenArt[] = ["Jos Tipp", "Jos Einschätzung"];

/** Liefert die Art des Kastens, wenn der Text mit einem der Etiketten beginnt. */
export function joKastenArt(text: string): JoKastenArt | null {
  const anfang = text.trimStart();
  return ARTEN.find((a) => anfang.startsWith(`${a}:`)) ?? null;
}

type HastKnoten = { type?: string; value?: string; children?: HastKnoten[] };

/** Reiner Text eines Syntaxbaum-Knotens (hast), ohne Auszeichnung. */
export function knotenText(knoten: HastKnoten | undefined): string {
  if (!knoten) return "";
  if (knoten.type === "text") return knoten.value ?? "";
  return (knoten.children ?? []).map(knotenText).join("");
}
