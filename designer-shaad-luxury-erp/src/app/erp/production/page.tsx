"use client";

import { useEffect, useState } from "react";
import { Mic, MicOff, CheckCircle2 } from "lucide-react";
import { ErpShell } from "@/components/erp/ErpShell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";

const STAGES = [
  "cutting",
  "stitching",
  "embroidery",
  "finishing",
  "qc",
  "ready",
] as const;

type Stage = (typeof STAGES)[number];

interface ProductionItem {
  id: string;
  garment_label: string;
  stage: Stage;
  transcript: string | null;
  updated_at: string;
  order: {
    order_number?: string;
    promised_delivery_date?: string;
    customer?: { full_name?: string; whatsapp_number?: string };
  } | null;
}

export default function ProductionPage() {
  const [items, setItems] = useState<ProductionItem[]>([]);
  const [listeningId, setListeningId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const loadItems = () => {
    fetch("/api/production")
      .then((res) => (res.ok ? res.json() : { items: [] }))
      .then((data) => setItems(data.items || []))
      .catch(() => setItems([]));
  };

  useEffect(() => {
    loadItems();
  }, []);

  const updateStage = async (id: string, stage: Stage, transcript?: string) => {
    const res = await fetch("/api/production", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, stage, transcript }),
    });
    const data = await res.json();
    if (res.ok) {
      const delivery = data.notification?.status === "sent"
        ? " WhatsApp automation sent the update."
        : data.notification?.status === "failed"
          ? ` WhatsApp automation failed: ${data.notification.errorMessage || "provider error"}. Use the manual WhatsApp update link.`
          : "";
      setStatusMsg(`Updated stage to "${stage.toUpperCase()}".${delivery}`);
      loadItems();
    } else setStatusMsg(data.error || "Could not update production stage.");
  };

  const handleVoiceCommand = (item: ProductionItem) => {
    const SpeechRecognitionCtor =
      (window as unknown as {
        SpeechRecognition?: new () => {
          lang: string;
          start: () => void;
          onresult: (ev: {
            results: ArrayLike<ArrayLike<{ transcript: string }>>;
          }) => void;
          onerror: () => void;
          onend: () => void;
        };
        webkitSpeechRecognition?: new () => {
          lang: string;
          start: () => void;
          onresult: (ev: {
            results: ArrayLike<ArrayLike<{ transcript: string }>>;
          }) => void;
          onerror: () => void;
          onend: () => void;
        };
      }).SpeechRecognition ||
      (window as unknown as {
        webkitSpeechRecognition?: new () => {
          lang: string;
          start: () => void;
          onresult: (ev: {
            results: ArrayLike<ArrayLike<{ transcript: string }>>;
          }) => void;
          onerror: () => void;
          onend: () => void;
        };
      }).webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setStatusMsg(
        "Voice recognition is not supported in this browser. Use the stage dropdown."
      );
      return;
    }

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = "en-IN";
    setListeningId(item.id);

    recognition.onresult = (event) => {
      const spoken = event.results[0]?.[0]?.transcript?.toLowerCase() || "";
      const matchedStage = STAGES.find((s) => spoken.includes(s)) || item.stage;
      updateStage(item.id, matchedStage, spoken);
    };

    recognition.onerror = () => setListeningId(null);
    recognition.onend = () => setListeningId(null);
    recognition.start();
  };

  return (
    <ErpShell title="Production">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-luxury text-3xl font-semibold text-[#291820]">
              Garment Production &amp; Voice Updates
            </h2>
            <p className="text-sm text-[#6E565E]">
              Track every garment unit through Cutting, Stitching, Embroidery,
              Finishing, QC &amp; Ready.
            </p>
          </div>
        </div>

        {statusMsg && (
          <div className="flex items-center gap-2 rounded-xl border border-[#C29A58]/50 bg-[#FDF5E8] px-4 py-2.5 text-xs font-medium text-[#50101F]">
            <CheckCircle2 className="h-4 w-4 text-[#C29A58]" />
            {statusMsg}
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {items.length === 0 ? (
            <Card className="md:col-span-2">
              <CardContent className="py-12 text-center text-sm text-[#6E565E]">
                No garments in production yet. Confirm a booking to queue
                individual garments here.
              </CardContent>
            </Card>
          ) : (
            items.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-5 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-semibold text-[#C29A58]">
                        {item.order?.order_number || "Order"}
                      </span>
                      <h3 className="text-base font-semibold text-[#291820]">
                        {item.garment_label}
                      </h3>
                      <p className="text-xs text-[#6E565E]">
                        Client: {item.order?.customer?.full_name || "-"}
                      </p>
                    </div>
                    <Badge
                      variant={item.stage === "ready" ? "success" : "gold"}
                    >
                      {item.stage.toUpperCase()}
                    </Badge>
                  </div>

                  {item.transcript && (
                    <p className="rounded-xl bg-[#F8F3EA] px-3 py-2 text-xs italic text-[#6E565E]">
                      Voice log: &ldquo;{item.transcript}&rdquo;
                    </p>
                  )}

                  <div className="flex items-center gap-3">
                    <Select
                      value={item.stage}
                      onChange={(e) =>
                        updateStage(item.id, e.target.value as Stage)
                      }
                    >
                      {STAGES.map((st) => (
                        <option key={st} value={st}>
                          {st.toUpperCase()}
                        </option>
                      ))}
                    </Select>

                    <Button
                      type="button"
                      variant={listeningId === item.id ? "danger" : "outline"}
                      onClick={() => handleVoiceCommand(item)}
                    >
                      {listeningId === item.id ? (
                        <>
                          <MicOff className="h-4 w-4" />
                          Listening...
                        </>
                      ) : (
                        <>
                          <Mic className="h-4 w-4 text-[#50101F]" />
                          Voice Update
                        </>
                      )}
                    </Button>
                    {item.order?.customer?.whatsapp_number && (
                      <a
                        className="inline-flex items-center gap-2 rounded-xl border border-[#C29A58]/50 px-3 py-2 text-xs font-semibold text-[#50101F] hover:bg-[#F8F3EA]"
                        href={`https://wa.me/${item.order.customer.whatsapp_number.replace(/\D/g, "")}?text=${encodeURIComponent(`Namaste ${item.order.customer.full_name || ""}, your ${item.garment_label} (Order ${item.order.order_number}) is now at ${item.stage.toUpperCase()} stage. We will keep you updated. — DESIGNER SHAAD`)}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        WhatsApp update
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </ErpShell>
  );
}
