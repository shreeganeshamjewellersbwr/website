import React from 'react';
import { ArrowRight } from 'lucide-react';
import { collections } from '../data/site';
import SectionTitle from './SectionTitle';

export default function Collections({ onPick }) {
  return (
    <section id="collections" className="bg-night px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="OUR COLLECTIONS" title="Silver for every occasion">
          From everyday 92.5 jewellery to pure silver for the mandir — tap a collection to see what is in the showroom today.
        </SectionTitle>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onPick(c)}
              className="group relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-3xl border border-line/80 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-silver-3/60 hover:shadow-[0_24px_60px_-24px_rgba(91,140,255,0.45)]"
            >
              {c.image ? (
                <img
                  src={c.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="night-sky absolute inset-0 -z-10">
                  <div className="stars absolute inset-0" />
                  <img src="/brand/sgj-mark.png" alt="" className="absolute left-1/2 top-[38%] w-32 -translate-x-1/2 -translate-y-1/2 opacity-80" />
                </div>
              )}
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/55 to-transparent" />
              <h3 className="font-display text-[30px] font-semibold leading-tight text-white">{c.title}</h3>
              <p className="mt-1 text-[14px] text-silver-2">{c.line}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 font-caps text-[11px] tracking-[0.3em] text-sapphire">
                SEE PIECES <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
