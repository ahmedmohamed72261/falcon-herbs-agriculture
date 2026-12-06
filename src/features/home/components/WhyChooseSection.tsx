"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Sprout } from "lucide-react";
import { getLocalizedFaqs } from "../data/home.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function WhyChooseSection() {
  const { language, t } = usePreferences();
  const faqs = getLocalizedFaqs(language);
  const [openId, setOpenId] = useState<string>(faqs[0].id);

  return (
    <section className="overflow-hidden py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-xl">
              <Image
                src="/images/categories/Botanicals.png"
                alt="Botanical herbs and dried flowers showcase"
                fill
                className="object-cover"
              />
            </div>

            <div className="mt-4 flex items-center gap-4 rounded-2xl border border-gold/40 bg-forest-deep/85 p-6 text-white shadow-2xl backdrop-blur-2xl sm:absolute sm:-bottom-6 sm:end-6 sm:mt-0">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gold text-forest-deep">
                <Sprout className="h-7 w-7" />
              </div>
              <div>
                <div className="text-3xl font-extrabold leading-none text-gold">
                  25K<span className="text-xl">+</span>
                </div>
                <span className="mt-1 block text-xs font-semibold text-white/85">
                  {t.home1.tonsLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="font-script text-xl font-medium text-brand dark:text-gold">
              {t.home1.whySubTitle}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
              {t.home1.whyTitle}
            </h2>

            <div className="mt-8 space-y-4">
              {faqs.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className="pearl-glass overflow-hidden rounded-2xl transition hover:border-gold/50"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? "" : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-start text-base font-bold text-ink transition hover:text-brand dark:hover:text-gold"
                      aria-expanded={isOpen}
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-brand transition-transform duration-200 dark:text-gold ${isOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-black/5 px-6 pb-5 pt-3 text-sm leading-relaxed text-body">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
