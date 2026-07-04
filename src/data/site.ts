/**
 * Central plats för alla företagsuppgifter.
 * Allt som innehåller [ÄNDRA: …] är platshållare som måste bytas före lansering.
 * Detta är den enda fil du behöver ändra för kontaktuppgifter och liknande.
 */
export const SITE = {
  name: 'Tandläkar Konsult',

  /** [ÄNDRA: riktig domän] — måste matcha `site` i astro.config.mjs */
  url: 'https://www.tandlakarkonsult.se',

  /** Telefonnummer som visas på sajten. [ÄNDRA: telefon, t.ex. 070-123 45 67] */
  phone: '[ÄNDRA: telefon]',

  /** Telefonnummer i internationellt format för tel:-länkar. [ÄNDRA: t.ex. +46701234567] */
  phoneHref: 'tel:[ÄNDRA-telefon]',

  /** [ÄNDRA: e-postadress] */
  email: '[ÄNDRA: e-post]',

  /** E-postlänk (mailto:). [ÄNDRA: e-postadress] */
  emailHref: 'mailto:[ÄNDRA-epost]',

  /** Ort där verksamheten utgår ifrån. [ÄNDRA: ort] */
  city: '[ÄNDRA: ort]',

  /** Organisationsnummer. [ÄNDRA: org.nr] */
  orgNr: '[ÄNDRA: org.nr]',

  /** Grundarens namn. [ÄNDRA: grundarens namn] */
  founder: '[ÄNDRA: grundarens namn]',

  /** Antal års klinisk erfarenhet. [ÄNDRA: X] */
  yearsExperience: '[ÄNDRA: X]',

  /** Antal genomförda uppdrag/kliniker. [ÄNDRA: antal] */
  completedAssignments: '[ÄNDRA: antal]',

  /**
   * Endpoint för kontaktformuläret.
   * [ÄNDRA: formulär-endpoint, t.ex. https://formspree.io/f/XXXXXXXX]
   * Så länge platshållaren står kvar visas en notis om att formuläret inte är aktivt.
   */
  formEndpoint: '[ÄNDRA: formulär-endpoint]',
} as const;

/** Sant när formulärets endpoint fortfarande är en platshållare. */
export const FORM_IS_PLACEHOLDER = SITE.formEndpoint.includes('[ÄNDRA');
