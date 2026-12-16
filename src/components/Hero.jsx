import React from 'react';
import { ArrowDown, MapPin } from 'lucide-react';
import { Halo } from './art/SilverArt';
import { ribbon } from '../data/site';

export default function Hero() {
  return (
    <section id="top" className="night-sky grain relative isolate overflow-hidden pt-18">
      <div className="stars pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto grid min-h-[calc(100svh-4.5rem-56px)] max-w-7xl items-center gap-6 px-5 py-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:py-0">
        {/* the logo in its halo (first on phones) */}
        <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[420px] lg:order-2 lg:max-w-[560px]">
          <Halo className="absolute inset-0 size-full" />
          <img
            src="/brand/sgj-logo.png"
            alt="SGJ — Shree Ganesham Jewellers"
            width="293"
            height="301"
            fetchPriority="high"
            className="fade-up absolute left-1/2 top-1/2 w-[54%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_50px_rgba(91,140,255,0.35)]"
          />
        </div>

        <div className="text-center lg:order-1 lg:text-left">
          <div className="fade-up font-caps text-[11px] tracking-[0.45em] text-sapphire sm:text-[12px]">SHREE GANESHAM JEWELLERS · BEAWAR</div>
          <h1 className="fade-up mt-5 font-display text-[50px] font-semibold leading-[0.98] tracking-[-0.01em] sm:text-[72px] lg:text-[84px]" style={{ animationDelay: '100ms' }}>
            <span className="shimmer">Pure silver,</span>
            <br />
            <span className="italic text-silver">crafted with devotion.</span>
          </h1>
          <p className="fade-up mx-auto mt-6 max-w-lg text-[15.5px] leading-relaxed text-silver-3 sm:text-[17px] lg:mx-0" style={{ animationDelay: '200ms' }}>
            92.5 jewellery, traditional zewar, 999 silver murti, pooja bartan and silver coins — chosen with care, weighed in front of you, priced at the day’s silver rate.
          </p>
          <div className="fade-up mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start" style={{ animationDelay: '300ms' }}>
            <a href="#collections" className="btn-silver inline-flex h-13 items-center gap-2 rounded-full px-8 text-[14.5px] font-semibold">
              Explore the collections <ArrowDown className="size-4" />
            </a>
            <a
              href="#visit"
              className="inline-flex h-13 items-center gap-2 rounded-full border border-silver-3/40 px-8 text-[14.5px] font-medium text-silver transition-colors hover:border-silver hover:text-white"
            >
              <MapPin className="size-4" /> Visit the showroom
            </a>
          </div>
        </div>
      </div>

      {/* ribbon of what the shop keeps */}
      <div className="relative h-14 overflow-hidden border-y border-line/70 bg-night/60 backdrop-blur">
        <div className="marquee flex h-full w-max items-center">
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center" aria-hidden={k === 1}>
              {ribbon.map((r) => (
                <span key={r} className="flex items-center whitespace-nowrap font-caps text-[13px] tracking-[0.3em] text-silver-2">
                  <span className="px-7">{r.toUpperCase()}</span>
                  <span className="text-sapphire">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
