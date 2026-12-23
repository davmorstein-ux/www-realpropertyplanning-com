import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import LineArt from "@/components/LineArt";
export interface ProfessionalNetworkTile {
  title: string;
  href: string;
  Icon: LucideIcon;
  altText: string;
}

/**
 * Finalized premium professional-network tile.
 * Uses the newest cinematic tile imagery only — no legacy icon generations.
 * Cards in a grid row share one height (h-full / flex-1, Oct 23, 2026), so a
 * two-line title no longer makes its card taller than its neighbour.
 */
const ProfessionalNetworkCard = ({ tile }: { tile: ProfessionalNetworkTile }) => {
  return (
    <Link
      to={tile.href}
      aria-label={tile.altText}
      className="marquee-hover group relative flex h-full flex-col rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
    >
      <div className="flex flex-1 flex-col overflow-hidden rounded-xl bg-card border border-gold/30 shadow-[0_12px_32px_-18px_hsl(var(--navy)/0.55)] group-hover:shadow-[0_22px_46px_-22px_hsl(var(--navy)/0.7)] transition-shadow duration-300">
        {/* Photo box is fixed at 5:4 (the tile images are 1402x1122) and the image
            fills it absolutely: a sitewide rule gives images their natural
            height, so a wider photo (probate attorneys, 912x569) made its
            tile shorter than the rest (Oct 23, 2026). */}
        {/* Garnet line art in place of the AI photos (Dec 23, 2026). */}
        <LineArt Icon={tile.Icon} ratio="5 / 4" radius={0} size={0.4} style={{ border: 0, borderBottom: "1px solid #e7e5e4" }} />
        <h3 className="flex min-h-[74px] w-full flex-1 items-center justify-center px-3 py-3 text-center font-serif font-semibold text-navy text-[18px] md:text-[19px] leading-tight bg-card">
          {tile.title}
        </h3>
      </div>
    </Link>
  );
};

export default ProfessionalNetworkCard;
