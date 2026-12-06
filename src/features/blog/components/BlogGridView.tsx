"use client";

import Image from "next/image";
import { User, MessageSquare } from "lucide-react";
import { getLocalizedBlogPosts } from "../data/blog.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function BlogGridView() {
  const { language, t } = usePreferences();
  const posts = getLocalizedBlogPosts(language);

  return (
    <section className="bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-64 w-full bg-surface">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-4 start-4 rounded-xl bg-gold px-4 py-2 text-center text-forest-deep">
                  <strong className="block text-lg font-extrabold leading-none">
                    {post.day}
                  </strong>
                  <span className="text-[11px] font-bold uppercase">
                    {post.monthYear}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs font-semibold text-body">
                  <span className="flex items-center gap-1">
                    <User className="h-3.5 w-3.5 text-brand dark:text-gold" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="h-3.5 w-3.5 text-brand dark:text-gold" />
                    {post.commentsCount} {t.blogUI.commentsLabel}
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-extrabold leading-snug text-ink">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  {post.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
