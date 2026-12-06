"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HERO_SLIDES } from "../data/home.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import type { Language } from "@/lib/i18n";

const HERO_UI_COPY: Record<
  Language,
  {
    origin: string;
    purityLabel: string;
    prevSlide: string;
    nextSlide: string;
    specimenAlts: string[];
    shortTags: string[];
  }
> = {
  en: {
    origin: "Nile Delta & Fayoum · Egypt",
    purityLabel: "99.5% Sortex Pure · Lab COA",
    prevSlide: "Previous slide",
    nextSlide: "Next slide",
    specimenAlts: [
      "Egyptian Organic Herbs & Chamomile",
      "Aromatic Spices & Optical-Sorted Seeds",
      "Sun-Dried Flowers & Legumes",
    ],
    shortTags: ["Herbs", "Spices", "Flowers"],
  },
  ar: {
    origin: "دلتا النيل والفيوم · مصر",
    purityLabel: "نقاء Sortex 99.5% · شهادة COA",
    prevSlide: "الشريحة السابقة",
    nextSlide: "الشريحة التالية",
    specimenAlts: [
      "أعشاب مصرية عضوية وبابونج",
      "توابل عطرية وبذور مفروزة",
      "أزهار مجففة وبقوليات نقية",
    ],
    shortTags: ["أعشاب", "توابل", "أزهار"],
  },
  de: {
    origin: "Nildelta & Fayoum · Ägypten",
    purityLabel: "99,5 % Sortex-Reinheit · COA",
    prevSlide: "Vorherige Folie",
    nextSlide: "Nächste Folie",
    specimenAlts: [
      "Ägyptische Bio-Kräuter & Kamille",
      "Aromatische Gewürze & Saaten",
      "Sonnengetrocknete Blüten & Saaten",
    ],
    shortTags: ["Kräuter", "Gewürze", "Blüten"],
  },
  fr: {
    origin: "Delta du Nil & Fayoum · Égypte",
    purityLabel: "Pureté 99,5 % Sortex · COA",
    prevSlide: "Diapositive précédente",
    nextSlide: "Diapositive suivante",
    specimenAlts: [
      "Herbes Bio d'Égypte & Camomille",
      "Épices Aromatiques & Graines",
      "Fleurs Séchées & Légumineuses",
    ],
    shortTags: ["Herbes", "Épices", "Fleurs"],
  },
  es: {
    origin: "Delta del Nilo y Fayum · Egipto",
    purityLabel: "Pureza 99,5 % Sortex · COA",
    prevSlide: "Diapositiva anterior",
    nextSlide: "Siguiente diapositiva",
    specimenAlts: [
      "Hierbas Orgánicas y Manzanilla",
      "Especias Aromáticas y Semillas",
      "Flores Secadas y Legumbres",
    ],
    shortTags: ["Hierbas", "Especias", "Flores"],
  },
};

const INSET_SPECIMENS = [
  "/images/ai/about-inset.jpg",
  "/images/categories/spices.png",
  "/images/categories/Dried_Flowers.png",
];

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const { t, language } = usePreferences();

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const ui = HERO_UI_COPY[language] ?? HERO_UI_COPY.en;
  const currentSlideMeta = HERO_SLIDES[active];
  const currentCopy = t.home1.slides[active] ?? t.home1.slides[0];

  return (
    <section className="relative -mt-[76px] overflow-hidden bg-[#0b2314] pt-[104px] text-white">
      {/* Blurred Luminous Botanical Aurora Mesh */}
      <div className="pointer-events-none absolute inset-0">
        {HERO_SLIDES.map((slide, index) => (
          <Image
            key={slide.id}
            src={index === 0 ? "/images/ai/about-main.jpg" : slide.image}
            alt={ui.specimenAlts[index] ?? currentCopy.titleBold}
            fill
            sizes="100vw"
            className={`scale-105 object-cover object-center blur-[2px] transition-opacity duration-1000 ${index === active ? "opacity-30" : "opacity-0"
              }`}
            priority={index === 0}
          />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(11,35,20,0.92)_0%,rgba(20,56,34,0.72)_55%,rgba(11,35,20,0.9)_100%)]" />
      <div className="pointer-events-none absolute -right-24 top-12 h-96 w-96 rounded-full bg-gold/30 blur-[125px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-brand/40 blur-[120px]" />

      {/* Open Breathable Hero Layout */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typography & Frosted Thumbnail Pills (7 Columns) */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-4 py-1.5 font-script text-xl text-[#f4d799] backdrop-blur-xl sm:text-2xl">
              <Sparkles className="h-4 w-4 text-gold" />
              {currentCopy.subtitle}
            </span>

            <h1 className="mt-5 text-4xl font-light leading-[1.06] tracking-tight text-white sm:text-5xl xl:text-[4rem]">
              <strong className="block font-black text-white">
                {currentCopy.titleBold}
              </strong>
              <span className="mt-1 block bg-gradient-to-r from-[#f4d799] via-gold to-[#ffd269] bg-clip-text font-extrabold text-transparent">
                {currentCopy.titleLight}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {currentCopy.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={currentSlideMeta.ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-extrabold text-forest-deep shadow-[0_14px_34px_rgba(214,167,87,0.38)] transition hover:-translate-y-0.5 hover:bg-gold-dark"
              >
                {currentCopy.ctaLabel}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/20"
              >
                {t.home1.requestSamples}
              </Link>
            </div>

            {/* Glass Thumbnail Pills + Arrow Navigation */}
            <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
              <div className="flex flex-wrap items-center gap-2.5">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === active;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActive(idx)}
                      className={`flex items-center gap-2.5 rounded-full border px-3 py-1.5 backdrop-blur-xl transition ${isActive
                        ? "border-gold bg-white/18 shadow-lg"
                        : "border-white/15 bg-white/[0.06] hover:border-white/35 hover:bg-white/12"
                        }`}
                    >
                      <div className="relative h-7 w-7 overflow-hidden rounded-full border border-white/20 bg-white/10">
                        <Image
                          src={slide.image}
                          alt={ui.shortTags[idx] ?? slide.titleBold}
                          fill
                          sizes="28px"
                          className="object-cover"
                        />
                      </div>
                      <span className="pe-1 text-xs font-extrabold text-white">
                        0{idx + 1} · {ui.shortTags[idx]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActive(
                      (prev) =>
                        (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                    )
                  }
                  aria-label={ui.prevSlide}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-xl transition hover:border-gold hover:bg-gold hover:text-forest-deep"
                >
                  <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => setActive((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label={ui.nextSlide}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-xl transition hover:border-gold hover:bg-gold hover:text-forest-deep"
                >
                  <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Layered Prism Glass Showcase Stage (5 Columns) */}
          <div className="relative mx-auto w-full max-w-[390px] lg:col-span-5 lg:ms-auto">
            {/* Tilted Ambient Back Glass Pane */}
            <div className="pointer-events-none absolute -inset-2 -rotate-3 rounded-[2.5rem] border border-white/15 bg-white/[0.04] backdrop-blur-xl" />

            <div className="relative overflow-hidden rounded-[2.25rem] border border-white/30 bg-white/[0.1] p-2.5 shadow-2xl backdrop-blur-2xl">
              <div className="relative aspect-[4/4.3] overflow-hidden rounded-[1.75rem]">
                {HERO_SLIDES.map((slide, index) => (
                  <div
                    key={slide.id}
                    className={`absolute inset-0 transition-all duration-700 ${index === active
                      ? "scale-100 opacity-100"
                      : "pointer-events-none scale-105 opacity-0"
                      }`}
                  >
                    <Image
                      src={index === 0 ? "/images/ai/about-main.jpg" : slide.image}
                      alt={ui.specimenAlts[index] ?? currentCopy.titleBold}
                      fill
                      sizes="(max-width: 1024px) 100vw, 390px"
                      className="object-cover object-center"
                      priority={index === 0}
                    />
                  </div>
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07160c]/85 via-transparent to-transparent" />

                <div className="absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0b2314]/70 px-3 py-1.5 text-[11px] font-bold text-[#f3d394] backdrop-blur-xl">
                  <MapPin className="h-3.5 w-3.5 text-gold" />
                  {ui.origin}
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 ps-28">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xl">
                    <ShieldCheck className="h-3.5 w-3.5 text-gold" />
                    {ui.purityLabel}
                  </div>
                </div>
              </div>
            </div>

            {/* Overlapping Floating Frosted Herb Orb */}
            <div className="animate-float-gentle absolute -bottom-4 -start-4 h-28 w-28 overflow-hidden rounded-full border-2 border-white/60 bg-[#0b2314] shadow-2xl sm:-bottom-5 sm:-start-6 sm:h-32 sm:w-32">
              <Image
                src={INSET_SPECIMENS[active] ?? INSET_SPECIMENS[0]}
                alt={ui.specimenAlts[active] ?? currentCopy.titleBold}
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
