import webpush from "web-push";
import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";

export function store(){ return getStore("push-subs"); }
export function keyOf(endpoint){ return crypto.createHash("sha256").update(String(endpoint)).digest("hex").slice(0, 40); }

let ready = false;
export function setup(){
  if (ready) return;
  const pub = process.env.VAPID_PUBLIC_KEY, priv = process.env.VAPID_PRIVATE_KEY;
  if (!pub || !priv) throw new Error("VAPID keys missing");
  webpush.setVapidDetails(process.env.VAPID_SUBJECT || "mailto:mathis-english@example.com", pub, priv);
  ready = true;
}
export async function send(rec, payload){
  setup();
  try{
    await webpush.sendNotification(rec.sub, JSON.stringify(payload), {TTL: 6 * 3600, urgency: "normal"});
    return {ok: true};
  }catch(err){
    return {ok: false, gone: err && (err.statusCode === 404 || err.statusCode === 410), status: err && err.statusCode};
  }
}
export function local(tz, date = new Date()){
  const f = new Intl.DateTimeFormat("en-CA", {timeZone: tz || "Europe/Budapest", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23"});
  const p = Object.fromEntries(f.formatToParts(date).map(x => [x.type, x.value]));
  return {day: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour)};
}
export function json(data, status = 200){
  return new Response(JSON.stringify(data), {status, headers: {"Content-Type": "application/json", "Cache-Control": "no-store"}});
}
