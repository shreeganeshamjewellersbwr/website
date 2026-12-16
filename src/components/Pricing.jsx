import React from 'react';
import Reveal from './Reveal';

/* how a weight piece is priced at the shop: the same sum the bill shows */
export default function Pricing() {
  const terms = [
    ['Silver rate', 'the day’s bhav, ₹ per gram'],
    ['Making', '₹ per gram, written on the tag'],
    ['Net weight', 'weighed in front of you'],
  ];
  return (
    <section id="pricing" className="night-sky grain relative overflow-hidden px-5 py-28 sm:px-8">
      <div className="stars pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl text-center">
        <Reveal>
          <div className="rule justify-center font-caps text-[11px] tracking-[0.4em] text-sapphire">HOW WE PRICE</div>
          <h2 className="mt-5 font-display text-[44px] font-semibold leading-[1.02] text-chrome sm:text-[60px]">
            Honest silver, <span className="italic">openly priced</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15.5px] leading-relaxed text-silver-3">
            Every piece sold by weight is priced with one simple sum — the same one printed on your bill.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-14">
          <div className="velvet velvet-edge mx-auto rounded-[32px] border border-white/[0.07] px-6 py-10 sm:px-12 sm:py-14">
            {/* phone: stacked, the grouped pair replaces the brackets */}
            <div className="flex flex-col items-center gap-3 font-display text-white md:hidden">
              <div className="w-full max-w-[300px] rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-5">
                <MobileTerm t={terms[0]} />
                <div className="my-2 text-[30px] leading-none text-sapphire">+</div>
                <MobileTerm t={terms[1]} />
              </div>
              <div className="text-[30px] leading-none text-sapphire">×</div>
              <MobileTerm t={terms[2]} />
              <div className="text-[30px] leading-none text-sapphire">=</div>
              <div>
                <div className="shimmer text-[38px] font-semibold leading-none">Your price</div>
                <div className="mt-2 font-sans text-[12.5px] text-silver-3">nothing hidden</div>
              </div>
            </div>
            <div className="hidden flex-wrap items-start justify-center md:flex gap-x-4 gap-y-6 font-display text-white sm:gap-x-6">
              <Bracket>(</Bracket>
              <Term t={terms[0]} />
              <Op>+</Op>
              <Term t={terms[1]} />
              <Bracket>)</Bracket>
              <Op>×</Op>
              <Term t={terms[2]} />
              <Op>=</Op>
              <div className="text-left">
                <div className="shimmer text-[34px] font-semibold leading-none sm:text-[48px]">Your price</div>
                <div className="mt-2 text-[12.5px] font-sans text-silver-3">nothing hidden</div>
              </div>
            </div>
            <div className="mx-auto mt-8 h-px max-w-xl md:mt-10 bg-gradient-to-r from-transparent via-line to-transparent" />
            <p className="mt-6 text-[14.5px] text-silver-2">
              For example, a 10 g silver coin at a bhav of ₹155 with ₹20 making:{' '}
              <span className="whitespace-nowrap font-semibold text-white">(₹155 + ₹20) × 10 g = ₹1,750</span>
            </p>
            <p className="mt-2 text-[13px] text-silver-3">MRP pieces such as gifting and gold foil carry one fixed price on the tag.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Term({ t: [big, small] }) {
  return (
    <div className="text-left">
      <div className="text-[34px] font-semibold leading-none text-silver sm:text-[48px]">{big}</div>
      <div className="mt-2 max-w-[150px] font-sans text-[12.5px] leading-snug text-silver-3">{small}</div>
    </div>
  );
}
const Op = ({ children }) => <div className="text-[34px] leading-none text-sapphire sm:text-[48px]">{children}</div>;
const Bracket = ({ children }) => <div className="text-[34px] font-light leading-none text-silver-3 sm:text-[48px]">{children}</div>;

function MobileTerm({ t: [big, small] }) {
  return (
    <div>
      <div className="text-[32px] font-semibold leading-none text-silver">{big}</div>
      <div className="mt-1.5 font-sans text-[12.5px] text-silver-3">{small}</div>
    </div>
  );
}
