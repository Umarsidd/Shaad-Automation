import { Suspense } from "react";
import { ErpShell } from "@/components/erp/ErpShell";
import { Card, CardContent } from "@/components/ui/card";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export default function CustomersPage() {
  return (
    <Suspense
      fallback={
        <ErpShell title="Customers">
          <div className="py-12 text-center text-sm text-[#6E565E]">
            Loading customers...
          </div>
        </ErpShell>
      }
    >
      <CustomersPageContent />
    </Suspense>
  );
}

async function CustomersPageContent() {
  let customers: Array<{
    id: string;
    full_name: string;
    whatsapp_number: string;
    location: string | null;
    created_at: string;
  }> = [];

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("customers")
      .select("id, full_name, whatsapp_number, location, created_at")
      .order("created_at", { ascending: false })
      .limit(100);
    customers = data || [];
  }

  return (
    <ErpShell title="Customers">
      <div className="space-y-6">
        <div>
          <h2 className="font-luxury text-3xl font-semibold text-[#291820]">
            Customer Directory
          </h2>
          <p className="text-sm text-[#6E565E]">
            Client profiles, WhatsApp contacts, and saved measurement history.
          </p>
        </div>

        <Card className="overflow-hidden">
          <CardContent className="p-0">
            {customers.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#6E565E]">
                No customers found yet. Customers are automatically saved during
                bookings.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F8F3EA] text-xs uppercase tracking-wider text-[#50101F]">
                    <tr>
                      <th className="px-5 py-3.5">Client Name</th>
                      <th className="px-5 py-3.5">WhatsApp</th>
                      <th className="px-5 py-3.5">Location</th>
                      <th className="px-5 py-3.5">Added</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3E8D2]">
                    {customers.map((c) => (
                      <tr key={c.id} className="hover:bg-[#F8F3EA]/50">
                        <td className="px-5 py-3.5 font-semibold text-[#291820]">
                          {c.full_name}
                        </td>
                        <td className="px-5 py-3.5 text-[#50101F]">
                          {c.whatsapp_number}
                        </td>
                        <td className="px-5 py-3.5 text-[#6E565E]">
                          {c.location || "-"}
                        </td>
                        <td className="px-5 py-3.5 text-xs text-[#6E565E]">
                          {new Date(c.created_at).toLocaleDateString("en-IN")}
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
