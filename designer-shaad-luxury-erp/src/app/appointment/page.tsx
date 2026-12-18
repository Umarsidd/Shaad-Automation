import { PublicNavbar } from "@/components/public/PublicNavbar";
import { AppointmentForm } from "@/components/public/AppointmentForm";
import { LuxuryFooter } from "@/components/public/LuxuryFooter";

export default function AppointmentPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F3EA]">
      <PublicNavbar />
      <main className="flex-1 pt-20">
        <AppointmentForm />
      </main>
      <LuxuryFooter />
    </div>
  );
}
