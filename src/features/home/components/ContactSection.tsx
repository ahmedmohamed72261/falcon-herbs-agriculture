"use client";

import { Phone, MapPin, Mail } from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";
import { ContactForm } from "@/features/contact/components/ContactForm";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function ContactSection() {
  const { t } = usePreferences();

  return (
    <section id="contact" className="bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="rounded-3xl bg-white p-8 shadow-sm sm:p-10 lg:col-span-7">
            <p className="font-script text-xl font-medium text-brand dark:text-gold">
              {t.home1.contactSub}
            </p>
            <h2 className="mt-1 text-3xl font-extrabold text-ink sm:text-4xl">
              {t.home1.contactTitle}
            </h2>
            <ContactForm />
          </div>

          <div className="lg:col-span-5 lg:ps-6">
            <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">
              {t.home1.contactInfoHeading}{" "}
              <span className="relative inline-block text-brand dark:text-gold">
                {t.home1.contactInfoHighlight}
                <svg
                  className="absolute -bottom-2 start-0 h-3 w-full text-gold"
                  viewBox="0 0 500 150"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path
                    d="M14.4,111.6c0,0,202.9-33.7,471.2,0c0,0-194-8.9-397.3,24.7c0,0,141.9-5.9,309.2,0"
                    stroke="currentColor"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-body">
              {t.home1.contactInfoDesc}
            </p>

            <ul className="mt-8 space-y-6">
              <li className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold uppercase tracking-wide text-body">
                    {t.home1.hotline}
                  </h5>
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                    className="mt-0.5 block text-lg font-extrabold text-ink hover:text-brand dark:hover:text-gold"
                    dir="ltr"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest text-gold shadow-sm">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold uppercase tracking-wide text-body">
                    {t.home1.ourLocation}
                  </h5>
                  <p className="mt-0.5 text-sm font-semibold leading-relaxed text-ink">
                    {COMPANY_INFO.address}
                    <br />
                    {COMPANY_INFO.farmLocation}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold text-forest-deep shadow-sm">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold uppercase tracking-wide text-body">
                    {t.home1.officialEmail}
                  </h5>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="mt-0.5 block text-lg font-extrabold text-ink hover:text-brand dark:hover:text-gold"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
