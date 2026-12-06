"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/features/catalog/data/catalog.data";
import { localizeCategory } from "@/features/catalog/data/catalog.i18n";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function ServicesCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { language, t } = usePreferences();

  const localizedCategories = CATEGORIES.map((c) => localizeCategory(c, language));

  const scrollBy = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const distance = direction === "left" ? -340 : 340;
    scrollRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden py-20 lg:py-24">
      <div className="pointer-events-none absolute -top-24 end-1/4 h-72 w-72 rounded-full bg-gold/15 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-script text-xl font-medium text-brand dark:text-gold">
              {t.home1.whatWeDo}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
              {t.home1.whatWeDoTitle}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-[15px] leading-relaxed text-body">
              {t.home1.whatWeDoDesc}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-dark dark:bg-gold dark:text-forest-deep"
              >
                {t.home1.exploreCategories}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollBy("left")}
                  aria-label="Previous categories"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-ink transition hover:bg-brand hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollBy("right")}
                  aria-label="Next categories"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-ink transition hover:bg-brand hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {localizedCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className="pearl-glass group min-w-[270px] flex-1 snap-start overflow-hidden rounded-[2rem] transition hover:-translate-y-1.5 hover:border-gold/60 sm:min-w-[290px]"
            >
              <div className="relative h-56 w-full overflow-hidden bg-surface">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute end-3 top-3 rounded-full bg-forest/90 px-3 py-1 text-xs font-bold text-gold">
                  {category.productCount} {t.home1.productsCountSuffix}
                </span>
              </div>
              <div className="p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-brand dark:text-gold">
                  {category.tagline}
                </span>
                <h5 className="mt-1 text-xl font-extrabold text-ink transition group-hover:text-brand dark:group-hover:text-gold">
                  {category.name}
                </h5>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-body">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
