import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { signature, whatsapp } from '../data/site';
import SectionTitle from './SectionTitle';

export default function Signature() {
  return (
    <section id="signature" className="night-sky px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="FROM OUR SHOWROOM" title="Pieces we love">
          Photographed at the shop. Ask us on WhatsApp for more photos or a video call.
        </SectionTitle>
        <div className="grid gap-8 lg:grid-cols-2">
          {signature.map((p) => (
            <Piece key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Piece({ p }) {
  const [main, setMain] = useState(p.images[0]);
  return (
    <article className="overflow-hidden rounded-3xl border border-line/80 bg-navy/70 backdrop-blur">
      <div className="aspect-[4/3] overflow-hidden bg-night">
        <img src={main} alt={p.name} loading="lazy" className="size-full object-cover" />
      </div>
      <div className="flex gap-2 px-5 pt-4">
        {p.images.map((src) => (
          <button
            key={src}
            type="button"
            onClick={() => setMain(src)}
            className={`size-16 overflow-hidden rounded-xl border-2 transition-all ${main === src ? 'border-silver' : 'border-transparent opacity-60 hover:opacity-100'}`}
            aria-label={`Show photo ${p.images.indexOf(src) + 1} of ${p.name}`}
          >
            <img src={src} alt="" loading="lazy" className="size-full object-cover" />
          </button>
        ))}
      </div>
      <div className="p-6 pt-5">
        <div className="font-caps text-[10.5px] tracking-[0.3em] text-sapphire">{p.kind}</div>
        <h3 className="mt-2 font-display text-[32px] font-semibold leading-tight text-white">{p.name}</h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-silver-3">{p.note}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-5">
          <div className="text-[14px] text-silver-2">
            <span className="font-semibold text-silver">{p.weight}</span> · priced at the day’s silver rate
          </div>
          <a
            href={whatsapp(`Namaste Shree Ganesham Jewellers, I would like to know about the ${p.name} from your website.`)}
            target="_blank"
            rel="noreferrer"
            className="btn-silver inline-flex h-11 items-center gap-2 rounded-full px-5 text-[13.5px] font-semibold"
          >
            <MessageCircle className="size-4" /> Ask about this
          </a>
        </div>
      </div>
    </article>
  );
}
