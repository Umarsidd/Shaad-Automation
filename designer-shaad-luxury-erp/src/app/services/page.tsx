import { PublicNavbar } from "@/components/public/PublicNavbar";
import { ServicesSection } from "@/components/public/ServicesSection";
import { ShowroomExperience } from "@/components/public/ShowroomExperience";
import { LuxuryFooter } from "@/components/public/LuxuryFooter";

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F3EA]">
      <PublicNavbar />
      <main className="flex-1 pt-20">
        <div className="bg-[#291820] py-16 px-6 text-center text-[#F8F3EA]">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C29A58]">
            Atelier Craftsmanship
          </p>
          <h1 className="font-luxury mt-2 text-5xl font-semibold">
            Custom Made &amp; Master Stitching
          </h1>
        </div>
        <ServicesSection />
        <ShowroomExperience />
      </main>
      <LuxuryFooter />
    </div>
  );
}
