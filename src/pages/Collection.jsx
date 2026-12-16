import React from 'react';
import { collections, whatsapp } from '../data/site';
import Link from '../components/Link';
import Photo from '../components/Photo';
import StockCard from '../components/StockCard';
import { eyebrow } from '../components/ui';

const card = 'flex flex-col rounded-[18px] bg-paper px-3 pb-4 pt-3';
const cardBtn = 'mt-auto flex min-h-12 items-center justify-center rounded-full border border-ink text-[14px] font-bold hover:opacity-85';

export default function Collection({ id, stock }) {
  const c = collections.find((x) => x.id === id) ?? collections[0];
  const live = (stock?.items ?? []).filter((it) => c.segments.includes(it.segmentId));

  return (
    <>
      <section className="px-5 pb-6 pt-10 sm:px-6 sm:pb-8 sm:pt-14">
        <div className="mx-auto max-w-[1248px]">
          <div className={eyebrow}>
            <span lang="hi" className="tracking-normal">{c.hi}</span> · Collections
          </div>
          <h1 className="m-0 font-display text-[40px] font-semibold leading-[1.1] sm:text-[60px]">{c.title}</h1>
          <p className="mb-0 mt-3 text-body">{c.line}</p>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="mx-auto max-w-[1248px]">
          <nav className="-mx-4 mb-8 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Collections">
            {collections.map((x) => (
              <Link
                key={x.id}
                to={`/collections/${x.id}`}
                aria-current={x.id === c.id ? 'page' : undefined}
                className={`inline-flex min-h-12 flex-none items-center rounded-full px-5 text-[14px] font-bold ${
                  x.id === c.id ? 'bg-ink text-white' : 'border border-chip text-ink hover:border-ink'
                }`}
              >
                {x.short}
              </Link>
            ))}
          </nav>

          {live.length > 0 && (
            <>
              <h2 className="mb-5 mt-0 flex items-center gap-2.5 font-display text-[28px] font-semibold">
                <span className="size-2.5 rounded-full bg-[#1f9d5c]" aria-hidden="true" /> In the showroom now
              </h2>
              <div className="mb-14 grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(270px,1fr))] sm:gap-6">
                {live.map((it) => (
                  <StockCard key={it.tag} it={it} />
                ))}
              </div>
              <h2 className="mb-5 mt-0 font-display text-[28px] font-semibold">What we make</h2>
            </>
          )}

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(270px,1fr))] sm:gap-6">
            {c.items.map((item) => {
              const piece = c.itemPieces[item];
              return (
                <article key={item} className={card}>
                  <Photo src={c.itemImages[item]} alt={item} className="aspect-square rounded-2xl" />
                  <h3 className="mx-2 mb-0.5 mt-3.5 font-display text-[22px] font-semibold leading-tight sm:text-[26px]">{item}</h3>
                  <div className="mx-2 mb-3.5 text-[13px] text-body">{c.kind}</div>
                  {piece ? (
                    <Link to={`/piece/${piece}`} className={cardBtn}>
                      View piece
                    </Link>
                  ) : (
                    <a
                      href={whatsapp(`Namaste Shree Ganesham Jewellers, please send me photos of ${item} (${c.title}).`)}
                      target="_blank"
                      rel="noreferrer"
                      className={cardBtn}
                    >
                      Ask for photos
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
