import { PublicNavbar } from "@/components/public/PublicNavbar";
import { CollectionShowcase } from "@/components/public/CollectionShowcase";
import { LuxuryFooter } from "@/components/public/LuxuryFooter";

export default function CollectionsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F3EA]">
      <PublicNavbar />
      <main className="flex-1 pt-20">
        <div className="bg-[#50101F] py-16 px-6 text-center text-[#F8F3EA]">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C29A58]">
            Couture Lookbook
          </p>
          <h1 className="font-luxury mt-2 text-5xl font-semibold">
            Bridal &amp; Groom Collections
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#E5D9C5]/85">
            Every silhouette is customizable in color, embroidery density, and
            fabric weight during your private showroom fitting.
          </p>
        </div>
        <CollectionShowcase />
      </main>
      <LuxuryFooter />
    </div>
  );
}
