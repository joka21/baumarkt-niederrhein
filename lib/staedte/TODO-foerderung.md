# TODO Förderung (Stand 09.12.2026)

**Live seit 09.12.2026** (Commit `357b02a`):
- Förderübersicht `/foerderung`
- Dämmung `/altbau-sanieren/daemmung-foerderung`
- Steuerbonus `/altbau-sanieren/steuerbonus-35c`
- überarbeitete Seiten: KfW 458, Energieberatung/iSFP, Fenster, Solarpflicht
- Förderrechner mit Stand und Quellen
- Wärmepumpen-Artikel in der Datenbank (SQL `db/mysql/008`, ausgeführt am 09.12.2026, Backup lokal unter `db/backup-artikel-waermepumpe-2026-12-09.json`)

Alle Jo-Lücken sind gefüllt (`npm run jo-luecken` = 0).

## Offen – mit Termin

- [ ] **Ab Januar 2027: Wertschöpfungsbonus Wärmepumpe.** Prüfen, ob die endgültige Regelung im BAFA-Infoblatt „förderfähige Maßnahmen und Leistungen“ erschienen ist. Laut BMWE-Entwurf ist das für „Januar 2027“ geplant.
  - Wenn ja: Starttag (Entwurf: 01.07.2027), Sätze (Grundförderung 15 % + 15 % Bonus) und Länderliste übernehmen.
  - Betroffene Stellen: Übersicht, KfW 458, Wärmepumpen-Artikel (Datenbank) und `ANGEKUENDIGT.waermepumpe` in `lib/foerderung/parameter.ts`.
- [ ] **Ab Januar 2027: WPB-Bonus Dämmung** (+5 Prozentpunkte, „ab dem ersten Quartal 2027“).
  - Genauen Starttag prüfen.
  - Prüfen, welche Häuser als „Worst Performing Building“ gelten (BAFA-Infoblatt; noch nicht gelesen).
  - Betroffene Stellen: Übersicht, Dämmung, iSFP.
- [ ] **Ab 01.01.2027: NRW.BANK-Eigentumsförderung.** Die Konditionen für 2027 sind noch nicht veröffentlicht. Der Rechner zeigt ab dem 01.01.2027 automatisch den Hinweis ohne Zahlen.
  - Sobald die Konditionen veröffentlicht sind: Werte in `lib/foerderung/parameter.ts` ergänzen.
  - Einkommensgrenzen aus dem NRW.BANK-PDF lesen.
- [ ] **01.02.2027: Stichtag KfW 458.** Ab diesem Tag gelten Klimabonus 12 % und 27.250 € förderfähige Kosten. Der Rechner stellt das automatisch um.
  - Texte mit „bis 31. Januar 2027“ prüfen und in die Vergangenheit setzen: Jos Einschätzung auf KfW 458, die Frage „vor dem 1. Februar beantragen?“ und der Wärmepumpen-Artikel.

## Offen – ohne Termin

- [ ] **Krefeld:** krefeld.de sperrt automatische Abrufe. Den Stand „Klimafreundliches Wohnen ausgeschöpft“ (01.12.2026) im Browser prüfen, ob es neue Mittel gibt.
- [ ] **Mönchengladbach:** Ein städtisches Zuschussprogramm wurde nicht gefunden, nur kostenlose Checks (ModernisierungsCheck, Heizkostencheck, FördermittelCheck). Erst aufnehmen, wenn die Stadtseite MG freigegeben wird.
- [ ] **progres.nrw:** Für private Eigentümer von Ein- und Zweifamilienhäusern ist kein passendes Programm belegt, deshalb steht es nicht auf den Seiten. Neu prüfen, wenn das Programm 2027 veröffentlicht wird.
- [ ] **Sperrfrist Effizienzhaus/Einzelmaßnahmen** (früher iSFP-Seite, Quelle IHK Regensburg): steht nicht in der Richtlinie BEG EM und ist entfernt. Falls sie in der Richtlinie BEG WG steht, mit Fundstelle wieder aufnehmen.
- [ ] **Nicht erneut geprüft** (Stand 01.12./27.10.2026):
  - Energieberatung: Begehung vor Ort ist Pflicht
  - Verbraucherzentrale: 40 € für Beratung zu Hause, Telefon 0800 809802400 (am 09.12.2026 auf verbraucherzentrale.nrw bestätigt)
  - Solarpflicht: Wortlaut BauO NRW/SAN-VO
- [ ] **ESanMV-Anlagen** (technische Mindestwerte je Maßnahme): nicht gelesen, auf den Seiten nur verlinkt.
- [ ] **Link Richtlinie BEG EM:** Er ist eine Bundesanzeiger-Adresse mit Kennung. Falls er nicht mehr geht, auf die BAFA-Seite „Förderprogramm im Überblick“ ausweichen.
- [ ] **Sanierungsprojekt / Etappen 1–6:** zurückgezogen (Entwurf, noindex, nicht verlinkt). Die Etappen sind als Ich-Erzählung geschrieben. Vor einer Wiederverwendung müssen sie komplett als Rechenmodell umgeschrieben werden, und es muss feststehen, welches Haus gemeint ist (Entscheidung Jo).
- [ ] **Vermittlung:** Der Knopf „Betrieb aus deiner Stadt anfragen“ ist gebaut, aber aus (`VERMITTLUNG_AKTIV`, `VERMITTLUNG_URL` in `lib/foerderung/sichtbarkeit.ts`). Er wird erst eingeschaltet, wenn das Anfrageformular freigegeben ist.

## Arbeitsweise für spätere Änderungen

- **Seiten im Bereich Altbau und Förderung** (`content/altbau-sanieren/*.md`, `content/foerderung/uebersicht.md`):
  - Jede Förderangabe braucht einen Quellenlink und ein Datum.
  - Entwürfe bekommen `freigegeben: "nein"`.
  - `deploy.sh` bricht ab, wenn eine freigegebene Seite noch `[JO: …]` enthält.
- **Wärmepumpen-Artikel** (Datenbank):
  1. `content/ratgeber-entwuerfe/waermepumpe-2027-kosten-foerderung.md` bearbeiten.
  2. `basis_md5` auf den aktuellen Live-Stand setzen: seit 09.12.2026 `c7746c60679c0953d649daccb32a5987`.
  3. SQL erzeugen mit `node scripts/artikel-sql.mjs`.
  4. Erst nach Freigabe und Backup ausführen.
- **Jos Beiträge** stehen als `> **Jos Tipp:** …` bzw. `> **Jos Einschätzung:** …` im Text und erscheinen als Kasten.
- **Musterhaus von 1964:** immer als Rechenmodell kennzeichnen. Keine Formulierung, die eigene Erfahrung oder ein echtes Haus nahelegt.

## Erledigt (09.12.2026)

- **„Förderung sinkt ab Februar 2027“:** belegt, betrifft aber nur Klimabonus (16 → 12 %) und förderfähige Kosten (28.000 → 27.250 €) für Anträge ab 01.02.2027. Grundförderung und Einkommensbonus bleiben gleich. Quellen: BEG EM Nr. 8.3.1/8.4.4, KfW 458, KfW-Infografik.
- **Richtlinie BEG EM:** Es gilt die Fassung vom 17.08.2026 (BAnz AT 27.08.2026 B1), in Kraft mit Wirkung vom 21.07.2026. Alle Links zeigen auf den Bundesanzeiger, auch im Wärmepumpen-Artikel.
- **Wertschöpfungsbonus:** BMWE-Konsultationsentwurf verlinkt (Nr. 4.1.3.3: „ab dem 01.07.2027“). Das unbelegte Datum „18.11.2026“ ist entfernt.
- **Förderrechner:** Alle Werte sind gegen offizielle Quellen geprüft. Das unbelegte NRW.BANK-Beispiel (57.000 €) und „zinsgünstig über die Hausbank“ sind entfernt, Stand und Quellen sichtbar. Zinssätze nennen wir nirgends.
- **Jos Tipps gegen Quellen geprüft:**
  - Verbraucherzentrale: Beratungsstellen Krefeld und MG
  - MG Fachbereich Bauordnung und Denkmalschutz (63)
  - Krefeld: Allgemeine Bauberatung (Infobüro), Link von Jo im Browser geprüft
  - Expertenliste: Suche „Wohngebäude“ nach Postleitzahl
  - kein Firmenname
- **Musterhaus:** auf Startseite, Über uns, Altbau-Übersicht, Kosten, KfW 458 und „Gekauft oder geerbt“ als Rechenmodell gekennzeichnet.
