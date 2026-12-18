import Link from "next/link";
import { ArrowRight, Calendar, Star } from "lucide-react";
import { InstagramIcon } from "@/components/ui/instagram-icon";
import { BRAND } from "@/lib/brand";

export function CinematicHero() {
  return (
    <section className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#291820] pt-24 pb-16 sm:pt-28 sm:pb-20">
      {/* Real Designer Shaad Showroom Backdrop with Gentle Motion */}
      <div
        className="animate-hero-zoom absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/media/showroom-hero.jpg)" }}
        aria-hidden="true"
      />

      {/* Dark Wine & Burgundy Translucent Overlay for Crisp Readability */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#291820]/80 via-[#50101F]/60 to-[#291820]/95"
        aria-hidden="true"
      />

      {/* Subtle Champagne Gold Frame */}
      <div
        className="pointer-events-none absolute inset-3 sm:inset-8 rounded-2xl border border-[#C29A58]/25"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-6 text-center">
        <a
          href={BRAND.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C29A58]/50 bg-[#291820]/70 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#C29A58] backdrop-blur-sm transition hover:border-[#C29A58]"
        >
          <Star className="h-3.5 w-3.5 fill-[#C29A58] text-[#C29A58]" />
          Lucknow · {BRAND.rating} ({BRAND.reviewCount} Reviews)
        </a>

        <h1 className="font-luxury text-4xl font-semibold tracking-[0.1em] text-[#F8F3EA] sm:text-7xl lg:text-8xl">
          {BRAND.name}
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base font-light tracking-wide text-[#F8F3EA]/95 sm:mt-5 sm:text-xl">
          Crafted for Your Most Beautiful Moments
        </p>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#E5D9C5]/85">
          Handcrafted ethnic &amp; Indo-western couture for brides and grooms in
          Vibhuti Khand, Gomti Nagar, Lucknow.
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:mt-9 sm:flex-row sm:items-center sm:gap-4">
          <Link
            href="#bridal"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C29A58] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#291820] shadow-lg transition-all hover:bg-[#d4ad6b] active:scale-[0.98]"
          >
            Explore Collection
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="#appointment"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#F8F3EA]/60 bg-[#50101F]/75 px-7 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-[#F8F3EA] backdrop-blur-sm transition-all hover:border-[#C29A58] hover:bg-[#50101F] active:scale-[0.98]"
          >
            <Calendar className="h-4 w-4 text-[#C29A58]" />
            Book an Appointment
          </Link>
        </div>

        <div className="mt-6 flex items-center justify-center">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#E5D9C5]/80 transition hover:text-[#C29A58]"
          >
            <InstagramIcon className="h-3.5 w-3.5 text-[#C29A58]" />
            <span>{BRAND.instagramHandle} · {BRAND.instagramFollowers} Followers</span>
          </a>
        </div>
      </div>
    </section>
  );
}
