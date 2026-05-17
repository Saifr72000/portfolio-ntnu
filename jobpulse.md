# JobPulse — plakatbrief

> **Formål med denne filen:** Gi nok kontekst til å lage en **A3-plakat** for utstilling. Plakaten skal ha **lite tekst**, **sterke visuelle elementer**, og tydelige farger. Bruk korte overskrifter og punktlister — ikke lange avsnitt på selve plakaten.

---

## Én setning (tagline til plakat)

**Én plattform for rekrutteringskampanjer — fra bestilling til kandidat.**

---

## Hva er JobPulse?

JobPulse er en **B2B-plattform** for administrasjon av rekrutteringskampanjer, utviklet som **bacheloroppgave** ved NTNU for kunden **En Lys Fremtid AS** (norsk rekrutterings- og bemanningsbyrå).

Plattformen samler det som før lå spredt i regneark, e-post og separate annonse-dashboards: **bestillinger, kampanjerapportering, kandidatsporing og mediebank** — i ett system med separate flater for byrå (admin) og kunde (klient).

**Type prosjekt:** Team (2 webutviklere + 1 interaksjonsdesigner)  
**År:** 2025  
**Saif Ranas rolle:** Fullstack MERN, integrasjoner, adaptermønster, API og klient-/admin-grensesnitt

---

## Bakgrunn og årsak til prosjektet

**Problem:** Rekrutteringsbyrået håndterte ordrer, kampanjedata og kandidater på tvers av mange verktøy. Det ga dobbeltarbeid, dårlig oversikt og vanskelig rapportering mot kunder.

**Hvorfor prosjektet ble laget:** Kunden trengte et **skreddersydd, produksjonsnært system** som støtter deres faktiske arbeidsflyt — ikke et generisk CRM. Bacheloroppgaven ble brukt til å levere noe med **reell forretningsverdi**, med brukertesting og iterativ design.

**Metode:** Design Thinking + Agile, intervjuer med kunde og bransje, prototyping i Figma, universell utforming (norske IKT-krav).

---

## Utforming og design

**Visuell stil (produktet):**
- Moderne **SaaS-dashboard** — lys grå bakgrunn, hvite kort med avrundede hjørner
- **Primærfarge / accent:** lilla `#7F77DD` (knapper, grafer, aktiv navigasjon)
- Mørk lilla/navy på primærknapper (f.eks. «Create campaign»)
- Tydelig sidebar: Dashboard, New campaign, Campaigns, Media library
- KPI-kort, stolpediagram (klikk per plattform), area chart (visninger over tid)

**Plakat-stil (forslag):**
- La **lilla** være gjennomgående accent på plakaten (rammer, overskrifter, ikoner)
- Stort skjermbilde av dashboard — produktet er visuelt sterkt nok til å bære plakaten
- Maks **3–5 korte bullets**; bruk ikoner for kanaler (Meta, LinkedIn, TikTok, Snapchat)

---

## Kjernefunksjoner (velg 3–4 til plakat)

- **Bestillinger** med smarte skjemaer (pakker, tillegg, kanaler)
- **Kampanjerapportering** — impressions, klikk, CTR, spend, konverteringer
- **Kandidatpipeline** fra Meta Lead Ads (pending → kontaktet → ansatt/avvist)
- **Mediebank** for kampanjeassets (S3-opplasting)
- **Integrasjoner** mot flere annonseplattformer med **felles rapporteringsskjema** (adaptermønster)

---

## Teknologistack (kort liste til plakat-footer)

`React` · `Vite` · `Node.js` · `Express` · `MongoDB` · `AWS S3` · `JWT` · `Vercel` · `Render`

**Nøkkeltall (valgfritt på plakat):** 5+ annonseplattformer · 2 brukerflater (admin + klient) · team på 3

---

## Forslag til plakatoppsett

| Sone | Innhold |
|------|---------|
| **Topp** | **JOBPULSE** + «B2B · Rekruttering» + logo-stil markør i lilla |
| **Midten (størst)** | `Dashboard.png` — klientdashboard med KPI og grafer |
| **Sidefelt** | 2 mindre bilder: kampanjestats + mediebank ELLER ikon-rad med plattformer |
| **Bunn** | «Utviklet for En Lys Fremtid AS» · 3 bullets · tech-linje · QR |

### Klar plakattekst (kopier direkte)

**Overskrift:** JobPulse  
**Undertittel:** Kampanje- og kandidatplattform for rekruttering  

**Bullets:**
- Samler ordrer, rapporter og kandidater på ett sted
- Integrert mot Meta, LinkedIn, TikTok, Snapchat m.fl.
- Bacheloroppgave med ekte kunde — deployet i produksjon

---

## Bilder du kan bruke (i repo)

| Fil | Bruk på plakat |
|-----|----------------|
| `src/assets/jobpulse/Dashboard.png` | Hovedillustrasjon — dashboard |
| `src/assets/jobpulse/campaignstats.png` | Kampanje / ytelse |
| `src/assets/jobpulse/Media library.png` | Mediebank |
| `src/assets/jobpulse/cmapaignfeedback.png` | Tilbakemelding / arbeidsflyt |

**Portefølje-URL:** `/project/jobpulse` (QR-kode på utstilling)

---

## Ikke ta med på plakat

- Lange forklaringer av JWT eller adapterimplementasjon
- For mye tekst om akademisk metode (hold én linje: «Bacheloroppgave, NTNU»)
- Interne detaljer om single-tenant arkitektur
