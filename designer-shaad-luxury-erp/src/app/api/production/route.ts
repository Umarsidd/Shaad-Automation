import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { dispatchCustomerNotification } from "@/lib/automation/notify";

const updateSchema = z.object({
  id: z.string().uuid(),
  stage: z.enum([
    "cutting",
    "stitching",
    "embroidery",
    "finishing",
    "qc",
    "ready",
  ]),
  transcript: z.string().optional(),
});

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ items: [] });
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("production_items")
    .select(
      "*, order:orders(id, order_number, promised_delivery_date, customer:customers(full_name, whatsapp_number)), tailor:profiles(id, full_name)"
    )
    .order("updated_at", { ascending: false })
    .limit(100);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ items: data || [] });
}

export async function PATCH(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase not configured" },
      { status: 503 }
    );
  }

  const body = await request.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid production update", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const supabase = await createClient();
  const { data: item, error } = await supabase
    .from("production_items")
    .update({
      stage: parsed.data.stage,
      transcript: parsed.data.transcript || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", parsed.data.id)
    .select(
      "*, order:orders(order_number, customer:customers(full_name, whatsapp_number))"
    )
    .single();

  if (error || !item) {
    return NextResponse.json(
      { error: error?.message || "Production item not found" },
      { status: 500 }
    );
  }

  const order = item.order as {
    order_number?: string;
    customer?: { full_name?: string; whatsapp_number?: string };
  } | null;

  let notification: { status: "queued" | "sent" | "failed"; errorMessage: string | null } | null = null;
  if (order?.customer?.whatsapp_number) {
    notification = await dispatchCustomerNotification({
      eventType: "production_stage_updated",
      recipientPhone: order.customer.whatsapp_number,
      customerName: order.customer.full_name || "Valued Client",
      orderNumber: order.order_number || "",
      messageText: `Namaste ${order.customer.full_name || ""}, your ${item.garment_label} (Order ${order.order_number}) at DESIGNER SHAAD is now at ${parsed.data.stage.toUpperCase()} stage.`,
      metadata: { stage: parsed.data.stage, productionItemId: item.id },
    });
  }

  return NextResponse.json({ item, notification });
}
