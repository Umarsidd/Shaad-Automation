This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Twilio WhatsApp Sandbox

Booking confirmations and production-ready updates can be sent through Twilio.
For Sandbox testing, configure these server-only variables in `.env.local`:

```text
TWILIO_ACCOUNT_SID=AC...
TWILIO_API_KEY_SID=SK...
TWILIO_API_KEY_SECRET=your-rotated-api-key-secret
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
```

Create a Twilio API key in the Console and use its secret; do not use or commit
the account auth token. Add each test recipient to the Twilio WhatsApp Sandbox
by having them send its join code before testing. The recipient number must be
in E.164 format (for example, `+919876543210`). When all `TWILIO_*` variables
are set, Twilio is used instead of the configured n8n or Meta provider. If no
Twilio variables are set, the existing provider fallback behavior is unchanged.
Sandbox recipients must have joined before messages can be delivered. For
production, use an approved WhatsApp sender and follow Twilio/WhatsApp template
and opt-in requirements.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
