import { Suspense } from "react";
import { ErpShell } from "@/components/erp/ErpShell";
import { BookingWizard } from "@/components/erp/booking-wizard/BookingWizard";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export default function NewBookingPage({
  searchParams,
}: {
  searchParams: Promise<{ appointmentId?: string }>;
}) {
  return (
    <Suspense fallback={<ErpShell title="New Booking"><div className="py-12 text-center text-sm text-[#6E565E]">Loading booking form...</div></ErpShell>}>
      <NewBookingContent searchParams={searchParams} />
    </Suspense>
  );
}

async function NewBookingContent({
  searchParams,
}: {
  searchParams: Promise<{ appointmentId?: string }>;
}) {
  const { appointmentId } = await searchParams;
  let initialCustomer: { full_name: string; whatsapp_number: string } | undefined;
  if (appointmentId && isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("appointments")
      .select("full_name, phone")
      .eq("id", appointmentId)
      .maybeSingle();
    if (data) initialCustomer = { full_name: data.full_name, whatsapp_number: data.phone };
  }
  return (
    <ErpShell title="New Booking">
      <BookingWizard initialCustomer={initialCustomer} />
    </ErpShell>
  );
}
