import React, { useState } from 'react';

/* the shop's sum, worked out live; starting figures are only an example */
export default function Estimate() {
  const [v, setV] = useState({ rate: '155', making: '20', weight: '10' });
  const total = Math.round(((Number(v.rate) || 0) + (Number(v.making) || 0)) * (Number(v.weight) || 0));
  const field = (key, label) => (
    <label className="block text-[13px] font-bold text-body">
      {label}
      <input
        type="number"
        inputMode="decimal"
        min="0"
        value={v[key]}
        onChange={(e) => setV((s) => ({ ...s, [key]: e.target.value }))}
        className="mt-1.5 block h-[52px] w-full rounded-xl border border-chip bg-paper px-3.5 font-sans text-[20px] font-semibold text-ink outline-none focus:border-ink"
      />
    </label>
  );
  return (
    <div className="min-w-0 flex-[1_1_420px] rounded-3xl bg-paper p-6 sm:p-8">
      <h3 className="mb-4 mt-0 font-display text-[30px] font-semibold">Estimate your price</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-3.5">
        {field('rate', 'Silver rate (₹/g)')}
        {field('making', 'Making (₹/g)')}
        {field('weight', 'Net weight (g)')}
      </div>
      <div className="mt-5 rounded-2xl bg-navy p-5 text-[#e6e8f0]" aria-live="polite">
        <div className="text-[13px] text-mist">Estimated price</div>
        <div className="font-display text-[44px] leading-[1.15] sm:text-[52px]">₹{total.toLocaleString('en-IN')}</div>
      </div>
      <p className="mb-0 mt-3.5 text-[13px] text-body">Starting figures are an example, not today’s rate. The bill at the shop is final.</p>
    </div>
  );
}
