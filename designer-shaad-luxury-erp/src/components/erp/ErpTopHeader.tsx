"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, Bell, User } from "lucide-react";

interface ErpTopHeaderProps {
  title: string;
  onToggleSidebar: () => void;
  onOpenMobile: () => void;
}

export function ErpTopHeader({
  title,
  onToggleSidebar,
  onOpenMobile,
}: ErpTopHeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  return (
    <header className="flex h-16 shrink-0 items-center justify-between bg-[#50101F] px-4 text-[#F8F3EA] shadow-sm sm:px-6 border-b border-[#C29A58]/25">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Open mobile menu"
          className="rounded-lg p-2 text-[#F8F3EA] hover:bg-white/10 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Collapse sidebar"
          className="hidden rounded-lg p-2 text-[#F8F3EA] hover:bg-white/10 lg:inline-flex"
        >
          <Menu className="h-5 w-5" />
        </button>

        <h1 className="text-lg font-semibold tracking-wide text-[#F8F3EA] sm:text-xl">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        {searchOpen && (
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search order or customer..."
            className="hidden w-52 rounded-full border border-[#C29A58]/40 bg-[#3B0B16] px-3.5 py-1.5 text-xs text-[#F8F3EA] placeholder:text-[#E5D9C5]/60 focus:outline-none sm:block"
          />
        )}

        <button
          type="button"
          aria-label="Search ERP"
          onClick={() => setSearchOpen((prev) => !prev)}
          className="rounded-full p-2 text-[#F8F3EA]/90 hover:bg-white/10"
        >
          <Search className="h-5 w-5" />
        </button>

        <Link
          href="/erp/bookings"
          aria-label="Notifications"
          className="relative rounded-full p-2 text-[#F8F3EA]/90 hover:bg-white/10"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#C29A58] ring-2 ring-[#50101F]" />
        </Link>

        <div className="flex items-center gap-2.5 rounded-full border border-[#C29A58]/35 bg-[#3B0B16] py-1 pl-1.5 pr-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F8F3EA] text-[#50101F]">
            <User className="h-4 w-4" />
          </div>
          <span className="hidden text-xs font-medium text-[#F8F3EA] sm:inline">
            Admin
          </span>
        </div>
      </div>
    </header>
  );
}
