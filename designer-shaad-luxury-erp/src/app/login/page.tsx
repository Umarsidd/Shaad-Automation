"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Scissors, Loader2, ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [setupRequired, setSetupRequired] = useState(false);

  useEffect(() => {
    setSetupRequired(new URLSearchParams(window.location.search).get("setup") === "required");
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message);
        return;
      }

      router.push("/erp/bookings/new");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in. Check Supabase configuration."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#291820] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#C29A58]/40 bg-[#F8F3EA] p-8 shadow-2xl">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C29A58] bg-[#50101F] text-[#C29A58]">
            <Scissors className="h-6 w-6" />
          </div>
          <h1 className="font-luxury mt-4 text-3xl font-semibold text-[#50101F]">
            DESIGNER SHAAD
          </h1>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#7A5820]">
            Private Atelier ERP
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-8 space-y-4">
          {setupRequired && (
            <div role="alert" className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
              Staff login is unavailable until the Supabase URL and anon key are configured for this deployment.
            </div>
          )}
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#291820]">
              Staff Email
            </label>
            <Input
              type="email"
              required
              placeholder="admin@designershaad.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#291820]">
              Password
            </label>
            <Input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800">
              {error}
            </div>
          )}

          <Button type="submit" disabled={loading} className="w-full" size="lg">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing In...
              </>
            ) : (
              "Sign In to ERP"
            )}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#50101F] hover:text-[#C29A58]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Public Showroom
          </Link>
        </div>
      </div>
    </div>
  );
}
