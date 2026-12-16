import React from 'react';
import Link from './Link';
import Photo from './Photo';

const rupees = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const grams = (n) => `${Number(n).toFixed(3)} g`;

/* one piece from the shop's live stock */
export default function StockCard({ it }) {
  const title = it.design ? `${it.item} · ${it.design}` : it.item;
  const detail = it.soldBy === 'mrp' ? (it.price ? rupees(it.price) : 'Ask price') : it.weightEach ? `${grams(it.weightEach)} net${it.pcs > 1 ? ' each' : ''}` : 'Day’s rate';
  return (
    <article className="flex flex-col rounded-[18px] bg-paper px-3 pb-4 pt-3">
      <Photo src={it.thumb || it.photo} alt={title} label={it.segment} className="aspect-square rounded-2xl" />
      <h3 className="mx-2 mb-0.5 mt-3.5 line-clamp-2 font-display text-[22px] font-semibold leading-tight sm:text-[26px]">{title}</h3>
      <div className="mx-2 mb-3.5 text-[13px] text-body">
        {it.purity ? `${it.purity} silver` : it.segment} · {detail}
      </div>
      <Link to={`/piece/${encodeURIComponent(it.tag)}`} className="mt-auto flex min-h-12 items-center justify-center rounded-full border border-ink text-[14px] font-bold hover:opacity-85">
        View piece
      </Link>
    </article>
  );
}
