import React from 'react';
import { collections, promises, signature, whatsapp } from '../data/site';
import Link from '../components/Link';
import Photo from '../components/Photo';
import StockCard from '../components/StockCard';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import Estimate from '../components/Estimate';
import Visit from '../components/Visit';
import { eyebrow, h2, outlineShape, solidShape } from '../components/ui';

const ARCH = 'rounded-[999px_999px_14px_14px]';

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
      {/* hero */}
      <section className="px-5 pb-9 pt-6 lg:px-6 lg:pb-[72px] lg:pt-16">
        <div className="mx-auto flex max-w-[1248px] flex-wrap items-center gap-6 lg:gap-16">
          <div className="flex w-full items-end gap-4 lg:order-2 lg:w-auto lg:flex-[1_1_440px]">
            <div className="hidden flex-[2] lg:block">
              <img src="/assets/images/card_silver_jewellery.jpg" alt="Silver necklace set" className={`block aspect-[3/4] w-full object-cover ${ARCH}`} />
            </div>
            <div className="flex-[3]">
              <img
                src="/assets/images/bridal_model.jpg"
                alt="Bride wearing silver jewellery"
                fetchPriority="high"
                className="block aspect-[6/5] w-full rounded-[20px] object-cover object-[center_22%] sm:aspect-[4/3] lg:aspect-[3/4.4] lg:rounded-[999px_999px_14px_14px] lg:object-[70%_center]"
              />
            </div>
          </div>
          <div className="min-w-0 lg:order-1 lg:flex-[1_1_520px]">
            <div className={`${eyebrow} hidden lg:block`}>92.5 sterling · 999 fine silver</div>
            <h1 className="m-0 font-display text-[40px] font-medium leading-[1.06] sm:text-[56px] lg:text-[80px] lg:leading-[1.04]">
              Pure silver,
              <br />
              <em>crafted with devotion.</em>
            </h1>
            <p className="mb-6 mt-2 text-[15px] text-body lg:mb-9 lg:mt-7 lg:max-w-[500px] lg:text-[18px]">
              <span className="lg:hidden">Weighed in front of you, priced at the day’s silver rate.</span>
              <span className="hidden lg:inline">
                Jewellery, traditional zewar, 999 silver murti, pooja bartan and silver coins — weighed in front of you and priced at the day’s silver rate.
              </span>
            </p>
            <div className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <Link to="/collections/jewellery" className={`${solidShape} hidden sm:inline-flex`}>
                Explore collections
              </Link>
              <Link to="/#pieces" className={`${solidShape} flex sm:hidden`}>
                See showroom pieces
              </Link>
              <a href={whatsapp()} target="_blank" rel="noreferrer" className={`${outlineShape} hidden sm:inline-flex`}>
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* trust strip */}
      <div className="hidden border-y border-line px-6 py-[18px] sm:block">
        <div className="mx-auto flex max-w-[1248px] flex-wrap justify-between gap-4 text-[14px] font-semibold">
          <span>92.5 Sterling Silver</span>
          <span>999 Fine Silver</span>
          <span>Weighed in front of you</span>
          <span>Repairs and polishing</span>
        </div>
      </div>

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
