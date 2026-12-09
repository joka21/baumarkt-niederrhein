// Erzeugt aus einem Artikel-Entwurf (content/ratgeber-entwuerfe/*.md) eine SQL-Datei, die den
// Ratgeber-Artikel in der Live-Datenbank ersetzt. Führt selbst NICHTS aus.
//
// Aufruf: node scripts/artikel-sql.mjs <entwurf.md> <ziel.sql>
//
// Sicherungen in der erzeugten SQL:
// - bricht ab (erzeugt keine Datei), solange der Entwurf Jo-Lücken "[JO: …]" enthält
// - das UPDATE greift nur, wenn der Live-Text noch genau die Fassung ist, auf der der Entwurf
//   beruht (MD5 im Frontmatter "basis_md5"); sonst 0 rows affected, nichts halb ersetzt
import fs from "node:fs";

const [, , quelle, ziel] = process.argv;
if (!quelle || !ziel) {
  console.error("Aufruf: node scripts/artikel-sql.mjs <entwurf.md> <ziel.sql>");
  process.exit(1);
}

const roh = fs.readFileSync(quelle, "utf8").replace(/\r\n/g, "\n");
const treffer = roh.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
if (!treffer) throw new Error("Frontmatter fehlt");

const felder = {};
for (const zeile of treffer[1].split("\n")) {
  if (zeile.startsWith("#")) continue;
  const m = zeile.match(/^(\w+):\s*(.*)$/);
  if (m) felder[m[1]] = m[2].trim().startsWith('"') ? JSON.parse(m[2].trim()) : m[2].trim();
}
for (const f of ["slug", "basis_md5", "titel", "auszug", "seo_titel", "seo_beschreibung"]) {
  if (!felder[f]) throw new Error(`Feld "${f}" fehlt`);
}
const inhalt = treffer[2].trim() + "\n";

const luecken = roh.match(/\[JO:[^\]]*\]/g);
if (luecken) {
  console.error(`Abbruch: ${luecken.length} Jo-Lücken offen: ${[...new Set(luecken)].join(", ")}`);
  process.exit(2);
}

const sql = (s) => `'${s.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;

const ausgabe = `-- Ratgeber-Artikel "${felder.slug}": Überarbeitung aus ${quelle.replaceAll("\\", "/")}
-- Erzeugt mit scripts/artikel-sql.mjs am ${new Date().toISOString().slice(0, 10)}.
--
-- NOCH NICHT AUSGEFÜHRT. Erst nach Freigabe und Backup der Live-Datenbank ausführen.
--
-- Vorher prüfen (muss 1 ergeben; 0 heißt: Live-Text wurde seit dem Entwurf geändert):
-- SELECT COUNT(*) FROM artikel WHERE slug = ${sql(felder.slug)} AND MD5(inhalt) = ${sql(felder.basis_md5)};

SET NAMES utf8mb4;
SET time_zone = '+00:00';

UPDATE artikel
SET titel = ${sql(felder.titel)},
    auszug = ${sql(felder.auszug)},
    seo_titel = ${sql(felder.seo_titel)},
    seo_beschreibung = ${sql(felder.seo_beschreibung)},
    inhalt = ${sql(inhalt)},
    aktualisiert_am = UTC_TIMESTAMP(6)
WHERE slug = ${sql(felder.slug)}
  AND MD5(inhalt) = ${sql(felder.basis_md5)};

-- Danach prüfen (muss 1 ergeben):
-- SELECT COUNT(*) FROM artikel WHERE slug = ${sql(felder.slug)} AND LOCATE('[JO:', inhalt) = 0
--   AND LOCATE(${sql("Förderangaben geprüft am")}, inhalt) > 0;
`;
fs.writeFileSync(ziel, ausgabe);
console.log(`Geschrieben: ${ziel}`);
