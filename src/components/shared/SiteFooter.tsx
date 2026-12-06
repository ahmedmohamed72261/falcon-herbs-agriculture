"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Home, Mail, Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";
import { BLOG_POSTS } from "@/features/blog/data/blog.data";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function SiteFooter() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { t } = usePreferences();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail("");
    }
  };

  return (
    <footer className="relative overflow-hidden bg-forest-deep text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: About & Newsletter */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="relative h-14 w-24 overflow-hidden rounded-lg bg-white p-1">
                <Image
                  src="/images/falcon-herbs-logo.jpg"
                  alt="Falcon Herbs Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">
                  {t.brandName}
                </h3>
                <p className="font-script text-sm text-gold">
                  {t.brandTagline}
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/75">
              {t.footer.aboutText}
            </p>
            <form onSubmit={handleSubscribe} className="mt-6 flex">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder={t.footer.emailPlaceholder}
                className="w-full rounded-s-lg border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-gold focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-e-lg bg-gold px-5 py-3 text-sm font-bold text-forest-deep transition hover:bg-gold-dark"
              >
                {t.footer.go}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-gold">
                <CheckCircle2 className="h-4 w-4" />
                {t.footer.subscribed}
              </p>
            )}
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <h4 className="text-lg font-bold text-white">{t.footer.explore}</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li>
                <Link href="/about" className="transition hover:text-gold">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/team" className="transition hover:text-gold">
                  {t.nav.team}
                </Link>
              </li>
              <li>
                <Link href="/products" className="transition hover:text-gold">
                  {t.nav.products}
                </Link>
              </li>
              <li>
                <Link href="/catalog" className="transition hover:text-gold">
                  {t.nav.catalog}
                </Link>
              </li>
              <li>
                <Link href="/export" className="transition hover:text-gold">
                  {t.nav.export}
                </Link>
              </li>
              <li>
                <Link href="/certificates" className="transition hover:text-gold">
                  {t.nav.certificates}
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-gold">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-gold">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Recent Posts */}
          <div className="lg:col-span-3">
            <h4 className="text-lg font-bold text-white">
              {t.footer.recentInsights}
            </h4>
            <ul className="mt-5 space-y-4">
              {BLOG_POSTS.slice(0, 2).map((post) => (
                <li key={post.slug} className="flex items-center gap-3">
                  <Link
                    href="/blog"
                    className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-white/10"
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </Link>
                  <div>
                    <span className="block text-xs font-semibold text-gold">
                      {post.day} {post.monthYear}
                    </span>
                    <Link
                      href="/blog"
                      className="mt-1 line-clamp-2 text-sm font-semibold text-white/90 transition hover:text-gold"
                    >
                      {post.title}
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-lg font-bold text-white">
              {t.footer.contactInfo}
            </h4>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gold">
                  <Home className="h-4 w-4" />
                </span>
                <div>
                  <strong className="block text-white">{t.footer.facility}</strong>
                  {COMPANY_INFO.address}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gold">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <strong className="block text-white">{t.footer.email}</strong>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="transition hover:text-gold"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gold">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <strong className="block text-white">{t.footer.phone}</strong>
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                    className="transition hover:text-gold"
                    dir="ltr"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {t.brandName} ({COMPANY_INFO.website}).{" "}
            {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/certificates" className="hover:text-gold">
              {t.footer.qualityPolicy}
            </Link>
            <Link href="/catalog" className="hover:text-gold">
              {t.footer.exportCatalog}
            </Link>
            <Link href="/contact" className="hover:text-gold">
              {t.footer.support}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
