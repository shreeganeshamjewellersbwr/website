import React from 'react';
import { PRODUCT_IMG } from '../data/products';
import Link from './Link';
import { useLang } from '../i18n';


const rupees = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

/*
 * One of the shop's photographed pieces; a second photo shows on hover.
 * The whole card opens the piece; a computer also gets the design's button.
 */
export default function ProductCard({ p }) {
  const { t } = useLang();
  const [first, second] = p.images;
  return (
    <article className="group relative flex flex-col rounded-2xl bg-paper p-2 sm:rounded-[18px] sm:px-3 sm:pb-4 sm:pt-3">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-sand sm:rounded-2xl">
        <img src={PRODUCT_IMG + first} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        {second && (
          <img src={PRODUCT_IMG + second} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        )}
      </div>
      <h3 className="mx-1 mb-0.5 mt-2.5 font-display text-[18px] font-semibold leading-[1.15] sm:mx-2 sm:mt-3.5 sm:line-clamp-2 sm:text-[24px]">
        <Link to={`/piece/${p.id}`} className="after:absolute after:inset-0 after:rounded-2xl after:content-['']">
          {p.name}
        </Link>
      </h3>
      <div className="mx-1 text-[12.5px] leading-snug text-body sm:mx-2 sm:mb-3.5 sm:text-[13px]">
        {p.price ? rupees(p.price) : `${p.weight.toFixed(2)} g · ₹${p.making}/g ${t('making', 'बनवाई')}`}
      </div>
      <span className="mx-1 mb-1 mt-2 text-[13px] font-bold text-ink sm:hidden" aria-hidden="true">
        {t('View', 'देखें')} →
      </span>
      <span
        className="mt-auto hidden min-h-12 items-center justify-center rounded-full border border-ink text-[14px] font-bold transition-colors group-hover:bg-ink group-hover:text-white sm:flex"
        aria-hidden="true"
      >
        {t('View piece', 'देखें')}
      </span>
    </article>
  );
}
