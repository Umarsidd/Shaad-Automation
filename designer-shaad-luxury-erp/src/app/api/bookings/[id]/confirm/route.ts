import { NextResponse } from "next/server";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { dispatchCustomerNotification } from "@/lib/automation/notify";

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase not configured" },
      { status: 503 }
    );
  }

  const { id } = await context.params;
  const supabase = await createClient();

  const { data: booking, error: fetchErr } = await supabase
    .from("bookings")
    .select(
      "*, customer:customers(*), garments:booking_garments(*)"
    )
    .eq("id", id)
    .single();

  if (fetchErr || !booking) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }

  const { data: existingOrder, error: existingOrderError } = await supabase
    .from("orders")
    .select("*")
    .eq("booking_id", id)
    .maybeSingle();
  if (existingOrderError) {
    return NextResponse.json({ error: existingOrderError.message }, { status: 500 });
  }
  if (existingOrder) {
    return NextResponse.json({ order: existingOrder, alreadyConfirmed: true });
  }

  // Mark booking confirmed
  const { error: bookingUpdateError } = await supabase
    .from("bookings")
    .update({ status: "confirmed", updated_at: new Date().toISOString() })
    .eq("id", id);
  if (bookingUpdateError) {
    return NextResponse.json({ error: bookingUpdateError.message }, { status: 500 });
  }

  const orderNumber = `DS-${new Date().getFullYear()}-${Math.floor(
    1000 + Math.random() * 9000
  )}`;

  const { data: order, error: orderErr } = await supabase
    .from("orders")
    .insert({
      order_number: orderNumber,
      booking_id: booking.id,
      customer_id: booking.customer_id,
      status: "in_production",
      promised_delivery_date: booking.promised_delivery_date,
    })
    .select("*")
    .single();

  if (orderErr || !order) {
    return NextResponse.json(
      { error: orderErr?.message || "Failed to create order" },
      { status: 500 }
    );
  }

  // Create individual production items for each garment unit
  const garments = (booking.garments || []) as Array<{
    id: string;
    garment_type: string;
    quantity: number;
  }>;

  const productionRows: Array<{
    order_id: string;
    booking_garment_id: string;
    garment_label: string;
    unit_index: number;
    stage: string;
  }> = [];

  for (const g of garments) {
    const qty = Math.max(1, g.quantity || 1);
    for (let u = 1; u <= qty; u++) {
      productionRows.push({
        order_id: order.id,
        booking_garment_id: g.id,
        garment_label: qty > 1 ? `${g.garment_type} (#${u}/${qty})` : g.garment_type,
        unit_index: u,
        stage: "cutting",
      });
    }
  }

  if (productionRows.length > 0) {
    const { error: productionError } = await supabase.from("production_items").insert(productionRows);
    if (productionError) {
      return NextResponse.json({ error: `Order ${order.order_number} was created, but production items could not be queued: ${productionError.message}` }, { status: 500 });
    }
  }

  const customer = booking.customer as {
    full_name?: string;
    whatsapp_number?: string;
  } | null;

  if (customer?.whatsapp_number) {
    await dispatchCustomerNotification({
      eventType: "booking_confirmed",
      recipientPhone: customer.whatsapp_number,
      customerName: customer.full_name || "Valued Client",
      orderNumber: order.order_number,
      messageText: `Namaste ${customer.full_name || ""}, your DESIGNER SHAAD order ${order.order_number} is confirmed! Promised delivery: ${booking.promised_delivery_date || "TBD"}.`,
      metadata: {
        bookingId: booking.id,
        orderId: order.id,
        totalAmount: booking.total_amount,
        advancePaid: booking.advance_paid,
      },
    });
  }

  return NextResponse.json({ order }, { status: 201 });
}
