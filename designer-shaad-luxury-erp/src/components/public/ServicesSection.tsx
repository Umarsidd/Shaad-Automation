import Link from "next/link";
import { Crown, Scissors, CheckCircle2 } from "lucide-react";

export function ServicesSection() {
  return (
    <section id="services" className="bg-[#F8F3EA] py-16 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C29A58]">
            Bespoke Atelier Services
          </p>
          <h2 className="font-luxury mt-2 text-4xl font-semibold text-[#291820] sm:text-5xl">
            Tailored to Your Exact Silhouette
          </h2>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Custom-Made Outfits */}
          <div className="rounded-3xl border border-[#C29A58]/40 bg-[#50101F] p-8 text-[#F8F3EA] shadow-xl sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C29A58]/50 bg-[#291820] text-[#C29A58]">
              <Crown className="h-6 w-6" />
            </div>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-[#C29A58]">
              Custom Made (Banwana)
            </p>
            <h3 className="font-luxury mt-2 text-3xl font-semibold">
              Bespoke Couture From Scratch
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#E5D9C5]/85">
              From hand-dyed silk selection and custom zardozi motif sketching
              to three precision fittings, every garment is crafted exclusively
              for your celebration.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#F8F3EA]/90">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#C29A58]" />
                Curated Banarasi silks, velvets &amp; imported brocades
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#C29A58]" />
                Photo, video &amp; voice-guided design consultations
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#C29A58]" />
                Live WhatsApp production stage notifications
              </li>
            </ul>
            <Link
              href="/appointment"
              className="mt-8 inline-flex rounded-full bg-[#C29A58] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#291820] hover:bg-[#d4ad6b]"
            >
              Book Custom Consultation
            </Link>
          </div>

          {/* Stitching & Alteration */}
          <div className="rounded-3xl border border-[#E5D9C5] bg-white p-8 text-[#291820] shadow-sm sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C29A58]/40 bg-[#F8F3EA] text-[#50101F]">
              <Scissors className="h-6 w-6" />
            </div>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-[#C29A58]">
              Stitching &amp; Alteration (Silai Karana)
            </p>
            <h3 className="font-luxury mt-2 text-3xl font-semibold">
              Master Tailoring &amp; Precision Fit
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#6E565E]">
              Bring your own heirloom fabric or designer unstitched ensemble.
              Our master cutters and karigars ensure couture-grade finishing,
              can-can structure, and flawless drape.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#291820]/90">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#50101F]" />
                Bridal blouse, lehenga, sherwani &amp; kurta-pajama stitching
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#50101F]" />
                Saved digital measurement profiles for effortless re-orders
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#50101F]" />
                Express wedding-week alteration desk
              </li>
            </ul>
            <Link
              href="/appointment"
              className="mt-8 inline-flex rounded-full border border-[#50101F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#50101F] hover:bg-[#50101F] hover:text-[#F8F3EA]"
            >
              Schedule Fitting
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
