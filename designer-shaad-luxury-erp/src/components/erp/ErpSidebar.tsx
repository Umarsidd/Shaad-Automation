"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  CalendarCheck,
  CalendarDays,
  ShoppingBag,
  Users,
  Shirt,
  Boxes,
  Truck,
  UserCog,
  FileBarChart2,
  Settings,
  Scissors,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const ERP_NAV_ITEMS = [
  { href: "/erp/dashboard", label: "Dashboard", icon: Home },
  { href: "/erp/bookings", label: "Bookings", icon: CalendarCheck },
  { href: "/erp/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/erp/orders", label: "Orders", icon: ShoppingBag },
  { href: "/erp/customers", label: "Customers", icon: Users },
  { href: "/erp/production", label: "Production", icon: Shirt },
  { href: "/erp/inventory", label: "Inventory", icon: Boxes },
  { href: "/erp/procurement", label: "Procurement", icon: Truck },
  { href: "/erp/staff", label: "Staff", icon: UserCog },
  { href: "/erp/reports", label: "Reports", icon: FileBarChart2 },
  { href: "/erp/settings", label: "Settings", icon: Settings },
];

interface ErpSidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function ErpSidebar({
  collapsed,
  mobileOpen,
  onCloseMobile,
}: ErpSidebarProps) {
  const pathname = usePathname();

  const sidebarContent = (
    <aside
      className={cn(
        "flex h-full flex-col bg-[#50101F] text-[#F8F3EA] transition-all duration-300 select-none border-r border-[#C29A58]/20",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Brand Mark matching reference/booking-reference.png */}
      <div className="flex h-20 items-center justify-between px-4 border-b border-white/10">
        <Link
          href="/erp/dashboard"
          className={cn(
            "flex items-center gap-3 overflow-hidden",
            collapsed && "justify-center w-full"
          )}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C29A58]/70 bg-[#3B0B16] text-[#C29A58]">
            <Scissors className="h-5 w-5" />
          </div>
          {!collapsed && (
            <div className="leading-tight">
              <span className="font-luxury block text-xl font-semibold tracking-wide text-[#F8F3EA]">
                Designer Shaad
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#C29A58]">
                Couture ERP
              </span>
            </div>
          )}
        </Link>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="rounded-lg p-1.5 text-[#F8F3EA]/80 hover:bg-white/10 lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {ERP_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onCloseMobile}
              title={collapsed ? item.label : undefined}
              className={cn(
                "flex items-center gap-3.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all",
                isActive
                  ? "bg-gradient-to-r from-white/20 to-white/5 text-white shadow-sm border border-[#C29A58]/35"
                  : "text-[#F8F3EA]/80 hover:bg-white/10 hover:text-white",
                collapsed && "justify-center px-2"
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5 shrink-0",
                  isActive ? "text-[#C29A58]" : "text-[#F8F3EA]/75"
                )}
              />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Quick Link to Public Site */}
      {!collapsed && (
        <div className="border-t border-white/10 p-4">
          <Link
            href="/"
            className="flex items-center justify-center rounded-xl border border-[#C29A58]/40 bg-[#3B0B16] px-3 py-2 text-xs font-medium text-[#C29A58] transition hover:bg-[#C29A58] hover:text-[#291820]"
          >
            View Public Showroom
          </Link>
        </div>
      )}
    </aside>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block lg:shrink-0">{sidebarContent}</div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
