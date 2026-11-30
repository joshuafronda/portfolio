import { BackgroundSection } from "@/components/site/background-section";
import { ClientsSection } from "@/components/site/clients-section";
import { LandingHero } from "@/components/site/landing-hero";
import { ServicesSection } from "@/components/site/services-section";
import { TestimonialsSection } from "@/components/site/testimonials-section";
import { Skiper31 } from "@/components/ui/skiper-ui/skiper31";

export default function Home() {
  return (
    <>
      <LandingHero />
      <ServicesSection />
      <TestimonialsSection />
      <BackgroundSection />
      <Skiper31 />
      <ClientsSection />
    </>
  );
}
