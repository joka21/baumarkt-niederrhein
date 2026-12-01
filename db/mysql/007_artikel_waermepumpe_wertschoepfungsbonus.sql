-- Wärmepumpen-Artikel: Abschnitt „Was ab Juli 2027 geplant ist“ (Wertschöpfungsbonus).
-- Gleicher Text wie in 005_artikel_waermepumpe_2027.sql (Stand 01.12.2026).
--
-- NOCH NICHT AUSGEFÜHRT. Erst nach Freigabe und Backup der Live-Datenbank ausführen.
--
-- Ersetzt 3 einzelne Zeilen (keine Zeilenumbrüche im Suchtext). Die WHERE-Bedingung
-- greift nur, wenn alle alten Zeilen noch unverändert im Artikel stehen; sonst wird
-- keine Zeile geändert (0 rows affected) und nichts halb ersetzt.
--
-- Vorher prüfen (muss 1 ergeben):
-- SELECT COUNT(*) FROM artikel WHERE slug = 'waermepumpe-2027-kosten-foerderung'
--   AND LOCATE('Hier ist noch nichts beschlossen. Die KfW hatte zuerst das erste Quartal 2027 genannt. Nach einem Entwurf des Bundeswirtschaftsministeriums vom 18. November 2026 soll es so kommen:', inhalt) > 0
--   AND LOCATE('- Ab dem **1. Juli 2027** sinkt die Grundförderung für Wärmepumpen von 30 auf **15 Prozent**.', inhalt) > 0
--   AND LOCATE('- Dafür gibt es einen **Wertschöpfungsbonus von 15 Prozent**, wenn die Wärmepumpe ihren Ursprung in der EU hat. Als gleichwertig zählen laut Entwurf auch rund 85 Länder mit Freihandelsabkommen oder Zollunion, etwa die Schweiz, Großbritannien, die Türkei, Japan und Südkorea. China, Indien und die USA gehören nicht dazu.', inhalt) > 0;

SET NAMES utf8mb4;
SET time_zone = '+00:00';

UPDATE artikel
SET inhalt = REPLACE(REPLACE(REPLACE(inhalt,
    'Hier ist noch nichts beschlossen. Die KfW hatte zuerst das erste Quartal 2027 genannt. Nach einem Entwurf des Bundeswirtschaftsministeriums vom 18. November 2026 soll es so kommen:',
    'Für Wärmepumpen ist ein **Wertschöpfungsbonus** geplant. Die KfW hatte ihn für das erste Quartal 2027 angekündigt; laut aktuellem Umsetzungskonzept des Bundeswirtschaftsministeriums soll er zum **1. Juli 2027** starten. Beschlossen ist das noch nicht. Dann sinkt die Grundförderung für Wärmepumpen auf **15 Prozent**, Geräte aus der EU und gleichgestellten Märkten erhalten **15 Prozent Bonus**.'),
    '- Ab dem **1. Juli 2027** sinkt die Grundförderung für Wärmepumpen von 30 auf **15 Prozent**.',
    '- **Noch ein Entwurf:** Das Ministerium hat die Regelung am 18. November 2026 als Entwurf zur Konsultation gestellt; eine endgültige Fassung steht noch aus.'),
    '- Dafür gibt es einen **Wertschöpfungsbonus von 15 Prozent**, wenn die Wärmepumpe ihren Ursprung in der EU hat. Als gleichwertig zählen laut Entwurf auch rund 85 Länder mit Freihandelsabkommen oder Zollunion, etwa die Schweiz, Großbritannien, die Türkei, Japan und Südkorea. China, Indien und die USA gehören nicht dazu.',
    '- **Gleichgestellte Märkte** sind laut Entwurf die Länder der Zollunion und Länder und Gebiete mit Freihandelsabkommen mit der EU. Die Liste im Entwurf nennt 85, darunter Schweiz, Vereinigtes Königreich, Türkei, Japan und „Korea, Republik“. Der Entwurf nennt diese Liste ausdrücklich unverbindlich; die verbindliche Liste soll mit der Regelung veröffentlicht werden.'),
    aktualisiert_am = UTC_TIMESTAMP(6)
WHERE slug = 'waermepumpe-2027-kosten-foerderung'
  AND LOCATE('Hier ist noch nichts beschlossen. Die KfW hatte zuerst das erste Quartal 2027 genannt. Nach einem Entwurf des Bundeswirtschaftsministeriums vom 18. November 2026 soll es so kommen:', inhalt) > 0
  AND LOCATE('- Ab dem **1. Juli 2027** sinkt die Grundförderung für Wärmepumpen von 30 auf **15 Prozent**.', inhalt) > 0
  AND LOCATE('- Dafür gibt es einen **Wertschöpfungsbonus von 15 Prozent**, wenn die Wärmepumpe ihren Ursprung in der EU hat. Als gleichwertig zählen laut Entwurf auch rund 85 Länder mit Freihandelsabkommen oder Zollunion, etwa die Schweiz, Großbritannien, die Türkei, Japan und Südkorea. China, Indien und die USA gehören nicht dazu.', inhalt) > 0;

-- Danach prüfen (muss 1 ergeben):
-- SELECT COUNT(*) FROM artikel WHERE slug = 'waermepumpe-2027-kosten-foerderung'
--   AND LOCATE('eine endgültige Fassung steht noch aus', inhalt) > 0
--   AND LOCATE('Stellungnahmen sind bis', inhalt) = 0
--   AND LOCATE('Großbritannien', inhalt) = 0;
