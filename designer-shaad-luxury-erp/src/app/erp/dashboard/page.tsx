import { Suspense } from "react";
import Link from "next/link";
import {
  Plus,
  ShoppingBag,
  Shirt,
  IndianRupee,
  CalendarCheck,
  ArrowUpRight,
} from "lucide-react";
import { ErpShell } from "@/components/erp/ErpShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { formatCurrency } from "@/lib/utils";

export default function ErpDashboardPage() {
  return (
    <Suspense
      fallback={
        <ErpShell title="Dashboard">
          <div className="py-12 text-center text-sm text-[#6E565E]">
            Loading dashboard...
          </div>
        </ErpShell>
      }
    >
      <ErpDashboardContent />
    </Suspense>
  );
}

async function ErpDashboardContent() {
  let totalBookings = 0;
  let activeOrders = 0;
  let totalRevenue = 0;
  let inProduction = 0;
  let recentOrders: Array<{
    id: string;
    order_number: string;
    status: string;
    promised_delivery_date: string | null;
    customer: { full_name?: string } | null;
  }> = [];

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const [bRes, oRes, pRes] = await Promise.all([
      supabase.from("bookings").select("total_amount", { count: "exact" }),
      supabase
        .from("orders")
        .select("id, order_number, status, promised_delivery_date, customer:customers(full_name)")
        .order("created_at", { ascending: false })
        .limit(6),
      supabase
        .from("production_items")
        .select("id", { count: "exact" })
        .neq("stage", "ready"),
    ]);

    totalBookings = bRes.count || 0;
    totalRevenue = (bRes.data || []).reduce(
      (sum, row) => sum + Number(row.total_amount || 0),
      0
    );
    recentOrders = (oRes.data || []) as typeof recentOrders;
    activeOrders = recentOrders.length;
    inProduction = pRes.count || 0;
  }

  return (
    <ErpShell title="Dashboard">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-luxury text-3xl font-semibold text-[#291820]">
              Atelier Overview
            </h2>
            <p className="text-sm text-[#6E565E]">
              Live showroom bookings, couture production, and revenue metrics.
            </p>
          </div>
          <Link
            href="/erp/bookings/new"
            className="inline-flex items-center gap-2 rounded-xl bg-[#50101F] px-5 py-2.5 text-sm font-semibold text-[#F8F3EA] shadow-sm hover:bg-[#3B0B16]"
          >
            <Plus className="h-4 w-4 text-[#C29A58]" />
            New Booking
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs uppercase tracking-wider text-[#6E565E]">
                Total Revenue
              </CardTitle>
              <IndianRupee className="h-4 w-4 text-[#C29A58]" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-[#50101F]">
                {formatCurrency(totalRevenue)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs uppercase tracking-wider text-[#6E565E]">
                Total Bookings
              </CardTitle>
              <CalendarCheck className="h-4 w-4 text-[#C29A58]" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-[#291820]">{totalBookings}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs uppercase tracking-wider text-[#6E565E]">
                Recent Orders
              </CardTitle>
              <ShoppingBag className="h-4 w-4 text-[#C29A58]" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-[#291820]">{activeOrders}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs uppercase tracking-wider text-[#6E565E]">
                Garments in Production
              </CardTitle>
              <Shirt className="h-4 w-4 text-[#C29A58]" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-[#291820]">{inProduction}</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Orders</CardTitle>
            <Link
              href="/erp/orders"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#50101F] hover:text-[#C29A58]"
            >
              View All <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </CardHeader>
          <CardContent>
            {recentOrders.length === 0 ? (
              <p className="py-6 text-center text-sm text-[#6E565E]">
                No orders yet. Create your first booking using the 5-step wizard.
              </p>
            ) : (
              <div className="divide-y divide-[#F3E8D2]">
                {recentOrders.map((o) => (
                  <div
                    key={o.id}
                    className="flex items-center justify-between py-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#50101F]">
                        {o.order_number}
                      </p>
                      <p className="text-xs text-[#6E565E]">
                        {o.customer?.full_name || "Client"}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="gold">{o.status}</Badge>
                      <Link
                        href={`/api/invoices/${o.id}/pdf`}
                        target="_blank"
                        className="text-xs font-semibold text-[#50101F] underline"
                      >
                        PDF Invoice
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </ErpShell>
  );
}
