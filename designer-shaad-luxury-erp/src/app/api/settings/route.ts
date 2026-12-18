import { NextResponse } from "next/server";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      settings: {
        shop_name: "DESIGNER SHAAD",
        tagline: "Crafted for Your Most Beautiful Moments",
        phone: "+91 8573095963",
        address: "Hazratganj, Lucknow, UP",
        invoice_terms:
          "50% advance required at booking. Complimentary first fitting alteration within 14 days of delivery.",
        whatsapp_notifications_enabled: true,
        n8n_enabled: true,
      },
    });
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from("shop_settings")
    .select("*")
    .eq("id", 1)
    .single();

  return NextResponse.json({ settings: data });
}

export async function PATCH(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase not configured" },
      { status: 503 }
    );
  }

  const body = await request.json();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("shop_settings")
    .upsert({ id: 1, ...body, updated_at: new Date().toISOString() })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ settings: data });
}
