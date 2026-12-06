"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowRight, Package } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/catalog.data";
import {
  getCategoryLabel,
  localizeCategory,
  localizeProduct,
} from "../data/catalog.i18n";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

interface CatalogBrowserProps {
  initialCategory?: string;
}

export function CatalogBrowser({ initialCategory = "all" }: CatalogBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const { language, t } = usePreferences();

  const localizedCategories = useMemo(
    () => CATEGORIES.map((c) => localizeCategory(c, language)),
    [language]
  );

  const filteredProducts = useMemo(() => {
    return PRODUCTS.map((p) => localizeProduct(p, language)).filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.scientificName.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query, language]);

  return (
    <section className="bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {localizedCategories.map((category) => {
            const active = selectedCategory === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                onClick={() =>
                  setSelectedCategory(active ? "all" : category.slug)
                }
                className={`group overflow-hidden rounded-2xl border p-3 text-start transition ${
                  active
                    ? "border-brand bg-forest text-white shadow-lg"
                    : "border-black/5 bg-white text-ink hover:border-brand/40 hover:shadow-md"
                }`}
              >
                <div className="relative h-24 w-full overflow-hidden rounded-xl bg-surface">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition group-hover:scale-105"
                  />
                </div>
                <p className="mt-2.5 text-sm font-extrabold">{category.name}</p>
                <span className={`text-xs ${active ? "text-gold" : "text-body"}`}>
                  {category.productCount} {t.catalogUI.itemsSuffix}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 rounded-2xl bg-white p-4 shadow-xs md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                selectedCategory === "all"
                  ? "bg-brand text-white"
                  : "bg-surface text-ink hover:bg-brand/10"
              }`}
            >
              {t.catalogUI.allCountLabel} ({PRODUCTS.length})
            </button>
            {localizedCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  selectedCategory === cat.slug
                    ? "bg-brand text-white"
                    : "bg-surface text-ink hover:bg-brand/10"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.catalogUI.searchPlaceholder}
              className="w-full rounded-full border border-black/10 bg-surface/60 py-2.5 pe-4 ps-10 text-sm text-ink placeholder:text-body/70 focus:border-brand focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-2xl bg-white p-12 text-center">
            <p className="text-lg font-bold text-ink">{t.catalogUI.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setQuery("");
              }}
              className="mt-4 rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-white"
            >
              {t.catalogUI.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-surface">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute start-3 top-3 rounded-full bg-forest/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold">
                    {getCategoryLabel(product.category, language)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-extrabold text-ink transition group-hover:text-brand dark:group-hover:text-gold">
                    {product.name}
                  </h3>
                  <p className="text-xs italic text-brand dark:text-gold">
                    {product.scientificName}
                  </p>
                  <p className="mt-2.5 line-clamp-2 flex-1 text-sm leading-relaxed text-body">
                    {product.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-3 text-xs font-bold text-ink">
                    <span className="flex items-center gap-1">
                      <Package className="h-3.5 w-3.5 text-brand dark:text-gold" />
                      {product.forms[0]}
                    </span>
                    <span className="inline-flex items-center gap-1 text-brand dark:text-gold">
                      {t.catalogUI.specsLabel}
                      <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
