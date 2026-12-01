# Recherche Stadtseite Krefeld

> Stand: 01.12.2026 · Daten für `lib/staedte/krefeld.ts` und für eine spätere Erweiterung
> der Stadtseiten um Fachmärkte und Umland.
>
> **Geprüft** = am 01.12.2026 auf der offiziellen Seite des Anbieters bzw. der Behörde
> nachgelesen. **Offen** = nur aus Branchenverzeichnissen bekannt, vor Verwendung prüfen.

---

## 1. Baumärkte im Stadtgebiet (in `krefeld.ts`)

| Markt | Adresse | Öffnungszeiten | Status | Quelle |
|---|---|---|---|---|
| BAUHAUS Krefeld-Mevissenstraße | Mevissenstraße 75, 47803 Krefeld · 02151 65505-0 | Mo–Sa 07:00–20:00 | geprüft, Stadtteil offen | [bauhaus.info](https://www.bauhaus.info/fc/krefeld-mevissenstrasse/633) |
| BAUHAUS Krefeld-Untergath | Untergath 89, 47805 Krefeld · 02151 3738-0 | Mo–Sa 08:00–20:00 | geprüft, Stadtteil offen | [bauhaus.info](https://www.bauhaus.info/fc/krefeld-untergath/541) |
| HORNBACH Krefeld | Mevissenstraße 45, 47803 Krefeld | Mo–Sa 07:00–20:00, Feiertage zu | geprüft, Stadtteil offen | [hornbach.de](https://www.hornbach.de/mein-markt/baumarkt-hornbach-krefeld/) |

**Stadtteil:** Die Quellen widersprechen sich. Für die Mevissenstraße nennt ein
Branchenverzeichnis „Kempener Feld/Baackeshof“, OpenStreetMap „Inrath“. Für Untergath 89
nennt OpenStreetMap „Königshof“. Bitte mit Ortskenntnis festlegen; erst dann
`geprueft: true` setzen.

Services laut Fachcentrum-Seiten: beide BAUHAUS mit Holzzuschnitt, Farbmischcenter,
Anhängerverleih, Leihgeräten, Reservieren & Abholen, Lieferservice. Mevissenstraße
zusätzlich Drive-in-Arena, Profi-Depot, Montageservice. Untergath zusätzlich Schlüssel-
und Schärfdienst.

Nicht in Krefeld: **OBI, toom, hagebaumarkt** (siehe Umland).

## 2. Fachmärkte (noch kein Platz im Datenmodell)

`Baumarkt` landet in der Vorlage unter „Baumärkte in …“, in der FAQ „Welche Baumärkte gibt
es …“ und im JSON-LD. Fachmärkte dort einzutragen würde die Liste verwässern. Vorschlag:
eigenes Feld `fachmaerkte` mit Kategorie und eigener Abschnitt in `StadtSeite.tsx`.

### Geprüft

| Fachmarkt | Kategorie | Adresse | Öffnungszeiten | Quelle |
|---|---|---|---|---|
| BAUEN+LEBEN Krefeld-Bockum | Baustoffe | Glockenspitz 50, 47800 Krefeld | Mo–Fr 07:00–18:00, Sa 08:00–13:00 | [bauenundleben.de](https://bauenundleben.de/krefeld-bockum) |
| BAUEN+LEBEN Krefeld-Dießem | Baustoffe, Beton to go | Dießemer Bruch 167, 47805 Krefeld · 02151 6503630 | Mo–Fr 07:00–17:00, Sa 08:00–13:00 | [bauenundleben.de](https://bauenundleben.de/krefeld-diessem-ch/) |
| Fliesenmax Krefeld | Fliesen, Designböden, Sanitär, Wandfarben | Dießemer Bruch 150, 47805 Krefeld · 02151 5247515 | Mo–Fr 07:30–18:00, Sa 09:00–15:00 | [fliesenmax.de](https://www.fliesenmax.de/fliesen-krefeld.html) |
| badpunkt Krefeld – Zimmer und Kellermann | Badausstellung | Ritterstraße 5, 47805 Krefeld · 02151 8053-0 | Mo–Do 08:00–17:00, Fr 08:00–15:00, Sa nach Vereinbarung | [badpunkt.de](https://www.badpunkt.de/ausstellungen/zimmer-und-kellermann/krefeld/) |
| tedox Krefeld | Boden, Tapeten, Malerbedarf | Dießemer Bruch 130, 47805 Krefeld · 02151 645350 | Mo–Fr 09:00–20:00, Sa 09:00–19:00 (24./31.12. 09–14) | [tedox.de](https://www.tedox.de/standorte/krefeld) |

### Offen

| Fachmarkt | Kategorie | Bekannt | Fehlt |
|---|---|---|---|
| Fliesen Kempfer (Volker Kempfer GmbH) | Fliesen, laut Eigendarstellung 1.300 m² Ausstellung | Verzeichnis: Mo–Fr 07:30–18:00, Sa 10:00–14:00 | Adresse, Website |
| Fliesenfachgeschäft Hülsmann | Fliesen | Grüner Dyk 55, 47803 Krefeld · 02151 953900 · franz-huelsmann.de | Öffnungszeiten offiziell |
| Hammer Krefeld | Boden, Farbe, Tapete | Blumentalstraße 151–155, 47803 Krefeld · 02151 899950 | offizielle Website war nicht erreichbar |
| Teppich Center Krefeld (Opiola) | Bodenbeläge | „Mevissenstraße“ | Hausnummer, Zeiten |
| Wilfried Koch KG | Holz, Furniere, Platten | Dießemer Bruch 134, 47805 Krefeld | Zeiten, Verkauf an Privat? |

## 3. Umland

| Markt | Adresse | Öffnungszeiten | Quelle |
|---|---|---|---|
| OBI Kempen | Kleinbahnstraße 32, 47906 Kempen | Mo–Sa 08:00–20:00 | [obi.de](https://www.obi.de/markt/kempen) |
| toom Neukirchen-Vluyn | Inneboltstraße 99, 47506 Neukirchen-Vluyn · 02845 941971-0 | Mo–Sa 07:00–20:00 | [toom.de](https://toom.de/m/neukirchen-vluyn/) |

## 4. Förderung und Beratung

- **Klimafreundliches Wohnen in Krefeld** (Stadt): fördert PV, Balkonkraftwerke,
  Batteriespeicher, Wallboxen, Dach- und Fassadenbegrünung. **Beide Töpfe ausgeschöpft**,
  allgemeiner Topf seit 04.12.2024; Stadtseite zuletzt 25.03.2026 aktualisiert. In
  `krefeld.ts` deshalb `geprueft: false`, damit die FAQ es nicht als verfügbar nennt.
  [krefeld.de/klimafreundlicheswohnen](https://www.krefeld.de/klimafreundlicheswohnen)
- **SWK ÖkoFonds**: nicht aufgenommen, richtet sich an Vereine und gemeinnützige
  Projekte, nicht an private Hausbesitzer.
- **Verbraucherzentrale NRW, Beratungsstelle Krefeld**: Petersstraße 55, 47798 Krefeld.
  Öffnungszeiten: Mo 09–12 und 14–17, Di 11–14, Mi geschlossen, Do 13–17, Fr 09–12.
  Energieberatung in der Beratungsstelle, per Telefon/Video kostenfrei, zu Hause 40 €,
  Termine 0800 809802400.
  [verbraucherzentrale.nrw/beratungsstellen/krefeld](https://www.verbraucherzentrale.nrw/beratungsstellen/krefeld)

## 5. Bewusst weggelassen

- **Carl Götz Krefeld** (Holzhandel, Krüserstraße): in Verzeichnissen, aber nicht mehr in
  der Standortliste auf carlgoetz.de → vermutlich geschlossen.

## 6. Warum nur offizielle Quellen

Verzeichnisse lagen mehrfach daneben: tedox dort bis 21 Uhr (offiziell 20 Uhr),
badpunkt dort 9–18 Uhr (offiziell Mo–Do 8–17, Fr 8–15 Uhr).
