import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { ErpShell } from "@/components/erp/ErpShell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { formatCurrency } from "@/lib/utils";

export default function BookingsListPage() {
  return (
    <Suspense
      fallback={
        <ErpShell title="Bookings">
          <div className="py-12 text-center text-sm text-[#6E565E]">
            Loading bookings...
          </div>
        </ErpShell>
      }
    >
      <BookingsListContent />
    </Suspense>
  );
}

async function BookingsListContent() {
  let bookings: Array<{
    id: string;
    booking_code: string;
    booking_type: string;
    status: string;
    total_amount: number;
    advance_paid: number;
    promised_delivery_date: string | null;
    customer: { full_name?: string; whatsapp_number?: string } | null;
  }> = [];

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("bookings")
      .select(
        "id, booking_code, booking_type, status, total_amount, advance_paid, promised_delivery_date, customer:customers(full_name, whatsapp_number)"
      )
      .order("created_at", { ascending: false })
      .limit(100);
    bookings = (data || []) as typeof bookings;
  }

  return (
    <ErpShell title="Bookings">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-luxury text-3xl font-semibold text-[#291820]">
              All Bookings
            </h2>
            <p className="text-sm text-[#6E565E]">
              Drafts, confirmed custom-made orders, and alteration bookings.
            </p>
          </div>
          <Link
            href="/erp/bookings/new"
            className="inline-flex items-center gap-2 rounded-xl bg-[#50101F] px-5 py-2.5 text-sm font-semibold text-[#F8F3EA] hover:bg-[#3B0B16]"
          >
            <Plus className="h-4 w-4 text-[#C29A58]" />
            New Booking
          </Link>
        </div>

        <Card className="overflow-hidden">
          <CardContent className="p-0">
            {bookings.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#6E565E]">
                No bookings recorded yet. Click <strong>New Booking</strong> to
                open the 5-step wizard.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F8F3EA] text-xs uppercase tracking-wider text-[#50101F]">
                    <tr>
                      <th className="px-5 py-3.5">Code</th>
                      <th className="px-5 py-3.5">Customer</th>
                      <th className="px-5 py-3.5">Type</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5">Total</th>
                      <th className="px-5 py-3.5">Advance</th>
                      <th className="px-5 py-3.5">Delivery</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3E8D2]">
                    {bookings.map((b) => (
                      <tr key={b.id} className="hover:bg-[#F8F3EA]/50">
                        <td className="px-5 py-3.5 font-semibold text-[#50101F]">
                          {b.booking_code}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="font-medium text-[#291820]">
                            {b.customer?.full_name || "-"}
                          </div>
                          <div className="text-xs text-[#6E565E]">
                            {b.customer?.whatsapp_number || ""}
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-xs">
                          {b.booking_type === "custom_made"
                            ? "Custom Made (Banwana)"
                            : "Stitching / Alteration"}
                        </td>
                        <td className="px-5 py-3.5">
                          <Badge
                            variant={
                              b.status === "confirmed"
                                ? "success"
                                : b.status === "cancelled"
                                ? "danger"
                                : "gold"
                            }
                          >
                            {b.status}
                          </Badge>
                        </td>
                        <td className="px-5 py-3.5 font-medium">
                          {formatCurrency(b.total_amount)}
                        </td>
                        <td className="px-5 py-3.5">
                          {formatCurrency(b.advance_paid)}
                        </td>
                        <td className="px-5 py-3.5 text-xs text-[#6E565E]">
                          {b.promised_delivery_date || "TBD"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </ErpShell>
  );
}
