import Link from "next/link";
import { getHauptmenue } from "@/lib/navigation";
import { SLOGAN } from "@/lib/redaktion";

const rechtliches = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
];

export default function Footer() {
  const jahr = new Date().getFullYear();
  const menue = getHauptmenue();

  return (
    <footer className="mt-auto bg-dark-surface text-surface">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-strong text-body-sm font-bold text-surface">
              BN
            </span>
            <span className="text-lg font-bold">Baumarkt Niederrhein</span>
          </Link>
          <p className="mt-4 max-w-sm">
            {SLOGAN}
          </p>
        </div>

        <nav aria-label="Fußzeile">
          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {menue.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-nav transition-colors hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-surface/15">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-6 text-body-sm text-text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {jahr} Baumarkt Niederrhein</p>
          <ul className="flex items-center gap-6">
            {rechtliches.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-surface">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6">
          <p className="text-body-sm text-text-muted">
            Ein Projekt vom{" "}
            <a
              href="https://krefelder-laden.de"
              className="whitespace-nowrap text-surface underline underline-offset-2 transition-colors hover:text-primary"
            >
              Krefelder Laden
            </a>
            . Global lernen, lokal handeln.
          </p>
        </div>
      </div>
    </footer>
  );
}
