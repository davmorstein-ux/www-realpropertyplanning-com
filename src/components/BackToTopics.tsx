import { useState } from "react";
import { useLocation } from "react-router-dom";
import BackLink from "@/components/BackLink";
import { FROM_STRIP_KEY } from "@/components/home/FilmSlides";

/* "Back to topics" (Dec 31, 2026): shown only to a visitor who opened this page from the
   homepage film strip, and takes them back to it. Anyone arriving from a search engine or
   the menu never sees it. */
export default function BackToTopics() {
  const { pathname } = useLocation();
  const [show] = useState(() => {
    try { return window.sessionStorage.getItem(FROM_STRIP_KEY) === pathname; } catch { return false; }
  });
  if (!show) return null;
  return <div style={{ marginBottom: 18 }}><BackLink to="/#rpp-start-here" label="topics" /></div>;
}
