import React from 'react';
import { ArrowDown, MapPin } from 'lucide-react';
import { store } from '../data/site';

export default function Hero() {
  return (
    <section id="top" className="night-sky relative isolate flex min-h-[100svh] items-center overflow-hidden pt-18">
      <div className="stars pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto w-full max-w-5xl px-5 py-16 text-center sm:px-8">
        <img
          src="/brand/sgj-logo.png"
          alt="SGJ — Shree Ganesham Jewellers"
          width="293"
          height="301"
          className="fade-up mx-auto w-[230px] drop-shadow-[0_0_40px_rgba(91,140,255,0.25)] sm:w-[290px]"
          fetchPriority="high"
        />

        <p className="fade-up mt-8 font-display text-[26px] italic leading-snug text-silver sm:text-[34px]" style={{ animationDelay: '120ms' }}>
          {store.tagline}
        </p>
        <p className="fade-up mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-silver-3 sm:text-base" style={{ animationDelay: '220ms' }}>
          92.5 silver jewellery, traditional zewar, 999 silver murti and bartan, silver coins and gifts — in the heart of Beawar.
        </p>

        <div className="fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: '320ms' }}>
          <a href="#in-store" className="btn-silver inline-flex h-12 items-center gap-2 rounded-full px-7 text-[14px] font-semibold">
            See what's in the showroom <ArrowDown className="size-4" />
          </a>
          <a
            href="#visit"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-silver-3/50 px-7 text-[14px] font-medium text-silver transition-colors hover:border-silver hover:text-white"
          >
            <MapPin className="size-4" /> Visit us in Beawar
          </a>
        </div>

        <ul className="fade-up mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line/70 bg-line/70 text-left sm:grid-cols-3" style={{ animationDelay: '420ms' }}>
          {[
            ['92.5', 'Sterling silver jewellery'],
            ['999', 'Pure silver murti, bartan & coins'],
            ['Daily rate', 'Silver priced at the day’s bhav'],
          ].map(([big, small]) => (
            <li key={big} className="bg-navy/80 px-6 py-5 backdrop-blur">
              <div className="font-display text-[28px] font-semibold leading-none text-chrome">{big}</div>
              <div className="mt-1.5 text-[13px] text-silver-3">{small}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
