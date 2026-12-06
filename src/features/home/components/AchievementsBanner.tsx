"use client";

import { getLocalizedAchievements } from "../data/home.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function AchievementsBanner() {
  const { language, t } = usePreferences();
  const achievements = getLocalizedAchievements(language);

  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-forest p-10 text-white shadow-xl lg:p-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-script text-xl text-gold">
                {t.home1.achievementsSub}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                {t.home1.achievementsTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8 lg:text-end">
              {achievements.map((stat) => (
                <div
                  key={stat.label}
                  className="border-t border-white/15 pt-6 sm:border-t-0 sm:border-s sm:ps-6 sm:pt-0"
                >
                  <div className="text-4xl font-extrabold text-gold sm:text-5xl">
                    {stat.value}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-white/80">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
