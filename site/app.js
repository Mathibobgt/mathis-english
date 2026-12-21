/* Mathis English 2 — moteur de l'appli (chemin, exercices, oral, cours, profil, rappels) */
(function(){
'use strict';

const VAPID_PUBLIC = "BKuwnqy28O7KwEXX8a6c4YMcSS0x7BvU78c2w_fPYGjkdgsmLdxd8NmtIBQ928zQNO-_1sfHLmyhH1coWGF9-xE";
const ME = window.ME;
const UNITS = ME.units;
const FICHES = ME.fiches;
const SOUNDS = ME.sounds;

const SECTIONS = [
  {n:1, name:"Les bases", em:"🧱", color:"#20B26B", dark:"#178A52"},
  {n:2, name:"Raconter le passé", em:"⏪", color:"#2F7BF5", dark:"#1E5CC4"},
  {n:3, name:"Futur et nuances", em:"🚀", color:"#8B5CF6", dark:"#6A3FD6"},
  {n:4, name:"Objectif Australie", em:"🦘", color:"#F08A00", dark:"#B96800"},
  {n:5, name:"Films et oral naturel", em:"🎬", color:"#E0428F", dark:"#B02A6E"}
];
const NODES = [
  {em:"⭐", label:"Découverte"},
  {em:"✏️", label:"Entraînement"},
  {em:"🎧", label:"Écoute et écriture"},
  {em:"💬", label:"Conversation"}
];
const ZIG = [0,-56,-78,-44,0,44,78,56];
const INTERVALS = [0,1,3,7,14,30,60];
const GOALS = [[10,"Tranquille · 5 min"],[20,"Régulier · 10 min"],[40,"Sérieux · 20-30 min"],[60,"Intense · 40 min"]];
const PRAISE = ["Excellent !","Nickel !","Great job!","Bien joué !","Parfait !","Nice one!","Top !","Spot on!"];

/* ------------------------------------------------------------------ */
/* Outils                                                              */
/* ------------------------------------------------------------------ */
const $ = s => document.querySelector(s);
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function fmt(s){ return esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/==(.+?)==/g,"<mark>$1</mark>").replace(/\*(.+?)\*/g,"<i>$1</i>"); }
function plain(s){ return String(s).replace(/\*\*|==|\*/g,"").replace(/\s+/g," ").trim(); }
function first(s){ return String(s).split("|")[0]; }
function alts(s){ return String(s).split("|"); }
function shuffle(a){ a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pick(a){ return a[Math.floor(Math.random() * a.length)]; }
function take(a, n){ return shuffle(a).slice(0, n); }
function pad(n){ return String(n).padStart(2,"0"); }
function dstr(d){ return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()); }
function today(){ return dstr(new Date()); }
function addDays(s, n){ const p = s.split("-").map(Number); const d = new Date(p[0], p[1]-1, p[2]); d.setDate(d.getDate()+n); return dstr(d); }
function daysBetween(a, b){ const pa = a.split("-").map(Number), pb = b.split("-").map(Number); return Math.round((new Date(pb[0],pb[1]-1,pb[2]) - new Date(pa[0],pa[1]-1,pa[2])) / 864e5); }
function unitById(id){ return UNITS.find(u => u.id === id); }
function secOf(u){ return SECTIONS.find(s => s.n === u.sec); }
function unitsOf(n){ return UNITS.filter(u => u.sec === n); }
function ficheById(id){ return FICHES.find(f => f.id === id); }
function toast(msg){ const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }
function isStandalone(){ return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true; }

/* ---- comparaison des réponses ---- */
const NUMS = ["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
const TENS = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
function numWord(n){ n = Number(n); if (n < 20) return NUMS[n]; if (n < 100) return TENS[Math.floor(n/10)] + (n % 10 ? " " + NUMS[n % 10] : ""); return String(n); }
function basic(s){
  return String(s || "").toLowerCase()
    .replace(/[’‘`´]/g,"'").replace(/[“”«»"]/g,"")
    .replace(/(\d+):(\d\d)/g, (m,h,mi) => numWord(h) + (mi === "00" ? "" : " " + numWord(mi)))
    .replace(/\$(\d+)/g, "$1 dollars").replace(/(\d+)\s?%/g, "$1 percent")
    .replace(/\b(\d{1,2})\b/g, (m) => numWord(m))
    .replace(/-/g," ").replace(/[.,!?;:()…]/g," ")
    .replace(/\s+/g," ").trim();
}
const NT = {"don't":"do not","doesn't":"does not","didn't":"did not","isn't":"is not","aren't":"are not","wasn't":"was not","weren't":"were not","haven't":"have not","hasn't":"has not","hadn't":"had not","can't":"can not","cannot":"can not","won't":"will not","wouldn't":"would not","shouldn't":"should not","couldn't":"could not","mustn't":"must not","needn't":"need not","ain't":"is not","let's":"let us","gonna":"going to","wanna":"want to","gotta":"got to"};
function expandOnce(s, sForm, dForm){
  return s.split(" ").map(w => {
    if (NT[w]) return NT[w];
    let m;
    if ((m = w.match(/^(\w+)'m$/))) return m[1] + " am";
    if ((m = w.match(/^(\w+)'re$/))) return m[1] + " are";
    if ((m = w.match(/^(\w+)'ve$/))) return m[1] + " have";
    if ((m = w.match(/^(\w+)'ll$/))) return m[1] + " will";
    if ((m = w.match(/^(\w+)'d$/))) return m[1] + " " + dForm;
    if ((m = w.match(/^(i|you|he|she|it|we|they|that|what|where|who|there|here|how|when|why|this|everything|nothing|something|everyone|nobody|somebody)'s$/))) return m[1] + " " + sForm;
    return w;
  }).join(" ");
}
function variants(s){
  const b = basic(s);
  const out = new Set([b]);
  ["is","has"].forEach(sf => ["would","had"].forEach(df => out.add(expandOnce(b, sf, df))));
  return Array.from(out);
}
function lev(a, b){
  if (a === b) return 0;
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({length:n+1}, (_, j) => j);
  for (let i = 1; i <= m; i++){
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j-1] + 1, prev[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
/* renvoie {ok, typo, best} */
const CONFUSABLE = ["than","that","then","though","through","trough","thought","tough","quite","quiet","lose","loose","there","their","where","were","which","witch","advice","advise","raise","rise","rises","raises","lend","borrow","since","for"];
function typoOk(x, v){
  if (x === v) return 0;
  if (v.length < 5 || x.length < 4) return -1;
  if (x.startsWith(v) || v.startsWith(x) || x.endsWith(v) || v.endsWith(x)) return -1;
  if (CONFUSABLE.indexOf(x) >= 0 || CONFUSABLE.indexOf(v) >= 0) return -1;
  const d = lev(x, v);
  return d <= 1 ? d : -1;
}
function checkText(input, answers, strict){
  const iv = variants(input);
  const av = []; answers.forEach(a => variants(a).forEach(v => av.push([v, a])));
  for (const x of iv) for (const [v, a] of av) if (x === v) return {ok:true, typo:false, best:a};
  if (strict) return {ok:false, typo:false, best:answers[0]};
  for (const x of iv){
    const xw = x.split(" ");
    for (const [v, a] of av){
      const vw = v.split(" ");
      if (vw.length !== xw.length) continue;
      let tot = 0, bad = false;
      for (let i = 0; i < vw.length; i++){
        const d = typoOk(xw[i], vw[i]);
        if (d < 0){ bad = true; break; }
        tot += d;
      }
      if (!bad && tot <= 2) return {ok:true, typo:true, best:a};
    }
  }
  return {ok:false, typo:false, best:answers[0]};
}
function checkFr(input, answers){
  const n = s => String(s).toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.,!?;:«»"…]/g," ").replace(/\s+/g," ").trim();
  const x = n(input);
  for (const a of answers) if (n(a) === x) return {ok:true, best:a};
  return {ok:false, best:answers[0]};
}
/* parole : correspondance souple mot à mot */
function speechScore(target, heard){
  const disp = first(target).split(/\s+/).filter(w => /[a-z0-9]/i.test(w));
  const hv = variants(heard).join(" ").split(" ");
  const bag = new Set(hv);
  const marks = disp.map(w => {
    const parts = variants(w).map(v => v.split(" "));
    return parts.some(p => p.every(t => t && (bag.has(t) || (t.length >= 5 && hv.some(h => lev(h, t) <= 1)))));
  });
  const ok = marks.filter(Boolean).length;
  return {ratio: disp.length ? ok / disp.length : 0, words: disp, marks};
}

/* ------------------------------------------------------------------ */
/* État                                                                */
/* ------------------------------------------------------------------ */
const LS = "me2-state";
function blank(){
  return {v:2, created:today(), xp:0, days:{}, streak:{count:0, last:""}, best:0, goal:40, nodes:{}, srs:{},
    voice:"en-AU", slow:0.6, sound:true, sec:1, oral:{secs:0, items:0}, push:{on:false, hour:19, endpoint:null}, lessons:0, perfect:0, srBroken:false};
}
function lsGet(k){ try{ return JSON.parse(localStorage.getItem(k) || "null"); }catch(e){ return null; } }
function lsSet(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
let state = Object.assign(blank(), lsGet(LS) || {});
function save(){ lsSet(LS, state); }

/* reprise de l'ancienne appli (v1) */
(function migrate(){
  if (state.migrated) return;
  const old = lsGet("mathis-english-v1");
  if (old && old.lessons){
    const map = {l1:"u1", l2:"u2", l3:"u3", l4:"u4", c1:"u23", c2:"u24"};
    Object.keys(map).forEach(k => {
      if (old.lessons[k] && old.lessons[k].passed && unitById(map[k])) for (let i = 0; i < 4; i++) state.nodes[map[k]+":"+i] = {done:1, at:today()};
    });
    if (old.streak && old.streak.count && old.streak.last){
      const gap = daysBetween(old.streak.last, today());
      if (gap <= 1){ state.streak = {count: old.streak.count, last: old.streak.last}; }
    }
  }
  state.migrated = true; save();
})();

function streakNow(){
  const s = state.streak; if (!s.last) return 0;
  const g = daysBetween(s.last, today());
  return g <= 1 ? s.count : 0;
}
function xpToday(){ return state.days[today()] || 0; }
function addXp(n){
  const t = today();
  const before = xpToday();
  state.days[t] = before + n;
  state.xp += n;
  if (state.streak.last !== t){
    const g = state.streak.last ? daysBetween(state.streak.last, t) : 99;
    state.streak.count = g === 1 ? state.streak.count + 1 : 1;
    state.streak.last = t;
  }
  state.best = Math.max(state.best || 0, state.streak.count);
  save();
  pushDone();
}

/* ---- répétition espacée ---- */
function srsHit(id, ok){
  if (!id) return;
  const r = state.srs[id] || {b:0, due:today(), n:0, e:0};
  r.n++;
  if (ok){ r.b = Math.min(r.b + 1, INTERVALS.length - 1); r.due = addDays(today(), INTERVALS[r.b]); }
  else { r.e++; r.b = Math.max(0, r.b - 2); r.due = today(); }
  state.srs[id] = r;
}
function dueIds(){
  const t = today();
  return Object.keys(state.srs).filter(id => state.srs[id].due <= t && itemExists(id)).sort((a, b) => state.srs[a].due < state.srs[b].due ? -1 : 1);
}
function itemExists(id){ const p = id.split(":"); const u = unitById(p[0]); if (!u) return false; const arr = {s:u.sents, g:u.gram, w:u.words, f:u.fix, c:u.gapt}[p[1]]; return !!(arr && arr[Number(p[2])]); }
function wordsKnown(){ return Object.keys(state.srs).filter(id => /:w:/.test(id) && state.srs[id].b >= 1).length; }
function sentsKnown(){ return Object.keys(state.srs).filter(id => /:s:/.test(id) && state.srs[id].b >= 1).length; }

/* ---- progression du chemin ---- */
function nodeDone(u, k){ return !!state.nodes[u.id+":"+k]; }
function unitDone(u){ return [0,1,2,3].every(k => nodeDone(u, k)); }
function unitStarted(u){ return [0,1,2,3].some(k => nodeDone(u, k)); }
function nodeOpen(u, k){
  if (k > 0) return nodeDone(u, k - 1);
  const list = unitsOf(u.sec); const i = list.indexOf(u);
  return i === 0 || unitDone(list[i - 1]);
}
function currentNode(sec){
  for (const u of unitsOf(sec)) for (let k = 0; k < 4; k++) if (!nodeDone(u, k) && nodeOpen(u, k)) return {u, k};
  return null;
}
function unitsDoneCount(){ return UNITS.filter(unitDone).length; }

/* ------------------------------------------------------------------ */
/* Voix et sons                                                        */
/* ------------------------------------------------------------------ */
const TTS = ("speechSynthesis" in window) && typeof window.SpeechSynthesisUtterance === "function";
let voices = [];
function loadVoices(){ try{ voices = window.speechSynthesis.getVoices() || []; }catch(e){ voices = []; } }
if (TTS){ loadVoices(); try{ window.speechSynthesis.addEventListener("voiceschanged", loadVoices); }catch(e){} }
function voiceFor(lang){
  const L = lang.toLowerCase().replace("_","-");
  const m = voices.filter(v => v.lang.toLowerCase().replace("_","-") === L);
  const nice = m.find(v => /enhanced|premium|natural/i.test(v.name));
  return nice || m[0] || voices.find(v => /^en/i.test(v.lang)) || null;
}
function speak(t, slow, onend){
  if (!TTS) { if (onend) onend(); return; }
  try{
    const u = new SpeechSynthesisUtterance(plain(first(t)).replace(/["«»]/g,""));
    const v = voiceFor(state.voice);
    u.lang = v ? v.lang : state.voice;
    if (v) u.voice = v;
    u.rate = slow ? state.slow : 0.95;
    if (onend) u.onend = onend;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }catch(e){ if (onend) onend(); }
}
let actx = null;
function beep(kind){
  if (!state.sound) return;
  try{
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = kind === "good" ? [[660,0],[880,.09]] : kind === "bad" ? [[220,0],[180,.12]] : [[523,0],[659,.1],[784,.2],[1046,.3]];
    notes.forEach(([f, t]) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = kind === "bad" ? "square" : "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, actx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(kind === "bad" ? 0.05 : 0.18, actx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + t + 0.18);
      o.connect(g); g.connect(actx.destination); o.start(actx.currentTime + t); o.stop(actx.currentTime + t + 0.2);
    });
  }catch(e){}
}

/* ---- reconnaissance vocale / enregistrement ---- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
function canRecognize(){ return !!SR && !state.srBroken; }
let rec = null, recBusy = false;
function stopListening(){ try{ if (rec) rec.stop(); }catch(e){} }
function listen(opts){
  /* opts: {continuous, onText(text, final), onEnd(text), onError(code)} */
  if (!SR) { opts.onError && opts.onError("unsupported"); return; }
  try{ if (rec) rec.abort(); }catch(e){}
  let finalText = "", interim = "", ended = false;
  const r = new SR();
  rec = r; recBusy = true;
  r.lang = "en-US"; r.interimResults = true; r.continuous = !!opts.continuous; r.maxAlternatives = 1;
  r.onresult = ev => {
    interim = "";
    for (let i = ev.resultIndex; i < ev.results.length; i++){
      const res = ev.results[i];
      if (res.isFinal) finalText += (finalText ? " " : "") + res[0].transcript.trim();
      else interim += res[0].transcript;
    }
    opts.onText && opts.onText((finalText + " " + interim).trim(), false);
  };
  r.onerror = ev => {
    const c = ev.error || "error";
    if (c === "not-allowed" || c === "service-not-allowed"){ state.srBroken = true; save(); }
    if (c !== "no-speech" && c !== "aborted") { ended = true; recBusy = false; opts.onError && opts.onError(c); }
  };
  r.onend = () => {
    if (ended) return; ended = true; recBusy = false;
    opts.onEnd && opts.onEnd((finalText + " " + interim).trim());
  };
  try{ r.start(); }catch(e){ recBusy = false; opts.onError && opts.onError("start"); }
}
let media = null;
async function recordStart(){
  const stream = await navigator.mediaDevices.getUserMedia({audio:true});
  const chunks = [];
  const mr = new MediaRecorder(stream);
  mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  media = {mr, stream, chunks, url:null};
  mr.start();
}
function recordStop(){
  return new Promise(res => {
    if (!media) return res(null);
    const m = media;
    m.mr.onstop = () => { m.stream.getTracks().forEach(t => t.stop()); const blob = new Blob(m.chunks, {type: m.mr.mimeType || "audio/mp4"}); m.url = URL.createObjectURL(blob); res(m.url); };
    try{ m.mr.stop(); }catch(e){ res(null); }
  });
}
function canRecord(){ return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder); }

/* ------------------------------------------------------------------ */
/* Génération des exercices                                            */
/* ------------------------------------------------------------------ */
function sentItems(u){ return u.sents.map((s, i) => ({id:u.id+":s:"+i, en:s[0], fr:s[1], u})); }
function gramItems(u){ return (u.gram || []).map((g, i) => ({id:u.id+":g:"+i, q:g[0], a:g[1], wrong:alts(g[2]), why:g[3] || "", title:g[4] || "", u})); }
function gaptItems(u){ return (u.gapt || []).map((g, i) => ({id:u.id+":c:"+i, q:g[0], hint:g[1], a:alts(g[2]), why:g[3] || "", u})); }
function wordItems(u){ return (u.words || []).map((w, i) => ({id:u.id+":w:"+i, en:w[0], fr:w[1], u})); }
function fixItems(u){ return (u.fix || []).map((f, i) => ({id:u.id+":f:"+i, bad:f[0], good:f[1], why:f[2] || "", instr:f[3] || "", u})); }
function tok(s){ return first(s).replace(/[.,!?;:"«»…]/g," ").split(/\s+/).filter(Boolean); }
function distractors(answerTokens, pool, n){
  const have = new Set(answerTokens.map(w => w.toLowerCase()));
  const cand = [];
  pool.forEach(s => tok(s).forEach(w => { if (!have.has(w.toLowerCase()) && !cand.some(c => c.toLowerCase() === w.toLowerCase())) cand.push(w); }));
  return take(cand, n);
}
function poolEn(u){ return u.sents.map(s => s[0]).concat((u.words || []).map(w => w[0])); }
function poolFr(u){ return u.sents.map(s => s[1]); }

const B = {
  gram(g){ return {type:"gram", id:g.id, q:g.q, a:g.a, opts:shuffle([g.a].concat(g.wrong)), why:g.why, title:g.title}; },
  gapt(g){ return {type:"gapt", id:g.id, q:g.q, hint:g.hint, a:g.a, why:g.why}; },
  choose(f){
    if (f.instr) return B.fixtype(f);
    return {type:"choose", id:f.id, title:"Quelle phrase est correcte ?", a:f.good, opts:shuffle([f.good, f.bad]), why:f.why};
  },
  fixtype(f){ return {type:"fixtype", id:f.id, q:f.bad, a:alts(f.good), why:f.why, instr:f.instr}; },
  tilesEn(s){ const t = tok(s.en); return {type:"tiles", dir:"en", id:s.id, prompt:first(s.fr), say:null, answers:alts(s.en), tiles:shuffle(t.concat(distractors(t, poolEn(s.u), t.length > 6 ? 4 : 3)))}; },
  tilesFr(s){ const t = tok(s.fr); return {type:"tiles", dir:"fr", id:s.id, prompt:first(s.en), say:first(s.en), answers:alts(s.fr), tiles:shuffle(t.concat(distractors(t, poolFr(s.u), 3)))}; },
  type(s){ return {type:"type", id:s.id, prompt:first(s.fr), answers:alts(s.en)}; },
  ltiles(s){ const t = tok(s.en); return {type:"ltiles", id:s.id, say:first(s.en), answers:alts(s.en), fr:first(s.fr), tiles:shuffle(t.concat(distractors(t, poolEn(s.u), 3)))}; },
  dict(s){ return {type:"dict", id:s.id, say:first(s.en), answers:alts(s.en), fr:first(s.fr)}; },
  speak(s){ return {type:"speak", id:s.id, en:first(s.en), fr:first(s.fr)}; },
  match(ws){ return {type:"match", id:null, ids:ws.map(w => w.id), pairs:ws.map(w => [first(w.en), first(w.fr)])}; },
  wmcq(w, pool){
    const rev = Math.random() < 0.5;
    const others = take(pool.filter(x => x.id !== w.id), 3);
    if (rev) return {type:"wmcq", id:w.id, q:"Comment dit-on « "+first(w.fr)+" » ?", a:first(w.en), opts:shuffle([first(w.en)].concat(others.map(o => first(o.en)))), say:true};
    return {type:"wmcq", id:w.id, q:"Que veut dire « "+first(w.en)+" » ?", sayq:first(w.en), a:first(w.fr), opts:shuffle([first(w.fr)].concat(others.map(o => first(o.fr))))};
  },
  dlg(u, idx){
    const lines = u.dialog.lines;
    const L = lines[idx];
    return {type:"dlg", id:u.id+":d:"+idx, scene:u.dialog.scene, lines:lines.slice(0, idx), a:L[1], fr:L[2] || "", opts:shuffle([L[1]].concat(alts(L[3] || ""))).filter(Boolean)};
  },
  talk(t){ return {type:"talk", id:null, q:t[0], fr:t[1], help:alts(t[2] || "")}; },
  pair(p){ const w = Math.random() < 0.5 ? p[0] : p[1]; return {type:"pair", id:null, say:w, a:w, opts:shuffle([p[0], p[1]])}; }
};
function halves(arr, k){ const h = Math.ceil(arr.length / 2); return k === 0 ? arr.slice(0, h) : k === 1 ? arr.slice(h) : arr; }

function genLesson(u, k){
  const S = sentItems(u), G = gramItems(u), W = wordItems(u), F = fixItems(u);
  let q = [];
  if (k === 0){
    const s = shuffle(halves(S, 0)), g = shuffle(halves(G, 0));
    if (W.length >= 4) q.push(B.match(take(W, 5)));
    take(W, 2).forEach(w => q.push(B.wmcq(w, W)));
    g.slice(0, 3).forEach(x => q.push(B.gram(x)));
    s.slice(0, 2).forEach(x => q.push(B.tilesEn(x)));
    if (s[2]) q.push(B.tilesFr(s[2]));
    if (s[3]) q.push(B.ltiles(s[3]));
    if (F[0]) q.push(B.choose(F[0]));
    if (s[4]) q.push(B.speak(s[4]));
    if (s[5]) q.push(B.tilesEn(s[5]));
  } else if (k === 1){
    const s = shuffle(halves(S, 1)), g = shuffle(halves(G, 1));
    g.slice(0, 3).forEach(x => q.push(B.gram(x)));
    take(gaptItems(u), 2).forEach(x => q.push(B.gapt(x)));
    take(F, 2).forEach((x, i) => q.push(i ? B.fixtype(x) : B.choose(x)));
    s.slice(0, 2).forEach(x => q.push(B.tilesEn(x)));
    if (s[2]) q.push(B.type(s[2]));
    if (s[3]) q.push(B.dict(s[3]));
    s.slice(4, 6).forEach(x => q.push(B.speak(x)));
    if (W.length >= 4) q.push(B.match(take(W, 5)));
  } else if (k === 2){
    const s = shuffle(S), g = shuffle(G);
    s.slice(0, 2).forEach(x => q.push(B.type(x)));
    s.slice(2, 4).forEach(x => q.push(B.dict(x)));
    s.slice(4, 5).forEach(x => q.push(B.ltiles(x)));
    g.slice(0, 2).forEach(x => q.push(B.gram(x)));
    take(gaptItems(u), 2).forEach(x => q.push(B.gapt(x)));
    take(F, 1).forEach(x => q.push(B.fixtype(x)));
    s.slice(5, 6).forEach(x => q.push(B.tilesFr(x)));
    s.slice(6, 9).forEach(x => q.push(B.speak(x)));
  } else {
    if (u.dialog){ u.dialog.lines.forEach((l, i) => { if (l[0] === "me") q.push(B.dlg(u, i)); }); }
    const s = shuffle(S);
    s.slice(0, 2).forEach(x => q.push(B.speak(x)));
    if (u.talk && u.talk.length) q.push(B.talk(pick(u.talk)));
    return q;
  }
  /* on garde la 1re place pour un exercice facile, on mélange le reste */
  const head = q.slice(0, 1), rest = shuffle(q.slice(1));
  return head.concat(rest);
}

function exFromId(id){
  const p = id.split(":"); const u = unitById(p[0]); const i = Number(p[2]);
  if (p[1] === "s"){ const s = sentItems(u)[i]; const f = pick(["tilesEn","type","dict","speak","ltiles","tilesEn"]); return B[f](s); }
  if (p[1] === "g") return B.gram(gramItems(u)[i]);
  if (p[1] === "w") return B.wmcq(wordItems(u)[i], wordItems(u));
  if (p[1] === "c") return B.gapt(gaptItems(u)[i]);
  if (p[1] === "f") return Math.random() < 0.5 ? B.fixtype(fixItems(u)[i]) : B.choose(fixItems(u)[i]);
  return null;
}
function genPractice(onlyUnit){
  const inU = id => !onlyUnit || id.startsWith(onlyUnit.id + ":");
  let ids = dueIds().filter(inU).slice(0, 12);
  if (ids.length < 10){
    const seen = Object.keys(state.srs).filter(id => itemExists(id) && inU(id) && ids.indexOf(id) < 0);
    seen.sort((a, b) => (state.srs[b].e - state.srs[b].b) - (state.srs[a].e - state.srs[a].b));
    ids = ids.concat(seen.slice(0, 10 - ids.length));
  }
  if (onlyUnit && ids.length < 10){
    const u = onlyUnit;
    const all = sentItems(u).map(x => x.id).concat(gramItems(u).map(x => x.id), wordItems(u).map(x => x.id), fixItems(u).map(x => x.id), gaptItems(u).map(x => x.id));
    ids = ids.concat(take(all.filter(id => ids.indexOf(id) < 0), 10 - ids.length));
  }
  const wordIds = ids.filter(id => /:w:/.test(id));
  const q = shuffle(ids.filter(id => !(wordIds.length >= 4 && wordIds.indexOf(id) < 5 && wordIds.indexOf(id) >= 0))).map(exFromId).filter(Boolean);
  if (wordIds.length >= 4){
    const ws = wordIds.slice(0, 5).map(id => { const p = id.split(":"); return wordItems(unitById(p[0]))[Number(p[2])]; });
    q.splice(1, 0, B.match(ws));
  }
  return q;
}
function startedUnits(){ const s = UNITS.filter(unitStarted); return s.length ? s : [UNITS[0]]; }

/* ------------------------------------------------------------------ */
/* Vues                                                                */
/* ------------------------------------------------------------------ */
let view = {name:"home"};
let run = null;
const app = document.getElementById("app");

function go(v){ view = v; stopListening(); render(); window.scrollTo(0, 0); }
function render(){
  try{
    if (view.name === "run") app.innerHTML = runView();
    else if (view.name === "done") app.innerHTML = doneView();
    else app.innerHTML = topBar() + '<main class="page">' + pageView() + '</main>' + navBar() + fab();
    after();
  }catch(e){
    console.error(e);
    app.innerHTML = '<div class="wrap" style="padding:40px 16px"><h2>Oups, un bug</h2><p class="muted">'+esc(e.message)+'</p><button class="b3" data-act="home">Retour</button></div>';
  }
}
function pageView(){
  switch(view.name){
    case "oral": return oralView();
    case "cours": return coursView();
    case "fiche": return ficheView();
    case "sound": return soundView();
    case "profil": return profilView();
    default: return homeView();
  }
}
function ring(p){
  const r = 14, c = 2 * Math.PI * r, d = Math.min(1, p) * c;
  return '<svg class="goalring" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="'+r+'" fill="none" stroke="var(--line2)" stroke-width="5"/><circle cx="17" cy="17" r="'+r+'" fill="none" stroke="'+(p >= 1 ? "var(--green)" : "var(--gold)")+'" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+d+' '+c+'" transform="rotate(-90 17 17)"/>'+(p >= 1 ? '<text x="17" y="22" text-anchor="middle" font-size="14" fill="var(--green)">✓</text>' : "")+'</svg>';
}
function topBar(){
  const s = streakNow(), x = xpToday();
  const sec = SECTIONS.find(z => z.n === state.sec);
  const title = view.name === "home" ? sec.em + " " + sec.name : view.name === "oral" ? "🎙️ Oral" : (view.name === "cours" || view.name === "fiche") ? "📚 Cours" : view.name === "sound" ? "🗣️ Prononciation" : "👤 Profil";
  return '<header class="top"><div class="wrap top-in">'
    + '<div class="top-title">'+esc(title)+'</div>'
    + '<button class="stat-pill'+(s && state.streak.last === today() ? "" : " off")+'" data-act="tab" data-v="profil" aria-label="Série de '+s+' jours"><span class="flame">🔥</span>'+s+'</button>'
    + '<button class="stat-pill" data-act="tab" data-v="profil" aria-label="'+x+' XP aujourd\'hui sur '+state.goal+'">'+ring(x / state.goal)+'<span class="bolt">'+x+'</span></button>'
    + '</div></header>';
}
function navBar(){
  const it = [["home","🏠","Apprendre"],["oral","🎙️","Oral"],["cours","📚","Cours"],["profil","👤","Profil"]];
  const cur = view.name === "fiche" ? "cours" : view.name === "sound" ? "oral" : view.name;
  return '<nav class="nav"><div class="nav-in">' + it.map(([v, ic, l]) => '<button data-act="tab" data-v="'+v+'"'+(cur === v ? ' aria-current="page"' : "")+'><span class="ic">'+ic+'</span>'+l+'</button>').join("") + '</div></nav>';
}
function fab(){
  if (view.name !== "home") return "";
  const n = dueIds().length;
  if (!Object.keys(state.srs).length) return "";
  return '<button class="fab" data-act="practice">🏋️ Révisions'+(n ? '<span class="n">'+n+'</span>' : "")+'</button>';
}

/* ---- accueil : le chemin ---- */
function homeView(){
  let h = '<div class="secbar">' + SECTIONS.map(s => {
    const us = unitsOf(s.n); const d = us.filter(unitDone).length;
    const on = s.n === state.sec;
    return '<button class="secbtn" data-act="sec" data-n="'+s.n+'" aria-pressed="'+on+'" style="'+(on ? "background:"+s.color : "")+'">'+s.em+' '+esc(s.name)+' <span style="opacity:.8">'+d+'/'+us.length+'</span></button>';
  }).join("") + '</div><div class="wrap">';
  const sec = SECTIONS.find(s => s.n === state.sec);
  const cur = currentNode(sec.n);
  let zi = 0;
  unitsOf(sec.n).forEach((u, ui) => {
    h += '<div class="unit-banner" style="background:'+sec.color+'"><div class="t"><div class="k">Unité '+(ui + 1)+'</div><h2>'+esc(u.title)+'</h2><div class="s">'+esc(u.sub)+'</div></div>'
      + (u.fiche ? '<button data-act="fiche" data-id="'+u.fiche+'"><span>📖</span>Fiche</button>' : "") + '</div>';
    h += '<div class="path">';
    NODES.forEach((N, k) => {
      const done = nodeDone(u, k), open = nodeOpen(u, k), isCur = cur && cur.u === u && cur.k === k;
      const x = ZIG[zi++ % ZIG.length];
      const st = open || done ? 'background:'+sec.color+';box-shadow:0 6px 0 '+sec.dark : "";
      h += '<div class="node-wrap'+(isCur ? " cur" : "")+'" style="transform:translateX('+x+'px)">'
        + (isCur ? '<div class="start-tip">'+(k === 0 && ui === 0 && !unitStarted(u) ? "Commencer" : "C'est parti")+'</div>' : "")
        + '<button class="node'+(done ? " done" : "")+(!open && !done ? " locked" : "")+'" style="'+st+'" data-act="node" data-u="'+u.id+'" data-k="'+k+'" aria-label="'+esc(u.title)+' : '+N.label+(done ? " (fait)" : !open ? " (verrouillé)" : "")+'">'+(done ? "✓" : !open ? "🔒" : N.em)+'</button>'
        + '<div class="node-label">'+N.label+'</div></div>';
    });
    h += '</div>';
    if (unitStarted(u)) h += '<div class="unit-done"><button class="linkbtn" data-act="unitpractice" data-u="'+u.id+'">🏋️ Réviser cette unité</button></div>';
  });
  h += '<p class="muted small" style="text-align:center;margin:30px 0 0">Les 5 parcours sont ouverts : tu peux avancer dans plusieurs en parallèle.</p></div>';
  return h;
}

/* ---- oral ---- */
function missionToday(){
  const list = ME.missions;
  const n = daysBetween("2026-01-01", today());
  return list[((n % list.length) + list.length) % list.length];
}
function oralView(){
  const m = missionToday();
  let h = '<div class="wrap"><div class="pagehead"><h1>Parle, parle, parle</h1><p>10 minutes d\'oral par jour, c\'est ce qui te rendra fluide.</p></div>';
  h += '<div class="grid2">'
    + '<button class="tile" data-act="oral-shadow"><span class="em">🦜</span><b>Répète après moi</b><span>Écoute une phrase, répète-la, l\'iPhone vérifie</span></button>'
    + '<button class="tile" data-act="oral-talk"><span class="em">⏱️</span><b>Parle 30 secondes</b><span>Une question, tu réponds sans t\'arrêter</span></button>'
    + '<button class="tile" data-act="oral-dlg"><span class="em">🎭</span><b>Jeu de rôle</b><span>Une conversation de la vraie vie, à voix haute</span></button>'
    + '<button class="tile" data-act="oral-listen"><span class="em">👂</span><b>Oreille</b><span>Comprendre l\'anglais parlé vite</span></button>'
    + '</div>';
  h += '<div class="card" style="margin-top:16px"><h3>🎯 Mission du jour</h3><p style="margin:6px 0">'+fmt(m.t)+'</p>'
    + '<p class="small muted" style="margin:6px 0 12px">À faire avec un vrai humain, ou en <b>mode vocal avec Claude</b> : copie le texte ci-dessous, colle-le dans une conversation, puis passe en vocal.</p>'
    + '<button class="b3 blue sm" data-act="copy-mission">Copier la mission pour Claude</button></div>';
  h += '<div class="cat">Prononciation</div>';
  SOUNDS.forEach(s => { h += '<button class="list-btn" data-act="sound" data-id="'+s.id+'"><span class="em ipa">'+esc(s.ipa)+'</span><span class="t"><b>'+esc(s.title)+'</b><span>'+esc(s.sub)+'</span></span><span class="go">›</span></button>'; });
  if (!canRecognize()) h += '<div class="note">'+(SR ? "La reconnaissance vocale a été refusée sur cet appareil. Va dans Réglages › Safari (ou Réglages › Confidentialité › Reconnaissance vocale et Micro) pour l'autoriser. En attendant, tu t'enregistres et tu compares toi-même." : "La reconnaissance vocale n'est pas disponible ici. Tu t'enregistres et tu compares toi-même avec la voix modèle.")+'</div>';
  h += '<p class="small muted" style="margin-top:16px">Temps d\'oral total : <b>'+Math.round((state.oral.secs || 0) / 60)+' min</b> · phrases dites : <b>'+(state.oral.items || 0)+'</b></p></div>';
  return h;
}
function soundView(){
  const s = SOUNDS.find(x => x.id === view.id);
  let h = '<div class="wrap fiche"><div class="pagehead"><button class="linkbtn" data-act="tab" data-v="oral" style="padding-left:0">‹ Oral</button><h1><span class="ipa">'+esc(s.ipa)+'</span> '+esc(s.title)+'</h1><p>'+esc(s.sub)+'</p></div>';
  h += blocksHtml(s.blocks || []);
  h += '<h2 class="fh">Paires à ne pas confondre</h2><div class="wordchips">' + s.pairs.map(p => '<button data-act="say" data-t="'+esc(p[0])+'">'+esc(p[0])+'</button><button data-act="say" data-t="'+esc(p[1])+'" style="margin-right:12px">'+esc(p[1])+'</button>').join("") + '</div>';
  h += '<div style="margin-top:22px"><button class="b3" data-act="sound-run" data-id="'+s.id+'">S\'entraîner (oreille + bouche)</button></div></div>';
  return h;
}

/* ---- cours ---- */
function coursView(){
  const q = (view.q || "").toLowerCase().trim();
  let h = '<div class="wrap"><div class="pagehead"><h1>Fiches de cours</h1><p>Les règles utiles, expliquées simplement, avec des exemples.</p></div>';
  h += '<input class="search" type="search" placeholder="Chercher : though, gonna, for/since…" value="'+esc(view.q || "")+'" data-input="cq" autocapitalize="off" autocorrect="off" spellcheck="false">';
  const cats = [];
  FICHES.forEach(f => { if (cats.indexOf(f.cat) < 0) cats.push(f.cat); });
  let any = false;
  cats.forEach(c => {
    const fs = FICHES.filter(f => f.cat === c && (!q || (f.title + " " + f.sub + " " + (f.keys || "")).toLowerCase().indexOf(q) >= 0));
    if (!fs.length) return; any = true;
    h += '<div class="cat">'+esc(c)+'</div>';
    fs.forEach(f => { h += '<button class="list-btn" data-act="fiche" data-id="'+f.id+'"><span class="em">'+(f.em || "📘")+'</span><span class="t"><b>'+esc(f.title)+'</b><span>'+esc(f.sub)+'</span></span><span class="go">›</span></button>'; });
  });
  if (!any) h += '<p class="muted" style="margin-top:20px">Rien trouvé. Demande-moi d\'ajouter une fiche sur ce sujet !</p>';
  return h + '</div>';
}
function blocksHtml(bl){
  return bl.map(b => {
    switch(b.t){
      case "h": return '<h2 class="fh">'+fmt(b.x)+'</h2>';
      case "p": return '<p>'+fmt(b.x)+'</p>';
      case "ex": return '<div class="ex"><button class="spk sm" data-act="say" data-t="'+esc(plain(b.en))+'" aria-label="Écouter">🔊</button><div><div class="en">'+fmt(b.en)+'</div>'+(b.fr ? '<div class="frr">'+fmt(b.fr)+'</div>' : "")+'</div></div>';
      case "tip": return '<div class="tip">'+(b.label ? '<b class="l">'+esc(b.label)+'</b>' : "")+fmt(b.x)+'</div>';
      case "trap": return '<div class="trap"><div class="bad">✗ '+fmt(b.bad)+'</div><div class="good">✓ '+fmt(b.good)+'</div>'+(b.note ? '<div class="n">'+fmt(b.note)+'</div>' : "")+'</div>';
      case "table": return '<table><thead><tr>'+b.head.map(x => '<th>'+fmt(x)+'</th>').join("")+'</tr></thead><tbody>'+b.rows.map(r => '<tr>'+r.map(x => '<td>'+fmt(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table>';
      case "sound": return '<div class="sound"><span class="ipa">'+esc(b.ipa)+'</span><b>'+fmt(b.label)+'</b><div class="small muted">'+fmt(b.when)+'</div><div class="wordchips">'+b.words.map(w => '<button data-act="say" data-t="'+esc(w)+'">🔊 '+esc(w)+'</button>').join("")+'</div></div>';
      case "pron": return '<table><thead><tr><th>Mot</th><th>Son</th><th>À la française</th><th></th></tr></thead><tbody>'+b.items.map(r => '<tr><td><button class="linkbtn" style="padding:0;text-transform:none;font-size:16px" data-act="say" data-t="'+esc(r[0])+'">🔊 '+esc(r[0])+'</button></td><td class="ipa">'+esc(r[1])+'</td><td>'+esc(r[2])+'</td><td class="small muted">'+esc(r[3] || "")+'</td></tr>').join("")+'</tbody></table>';
      case "formula":
        if (b.parts) return '<div class="formula">'+b.parts.map(p => '<div class="fp'+(p[2] ? " hl" : "")+'"><b>'+esc(p[0])+'</b><span>'+esc(p[1])+'</span></div>').join("")+'</div>'+(b.ex ? '<div class="ex"><button class="spk sm" data-act="say" data-t="'+esc(plain(b.ex.en))+'">🔊</button><div><div class="en">'+fmt(b.ex.en)+'</div><div class="frr">'+fmt(b.ex.fr)+'</div></div></div>' : "");
        return '<div class="tip" style="font-weight:700;text-align:center;font-size:17px">'+fmt(b.x)+'</div>';
      case "words": return '<table><tbody>'+b.items.map(r => '<tr><td><button class="linkbtn" style="padding:0;text-transform:none;font-size:16px;text-align:left" data-act="say" data-t="'+esc(plain(r[0]))+'">🔊 '+fmt(r[0])+'</button></td><td>'+fmt(r[1])+'</td></tr>').join("")+'</tbody></table>';
      default: return "";
    }
  }).join("");
}
function ficheView(){
  const f = ficheById(view.id);
  if (!f) return '<div class="wrap"><p>Fiche introuvable.</p></div>';
  const u = UNITS.find(x => x.fiche === f.id) || (f.unit && unitById(f.unit));
  let h = '<div class="wrap fiche"><div class="pagehead"><button class="linkbtn" data-act="back-fiche" style="padding-left:0">‹ Retour</button><h1>'+(f.em || "")+' '+esc(f.title)+'</h1><p>'+esc(f.sub)+'</p></div>';
  h += blocksHtml(f.blocks);
  if (u) h += '<div style="margin:26px 0 10px"><button class="b3" data-act="unitpractice" data-u="'+u.id+'">🏋️ S\'entraîner sur ce point</button></div>';
  return h + '</div>';
}

/* ---- profil ---- */
function profilView(){
  const s = streakNow();
  let h = '<div class="wrap"><div class="pagehead"><h1>Salut Mathis 👋</h1><p>Objectif : arriver en Australie à l\'aise à l\'oral.</p></div>';
  h += '<div class="kpis">'
    + '<div class="kpi"><span class="em">🔥</span><div><b>'+s+'</b><span>jours de série (record '+(state.best || s)+')</span></div></div>'
    + '<div class="kpi"><span class="em">⚡</span><div><b>'+state.xp+'</b><span>XP au total</span></div></div>'
    + '<div class="kpi"><span class="em">🧠</span><div><b>'+wordsKnown()+'</b><span>mots appris</span></div></div>'
    + '<div class="kpi"><span class="em">🗣️</span><div><b>'+(state.oral.items || 0)+'</b><span>phrases dites à voix haute</span></div></div>'
    + '</div>';
  /* semaine */
  const days = []; for (let i = 6; i >= 0; i--) days.push(addDays(today(), -i));
  const mx = Math.max(state.goal, ...days.map(d => state.days[d] || 0));
  const jl = ["D","L","M","M","J","V","S"];
  h += '<div class="card" style="margin-top:14px"><h3>Cette semaine</h3><div class="week">' + days.map(d => {
    const v = state.days[d] || 0; const p = d.split("-").map(Number); const wd = new Date(p[0], p[1]-1, p[2]).getDay();
    return '<div class="d'+(d === today() ? " today" : "")+'"><span>'+(v || "")+'</span><div class="bar'+(v >= state.goal ? " on" : "")+'" style="height:'+Math.max(6, v / mx * 80)+'px;'+(v && v < state.goal ? "background:var(--blue)" : "")+'"></div>'+jl[wd]+'</div>';
  }).join("") + '</div></div>';
  /* rythme du semestre */
  const total = UNITS.length, done = unitsDoneCount();
  const end = "2027-06-15"; const wLeft = Math.max(1, Math.ceil(daysBetween(today(), end) / 7));
  const perW = Math.max(0, (total - done) / wLeft);
  h += '<div class="card"><h3>📅 Rythme du semestre</h3><p style="margin:6px 0">'+done+' unité'+(done > 1 ? "s" : "")+' terminée'+(done > 1 ? "s" : "")+' sur '+total+'.</p>'
    + '<div class="pbar" style="height:14px"><i style="width:'+(done / total * 100)+'%"></i></div>'
    + '<p class="small muted" style="margin:8px 0 0">Pour tout finir avant mi-juin : environ <b>'+(function(){ const n = Math.max(1, Math.round(perW * 2) / 2); return String(n).replace(".", ",") + (n > 1 ? " unités" : " unité"); })()+' par semaine</b>, plus 10 min d\'oral par jour.</p></div>';
  /* réglages */
  h += '<div class="card"><h3>Réglages</h3>';
  h += '<div class="setrow"><div class="l">Objectif quotidien<span>XP à gagner chaque jour</span></div><select data-change="goal">'+GOALS.map(g => '<option value="'+g[0]+'"'+(state.goal === g[0] ? " selected" : "")+'>'+g[0]+' XP · '+g[1].split(" · ")[1]+'</option>').join("")+'</select></div>';
  h += '<div class="setrow"><div class="l">Accent de la voix<span>Australien pour te préparer à l\'arrivée</span></div><select data-change="voice">'+[["en-AU","🇦🇺 Australien"],["en-GB","🇬🇧 Britannique"],["en-US","🇺🇸 Américain"]].map(v => '<option value="'+v[0]+'"'+(state.voice === v[0] ? " selected" : "")+'>'+v[1]+'</option>').join("")+'</select></div>';
  h += '<div class="setrow"><div class="l">Tester la voix</div><button class="spk sm" data-act="say" data-t="G\'day mate! How are you going? Let\'s grab a coffee this arvo.">🔊</button></div>';
  h += '<div class="setrow"><div class="l">Sons des réponses</div><button class="switch" role="switch" aria-checked="'+state.sound+'" data-act="toggle-sound" aria-label="Sons"></button></div>';
  h += '</div>';
  /* rappels */
  h += '<div class="card"><h3>🔔 Rappels quotidiens</h3>';
  const pushOk = ("serviceWorker" in navigator) && ("PushManager" in window) && ("Notification" in window);
  h += '<div class="setrow"><div class="l">Me rappeler à<span>Seulement si tu n\'as pas encore fait ta séance, et un dernier rappel à 21 h si ta série est en danger</span></div><select data-change="hour">'+Array.from({length:15}, (_, i) => i + 8).map(x => '<option value="'+x+'"'+(state.push.hour === x ? " selected" : "")+'>'+x+' h</option>').join("")+'</select></div>';
  if (!pushOk || !isStandalone()){
    h += '<div class="note">Pour recevoir les notifications sur iPhone, l\'appli doit être <b>ouverte depuis l\'icône de l\'écran d\'accueil</b> (Safari › Partager › Sur l\'écran d\'accueil), avec iOS 16.4 ou plus récent.'+(isStandalone() ? " Ton iPhone ne semble pas les gérer." : "")+'</div>';
  } else if (state.push.on && Notification.permission === "granted"){
    h += '<div class="setrow"><div class="l">Rappels activés ✅</div><button class="b3 ghost sm" style="width:auto" data-act="push-test">Tester</button></div>';
    h += '<div style="text-align:right"><button class="linkbtn" data-act="push-off">Désactiver</button></div>';
  } else if (Notification.permission === "denied"){
    h += '<div class="note">Les notifications sont bloquées. Va dans Réglages › Notifications › English pour les autoriser.</div>';
  } else {
    h += '<button class="b3 blue" data-act="push-on" style="margin-top:8px">Activer les rappels</button>';
  }
  h += '</div>';
  /* sauvegarde */
  h += '<div class="card"><h3>💾 Sauvegarde</h3><p class="small muted" style="margin:4px 0 12px">Ta progression est enregistrée dans ton iPhone. Copie le code de sauvegarde de temps en temps (par exemple dans tes notes) pour ne rien perdre si tu changes de téléphone.</p>'
    + '<div style="display:flex;gap:10px"><button class="b3 ghost sm" data-act="export">Copier le code</button><button class="b3 ghost sm" data-act="import">Restaurer</button></div></div>';
  h += '<p class="small muted" style="text-align:center;margin:20px 0">Mathis English 2 · '+UNITS.length+' unités · '+FICHES.length+' fiches</p></div>';
  return h;
}

/* ------------------------------------------------------------------ */
/* Lecteur d'exercices                                                 */
/* ------------------------------------------------------------------ */
function startRun(kind, queue, meta){
  if (!queue.length){ toast("Rien à réviser pour l'instant 👌"); return; }
  run = Object.assign({kind, queue, i:0, total:queue.length, okCount:0, mistakes:0, combo:0, maxCombo:0, t0:Date.now(), phase:"answer", ans:null, result:null, retried:new Set(), noSpeakUntil:0, oralSecs:0, spoke:0}, meta || {});
  view = {name:"run"};
  if (!prepEx()){ run = null; toast("Rien à faire ici pour l'instant"); return; }
  render(); window.scrollTo(0, 0);
  autoplay();
}
function ex(){ return run.queue[run.i]; }
function prepEx(){
  const e = ex(); if (!e) return false;
  run.ans = null; run.result = null; run.phase = "answer"; run.mic = null; run.heard = ""; run.audio = null;
  if ((e.type === "speak" || e.type === "talk") && Date.now() < run.noSpeakUntil){
    if (e.type === "speak"){
      const s = {id:e.id, en:e.en, fr:e.fr, u:unitById((e.id || "u1").split(":")[0])};
      run.queue[run.i] = B.ltiles(s);
      return prepEx();
    } else { run.queue.splice(run.i, 1); run.total = Math.max(0, run.total - 1); return prepEx(); }
  }
  if (e.type === "match") run.ans = {sel:null, ok:[], wrong:null, left:shuffle(e.pairs.map((p, i) => i)), right:shuffle(e.pairs.map((p, i) => i))};
  if (e.type === "tiles" || e.type === "ltiles") run.ans = {picked:[]};
  return true;
}
function autoplay(){
  const e = ex(); if (!e) return;
  if (e.type === "ltiles" || e.type === "dict" || e.type === "pair") setTimeout(() => speak(e.say), 300);
  if (e.type === "tiles" && e.dir === "fr") setTimeout(() => speak(e.say), 300);
  if (e.type === "dlg"){ const last = e.lines[e.lines.length - 1]; if (last && last[0] !== "me") setTimeout(() => speak(last[1]), 300); }
}
function runView(){
  const e = ex();
  const prog = Math.min(1, run.okCount / run.total);
  let h = '<div class="lesson"><div class="lhead"><button class="xbtn" data-act="quit" aria-label="Quitter">✕</button><div class="pbar"><i style="width:'+(prog * 100)+'%"></i></div><div class="combo">'+(run.combo >= 3 ? "🔥"+run.combo : "")+'</div></div>';
  h += '<div class="lbody">' + exHtml(e) + '</div>' + footHtml(e) + '</div>';
  return h;
}
function kind(txt, em){ return '<div class="ex-kind">'+(em || "✨")+' '+esc(txt)+'</div>'; }
function tilesArea(e){
  const picked = run.ans.picked;
  return '<div class="answer-line" aria-label="Ta réponse">' + picked.map((ti, pi) => '<button class="wtile" data-act="untile" data-p="'+pi+'"'+(run.phase !== "answer" ? " disabled" : "")+'>'+esc(e.tiles[ti])+'</button>').join("") + '</div>'
    + '<div class="bank">' + e.tiles.map((t, ti) => '<button class="wtile'+(picked.indexOf(ti) >= 0 ? " used" : "")+'" data-act="tile" data-t="'+ti+'"'+(picked.indexOf(ti) >= 0 || run.phase !== "answer" ? " disabled" : "")+'>'+esc(t)+'</button>').join("") + '</div>';
}
function exHtml(e){
  const dis = run.phase !== "answer" ? " disabled" : "";
  switch(e.type){
    case "gram": {
      const q = esc(e.q).replace("___", '<span class="gap">'+(run.ans ? esc(run.ans) : "&nbsp;")+'</span>');
      return kind("Grammaire","🧩") + '<div class="ex-title">'+esc(e.title || "Complète la phrase")+'</div>'+(e.q ? '<div class="gapq">'+q+'</div>' : "") + optsHtml(e.opts, e);
    }
    case "gapt": {
      const q = esc(e.q).replace("___", '<span class="gap">'+(run.ans ? esc(run.ans) : "&nbsp;")+'</span>');
      return kind("Grammaire","✍️") + '<div class="ex-title">Complète'+(e.hint ? ' avec « '+esc(e.hint)+' »' : "")+'</div><div class="gapq">'+q+'</div><input class="txt" style="min-height:0" data-input="txt" placeholder="Le mot qui manque…" autocapitalize="off" autocorrect="off" spellcheck="false" value="'+esc(run.ans || "")+'"'+dis+'>';
    }
    case "choose": return kind("Corrige","🔍") + '<div class="ex-title">'+esc(e.title)+'</div>' + optsHtml(e.opts, e);
    case "fixtype": return kind(e.instr ? "Transforme" : "Corrige","🔍") + '<div class="ex-title">'+esc(e.instr || "Cette phrase contient une erreur. Réécris-la correctement.")+'</div><div class="prompt"><div class="bubble" style="'+(e.instr ? "" : "color:var(--red)")+'">'+esc(e.q)+'</div></div><textarea class="txt" data-input="txt" placeholder="La phrase correcte…" autocapitalize="sentences" autocorrect="off" spellcheck="false"'+dis+'>'+esc(run.ans || "")+'</textarea>';
    case "tiles":
      if (e.dir === "en") return kind("Traduction","🔁") + '<div class="ex-title">Traduis en anglais</div><div class="prompt"><div class="bubble">'+esc(e.prompt)+'</div></div>' + tilesArea(e);
      return kind("Compréhension","🔁") + '<div class="ex-title">Traduis en français</div><div class="prompt"><button class="spk" data-act="say" data-t="'+esc(e.say)+'" aria-label="Écouter">🔊</button><div class="bubble">'+esc(e.prompt)+'</div></div>' + tilesArea(e);
    case "type": return kind("Traduction","⌨️") + '<div class="ex-title">Écris en anglais</div><div class="prompt"><div class="bubble">'+esc(e.prompt)+'</div></div><textarea class="txt" data-input="txt" placeholder="Écris en anglais…" autocapitalize="sentences" autocorrect="off" spellcheck="false"'+dis+'>'+esc(run.ans || "")+'</textarea>';
    case "ltiles": return kind("Écoute","🎧") + '<div class="ex-title">Touche ce que tu entends</div><div class="bigspk"><button class="spk" data-act="say" data-t="'+esc(e.say)+'" aria-label="Écouter">🔊</button><button class="spk slow" data-act="sayslow" data-t="'+esc(e.say)+'" aria-label="Écouter lentement">🐢</button></div>' + tilesArea(e);
    case "dict": return kind("Dictée","🎧") + '<div class="ex-title">Écris ce que tu entends</div><div class="bigspk"><button class="spk" data-act="say" data-t="'+esc(e.say)+'" aria-label="Écouter">🔊</button><button class="spk slow" data-act="sayslow" data-t="'+esc(e.say)+'" aria-label="Écouter lentement">🐢</button></div><textarea class="txt" data-input="txt" placeholder="Écris en anglais…" autocapitalize="sentences" autocorrect="off" spellcheck="false"'+dis+'>'+esc(run.ans || "")+'</textarea>';
    case "wmcq": return kind("Vocabulaire","🧠") + '<div class="ex-title">'+esc(e.q)+(e.sayq ? ' <button class="spk sm" style="display:inline-grid;vertical-align:middle" data-act="say" data-t="'+esc(e.sayq)+'">🔊</button>' : "")+'</div>' + optsHtml(e.opts, e);
    case "pair": return kind("Oreille","👂") + '<div class="ex-title">Quel mot entends-tu ?</div><div class="bigspk"><button class="spk" data-act="say" data-t="'+esc(e.say)+'">🔊</button><button class="spk slow" data-act="sayslow" data-t="'+esc(e.say)+'">🐢</button></div>' + optsHtml(e.opts, e);
    case "match": {
      const a = run.ans;
      const tile = (side, i) => {
        const okd = a.ok.indexOf(i) >= 0; const sel = a.sel && a.sel[0] === side && a.sel[1] === i; const wr = a.wrong && a.wrong.some(w => w[0] === side && w[1] === i);
        return '<button class="mtile'+(okd ? " ok" : "")+(wr ? " wrong" : "")+'" data-act="m" data-s="'+side+'" data-i="'+i+'" aria-pressed="'+!!sel+'"'+(okd ? " disabled" : "")+'>'+esc(e.pairs[i][side === "l" ? 0 : 1])+'</button>';
      };
      let g = ""; for (let r = 0; r < e.pairs.length; r++) g += tile("l", a.left[r]) + tile("r", a.right[r]);
      return kind("Vocabulaire","🧠") + '<div class="ex-title">Associe les paires</div><div class="match">'+g+'</div>';
    }
    case "speak": return speakHtml(e);
    case "dlg": {
      const who = n => n === "me" ? "Toi" : n;
      let c = '<div class="chat">' + e.lines.map(l => '<div class="msg '+(l[0] === "me" ? "me" : "them")+'"><div><span class="who">'+esc(who(l[0]))+'</span>'+esc(l[1])+(l[0] !== "me" && l[2] ? '<span class="fr">'+esc(l[2])+'</span>' : "")+'</div>'+(l[0] !== "me" ? '<button data-act="say" data-t="'+esc(l[1])+'" aria-label="Écouter">🔊</button>' : "")+'</div>').join("") + '</div>';
      return kind("Conversation","💬") + (e.scene ? '<div class="scene">🎬 '+esc(e.scene)+'</div>' : "") + c + '<div class="ex-title" style="font-size:18px">Que réponds-tu ?'+(e.fr ? ' <span class="muted small" style="font-family:var(--f-body);font-weight:400">('+esc(e.fr)+')</span>' : "")+'</div>' + optsHtml(e.opts, e);
    }
    case "talk": return talkHtml(e);
  }
  return "";
}
function optsHtml(opts, e){
  return '<div class="opts">' + opts.map((o, i) => {
    let cls = "";
    if (run.phase !== "answer"){ if (o === e.a) cls = " good"; else if (o === run.ans) cls = " bad"; }
    return '<button class="opt'+cls+'" data-act="opt" data-o="'+esc(o)+'" aria-pressed="'+(run.ans === o)+'"'+(run.phase !== "answer" ? " disabled" : "")+'><span class="k">'+(i + 1)+'</span>'+esc(o)+'</button>';
  }).join("") + '</div>';
}
function markedTarget(text, marks){
  const words = first(text).split(/\s+/);
  if (!marks) return esc(first(text));
  let wi = 0;
  return words.map(w => { if (!/[a-z0-9]/i.test(w)) return esc(w); const m = marks[wi++]; return '<span class="'+(m ? "w-ok" : "w-no")+'">'+esc(w)+'</span>'; }).join(" ");
}
function speakHtml(e){
  let h = kind("Oral","🗣️") + '<div class="ex-title">Lis cette phrase à voix haute</div>';
  h += '<div class="prompt"><button class="spk" data-act="say" data-t="'+esc(e.en)+'" aria-label="Écouter">🔊</button><div><div class="target">'+markedTarget(e.en, run.result && run.result.marks)+'</div><div class="fr-sub">'+esc(e.fr)+'</div></div></div>';
  if (canRecognize()){
    h += '<button class="mic'+(run.mic === "on" ? " on" : "")+'" data-act="mic" aria-label="'+(run.mic === "on" ? "Arrêter" : "Appuie et parle")+'"'+(run.phase !== "answer" ? " disabled" : "")+'>🎙️</button>';
    h += '<div class="mic-hint">'+(run.mic === "on" ? "Je t'écoute… touche pour arrêter" : run.phase === "answer" ? "Touche le micro et parle" : "")+'</div>';
    h += '<div class="heard">'+esc(run.heard || "")+'</div>';
  } else if (canRecord()){
    h += '<button class="mic'+(run.mic === "on" ? " on" : "")+'" data-act="recmic"'+(run.phase !== "answer" ? " disabled" : "")+'>🎙️</button>';
    h += '<div class="mic-hint">'+(run.mic === "on" ? "Enregistrement… touche pour arrêter" : run.audio ? "Compare ta voix avec le modèle 👇" : "Enregistre-toi, puis compare")+'</div>';
    if (run.audio) h += '<div style="display:flex;gap:10px;justify-content:center;margin-top:12px"><button class="b3 ghost sm" style="width:auto" data-act="playrec">▶️ Ma voix</button><button class="b3 ghost sm" style="width:auto" data-act="say" data-t="'+esc(e.en)+'">🔊 Modèle</button></div>';
  } else {
    h += '<p class="mic-hint">Écoute le modèle, puis répète la phrase 3 fois à voix haute.</p>';
  }
  if (run.phase === "answer") h += '<div class="skipline"><button class="linkbtn" data-act="nospeak">Je ne peux pas parler maintenant</button></div>';
  return h;
}
function talkHtml(e){
  let h = kind("Parle librement","⏱️") + '<div class="ex-title">Réponds en parlant au moins 30 secondes</div>';
  h += '<div class="prompt"><button class="spk" data-act="say" data-t="'+esc(e.q)+'" aria-label="Écouter">🔊</button><div><div class="target" style="font-size:20px">'+esc(e.q)+'</div><div class="fr-sub">'+esc(e.fr)+'</div></div></div>';
  if (e.help.length) h += '<div class="small muted" style="font-weight:700">Pour t\'aider à démarrer :</div><div class="starters">'+e.help.map(x => '<span>'+esc(x)+'</span>').join("")+'</div>';
  const secs = run.talkSecs || 0;
  h += '<div class="timer" style="margin-top:14px">0:'+pad(Math.min(59, secs))+(secs >= 30 ? " ✅" : "")+'</div>';
  const recOk = canRecognize() || canRecord();
  if (recOk){
    h += '<button class="mic'+(run.mic === "on" ? " on" : "")+'" data-act="talkmic"'+(run.phase !== "answer" ? " disabled" : "")+'>🎙️</button>';
    h += '<div class="mic-hint">'+(run.mic === "on" ? "Parle… touche pour arrêter" : run.phase === "answer" ? (secs ? "Touche pour continuer à parler" : "Touche le micro et lance-toi") : "")+'</div>';
    if (run.heard) h += '<div class="heard small" style="text-align:left;font-size:16px">« '+esc(run.heard)+' »</div>';
    if (run.audio) h += '<div style="text-align:center;margin-top:10px"><button class="b3 ghost sm" style="width:auto" data-act="playrec">▶️ Réécouter</button></div>';
  } else h += '<p class="mic-hint">Lance un chrono et parle à voix haute 30 secondes.</p>';
  if (run.phase === "answer") h += '<div class="skipline"><button class="linkbtn" data-act="nospeak">Je ne peux pas parler maintenant</button></div>';
  return h;
}
function canCheck(e){
  switch(e.type){
    case "gram": case "choose": case "wmcq": case "dlg": case "pair": return !!run.ans;
    case "fixtype": case "type": case "dict": case "gapt": return !!(run.ans && run.ans.trim().length);
    case "tiles": case "ltiles": return run.ans.picked.length > 0;
    case "speak": return !canRecognize() ? (!canRecord() || !!run.audio) : !!(run.heard && run.mic !== "on");
    case "talk": return (run.talkSecs || 0) >= 20 || !(canRecognize() || canRecord());
  }
  return false;
}
function footHtml(e){
  if (e.type === "match") return "";
  if (run.phase === "answer"){
    let lbl = "Vérifier";
    if (e.type === "speak" && !canRecognize()) lbl = "Je l'ai bien dit";
    if (e.type === "talk") lbl = "J'ai fini";
    return '<div class="foot"><div class="foot-in"><button class="b3" data-act="check"'+(canCheck(e) ? "" : " disabled")+'>'+lbl+'</button></div></div>';
  }
  const r = run.result;
  let body = "";
  if (r.ok){
    if (r.typo) body = '<div class="fb-body">Attention à l\'orthographe : <b style="color:inherit">'+esc(r.best)+'</b></div>';
    else if (r.show) body = '<div class="fb-body">'+esc(r.show)+'</div>';
    if (r.why) body += '<div class="fb-why">'+fmt(r.why)+'</div>';
    return '<div class="foot good"><div class="foot-in"><div class="fb-title">✅ '+esc(r.title || pick(PRAISE))+'</div>'+body+'<button class="b3" data-act="next">Continuer</button></div></div>';
  }
  body = '<div class="fb-body">Réponse correcte :<br><b>'+esc(r.best)+'</b></div>' + (r.why ? '<div class="fb-why">'+fmt(r.why)+'</div>' : "");
  if (r.retry) body += '<button class="linkbtn" data-act="retry-speak" style="align-self:flex-start;padding-left:0">🔁 Réessayer</button>';
  return '<div class="foot bad"><div class="foot-in"><div class="fb-title">❌ '+esc(r.title || "Pas tout à fait")+'</div>'+body+'<button class="b3 red" data-act="next">Continuer</button></div></div>';
}
function doCheck(){
  const e = ex(); if (!canCheck(e)) return;
  stopListening();
  let r;
  switch(e.type){
    case "gram": case "choose": case "wmcq": case "pair": r = {ok: run.ans === e.a, best: e.a, why: e.why}; if (e.type === "gram" && e.q.indexOf("___") >= 0) r.best = e.q.replace("___", e.a); break;
    case "gapt": r = checkText(run.ans, e.a, true); r.why = e.why; if (!r.ok || r.typo) r.best = e.q.replace("___", r.ok ? r.best : e.a[0]); break;
    case "dlg": r = {ok: run.ans === e.a, best: e.a}; break;
    case "fixtype": r = checkText(run.ans, e.a, true); r.why = e.why; break;
    case "type": case "dict": r = checkText(run.ans, e.answers); if (e.type === "dict" && r.ok) r.show = e.fr; break;
    case "tiles": case "ltiles": {
      const txt = run.ans.picked.map(i => e.tiles[i]).join(" ");
      r = e.dir === "fr" ? checkFr(txt, e.answers) : checkText(txt, e.answers);
      if (r.typo){ r.ok = false; r.typo = false; }
      if (e.type === "ltiles" && r.ok) r.show = e.fr;
      break;
    }
    case "speak":
      if (canRecognize()){
        const sc = speechScore(e.en, run.heard);
        r = {ok: sc.ratio >= 0.7, best: e.en, marks: sc.marks, title: sc.ratio >= 0.95 ? "Parfait, très clair !" : sc.ratio >= 0.7 ? "Bien prononcé !" : "Je n'ai pas tout compris", why: sc.ratio < 0.7 ? "Les mots en rouge n'ont pas été reconnus. Réécoute le modèle et réessaie en articulant." : "", retry: sc.ratio < 0.7};
        run.result = r;
      } else r = {ok:true, title:"Bravo !", show:"Continue à t'enregistrer : c'est en t'écoutant que tu progresses."};
      state.oral.items = (state.oral.items || 0) + 1;
      break;
    case "talk":
      r = {ok:true, title:"Super, tu as parlé "+(run.talkSecs || 0)+" s !", show: run.heard ? (run.heard.split(/\s+/).length + " mots compris par l'iPhone.") : "", why:"Astuce : refais la même question demain, tu seras plus fluide."};
      break;
  }
  run.result = r;
  run.phase = "feedback";
  if (r.ok){ run.okCount++; run.combo++; run.maxCombo = Math.max(run.maxCombo, run.combo); beep("good"); }
  else { run.mistakes++; run.combo = 0; beep("bad"); }
  if (e.id && (e.type !== "speak" || r.ok)) srsHit(e.id, r.ok);
  if (!r.ok && e.type !== "speak" && e.type !== "talk" && !e.again) run.queue.push(Object.assign({}, e, {again:true}));
  if (e.type === "speak" || e.type === "talk") save();
  render();
  if (e.type === "dlg" && r.ok) speak(e.a);
}
function next(){
  stopListening();
  run.i++;
  /* une phrase ratée deux fois ne bloque pas la barre de progression */
  run.total = Math.max(run.okCount, Math.min(run.total, run.okCount + (run.queue.length - run.i)));
  if (run.i >= run.queue.length){ finishRun(); return; }
  if (!prepEx()){ finishRun(); return; }
  render(); window.scrollTo(0, 0);
  autoplay();
}
function finishRun(){
  const secs = Math.round((Date.now() - run.t0) / 1000);
  let xp = 0;
  const acc = run.okCount / Math.max(1, run.okCount + run.mistakes);
  if (run.kind === "lesson"){
    xp = 10 + (run.mistakes === 0 ? 5 : 0) + (run.maxCombo >= 8 ? 3 : 0);
    const key = run.unit.id + ":" + run.k;
    const first = !state.nodes[key];
    state.nodes[key] = {done:1, at:today()};
    state.lessons = (state.lessons || 0) + 1;
    if (run.mistakes === 0) state.perfect = (state.perfect || 0) + 1;
    if (!first) xp = Math.round(xp / 2) + 2;
    run.unitDoneNow = first && unitDone(run.unit);
  } else if (run.kind === "practice") xp = 10 + (run.mistakes === 0 ? 5 : 0);
  else xp = Math.max(5, Math.round(run.okCount * 1.5));
  state.oral.secs = (state.oral.secs || 0) + (run.oralSecs || 0);
  const before = xpToday();
  addXp(xp);
  run.xp = xp; run.secs = secs; run.acc = acc; run.goalHit = before < state.goal && xpToday() >= state.goal;
  view = {name:"done"};
  beep("done");
  render();
}
function doneView(){
  const m = Math.floor(run.secs / 60), s = run.secs % 60;
  const title = run.unitDoneNow ? "Unité terminée !" : run.goalHit ? "Objectif du jour atteint !" : run.acc === 1 ? "Leçon parfaite !" : "Leçon terminée !";
  const em = run.unitDoneNow ? "🏆" : run.goalHit ? "🎯" : run.acc === 1 ? "🌟" : "🎉";
  let extra = "";
  if (run.kind === "lesson" && run.k === 3 && run.unit.mission) extra = '<div class="card" style="text-align:left;width:100%"><h3>🎯 Mission vraie vie</h3><p style="margin:6px 0 0">'+fmt(run.unit.mission)+'</p></div>';
  return '<div class="done-screen"><div class="big">'+em+'</div><h1>'+title+'</h1>'
    + '<p class="muted" style="margin:0">🔥 Série : '+streakNow()+' jour'+(streakNow() > 1 ? "s" : "")+' · Aujourd\'hui : '+xpToday()+' / '+state.goal+' XP</p>'
    + '<div class="score-row"><div class="score"><div class="h">XP gagnés</div><div class="v">⚡ '+run.xp+'</div></div><div class="score g"><div class="h">Précision</div><div class="v">🎯 '+Math.round(run.acc * 100)+'%</div></div><div class="score b"><div class="h">Temps</div><div class="v">⏱ '+m+':'+pad(s)+'</div></div></div>'
    + extra
    + '<button class="b3" data-act="home">Continuer</button></div>';
}

/* ------------------------------------------------------------------ */
/* Événements                                                          */
/* ------------------------------------------------------------------ */
let talkTimer = null;
function stopTalk(){
  clearInterval(talkTimer); talkTimer = null;
  if (run && run.mic === "on"){
    run.mic = null;
    run.oralSecs = (run.oralSecs || 0) + (run.talkSecs || 0) - (run.talkCounted || 0);
    run.talkCounted = run.talkSecs || 0;
  }
}
function talkListen(){
  const base = run.heard ? run.heard + " " : "";
  listen({continuous:true,
    onText: t => { run.heard = base + t; const h = document.querySelector(".heard"); if (h) h.textContent = "« " + run.heard + " »"; },
    onEnd: () => { if (run && run.mic === "on" && run.talkSecs < 60) talkListen(); else { stopTalk(); render(); } },
    onError: () => { stopTalk(); render(); }
  });
}
async function onAct(act, el){
  switch(act){
    case "tab": go({name: el.dataset.v}); break;
    case "home": run = null; go({name:"home"}); break;
    case "sec": state.sec = Number(el.dataset.n); save(); render(); break;
    case "fiche": view = {name:"fiche", id: el.dataset.id, from: view.name === "fiche" ? view.from : view.name}; render(); window.scrollTo(0, 0); break;
    case "back-fiche": go({name: view.from === "home" ? "home" : "cours"}); break;
    case "sound": go({name:"sound", id: el.dataset.id}); break;
    case "say": speak(el.dataset.t); break;
    case "sayslow": speak(el.dataset.t, true); break;
    case "node": {
      const u = unitById(el.dataset.u), k = Number(el.dataset.k);
      if (!nodeOpen(u, k) && !nodeDone(u, k)){ toast("🔒 Termine d'abord l'étape d'avant"); return; }
      startRun("lesson", genLesson(u, k), {unit:u, k});
      break;
    }
    case "practice": startRun("practice", genPractice()); break;
    case "unitpractice": { const u = unitById(el.dataset.u); startRun("practice", genPractice(u)); break; }
    case "oral-shadow": {
      const pool = []; startedUnits().forEach(u => sentItems(u).forEach(s => pool.push(s)));
      startRun("oral", take(pool, 8).map(B.speak));
      break;
    }
    case "oral-talk": {
      const pool = ME.talks.slice(); startedUnits().forEach(u => (u.talk || []).forEach(t => pool.push(t)));
      startRun("oral", take(pool, 2).map(B.talk));
      break;
    }
    case "oral-dlg": {
      const us = UNITS.filter(u => u.dialog && nodeOpen(u, 0));
      const u = pick(us.length ? us : [UNITS[0]]);
      const q = []; u.dialog.lines.forEach((l, i) => { if (l[0] === "me") q.push(B.dlg(u, i)); });
      u.dialog.lines.forEach((l, i) => { if (l[0] === "me") q.push(B.speak({id:null, en:l[1], fr:l[2] || ""})); });
      startRun("oral", q);
      break;
    }
    case "oral-listen": {
      const pool = []; startedUnits().forEach(u => sentItems(u).forEach(s => pool.push(s)));
      ME.listen.forEach(x => pool.push({id:null, en:x[0], fr:x[1], u:UNITS[0]}));
      startRun("oral", take(pool, 8).map((s, i) => i % 2 ? B.dict(s) : B.ltiles(s)));
      break;
    }
    case "sound-run": {
      const s = SOUNDS.find(x => x.id === el.dataset.id);
      const q = take(s.pairs, 6).map(B.pair).concat(take(s.sents, 3).map(t => B.speak({id:null, en:t, fr:""})));
      startRun("oral", q);
      break;
    }
    case "copy-mission": {
      const m = missionToday();
      const txt = "Be my English conversation partner for a voice chat. I'm Mathis, a 21-year-old French student on Erasmus in Hungary, and I'm moving to Australia next year to work. My level is around B1: I understand most things but I struggle to build sentences, especially in the past and future.\n\nScenario: " + m.en + "\n\nRules: speak naturally but a little slowly, with an Australian vibe. Keep your turns short (1-3 sentences) and always ask me a question so I keep talking. Don't correct me during the conversation. At the end, when I say \"stop\", give me in French: my 5 most important mistakes with the correct version, and 5 useful expressions I could have used.";
      copyText(txt).then(ok => toast(ok ? "Copié ! Colle-le dans Claude, puis passe en mode vocal 🎙️" : "Impossible de copier"));
      break;
    }
    case "quit":
      if (run && run.kind === "lesson" && run.i > 0 && !confirm("Quitter la leçon ? Ta progression dans cette leçon sera perdue.")) return;
      stopListening(); run = null; go({name:"home"});
      break;
    case "opt": if (run.phase !== "answer") return; run.ans = el.dataset.o; if (ex().type === "wmcq" && ex().say) speak(run.ans); render(); break;
    case "tile": { if (run.phase !== "answer") return; const t = Number(el.dataset.t); run.ans.picked.push(t); const e = ex(); if (e.dir !== "fr") speak(e.tiles[t]); render(); break; }
    case "untile": if (run.phase !== "answer") return; run.ans.picked.splice(Number(el.dataset.p), 1); render(); break;
    case "m": matchTap(el.dataset.s, Number(el.dataset.i)); break;
    case "check": doCheck(); break;
    case "next": next(); break;
    case "retry-speak": run.phase = "answer"; run.result = null; run.heard = ""; render(); break;
    case "nospeak": stopListening(); stopTalk(); run.noSpeakUntil = Date.now() + 15 * 60 * 1000; toast("OK, pas d'oral pendant 15 minutes"); if (!prepEx()){ finishRun(); return; } render(); autoplay(); break;
    case "mic": {
      if (run.mic === "on"){ stopListening(); return; }
      run.mic = "on"; run.heard = ""; render();
      const t0 = Date.now();
      listen({
        onText: t => { run.heard = t; const h = document.querySelector(".heard"); if (h) h.textContent = t; },
        onEnd: t => { run.heard = t; run.mic = null; run.oralSecs = (run.oralSecs || 0) + Math.round((Date.now() - t0) / 1000); if (!t) toast("Je n'ai rien entendu, réessaie"); render(); if (t) doCheck(); },
        onError: c => { run.mic = null; if (state.srBroken) toast("Micro ou reconnaissance vocale refusés : mode enregistrement activé"); else if (c !== "aborted") toast("Problème de micro ("+c+")"); render(); }
      });
      break;
    }
    case "recmic": {
      if (run.mic === "on"){ run.mic = null; run.audio = await recordStop(); render(); return; }
      try{ await recordStart(); run.mic = "on"; render(); }
      catch(e){ toast("Autorise le micro pour t'enregistrer"); }
      break;
    }
    case "playrec": if (run.audio){ try{ new Audio(run.audio).play(); }catch(e){} } break;
    case "talkmic": {
      if (run.mic === "on"){
        if (canRecognize()) stopListening(); else { run.audio = await recordStop(); }
        stopTalk(); render(); return;
      }
      run.mic = "on"; run.talkSecs = run.talkSecs || 0; run.talkCounted = run.talkCounted || 0;
      if (canRecognize()) talkListen();
      else {
        try{ await recordStart(); }catch(e){ run.mic = null; toast("Autorise le micro"); render(); return; }
      }
      clearInterval(talkTimer);
      talkTimer = setInterval(() => {
        if (!run || run.mic !== "on"){ clearInterval(talkTimer); return; }
        run.talkSecs++;
        const tm = document.querySelector(".timer"); if (tm) tm.textContent = "0:" + pad(Math.min(59, run.talkSecs)) + (run.talkSecs >= 30 ? " ✅" : "");
        const cb = document.querySelector('[data-act="check"]'); if (cb && run.talkSecs >= 20) cb.disabled = false;
        if (run.talkSecs >= 60){ if (canRecognize()) stopListening(); else recordStop().then(u => { run.audio = u; render(); }); stopTalk(); render(); }
      }, 1000);
      render();
      break;
    }
    case "toggle-sound": state.sound = !state.sound; save(); render(); break;
    case "push-on": await pushEnable(); break;
    case "push-off": await pushDisable(); break;
    case "push-test": pushTest(); break;
    case "export": {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
      copyText("MATHIS-ENGLISH:" + code).then(ok => toast(ok ? "Code copié ! Garde-le dans tes notes." : "Impossible de copier"));
      break;
    }
    case "import": {
      const c = prompt("Colle ton code de sauvegarde :");
      if (!c) return;
      try{
        const s = JSON.parse(decodeURIComponent(escape(atob(c.trim().replace(/^MATHIS-ENGLISH:/, "")))));
        if (!s || s.v !== 2) throw new Error("bad");
        state = Object.assign(blank(), s); save(); toast("Progression restaurée ✅"); render();
      }catch(e){ toast("Code invalide"); }
      break;
    }
  }
}
function matchTap(side, i){
  const e = ex(), a = run.ans;
  if (a.ok.indexOf(i) >= 0) return;
  if (side === "l") speak(e.pairs[i][0]);
  a.wrong = null;
  if (!a.sel || a.sel[0] === side){ a.sel = [side, i]; render(); return; }
  const other = a.sel[1];
  if (other === i){
    a.ok.push(i); a.sel = null; beep("good");
    const w = e.ids && e.ids[i]; if (w) srsHit(w, true);
    if (a.ok.length === e.pairs.length){
      run.okCount++; run.combo++; run.maxCombo = Math.max(run.maxCombo, run.combo);
      render();
      setTimeout(() => { if (run && ex() === e) next(); }, 450);
      return;
    }
  } else {
    a.wrong = [a.sel, [side, i]]; a.sel = null; run.mistakes++; run.combo = 0; beep("bad");
    const li = side === "l" ? i : other; const w = e.ids && e.ids[li]; if (w) srsHit(w, false);
  }
  render();
}
document.addEventListener("click", ev => {
  const el = ev.target.closest("[data-act]");
  if (!el || el.disabled) return;
  onAct(el.dataset.act, el);
});
document.addEventListener("input", ev => {
  const el = ev.target;
  if (el.dataset.input === "txt" && run){
    run.ans = el.value;
    const b = document.querySelector('[data-act="check"]'); if (b) b.disabled = !canCheck(ex());
  }
  if (el.dataset.input === "cq"){
    view.q = el.value;
    const pos = el.selectionStart;
    render();
    const n = document.querySelector('[data-input="cq"]'); if (n){ n.focus(); try{ n.setSelectionRange(pos, pos); }catch(e){} }
  }
});
document.addEventListener("keydown", ev => {
  if (ev.key === "Enter" && run && view.name === "run" && (ev.target.tagName === "TEXTAREA" || ev.target.tagName === "INPUT")){
    ev.preventDefault();
    if (run.phase === "answer") doCheck(); else next();
  }
});
document.addEventListener("change", ev => {
  const el = ev.target, k = el.dataset.change;
  if (!k) return;
  if (k === "goal") state.goal = Number(el.value);
  if (k === "voice"){ state.voice = el.value; speak("G'day! This is my new voice."); }
  if (k === "hour"){ state.push.hour = Number(el.value); if (state.push.on) pushSync(); }
  save(); render();
});
function after(){
  if (view.name === "run" && run && run.phase === "answer"){
    const t = document.querySelector('[data-input="txt"]');
    if (t && !t.disabled && document.activeElement !== t) setTimeout(() => { try{ t.focus({preventScroll:true}); }catch(e){} }, 50);
  }
}
function copyText(text){
  if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(() => true, () => fallbackCopy(text));
  return Promise.resolve(fallbackCopy(text));
}
function fallbackCopy(text){
  try{ const ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly",""); ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); const ok = document.execCommand("copy"); ta.remove(); return ok; }catch(e){ return false; }
}

/* ------------------------------------------------------------------ */
/* Rappels (Web Push via les fonctions Netlify)                        */
/* ------------------------------------------------------------------ */
function b64ToU8(b){ const p = "=".repeat((4 - b.length % 4) % 4); const s = atob((b + p).replace(/-/g,"+").replace(/_/g,"/")); return Uint8Array.from(s, c => c.charCodeAt(0)); }
function tz(){ try{ return Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Budapest"; }catch(e){ return "Europe/Budapest"; } }
async function api(path, body){
  const r = await fetch("/api/push/" + path, {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(body)});
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json().catch(() => ({}));
}
async function pushEnable(){
  try{
    const perm = await Notification.requestPermission();
    if (perm !== "granted"){ toast("Notifications refusées"); render(); return; }
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({userVisibleOnly:true, applicationServerKey: b64ToU8(VAPID_PUBLIC)});
    state.push.on = true; state.push.endpoint = sub.endpoint; save();
    await pushSync(sub);
    toast("Rappels activés 🔔");
  }catch(e){ console.error(e); toast("Impossible d'activer les rappels (" + (e.message || e) + ")"); }
  render();
}
async function pushSync(sub){
  try{
    if (!sub){ const reg = await navigator.serviceWorker.ready; sub = await reg.pushManager.getSubscription(); }
    if (!sub) return;
    await api("subscribe", {sub: sub.toJSON(), hour: state.push.hour, tz: tz(), streak: streakNow(), lastDone: state.streak.last === today() ? today() : "", goalHit: xpToday() >= state.goal});
  }catch(e){}
}
async function pushDisable(){
  try{ const reg = await navigator.serviceWorker.ready; const sub = await reg.pushManager.getSubscription(); if (sub){ await api("unsubscribe", {endpoint: sub.endpoint}).catch(() => {}); await sub.unsubscribe(); } }catch(e){}
  state.push.on = false; state.push.endpoint = null; save(); render();
}
async function pushTest(){ try{ await api("test", {endpoint: state.push.endpoint}); toast("Notification envoyée, regarde ton écran 👀"); }catch(e){ toast("Échec du test (" + e.message + ")"); } }
function pushDone(){
  if (!state.push.on || !state.push.endpoint) return;
  api("done", {endpoint: state.push.endpoint, day: today(), streak: streakNow(), tz: tz(), goalHit: xpToday() >= state.goal}).catch(() => { state.push.pending = true; save(); });
}
window.addEventListener("online", () => { if (state.push.pending){ state.push.pending = false; save(); pushDone(); } });

/* ------------------------------------------------------------------ */
/* Service worker et démarrage                                         */
/* ------------------------------------------------------------------ */
if ("serviceWorker" in navigator){
  navigator.serviceWorker.register("sw.js").catch(() => {});
  navigator.serviceWorker.addEventListener("message", ev => {
    if (ev.data && ev.data.type === "update" && !document.querySelector(".update")){
      const d = document.createElement("div"); d.className = "update";
      d.innerHTML = "✨ Nouvelle version de l'appli <button>Mettre à jour</button>";
      d.querySelector("button").onclick = () => location.reload();
      document.body.appendChild(d);
    }
  });
}
if (state.push.on) setTimeout(pushSync, 1500);
const params = new URLSearchParams(location.search);
if (params.get("go") === "practice" && Object.keys(state.srs).length) { startRun("practice", genPractice()); }
else render();
window.addEventListener("pagehide", save);
window.__me = {get run(){ return run; }, get state(){ return state; }};
})();
