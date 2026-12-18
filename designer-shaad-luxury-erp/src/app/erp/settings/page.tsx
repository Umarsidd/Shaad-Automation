"use client";

import { useEffect, useState } from "react";
import { Save, CheckCircle2 } from "lucide-react";
import { ErpShell } from "@/components/erp/ErpShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function SettingsPage() {
  const [shopName, setShopName] = useState("DESIGNER SHAAD");
  const [tagline, setTagline] = useState(
    "Crafted for Your Most Beautiful Moments"
  );
  const [phone, setPhone] = useState("+91 8573095963");
  const [address, setAddress] = useState("Hazratganj, Lucknow, UP");
  const [invoiceTerms, setInvoiceTerms] = useState("");
  const [whatsappEnabled, setWhatsappEnabled] = useState(true);
  const [n8nEnabled, setN8nEnabled] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d?.settings) return;
        setShopName(d.settings.shop_name || "DESIGNER SHAAD");
        setTagline(d.settings.tagline || "");
        setPhone(d.settings.phone || "");
        setAddress(d.settings.address || "");
        setInvoiceTerms(d.settings.invoice_terms || "");
        setWhatsappEnabled(Boolean(d.settings.whatsapp_notifications_enabled));
        setN8nEnabled(Boolean(d.settings.n8n_enabled));
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    const res = await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        shop_name: shopName,
        tagline,
        phone,
        address,
        invoice_terms: invoiceTerms,
        whatsapp_notifications_enabled: whatsappEnabled,
        n8n_enabled: n8nEnabled,
      }),
    });
    if (res.ok) setSaved(true);
  };

  return (
    <ErpShell title="Settings">
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <h2 className="font-luxury text-3xl font-semibold text-[#291820]">
            Showroom, Invoice &amp; Automation Settings
          </h2>
          <p className="text-sm text-[#6E565E]">
            Configure showroom branding, PDF invoice terms, WhatsApp Cloud API,
            and n8n workflow triggers.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Atelier Configuration</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Showroom Name
                  </label>
                  <Input
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Showroom Phone
                  </label>
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">
                  Tagline
                </label>
                <Input
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">
                  Address
                </label>
                <Input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">
                  Invoice Terms &amp; Footer Note
                </label>
                <Textarea
                  value={invoiceTerms}
                  onChange={(e) => setInvoiceTerms(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-2 pt-2 text-sm">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={whatsappEnabled}
                    onChange={(e) => setWhatsappEnabled(e.target.checked)}
                    className="h-4 w-4 accent-[#50101F]"
                  />
                  Enable Automated WhatsApp Cloud API Notifications
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={n8nEnabled}
                    onChange={(e) => setN8nEnabled(e.target.checked)}
                    className="h-4 w-4 accent-[#50101F]"
                  />
                  Enable n8n Workflow Webhooks
                </label>
              </div>

              {saved && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" />
                  Settings saved successfully.
                </div>
              )}

              <Button type="submit">
                <Save className="h-4 w-4" />
                Save Settings
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </ErpShell>
  );
}
