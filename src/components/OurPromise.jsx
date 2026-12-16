import React from 'react';
import { BadgeCheck, Scale, Tag, Wrench } from 'lucide-react';
import { promises } from '../data/site';
import SectionTitle from './SectionTitle';

const ICONS = [BadgeCheck, Scale, Tag, Wrench];

export default function OurPromise() {
  return (
    <section id="promise" className="bg-night px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="OUR PROMISE" title="Honest silver, openly priced" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div key={p.title} className="rounded-3xl border border-line/80 bg-gradient-to-b from-navy-2 to-navy p-7">
                <span className="flex size-12 items-center justify-center rounded-2xl border border-line bg-night text-sapphire">
                  <Icon className="size-5" strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 font-display text-[24px] font-semibold leading-tight text-silver">{p.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-silver-3">{p.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
