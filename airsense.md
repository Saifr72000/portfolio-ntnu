# AirSense — plakatbrief

> **Formål med denne filen:** Gi nok kontekst til å lage en **A3-plakat** for utstilling. Plakaten skal ha **lite tekst**, **sterke visuelle elementer**, og tydelige farger. Bruk korte overskrifter og punktlister — ikke lange avsnitt på selve plakaten.

---

## Én setning (tagline til plakat)

**Sanntids overvåking av inneklima — fra sensor til dashboard.**

---

## Hva er AirSense?

AirSense er en **ende-til-ende IoT-plattform** for overvåking av luftkvalitet innendørs. Løsningen består av en fysisk sensor (CO₂, temperatur, fuktighet), programvare som leser og sender data, en mellomvare-pipeline, database og et web-dashboard der brukere ser luftkvalitet per rom i sanntid.

**Type prosjekt:** Solo prosjekt — utvikler eier hele kjeden fra hardware til deploy.  
**År:** 2025  
**Utvikler:** Saif Rana

---

## Bakgrunn og årsak til prosjektet

**Problem:** Dårlig inneklima (særlig høy CO₂) påvirker konsentrasjon, trivsel og helse — særlig i grupperom og studiearealer på campus. Eksisterende løsninger er ofte dyre, stengte systemer eller vanskelige å forstå for sluttbrukere.

**Hvorfor jeg laget det:** For å vise at jeg kan ta et teknisk produkt **fra null til én** — inkludert fysisk enhet, sky og brukergrensesnitt. AirSense demonstrerer evnen til å koble **hardware og software**, ikke bare bygge en nettside.

**Målgruppe for løsningen:** Studenter og ansatte som skal finne rom med god luftkvalitet; teknisk interesserte som vil se sanntidsdata.

---

## Utforming og design

**Visuell stil (produktet):**
- Lys, ren og tillitsvekkende UI — hvit bakgrunn, myke kanter
- **Fargekoding for luftkvalitet:** grønn (god), oransje (moderat), rød (dårlig)
- Dashboard med oversiktskort, romkort og filter (bygning / kvalitetsnivå)
- Sidebar med forklaring av CO₂-nivåer og tips til brukeren

**Plakat-stil (forslag):**
- Kombiner **mørkt/teknisk utstillingsuttrykk** (matcher portefølje) med **store utsnitt av det lyse dashboardet** som kontrast
- Accentfarger: grønn `#C6F6D5` / oransje `#FEEBC8` / rød `#FED7D7` (fra produktet) + cyan/teal som sekundær accent (portefølje)
- Mye luft; maks **3–5 korte bulletpoints** på plakaten

---

## Kjernefunksjoner (velg 3–4 til plakat)

- Sanntids måling av **CO₂, temperatur og fuktighet**
- **Dashboard** med romoversikt og status (god / moderat / dårlig)
- **Luftkvalitetsscore** basert på vektet algoritme (CO₂ 40 %, temp 30 %, fuktighet 30 %)
- Dataflyt: sensor → firmware → Node-RED → Supabase → Next.js
- Deployet og testet med **ekte brukere**

---

## Teknologistack (kort liste til plakat-footer)

`micro:bit` · `MakeCode` · `Node-RED` · `Supabase` · `Next.js 15` · `WebSocket` · `Tailwind CSS`

**Nøkkeltall (valgfritt på plakat):** 3 sensorer · 4 lag (hardware → firmware → middleware → web)

---

## Forslag til plakatoppsett

| Sone | Innhold |
|------|---------|
| **Topp** | Logo/tittel **AIRSENSE** + tagline |
| **Midten (størst)** | Stort skjermbilde av dashboard (`Home.png`) |
| **Venstre/høyre** | Lite foto/skisse av sensor (micro:bit) ELLER enkel dataflyt-illustrasjon |
| **Bunn** | 3 bullets (problem → løsning → resultat) + tech-linje + QR til portefølje |

### Klar plakattekst (kopier direkte)

**Overskrift:** AirSense  
**Undertittel:** IoT-plattform for inneklima  

**Bullets:**
- Fra fysisk sensor til live dashboard
- Hjelper brukere finne rom med god luftkvalitet
- Solo ende-til-ende utvikling

---

## Bilder du kan bruke (i repo)

| Fil | Bruk på plakat |
|-----|----------------|
| `src/assets/airsense/Home.png` | Hovedillustrasjon — dashboard |
| `src/assets/airsense/overview.png` | Sekundær — filtrering / romoversikt |
| `src/assets/airsense/Pop up.png` | Detalj — rom-popup med score |

**Portefølje-URL:** `/project/airsense` (QR-kode på utstilling)

---

## Ikke ta med på plakat

- Lange tekniske forklaringer av Node-RED eller RLS
- Mer enn én tett tekstblokk
- Upresise påstander om oppetid/latency med mindre du vil forsvare dem muntlig
