/**
 * Line icons for the choice tiles on the four journey hubs (Dec 10, 2026,
 * David: the photo tiles looked heavy and cluttered; one simple garnet line
 * icon per tile instead). Keyed by the tile's link. The photos are still in
 * the hub data files, unused by the tiles, in case David wants one back.
 * To change an icon, change it here. Icons: lucide-react.
 */
import type { LucideIcon } from "lucide-react";
import {
  Accessibility, BadgeCheck, Coffee, Hospital, PiggyBank, ScrollText, ShieldCheck, Clock, Wallet, Hammer,
  Building2, Calculator, CalendarClock, ClipboardList, Compass, FilePen, FileText, HandHeart, House,
  HeartPulse, Info, Key, MessagesSquare, Package, PaintRoller, Scale, Signpost, Tag, Truck, Users,
} from "lucide-react";

export const HUB_ICONS: Record<string, LucideIcon> = {
  // Helping an Aging Parent
  "/helping-an-aging-parent/living-independently": House,
  "/helping-an-aging-parent/needs-help-at-home": HandHeart,
  "/helping-an-aging-parent/exploring-care-options": Building2,
  "/helping-an-aging-parent/health-crisis": HeartPulse,
  "/helping-an-aging-parent/finances-and-legal": FileText,
  "/my-plan": Compass,
  // Helping an Aging Parent, second level
  "/helping-an-aging-parent/living-independently/staying-safe-at-home": ShieldCheck,
  "/helping-an-aging-parent/living-independently/early-planning": MessagesSquare,
  "/helping-an-aging-parent/living-independently/home-modifications": Hammer,
  "/helping-an-aging-parent/living-independently/long-term-financial-prep": PiggyBank,
  "/helping-an-aging-parent/needs-help-at-home/in-home-care": HandHeart,
  "/helping-an-aging-parent/needs-help-at-home/family-coordination": Users,
  "/helping-an-aging-parent/needs-help-at-home/safety-modifications": Accessibility,
  "/helping-an-aging-parent/needs-help-at-home/respite-options": Coffee,
  "/helping-an-aging-parent/exploring-care-options/types-of-housing": Building2,
  "/helping-an-aging-parent/exploring-care-options/comparing-costs": Calculator,
  "/helping-an-aging-parent/exploring-care-options/eligibility": BadgeCheck,
  "/helping-an-aging-parent/exploring-care-options/having-the-conversation": MessagesSquare,
  "/helping-an-aging-parent/health-crisis/hospital-discharge": Hospital,
  "/helping-an-aging-parent/health-crisis/urgent-housing": Clock,
  "/helping-an-aging-parent/health-crisis/legal-authority": Scale,
  "/helping-an-aging-parent/health-crisis/managing-the-home": House,
  "/helping-an-aging-parent/finances-and-legal/power-of-attorney": FilePen,
  "/helping-an-aging-parent/finances-and-legal/wills-and-estate-plan": ScrollText,
  "/helping-an-aging-parent/finances-and-legal/paying-for-care": Wallet,
  "/helping-an-aging-parent/finances-and-legal/property-decisions": Signpost,
  // Estate, Probate & Inherited Property
  "/estate-probate-inherited-property/first-steps": ClipboardList,
  "/estate-probate-inherited-property/probate-and-legal-authority": Scale,
  "/estate-probate-inherited-property/property-value": Tag,
  "/estate-probate-inherited-property/what-to-do-with-the-property": Signpost,
  "/estate-probate-inherited-property/preparing-the-property": PaintRoller,
  "/estate-probate-inherited-property/professional-team": Users,
  // Planning Before a Crisis
  "/planning-before-a-crisis/why-planning-early": CalendarClock,
  "/planning-before-a-crisis/conversations-to-have": MessagesSquare,
  "/planning-before-a-crisis/legal-documents": FilePen,
  "/planning-before-a-crisis/property-questions": House,
  "/planning-before-a-crisis/when-a-move-is-coming": Truck,
  "/planning-before-a-crisis/how-this-site-helps": Info,
  // Find a Professional guide
  "/for-attorneys": Scale,
  "/real-estate-appraiser": Tag,
  "/realtor": Key,
  "/for-cpas": Calculator,
  "/aging-life-care-managers": HandHeart,
  "/senior-move-managers": Package,
};

/** The tile's icon, drawn thin in garnet; null when the link has none. */
export const HubIcon = ({ to }: { to: string }) => {
  const Icon = HUB_ICONS[to];
  return Icon ? (
    <span className="apf-icon" aria-hidden="true">
      <Icon size={40} strokeWidth={1.4} />
    </span>
  ) : null;
};
