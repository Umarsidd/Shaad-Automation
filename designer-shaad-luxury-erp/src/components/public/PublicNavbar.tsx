"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Scissors } from "lucide-react";
import { cn } from "@/lib/utils";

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
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#291820]/95 backdrop-blur-md border-b border-[#C29A58]/25 shadow-lg"
          : "bg-gradient-to-b from-[#291820]/85 to-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C29A58]/60 bg-[#50101F]/90 text-[#C29A58] transition-transform group-hover:scale-105">
            <Scissors className="h-5 w-5" />
          </div>
          <div>
            <span className="font-luxury block text-xl font-semibold tracking-[0.18em] text-[#F8F3EA]">
              DESIGNER SHAAD
            </span>
            <span className="block text-[10px] uppercase tracking-[0.25em] text-[#C29A58]">
              Couture Atelier
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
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
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg p-2 text-[#F8F3EA] hover:bg-white/10 lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#C29A58]/20 bg-[#291820] px-6 py-5 lg:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm uppercase tracking-[0.16em] text-[#F8F3EA] hover:text-[#C29A58]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/customer/login"
              onClick={() => setMobileOpen(false)}
              className="text-sm uppercase tracking-[0.16em] text-[#F8F3EA] hover:text-[#C29A58]"
            >
              Track Order
            </Link>
            <Link
              href="/erp/bookings/new"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full border border-[#C29A58] bg-[#50101F] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F3EA]"
            >
              Staff ERP Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
