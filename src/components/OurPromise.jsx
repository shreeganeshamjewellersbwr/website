import React from 'react';
import { promises } from '../data/site';
import Reveal from './Reveal';

export default function OurPromise() {
  return (
    <section id="promise" className="bg-night px-5 py-24 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <Reveal>
          <div className="font-caps text-[11px] tracking-[0.4em] text-sapphire">OUR PROMISE</div>
          <h2 className="mt-5 font-display text-[44px] font-semibold leading-[1.02] text-chrome sm:text-[54px]">
            What you can <span className="italic">count on</span>
          </h2>
          <img src="/brand/sgj-mark.png" alt="" className="mt-10 hidden w-40 opacity-80 lg:block" loading="lazy" />
        </Reveal>
        <ol className="grid gap-px overflow-hidden rounded-[28px] border border-line/80 bg-line/80 sm:grid-cols-2">
          {promises.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 80} className="bg-navy p-8 sm:p-10">
              <div className="font-display text-[46px] font-semibold leading-none text-chrome opacity-70">0{i + 1}</div>
              <h3 className="mt-5 font-display text-[26px] font-semibold leading-tight text-silver">{p.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-silver-3">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
