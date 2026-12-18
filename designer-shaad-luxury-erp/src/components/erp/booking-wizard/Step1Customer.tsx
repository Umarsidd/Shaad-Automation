"use client";

import { useState } from "react";
import { User, Phone, MapPin, Search, Crown, Tag, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { BookingType, CustomerInput } from "./types";

interface Step1CustomerProps {
  customer: CustomerInput;
  bookingType: BookingType;
  onChangeCustomer: (customer: CustomerInput) => void;
  onChangeBookingType: (type: BookingType) => void;
}

export function Step1Customer({
  customer,
  bookingType,
  onChangeCustomer,
  onChangeBookingType,
}: Step1CustomerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<CustomerInput[]>([]);
  const [searching, setSearching] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setSearching(true);
    try {
      const res = await fetch(
        `/api/customers?q=${encodeURIComponent(searchQuery.trim())}`
      );
      if (res.ok) {
        const data = await res.json();
        setSearchResults(data.customers || []);
      }
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left Column — Customer Details Card (Matches reference/booking-reference.png) */}
      <div className="lg:col-span-5 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#291820]">
            Customer Details
          </h2>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() =>
              onChangeCustomer({
                id: undefined,
                full_name: "",
                whatsapp_number: "",
                location: "",
              })
            }
          >
            <UserPlus className="h-3.5 w-3.5" />
            New Customer
          </Button>
        </div>

        {/* Search Existing Customer */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#8A756B]" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search name or WhatsApp..."
              className="pl-9"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={handleSearch}
            disabled={searching}
          >
            {searching ? "..." : "Find"}
          </Button>
        </div>

        {searchResults.length > 0 && (
          <div className="rounded-xl border border-[#C29A58]/40 bg-[#F8F3EA] p-2 space-y-1">
            {searchResults.map((c) => (
              <button
                key={c.id || c.whatsapp_number}
                type="button"
                onClick={() => {
                  onChangeCustomer(c);
                  setSearchResults([]);
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs hover:bg-white cursor-pointer"
              >
                <span className="font-semibold text-[#291820]">
                  {c.full_name}
                </span>
                <span className="text-[#6E565E]">{c.whatsapp_number}</span>
              </button>
            ))}
          </div>
        )}

        {/* Reference-Style Customer Card */}
        <div className="rounded-2xl border border-[#E5D9C5] bg-white p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-3 border-b border-[#F3E8D2] pb-3.5">
            <User className="h-5 w-5 shrink-0 text-[#50101F]" />
            <div className="flex-1">
              <label className="block text-[11px] font-medium uppercase tracking-wider text-[#8A756B]">
                Full Name *
              </label>
              <Input
                required
                placeholder="e.g. Aman Khan"
                value={customer.full_name}
                onChange={(e) =>
                  onChangeCustomer({ ...customer, full_name: e.target.value })
                }
                className="mt-1 border-0 bg-transparent px-0 h-8 text-base font-medium focus:ring-0"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 border-b border-[#F3E8D2] pb-3.5">
            <Phone className="h-5 w-5 shrink-0 text-[#50101F]" />
            <div className="flex-1">
              <label className="block text-[11px] font-medium uppercase tracking-wider text-[#8A756B]">
                WhatsApp Number *
              </label>
              <Input
                required
                placeholder="+91 8573095963"
                value={customer.whatsapp_number}
                onChange={(e) =>
                  onChangeCustomer({
                    ...customer,
                    whatsapp_number: e.target.value,
                  })
                }
                className="mt-1 border-0 bg-transparent px-0 h-8 text-base font-medium focus:ring-0"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 shrink-0 text-[#50101F]" />
            <div className="flex-1">
              <label className="block text-[11px] font-medium uppercase tracking-wider text-[#8A756B]">
                Location
              </label>
              <Input
                placeholder="Lucknow, UP"
                value={customer.location}
                onChange={(e) =>
                  onChangeCustomer({ ...customer, location: e.target.value })
                }
                className="mt-1 border-0 bg-transparent px-0 h-8 text-base font-medium focus:ring-0"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right Column — Booking Type Selection Cards */}
      <div className="lg:col-span-7 space-y-5">
        <h2 className="text-lg font-semibold text-[#291820]">Booking Type</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onChangeBookingType("custom_made")}
            className={cn(
              "flex flex-col items-center justify-center rounded-2xl border-2 p-6 text-center transition-all cursor-pointer",
              bookingType === "custom_made"
                ? "border-[#C29A58] bg-[#FDF5E8] shadow-sm ring-2 ring-[#50101F]/15"
                : "border-[#E5D9C5] bg-white hover:border-[#C29A58]/60"
            )}
          >
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-2xl",
                bookingType === "custom_made"
                  ? "bg-[#50101F] text-[#C29A58]"
                  : "bg-[#F8F3EA] text-[#50101F]"
              )}
            >
              <Crown className="h-6 w-6" />
            </div>
            <span className="mt-3 text-base font-semibold text-[#291820]">
              Custom Made
            </span>
            <span className="mt-0.5 text-xs font-medium text-[#7A5820]">
              (Banwana)
            </span>
            <p className="mt-2 text-xs text-[#6E565E]">
              Fabric curation, custom embroidery &amp; bespoke silhouette
            </p>
          </button>

          <button
            type="button"
            onClick={() => onChangeBookingType("stitching_alteration")}
            className={cn(
              "flex flex-col items-center justify-center rounded-2xl border-2 p-6 text-center transition-all cursor-pointer",
              bookingType === "stitching_alteration"
                ? "border-[#C29A58] bg-[#FDF5E8] shadow-sm ring-2 ring-[#50101F]/15"
                : "border-[#E5D9C5] bg-white hover:border-[#C29A58]/60"
            )}
          >
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-2xl",
                bookingType === "stitching_alteration"
                  ? "bg-[#50101F] text-[#C29A58]"
                  : "bg-[#F8F3EA] text-[#50101F]"
              )}
            >
              <Tag className="h-6 w-6" />
            </div>
            <span className="mt-3 text-base font-semibold text-[#291820]">
              Stitching / Alteration
            </span>
            <span className="mt-0.5 text-xs font-medium text-[#7A5820]">
              (Silai Karana)
            </span>
            <p className="mt-2 text-xs text-[#6E565E]">
              Client-supplied fabric tailoring &amp; precision fitting
            </p>
          </button>
        </div>

        <div className="rounded-2xl border border-[#E5D9C5] bg-[#F8F3EA]/70 p-4 text-xs text-[#6E565E]">
          <strong className="text-[#50101F]">Tip:</strong> All customer WhatsApp
          numbers automatically receive order confirmation, PDF invoice, and
          tailor stage updates when enabled in Settings.
        </div>
      </div>
    </div>
  );
}
