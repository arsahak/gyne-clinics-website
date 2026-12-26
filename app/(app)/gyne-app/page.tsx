import ConsultationSection from "@/component/gyne-app/ConsultationSection";
import DownloadSection from "@/component/gyne-app/DownloadSection";
import FaqSection from "@/component/gyne-app/FaqSection";
import FeaturesSection from "@/component/gyne-app/FeaturesSection";
import ForDoctorsSection from "@/component/gyne-app/ForDoctorsSection";
import HeroSection from "@/component/gyne-app/HeroSection";
import HowItWorksSection from "@/component/gyne-app/HowItWorksSection";
import PrivacySection from "@/component/gyne-app/PrivacySection";
import ProductShowcase from "@/component/gyne-app/ProductShowcase";
import StatsStrip from "@/component/gyne-app/StatsStrip";
import { PageCTA } from "@/component/shared";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gyne App | Everyday women's health, connected",
  description:
    "Meet the Gyne App: track periods, view cycle insights, find verified specialists, and consult by chat or video across iOS, Android and the web.",
};

export default function GyneAppPage() {
  return (
    <main className="overflow-hidden">
      <HeroSection />
      <StatsStrip />
      <FeaturesSection />
      <ProductShowcase />
      <HowItWorksSection />
      <ConsultationSection />
      <ForDoctorsSection />
      <PrivacySection />
      <DownloadSection />
      <FaqSection />
      <PageCTA
        title="Your next chapter starts with knowing yourself."
        description="Take Gyne with you on iPhone, Android or the web—and keep the full story of your health close."
        primaryButtonText="Book a consultation"
        primaryButtonHref="/book-appointment"
        secondaryButtonText="Open the web app"
        secondaryButtonHref="/sign-in"
      />
    </main>
  );
}
