import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { store, whatsapp } from '../data/site';
import Link from './Link';
import { useLang } from '../i18n';
import LangSwitch from './LangSwitch';

const NAV = [
  ['Home', 'होम', '/'],
  ['Collections', 'कलेक्शन', '/collections/jewellery'],
  ['Showroom pieces', 'शोरूम के गहने', '/#pieces'],
  ['How we price', 'हमारा भाव', '/#pricing'],
  ['Visit us', 'हमसे मिलें', '/#visit'],
];

const pill = 'inline-flex min-h-12 items-center justify-center rounded-full px-5 text-[15px] font-bold transition-colors duration-300';

function Mark({ small, dark }) {
  return (
    <span
      className={`flex flex-none items-center justify-center rounded-full bg-navy transition-shadow duration-300 ${small ? 'size-11' : 'size-14'} ${
        dark ? 'shadow-[0_0_0_1px_rgba(255,255,255,0.18)]' : ''
      }`}
    >
      <img src="/brand/sgj-mark.png" alt="SGJ logo" className={small ? 'w-9' : 'w-[46px]'} />
    </span>
  );
}

/**
 * Ivory at the top of the page, as the design has it; once the visitor scrolls,
 * it turns the logo's midnight navy so it stands apart from the page.
 * overlay (home page): clear, with white words, over the hero film until the visitor scrolls.
 * back: on an inner page, the phone header shows a Back link.
 */
export default function Header({ back = false, overlay = false }) {
  const [dark, setDark] = useState(() => typeof window !== 'undefined' && window.scrollY > 24);

  useEffect(() => {
    const on = () => setDark(window.scrollY > 24);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  // white words: on navy, or over the home page's photo film
  const light = dark || overlay;
  const { t } = useLang();

  return (
    <header
      className={`${overlay ? 'fixed inset-x-0' : 'sticky'} top-0 z-40 border-b transition-[background-color,border-color,box-shadow,color] duration-300 ${
        dark ? 'border-transparent bg-navy/95 text-white shadow-[0_10px_30px_-12px_rgba(12,12,34,0.55)] backdrop-blur-md' : overlay
            ? 'border-transparent bg-transparent text-white'
            : 'border-line bg-ivory text-ink'
      }`}
    >
      {/* computer */}
      <div className={`mx-auto hidden max-w-[1248px] items-center justify-between gap-5 px-6 transition-[padding] duration-300 lg:flex ${dark ? 'py-2.5' : 'py-3.5'}`}>
        <Link to="/" className="flex items-center gap-3">
          <Mark dark={light} />
          <span className="whitespace-nowrap font-display text-[23px] font-semibold leading-[1.1]">
            Shree Ganesham
            <br />
            <span className={`font-sans text-[10px] font-normal tracking-[0.34em] ${light ? 'text-mist' : 'text-body'}`}>JEWELLERS · BEAWAR</span>
          </span>
        </Link>
        <nav className="flex gap-7 text-[14px] font-medium" aria-label="Main">
          {NAV.map(([l, hi, to]) => (
            <Link key={to} to={to} className={`flex min-h-11 items-center whitespace-nowrap transition-colors ${light ? 'text-white/85 hover:text-white' : 'hover:text-sapphire'}`}>
              {t(l, hi)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <LangSwitch light={light} className="mr-1" />
          <a href={`tel:+91${store.phone}`} className={`${pill} border ${light ? 'border-white/60 text-white hover:bg-white/10' : 'border-ink text-ink'}`}>
            {t('Call', 'कॉल')}
          </a>
          <a href={whatsapp()} target="_blank" rel="noreferrer" className={`${pill} px-7 ${light ? 'bg-white text-ink hover:bg-white/90' : 'bg-ink text-white hover:opacity-85'}`}>
            {t('WhatsApp', 'व्हाट्सऐप')}
          </a>
        </div>
      </div>

      {/* phone */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 lg:hidden">
        {back ? (
          <Link to="/" className="flex min-h-11 min-w-11 items-center gap-1 text-[14px]">
            <ArrowLeft className="size-4" /> {t('Back', 'वापस')}
          </Link>
        ) : (
          <Link to="/" aria-label="Home">
            <Mark small dark={light} />
          </Link>
        )}
        <Link to="/" className="mr-auto whitespace-nowrap font-display text-[clamp(16px,4.9vw,19px)] font-semibold leading-none sm:mx-auto">
          Shree Ganesham
        </Link>
        <LangSwitch light={light} />
        <a href={`tel:+91${store.phone}`} className="flex min-h-11 min-w-9 items-center justify-end text-[14px]">
          {t('Call', 'कॉल')}
        </a>
      </div>
    </header>
  );
}
