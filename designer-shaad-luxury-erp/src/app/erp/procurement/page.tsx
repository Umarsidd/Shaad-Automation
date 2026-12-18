import { Suspense } from "react";
import { ErpShell } from "@/components/erp/ErpShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { formatCurrency } from "@/lib/utils";

export default function ProcurementPage() {
  return (
    <Suspense
      fallback={
        <ErpShell title="Procurement">
          <div className="py-12 text-center text-sm text-[#6E565E]">
            Loading procurement...
          </div>
        </ErpShell>
      }
    >
      <ProcurementContent />
    </Suspense>
  );
}

async function ProcurementContent() {
  let suppliers: Array<{
    id: string;
    name: string;
    contact_person: string | null;
    phone: string | null;
    location: string | null;
    specialty: string | null;
  }> = [];

  let purchaseOrders: Array<{
    id: string;
    po_number: string;
    item_name: string;
    quantity: number;
    total_cost: number;
    status: string;
    supplier: { name?: string } | null;
  }> = [];

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const [sRes, pRes] = await Promise.all([
      supabase.from("suppliers").select("*").order("name"),
      supabase
        .from("purchase_orders")
        .select("*, supplier:suppliers(name)")
        .order("ordered_at", { ascending: false }),
    ]);
    suppliers = sRes.data || [];
    purchaseOrders = (pRes.data || []) as typeof purchaseOrders;
  }

  return (
    <ErpShell title="Procurement">
      <div className="space-y-6">
        <div>
          <h2 className="font-luxury text-3xl font-semibold text-[#291820]">
            Suppliers &amp; Purchase Orders
          </h2>
          <p className="text-sm text-[#6E565E]">
            Heritage looms, zardozi material vendors, and stock replenishment.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Approved Suppliers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {suppliers.length === 0 ? (
                <p className="text-sm text-[#6E565E]">No suppliers added yet.</p>
              ) : (
                suppliers.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-xl border border-[#E5D9C5] p-3.5"
                  >
                    <p className="font-semibold text-[#50101F]">{s.name}</p>
                    <p className="text-xs text-[#6E565E]">
                      {s.specialty || "General Couture"} • {s.location || "-"}
                    </p>
                    <p className="mt-1 text-xs text-[#291820]">
                      {s.contact_person} ({s.phone})
                    </p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Purchase Orders</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {purchaseOrders.length === 0 ? (
                <p className="text-sm text-[#6E565E]">
                  No purchase orders recorded yet.
                </p>
              ) : (
                purchaseOrders.map((po) => (
                  <div
                    key={po.id}
                    className="flex items-center justify-between rounded-xl border border-[#E5D9C5] p-3.5 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#291820]">
                        {po.po_number} — {po.item_name}
                      </p>
                      <p className="text-xs text-[#6E565E]">
                        {po.supplier?.name || "Supplier"} • Qty: {po.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge variant="gold">{po.status}</Badge>
                      <p className="mt-1 text-xs font-semibold">
                        {formatCurrency(po.total_cost)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </ErpShell>
  );
}
