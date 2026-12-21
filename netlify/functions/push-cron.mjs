/* Toutes les heures : envoie le rappel à l'heure choisie (et un dernier à 21 h) si la séance du jour n'est pas faite */
import { store, send, local } from "../lib/push.mjs";

const FIRST = [
  s => s > 1 ? {title: `🔥 ${s} jours de série !`, body: "Ne casse pas ta série : une petite leçon et c'est bon."} : {title: "C'est l'heure de l'anglais 🇬🇧", body: "10 minutes aujourd'hui, et tu parles mieux demain."},
  () => ({title: "G'day mate! 🦘", body: "Ta séance d'anglais t'attend. L'Australie se prépare maintenant."}),
  () => ({title: "Ready for today's lesson? 💪", body: "Une leçon + 5 minutes d'oral, c'est tout ce qu'il faut."}),
  s => ({title: "Petit rappel ✏️", body: s > 1 ? `Tu es à ${s} jours de suite. On continue ?` : "Lance une leçon, ça prend 5 minutes."}),
  () => ({title: "Speak up! 🎙️", body: "Fais au moins un exercice d'oral aujourd'hui."})
];
const LAST = s => s > 1
  ? {title: `😱 Ta série de ${s} jours est en danger`, body: "Plus que quelques heures pour la sauver. Une leçon suffit !"}
  : {title: "Dernier appel 🦘", body: "Il reste quelques heures pour faire ta séance d'aujourd'hui."};

export default async () => {
  const s = store();
  const {blobs} = await s.list();
  let sent = 0, removed = 0;
  for (const b of blobs){
    const rec = await s.get(b.key, {type: "json"});
    if (!rec || !rec.sub) continue;
    const now = local(rec.tz);
    if (rec.lastDone === now.day) continue;
    const streak = rec.lastDone && daysBetween(rec.lastDone, now.day) === 1 ? rec.streak : 0;
    rec.sent = rec.sent || {};
    let payload = null, slot = null;
    if (now.hour === rec.hour && rec.sent.first !== now.day){ payload = FIRST[Math.floor(Math.random() * FIRST.length)](streak); slot = "first"; }
    else if (now.hour === 21 && rec.hour < 21 && rec.sent.last !== now.day){ payload = LAST(streak); slot = "last"; }
    if (!payload) continue;
    const r = await send(rec, Object.assign(payload, {tag: "daily", url: "./"}));
    if (r.gone){ await s.delete(b.key); removed++; continue; }
    if (r.ok){ rec.sent[slot] = now.day; await s.setJSON(b.key, rec); sent++; }
  }
  console.log(`rappels envoyés: ${sent}, abonnements supprimés: ${removed}`);
};

function daysBetween(a, b){
  const pa = a.split("-").map(Number), pb = b.split("-").map(Number);
  return Math.round((Date.UTC(pb[0], pb[1]-1, pb[2]) - Date.UTC(pa[0], pa[1]-1, pa[2])) / 864e5);
}

export const config = { schedule: "0 * * * *" };
