import React from 'react';
import { store } from '../data/site';
import { useLang } from '../i18n';


export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-navy px-6 pb-28 pt-10 sm:pt-14 text-[#e6e8f0] lg:pb-14">
      <div className="mx-auto grid max-w-[1248px] grid-cols-2 gap-x-6 gap-y-7 sm:flex sm:flex-wrap sm:justify-between sm:gap-12">
        <img src="/brand/sgj-logo.png" alt="Shree Ganesham Jewellers" className="col-span-2 h-auto w-[110px] self-start sm:w-[150px]" />
        <div className="col-span-2 max-w-[330px] text-[14px] text-mist">
          <strong className="text-[#e6e8f0]">{t('Showroom', 'शोरूम')}</strong>
          <br />
          {store.address}
        </div>
        <div className="text-[14px] text-mist">
          <strong className="text-[#e6e8f0]">{t('Timings', 'समय')}</strong>
          {store.hours.map(([d, h]) => (
            <span key={d} className="block">
              {d}: {h}
            </span>
          ))}
        </div>
        <div className="col-span-2 min-w-0 text-[14px] text-mist sm:col-span-1">
          <strong className="text-[#e6e8f0]">{t('Contact', 'संपर्क')}</strong>
          <br />
          <a href={`tel:+91${store.phone}`} className="hover:text-white">
            {store.phoneLabel}
          </a>
          <br />
          <a href={`mailto:${store.email}`} className="[overflow-wrap:anywhere] hover:text-white">
            {store.email}
          </a>
          <br />
          <a href={store.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white">
            {store.instagram}
          </a>
        </div>
      </div>
    </footer>
  );
}
