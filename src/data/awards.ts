/**
 * Recognition awards — real client photos only.
 *
 * All copy is sourced directly from the image manifest (IMAGE-MANIFEST.md).
 * Do NOT invent award names, dates, categories, or organisation names.
 * [CONFIRM] entries in the manifest are reproduced verbatim below.
 *
 * "Renewable" is spelled correctly here even though the trophy misspells it.
 */

import { type ImageAsset, awardImages } from "./images";

export type Award = {
  id: string;
  title: string;
  givenBy: string;
  recipient: string;
  date: string;
  primaryImage: ImageAsset;
  extraImages?: ImageAsset[];
  /**
   * Short string used as a chip in leadership honours.
   * Undefined for awards not associated with a specific leader's profile.
   */
  chip?: string;
};

export const awards: Award[] = [
  {
    id: "reda-renewx-2026",
    title: "Women Entrepreneur Excellence Award",
    givenBy:
      "Renewable Energy Development Association (REDA) Uttarakhand at RenewX 2026 — Conclave & Exhibition on Renewable Energy",
    recipient: "Dev Bhoomi Enterprises — received by Mrs. Nirmala Negi",
    date: "4 Oct 2026, Parade Ground, Dehradun",
    primaryImage: awardImages.redaPlaque,
    extraImages: [awardImages.redaTrophies],
    chip: "Women Entrepreneur Excellence Award — RenewX 2026",
  },
  {
    id: "sunstellar-best-sales",
    title: "1st Position — Best Sales in Solar Water Heater, FY 2025–26",
    givenBy: "Sun Stellar × Stellar Sanitar",
    recipient: "Mr. Dharmendra Singh Negi, Dev Bhoomi Enterprises",
    date: "FY 2025–26",
    primaryImage: awardImages.sunstellarTrophy,
    extraImages: [awardImages.sunstellarHandover, awardImages.sunstellarPoster],
    chip: "1st in Best Sales, Solar Water Heater — Sun Stellar, FY 2025–26",
  },
  {
    id: "farmson-partner",
    title: "Partner Recognition",
    givenBy: "Farmson Solar",
    recipient: "Shri Dharmendra Singh Negi",
    date: "FY 2025–26",
    primaryImage: awardImages.farmsonPlaque,
  },
  {
    id: "firstview-suryaghar-yatra",
    title: "Felicitated at Suryaghar Yatra, Dehradun",
    givenBy: "FirstVIEW Intelligent Business",
    recipient: "Mr. Dharmendra Singh Negi",
    date: "2026",
    primaryImage: awardImages.firstviewSuryaghar,
  },
  {
    id: "firstview-solar-contractors-meet-2026",
    title: "Honoured at Solar Contractors Meet 2026, Dehradun",
    givenBy: "FirstVIEW Intelligent Business",
    recipient: "Mr. Dharmendra Singh Negi",
    date: "2026",
    primaryImage: awardImages.firstviewContractors,
  },
];
