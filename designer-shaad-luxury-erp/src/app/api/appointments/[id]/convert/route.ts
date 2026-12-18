import { NextResponse } from "next/server";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase is not configured." }, { status: 503 });
  }

  const { id } = await params;
  const supabase = await createClient();
  const { data: appointment, error: appointmentError } = await supabase
    .from("appointments")
    .select("id, full_name, phone, email, status")
    .eq("id", id)
    .single();

  if (appointmentError || !appointment) {
    return NextResponse.json({ error: "Appointment not found." }, { status: 404 });
  }

  const { data: customer, error: customerError } = await supabase
    .from("customers")
    .upsert(
      {
        full_name: appointment.full_name.trim(),
        whatsapp_number: appointment.phone.trim(),
        email: appointment.email || null,
      },
      { onConflict: "whatsapp_number" }
    )
    .select("id")
    .single();

  if (customerError || !customer) {
    return NextResponse.json(
      { error: customerError?.message || "Unable to create customer." },
      { status: 500 }
    );
  }

  const { error: updateError } = await supabase
    .from("appointments")
    .update({ status: "converted" })
    .eq("id", id);

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  return NextResponse.json({ customerId: customer.id });
}
