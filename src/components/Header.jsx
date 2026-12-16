import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { store, whatsapp } from '../data/site';
import Link from './Link';
import { outline, solid } from './ui';

const NAV = [
  ['Home', '/'],
  ['Collections', '/collections/jewellery'],
  ['Showroom pieces', '/#pieces'],
  ['How we price', '/#pricing'],
  ['Visit us', '/#visit'],
];

function Mark({ small }) {
  return (
    <span className={`flex flex-none items-center justify-center rounded-full bg-navy ${small ? 'size-11' : 'size-14'}`}>
      <img src="/brand/sgj-mark.png" alt="SGJ logo" className={small ? 'w-9' : 'w-[46px]'} />
    </span>
  );
}

/** back: on an inner page, the phone header shows a Back link */
export default function Header({ back = false }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory/95 backdrop-blur-md">
      {/* computer */}
      <div className="mx-auto hidden max-w-[1248px] items-center justify-between gap-5 px-6 py-3.5 lg:flex">
        <Link to="/" className="flex items-center gap-3">
          <Mark />
          <span className="whitespace-nowrap font-display text-[23px] font-semibold leading-[1.1]">
            Shree Ganesham
            <br />
            <span className="font-sans text-[10px] font-normal tracking-[0.34em] text-body">JEWELLERS · BEAWAR</span>
          </span>
        </Link>
        <nav className="flex gap-8 text-[14px] font-medium" aria-label="Main">
          {NAV.map(([l, to]) => (
            <Link key={l} to={to} className="flex min-h-11 items-center whitespace-nowrap hover:text-sapphire">
              {l}
            </Link>
          ))}
        </nav>
        <div className="flex gap-2.5">
          <a href={`tel:+91${store.phone}`} className={`${outline} !px-5`}>
            Call
          </a>
          <a href={whatsapp()} target="_blank" rel="noreferrer" className={solid}>
            WhatsApp
          </a>
        </div>
      </div>

      {/* phone */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 lg:hidden">
        {back ? (
          <Link to="/" className="flex min-h-11 min-w-11 items-center gap-1 text-[14px]">
            <ArrowLeft className="size-4" /> Back
          </Link>
        ) : (
          <Link to="/" aria-label="Home">
            <Mark small />
          </Link>
        )}
        <Link to="/" className="font-display text-[20px] font-semibold">
          Shree Ganesham
        </Link>
        <a href={`tel:+91${store.phone}`} className="flex min-h-11 min-w-11 items-center justify-end text-[14px]">
          Call
        </a>
      </div>
    </header>
  );
}
