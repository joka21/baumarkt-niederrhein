import Link from "next/link";
import { REDAKTION_NAME, UEBER_UNS_URL, VERANTWORTLICH } from "@/lib/redaktion";

// Hinweis unter Artikeln und Altbau-Seiten: wer schreibt und wer verantwortlich ist.
export default function RedaktionsBox() {
  return (
    <aside
      aria-label="Über die Redaktion"
      className="mt-12 flex items-center gap-4 rounded-2xl border border-stroke p-6"
    >
      <span
        aria-hidden="true"
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary-strong text-body font-bold text-surface"
      >
        BN
      </span>
      <div>
        <p className="font-semibold text-text">{REDAKTION_NAME}</p>
        <p className="text-body-sm text-text">
          Verantwortlich: {VERANTWORTLICH.name}, {VERANTWORTLICH.ort}
        </p>
        <Link
          href={UEBER_UNS_URL}
          className="mt-1 inline-block text-sm font-medium text-primary-strong transition-colors hover:opacity-80"
        >
          Wer hinter Baumarkt Niederrhein steht →
        </Link>
      </div>
    </aside>
  );
}
