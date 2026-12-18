"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type Order = { order_id: string; order_number: string; order_status: string; promised_delivery_date: string | null; created_at: string; production_items: Array<{ garment_label: string; stage: string; updated_at: string; timeline: Array<{ stage: string; created_at: string }> }> };
const stages = ["cutting", "stitching", "embroidery", "finishing", "qc", "ready"];

export default function CustomerOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("/api/customer/orders", { cache: "no-store" }).then(async (r) => {
      const body = await r.json();
      if (r.status === 401) { window.location.assign("/customer/login"); return; }
      if (!r.ok) throw new Error(body.error || "Could not load orders.");
      setOrders(body.orders || []);
    }).catch((e: unknown) => setError(e instanceof Error ? e.message : "Could not load orders."))
      .finally(() => setLoading(false));
  }, []);
  const signOut = async () => { await createClient().auth.signOut(); window.location.assign("/customer/login"); };
  return <main className="min-h-screen bg-[#F8F3EA] px-5 py-10"><div className="mx-auto max-w-4xl space-y-6">
    <header className="flex items-center justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C29A58]">Designer Shaad</p><h1 className="font-luxury mt-1 text-3xl font-semibold text-[#50101F]">My orders</h1></div><button className="text-sm text-[#50101F] underline" onClick={() => void signOut()}>Sign out</button></header>
    {error && <p role="alert" className="rounded-xl bg-rose-50 p-4 text-sm text-rose-800">{error}</p>}
    {loading ? <p className="py-10 text-center text-sm text-[#6E565E]">Loading your orders...</p> : !error && orders.length === 0 ? <Card><CardContent className="py-12 text-center text-sm text-[#6E565E]">No orders are linked to this verified WhatsApp number yet. Contact the showroom if you expected an order here.</CardContent></Card> : <div className="space-y-4">{orders.map((order) => <Card key={order.order_id}><CardContent className="space-y-4 p-5 sm:p-7"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs text-[#C29A58]">ORDER</p><h2 className="text-xl font-semibold text-[#50101F]">{order.order_number}</h2></div><Badge variant="gold">{order.order_status.replaceAll("_", " ")}</Badge></div><p className="text-sm text-[#6E565E]">Estimated delivery: {order.promised_delivery_date || "To be confirmed"}</p>
      {order.production_items.map((item, index) => <div key={`${item.garment_label}-${index}`} className="rounded-xl bg-[#F8F3EA] p-4"><div className="flex justify-between gap-3 text-sm"><strong>{item.garment_label}</strong><span className="font-semibold capitalize text-[#50101F]">{item.stage}</span></div><div className="mt-3 grid grid-cols-6 gap-1" aria-label={`Production progress: ${item.stage}`} title={`Current stage: ${item.stage}`}>{stages.map((stage) => <div key={stage} className={`h-1.5 rounded-full ${stages.indexOf(item.stage) >= stages.indexOf(stage) ? "bg-[#C29A58]" : "bg-[#E5D9C5]"}`}/>)}</div><p className="mt-2 text-[10px] capitalize text-[#6E565E]">{stages.join(" · ")}</p><ol className="mt-4 space-y-2 border-l border-[#C29A58]/50 pl-3">{(item.timeline || []).map((entry, eventIndex) => <li key={`${entry.stage}-${entry.created_at}-${eventIndex}`} className="text-xs"><span className="font-medium capitalize text-[#50101F]">{entry.stage}</span><span className="ml-2 text-[#6E565E]">{new Date(entry.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</span></li>)}</ol></div>)}
    </CardContent></Card>)}</div>}
    <Link href="/" className="block text-center text-xs text-[#50101F] underline">Back to showroom</Link>
  </div></main>;
}
