-- Ratgeber-Artikel "waermepumpe-2027-kosten-foerderung": Überarbeitung aus content/ratgeber-entwuerfe/waermepumpe-2027-kosten-foerderung.md
-- Erzeugt mit scripts/artikel-sql.mjs am 2026-12-09.
--
-- NOCH NICHT AUSGEFÜHRT. Erst nach Freigabe und Backup der Live-Datenbank ausführen.
--
-- Vorher prüfen (muss 1 ergeben; 0 heißt: Live-Text wurde seit dem Entwurf geändert):
-- SELECT COUNT(*) FROM artikel WHERE slug = 'waermepumpe-2027-kosten-foerderung' AND MD5(inhalt) = '956ae7b249f0ced0971b095a4f40001c';

SET NAMES utf8mb4;
SET time_zone = '+00:00';

UPDATE artikel
SET titel = 'Wärmepumpe im Altbau 2027: Kosten, KfW-Förderung und neue Geräte',
    auszug = 'Ab 1. Februar 2027 sinken bei der KfW-Heizungsförderung Klimabonus und förderfähige Kosten, 2027 soll die Herkunft der Wärmepumpe zählen. Was feststeht, was geplant ist und ob sich Warten lohnt.',
    seo_titel = 'Wärmepumpe 2027: Kosten, KfW-Förderung, neue Geräte',
    seo_beschreibung = 'Ab Februar 2027 sinken Klimabonus und förderfähige Kosten der KfW 458, 2027 soll die Herkunft der Wärmepumpe zählen. Mit Rechenbeispiel und Quellen.',
    inhalt = 'Eine neue Wärmepumpe im Altbau kostet viel Geld, und die Förderung sinkt 2027 in mehreren Schritten. Gleichzeitig kommen Geräte auf den Markt, die den Einbau billiger machen sollen. Hier steht, was feststeht, was nur geplant ist und was das für deine Entscheidung heißt.

## Was eine Wärmepumpe heute kostet

Eine Luft-Wasser-Wärmepumpe für ein Einfamilienhaus kostet mit allem Drum und Dran grob 30.000 bis 40.000 Euro. Diese Spanne nennt die F.A.Z. in einem aktuellen Bericht: Gerät, Umbauten am Haus, Fundament und rund fünf Arbeitstage für zwei Handwerker. Was es bei dir kostet, hängt stark vom Haus ab, etwa von den Heizkörpern, dem Platz im Garten und dem Zustand der Elektrik. Verlässlich ist nur ein Angebot für dein Haus.

## Was die KfW heute zahlt

Die Heizungsförderung läuft über das Programm KfW 458. Für eine Wärmepumpe in deinem selbst bewohnten Haus setzt sich der Zuschuss aus drei Bausteinen zusammen:

- **Grundförderung:** 30 Prozent der förderfähigen Kosten.
- **Klimageschwindigkeitsbonus:** 16 Prozent, wenn du eine funktionierende Öl-, Kohle-, Nachtspeicher- oder Gasetagenheizung ersetzt oder eine Gas- oder Biomasseheizung, die mindestens 20 Jahre alt ist.
- **Einkommensbonus:** 10 bis 40 Prozent bei einem zu versteuernden Haushaltseinkommen bis 50.000 Euro, mit Kind unter 18 bis 60.000 Euro.

Zusammen gibt es höchstens 70 Prozent, bei einem zu versteuernden Haushaltseinkommen bis 30.000 Euro (mit Kind bis 40.000 Euro) 80 Prozent. Gefördert werden für die erste Wohneinheit Kosten bis 28.000 Euro. Quellen: [KfW 458](https://www.kfw.de/inlandsfoerderung/Privatpersonen/Bestehende-Immobilie/F%C3%B6rderprodukte/Heizungsf%C3%B6rderung-f%C3%BCr-Privatpersonen-Wohngeb%C3%A4ude-(458)/), [Richtlinie BEG EM, Nr. 8.4](https://www.bundesanzeiger.de/pub/publication/jLXvW09kHTQoDINAdoC/content/jLXvW09kHTQoDINAdoC/BAnz%20AT%2027.08.2026%20B1.pdf?inline); Stand 09.12.2026.

<!-- foerderrechner-kasten -->

## Was sich am 1. Februar 2027 ändert

Das steht fest und gilt für Anträge ab dem 1. Februar 2027:

- Der **Klimageschwindigkeitsbonus sinkt von 16 auf 12 Prozent**. Danach sinkt er jedes halbe Jahr um weitere 4 Punkte, am 1. August 2027 also auf 8 Prozent. Für Anträge ab dem 1. August 2028 gibt es ihn nicht mehr.
- Die **förderfähigen Kosten** für die erste Wohneinheit sinken von 28.000 auf 27.250 Euro und danach halbjährlich um weitere 750 Euro.

Entscheidend ist das Datum deines Antrags, nicht das Datum des Einbaus. Grundförderung und Einkommensbonus bleiben gleich. Quellen: [Richtlinie BEG EM, Nr. 8.3.1 und 8.4.4](https://www.bundesanzeiger.de/pub/publication/jLXvW09kHTQoDINAdoC/content/jLXvW09kHTQoDINAdoC/BAnz%20AT%2027.08.2026%20B1.pdf?inline), [KfW 458](https://www.kfw.de/inlandsfoerderung/Privatpersonen/Bestehende-Immobilie/F%C3%B6rderprodukte/Heizungsf%C3%B6rderung-f%C3%BCr-Privatpersonen-Wohngeb%C3%A4ude-(458)/); Stand 09.12.2026.

> **Jos Einschätzung:** Einem Freund würde ich sagen: Lass dir erst zeigen, welche Vorlauftemperatur dein Haus braucht, wo das Außengerät stehen soll und was der Einbau komplett kostet. Wenn das passt und der Tausch sowieso ansteht, würde ich allein für den Herkunftsbonus nicht warten. Nach dem Entwurf des Bundeswirtschaftsministeriums soll die Grundförderung ab Juli 2027 von 30 auf 15 Prozent sinken. Geräte, die die Herkunftsvorgaben erfüllen, sollen über den Bonus wieder auf 30 Prozent kommen. Stand 9. Dezember 2026 ist das noch ein Entwurf.

## Was ab Juli 2027 geplant ist

Für Wärmepumpen ist ein **Wertschöpfungsbonus** geplant. Die Förderrichtlinie nennt dafür „ab dem ersten Quartal 2027“, ohne festen Tag, und die KfW schreibt, er „soll“ im ersten Quartal 2027 kommen ([Richtlinie BEG EM, Nr. 8.4.1 und 8.4.6](https://www.bundesanzeiger.de/pub/publication/jLXvW09kHTQoDINAdoC/content/jLXvW09kHTQoDINAdoC/BAnz%20AT%2027.08.2026%20B1.pdf?inline); [KfW](https://www.kfw.de/inlandsfoerderung/Bundesf%C3%B6rderung-f%C3%BCr-effiziente-Geb%C3%A4ude/Anpassungen-2026/)). Laut Regelungsentwurf des Bundeswirtschaftsministeriums, im November 2026 zur Konsultation gestellt, soll er zum **1. Juli 2027** starten ([BMWE, Konsultationsentwurf (PDF)](https://www.energiewechsel.de/KAENEF/Redaktion/DE/Downloads/konsultation-beg-wertschoepfungsanforderung.pdf?__blob=publicationFile&v=3)). Beschlossen ist der Tag noch nicht. Dann sinkt die Grundförderung für Wärmepumpen auf **15 Prozent**, Geräte aus der EU und gleichgestellten Märkten erhalten **15 Prozent Bonus**.

- **Noch ein Entwurf:** Das Ministerium hat die Regelung im November 2026 als Entwurf zur Konsultation gestellt, Stellungnahmen waren bis 4. Dezember möglich. Nach dem Entwurf soll die endgültige Fassung im Januar 2027 veröffentlicht werden.
- **Gleichgestellte Märkte** sind laut Entwurf die Länder der Zollunion und Länder und Gebiete mit Freihandelsabkommen mit der EU. Die Liste im Entwurf nennt 85, darunter Schweiz, Vereinigtes Königreich, Türkei, Japan und „Korea, Republik“. Der Entwurf nennt diese Liste ausdrücklich unverbindlich; die verbindliche Liste soll mit der Regelung veröffentlicht werden.
- Den Nachweis über die Herkunft liefert laut Entwurf der Hersteller.

Für Geräte mit passender Herkunft bleibt die Grundförderung damit bei 30 Prozent. Für alle anderen halbiert sie sich.

## Ein Rechenbeispiel

Annahme: Du ersetzt eine 25 Jahre alte Ölheizung in deinem selbst bewohnten Einfamilienhaus. Die Wärmepumpe kostet 30.000 Euro. Dein Einkommen liegt über der Grenze für den Einkommensbonus.

| Antrag gestellt | Fördersatz | Förderfähige Kosten | Zuschuss |
|---|---|---|---|
| bis 31.01.2027 | 30 % + 16 % = 46 % | 28.000 € | 12.880 € |
| 01.02. bis 30.06.2027 | 30 % + 12 % = 42 % | 27.250 € | 11.445 € |
| Juli 2027, Gerät mit EU-Ursprung (Entwurf) | 15 % + 15 % + 12 % = 42 % | 27.250 € | 11.445 € |
| Juli 2027, Gerät ohne EU-Ursprung (Entwurf) | 15 % + 12 % = 27 % | 27.250 € | 7.357,50 € |

Wer bis Ende Januar beantragt, bekommt in diesem Beispiel 1.435 Euro mehr als im Februar. Mit Einkommensbonus fällt der Unterschied anders aus. Was bei dir drin ist, rechnet der [Förderrechner](/foerderrechner) aus.

**Steuerbonus statt Zuschuss?** Für dieselbe Wärmepumpe geht nur eins von beiden ([Richtlinie BEG EM, Nr. 8.6](https://www.bundesanzeiger.de/pub/publication/jLXvW09kHTQoDINAdoC/content/jLXvW09kHTQoDINAdoC/BAnz%20AT%2027.08.2026%20B1.pdf?inline)). Der Steuerbonus nach § 35c bringt 20 Prozent über drei Jahre, die KfW-Grundförderung allein schon 30 Prozent. Mehr dazu: [Steuerbonus § 35c](/altbau-sanieren/steuerbonus-35c).

## Neue Bauweise, die Kosten senken soll

Ein Teil der Kosten ist der Einbau. Hier setzen neue Geräte an: Bei **Monoblock-Wärmepumpen** sitzt der Kältekreis fest verschlossen im Außengerät, Außen- und Innenteil sind nur mit Wasserleitungen verbunden. Der Heizungsbauer braucht dafür keinen Sachkundenachweis für Kältemittel, den sogenannten Kälteschein. Das vergrößert den Kreis der Betriebe, die einbauen dürfen.

Einige Hersteller gehen noch weiter und packen auch Pumpe, Hydraulik und Heizstab ins Außengerät. Im Keller bleibt dann nur eine kleine Steuereinheit, dazu meist ein Pufferspeicher. Viessmann etwa gibt für ein solches neues Gerät an, die Gesamtkosten um bis zu 30 Prozent zu senken und den Einbau in drei Tagen zu schaffen. Einen festen Betrag nennt der Hersteller nicht. Ähnliche Bauweisen bieten laut F.A.Z. auch Panasonic, LG und Samsung an.

Für den Altbau wichtig: Viele dieser Geräte schaffen Vorlauftemperaturen bis 75 Grad. Damit können sie auch mit vorhandenen Heizkörpern arbeiten. Ob das bei dir effizient läuft, klärt eine Heizlastberechnung.

Zwei Punkte solltest du mit dem Handwerker besprechen: Ein Außengerät mit Wasser darin muss sicher vor Frost geschützt sein. Und es macht Geräusche, was bei enger Bebauung am Niederrhein schnell ein Thema mit den Nachbarn wird.

## Lohnt es sich zu warten?

Meistens nicht. Die Förderung sinkt planmäßig weiter, und neue, günstigere Geräte gleichen das nicht automatisch aus. Ein paar Gedanken für deine Entscheidung:

- **Deine Heizung läuft noch, und du planst ohnehin?** Dann kann sich ein Antrag bis Ende Januar 2027 lohnen. Vorher brauchst du ein Angebot und einen Vertrag mit Förderklausel (siehe unten).
- **Du planst erst für die zweite Jahreshälfte 2027?** Dann frag beim Angebot nach der Herkunft des Geräts. Nach dem Entwurf entscheidet sie ab Juli über bis zu 15 Prozentpunkte.
- **Deine Heizung ist kaputt?** Dann ist Warten keine Option. Sprich sofort mit dem Heizungsbauer über Angebot, Vertrag mit Förderklausel und Antrag.

## Erst beantragen, dann beauftragen

Der KfW-Antrag muss gestellt sein, **bevor du mit dem Vorhaben beginnst**. Dafür brauchst du vorher einen Liefer- oder Leistungsvertrag mit dem Heizungsbauer, der unter dem Vorbehalt der Förderzusage steht. Diese Klausel lässt sich nicht nachträglich in einen Vertrag schreiben. Ein Vertrag ohne Klausel gilt als Vorhabenbeginn, und dann gibt es keine Förderung.

## Was das am Niederrhein heißt

- **Unabhängige Beratung:** Die Energieberatung der Verbraucherzentrale NRW berät zu Heizungstausch und Fördermitteln. In der Beratungsstelle, per Telefon oder Video ist das kostenlos, eine Beratung zu Hause kostet 40 Euro. Termine gibt es unter 0800 809802400.
- **Mehr Ruhe bei der Planung:** Ein individueller Sanierungsfahrplan zeigt, ob vor der Wärmepumpe noch Dämmung oder neue Fenster sinnvoll sind. Mehr dazu in [Energieberatung und iSFP](/altbau-sanieren/energieberatung-isfp).
- **Alle Regeln zu KfW 458** im Detail: [KfW 458: Heizungsförderung im Altbau](/altbau-sanieren/heizungsfoerderung-kfw-458).
- **Alle Förderwege im Überblick:** [Förderung für die Sanierung in NRW](/foerderung).

Das ersetzt keine Energieberatung: Ob eine Wärmepumpe zu deinem Haus passt, klärt eine Heizlastberechnung vor Ort.

## Quellen

Förderangaben geprüft am 09.12.2026.

- Bundesministerium für Wirtschaft und Energie: [Richtlinie BEG Einzelmaßnahmen vom 17. August 2026 (Bundesanzeiger)](https://www.bundesanzeiger.de/pub/publication/jLXvW09kHTQoDINAdoC/content/jLXvW09kHTQoDINAdoC/BAnz%20AT%2027.08.2026%20B1.pdf?inline) (PDF)
- KfW: [Anpassungen 2026](https://www.kfw.de/inlandsfoerderung/Bundesf%C3%B6rderung-f%C3%BCr-effiziente-Geb%C3%A4ude/Anpassungen-2026/)
- KfW: [Heizungsförderung für Privatpersonen – Wohngebäude (458)](https://www.kfw.de/inlandsfoerderung/Privatpersonen/Bestehende-Immobilie/F%C3%B6rderprodukte/Heizungsf%C3%B6rderung-f%C3%BCr-Privatpersonen-Wohngeb%C3%A4ude-(458)/)
- Bundesministerium für Wirtschaft und Energie: [Konsultation zur Einführung von Wertschöpfungsanforderungen für Wärmepumpen in der BEG](https://www.energiewechsel.de/KAENEF/Redaktion/DE/Downloads/konsultation-beg-wertschoepfungsanforderung.pdf?__blob=publicationFile&v=3) (Konsultationsentwurf, November 2026, geprüft am 09.12.2026)
- Viessmann: [Vitocal 200-A ie](https://www.viessmann.de/de/produkte/waermepumpe/vitocal-200-a-ie.html) (Herstellerangaben)
- F.A.Z., Technik und Motor: Bericht über die neue Monoblock-Wärmepumpe von Viessmann
- Verbraucherzentrale NRW: [Energieberatung](https://www.verbraucherzentrale.nrw/beratungsangebote/energieberatung-der-verbraucherzentrale-nordrheinwestfalen-121546)

Alle Förderangaben ohne Gewähr. Maßgeblich sind die Merkblätter der KfW am Tag deines Antrags.
',
    aktualisiert_am = UTC_TIMESTAMP(6)
WHERE slug = 'waermepumpe-2027-kosten-foerderung'
  AND MD5(inhalt) = '956ae7b249f0ced0971b095a4f40001c';

-- Danach prüfen (muss 1 ergeben):
-- SELECT COUNT(*) FROM artikel WHERE slug = 'waermepumpe-2027-kosten-foerderung' AND LOCATE('[JO:', inhalt) = 0
--   AND LOCATE('Förderangaben geprüft am', inhalt) > 0;
