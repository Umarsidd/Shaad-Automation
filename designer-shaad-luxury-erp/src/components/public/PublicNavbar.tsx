"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/ui/instagram-icon";
import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/brand";

const NAV_LINKS = [
  { href: "/#bridal", label: "Bridal" },
  { href: "/#groom", label: "Groom" },
  { href: "/services", label: "Services" },
  { href: "/collections", label: "Collections" },
  { href: "/#showroom", label: "Showroom" },
  { href: "/appointment", label: "Appointment" },
];

export function PublicNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-300",
        scrolled || mobileOpen
          ? "bg-[#291820]/95 backdrop-blur-md border-b border-[#C29A58]/25 shadow-lg"
          : "bg-gradient-to-b from-[#291820]/90 via-[#291820]/55 to-transparent backdrop-blur-[2px]"
      )}
    >
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 group min-h-[44px]"
        >
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#C29A58]/75 bg-[#50101F] shadow-sm transition-transform duration-300 group-hover:scale-105">
            <img
              src={BRAND.logoPath}
              alt={`${BRAND.name} logo`}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <span className="font-luxury block text-lg sm:text-xl font-semibold tracking-[0.16em] text-[#F8F3EA] leading-tight">
              {BRAND.name}
            </span>
            <span className="block text-[10px] uppercase tracking-[0.24em] text-[#C29A58]">
              {BRAND.tagline}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.18em] text-[#F8F3EA]/90 transition-colors hover:text-[#C29A58]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/customer/login"
            className="text-xs font-medium uppercase tracking-[0.18em] text-[#F8F3EA]/90 transition-colors hover:text-[#C29A58]"
          >
            Track Order
          </Link>
          <Link
            href="/erp/bookings/new"
            className="rounded-full border border-[#C29A58] bg-[#50101F]/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F3EA] transition-all hover:bg-[#C29A58] hover:text-[#291820]"
          >
            Staff ERP
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-xl text-[#F8F3EA] transition-colors hover:bg-white/10 active:bg-white/15 lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#C29A58]/20 bg-[#291820]/98 px-6 py-6 backdrop-blur-lg lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium uppercase tracking-[0.16em] text-[#F8F3EA] transition-colors hover:bg-white/5 hover:text-[#C29A58]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/customer/login"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium uppercase tracking-[0.16em] text-[#F8F3EA] transition-colors hover:bg-white/5 hover:text-[#C29A58]"
            >
              Track Order
            </Link>

            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-[#C29A58]/20 pt-4">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#C29A58]/35 bg-[#50101F]/40 px-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F8F3EA]"
              >
                <InstagramIcon className="h-4 w-4 text-[#C29A58]" />
                Instagram
              </a>
              <a
                href={BRAND.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#C29A58]/35 bg-[#50101F]/40 px-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F8F3EA]"
              >
                <MapPin className="h-4 w-4 text-[#C29A58]" />
                Directions
              </a>
            </div>

            <Link
              href="/erp/bookings/new"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#C29A58] bg-[#50101F] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F3EA]"
            >
              Staff ERP Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
