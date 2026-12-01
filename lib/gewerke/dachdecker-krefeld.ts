import { ALTBAU_BASIS, seitenUrl } from "@/lib/altbau";
import { FOERDERRECHNER_URL } from "@/lib/foerderung/sichtbarkeit";
import { IMPRESSUM_ANBIETER, KONTAKT_EMAIL } from "@/lib/kontakt";
import { krefeld } from "@/lib/staedte/krefeld";
import { stadtseitenUrl } from "@/lib/staedte";
import type { GewerkSeite } from "@/lib/gewerke/typen";

// Gewerk-Seite Dachdecker Krefeld: /dachdecker-krefeld
//
// Angelegt am 01.12.2026. Alle Fakten stammen aus der Vorgabe der Redaktion und sind unten
// mit Quelle verlinkt. Fehlende Inhalte stehen als "[OFFEN: …]" im Text; solange einer
// davon übrig ist, bleibt die Seite noindex und fehlt in Sitemap und llms.txt.
// Keine Kosten, Preise oder Stundensätze eintragen.

const Q = {
  begIhkFreiburg:
    "https://www.ihk.de/freiburg/unternehmen-beraten/umwelt-energie-und-klimaschutz/energie-und-klimaschutz/neuerung-im-gebaeudeenergiegesetz-7133500",
  begOekozentrum: "https://oekozentrum.nrw/fileadmin/user_upload/pdfs/260818_Zusammenfassung_BEG-Reform.pdf",
  begIhkLippe:
    "https://www.ihk.de/lippe-detmold/hauptnavigation/beraten-und-informieren/energie/aktuelles/beg-em-und-heizungsfoerderung-7130330",
  bafa: "https://www.bafa.de",
  solarVerordnung:
    "https://recht.nrw.de/lrgv/rechtsverordnung/19062024-verordnung-zur-umsetzung-der-solaranlagen-pflicht-nach-ss-42a-und-ss/",
  solarVerbraucherzentrale:
    // Vorgabe war …-muss-120112 (404 am 01.12.2026); gleiche Seite wie im Solarpflicht-Artikel.
    "https://www.verbraucherzentrale.nrw/wissen/energie/erneuerbare-energien/solarpflicht-in-nrw-wann-photovoltaik-aufs-dach-muss-122177",
  hwoAnlageA: "https://www.gesetze-im-internet.de/hwo/anlage_a.html",
  handwerksrolle:
    "https://verwaltung.bund.de/leistungsverzeichnis/DE/leistung/99058007060008/herausgeber/RP-10282011/region/070000000000",
  hwkZahlen: "https://e-pflicht.ub.uni-duesseldorf.de/download/pdf/422746",
  dachFinanztip: "https://www.finanztip.de/heizen-sanieren/dachsanierung/",
  dachSchwaebischHall: "https://www.schwaebisch-hall.de/ratgeber/sanierungstipps/dach-erneuern.html",
  gmodgVerbraucherzentrale:
    "https://www.verbraucherzentrale.de/wissen/energie/energetische-sanierung/gmodg-was-steht-im-gebaeudemodernisierungsgesetz-13886",
  gmodgBaunetz:
    "https://www.baunetzwissen.de/daemmstoffe/fachwissen/richtlinien-verordnungen/gebaeudemodernisierungsgesetz-gmodg-10411131",
  dachCheck:
    "https://liv-ddh-sachsen.descript.de/media/modelfield_files/dokumente/dokument/datei/12_DachCheck_Wartung.pdf",
};

const SOLAR_ARTIKEL = seitenUrl("solarpflicht-nrw");
const ISFP_ARTIKEL = seitenUrl("energieberatung-isfp");

export const dachdeckerKrefeld: GewerkSeite = {
  pfad: "dachdecker-krefeld",
  gewerk: "Dachdecker",
  stadt: "Krefeld",
  stadtseitePfad: krefeld.pfad,
  freigegeben: true,
  stand: "2026-12-01",
  zuletztGeprueft: "Dezember 2026",
  seoTitel: "Dachdecker Krefeld: Betriebe, Förderung & Tipps zur Auswahl",
  seoBeschreibung:
    "Dachdecker in Krefeld finden: wann sich eine Dachsanierung lohnt, welche Förderung es gibt, was die Solarpflicht bedeutet und woran du einen guten Betrieb erkennst. Mit Förderrechner.",
  h1: "Dachdecker in Krefeld: Betriebe, Förderung und worauf du achten solltest",

  einleitung: `In Krefeld gibt es laut Schätzung der Handwerkskammer Düsseldorf rund 35 Dachdeckerbetriebe (Stand 2023, Quelle: [Handwerkskammer Düsseldorf, „Handwerk in Zahlen“](${Q.hwkZahlen})).

Besser ist es, das Dach rechtzeitig zu sanieren statt erst im Notfall. Dann bleibt Zeit, einen Betrieb in Ruhe auszuwählen und die Förderung vor dem Auftrag zu klären. Auf dieser Seite findest du, was bei Förderung und Solarpflicht gilt und woran du einen guten Dachdeckerbetrieb erkennst. Mehr zu Baumärkten und Fachhandel in der Stadt steht auf unserer Seite [Baumarkt Krefeld](${stadtseitenUrl(krefeld)}). Wenn am Haus mehr ansteht als das Dach, hilft unser Ratgeber [Altbau sanieren](${ALTBAU_BASIS}).`,

  abschnitte: [
    {
      // SPÄTER ERGÄNZEN: typische Krefelder Häuser (Baujahre, Dachformen, Material), sobald
      // geprüfte Angaben vorliegen, z. B. von einem Krefelder Dachdeckerbetrieb.
      id: "wann-lohnt-sich",
      titel: "Wann sich eine Dachsanierung lohnt",
      stand: "Dezember 2026",
      text: `- **Alter und Material:** Je nach Material hält ein Dach etwa 15 bis 75 Jahre. Eine Sanierung wird nötig, wenn Schäden zunehmen oder nach Unwettern größere Defekte auftreten ([Finanztip](${Q.dachFinanztip})).
- **Warnzeichen am Dachstuhl:** Risse in Pfetten oder Balken, gelöste Teile oder Sägemehl als Hinweis auf Holzwurmbefall ([Bausparkasse Schwäbisch Hall](${Q.dachSchwaebischHall})).
- **Fehlende Dämmung:** Nach § 35 des Gebäudemodernisierungsgesetzes (GModG), seit dem 29.07.2026 Nachfolger des GEG, müssen oberste Geschossdecken zu unbeheizten Dachräumen nachträglich gedämmt werden, wenn sie zu schlecht oder gar nicht gedämmt sind. Alternativ kann das Dach darüber gedämmt werden. Ausgenommen sind Ein- und Zweifamilienhäuser, deren Eigentümer seit Februar 2002 selbst darin wohnen. Nach einem Eigentümerwechsel gilt eine Frist von zwei Jahren ([Verbraucherzentrale](${Q.gmodgVerbraucherzentrale}), [BauNetz Wissen](${Q.gmodgBaunetz})).
- **Wenn das Dach ohnehin komplett erneuert wird:** Dann die [Solarpflicht](#solarpflicht) beachten und die Dämmung gleich mitplanen. Was an Förderung möglich ist, schätzt der [Förderrechner](${FOERDERRECHNER_URL}).
- **Vorsorge:** Regelmäßige Inspektion verlängert die Lebensdauer. Innungsbetriebe bieten dafür den vom Zentralverband des Deutschen Dachdeckerhandwerks autorisierten „DachCheck“ an ([Merkblatt DachCheck, PDF](${Q.dachCheck})).`,
      quellen: [
        { titel: "Finanztip: Dachsanierung", url: Q.dachFinanztip },
        { titel: "Schwäbisch Hall: Dach erneuern", url: Q.dachSchwaebischHall },
        { titel: "Verbraucherzentrale: Was steht im Gebäudemodernisierungsgesetz?", url: Q.gmodgVerbraucherzentrale },
        { titel: "BauNetz Wissen: Gebäudemodernisierungsgesetz (GModG)", url: Q.gmodgBaunetz },
        { titel: "Merkblatt DachCheck und Wartung (PDF)", url: Q.dachCheck },
      ],
    },
    {
      id: "foerderung",
      titel: "Förderung für Dachdämmung",
      stand: "Dezember 2026",
      text: `Die Bundesförderung für effiziente Gebäude, Einzelmaßnahmen (BEG EM), ist seit dem 21.07.2026 neu geregelt. Für Maßnahmen an der Gebäudehülle, zum Beispiel die Dachdämmung, bleibt die **Grundförderung unverändert bei 15 %** ([IHK Freiburg](${Q.begIhkFreiburg})).

Dazu können zwei Boni kommen ([Zusammenfassung der BEG-Reform, Ökozentrum NRW](${Q.begOekozentrum})):

- **iSFP-Bonus, 5 %:** mit einem [individuellen Sanierungsfahrplan (iSFP)](${ISFP_ARTIKEL}). Der Bonus gilt aber nur für den Betrag, der das Mindestinvestitionsvolumen übersteigt. Das Mindestinvestitionsvolumen entspricht der Förderhöchstgrenze ohne iSFP und liegt bei mindestens 30.000 €.
- **WPB-Bonus, 5 %, ab dem ersten Quartal 2027:** nur für die Dämmung der Gebäudehülle (nicht für Fenster), nur mit iSFP und nur für Wohngebäude mit einem Endenergiebedarf von mindestens 300 kWh/(m²a) oder mit Energieausweis der Klasse H.

Für Einzelmaßnahmen an der Gebäudehülle musst du eine Energieeffizienz-Expertin oder einen Energieeffizienz-Experten einbinden ([IHK Lippe zu Detmold](${Q.begIhkLippe})).

**Wichtig:** Förderbedingungen ändern sich. Prüfe sie vor dem Auftrag beim [BAFA](${Q.bafa}) oder mit einer Energieberaterin bzw. einem Energieberater.`,
      quellen: [
        { titel: "IHK Freiburg: Neuerung im Gebäudeenergiegesetz", url: Q.begIhkFreiburg },
        { titel: "Ökozentrum NRW: Zusammenfassung der BEG-Reform (PDF)", url: Q.begOekozentrum },
        { titel: "IHK Lippe zu Detmold: BEG EM und Heizungsförderung", url: Q.begIhkLippe },
        { titel: "Bundesamt für Wirtschaft und Ausfuhrkontrolle (BAFA)", url: Q.bafa },
      ],
      hinweisLink: {
        text: "Zum Förderrechner",
        href: FOERDERRECHNER_URL,
        beschreibung: "Wie viel Förderung für dein Dach drin ist, schätzt unser Förderrechner in wenigen Fragen.",
      },
    },
    {
      id: "solarpflicht",
      titel: "Solarpflicht bei Dachsanierung in NRW",
      text: `In NRW gilt **seit 2026 bei vollständiger Erneuerung der Dachhaut** eine Solarpflicht. Grundlage sind § 42a der Landesbauordnung (BauO NRW) und die Solaranlagen-Verordnung NRW. Sie gilt für „Gebäude, bei denen die vollständige Erneuerung der Dachhaut nach dem 1. Januar 2026 begonnen wird“ ([Solaranlagen-Verordnung NRW auf recht.nrw.de](${Q.solarVerordnung})).

Wie groß die Anlage sein muss und welche Ausnahmen es gibt, steht in der Verordnung. Verständlich erklärt es die [Verbraucherzentrale NRW](${Q.solarVerbraucherzentrale}). Unseren ausführlichen Ratgeber findest du hier: [Muss ich bei einer Dachsanierung in NRW Solar aufs Dach bauen?](${SOLAR_ARTIKEL})`,
      quellen: [
        { titel: "Land NRW: Solaranlagen-Verordnung NRW", url: Q.solarVerordnung },
        { titel: "Verbraucherzentrale NRW: Solarpflicht in NRW", url: Q.solarVerbraucherzentrale },
      ],
    },
    {
      id: "guter-betrieb",
      titel: "So erkennst du einen guten Dachdeckerbetrieb",
      text: `Dachdecker ist ein **zulassungspflichtiges Handwerk** ([Anlage A Nr. 4 der Handwerksordnung](${Q.hwoAnlageA})). Selbstständige Dachdeckerbetriebe müssen in der **Handwerksrolle** eingetragen sein. Für den Eintrag in die Handwerksrolle braucht die Betriebsleitung einen Meisterbrief oder eine gleichwertige Qualifikation ([Verwaltungsportal des Bundes](${Q.handwerksrolle})). Frag vor dem Auftrag danach.

Außerdem gilt:

- **Schriftliches Angebot nach Besichtigung:** Lass den Betrieb das Dach ansehen, bevor er ein Angebot schreibt, und lass dir das Angebot schriftlich geben.
- **Referenzen:** Frag nach Arbeiten, die der Betrieb bereits ausgeführt hat.
- **Gewährleistung schriftlich festhalten:** Halte die Gewährleistung im Vertrag schriftlich fest.`,
    },
  ],

  kosten: {
    titel: "Was kostet eine Dachsanierung?",
    text: "Was deine Dachsanierung kostet, hängt von Fläche, Material und Zustand ab. Einen verbindlichen Preis bekommst du nur über ein Angebot nach Besichtigung.",
  },

  anfrage: {
    titel: "Dachdecker in Krefeld anfragen",
    text: "Wir vermitteln deine Anfrage an einen geprüften Dachdeckerbetrieb aus Krefeld.",
    partner: [],
    // RECHTLICH ZU PRÜFEN (Entwurf vom 01.12.2026, vor dem Freischalten des Formulars):
    // - Empfänger ist der Verantwortliche wie im Impressum (IMPRESSUM_ANBIETER, lib/kontakt.ts).
    // - Reicht "ein geprüfter Dachdeckerbetrieb aus Krefeld" oder muss der Betrieb namentlich
    //   genannt werden (ggf. Name nach Weitergabe per Mail mitteilen)?
    // - Speicherdauer und Rechtsgrundlage in der Datenschutzerklärung ergänzen.
    einwilligung: `Ich willige ein, dass ${IMPRESSUM_ANBIETER.join(", ")}, meine Angaben aus diesem Formular speichert, um meine Anfrage zu bearbeiten, und sie an einen geprüften Dachdeckerbetrieb aus Krefeld (Partnerbetrieb von Baumarkt Niederrhein) weitergibt, damit dieser mich zu meiner Anfrage kontaktiert. Ich kann die Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen, zum Beispiel per E-Mail an ${KONTAKT_EMAIL}.`,
  },

  faq: [
    {
      frage: "Gibt es Förderung für Dachdämmung?",
      antwort: `Ja. Über die BEG-Einzelmaßnahmen gibt es für Maßnahmen an der Gebäudehülle, zum Beispiel die Dachdämmung, eine Grundförderung von 15 %. Mit individuellem Sanierungsfahrplan (iSFP) kommen 5 % iSFP-Bonus dazu, allerdings nur auf den Betrag über dem Mindestinvestitionsvolumen. Ab dem ersten Quartal 2027 gibt es unter engen Bedingungen zusätzlich den WPB-Bonus von 5 %. Förderbedingungen ändern sich, prüfe sie vor dem Auftrag beim [BAFA](${Q.bafa}). Stand: Dezember 2026.`,
    },
    {
      frage: "Muss ich bei einer Dachsanierung in NRW eine PV-Anlage installieren?",
      antwort: `In NRW gilt seit 2026 bei vollständiger Erneuerung der Dachhaut eine Solarpflicht (§ 42a BauO NRW). Die Solaranlagen-Verordnung NRW gilt für „Gebäude, bei denen die vollständige Erneuerung der Dachhaut nach dem 1. Januar 2026 begonnen wird“ ([recht.nrw.de](${Q.solarVerordnung})). Mindestgröße und Ausnahmen erklärt die [Verbraucherzentrale NRW](${Q.solarVerbraucherzentrale}).`,
    },
    {
      frage: "Brauche ich für die Förderung einen Energieberater?",
      antwort: `Für Einzelmaßnahmen an der Gebäudehülle, also auch für die Dachdämmung, ist die Einbindung einer Energieeffizienz-Expertin oder eines Energieeffizienz-Experten erforderlich. Für den iSFP-Bonus und den WPB-Bonus brauchst du außerdem einen individuellen Sanierungsfahrplan.`,
    },
    {
      frage: "Woran erkenne ich einen zugelassenen Dachdeckerbetrieb?",
      antwort: `Dachdecker ist ein zulassungspflichtiges Handwerk nach Anlage A Nr. 4 der Handwerksordnung. Selbstständige Betriebe müssen in der Handwerksrolle eingetragen sein. Dafür braucht die Betriebsleitung einen Meisterbrief oder eine gleichwertige Qualifikation ([Verwaltungsportal des Bundes](${Q.handwerksrolle})). Frag den Betrieb vor dem Auftrag danach.`,
    },
    {
      frage: "Wie viele Dachdeckerbetriebe gibt es in Krefeld?",
      antwort: `Laut Schätzung der Handwerkskammer Düsseldorf rund 35 (Stand 2023).`,
    },
  ],
};
