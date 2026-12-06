"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FileText, Calendar, ArrowRight, CheckCircle2 } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/catalog.data";
import { localizeCategory, localizeProduct } from "../data/catalog.i18n";
import { getLocalizedCatalogEditions } from "../data/catalog-editions.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function ExportCatalogView() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const { language, t } = usePreferences();

  const editions = getLocalizedCatalogEditions(language, "p1");
  const categories = CATEGORIES.map((c) => localizeCategory(c, language));
  const tableProducts = (
    activeCategory === "all"
      ? PRODUCTS.slice(0, 18)
      : PRODUCTS.filter((p) => p.category === activeCategory)
  ).map((p) => localizeProduct(p, language));

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {editions.map((edition) => (
            <div
              key={edition.id}
              className="group overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white/80 shadow-[0_18px_60px_rgba(16,33,22,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_80px_rgba(16,33,22,0.16)]"
            >
              <div className="relative h-64 overflow-hidden bg-surface">
                <Image
                  src={edition.coverImage}
                  alt={edition.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent" />
                <span className="absolute start-6 top-5 inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1 text-xs font-black text-forest-deep">
                  <FileText className="h-3.5 w-3.5" />
                  {edition.version}
                </span>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-black text-ink">
                  {edition.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  {edition.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {edition.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand dark:bg-gold/15 dark:text-gold"
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href={
                      edition.categoryFilter === "all"
                        ? "/products"
                        : `/products?category=${edition.categoryFilter}`
                    }
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-black text-white shadow-md transition hover:bg-forest dark:bg-gold dark:text-forest-deep"
                  >
                    {t.catalogUI.browseProductsBtn}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-xl border border-ink/15 bg-white px-5 py-3.5 text-sm font-bold text-ink transition hover:border-brand hover:text-brand"
                  >
                    {t.catalogUI.requestPdfBtn}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-[2rem] border border-ink/10 bg-white/85 p-6 shadow-[0_18px_60px_rgba(16,33,22,0.08)] backdrop-blur-xl sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-ink/10 pb-6 md:flex-row md:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-brand dark:text-gold">
                <Calendar className="h-3.5 w-3.5" />
                {t.catalogUI.matrixEyebrow}
              </span>
              <h2 className="mt-1 text-2xl font-black text-ink sm:text-3xl">
                {t.catalogUI.matrixTitle}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${activeCategory === "all"
                    ? "bg-forest text-gold"
                    : "bg-surface text-ink hover:bg-brand/10"
                  }`}
              >
                {t.catalogUI.featuredTab}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${activeCategory === cat.slug
                      ? "bg-forest text-gold"
                      : "bg-surface text-ink hover:bg-brand/10"
                    }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[680px] text-start text-sm">
              <thead>
                <tr className="border-b border-ink/10 text-xs font-extrabold uppercase tracking-wider text-body">
                  <th className="py-3 pe-4">{t.catalogUI.colProduct}</th>
                  <th className="py-3 pe-4">{t.catalogUI.colOrigin}</th>
                  <th className="py-3 pe-4">{t.catalogUI.colSeason}</th>
                  <th className="py-3 pe-4">{t.catalogUI.colForms}</th>
                  <th className="py-3">{t.catalogUI.colPackaging}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/5">
                {tableProducts.map((product) => (
                  <tr key={product.slug} className="transition hover:bg-surface/60">
                    <td className="py-3.5 pe-4">
                      <Link
                        href={`/products/${product.slug}`}
                        className="font-extrabold text-ink hover:text-brand dark:hover:text-gold"
                      >
                        {product.name}
                      </Link>
                      <span className="block text-xs italic text-body">
                        {product.scientificName}
                      </span>
                    </td>
                    <td className="py-3.5 pe-4 text-body">{product.origin}</td>
                    <td className="py-3.5 pe-4 font-semibold text-brand dark:text-gold">
                      {product.harvestSeason}
                    </td>
                    <td className="py-3.5 pe-4 text-xs text-ink">
                      {product.forms.join(", ")}
                    </td>
                    <td className="py-3.5 text-xs text-body">
                      {product.packaging}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
