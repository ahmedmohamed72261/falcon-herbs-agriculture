"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getLocalizedGalleryItems } from "../data/home.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function GalleryCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { language, t } = usePreferences();
  const galleryItems = getLocalizedGalleryItems(language);

  const slide = (dir: "left" | "right") => {
    trackRef.current?.scrollBy({
      left: dir === "left" ? -360 : 360,
      behavior: "smooth",
    });
  };

  return (
    <section className="pt-20 lg:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subTitle={t.home1.gallerySub}
          title={t.home1.galleryTitle}
        />

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => slide("left")}
            aria-label="Scroll gallery left"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-ink transition hover:bg-brand hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => slide("right")}
            aria-label="Scroll gallery right"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-ink transition hover:bg-brand hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div
          ref={trackRef}
          className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {galleryItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative aspect-square min-w-[280px] flex-1 snap-start overflow-hidden rounded-2xl bg-surface shadow-md sm:min-w-[320px]"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="inline-block rounded-full bg-gold px-3 py-1 text-xs font-bold text-forest-deep">
                  {item.category}
                </span>
                <h4 className="mt-2.5 text-xl font-extrabold text-white transition group-hover:text-gold">
                  {item.title}
                </h4>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
