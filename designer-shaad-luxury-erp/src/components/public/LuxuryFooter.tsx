import Link from "next/link";
import { MapPin, Phone, Clock, Scissors } from "lucide-react";

export function LuxuryFooter() {
  return (
    <footer className="bg-[#291820] text-[#F8F3EA] border-t border-[#C29A58]/30">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C29A58]/60 bg-[#50101F] text-[#C29A58]">
              <Scissors className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-luxury text-2xl font-semibold tracking-[0.16em]">
                DESIGNER SHAAD
              </h3>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C29A58]">
                Crafted for Your Most Beautiful Moments
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#E5D9C5]/80">
            A heritage luxury couture house specializing in bespoke bridal
            lehengas, royal groom sherwanis, and precision custom tailoring.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C29A58]">
            Atelier
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-[#E5D9C5]/85">
            <li>
              <Link href="/collections" className="hover:text-[#C29A58]">
                Bridal &amp; Groom Collections
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-[#C29A58]">
                Custom Made &amp; Stitching
              </Link>
            </li>
            <li>
              <Link href="/appointment" className="hover:text-[#C29A58]">
                Book Private Fitting
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-[#C29A58]">
                Staff ERP Sign In
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C29A58]">
            Showroom
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-[#E5D9C5]/85">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C29A58]" />
              <span>Hazratganj Couture Lane, Lucknow, UP</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#C29A58]" />
              <span>+91 8573095963</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#C29A58]" />
              <span>Tue – Sun: 11:00 AM – 8:30 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#C29A58]/15 py-5 text-center text-xs text-[#E5D9C5]/60">
        © 2026 DESIGNER SHAAD Couture House. All rights reserved.
      </div>
    </footer>
  );
}
