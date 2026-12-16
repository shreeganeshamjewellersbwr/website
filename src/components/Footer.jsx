import React from 'react';
import { store } from '../data/site';

export default function Footer() {
  return (
    <footer className="bg-navy px-6 pb-28 pt-14 text-[#e6e8f0] lg:pb-14">
      <div className="mx-auto flex max-w-[1248px] flex-wrap justify-between gap-12">
        <img src="/brand/sgj-logo.png" alt="Shree Ganesham Jewellers" className="h-auto w-[150px] self-start" />
        <div className="max-w-[330px] text-[14px] text-mist">
          <strong className="text-[#e6e8f0]">Showroom</strong>
          <br />
          {store.address}
        </div>
        <div className="text-[14px] text-mist">
          <strong className="text-[#e6e8f0]">Timings</strong>
          {store.hours.map(([d, h]) => (
            <span key={d} className="block">
              {d}: {h}
            </span>
          ))}
        </div>
        <div className="text-[14px] text-mist">
          <strong className="text-[#e6e8f0]">Contact</strong>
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
