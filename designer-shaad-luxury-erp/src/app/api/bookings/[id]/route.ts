import { NextResponse } from "next/server";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Not configured" }, { status: 503 });
  }

  const { id } = await context.params;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("bookings")
    .select(
      "*, customer:customers(*), garments:booking_garments(*, references:design_references(*), materials:garment_materials(*))"
    )
    .eq("id", id)
    .single();

  if (error || !data) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }

  return NextResponse.json({ booking: data });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Not configured" }, { status: 503 });
  }

  const { id } = await context.params;
  const body = await request.json();
  const supabase = await createClient();

  const garments = Array.isArray(body.garments) ? body.garments : [];
  const subtotal = garments.reduce(
    (sum: number, g: { unit_price?: number; quantity?: number }) =>
      sum + (Number(g.unit_price) || 0) * (Number(g.quantity) || 1),
    0
  );
  const discount = Number(body.discount) || 0;
  const totalAmount = Math.max(subtotal - discount, 0);

  const { data: bookingRow, error } = await supabase
    .from("bookings")
    .update({
      booking_type: body.booking_type,
      current_step: body.current_step || 1,
      promised_delivery_date: body.promised_delivery_date || null,
      subtotal,
      discount,
      total_amount: totalAmount,
      advance_paid: Number(body.advance_paid) || 0,
      payment_method: body.payment_method || "upi",
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error || !bookingRow) {
    return NextResponse.json(
      { error: error?.message || "Failed to update booking" },
      { status: 500 }
    );
  }

  // Refresh garments for this draft
  if (garments.length > 0) {
    await supabase.from("booking_garments").delete().eq("booking_id", id);
    await supabase.from("booking_garments").insert(
      garments.map(
        (g: {
          garment_type: string;
          quantity?: number;
          design_style?: string;
          fabric_description?: string;
          unit_price?: number;
          notes?: string;
        }) => ({
          booking_id: id,
          garment_type: g.garment_type,
          quantity: g.quantity || 1,
          design_style: g.design_style || null,
          fabric_description: g.fabric_description || null,
          unit_price: g.unit_price || 0,
          notes: g.notes || null,
        })
      )
    );
  }

  return NextResponse.json({ booking: bookingRow });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Not configured" }, { status: 503 });
  }

  const { id } = await context.params;
  const supabase = await createClient();

  const { error } = await supabase
    .from("bookings")
    .update({ status: "cancelled", updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
