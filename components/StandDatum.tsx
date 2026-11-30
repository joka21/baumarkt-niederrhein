// Sichtbares Stand-Datum direkt unter der H1 eines Artikels. Bekommt denselben Wert,
// der auch als article:modified_time und dateModified ausgegeben wird.

const ZEITZONE = "Europe/Berlin";

// "29.11.2026"
const anzeige = new Intl.DateTimeFormat("de-DE", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: ZEITZONE,
});

// "2026-11-29" (schwedisches Format = ISO-Datum)
const iso = new Intl.DateTimeFormat("sv-SE", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: ZEITZONE,
});

/** Datum ("2026-11-29") oder Zeitstempel (ISO 8601) als Kalendertag in Deutschland. */
function kalendertag(wert: string): Date | null {
  // Reines Datum als Mittag UTC lesen, damit es in keiner Zeitzone auf den Vortag rutscht.
  const datum = new Date(/^\d{4}-\d{2}-\d{2}$/.test(wert) ? `${wert}T12:00:00Z` : wert);
  return Number.isNaN(datum.getTime()) ? null : datum;
}

export default function StandDatum({ datum }: { datum: string | null | undefined }) {
  const tag = datum ? kalendertag(datum) : null;
  if (!tag) return null;
  return (
    <p className="mt-3 text-body-sm text-text-muted-strong">
      Stand: <time dateTime={iso.format(tag)}>{anzeige.format(tag)}</time>
    </p>
  );
}
