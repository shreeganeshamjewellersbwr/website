import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { heroSlides, heroVideo, store, whatsapp } from "../data/site";
import WhatsAppIcon from "./WhatsAppIcon";
import Link from "./Link";
import { useLang } from "../i18n";

const STEP = 6000;
const btn =
  "min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-[14px] min-[380px]:px-5 min-[380px]:text-[15px] sm:px-7 lg:min-h-14 lg:px-9 lg:text-[16px] font-bold transition-colors";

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
  const { t } = useLang();

  return (
    <section className="pb-0">
      <div
        className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-night sm:h-[min(100svh,900px)] lg:h-[clamp(680px,100svh,980px)]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="absolute inset-0 overflow-hidden">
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

          {/* shade at the top so the clear header reads on any photo */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-36 bg-[linear-gradient(to_bottom,rgba(12,12,34,0.7),rgba(12,12,34,0))] lg:h-44" />

          {/* shade so the words read on any photo */}
          <div className="pointer-events-none absolute inset-0 z-[3] bg-[linear-gradient(to_top,rgba(12,12,34,0.96)_0%,rgba(12,12,34,0.82)_30%,rgba(12,12,34,0.35)_52%,rgba(12,12,34,0)_68%)] lg:bg-[linear-gradient(100deg,rgba(12,12,34,0.92)_0%,rgba(12,12,34,0.65)_38%,rgba(12,12,34,0)_66%)]" />

          {/* now showing + progress */}
          {!heroVideo && (
            <div className="absolute inset-x-5 bottom-5 z-[5] flex items-center gap-4 sm:inset-x-9 lg:bottom-10 lg:left-auto lg:right-[max(2.5rem,calc((100vw-1248px)/2))] lg:w-[420px] lg:flex-col lg:items-end">
              <Link
                key={i}
                to={slide.to}
                className="rise hidden items-center gap-2 rounded-full bg-white/15 py-2 pl-4 pr-3 text-[13px] font-semibold text-white backdrop-blur-md hover:bg-white/25 lg:inline-flex"
              >
                <span className="text-white/65">{t("Now showing", "अभी देखें")}</span>{" "}
                {t(slide.label, slide.hi)}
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

        <div className="absolute inset-x-0 bottom-0 z-[4] px-5 pb-14 text-white sm:px-9 sm:pb-16 lg:inset-y-0 lg:left-0 lg:right-auto lg:flex lg:max-w-[calc(820px+max(2.5rem,(100vw-1248px)/2))] lg:flex-col lg:justify-center lg:pb-16 lg:pt-28 lg:pr-10 lg:pl-[max(2.5rem,calc((100vw-1248px)/2))]">
          <div
            className="rise text-[11px] font-bold uppercase tracking-[0.28em] text-sky sm:text-[13px]"
            style={{ animationDelay: "150ms" }}
          >
            {t("Shree Ganesham Jewellers · Beawar", "श्री गणेशम ज्वैलर्स · ब्यावर")}
          </div>
          <h1 className="m-0 mt-3 font-display text-[clamp(36px,11.6vw,46px)] font-semibold leading-[0.98] tracking-[-0.01em] sm:text-[76px] lg:text-[112px]">
            <span className="rise block" style={{ animationDelay: "300ms" }}>
              {t("Pure silver,", "शुद्ध चाँदी,")}
            </span>
            <em
              className="rise block text-[#dfe4f7]"
              style={{ animationDelay: "480ms" }}
            >
              {t("crafted with devotion.", "श्रद्धा से गढ़ी हुई।")}
            </em>
          </h1>
          <p
            className="rise mb-6 mt-4 max-w-[500px] text-[14.5px] sm:mb-7 sm:mt-5 sm:text-[15px] text-white/80 lg:mb-10 lg:text-[19px]"
            style={{ animationDelay: "650ms" }}
          >
            {t(
              "Jewellery, zewar, 999 murti, pooja bartan and coins — weighed in front of you at the day’s silver rate.",
              "गहने, ज़ेवर, 999 मूर्ति, पूजा के बर्तन और सिक्के — आपके सामने तौलकर, आज के चाँदी के भाव पर।",
            )}
          </p>
          <div
            className="rise flex flex-wrap gap-2.5 sm:gap-3"
            style={{ animationDelay: "800ms" }}
          >
            <Link
              to="/#shop"
              className={`${btn} inline-flex flex-1 bg-white text-navy hover:bg-[#e9ecf7] sm:flex-none`}
            >
              {t("Shop by category", "कैटेगरी देखें")}
            </Link>
            <a
              href={whatsapp()}
              target="_blank"
              rel="noreferrer"
              className={`${btn} inline-flex flex-1 border border-white/60 text-white backdrop-blur-sm hover:bg-white/10 sm:flex-none`}
            >
              <WhatsAppIcon className="size-[18px]" />
              <span className="sm:hidden">{t("WhatsApp", "व्हाट्सऐप")}</span>
              <span className="hidden sm:inline">{t("Ask on WhatsApp", "व्हाट्सऐप पर पूछें")}</span>
            </a>
            <a
              href={store.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 basis-full items-center justify-center gap-1.5 text-[14px] font-semibold text-white/85 underline decoration-white/40 underline-offset-4 hover:text-white sm:hidden"
            >
              {t("Get directions to the shop", "दुकान का रास्ता देखें")} →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
