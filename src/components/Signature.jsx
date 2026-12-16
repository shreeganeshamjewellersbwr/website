import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { signature, whatsapp } from '../data/site';
import Reveal from './Reveal';

export default function Signature() {
  return (
    <section id="signature" className="bg-pearl px-5 py-28 text-ink sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <div className="rule justify-center font-caps text-[11px] tracking-[0.4em] text-sapphire-2">FROM OUR SHOWROOM</div>
          <h2 className="mt-5 font-display text-[44px] font-semibold leading-[1.02] sm:text-[60px]">
            Pieces <span className="italic">we love</span>
          </h2>
          <p className="mt-5 text-[15.5px] leading-relaxed text-slate-600">Photographed at the shop. Ask us for more photos or a video call.</p>
        </Reveal>
        <div className="space-y-24">
          {signature.map((p, i) => (
            <Piece key={p.id} p={p} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Piece({ p, flip }) {
  const [main, setMain] = useState(p.images[0]);
  return (
    <Reveal as="article" className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={flip ? 'lg:order-2' : ''}>
        <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-40px_rgba(20,20,46,0.45)]">
          <img src={main} alt={p.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
        </div>
        <div className="mt-4 flex gap-3">
          {p.images.map((src, k) => (
            <button
              key={src}
              type="button"
              onClick={() => setMain(src)}
              className={`size-18 overflow-hidden rounded-2xl ring-2 transition-all ${main === src ? 'ring-ink' : 'opacity-60 ring-transparent hover:opacity-100'}`}
              aria-label={`Photo ${k + 1} of ${p.name}`}
            >
              <img src={src} alt="" loading="lazy" className="size-full object-cover" />
            </button>
          ))}
        </div>
      </div>
      <div className={flip ? 'lg:order-1' : ''}>
        <div className="font-caps text-[11px] tracking-[0.32em] text-sapphire-2">{p.kind}</div>
        <h3 className="mt-3 font-display text-[44px] font-semibold leading-[1.02] sm:text-[54px]">{p.name}</h3>
        <p className="mt-4 max-w-md text-[16px] leading-relaxed text-slate-600">{p.note}</p>
        <dl className="mt-7 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200">
          <div className="bg-white px-5 py-4">
            <dt className="text-[11.5px] uppercase tracking-wider text-slate-500">Weight</dt>
            <dd className="mt-1 font-display text-[24px] font-semibold">{p.weight}</dd>
          </div>
          <div className="bg-white px-5 py-4">
            <dt className="text-[11.5px] uppercase tracking-wider text-slate-500">Priced at</dt>
            <dd className="mt-1 font-display text-[24px] font-semibold">Day’s silver rate</dd>
          </div>
        </dl>
        <a
          href={whatsapp(`Namaste Shree Ganesham Jewellers, I would like to know about the ${p.name} from your website.`)}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5"
        >
          <MessageCircle className="size-4" /> Ask about this piece
        </a>
      </div>
    </Reveal>
  );
}
