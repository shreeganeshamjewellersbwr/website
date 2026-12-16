import React, { useState } from 'react';
import { collections, whatsapp } from '../data/site';
import { products } from '../data/products';
import Link from '../components/Link';
import Photo from '../components/Photo';
import ProductCard from '../components/ProductCard';
import StockCard from '../components/StockCard';
import { eyebrow } from '../components/ui';
import { useLang } from '../i18n';

const card = 'flex flex-col rounded-2xl bg-paper p-2 sm:rounded-[18px] sm:px-3 sm:pb-4 sm:pt-3';
const cardBtn = 'mt-auto flex min-h-11 items-center justify-center rounded-full border border-ink text-[13px] font-bold hover:opacity-85 sm:min-h-12 sm:text-[14px]';
const chip = (on) => `inline-flex min-h-11 flex-none items-center rounded-full px-[18px] text-[14px] font-bold ${on ? 'bg-ink text-white' : 'border border-chip text-ink hover:border-ink'}`;
const PLURAL = { kada: 'Kadas', bracelet: 'Bracelets', ring: 'Rings', pendant: 'Pendants', earring: 'Earrings', bartan: 'Bartan', pooja: 'Pooja' };
const PLURAL_HI = { kada: 'कड़े', bracelet: 'ब्रेसलेट', ring: 'अंगूठियाँ', pendant: 'पेंडेंट', earring: 'झुमके', bartan: 'बर्तन', pooja: 'पूजा' };
const sectionTitle = 'mb-5 mt-0 font-display text-[28px] font-semibold sm:text-[32px]';

export default function Collection({ id, stock }) {
  const { t } = useLang();
  const c = collections.find((x) => x.id === id) ?? collections[0];
  const live = (stock?.items ?? []).filter((it) => c.segments.includes(it.segmentId));
  const mine = products.filter((p) => p.collection === c.id);
  // a link such as ?type=ring&g=m (from the home page's category wall) opens with that filter on
  const [pick, setPick] = useState(() => {
    const q = new URLSearchParams(window.location.search);
    const g = ['m', 'f'].includes(q.get('g')) ? q.get('g') : 'all';
    const t = q.get('type');
    return { gender: g, type: mine.some((p) => p.type === t && (g === 'all' || p.gender === g)) ? t : 'all' };
  });
  const forGender = mine.filter((p) => pick.gender === 'all' || p.gender === pick.gender);
  const types = [...new Set(forGender.map((p) => p.type))];
  const bothGenders = mine.some((p) => p.gender === 'm') && mine.some((p) => p.gender === 'f');
  const shown = forGender.filter((p) => pick.type === 'all' || p.type === pick.type);
  // a type the chosen side has none of falls back to all
  const chooseGender = (g) => setPick((s) => ({ gender: g, type: mine.some((p) => (g === 'all' || p.gender === g) && p.type === s.type) ? s.type : 'all' }));

  const showType = (type) => {
    setPick({ type, gender: 'all' });
    document.getElementById('our-pieces')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section className="px-5 pb-6 pt-10 sm:px-6 sm:pb-8 sm:pt-14">
        <div className="mx-auto max-w-[1248px]">
          <div className={eyebrow}>{t('Collections', 'कलेक्शन')}</div>
          <h1 className="m-0 font-display text-[40px] font-semibold leading-[1.1] sm:text-[60px]">{t(c.title, c.hi)}</h1>
          <p className="mb-0 mt-3 text-body">{t(c.line, c.hiLine)}</p>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="mx-auto max-w-[1248px]">
          <nav className="-mx-4 mb-10 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Collections">
            {collections.map((x) => (
              <Link key={x.id} to={`/collections/${x.id}`} aria-current={x.id === c.id ? 'page' : undefined} className={`${chip(x.id === c.id)} min-h-12 px-5`}>
                {t(x.short, x.hiShort)}
              </Link>
            ))}
          </nav>

          {live.length > 0 && (
            <div className="mb-14">
              <h2 className={`${sectionTitle} flex items-center gap-2.5`}>
                <span className="size-2.5 rounded-full bg-[#1f9d5c]" aria-hidden="true" /> {t('In the showroom now', 'अभी शोरूम में')}
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(270px,1fr))] sm:gap-6">
                {live.map((it) => (
                  <StockCard key={it.tag} it={it} />
                ))}
              </div>
            </div>
          )}

          {mine.length > 0 && (
            <div id="our-pieces" className="mb-14 scroll-mt-28">
              <h2 className={sectionTitle}>{t('Our pieces', 'हमारे गहने')}</h2>
              {(types.length > 1 || bothGenders) && (
                <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
                  {types.length > 1 && (
                    <>
                      <button type="button" onClick={() => setPick((s) => ({ ...s, type: 'all' }))} className={chip(pick.type === 'all')}>
                        {t('All', 'सभी')} ({forGender.length})
                      </button>
                      {types.map((ty) => (
                        <button key={ty} type="button" onClick={() => setPick((s) => ({ ...s, type: ty }))} className={chip(pick.type === ty)}>
                          {t(PLURAL[ty], PLURAL_HI[ty])}
                        </button>
                      ))}
                    </>
                  )}
                  {bothGenders && (
                    <>
                      <span className="mx-1 hidden w-px self-stretch bg-chip sm:block" aria-hidden="true" />
                      {[
                        ['all', t('Everyone', 'सभी')],
                        ['f', t('Ladies', 'महिलाएँ')],
                        ['m', t('Gents', 'पुरुष')],
                      ].map(([g, l]) => (
                        <button key={g} type="button" onClick={() => chooseGender(g)} className={chip(pick.gender === g)}>
                          {l}
                        </button>
                      ))}
                    </>
                  )}
                </div>
              )}
              {shown.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(250px,1fr))] sm:gap-6">
                  {shown.map((p) => (
                    <ProductCard key={p.id} p={p} />
                  ))}
                </div>
              ) : (
                <p className="text-body">{t('Nothing in this choice yet — try another, or ask us on WhatsApp.', 'इसमें अभी कुछ नहीं — दूसरा चुनें, या व्हाट्सऐप पर पूछें।')}</p>
              )}
            </div>
          )}

          {mine.length > 0 && <h2 className={sectionTitle}>{t('Everything we make', 'हम क्या-क्या बनाते हैं')}</h2>}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(250px,1fr))] sm:gap-6">
            {c.items.map((item) => {
              const piece = c.itemPieces[item];
              const type = c.itemTypes?.[item];
              const count = type ? mine.filter((p) => p.type === type).length : 0;
              return (
                <article key={item} className={card}>
                  <Photo src={c.itemImages[item]} alt={item} className="aspect-square rounded-xl sm:rounded-2xl" />
                  <h3 className="mx-1 mb-0.5 mt-2.5 font-display text-[18px] font-semibold leading-tight sm:mx-2 sm:mt-3.5 sm:text-[24px]">{item}</h3>
                  <div className="mx-1 mb-3 text-[12.5px] leading-snug text-body sm:mx-2 sm:mb-3.5 sm:text-[13px]">{t(c.kind, c.hiKind)}</div>
                  {count > 0 ? (
                    <button type="button" onClick={() => showType(type)} className={cardBtn}>
                      {t(`See ${count} ${count === 1 ? 'piece' : 'pieces'}`, `${count} गहने देखें`)}
                    </button>
                  ) : piece ? (
                    <Link to={`/piece/${piece}`} className={cardBtn}>
                      {t('View piece', 'देखें')}
                    </Link>
                  ) : (
                    <a
                      href={whatsapp(`Namaste Shree Ganesham Jewellers, please send me photos of ${item} (${c.title}).`)}
                      target="_blank"
                      rel="noreferrer"
                      className={cardBtn}
                    >
                      {t('Ask for photos', 'फ़ोटो मँगाएँ')}
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
