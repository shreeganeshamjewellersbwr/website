import React from 'react';
import Link from './Link';
import Photo from './Photo';

const rupees = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const grams = (n) => `${Number(n).toFixed(3)} g`;

/* one piece from the shop's live stock; the whole card opens it */
export default function StockCard({ it }) {
  const title = it.design ? `${it.item} · ${it.design}` : it.item;
  const detail = it.soldBy === 'mrp' ? (it.price ? rupees(it.price) : 'Ask price') : it.weightEach ? `${grams(it.weightEach)} net${it.pcs > 1 ? ' each' : ''}` : 'Day’s rate';
  return (
    <article className="group relative flex flex-col rounded-2xl bg-paper p-2 sm:rounded-[18px] sm:px-3 sm:pb-4 sm:pt-3">
      <Photo src={it.thumb || it.photo} alt={title} label={it.segment} className="aspect-square rounded-xl sm:rounded-2xl" />
      <h3 className="mx-1 mb-0.5 mt-2.5 font-display text-[18px] font-semibold leading-[1.15] sm:mx-2 sm:mt-3.5 sm:line-clamp-2 sm:text-[24px]">
        <Link to={`/piece/${encodeURIComponent(it.tag)}`} className="after:absolute after:inset-0 after:rounded-2xl after:content-['']">
          {title}
        </Link>
      </h3>
      <div className="mx-1 text-[12.5px] text-body sm:mx-2 sm:mb-3.5 sm:text-[13px]">
        {it.purity ? `${it.purity} silver` : it.segment} · {detail}
      </div>
      <span className="mx-1 mb-1 mt-2 text-[13px] font-bold sm:hidden" aria-hidden="true">
        View →
      </span>
      <span className="mt-auto hidden min-h-12 items-center justify-center rounded-full border border-ink text-[14px] font-bold transition-colors group-hover:bg-ink group-hover:text-white sm:flex" aria-hidden="true">
        View piece
      </span>
    </article>
  );
}
