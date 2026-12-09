# Alte URLs und Stadtseiten: Protokoll und offene Punkte

> Stand: 09.12.2026. Gehört zu `proxy.ts`, `lib/weiterleitungen.ts`, `lib/staedte/*`,
> `app/baumaerkte`.

## 1. Alte URLs

„Vorher“ = live auf www.baumarkt-niederrhein.de am 09.12.2026. „Nachher“ = lokaler
Produktions-Build (`next start`), mit `curl` geprüft. Das Ziel antwortet jeweils mit 200.
Es gibt keine Ketten.

| URL | Vorher | Nachher | Ziel | Prüfung |
|---|---|---|---|---|
| /anbieter/<slug> der 52 Testanbieter (u. a. die 5 aus der Search Console) | 410 (14 Slugs), sonst 404 | 410 | keine Weiterleitung | Testanbieter |
| /anbieter/bodenjaeger, /anbieter, andere Slugs | 404 | 404 | keine | kein Testanbieter laut Backup |
| /team, /team/willi, /rolf, /petra, /marco, /lena, /sandra | 301 → /ueber-uns | 301 | /ueber-uns | erfundene Figuren, Nov. 2026 entfernt |
| /?kategorie=elektro, /?kategorie=bodenleger (alle 10 Kategorien) | 301 → / | 301 | /baumaerkte | alter Gewerk-Filter |
| /agb | 404 | 301 | /impressum | Seite im Nov. 2026 entfernt |
| /altbau-sanieren/gekauft-oder-geerbt | 200 | 200 | keine Weiterleitung | Seite existiert |

**Aus der Git-Historie:**
- Die Anbieter-Slugs stehen in `backups/anbieter-test-seed-2026-10-08.json` (52 Stück).
  `bodenjaeger` war auf der ersten Startseite verlinkt.
- Unter /team gab es 6 Profile.
- `?kategorie=` gab es für bodenleger, maler, fliesenleger, trockenbau, sanitaer,
  elektro, tischler, dachdecker, garten und material.

**Waren die Anbieter echt?** Nein. Alle 52 haben E-Mail-Adressen auf `*.example`, fortlaufende
Telefonnummern (`… 200000` bis `… 200049`) und denselben Besitzer-Account. Laut Backup ist
der Grund der Löschung „Test-/Seed-Anbieter“. Es wurde keine Anbieterseite wiederhergestellt.

**Entscheidung (09.12.2026, Jo):** Alle 52 Testanbieter antworten mit 410, ohne
Weiterleitung. Die Liste steht in `lib/weiterleitungen.ts`.

## 2. Stadtseiten

| Seite | Status | Märkte sichtbar |
|---|---|---|
| /baumaerkte | live, in der Sitemap, Ziel des Menüpunkts | verlinkt nur freigegebene Städte |
| /baumarkt-krefeld | freigegeben | 3 Baumärkte, 5 Fachmärkte, 2 Umland |
| /baumarkt-moenchengladbach | Entwurf (noindex) | 3 Baumärkte, 2 Fachmärkte |
| /baumarkt-viersen | Entwurf (noindex) | 2 Baumärkte, 2 Fachmärkte |

Die Daten für Mönchengladbach und Viersen stammen nur von den offiziellen Seiten der
Märkte bzw. Betreiber (abgerufen am 09.12.2026). Die URL steht jeweils im Feld `quelle`.

## 3. TODO für Jo

### Mönchengladbach (`lib/staedte/moenchengladbach.ts`)
- [ ] **BAUHAUS Mönchengladbach:** Die Seite bauhaus.info/fc/moenchengladbach/879 war
  gesperrt (403). Adresse und Zeiten bitte im Browser prüfen und eintragen.
  Bis dahin ist der Eintrag ausgeblendet. Vorher passt der Titel „alle Baumärkte“ nicht.
- [ ] **hagebaumarkt:** Wird gesucht („hagebaumarkt mönchengladbach“), ist aber nicht
  belegt. Die hagebau-Partner BECHER und Josef Pötter (Wickrath?) liefern keine lesbaren Daten.
- [ ] Stadtteil von toom (Lürriper Str.) und HORNBACH Reststrauch.
- [ ] Telefon der beiden HORNBACH-Märkte. Die Marktseite zeigt die Nummer eines anderen Markts.
- [ ] KERAMUNDO: Sonderzeiten an Weihnachten und Neujahr sind nicht übernommen. Stadtteil fehlt.
- [ ] Förderprogramm der Stadt und Energieberatung: nicht recherchiert (Platzhalter).
- [ ] Nicht bestätigt: HELLWEG, Globus, B1, OBI (kein Markt gefunden).

### Viersen (`lib/staedte/viersen.ts`)
- [ ] Stadtteil von OBI (Kölnische Str. 30) und Schmidt-Rudersdorf (Freudenbergstr. 1).
- [ ] Swertz Bauzentrum: Die Swertz-Seite nennt Mo–Fr bis 17:30, hagebau.de bis 18:00.
  Auch die Telefonnummern weichen ab. Übernommen ist die Swertz-Seite. Offen ist
  außerdem, ob dort an Privatkunden verkauft wird.
- [ ] Schmidt-Rudersdorf: hagebau.de nennt andere Zeiten. Übernommen sind die
  Verkaufszeiten der Betreiberseite.
- [ ] Förderung und Energieberatung: nicht recherchiert.
- [ ] Nicht geprüft, weil der Filialfinder nicht lesbar war: toom, BAUHAUS, HORNBACH,
  HELLWEG, Globus, B1, Raab Karcher, BAUEN+LEBEN.

### Krefeld
- [x] **BAUHAUS Untergath 89:** bleibt ohne Stadtteil (Entscheidung Jo, 09.12.2026). Die
  Adresse ist wie bei BAUHAUS angegeben. Nr. 89 fehlt im amtlichen Adressbestand; es wird
  kein Stadtteil abgeleitet.
- [ ] **Wilhelm Stapper GmbH & Co. KG**, Siemesdyk 51, 47807 Krefeld: **nicht
  aufgenommen** (Entscheidung Jo: nur, wenn die eigene Website Privatkunden eindeutig
  bestätigt). Geprüft wurde https://stapper.de am 09.12.2026 mit dem Ergebnis „nicht
  eindeutig“:
  - Es gibt keinen Satz zu Privatkunden und auch keinen zu „nur Gewerbe“. Die Seite
    richtet sich an Profis (Fachhändler für Trockenbau, Brandschutz, Akustik, Dämmstoffe).
  - Indirekte Hinweise: Der Antrag auf ein Kundenkonto (PDF unter /kontakt/, von 2021)
    bietet die Auswahl „privat“. Die AGB (§ 8 Abs. 11, unter /impressum/) regeln den
    Verbrauchsgüterkauf.
  - Zeiten laut stapper.de/kontakt: Mo–Do 07:00–16:00, Fr 07:00–13:00 Uhr, Sa geschlossen.
    Telefon 02151 5158-0.
  - Offen: Telefonisch nachfragen, ob Privatkunden im Lager kaufen können. Danach als
    Fachmarkt „Baustoffe“ aufnehmen, mit Quelle stapper.de und Datum der Bestätigung.
- Die offenen Fachmärkte (Kempfer, Hülsmann, Hammer, Teppich Center, Koch) sind
  unverändert, siehe docs/RECHERCHE-krefeld.md.

**Geprüft am 09.12.2026:**
- OBI, toom und hagebaumarkt haben keinen Markt in Krefeld. Belege: obi.de/markt,
  static.toom.de/sitemap/cms/newmarkets-0.xml und hagebau.de/sitemap/store.
- Für HELLWEG, Globus, B1 und Sonderpreis wurde in den Filiallisten kein Krefelder Markt
  gefunden. Ob diese Listen vollständig sind, ist nicht belegt.
- Stadtteile nach amtlichen Daten der Stadt Krefeld, ausgewertet über Hauskoordinaten und
  den WFS Kommunalbezirke (KRZN): Mevissenstraße 45/75 = Kempener Feld (nicht Inrath),
  Glockenspitz 50 = Bockum, Dießemer Bruch 167 und Ritterstraße 5 = Dießem/Lehmheide,
  Dießemer Bruch 130 und 150 = Oppum. Fliesenmax ist damit von Dießem/Lehmheide nach
  Oppum gewandert.
- Amtlich heißt der Stadtteil „Kempener Feld“. „Baackeshof“ ist nur ein Statistikbezirk.

### Danach
- Dinslaken, Moers, Kempen, Kleve, Brüggen, Korschenbroich, Neuss: Datei nach dem
  Muster von `viersen.ts` anlegen und in `lib/staedte/index.ts` eintragen.
- Entsorgung/Wertstoffhof ist noch nicht im Datenmodell (optional laut Auftrag).
