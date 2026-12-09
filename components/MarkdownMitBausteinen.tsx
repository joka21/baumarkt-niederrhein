import FoerderrechnerKasten from "@/components/FoerderrechnerKasten";
import FoerderungInDeinerStadt from "@/components/FoerderungInDeinerStadt";
import Markdown from "@/components/Markdown";
import { anMarkernTeilen } from "@/lib/markdown-seiten";

// Markdown mit Bausteinen an festen Markern:
//   <!-- foerderrechner-kasten -->  hervorgehobener Verweis auf den Förderrechner
//   <!-- in-deiner-stadt -->        Förderung und Energieberatung je Stadt (geprüfte Daten)
const BAUSTEINE: Record<string, () => React.ReactNode> = {
  "foerderrechner-kasten": () => <FoerderrechnerKasten />,
  "in-deiner-stadt": () => <FoerderungInDeinerStadt />,
};

export default function MarkdownMitBausteinen({ children }: { children: string }) {
  const teile = anMarkernTeilen(children, Object.keys(BAUSTEINE));
  return (
    <>
      {teile.map((t, i) =>
        t.art === "text" ? (
          <Markdown key={i}>{t.text}</Markdown>
        ) : (
          <div key={i}>{BAUSTEINE[t.name]()}</div>
        )
      )}
    </>
  );
}
