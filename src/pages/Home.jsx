import React from 'react';
import { ArrowRight, Video } from 'lucide-react';
import { categories, collections, promises, signature, whatsapp } from '../data/site';
import HeroReel from '../components/HeroReel';
import WhatsAppIcon from '../components/WhatsAppIcon';
import Link from '../components/Link';
import Photo from '../components/Photo';
import StockCard from '../components/StockCard';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import Estimate from '../components/Estimate';
import Visit from '../components/Visit';
import { eyebrow, h2, outlineShape } from '../components/ui';

const TRUST = ['92.5 Sterling Silver', '999 Fine Silver', 'Weighed in front of you', 'Priced at the day’s silver rate', 'Repairs and polishing', 'Family jewellers in Beawar'];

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
  return (
    <>
      <HeroReel />

      {/* trust strip, slowly moving */}
      <div className="overflow-hidden border-y border-line py-4" aria-label="92.5 Sterling Silver, 999 Fine Silver, weighed in front of you, priced at the day’s rate, repairs and polishing">
        <div className="marquee flex w-max" aria-hidden="true">
          {[0, 1].map((r) => (
            <div key={r} className="flex shrink-0 items-center">
              {TRUST.map((t) => (
                <span key={t} className="flex items-center whitespace-nowrap font-display text-[19px] font-medium lg:text-[22px]">
                  <span className="px-7 lg:px-10">{t}</span>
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
              <div className={eyebrow}>Shop by category</div>
              <h2 className={h2}>What are you looking for?</h2>
            </div>
            <Link to="/#collections" className="hidden border-b border-ink pb-0.5 text-[14px] font-bold sm:block">
              All collections
            </Link>
          </div>
          <div className="grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-2.5 sm:auto-rows-[200px] sm:gap-4 lg:auto-rows-[230px] lg:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.label}
                to={c.to}
                className={`glint zoom group relative block overflow-hidden rounded-2xl bg-night lg:rounded-[22px] ${c.big ? 'col-span-2 row-span-2' : c.wide ? 'col-span-2' : ''}`}
              >
                <img src={c.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute inset-0 bg-[linear-gradient(to_top,rgba(12,12,34,0.75),rgba(12,12,34,0)_55%)]" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 text-white lg:p-5">
                  <span className={`font-display font-semibold leading-none ${c.big ? 'text-[32px] lg:text-[44px]' : 'text-[22px] lg:text-[28px]'}`}>{c.label}</span>
                  <span className="hidden size-9 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-transform duration-300 group-hover:translate-x-1 sm:flex">
                    <ArrowRight size={16} />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* collections */}
      <section id="collections" className="bg-paper px-4 py-9 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-[1248px]">
          <div className="mb-5 lg:mb-11">
            <div className={`${eyebrow} hidden lg:block`}>Collections</div>
            <h2 className={h2}>
              <span className="lg:hidden">Collections</span>
              <span className="hidden lg:inline">Everything silver, under one roof</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-[18px] md:grid-cols-[repeat(auto-fill,minmax(300px,1fr))] md:gap-6 lg:grid-cols-[repeat(auto-fill,minmax(340px,1fr))]">
            {collections.map((c) => (
              <div key={c.id}>
                <Link to={`/collections/${c.id}`} className="group block">
                  <div className="overflow-hidden rounded-2xl md:rounded-[22px]">
                    <Photo src={c.image} alt={c.title} label={c.hi} className="aspect-square transition-transform duration-700 group-hover:scale-[1.03] md:aspect-[4/5]" />
                  </div>
                  <div className="pt-2 md:px-1 md:pt-4">
                    <div lang="hi" className="text-[12px] text-sapphire md:text-[14px]">
                      {c.hi}
                    </div>
                    <h3 className="m-0 font-display text-[20px] font-semibold leading-[1.15] md:mb-1.5 md:mt-0.5 md:text-[30px]">{c.title}</h3>
                    <p className="mb-2 mt-0 hidden text-[14px] text-body md:block">{c.line}</p>
                    <div className="hidden text-[13px] font-bold md:block">{c.sample}</div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* showroom pieces */}
      <section id="pieces" className="px-4 py-12 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-[1248px]">
          <div className="mb-8 lg:mb-11">
            <div className={eyebrow}>From our showroom</div>
            <h2 className={h2}>Pieces we love</h2>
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
                    <div className="text-[14px] text-body">Net weight {p.weight} · day’s silver rate</div>
                  </div>
                  <Link to={`/piece/${p.id}`} className={`${outlineShape} hidden sm:inline-flex`}>
                    View piece
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <h3 className="m-0 font-display text-[30px] font-semibold">More from our showroom</h3>
              <Link to="/collections/jewellery" className="border-b border-ink pb-0.5 text-[14px] font-bold">
                See all jewellery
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
                <span className="size-2.5 rounded-full bg-[#1f9d5c]" aria-hidden="true" /> In the showroom now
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
              <Video size={16} /> Can’t come to Beawar?
            </div>
            <h2 className="m-0 font-display text-[34px] font-semibold leading-[1.08] lg:text-[48px]">Shop with us on a video call</h2>
            <p className="mb-6 mt-3 text-[15px] text-mist lg:text-[17px]">
              Tell us what you’re looking for. We’ll show you the pieces live from the showroom, weigh them on camera and send the bill on WhatsApp.
            </p>
            <a
              href={whatsapp('Namaste, I would like to see some silver pieces on a video call.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-white px-7 text-[15px] font-bold text-navy transition-colors hover:bg-[#e9ecf7]"
            >
              <WhatsAppIcon className="size-[18px]" /> Book a video call
            </a>
          </div>
        </div>
      </section>

      {/* how we price */}
      <section id="pricing" className="bg-navy px-5 py-9 text-[#e6e8f0] lg:bg-ivory lg:px-6 lg:py-24 lg:text-ink">
        <div className="mx-auto flex max-w-[1248px] flex-wrap items-center gap-16">
          <div className="min-w-0 flex-[1_1_420px]">
            <div className={`${eyebrow} hidden lg:block`}>How we price</div>
            <h2 className="m-0 font-display text-[34px] font-semibold leading-[1.1] lg:text-[52px]">
              <span className="lg:hidden">Openly priced</span>
              <span className="hidden lg:inline">Honest silver, openly priced</span>
            </h2>
            <p className="hidden text-[17px] text-body lg:block">Every piece sold by weight uses one simple sum, the same one printed on your bill.</p>
            <p className="my-5 rounded-2xl border border-white/15 px-4 py-4 text-center font-display text-[24px] leading-[1.35] sm:border-0 sm:p-0 sm:text-left lg:my-4 lg:text-[30px]">
              <span className="block sm:inline">(Silver rate + Making)</span> <span className="block sm:inline">× Net weight</span>{' '}
              <span className="block font-semibold sm:inline sm:font-normal">= Your price</span>
            </p>
            <p className="m-0 text-[14px] text-mist lg:text-body">
              <span className="lg:hidden">The same sum is printed on your bill.</span>
              <span className="hidden lg:inline">Gifting and gold foil pieces carry one fixed price on the tag.</span>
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
          <h2 className={h2}>What you can count on</h2>
          <div className="mt-10 flex flex-wrap gap-8">
            {promises.map((p) => (
              <div key={p.title} className="flex-[1_1_240px] border-t border-[#3a3a63] pt-[22px]">
                <h3 className="mb-2 mt-0 font-display text-[27px] font-semibold">{p.title}</h3>
                <p className="m-0 text-[14px] text-mist">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Visit />
    </>
  );
}
