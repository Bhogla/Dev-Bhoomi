// Leadership. Copy lives here, never in JSX. Figures are derived from
// company.ts (single source of truth), not restated by hand.
// [CONFIRM] Nirmala Negi bio drafted, awaiting client sign-off.
import { company, turnover } from "./company";
import { awards } from "./awards";

const latest = turnover[turnover.length - 1];

function awardChip(id: string): string {
  const a = awards.find((x) => x.id === id);
  if (!a?.chip) throw new Error(`Award "${id}" has no chip string — add one to awards.ts`);
  return a.chip;
}

export type Leader = {
  id: string;
  honorific: string;
  name: string;
  role: string;
  company: string;
  image: { src: string; srcSmall: string; alt: string };
  bio: readonly string[];
  remit: string;
  drives: readonly string[];
  /** "performance" = turnover fact line; "registration" = GSTIN fact line. */
  factLine: "performance" | "registration";
  /**
   * Award chip strings, derived from awards.ts by id.
   * Rendered as small chips below the drives row.
   */
  honours?: readonly string[];
};

export const leaders: readonly Leader[] = [
  {
    id: "dharmendra-negi",
    honorific: "Mr.",
    name: "Dharmendra Singh Negi",
    role: "Managing Director",
    company: "Dev Bhoomi Enterprises",
    image: {
      src: "/assets/leadership/dharmendra-negi-800.webp",
      srcSmall: "/assets/leadership/dharmendra-negi-480.webp",
      alt: "Mr. Dharmendra Singh Negi, Managing Director of Dev Bhoomi Enterprises",
    },
    bio: [
      "Dharmendra Singh Negi is the driving force behind Dev Bhoomi Enterprises, bringing a decade of hands-on experience in solar energy across Uttarakhand. Under his leadership the company has grown from rooftop installations into a full solar business — designing and commissioning rooftop and ground-mounted plants for homes, businesses and industry, while supplying multi-brand panels, inverters and balance-of-system to installers and contractors.",
      `Known for his practical leadership and commitment to quality, he continues to drive reliable workmanship, efficient operations and dependable after-sales service — the foundation behind the company's growth to ₹${latest.crore} crore in FY ${latest.fy}.`,
    ],
    remit: "Solar project delivery & product quality",
    drives: ["Reliable installations", "Operational efficiency", "Customer satisfaction"],
    factLine: "performance",
    honours: [awardChip("sunstellar-best-sales")],
  },
  {
    id: "nirmala-negi",
    honorific: "Mrs.",
    name: "Nirmala Negi",
    role: "Director",
    company: "Dev Bhoomi Enterprises",
    image: {
      src: "/assets/leadership/nirmala-negi-800.webp",
      srcSmall: "/assets/leadership/nirmala-negi-480.webp",
      alt: "Mrs. Nirmala Negi, Director of Dev Bhoomi Enterprises",
    },
    bio: [
      `Nirmala Negi is a Director of Dev Bhoomi Enterprises and the steady hand behind its day-to-day business. Over the past ${company.yearsOperating} years she has helped build the company from its base in Dehradun into a solar installer and multi-brand supplier serving homes, businesses and farms across Uttarakhand.`,
      "She leads with a simple belief — that clean energy should be dependable and fairly priced. Her focus on transparent dealings, careful procurement and responsive after-sales support has earned the trust of customers and trade partners alike, and continues to shape how the company works every day.",
    ],
    remit: "Business operations & customer relationships",
    drives: ["Transparent dealings", "Customer trust", "After-sales care"],
    factLine: "registration",
    honours: [awardChip("reda-renewx-2026")],
  },
] as const;

// Fact lines derived entirely from company.ts.
export function leaderFact(leader: Leader): string {
  if (leader.factLine === "performance") {
    return `${company.yearsOperating} years in solar · ₹${latest.crore} Cr turnover FY ${latest.fy} · ${company.coverage}`;
  }
  return `Director · GSTIN ${company.gstin} · ${company.address.city}, Uttarakhand`;
}

// Legacy re-exports so any other consumer of `director` / `directorFact`
// does not break while the refactor settles.
export const director = leaders[0];
export const directorFact = leaderFact(leaders[0]);
