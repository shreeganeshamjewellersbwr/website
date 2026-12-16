import React, { useEffect, useMemo, useState } from 'react';
import { Gem, MessageCircle, RefreshCw } from 'lucide-react';
import { storeInfo } from '../data/jewelry';

/* Stock still in the shop, read live from the shop's accounting app (same database). */
const STOCK_URL = import.meta.env.VITE_STOCK_URL || 'https://shreeganeshamjewellersapp.vercel.app/api/public/stock';
const PAGE = 15;

const rupees = (n) => `₹ ${Math.round(n).toLocaleString('en-IN')}`;
const grams = (n) => `${Number(n).toFixed(3).replace(/\.?0+$/, '')}g`;

export default function LiveStockSection() {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [segment, setSegment] = useState('all');
  const [shown, setShown] = useState(PAGE);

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

  // nothing to show (or the shop app is unreachable): keep the page clean
  if (failed || (data && data.items.length === 0)) return null;

  const list = (data?.items ?? []).filter((it) => segment === 'all' || it.segmentId === segment);
  const chip = (active) =>
    `px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
      active ? 'bg-[#C5A059] text-black shadow-md shadow-[#C5A059]/30' : 'bg-white text-slate-700 hover:text-black border border-slate-200 hover:border-slate-300'
    }`;

  return (
    <section id="in-store" className="w-full py-24 px-6 sm:px-10 lg:px-14 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-2 text-[#8F6B1E] text-xs font-bold tracking-[4px] uppercase mb-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>LIVE FROM OUR SHOWROOM</span>
          </div>
          <h2 className="serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-3 tracking-tight">Available in Store</h2>
          <div className="flex items-center justify-center gap-3 my-3">
            <div className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#C5A059]"></div>
            <span className="text-[#C5A059] text-xs">❖</span>
            <div className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#C5A059]"></div>
          </div>
          <p className="text-slate-600 text-sm sm:text-base italic font-serif">
            Pieces in our Beawar showroom right now — updated as they sell
          </p>
        </div>

        {!data ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-slate-50 aspect-[3/4] animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {segments.length > 1 && (
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-10 pb-4 border-b border-slate-200">
                <button onClick={() => { setSegment('all'); setShown(PAGE); }} className={chip(segment === 'all')}>ALL</button>
                {segments.map(([id, name]) => (
                  <button key={id} onClick={() => { setSegment(id); setShown(PAGE); }} className={chip(segment === id)}>
                    {name}
                  </button>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6">
              {list.slice(0, shown).map((it) => (
                <StockCard key={it.tag} it={it} />
              ))}
            </div>

            {list.length > shown && (
              <div className="text-center mt-10">
                <button
                  onClick={() => setShown((n) => n + PAGE)}
                  className="px-6 py-3 rounded-full text-xs font-bold tracking-[2px] uppercase border border-[#C5A059] text-[#8F6B1E] hover:bg-[#C5A059] hover:text-black transition-all cursor-pointer"
                >
                  Show more ({list.length - shown})
                </button>
              </div>
            )}

            <p className="mt-8 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <RefreshCw className="w-3 h-3" />
              {data.silverRatePerG
                ? `Prices at today's silver rate ₹${data.silverRatePerG}/g. Final price on the day of purchase.`
                : 'Weight items are priced at the live silver rate + making on the day of purchase.'}
            </p>
          </>
        )}
      </div>
    </section>
  );
}

function StockCard({ it }) {
  const title = it.design ? `${it.item} · ${it.design}` : it.item;
  const ask = encodeURIComponent(`Namaste Shree Ganesham Jewellers, I saw ${title} (${it.tag}) on your website. Is it available?`);
  const img = it.thumb || it.photo;

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#C5A059] transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-[#C5A059]/10 hover:-translate-y-1.5 flex flex-col justify-between">
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-[#0B0D14] to-[#1a1d29]">
        {img ? (
          <img src={img} alt={title} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out" loading="lazy" />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#C5A059]/80">
            <Gem className="w-8 h-8" strokeWidth={1.3} />
            <span className="serif text-[11px] tracking-[2px] uppercase text-[#F5D77F]/70 px-3 text-center line-clamp-2">{it.item}</span>
          </div>
        )}
        <div className="absolute top-2.5 left-2.5 bg-black/80 backdrop-blur-sm border border-[#C5A059]/50 rounded px-2 py-0.5 text-[9px] font-bold tracking-wider text-[#F5D77F] uppercase">
          {it.segment}
        </div>
        {it.pcs > 1 && (
          <div className="absolute top-2.5 right-2.5 bg-emerald-500/90 rounded px-2 py-0.5 text-[9px] font-bold tracking-wider text-white uppercase">
            {it.pcs} pcs
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <h3 className="serif text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#8F6B1E] transition-colors line-clamp-1" title={title}>
            {title}
          </h3>
          <p className="text-[10px] text-slate-500 mt-0.5 tracking-wider uppercase font-medium flex items-center justify-between gap-2">
            <span>{it.purity ? `${it.purity} Silver` : 'Fixed price'}</span>
            {it.weightEach ? <span className="font-semibold text-[#8F6B1E]">{grams(it.weightEach)}{it.pcs > 1 ? ' each' : ''}</span> : null}
          </p>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="min-w-0">
            {it.soldBy === 'mrp' ? (
              <span className="font-bold text-xs sm:text-sm text-[#8F6B1E] tracking-tight">{it.price ? rupees(it.price) : 'Ask price'}</span>
            ) : (
              <>
                {it.price ? <div className="font-bold text-xs sm:text-sm text-[#8F6B1E] tracking-tight">≈ {rupees(it.price)}</div> : null}
                <div className="text-[10px] leading-tight text-slate-500">
                  Silver{it.makingPerG ? ` + ₹${it.makingPerG}/g making` : ' rate'}
                </div>
              </>
            )}
          </div>
          <a
            href={`https://wa.me/91${storeInfo.phone}?text=${ask}`}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 w-8 h-8 rounded-lg bg-emerald-50 hover:bg-emerald-500 text-emerald-700 hover:text-white border border-emerald-200 hover:border-emerald-500 flex items-center justify-center transition-all shadow-sm"
            title={`Ask about ${it.tag} on WhatsApp`}
            aria-label={`Ask about ${title} on WhatsApp`}
          >
            <MessageCircle className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

