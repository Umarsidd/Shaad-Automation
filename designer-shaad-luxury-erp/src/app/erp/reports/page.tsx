import { Suspense } from "react";
import { ErpShell } from "@/components/erp/ErpShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { formatCurrency } from "@/lib/utils";

export default function ReportsPage() {
  return (
    <Suspense
      fallback={
        <ErpShell title="Reports">
          <div className="py-12 text-center text-sm text-[#6E565E]">
            Loading reports...
          </div>
        </ErpShell>
      }
    >
      <ReportsContent />
    </Suspense>
  );
}

async function ReportsContent() {
  let totalRevenue = 0;
  let totalAdvance = 0;
  let totalBalance = 0;
  let pendingOrdersCount = 0;

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const [bRes, oRes] = await Promise.all([
      supabase
        .from("bookings")
        .select("total_amount, advance_paid, balance_due")
        .neq("status", "cancelled"),
      supabase
        .from("orders")
        .select("id", { count: "exact" })
        .in("status", ["pending", "in_production"]),
    ]);

    for (const b of bRes.data || []) {
      totalRevenue += Number(b.total_amount || 0);
      totalAdvance += Number(b.advance_paid || 0);
      totalBalance += Number(b.balance_due || 0);
    }
    pendingOrdersCount = oRes.count || 0;
  }

  return (
    <ErpShell title="Reports">
      <div className="space-y-6">
        <div>
          <h2 className="font-luxury text-3xl font-semibold text-[#291820]">
            Financial &amp; Production Reports
          </h2>
          <p className="text-sm text-[#6E565E]">
            Live revenue, advance collections, outstanding balances, and active
            workload.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-xs uppercase text-[#6E565E]">
                Gross Booked Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-[#50101F]">
                {formatCurrency(totalRevenue)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xs uppercase text-[#6E565E]">
                Advances Collected
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-emerald-700">
                {formatCurrency(totalAdvance)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xs uppercase text-[#6E565E]">
                Balance Receivable
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-[#7A5820]">
                {formatCurrency(totalBalance)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xs uppercase text-[#6E565E]">
                Pending Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-[#291820]">
                {pendingOrdersCount}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </ErpShell>
  );
}
