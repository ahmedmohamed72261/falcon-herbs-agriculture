"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, Calendar, Package, Layers } from "lucide-react";
import type { Product } from "../types/catalog.types";
import { getCategoryLabel, localizeProduct } from "../data/catalog.i18n";
import { ContactForm } from "@/features/contact/components/ContactForm";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function ProductDetailView({ product }: { product: Product }) {
  const { language, t } = usePreferences();
  const localized = localizeProduct(product, language);
  const categoryLabel = getCategoryLabel(product.category, language);

  return (
    <section className="bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href={`/products?category=${product.category}`}
          className="inline-flex items-center gap-2 text-sm font-bold text-brand hover:underline dark:text-gold"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
          {t.catalogUI.backToCatalog} ({categoryLabel})
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 rounded-3xl bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-surface">
              <Image
                src={localized.image}
                alt={localized.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-brand/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-brand dark:bg-gold/15 dark:text-gold">
              {categoryLabel}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
              {localized.name}
            </h1>
            <p className="mt-1 text-base italic text-brand dark:text-gold">
              {localized.scientificName}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-body">
              {localized.shortDescription}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-surface p-4">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase text-body">
                  <MapPin className="h-3.5 w-3.5 text-brand dark:text-gold" />
                  {t.catalogUI.originLabel}
                </span>
                <p className="mt-1 text-sm font-bold text-ink">
                  {localized.origin}
                </p>
              </div>
              <div className="rounded-xl bg-surface p-4">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase text-body">
                  <Calendar className="h-3.5 w-3.5 text-brand dark:text-gold" />
                  {t.catalogUI.harvestLabel}
                </span>
                <p className="mt-1 text-sm font-bold text-ink">
                  {localized.harvestSeason}
                </p>
              </div>
              <div className="rounded-xl bg-surface p-4">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase text-body">
                  <Package className="h-3.5 w-3.5 text-brand dark:text-gold" />
                  {t.catalogUI.packagingLabel}
                </span>
                <p className="mt-1 text-sm font-bold text-ink">
                  {localized.packaging}
                </p>
              </div>
              <div className="rounded-xl bg-surface p-4">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase text-body">
                  <Layers className="h-3.5 w-3.5 text-brand dark:text-gold" />
                  {t.catalogUI.formsLabel}
                </span>
                <p className="mt-1 text-sm font-bold text-ink">
                  {localized.forms.join(" · ")}
                </p>
              </div>
            </div>

            <div className="mt-10 border-t border-black/10 pt-8">
              <h2 className="text-xl font-extrabold text-ink">
                {t.catalogUI.requestSpecHeading}
              </h2>
              <ContactForm key={language} defaultProduct={localized.name} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
