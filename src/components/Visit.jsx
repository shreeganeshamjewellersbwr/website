import React from 'react';
import InstagramIcon from './InstagramIcon';
import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { store, whatsapp } from '../data/site';
import SectionTitle from './SectionTitle';

export default function Visit() {
  return (
    <section id="visit" className="bg-pearl px-5 py-24 text-ink sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle light eyebrow="VISIT US" title="Come see us in Beawar">
          Walk in to see, weigh and try every piece. We are happy to help you choose.
        </SectionTitle>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="rounded-3xl bg-ink p-8 text-silver">
            <img src="/brand/sgj-logo.png" alt="" className="mb-6 w-32" />
            <ul className="space-y-5 text-[15px]">
              <Line icon={MapPin} label="Showroom">
                {store.address}
              </Line>
              <Line icon={Clock} label="Timings">
                {store.hours.map(([d, h]) => (
                  <span key={d} className="block">
                    {d}: <span className="text-white">{h}</span>
                  </span>
                ))}
              </Line>
              <Line icon={Phone} label="Call">
                <a href={`tel:+91${store.phone}`} className="text-white hover:underline">
                  {store.phoneLabel}
                </a>
              </Line>
              <Line icon={Mail} label="Email">
                <a href={`mailto:${store.email}`} className="text-[14px] text-white [overflow-wrap:anywhere] hover:underline">
                  {store.email}
                </a>
              </Line>
              <Line icon={InstagramIcon} label="Instagram">
                <a href={store.instagramUrl} target="_blank" rel="noreferrer" className="text-white hover:underline">
                  {store.instagram}
                </a>
              </Line>
            </ul>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <a href={store.mapsUrl} target="_blank" rel="noreferrer" className="btn-silver flex h-12 items-center justify-center gap-2 rounded-full text-[14px] font-semibold">
                <Navigation className="size-4" /> Directions
              </a>
              <a
                href={whatsapp()}
                target="_blank"
                rel="noreferrer"
                className="flex h-12 items-center justify-center gap-2 rounded-full border border-silver-3/50 text-[14px] font-semibold text-silver hover:border-silver"
              >
                <MessageCircle className="size-4" /> WhatsApp
              </a>
            </div>
          </div>

          <div className="min-h-[380px] overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <iframe
              title="Shree Ganesham Jewellers on Google Maps"
              src={store.mapsEmbed}
              className="size-full min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Line({ icon: Icon, label, children }) {
  return (
    <li className="flex gap-4">
      <Icon className="mt-0.5 size-5 shrink-0 text-sapphire" strokeWidth={1.6} />
      <div>
        <div className="font-caps text-[10px] tracking-[0.3em] text-silver-3">{label}</div>
        <div className="mt-1 leading-relaxed">{children}</div>
      </div>
    </li>
  );
}
