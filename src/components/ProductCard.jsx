import React from 'react';
import { PRODUCT_IMG } from '../data/products';
import Link from './Link';

const rupees = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

/* one of the shop's photographed pieces; a second photo shows on hover */
export default function ProductCard({ p }) {
  const [first, second] = p.images;
  return (
    <article className="group flex flex-col rounded-[18px] bg-paper px-3 pb-4 pt-3">
      <Link to={`/piece/${p.id}`} className="relative block aspect-square overflow-hidden rounded-2xl bg-sand" tabIndex={-1} aria-hidden="true">
        <img src={PRODUCT_IMG + first} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-opacity duration-500" />
        {second && (
          <img src={PRODUCT_IMG + second} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        )}
      </Link>
      <h3 className="mx-2 mb-0.5 mt-3.5 line-clamp-2 font-display text-[20px] font-semibold leading-tight sm:text-[24px]">{p.name}</h3>
      <div className="mx-2 mb-3.5 text-[13px] leading-snug text-body">
        {p.price ? rupees(p.price) : `${p.weight.toFixed(2)} g net · making ₹${p.making}/g`}
      </div>
      <Link to={`/piece/${p.id}`} className="mt-auto flex min-h-12 items-center justify-center rounded-full border border-ink text-[14px] font-bold hover:opacity-85">
        View piece
      </Link>
    </article>
  );
}
