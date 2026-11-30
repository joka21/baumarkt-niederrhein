"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useSyncExternalStore } from "react";

// Selbst gehostetes Matomo, ohne Cookies. Server und Site-ID kommen aus den
// Umgebungsvariablen; NEXT_PUBLIC_* wird beim Build fest eingesetzt.
const MATOMO_URL = normalisiereUrl(process.env.NEXT_PUBLIC_MATOMO_URL);
const SITE_ID = process.env.NEXT_PUBLIC_MATOMO_SITE_ID?.trim() ?? "";

// Gemessen wird nur auf diesen Hostnamen (kommagetrennt), also nicht auf
// localhost, Vercel-Vorschauen oder Testadressen. Ohne Variable wird nicht gemessen.
const LIVE_HOSTS = (process.env.NEXT_PUBLIC_MATOMO_HOSTS ?? "")
  .split(",")
  .map((h) => h.trim().toLowerCase())
  .filter(Boolean);

/** Die Teile der Matomo-Tracker-API, die wir nutzen. */
export type MatomoTracker = {
  isUserOptedOut(): boolean;
  optUserOut(): void;
  forgetUserOptOut(): void;
};

// Funktionen in _paq ruft matomo.js mit dem Tracker als `this` auf.
type MatomoBefehl = (string | number)[] | [(this: MatomoTracker) => void];

declare global {
  interface Window {
    _paq?: MatomoBefehl[];
  }
}

function normalisiereUrl(url: string | undefined): string {
  const wert = url?.trim() ?? "";
  if (!wert) return "";
  return wert.endsWith("/") ? wert : `${wert}/`;
}

/** true, wenn auf dieser Seite gemessen wird (nur im Browser aufrufen). */
export function istLive(): boolean {
  if (!MATOMO_URL || !SITE_ID || LIVE_HOSTS.length === 0) return false;
  // Auf Vercel nur die Produktionsumgebung (auf Mittwald ist die Variable nicht gesetzt).
  const vercelEnv = process.env.NEXT_PUBLIC_VERCEL_ENV;
  if (vercelEnv && vercelEnv !== "production") return false;
  return LIVE_HOSTS.includes(window.location.hostname.toLowerCase());
}

function paq(...befehl: MatomoBefehl) {
  window._paq = window._paq ?? [];
  window._paq.push(befehl);
}

/**
 * Führt `fn` mit dem Matomo-Tracker aus, sobald matomo.js geladen ist.
 * Ohne aktives Tracking (z. B. localhost) passiert nichts.
 */
export function mitMatomoTracker(fn: (tracker: MatomoTracker) => void) {
  if (typeof window === "undefined" || !istLive()) return;
  paq(function (this: MatomoTracker) {
    fn(this);
  });
}

/** Matomo-Ereignis senden, z. B. matomoEvent("Kontakt", "Formular gesendet"). Ohne aktives Tracking passiert nichts. */
export function matomoEvent(kategorie: string, aktion: string, name?: string) {
  if (typeof window === "undefined" || !istLive()) return;
  paq("trackEvent", kategorie, aktion, ...(name ? [name] : []));
}

const keinAbo = () => () => {};

function MatomoTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // Auf dem Server und beim Hydrieren false, danach der echte Wert aus dem Browser.
  const aktiv = useSyncExternalStore(keinAbo, istLive, () => false);
  const letzteUrl = useRef<string | null>(null);

  useEffect(() => {
    if (!aktiv) return;

    const query = searchParams.toString();
    const url = `${window.location.origin}${pathname}${query ? `?${query}` : ""}`;
    // Doppelte Effektläufe für dieselbe URL (z. B. Strict Mode) nicht zählen.
    if (url === letzteUrl.current) return;

    const vorherige = letzteUrl.current;

    if (vorherige === null) {
      letzteUrl.current = url;
      // Erster Aufruf: Konfiguration in genau dieser Reihenfolge, dann ein Seitenaufruf.
      paq("disableCookies");
      paq("enableLinkTracking");
      paq("setTrackerUrl", `${MATOMO_URL}matomo.php`);
      paq("setSiteId", SITE_ID);
      paq("trackPageView");
      return;
    }

    // Seitenwechsel im App Router. Den Titel erst im nächsten Tick lesen,
    // damit die Metadaten der neuen Seite schon gesetzt sind. Die URL erst hier
    // merken: Ein abgebrochener Timer (schneller Klick weiter) zählt dann nicht.
    const timer = window.setTimeout(() => {
      letzteUrl.current = url;
      paq("setReferrerUrl", vorherige);
      paq("setCustomUrl", url);
      paq("setDocumentTitle", document.title);
      paq("trackPageView");
    }, 0);
    return () => window.clearTimeout(timer);
  }, [aktiv, pathname, searchParams]);

  if (!aktiv) return null;
  return <Script id="matomo" src={`${MATOMO_URL}matomo.js`} strategy="afterInteractive" />;
}

export default function Matomo() {
  // useSearchParams braucht eine Suspense-Grenze, sonst bricht der statische Build ab.
  return (
    <Suspense fallback={null}>
      <MatomoTracker />
    </Suspense>
  );
}
