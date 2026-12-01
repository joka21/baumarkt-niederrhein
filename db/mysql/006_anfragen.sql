-- Anfragen aus den Formularen der Gewerk-Seiten (z. B. /dachdecker-krefeld).
--
-- NOCH NICHT AUSGEFÜHRT. Erst nach Freigabe und nach einem Backup der Live-Datenbank
-- anlegen; zuerst in der Testdatenbank ausprobieren.
--
-- Hinweis: 001_schema.sql sah vor, Anfragen künftig im "Hub" zu speichern. Diese Tabelle
-- ist die Übergangslösung (Variante A, entschieden am 01.12.2026).
--
-- Konventionen wie in 001_schema.sql: UUID als CHAR(36), Zeitstempel als DATETIME(6) in UTC.
-- Gespeichert werden nur die Angaben aus dem Formular plus Einwilligung; keine IP-Adresse.
-- Löschfrist: [rechtlich zu prüfen], z. B. per regelmäßigem DELETE nach Abschluss.
--
-- Status pflegen (von Hand, z. B. im Datenbank-Werkzeug im mStudio):
--   UPDATE anfragen SET status = 'weitergeleitet', notiz = '…',
--     aktualisiert_am = UTC_TIMESTAMP(6) WHERE id = '…';

SET NAMES utf8mb4;

CREATE TABLE anfragen (
  id                 CHAR(36)      NOT NULL DEFAULT (UUID()),
  erstellt_am        DATETIME(6)   NOT NULL DEFAULT (UTC_TIMESTAMP(6)),
  aktualisiert_am    DATETIME(6)   NULL,
  -- Herkunft: Pfad der Seite (ohne Schrägstrich), Gewerk und Stadt aus lib/gewerke
  seite              VARCHAR(255)  NOT NULL,
  gewerk             VARCHAR(100)  NOT NULL,
  stadt              VARCHAR(100)  NOT NULL,
  status             ENUM('neu', 'weitergeleitet', 'auftrag', 'kein_auftrag')
                                   NOT NULL DEFAULT 'neu',
  -- Angaben der anfragenden Person
  name               VARCHAR(200)  NOT NULL,
  email              VARCHAR(254)  NOT NULL,
  telefon            VARCHAR(50)   NULL,
  plz                CHAR(5)       NOT NULL,
  anliegen           TEXT          NOT NULL,
  -- Nachweis der Einwilligung: genauer Wortlaut zum Zeitpunkt der Anfrage
  einwilligung_text  TEXT          NOT NULL,
  einwilligung_am    DATETIME(6)   NOT NULL,
  -- Interne Notiz, z. B. an welchen Betrieb weitergeleitet
  notiz              TEXT          NULL,
  PRIMARY KEY (id),
  KEY anfragen_status (status),
  KEY anfragen_erstellt_am (erstellt_am)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
