"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Quote, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { getLocalizedCertificates } from "@/features/certificates/data/certificates.data";
import { getLocalizedTestimonials } from "../data/home.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function CertificationsAndTestimonialsSection() {
  const [index, setIndex] = useState(0);
  const { language, t } = usePreferences();
  const testimonials = getLocalizedTestimonials(language);
  const certificates = getLocalizedCertificates(language);
  const current = testimonials[index] ?? testimonials[0];

  return (
    <section className="bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-black/5 bg-white p-8 text-center shadow-sm">
              <p className="font-script text-xl text-brand dark:text-gold">
                {t.home1.certEyebrow}
              </p>
              <h3 className="mt-1 text-2xl font-extrabold text-ink">
                {t.home1.certHeading}
              </h3>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2">
                {certificates.slice(0, 4).map((cert) => (
                  <Link
                    key={cert.id}
                    href="/certificates"
                    className="group flex flex-col items-center rounded-2xl border border-black/5 bg-surface/60 p-3 transition hover:border-brand/40 hover:bg-white hover:shadow-md"
                  >
                    <div className="relative h-24 w-24 rounded-xl bg-white p-1">
                      <Image
                        src={cert.badgeSvg}
                        alt={cert.name}
                        fill
                        className="object-contain transition group-hover:scale-105"
                      />
                    </div>
                    <span className="mt-2 text-xs font-bold text-ink">
                      {cert.shortName}
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                href="/certificates"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline dark:text-gold"
              >
                {t.home1.viewAllCerts}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-3xl bg-white p-8 shadow-sm sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand dark:bg-gold/15 dark:text-gold">
                <Quote className="h-6 w-6" />
              </div>
              <p className="mt-6 text-lg font-medium leading-relaxed text-ink sm:text-xl">
                “{current.quote}”
              </p>
              <div className="mt-8 flex items-center justify-between border-t border-black/5 pt-6">
                <div>
                  <h4 className="text-lg font-extrabold text-ink">
                    {current.author}
                  </h4>
                  <span className="text-sm font-medium text-brand dark:text-gold">
                    {current.role}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setIndex(
                        (prev) =>
                          (prev - 1 + testimonials.length) % testimonials.length
                      )
                    }
                    aria-label="Previous testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink transition hover:bg-brand hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setIndex((prev) => (prev + 1) % testimonials.length)
                    }
                    aria-label="Next testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink transition hover:bg-brand hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-black/5 bg-white p-6">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {certificates.map((cert) => (
              <Link
                key={cert.id}
                href="/certificates"
                title={`${cert.name} — ${cert.scope}`}
                className="flex flex-col items-center gap-1.5 opacity-90 transition hover:scale-105 hover:opacity-100"
              >
                <div className="relative h-16 w-16 rounded-xl bg-white p-1">
                  <Image
                    src={cert.badgeSvg}
                    alt={cert.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="text-[11px] font-bold text-ink">
                  {cert.shortName}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
