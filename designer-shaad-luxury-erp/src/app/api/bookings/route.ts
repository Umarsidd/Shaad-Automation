import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

const bookingPayloadSchema = z.object({
  current_step: z.number().int().min(1).max(5).default(1),
  booking_type: z.enum(["custom_made", "stitching_alteration"]),
  customer: z.object({
    id: z.string().uuid().optional(),
    full_name: z.string().min(1),
    whatsapp_number: z.string().min(5),
    location: z.string().optional().default(""),
  }),
  garments: z.array(
    z.object({
      id: z.string(),
      garment_type: z.string().min(1),
      quantity: z.number().int().min(1),
      design_style: z.string().optional().default(""),
      fabric_description: z.string().optional().default(""),
      unit_price: z.number().min(0).default(0),
      notes: z.string().optional().default(""),
    })
  ),
  measurements: z
    .array(
      z.object({
        garment_id: z.string(),
        garment_type: z.string(),
        measurements: z.record(z.string(), z.string()),
        custom_fields: z.array(
          z.object({ label: z.string(), value: z.string() })
        ),
        notes: z.string().optional().default(""),
      })
    )
    .optional()
    .default([]),
  materials: z
    .array(
      z.object({
        garment_id: z.string(),
        inventory_item_id: z.string().uuid().optional(),
        material_name: z.string(),
        quantity: z.number().positive(),
        unit: z.string(),
        allocation_status: z.enum(["planned", "allocated"]),
        is_custom: z.boolean(),
      })
    )
    .optional()
    .default([]),
  discount: z.number().min(0).default(0),
  advance_paid: z.number().min(0).default(0),
  payment_method: z
    .enum(["cash", "upi", "card", "bank_transfer"])
    .optional()
    .default("upi"),
  promised_delivery_date: z.string().optional().default(""),
});

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ bookings: [] });
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("bookings")
    .select(
      "id, booking_code, booking_type, status, current_step, total_amount, advance_paid, balance_due, promised_delivery_date, created_at, customer:customers(id, full_name, whatsapp_number, location)"
    )
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ bookings: data || [] });
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured. Add credentials to .env.local." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = bookingPayloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const payload = parsed.data;

    // 1. Upsert customer by WhatsApp number
    const { data: customerRow, error: custError } = await supabase
      .from("customers")
      .upsert(
        {
          full_name: payload.customer.full_name.trim(),
          whatsapp_number: payload.customer.whatsapp_number.trim(),
          location: payload.customer.location?.trim() || null,
        },
        { onConflict: "whatsapp_number" }
      )
      .select("id")
      .single();

    if (custError || !customerRow) {
      return NextResponse.json(
        { error: custError?.message || "Failed to save customer" },
        { status: 500 }
      );
    }

    const subtotal = payload.garments.reduce(
      (sum, g) => sum + g.unit_price * g.quantity,
      0
    );
    const totalAmount = Math.max(subtotal - payload.discount, 0);
    const bookingCode = `BK-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    // 2. Create booking draft
    const { data: bookingRow, error: bookError } = await supabase
      .from("bookings")
      .insert({
        booking_code: bookingCode,
        customer_id: customerRow.id,
        booking_type: payload.booking_type,
        current_step: payload.current_step,
        status: "draft",
        promised_delivery_date: payload.promised_delivery_date || null,
        subtotal,
        discount: payload.discount,
        total_amount: totalAmount,
        advance_paid: payload.advance_paid,
        payment_method: payload.payment_method,
      })
      .select("*")
      .single();

    if (bookError || !bookingRow) {
      return NextResponse.json(
        { error: bookError?.message || "Failed to create booking" },
        { status: 500 }
      );
    }

    // 3. Insert garments
    if (payload.garments.length > 0) {
      const { data: insertedGarments, error: gErr } = await supabase
        .from("booking_garments")
        .insert(
          payload.garments.map((g) => ({
            booking_id: bookingRow.id,
            garment_type: g.garment_type,
            quantity: g.quantity,
            design_style: g.design_style || null,
            fabric_description: g.fabric_description || null,
            unit_price: g.unit_price,
            notes: g.notes || null,
          }))
        )
        .select("id, garment_type");

      if (!gErr && insertedGarments && insertedGarments.length > 0) {
        const garmentIdMap = new Map<string, string>();
        payload.garments.forEach((g, idx) => {
          if (insertedGarments[idx]) {
            garmentIdMap.set(g.id, insertedGarments[idx].id);
          }
        });

        // Save measurement profiles
        const measurementRows = payload.measurements
          .filter((m) => Object.keys(m.measurements).length > 0 || m.notes)
          .map((m) => ({
            customer_id: customerRow.id,
            booking_garment_id: garmentIdMap.get(m.garment_id) || null,
            garment_type: m.garment_type,
            measurements: m.measurements,
            custom_fields: m.custom_fields,
            notes: m.notes || null,
          }));

        if (measurementRows.length > 0) {
          await supabase.from("measurement_profiles").insert(measurementRows);
        }

        // Save garment materials
        const materialRows = payload.materials
          .map((mat) => {
            const dbGarmentId = garmentIdMap.get(mat.garment_id);
            if (!dbGarmentId) return null;
            return {
              booking_garment_id: dbGarmentId,
              inventory_item_id: mat.inventory_item_id || null,
              custom_material_name: mat.is_custom ? mat.material_name : null,
              quantity: mat.quantity,
              unit: mat.unit,
              allocation_status: mat.allocation_status,
            };
          })
          .filter((row): row is NonNullable<typeof row> => row !== null);

        if (materialRows.length > 0) {
          await supabase.from("garment_materials").insert(materialRows);
        }
      }
    }

    return NextResponse.json({ booking: bookingRow }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid booking request" },
      { status: 400 }
    );
  }
}
