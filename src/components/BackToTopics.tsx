import { useLocation } from "react-router-dom";
import BackLink from "@/components/BackLink";
import { FROM_STRIP_KEY } from "@/lib/fromStrip";

/* "Back to topics" (Dec 31, 2026): drawn under the title band (HeroBandTitle), only for a
   visitor who opened this page from the homepage film strip, and takes them back to it.
   Anyone arriving from a search engine or the menu never sees it. */
export default function BackToTopics() {
  const { pathname } = useLocation();
  let show = false;
  try { show = typeof window !== "undefined" && window.sessionStorage.getItem(FROM_STRIP_KEY) === pathname; } catch { /* storage unavailable */ }
  if (!show) return null;
  return <div style={{ maxWidth: 1180, margin: "0 auto", padding: "16px 20px 0" }}><BackLink to="/#rpp-start-here" label="topics" /></div>;
}
