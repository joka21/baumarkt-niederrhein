import Link from "next/link";
import { TEXTLINK } from "@/components/foerderrechner/stil";
import { nurGeprueft, STADTSEITEN, stadtseitenUrl } from "@/lib/staedte";

// "In deiner Stadt" auf der Förderübersicht, im Markdown per <!-- in-deiner-stadt -->.
// Nur geprüfte Einträge aus lib/staedte (mit Quelle). Städtische Förderprogramme erscheinen nur,
// wenn sie dort als geprüft stehen. Entwürfe werden ohne Link als "in Vorbereitung" genannt.

export default function FoerderungInDeinerStadt() {
  const freigegeben = STADTSEITEN.filter((s) => s.freigegeben);
  const entwuerfe = STADTSEITEN.filter((s) => !s.freigegeben);

  return (
    <div className="mt-4 space-y-6">
      {freigegeben.map((s) => {
        const programme = nurGeprueft(s.foerderprogramme);
        const beratung = nurGeprueft(s.energieberatung);
        return (
          <div key={s.slug} className="rounded-2xl border border-stroke p-5">
            <h3 className="text-h5 text-text">{s.name}</h3>
            {programme.length > 0 ? (
              <ul className="mt-2 space-y-2">
                {programme.map((p) => (
                  <li key={p.url}>
                    <a href={p.url} rel="noopener" className={TEXTLINK}>
                      {p.titel}
                    </a>{" "}
                    <span className="text-text-muted-strong">({p.traeger})</span>
                    <span className="block text-body-sm text-text">{p.beschreibung}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-text">
                Ein laufendes städtisches Förderprogramm können wir für {s.name} derzeit nicht
                belegen. Es gelten die Programme von Bund und Land oben.
              </p>
            )}
            {beratung.map((b) => (
              <p key={b.url} className="mt-3 text-text">
                <strong>Energieberatung vor Ort:</strong>{" "}
                <a href={b.url} rel="noopener" className={TEXTLINK}>
                  {b.name}
                </a>
                {b.adresse && <>, {b.adresse}</>}
              </p>
            ))}
            <p className="mt-3">
              <Link href={stadtseitenUrl(s)} className={TEXTLINK}>
                Baumärkte und Sanieren in {s.name}
              </Link>
            </p>
          </div>
        );
      })}
      {entwuerfe.length > 0 && (
        <p className="text-text">
          In Vorbereitung: {entwuerfe.map((s) => s.name).join(", ")}. Die Seiten erscheinen, sobald
          wir alle Angaben geprüft haben.
        </p>
      )}
    </div>
  );
}
