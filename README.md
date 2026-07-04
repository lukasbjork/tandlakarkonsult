# Tandläkar Konsult — webbplats

Modern, SEO-optimerad och helt statisk webbplats för Tandläkar Konsult — en legitimerad
tandläkare som erbjuder konsulttjänster (bemanning, klinikutveckling, handledning och
utbildning) till tandvårdskliniker.

**Stack:** [Astro](https://astro.build) 7 + Tailwind CSS 4 · inga ramverkskomponenter ·
minimal JavaScript (mobilmeny + scroll-animationer) · självhostade typsnitt (Fraunces + Inter
via Fontsource) · inga cookies eller spårningsskript.

## Köra lokalt

```bash
npm install
npm run dev        # dev-server på http://localhost:4321
npm run build      # bygger till dist/
npm run preview    # förhandsgranskar dist/
```

Kräver Node 18.17+ (byggd med Node 24).

## Var man ändrar saker

| Vad | Var |
|---|---|
| **Kontaktuppgifter, org.nr, ort, grundare, formulär-endpoint** | `src/data/site.ts` — samlar nästan alla `[ÄNDRA]`-platshållare |
| Tjänsternas namn, teasers och meta-taggar | `src/data/services.ts` |
| Sidornas brödtext | `src/pages/**/*.astro` |
| Omdömen (platshållarcitat) | `src/components/Testimonials.astro` |
| **Färger, typsnitt, skuggor, maxbredd** | `src/styles/global.css` (`@theme`-blocket) |
| Domän för canonical/sitemap | `site` i `astro.config.mjs` + `SITE.url` i `src/data/site.ts` + `public/robots.txt` |
| Og-bild och favicons | `scripts/generate-og.mjs` — kör `node scripts/generate-og.mjs` efter ändring |
| Logotyp/bågmärke | `src/components/Header.astro` + `public/favicon.svg` |

### Aktivera kontaktformuläret

Formuläret pekar på en platshållar-endpoint och visar en varning tills den bytts ut:

1. Skapa ett gratis formulär på [formspree.io](https://formspree.io) (eller motsvarande tjänst)
2. Klistra in endpointen i `formEndpoint` i `src/data/site.ts`
3. Bygg om — varningen försvinner automatiskt

## Deploy

**Vercel (nuvarande upplägg):** repot är kopplat till Vercel som auto-deployar `main`.
Astro detekteras automatiskt (build: `astro build`, output: `dist`). Manuell deploy:
`npx vercel --prod`.

**Netlify:** `netlify deploy --prod --dir=dist` efter `npm run build`, eller koppla repot
(build command `npm run build`, publish directory `dist`).

**Vanligt webbhotell:** ladda upp innehållet i `dist/` till webbroten. Sajten är 100 %
statisk och kräver ingen server-runtime.

## Lanseringschecklista

- [ ] Byt ut **alla** `[ÄNDRA: …]`-platshållare (lista nedan)
- [ ] Koppla riktig domän i Vercel och uppdatera `site` i `astro.config.mjs`,
      `SITE.url` i `src/data/site.ts` samt Sitemap-raden i `public/robots.txt`
- [ ] Aktivera formulär-endpoint (se ovan)
- [ ] Verifiera domänen i [Google Search Console](https://search.google.com/search-console)
- [ ] Skicka in `https://www.tandlakarkonsult.se/sitemap-index.xml` i Search Console
- [ ] Skapa/gör anspråk på [Google Företagsprofil](https://business.google.com) med samma
      namn, telefon och ort som på sajten
- [ ] Låt juridisk expertis granska integritetspolicyn
- [ ] Testa formuläret skarpt och ring test på tel-länkarna från mobil

## Platshållare som måste bytas (`[ÄNDRA: …]`)

Sök i projektet efter `[ÄNDRA` för att hitta samtliga. Sammanfattning:

- **`src/data/site.ts`** (den viktigaste filen — allt samlat):
  telefon (visning + `tel:`-format), e-post (visning + `mailto:`), ort, org.nr,
  grundarens namn, antal års erfarenhet, antal genomförda uppdrag, formulär-endpoint,
  riktig domän
- **`astro.config.mjs`**: riktig domän (`site`)
- **`public/robots.txt`**: domänen i Sitemap-raden
- **`src/components/Testimonials.astro`**: tre riktiga referenser (citat, namn, roll)
- **`src/pages/om-oss.astro`**: klinisk bakgrund, vidareutbildningar/specialistkompetens,
  antal år
- **`src/pages/tjanster/utbildning-tandvard.astro`**: ev. spetsämnen i FAQ-svaret
- **`src/pages/integritetspolicy.astro`**: datum för senaste uppdatering + lista över
  leverantörer (formulärtjänst m.m.)

## Antaganden som gjorts

- **Domän:** `https://www.tandlakarkonsult.se` används som platshållare i canonical,
  sitemap och robots.txt tills riktig domän kopplas.
- **Formulär:** Formspree-liknande endpoint antas (Netlify Forms fungerar inte på Vercel).
  Tills endpointen bytts visas en tydlig varning vid formuläret så att inga förfrågningar
  tappas i tysthet.
- **Og-bild:** en gemensam bild (1200×630) för alla sidor, genererad i profilfärgerna.
- **Tjänsteuppdelning:** de fyra tjänsterna enligt uppdraget behölls — en indexerbar
  undersida per tjänst.
- **Typsnitt i og-bilden:** genereras med systemets serif (Georgia) eftersom bilden byggs
  utan webbläsare; sajten själv använder Fraunces.

## SEO-funktioner

- Unik title + meta description + canonical på varje sida
- Open Graph + Twitter Cards med genererad og-bild
- JSON-LD: `ProfessionalService` (startsidan), `BreadcrumbList` (alla undersidor),
  `FAQPage` (startsida + tjänstesidor)
- `sitemap-index.xml` (autogenererad) + `robots.txt`
- Semantisk HTML, exakt en H1 per sida, skip-länk, synliga fokusmarkeringar (WCAG 2.1 AA)
- Scroll-animationer respekterar `prefers-reduced-motion` och fungerar utan JavaScript
- Självhostade typsnitt med preload + `font-display: swap`, ingen extern trafik alls
