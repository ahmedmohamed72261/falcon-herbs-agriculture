"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  Menu,
  X,
  Globe,
  Sun,
  Moon,
  ShieldCheck,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import {
  LanguageDropdown,
  MobileLanguagePills,
} from "@/components/shared/LanguageSwitcher";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, theme, toggleTheme, t } = usePreferences();

  const navItems = [
    { label: t.nav.home, href: "/" },
    {
      label: t.nav.company,
      href: "/about",
      children: [
        { label: t.nav.about, href: "/about" },
        { label: t.nav.team, href: "/team" },
        { label: t.nav.export, href: "/export" },
        { label: t.nav.certificates, href: "/certificates" },
        { label: t.nav.contact, href: "/contact" },
      ],
    },
    {
      label: t.nav.products,
      href: "/products",
      children: [
        { label: t.nav.allProducts, href: "/products" },
        { label: t.nav.catalog, href: "/catalog" },
        { label: t.nav.herbs, href: "/products?category=herbs" },
        { label: t.nav.spices, href: "/products?category=spices" },
        { label: t.nav.seeds, href: "/products?category=seeds" },
        { label: t.nav.driedFlowers, href: "/products?category=dried-flowers" },
        { label: t.nav.botanicals, href: "/products?category=botanicals" },
      ],
    },
    { label: t.nav.exportShort, href: "/export" },
    { label: t.nav.services, href: "/services" },
    { label: t.nav.certificatesShort, href: "/certificates" },
    { label: t.nav.blog, href: "/blog" },
  ];

  return (
    <>
      {/* Sleek Compact Top Strip */}
      <div className="hidden bg-forest text-white/90 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs font-medium sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-5">
            <p className="font-semibold text-gold">{t.announcement}</p>
            <span className="hidden items-center gap-1.5 text-white/85 xl:flex">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" />
              {COMPANY_INFO.address}
            </span>
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-1.5 whitespace-nowrap text-white/90 transition hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-gold" />
              <span dir="ltr">{COMPANY_INFO.phone}</span>
            </a>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={`https://${COMPANY_INFO.website}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 whitespace-nowrap text-white/85 transition hover:text-gold"
            >
              <Globe className="h-3.5 w-3.5" />
              {COMPANY_INFO.website}
            </a>
            <Link
              href="/certificates"
              aria-label={t.nav.certificates}
              className="border-s border-white/20 ps-4 transition hover:text-gold"
            >
              <ShieldCheck className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Frosted Glass Capsule Navbar */}
      <header className="pointer-events-none sticky top-0 z-50 mx-auto max-w-7xl px-3 pt-2.5 sm:px-6 lg:px-8">
        <nav className="pointer-events-auto relative rounded-full border border-white/75 bg-white/75 px-4 py-2.5 shadow-[0_14px_45px_rgba(16,33,22,0.09)] backdrop-blur-2xl transition-colors dark:border-white/15 dark:bg-[#0d1f14]/80 dark:shadow-[0_18px_50px_rgba(0,0,0,0.45)] sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="flex shrink-0 items-center gap-2.5">
              <div className="relative h-9 w-12 shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-gold/45 sm:h-10 sm:w-14">
                <Image
                  src="/images/falcon-herbs-logo.jpg"
                  alt="Falcon Herbs Logo"
                  fill
                  className="object-contain p-0.5"
                  priority
                />
              </div>
              <div className="hidden sm:block">
                <span className="block whitespace-nowrap text-sm font-extrabold tracking-tight text-ink xl:text-base dark:text-white">
                  {t.brandName}
                </span>
                <span className="hidden whitespace-nowrap font-script text-[11px] text-brand xl:block dark:text-gold">
                  {t.brandTagline}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden min-w-0 items-center gap-4 lg:flex xl:gap-6">
              {navItems.map((item) => (
                <li key={item.href + item.label} className="group relative shrink-0">
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm font-bold text-ink transition hover:bg-brand/10 hover:text-brand dark:text-white/90 dark:hover:bg-white/10 dark:hover:text-gold"
                  >
                    <span>{item.label}</span>
                    {item.children && (
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-body transition-transform group-hover:rotate-180" />
                    )}
                  </Link>
                  {item.children && (
                    <div
                      className={`invisible absolute top-full z-50 mt-2 w-60 translate-y-2 rounded-2xl border border-black/5 bg-white/95 p-2 opacity-0 shadow-2xl backdrop-blur-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 dark:border-white/15 dark:bg-[#0d1f14]/95 ${language === "ar" ? "right-0" : "left-0"
                        }`}
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-xl px-3.5 py-2 text-sm font-semibold text-ink/85 transition hover:bg-surface hover:text-brand dark:text-white/85 dark:hover:bg-white/10 dark:hover:text-gold"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* Desktop Controls */}
            <div className="hidden shrink-0 items-center gap-2 lg:flex">
              <LanguageDropdown />
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle light or dark mode"
                title={theme === "light" ? t.controls.darkMode : t.controls.lightMode}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-white/75 text-ink transition hover:border-gold hover:bg-gold hover:text-forest-deep dark:border-white/15 dark:bg-white/10 dark:text-gold"
              >
                {theme === "light" ? (
                  <Moon className="h-4 w-4" />
                ) : (
                  <Sun className="h-4 w-4 text-gold" />
                )}
              </button>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                title={COMPANY_INFO.email}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-white transition hover:bg-brand-dark dark:bg-gold dark:text-forest-deep"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            {/* Mobile & Tablet Controls */}
            <div className="flex shrink-0 items-center gap-2 lg:hidden">
              <LanguageDropdown />
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white/60 text-ink dark:border-white/20 dark:bg-white/10 dark:text-white"
              >
                {theme === "light" ? (
                  <Moon className="h-4 w-4" />
                ) : (
                  <Sun className="h-4 w-4 text-gold" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white/60 text-ink dark:border-white/20 dark:bg-white/10 dark:text-white"
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Floating Mobile Drawer */}
          {mobileOpen && (
            <div className="absolute inset-x-0 top-full z-50 mt-2 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-3xl border border-black/10 bg-white/95 p-5 shadow-2xl backdrop-blur-2xl lg:hidden dark:border-white/15 dark:bg-[#0d1f14]/95">
              <div className="space-y-1">
                {navItems.map((item) => (
                  <div key={item.href + item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-base font-bold text-ink hover:bg-surface hover:text-brand dark:text-white dark:hover:bg-white/10 dark:hover:text-gold"
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <div className="ms-4 space-y-1 border-s-2 border-brand/25 ps-3 dark:border-gold/30">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1.5 text-sm font-medium text-body hover:text-brand dark:text-white/80 dark:hover:text-gold"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <MobileLanguagePills />
              <div className="mt-4 border-t border-black/10 pt-4 text-sm dark:border-white/15">
                <p className="font-semibold text-brand dark:text-gold">
                  {COMPANY_INFO.email}
                </p>
                <p className="text-xs text-body dark:text-white/70" dir="ltr">
                  {COMPANY_INFO.phone}
                </p>
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
