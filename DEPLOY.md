# Deploy

Die Seite www.baumarkt-niederrhein.de läuft bei Mittwald als Node.js-App
„Baumarkt-Niederrhein“ (App `a-xkaxum`, Projekt `p-c1s8hh`) im Verzeichnis
`/html/baumarkt-niederrhein`. Vercel wird nicht mehr verwendet.

## Ablauf

1. Änderungen auf `main` pushen. Der Server steht auf `main` und holt nur
   diesen Branch per Fast-Forward.
2. Per SSH auf dem Server `deploy.sh` starten:

   ```
   ssh mittwald-baumarkt 'cd /html/baumarkt-niederrhein && ./deploy.sh'
   ```

`deploy.sh` macht der Reihe nach:

- `git pull --ff-only` auf `main`
- `npm ci --include=dev` und `npm run build` (der Build liest die Inhalte aus MySQL)
- App mit `mittnitectl job stop node` anhalten, auf freien Port warten,
  mit `mittnitectl job start node` starten
- prüfen, dass `/robots.txt` und `/` antworten und der Job läuft

Am Ende steht „Deploy abgeschlossen: <commit>“. Bricht `git pull --ff-only` ab,
gibt es auf dem Server lokale Änderungen oder abweichende Commits: erst klären,
nicht erzwingen.

## SSH-Zugang

Eintrag in `~/.ssh/config` auf dem Arbeitsrechner:

```
Host mittwald-baumarkt
    HostName ssh.lashorst.project.host
    User service@medienwerkstatt-niederrhein.de@a-xkaxum
    IdentityFile ~/.ssh/id_ed25519_mittwald
    IdentitiesOnly yes
```

Der öffentliche Schlüssel ist im Mittwald-mStudio hinterlegt. Der private
Schlüssel liegt nur auf dem Arbeitsrechner und gehört nicht ins Repository.

## Umgebungsvariablen

Die Datenbank-Zugangsdaten stehen als `BAUMARKT_MYSQL_*` (Namen siehe
`.env.example` und `lib/db.ts`) auf dem Server in
`/html/baumarkt-niederrhein/.env`, lokal in `.env.local`.
Werte nie committen.

Für Matomo braucht die Server-`.env` zusätzlich `NEXT_PUBLIC_MATOMO_URL`,
`NEXT_PUBLIC_MATOMO_SITE_ID` und `NEXT_PUBLIC_MATOMO_HOSTS` (Werte siehe
`.env.example`). Sie werden beim Build fest eingesetzt: Nach einer Änderung
`deploy.sh` neu laufen lassen. Fehlt eine davon, wird nicht gemessen.

Für die Google Search Console kommt `NEXT_PUBLIC_GSC_VERIFICATION` dazu: nur
der Code aus dem HTML-Tag `<meta name="google-site-verification" content="…">`.
Auch er wird beim Build eingesetzt, danach also `deploy.sh` laufen lassen.

## Testdatenbank für die lokale Entwicklung

Lokal (`.env.local`) gehört nur die Testdatenbank hin, die Live-Datenbank nur in die
Server-`.env`. Beide Dateien tragen `BAUMARKT_DB_UMGEBUNG` (`test` bzw. `produktion`);
ohne den Wert speichert das Anfrageformular nichts.

Einmalig im mStudio (Projekt `p-c1s8hh`) anlegen:

1. **Datenbanken → MySQL → neue Datenbank**, z. B. Beschreibung „baumarkt-test“,
   gleiche MySQL-Version wie die Live-Datenbank, Zeichensatz `utf8mb4`.
2. Dazu einen **eigenen Benutzer** mit eigenem Passwort (nicht den Live-Benutzer).
3. Für diesen Benutzer **denselben Zugriffsweg** freigeben, über den der Arbeitsrechner
   heute die Live-Datenbank erreicht (externer Zugriff bzw. SSH-Tunnel).
4. Host, Port, Datenbankname, Benutzer und Passwort in `.env.local` als
   `BAUMARKT_MYSQL_*` eintragen, dazu `BAUMARKT_DB_UMGEBUNG=test`.
5. Inhalte einspielen: Struktur aus `db/mysql/001_schema.sql` … `006_anfragen.sql`,
   Inhalte am einfachsten aus dem Backup der Live-Datenbank (Abschnitt unten).

## Backup vor Änderungen an der Live-Datenbank

Vor jedem Eingriff in die Live-Datenbank (z. B. `006_anfragen.sql`) ein Backup ziehen:
im mStudio unter **Datenbanken → Backups** oder per `mysqldump` über SSH.
Erst danach das SQL ausführen.
