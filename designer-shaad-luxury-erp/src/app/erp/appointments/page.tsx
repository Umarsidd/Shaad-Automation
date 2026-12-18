"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, MessageCircle, UserPlus } from "lucide-react";
import { ErpShell } from "@/components/erp/ErpShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type Appointment = {
  id: string; full_name: string; phone: string; email: string | null;
  preferred_date: string | null; service_type: string; notes: string | null;
  status: "new" | "contacted" | "converted" | "closed"; created_at: string;
};
const serviceNames: Record<string, string> = {
  bridal_couture: "Bridal Couture", groom_sherwani: "Groom Sherwani",
  custom_made: "Custom Made", stitching_alteration: "Stitching & Alteration",
};

export default function AppointmentsPage() {
  const router = useRouter();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(async () => {
    setLoading(true);
    const response = await fetch("/api/appointments", { cache: "no-store" });
    const data = await response.json();
    if (response.ok) setAppointments(data.appointments || []);
    else setError(data.error || "Could not load appointment enquiries.");
    setLoading(false);
  }, []);
  useEffect(() => { void load(); }, [load]);

  const updateStatus = async (item: Appointment, status: "contacted" | "closed") => {
    setBusyId(item.id); setError(null);
    const response = await fetch(`/api/appointments/${item.id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }),
    });
    const data = await response.json();
    if (response.ok) setAppointments((rows) => rows.map((row) => row.id === item.id ? { ...row, status } : row));
    else setError(data.error || "Could not update appointment.");
    setBusyId(null);
  };
  const convertToCustomer = async (item: Appointment) => {
    setBusyId(item.id); setError(null);
    const response = await fetch(`/api/appointments/${item.id}/convert`, { method: "POST" });
    const data = await response.json();
    if (response.ok) {
      setAppointments((rows) => rows.map((row) => row.id === item.id ? { ...row, status: "converted" } : row));
      router.push(`/erp/bookings/new?appointmentId=${encodeURIComponent(item.id)}`);
    }
    else setError(data.error || "Could not create customer.");
    setBusyId(null);
  };

  return <ErpShell title="Appointments"><div className="space-y-6">
    <div><h2 className="font-luxury text-3xl font-semibold text-[#291820]">Appointment Enquiries</h2><p className="text-sm text-[#6E565E]">Website requests, manual follow-up, and customer conversion.</p></div>
    {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{error}</p>}
    <Card className="overflow-hidden"><CardContent className="p-0">
      {loading ? <div className="py-12 text-center text-sm text-[#6E565E]">Loading appointment enquiries...</div>
        : appointments.length === 0 ? <div className="py-12 text-center text-sm text-[#6E565E]">No website enquiries yet.</div>
          : <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-[#F8F3EA] text-xs uppercase tracking-wider text-[#50101F]"><tr><th className="px-5 py-3">Customer</th><th className="px-5 py-3">Service / Visit</th><th className="px-5 py-3">Notes</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Actions</th></tr></thead>
            <tbody className="divide-y divide-[#F3E8D2]">{appointments.map((item) => <tr key={item.id}>
              <td className="px-5 py-4"><strong className="text-[#291820]">{item.full_name}</strong><div className="text-xs text-[#6E565E]">{item.phone}{item.email ? ` · ${item.email}` : ""}</div><div className="text-xs text-[#9A858B]">{new Date(item.created_at).toLocaleDateString("en-IN")}</div></td>
              <td className="px-5 py-4">{serviceNames[item.service_type] || item.service_type}<div className="text-xs text-[#6E565E]">Preferred: {item.preferred_date || "Not specified"}</div></td>
              <td className="max-w-xs px-5 py-4 text-xs text-[#6E565E]">{item.notes || "—"}</td>
              <td className="px-5 py-4"><Badge variant={item.status === "converted" ? "success" : item.status === "closed" ? "danger" : "gold"}>{item.status}</Badge></td>
              <td className="px-5 py-4"><div className="flex flex-wrap gap-2">
                <a className="inline-flex items-center gap-1 rounded-lg border border-[#C29A58]/50 px-2.5 py-2 text-xs font-medium text-[#50101F]" href={`https://wa.me/${item.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" onClick={() => { if (item.status === "new") void updateStatus(item, "contacted"); }}><MessageCircle className="h-3.5 w-3.5"/>WhatsApp</a>
                {item.status !== "converted" && <Button size="sm" disabled={busyId === item.id} onClick={() => void convertToCustomer(item)}>{busyId === item.id ? <Loader2 className="h-3.5 w-3.5 animate-spin"/> : <UserPlus className="h-3.5 w-3.5"/>}Create customer</Button>}
                {item.status === "converted" && <Button size="sm" onClick={() => router.push(`/erp/bookings/new?appointmentId=${encodeURIComponent(item.id)}`)}><UserPlus className="h-3.5 w-3.5"/>Create booking</Button>}
                {item.status !== "closed" && item.status !== "converted" && <Button size="sm" variant="outline" disabled={busyId === item.id} onClick={() => void updateStatus(item, "closed")}><Check className="h-3.5 w-3.5"/>Close</Button>}
              </div></td>
            </tr>)}</tbody></table></div>}
    </CardContent></Card>
    <p className="text-xs text-[#6E565E]">Create customer adds or matches the WhatsApp contact, then opens a prefilled booking. Complete garment, measurement, and payment details and confirm to generate the order.</p>
  </div></ErpShell>;
}
