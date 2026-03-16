import { Navbar } from "@/components/block/navbar";
import { HeroSection } from "@/components/block/hero-section";
import { ClientsSection } from "@/components/block/clients-section";
import { AboutSection } from "@/components/block/about-section";
import { ExperienceSection } from "@/components/block/experience-section";
import { SkillsSection } from "@/components/block/skills-section";
import { DashboardsSection } from "@/components/block/dashboards-section";
import { TestimonialsSection } from "@/components/block/testimonials-section";
import { ContactSection } from "@/components/block/contact-section";

export function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <Navbar />
      <main>
        <HeroSection />
        <ClientsSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <DashboardsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
    </div>
  );
}
