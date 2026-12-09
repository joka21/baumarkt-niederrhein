// Reine Hilfsfunktionen für Markdown-Seiten (Altbau, Förderung), ohne Dateizugriff,
// damit sie sich ohne Next.js testen lassen.

/**
 * Links auf Seiten, die noch Entwurf sind, werden zu reinem Text. So verweist keine
 * freigegebene Seite auf einen Entwurf. Anker und Schrägstrich am Ende zählen nicht mit.
 */
export function entwurfsLinksAufloesen(markdown: string, entwurfsUrls: readonly string[]): string {
  if (entwurfsUrls.length === 0) return markdown;
  const entwuerfe = new Set(entwurfsUrls);
  return markdown.replace(/\[([^\]]+)\]\((\/[^)\s#]*)(#[^)\s]*)?\)/g, (ganz, text: string, pfad: string) =>
    entwuerfe.has(pfad.replace(/\/$/, "") || "/") ? text : ganz
  );
}

export type Frage = { frage: string; antwort: string };

/** Markdown-Auszeichnung für reinen Text entfernen (Links, Fett, Kursiv, Code). */
export function alsText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/(^|\s)\*([^*]+)\*/g, "$1$2")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Fragen aus dem sichtbaren Abschnitt "## Häufige Fragen": je Absatz
 * "**Frage?** Antwort". Nur was so auf der Seite steht, landet im FAQPage-Schema.
 */
export function haeufigeFragen(markdown: string): Frage[] {
  const abschnitt = markdown.split(/\n(?=## )/).find((b) => /^## Häufige Fragen\s*$/m.test(b.split("\n")[0]));
  if (!abschnitt) return [];
  return abschnitt
    .split(/\n\s*\n/)
    .map((absatz) => absatz.trim().match(/^\*\*(.+?\?)\*\*\s+([\s\S]+)$/))
    .filter((m): m is RegExpMatchArray => m !== null)
    .map((m) => ({ frage: alsText(m[1]), antwort: alsText(m[2]) }))
    .filter((f) => f.antwort.length > 0);
}

/**
 * Teilt Markdown an Markern wie "<!-- foerderrechner-kasten -->" in Stücke, damit die Seite
 * dort eine Komponente einsetzen kann. Ergebnis: abwechselnd Text und Markername.
 */
export function anMarkernTeilen(
  markdown: string,
  marker: readonly string[]
): ({ art: "text"; text: string } | { art: "marker"; name: string })[] {
  if (marker.length === 0) return [{ art: "text", text: markdown }];
  const muster = new RegExp(`<!-- (${marker.map((m) => m.replace(/[-]/g, "\\-")).join("|")}) -->`, "g");
  const teile: ({ art: "text"; text: string } | { art: "marker"; name: string })[] = [];
  let rest = 0;
  for (const treffer of markdown.matchAll(muster)) {
    const text = markdown.slice(rest, treffer.index).trim();
    if (text) teile.push({ art: "text", text });
    teile.push({ art: "marker", name: treffer[1] });
    rest = treffer.index! + treffer[0].length;
  }
  const schluss = markdown.slice(rest).trim();
  if (schluss) teile.push({ art: "text", text: schluss });
  return teile;
}
