# DESIGNER SHAAD — n8n Automation Setup

Import these two workflows into your n8n instance (`Workflows → Import from File`):

1. **`booking-confirmation-whatsapp.json`**
   - Webhook path: `/webhook/designer-shaad-booking`
   - Triggered automatically by `POST /api/bookings/[id]/confirm`.
   - Verifies `x-shaad-secret`, sends a WhatsApp Cloud API confirmation message to the customer, and acknowledges back to `/api/webhooks/n8n`.

2. **`production-stage-whatsapp.json`**
   - Webhook path: `/webhook/designer-shaad-production`
   - Triggered by `PATCH /api/production` when a garment moves to `ready` (or any configured stage).

## Required n8n Environment Variables
- `N8N_WEBHOOK_SECRET` (must match `.env.local` in the Next.js app)
- `WHATSAPP_PHONE_NUMBER_ID`
- `WHATSAPP_ACCESS_TOKEN`
- `APP_BASE_URL` (e.g. `https://your-domain.vercel.app`)
