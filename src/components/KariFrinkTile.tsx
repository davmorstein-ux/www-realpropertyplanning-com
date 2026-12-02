import ProviderTile from "@/components/ProviderTile";
import kariPhoto from "@/assets/providers/kari-frink-wealth-advisor-lnw-seattle-v2.webp";
import lnwLogo from "@/assets/providers/lnw-logo.webp";

/**
 * Kari Frink, CFP®, LNW (added Nov 2, 2026). One tile, shown in two places as
 * the owner asked: financial planning (/for-financial-planners and
 * /professionals/financial-planners) and the trust company side (/trustees).
 * The directory entries are in src/data/familyProfessionals.ts.
 *
 * Headshot: off Nov 3, 2026 while LNW prepared an updated one; the new
 * headshot went on Nov 18, 2026 (here and in familyProfessionals.ts).
 */
export const KARI_FRINK = {
  name: "Kari Frink, CFP®",
  title: "Wealth Advisor & Trust Services",
  company: "LNW",
  phone: "(206) 464-5265",
  phone2: "(800) 475-9159",
  website: "https://lnwadvisors.com",
} as const;

/** Bio Kari sent David (Dec 1, 2026); shown in the hover panel over her headshot. */
export const KARI_BIO =
  "Kari develops and oversees wealth strategies for high-net-worth and ultra-high-net-worth individuals and families, including trust administration. With nearly 20 years in wealth management, she builds client relationships on empathy, care and clear communication, creating financial roadmaps clients understand and feel confident about. In her trust work, she focuses on honoring the grantor's intent and educating beneficiaries to be good stewards of trust assets for current and future generations. Previously, she held client associate roles at The Private Bank at Wells Fargo and Jordahl & Sliter Wealth Management.";

const KariFrinkTile = ({ specialty }: { specialty: string }) => (
  <ProviderTile
    name={KARI_FRINK.name}
    title={KARI_FRINK.title}
    company={KARI_FRINK.company}
    photo={kariPhoto}
    photoAlt="Photo of Kari Frink, CFP, Wealth Advisor at LNW"
    logo={lnwLogo}
    logoAlt="LNW logo"
    phone={KARI_FRINK.phone}
    phone2={KARI_FRINK.phone2}
    website={KARI_FRINK.website}
    bio={KARI_BIO}
    specialty={specialty}
  />
);

export const KARI_FINANCIAL_SPECIALTY =
  "Wealth management and financial planning for individuals and families, with trust services through LNW.";
export const KARI_TRUST_SPECIALTY =
  "Trust services through LNW, for families weighing a professional or co-trustee alongside a family member.";

export default KariFrinkTile;
