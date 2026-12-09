// ExpoVidya push-notify: sends a phone notification (Web Push) to every device of one student.
// Called only by the database trigger public.ev_push_event() with the shared secret in x-ev-hook.
// Keys come from Supabase Vault through public.ev_push_config() (service role only).
// Deployed with verify_jwt = false because the database calls it, not a signed-in student.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2.49.4";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});

let cfg: { hook: string; pub: string; priv: string } | null = null;
async function config() {
  if (cfg) return cfg;
  const { data, error } = await sb.rpc("ev_push_config");
  if (error || !data?.hook || !data?.pub || !data?.priv) throw new Error("push keys missing");
  cfg = data;
  webpush.setVapidDetails("mailto:hello@expovidya.com", data.pub, data.priv);
  return cfg;
}

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method !== "POST") return json(405, { error: "POST only" });
  let c;
  try { c = await config(); } catch (_) { return json(500, { error: "not configured" }); }
  if (req.headers.get("x-ev-hook") !== c.hook) return json(401, { error: "unauthorized" });

  let p: { to?: string; title?: string; body?: string; url?: string; tag?: string };
  try { p = await req.json(); } catch (_) { return json(400, { error: "bad json" }); }
  if (!p.to) return json(400, { error: "missing to" });

  const { data: subs, error } = await sb.from("push_subscriptions")
    .select("id, endpoint, p256dh, auth").eq("user_id", p.to);
  if (error) return json(500, { error: error.message });

  const payload = JSON.stringify({
    title: String(p.title || "ExpoVidya").slice(0, 80),
    body: String(p.body || "").slice(0, 180),
    url: String(p.url || "#notifications").slice(0, 100),
    tag: String(p.tag || "ev").slice(0, 60),
  });

  let sent = 0, gone = 0, failed = 0;
  await Promise.all((subs || []).map(async (s) => {
    try {
      await webpush.sendNotification(
        { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
        payload,
        { TTL: 60 * 60 * 24, urgency: "high" },
      );
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) { // phone unsubscribed or app removed: forget it
        await sb.from("push_subscriptions").delete().eq("id", s.id);
        gone++;
      } else failed++;
    }
  }));
  return json(200, { sent, gone, failed });
});
