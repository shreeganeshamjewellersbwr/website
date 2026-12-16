import { useSyncExternalStore } from 'react';

/*
 * English or Hindi. English is the default; the visitor's choice is kept on
 * their phone. In a component: const { t, lang } = useLang(); t('Home', 'होम').
 */
const KEY = 'sgj-lang';
const saved = () => {
  try {
    return localStorage.getItem(KEY) === 'hi' ? 'hi' : 'en';
  } catch {
    return 'en';
  }
};

let lang = saved();
const subs = new Set();
document.documentElement.lang = lang;

export function setLang(next) {
  lang = next === 'hi' ? 'hi' : 'en';
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // private browsing: the choice lasts until the page closes
  }
  document.documentElement.lang = lang;
  subs.forEach((f) => f());
}

export function useLang() {
  const l = useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => lang,
  );
  return { lang: l, t: (en, hi) => (l === 'hi' && hi ? hi : en) };
}
