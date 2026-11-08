/**
 * Shared image-asset definitions.
 *
 * Every image used on the site is defined here once. All paths are
 * relative to public/assets/ and must be referenced as /assets/<path>
 * in code. Data files import from here rather than repeating paths.
 *
 * ImageAsset shape matches ResponsiveImage props exactly.
 * lgW/smW are the REAL pixel widths of each file — used as srcSet `w`
 * descriptors and must not be guessed.
 */

export type ImageAsset = {
  /** Path to the large (high-res) file. */
  lg: string;
  /** Path to the small file — same as lg when no separate sm exists. */
  sm: string;
  /** Actual pixel width of the lg file. */
  lgW: number;
  /** Actual pixel width of the sm file. */
  smW: number;
  /** HTML width attribute (layout width of the lg, for aspect-ratio hint). */
  width: number;
  /** HTML height attribute (layout height of the lg). */
  height: number;
  alt: string;
  /**
   * CSS object-position value for object-cover crops.
   * Defaults to "50% 50%" (centre) when absent.
   * Use to keep the subject in frame when the image is cropped to a strip.
   */
  objectPosition?: string;
};

// ---------------------------------------------------------------------------
// Customer-type (segments) — AI-generated, 16:9
// ---------------------------------------------------------------------------

export const segmentImages = {
  residential: {
    lg: "/assets/images/segments/residential-lg.webp",
    sm: "/assets/images/segments/residential-sm.webp",
    lgW: 1536, smW: 800, width: 1536, height: 864,
    alt: "Rooftop solar panels on a modern house in the Uttarakhand hills",
  } satisfies ImageAsset,
  commercial: {
    lg: "/assets/images/segments/commercial-lg.webp",
    sm: "/assets/images/segments/commercial-sm.webp",
    lgW: 1600, smW: 800, width: 1600, height: 900,
    alt: "Rows of solar panels on a large commercial rooftop",
  } satisfies ImageAsset,
  industrial: {
    lg: "/assets/images/segments/industrial-lg.webp",
    sm: "/assets/images/segments/industrial-sm.webp",
    lgW: 1600, smW: 800, width: 1600, height: 900,
    alt: "Ground-mounted solar power plant in a green valley",
  } satisfies ImageAsset,
  agricultural: {
    lg: "/assets/images/segments/agricultural-lg.webp",
    sm: "/assets/images/segments/agricultural-sm.webp",
    lgW: 1600, smW: 800, width: 1600, height: 900,
    alt: "Solar-powered water pump irrigating a farm field",
  } satisfies ImageAsset,
} as const;

// ---------------------------------------------------------------------------
// Product images — AI-generated, 3:2
// ---------------------------------------------------------------------------

export const productImages = {
  pvModules: {
    lg: "/assets/images/products/pv-modules-lg.webp",
    sm: "/assets/images/products/pv-modules-sm.webp",
    lgW: 1200, smW: 600, width: 1200, height: 800,
    alt: "Three monocrystalline solar panels",
  } satisfies ImageAsset,
  inverters: {
    lg: "/assets/images/products/inverters-lg.webp",
    sm: "/assets/images/products/inverters-sm.webp",
    lgW: 1200, smW: 600, width: 1200, height: 800,
    alt: "On-grid and hybrid solar inverters",
  } satisfies ImageAsset,
  waterHeaters: {
    lg: "/assets/images/products/water-heaters-lg.webp",
    sm: "/assets/images/products/water-heaters-sm.webp",
    lgW: 1200, smW: 600, width: 1200, height: 800,
    alt: "Evacuated-tube solar water heater on a rooftop",
  } satisfies ImageAsset,
  streetLights: {
    lg: "/assets/images/products/street-lights-lg.webp",
    sm: "/assets/images/products/street-lights-sm.webp",
    lgW: 1200, smW: 600, width: 1200, height: 800,
    alt: "Solar LED street lights along a hill road at dusk",
  } satisfies ImageAsset,
  solarFencing: {
    lg: "/assets/images/products/solar-fencing-lg.webp",
    sm: "/assets/images/products/solar-fencing-sm.webp",
    lgW: 1200, smW: 600, width: 1200, height: 800,
    alt: "Solar-powered electric fence around farmland",
  } satisfies ImageAsset,
  accessories: {
    lg: "/assets/images/products/accessories-lg.webp",
    sm: "/assets/images/products/accessories-sm.webp",
    lgW: 1200, smW: 600, width: 1200, height: 800,
    alt: "Solar cables, connectors, junction box, clamps and lightning arrestor",
  } satisfies ImageAsset,
  solarThermal: {
    lg: "/assets/images/products/solar-thermal-lg.webp",
    sm: "/assets/images/products/solar-thermal-sm.webp",
    lgW: 1200, smW: 600, width: 1200, height: 800,
    alt: "Flat-plate solar thermal collectors with copper piping and a hot-water storage tank on a rooftop",
  } satisfies ImageAsset,
  // Water pumps: reuse agricultural segment image (shows a solar pump in use).
  waterPumps: {
    lg: "/assets/images/segments/agricultural-lg.webp",
    sm: "/assets/images/segments/agricultural-sm.webp",
    lgW: 1600, smW: 800, width: 1600, height: 900,
    alt: "Solar-powered water pump irrigating a farm field",
  } satisfies ImageAsset,
} as const;

// ---------------------------------------------------------------------------
// Page header images — AI-generated, 3:1 wide strips (purpose-cropped for the
// interior page hero). The old 3:2 install/products files are kept on disk but
// are no longer referenced.
// ---------------------------------------------------------------------------

export const headerImages = {
  install: {
    lg: "/assets/images/headers/install-wide-lg.webp",
    sm: "/assets/images/headers/install-wide-sm.webp",
    lgW: 1536, smW: 900, width: 1536, height: 512,
    alt: "Two technicians in safety harnesses installing solar panels on a rooftop",
  } satisfies ImageAsset,
  products: {
    lg: "/assets/images/headers/products-wide-lg.webp",
    sm: "/assets/images/headers/products-wide-sm.webp",
    lgW: 1672, smW: 900, width: 1672, height: 557,
    alt: "Warehouse aisle stocked with solar panels, inverters and cable",
  } satisfies ImageAsset,
  about: {
    lg: "/assets/images/headers/about-wide-lg.webp",
    sm: "/assets/images/headers/about-wide-sm.webp",
    lgW: 1800, smW: 900, width: 1800, height: 600,
    alt: "Solar panels on rooftops across a hill town in the Doon Valley at golden hour",
  } satisfies ImageAsset,
  contact: {
    lg: "/assets/images/headers/contact-wide-lg.webp",
    sm: "/assets/images/headers/contact-wide-sm.webp",
    lgW: 1800, smW: 900, width: 1800, height: 600,
    alt: "Solar engineer measuring a rooftop with a tape and tablet during a site survey",
    objectPosition: "70% 50%",
  } satisfies ImageAsset,
} as const;

// ---------------------------------------------------------------------------
// Award images — REAL client photos
// No invented captions. See src/data/awards.ts for the full award records.
// ---------------------------------------------------------------------------

export const awardImages = {
  redaPlaque: {
    lg: "/assets/images/awards/reda-renewx-2026-plaque-lg.webp",
    sm: "/assets/images/awards/reda-renewx-2026-plaque-sm.webp",
    lgW: 960, smW: 480, width: 960, height: 1280,
    alt: "Women Entrepreneur Excellence Award plaque received at RenewX 2026",
  } satisfies ImageAsset,
  redaTrophies: {
    lg: "/assets/images/awards/reda-renewx-2026-trophies-lg.webp",
    sm: "/assets/images/awards/reda-renewx-2026-trophies-sm.webp",
    lgW: 960, smW: 480, width: 960, height: 1280,
    alt: "REDA RenewX 2026 award plaque displayed alongside a gold trophy",
  } satisfies ImageAsset,
  sunstellarTrophy: {
    // No separate sm file — lg used for both descriptors
    lg: "/assets/images/awards/sunstellar-best-sales-trophy-lg.webp",
    sm: "/assets/images/awards/sunstellar-best-sales-trophy-lg.webp",
    lgW: 438, smW: 438, width: 438, height: 553,
    alt: "Crystal trophy for 1st position in best sales of solar water heaters, FY 2025–26",
  } satisfies ImageAsset,
  sunstellarHandover: {
    // No separate sm file — lg used for both descriptors
    lg: "/assets/images/awards/sunstellar-best-sales-handover-lg.webp",
    sm: "/assets/images/awards/sunstellar-best-sales-handover-lg.webp",
    lgW: 438, smW: 438, width: 438, height: 553,
    alt: "Handover of the solar water heater best-sales award to Mr. Dharmendra Singh Negi",
  } satisfies ImageAsset,
  sunstellarPoster: {
    lg: "/assets/images/awards/sunstellar-best-sales-poster-lg.webp",
    sm: "/assets/images/awards/sunstellar-best-sales-poster-sm.webp",
    lgW: 1000, smW: 500, width: 1000, height: 1296,
    alt: "Sun Stellar best-sales award announcement poster featuring Dev Bhoomi Enterprises",
  } satisfies ImageAsset,
  farmsonPlaque: {
    lg: "/assets/images/awards/farmson-partner-plaque-lg.webp",
    sm: "/assets/images/awards/farmson-partner-plaque-sm.webp",
    lgW: 960, smW: 480, width: 960, height: 1280,
    alt: "Farmson Solar partner recognition plaque for exceptional sales performance",
  } satisfies ImageAsset,
  firstviewSuryaghar: {
    lg: "/assets/images/awards/firstview-suryaghar-yatra-stage-lg.webp",
    sm: "/assets/images/awards/firstview-suryaghar-yatra-stage-sm.webp",
    lgW: 720, smW: 360, width: 720, height: 1280,
    alt: "Mr. Dharmendra Singh Negi felicitated on stage at Suryaghar Yatra, Dehradun",
  } satisfies ImageAsset,
  firstviewContractors: {
    lg: "/assets/images/awards/firstview-solar-contractors-meet-2026-lg.webp",
    sm: "/assets/images/awards/firstview-solar-contractors-meet-2026-sm.webp",
    lgW: 720, smW: 360, width: 720, height: 1280,
    alt: "Mr. Dharmendra Singh Negi honoured at Solar Contractors Meet 2026, Dehradun"
  } satisfies ImageAsset,
} as const;
