# Image manifest — Dev Bhoomi website

Prepared 8 Nov 2026. All files are WebP, already resized and compressed.
Every image has a large (`-lg`) and small (`-sm`) version for `srcSet`,
except the two Sun Stellar crops (single size).

Paths below are relative to `public/assets/`. In code, reference them as
`/assets/<path>`.

## ⚠️ Source rules — read before using any image

| Source | Folders | Rule |
|---|---|---|
| **AI-generated** (generic illustration) | `images/segments/`, `images/products/`, `images/headers/` | Generic illustration only. **Never** use on the Projects page, never caption as a Dev Bhoomi installation, never imply a location or a customer. Alt text describes the scene generically. |
| **Real** (client photos) | `images/awards/`, `gallery/exhibition-*` | Real Dev Bhoomi material. OK to caption with names, events and dates listed below. |

AI originals: `~/Desktop/new /`. Award originals: `~/Desktop/awards/`.
Source originals (Director portraits, project gallery JPEGs, office photo) moved to `../devbhoomi-asset-originals/` — a sibling of the project folder, never built or deployed.

---

## 1. Customer-type images (AI) — `images/segments/` · 16:9

Use: /install customer-type tabs (one per tab, wide); Home "Who we work for" cards (same image, cropped as a thumbnail).

| File | lg size | sm size | Alt text |
|---|---|---|---|
| `residential-lg/sm.webp` | 1536×864, 198 KB | 800×450, 65 KB | Rooftop solar panels on a modern house in the Uttarakhand hills |
| `commercial-lg/sm.webp` | 1600×900, 202 KB | 800×450, 65 KB | Rows of solar panels on a large commercial rooftop |
| `industrial-lg/sm.webp` | 1600×900, 224 KB | 800×450, 88 KB | Ground-mounted solar power plant in a green valley |
| `agricultural-lg/sm.webp` | 1600×900, 221 KB | 800×450, 95 KB | Solar-powered water pump irrigating a farm field |

## 2. Product images (AI) — `images/products/` · 3:2

Use: /products catalogue cards (image at the top of each card) and the product detail page header.
Keys match `src/data/products.ts` slugs where they exist — check and map.

| File | lg | sm | Product | Alt text |
|---|---|---|---|---|
| `pv-modules` | 1200×800, 60 KB | 600×400, 18 KB | Solar PV modules | Three monocrystalline solar panels |
| `inverters` | 1200×800, 13 KB | 600×400, 5 KB | Solar inverters | On-grid and hybrid solar inverters |
| `water-heaters` | 1200×800, 150 KB | 600×400, 48 KB | Solar water heaters | Evacuated-tube solar water heater on a rooftop |
| `street-lights` | 1200×800, 100 KB | 600×400, 30 KB | Solar street lights | Solar LED street lights along a hill road at dusk |
| `solar-fencing` | 1200×800, 191 KB | 600×400, 53 KB | Solar fencing | Solar-powered electric fence around farmland |
| `accessories` | 1200×800, 71 KB | 600×400, 26 KB | Installation accessories | Solar cables, connectors, junction box, clamps and lightning arrestor |

**Previously missing, now added:**
- **Solar water pumps** card → reuses `images/segments/agricultural` (shows a solar pump in use).
- **Solar thermal** card → `images/products/solar-thermal-lg/sm.webp` (see Section 6).

## 3. Page header images (AI) — `images/headers/` · 3:1

Use: right half of the interior page headers (PageHero). All four pages use `*-wide-lg/sm.webp`.
The old 3:2 `install-lg/sm` and `products-lg/sm` files have been deleted (see Section 6 below).

| File | lg | sm | Page | Alt text |
|---|---|---|---|---|
| `about-wide` | 1800×600, 147 KB | 900×300, 46 KB | /about | Solar panels on rooftops across a hill town in the Doon Valley at golden hour |
| `contact-wide` | 1800×600, 107 KB | 900×300, 39 KB | /contact | Solar engineer measuring a rooftop with a tape and tablet during a site survey |
| `install-wide` | 1536×512, 102 KB | 900×300, 47 KB | /install | Two technicians in safety harnesses installing solar panels on a rooftop |
| `products-wide` | 1672×557, 134 KB | 900×300, 53 KB | /products | Warehouse aisle stocked with solar panels, inverters and cable |

## 4. Awards (REAL) — `images/awards/` · portrait

Use: new "Recognition" section on /about (below the leadership profiles). Optional short "award-winning" strip on Home linking to it.

| # | File(s) | Award | Given by | To | Date | Notes |
|---|---|---|---|---|---|---|
| 1 | `reda-renewx-2026-plaque` (960×1280) — close-up, **primary**<br>`reda-renewx-2026-trophies` (960×1280) — plaque + gold trophy | **Women Entrepreneur Excellence Award** — "Recognizing Excellence & Leadership in Renewable Energy" | Renewable Energy Development Association (REDA) Uttarakhand, at **RenewX 2026** — Conclave & Exhibition on Renewable Energy, in association with Archex | Dev Bhoomi Enterprises — received by **Mrs. Nirmala Negi** (confirmed by client) | 4 Oct 2026, Parade Ground, Dehradun | Trophy itself misspells "Renewable" — spell correctly in site text. Also mention this award in Mrs. Nirmala Negi's leadership profile. |
| 2 | `sunstellar-best-sales-trophy` (438×553) — crystal trophy, **primary**<br>`sunstellar-best-sales-handover` (438×553) — handover photo<br>`sunstellar-best-sales-poster` (1000×1296) — full announcement poster | **1st Position — Best Sales in Solar Water Heater, FY 2025–26** | Sun Stellar × Stellar Sanitar | Mr. Dharmendra Singh Negi, Dev Bhoomi Enterprises | FY 2025–26 | Prefer the trophy/handover crops on cards; poster only in a lightbox. |
| 3 | `farmson-partner-plaque` (960×1280) | **Partner recognition** — "for being a much-valued partner in our growth journey… in recognition of exceptional sales performance" | Farmson Solar | Shri Dharmendra Singh Negi | FY 2025–26 (confirmed by client) | |
| 4 | `firstview-suryaghar-yatra-stage` (720×1280) | **Felicitated at Suryaghar Yatra, Dehradun** (certificate on stage) | FirstVIEW Intelligent Business | Mr. Dharmendra Singh Negi | 2026 | Use this exact wording — no award category is claimed. |
| 5 | `firstview-solar-contractors-meet-2026` (720×1280) | **Honoured at Solar Contractors Meet 2026, Dehradun** | FirstVIEW Intelligent Business | Mr. Dharmendra Singh Negi | 2026 | Wording confirmed by client — use exactly; no award category is claimed. |

Not used: outdoor portrait of Mr. Negi (not an award); duplicate photos (4 exact copies removed); 3 videos not processed.

## 5. Gallery additions (REAL) — `gallery/` · 4:3

Use: add to the Home team gallery after the existing 3 photos.

| File | lg (`-lg.webp`, 1280w) | sm (`-sm.webp`, 720w) | Alt text |
|---|---|---|---|
| `exhibition-1` | 1280×960, 159 KB | 720×540, 68 KB | The Dev Bhoomi team at the company's exhibition stall with their awards |
| `exhibition-2` | 1280×960, 151 KB | 720×540, 67 KB | Dev Bhoomi team members gathered around a table at their exhibition stall |

Note: these are 4:3; the gallery frame is 16:9 on desktop — `object-cover` will crop top/bottom slightly. Check heads aren't cut; if they are, use `object-position: center 35%`.

---

## 6. Update — 8 Nov 2026: unified page headers + solar thermal

### Page headers — `images/headers/*-wide` · **3:1** (all four identical shape)
The interior page header shows its photo in a wide, short strip (~3:1). The original 3:2 header files
get heavily cropped there, so every header now has a purpose-cropped 3:1 version. **Use the `-wide`
files for ALL page headers**. The old `install-lg/sm` and `products-lg/sm` (3:2) have been deleted.

| File | lg | sm | Page | Source | Alt text |
|---|---|---|---|---|---|
| `about-wide` | 1800×600, 147 KB | 900×300, 46 KB | /about | AI | Solar panels on rooftops across a hill town in the Doon Valley at golden hour |
| `contact-wide` | 1800×600, 107 KB | 900×300, 39 KB | /contact | AI | Solar engineer measuring a rooftop with a tape and tablet during a site survey |
| `install-wide` | 1536×512, 102 KB | 900×300, 47 KB | /install | AI | Two technicians in safety harnesses installing solar panels on a rooftop |
| `products-wide` | 1672×557, 134 KB | 900×300, 53 KB | /products | AI | Warehouse aisle stocked with solar panels, inverters and cable |

Subjects: About = whole frame; Contact = person on the right (object-position ~ 70% 50% if the strip gets narrower than 3:1); Install = both helmets kept in frame; Products = centre aisle.
/projects keeps its header WITHOUT an image until real project photos arrive (no AI images on /projects).

### Solar thermal product — `images/products/solar-thermal` · 3:2
| File | lg | sm | Alt text |
|---|---|---|---|
| `solar-thermal` | 1200×800, 86 KB | 600×400, 28 KB | Flat-plate solar thermal collectors with copper piping and a hot-water storage tank on a rooftop |
Replaces the "Image coming soon" placeholder on the Solar thermal card and its detail page.
