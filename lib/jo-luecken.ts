// Jo-Lücken: Platzhalter in Texten, die Jo vor der Freigabe füllt, z. B.
//   [JO: lokaler Tipp]   [JO: deine Einschätzung]   [JO: Foto?]
//
// Regeln:
// - Im Produktions-Build werden sie immer entfernt, sie sind live nie sichtbar.
// - Lokal (npm run dev) erscheinen sie hervorgehoben, damit Jo sie findet.
// - Eine freigegebene Seite darf keine enthalten; der Build bricht sonst ab (lib/altbau.ts).

const LUECKE = /\[JO:[^\]]*\]/g;

/** Enthält der Text mindestens eine Jo-Lücke? */
export function hatJoLuecken(text: string): boolean {
  return new RegExp(LUECKE.source).test(text);
}

/** Alle Jo-Lücken in Reihenfolge, ohne Doppelte. */
export function joLuecken(text: string): string[] {
  return [...new Set(text.match(LUECKE) ?? [])];
}

/** Sollen Jo-Lücken sichtbar sein? Nur außerhalb des Produktions-Builds. */
export function joLueckenZeigen(): boolean {
  return process.env.NODE_ENV !== "production";
}

/**
 * Markdown mit Jo-Lücken für die Anzeige vorbereiten.
 * zeigen = true: als Code-Schnipsel hervorheben.
 * zeigen = false: entfernen; Zeilen, die nur aus Lücken bestehen (auch als Listenpunkt
 * oder Zitat), fallen ganz weg.
 */
export function joLueckenBehandeln(markdown: string, zeigen = joLueckenZeigen()): string {
  if (!hatJoLuecken(markdown)) return markdown;
  if (zeigen) return markdown.replace(LUECKE, (l) => `\`${l}\``);

  return markdown
    .split("\n")
    .filter((zeile) => {
      const ohne = zeile.replace(LUECKE, "");
      const nurLuecke = ohne.replace(/^[\s>*+-]*(\d+\.)?\s*/, "").trim() === "";
      return !(nurLuecke && hatJoLuecken(zeile));
    })
    .map((zeile) => zeile.replace(/ ?\[JO:[^\]]*\]/g, "").replace(/\[JO:[^\]]*\] ?/g, ""))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");
}
