# TODO Förderung – Content-Woche 1 (Stand 09.12.2026)

Branch `foerderung-woche-1`. Nichts ist deployt, nichts in der Live-Datenbank geändert.

## 1. Prüfung „Förderung sinkt ab Februar 2027“: belegt

Die Aussage stimmt, sie betrifft aber nur zwei Bausteine der KfW-Heizungsförderung 458:

- Klimageschwindigkeitsbonus 16 % → 12 % für Anträge ab 01.02.2027, danach halbjährlich −4 Punkte, ab 01.08.2028 entfällt er
- förderfähige Kosten erste Wohneinheit 28.000 € → 27.250 €, danach halbjährlich −750 € bis 22.000 € ab 01.08.2030
- Grundförderung (30 %) und Einkommensbonus bleiben gleich

Quellen:
- Richtlinie BEG EM, Fassung Juli 2026, Nr. 8.3.1 und 8.4.4 (Wortlaut mit allen Zeiträumen)
- KfW-Produktseite 458 („sinkt erstmalig zum 01.02.2027“)
- KfW-Infografik Juli 2026 („Halbjährliche Absenkung ab dem 01.02.2027“)

Maßgeblich ist der Eingang des Antrags (BEG EM Nr. 9.2.1).

Präzisiert habe ich:
- Auszug und SEO-Beschreibung des Wärmepumpen-Artikels: vorher „die KfW-Förderung sinkt“, jetzt „Klimabonus und förderfähige Kosten sinken“.
- Den Satz „Die endgültige Fassung wird für Januar 2027 erwartet“ habe ich entfernt, weil es dafür keine offizielle Quelle gibt.

## 2. Förderrechner: Ergebnis der Prüfung

Alle Rechenwerte stimmen mit den offiziellen Quellen überein, und die Tests sind grün. Geprüft habe ich:
- Sätze, Boni und Deckel 70/80 % mit den Einkommensgrenzen
- die Kostenobergrenzen bis 2030
- die Gebäudehülle: 15 %, 30.000/60.000 € und den iSFP-Bonus über 30.000 €
- den Steuerbonus: 7/7/6 %, 40.000 € und „älter als 10 Jahre“
- Bestandsgebäude ab 5 Jahren
- Energieberatung (50 %/650 €) sowie Fachplanung und Baubegleitung (50 %, 5.000 €)

Korrigiert (alt → neu):
- **NRW.BANK-Eigentumsförderung:** Das Beispiel „Familie mit einem Kind bis rund 57.000 € brutto in Gruppe A“ ist entfernt, es ist auf den offiziellen Seiten nicht belegt. Neu steht dort „Für kleine und mittlere Einkommen“ (NRW.BANK-Produktseite).
- **NRW.BANK.Gebäudesanierung:** Vorher „zinsgünstiges Darlehen bis 150.000 € über die Hausbank“, jetzt „Darlehen bis 150.000 € für Maßnahmen an selbst genutztem Wohneigentum“. Grund: Ob der Kredit zinsgünstig ist und ob der Antrag über die Hausbank läuft, ist nicht belegt. Die Konditionen vom 09.12.2026 liegen bei etwa 4 bis 5 % Sollzins.
- **Steuerweg:** Ergänzt um „Auch ein zinsverbilligtes Förderdarlehen für die Maßnahme schließt den Steuerweg aus“ (§ 35c Abs. 3 EStG).
- **Dämmbonus-Hinweis:** Ergänzt um „nur wenn die Maßnahme im Sanierungsfahrplan steht, höchstens drei Anträge“ (BEG EM Nr. 8.4.3).
- **Stand der Regeln:** 01.12.2026 → 09.12.2026. Die Quellenliste ist jetzt sichtbar unter dem Rechner (`QUELLEN` in `lib/foerderung/parameter.ts`).
- **„Nächster Schritt“:**
  - passende Ratgeber (nur freigegebene), die Übersicht und die Stadtseiten
  - der Knopf „Betrieb aus deiner Stadt anfragen“ ist vorbereitet, aber aus (`VERMITTLUNG_AKTIV = false`, `VERMITTLUNG_URL = null` in `lib/foerderung/sichtbarkeit.ts`)

## 3. Nicht belegbar – offen für Jo

- [ ] **Sperrfrist drei Jahre zwischen Effizienzhaus und Einzelmaßnahmen.** Sie stand auf der iSFP-Seite, Quelle war die IHK Regensburg. In der Richtlinie BEG EM steht sie nicht, dort steht nur „Eine Kombination mit der BEG WG … ist ausgeschlossen.“ Ich habe sie deshalb entfernt. Falls sie in der Richtlinie BEG WG steht: Fundstelle prüfen und mit dieser Quelle wieder aufnehmen.
- [ ] **Wertschöpfungsbonus Wärmepumpe, Starttag.** Richtlinie und KfW sagen „ab Quartal 1 2027“. Der Konsultationsentwurf des BMWE vom 18.11.2026 nennt den 1. Juli 2027. Den Entwurf konnte ich am 09.12. nicht erneut öffnen, energiewechsel.de blockt automatische Abrufe. Er steht mit „geprüft am 01.12.2026“ auf den Seiten. Bitte vor der Freigabe im Browser prüfen, ob es eine endgültige Fassung gibt. Ebenso offen: „Nachweis liefert der Hersteller“ (nur aus dem Entwurf).
- [ ] **Richtlinie BEG EM, Fassung.** Das verlinkte PDF heißt „Vom 17. Juli 2026“. Das BAFA zitiert „vom 17. August 2026 (BAnz AT 27.08.2026 B1)“. Die geprüften Werte sind in beiden Fällen gleich, falls nur das Datum abweicht. Bitte klären, ob der Link auf die Bundesanzeiger-Fassung umgestellt werden soll.
- [ ] **WPB-Bonus:** Ab welchem Tag genau? Bisher nur „ab Quartal 1 2027“ bzw. „voraussichtlich“. Welche Häuser als WPB gelten, regelt das BAFA-Infoblatt; das habe ich nicht gelesen.
- [ ] **NRW.BANK-Eigentumsförderung 2027:** Die Konditionen sind noch nicht veröffentlicht. Die Einkommensgrenzen stehen in einem PDF, das ich nicht gelesen habe. Ab 01.01.2027 zeigt der Rechner deshalb automatisch den Hinweis ohne Zahlen.
- [ ] **progres.nrw:** Für Eigentümer von Ein- und Zweifamilienhäusern habe ich kein laufendes Programm belegen können. Offen sind nur „Klimaschutztechnik“ und „Emissionsarme Mobilität“ (Antrag bis 15.12. für die Bewilligung 2026), die Zielgruppe ist nicht geprüft. Deshalb steht progres.nrw nicht auf den Seiten.
- [ ] **Krefeld:** krefeld.de blockt automatische Abrufe (403). Der Stand „Klimafreundliches Wohnen ausgeschöpft“ stammt vom 01.12.2026. Bitte im Browser prüfen, ob es neue Mittel gibt.
- [ ] **Mönchengladbach:** Ein städtisches Zuschussprogramm für Heizung oder Dämmung habe ich nicht gefunden. Laut Stadtseite gibt es kostenlose Checks (ModernisierungsCheck, Heizkostencheck, FördermittelCheck). Nicht aufgenommen, weil die Stadtseite MG noch Entwurf ist.
- [ ] **Nicht erneut geprüft, stammt aus dem 01.12./27.10.2026:**
  - Energieberatung: dena-Liste „Wohngebäude“ und Begehung vor Ort Pflicht
  - Verbraucherzentrale NRW: kostenlos bzw. 40 € zu Hause, Telefon 0800 809802400
  - Solarpflicht NRW: Wortlaut BauO/SAN-VO
- [ ] **ESanMV-Anlagen** (technische Mindestwerte je Maßnahme): nicht gelesen, auf den Seiten nur verlinkt.

## 4. Was Jo vor der Freigabe tun muss

1. Texte lesen (lokal `npm run dev`, Jo-Lücken sind dort grau hervorgehoben):
   - `/foerderung`, `/altbau-sanieren/daemmung-foerderung`, `/altbau-sanieren/steuerbonus-35c` (Entwürfe)
   - `/altbau-sanieren/heizungsfoerderung-kfw-458`, `/energieberatung-isfp`, `/fenster-lueftung`, `/solarpflicht-nrw` (live, überarbeitet)
   - `content/ratgeber-entwuerfe/waermepumpe-2027-kosten-foerderung.md` (der Artikel liegt in der Datenbank)
2. Jo-Lücken füllen: `npm run jo-luecken` listet alle (derzeit 25, mindestens drei je Artikel).
3. Freigabe:
   - Übersicht: `FOERDERUNG_FREIGEGEBEN = true` in `lib/foerderung/sichtbarkeit.ts` und `freigegeben: "ja"` in `content/foerderung/uebersicht.md`
   - Neue Seiten: `freigegeben: "ja"` im Frontmatter
   - Danach erscheinen Menüpunkt „Förderung“, Startseiten-Knopf, Sitemap, llms.txt und die Links von allen Seiten automatisch.
4. Branch nach main, dann Deploy. `deploy.sh` bricht vor dem Neustart ab, wenn eine freigegebene Seite noch `[JO: …]` enthält.
5. Wärmepumpen-Artikel:
   - `node scripts/artikel-sql.mjs content/ratgeber-entwuerfe/waermepumpe-2027-kosten-foerderung.md db/mysql/008_artikel_waermepumpe_foerderung_2027.sql`
   - das Skript bricht bei offenen Jo-Lücken ab
   - die SQL greift nur, wenn der Live-Text unverändert ist (MD5)
   - nach Backup ausführen
