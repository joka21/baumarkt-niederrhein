# Baumarkt Niederrhein – Konzept & Stand

> Stand: 01.12.2026 · Kurzfassung. Ausführlich mit Seitenübersicht, SEO-Analyse und
> Maßnahmenplan: [`docs/PROJEKT-ZUSAMMENFASSUNG.md`](docs/PROJEKT-ZUSAMMENFASSUNG.md)
> (liegt nur lokal, nicht im Repository).

## 1. Idee & Ziel

**Baumarkt Niederrhein** ist ein regionaler Ratgeber zum **energetischen Sanieren am
Niederrhein**: kostenloser Förderrechner (KfW, BAFA, Steuer, NRW.BANK), Altbau-Ratgeber zu
Reihenfolge, Kosten, Heizung, Fenster und Solarpflicht, eine 35-Punkte-Checkliste und ein
Beispielhaus in sechs Etappen.

- **Zielgruppe:** private Hausbesitzer, vor allem Käufer und Erben älterer Häuser
- **Region:** Krefeld, Mönchengladbach, Neuss, Viersen, Wesel, Moers, Kleve
- **Ansprache:** „du“, verständlich, jede Seite nennt ihren Stand
- **Absender:** Redaktion Baumarkt Niederrhein, Krefeld, verantwortlich Josef Kalenberg;
  ein Projekt vom Krefelder Laden
- **Stadtseiten:** `/baumarkt-<stadt>` mit Bau- und Fachmärkten, Förderprogrammen und
  Beratungsstellen je Stadt; Betriebe können sich über „Für Betriebe“ vormerken

Bis Oktober 2026 war die Seite ein Marktplatz für Handwerksbetriebe (Anbieterprofile nach
Gewerk). Die Anbieter-Seiten sind entfernt, alte Adressen antworten mit 410 bzw. 301
(`proxy.ts`).

## 2. Technischer Stack

| Bereich   | Technologie                                               |
|-----------|-----------------------------------------------------------|
| Framework | **Next.js 16.4.6** (App Router, Turbopack)                |
| UI        | React 19.2.4                                              |
| Styling   | Tailwind CSS v4 (`@tailwindcss/postcss`), Farben in `FARBEN.md` |
| Schriften | Libre Franklin, Source Sans 3 (`next/font/google`, selbst gehostet) |
| Inhalte   | Markdown (`content/altbau-sanieren`) + MySQL (Ratgeber)   |
| Datenbank | **MySQL** bei Mittwald (`mysql2`)                         |
| Tests     | Vitest (`npm test`)                                       |
| Analyse   | Matomo, selbst gehostet, ohne Cookies                     |
| Hosting   | **Mittwald**, Node.js-App (Ablauf in `DEPLOY.md`)         |

Seiten werden statisch erzeugt und per ISR stündlich aktualisiert. Keine Anmeldung, keine
Cookies. `proxy.ts` (Nachfolger von `middleware.ts` in Next.js 16) erledigt die
Weiterleitungen für Altlasten.

## 3. Seitenstruktur (App Router)

| Route                                  | Inhalt                                              |
|----------------------------------------|-----------------------------------------------------|
| `/`                                    | Startseite: Einstieg Sanieren, Knopf zum Förderrechner, Kernfragen |
| `/altbau-sanieren`                     | Übersicht Altbau                                    |
| `/altbau-sanieren/[slug]`              | 7 Lösungsseiten + Checkliste                        |
| `/altbau-sanieren/unser-projekt`       | Beispielhaus                                        |
| `/altbau-sanieren/unser-projekt/[etappe]` | Etappen 1–6                                      |
| `/foerderrechner`                      | Förderrechner (läuft im Browser)                    |
| `/ratgeber`, `/ratgeber/[slug]`        | Artikel aus MySQL                                   |
| `/[stadtseite]`                        | Stadtseiten `/baumarkt-<stadt>`, live: Krefeld; bis zur Freigabe `noindex` |
| `/ueber-uns`, `/fuer-anbieter`         | Redaktion, Seite für Betriebe                       |
| `/impressum`, `/datenschutz`           | Rechtstexte                                         |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | dynamisch erzeugt                               |

## 4. Wichtige Schalter und Datenquellen

| Was                        | Wo                                        |
|----------------------------|-------------------------------------------|
| Förderrechner sichtbar     | `FOERDERRECHNER_OEFFENTLICH` in `lib/foerderung/sichtbarkeit.ts` |
| Förderwerte mit Gültigkeit | `lib/foerderung/parameter.ts` (nur dort)  |
| Altbau-Texte               | `content/altbau-sanieren/*.md` (Frontmatter mit `stand`, `seoTitel`, `bild`) |
| Stadtseiten                | `lib/staedte/<stadt>.ts`, eingetragen in `STADTSEITEN` (`lib/staedte/index.ts`), nur Einträge mit `geprueft: true` erscheinen |
| Stadt live schalten        | `freigegeben` in der Datei der Stadt – einziger Schalter für Index, Sitemap, llms.txt, Menü und Startseite |
| Menüpunkt „Baumärkte“      | `lib/navigation.ts`: eine Stadt live → deren Seite, ab zwei → `/#baumaerkte` |
| Autor, Organisation, JSON-LD | `lib/redaktion.ts`                      |
| Stand fester Seiten in der Sitemap | `STAND` in `app/sitemap.ts` (von Hand pflegen) |

## 5. Datenmodell (MySQL)

Schema: `db/mysql/001_schema.sql`, Inhalte: `002_daten.sql`, `003_redaktion.sql`,
`004_bilder.sql`.

```
kategorien (= Gewerke)
  id, name, slug, icon

artikel (Ratgeber)
  id, slug, titel, auszug, inhalt, cover_url, autor, kategorie_slug, status,
  veroeffentlicht_am, aktualisiert_am, erstellt_am, seo_titel, seo_beschreibung
```

Betriebe und Anfragen liegen nicht in dieser Datenbank, sondern im Hub.

Anbindung: `lib/db.ts` (Verbindungspool, SSL über `BAUMARKT_MYSQL_SSL`),
`lib/artikel.ts` (Abfragen). Umgebungsvariablen siehe `.env.example`.

## 6. Offene Punkte

- **Stadtseite Mönchengladbach:** Vorlage fertig, Daten stehen noch auf `TODO`.
- **Dünne Seiten:** Förderrechner (wenig Text ohne JavaScript), Ratgeber (ein Artikel),
  Etappen (ca. 200 Wörter, ohne H2).
- **`README.md`** ist noch die Vorlage von `create-next-app`.
- **`public/`** enthält noch Vorlagen-Dateien (`next.svg`, `vercel.svg`, `file.svg`,
  `globe.svg`, `window.svg`).

## 7. Nächste sinnvolle Schritte

Priorisiert, Details im Maßnahmenplan der Projektzusammenfassung (Abschnitt 16):

1. Search-Console-Daten auswerten (Indexierung, Suchanfragen, Positionen).
2. Weitere Stadtseiten mit geprüften Daten füllen und freigeben (Mönchengladbach, dann
   Neuss, Viersen …). Krefeld ist seit 01.12.2026 live.
3. Förderrechner-Seite um erklärenden Text und strukturierte Daten ergänzen.
4. Quellen auf allen Förder- und Kostenseiten, fachliches Autorenprofil.
5. Regionale Inhalte und Links von regionalen Partnern aufbauen.
