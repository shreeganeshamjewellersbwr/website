import React, { useEffect, useState } from 'react';
import { store, whatsapp } from '../data/site';
import { outline, solid } from './ui';
import { useLang } from '../i18n';

const pastHero = () => typeof window === 'undefined' || window.scrollY > window.innerHeight * 0.7;

/*
 * On a phone: directions and WhatsApp, one tap away.
 * afterHero (home page): hidden over the photo film, which has its own buttons;
 * it slides up once the visitor scrolls past most of it.
 */
export default function MobileBar({ text, afterHero = false }) {
  const { t } = useLang();
  const [past, setPast] = useState(pastHero);

  useEffect(() => {
    const on = () => setPast(pastHero());
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const shown = !afterHero || past;

  return (
    <div
      aria-hidden={!shown}
      inert={!shown}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2.5 transition-transform duration-300 ${shown ? 'translate-y-0' : 'translate-y-full'} border-t border-line bg-paper px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 lg:hidden`}
    >
      <a href={store.mapsUrl} target="_blank" rel="noreferrer" className={`${outline} !px-[18px]`}>
        {t('Directions', 'रास्ता')}
      </a>
      <a href={whatsapp(text)} target="_blank" rel="noreferrer" className={`${solid} flex-1`}>
        {t('WhatsApp us', 'व्हाट्सऐप करें')}
      </a>
    </div>
  );
}
