import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

// Benachrichtigung per Mail über eine neue Anfrage.
//
// Zugangsdaten nur aus Umgebungsvariablen (Server-.env bzw. .env.local), nie im Code.
// Namen mit Präfix BAUMARKT_ wie bei der Datenbank (siehe lib/db.ts). Liste in .env.example.
//
// Die Mail enthält bewusst keine Angaben der anfragenden Person (Name, Kontakt, Text),
// nur Kennung, Seite und PLZ. Die vollständige Anfrage steht in der Tabelle anfragen.

function pflicht(name: string): string {
  const wert = process.env[name];
  if (!wert) throw new Error(`Umgebungsvariable ${name} fehlt.`);
  return wert;
}

function erzeugeTransport(): Transporter {
  const port = Number(pflicht("BAUMARKT_SMTP_PORT"));
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("Umgebungsvariable BAUMARKT_SMTP_PORT ist keine gültige Portnummer.");
  }
  return nodemailer.createTransport({
    host: pflicht("BAUMARKT_SMTP_HOST"),
    port,
    // 465 = TLS von Anfang an; 587 = STARTTLS, dann zwingend verschlüsselt
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: pflicht("BAUMARKT_SMTP_USER"), pass: pflicht("BAUMARKT_SMTP_PASSWORD") },
  });
}

const globalFuerMail = globalThis as typeof globalThis & { __smtpTransport?: Transporter };

function transport(): Transporter {
  globalFuerMail.__smtpTransport ??= erzeugeTransport();
  return globalFuerMail.__smtpTransport;
}

export type Benachrichtigung = {
  id: string;
  seite: string;
  gewerk: string;
  stadt: string;
  plz: string;
  /** Aus der Testumgebung: Betreff bekommt "[TEST]". */
  test: boolean;
};

export async function benachrichtige(b: Benachrichtigung): Promise<void> {
  await transport().sendMail({
    from: pflicht("BAUMARKT_ANFRAGEN_MAIL_VON"),
    to: pflicht("BAUMARKT_ANFRAGEN_MAIL_AN"),
    subject: `${b.test ? "[TEST] " : ""}Neue Anfrage: ${b.gewerk} ${b.stadt} (PLZ ${b.plz})`,
    text: [
      `Neue Anfrage über /${b.seite}`,
      "",
      `Gewerk: ${b.gewerk}`,
      `Stadt: ${b.stadt}`,
      `PLZ: ${b.plz}`,
      `Kennung: ${b.id}`,
      "",
      "Die vollständige Anfrage steht in der Tabelle anfragen:",
      `SELECT * FROM anfragen WHERE id = '${b.id}';`,
    ].join("\n"),
  });
}
