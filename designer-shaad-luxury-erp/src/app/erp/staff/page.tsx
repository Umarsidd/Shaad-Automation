import { Suspense } from "react";
import { ErpShell } from "@/components/erp/ErpShell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export default function StaffPage() {
  return (
    <Suspense
      fallback={
        <ErpShell title="Staff">
          <div className="py-12 text-center text-sm text-[#6E565E]">
            Loading staff...
          </div>
        </ErpShell>
      }
    >
      <StaffContent />
    </Suspense>
  );
}

async function StaffContent() {
  let staff: Array<{
    id: string;
    full_name: string;
    role: string;
    specialty: string | null;
    phone: string | null;
    is_active: boolean;
  }> = [];

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("profiles")
      .select("id, full_name, role, specialty, phone, is_active")
      .order("full_name");
    staff = data || [];
  }

  return (
    <ErpShell title="Staff">
      <div className="space-y-6">
        <div>
          <h2 className="font-luxury text-3xl font-semibold text-[#291820]">
            Tailors &amp; Atelier Staff
          </h2>
          <p className="text-sm text-[#6E565E]">
            Master cutters, zardozi karigars, receptionists, and managers.
          </p>
        </div>

        <Card className="overflow-hidden">
          <CardContent className="p-0">
            {staff.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#6E565E]">
                No staff profiles found. Add staff users via Supabase Auth &amp;
                profiles table.
              </div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8F3EA] text-xs uppercase tracking-wider text-[#50101F]">
                  <tr>
                    <th className="px-5 py-3.5">Name</th>
                    <th className="px-5 py-3.5">Role</th>
                    <th className="px-5 py-3.5">Specialty</th>
                    <th className="px-5 py-3.5">Phone</th>
                    <th className="px-5 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3E8D2]">
                  {staff.map((m) => (
                    <tr key={m.id}>
                      <td className="px-5 py-3.5 font-semibold text-[#291820]">
                        {m.full_name}
                      </td>
                      <td className="px-5 py-3.5 capitalize">{m.role}</td>
                      <td className="px-5 py-3.5 text-[#6E565E]">
                        {m.specialty || "-"}
                      </td>
                      <td className="px-5 py-3.5">{m.phone || "-"}</td>
                      <td className="px-5 py-3.5">
                        <Badge variant={m.is_active ? "success" : "danger"}>
                          {m.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </CardContent>
        </Card>
      </div>
    </ErpShell>
  );
}
