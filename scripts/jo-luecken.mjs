// Listet alle offenen Jo-Lücken ("[JO: …]") in den Inhalten, je Datei mit Zeilennummer.
// Aufruf: npm run jo-luecken
import fs from "node:fs";
import path from "node:path";

const ORDNER = ["content"];
const LUECKE = /\[JO:[^\]]*\]/g;

function dateien(ordner) {
  return fs.readdirSync(ordner, { withFileTypes: true }).flatMap((e) => {
    const pfad = path.join(ordner, e.name);
    if (e.isDirectory()) return dateien(pfad);
    return e.name.endsWith(".md") ? [pfad] : [];
  });
}

let anzahl = 0;
for (const datei of ORDNER.flatMap(dateien).sort()) {
  const zeilen = fs.readFileSync(datei, "utf8").split(/\r?\n/);
  const frei = !/^freigegeben:\s*"nein"/m.test(zeilen.join("\n"));
  const treffer = zeilen.flatMap((z, i) => (z.match(LUECKE) ?? []).map((l) => `  Zeile ${i + 1}: ${l}`));
  if (treffer.length === 0) continue;
  anzahl += treffer.length;
  console.log(`${datei.replaceAll("\\", "/")}${frei ? "  (freigegeben: vor dem Deploy füllen)" : "  (Entwurf)"}`);
  console.log(treffer.join("\n"));
}
console.log(anzahl === 0 ? "Keine Jo-Lücken." : `\n${anzahl} Jo-Lücken offen.`);
