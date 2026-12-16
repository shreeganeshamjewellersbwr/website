import React, { useState } from 'react';
import { useLang } from '../i18n';


/* the shop's sum, worked out live; starting figures are only an example */
export default function Estimate() {
  const { t } = useLang();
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
      <h3 className="mb-4 mt-0 font-display text-[30px] font-semibold">{t('Estimate your price', 'अपना दाम जानें')}</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-3.5">
        {field('rate', t('Silver rate (₹/g)', 'चाँदी का भाव (₹/ग्राम)'))}
        {field('making', t('Making (₹/g)', 'बनवाई (₹/ग्राम)'))}
        {field('weight', t('Net weight (g)', 'शुद्ध वज़न (ग्राम)'))}
      </div>
      <div className="mt-5 rounded-2xl bg-navy p-5 text-[#e6e8f0]" aria-live="polite">
        <div className="text-[13px] text-mist">{t('Estimated price', 'अनुमानित दाम')}</div>
        <div className="font-display text-[44px] leading-[1.15] sm:text-[52px]">₹{total.toLocaleString('en-IN')}</div>
      </div>
      <p className="mb-0 mt-3.5 text-[13px] text-body">{t('Starting figures are an example, not today’s rate. The bill at the shop is final.', 'ये आँकड़े सिर्फ़ उदाहरण हैं, आज का भाव नहीं। दुकान का बिल ही अंतिम है।')}</p>
    </div>
  );
}
