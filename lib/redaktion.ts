// Wer hinter den Texten steht: die Redaktion Baumarkt Niederrhein, verantwortlich ist
// Josef Kalenberg (siehe Impressum). Name, Byline und strukturierte Daten kommen von hier.

export const BASE_URL = "https://www.baumarkt-niederrhein.de";

export const REDAKTION_NAME = "Redaktion Baumarkt Niederrhein";
export const UEBER_UNS_URL = "/ueber-uns";

export const VERANTWORTLICH = {
  name: "Josef Kalenberg",
  ort: "Krefeld",
  beruf: "Entwickler",
};

export const SLOGAN = "Energetisch sanieren am Niederrhein: Förderung, Reihenfolge und Kosten, verständlich erklärt.";

export const BESCHREIBUNG =
  "Energetisch sanieren am Niederrhein: kostenloser Förderrechner für Heizung, Dämmung und Fenster plus Altbau-Ratgeber zu Reihenfolge und Kosten.";

const PERSON_ID = `${BASE_URL}${UEBER_UNS_URL}#josef-kalenberg`;
const ORGANISATION_ID = `${BASE_URL}/#organization`;

/** Die echte Person hinter der Redaktion (Schema.org Person). */
export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: VERANTWORTLICH.name,
  jobTitle: VERANTWORTLICH.beruf,
  url: `${BASE_URL}${UEBER_UNS_URL}`,
  homeLocation: { "@type": "Place", name: VERANTWORTLICH.ort },
  worksFor: { "@id": ORGANISATION_ID },
};

/** Die Redaktion als Organisation, gegründet und verantwortet von Josef Kalenberg. */
export const organisationSchema = {
  "@type": "Organization",
  "@id": ORGANISATION_ID,
  name: "Baumarkt Niederrhein",
  alternateName: REDAKTION_NAME,
  url: `${BASE_URL}/`,
  founder: { "@id": PERSON_ID },
};

/** Autor für article:author (Open Graph), gleich wie im Schema und in der RedaktionsBox. */
export const AUTOR_NAME = VERANTWORTLICH.name;

/**
 * Autorenangaben für Artikel-Schemas: Autor ist die verantwortliche Person,
 * Herausgeber die Organisation Baumarkt Niederrhein.
 */
export const autorenSchema = {
  author: personSchema,
  publisher: organisationSchema,
};
