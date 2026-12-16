import React, { useState } from 'react';
import { signature, store, whatsapp } from '../data/site';
import { PRODUCT_IMG, products, TYPES } from '../data/products';
import ProductCard from '../components/ProductCard';
import Link from '../components/Link';
import Photo from '../components/Photo';
import { eyebrow, outline, solid } from '../components/ui';

const grams = (n) => `${Number(n).toFixed(3)} g`;
const rupees = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

/* a showroom piece, or one from live stock by its tag */
function findPiece(id, stock) {
  const s = signature.find((p) => p.id === id);
  if (s) return { name: s.name, eyebrow: 'From our showroom', note: s.note, images: s.images, specs: s.specs };
  const pr = products.find((p) => p.id === id);
  if (pr) {
    const rate = stock?.silverRatePerG;
    const kind = pr.collection === 'jewellery' ? `${TYPES[pr.type]} · ${pr.gender === 'm' ? 'Gents' : 'Ladies'}` : TYPES[pr.type];
    const specs = [
      ['Purity', pr.purity],
      pr.weight && ['Net weight', grams(pr.weight)],
      pr.making && ['Making', `₹${pr.making} per g`],
      pr.sizes && ['Size', pr.sizes.join(', ')],
      ['Price', pr.price ? rupees(pr.price) : 'At the day’s silver rate'],
      !pr.price && rate && pr.weight && ['Today, about', `${rupees((rate + (pr.making || 0)) * pr.weight)} (at ₹${rate}/g)`],
    ].filter(Boolean);
    return { name: pr.name, eyebrow: kind, note: null, images: pr.images.map((f) => PRODUCT_IMG + f), specs, product: pr };
  }
  const it = (stock?.items ?? []).find((x) => x.tag === id);
  if (!it) return null;
  const name = it.design ? `${it.item} · ${it.design}` : it.item;
  const specs = [
    ['Collection', it.segment],
    it.purity && ['Purity', `${it.purity} silver`],
    it.weightEach && ['Net weight', `${grams(it.weightEach)}${it.pcs > 1 ? ' each' : ''}`],
    it.pcs > 1 && ['Pieces', String(it.pcs)],
    it.soldBy !== 'mrp' && it.makingPerG && ['Making', `₹${it.makingPerG} per g`],
    ['Price', it.soldBy === 'mrp' ? (it.price ? rupees(it.price) : 'Ask us') : 'At the day’s silver rate'],
    ['Tag', it.tag],
  ].filter(Boolean);
  return { name, eyebrow: 'In the showroom now', note: null, images: [it.photo || it.thumb].filter(Boolean), specs, tag: it.tag };
}

export default function Piece({ id, stock, loading }) {
  const p = findPiece(id, stock);
  const [shown, setShown] = useState(0);

  if (!p) {
    return (
      <section className="px-6 py-24 text-center">
        <h1 className="m-0 font-display text-[40px] font-semibold">{loading ? 'Loading…' : 'This piece has found its home'}</h1>
        {!loading && (
          <>
            <p className="text-body">It has been sold or is no longer listed. Ask us — we may have something like it.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/collections/jewellery" className={solid}>
                See collections
              </Link>
              <a href={whatsapp()} target="_blank" rel="noreferrer" className={outline}>
                Ask on WhatsApp
              </a>
            </div>
          </>
        )}
      </section>
    );
  }

  const ask = `Namaste Shree Ganesham Jewellers, please share the price of the ${p.name}${p.tag ? ` (${p.tag})` : ''}.`;
  const main = p.images[shown] ?? p.images[0];
  return (
    <section className="px-4 pb-10 pt-4 sm:px-6 sm:py-14">
      <div className="mx-auto flex max-w-[1248px] flex-wrap gap-6 sm:gap-14">
        <div className="min-w-0 flex-[1_1_560px]">
          <Photo src={main} alt={p.name} label={p.name} className="aspect-square rounded-2xl" />
          {p.images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {p.images.map((src, n) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setShown(n)}
                  aria-label={`Photo ${n + 1}`}
                  aria-pressed={n === shown}
                  className={`flex-1 overflow-hidden rounded-xl ring-offset-2 ring-offset-ivory ${n === shown ? 'ring-2 ring-ink' : ''}`}
                >
                  <img src={src} alt="" className="block aspect-square w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-[1_1_420px]">
          <div className={eyebrow}>{p.eyebrow}</div>
          <h1 className="m-0 font-display text-[38px] font-semibold leading-[1.1] sm:text-[52px]">{p.name}</h1>
          {p.note && <p className="text-body">{p.note}</p>}
          <dl className="mt-4">
            {p.specs.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-rule py-3.5">
                <dt className="text-body">{k}</dt>
                <dd className="m-0 text-right font-bold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 hidden flex-wrap gap-3 lg:flex">
            <a href={whatsapp(ask)} target="_blank" rel="noreferrer" className={`${solid} flex-[1_1_220px]`}>
              Ask price on WhatsApp
            </a>
            <a href={`tel:+91${store.phone}`} className={`${outline} flex-[1_1_140px]`}>
              Call
            </a>
          </div>
          <p className="text-[13px] text-body">Ask us for more photos or a video call.</p>
        </div>
      </div>
      {p.product && <Related p={p.product} />}
    </section>
  );
}

function Related({ p }) {
  const same = products.filter((x) => x.id !== p.id && x.type === p.type && x.gender === p.gender);
  const more = [...same, ...products.filter((x) => x.id !== p.id && x.collection === p.collection && !same.includes(x))].slice(0, 4);
  if (!more.length) return null;
  return (
    <div className="mx-auto mt-16 max-w-[1248px]">
      <h2 className="mb-5 mt-0 font-display text-[28px] font-semibold sm:text-[32px]">You may also like</h2>
      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
        {more.map((x) => (
          <ProductCard key={x.id} p={x} />
        ))}
      </div>
    </div>
  );
}
