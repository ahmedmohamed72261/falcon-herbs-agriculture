"use client";

import Image from "next/image";
import Link from "next/link";
import { Shield, Package, Globe, Award, CheckCircle2, ArrowRight } from "lucide-react";
import { getLocalizedExportData } from "../data/export.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function ExportTraceabilityView() {
  const { language, t } = usePreferences();
  const { intro, steps, containers, gallery } = getLocalizedExportData(language);

  return (
    <>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white shadow-md">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand dark:text-gold">
                    {t.exportUI.section01}
                  </span>
                  <h2 className="text-2xl font-black text-ink sm:text-3xl">
                    {t.exportUI.anatomyTitle}
                  </h2>
                </div>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {intro.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-ink/10 bg-white/80 p-4 text-center shadow-xs backdrop-blur-sm"
                  >
                    <div className="text-2xl font-black text-brand sm:text-3xl dark:text-gold">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[11px] font-bold text-body">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-ink/10 bg-white/80 p-8 shadow-[0_18px_60px_rgba(16,33,22,0.08)] backdrop-blur-xl lg:col-span-7 lg:p-10">
              <h3 className="text-2xl font-black text-ink">{intro.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-body">
                {intro.lead}
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {t.exportUI.traceBullets.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-sm font-bold text-ink"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand dark:text-gold" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-forest py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold">
              <Package className="h-3.5 w-3.5" />
              {t.exportUI.chainBadge}
            </span>
            <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
              {t.exportUI.chainTitle}
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {steps.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-gold/50"
              >
                <span className="inline-block rounded-full bg-gold px-3 py-1 text-xs font-black text-forest-deep">
                  {t.exportUI.stepPrefix} {stage.step}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-white">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#6f5121] dark:text-gold">
              <Globe className="h-3.5 w-3.5" />
              {t.exportUI.logisticsBadge}
            </span>
            <h2 className="mt-4 text-3xl font-black text-ink sm:text-4xl">
              {t.exportUI.logisticsTitle}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {containers.map((spec) => (
              <div
                key={spec.type}
                className="rounded-3xl border border-ink/10 bg-white/80 p-8 shadow-sm backdrop-blur-xl"
              >
                <h3 className="text-xl font-black text-brand dark:text-gold">
                  {spec.type}
                </h3>
                <div className="mt-5 space-y-3 border-t border-ink/10 pt-5 text-sm">
                  <div>
                    <span className="block text-xs font-bold uppercase text-body">
                      {t.exportUI.herbsLoadLabel}
                    </span>
                    <strong className="text-ink">{spec.capacityHerbs}</strong>
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase text-body">
                      {t.exportUI.seedsLoadLabel}
                    </span>
                    <strong className="text-ink">{spec.capacitySeeds}</strong>
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase text-body">
                      {t.exportUI.packagingOptionsLabel}
                    </span>
                    <strong className="text-ink">{spec.packaging}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {gallery.map((item) => (
              <div
                key={item.label}
                className="group relative aspect-square overflow-hidden rounded-2xl bg-surface shadow-sm"
              >
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-transparent to-transparent" />
                <span className="absolute bottom-3 start-3 end-3 text-xs font-extrabold text-white">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-black text-forest-deep shadow-md transition hover:bg-gold-dark"
            >
              <Award className="h-4 w-4" />
              {t.exportUI.requestProformaBtn}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
