import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { store, whatsapp } from '../data/site';

const LINKS = [
  ['Collections', '#collections'],
  ['Showroom Pieces', '#signature'],
  ['How We Price', '#pricing'],
  ['Our Promise', '#promise'],
  ['Visit Us', '#visit'],
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid || open ? 'bg-night/90 backdrop-blur-md border-b border-line/70' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label={`${store.name}, home`}>
          <img src="/brand/sgj-mark.png" alt="" className="h-11 w-auto drop-shadow-[0_0_12px_rgba(91,140,255,0.35)]" />
          <span className="leading-tight">
            <span className="block font-caps text-[15px] font-semibold tracking-[0.14em] text-chrome">SHREE GANESHAM</span>
            <span className="block font-caps text-[10px] tracking-[0.42em] text-silver-3">JEWELLERS · BEAWAR</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="text-[13px] font-medium tracking-wide text-silver-2 transition-colors hover:text-white">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:+91${store.phone}`}
            className="hidden size-10 items-center justify-center rounded-full border border-line text-silver-2 transition-colors hover:border-silver-3 hover:text-white sm:flex"
            aria-label={`Call ${store.phoneLabel}`}
          >
            <Phone className="size-4" />
          </a>
          <a
            href={whatsapp()}
            target="_blank"
            rel="noreferrer"
            className="btn-silver hidden h-10 items-center gap-2 rounded-full px-4 text-[13px] font-semibold sm:flex"
          >
            <MessageCircle className="size-4" /> WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex size-10 items-center justify-center rounded-full border border-line text-silver lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line/70 px-5 pb-6 pt-2 lg:hidden" aria-label="Mobile">
          {LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block border-b border-line/50 py-3.5 font-display text-xl text-silver"
            >
              {label}
            </a>
          ))}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <a href={`tel:+91${store.phone}`} className="flex h-11 items-center justify-center gap-2 rounded-full border border-line text-sm text-silver">
              <Phone className="size-4" /> Call
            </a>
            <a href={whatsapp()} target="_blank" rel="noreferrer" className="btn-silver flex h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold">
              <MessageCircle className="size-4" /> WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
