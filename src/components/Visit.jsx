import React from 'react';
import { store } from '../data/site';
import { eyebrow, h2, outline, solid } from './ui';

export default function Visit() {
  return (
    <section id="visit" className="px-6 py-16 lg:py-24">
      <div className="mx-auto flex max-w-[1248px] flex-wrap items-center gap-14">
        <div className="min-w-0 flex-[1_1_420px]">
          <div className={eyebrow}>Visit us</div>
          <h2 className={h2}>Come see us in Beawar</h2>
          <p className="text-[17px] text-body">Walk in to see, weigh and try every piece. {store.shortAddress}.</p>
          <p className="text-[15px] text-body">
            {store.hours.map(([d, h]) => `${d}: ${h}`).join(' · ')}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={store.mapsUrl} target="_blank" rel="noreferrer" className={solid}>
              Get directions
            </a>
            <a href={`tel:+91${store.phone}`} className={outline}>
              Call the shop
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
