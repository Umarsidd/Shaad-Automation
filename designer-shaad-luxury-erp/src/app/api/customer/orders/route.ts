import { NextResponse } from "next/server";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Customer order tracking is not configured." }, { status: 503 });
  }
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user?.phone) {
    return NextResponse.json({ error: "Sign in with your WhatsApp phone number to view orders." }, { status: 401 });
  }
  const { data, error } = await supabase.rpc("customer_order_tracking");
  if (error) return NextResponse.json({ error: "Unable to load orders. Apply the customer tracking migration and try again." }, { status: 503 });
  return NextResponse.json({ orders: data || [] });
}
