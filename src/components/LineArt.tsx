import type { LucideIcon } from "lucide-react";

/**
 * Garnet line icon in a white box with a thin outline (Dec 23, 2026). Replaces the
 * AI-generated photos on inner pages, in the same style the homepage has used since
 * Dec 15, 2026 for its guides and panels: white, 1px stone outline, garnet line art
 * (lucide-react, stroke 1.5). Photos are for real people; line art is for topics.
 *
 * Give it the aspect ratio of the photo it replaces so the layout does not move.
 * `size` is the icon's share of the box. Decorative: aria-hidden. All inline
 * styles (no stylesheet to inject), so it works in any page or list.
 */
export default function LineArt({
  Icon,
  ratio = "16 / 10",
  radius = 16,
  size = 0.42,
  maxIcon = 84,
  className = "",
  style,
}: {
  Icon: LucideIcon;
  ratio?: string;
  radius?: number;
  size?: number;
  maxIcon?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const pct = `${Math.round(size * 100)}%`;
  return (
    <span
      className={className}
      aria-hidden="true"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        aspectRatio: ratio,
        borderRadius: radius,
        background: "#ffffff",
        border: "1px solid #d6d3d1",
        color: "#8F1A2B",
        boxSizing: "border-box",
        ...style,
      }}
    >
      <Icon focusable="false" strokeWidth={1.5} color="#8F1A2B" style={{ width: pct, height: pct, maxWidth: maxIcon, maxHeight: maxIcon, flex: "none", stroke: "#8F1A2B" }} />
    </span>
  );
}
