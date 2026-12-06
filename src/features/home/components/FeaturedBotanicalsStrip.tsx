"use client";

import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "@/features/catalog/data/catalog.data";
import { localizeProduct } from "@/features/catalog/data/catalog.i18n";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

const SPOTLIGHT_SLUGS = [
  "chamomile",
  "hibiscus",
  "basil",
  "peppermint",
  "anise",
  "nigella_sativa",
];

export function FeaturedBotanicalsStrip() {
  const { language, t } = usePreferences();
  const featured = SPOTLIGHT_SLUGS.map((slug) =>
    PRODUCTS.find((p) => p.slug === slug)
  )
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => localizeProduct(p, language));

  return (
    <section className="bg-forest-deep pb-20 pt-8 text-center text-white lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="bg-gradient-to-r from-white via-gold to-emerald-300 bg-clip-text text-3xl font-extrabold leading-tight text-transparent sm:text-5xl">
            {t.home1.darkStripTitle}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {featured.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-gold/60 hover:bg-white/10"
            >
              <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-xl bg-white/10">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-110"
                />
              </div>
              <h5 className="mt-4 text-sm font-bold text-white transition group-hover:text-gold">
                {product.name}
              </h5>
              <span className="mt-1 block text-[11px] text-white/60">
                {product.scientificName}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
