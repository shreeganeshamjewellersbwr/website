import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { heroSlides, heroVideo, whatsapp } from "../data/site";
import Link from "./Link";

const STEP = 6000;
const btn =
  "min-h-12 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-bold transition-colors";

/*
 * The home page's opening film: the shop's photos one after another with a slow
 * camera move and a cross-fade. Each slide moves on when its progress bar fills
 * (hover pauses it; with reduced motion nothing moves). A real video
 * (heroVideo in site.js) replaces it.
 */
export default function HeroReel() {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [paused, setPaused] = useState(false);
  const n = heroSlides.length;

  const go = (to) => {
    setPrev(i);
    setI((to + n) % n);
  };

  const slide = heroSlides[i];

  return (
    <section className="px-3 pb-8 pt-3 sm:px-5 lg:px-6 lg:pb-16 lg:pt-5">
      <div
        className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[22px] bg-night lg:h-[min(720px,calc(100svh-120px))] lg:rounded-[28px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative aspect-square overflow-hidden sm:aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto">
          {heroVideo ? (
            <video
              src={heroVideo}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            heroSlides.map((s, k) => {
              const on = k === i;
              const moving = on || k === prev;
              return (
                <img
                  key={s.src}
                  src={s.src}
                  alt={on ? s.alt : ""}
                  aria-hidden={!on}
                  fetchPriority={k === 0 ? "high" : undefined}
                  loading={k === 0 ? undefined : "lazy"}
                  className="kb absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ease-out"
                  style={{
                    objectPosition: s.pos,
                    opacity: on ? 1 : 0,
                    zIndex: on ? 2 : k === prev ? 1 : 0,
                    animation: moving
                      ? `${k % 2 ? "kb-out" : "kb-in"} ${STEP + 1600}ms linear both`
                      : "none",
                  }}
                />
              );
            })
          )}

          {/* shade so the words read on any photo */}
          <div className="pointer-events-none absolute inset-0 z-[3] bg-[linear-gradient(to_top,#0c0c22_0%,rgba(12,12,34,0.35)_30%,rgba(12,12,34,0)_50%)] lg:bg-[linear-gradient(100deg,rgba(12,12,34,0.9)_0%,rgba(12,12,34,0.6)_40%,rgba(12,12,34,0)_70%)]" />

          {/* now showing + progress */}
          {!heroVideo && (
            <div className="absolute inset-x-5 bottom-5 z-[5] flex items-center gap-4 sm:inset-x-9 lg:bottom-8 lg:left-auto lg:right-10 lg:w-[380px] lg:flex-col lg:items-end">
              <Link
                key={i}
                to={slide.to}
                className="rise hidden items-center gap-2 rounded-full bg-white/15 py-2 pl-4 pr-3 text-[13px] font-semibold text-white backdrop-blur-md hover:bg-white/25 lg:inline-flex"
              >
                <span className="text-white/65">Now showing</span> {slide.label}
                <ArrowRight size={15} />
              </Link>
              <div className="flex w-full gap-2">
                {heroSlides.map((s, k) => (
                  <button
                    key={s.src}
                    type="button"
                    onClick={() => go(k)}
                    aria-label={`Show ${s.label}`}
                    aria-current={k === i}
                    className="group h-6 flex-1 cursor-pointer border-0 bg-transparent p-0"
                  >
                    <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/30">
                      <span
                        key={k === i ? `on-${i}` : "off"}
                        className="kb absolute inset-0 origin-left rounded-full bg-white"
                        style={{
                          transform: k < i ? "scaleX(1)" : "scaleX(0)",
                          animation:
                            k === i ? `fill ${STEP}ms linear both` : "none",
                          animationPlayState: paused ? "paused" : "running",
                        }}
                        onAnimationEnd={
                          k === i && !heroVideo ? () => go(i + 1) : undefined
                        }
                      />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative z-[4] px-5 pb-7 pt-1 text-white sm:px-9 sm:pb-10 lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:max-w-[720px] lg:flex-col lg:justify-center lg:p-16">
          <div
            className="rise text-[11px] font-bold uppercase tracking-[0.24em] text-sky sm:text-[12px]"
            style={{ animationDelay: "150ms" }}
          >
            Shree Ganesham Jewellers · Beawar
          </div>
          <h1 className="m-0 mt-2 font-display text-[40px] font-medium leading-[1.04] sm:text-[64px] lg:text-[88px]">
            <span className="rise block" style={{ animationDelay: "300ms" }}>
              Pure silver,
            </span>
            <em
              className="rise block text-[#dfe4f7]"
              style={{ animationDelay: "480ms" }}
            >
              crafted with devotion.
            </em>
          </h1>
          <p
            className="rise mb-6 mt-4 max-w-[460px] text-[15px] text-white/80 lg:mb-9 lg:text-[18px]"
            style={{ animationDelay: "650ms" }}
          >
            Jewellery, zewar, 999 murti, pooja bartan and coins — weighed in
            front of you at the day’s silver rate.
          </p>
          <div
            className="rise flex flex-wrap gap-3"
            style={{ animationDelay: "800ms" }}
          >
            <Link
              to="/#shop"
              className={`${btn} inline-flex bg-white text-navy hover:bg-[#e9ecf7]`}
            >
              Shop by category
            </Link>
            <a
              href={whatsapp()}
              target="_blank"
              rel="noreferrer"
              className={`${btn} hidden border border-white/60 text-white hover:bg-white/10 sm:inline-flex`}
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
