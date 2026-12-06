"use client";

import Link from "next/link";
import {
  Sprout,
  Sparkles,
  ShieldCheck,
  PackageCheck,
  FlaskConical,
  Ship,
} from "lucide-react";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

const ICONS = [
  Sprout,
  Sparkles,
  ShieldCheck,
  FlaskConical,
  PackageCheck,
  Ship,
];

export function ServicesGridView() {
  const { t } = usePreferences();

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {t.servicesUI.items.map((service, idx) => {
            const Icon = ICONS[idx] ?? Sprout;
            return (
              <div
                key={service.title}
                className="rounded-2xl border border-black/5 bg-white/80 p-8 shadow-xs backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white shadow-sm dark:bg-gold dark:text-forest-deep">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-xl font-extrabold text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/products"
            className="inline-flex rounded-full bg-forest px-8 py-3.5 text-sm font-bold text-white transition hover:bg-brand dark:bg-gold dark:text-forest-deep"
          >
            {t.servicesUI.ctaButton}
          </Link>
        </div>
      </div>
    </section>
  );
}
