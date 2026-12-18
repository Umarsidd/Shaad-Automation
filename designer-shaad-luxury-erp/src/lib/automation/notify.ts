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
 * Sends through the configured provider and records an audit row in notification_logs.
 */
export async function dispatchCustomerNotification(payload: DispatchPayload) {
  const n8nUrl = payload.eventType === "production_stage_updated"
    ? process.env.N8N_PRODUCTION_WEBHOOK_URL
    : process.env.N8N_BOOKING_WEBHOOK_URL;
  const n8nSecret = process.env.N8N_WEBHOOK_SECRET;
  const waToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const waPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const twilioAccountSid = process.env.TWILIO_ACCOUNT_SID;
  const twilioApiKeySid = process.env.TWILIO_API_KEY_SID;
  const twilioApiKeySecret = process.env.TWILIO_API_KEY_SECRET;
  const twilioWhatsAppFrom = process.env.TWILIO_WHATSAPP_FROM;
  const twilioConfig = [
    twilioAccountSid,
    twilioApiKeySid,
    twilioApiKeySecret,
    twilioWhatsAppFrom,
  ];
  const twilioConfigured = twilioConfig.every(Boolean);
  const twilioPartiallyConfigured =
    twilioConfig.some(Boolean) && !twilioConfigured;

  let status: "queued" | "sent" | "failed" = "queued";
  let errorMessage: string | null = null;

  try {
    if (twilioPartiallyConfigured) {
      status = "failed";
      errorMessage =
        "Twilio WhatsApp configuration is incomplete. Set all TWILIO_* variables.";
    } else if (
      twilioAccountSid &&
      twilioApiKeySid &&
      twilioApiKeySecret &&
      twilioWhatsAppFrom
    ) {
      const recipient = toWhatsAppAddress(payload.recipientPhone);
      const sender = toWhatsAppAddress(twilioWhatsAppFrom);

      if (!recipient || !sender) {
        status = "failed";
        errorMessage =
          "Twilio WhatsApp requires recipient and sender numbers in E.164 format.";
      } else {
        const body = new URLSearchParams({
          To: recipient,
          From: sender,
          Body: payload.messageText,
        });
        const credentials = Buffer.from(
          `${twilioApiKeySid}:${twilioApiKeySecret}`
        ).toString("base64");
        const res = await fetch(
          `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(twilioAccountSid)}/Messages.json`,
          {
            method: "POST",
            headers: {
              Authorization: `Basic ${credentials}`,
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body,
          }
        );
        status = res.ok ? "sent" : "failed";
        if (!res.ok) errorMessage = `Twilio WhatsApp API HTTP ${res.status}`;
      }
    } else if (n8nUrl) {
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
    } else {
      status = "failed";
      errorMessage = "No WhatsApp or n8n notification provider is configured.";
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

function toWhatsAppAddress(phone: string | undefined) {
  const normalized = phone
    ?.replace(/^whatsapp:/i, "")
    .replace(/[^\d+]/g, "");

  if (!normalized || !/^\+[1-9]\d{7,14}$/.test(normalized)) {
    return null;
  }

  return `whatsapp:${normalized}`;
}
