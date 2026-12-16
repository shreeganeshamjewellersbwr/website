import React, { useEffect, useMemo, useState } from 'react';
import { MessageCircle, RefreshCw } from 'lucide-react';
import { whatsapp } from '../data/site';
import SectionTitle from './SectionTitle';

/* Stock still in the shop, read live from the shop's own app (same database as its bills). */
const STOCK_URL = import.meta.env.VITE_STOCK_URL || 'https://shreeganeshamjewellersapp.vercel.app/api/public/stock';
const PAGE = 12;

const rupees = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const grams = (n) => `${Number(n).toFixed(3).replace(/\.?0+$/, '')} g`;

/** focus: { title, segments[] } picked from Collections, or null for everything */
export default function LiveStockSection({ focus, onClearFocus }) {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  // the visitor's own pick wins until another collection is tapped
  const [choice, setChoice] = useState({ focus: null, seg: 'all' });
  const segment = choice.focus === focus ? choice.seg : focus ? focus.segments.join(',') : 'all';
  const [more, setMore] = useState({ seg: 'all', n: PAGE });
  const shown = more.seg === segment ? more.n : PAGE;

  useEffect(() => {
    const ctl = new AbortController();
    fetch(STOCK_URL, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setData)
      .catch((e) => e.name !== 'AbortError' && setFailed(true));
    return () => ctl.abort();
  }, []);

  const segments = useMemo(() => {
    const seen = new Map();
    for (const it of data?.items ?? []) seen.set(it.segmentId, it.segment);
    return [...seen.entries()];
  }, [data]);

  const wanted = segment === 'all' ? null : segment.split(',');
  const list = (data?.items ?? []).filter((it) => !wanted || wanted.includes(it.segmentId));
  const pick = (s) => {
    setChoice({ focus, seg: s });
    if (s === 'all') onClearFocus?.();
  };
  const chip = (active) =>
    `h-10 rounded-full px-5 text-[13px] font-semibold transition-all ${
      active ? 'bg-ink text-white shadow-[0_8px_20px_-8px_rgba(20,20,46,0.6)]' : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400'
    }`;

  return (
    <section id="in-store" className="bg-pearl px-5 py-24 text-ink sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          light
          eyebrow={
            <span className="inline-flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              LIVE FROM THE SHOWROOM
            </span>
          }
          title="Available in store"
        >
          The pieces in our Beawar showroom right now. When a piece is sold, it leaves this list by itself.
        </SectionTitle>

        {failed ? (
          <Empty text="The showroom list could not be loaded just now. Message us on WhatsApp and we will send you photos." />
        ) : !data ? (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-slate-200/70" />
            ))}
          </div>
        ) : (
          <>
            {segments.length > 1 && (
              <div className="mb-10 flex flex-wrap justify-center gap-2">
                <button type="button" onClick={() => pick('all')} className={chip(segment === 'all')}>
                  All
                </button>
                {focus && wanted && wanted.length > 1 && (
                  <button type="button" className={chip(true)}>
                    {focus.title}
                  </button>
                )}
                {segments.map(([id, name]) => (
                  <button key={id} type="button" onClick={() => pick(id)} className={chip(segment === id)}>
                    {name}
                  </button>
                ))}
              </div>
            )}

            {list.length === 0 ? (
              <Empty
                text={
                  focus && wanted
                    ? `Nothing from ${focus.title} is listed right now — ask us on WhatsApp, new pieces come in often.`
                    : 'New pieces are being added. Ask us on WhatsApp for photos of what is in the showroom.'
                }
                onAll={wanted ? () => pick('all') : null}
              />
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
                {list.slice(0, shown).map((it) => (
                  <StockCard key={it.tag} it={it} />
                ))}
              </div>
            )}

            {list.length > shown && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setMore({ seg: segment, n: shown + PAGE })}
                  className="h-12 rounded-full border border-ink px-7 text-[14px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  Show more ({list.length - shown})
                </button>
              </div>
            )}

            <p className="mt-10 flex items-center justify-center gap-2 text-center text-[12.5px] text-slate-500">
              <RefreshCw className="size-3.5 shrink-0" />
              {data.silverRatePerG
                ? `Approximate prices at today’s silver rate of ₹${data.silverRatePerG}/g. The final price is on your bill on the day you buy.`
                : 'Weight pieces are priced at the silver rate of the day you buy, plus the making shown.'}
            </p>
          </>
        )}
      </div>
    </section>
  );
}

function Empty({ text, onAll }) {
  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white px-8 py-10 text-center">
      <p className="text-[15px] text-slate-600">{text}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <a href={whatsapp()} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-[14px] font-semibold text-white">
          <MessageCircle className="size-4" /> WhatsApp us
        </a>
        {onAll && (
          <button type="button" onClick={onAll} className="h-11 rounded-full border border-slate-300 px-6 text-[14px] font-semibold text-ink">
            See all pieces
          </button>
        )}
      </div>
    </div>
  );
}

function StockCard({ it }) {
  const title = it.design ? `${it.item} · ${it.design}` : it.item;
  const img = it.thumb || it.photo;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(20,20,46,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(20,20,46,0.35)]">
      <div className="relative aspect-square overflow-hidden bg-navy">
        {img ? (
          <img src={img} alt={title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="night-sky flex size-full flex-col items-center justify-center gap-3 p-4">
            <img src="/brand/sgj-mark.png" alt="" className="w-16 opacity-80" />
            <span className="line-clamp-2 text-center font-display text-[17px] text-silver">{it.item}</span>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-night/80 px-2.5 py-1 font-caps text-[9.5px] tracking-[0.18em] text-silver backdrop-blur">
          {it.segment}
        </span>
        {it.pcs > 1 && <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink">{it.pcs} pcs</span>}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-1 font-display text-[19px] font-semibold leading-tight text-ink" title={title}>
          {title}
        </h3>
        <p className="mt-1 flex items-center justify-between gap-2 text-[12px] text-slate-500">
          <span>{it.purity ? `${it.purity} silver` : 'Fixed price'}</span>
          {it.weightEach ? (
            <span className="font-semibold text-ink">
              {grams(it.weightEach)}
              {it.pcs > 1 ? ' each' : ''}
            </span>
          ) : null}
        </p>

        <div className="mt-auto flex items-end justify-between gap-2 border-t border-slate-100 pt-3">
          <div className="min-w-0 leading-tight">
            {it.soldBy === 'mrp' ? (
              <div className="text-[17px] font-bold text-ink">{it.price ? rupees(it.price) : 'Ask price'}</div>
            ) : (
              <>
                {it.price ? <div className="text-[17px] font-bold text-ink">≈ {rupees(it.price)}</div> : null}
                <div className="text-[11.5px] text-slate-500">Silver rate{it.makingPerG ? ` + ₹${it.makingPerG}/g making` : ''}</div>
              </>
            )}
          </div>
          <a
            href={whatsapp(`Namaste Shree Ganesham Jewellers, I saw ${title} (${it.tag}) on your website. Is it available?`)}
            target="_blank"
            rel="noreferrer"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 transition-colors hover:bg-emerald-500 hover:text-white"
            title={`Ask about ${it.tag} on WhatsApp`}
            aria-label={`Ask about ${title} on WhatsApp`}
          >
            <MessageCircle className="size-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
