import { useSyncExternalStore } from 'react';

/* A tiny router: real page addresses (/collections/zewar) without a library. */
const subs = new Set();
const notify = () => subs.forEach((f) => f());
window.addEventListener('popstate', notify);

function scrollTo(hash) {
  // wait for the new page to paint, then jump to the section (or the top)
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const el = hash && document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo(0, 0);
    }),
  );
}

export function navigate(to) {
  const url = new URL(to, window.location.href);
  const samePage = url.pathname + url.search === window.location.pathname + window.location.search;
  window.history.pushState(null, '', url.pathname + url.search + url.hash);
  if (!samePage) notify();
  scrollTo(url.hash);
}

export function usePath() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => window.location.pathname + window.location.search,
  );
}
