"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { istLive, mitMatomoTracker, type MatomoTracker } from "@/components/Matomo";

const keinAbo = () => () => {};

/**
 * Widerspruch gegen die Matomo-Messung über die JavaScript-API von Matomo.
 * Wo nicht gemessen wird (localhost, Vorschau), zeigt sie nur einen Hinweis.
 */
export default function MatomoOptOut() {
  const id = useId();
  // null = noch auf dem Server bzw. vor dem Hydrieren; erst im Browser ist klar, ob gemessen wird.
  const aktiv = useSyncExternalStore<boolean | null>(keinAbo, istLive, () => null);
  const [tracker, setTracker] = useState<MatomoTracker | null>(null);
  const [optedOut, setOptedOut] = useState(false);

  useEffect(() => {
    if (!aktiv) return;
    let abgebrochen = false;
    // Der Callback läuft erst, wenn matomo.js geladen ist, also asynchron.
    mitMatomoTracker((t) => {
      if (abgebrochen) return;
      setTracker(t);
      setOptedOut(t.isUserOptedOut());
    });
    return () => {
      abgebrochen = true;
    };
  }, [aktiv]);

  if (aktiv === null) {
    return <p className="mt-4 text-sm opacity-80">Status wird geladen …</p>;
  }

  if (!aktiv) {
    return (
      <p className="mt-4 text-sm opacity-80">
        Auf dieser Umgebung findet keine Messung statt, deshalb ist kein Widerspruch nötig.
      </p>
    );
  }

  function umschalten(nichtMessen: boolean) {
    if (!tracker) return;
    if (nichtMessen) tracker.optUserOut();
    else tracker.forgetUserOptOut();
    setOptedOut(tracker.isUserOptedOut());
  }

  return (
    <div className="mt-4 rounded border border-current/20 p-4">
      <label htmlFor={id} className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          className="mt-1 h-4 w-4"
          checked={optedOut}
          disabled={!tracker}
          onChange={(e) => umschalten(e.target.checked)}
        />
        <span>Meine Besuche werden nicht gemessen</span>
      </label>
      <p className="mt-2 text-sm" aria-live="polite">
        {!tracker
          ? "Status wird geladen …"
          : optedOut
            ? "Sie haben widersprochen: Ihre Besuche werden nicht erfasst. In diesem Browser ist dafür ein Cookie gespeichert."
            : "Ihre Besuche werden anonym erfasst. Setzen Sie den Haken, um zu widersprechen."}
      </p>
    </div>
  );
}
