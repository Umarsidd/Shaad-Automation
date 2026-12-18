import { PublicNavbar } from "@/components/public/PublicNavbar";
import { CinematicHero } from "@/components/public/CinematicHero";
import { CollectionShowcase } from "@/components/public/CollectionShowcase";
import { ServicesSection } from "@/components/public/ServicesSection";
import { ShowroomExperience } from "@/components/public/ShowroomExperience";
import { AppointmentForm } from "@/components/public/AppointmentForm";
import { TestimonialsSection } from "@/components/public/TestimonialsSection";
import { LuxuryFooter } from "@/components/public/LuxuryFooter";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="flex-1">
        <CinematicHero />
        <CollectionShowcase />
        <ServicesSection />
        <ShowroomExperience />
        <TestimonialsSection />
        <AppointmentForm />
      </main>
      <LuxuryFooter />
    </div>
  );
}
