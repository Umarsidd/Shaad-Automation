import { createAdminClient, isSupabaseConfigured } from "@/lib/supabase/server";

interface DispatchPayload {
  eventType: "booking_confirmed" | "production_stage_updated";
  recipientPhone: string;
  customerName: string;
  orderNumber: string;
  messageText: string;
  metadata?: Record<string, unknown>;
}

/**
 * Server-only notification dispatcher.
 * Sends event to n8n webhook AND/OR Meta WhatsApp Cloud API if configured,
 * and records an audit row in notification_logs.
 */
export async function dispatchCustomerNotification(payload: DispatchPayload) {
  const n8nUrl = process.env.N8N_BOOKING_WEBHOOK_URL;
  const n8nSecret = process.env.N8N_WEBHOOK_SECRET;
  const waToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const waPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  let status: "queued" | "sent" | "failed" = "queued";
  let errorMessage: string | null = null;

  try {
    if (n8nUrl) {
      const res = await fetch(n8nUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(n8nSecret ? { "x-shaad-secret": n8nSecret } : {}),
        },
        body: JSON.stringify(payload),
      });
      status = res.ok ? "sent" : "failed";
      if (!res.ok) errorMessage = `n8n HTTP ${res.status}`;
    } else if (waToken && waPhoneId) {
      const cleanPhone = payload.recipientPhone.replace(/[^\d]/g, "");
      const res = await fetch(
        `https://graph.facebook.com/v20.0/${waPhoneId}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${waToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: cleanPhone,
            type: "text",
            text: { body: payload.messageText },
          }),
        }
      );
      status = res.ok ? "sent" : "failed";
      if (!res.ok) errorMessage = `WhatsApp API HTTP ${res.status}`;
    }
  } catch (err) {
    status = "failed";
    errorMessage = err instanceof Error ? err.message : "Dispatch error";
  }

  if (isSupabaseConfigured() && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const admin = createAdminClient();
      await admin.from("notification_logs").insert({
        event_type: payload.eventType,
        recipient_phone: payload.recipientPhone,
        payload,
        status,
        error_message: errorMessage,
      });
    } catch {
      // Do not fail primary booking flow if log insert fails
    }
  }

  return { status, errorMessage };
}
