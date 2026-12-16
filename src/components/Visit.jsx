import React from 'react';
import { store } from '../data/site';
import { eyebrow, h2, outline, solid } from './ui';
import { useLang } from '../i18n';


export default function Visit() {
  const { t } = useLang();
  return (
    <section id="visit" className="px-6 py-16 lg:py-24">
      <div className="mx-auto flex max-w-[1248px] flex-wrap items-center gap-14">
        <div className="min-w-0 flex-[1_1_420px]">
          <div className={eyebrow}>{t('Visit us', 'हमसे मिलें')}</div>
          <h2 className={h2}>{t('Come see us in Beawar', 'ब्यावर में पधारें')}</h2>
          <p className="text-[17px] text-body">{t('Walk in to see, weigh and try every piece.', 'आइए, हर गहना देखें, तौलें और पहनकर देखें।')} {store.shortAddress}.</p>
          <p className="text-[15px] text-body">
            {store.hours.map(([d, h]) => `${d}: ${h}`).join(' · ')}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={store.mapsUrl} target="_blank" rel="noreferrer" className={solid}>
              {t('Get directions', 'रास्ता देखें')}
            </a>
            <a href={`tel:+91${store.phone}`} className={outline}>
              {t('Call the shop', 'दुकान पर कॉल करें')}
            </a>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_480px]">
          <iframe
            title="Shree Ganesham Jewellers on Google Maps"
            src={store.mapsEmbed}
            className="block aspect-[16/10] w-full rounded-2xl border-0 bg-sand"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
