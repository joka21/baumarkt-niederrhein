import Link from "next/link";
import { FOERDERRECHNER_OEFFENTLICH, FOERDERRECHNER_URL } from "@/lib/foerderung/sichtbarkeit";
import { STAND_DER_REGELN } from "@/lib/foerderung/parameter";
import { datum } from "@/lib/foerderung/format";
import { KNOPF_PRIMAER } from "@/components/foerderrechner/stil";

/** Hervorgehobener Verweis auf den Förderrechner, im Markdown per <!-- foerderrechner-kasten -->. */
export default function FoerderrechnerKasten() {
  if (!FOERDERRECHNER_OEFFENTLICH) return null;
  return (
    <aside
      aria-label="Förderrechner"
      className="mt-8 rounded-2xl border-2 border-primary-strong bg-secondary/40 p-5 sm:p-6"
    >
      <p className="text-h5 text-text">
        In 2 Minuten ausrechnen, was du bekommst
      </p>
      <p className="mt-2 text-text">
        Heizung, Dämmung, Fenster: Der Förderrechner schätzt Zuschuss und Steuervorteil für dein
        Haus. Ohne Anmeldung, deine Angaben bleiben in deinem Browser.
      </p>
      <p className="mt-4">
        <Link href={FOERDERRECHNER_URL} className={KNOPF_PRIMAER}>
          Förderung berechnen
        </Link>
      </p>
      <p className="mt-3 text-body-sm text-text-muted-strong">
        Förderregeln im Rechner: Stand {datum(STAND_DER_REGELN)}
      </p>
    </aside>
  );
}
