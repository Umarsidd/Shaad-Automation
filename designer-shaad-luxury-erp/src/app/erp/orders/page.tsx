import { Suspense } from "react";
import Link from "next/link";
import { FileDown } from "lucide-react";
import { ErpShell } from "@/components/erp/ErpShell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export default function OrdersPage() {
  return (
    <Suspense
      fallback={
        <ErpShell title="Orders">
          <div className="py-12 text-center text-sm text-[#6E565E]">
            Loading orders...
          </div>
        </ErpShell>
      }
    >
      <OrdersContent />
    </Suspense>
  );
}

async function OrdersContent() {
  let orders: Array<{
    id: string;
    order_number: string;
    status: string;
    promised_delivery_date: string | null;
    created_at: string;
    customer: { full_name?: string; whatsapp_number?: string } | null;
  }> = [];

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("orders")
      .select(
        "id, order_number, status, promised_delivery_date, created_at, customer:customers(full_name, whatsapp_number)"
      )
      .order("created_at", { ascending: false })
      .limit(100);
    orders = (data || []) as typeof orders;
  }

  return (
    <ErpShell title="Orders">
      <div className="space-y-6">
        <div>
          <h2 className="font-luxury text-3xl font-semibold text-[#291820]">
            Confirmed Orders &amp; Invoices
          </h2>
          <p className="text-sm text-[#6E565E]">
            Unique order IDs, delivery timelines, and barcode-enabled PDF
            invoices.
          </p>
        </div>

        <Card className="overflow-hidden">
          <CardContent className="p-0">
            {orders.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#6E565E]">
                No confirmed orders yet. Confirm a booking to generate an order
                ID and PDF invoice.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F8F3EA] text-xs uppercase tracking-wider text-[#50101F]">
                    <tr>
                      <th className="px-5 py-3.5">Order ID</th>
                      <th className="px-5 py-3.5">Customer</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5">Delivery Date</th>
                      <th className="px-5 py-3.5 text-right">Invoice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3E8D2]">
                    {orders.map((o) => (
                      <tr key={o.id} className="hover:bg-[#F8F3EA]/50">
                        <td className="px-5 py-3.5 font-semibold text-[#50101F]">
                          {o.order_number}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="font-medium text-[#291820]">
                            {o.customer?.full_name || "-"}
                          </div>
                          <div className="text-xs text-[#6E565E]">
                            {o.customer?.whatsapp_number || ""}
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <Badge variant="gold">{o.status}</Badge>
                        </td>
                        <td className="px-5 py-3.5 text-xs text-[#6E565E]">
                          {o.promised_delivery_date || "TBD"}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <Link
                            href={`/api/invoices/${o.id}/pdf`}
                            target="_blank"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#C29A58] bg-[#FDF5E8] px-3 py-1.5 text-xs font-semibold text-[#50101F] hover:bg-[#C29A58] hover:text-[#291820]"
                          >
                            <FileDown className="h-3.5 w-3.5" />
                            PDF Invoice
                          </Link>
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
