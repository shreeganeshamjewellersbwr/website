import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import { store, whatsapp } from '../data/site';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="night-sky relative overflow-hidden border-t border-line/70 px-5 pb-10 pt-16 sm:px-8">
      <div className="stars pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col items-center text-center">
          <img src="/brand/sgj-logo.png" alt="SGJ — Shree Ganesham Jewellers" className="w-40" loading="lazy" />
          <p className="mt-5 font-display text-[22px] italic text-silver-2">{store.tagline}</p>
          <p className="mt-2 max-w-md text-[13.5px] text-silver-3">{store.address}</p>
          <div className="mt-6 flex gap-3">
            <a href={`tel:+91${store.phone}`} aria-label="Call" className="flex size-11 items-center justify-center rounded-full border border-line text-silver-2 hover:border-silver-3 hover:text-white">
              <Phone className="size-4" />
            </a>
            <a href={whatsapp()} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex size-11 items-center justify-center rounded-full border border-line text-silver-2 hover:border-silver-3 hover:text-white">
              <MessageCircle className="size-4" />
            </a>
            <a href={store.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex size-11 items-center justify-center rounded-full border border-line text-silver-2 hover:border-silver-3 hover:text-white">
              <InstagramIcon className="size-4" />
            </a>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line/60 pt-6 text-[12.5px] text-silver-3 sm:flex-row">
          <span>© {YEAR} {store.name}, Beawar</span>
          <span className="font-caps tracking-[0.3em]">92.5 · 999 · SILVER</span>
        </div>
      </div>
    </footer>
  );
}
