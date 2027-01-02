import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import DisclaimerSection from "@/components/DisclaimerSection";
import HeroBandTitle from "@/components/HeroBandTitle";
import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { Search as SearchIcon, X, ChevronRight, ChevronDown, Landmark, ClipboardList, Tags, FileSignature, HeartHandshake, Home, Wallet, HandCoins, HeartPulse, BookOpen, Sparkles, type LucideIcon } from "lucide-react";
import { GUIDE_LIBRARY, GUIDE_COUNT, NEW_GUIDES, LIBRARY_SITUATIONS } from "@/data/guideLibrary";

import RppArrow from "@/components/RppArrow";
const NAV_FONT = { fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif" };
const GOLD = "#1B3A6B";

/**
 * The list itself lives in src/data/guideLibrary.ts, not here. That one file is
 * rendered by this page, written into the static HTML for crawlers at build
 * time, and counted by a test, so the homepage's "90+ guides & articles" can be
 * checked by a visitor and cannot silently become untrue. To add, remove or
 * regroup a guide, edit the data file.
 */
const categories = GUIDE_LIBRARY.map((g) => ({ label: g.label, id: g.id, landing: g.landing, articles: g.pieces }));

const LIBRARY_CSS = `
  /* index.css overrides inline margins and link styles with !important, so the
     few new elements on this page are styled here with enough weight to win. */
  .rpp-lib-jump { display: flex; flex-wrap: wrap; gap: 10px 10px; justify-content: center; max-width: 980px; margin: 0 auto; padding: 0; list-style: none; }
  .rpp-lib-jump a.rpp-lib-chip.rpp-lib-chip { display: inline-block; padding: 9px 14px; border: 1px solid #c9a9ac; border-radius: 999px; background: #fff; color: #142c52 !important; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 15.5px !important; font-weight: 600 !important; line-height: 1.3; text-decoration: none !important; }
  @media (hover: hover) { .rpp-lib-jump a.rpp-lib-chip.rpp-lib-chip:hover { border-color: #1B3A6B; background: #fbf3f4; } }
  .rpp-lib-jump a.rpp-lib-chip.rpp-lib-chip:focus-visible { outline: 3px solid #d9b3b7; outline-offset: 2px; }
  .rpp-lib-count.rpp-lib-count { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 18px !important; line-height: 1.6 !important; color: #142c52; text-align: center; max-width: 760px; margin: 0 auto 22px !important; }
  a.rpp-lib-landing.rpp-lib-landing { display: inline-block; margin: 14px 0 4px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16.5px !important; font-weight: 700 !important; color: #1B3A6B !important; text-decoration: underline !important; text-underline-offset: 4px; }
  section[id] { scroll-margin-top: calc(var(--header-height, 120px) + 12px); }

  /* Oct 28, 2026 (David: visitors may not realise there is a searchable list below the
     carousel). A search box that filters the list as you type, and on phones a single
     "Jump to a topic" dropdown in place of nine tall topic buttons. */
  .rpp-lib-find { max-width: 760px; margin: 0 auto 28px; }
  .rpp-lib-find label.rpp-lib-find-label { display: block; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 15px !important; font-weight: 700 !important; color: #142c52; margin: 0 0 6px; }
  .rpp-lib-find .rpp-lib-find-box { position: relative; }
  .rpp-lib-find .rpp-lib-find-icon { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: #1B3A6B; pointer-events: none; }
  .rpp-lib-find input.rpp-lib-find-input.rpp-lib-find-input { width: 100%; box-sizing: border-box; min-height: 56px; padding: 12px 52px 12px 50px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 18px !important; color: #1c1917; background: #fff; border: 2px solid #1B3A6B; border-radius: 12px; box-shadow: 0 2px 10px rgba(20,44,82,0.08); -webkit-appearance: none; appearance: none; }
  .rpp-lib-find input.rpp-lib-find-input::placeholder { color: #6b6660; }
  .rpp-lib-find input.rpp-lib-find-input.rpp-lib-find-input:placeholder-shown { padding-right: 14px; }
  .rpp-lib-find input.rpp-lib-find-input::-webkit-search-cancel-button { display: none; }
  .rpp-lib-find input.rpp-lib-find-input:focus { outline: 3px solid rgba(27,58,107,0.25); outline-offset: 1px; }
  .rpp-lib-find button.rpp-lib-find-clear { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border: 0; border-radius: 50%; background: transparent !important; color: #4a4540; cursor: pointer; padding: 0; }
  .rpp-lib-find-status.rpp-lib-find-status { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16px !important; color: #142c52; text-align: center; margin: 12px 0 0 !important; }
  .rpp-lib-find-status a { color: #1B3A6B !important; font-weight: 700; text-decoration: underline !important; text-underline-offset: 3px; }
  .rpp-lib-topic { display: none; max-width: 760px; margin: 0 auto; }
  .rpp-lib-topic select.rpp-lib-topic-select { width: 100%; min-height: 52px; padding: 10px 44px 10px 14px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 17px !important; font-weight: 600; color: #142c52; background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%231B3A6B' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat right 14px center; border: 1px solid #c9a9ac; border-radius: 12px; -webkit-appearance: none; appearance: none; }

  /* Dec 24, 2026 redesign (test version): newest first, "What's going on?" buttons,
     groups that open and close, and plain full-width title rows instead of a big
     Read button on every line, so two to three times as many titles fit on a phone. */
  .rpp-lib-newwrap { max-width: 900px; margin: 0 auto 26px; }
  .rpp-lib-kicker.rpp-lib-kicker { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 15px !important; font-weight: 700 !important; color: #142c52; margin: 0 0 10px !important; }
  .rpp-lib-newgrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 12px; }
  a.rpp-lib-newitem.rpp-lib-newitem { display: block; border: 1px solid #d6d3d1; border-top: 3px solid #8F1A2B; border-radius: 10px; background: #fff; padding: 14px 16px; text-decoration: none !important; }
  @media (hover: hover) { a.rpp-lib-newitem.rpp-lib-newitem:hover { border-color: #1B3A6B; border-top-color: #8F1A2B; } }
  .rpp-lib-newitem .rpp-lib-newtag { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 13px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: #8F1A2B; }
  .rpp-lib-newitem .rpp-lib-newtitle { display: block; margin-top: 4px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 18px; font-weight: 700; line-height: 1.3; color: #142c52; }
  .rpp-lib-newitem .rpp-lib-newblurb { display: block; margin-top: 6px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 15.5px; line-height: 1.5; color: #44403c; }
  .rpp-lib-sits { max-width: 900px; margin: 18px auto 0; }
  .rpp-lib-sitlist { display: flex; flex-wrap: wrap; gap: 8px; }
  button.rpp-lib-sit.rpp-lib-sit { min-height: 44px; padding: 8px 16px; border: 1px solid #b8b2ab; border-radius: 999px; background: #fff; color: #142c52; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16px !important; font-weight: 600; cursor: pointer; }
  button.rpp-lib-sit.rpp-lib-sit[aria-pressed="true"] { background: #1B3A6B; border-color: #1B3A6B; color: #fff; }
  .rpp-lib-grp { max-width: 900px; margin: 0 auto; border-top: 1px solid #d6d3d1; }
  .rpp-lib-grp:last-of-type { border-bottom: 1px solid #d6d3d1; }
  html body main h2 button.rpp-lib-grphead.rpp-lib-grphead { font-weight: 700 !important; color: #142c52 !important; line-height: 1.3 !important; }
  button.rpp-lib-grphead.rpp-lib-grphead { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 18px 4px; background: transparent; border: 0; cursor: pointer; text-align: left; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 20px !important; font-weight: 700; color: #142c52; }
  .rpp-lib-grphead .rpp-lib-grpcount { flex-shrink: 0; display: inline-flex; align-items: center; gap: 4px; font-size: 15px; font-weight: 500; color: #57534e; }
  .rpp-lib-grpbody { padding: 0 4px 16px; }
  a.rpp-lib-start.rpp-lib-start { display: inline-flex; align-items: center; gap: 4px; margin: 0 0 8px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16.5px !important; font-weight: 700 !important; color: #8F1A2B !important; text-decoration: none !important; }
  ul.rpp-lib-rows { list-style: none; margin: 0; padding: 0; }
  ul.rpp-lib-rows li { border-top: 1px solid #ece8e3; }
  a.rpp-lib-row.rpp-lib-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; padding: 10px 2px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 17px !important; font-weight: 600 !important; line-height: 1.35; color: #142c52 !important; text-decoration: none !important; }
  a.rpp-lib-row.rpp-lib-row svg { flex-shrink: 0; color: #8F1A2B; }
  @media (hover: hover) { a.rpp-lib-row.rpp-lib-row:hover { color: #8F1A2B !important; } }
  button.rpp-lib-more.rpp-lib-more { margin-top: 6px; min-height: 44px; padding: 8px 2px; background: transparent; border: 0; cursor: pointer; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16px !important; font-weight: 700; color: #1B3A6B; text-decoration: underline; text-underline-offset: 3px; }
  /* index.css forces span text to 400; these spans need their own weights. */
  html body main .rpp-lib-grphead span.rpp-lib-grplabel { font-weight: 700 !important; }
  html body main .rpp-lib-grphead span.rpp-lib-grpcount { font-weight: 500 !important; }
  html body main a.rpp-lib-row span { font-weight: 600 !important; }
  html body main a.rpp-lib-newitem span.rpp-lib-newtag, html body main a.rpp-lib-newitem span.rpp-lib-newtitle { font-weight: 700 !important; }
  .rpp-lib-view { display: flex; justify-content: center; gap: 0; margin: 14px auto 0; }
  button.rpp-lib-viewopt.rpp-lib-viewopt { min-height: 44px; min-width: 120px; padding: 8px 18px; border: 1px solid #b8b2ab; background: #fff; color: #142c52; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16px !important; font-weight: 600; cursor: pointer; }
  button.rpp-lib-viewopt.rpp-lib-viewopt:first-child { border-radius: 999px 0 0 999px; border-right: 0; }
  button.rpp-lib-viewopt.rpp-lib-viewopt:last-child { border-radius: 0 999px 999px 0; }
  button.rpp-lib-viewopt.rpp-lib-viewopt[aria-pressed="true"] { background: #1B3A6B; border-color: #1B3A6B; color: #fff; }
  .rpp-lib-az { max-width: 900px; margin: 0 auto; }
  html body main h2.rpp-lib-azletter.rpp-lib-azletter { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 22px !important; font-weight: 700 !important; color: #8F1A2B !important; margin: 22px 0 4px !important; padding-bottom: 4px; border-bottom: 2px solid #8F1A2B; line-height: 1.2 !important; }
  .rpp-lib-pro { background: #f7f4ef; padding: 32px 24px; text-align: center; }
  /* Keep the longer title on one line on small phones (360px wide). */
  @media (max-width: 389px) {
    html body main h1.rpp-hero-band-text.rpp-lib-h1.rpp-lib-h1 { font-size: 24px !important; }
  }
  @media (max-width: 340px) {
    html body main h1.rpp-hero-band-text.rpp-lib-h1.rpp-lib-h1 { font-size: 21px !important; }
  }
  @media (max-width: 640px) {
    .rpp-lib-jump.rpp-lib-jump { display: none; }
    .rpp-lib-topic { display: block; }
    .rpp-lib-count.rpp-lib-count { font-size: 17px !important; margin-bottom: 16px !important; }
  }
`;

/** Every word typed must appear in the guide's title or its group's name. */
const matches = (q: string, title: string, group: string) => {
  const hay = `${title} ${group}`.toLowerCase().replace(/[’']/g, "");
  return q
    .toLowerCase()
    .replace(/[’']/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => hay.includes(w));
};

const PREVIEW = 4;

/* Garnet line icon beside each topic (Dec 24, 2026: David wanted something to break
   up the text). Topics get line art, people get photos. */
const GROUP_ICONS: Record<string, LucideIcon> = {
  "probate-inherited": Landmark,
  "executors-trustees": ClipboardList,
  "pricing-appraisal": Tags,
  "planning-ahead": FileSignature,
  "senior-transitions": HeartHandshake,
  "senior-housing": Home,
  "care-costs": Wallet,
  "facing-foreclosure": HandCoins,
  "long-term-care": HeartPulse,
  reference: BookOpen,
};
const IconBox = ({ Icon }: { Icon: LucideIcon }) => (
  <span
    aria-hidden="true"
    style={{ flexShrink: 0, width: 46, height: 46, display: "inline-flex", alignItems: "center", justifyContent: "center", border: "1px solid #d6d3d1", borderRadius: 10, background: "#fff" }}
  >
    <Icon size={26} strokeWidth={1.5} style={{ stroke: "#8F1A2B" }} />
  </span>
);

const GuidesAndResources = () => {
  const [query, setQuery] = useState("");
  const [situation, setSituation] = useState<string | null>(null);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [all, setAll] = useState<Record<string, boolean>>({});
  const [view, setView] = useState<"topic" | "az">("topic");
  const q = query.trim();
  const sitGroups = situation ? LIBRARY_SITUATIONS.find((x) => x.label === situation)?.groups ?? [] : null;
  const shown = useMemo(
    () =>
      categories
        .filter((c) => !sitGroups || sitGroups.includes(c.id))
        .map((c) => ({ ...c, articles: q ? c.articles.filter((a) => matches(q, a.title, c.label)) : c.articles })),
    [q, situation],
  );
  /* A–Z view (Dec 28, 2026): every guide that is showing, once, sorted by title
     with a leading "A", "An" or "The" ignored, under letter headings. */
  const azList = useMemo(() => {
    const seen = new Set<string>();
    const rows: { title: string; href: string; key: string }[] = [];
    shown.forEach((c) => c.articles.forEach((a) => {
      if (seen.has(a.href)) return;
      seen.add(a.href);
      rows.push({ title: a.title, href: a.href, key: a.title.replace(/^(the|an|a)\s+/i, "").replace(/^[^A-Za-z0-9]+/, "") });
    }));
    rows.sort((x, y) => x.key.localeCompare(y.key, "en", { sensitivity: "base" }));
    const groups: { letter: string; rows: typeof rows }[] = [];
    rows.forEach((r) => {
      const ch = r.key.charAt(0).toUpperCase();
      const letter = /[A-Z]/.test(ch) ? ch : "#";
      const last = groups[groups.length - 1];
      if (last && last.letter === letter) last.rows.push(r); else groups.push({ letter, rows: [r] });
    });
    return groups;
  }, [shown]);
  const hits = view === "az" ? azList.reduce((n, g) => n + g.rows.length, 0) : shown.reduce((n, c) => n + c.articles.length, 0);
  /* Searching or picking a situation opens every group that is showing. */
  const isOpen = (id: string, i: number) => (q || situation ? true : open[id] ?? i === 0);
  return (
    <>
      <SEOHead
        title="Guides & Articles | Probate, Estate & Senior Transition Guidance | Real Property Planning"
        description="All 90 of Real Property Planning's guides and articles in one place, grouped by topic. Clear, practical guides and articles for families, executors, trustees, and professionals navigating probate, inherited property, senior transitions, pricing, and real estate decisions in Washington State."
        canonical="https://realpropertyplanning.com/guides-and-resources"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://realpropertyplanning.com" },
          { name: "Guides & Articles", url: "https://realpropertyplanning.com/guides-and-resources" },
        ]}
      />
      <Header />

      <main id="main-content">
      
        {/* Blue band — matches site standard */}
        <HeroBandTitle as="h1" className="rpp-lib-h1">Guides &amp; Featured Articles</HeroBandTitle>

        {/* Oct 27, 2026 (David couldn't find the covered articles from here): the magazine-cover
            carousel from the Articles Library, with a link to that page. The same articles
            also appear as text in the groups below. */}
        {/* Oct 28, 2026: the "Browse the Articles Library" link that sat here was removed (the
            covers and the list below both lead to the articles), and the "Looking for a
            professional" line moved to the end of the page, so the list starts sooner. */}
        <div style={{ background: "#fff", padding: "30px 20px 12px" }}>
          <style dangerouslySetInnerHTML={{ __html: LIBRARY_CSS }} />

          <p className="rpp-lib-count">
            <strong>{GUIDE_COUNT} guides and articles</strong> for Washington families, executors, and trustees.
          </p>
          <div className="rpp-lib-find" role="search">
            <label htmlFor="rpp-lib-q" className="rpp-lib-find-label">Find a guide</label>
            <div className="rpp-lib-find-box">
              <SearchIcon className="rpp-lib-find-icon" size={22} aria-hidden="true" />
              <input
                id="rpp-lib-q"
                className="rpp-lib-find-input"
                type="search"
                inputMode="search"
                autoComplete="off"
                placeholder="Try probate or memory care"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <button type="button" data-nav-button className="rpp-lib-find-clear" aria-label="Clear search" onClick={() => setQuery("")}>
                  <X size={22} aria-hidden="true" />
                </button>
              )}
            </div>
            <p className="rpp-lib-find-status" aria-live="polite">
              {!q ? null : hits === 0 ? (
                <>
                  No guide titles match "{q}". Try a different word, or <Link to="/search">ask a question</Link>.
                </>
              ) : (
                <>
                  {hits} {hits === 1 ? "guide matches" : "guides match"} "{q}"
                </>
              )}
            </p>
            <div className="rpp-lib-view" role="group" aria-label="How to list the guides">
              <button type="button" data-nav-button className="rpp-lib-viewopt" aria-pressed={view === "topic"} onClick={() => setView("topic")}>By topic</button>
              <button type="button" data-nav-button className="rpp-lib-viewopt" aria-pressed={view === "az"} onClick={() => { setView("az"); setSituation(null); }}>A–Z</button>
            </div>
          </div>

          {NEW_GUIDES.length > 0 && view === "topic" && !q && (
            <div className="rpp-lib-newwrap">
              <p className="rpp-lib-kicker" style={{ display: "flex", alignItems: "center", gap: 6 }}><Sparkles size={18} strokeWidth={1.75} style={{ stroke: "#8F1A2B" }} aria-hidden="true" /> New on the site</p>
              <div className="rpp-lib-newgrid">
                {NEW_GUIDES.map((n) => (
                  <Link key={n.href} to={n.href} className="rpp-lib-newitem">
                    <span className="rpp-lib-newtag">
                      {n.updated ? "Updated " : ""}{new Date(n.date + "T12:00:00").toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                    </span>
                    <span className="rpp-lib-newtitle">{n.title}</span>
                    <span className="rpp-lib-newblurb">{n.blurb}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {view === "topic" && (
          <div className="rpp-lib-sits">
            <p className="rpp-lib-kicker" id="rpp-lib-sits-label">What's going on?</p>
            <div className="rpp-lib-sitlist" role="group" aria-labelledby="rpp-lib-sits-label">
              {LIBRARY_SITUATIONS.map((x) => (
                <button
                  key={x.label}
                  type="button"
                  data-nav-button
                  className="rpp-lib-sit"
                  aria-pressed={situation === x.label}
                  onClick={() => setSituation(situation === x.label ? null : x.label)}
                >
                  {x.label}
                </button>
              ))}
              {situation && (
                <button type="button" data-nav-button className="rpp-lib-sit" aria-pressed={false} onClick={() => setSituation(null)}>
                  Show all topics
                </button>
              )}
            </div>
          </div>
          )}
        </div>

        {/* Topic groups: open and close; four titles, then "Show all" */}
        <div style={{ background: "#fff", padding: "8px 20px 48px" }}>
          {view === "az" && (
            <div className="rpp-lib-az">
              {azList.map((g) => (
                <div key={g.letter} className="rpp-lib-azgrp">
                  <h2 className="rpp-lib-azletter">{g.letter}</h2>
                  <ul className="rpp-lib-rows">
                    {g.rows.map((a) => (
                      <li key={a.href}>
                        <Link to={a.href} className="rpp-lib-row">
                          <span>{a.title}</span>
                          <ChevronRight size={20} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
          {view === "topic" && shown.map((cat, i) => {
            if (cat.articles.length === 0) return null;
            const expanded = isOpen(cat.id, i);
            const full = q || situation || all[cat.id];
            const list = full ? cat.articles : cat.articles.slice(0, PREVIEW);
            return (
              <div key={cat.id} id={cat.id} className="rpp-lib-grp">
                <h2 style={{ margin: 0 }}>
                  <button
                    type="button"
                    data-nav-button
                    className="rpp-lib-grphead"
                    aria-expanded={expanded}
                    aria-controls={`${cat.id}-list`}
                    onClick={() => setOpen({ ...open, [cat.id]: !expanded })}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>{GROUP_ICONS[cat.id] && <IconBox Icon={GROUP_ICONS[cat.id]} />}<span className="rpp-lib-grplabel">{cat.label}</span></span>
                    <span className="rpp-lib-grpcount">
                      {cat.articles.length}
                      <ChevronDown size={20} aria-hidden="true" style={{ transform: expanded ? "rotate(180deg)" : "none", transition: "transform .2s" }} />
                    </span>
                  </button>
                </h2>
                {expanded && (
                  <div className="rpp-lib-grpbody" id={`${cat.id}-list`}>
                    {cat.landing && !q && (
                      <Link to={cat.landing.href} className="rpp-lib-start">
                        {cat.landing.label} <ChevronRight size={18} aria-hidden="true" />
                      </Link>
                    )}
                    <ul className="rpp-lib-rows">
                      {list.map((a) => (
                        <li key={a.href}>
                          <Link to={a.href} className="rpp-lib-row">
                            <span>{a.title}</span>
                            <ChevronRight size={20} aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                    {!full && cat.articles.length > PREVIEW && (
                      <button type="button" data-nav-button className="rpp-lib-more" onClick={() => setAll({ ...all, [cat.id]: true })}>
                        Show all {cat.articles.length}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Looking for a professional? (moved here from above the list, Oct 28, 2026) */}
        <div className="rpp-lib-pro">
          <p style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif", fontSize: 17, color: "#142c52", margin: 0 }}>
            Looking for a professional instead of a guide?{" "}
            <Link to="/featured-professionals" style={{ color: GOLD, fontWeight: 700, textDecoration: "underline" }}>
              Browse the Find a Professional directory <RppArrow />
            </Link>
          </p>
        </div>

        <DisclaimerSection />
      </main>

      <Footer />
    </>
  );
};

export default GuidesAndResources;
