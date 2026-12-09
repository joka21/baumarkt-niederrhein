import Link from "next/link";
import { freigegebeneStadtseiten, stadtseitenUrl } from "@/lib/staedte";
import { BAUMAERKTE_URL } from "@/lib/weiterleitungen";

const CHIP =
  "inline-block rounded-full border border-stroke px-4 py-1.5 text-body-sm text-text transition-colors hover:border-primary-strong hover:text-primary-strong";

/** Verweis von Ratgeberseiten auf die freigegebenen Stadtseiten und die Übersicht. */
export default function BaumaerkteVorOrt() {
  const staedte = freigegebeneStadtseiten();
  if (staedte.length === 0) return null;
  return (
    <section aria-labelledby="baumaerkte-vor-ort-titel" className="mt-12 border-t border-stroke pt-8">
      <h2 id="baumaerkte-vor-ort-titel" className="text-h4">
        Material für dein Projekt
      </h2>
      <p className="mt-4">Baumärkte mit Adresse und Öffnungszeiten in deiner Stadt:</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {staedte.map((s) => (
          <li key={s.slug}>
            <Link href={stadtseitenUrl(s)} className={CHIP}>
              Baumarkt {s.name}
            </Link>
          </li>
        ))}
        <li>
          <Link href={BAUMAERKTE_URL} className={CHIP}>
            Alle Städte
          </Link>
        </li>
      </ul>
    </section>
  );
}
