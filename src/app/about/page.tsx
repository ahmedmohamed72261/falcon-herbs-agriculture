import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { AboutSection } from "@/features/home/components/AboutSection";
import { AchievementsBanner } from "@/features/home/components/AchievementsBanner";
import { CertificationsAndTestimonialsSection } from "@/features/home/components/CertificationsAndTestimonialsSection";

export default function AboutPage() {
  return (
    <>
      <PageBreadcrumb pageKey="about" />
      <AboutSection />
      <AchievementsBanner />
      <CertificationsAndTestimonialsSection />
    </>
  );
}
