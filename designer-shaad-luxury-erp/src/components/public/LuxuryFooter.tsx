import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  Calendar,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { InstagramIcon } from "@/components/ui/instagram-icon";
import { BRAND } from "@/lib/brand";

export function LuxuryFooter() {
  return (
    <>
      <footer className="border-t border-[#C29A58]/30 bg-[#291820] pb-20 text-[#F8F3EA] md:pb-0">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 py-14 sm:py-16 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#C29A58]/70 bg-[#50101F]">
                <img
                  src={BRAND.logoPath}
                  alt={`${BRAND.name} logo`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-luxury text-2xl font-semibold tracking-[0.16em]">
                  {BRAND.name}
                </h3>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#C29A58]">
                  Crafted for Your Most Beautiful Moments
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#E5D9C5]/80">
              {BRAND.subtitle}. Specializing in bespoke bridal lehengas, royal
              groom sherwanis, Indo-western couture, and precision tailoring.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#C29A58]/40 bg-[#50101F]/60 px-4 py-2 text-xs font-medium text-[#F8F3EA] transition hover:border-[#C29A58] hover:text-[#C29A58]"
              >
                <InstagramIcon className="h-4 w-4 text-[#C29A58]" />
                {BRAND.instagramHandle}
              </a>
              <a
                href={BRAND.threadsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#C29A58]/40 bg-[#50101F]/60 px-4 py-2 text-xs font-medium text-[#F8F3EA] transition hover:border-[#C29A58] hover:text-[#C29A58]"
              >
                Threads
                <ExternalLink className="h-3.5 w-3.5 text-[#C29A58]" />
              </a>
              <a
                href={BRAND.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#C29A58]/40 bg-[#50101F]/60 px-4 py-2 text-xs font-medium text-[#F8F3EA] transition hover:border-[#C29A58] hover:text-[#C29A58]"
              >
                <MapPin className="h-4 w-4 text-[#C29A58]" />
                Google Maps
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C29A58]">
              Atelier
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E5D9C5]/85">
              <li>
                <Link href="/collections" className="inline-block py-0.5 hover:text-[#C29A58]">
                  Bridal &amp; Groom Collections
                </Link>
              </li>
              <li>
                <Link href="/services" className="inline-block py-0.5 hover:text-[#C29A58]">
                  Custom Made &amp; Stitching
                </Link>
              </li>
              <li>
                <Link href="/appointment" className="inline-block py-0.5 hover:text-[#C29A58]">
                  Book Private Fitting
                </Link>
              </li>
              <li>
                <Link href="/customer/login" className="inline-block py-0.5 hover:text-[#C29A58]">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/login" className="inline-block py-0.5 hover:text-[#C29A58]">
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
                <a
                  href={BRAND.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C29A58]"
                >
                  {BRAND.addressShort}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C29A58]" />
                <a href={BRAND.phoneHref} className="hover:text-[#C29A58]">
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C29A58]" />
                <span>{BRAND.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#C29A58]/15 px-4 py-5 text-center text-xs text-[#E5D9C5]/60">
          © 2026 {BRAND.name} Couture House · Vibhuti Khand, Gomti Nagar, Lucknow. All rights reserved.
        </div>
      </footer>

      {/* Native-feel Sticky Bottom Action Bar for iOS & Android Mobile */}
      <nav
        aria-label="Quick mobile actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C29A58]/30 bg-[#291820]/95 px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <a
            href={BRAND.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#C29A58]/35 bg-[#50101F]/80 text-xs font-semibold text-[#F8F3EA] active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4 text-[#C29A58]" />
            WhatsApp
          </a>
          <a
            href={BRAND.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#C29A58]/35 bg-[#3B0B16] text-xs font-semibold text-[#F8F3EA] active:scale-[0.98]"
          >
            <MapPin className="h-4 w-4 text-[#C29A58]" />
            Directions
          </a>
          <Link
            href="/appointment"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#C29A58] text-xs font-semibold text-[#291820] active:scale-[0.98]"
          >
            <Calendar className="h-4 w-4" />
            Book Visit
          </Link>
        </div>
      </nav>
    </>
  );
}
