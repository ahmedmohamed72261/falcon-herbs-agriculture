import { HeroSlider } from "./HeroSlider";
import { AboutSection } from "./AboutSection";
import { ServicesCarousel } from "./ServicesCarousel";
import { FeaturedBotanicalsStrip } from "./FeaturedBotanicalsStrip";
import { WhyChooseSection } from "./WhyChooseSection";
import { CertificationsAndTestimonialsSection } from "./CertificationsAndTestimonialsSection";
import { GalleryCarousel } from "./GalleryCarousel";
import { AchievementsBanner } from "./AchievementsBanner";
import { ContactSection } from "./ContactSection";
import { BlogPreviewSection } from "./BlogPreviewSection";

export function HomeView() {
  return (
    <>
      <HeroSlider />
      <AboutSection />
      <ServicesCarousel />
      <FeaturedBotanicalsStrip />
      <WhyChooseSection />
      <CertificationsAndTestimonialsSection />
      <GalleryCarousel />
      <AchievementsBanner />
      <ContactSection />
      <BlogPreviewSection />
    </>
  );
}
