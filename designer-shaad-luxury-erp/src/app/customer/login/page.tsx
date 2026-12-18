"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CustomerLoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [token, setToken] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const normalizePhone = (value: string) => {
    const digits = value.replace(/\D/g, "");
    return digits.length === 10 ? `+91${digits}` : `+${digits}`;
  };
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setError(null);
    const supabase = createClient();
    if (!sent) {
      const { error: authError } = await supabase.auth.signInWithOtp({ phone: normalizePhone(phone) });
      if (authError) setError(authError.message);
      else setSent(true);
    } else {
      const { error: authError } = await supabase.auth.verifyOtp({ phone: normalizePhone(phone), token, type: "sms" });
      if (authError) setError(authError.message);
      else router.push("/customer/orders");
    }
    setBusy(false);
  };
  return <main className="flex min-h-screen items-center justify-center bg-[#F8F3EA] px-5"><section className="w-full max-w-md rounded-3xl border border-[#C29A58]/40 bg-white p-8 shadow-xl">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C29A58]">Designer Shaad</p>
    <h1 className="font-luxury mt-2 text-3xl font-semibold text-[#50101F]">Track your order</h1>
    <p className="mt-2 text-sm text-[#6E565E]">Sign in with the WhatsApp number used for your booking. We will send a one-time code.</p>
    <form className="mt-6 space-y-4" onSubmit={submit}>
      <label className="block text-xs font-semibold text-[#291820]">WhatsApp phone number<Input required type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98XXXXXXXX" disabled={sent}/></label>
      {sent && <label className="block text-xs font-semibold text-[#291820]">One-time code<Input required inputMode="numeric" autoComplete="one-time-code" value={token} onChange={(e) => setToken(e.target.value)} placeholder="Enter the code"/></label>}
      {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
      <Button className="w-full" disabled={busy}>{busy ? "Please wait..." : sent ? "Verify & view orders" : "Send sign-in code"}</Button>
    </form>
    <Link className="mt-5 block text-center text-xs text-[#50101F] underline" href="/">Back to showroom</Link>
  </section></main>;
}
