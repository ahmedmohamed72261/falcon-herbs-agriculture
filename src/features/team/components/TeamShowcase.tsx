"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, ArrowRight } from "lucide-react";
import { getLocalizedTeamMembers } from "../data/team.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function TeamShowcase() {
  const { language } = usePreferences();
  const members = getLocalizedTeamMembers(language);

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <div
              key={member.id}
              className="group rounded-[1.75rem] border border-ink/10 bg-white/75 p-8 text-center shadow-[0_18px_60px_rgba(16,33,22,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_80px_rgba(16,33,22,0.16)]"
            >
              <div className="relative mx-auto mb-6 h-36 w-36 overflow-hidden rounded-full bg-surface ring-4 ring-gold/25 transition group-hover:ring-gold/60">
                <Image
                  src={member.specialtyImage}
                  alt={member.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <h3 className="text-2xl font-black text-ink">{member.name}</h3>

              <span className="mt-3 inline-flex items-center rounded-full bg-brand/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-brand dark:bg-gold/15 dark:text-gold">
                {member.position}
              </span>

              <p className="mt-4 min-h-[60px] text-sm leading-relaxed text-body">
                {member.bio}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-5 text-xs font-semibold text-body">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-brand dark:text-gold" />
                  {member.region}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${member.email}`}
                    aria-label={`Email ${member.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-ink/5 text-ink transition hover:bg-gold hover:text-forest-deep"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                  <Link
                    href="/contact"
                    aria-label="Request consultation"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/10 text-brand transition hover:bg-brand hover:text-white dark:bg-gold/15 dark:text-gold"
                  >
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
