/* Section navigation that keeps the address bar shareable.
   The scroll offset for the fixed header is handled by `scroll-margin-top`
   in index.css, so callers only pass the section id. */

function replaceHash(hash: string) {
  try {
    if (window.location.hash !== hash) {
      window.history.replaceState(null, '', hash);
    }
  } catch {
    /* History is unavailable in some sandboxed contexts. */
  }
}

export function scrollToSection(id: string, reduced = false) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  replaceHash(`#${id}`);
}

export function scrollToTop(reduced = false) {
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  try {
    if (window.location.hash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
  } catch {
    /* ignore */
  }
}
