-- Titelbilder für Ratgeber-Artikel (November 2026). Die Dateien liegen in public/bilder/.
-- aktualisiert_am bleibt unverändert: Ein Bild ändert nicht den inhaltlichen Stand.
-- Vor dem Ausführen prüfen: SELECT slug, cover_url FROM artikel;

UPDATE artikel
SET cover_url = '/bilder/bodenbelag-auswaehlen-bodenleger.webp'
WHERE slug = 'bodenbelag-richtig-auswaehlen';
