import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const webhookUrl = process.env.MAKE_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { ok: false, error: "MAKE_WEBHOOK_URL is not set" },
      { status: 500 },
    );
  }

  let payload: unknown = null;
  try {
    payload = await req.json();
  } catch {
    payload = null;
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        source: "stitch_my-app",
        event: "start_journey",
        timestamp: new Date().toISOString(),
        payload,
      }),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return NextResponse.json(
        { ok: false, error: "Webhook request failed", status: res.status, body: text },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "Webhook request threw", detail: err instanceof Error ? err.message : String(err) },
      { status: 502 },
    );
  }
}

