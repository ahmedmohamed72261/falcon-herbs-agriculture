"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Leaf, Award } from "lucide-react";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function AboutSection() {
  const { t } = usePreferences();

  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-square overflow-hidden rounded-2xl shadow-xl">
                <Image
                  src="/images/ai/about-main.jpg"
                  alt="Falcon Herbs quality specialist inspecting organic herbs"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative mt-4 ms-auto aspect-square w-44 overflow-hidden rounded-2xl border-4 border-white shadow-2xl sm:absolute sm:-bottom-8 sm:-end-6 sm:mt-0 sm:w-52">
                <Image
                  src="/images/ai/about-inset.jpg"
                  alt="Golden chamomile blossoms drying naturally on cedar racks"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:ps-6">
            <div className="grid grid-cols-1 items-center gap-8 xl:grid-cols-12">
              <div className="xl:col-span-7">
                <h2 className="text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
                  {t.home1.aboutHeadingLine1} <br /> {t.home1.aboutHeadingLine2}
                </h2>
                <p className="mt-5 text-[15px] leading-relaxed text-body">
                  {t.home1.aboutBody}
                </p>
                <ul className="mt-6 space-y-3">
                  {t.home1.aboutPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm font-semibold text-ink"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand dark:text-gold" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6 xl:col-span-5">
                <div className="pearl-glass rounded-[1.75rem] p-6 transition hover:-translate-y-1 hover:border-gold/50">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/15 text-brand dark:bg-gold/15 dark:text-gold">
                    <Leaf className="h-6 w-6" />
                  </div>
                  <h5 className="mt-4 text-lg font-bold text-ink">
                    <Link href="/services" className="hover:text-brand dark:hover:text-gold">
                      {t.home1.card1Title}
                    </Link>
                  </h5>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {t.home1.card1Desc}
                  </p>
                </div>

                <div className="pearl-glass rounded-[1.75rem] p-6 transition hover:-translate-y-1 hover:border-gold/50">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/25 text-forest dark:text-gold">
                    <Award className="h-6 w-6" />
                  </div>
                  <h5 className="mt-4 text-lg font-bold text-ink">
                    <Link href="/certificates" className="hover:text-brand dark:hover:text-gold">
                      {t.home1.card2Title}
                    </Link>
                  </h5>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {t.home1.card2Desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
