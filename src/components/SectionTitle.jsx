import React from 'react';

/* eyebrow, title and a line, centred; light = on the pearl background */
export default function SectionTitle({ eyebrow, title, children, light = false }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <div className={`rule justify-center font-caps text-[11px] tracking-[0.4em] ${light ? 'text-sapphire-2' : 'text-sapphire'}`}>{eyebrow}</div>
      <h2 className={`mt-4 font-display text-[40px] font-semibold leading-[1.05] sm:text-[52px] ${light ? 'text-ink' : 'text-chrome'}`}>{title}</h2>
      {children && <p className={`mt-4 text-[15px] leading-relaxed sm:text-base ${light ? 'text-slate-600' : 'text-silver-3'}`}>{children}</p>}
    </div>
  );
}
