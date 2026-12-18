import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const secret = process.env.N8N_WEBHOOK_SECRET;
  const incomingSecret = request.headers.get("x-shaad-secret");

  if (!secret || incomingSecret !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  return NextResponse.json({ acknowledged: true, event: body?.eventType || "ok" });
}
