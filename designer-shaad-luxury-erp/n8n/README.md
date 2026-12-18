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

The exported workflow files are **inactive** until imported and activated in n8n. Configure the booking and production webhook URLs separately in the Next.js app:

- `N8N_BOOKING_WEBHOOK_URL=https://<your-n8n-host>/webhook/designer-shaad-booking`
- `N8N_PRODUCTION_WEBHOOK_URL=https://<your-n8n-host>/webhook/designer-shaad-production`

The production webhook is called after each garment stage change. If automatic delivery fails, staff can use the prefilled **WhatsApp update** link on the Production screen. Enabling n8n in ERP Settings alone does not activate a workflow.

## Customer order tracking setup

The customer portal at `/customer/login` uses Supabase phone OTP. Enable phone sign-in and configure an SMS provider in Supabase Auth, then apply the migration from the app directory:

```bash
npx supabase login
npx supabase link --project-ref <your-project-ref>
npx supabase db push
```

The migration creates a phone-verified order lookup and timestamped production-stage history. It does not expose the service role key to the browser.

## Staff admin login

There is no seeded admin email or password. Staff sign in with a Supabase Auth account. Create the account in Supabase Authentication, then create its `profiles` row with role `admin` using that auth user's UUID. Passwords cannot be recovered from this codebase or environment configuration; use Supabase's password reset flow for an existing account.
