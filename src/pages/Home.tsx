import { Hero } from "@/components/home/Hero";
import { AboutSection } from "@/components/home/AboutSection";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyHorizon } from "@/components/home/WhyHorizon";
import { TeamSection } from "@/components/home/TeamSection";
import { CtaBanner } from "@/components/home/CtaBanner";

export function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <FeaturedSection />
      <ServicesSection />
      <WhyHorizon />
      <TeamSection />
      <CtaBanner />
    </>
  );
}
