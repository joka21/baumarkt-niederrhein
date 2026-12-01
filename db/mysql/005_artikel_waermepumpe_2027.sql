-- Ratgeber-Artikel „Wärmepumpe im Altbau 2027“ (Dezember 2026).
-- Wird als Entwurf angelegt. Veröffentlichen: status und veroeffentlicht_am setzen (siehe unten).
-- Förderzahlen geprüft am 01.12.2026 (KfW-Seite 458, BMWE-Konsultationsentwurf vom 18.11.2026).
-- Vor dem Veröffentlichen: Link zum F.A.Z.-Artikel unter „Quellen“ ergänzen.
-- Vor dem Ausführen prüfen: SELECT slug FROM artikel WHERE slug = 'waermepumpe-2027-kosten-foerderung';

SET NAMES utf8mb4;
SET time_zone = '+00:00';

INSERT INTO artikel (slug, titel, auszug, inhalt, cover_url, autor, kategorie_slug, status, veroeffentlicht_am, seo_titel, seo_beschreibung)
VALUES (
  'waermepumpe-2027-kosten-foerderung',
  'Wärmepumpe im Altbau 2027: Kosten, KfW-Förderung und neue Geräte',
  'Ab Februar 2027 sinkt die KfW-Förderung, ab Juli soll die Herkunft der Wärmepumpe zählen. Was feststeht, was geplant ist und ob sich Warten lohnt.',
  'Eine neue Wärmepumpe im Altbau kostet viel Geld, und die Förderung sinkt 2027 in mehreren Schritten. Gleichzeitig kommen Geräte auf den Markt, die den Einbau billiger machen sollen. Hier steht, was feststeht, was nur geplant ist und was das für deine Entscheidung heißt.

## Was eine Wärmepumpe heute kostet

Eine Luft-Wasser-Wärmepumpe für ein Einfamilienhaus kostet mit allem Drum und Dran grob 30.000 bis 40.000 Euro. Diese Spanne nennt die F.A.Z. in einem aktuellen Bericht: Gerät, Umbauten am Haus, Fundament und rund fünf Arbeitstage für zwei Handwerker. Was es bei dir kostet, hängt stark vom Haus ab, etwa von den Heizkörpern, dem Platz im Garten und dem Zustand der Elektrik. Verlässlich ist nur ein Angebot für dein Haus.

## Was die KfW heute zahlt

Die Heizungsförderung läuft über das Programm KfW 458. Für eine Wärmepumpe in deinem selbst bewohnten Haus setzt sich der Zuschuss aus drei Bausteinen zusammen:

- **Grundförderung:** 30 Prozent der förderfähigen Kosten.
- **Klimageschwindigkeitsbonus:** 16 Prozent, wenn du eine funktionierende Öl-, Kohle-, Nachtspeicher- oder Gasetagenheizung ersetzt oder eine Gas- oder Biomasseheizung, die mindestens 20 Jahre alt ist.
- **Einkommensbonus:** 10 bis 40 Prozent bei einem zu versteuernden Haushaltseinkommen bis 50.000 Euro, mit Kind unter 18 bis 60.000 Euro.

Zusammen gibt es höchstens 70 Prozent, bei niedrigem Einkommen 80 Prozent. Gefördert werden für die erste Wohneinheit Kosten bis 28.000 Euro.

## Was sich am 1. Februar 2027 ändert

Das steht fest und gilt für Anträge ab dem 1. Februar 2027:

- Der **Klimageschwindigkeitsbonus sinkt von 16 auf 12 Prozent**. Danach sinkt er jedes halbe Jahr um weitere 4 Punkte, am 1. August 2027 also auf 8 Prozent. Für Anträge ab dem 1. August 2028 gibt es ihn nicht mehr.
- Die **förderfähigen Kosten** für die erste Wohneinheit sinken von 28.000 auf 27.250 Euro und danach halbjährlich um weitere 750 Euro.

Entscheidend ist das Datum deines Antrags, nicht das Datum des Einbaus.

## Was ab Juli 2027 geplant ist

Für Wärmepumpen ist ein **Wertschöpfungsbonus** geplant. Die KfW hatte ihn für das erste Quartal 2027 angekündigt; laut aktuellem Umsetzungskonzept des Bundeswirtschaftsministeriums soll er zum **1. Juli 2027** starten. Beschlossen ist das noch nicht. Dann sinkt die Grundförderung für Wärmepumpen auf **15 Prozent**, Geräte aus der EU und gleichgestellten Märkten erhalten **15 Prozent Bonus**.

- **Noch ein Entwurf:** Das Ministerium hat die Regelung am 18. November 2026 als Entwurf zur Konsultation gestellt; eine endgültige Fassung steht noch aus.
- **Gleichgestellte Märkte** sind laut Entwurf die Länder der Zollunion und Länder und Gebiete mit Freihandelsabkommen mit der EU. Die Liste im Entwurf nennt 85, darunter Schweiz, Vereinigtes Königreich, Türkei, Japan und „Korea, Republik“. Der Entwurf nennt diese Liste ausdrücklich unverbindlich; die verbindliche Liste soll mit der Regelung veröffentlicht werden.
- Den Nachweis über die Herkunft liefert der Hersteller.

Für Geräte mit passender Herkunft bleibt die Grundförderung damit bei 30 Prozent. Für alle anderen halbiert sie sich. Die endgültige Fassung wird für Januar 2027 erwartet.

## Ein Rechenbeispiel

Annahme: Du ersetzt eine 25 Jahre alte Ölheizung in deinem selbst bewohnten Einfamilienhaus. Die Wärmepumpe kostet 30.000 Euro. Dein Einkommen liegt über der Grenze für den Einkommensbonus.

| Antrag gestellt | Fördersatz | Förderfähige Kosten | Zuschuss |
|---|---|---|---|
| bis 31.01.2027 | 30 % + 16 % = 46 % | 28.000 € | 12.880 € |
| 01.02. bis 30.06.2027 | 30 % + 12 % = 42 % | 27.250 € | 11.445 € |
| Juli 2027, Gerät mit EU-Ursprung (Entwurf) | 15 % + 15 % + 12 % = 42 % | 27.250 € | 11.445 € |
| Juli 2027, Gerät ohne EU-Ursprung (Entwurf) | 15 % + 12 % = 27 % | 27.250 € | 7.357,50 € |

Wer bis Ende Januar beantragt, bekommt in diesem Beispiel 1.435 Euro mehr als im Februar. Mit Einkommensbonus fällt der Unterschied anders aus. Was bei dir drin ist, rechnet der [Förderrechner](/foerderrechner) aus.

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

## Quellen

- KfW: [Heizungsförderung für Privatpersonen – Wohngebäude (458)](https://www.kfw.de/inlandsfoerderung/Privatpersonen/Bestehende-Immobilie/F%C3%B6rderprodukte/Heizungsf%C3%B6rderung-f%C3%BCr-Privatpersonen-Wohngeb%C3%A4ude-(458)/)
- Bundesministerium für Wirtschaft und Energie: [Konsultation zur Einführung von Wertschöpfungsanforderungen für Wärmepumpen in der BEG](https://www.energiewechsel.de/KAENEF/Redaktion/DE/Downloads/konsultation-beg-wertschoepfungsanforderung.pdf?__blob=publicationFile&v=3) (Entwurf vom 18.11.2026)
- Viessmann: [Vitocal 200-A ie](https://www.viessmann.de/de/produkte/waermepumpe/vitocal-200-a-ie.html) (Herstellerangaben)
- F.A.Z., Technik und Motor: Bericht über die neue Monoblock-Wärmepumpe von Viessmann
- Verbraucherzentrale NRW: [Energieberatung](https://www.verbraucherzentrale.nrw/beratungsangebote/energieberatung-der-verbraucherzentrale-nordrheinwestfalen-121546)

Alle Förderangaben ohne Gewähr. Maßgeblich sind die Merkblätter der KfW am Tag deines Antrags.
',
  '/bilder/waermepumpe-montage-aussengeraet.webp',
  'Josef Kalenberg',
  NULL,
  'entwurf',
  NULL,
  'Wärmepumpe 2027: Kosten, KfW-Förderung, neue Geräte',
  'KfW 458 sinkt ab Februar 2027, ab Juli soll die Herkunft der Wärmepumpe zählen. Mit Rechenbeispiel: Was feststeht und ob sich Warten lohnt.'
);

-- Veröffentlichen:
-- UPDATE artikel SET status = 'veroeffentlicht', veroeffentlicht_am = UTC_TIMESTAMP(6), aktualisiert_am = UTC_TIMESTAMP(6)
-- WHERE slug = 'waermepumpe-2027-kosten-foerderung';
-- Veröffentlichung live ausgeführt am 01.12.2026, 11:35:55 UTC
