import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { CoinsArt, FrameArt, KadaArt, PayalArt, ThaliArt } from './art/SilverArt';

const ART = { payal: PayalArt, kada: KadaArt, coins: CoinsArt, thali: ThaliArt, frame: FrameArt };
import { houses, whatsapp } from '../data/site';
import Reveal from './Reveal';

/* each collection: [grid placement, layout] */
const PLACE = {
  jewellery: ['md:col-span-2 lg:col-span-4', 'wide'],
  zewar: ['lg:col-span-2', 'tall'],
  murti: ['lg:col-span-2', 'tall'],
  bartan: ['lg:col-span-2', 'tall'],
  coins: ['lg:col-span-2', 'tall'],
  gifting: ['md:col-span-2 lg:col-span-6', 'wide'],
};

/** counts: live pieces per collection id; onSeeLive(house) jumps to them */
export default function SilverHouse({ counts = {}, onSeeLive }) {
  return (
    <section id="collections" className="relative bg-night px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto mb-16 max-w-3xl text-center">
          <div className="rule justify-center font-caps text-[11px] tracking-[0.4em] text-sapphire">THE SILVER HOUSE</div>
          <h2 className="mt-5 font-display text-[44px] font-semibold leading-[1.02] text-chrome sm:text-[60px]">
            Everything silver, <span className="italic">under one roof</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15.5px] leading-relaxed text-silver-3">
            From a baby’s first nazariya to the murti in your mandir. Tap any piece to ask us about it on WhatsApp — we’ll send photos of what is in the showroom.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {houses.map((h, i) => {
            const [place, layout] = PLACE[h.id] ?? ['lg:col-span-2', 'tall'];
            return (
              <Reveal key={h.id} delay={(i % 3) * 90} className={place}>
                <HouseCard h={h} layout={layout} count={counts[h.id] ?? 0} onSeeLive={() => onSeeLive?.(h)} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HouseCard({ h, layout, count, onSeeLive }) {
  const Art = h.art ? ART[h.art] : null;
  const wide = layout === 'wide';

  const visual = h.image ? (
    <div className="relative size-full overflow-hidden">
      <img src={h.image} alt={h.title} loading="lazy" className="size-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c22] via-transparent to-transparent" />
    </div>
  ) : (
    <div className="flex size-full items-center justify-center p-6">
      <Art className="float w-full max-w-[420px] drop-shadow-[0_20px_30px_rgba(0,0,0,0.45)] transition-transform duration-700 group-hover:scale-[1.04]" />
    </div>
  );

  return (
    <article
      className={`velvet velvet-edge group relative flex h-full overflow-hidden rounded-[28px] border border-white/[0.07] ${
        wide ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      <div className={wide ? 'order-1 h-64 md:order-2 md:h-auto md:w-[52%]' : 'h-64 sm:h-72'}>{visual}</div>

      <div className={`relative flex flex-1 flex-col p-7 sm:p-8 ${wide ? 'order-2 md:order-1 md:justify-center md:p-11' : ''}`}>
        <div lang="hi" className="text-[14px] font-medium text-sapphire-2">{h.hi}</div>
        <h3 className={`mt-2 font-display font-semibold leading-tight text-white ${wide ? 'text-[38px] sm:text-[46px]' : 'text-[32px]'}`}>{h.title}</h3>
        <p className="mt-2 max-w-md text-[14.5px] leading-relaxed text-silver-3">{h.line}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {h.items.map((it) => (
            <li key={it}>
              <a
                href={whatsapp(`Namaste Shree Ganesham Jewellers, I am looking for ${it} (${h.title}). Please share photos of what you have.`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-8 items-center rounded-full border border-white/15 bg-white/[0.04] px-3.5 text-[12.5px] text-silver-2 transition-colors hover:border-silver/60 hover:bg-white/10 hover:text-white"
              >
                {it}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {count > 0 ? (
            <button type="button" onClick={onSeeLive} className="btn-silver inline-flex h-11 items-center gap-2 rounded-full px-5 text-[13.5px] font-semibold">
              See {count} in the showroom <ArrowRight className="size-4" />
            </button>
          ) : (
            <a
              href={whatsapp(`Namaste Shree Ganesham Jewellers, please show me your ${h.title} collection.`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-caps text-[11.5px] tracking-[0.28em] text-silver transition-colors hover:text-white"
            >
              <MessageCircle className="size-4 text-sapphire" /> ASK FOR PHOTOS <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
