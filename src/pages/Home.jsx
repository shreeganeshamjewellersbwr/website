import React from 'react';
import { ArrowRight, Video } from 'lucide-react';
import { categories, collections, promises, signature, whatsapp } from '../data/site';
import HeroReel from '../components/HeroReel';
import WhatsAppIcon from '../components/WhatsAppIcon';
import Link from '../components/Link';
import StockCard from '../components/StockCard';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import Estimate from '../components/Estimate';
import Visit from '../components/Visit';
import { eyebrow, h2, outlineShape } from '../components/ui';
import { useLang } from '../i18n';

const TRUST = [
  ['92.5 Sterling Silver', '92.5 स्टर्लिंग चाँदी'],
  ['999 Fine Silver', '999 शुद्ध चाँदी'],
  ['Weighed in front of you', 'आपके सामने तौल'],
  ['Priced at the day’s silver rate', 'आज के भाव पर दाम'],
  ['Repairs and polishing', 'मरम्मत और पॉलिश'],
  ['Family jewellers in Beawar', 'ब्यावर के पारिवारिक ज्वैलर्स'],
];

/* a mix from the shop's own photographed pieces */
const PICKS = [
  'peacock-design-ladies-kada',
  'rose-gold-butterfly-stud-earrings',
  'mens-lion-medallion-bracelet',
  'knot-design-ladies-ring',
  'emerald-stone-ladies-kada',
  'leaf-chain-pendant',
  'mens-rose-gold-floral-accent-kada',
  'silver-pooja-deepak-diya',
].map((id) => products.find((p) => p.id === id)).filter(Boolean);

export default function Home({ stock }) {
  const fresh = (stock?.items ?? []).slice(0, 8);
  const { t } = useLang();
  const trust = TRUST.map(([en, hi]) => t(en, hi));
  return (
    <>
      <HeroReel />

      {/* trust strip, slowly moving */}
      <div className="overflow-hidden border-y border-line py-4" aria-label={trust.join(', ')}>
        <div className="marquee flex w-max" aria-hidden="true">
          {[0, 1].map((r) => (
            <div key={r} className="flex shrink-0 items-center">
              {trust.map((w) => (
                <span key={w} className="flex items-center whitespace-nowrap font-display text-[19px] font-medium lg:text-[22px]">
                  <span className="px-7 lg:px-10">{w}</span>
                  <span className="text-[12px] text-sapphire">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* shop by category: a wall of photos */}
      <section id="shop" className="scroll-mt-20 px-3 py-10 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-[1248px]">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 px-1 lg:mb-10">
            <div>
              <div className={eyebrow}>{t('Shop by category', 'कैटेगरी से चुनें')}</div>
              <h2 className={h2}>{t('What are you looking for?', 'आप क्या ढूँढ रहे हैं?')}</h2>
            </div>
            <Link to="/#collections" className="hidden border-b border-ink pb-0.5 text-[14px] font-bold sm:block">
              {t('All collections', 'सभी कलेक्शन')}
            </Link>
          </div>
          <div className="grid grid-flow-dense auto-rows-[calc((100vw-40px)/3)] grid-cols-3 gap-2 sm:auto-rows-[200px] sm:grid-cols-2 sm:gap-4 lg:auto-rows-[230px] lg:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.label}
                to={c.to}
                className={`glint zoom group relative block overflow-hidden rounded-2xl bg-night lg:rounded-[22px] ${c.big ? 'col-span-2 sm:row-span-2' : ''} ${c.wide ? 'sm:col-span-2' : ''} ${c.phoneWide ? 'col-span-2' : ''}`}
              >
                <img src={c.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute inset-0 bg-[linear-gradient(to_top,rgba(12,12,34,0.75),rgba(12,12,34,0)_55%)]" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-2.5 text-white sm:p-3.5 lg:p-5">
                  <span className={`font-display font-semibold leading-none ${c.big ? 'text-[26px] sm:text-[32px] lg:text-[44px]' : 'text-[17px] sm:text-[22px] lg:text-[28px]'}`}>{t(c.label, c.hi)}</span>
                  <span className="hidden size-9 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-transform duration-300 group-hover:translate-x-1 sm:flex">
                    <ArrowRight size={16} />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* collections: tall photo cards; a swipeable row on phone */}
      <section id="collections" className="scroll-mt-20 overflow-hidden bg-paper py-12 lg:py-24">
        <div className="mx-auto max-w-[1248px] px-4 sm:px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 lg:mb-11">
            <div>
              <div className={eyebrow}>{t('Collections', 'कलेक्शन')}</div>
              <h2 className={h2}>{t('Everything silver, under one roof', 'चाँदी का सब कुछ, एक ही छत के नीचे')}</h2>
            </div>
            <span className="text-[13px] font-semibold text-muted lg:hidden" aria-hidden="true">
              {t('Swipe', 'आगे देखें')} →
            </span>
          </div>
          <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:gap-5 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
            {collections.map((c, n) => (
              <Link
                key={c.id}
                to={`/collections/${c.id}`}
                className="glint zoom group relative block aspect-[3/4] w-[78%] shrink-0 snap-start overflow-hidden rounded-[22px] bg-night text-white sm:w-[44%] lg:w-auto lg:rounded-[26px]"
              >
                {c.image ? (
                  <img src={c.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: c.pos ?? 'center' }} />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <img src="/brand/sgj-mark.png" alt="" className="w-24 opacity-80" />
                  </span>
                )}
                <span className="absolute inset-0 bg-[linear-gradient(to_top,rgba(12,12,34,0.94)_0%,rgba(12,12,34,0.55)_32%,rgba(12,12,34,0)_58%)]" />
                <span className="absolute left-4 top-4 rounded-full bg-[rgba(12,12,34,0.45)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] backdrop-blur-md lg:left-5 lg:top-5">
                  {String(n + 1).padStart(2, '0')} · {t(c.kind, c.hiKind).split(' · ')[0]}
                </span>
                <span className="absolute inset-x-0 bottom-0 block p-5 lg:p-7">
                  <span className="block font-display text-[30px] font-semibold leading-[1.05] lg:text-[36px]">{t(c.title, c.hi)}</span>
                  <span className="mt-2 block text-[14px] leading-snug text-white/75">{t(c.line, c.hiLine)}</span>
                  <span className="mt-3 block text-[12.5px] font-semibold text-sky">{t(c.sample, c.hiSample)}</span>
                  <span className="mt-4 inline-flex items-center gap-2 border-b border-white/60 pb-0.5 text-[14px] font-bold">
                    {t('Explore', 'देखें')} <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* showroom pieces */}
      <section id="pieces" className="px-4 py-12 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-[1248px]">
          <div className="mb-8 lg:mb-11">
            <div className={eyebrow}>{t('From our showroom', 'हमारे शोरूम से')}</div>
            <h2 className={h2}>{t('Pieces we love', 'हमारी पसंद')}</h2>
          </div>
          <div className="flex flex-wrap gap-6">
            {signature.map((p) => (
              <article key={p.id} className="relative min-w-0 flex-[1_1_420px] rounded-[20px] bg-paper p-2.5 sm:rounded-3xl sm:p-3.5">
                <img src={p.image} alt={p.name} loading="lazy" className="block aspect-[4/3] w-full rounded-2xl object-cover sm:aspect-[5/4]" />
                <div className="flex flex-wrap items-end justify-between gap-3 px-2 pb-2 pt-4 sm:gap-4 sm:px-3.5 sm:pt-5">
                  <div>
                    <div className="text-[13px] text-sapphire">{p.kind}</div>
                    <h3 className="my-1 font-display text-[24px] font-semibold leading-[1.15] sm:text-[30px]">
                      <Link to={`/piece/${p.id}`} className="after:absolute after:inset-0 after:content-[''] sm:after:hidden">
                        {p.name}
                      </Link>
                    </h3>
                    <div className="text-[14px] text-body">{t('Net weight', 'शुद्ध वज़न')} {p.weight} · {t('day’s silver rate', 'आज का भाव')}</div>
                  </div>
                  <Link to={`/piece/${p.id}`} className={`${outlineShape} hidden sm:inline-flex`}>
                    {t('View piece', 'देखें')}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <h3 className="m-0 font-display text-[30px] font-semibold">{t('More from our showroom', 'शोरूम से और')}</h3>
              <Link to="/collections/jewellery" className="border-b border-ink pb-0.5 text-[14px] font-bold">
                {t('See all jewellery', 'सारे गहने देखें')}
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {PICKS.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          </div>

          {fresh.length > 0 && (
            <div className="mt-14">
              <h3 className="mb-6 flex items-center gap-2.5 font-display text-[30px] font-semibold">
                <span className="size-2.5 rounded-full bg-[#1f9d5c]" aria-hidden="true" /> {t('In the showroom now', 'अभी शोरूम में')}
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
                {fresh.map((it) => (
                  <StockCard key={it.tag} it={it} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* shop on a video call */}
      <section className="px-3 pb-12 sm:px-6 lg:pb-24">
        <div className="relative mx-auto flex max-w-[1248px] flex-col overflow-hidden rounded-[22px] bg-navy text-white lg:min-h-[380px] lg:flex-row lg:rounded-[28px]">
          <div className="relative h-[220px] lg:order-2 lg:h-auto lg:flex-1">
            <img src="/assets/images/infinity_bracelet_model.jpg" alt="Silver bracelet worn on the wrist" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-0 bg-[linear-gradient(to_top,#12122f,rgba(18,18,47,0)_60%)] lg:bg-[linear-gradient(to_right,#12122f,rgba(18,18,47,0)_45%)]" />
          </div>
          <div className="relative flex flex-col justify-center p-6 pt-0 sm:p-10 sm:pt-2 lg:max-w-[560px] lg:p-14">
            <div className="mb-3 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.24em] text-sky">
              <Video size={16} /> {t('Can’t come to Beawar?', 'ब्यावर नहीं आ सकते?')}
            </div>
            <h2 className="m-0 font-display text-[34px] font-semibold leading-[1.08] lg:text-[48px]">{t('Shop with us on a video call', 'वीडियो कॉल पर ख़रीदारी करें')}</h2>
            <p className="mb-6 mt-3 text-[15px] text-mist lg:text-[17px]">
              {t('Tell us what you’re looking for. We’ll show you the pieces live from the showroom, weigh them on camera and send the bill on WhatsApp.', 'बताइए आपको क्या चाहिए। हम शोरूम से लाइव गहने दिखाएँगे, कैमरे पर तौलेंगे और बिल व्हाट्सऐप पर भेजेंगे।')}
            </p>
            <a
              href={whatsapp('Namaste, I would like to see some silver pieces on a video call.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-white px-7 text-[15px] font-bold text-navy transition-colors hover:bg-[#e9ecf7]"
            >
              <WhatsAppIcon className="size-[18px]" /> {t('Book a video call', 'वीडियो कॉल बुक करें')}
            </a>
          </div>
        </div>
      </section>

      {/* how we price */}
      <section id="pricing" className="bg-navy px-5 py-9 text-[#e6e8f0] lg:bg-ivory lg:px-6 lg:py-24 lg:text-ink">
        <div className="mx-auto flex max-w-[1248px] flex-wrap items-center gap-16">
          <div className="min-w-0 flex-[1_1_420px]">
            <div className={`${eyebrow} hidden lg:block`}>{t('How we price', 'हमारा भाव')}</div>
            <h2 className="m-0 font-display text-[34px] font-semibold leading-[1.1] lg:text-[52px]">
              <span className="lg:hidden">{t('Openly priced', 'खुला दाम')}</span>
              <span className="hidden lg:inline">{t('Honest silver, openly priced', 'सच्ची चाँदी, खुला दाम')}</span>
            </h2>
            <p className="hidden text-[17px] text-body lg:block">{t('Every piece sold by weight uses one simple sum, the same one printed on your bill.', 'वज़न से बिकने वाले हर गहने का दाम एक ही आसान हिसाब से — वही जो आपके बिल पर छपता है।')}</p>
            <p className="my-5 rounded-2xl border border-white/15 px-4 py-4 text-center font-display text-[24px] leading-[1.35] sm:border-0 sm:p-0 sm:text-left lg:my-4 lg:text-[30px]">
              <span className="block sm:inline">({t('Silver rate', 'चाँदी का भाव')} + {t('Making', 'बनवाई')})</span> <span className="block sm:inline">× {t('Net weight', 'शुद्ध वज़न')}</span>{' '}
              <span className="block font-semibold sm:inline sm:font-normal">= {t('Your price', 'आपका दाम')}</span>
            </p>
            <p className="m-0 text-[14px] text-mist lg:text-body">
              <span className="lg:hidden">{t('The same sum is printed on your bill.', 'बिल पर यही हिसाब छपता है।')}</span>
              <span className="hidden lg:inline">{t('Gifting and gold foil pieces carry one fixed price on the tag.', 'गिफ़्टिंग और गोल्ड फ़ॉइल पर टैग पर एक तय दाम होता है।')}</span>
            </p>
          </div>
          <div className="hidden min-w-0 flex-[1_1_420px] lg:flex">
            <Estimate />
          </div>
        </div>
      </section>

      {/* promise */}
      <section className="hidden bg-navy px-6 py-24 text-[#e6e8f0] lg:block">
        <div className="mx-auto max-w-[1248px]">
          <h2 className={h2}>{t('What you can count on', 'आप किस पर भरोसा कर सकते हैं')}</h2>
          <div className="mt-10 flex flex-wrap gap-8">
            {promises.map((p) => (
              <div key={p.title} className="flex-[1_1_240px] border-t border-[#3a3a63] pt-[22px]">
                <h3 className="mb-2 mt-0 font-display text-[27px] font-semibold">{t(p.title, p.hiTitle)}</h3>
                <p className="m-0 text-[14px] text-mist">{t(p.text, p.hiText)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Visit />
    </>
  );
}
