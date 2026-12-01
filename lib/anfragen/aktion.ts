"use server";

import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ANFRAGEN_AKTIV, type Ergebnis } from "@/lib/anfragen/konfiguration";
import { benachrichtige } from "@/lib/anfragen/mail";
import { pruefeAnfrage } from "@/lib/anfragen/pruefen";
import { abfrage } from "@/lib/db";
import { gewerkseiteNachPfad } from "@/lib/gewerke";

// Server-Action des Anfrageformulars (components/GewerkSeite.tsx). Funktioniert ohne
// Client-JavaScript: Der Browser schickt das Formular ab, danach Weiterleitung auf
// /<pfad>/danke oder /<pfad>/fehler.
//
// Ablauf: Schalter prüfen → Eingaben prüfen → Seite aus lib/gewerke auflösen (Gewerk, Stadt
// und Einwilligungstext kommen vom Server, nicht aus dem Formular) → speichern → Mail.
// Schlägt nur die Mail fehl, ist die Anfrage trotzdem gespeichert (Fehler im Server-Log).

// Einfache Bremse gegen Massenanfragen: höchstens 5 Anfragen pro IP und Stunde.
// Nur im Speicher des Prozesses, die IP wird nicht gespeichert.
const FENSTER_MS = 60 * 60 * 1000;
const HOECHSTENS = 5;
const globalFuerBremse = globalThis as typeof globalThis & { __anfrageBremse?: Map<string, number[]> };

function gebremst(ip: string): boolean {
  const bremse = (globalFuerBremse.__anfrageBremse ??= new Map<string, number[]>());
  const jetzt = Date.now();
  const frisch = (bremse.get(ip) ?? []).filter((t) => jetzt - t < FENSTER_MS);
  if (frisch.length >= HOECHSTENS) {
    bremse.set(ip, frisch);
    return true;
  }
  bremse.set(ip, [...frisch, jetzt]);
  // Speicher klein halten
  if (bremse.size > 10_000) bremse.clear();
  return false;
}

function ziel(pfad: string | null, ergebnis: Ergebnis): string {
  return pfad ? `/${pfad}/${ergebnis}` : "/";
}

export async function sendeAnfrage(daten: FormData): Promise<void> {
  const seite = gewerkseiteNachPfad(String(daten.get("pfad") ?? ""));
  const pfad = seite?.pfad ?? null;

  if (!ANFRAGEN_AKTIV || !seite) redirect(ziel(pfad, "fehler"));

  // Schreiben nur mit ausdrücklich gekennzeichneter Datenbank (siehe .env.example):
  // lokal "test", auf dem Server "produktion". Fehlt das Kennzeichen, wird nichts gespeichert.
  const umgebung = process.env.BAUMARKT_DB_UMGEBUNG;
  if (umgebung !== "test" && umgebung !== "produktion") {
    console.error("Anfrage abgelehnt: BAUMARKT_DB_UMGEBUNG ist nicht gesetzt (test oder produktion).");
    redirect(ziel(pfad, "fehler"));
  }

  const geprueft = pruefeAnfrage(daten);
  // Bots bekommen dieselbe Danke-Seite, damit sie nicht lernen, was auffällt.
  if (!geprueft.ok && geprueft.grund === "spam") redirect(ziel(pfad, "danke"));
  if (!geprueft.ok) redirect(ziel(pfad, "fehler"));

  const kopf = await headers();
  const ip = kopf.get("x-forwarded-for")?.split(",")[0]?.trim() || kopf.get("x-real-ip") || "unbekannt";
  if (gebremst(ip)) redirect(ziel(pfad, "fehler"));

  const e = geprueft.eingabe;
  const id = randomUUID();
  try {
    await abfrage(
      `INSERT INTO anfragen
         (id, seite, gewerk, stadt, name, email, telefon, plz, anliegen,
          einwilligung_text, einwilligung_am)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(6))`,
      [id, seite.pfad, seite.gewerk, seite.stadt, e.name, e.email, e.telefon, e.plz, e.anliegen,
        seite.anfrage.einwilligung]
    );
  } catch (fehler) {
    // Keine Formularinhalte ins Log, nur die Meldung.
    console.error("Anfrage konnte nicht gespeichert werden:", (fehler as Error).message);
    redirect(ziel(pfad, "fehler"));
  }

  try {
    await benachrichtige({
      id,
      seite: seite.pfad,
      gewerk: seite.gewerk,
      stadt: seite.stadt,
      plz: e.plz,
      test: umgebung === "test",
    });
  } catch (fehler) {
    console.error(`Mail zur Anfrage ${id} nicht verschickt:`, (fehler as Error).message);
  }

  redirect(ziel(pfad, "danke"));
}
