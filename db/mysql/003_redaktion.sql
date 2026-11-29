-- Figuren raus (November 2026): Autor ist immer die Redaktion Baumarkt Niederrhein.
-- Der Code wertet das Feld "autor" nicht mehr aus; diese Änderung räumt nur die Daten auf.
-- Vor dem Ausführen prüfen: SELECT slug, autor, seo_beschreibung FROM artikel;

UPDATE artikel SET autor = 'Redaktion Baumarkt Niederrhein';

UPDATE artikel
SET seo_beschreibung = REPLACE(seo_beschreibung, 'Sandra erklärt, welcher', 'Wir erklären, welcher')
WHERE slug = 'bodenbelag-richtig-auswaehlen';

-- Danach prüfen, ob in Texten noch Figuren vorkommen:
-- SELECT slug FROM artikel
-- WHERE CONCAT_WS(' ', titel, auszug, inhalt, seo_titel, seo_beschreibung)
--   REGEXP 'Willi|Sandra|Rolf|Marco|Lena|Petra|Steinkauz|Biberin|Fuchs|Feldhase|Kiebitz|Blässgans';
