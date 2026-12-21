/* API des rappels : /api/push/subscribe | done | test | unsubscribe */
import { store, keyOf, send, json, vapid } from "../lib/push.mjs";

function validTz(tz){ try{ new Intl.DateTimeFormat("en", {timeZone: tz}); return true; }catch(e){ return false; } }

export default async (req) => {
  const action = new URL(req.url).pathname.split("/").pop();
  if (req.method === "GET" && action === "key") return json({publicKey: (await vapid()).publicKey});
  if (req.method !== "POST") return json({error: "method"}, 405);
  let body;
  try{ body = await req.json(); }catch(e){ return json({error: "json"}, 400); }
  if (JSON.stringify(body).length > 5000) return json({error: "too big"}, 413);
  const s = store();

  if (action === "subscribe"){
    const sub = body.sub;
    if (!sub || typeof sub.endpoint !== "string" || !/^https:\/\//.test(sub.endpoint) || !sub.keys) return json({error: "sub"}, 400);
    const key = keyOf(sub.endpoint);
    const prev = await s.get(key, {type: "json"}) || {};
    const rec = {
      sub,
      hour: Math.min(22, Math.max(6, Number(body.hour) || 19)),
      tz: validTz(body.tz) ? body.tz : "Europe/Budapest",
      streak: Number(body.streak) || 0,
      lastDone: typeof body.lastDone === "string" ? body.lastDone : (prev.lastDone || ""),
      goalHit: !!body.goalHit,
      sent: prev.sent || {},
      created: prev.created || new Date().toISOString()
    };
    await s.setJSON(key, rec);
    return json({ok: true});
  }

  const endpoint = body.endpoint;
  if (typeof endpoint !== "string") return json({error: "endpoint"}, 400);
  const key = keyOf(endpoint);
  const rec = await s.get(key, {type: "json"});

  if (action === "done"){
    if (!rec) return json({error: "unknown"}, 404);
    rec.lastDone = typeof body.day === "string" ? body.day : rec.lastDone;
    rec.streak = Number(body.streak) || rec.streak;
    rec.goalHit = !!body.goalHit;
    if (body.tz && validTz(body.tz)) rec.tz = body.tz;
    await s.setJSON(key, rec);
    return json({ok: true});
  }
  if (action === "test"){
    if (!rec) return json({error: "unknown"}, 404);
    const r = await send(rec, {title: "Mathis English 🔔", body: "Les rappels marchent ! À demain pour ta séance 💪", tag: "test"});
    if (r.gone) await s.delete(key);
    return json(r, r.ok ? 200 : 502);
  }
  if (action === "unsubscribe"){
    await s.delete(key);
    return json({ok: true});
  }
  return json({error: "action"}, 404);
};

export const config = { path: "/api/push/*" };
