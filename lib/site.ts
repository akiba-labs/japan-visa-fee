export const SITE_NAME = "Japan Visa Fee Calculator";

export const SITE_TAGLINE =
  "From October 1, 2026, Japan charges residence permit fees by the period of stay granted: ¥33,000 for a 1-year renewal at the counter, up to ¥75,000 for 5 years, and ¥200,000 for permanent residence. See your exact fee, online price, revenue stamps, and employer total.";

export const DISCLAIMER_SHORT = "Educational estimate, not immigration or legal advice. Fees can change; your ISA postcard or payment email is final.";

export const HONESTY =
  "Fee table as of 2026-10-11 from the Immigration Services Agency of Japan (ISA). Not affiliated with ISA, the Ministry of Justice, or any visa office.";

/** Live on GitHub Pages under the repo name. Not linked while the Vercel account returns 402. */
function pagesTool(name: string, label: string): { href: string; label: string } {
  return { href: `https://akiba-labs.github.io/${name}/`, label };
}

export const SIBLING_TOOLS = [
  pagesTool("japan-2027-arrival", "Japan 2027 Arrival Changes"),
  pagesTool("japan-tax-free-refund", "Japan Tax-Free Refund"),
  pagesTool("japan-trip-brain", "Japan Trip Brain"),
  pagesTool("japan-luggage", "Japan Luggage Check"),
  pagesTool("kyushu-travel-discount", "Kyushu Travel Discount"),
  pagesTool("japan-customs-allowance", "Japan Customs Allowance"),
  pagesTool("japan-tb-screening", "Japan TB Screening (JPETS)"),
  pagesTool("japan-dual-pricing", "Japan Dual Pricing"),
  pagesTool("japan-alert-decoder", "Japan Alert Decoder"),
  pagesTool("japan-pr-check", "Japan PR Guideline Check"),
  pagesTool("japan-reentry-check", "Japan Re-entry Deadline Check"),
  pagesTool("japan-overseas-dependents", "Japan Overseas Dependents Check"),
  pagesTool("japan-parttime-check", "Japan Part-time Work Check"),
  pagesTool("japan-driving-check", "Japan Driving Check"),
  pagesTool("japan-intl-postage", "Japan International Postage 2027"),
  pagesTool("hotel-ota-calculator", "Hotel OTA Calculator"),
  pagesTool("house-rules-check", "House Rules Check"),
  pagesTool("japan-mynumber-card-check", "Japan My Number Card Check"),
  pagesTool("japan-hsp-points", "Japan HSP Points Calculator"),
  pagesTool("japan-pet-quarantine", "Japan Pet Quarantine Check"),
  pagesTool("japan-leaving-tax", "Japan Leaving Tax Check"),
  pagesTool("japan-disaster-prep", "Japan Disaster Prep Check"),
  pagesTool("japan-lost-item", "Japan Lost Item Check"),
  pagesTool("japan-medical-cost-cap", "Japan High-Cost Medical Expense Check"),
  pagesTool("japan-job-loss", "Japan Job Loss Check"),
  pagesTool("japan-visa-renewal", "Japan Visa Renewal Window Check"),
  pagesTool("japan-jlpt-check", "Japan JLPT Level Check"),
  pagesTool("japan-graduate-visa", "Japan Graduate Visa Check"),
  pagesTool("pitch-roast", "Pitch Roast"),
  pagesTool("founder-scorecard", "Founder Scorecard"),
  pagesTool("saas-bill-cutter", "SaaS Bill Cutter"),
  pagesTool("ads-risk-check", "Ads Risk Check"),
];

/** free-agent-tools has no GitHub Pages site. Render as text, never as a link. */
export const AGENT_API_NOTE = "Agent API: coming back soon";

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (production) return `https://${production.replace(/^https?:\/\//, "")}`;
  return "https://japan-visa-fee.vercel.app";
}
