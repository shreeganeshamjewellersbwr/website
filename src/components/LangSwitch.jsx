import React from 'react';
import { setLang, useLang } from '../i18n';

/* the English / हिंदी switch, for the header */
export default function LangSwitch({ light = false, className = '' }) {
  const { lang: l } = useLang();
  const item = (code, label) => (
    <button
      type="button"
      onClick={() => setLang(code)}
      aria-pressed={l === code}
      lang={code}
      className={`min-h-9 cursor-pointer rounded-full border-0 px-3 text-[13px] font-bold transition-colors ${
        l === code ? (light ? 'bg-white text-navy' : 'bg-ink text-white') : `bg-transparent ${light ? 'text-white/80 hover:text-white' : 'text-ink/70 hover:text-ink'}`
      }`}
    >
      {label}
    </button>
  );
  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex items-center rounded-full border p-0.5 ${light ? 'border-white/40' : 'border-chip'} ${className}`}
    >
      {item('en', 'EN')}
      {item('hi', 'हिंदी')}
    </div>
  );
}
