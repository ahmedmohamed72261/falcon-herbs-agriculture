import type { Metadata } from "next";
import { Inter, Outfit, Handlee, Cairo } from "next/font/google";
import "./globals.css";
import { AppPreferencesProvider } from "@/app/providers/AppPreferencesProvider";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { NavigationProgress } from "@/components/shared/NavigationProgress";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const handlee = Handlee({
  variable: "--font-handlee",
  subsets: ["latin"],
  weight: ["400"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Falcon Herbs | Nature's Goodness, Our Priority — Herbs, Spices & Seeds",
  description:
    "Falcon Herbs is a certified Egyptian exporter and processor of organic & conventional dried herbs, whole spices, botanical seeds, dried flowers, and legumes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${handlee.variable} ${cairo.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col text-ink">
        <AppPreferencesProvider defaultTheme="light" storagePrefix="falcon-herbs-p1">
          <NavigationProgress />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </AppPreferencesProvider>
      </body>
    </html>
  );
}
