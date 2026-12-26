/* Home-screen app: keep it on the newest version (Dec 26, 2026).
 *
 * An iPhone keeps a home-screen web app paused in memory, so tapping its icon days later
 * shows the copy it already had, not the site as it is now. When the app comes back to the
 * front after being away a few minutes, this asks the server which build is current (the
 * name of the main code file in the homepage, which changes with every deploy) and, if it
 * differs from the one running, reloads the page.
 *
 * Only in the installed app (a normal browser tab is left alone, so a reader is never pulled
 * to the top of an article), and never while someone is typing in a form.
 */

const AWAY_MS = 2 * 60 * 1000;

const isInstalledApp = () =>
  window.matchMedia?.("(display-mode: standalone)").matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;

const runningBuild = () =>
  document.querySelector<HTMLScriptElement>('script[type="module"][src*="/assets/index-"]')?.getAttribute("src") ?? null;

/* Something typed but not sent: a focused field, or any field whose text differs from how
   the page drew it. */
const formInProgress = () => {
  const a = document.activeElement as HTMLElement | null;
  if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return true;
  return Array.from(document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")).some((el) => {
    if (el instanceof HTMLInputElement && /^(hidden|submit|button|checkbox|radio|search)$/.test(el.type)) return false;
    return el.value !== el.defaultValue;
  });
};

export function keepAppFresh() {
  if (typeof window === "undefined" || !isInstalledApp()) return;
  const mine = runningBuild();
  if (!mine) return; // a development build: nothing to compare
  let hiddenAt = 0;
  let checking = false;

  const check = async () => {
    if (checking || formInProgress()) return;
    checking = true;
    try {
      const res = await fetch(`/?fresh=${Date.now()}`, { cache: "no-store", credentials: "same-origin" });
      if (!res.ok) return;
      const html = await res.text();
      const live = html.match(/<script[^>]+type="module"[^>]+src="(\/assets\/index-[^"]+)"/)?.[1];
      if (live && live !== mine && !formInProgress()) window.location.reload();
    } catch {
      /* offline or the server is busy: try again next time */
    } finally {
      checking = false;
    }
  };

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") hiddenAt = Date.now();
    else if (hiddenAt && Date.now() - hiddenAt >= AWAY_MS) check();
  });
  /* Restored from the back/forward cache: always worth a look. */
  window.addEventListener("pageshow", (e) => {
    if ((e as PageTransitionEvent).persisted) check();
  });
}
