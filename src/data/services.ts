/**
 * Tjänstedata — en källa för tjänstekort, navigering, relaterade tjänster
 * och sidhuvuden. Sidornas långa brödtext ligger i respektive sida under
 * src/pages/tjanster/.
 */
export interface Service {
  slug: string;
  /** Kort namn för kort, navigering och länkar */
  name: string;
  /** H1 på tjänstesidan */
  h1: string;
  /** Kort beskrivning för tjänstekort och tjänsteöversikten */
  teaser: string;
  /** Ikon-id i Icon.astro */
  icon: 'bemanning' | 'klinik' | 'handledning' | 'utbildning';
  metaTitle: string;
  metaDescription: string;
  /** Slugs till relaterade tjänster som listas längst ned på sidan */
  related: string[];
}

export const SERVICES: Service[] = [
  {
    slug: 'bemanning-tandlakare',
    name: 'Bemanning av tandläkare',
    h1: 'Bemanning och uthyrning av tandläkare',
    teaser:
      'Hyr en legitimerad tandläkare för vikariat eller längre uppdrag. Kort startsträcka, trygg patientvård och full journalföring från dag ett.',
    icon: 'bemanning',
    metaTitle: 'Bemanning tandläkare – hyr vikarierande tandläkare',
    metaDescription:
      'Hyr legitimerad tandläkare för vikariat eller längre uppdrag. Snabb start, trygg patientvård och full journalföring när din klinik behöver förstärkning.',
    related: ['klinikutveckling', 'handledning-mentorskap'],
  },
  {
    slug: 'klinikutveckling',
    name: 'Klinikutveckling',
    h1: 'Klinikutveckling och verksamhetsrådgivning',
    teaser:
      'Rådgivning som stärker patientflöden, ekonomi och arbetsmiljö — med utgångspunkt i hur en klinik faktiskt fungerar i vardagen.',
    icon: 'klinik',
    metaTitle: 'Klinikutveckling tandvård – utveckla din klinik',
    metaDescription:
      'Klinikutveckling och verksamhetsrådgivning för tandvården. Effektivare patientflöden, bättre ekonomi och nöjdare team – med stöd av erfaren tandläkarkonsult.',
    related: ['utbildning-tandvard', 'bemanning-tandlakare'],
  },
  {
    slug: 'handledning-mentorskap',
    name: 'Handledning & mentorskap',
    h1: 'Handledning och mentorskap för tandläkare',
    teaser:
      'Strukturerad handledning för nya och utlandsutbildade tandläkare. Klinisk trygghet, snabbare utveckling och lägre personalomsättning.',
    icon: 'handledning',
    metaTitle: 'Handledning tandläkare – mentorskap som ger trygghet',
    metaDescription:
      'Strukturerad handledning och mentorskap för nya och utlandsutbildade tandläkare. Bygg klinisk trygghet, höj kvaliteten och behåll kompetensen på kliniken.',
    related: ['utbildning-tandvard', 'bemanning-tandlakare'],
  },
  {
    slug: 'utbildning-tandvard',
    name: 'Utbildning för tandvårdsteam',
    h1: 'Utbildning och föreläsningar för tandvårdsteam',
    teaser:
      'Skräddarsydda utbildningar och föreläsningar som lyfter hela teamet — praktiknära, evidensbaserat och direkt användbart i kliniken.',
    icon: 'utbildning',
    metaTitle: 'Utbildning tandvård – kurser & föreläsningar för team',
    metaDescription:
      'Skräddarsydda utbildningar och föreläsningar för hela tandvårdsteamet. Praktiknära innehåll som stärker kvalitet, samarbete och patientbemötande.',
    related: ['handledning-mentorskap', 'klinikutveckling'],
  },
];

export function getService(slug: string): Service {
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) throw new Error(`Okänd tjänst: ${slug}`);
  return service;
}

export function serviceUrl(slug: string): string {
  return `/tjanster/${slug}/`;
}
