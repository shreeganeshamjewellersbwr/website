import React from 'react';
import { store, whatsapp } from '../data/site';
import { outline, solid } from './ui';
import { useLang } from '../i18n';


/* on a phone: directions and WhatsApp, always one tap away */
export default function MobileBar({ text }) {
  const { t } = useLang();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-line bg-paper px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 lg:hidden">
      <a href={store.mapsUrl} target="_blank" rel="noreferrer" className={`${outline} !px-[18px]`}>
        {t('Directions', 'रास्ता')}
      </a>
      <a href={whatsapp(text)} target="_blank" rel="noreferrer" className={`${solid} flex-1`}>
        {t('WhatsApp us', 'व्हाट्सऐप करें')}
      </a>
    </div>
  );
}
