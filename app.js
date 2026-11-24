/* ===== Fiber Academy · Instructor prototype · app logic =====
   Daily status first; full progress till date on drill-down.
   Built for scale: progress, attendance and alerts are calculated automatically; scores and
   sheets can be bulk-uploaded; trainees graduate and cohorts get archived when done. */
(function () {
"use strict";
/* ---------- icons ---------- */
const I = {
  home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>', users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.3.2 4 1.8 4.5 4.5"/>',
  check:'<path d="M5 12l5 5 9-11"/>', okc:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>', clip:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12l2 2 4-4"/>',
  msg:'<path d="M4 5h16v11H8l-4 4z"/>', cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  plan:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v16M3 14.5h18"/>', chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', file:'<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>', warn:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.1"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', ride:'<path d="M2 7h12v9H2z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
  shield:'<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>', lab:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>',
  chev:'<path d="M9 6l6 6-6 6"/>', chevl:'<path d="M15 6l-6 6 6 6"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>', send:'<path d="M4 12l16-8-6 16-2-7z"/>',
  dl:'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>', up:'<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>', refresh:'<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8"/><path d="M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16"/><path d="M20 20v-4h-4"/>',
  map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>', badge:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M8.5 16c.7-1.6 2-2.5 3.5-2.5s2.8.9 3.5 2.5"/>',
  bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', trend:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>', play:'<path d="M8 5l11 7-11 7z"/>', cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/><path d="M22 9v6"/>',
  archive:'<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>', layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>', bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>', logout:'<path d="M15 4h4v16h-4"/><path d="M10 8l-4 4 4 4M6 12h10"/>', ext:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v6H4V6h6"/>', star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>'
};
const ic = (n, s) => `<svg ${s ? `width="${s}" height="${s}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${I[n] || ""}</svg>`;
const GLOBE = '<svg viewBox="0 0 48 48" width="40" height="40"><circle cx="24" cy="24" r="21" fill="#0f766e"/><path d="M6 17c8 3 28 3 36 0M4 25c10 3 30 3 40 0M7 33c8 3 26 3 34 0" stroke="#fff" stroke-width="3.2" fill="none"/></svg>';
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], DOW = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const fd = d => `${DOW[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`, fs = d => `${MON[d.getMonth()]} ${d.getDate()}`;
const same = (a, b) => iso(a) === iso(b), pct = (a, b) => b ? Math.round(a / b * 100) : 0, avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const WD = (w, d) => `Week ${w} · Day ${d}`, WDi = i => WD(Math.floor(i / 5) + 1, i % 5 + 1), first = n => n.split(" ")[0];
const ini = n => n.split(" ").map(x => x[0]).join("").slice(0, 2);
const AVC = ["#0f766e", "#2b6cb0", "#7c3aed", "#b45309", "#be185d", "#047857", "#4338ca", "#0e7490"];
const avc = n => AVC[[...n].reduce((a, c) => a + c.charCodeAt(0), 0) % AVC.length];
const av = (n, s = 32) => `<span class="av" style="background:${avc(n)};width:${s}px;height:${s}px">${ini(n)}</span>`;
const dTitle = i => DAY_INFO[Math.floor(i / 5) + 1][i % 5][0], dItems = i => DAY_INFO[Math.floor(i / 5) + 1][i % 5][1], dLab = i => DAY_INFO[Math.floor(i / 5) + 1][i % 5][2];
/* evaluations (program checkpoints + ride-along evaluations) live in data.js → EVALS */
const CP = k => EVALS.find(c => c.k === k), EV = CP;
const PROG = EVALS.filter(e => e.group === "prog"), RIDES = EVALS.filter(e => e.group === "ride");
/* ---------- seeded demo data ---------- */
function rng(seed) { let h = 1779033703; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 3432918353), h = h << 13 | h >>> 19; return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
let nameIdx = 0;
const COH = COHORTS.map(c => {
  const plan = buildPlan(c.start); let ci = plan.filter(p => p < TODAY).length; const fin = ci >= 45; if (fin) ci = 45;
  const cw = fin ? 9 : Math.floor(ci / 5) + 1, cd = fin ? 5 : ci % 5 + 1, trainees = [];
  for (let k = 0; k < c.size; k++) {
    const name = nameAt(nameIdx++), R = rng(c.id + name);
    let risk = Math.pow(R(), 4) * .75; if (k === 1 || k === 8) risk = .62 + R() * .2; if (k === 0 && c.id === "FF-DAL-2611") risk = .25;
    if (fin) risk *= .6;
    const extended = fin && k === 6;  // one trainee per finished cohort didn't make it
    const days = [];
    for (let i = 0; i < ci; i++) {
      const items = dItems(i), t = dayType(Math.floor(i / 5) + 1, i % 5 + 1).type, r1 = R(), r2 = R();
      let att = r1 < .01 + risk * .07 ? "A" : r1 < .06 + risk * .2 ? "L" : r1 > .985 ? "E" : "P";
      if (extended && i % 7 === 3) att = "A";
      let st;
      if (t === "chk") st = "k"; else if (t === "ride" || t === "disp") st = att === "A" ? "ab" : "f";
      else if (!items) st = att === "A" ? "ab" : "d";
      else if (!fin && i >= ci - 2 && (r2 < risk * .3 || (att === "A" && risk > .3))) st = "b";
      else st = i < ci - 2 && r2 < risk * .07 ? "b" : "d";
      days.push({ st, att, open: st === "b" ? 1 + Math.floor(R() * Math.min(2, items)) : 0 });
    }
    if (k === 0 && c.id === "FF-DAL-2611") days[5] = { st: "b", att: "P", open: 1 };
    const tItems = fin ? 0 : dItems(ci), ck = R();
    const act = ck < .9 - risk * .5;
    const today = fin ? null : { items: tItems, done: tItems && act ? Math.max(1, Math.round(tItems * Math.max(0, Math.min(1, .35 + R() * (1.25 - risk))))) : 0, act, at: `${7 + Math.floor(R() * 2)}:${String(Math.floor(R() * 59)).padStart(2, "0")} AM` };
    // scores
    const sc = {}, crit = {};
    const ex = () => Math.round(Math.max(58, Math.min(100, 97 - risk * 30 + (R() - .5) * 8)));
    if (ci > 13) { sc.scc = ex(); if (sc.scc < 80 && ci > 16) sc.sccR = 80 + Math.floor(R() * 12); }
    if (ci > 33) { sc.cap = ex(); if (sc.cap < 80 && ci > 37) sc.capR = (extended ? 72 : 80 + Math.floor(R() * 10)); if (extended) { sc.cap = 71; } }
        // mentor ratings for each ride-along evaluation (1–5 per RIDE criterion)
    RIDES.forEach(e => { if (ci > e.i) crit[e.k] = e.params.map(() => Math.max(1, Math.min(5, Math.round(4.2 - risk * 2.2 + (R() - .5) * 2)))); });
    const sign = fin ? !extended : ci >= 44 ? R() > .22 : false;
    // instructor evaluations: older ones done; the latest one in each group is partly still waiting for you
    const ev = {}, latest = g => EVALS.filter(e => e.group === g && ci > e.i).pop();
    EVALS.forEach(e => { if (ci <= e.i) return;
      const waiting = !fin && e === latest(e.group) && e.i >= ci - 8 && (k + e.i) % 3 !== 0;
      if (waiting) { ev[e.k] = { state: (k + e.i) % 7 === 1 ? "draft" : "pending" }; if (ev[e.k].state === "draft") ev[e.k].params = e.params.map((_, j) => j < 2 ? 3 : null); return; }
      const base = e.kind === "ride" ? null : 3.4 - risk * 2.4;
      const params = e.kind === "ride" ? crit[e.k].map(v => Math.max(1, Math.min(5, v + (R() < .15 ? (R() < .5 ? -1 : 1) : 0)))) : e.params.map(() => Math.max(1, Math.min(4, Math.round(base + (R() - .5) * 1.6))));
      if ((fin && !extended) || e.k === "climb") for (let j = 0; j < params.length; j++) if (params[j] === 1) params[j] = 2;
      ev[e.k] = { state: "released", params, comment: "" };
    });
    if (extended && ev.prac) ev.prac.params = ev.prac.params.map((v, j) => j === 2 ? 1 : v);
    const rel = {};
    const xs = (EXIT_SEED[c.id] || []).find(x => x[0] === k), exit = xs && xs[1] < ci ? { i: xs[1], reason: xs[2], note: xs[3], by: ME.name, on: fs(plan[Math.min(44, xs[1] + 1)]), seeded: true } : null;
    trainees.push({ mgr: MANAGERS[k % 3], exit, ev, id: c.id + "-" + k, name, emp: "E" + String(400000 + (nameIdx * 7919) % 99999).padStart(6, "0"), cohort: c.id, risk, days, today, sc, crit, sign, rel, extended,
      last: fin ? "—" : today.act ? `Today ${today.at}` : R() < .5 ? "Yesterday" : "2 days ago" });
  }
  return Object.assign({}, c, { plan, ci, cw, cd, fin, trainees, gradDate: fs(plan[44]) });
});
const ALLC = () => COH, cohOf = id => COH.find(c => c.id === id);
const ALLT = () => COH.flatMap(c => c.trainees), tr = id => ALLT().find(t => t.id === id);
/* ---------- state ---------- */
const KEY = "fa-instructor-v11";
function fresh() { return { coh: "FF-DAL-2611", tf: "all", tday: "all", tq: "", sort: "today", page: 1, sel: {}, drawer: null, range: "10", att: {}, attLocked: {}, rel: {}, ov: {}, done: {}, sent: [],
  cf: "alert", csel: null, cal: { y: 2026, m: 10 }, efilter: "exam", notifs: 3, cst: {}, archived: {}, grad: {}, ext: {}, imports: [], ctab: "overview", ins: "all", tw: {}, texp: {}, atab: "today", ktab: "exam", l1rem: {}, ev: {}, etab: {}, ek: "", exit: {}, xf: "all", mgr: {}, mseen: {}, rfb: {}, rtab: "updates", wk: {}, wsel: {}, move: {}, cover: {}, coverMine: {}, rcourse: "", gtab: "grad", stab: "cal", itab: "ins", rtopic: "all", rweek: 0, rq: "", rtype: "all",
  auto: { prefill: true, attremind: true, noact: true, prefillride: true, evremind: true, mgrsend: true, nudge: true, weekly: true, grad: false, archive: true } }; }
let S; try { S = JSON.parse(localStorage.getItem(KEY)) || fresh(); if (!S.auto || !S.texp || !S.ev || !S.exit || !S.mseen || !S.cover) S = fresh(); } catch (e) { S = fresh(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
/* ---------- cohort lifecycle ---------- */
const cst = c => S.cst[c.id] || c.status;
const isActive = c => cst(c) === "active";
const mine = c => c.mine !== false || !!(S.cover[c.id] && S.cover[c.id].to >= iso(TODAY));
const myC = () => COH.filter(mine);
const activeC = () => COH.filter(c => isActive(c) && mine(c));
const archivedOn = c => S.archived[c.id] || c.archivedOn || "";
function fixCoh() { const c = cohOf(S.coh); if (S.coh === "ALL" && activeC().length) return; if (!c || !mine(c) || cst(c) === "archived") S.coh = activeC().length ? activeC()[0].id : (S.coh === "ALL" ? "NONE" : (c && mine(c) && cst(c) !== "archived" ? S.coh : "NONE")); }
fixCoh();
const scopeC = () => S.coh === "ALL" ? activeC() : cohOf(S.coh) ? [cohOf(S.coh)] : [];
const scoped = () => scopeC().flatMap(c => c.trainees);
const curC = () => S.coh === "ALL" ? activeC()[0] : cohOf(S.coh) || activeC()[0];
/* ---------- per-trainee data (with overrides from uploads & your actions) ---------- */
const ov = t => S.ov[t.id] || {};
/* ---- evaluation engine ---- */
function evData(t, k) {
  const e = EV(k), c = cohOf(t.cohort); if (!e || c.ci <= e.i) return null;
  const seed = t.ev[k] || { state: "pending" }, o = S.ev[t.id + "-" + k] || {};
  const mentor = e.kind === "ride" ? (ov(t)["m" + k] || t.crit[k]) : null;
  const auto = e.kind === "exam" ? (ov(t)[k] !== undefined ? ov(t)[k] : t.sc[k]) : null, autoR = e.kind === "exam" ? (ov(t)[k + "R"] !== undefined ? ov(t)[k + "R"] : t.sc[k + "R"]) : null;
  let params = (o.params || seed.params || e.params.map(() => null)).slice();
  if (e.kind === "ride" && S.auto.prefillride) params = params.map((v, j) => v == null ? mentor[j] : v);
  const state = o.state || seed.state, done = params.every(v => v != null);
  const a = done ? avg(params) : null, best = auto == null ? null : Math.max(auto, autoR || 0);
  const pass = !done ? null : e.kind === "exam" ? best >= 80 && !params.includes(1) : e.kind === "ride" ? a >= 3 && !params.includes(1) : a >= 2.5 && !params.includes(1);
  return { e, state, params, mentor, auto, autoR, best, avg: a, pass, done, comment: o.comment != null ? o.comment : seed.comment || "", when: fs(c.plan[e.i]) };
}
const released = (t, k) => { const d = evData(t, k); return !!d && d.state === "released"; };
const evPass = (t, k) => { const d = evData(t, k); return d && d.state === "released" ? d.pass : null; };
/* legacy accessors used by analytics: exams → auto score; practicals → pass/redo once released; rides → released average */
const score = (t, k) => { const base = k.replace(/R$/, ""), e = EV(base);
  if (e && e.kind === "exam" || !e) return ov(t)[k] !== undefined ? ov(t)[k] : t.sc[k];
  const d = evData(t, k); if (!d || d.state !== "released") return null;
  return e.kind === "ride" ? +d.avg.toFixed(1) : d.pass ? "pass" : "redo"; };
const crit = (t, k) => { const d = evData(t, k); return d ? (d.state === "released" ? d.params : d.mentor) : null; };
const examBest = (t, k) => { const a = score(t, k), b = score(t, k + "R"); return a == null ? null : Math.max(a, b || 0); };
const signed = t => ov(t).sign !== undefined ? ov(t).sign : t.sign;
const attAt = (t, i) => (ov(t).att || {})[i] || t.days[i].att;
const attOf = t => S.att[t.id] || (S.auto.prefill ? "P" : "?");
const attSrc = t => S.att[t.id] ? "you" : S.auto.prefill ? "default" : "";
const attTaken = t => !!S.attLocked[t.cohort];
const ATTL = { P: "Present", L: "Late", A: "Absent", E: "Excused", "?": "Not marked" };
const lastAct = t => t.today && t.today.act ? "First activity " + t.today.at : "No lesson activity yet today";
const openItems = t => Math.max(0, t.days.reduce((a, d) => a + d.open, 0) - (S.done[t.id] || 0));
function reqs(t) {
  const c = cohOf(t.cohort), s = stat(t), at = (i, f) => c.ci > i ? f() : null;
  const st = k => { const d = evData(t, k); return !d ? "upcoming" : d.state !== "released" ? (EV(k).group === "ride" ? "with mentor" : "waiting for you") : d.pass ? "passed" : "not yet"; };
  const rideDone = RIDES.filter(e => c.ci > e.i && released(t, e.k)), rideAvg = rideDone.length ? avg(rideDone.map(e => evData(t, e.k).avg)).toFixed(1) : "";
  return [
    ["All lessons & labs complete", c.ci >= 44 ? !openItems(t) : null, openItems(t) ? `${openItems(t)} item${openItems(t) > 1 ? "s" : ""} open` : c.ci >= 44 ? "Complete" : `${s.prog}% so far`],
    ["Climb practical & Safety Competency Check passed", at(13, () => evPass(t, "climb") === true && evPass(t, "scc") === true), `Climb ${st("climb")} · Safety check ${st("scc")}${score(t, "scc") != null ? " (" + examBest(t, "scc") + "%)" : ""}`],
    ["Capstone passed (written + practical)", at(34, () => evPass(t, "cap") === true && evPass(t, "prac") === true), c.ci <= 33 ? "Week 7 · Days 4–5" : `Written ${st("cap")} · practical ${st("prac")}`],
    ["4 ride-along evaluations passed", c.ci > 43 ? RIDES.every(e => evPass(t, e.k) === true) : null, `${rideDone.length} of 4 submitted by mentor${rideAvg ? " · avg " + rideAvg + " / 5" : ""}`],
    ["Attendance ≥ 90%", c.ci >= 44 ? s.attPct >= 90 : null, `${s.attPct}% · ${s.abs} absent`],
    ["Mentor sign-off", c.ci >= 44 ? signed(t) : null, signed(t) ? `Signed by ${c.mentor}` : c.ci >= 44 ? "Waiting for " + c.mentor : "After Week 9"]
  ];
}
const ready = t => reqs(t).every(r => r[1] === true);
const exitOf = t => S.exit[t.id] === false ? null : S.exit[t.id] || t.exit;
const inC = c => c.trainees.filter(t => !exitOf(t) && !S.move[t.id]);
const XR = x => EXIT_REASONS[x.reason] || ["Other", "Voluntary"];
function life(t) { if (exitOf(t)) return "exit"; if (S.move[t.id]) return "moved"; const c = cohOf(t.cohort); if (S.grad[t.id] || (c.fin && !t.extended && !S.ext[t.id])) return "grad"; if (S.ext[t.id] || (c.fin && t.extended)) return "ext"; return "active"; }
function warn(t) {
  const c = cohOf(t.cohort), r = [], s0 = statBase(t);
  if (s0.attPct < 90) r.push(`Attendance ${s0.attPct}%`);
  const abs10 = t.days.slice(-10).filter((d, j) => attAt(t, t.days.length - Math.min(10, t.days.length) + j) === "A").length; if (abs10 >= 2) r.push(`${abs10} absences in 10 days`);
  if (t.days.length >= 10) { const rate = a => pct(a.filter(d => ["d", "f", "k"].includes(d.st)).length, a.length); const drop = rate(t.days.slice(0, -5)) - rate(t.days.slice(-5)); if (drop >= 25) r.push(`On-time down ${drop} pts`); }
  EVALS.forEach(e => { if (evPass(t, e.k) === false) r.push(`${e.short} not yet passed`); });
  if (!c.fin && t.today && t.today.items && !t.today.act) r.push("No lesson activity today");
  return r;
}
function statBase(t) {
  const ds = t.days, att = ds.map((d, i) => attAt(t, i)), cnt = k => att.filter(a => a === k).length, base = att.filter(a => a !== "E").length;
  return { attPct: pct(base - cnt("A"), base || 1), abs: cnt("A"), lateIn: cnt("L") };
}
function stat(t) {
  const c = cohOf(t.cohort), ds = t.days, b = statBase(t), open = openItems(t), L = life(t);
  const late = ds.filter(d => d.st === "l").length, work = ds.filter(d => d.st !== "k" && d.st !== "f" && d.st !== "ab"), ontime = pct(work.filter(d => d.st === "d").length, work.length || 1);
  const prog = c.fin ? 100 : Math.min(100, Math.round((c.ci + (t.today && t.today.items ? t.today.done / t.today.items : .5)) / 45 * 100));
  const exams = ["scc", "cap"].map(k => score(t, k)).filter(v => v != null);
  const w = L === "active" ? warn(t) : [];
  const status = L !== "active" ? L : open ? "behind" : w.length >= 2 || (w.length && t.risk > .5) ? "risk" : "ok";
  return Object.assign(b, { open, late, ontime, prog, exAvg: exams.length ? Math.round(avg(exams)) : null, status, warn: w, todayPct: t.today && t.today.items ? pct(t.today.done, t.today.items) : null });
}
const STAT = { ok: ["t", "On track"], risk: ["a", "At risk"], behind: ["r", "Behind"], grad: ["g", "Graduated"], ext: ["x", "Moved cohort"], moved: ["x", "Moved cohort"], exit: ["r", "Exited"] };
/* daily status — the first thing you see for every trainee */
function today(t) {
  const c = cohOf(t.cohort); if (!isActive(c) || c.fin || exitOf(t) || S.move[t.id]) return null;
  const a = attOf(t), it = t.today.items;
  if (S.att[t.id] === "A" || (attTaken(t) && a === "A")) return { k: "abs", l: "Absent", c: "r" };
  if (S.att[t.id] === "E" || (attTaken(t) && a === "E")) return { k: "exc", l: "Excused", c: "x" };
  if (!it) { const ty = dayType(c.cw, c.cd).type; return { k: "field", l: ty === "chk" ? "Checkpoint day" : ty === "ride" || ty === "disp" ? "On ride" : dLab(c.ci).includes("Graduation") ? "Graduation" : "In lab", c: "t" }; }
  if (t.today.done >= it) return { k: "done", l: "Finished today", c: "g" };
  if (t.today.done) return { k: "prog", l: `${t.today.done} of ${it} done`, c: "t" };
  return { k: "ns", l: "Not started", c: "a" };
}
/* ---------- evaluations queue ---------- */
function evalItems(group) {
  const out = [];
  scopeC().forEach(c => c.trainees.forEach(t => EVALS.forEach(e => {
    if ((group && e.group !== group) || c.ci <= e.i || life(t) !== "active" && cst(c) === "active") return;
    const d = evData(t, e.k); if (!d) return;
    out.push({ id: t.id + "-" + e.k, t, c, e, d, group: e.group, state: d.state === "released" ? "done" : d.state, flag: d.done && d.pass === false });
  })));
  return out;
}
const wkDue = () => activeC().filter(x => lastWeek(x) < x.cw && !(S.wk[x.id + "-" + lastWeek(x)] || {}).shared).length;
const pendingN = g => evalItems(g).filter(x => x.state !== "done").length;
/* ---------- coaching alerts ---------- */
function alerts() {
  const out = [];
  scoped().forEach(t => { if (life(t) !== "active") return; const s = stat(t), c = cohOf(t.cohort);
    if (s.open) { const bi = t.days.map((d, i) => [d, i]).filter(([d]) => d.st === "b").pop(); const dI = bi ? bi[1] : c.ci - 1;
      out.push({ id: t.id + "-beh", t, title: `${s.open} item${s.open > 1 ? "s" : ""} behind`, text: `${first(t.name)} hasn't finished ${s.open} lesson${s.open > 1 ? "s" : ""} from ${WDi(dI)} (${fs(c.plan[dI])}).`, day: WDi(dI), n: s.open, tpl: 0 }); }
    const abs = t.days.slice(-3).filter((d, j) => attAt(t, t.days.length - Math.min(3, t.days.length) + j) === "A").length + (attOf(t) === "A" ? 1 : 0);
    if (abs) out.push({ id: t.id + "-abs", t, title: "Missed a session", text: `${first(t.name)} was marked absent ${abs}× in the last few days.`, day: "a recent", n: abs, tpl: 2 });
    EVALS.forEach(e => { if (evPass(t, e.k) === false) out.push({ id: t.id + "-f" + e.k, t, title: `${e.short} · not yet passed`, text: `${first(t.name)} didn't pass the ${e.title}. ${e.group === "ride" ? "Plan extra rides on the weak criteria." : "A retake or redo needs to be booked."}`, day: "", n: 0, tpl: 3 }); });
  });
  return out;
}
const isSent = a => S.sent.some(s => s.aid === a.id);
const openAlerts = () => alerts().filter(a => !isSent(a));
/* ---------- UI atoms ---------- */
const pill = (c, t) => `<span class="pill ${c}">${t}</span>`;
const btn = (t, act, extra = "", cls = "") => `<span class="btn ${cls}" data-act="${act}" ${extra}>${t}</span>`;
const lnk = (h, t) => `<span class="lnk" data-act="go" data-to="${h}">${t}</span>`;
const bar = (p, c = "") => `<div class="bar ${c}"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></div>`;
const ct = (i, t, r = "") => `<div class="ct">${ic(i)}${t}<div class="r">${r}</div></div>`;
const chk = on => `<span class="chk ${on ? "on" : ""}">${on ? ic("check") : ""}</span>`;
const kcard = (i, k, v, f, act = "", cls = "") => `<div class="kcard ${cls}" ${act}><div class="kt"><span class="ki">${ic(i)}</span>${k}</div><div class="kv">${v}</div><div class="kf">${f}</div>${KD[k] ? `<div class="kd">${KD[k]}</div>` : ""}</div>`;
const tick = v => v === true ? `<span class="rq ok">${ic("check")}</span>` : v === false ? `<span class="rq no">${ic("x")}</span>` : `<span class="rq pd">${ic("clock")}</span>`;
const HC = { d: ["d", "Complete"], l: ["d", "Complete"], b: ["b", "Not complete · behind"], f: ["f", "Field / ride day"], k: ["k", "Checkpoint"], ab: ["ab", "Absent"] };
const LEGEND = `<div class="lg"><span><i style="background:#34b38a"></i>Complete</span><span><i style="background:#e06464"></i>Not complete (behind)</span><span><i style="background:#cfe6f5"></i>Field day</span><span><i style="background:#ffe9a8"></i>Checkpoint</span><span><i style="background:repeating-linear-gradient(135deg,#e06464 0 3px,#f08a8a 3px 6px)"></i>Absent</span><span><i style="background:#bfe3dc"></i>Today</span></div>`;
const FEED = FEEDBACK_TEMPLATES;
/* metric glossary — every number on screen says what it means */
const DEF = {
  ontime: ["Complete", "share of lessons finished so far; anything still open counts as not complete."],
  att: ["Attendance", "days present or late ÷ training days so far (excused days don't count)."],
  prog: ["Till date", "how much of the 9-week, 45-day program is complete."],
  open: ["Carried over", "lessons still open from an earlier day."],
  
  exAvg: ["Exam avg", "average of the Safety Competency Check and Capstone scores so far."],
  behind: ["Behind", "has lessons still open from an earlier day."],
  risk: ["At risk", "nothing open, but 2+ warning signs (attendance under 90%, on-time dropping, checkpoint below pass)."],
  ok: ["On track", "nothing open and no warning signs."],
  scc: ["Safety check", "average exam score on the Safety Competency Check and the share who passed your evaluation (exam 80%+ and demonstration)."],
  cap: ["Capstone", "share who passed both the written and the practical evaluation."],
  ride: ["Ride avg", "your released ride-along evaluations, averaged across the 8 RIDE criteria, out of 5 (pass 3)."],
  proj: ["Projected", "trainees on course to graduate on time (on track, or at most 2 lessons behind)."],
  outcome: ["Outcome", "projected graduates for active cohorts; actual graduates for finished ones."],
  today: ["Today", "progress on today's self-paced lessons."],
  atttoday: ["Attendance today", "your mark for today — shown once you take attendance."],
  rate: ["Rate", "days present or late ÷ training days (excused days don't count)."],
  latec: ["Late / Absent", "number of training days marked late or absent."]
};
const defs = keys => `<div class="defs">${keys.map(k => `<span><b>${DEF[k][0]}</b> — ${DEF[k][1]}</span>`).join("")}</div>`;
const KD = {
  "Ready": "Scored with nothing flagged — safe to release in one click.",
  "Needs review": "Below the pass mark or a low criterion — check before releasing.",
  "Done": "Already released; trainees can see these results.",
  "Complete": "Share of lessons finished so far.",
  "Attendance": "Days present or late ÷ training days so far.",
  "Safety check": "Average exam score; pass also needs your demonstration ratings.",
  "Ride avg": "Your released ride-along evaluations, out of 5; pass is 3.",
  "Projected graduates": "On course to graduate on time if nothing changes.",
  "Graduated": "Completed every requirement and received a certificate.",
  "Ready to graduate": "Meet all six requirements, including mentor sign-off.",
  "Not ready": "Missing at least one requirement — hover ✕ to see which.",
  "Extended": "Not graduating today; continuing with a catch-up plan.",
  "Exits": "Trainees who left before graduating; their access is deactivated.",
  "Attrition rate": "Share of enrolled trainees who left the program.",
  "Voluntary": "Left by choice (resigned, personal, relocation, medical).",
  "Average exit week": "On average, the program week in which trainees leave."
};
const sbox = (k, v, d, cls = "") => `<div><span>${k}</span><b class="${cls}">${v}</b><small>${d}</small></div>`;
const fill = (s, a) => s.replace("{first}", first(a.t.name)).replace("{n}", a.n || 1).replace("{day}", a.day || "an earlier day");
/* ---------- routing / shell ---------- */
const FLOW = [["#/today", "Today"], ["#/trainees", "Trainees · daily status"], ["#/trainee/FF-DAL-2611-1", "Trainee · progress till date"], ["#/attendance", "Attendance"], ["#/coaching", "Coaching"], ["#/checkpoints", "Program checkpoints"], ["#/rides", "Ride-alongs · mentor updates"], ["#/weekly", "Weekly performance card"], ["#/cohorts", "Cohorts · cover another"], ["#/graduation", "Graduation & exits"], ["#/schedule", "Schedule & program plan"], ["#/resources", "Resources"], ["#/insights", "Insights & reports"], ["#/uploads", "Uploads & automation"]];
function parse() { const p = (location.hash || "#/flow").replace(/^#\//, "").split("/"); return { r: p[0] || "flow", a: p[1], b: p[2] }; }
function nav(h) { if (location.hash === h) render(); else location.hash = h; }
let openDD = null, q = "";
function shell(r, body) {
  const pP = pendingN("prog"), pR = unseenN(), al = openAlerts().length, attP = scopeC().filter(x => !x.fin && isActive(x) && !S.attLocked[x.id]).length;
  const gradToday = activeC().filter(c => c.ci === 44).length;
  const G = [["DAILY", [["home", "Today", "today", ""], ["users", "Trainees", "trainees", ""], ["badge", "Attendance", "attendance", attP ? `<span class="cnt">${attP}</span>` : ""], ["msg", "Coaching", "coaching", al ? `<span class="cnt">${al}</span>` : ""]]],
    ["EVALUATE", [["shield", "Checkpoints", "checkpoints", pP ? `<span class="cnt t">${pP}</span>` : ""], ["ride", "Ride-alongs", "rides", pR ? `<span class="cnt t">${pR}</span>` : ""], ["chart", "Weekly cards", "weekly", wkDue() ? `<span class="cnt t">${wkDue()}</span>` : ""]]],
    ["PROGRAM", [["layers", "Cohorts", "cohorts", ""], ["cap", "Graduation & exits", "graduation", gradToday ? `<span class="cnt t">${gradToday}</span>` : ""], ["cal", "Schedule", "schedule", ""], ["file", "Resources", "resources", ""]]],
    ["MORE", [["bulb", "Insights & reports", "insights", ""], ["up", "Uploads & automation", "uploads", ""]]]];
  const on = { trainee: "trainees", cohort: "cohorts", exits: "graduation", plan: "schedule", reports: "insights" }[r] || r;
  const navh = G.map(([g, it]) => `<div class="ml">${g}</div><div class="nav">${it.map(([i, l, h, x]) => `<div class="nl ${on === h ? "on" : ""}" data-act="go" data-to="#/${h}">${ic(i)}<span>${l}</span>${x}</div>`).join("")}</div>`).join("");
  const act = activeC(), done = myC().filter(c => cst(c) === "completed");
  const opts = `${act.length ? `<optgroup label="Active"><option value="ALL" ${S.coh === "ALL" ? "selected" : ""}>All my cohorts · ${act.reduce((a, c) => a + inC(c).length, 0)}</option>${act.map(c => `<option value="${c.id}" ${S.coh === c.id ? "selected" : ""}>${c.id} · ${LOC(c)} · W${c.cw} D${c.cd}${c.mine === false ? " · covering" : ""}</option>`).join("")}</optgroup>` : `<option value="NONE" selected>No active cohort</option>`}${done.length ? `<optgroup label="Completed">${done.map(c => `<option value="${c.id}" ${S.coh === c.id ? "selected" : ""}>${c.id} · graduated</option>`).join("")}</optgroup>` : ""}`;
  return `<div class="app"><aside class="sb"><div class="brand" data-act="go" data-to="#/flow">${GLOBE}<div><b>Fiber Academy</b><small>INSTRUCTOR</small></div></div>${navh}
<div class="me"><div class="a">${ME.ini}</div><div><b>${ME.name}</b><small>${ME.role} · ${act.length ? [...new Set(act.map(LOC))].join(", ") : "no active cohort"}</small></div></div></aside>
<div class="main"><div class="top"><div class="cohsel">${ic("users")}<select id="cohsel">${opts}</select><span class="ib s" data-act="mycoh" title="Cover a cohort">${ic("users")}</span></div><div class="srch">${ic("search")}<input id="gq" placeholder="Find a trainee (any cohort)" autocomplete="off" value="${esc(q)}">${q ? srchRes() : ""}</div>
<div class="tr"><span class="ib" data-act="dd" data-v="n">${ic("bell")}${S.notifs ? '<i class="dot"></i>' : ""}</span><span class="av0">${ME.ini}</span>${openDD === "n" ? notifs() : ""}</div></div>
<div class="sc" id="sc"><div class="wrap" id="wrap">${body}</div></div></div></div>`;
}
function srchRes() { const k = q.toLowerCase(), l = myC().flatMap(c => c.trainees).filter(t => t.name.toLowerCase().includes(k) || t.emp.toLowerCase().includes(k)).slice(0, 8); return `<div class="srch-res">${l.map(t => `<div class="dd-item" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 28)}<div style="flex:1"><b>${t.name}</b><span>${t.cohort} · ${STAT[stat(t).status][1]}${cst(cohOf(t.cohort)) === "archived" ? " · archived" : ""}</span></div></div>`).join("") || '<div class="empty">No match</div>'}</div>`; }
function notifs() { const a = openAlerts().slice(0, 4), pp = pendingN("prog"), pr = unseenN(), g = activeC().filter(c => c.ci === 44);
  return `<div class="dd-panel"><div class="hdr">Notifications</div>${g.map(c => `<div class="dd-item" data-act="go" data-to="#/graduation" data-gc="${c.id}"><span class="ico">${ic("cap")}</span><div><b>${c.id} graduates today</b><span>${c.trainees.filter(ready).length} of ${c.trainees.length} ready</span></div></div>`).join("")}${pp ? `<div class="dd-item" data-act="go" data-to="#/checkpoints"><span class="ico">${ic("shield")}</span><div><b>${pp} checkpoint evaluations waiting</b><span>Rate the fixed parameters, then release</span></div></div>` : ""}${pr ? `<div class="dd-item" data-act="go" data-to="#/rides"><span class="ico">${ic("ride")}</span><div><b>${pr} new mentor updates</b><span>Rides logged, ratings changed, evaluations submitted</span></div></div>` : ""}${a.map(x => `<div class="dd-item" data-act="open" data-id="${x.t.id}">${av(x.t.name, 30)}<div><b>${x.t.name} · ${x.title}</b><span>${x.t.cohort}</span></div></div>`).join("")}</div>`; }
function crumbs(p) { return `<div class="bc">${p.map(([h, t], i) => (i ? '<span class="m">›</span>' : "") + (h ? lnk(h, t) : `<b>${t}</b>`)).join("")}</div>`; }
/* ================= SCREENS ================= */
function vFlow() {
  const d = ["Today's status for every trainee first", "Daily status board, list and progress grid", "Full 9-week journey, scores, attendance", "One pass: everyone starts as Present", "Automatic alerts with ready-to-send messages", "Rate fixed parameters, then release; sent to managers", "Run by the mentor — you review changes and give feedback", "End-of-week card, shared with managers", "Your cohorts; cover another one for a few days", "Graduate, move to another cohort, or record an exit", "Calendar of your sessions + the 9-week plan", "Every programme material, with or without a cohort", "Cohort comparison, trends and auto-drafted reports", "Bulk uploads and automations"];
  return `<div class="hd"><div><div class="h1">Fiber Academy · instructor prototype</div><div class="sub">${ME.name} · ${ME.site} · ${activeC().length} active cohorts (${activeC().reduce((a, c) => a + c.trainees.length, 0)} trainees), 1 completed, 1 archived · Today is <b>${fd(TODAY)}</b>.</div></div><div class="r">${btn(ic("play") + "Start walkthrough", "go", 'data-to="#/today"')}</div></div>
<div class="notice t">${ic("bolt")}<span><b>Daily status up front, full history on drill-down.</b> Progress, lateness and alerts are calculated from lesson activity; attendance takes one pass (everyone starts as Present); checkpoint scores, ride reviews, attendance sheets and sign-offs can be bulk-uploaded.</span></div>
<div class="flowgrid">${FLOW.map((f, i) => `<div class="fstep" data-act="go" data-to="${f[0]}"><div class="n">${i + 1}</div><b>${f[1]}</b><span>${d[i]}</span></div>`).join("")}</div>`;
}
/* ---- daily status board (shared by Today + Trainees) ---- */
function dayBoard(ts, clickable) {
  const T = ts.map(t => [t, today(t)]).filter(x => x[1]), N = T.length;
  const n = k => T.filter(([, s]) => (k === "abs" ? ["abs", "exc"] : [k]).includes(s.k)).length, carry = T.filter(([t]) => openItems(t)).length;
  const items = [...new Set(scopeC().filter(c => !c.fin).map(c => dItems(c.ci)))].filter(Boolean);
  const tiles = [
    ["done", "Finished today", n("done"), "g", "okc", `Completed all ${items.length === 1 ? items[0] : "of today's"} self-paced lessons planned for today.`],
    ["prog", "In progress", n("prog"), "t", "clock", "Opened today's lessons but haven't finished all of them yet."],
    ["ns", "Not started", n("ns"), "a", "play", "No lesson opened yet today — may need a nudge."],
    ["field", "In lab or on a ride", n("field"), "t", "lab", "No self-paced work today; with you in the lab or with their mentor."],
    ["abs", "Absent or excused", n("abs"), "r", "badge", "Marked absent or excused in today's attendance."],
    ["carry", "Carrying over work", carry, "r", "warn", "Still have lessons open from an earlier day (behind)."]];
  return `<div class="dboard">${tiles.map(([k, l, v, c, i, d]) => `<div class="dbt ${c} ${S.tday === k ? "on" : ""}" ${clickable ? `data-act="tday" data-v="${k}"` : `data-act="tdaygo" data-v="${k}"`} title="${d}"><div class="dbh"><span class="ico">${ic(i)}</span><b>${v}<small> / ${N}</small></b></div><div class="dbl">${l}</div><p>${d}</p></div>`).join("")}</div>`;
}
/* ---- Today ---- */
function vToday() {
  const ts = scoped(), c = curC(), all = S.coh === "ALL", T = ts.filter(t => today(t));
  const pP = pendingN("prog"), pR = unseenN(), al = openAlerts(), noAtt = scopeC().filter(x => !x.fin && isActive(x) && !S.attLocked[x.id]);
  const acts = [];
  activeC().filter(x => x.ci === 44).forEach(x => acts.push(["cap", `${x.id} graduates today`, `${x.trainees.filter(ready).length} of ${x.trainees.length} meet every requirement · ${x.trainees.filter(t => !signed(t)).length} mentor sign-offs missing`, btn(ic("cap") + "Open graduation", "go", `data-to="#/graduation" data-gc="${x.id}"`, "xs"), false]));
  if (noAtt.length) acts.push(["badge", `Attendance not taken yet · ${noAtt.map(x => x.id).join(", ")}`, S.auto.prefill ? "Everyone starts as Present — mark anyone late, absent or excused, then confirm. Takes under a minute." : "Mark each trainee present, late, absent or excused, then confirm.", btn("Take attendance", "go", 'data-to="#/attendance"', "xs"), true]);
  if (pP) acts.push(["shield", `${pP} program checkpoint evaluation${pP > 1 ? "s" : ""} to complete`, "Practicals and exams waiting for your ratings on the fixed parameters. Nothing is released until you submit.", btn("Evaluate", "go", 'data-to="#/checkpoints"', "xs"), false]);
  if (pR) acts.push(["ride", `${pR} new mentor update${pR > 1 ? "s" : ""} on ride-alongs`, "Rides logged, ratings changed or evaluations submitted by mentors. Review and give feedback where needed.", btn("Review", "go", 'data-to="#/rides"', "xs"), false]);
  scopeC().filter(x => !x.fin && isActive(x) && !(S.wk[x.id + "-" + lastWeek(x)] || {}).shared && lastWeek(x) < x.cw).forEach(x => acts.push(["chart", `Week ${lastWeek(x)} card for ${x.id} not shared yet`, "Review the end-of-week performance card and share it with managers.", btn("Open card", "go", 'data-to="#/weekly"', "xs"), false]));
  if (al.length) acts.push(["msg", `${al.length} coaching alert${al.length > 1 ? "s" : ""}`, "Trainees who are behind, missed a session or scored below the pass mark — each has a suggested message", btn(ic("send") + "Nudge all behind", "nudgeall", "", "xs") + btn("Open", "go", 'data-to="#/coaching"', "xs gh"), true]);
  if (!acts.length) acts.push(["okc", "You're all caught up", "Nothing needs your attention right now", "", false]);
  const actH = acts.map(([i, t, s, b, hi]) => `<div class="act ${hi ? "hi" : ""}"><span class="ico ${hi ? "red" : ""}">${ic(i)}</span><div class="rm"><b>${t}</b><span>${s}</span></div><div style="display:flex;gap:6px">${b}</div></div>`).join("");
  // today's sessions, one per cohort in scope
  const sess = scopeC().filter(x => !x.fin).map(x => { const lab = dLab(x.ci), it = dItems(x.ci), tt = x.trainees.filter(t => today(t)), fin = tt.filter(t => today(t).k === "done").length;
    return `<div class="sess"><div class="ss-l"><span class="chipw">${ic("cal")}${x.id} · ${WD(x.cw, x.cd)}</span><div class="h2" style="margin-top:8px">${dTitle(x.ci)}</div><p class="sub" style="margin-top:2px">${lab ? `<b>${lab}</b> — you're running it.` : "Self-paced day — no session for you."} ${WEEK_INFO[x.cw][1]}</p><div style="margin-top:8px">${btn(ic("file") + `Materials (${materialsFor(x.ci).length})`, "mats", `data-c="${x.id}" data-i="${x.ci}"`, "xs gh")}</div></div>
<div class="ss-r">${it ? `<div class="big">${pct(fin, tt.length)}%</div><span class="m small">of trainees finished all ${it} of today's lessons</span>${bar(pct(fin, tt.length))}` : (S.attLocked[x.id] ? `<div class="big">${tt.filter(t => ["P", "L"].includes(attOf(t))).length}<small>/${tt.length}</small></div><span class="m small">marked present or late</span>` : `<div class="big" style="font-size:18px">Not taken</div><span class="m small">attendance for today</span>`)}</div></div>`; }).join("");
  const watch = ts.filter(t => life(t) === "active").map(t => [t, stat(t)]).filter(([, s]) => s.status !== "ok").sort((a, b) => b[1].open - a[1].open || b[1].warn.length - a[1].warn.length).slice(0, 8).map(x => x[0]);
  return `<div class="hd"><div><div class="h1">Good morning, <em>${first(ME.name)}</em></div><div class="sub">${fd(TODAY)} · ${all ? `All ${activeC().length} active cohorts · ${T.length} trainees in training today` : `${c.id} · ${WD(c.cw, c.cd)} · ${WEEK_INFO[c.cw][0]}`}</div></div></div>
${coverNotices()}<div class="c">${ct("clock", "Daily status", `<span class="m small">Updated from lesson activity · click a tile to see who</span>`)}${dayBoard(ts, false)}</div>
<div class="c">${ct("bolt", "Needs you today")}${actH}</div>
<div class="c">${ct("lab", "Today's sessions")}<p class="sub" style="margin:-6px 0 10px">What each cohort is doing today and how far they've got.</p><div class="sesss">${sess || '<div class="empty">No sessions today.</div>'}</div></div>
<div class="c">${ct("warn", "Watchlist", lnk("#/trainees", "All trainees " + ic("chev")))}<p class="sub" style="margin:-6px 0 8px">Trainees who are <b>behind</b> (lessons open from an earlier day) or <b>at risk</b> (2+ warning signs). The reasons are listed under each name.</p>${watch.length ? `<div class="wlist">${watch.map(t => { const s = stat(t), d = today(t); return `<div class="wrow" data-act="open" data-id="${t.id}">${av(t.name, 30)}<div class="rm"><b>${t.name} ${all ? `<span class="m small" style="font-weight:600">· ${t.cohort}</span>` : ""}</b><span>${[s.open ? `${s.open} open from earlier` : "", ...s.warn].filter(Boolean).slice(0, 3).join(" · ")}</span></div>${d ? pill(d.c, d.l) : ""}${pill(STAT[s.status][0], STAT[s.status][1])}</div>`; }).join("")}</div>` : '<div class="empty">Everyone is on track.</div>'}</div>`;
}
/* ---- progress grid: This week / Last 10 days / Till date ---- */
function grid(list, mode) {
  const single = S.coh !== "ALL" ? curC() : null;
  let cols, head;
  if (mode === "all") { cols = Array.from({ length: 45 }, (_, i) => ({ abs: i })); head = Array.from({ length: 9 }, (_, w) => `<div class="hh wkh" style="grid-column:span 5">W${w + 1}${single && single.cw === w + 1 ? " · now" : ""}</div>`).join(""); }
  else if (mode === "week") { cols = [0, 1, 2, 3, 4].map(j => ({ wk: j })); head = cols.map(x => `<div class="hh">${single ? `D${x.wk + 1}<br>${fs(single.plan[(single.cw - 1) * 5 + x.wk])}` : "Day " + (x.wk + 1)}</div>`).join(""); }
  else { cols = Array.from({ length: 10 }, (_, k) => ({ rel: k - 9 })); head = cols.map(x => { if (single) { const i = single.ci + x.rel; return `<div class="hh ${!x.rel ? "td" : ""}">${i < 0 ? "" : !x.rel ? "Today" : WDi(i).replace("Week ", "W").replace(" · Day ", "·D") + "<br>" + fs(single.plan[i])}</div>`; } return `<div class="hh ${!x.rel ? "td" : ""}">${!x.rel ? "Today" : x.rel + "d"}</div>`; }).join(""); }
  let h = `<div class="heat ${mode === "all" ? "dense" : ""}" style="grid-template-columns:minmax(150px,190px) repeat(${cols.length},minmax(0,1fr)) 64px"><div></div>${head}<div class="hh">Till date</div>`;
  list.forEach(t => { const c = cohOf(t.cohort), s = stat(t);
    h += `<div class="nm" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 24)}<span>${t.name}</span></div>`;
    cols.forEach(x => { const i = x.abs != null ? x.abs : x.wk != null ? (c.cw - 1) * 5 + x.wk : c.ci + x.rel; h += cell(t, c, i, mode === "all"); });
    h += `<div style="text-align:center">${pill(STAT[s.status][0], s.prog + "%")}</div>`; });
  return h + "</div>";
}
function cell(t, c, i, dense) {
  if (i < 0 || i > 44) return `<div class="hc u"></div>`;
  if (exitOf(t) && i > exitOf(t).i) return `<div class="hc xo" title="After exit"></div>`;
  if (i === c.ci && !c.fin) { const p = t.today.items ? pct(t.today.done, t.today.items) : null; return `<div class="hc t" data-act="open" data-id="${t.id}" title="Today${p != null ? " · " + p + "%" : ""}">${dense ? "" : p != null ? p + "%" : ""}</div>`; }
  const ex = exitOf(t); if (ex && i > ex.i) return `<div class="hc xo" title="${fs(c.plan[i])} · after exit"></div>`;
  if (i >= c.ci) return `<div class="hc u" title="${fs(c.plan[i])} · upcoming"></div>`;
  const d = t.days[i], a = attAt(t, i), st = a === "A" && (d.st === "f" || d.st === "d") ? "ab" : d.st, [cl, lb] = HC[st];
  return `<div class="hc ${cl}" data-act="dayinfo" data-id="${t.id}" data-i="${i}" title="${WDi(i)} · ${fs(c.plan[i])} · ${lb}${d.open ? " · " + d.open + " open" : ""} · ${{ P: "present", L: "late", A: "absent", E: "excused" }[a]}">${dense ? "" : d.st === "b" ? d.open : a === "A" ? "A" : a === "L" ? "L" : ""}</div>`;
}
const rangeSeg = () => `<div class="seg">${[["byweek", "By week"], ["week", "This week"], ["10", "Last 10 days"], ["all", "Till date"]].map(([k, l]) => `<span class="${S.range === k ? "on" : ""}" data-act="range" data-v="${k}">${l}</span>`).join("")}</div>`;
/* ---- Trainees ---- */
function vTrainees() {
  const fin = scopeC().every(c => c.fin);
  let list = scoped().map(t => [t, stat(t), today(t)]);
  const cnt = k => list.filter(([, s]) => k === "all" || s.status === k).length;
  if (S.tf !== "all") list = list.filter(([, s]) => s.status === S.tf);
  if (S.tday !== "all") list = list.filter(([t, , d]) => S.tday === "carry" ? openItems(t) : d && (S.tday === "abs" ? ["abs", "exc"].includes(d.k) : d.k === S.tday));
  if (S.tq) list = list.filter(([t]) => (t.name + t.emp).toLowerCase().includes(S.tq.toLowerCase()));
  const TO = { abs: 0, ns: 1, prog: 2, field: 3, exc: 4, done: 5 }, ord = { behind: 0, risk: 1, ok: 2, ext: 3, moved: 3, grad: 4, exit: 5 };
  const sorters = { today: (a, b) => (a[2] ? TO[a[2].k] : 9) - (b[2] ? TO[b[2].k] : 9) || b[1].open - a[1].open, status: (a, b) => ord[a[1].status] - ord[b[1].status] || b[1].open - a[1].open, name: (a, b) => a[0].name.localeCompare(b[0].name), prog: (a, b) => a[1].prog - b[1].prog, att: (a, b) => a[1].attPct - b[1].attPct };
  list.sort(sorters[S.sort] || sorters.today);
  const per = 15, pages = Math.max(1, Math.ceil(list.length / per)); if (S.page > pages) S.page = pages;
  const page = list.slice((S.page - 1) * per, S.page * per), selN = Object.keys(S.sel).filter(k => S.sel[k]).length, allOn = page.length && page.every(([t]) => S.sel[t.id]);
  const H = (k, t, cls = "") => `<span class="sortable ${cls}" data-act="sort" data-v="${k}">${t}${S.sort === k ? " ▾" : ""}</span>`;
  const rows = page.map(([t, s, d]) => { const a = attOf(t);
    return `<div class="tr2 ${S.sel[t.id] ? "sel" : ""}" data-act="open" data-id="${t.id}"><span data-act="selone" data-id="${t.id}">${chk(S.sel[t.id])}</span><div class="nm">${av(t.name)}<div style="min-width:0"><span style="display:block">${t.name}</span><small class="m" style="font-weight:600">${S.coh === "ALL" ? t.cohort + " · " : ""}${t.emp}</small></div></div>
<div>${d ? `${pill(d.c, d.l)}${t.today.items ? `<div style="margin-top:5px">${bar(pct(t.today.done, t.today.items), d.k === "ns" ? "a" : "")}</div>` : ""}` : pill(STAT[s.status][0], STAT[s.status][1])}</div>
<div class="hide-sm">${d ? (attTaken(t) || S.att[t.id] ? `<span class="small ${["A", "?"].includes(a) ? "neg" : ""}" style="font-weight:700">${ATTL[a]}</span>` : '<span class="m small">Not taken</span>') : '<span class="m small">—</span>'}</div>
<div class="hide-xs">${s.open ? `<b class="neg">${s.open} open</b>` : '<span class="m">—</span>'}</div><div class="hide-sm">${bar(s.prog)}<span class="m small">${s.prog}% · att ${s.attPct}%</span></div><div class="hide-sm" style="text-align:right"><span class="lnk" data-act="go" data-to="#/trainee/${t.id}">Progress ${ic("chev")}</span></div></div>`; }).join("");
  const segs = [["all", "All"], ["behind", "Behind"], ["risk", "At risk"], ["ok", "On track"], ...(fin ? [["grad", "Graduated"], ["ext", "Extended"]] : []), ...(cnt("exit") ? [["exit", "Exited"]] : []), ...(cnt("moved") ? [["moved", "Moved"]] : [])].map(([k, l]) => `<span class="${S.tf === k ? "on" : ""}" data-act="filt" data-v="${k}">${l} · ${cnt(k)}</span>`).join("");
  return `<div class="hd"><div><div class="h1">Trainees</div><div class="sub">${fin ? "Final results for this cohort." : `Daily status for ${fd(TODAY)} first — open anyone for their full progress till date.`}</div></div><div class="r">${btn(ic("dl") + "Export", "csv", "", "gh")}</div></div>
${fin ? "" : `<div class="c" style="padding:14px 16px">${dayBoard(scoped(), true)}${S.tday !== "all" ? `<div style="margin-top:10px"><span class="lnk" data-act="tday" data-v="all">${ic("x")} Clear daily filter</span></div>` : ""}</div>`}
<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><div class="seg">${segs}</div><div class="cinput" style="margin-left:auto">${ic("search")}<input id="tq" placeholder="Name or employee ID" value="${esc(S.tq)}"></div></div>
${selN ? `<div class="bulk">${selN} selected<span style="margin-left:auto"></span>${btn(ic("send") + "Send message", "bulkmsg", "", "xs")}${fin ? "" : btn("Mark present today", "bulkpresent", "", "xs gh")}${btn("Clear", "selclear", "", "xs gh")}</div>` : ""}
<div class="c" style="padding:12px"><div class="tlist"><div class="tr2 h"><span data-act="selpage">${chk(allOn)}</span>${H("name", "Trainee")}${H("today", fin ? "Result" : "Today")}<span class="hide-sm">Attendance today</span><span class="hide-xs">Carried over</span>${H("prog", "Till date", "hide-sm")}<span class="hide-sm"></span></div>${rows || '<div class="empty">No trainees match.</div>'}</div>
${defs(["today", "atttoday", "open", "prog", "behind", "risk"])}<div class="pager"><span class="m">${list.length} trainee${list.length === 1 ? "" : "s"}</span><span class="ib s ${S.page === 1 ? "dis" : ""}" data-act="pg" data-v="${S.page - 1}">${ic("chevl")}</span>${Array.from({ length: pages }, (_, i) => `<span class="pgn ${i + 1 === S.page ? "on" : ""}" data-act="pg" data-v="${i + 1}">${i + 1}</span>`).join("")}<span class="ib s ${S.page === pages ? "dis" : ""}" data-act="pg" data-v="${S.page + 1}">${ic("chev")}</span></div></div>
<div class="c">${ct("chart", "Progress grid", rangeSeg())}<div style="margin-top:12px">${S.range === "byweek" ? weekGrid(page.map(x => x[0])) : LEGEND + grid(page.map(x => x[0]), S.range)}</div><p class="m small" style="margin-top:8px;${S.range === "byweek" ? "display:none" : ""}">Each square is one training day. The number in a red square is how many lessons are still open from that day; "A" = absent, "L" = late. The last column is progress till date. Hover a cell for details. ${S.range === "all" ? "Till date shows every program day from Week 1." : "Switch to <b>Till date</b> for the whole program."}</p></div>`;
}
/* ---- quick view drawer ---- */
function drawer() {
  if (!S.drawer) return ""; const t = tr(S.drawer); if (!t) return ""; const s = stat(t), c = cohOf(t.cohort), d = today(t);
  const strip = t.days.slice(-10).map((x, k) => cell(t, c, t.days.length - Math.min(10, t.days.length) + k, false)).join("") + (c.fin ? "" : cell(t, c, c.ci, false));
  return `<div class="drawer" id="drawer"><div class="dh">${av(t.name, 44)}<div style="flex:1"><div class="h2">${t.name}</div><div class="m small">${t.cohort} · ${t.emp} · ${c.fin ? "program complete" : WD(c.cw, c.cd)}</div></div><span class="ib s" data-act="closedr">${ic("x")}</span></div>
<div class="db">${exitOf(t) ? exitBanner(t, exitOf(t), false) : ""}${d ? `<div class="tnow ${d.c}"><div class="lbl" style="margin:0">Today · ${dTitle(c.ci)}</div><div style="display:flex;align-items:center;gap:10px;margin-top:6px"><b style="font-size:18px">${d.l}</b><span style="margin-left:auto" class="small">${lastAct(t)}</span></div>${t.today.items ? `<div style="margin-top:8px">${bar(pct(t.today.done, t.today.items))}</div>` : ""}${s.open ? `<div class="small neg" style="margin-top:8px">+ ${s.open} item${s.open > 1 ? "s" : ""} carried over from earlier days</div>` : ""}</div>` : `<div class="tnow g"><b style="font-size:18px">${STAT[s.status][1]}</b></div>`}
<div class="mini">${sbox("Till date", s.prog + "%", "of the program done")}${sbox("Complete", s.ontime + "%", "lessons finished so far")}${sbox("Attendance", s.attPct + "%", "days present or late", s.attPct < 90 ? "neg" : "")}${sbox("Exam avg", s.exAvg != null ? s.exAvg + "%" : "—", "checkpoint exams")}</div>
<div><div class="lbl">Last 10 training days${c.fin ? "" : " + today"}</div><div class="strip" style="grid-template-columns:repeat(${Math.min(10, t.days.length) + (c.fin ? 0 : 1)},1fr)">${strip}</div></div>
${drawerLessons(t)}${s.warn.length ? `<div><div class="lbl">Signals</div><div class="chips">${s.warn.map(w => `<span class="pill a">${w}</span>`).join("")}</div></div>` : ""}
<div class="note">This is the quick view. ${lnk("#/trainee/" + t.id, "Open full progress till date " + ic("chev"))}</div></div>
<div class="df">${btn("Full progress " + ic("chev"), "go", `data-to="#/trainee/${t.id}"`)}${btn(ic("send") + "Message", "msg1", `data-id="${t.id}"`, "gh")}${s.open ? btn("Nudge", "nudge1", `data-id="${t.id}"`, "gh") : ""}</div></div>`;
}
/* ---- Trainee profile: progress till date ---- */
function vTrainee(id) {
  const t = tr(id); if (!t) return `<div class="empty">Trainee not found.</div>`;
  const c = cohOf(t.cohort), s = stat(t), d = today(t), L = life(t), arch = cst(c) === "archived", X = exitOf(t);
  const journey = WEEKS.map(w => { const idx = [0, 1, 2, 3, 4].map(j => (w.n - 1) * 5 + j), past = idx.filter(i => i < c.ci), wp = past.length ? pct(past.filter(i => ["d", "f", "k"].includes(t.days[i].st)).length, past.length) : null;
    return `<div class="jw ${w.n === c.cw && !c.fin ? "cur" : ""}"><div class="jwh"><b>Week ${w.n}</b><span>${WEEK_INFO[w.n][0]}</span></div>${idx.map(i => { const dd = c.plan[i]; let cls = "u", lab = "Upcoming", sub = "";
      if (i < c.ci) { const x = t.days[i], a = attAt(t, i); cls = HC[a === "A" && (x.st === "f" || x.st === "d") ? "ab" : x.st][0]; lab = HC[cls][1]; sub = { P: "", L: "late in", A: "absent", E: "excused" }[a]; if (x.open) sub = x.open + " open"; }
      else if (i === c.ci && !c.fin) { cls = "t"; lab = d ? d.l : "Today"; }
      return `<div class="jd hc ${cls}" data-act="dayinfo" data-id="${t.id}" data-i="${i}" title="${WDi(i)} · ${dTitle(i)}"><small>${DOW[dd.getDay()]} ${fs(dd)}</small><b>${lab}</b>${sub ? `<span>${sub}</span>` : ""}</div>`; }).join("")}<div class="jwp">${wp == null ? '<span class="m small">—</span>' : `<b>${wp}%</b><span class="m small">complete</span>`}</div></div>`; }).join("");
  const evList = g => (g === "prog" ? PROG : RIDES).map(e => { const d = evData(t, e.k);
    const right = !d ? `<span class="m small">${fs(c.plan[e.i])}</span>` : d.state !== "released" ? (e.group === "ride" ? pill("x", "With mentor") : pill(EVST[d.state][0], EVST[d.state][1])) : `${e.kind === "exam" ? `<b class="small">${d.best}%</b>` : e.kind === "ride" ? `<b class="small">${d.avg.toFixed(1)}/5</b>` : ""} ${resPill(d)}${e.group === "prog" ? " " + mgrPill(t, e.k) : ""}`;
    return `<div class="row ${d ? "clk" : ""}" ${d ? `data-act="evopen" data-id="${t.id}" data-k="${e.k}"` : ""}><span class="ico">${ic(e.group === "ride" ? "ride" : e.kind === "exam" ? "shield" : "lab")}</span><div class="rm"><b>${e.title}</b><span>${WDi(e.i)}${d ? " · " + evInput(t, d) : " · upcoming"}</span></div>${right}</div>`; }).join("");
  const R = reqs(t), att = t.days.map((x, i) => attAt(t, i)), ac = k => att.filter(a => a === k).length;
  const absList = t.days.map((x, i) => [attAt(t, i), i]).filter(([a]) => a === "A").map(([, i]) => fs(c.plan[i])).join(", ");
  const msgs = S.sent.filter(m => m.tid === t.id).slice(-4).reverse().map(m => `<div class="bub"><b>You · ${m.when}</b>${esc(m.text)}</div>`).join("");
  const gradBtn = L === "grad" ? btn(ic("cap") + "Certificate", "cert", `data-id="${t.id}"`, "gh") : (!arch && c.ci >= 44 && ready(t)) ? btn(ic("cap") + "Graduate", "grad1", `data-id="${t.id}"`) : "";
  return `${crumbs([["#/trainees", "Trainees"], [null, t.name]])}
<div class="c phead">${av(t.name, 56)}<div style="flex:1;min-width:0"><div class="h1" style="font-size:22px">${t.name}</div><div class="sub" style="margin-top:2px">${t.emp} · ${t.cohort} · ${c.site} · mentor ${c.mentor} · ${c.fin ? `program ended ${c.gradDate}` : `${WD(c.cw, c.cd)} of 9 weeks · graduation ${c.gradDate}`}</div><div class="chips" style="margin-top:8px">${pill(STAT[s.status][0], STAT[s.status][1])}${arch ? pill("x", "Archived cohort · read-only") : ""}${s.warn.map(w => pill("a", w)).join("")}</div></div>
<div class="r" style="display:flex;gap:8px;flex-wrap:wrap">${arch || X ? "" : btn(ic("send") + "Message", "msg1", `data-id="${t.id}"`, "gh") + (s.open ? btn("Nudge", "nudge1", `data-id="${t.id}"`, "gh") : "") + btn(ic("cal") + "Book 1:1", "book1", `data-id="${t.id}"`, "gh")}${gradBtn}${!arch && !X && L === "active" ? btn(ic("refresh") + "Move to cohort", "move1", `data-id="${t.id}"`, "gh") + btn(ic("logout") + "Record exit", "exitrec", `data-id="${t.id}"`, "gh dng") : ""}</div></div>
${moveOf(t) ? `<div class="notice t">${ic("refresh")}<span><b>Moved to ${moveOf(t).to}</b> · rejoins at Week ${moveOf(t).week} · ${MOVE_REASONS[moveOf(t).reason]} · progress carried over (${moveOf(t).prog}%)</span><div class="r">${btn("Undo", "moveundo", `data-id="${t.id}"`, "xs gh")}</div></div>` : ""}
${X ? exitBanner(t, X, !arch && isActive(c)) : ""}
<div class="g g12">
<div class="c">${ct("clock", "Today")}${d ? `<div class="tnow ${d.c}" style="margin:0"><div class="small" style="font-weight:700">${dTitle(c.ci)}</div><b style="font-size:20px;display:block;margin-top:4px">${d.l}</b>${t.today.items ? `<div style="margin-top:8px">${bar(pct(t.today.done, t.today.items))}</div><div class="small" style="margin-top:4px">${t.today.done} of ${t.today.items} items</div>` : ""}<div class="small" style="margin-top:6px">${lastAct(t)} · attendance ${attTaken(t) || S.att[t.id] ? ATTL[attOf(t)].toLowerCase() : "not taken yet"}</div></div>` : `<div class="empty">${L === "grad" ? "Graduated · " + c.gradDate : L === "ext" || L === "moved" ? "Moved to another cohort" : L === "exit" ? "Left the program · access deactivated" : "Program complete"}</div>`}</div>
<div class="c">${ct("trend", "Progress till date", `<span class="m small">${c.ci} of 45 training days</span>`)}<div class="stats6">${sbox("Program", s.prog + "%", "of the 9-week program complete")}${sbox("Complete", s.ontime + "%", "of lessons finished so far")}${sbox("Not complete", s.open, "lessons still open from earlier days (behind)", s.open ? "neg" : "")}${sbox("Attendance", s.attPct + "%", "days present or late (excused not counted)", s.attPct < 90 ? "neg" : "")}${sbox("Exam avg", s.exAvg != null ? s.exAvg + "%" : "—", "Safety check and Capstone; pass 80%")}</div></div></div>
${weekCard(t)}${lessonCard(t)}
<div class="c">${ct("cal", "Full journey · every training day", LEGEND)}<div class="journey">${journey}</div><p class="m small" style="margin-top:8px">Click a day for details. Weekends and holidays are skipped.</p></div>
<div class="g g2"><div class="c">${ct("shield", "Program checkpoints", lnk("#/checkpoints", "All " + ic("chev")))}<div class="rows">${evList("prog")}</div></div><div class="c">${ct("ride", "Ride-along evaluations · by mentor", lnk("#/rides", "All " + ic("chev")))}<div class="rows">${evList("ride")}</div></div></div><div class="g g2">
<div class="c">${ct("badge", "Attendance till date")}<div class="mini" style="grid-template-columns:repeat(4,1fr)">${sbox("Present", ac("P"), "days")}${sbox("Late", ac("L"), "days")}${sbox("Absent", ac("A"), "days", ac("A") ? "neg" : "")}${sbox("Excused", ac("E"), "days")}</div><p class="m small" style="margin-top:8px">Rate ${s.attPct}% — present or late ÷ training days so far; excused days don't count against it.</p><p class="m small" style="margin-top:10px">${absList ? "Absent on " + absList : "No absences."}</p></div>
<div class="c">${ct("cap", "Graduation readiness", L === "grad" ? pill("g", "Graduated") : ready(t) ? pill("g", "Ready") : "")}<div class="rows">${R.map(([l, v, dt]) => `<div class="row">${tick(v)}<div class="rm"><b style="font-size:13px">${l}</b><span>${dt}</span></div></div>`).join("")}</div></div></div>
<div class="c">${ct("msg", "Messages from you")}${msgs || '<div class="m small">No messages yet.</div>'}</div>`;
}
/* ---- Attendance ---- */
function vAttendance() {
  const T = S.atab || "today", tabs = [["today", "Today"], ["live", "Live sessions"], ["ride", "Ride-alongs"]].map(([k, l]) => `<span class="${T === k ? "on" : ""}" data-act="atab" data-v="${k}">${l}</span>`).join("");
  const head2 = `<div class="hd"><div><div class="h1">Attendance</div><div class="sub">You take attendance for your live sessions. <b>Today</b> is where you mark it; <b>Live sessions</b> shows the history. Ride-along attendance is recorded by the mentor and shown read-only in <b>Ride-alongs</b>.</div></div><div class="r">${btn(ic("up") + "Upload sign-in sheet", "upload", 'data-t="att"', "gh")}</div></div><div><div class="seg">${tabs}</div></div>`;
  if (T === "live") return head2 + vLive();
  if (T === "ride") return head2 + vRides();
  const cs = scopeC().filter(c => !c.fin && isActive(c));
  if (!cs.length) return `<div class="h1">Attendance</div><div class="c"><div class="empty">This cohort has finished. ${lnk("#/cohort/" + S.coh, "See final attendance in the cohort")}</div></div>`;
  const blocks = cs.map(c => { const lab = isRide(c.ci) ? `Ride day · with mentor ${c.mentor} (mentor records ride attendance; mark only who reported in)` : dLab(c.ci) || "Self-paced day", ts = inC(c), locked = S.attLocked[c.id], n = k => ts.filter(t => attOf(t) === k).length;
    const cards = ts.map(t => { const a = attOf(t), src = attSrc(t);
      return `<div class="ap ${a === "?" ? "U" : a}">${av(t.name, 28)}<b>${t.name}<small>${a === "?" ? "Not marked" : src === "you" ? "Set by you" : "Present (default)"}</small></b>${locked ? pill(a === "P" ? "g" : a === "L" ? "a" : a === "E" ? "x" : "r", ATTL[a]) : `<span class="tg">${["P", "L", "A", "E"].map(k => `<span class="${a === k ? "on " + k : ""}" data-act="att" data-id="${t.id}" data-v="${k}" title="${ATTL[k]}">${k}</span>`).join("")}</span>`}</div>`; }).join("");
    return `<div class="c">${ct("badge", `${c.id} · ${fd(TODAY)}`, locked ? pill("g", "Confirmed") : pill("a", "Not confirmed"))}
<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px"><div><b style="color:var(--navy)">${lab}</b><div class="m small">${WD(c.cw, c.cd)} · ${dTitle(c.ci)}</div></div><span style="margin-left:auto"></span>${pill("g", n("P") + " present")}${pill("a", n("L") + " late")}${pill("r", n("A") + " absent")}${n("E") ? pill("x", n("E") + " excused") : ""}${n("?") ? pill("x", n("?") + " not marked") : ""}</div>
${locked ? "" : `<div class="notice t" style="margin-bottom:12px">${ic("badge")}<span>${S.auto.prefill ? "<b>Everyone starts as Present.</b> Tap L, A or E for anyone who's late, absent or excused, then confirm." : "<b>Mark each trainee</b> P, L, A or E, then confirm."} Trainees and managers see attendance once you confirm.</span><div class="r">${n("?") ? btn("Mark all present", "attrest", `data-c="${c.id}"`, "xs gh") : ""}</div></div>`}
<div class="att">${cards}</div>
<div style="display:flex;gap:8px;margin-top:14px;align-items:center;flex-wrap:wrap"><span class="m small"><b>P</b> present · <b>L</b> late · <b>A</b> absent · <b>E</b> excused (doesn't count against the rate). Absences create a coaching alert.</span><span style="margin-left:auto"></span>${locked ? btn("Edit", "attunlock", `data-c="${c.id}"`, "gh xs") : btn(ic("check") + "Confirm attendance", "attlock", `data-c="${c.id}"`)}</div></div>`; }).join("");
  const c = curC(), rows = c.trainees.map(t => { const s = stat(t), att = t.days.map((x, i) => attAt(t, i)); return [t, s, att.filter(a => a === "L").length, att.filter(a => a === "A").length]; }).sort((a, b) => a[1].attPct - b[1].attPct);
  return `${head2}${blocks}
<div class="c">${ct("chart", `Attendance till date · ${c.id}`, `<span class="m small">${c.ci} training days · lowest rate first</span>`)}<div class="tlist"><div class="tr3 h"><span>Trainee</span><span>Rate</span><span>Late</span><span>Absent</span><span class="hide-sm">Last 10 days</span></div>${rows.map(([t, s, l, a]) => `<div class="tr3" data-act="go" data-to="#/trainee/${t.id}"><div class="nm">${av(t.name, 26)}<span>${t.name}</span></div><div>${bar(s.attPct, s.attPct < 90 ? "r" : "")}<b class="small ${s.attPct < 90 ? "neg" : ""}">${s.attPct}%</b></div><b>${l}</b><b class="${a ? "neg" : ""}">${a}</b><div class="hide-sm mstrip">${t.days.slice(-10).map((x, k) => { const a2 = attAt(t, t.days.length - Math.min(10, t.days.length) + k); return `<i class="${a2}" title="${ATTL[a2]}"></i>`; }).join("")}</div></div>`).join("")}</div>${defs(["rate", "latec"])}<div class="lg" style="margin-top:8px"><span><i style="background:#34b38a"></i>Present</span><span><i style="background:#f2b03d"></i>Late</span><span><i style="background:#e06464"></i>Absent</span><span><i style="background:#cfd8d6"></i>Excused</span><span class="m">Under 90% is shown in red.</span></div></div>`;
}
/* ---- Bulk upload & automations ---- */
const UPT = {
  scores: { title: "Exam scores", icon: "shield", desc: "Safety Competency Check or Capstone written scores from a paper sitting or MS Forms export. They feed the exam part of your checkpoint evaluation.", cols: ["trainee_id", "employee_id", "trainee_name", "checkpoint", "score", "attempt"] },
  rides: { title: "Mentor ride ratings", icon: "ride", desc: "Mentor RIDE ratings collected offline — one row per trainee, 8 criteria scored 1–5. They pre-fill your ride-along evaluations.", cols: ["trainee_id", "employee_id", "trainee_name", "week", "safety", "greeting", "drop", "ont", "testing", "cleanup", "help", "time"] },
  att: { title: "Attendance sheet", icon: "badge", desc: "A paper sign-in sheet or spreadsheet for any training day — handy for back-filling past days.", cols: ["trainee_id", "employee_id", "trainee_name", "date", "status"] },
  sign: { title: "Mentor sign-offs", icon: "okc", desc: "Final mentor sign-off for graduation, collected from the field.", cols: ["trainee_id", "employee_id", "trainee_name", "signed", "note"] }
};
const AUTOS = [
  ["prefill", "Start each day's attendance with everyone Present", "You only change the few who are late, absent or excused, then confirm.", "On for all cohorts"],
  ["attremind", "Remind me if attendance isn't confirmed by 10 AM", "Adds a reminder to Today and a notification until you confirm.", "Next: today 10:00 AM"],
  ["noact", "Flag trainees with no lesson activity by 1 PM", "They show as Not started and get a ready-to-send nudge in Coaching.", "Next: today 1:00 PM"],
  ["mgrsend", "Send checkpoint results to the trainee's manager on release", "Includes the result, ratings and your notes for the manager.", "On for all cohorts"],
  ["evremind", "Remind me about evaluations waiting more than 2 days", "A daily nudge on Today until the queue is clear.", "Next: tomorrow 8:00 AM"],
  ["nudge", "Nudge trainees who are behind at 8 AM", "Sends the “Catch up today” message to anyone with open items from earlier days.", "Ran today · 6 sent"],
  ["weekly", "Draft the weekly manager summary on Fridays", "Ready for you to review in Reports at 4 PM every Friday.", "Next: Fri, Nov 13"],
  ["grad", "Graduate trainees automatically on graduation day", "Only trainees who meet every requirement; you get a summary to confirm.", "Off"],
  ["archive", "Archive cohorts 30 days after graduation", "Archived cohorts are read-only and leave your daily views; records stay in reports.", "Next: FF-DAL-2608 on Nov 5 → due"]
];
function vUploads() {
  const tiles = Object.entries(UPT).filter(([k]) => k !== "rides").map(([k, u]) => `<div class="c utile"><span class="ico">${ic(u.icon)}</span><b>${u.title}</b><p class="sub">${u.desc}</p><div style="display:flex;gap:8px;margin-top:auto;padding-top:12px">${btn(ic("up") + "Upload", "upload", `data-t="${k}"`, "xs")}${btn(ic("dl") + "Template", "tpl", `data-t="${k}"`, "xs gh")}</div></div>`).join("");
  const hist = S.imports.slice().reverse().map(h => `<div class="row"><span class="ico">${ic(UPT[h.type].icon)}</span><div class="rm"><b>${UPT[h.type].title} · ${esc(h.file)}</b><span>${h.coh} · ${h.when} · ${h.rows} rows</span></div>${pill("g", h.ok + " applied")}${h.err ? pill("r", h.err + " skipped") : ""}</div>`).join("") || '<div class="empty">No uploads yet. Try one above — use the sample file if you don\'t have one.</div>';
  return `<div class="hd"><div><div class="h1">Uploads &amp; automation</div><div class="sub">Load results in one go instead of typing them in, and let routine work run on its own.</div></div></div>
<div class="g g4">${tiles}</div>
<div class="note"><b>How uploads work:</b> download the template (it's pre-filled with your cohort's roster), fill in the scores, upload the CSV. You'll see a preview with every row checked — unknown trainees, out-of-range scores and duplicates are skipped — before anything is saved.</div>
<div class="c">${ct("refresh", "Upload history")}<div class="rows">${hist}</div></div>
<div class="c">${ct("gear", "Automations", `<span class="m small">${Object.values(S.auto).filter(Boolean).length} of ${AUTOS.length} on</span>`)}<div class="rows">${AUTOS.map(([k, t, d, last]) => `<div class="row"><span class="ico">${ic("bolt")}</span><div class="rm"><b>${t}</b><span>${d}</span><span class="small" style="display:block;color:var(--deep);font-weight:700;margin-top:2px">${S.auto[k] ? last.replace("Off", "On") : "Off"}</span></div><span class="sw ${S.auto[k] ? "on" : ""}" data-act="auto" data-k="${k}"><i></i></span></div>`).join("")}</div></div>`;
}
/* upload modal (state kept in memory) */
let U = null;
function upModal() {
  const u = UPT[U.type], cs = COH.filter(c => cst(c) !== "archived");
  if (!U.rows) {
    return mh(u.icon, `Upload ${u.title.toLowerCase()}`, "Step 1 of 2 · choose the file") + `<div class="mb"><div class="steps2"><span class="on">1 Choose file</span><span>2 Check &amp; apply</span></div>
<div class="g" style="grid-template-columns:1fr 1fr;gap:10px"><div class="fld"><label>Type</label><select id="uptype">${Object.entries(UPT).map(([k, x]) => `<option value="${k}" ${k === U.type ? "selected" : ""}>${x.title}</option>`).join("")}</select></div><div class="fld"><label>Cohort</label><select id="upcoh">${cs.map(c => `<option value="${c.id}" ${c.id === U.coh ? "selected" : ""}>${c.id} · ${c.fin ? "completed" : WD(c.cw, c.cd)}</option>`).join("")}</select></div></div>
${U.type === "scores" ? `<div class="fld"><label>Default checkpoint (if the file doesn't say)</label><select id="upcp"><option value="scc" ${U.cp === "scc" ? "selected" : ""}>Safety Competency Check</option><option value="cap" ${U.cp === "cap" ? "selected" : ""}>Capstone · written</option></select></div>` : ""}
<label class="drop" for="upfile">${ic("up", 28)}<b>Choose a CSV file</b><span>Columns: ${u.cols.join(", ")}</span><input type="file" id="upfile" accept=".csv,text/csv" hidden></label>
<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">${btn(ic("dl") + "Download pre-filled template", "tpl", `data-t="${U.type}"`, "xs gh")}${btn("Use a sample file (demo)", "upsample", "", "xs gh")}</div>
<p class="m small" style="text-align:center">Trainees are matched by trainee ID, then employee ID, then name. Excel: Save As → CSV.</p></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span></div>`;
  }
  const V = U.v, ok = V.filter(r => r.ok).length, err = V.length - ok, warnN = V.filter(r => r.ok && r.warn).length;
  return mh(u.icon, `Check ${u.title.toLowerCase()} · ${esc(U.file)}`, `Step 2 of 2 · ${U.coh} · nothing is saved until you apply`) + `<div class="mb"><div class="steps2"><span class="dn">1 Choose file</span><span class="on">2 Check &amp; apply</span></div>
<div class="chips">${pill("g", ok + " ready")}${warnN ? pill("a", warnN + " with notes") : ""}${err ? pill("r", err + " will be skipped") : ""}</div>
<div class="tw2"><table><tr><th>#</th><th>Trainee</th><th>Value</th><th>Result</th></tr>${V.slice(0, 80).map(r => `<tr class="${r.ok ? "" : "bad"}"><td class="m">${r.n}</td><td><b>${esc(r.name)}</b></td><td>${esc(r.val)}</td><td>${r.ok ? (r.warn ? `<span class="pill a">${r.warn}</span>` : '<span class="pill g">OK</span>') : `<span class="pill r">${r.err}</span>`}</td></tr>`).join("")}</table></div>
${U.type === "scores" || U.type === "rides" ? `<div class="note">${U.type === "scores" ? "Scores fill in the exam part only. Each trainee still goes to <b>Program checkpoints</b> for you to rate the fixed parameters and release." : "Ratings pre-fill the <b>Ride-along evaluations</b>. You still confirm each criterion and release."}</div>` : ""}
${U.type === "att" ? `<label class="opt2" data-act="upopt" data-k="alerts">${chk(U.opts.alerts)}<span>Create coaching alerts for absences</span></label>` : ""}</div>
<div class="mf">${err ? btn(ic("dl") + "Error report", "uperr", "", "xs gh") : ""}<span style="margin-right:auto"></span><span class="btn gh" data-act="upback">Back</span><span class="btn ${ok ? "" : "dis"}" data-act="upapply">${ic("check")}Apply ${ok} row${ok === 1 ? "" : "s"}</span></div>`;
}
function parseCSV(txt) { const rows = []; let row = [], f = "", qd = false; for (let i = 0; i < txt.length; i++) { const ch = txt[i]; if (qd) { if (ch === '"') { if (txt[i + 1] === '"') { f += '"'; i++; } else qd = false; } else f += ch; } else if (ch === '"') qd = true; else if (ch === ",") { row.push(f); f = ""; } else if (ch === "\n" || ch === "\r") { if (ch === "\r" && txt[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; } else f += ch; } if (f || row.length) { row.push(f); rows.push(row); } return rows.filter(r => r.some(x => String(x).trim())); }
function parseDate(s, c) { s = String(s).trim(); let d = null; let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/); if (m) d = new Date(+m[1], +m[2] - 1, +m[3]); m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); if (m) d = new Date(+m[3], +m[1] - 1, +m[2]); if (!d) return -2; const i = c.plan.findIndex(p => same(p, d)); return i; }
function validate() {
  const c = cohOf(U.coh), rows = U.raw, hdr = rows[0].map(h => h.trim().toLowerCase().replace(/\s+/g, "_")), col = n => hdr.indexOf(n), seen = {}, out = [];
  rows.slice(1).forEach((r, k) => { const g = n => (col(n) >= 0 ? String(r[col(n)] || "").trim() : ""), res = { n: k + 2, name: g("trainee_name") || g("trainee_id") || "(blank)", val: "", ok: false, err: "", warn: "" };
    let t = c.trainees.find(x => x.id === g("trainee_id")) || c.trainees.find(x => x.emp === g("employee_id"));
    if (!t && g("trainee_name")) { t = c.trainees.find(x => x.name.toLowerCase() === g("trainee_name").toLowerCase()); if (t) res.warn = "Matched by name"; }
    if (!t) { res.err = "Not in " + c.id; out.push(res); return; }
    res.name = t.name; res.t = t;
    if (U.type === "scores") { const raw = g("score"), cpRaw = g("checkpoint").toLowerCase(), cp = !cpRaw ? U.cp : /cap/.test(cpRaw) ? "cap" : /scc|safety/.test(cpRaw) ? "scc" : null, att = g("attempt") === "2" ? 2 : 1, key = t.id + cp + att;
      res.val = `${raw || "—"} · ${cp ? CP(cp).short : cpRaw} · attempt ${att}`;
      if (!cp) res.err = "Unknown checkpoint"; else if (raw === "") res.err = "No score"; else if (isNaN(+raw) || +raw < 0 || +raw > 100) res.err = "Score must be 0–100"; else if (seen[key]) res.err = "Duplicate row"; else if (c.ci <= CP(cp).i && !c.fin) res.err = "Checkpoint not reached yet";
      else { res.ok = true; res.cp = cp; res.att = att; res.score = Math.round(+raw); const old = score(t, att === 2 ? cp + "R" : cp); if (old != null && !res.warn) res.warn = `Replaces ${old}%`; if (res.score < 80 && !res.warn) res.warn = "Below 80% · alert"; }
      seen[key] = 1; }
    if (U.type === "rides") { const wk = +g("week"), ks = ["safety", "greeting", "drop", "ont", "testing", "cleanup", "help", "time"], v = ks.map(x => +g(x)), key = t.id + wk;
      res.val = `W${wk || "?"} · ${v.join(" ")}`;
      if (![3, 6, 8, 9].includes(wk)) res.err = "Week must be 3, 6, 8 or 9"; else if (v.some(x => !(x >= 1 && x <= 5) || x % 1)) res.err = "Ratings must be 1–5"; else if (seen[key]) res.err = "Duplicate row"; else if (c.ci <= CP("r" + wk).i && !c.fin) res.err = "Review not due yet";
      else { res.ok = true; res.k = "r" + wk; res.crit = v; res.avg = +avg(v).toFixed(1); if (res.avg < 3 || v.some(x => x <= 2)) res.warn = "Low score · flagged"; }
      seen[key] = 1; }
    if (U.type === "att") { const i = parseDate(g("date"), c), sRaw = g("status").toUpperCase(), st = { P: "P", PRESENT: "P", L: "L", LATE: "L", A: "A", ABSENT: "A", E: "E", EXCUSED: "E" }[sRaw], key = t.id + i;
      res.val = `${g("date")} · ${sRaw}`;
      if (i === -2) res.err = "Date not recognised"; else if (i < 0) res.err = "Not a training day"; else if (i > c.ci) res.err = "Date is in the future"; else if (!st) res.err = "Status must be P/L/A/E"; else if (seen[key]) res.err = "Duplicate row";
      else { res.ok = true; res.i = i; res.st = st; const old = i === c.ci ? attOf(t) : attAt(t, i); if (old !== st && old !== "?") res.warn = `Changes ${old} → ${st}`; }
      seen[key] = 1; }
    if (U.type === "sign") { const v = g("signed").toLowerCase(), b = ["y", "yes", "true", "1"].includes(v) ? true : ["n", "no", "false", "0"].includes(v) ? false : null;
      res.val = v || "—"; if (b == null) res.err = "Signed must be Y or N"; else if (seen[t.id]) res.err = "Duplicate row"; else { res.ok = true; res.b = b; if (!b) res.warn = "Not signed"; } seen[t.id] = 1; }
    out.push(res); });
  U.v = out;
}
function template(type, cid, sample) {
  const c = cohOf(cid), u = UPT[type], R = rng("sample" + cid + type), rows = [u.cols];
  c.trainees.forEach(t => { const base = [t.id, t.emp, t.name];
    if (type === "scores") rows.push([...base, U && U.cp === "cap" ? "Capstone" : "SCC", sample ? 62 + Math.floor(R() * 38) : "", 1]);
    if (type === "rides") { const wk = c.ci > 43 ? 9 : c.ci > 38 ? 8 : c.ci > 28 ? 6 : 3; rows.push([...base, wk, ...Array.from({ length: 8 }, () => sample ? 2 + Math.floor(R() * 4) : "")]); }
    if (type === "att") rows.push([...base, iso(c.fin ? c.plan[44] : TODAY), sample ? (R() < .82 ? "P" : R() < .5 ? "L" : "A") : ""]);
    if (type === "sign") rows.push([...base, sample ? (R() < .9 ? "Y" : "N") : "", ""]); });
  if (sample) { rows.push(["", "", "Jamie Unknown", ...rows[1].slice(3)]); rows.push(rows[2].slice()); if (type === "scores") rows[3][4] = 104; if (type === "rides") rows[3][4] = 7; }
  return rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\r\n");
}
/* ---- Coaching ---- */
function vCoaching() {
  const al = alerts(), sent = S.sent.filter(m => scoped().some(t => t.id === m.tid)).slice().reverse(), f = S.cf;
  const list = f === "alert" ? al.filter(a => !isSent(a)) : f === "sent" ? sent : al.filter(isSent);
  const sel = f === "sent" ? null : list.find(a => a.id === S.csel) || list[0];
  const segs = [["alert", "Needs action", al.filter(a => !isSent(a)).length], ["handled", "Handled", al.filter(isSent).length], ["sent", "Sent messages", sent.length]].map(([k, l, n]) => `<span class="${f === k ? "on" : ""}" data-act="cf" data-v="${k}">${l} · ${n}</span>`).join("");
  let items, det = "";
  if (f === "sent") items = sent.map(m => `<div class="ci" data-act="open" data-id="${m.tid}">${av(tr(m.tid).name, 30)}<div class="t"><b>${tr(m.tid).name}</b><span>${esc(m.text)}</span><span>${m.when}</span></div></div>`).join("") || '<div class="empty">No messages sent yet.</div>';
  else items = list.map(a => `<div class="ci ${sel && sel.id === a.id ? "on" : ""}" data-act="csel" data-id="${a.id}">${av(a.t.name, 30)}<div class="t"><b>${a.t.name} · ${a.title}</b><span>${a.t.cohort} · ${esc(a.text)}</span></div></div>`).join("") || '<div class="empty">Nothing here — nice.</div>';
  if (sel) det = `<div class="cdet"><div style="display:flex;gap:12px;align-items:center">${av(sel.t.name, 40)}<div style="flex:1"><div class="h2">${sel.t.name}</div><div class="m small">${sel.t.cohort} · ${sel.title}</div></div>${btn("Progress", "go", `data-to="#/trainee/${sel.t.id}"`, "xs gh")}</div>
<div class="bub them"><b>Automatic alert</b>${esc(sel.text)}</div><div><div class="lbl">Suggested message · edit if you like</div><textarea class="ta" id="ctxt">${esc(fill(FEED[sel.tpl][1], sel))}</textarea></div>
<div><div class="lbl">Or use a template</div><div class="tpls">${FEED.map((x, i) => `<span data-act="tpl2" data-i="${i}">${x[0]}</span>`).join("")}</div></div>
<div style="display:flex;gap:8px;flex-wrap:wrap">${isSent(sel) ? pill("g", "Handled") : btn(ic("send") + "Send", "csend", `data-id="${sel.id}"`)}${btn(ic("cal") + "Book 1:1", "book1", `data-id="${sel.t.id}"`, "gh")}${isSent(sel) ? "" : btn("Dismiss", "cdismiss", `data-id="${sel.id}"`, "gh")}</div></div>`;
  return `<div class="hd"><div><div class="h1">Coaching</div><div class="sub">Alerts appear automatically when a day closes with work unfinished, a session is missed or a checkpoint is below the pass mark — each with a ready-to-send message.</div></div><div class="r">${al.filter(a => !isSent(a) && a.id.endsWith("beh")).length ? btn(ic("send") + "Nudge all behind", "nudgeall") : ""}</div></div>
<div><div class="seg">${segs}</div></div><div class="c inbox"><div class="ilist">${items}</div>${f === "sent" ? '<div class="cdet"><div class="note">Your sent messages, newest first. Trainees see them under <b>Coaching &amp; Feedback</b> in their portal.</div></div>' : det || '<div class="cdet"><div class="empty">Select an alert.</div></div>'}</div>`;
}
/* ---- metrics shared by Insights + Cohort pages ---- */
function metrics(c) {
  const ts = inC(c), st = ts.map(stat), rel = (k) => ts.filter(t => score(t, k) != null);
  const scc = rel("scc").map(t => score(t, "scc")), cap = rel("cap").map(t => score(t, "cap")), rides = ts.flatMap(t => ["r3", "r6", "r8", "r9"].map(k => score(t, k)).filter(v => v != null));
  const exits = c.trainees.filter(exitOf).length, grads = ts.filter(t => life(t) === "grad").length, ext = ts.filter(t => life(t) === "ext").length;
  const proj = c.fin ? grads : st.filter(s => s.status === "ok" || (s.status === "behind" && s.open <= 2)).length;
  return { n: ts.length, ontime: Math.round(avg(st.map(s => s.ontime))), att: Math.round(avg(st.map(s => s.attPct))), scc: scc.length ? Math.round(avg(scc)) : null, sccPass: scc.length ? pct(ts.filter(t => evPass(t, "scc")).length, scc.length) : null, cap: cap.length ? Math.round(avg(cap)) : null, capPass: cap.length ? pct(ts.filter(t => evPass(t, "cap") && evPass(t, "prac")).length, cap.length) : null, ride: rides.length ? avg(rides).toFixed(1) : null, behind: st.filter(s => s.status === "behind").length, risk: st.filter(s => s.status === "risk").length, grads, ext, proj, exits, enrolled: c.trainees.length };
}
const weekOn = (c, w) => { const idx = [0, 1, 2, 3, 4].map(j => (w - 1) * 5 + j).filter(i => i < c.ci); if (!idx.length) return null; return Math.round(avg(c.trainees.map(t => pct(idx.filter(i => ["d", "f", "k"].includes(t.days[i].st)).length, idx.length)))); };
const LC = ["#0f766e", "#2b6cb0", "#b45309", "#7c3aed", "#be185d", "#64748b"];
function lineChart(cs) {
  const W = 640, H = 210, px = 34, py = 18, x = i => px + i * (W - px - 10) / 8, y = v => H - py - (v - 50) / 50 * (H - py * 2);
  let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" style="display:block">`;
  [50, 75, 100].forEach(v => s += `<line x1="${px}" x2="${W - 10}" y1="${y(v)}" y2="${y(v)}" stroke="#e1eae8" stroke-dasharray="3 4"/><text x="${px - 6}" y="${y(v) + 4}" font-size="10" text-anchor="end" fill="#5a6b68">${v}%</text>`);
  for (let w = 1; w <= 9; w++) s += `<text x="${x(w - 1)}" y="${H - 2}" font-size="10" text-anchor="middle" fill="#5a6b68" font-weight="700">W${w}</text>`;
  cs.forEach(c => { const col = LC[COH.indexOf(c)], pts = []; for (let w = 1; w <= 9; w++) { const v = weekOn(c, w); if (v != null) pts.push([x(w - 1), y(Math.max(50, v))]); }
    if (pts.length > 1) s += `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linejoin="round"/>`; pts.forEach(p => s += `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${col}"/>`); });
  return s + "</svg>" + `<div class="lg" style="margin-top:6px">${cs.map(c => `<span><i style="background:${LC[COH.indexOf(c)]}"></i>${c.id}${cst(c) !== "active" ? " (" + cst(c) + ")" : ""}</span>`).join("")}</div>`;
}
function struggle(cs) {
  const out = [];
  for (let i = 0; i < 45; i++) { if (!dItems(i)) continue; const ts = cs.filter(c => c.ci > i).flatMap(c => c.trainees); if (ts.length < 5) continue; const bad = ts.filter(t => t.days[i].st === "b").length; out.push([i, pct(bad, ts.length), ts.length]); }
  return out.sort((a, b) => b[1] - a[1]).slice(0, 5);
}
function weekdayAtt(cs) { const r = [0, 0, 0, 0, 0].map(() => [0, 0]); cs.forEach(c => c.trainees.forEach(t => t.days.forEach((d, i) => { const wd = c.plan[i].getDay() - 1; if (wd < 0 || wd > 4) return; r[wd][1]++; if (["A", "L"].includes(attAt(t, i))) r[wd][0]++; }))); return r.map(([a, n]) => pct(a, n)); }
function hist(vals) { const B = [["< 70", v => v < 70], ["70–79", v => v >= 70 && v < 80], ["80–89", v => v >= 80 && v < 90], ["90–100", v => v >= 90]], mx = Math.max(1, ...B.map(([, f]) => vals.filter(f).length));
  return `<div class="hist">${B.map(([l, f], k) => { const n = vals.filter(f).length; return `<div><b>${n}</b><i style="height:${Math.max(4, n / mx * 110)}px;background:${k < 2 ? "#e06464" : "#34b38a"}"></i><span>${l}</span></div>`; }).join("")}</div>`; }
/* ---- Insights ---- */
function vInsights() {
  const cs = scopeC(), bench = myC(), ts = cs.flatMap(c => c.trainees).filter(t => life(t) === "active");
  const rows = bench.map(c => { const m = metrics(c), s = cst(c); return `<tr class="${cs.includes(c) ? "hl" : ""}" data-act="go" data-to="#/cohort/${c.id}" style="cursor:pointer"><td><b>${c.id}</b><div class="m small">${s === "active" ? WD(c.cw, c.cd) : s === "archived" ? "Archived" : "Completed"}</div></td><td>${m.n}</td><td><b>${m.ontime}%</b></td><td><b class="${m.att < 90 ? "neg" : ""}">${m.att}%</b></td><td>${m.scc != null ? m.scc + "% · " + m.sccPass + "% pass" : "—"}</td><td>${m.cap != null ? m.capPass + "% pass" : "—"}</td><td>${m.ride || "—"}</td><td>${s === "active" ? `<b>${m.proj}</b> of ${m.n} projected` : `<b>${m.grads}</b> graduated${m.ext ? " · " + m.ext + " moved" : ""}`}</td></tr>`; }).join("");
  const early = ts.map(t => [t, stat(t)]).filter(([, s]) => s.warn.length).sort((a, b) => b[1].warn.length - a[1].warn.length).slice(0, 8);
  const sp = struggle(myC()), wa = weekdayAtt(cs), sccV = cs.flatMap(c => c.trainees).map(t => score(t, "scc")).filter(v => v != null);
  const top = ts.map(t => [t, stat(t)]).filter(([, s]) => s.status === "ok").sort((a, b) => b[1].ontime - a[1].ontime || b[1].attPct - a[1].attPct).slice(0, 5);
  const mx = Math.max(10, ...wa);
  return `<div class="hd"><div><div class="h1">Insights</div><div class="sub">${S.coh === "ALL" ? "All active cohorts" : S.coh} compared against every cohort you've taught, including completed and archived ones.</div></div><div class="r">${btn(ic("dl") + "Export", "csv", "", "gh")}</div></div>
<div class="c">${ct("layers", "Cohort comparison", `<span class="m small">Highlighted = current view · click a row to open</span>`)}<div class="tw2"><table class="cmp"><tr><th>Cohort</th><th>Trainees</th><th>Complete</th><th>Attendance</th><th>Safety check</th><th>Capstone</th><th>Ride avg</th><th>Outcome</th></tr>${rows}</table></div>${defs(["ontime", "att", "scc", "cap", "ride", "outcome"])}</div>
<div class="g g2"><div class="c">${ct("trend", "On-time completion by week")}<p class="sub" style="margin:-6px 0 8px">For each week, the share of that week's lessons that trainees finished on their planned day.</p>${lineChart(myC().filter(c => cs.includes(c) || cst(c) !== "active"))}<p class="m small">Completed and archived cohorts are your benchmark: a dip in the same week usually means the content, not the cohort.</p></div>
<div class="c">${ct("warn", "Early warnings", `<span class="m small">${early.length} trainee${early.length === 1 ? "" : "s"}</span>`)}<p class="sub" style="margin:-6px 0 8px">Trainees showing signs of slipping before they fall behind.</p><div class="rows">${early.map(([t, s]) => `<div class="row clk" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 30)}<div class="rm"><b>${t.name} <span class="m small" style="font-weight:600">· ${t.cohort}</span></b><div class="chips" style="margin-top:4px">${s.warn.map(w => `<span class="pill a">${w}</span>`).join("")}</div></div>${btn(ic("send"), "msg1", `data-id="${t.id}"`, "xs gh")}</div>`).join("") || '<div class="empty">No early warnings.</div>'}</div><p class="m small" style="margin-top:8px">Signals: attendance under 90%, 2+ absences in 10 days, on-time rate dropping 25+ points, checkpoint below pass, ride score under 3, no activity today.</p></div></div>
<div class="g g3"><div class="c">${ct("bulb", "Where trainees struggle", `<span class="m small">all cohorts</span>`)}<p class="sub" style="margin:-6px 0 8px">Training days where the most trainees fell behind (not complete).</p><div class="rows">${sp.map(([i, p, n]) => `<div class="row"><div class="rm"><b>${WDi(i)} · ${dTitle(i)}</b><span>${p}% fell behind (not complete) · ${n} trainees · ${dItems(i)} items</span></div><div style="width:70px">${bar(p, p > 25 ? "r" : "a")}</div></div>`).join("")}</div><div class="note" style="margin-top:10px"><b>Tip:</b> ${sp[0] ? `${WDi(sp[0][0])} has ${dItems(sp[0][0])} self-paced items — consider spreading them over two days or opening them a day early.` : ""}</div></div>
<div class="c">${ct("badge", "Late or absent by weekday")}<p class="sub" style="margin:-6px 0 4px">Share of attendance marks on each weekday that were late or absent.</p><div class="hist">${["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, k) => `<div><b>${wa[k]}%</b><i style="height:${Math.max(4, wa[k] / mx * 110)}px;background:${wa[k] === Math.max(...wa) ? "#d98a00" : "#8fd3c8"}"></i><span>${d}</span></div>`).join("")}</div><p class="m small" style="margin-top:8px">${["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"][wa.indexOf(Math.max(...wa))]}s have the most late arrivals and absences.</p></div>
<div class="c">${ct("shield", "Safety check score spread")}<p class="sub" style="margin:-6px 0 4px">How many trainees scored in each range. Red bars are below the 80% pass mark.</p>${sccV.length ? hist(sccV) + `<p class="m small" style="margin-top:8px">${sccV.length} scores · first-attempt pass ${pct(sccV.filter(v => v >= 80).length, sccV.length)}%</p>` : '<div class="empty">No scores yet in this view.</div>'}</div></div>
<div class="c">${ct("star", "Doing great — worth a shout-out")}<div class="chips">${top.map(([t, s]) => `<span class="person" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 26)}<b>${t.name}</b><span class="m small">${s.ontime}% complete · ${s.attPct}% att.</span></span>`).join("") || '<span class="m">—</span>'}</div></div>`;
}
/* ---- Cohorts ---- */
function cCard(c) {
  const m = metrics(c), s = cst(c), gToday = s === "active" && c.ci === 44;
  const acts = s === "active" ? btn("Open", "go", `data-to="#/cohort/${c.id}"`, "xs gh") + (c.ci >= 40 ? btn(ic("cap") + "Graduation", "go", `data-to="#/graduation" data-gc="${c.id}"`, "xs") : "") : s === "completed" ? btn("Open", "go", `data-to="#/cohort/${c.id}"`, "xs gh") + btn(ic("archive") + "Archive", "archive", `data-c="${c.id}"`, "xs") : btn("View", "go", `data-to="#/cohort/${c.id}"`, "xs gh") + btn("Restore", "restore", `data-c="${c.id}"`, "xs gh");
  return `<div class="c ccard ${s}"><div style="display:flex;align-items:center;gap:8px"><b class="h2" style="font-size:16px">${c.id}</b>${pill(s === "active" ? (gToday ? "g" : "t") : s === "completed" ? "g" : "x", gToday ? "Graduates today" : s === "active" ? WD(c.cw, c.cd) : s === "completed" ? "Graduated " + c.gradDate : "Archived " + archivedOn(c))}</div>
<div class="m small" style="margin-top:2px">${c.site} · mentor ${c.mentor} · ${fs(c.start)} – ${c.gradDate}</div>${covering(c) ? `<div class="covtag">${ic("users")}Covering for ${c.lead} · ${range(covering(c))}</div>` : coveredBy(c) ? `<div class="covtag">${ic("users")}${coveredBy(c).by} covering · ${range(coveredBy(c))}</div>` : ""}
${s === "active" ? `<div style="margin-top:12px">${bar(Math.round(c.ci / 45 * 100))}<div class="m small" style="margin-top:4px">${WEEKS[c.cw - 1].title}</div></div>` : ""}
<div class="mini" style="margin-top:12px">${sbox("Trainees", m.n, "enrolled")}${sbox("Complete", m.ontime + "%", "lessons finished so far")}${s === "active" ? sbox("Behind", m.behind, "lessons open from earlier", m.behind ? "neg" : "") : sbox("Graduated", m.grads, "certified")}${s === "active" ? sbox("Projected", m.proj + "/" + m.n, "on course to graduate") : sbox("Moved cohort", m.ext, "continuing with a later cohort")}</div>${m.exits ? `<div class="m small" style="margin-top:8px">${ic("logout", 12)} ${m.exits} exited · not counted above</div>` : ""}
<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">${acts}</div></div>`;
}
function vCohorts() {
  const g = k => myC().filter(c => cst(c) === k), others = COH.filter(c => isActive(c) && c.mine === false && !covering(c));
  return `<div class="hd"><div><div class="h1">Cohorts</div><div class="sub">Your cohorts from start to archive.</div></div><div class="r">${btn(ic("users") + "Cover a cohort", "mycoh")}</div></div>${coverNotices()}
<div class="life">${[["Active", "In training", g("active").length], ["Graduation", "Week 9 · Day 5", g("active").filter(c => c.ci === 44).length], ["Completed", "Graduated, not archived", g("completed").length], ["Archived", "Read-only · kept for reports", g("archived").length]].map(([a, b, n], i) => `<div class="lf"><b>${n}</b><span>${a}</span><small>${b}</small></div>${i < 3 ? `<span class="arr">${ic("chev")}</span>` : ""}`).join("")}</div>
<div class="lbl">Active · ${g("active").length}</div><div class="g g2">${g("active").map(cCard).join("")}</div>
${g("completed").length ? `<div class="lbl">Completed · ready to archive</div><div class="g g2">${g("completed").map(cCard).join("")}</div>` : ""}
<div class="lbl">Archived · ${g("archived").length}</div>${g("archived").length ? `<div class="g g2">${g("archived").map(cCard).join("")}</div>` : '<div class="c"><div class="empty">Nothing archived.</div></div>'}
${others.length ? `<div class="lbl">Other locations · you can cover</div><div class="g g2">${others.map(c => `<div class="c ccard"><div style="display:flex;align-items:center;gap:8px"><b class="h2" style="font-size:16px">${c.id}</b>${pill("x", WD(c.cw, c.cd))}</div><div class="m small" style="margin-top:2px">${c.site} · lead ${c.lead} · ${c.trainees.length} trainees</div><div style="display:flex;gap:8px;margin-top:12px">${btn(ic("users") + "Cover", "coverform", `data-c="${c.id}"`, "xs")}</div></div>`).join("")}</div>` : ""}`;
}
function vCohort(id, tab) {
  const c = cohOf(id); if (!c) return '<div class="empty">Cohort not found.</div>';
  const s = cst(c), m = metrics(c), T = tab || (S.ctab === "grad" && c.ci < 40 ? "overview" : "overview"), arch = s === "archived";
  const tabs = [["overview", "Overview"], ["roster", "Roster"]].map(([k, l]) => `<span class="${T === k ? "on" : ""}" data-act="go" data-to="#/cohort/${c.id}${k === "overview" ? "" : "/" + k}">${l}</span>`).join("");
  const head = `${crumbs([["#/cohorts", "Cohorts"], [null, c.id]])}<div class="c phead"><span class="ico" style="width:52px;height:52px;border-radius:14px">${ic(arch ? "archive" : s === "completed" ? "cap" : "layers", 24)}</span><div style="flex:1"><div class="h1" style="font-size:22px">${c.id}</div><div class="sub" style="margin-top:2px">${c.site} · mentor ${c.mentor} · ${fd(c.start)} – ${c.gradDate} · ${m.n} trainees</div><div class="chips" style="margin-top:8px">${pill(s === "active" ? "t" : s === "completed" ? "g" : "x", s === "active" ? WD(c.cw, c.cd) : s === "completed" ? "Completed · graduated " + c.gradDate : "Archived " + archivedOn(c) + " · read-only")}</div></div>
<div style="display:flex;gap:8px;flex-wrap:wrap">${s === "active" ? btn(ic("users") + "Daily view", "viewcoh", `data-c="${c.id}"`, "gh") + (c.ci === 44 && c.trainees.every(t => life(t) !== "active") ? btn(ic("check") + "Close cohort", "closecoh", `data-c="${c.id}"`) : "") : s === "completed" ? btn(ic("dl") + "Final report", "finalcsv", `data-c="${c.id}"`, "gh") + btn(ic("archive") + "Archive cohort", "archive", `data-c="${c.id}"`) : btn(ic("dl") + "Final report", "finalcsv", `data-c="${c.id}"`, "gh") + btn("Restore", "restore", `data-c="${c.id}"`, "gh")}</div></div>
${arch ? `<div class="notice t">${ic("archive")}<span>This cohort is archived: it's read-only and hidden from your daily views. Records stay available here and in reports.</span></div>` : s === "completed" ? `<div class="notice t">${ic("cap")}<span>Everyone has graduated or moved. Archive the cohort to remove it from your daily views${S.auto.archive ? " — it will be archived automatically 30 days after graduation" : ""}.</span></div>` : ""}
<div><div class="seg">${tabs}</div></div>`;
  if (T === "roster") { const rows = c.trainees.map(t => [t, stat(t)]).sort((a, b) => ({ behind: 0, risk: 1, ok: 2, ext: 3, moved: 3, grad: 4, exit: 5 }[a[1].status] - { behind: 0, risk: 1, ok: 2, ext: 3, moved: 3, grad: 4, exit: 5 }[b[1].status]));
    return head + `<div class="c" style="padding:12px"><div class="tlist"><div class="tr4 h"><span>Trainee</span><span>Status</span><span>Till date</span><span class="hide-sm">Attendance</span><span class="hide-sm">Safety</span><span class="hide-sm">Capstone</span><span class="hide-sm">Ride avg</span></div>${rows.map(([t, st]) => { const rv = ["r3", "r6", "r8", "r9"].map(k => score(t, k)).filter(v => v != null); return `<div class="tr4" data-act="go" data-to="#/trainee/${t.id}"><div class="nm">${av(t.name, 28)}<span>${t.name}</span></div><div>${pill(STAT[st.status][0], STAT[st.status][1])}</div><div>${bar(st.prog)}<span class="m small">${st.prog}% · ${st.ontime}% complete</span></div><b class="hide-sm ${st.attPct < 90 ? "neg" : ""}">${st.attPct}%</b><b class="hide-sm">${examBest(t, "scc") != null ? examBest(t, "scc") + "%" : "—"}</b><b class="hide-sm">${examBest(t, "cap") != null ? examBest(t, "cap") + "%" : "—"}</b><b class="hide-sm">${rv.length ? avg(rv).toFixed(1) : "—"}</b></div>`; }).join("")}</div></div>`; }
  if (T === "grad") { S.gcoh = c.id; S.gtab = "grad"; return vGradHub(); }
  const sp = struggle([c]), wa = weekdayAtt([c]), mx = Math.max(10, ...wa), sccV = c.trainees.map(t => score(t, "scc")).filter(v => v != null);
  return head + `<div class="kgrid">${kcard("trend", "Complete", m.ontime + "%", "Cohort average")}${kcard("badge", "Attendance", m.att + "%", "Cohort average, till date")}${kcard("shield", "Safety check", m.scc != null ? m.scc + "%" : "—", m.sccPass != null ? m.sccPass + "% passed first time" : "Week 3 · Day 4")}${kcard("ride", "Ride avg", m.ride || "—", "Mentor RIDE reviews")}${kcard("cap", s === "active" ? "Projected graduates" : "Graduated", s === "active" ? `${m.proj}<small> / ${m.n}</small>` : `${m.grads}<small> / ${m.n}</small>`, s === "active" ? `${m.behind} behind · ${m.risk} at risk` : `${m.ext} moved cohort`)}</div>
<div class="g g2"><div class="c">${ct("trend", "On-time by week · vs your other cohorts")}${lineChart([c, ...myC().filter(x => x !== c && cst(x) !== "active")])}</div><div class="c">${ct("bulb", "Where this cohort struggled")}<div class="rows">${sp.map(([i, p]) => `<div class="row"><div class="rm"><b>${WDi(i)} · ${dTitle(i)}</b><span>${p}% behind</span></div><div style="width:70px">${bar(p, p > 25 ? "r" : "a")}</div></div>`).join("") || '<div class="empty">Not enough data yet.</div>'}</div></div></div>
<div class="g g2"><div class="c">${ct("badge", "Late or absent by weekday")}<div class="hist">${["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, k) => `<div><b>${wa[k]}%</b><i style="height:${Math.max(4, wa[k] / mx * 110)}px;background:#8fd3c8"></i><span>${d}</span></div>`).join("")}</div></div><div class="c">${ct("shield", "Safety check score spread")}${sccV.length ? hist(sccV) : '<div class="empty">Opens ' + fs(c.plan[13]) + '</div>'}</div></div>`;
}
function vGrad(c) {
  const arch = cst(c) === "archived", ts = c.trainees.map(t => [t, reqs(t), life(t), ready(t)]), open = c.ci >= 44 && !arch;
  const rd = ts.filter(([, , L, r]) => L === "active" && r), notR = ts.filter(([, , L, r]) => L === "active" && !r), gN = ts.filter(([, , L]) => L === "grad").length, eN = ts.filter(([, , L]) => L === "ext" || L === "moved").length, miss = ts.filter(([t, , L]) => L === "active" && !signed(t)).length;
  const H = ["Lessons", "W1–3 checks", "Capstone", "Ride evals", "Attend.", "Sign-off"];
  const rows = ts.sort((a, b) => ({ active: 0, ext: 1, moved: 1, grad: 2, exit: 3 }[a[2]] - { active: 0, ext: 1, moved: 1, grad: 2, exit: 3 }[b[2]]) || (a[3] ? 0 : 1) - (b[3] ? 0 : 1)).map(([t, R, L, r]) => `<div class="gr"><div class="nm" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 28)}<span>${t.name}</span></div>${R.map(x => `<div title="${esc(x[0] + ": " + x[2])}">${tick(x[1])}</div>`).join("")}<div style="text-align:right">${L === "grad" ? pill("g", "Graduated") + " " + btn(ic("cap"), "cert", `data-id="${t.id}"`, "xs gh")   : L === "exit" ? pill("r", "Exited") : L === "ext" || L === "moved" ? pill("x", "Moved cohort") : r && open ? btn("Graduate", "grad1", `data-id="${t.id}"`, "xs") : !arch && cst(c) === "active" ? btn(ic("refresh") + "Move to cohort", "move1", `data-id="${t.id}"`, "xs gh") : pill("a", "Not yet")}</div></div>`).join("");
  const rideWait = ts.filter(([t, R, L]) => L === "active" && R.filter(x => x[1] !== true).length === 1 && R[3][1] !== true && RIDES.some(e => c.ci > e.i && !released(t, e.k))).length;
  return `${rideWait && open ? `<div class="notice t">${ic("ride")}<span><b>${rideWait} trainee${rideWait > 1 ? "s are" : " is"} only waiting on the mentor's ride-along evaluation.</b> Ask ${c.mentor} to submit it.</span><div class="r">${btn(ic("ride") + "View ride-alongs", "go", 'data-to="#/rides"', "xs")}</div></div>` : ""}${open || c.fin ? "" : `<div class="notice t">${ic("clock")}<span>Graduation is on <b>${fd(c.plan[44])}</b> (Week 9 · Day 5). This preview shows who is on track — final checks open in Week 9.</span></div>`}
<div class="kgrid k4">${kcard("check", "Ready to graduate", rd.length, open ? "Meet every requirement" : "So far")}${kcard("warn", "Not ready", notR.length, miss ? `${miss} missing mentor sign-off` : "Hover ✕ to see why", "", notR.length ? "alert" : "")}${kcard("cap", "Graduated", gN, c.fin ? "Program complete" : "Today")}${kcard("refresh", "Moved cohort", eN, "Continue with a later cohort")}</div>
<div class="c">${ct("cap", "Graduation checklist", open ? `${btn(ic("up") + "Upload sign-offs", "upload", `data-t="sign" data-c="${c.id}"`, "xs gh")}${rd.length ? btn(ic("cap") + `Graduate all ready (${rd.length})`, "gradall", `data-c="${c.id}"`, "xs") : ""}` : "")}
<div class="gr h"><span>Trainee</span>${H.map(h => `<span>${h}</span>`).join("")}<span></span></div>${rows}
<div class="lg" style="margin-top:12px"><span>${tick(true)}Met</span><span>${tick(false)}Not met</span><span>${tick(null)}Not due yet</span></div></div>`;
}
/* ---- Schedule ---- */
function vSchedule() {
  const { y, m } = S.cal, f = new Date(y, m, 1), start = new Date(y, m, 1 - ((f.getDay() + 6) % 7)), MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"], cs = scopeC().filter(c => !c.fin);
  let cells = ["Mon", "Tue", "Wed", "Thu", "Fri"].map(x => `<div class="ch">${x}</div>`).join("");
  for (let i = 0; i < 42; i++) { const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i); if (d.getDay() === 0 || d.getDay() === 6) continue; if (i >= 35 && d.getMonth() !== m) break;
    const hol = HOLIDAYS[iso(d)]; let ev = "";
    cs.forEach(c => { const pi = c.plan.findIndex(p => same(p, d)); if (pi < 0) return; const lab = dLab(pi); if (lab) ev += `<span class="ev c${COH.indexOf(c) % 3}" data-act="sday" data-c="${c.id}" data-i="${pi}" title="${c.id} · ${lab}">${S.coh === "ALL" ? c.id.slice(3) + " · " : ""}${lab.split(" · ").pop()}</span>`; });
    cells += `<div class="cell ${d.getMonth() !== m ? "out" : ""} ${hol ? "hol" : ""} ${same(d, TODAY) ? "istoday" : ""}"><div class="cn">${d.getDate()}${same(d, TODAY) ? "<em>Today</em>" : ""}</div>${hol ? `<div class="hlx">${hol}</div>` : ""}${ev}</div>`; }
  const up = []; cs.forEach(c => { for (let i = c.ci; i < Math.min(45, c.ci + 6); i++) { const lab = dLab(i); if (lab) up.push([c.plan[i], c.id, lab, WDi(i), i]); } }); up.sort((a, b) => a[0] - b[0]);
  return `<div class="hd"><div><div class="h1">Schedule</div><div class="sub">Your sessions and the materials for each.</div></div><div class="r">${btn(ic("cal") + "Add to Outlook", "ics", "", "gh")}</div></div>
${matPanel()}<div class="g gside"><div class="c"><div style="display:flex;align-items:center;gap:10px;margin-bottom:12px"><span class="ib s" data-act="cm" data-v="-1">${ic("chevl")}</span><div class="h2" style="min-width:150px;text-align:center">${MONTHS[m]} ${y}</div><span class="ib s" data-act="cm" data-v="1">${ic("chev")}</span></div><div class="cal">${cells}</div></div>
<div class="c">${ct("clock", "Next sessions")}<div class="rows">${up.slice(0, 8).map(([d, cid, lab, wd, ii]) => `<div class="row clk" data-act="mats" data-c="${cid}" data-i="${ii}"><span class="ico">${ic(lab.includes("Exam") ? "shield" : lab.includes("Ride") ? "ride" : lab.includes("Graduation") ? "cap" : "lab")}</span><div class="rm"><b>${lab}</b><span>${fd(d)} · ${cid} · ${wd}</span></div></div>`).join("") || '<div class="empty">Nothing scheduled.</div>'}</div></div></div>`;
}
/* ---- Program plan ---- */
function vPlan() {
  let h = `<div class="ph blank"></div>` + ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(d => `<div class="ph">${d}</div>`).join("");
  WEEKS.forEach(w => { h += `<div class="pw">Week ${w.n}</div>`; let d = 1;
    w.segs.forEach(([t, label, n]) => { const merge = t === "train" || label === "Capstone", parts = merge ? [[d, n]] : Array.from({ length: n }, (_, i) => [d + i, 1]);
      parts.forEach(([sd, span]) => { const tags = activeC().filter(c => c.cw === w.n && c.cd >= sd && c.cd < sd + span).map(c => `<i>${c.id.slice(3)}</i>`).join("");
        h += `<div class="pcell k-${label === "Capstone" ? "train" : t}" style="grid-column:span ${span}">${esc(label)}${tags ? `<span class="tags">${tags}</span>` : ""}</div>`; }); d += n; }); });
  return `<div class="hd"><div><div class="h1">Program Plan</div><div class="sub">Reimagined New Hire Training · 9 weeks. Tags show where each active cohort is today.</div></div></div>
<div class="c"><div class="p9">${h}</div><div class="lg" style="margin-top:12px"><span><i style="background:#b85a27"></i>Classroom & lab</span><span><i style="background:#6fa3d9"></i>Dispatch / onboarding</span><span><i style="background:#a8d672"></i>Mentor ride</span><span><i style="background:#f5ea4c"></i>Checkpoint</span></div></div>
<div class="g g2">${activeC().map(c => `<div class="c">${ct("users", c.id, pill("t", WD(c.cw, c.cd)))}<b style="color:var(--navy)">${WEEKS[c.cw - 1].title}</b><p class="sub">${WEEK_INFO[c.cw][1]}</p><div class="m small" style="margin-top:8px">${c.trainees.length} trainees · ${c.site} · graduation ${c.gradDate}</div></div>`).join("")}</div>`;
}
/* ---- Reports ---- */
function vReports() {
  const sums = scopeC().map(c => { const st = c.trainees.map(stat), m = metrics(c), beh = c.trainees.filter((t, i) => st[i].status === "behind");
    const txt = c.fin ? `${c.id} completed on ${c.gradDate}. ${m.grads} of ${m.n} graduated${m.ext ? `, ${m.ext} extended` : ""}. On-time completion ${m.ontime}%, attendance ${m.att}%, Safety check average ${m.scc}%, ride average ${m.ride}.` : `${c.id} is on ${WD(c.cw, c.cd)} (${WEEKS[c.cw - 1].title}). ${m.n} trainees · on-time ${m.ontime}% · attendance ${m.att}%. ${beh.length ? `${beh.length} behind (${beh.map(t => t.name).slice(0, 4).join(", ")}${beh.length > 4 ? "…" : ""}) — all have been messaged.` : "No one is behind."} ${m.risk ? m.risk + " at risk and being watched." : ""} Projected to graduate on time: ${m.proj} of ${m.n}.`;
    return `<div class="c">${ct("file", `${c.fin ? "Final summary" : "Weekly summary"} · ${c.id}`, btn("Copy", "copy", `data-t="${esc(txt)}"`, "xs gh") + btn(ic("send") + "Send to manager", "sendmgr", `data-c="${c.id}"`, "xs"))}<div class="mini" style="margin-bottom:12px">${sbox("Complete", m.ontime + "%", "lessons finished so far")}${sbox("Attendance", m.att + "%", "present or late, till date")}${c.fin ? sbox("Graduated", m.grads, "certified") : sbox("Behind", m.behind, "lessons open from earlier")}${c.fin ? sbox("Moved cohort", m.ext, "continuing with a later cohort") : sbox("Projected", m.proj + "/" + m.n, "on course to graduate")}</div><div class="bub">${esc(txt)}</div></div>`; }).join("");
  const arch = COH.filter(c => cst(c) !== "active").map(c => `<div class="row"><span class="ico">${ic(cst(c) === "archived" ? "archive" : "cap")}</span><div class="rm"><b>${c.id} · final cohort report</b><span>${cst(c) === "archived" ? "Archived " + archivedOn(c) : "Completed " + c.gradDate} · ${metrics(c).grads} graduated</span></div>${btn(ic("dl") + "CSV", "finalcsv", `data-c="${c.id}"`, "xs gh")}</div>`).join("");
  return `<div class="hd"><div><div class="h1">Reports</div><div class="sub">Generated from the same data you see every day — nothing to compile by hand.</div></div><div class="r">${btn(ic("dl") + "Export CSV", "csv", "", "gh")}${btn(ic("file") + "Print / PDF", "pdf")}</div></div>
<div class="notice t">${ic("bolt")}<span>${S.auto.weekly ? "A weekly summary is drafted automatically every Friday at 4 PM." : "Weekly auto-drafts are off — turn them on in Uploads & automation."} Review and send, or let it go to managers as is.</span></div>${sums}
<div class="c">${ct("archive", "Completed & archived cohorts")}<div class="rows">${arch}</div></div>`;
}
/* ================= v5: lesson detail · live sessions · ride-alongs · checkpoints & L1 ================= */
const LM = i => LESSON_MAP[(Math.floor(i / 5) + 1) + "-" + (i % 5 + 1)] || [];
const isLive = i => { const l = dLab(i); return !!l && !/Exam|Ride review|Graduation/.test(l); };
const isRide = i => { const t = dayType(Math.floor(i / 5) + 1, i % 5 + 1); return (t.type === "ride" || t.type === "disp") && !/Onboarding/.test(t.label); };
const AK = { P: "att", L: "attl", A: "abs", E: "exc" };
const LS = { ok: ["g", "Complete"], late: ["g", "Complete"], open: ["r", "Not complete · behind"], prog: ["t", "In progress"], ns: ["x", "Not started"], up: ["u", "Upcoming"], att: ["g", "Attended"], attl: ["a", "Attended · late"], abs: ["r", "Absent"], exc: ["x", "Excused"], today: ["t", "Today's session"] };
const LLEG = `<div class="lg"><span><i class="ldot g"></i>Complete / attended</span><span><i class="ldot r"></i>Not complete (behind) / absent</span><span><i class="ldot a"></i>Arrived late to a lab</span><span><i class="ldot t"></i>In progress / today</span><span><i class="ldot x"></i>Not started</span><span class="m">Lab = instructor-led session; its status is the attendance mark.</span></div>`;
/* lessons of one training day for one trainee, grouped by module */
function dayDetail(t, i) {
  const c = cohOf(t.cohort), mods = LM(i), n = mods.reduce((a, m) => a + m[1].filter(l => l[1] === "s").length, 0), R = rng(t.id + "L" + i), late = new Set(), open = new Set();
  if (i < c.ci) { const d = t.days[i];
    
    if (d.st === "b") for (let j = Math.max(0, n - d.open); j < n; j++) open.add(j); }
  let s = -1;
  return mods.map(([name, ls]) => ({ name, ls: ls.map(([title, kind]) => {
    let st;
    if (kind === "l") st = i < c.ci ? AK[attAt(t, i)] : i === c.ci && !c.fin ? (attTaken(t) || S.att[t.id] ? AK[attOf(t)] || "today" : "today") : "up";
    else { s++; st = i < c.ci ? (open.has(s) ? "open" : late.has(s) ? "late" : "ok") : i === c.ci && !c.fin ? (s < t.today.done ? "ok" : s === t.today.done && t.today.act ? "prog" : "ns") : "up"; }
    return { title, kind, st }; }) }));
}
const lessonsOf = (t, i) => dayDetail(t, i).flatMap(m => m.ls.map(l => Object.assign({ mod: m.name, i }, l)));
function lessonTotals(t) { const c = cohOf(t.cohort), r = { all: 0, ok: 0, late: 0, open: 0 }; for (let i = 0; i < Math.min(c.ci, 45); i++) lessonsOf(t, i).forEach(l => { if (l.kind !== "s") return; r.all++; if (r[l.st] != null) r[l.st]++; }); return r; }
const lrow = l => `<div class="lrow"><i class="ldot ${LS[l.st][0]}"></i><span class="lt">${esc(l.title)}${l.kind === "l" ? ' <em class="ltag">Lab</em>' : ""}</span><span class="ls ${LS[l.st][0]}">${LS[l.st][1]}</span></div>`;
/* ---- trainee page: modules & lessons by week ---- */
function lessonCard(t) {
  const c = cohOf(t.cohort), maxW = c.fin ? 9 : c.cw, W = Math.min((S.tw || {})[t.id] || maxW, maxW), tot = lessonTotals(t);
  const tabs = WEEKS.map(w => w.n <= maxW ? `<span class="${w.n === W ? "on" : ""}" data-act="tweek" data-id="${t.id}" data-w="${w.n}">Week ${w.n}</span>` : `<span class="off" title="Opens ${fs(c.plan[(w.n - 1) * 5])}">Week ${w.n}</span>`).join("");
  const days = [0, 1, 2, 3, 4].map(j => { const i = (W - 1) * 5 + j, key = t.id + "-" + i, mods = dayDetail(t, i), self = mods.flatMap(m => m.ls).filter(l => l.kind === "s"), done = self.filter(l => ["ok", "late"].includes(l.st)).length, nOpen = self.filter(l => l.st === "open").length, nLate = 0;
    const ty = dayType(W, j + 1), future = i > c.ci || (i === c.ci && c.fin && false);
    const pill2 = i > c.ci ? pill("x", "Upcoming") : i === c.ci && !c.fin ? pill("t", "Today") : !self.length ? pill("x", ty.type === "chk" ? "Checkpoint" : isRide(i) ? "Ride day" : "Lab day") : nOpen ? pill("r", nOpen + " not complete") : pill("g", "All complete");
    const isOpen = S.texp[key] !== undefined ? S.texp[key] : (i === c.ci || nOpen > 0);
    const body = !mods.length ? `<div class="m small" style="padding:6px 2px">${isRide(i) ? `Ride-along with mentor ${c.mentor}${i < c.ci ? " · " + (ATTL[attAt(t, i)] || "") : ""}` : ty.type === "chk" ? `Checkpoint: ${ty.label}` : "Instructor-led day"}</div>` : mods.map(m => { const ms = m.ls.filter(l => l.kind === "s"), md = ms.filter(l => ["ok", "late"].includes(l.st)).length; return `<div class="mdl"><div class="mdh"><b>${esc(m.name)}</b><span>${ms.length ? `${md} of ${ms.length} done` : "Instructor-led"}</span></div>${m.ls.map(lrow).join("")}</div>`; }).join("");
    return `<div class="dayx ${isOpen ? "open" : ""}"><div class="dxh" data-act="texp" data-k="${key}" data-v="${isOpen ? 0 : 1}"><span class="chev">${ic("chev", 14)}</span><div class="dxt"><b>Day ${j + 1} · ${dTitle(i)}</b><span>${fd(c.plan[i])} · ${mods.length ? `${mods.length} module${mods.length > 1 ? "s" : ""} · ${self.length} self-paced lesson${self.length === 1 ? "" : "s"}` : ty.label}</span></div>${self.length && i <= c.ci ? `<div class="dxp">${bar(pct(done, self.length), nOpen ? "r" : "")}<span>${done}/${self.length}</span></div>` : ""}${pill2}</div>${isOpen ? `<div class="dxb">${body}</div>` : ""}</div>`; }).join("");
  return `<div class="c">${ct("layers", "Modules & lessons", `<span class="m small">Click a day to see every lesson</span>`)}
<div class="ltot">${sbox("Complete", `${tot.ok + tot.late}<small> / ${tot.all}</small>`, "self-paced lessons finished so far")}${sbox("Not complete", tot.open, "still open from earlier days (behind)", tot.open ? "neg" : "")}${sbox("Completion", pct(tot.ok + tot.late, tot.all) + "%", "of lessons due so far")}</div>
<div class="wtabs">${tabs}</div><p class="sub" style="margin:2px 0 10px"><b style="color:var(--navy)">Week ${W} · ${WEEKS[W - 1].title}</b> — ${WEEK_INFO[W][1]}</p>${days}${LLEG}</div>`;
}
/* ---- drawer: which lessons are open, today's modules ---- */
function drawerLessons(t) {
  const c = cohOf(t.cohort), openL = []; for (let i = 0; i < c.ci; i++) if (t.days[i].st === "b") lessonsOf(t, i).filter(l => l.st === "open").forEach(l => openL.push(l));
  const todayM = !c.fin ? dayDetail(t, c.ci) : [];
  return `${openL.length ? `<div><div class="lbl">Open lessons · behind</div>${openL.slice(0, 6).map(l => `<div class="lrow"><i class="ldot r"></i><span class="lt">${esc(l.title)}<small>${esc(l.mod)} · ${WDi(l.i)}</small></span></div>`).join("")}${openL.length > 6 ? `<div class="m small">+${openL.length - 6} more</div>` : ""}</div>` : ""}
${todayM.length ? `<div><div class="lbl">Today's modules</div>${todayM.map(m => { const s = m.ls.filter(l => l.kind === "s"), d = s.filter(l => l.st === "ok").length; return `<div class="lrow"><i class="ldot ${!s.length ? LS[m.ls[0].st][0] : d === s.length ? "g" : d ? "t" : "x"}"></i><span class="lt">${esc(m.name)}</span><span class="ls">${s.length ? `${d}/${s.length} done` : "Lab"}</span></div>`; }).join("")}</div>` : ""}`;
}
/* ---- ride log + L1 + exam sections (seeded) ---- */
function rideLog(t, i) { const R = rng(t.id + "R" + i), a = attAt(t, i), notes = ["Strong on safety setup.", "Needs practice on ONT activation.", "Great with the customer.", "Slow on drop placement.", "Asked good questions.", "Led the second job on own."]; return { a, hrs: a === "A" || a === "E" ? 0 : +(6 + Math.round(R() * 5) / 2).toFixed(1), jobs: a === "A" || a === "E" ? 0 : 2 + Math.floor(R() * 3), note: a === "A" ? "Did not ride." : notes[Math.floor(R() * notes.length)] }; }
const rideDays = c => [...Array(45).keys()].filter(i => isRide(i) && i < c.ci);
function l1Of(t, k) { const c = cohOf(t.cohort); if (c.ci <= CP(k).i) return null; const R = rng(t.id + k + "l1"); if (!(S.l1rem || {})[t.id + k] && R() < .08 + t.risk * .15) return { resp: false }; return { resp: true, a: L1_QUESTIONS.map(() => Math.max(1, Math.min(5, Math.round(4.3 - t.risk * 2 + (R() - .5) * 1.8)))), cm: L1_COMMENTS[Math.floor(R() * L1_COMMENTS.length)] }; }
function secOf(t, k) { const v = score(t, k); if (v == null) return null; const R = rng(t.id + k + "sec"); return EXAM_SECTIONS[k].map(() => Math.max(20, Math.min(100, Math.round((v + (R() - .5) * 26) / 5) * 5))); }
const hbars = (rows, max, fmt, low) => `<div class="hbars">${rows.map(([l, v], k) => `<div class="hb ${k === low ? "low" : ""}"><span>${l}</span><div class="bar ${v / max < .6 ? "r" : v / max < .75 ? "a" : ""}"><i style="width:${pct(v, max)}%"></i></div><b>${fmt(v)}</b></div>`).join("")}</div>`;
const pickC = (key, list) => { const l = list || activeC(); if (S.coh !== "ALL" && cohOf(S.coh) && l.includes(cohOf(S.coh))) return cohOf(S.coh); return cohOf(S[key]) && l.includes(cohOf(S[key])) ? cohOf(S[key]) : l[0]; };
const cohSeg = (key, list) => S.coh !== "ALL" ? "" : `<div class="seg">${(list || activeC()).map(c => `<span class="${pickC(key, list) === c ? "on" : ""}" data-act="pickc" data-k="${key}" data-v="${c.id}">${c.id} · W${c.cw}</span>`).join("")}</div>`;
/* ---- Attendance › Live sessions ---- */
function vLive() {
  const c = pickC("acoh"), ts = inC(c), past = [...Array(45).keys()].filter(i => isLive(i) && i < c.ci), next = [...Array(45).keys()].filter(i => isLive(i) && i >= c.ci).slice(0, 3);
  if (!past.length) return `${cohSeg("acoh")}<div class="c"><div class="empty">No live sessions held yet for ${c.id}. ${next[0] != null ? `First one: <b>${dLab(next[0])}</b> on ${fd(c.plan[next[0]])}.` : ""}</div></div>`;
  const rows = past.map(i => { const n = k => ts.filter(t => attAt(t, i) === k).length, P = n("P"), L = n("L"), A = n("A"), E = n("E"), base = ts.length - E; return { i, P, L, A, E, rate: pct(P + L, base) }; });
  const avgR = Math.round(avg(rows.map(r => r.rate))), lateT = rows.reduce((a, r) => a + r.L, 0), absT = rows.reduce((a, r) => a + r.A, 0);
  const worst = ts.map(t => [t, past.filter(i => attAt(t, i) === "A").length, past.filter(i => attAt(t, i) === "L").length]).filter(x => x[1] || x[2] > 1).sort((a, b) => b[1] - a[1] || b[2] - a[2]).slice(0, 5);
  return `${cohSeg("acoh")}<div class="kgrid k4">${kcard("lab", "Sessions held", past.length, "Labs & classroom days run by you", "", "")}${kcard("badge", "Avg session attendance", avgR + "%", "Present or late ÷ trainees expected")}${kcard("clock", "Late arrivals", lateT, "Across all sessions so far")}${kcard("warn", "Absences", absT, "Across all sessions so far", "", absT ? "alert" : "")}</div>
<div class="g gside"><div class="c">${ct("lab", `Live sessions · ${c.id}`, `<span class="m small">Newest first · click a session to see or correct the roster</span>`)}<div class="tlist"><div class="tr5 h"><span>Session</span><span>Attendance</span><span>Present</span><span>Late</span><span>Absent</span></div>${rows.slice().reverse().map(r => `<div class="tr5" data-act="sess" data-c="${c.id}" data-i="${r.i}"><div><b>${dTitle(r.i)}</b><small>${dLab(r.i)} · ${fd(c.plan[r.i])} · ${WDi(r.i)}</small></div><div><div class="stk"><i class="g" style="width:${pct(r.P, ts.length)}%"></i><i class="a" style="width:${pct(r.L, ts.length)}%"></i><i class="r" style="width:${pct(r.A, ts.length)}%"></i></div><small>${r.rate}% attended</small></div><b>${r.P}</b><b class="${r.L ? "amb" : ""}">${r.L}</b><b class="${r.A ? "neg" : ""}">${r.A}</b></div>`).join("")}</div>
<div class="lg" style="margin-top:10px"><span><i style="background:#34b38a"></i>Present</span><span><i style="background:#f2b03d"></i>Late</span><span><i style="background:#e06464"></i>Absent</span><span class="m">Excused trainees are left out of the rate.</span></div></div>
<div class="g" style="align-content:start"><div class="c">${ct("warn", "Most missed")}<p class="sub" style="margin:-6px 0 6px">Trainees with absences or repeated late arrivals at live sessions.</p>${worst.length ? worst.map(([t, a, l]) => `<div class="row clk" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 28)}<div class="rm"><b>${t.name}</b><span>${a} absent · ${l} late</span></div></div>`).join("") : '<div class="empty">Full attendance so far.</div>'}</div>
<div class="c">${ct("cal", "Next sessions")}${next.map(i => `<div class="row"><span class="ico">${ic("lab")}</span><div class="rm"><b>${dTitle(i)}</b><span>${dLab(i)} · ${fd(c.plan[i])}${i === c.ci ? " · today" : ""}</span></div></div>`).join("") || '<div class="empty">No more sessions.</div>'}</div></div></div>`;
}
/* ---- Attendance › Ride-alongs ---- */
function vRides() {
  const c = pickC("acoh"), ts = inC(c), rd = rideDays(c), all = [...Array(45).keys()].filter(isRide);
  if (!rd.length) return `${cohSeg("acoh")}<div class="c"><div class="empty">No ride-alongs yet for ${c.id}. First ride: <b>${WDi(all[0])}</b> · ${fd(c.plan[all[0]])} with ${c.mentor}.</div></div>`;
  const logs = ts.map(t => rd.map(i => rideLog(t, i))), flat = logs.flat(), rode = flat.filter(l => l.a === "P" || l.a === "L"), base = flat.filter(l => l.a !== "E").length;
  const todayRide = isRide(c.ci) && !c.fin;
  const head = rd.map(i => `<div class="hh">W${Math.floor(i / 5) + 1}·D${i % 5 + 1}<br>${fs(c.plan[i])}</div>`).join("");
  let g = `<div class="heat" style="grid-template-columns:minmax(150px,190px) repeat(${rd.length},minmax(0,1fr)) 80px"><div></div>${head}<div class="hh">Rides · hours</div>`;
  ts.forEach((t, k) => { const L = logs[k], r = L.filter(l => l.a === "P" || l.a === "L").length, h = L.reduce((a, l) => a + l.hrs, 0);
    g += `<div class="nm" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 24)}<span>${t.name}</span></div>${L.map((l, j) => `<div class="hc ${l.a === "P" ? "d" : l.a === "L" ? "l" : l.a === "A" ? "ab" : "u"}" data-act="ride" data-id="${t.id}" data-i="${rd[j]}" title="${fs(c.plan[rd[j]])} · ${ATTL[l.a]} · ${l.hrs}h · ${l.jobs} jobs">${l.a === "P" ? l.hrs : l.a}</div>`).join("")}<div style="text-align:center"><b class="small">${r}/${L.length}</b><span class="m small"> · ${h}h</span></div>`; });
  g += "</div>";
  return `${cohSeg("acoh")}${todayRide ? `<div class="notice t">${ic("ride")}<span><b>Today is a ride day for ${c.id}.</b> ${c.mentor} records who rode; it appears here as they log it.</span><div class="r">${btn("Mentor updates", "go", 'data-to="#/rides"', "xs")}</div></div>` : ""}
<div class="kgrid k4">${kcard("ride", "Rides so far", `${rode.length}<small> / ${flat.length}</small>`, `${rd.length} ride days × ${ts.length} trainees`)}${kcard("badge", "Ride attendance", pct(rode.length, base) + "%", "Rides taken ÷ rides scheduled (excused not counted)")}${kcard("clock", "Hours with mentor", Math.round(rode.reduce((a, l) => a + l.hrs, 0)), `Avg ${(avg(rode.map(l => l.hrs)) || 0).toFixed(1)} h per ride`)}${kcard("check", "Jobs per ride", (avg(rode.map(l => l.jobs)) || 0).toFixed(1), "Average installs or repairs worked")}</div>
<div class="c">${ct("ride", `Ride-along log · ${c.id}`, `<span class="m small">Mentor: ${c.mentor} · click a cell for the ride log</span>`)}<p class="sub" style="margin:-6px 0 10px">One column per ride day. The number is hours ridden; <b>A</b> = absent, <b>L</b> = late, <b>E</b> = excused. Ratings and results are under <b>Ride-along evals</b>.</p>${g}
<div class="lg" style="margin-top:10px"><span><i style="background:#34b38a"></i>Rode</span><span><i style="background:#f2b03d"></i>Late start</span><span><i style="background:repeating-linear-gradient(135deg,#e06464 0 3px,#f08a8a 3px 6px)"></i>Absent</span><span><i style="background:#eef2f1"></i>Excused</span></div></div>`;
}
/* ================= v6: evaluation hubs ================= */
const RK = '["r3", "r6", "r8", "r9"]';
const scaleLbl = (e, v) => v == null ? "—" : `${v} · ${SCALE[e.scale][v - 1]}`;
const EVST = { pending: ["a", "To evaluate"], draft: ["t", "Draft saved"], done: ["g", "Released"] };
const resPill = d => !d.done ? pill("x", "Not rated") : d.pass ? pill("g", "Pass") : pill("r", "Not yet");
const evInput = (t, d) => d.e.kind === "exam" ? `Exam ${d.auto}%${d.autoR != null ? " → retake " + d.autoR + "%" : ""} · auto-marked` : d.e.kind === "ride" ? `Mentor ratings in · avg ${avg(d.mentor).toFixed(1)} / 5` : "Observed in the lab · rate from your notes";
function evRow(x, showC) {
  const { t, d, e } = x, st = EVST[x.state];
  return `<div class="qitem2" data-act="evopen" data-id="${t.id}" data-k="${e.k}">${av(t.name, 30)}<div class="rm"><b>${t.name}</b><span>${e.title}${showC ? " · " + x.c.id : ""} · ${d.when}</span></div><span class="small m qin">${evInput(t, d)}</span><span>${x.state === "done" ? resPill(d) : pill(st[0], st[1])}</span>${btn(x.state === "done" ? "View" : x.state === "draft" ? "Continue" : "Evaluate", "evopen", `data-id="${t.id}" data-k="${e.k}"`, "xs " + (x.state === "done" ? "gh" : ""))}</div>`;
}
const rubricBox = e => `<div class="rub"><div class="lbl">Fixed parameters · rated ${e.scale === 4 ? "1–4" : "1–5"}</div>${e.params.map(([n, dsc], j) => `<div class="rubr"><b>${j + 1}. ${n}</b><span>${dsc}</span></div>`).join("")}<div class="rubs">${SCALE[e.scale].map((l, j) => `<span><i>${j + 1}</i>${l}</span>`).join("")}</div><div class="note" style="margin-top:8px"><b>Result rule:</b> ${e.rule}</div></div>`;
function vEvalHub(group) {
  const isP = group === "prog", list = isP ? PROG : RIDES, T = (S.etab || {})[group] || "todo";
  const all = evalItems(group), pend = all.filter(x => x.state !== "done"), multi = S.coh === "ALL";
  const tabs = [["todo", `To evaluate · ${pend.length}`], ["res", "Results & analytics"], ...(isP ? [] : [["l1", "L1 feedback"]])].map(([k, l]) => `<span class="${T === k ? "on" : ""}" data-act="etab" data-g="${group}" data-v="${k}">${l}</span>`).join("");
  const head = `<div class="hd"><div><div class="h1">${isP ? "Program checkpoints" : "Ride-along evaluations"}</div><div class="sub">${isP ? "Checks that a trainee has learnt each course: practicals you observe and exams that are auto-marked, each rated on fixed parameters." : "Evaluations of the field sessions trainees ride with their mentor. Mentors rate each ride; you confirm or adjust each RIDE criterion before releasing."}</div></div><div class="r">${btn(ic("up") + (isP ? "Upload exam scores" : "Upload mentor ratings"), "upload", `data-t="${isP ? "scores" : "rides"}"`, "gh")}</div></div><div><div class="seg">${tabs}</div></div>`;
  const steps = `<div class="howto">${[["1", "Open a trainee", isP ? "Exam sections arrive auto-marked; practicals are blank until you rate them." : "Your mentor's ratings arrive pre-filled."], ["2", "Rate every parameter", "Each one has a fixed 1–" + (isP ? 4 : 5) + " scale and a short description."], ["3", "Check the result", "Pass or Not yet is calculated from the rule — no guesswork."], ["4", "Submit & release", "Only then does the trainee see it. Use Submit & next to move down the list."]].map(([n, b, s]) => `<div><i>${n}</i><b>${b}</b><span>${s}</span></div>`).join("")}</div>`;
  if (T === "l1") return head + vL1Tab();
  if (T === "res") return head + vEvalResults(group);
  const cards = list.map(e => { const items = all.filter(x => x.e.k === e.k), p = items.filter(x => x.state !== "done").length, dn = items.length - p, reached = items.length > 0;
    const nxt = scopeC().map(c => c.ci <= e.i ? c.plan[e.i] : null).filter(Boolean).sort((a, b) => a - b)[0];
    return `<div class="ecard ${S.ek === e.k ? "on" : ""} ${reached ? "" : "off"}" ${reached ? `data-act="ek" data-v="${e.k}"` : ""}><div class="lbl">${WDi(e.i)}</div><b>${e.title}</b><span class="m small">${e.course}</span>${reached ? `<div class="ecn"><span><b class="${p ? "amb" : ""}">${p}</b> to evaluate</span><span><b>${dn}</b> released</span></div>` : `<span class="m small" style="margin-top:6px">${ic("lock", 12)} ${nxt ? "Opens " + fs(nxt) : "Not reached"}</span>`}</div>`; }).join("");
  const sel = list.find(e => e.k === S.ek) || null, fl = sel ? pend.filter(x => x.e.k === sel.k) : pend;
  const ord = fl.slice().sort((a, b) => (a.state === "draft" ? -1 : 0) - (b.state === "draft" ? -1 : 0) || b.e.i - a.e.i);
  return `${head}<div class="ecards">${cards}</div>
${sel ? `<div class="c">${ct("clip", `What you rate · ${sel.title}`, `<span class="lnk" data-act="ek" data-v="">${ic("x")} Show all</span>`)}<p class="sub" style="margin:-6px 0 10px">${sel.input}.</p>${rubricBox(sel)}</div>` : `<p class="m small" style="margin:-4px 0 0">Click a card to see its fixed parameters and filter the list.</p>`}
<div class="c">${ct("clip", `Waiting for you${sel ? " · " + sel.short : ""}`, ord.length ? btn(ic("play") + "Start evaluating", "evopen", `data-id="${ord[0].t.id}" data-k="${ord[0].e.k}"`, "xs") : "")}${ord.length ? ord.map(x => evRow(x, multi)).join("") : `<div class="empty">Nothing waiting${sel ? " for " + sel.short : ""} — all evaluated.</div>`}</div>`;
}
function vEvalResults(group) {
  const list = (group === "prog" ? PROG : RIDES), c = pickC(group === "prog" ? "kcoh" : "rcoh", myC().filter(x => cst(x) !== "archived")), ts = inC(c);
  const reached = list.filter(e => c.ci > e.i), sel = reached.find(e => e.k === S.rk) || reached[reached.length - 1];
  const cards = list.map(e => { if (c.ci <= e.i) return `<div class="cpc off"><div class="lbl">${WDi(e.i)}</div><b>${e.title}</b><span class="m small">${ic("lock", 12)} Opens ${fs(c.plan[e.i])}</span></div>`;
    const ds = ts.map(t => evData(t, e.k)).filter(d => d.state === "released"), pass = ds.filter(d => d.pass).length;
    return `<div class="cpc ${sel === e ? "on" : ""}" data-act="rk" data-v="${e.k}"><div class="lbl">${WDi(e.i)} · ${fs(c.plan[e.i])}</div><b>${e.title}</b><div class="kv">${ds.length ? pct(pass, ds.length) + "%" : "—"}</div><span class="m small">${ds.length ? `passed · ${pass} of ${ds.length} released` : "none released yet"}</span><span class="cpf">${ts.length - ds.length} still to evaluate</span></div>`; }).join("");
  if (!sel) return `${S.coh === "ALL" ? cohSeg(group === "prog" ? "kcoh" : "rcoh", myC().filter(x => cst(x) !== "archived")) : ""}<div class="cpcs">${cards}</div><div class="c"><div class="empty">${c.id} hasn't reached any of these yet.</div></div>`;
  const rel = ts.map(t => [t, evData(t, sel.k)]).filter(([, d]) => d.state === "released");
  const pavg = sel.params.map(([n], j) => [n, avg(rel.map(([, d]) => d.params[j])) || 0]), low = pavg.reduce((m, x, j) => x[1] < pavg[m][1] ? j : m, 0);
  let extra = "";
  if (sel.kind === "exam") { const v = rel.map(([t]) => score(t, sel.k)), secs = EXAM_SECTIONS[sel.k].map((n, j) => [n, avg(rel.map(([t]) => secOf(t, sel.k)[j])) || 0]), lo2 = secs.reduce((m, x, j) => x[1] < secs[m][1] ? j : m, 0);
    extra = `<div class="g g2"><div class="c">${ct("chart", "Exam score spread")}<p class="sub" style="margin:-6px 0 4px">Auto-marked first attempts. Red bars are below the 80% pass mark.</p>${hist(v)}</div><div class="c">${ct("bulb", "Exam average by section")}<p class="sub" style="margin:-6px 0 8px">The weakest section is highlighted.</p>${hbars(secs, 100, x => Math.round(x) + "%", lo2)}</div></div>`; }
  if (sel.kind === "ride") { const adj = rel.reduce((a, [t, d]) => a + d.params.filter((v, j) => v !== d.mentor[j]).length, 0), tot = rel.length * 8;
    extra = `<div class="notice t">${ic("ride")}<span><b>Mentor vs your rating:</b> you changed ${adj} of ${tot} mentor ratings (${pct(adj, tot)}%). A high number may mean mentors need calibration on the RIDE criteria.</span></div>`; }
  const unsent = sel.group === "prog" ? rel.filter(([t]) => !mgrSent(t, sel.k)) : [];
  if (sel.group === "prog") extra += `<div class="notice t">${ic("send")}<span><b>Managers:</b> ${rel.length - unsent.length} of ${rel.length} released results have been sent to the trainee's manager.</span>${unsent.length ? `<div class="r">${btn(ic("send") + `Send ${unsent.length} to managers`, "mgrbulk", `data-k="${sel.k}" data-ids="${unsent.map(([t]) => t.id).join(",")}"`, "xs")}</div>` : ""}</div>`;
  const rows = rel.sort((a, b) => a[1].avg - b[1].avg).map(([t, d]) => { const lo = d.params.reduce((m, v, j) => v < d.params[m] ? j : m, 0);
    return `<div class="tr7" data-act="evopen" data-id="${t.id}" data-k="${sel.k}"><div class="nm">${av(t.name, 26)}<span>${t.name}</span></div><b class="${d.pass ? "" : "neg"}">${sel.kind === "exam" ? d.best + "%" : d.avg.toFixed(1)}</b><span class="small ${d.params[lo] <= 1 ? "neg" : ""}">${sel.params[lo][0]} · ${d.params[lo]}</span><span>${resPill(d)}</span></div>`; }).join("");
  return `${S.coh === "ALL" ? cohSeg(group === "prog" ? "kcoh" : "rcoh", myC().filter(x => cst(x) !== "archived")) : ""}<div class="cpcs ${list.length > 3 ? "c4" : ""}">${cards}</div>
<div class="g g2"><div class="c">${ct("bulb", "Average by parameter", `<span class="m small">${rel.length} released</span>`)}<p class="sub" style="margin:-6px 0 8px">Your ratings across ${c.id} on the fixed parameters (1–${sel.scale}). The weakest is highlighted — worth a recap.</p>${rel.length ? hbars(pavg, sel.scale, x => x.toFixed(1), low) : '<div class="empty">Nothing released yet.</div>'}</div>
<div class="c">${ct("users", "Every trainee", `<span class="m small">Lowest first · click to open the evaluation</span>`)}<div class="tlist"><div class="tr7 h"><span>Trainee</span><span>${sel.kind === "exam" ? "Exam" : "Avg"}</span><span>Lowest parameter</span><span>Result</span></div>${rows || '<div class="empty">Nothing released yet.</div>'}</div></div></div>${extra}`;
}
function vL1Tab() {
  const c = pickC("rcoh", myC().filter(x => cst(x) !== "archived")), ts = inC(c), keys = ["r6", "r8", "r9"], reached = keys.filter(k => c.ci > CP(k).i), sel = reached.includes(S.lk) ? S.lk : reached[reached.length - 1];
  const cards = keys.map(k => { const e = CP(k); if (c.ci <= e.i) return `<div class="cpc off"><div class="lbl">${WDi(e.i)}</div><b>L1 feedback · Week ${e.wk}</b><span class="m small">${ic("lock", 12)} Opens ${fs(c.plan[e.i])}</span></div>`;
    const R = ts.map(t => l1Of(t, k)), resp = R.filter(r => r && r.resp); return `<div class="cpc ${k === sel ? "on" : ""}" data-act="lk" data-v="${k}"><div class="lbl">${WDi(e.i)}</div><b>L1 feedback · Week ${e.wk}</b><div class="kv">${pct(resp.length, ts.length)}%</div><span class="m small">${resp.length} of ${ts.length} responded</span><span class="cpf">Avg overall ${(avg(resp.map(r => r.a[0])) || 0).toFixed(1)} / 5</span></div>`; }).join("");
  let det = `<div class="c"><div class="empty">L1 feedback opens with the first ride-along evaluation in Week 6.</div></div>`;
  if (sel) { const R = ts.map(t => [t, l1Of(t, sel)]), resp = R.filter(([, r]) => r && r.resp), none = R.filter(([, r]) => r && !r.resp).map(x => x[0]);
    const qa = L1_QUESTIONS.map((q, j) => [q, avg(resp.map(([, r]) => r.a[j])) || 0]), low = qa.reduce((m, x, j) => x[1] < qa[m][1] ? j : m, 0), cms = resp.filter(([, r]) => r.cm);
    det = `<div class="g g2"><div class="c">${ct("chart", "Average answer per question")}<p class="sub" style="margin:-6px 0 8px">1 = strongly disagree · 5 = strongly agree. Lowest highlighted.</p>${hbars(qa, 5, v => v.toFixed(1), low)}</div><div class="c">${ct("msg", "What trainees said", `<span class="m small">${cms.length} comments</span>`)}${cms.slice(0, 6).map(([t, r]) => `<div class="bub them"><b>${t.name}</b>${esc(r.cm)}</div>`).join("") || '<div class="empty">No comments.</div>'}</div></div>
<div class="c">${ct("clock", "Not responded yet", none.length ? btn(ic("send") + `Remind ${none.length}`, "l1rem", `data-k="${sel}" data-ids="${none.map(t => t.id).join(",")}"`, "xs") : "")}${none.length ? `<div class="chips">${none.map(t => `<span class="person" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 24)}<b>${t.name}</b></span>`).join("")}</div>` : '<div class="empty">Everyone has responded.</div>'}</div>`; }
  return `${S.coh === "ALL" ? cohSeg("rcoh", myC().filter(x => cst(x) !== "archived")) : ""}<div class="notice t">${ic("bulb")}<span>Trainees answer 4 quick questions about their field weeks (Weeks 6, 8, 9). It's not graded and doesn't affect the ride-along evaluation.</span></div><div class="cpcs">${cards}</div>${det}`;
}
/* ---- the evaluation form ---- */
function evForm(tid, k) {
  const t = tr(tid), d = evData(t, k), e = d.e, c = cohOf(t.cohort), F = S._f, P = F.params, ro = F.ro;
  const full = P.every(v => v != null), a = full ? avg(P) : null, best = d.best;
  const pass = !full ? null : e.kind === "exam" ? best >= 80 && !P.includes(1) : e.kind === "ride" ? a >= 3 && !P.includes(1) : a >= 2.5 && !P.includes(1);
  let s1;
  if (e.kind === "exam") { const sec = secOf(t, k) || []; s1 = `<div class="mini" style="grid-template-columns:repeat(3,1fr)">${sbox("Exam score", d.auto + "%", "first attempt · pass 80%", d.auto < 80 ? "neg" : "")}${sbox("Retake", d.autoR != null ? d.autoR + "%" : "—", "second attempt")}${sbox("Counts", best + "%", "best attempt", best < 80 ? "neg" : "")}</div>${hbars(EXAM_SECTIONS[k].map((n, j) => [n, sec[j]]), 100, v => v + "%", sec.indexOf(Math.min(...sec)))}`; }
  else if (e.kind === "ride") s1 = `<p class="m small" style="margin:0 0 6px">${e.rides.length} rides with ${c.mentor}: ${e.rides.map(i => `${fs(c.plan[i])} (${ATTL[attAt(t, i)]})`).join(" · ")}. The mentor's ratings are pre-filled and marked with an amber line.</p>`;
  else s1 = `<p class="m small" style="margin:0">No auto-marked part — rate what you observed in the ${e.k === "climb" ? "pole yard" : "install lab"} on ${d.when}.</p>`;
  const rows = e.params.map(([n, dsc], j) => `<div class="prm ${P[j] == null ? "need" : ""}"><div class="pn"><b>${j + 1}. ${n}</b><span>${dsc}</span></div><span class="stars">${SCALE[e.scale].map((l, v) => `<span class="${P[j] === v + 1 ? "on" : ""} ${d.mentor && d.mentor[j] === v + 1 ? "mt" : ""} ${ro ? "ro" : ""}" ${ro ? "" : `data-act="evrate" data-j="${j}" data-v="${v + 1}"`} title="${l}">${v + 1}</span>`).join("")}</span><span class="plbl">${P[j] ? SCALE[e.scale][P[j] - 1] : "Not rated"}</span></div>`).join("");
  const nxt = pass === false ? (e.group === "ride" ? "Releasing creates a coaching alert and suggests 2 extra rides focused on the weak criteria." : e.kind === "exam" ? "Releasing opens the retake and sends the lessons to review." : "Releasing books a redo in the next lab session.") : pass ? "The trainee sees the result and their ratings in their portal." : "";
  return `<div class="mb" id="evbody"><div class="evsec"><div class="evh"><i>1</i>What's already in</div>${s1}</div>
<div class="evsec"><div class="evh"><i>2</i>Rate each parameter <span class="m small" style="font-weight:600;margin-left:auto">${P.filter(v => v != null).length} of ${P.length} rated</span></div>${rows}<div class="rubs" style="margin-top:8px">${SCALE[e.scale].map((l, j) => `<span><i>${j + 1}</i>${l}</span>`).join("")}</div></div>
<div class="evsec"><div class="evh"><i>3</i>Result</div><div class="evres ${pass == null ? "" : pass ? "g" : "r"}"><div><b>${pass == null ? "Rate every parameter to see the result" : pass ? "Pass" : "Not yet"}</b><span>${e.rule}</span></div><div class="evnum">${e.kind === "exam" ? `${best}%<small>exam</small>` : a != null ? `${a.toFixed(1)}<small>avg / ${e.scale}</small>` : "—"}</div></div>${nxt ? `<p class="m small" style="margin-top:6px">${nxt}</p>` : ""}
<div class="fld" style="margin-top:10px"><label>Comment to trainee ${pass === false ? "(required)" : "(optional)"}</label><textarea class="ta" id="evc" ${ro ? "readonly" : ""} placeholder="${pass === false ? "What to work on before the retake / next rides" : "Optional note"}">${esc(F.comment || "")}</textarea></div></div>
${e.group === "prog" ? (() => { const sent = mgrSent(t, k); return `<div class="evsec"><div class="evh"><i>4</i>Share with ${t.mgr.name} (manager)</div>${sent ? `<div class="bub"><b>Sent to ${sent.to} · ${sent.when}</b>${esc(sent.note || "Result and ratings shared.")}</div>` : ""}${ro ? (sent ? "" : `<p class="m small">Not sent yet.</p>${btn(ic("send") + "Send result to manager", "mgrnow", `data-id="${tid}" data-k="${k}"`, "xs")}`) : `<label class="opt2" data-act="evmgr">${chk(F.mgr)}<span>Send the result, ratings and my notes to ${t.mgr.name} when I release</span></label><div class="fld" style="margin-top:8px"><label>Notes for the manager</label><textarea class="ta" id="evmn" placeholder="e.g. Passed comfortably; keep an eye on PPE fit during rides.">${esc(F.mnote || "")}</textarea></div>`}</div>`; })() : ""}</div>`;
}
function evModal(tid, k) {
  const t = tr(tid), d = evData(t, k), e = d.e, c = cohOf(t.cohort), ro = d.state === "released" && !(S._f && S._f.edit);
  S._f = { id: tid, k, params: d.params.slice(), comment: d.comment, ro, mgr: S.auto.mgrsend !== false, mnote: "" };
  const q = evalItems(e.group).filter(x => x.state !== "done" && !(x.t.id === tid && x.e.k === k)), more = q.length;
  modal(mh(e.group === "ride" ? "ride" : e.kind === "exam" ? "shield" : "lab", `${t.name} · ${e.title}`, `${c.id} · ${WDi(e.i)} · ${d.when} · ${e.group === "ride" ? "mentor " + c.mentor : e.course}`) + evForm(tid, k) +
    `<div class="mf">${ro ? `${pill("g", "Released")}<span style="margin-right:auto"></span><span class="btn gh" data-act="evedit">Edit</span><span class="btn" data-act="close">Close</span>` : `<span class="btn gh" data-act="evsave" data-v="draft">Save draft</span><span style="margin-right:auto"></span><span class="btn gh" data-act="evsave" data-v="rel">${ic("check")}Submit &amp; release</span>${more ? `<span class="btn" data-act="evsave" data-v="next">Submit &amp; next (${more}) ${ic("chev")}</span>` : ""}`}</div>`, true);
}
const evRefresh = () => { const b = document.getElementById("evbody"), F = S._f, cm = document.getElementById("evc"), mn = document.getElementById("evmn"); if (cm) F.comment = cm.value; if (mn) F.mnote = mn.value; if (b) { const sc = b.scrollTop; b.outerHTML = evForm(F.id, F.k); document.getElementById("evbody").scrollTop = sc; } };
/* ================= v7: trainee exits ================= */
function exitBanner(t, X, canUndo) {
  const c = cohOf(t.cohort), [r, cat] = XR(X);
  return `<div class="notice r xban">${ic("logout")}<span><b>Exited the program · last day ${fd(c.plan[X.i])} (${WDi(X.i)})</b><br>${r} · ${cat}${X.note ? " — " + esc(X.note) : ""}<br><small>Recorded by ${X.by} on ${X.on} · portal access <b>deactivated</b> · manager &amp; Operations notified · record kept for reports</small></span>${canUndo ? `<div class="r">${btn("Reinstate", "exitundo", `data-id="${t.id}"`, "xs gh")}</div>` : ""}</div>`;
}
function vExits() {
  const cs = myC().filter(c => S.xf === "all" || c.id === S.xf), list = cs.flatMap(c => c.trainees.filter(exitOf).map(t => [t, c, exitOf(t)])).sort((a, b) => (cst(a[1]) === "active" ? 0 : 1) - (cst(b[1]) === "active" ? 0 : 1));
  const enrolled = cs.reduce((a, c) => a + c.trainees.length, 0), vol = list.filter(([, , x]) => XR(x)[1] === "Voluntary").length;
  const byR = EXIT_REASONS.map((r, j) => [r[0], list.filter(([, , x]) => x.reason === j).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
  const byW = Array.from({ length: 9 }, (_, w) => ["Week " + (w + 1), list.filter(([, , x]) => Math.floor(x.i / 5) === w).length]);
  const avgW = list.length ? (avg(list.map(([, , x]) => Math.floor(x.i / 5) + 1))).toFixed(1) : "—";
  const mxR = Math.max(1, ...byR.map(x => x[1])), mxW = Math.max(1, ...byW.map(x => x[1]));
  const seg = `<div class="seg"><span class="${S.xf === "all" ? "on" : ""}" data-act="xf" data-v="all">All cohorts</span>${myC().map(c => `<span class="${S.xf === c.id ? "on" : ""}" data-act="xf" data-v="${c.id}">${c.id}</span>`).join("")}</div>`;
  const rows = list.map(([t, c, x]) => { const [r, cat] = XR(x); return `<div class="tr8" data-act="go" data-to="#/trainee/${t.id}"><div class="nm">${av(t.name, 28)}<div style="min-width:0"><span style="display:block">${t.name}</span><small class="m">${t.emp} · ${c.id}</small></div></div><div><b>${WDi(x.i)}</b><small class="m" style="display:block">last day ${fs(c.plan[x.i])}</small></div><div>${r}<small class="m" style="display:block">${x.note ? esc(x.note) : "—"}</small></div><div>${pill(cat === "Voluntary" ? "a" : "r", cat)}</div><div>${pill("x", "Deactivated")}<small class="m" style="display:block">${x.on}</small></div></div>`; }).join("");
  return `<div class="hd"><div><div class="h1">Exits</div><div class="sub">Access is deactivated; records are kept.</div></div><div class="r">${btn(ic("dl") + "Export", "exitcsv", "", "gh")}</div></div>
<div>${seg}</div>
<div class="kgrid k4">${kcard("logout", "Exits", list.length, `of ${enrolled} enrolled`)}${kcard("trend", "Attrition rate", pct(list.length, enrolled) + "%", "Exits ÷ trainees enrolled")}${kcard("users", "Voluntary", `${vol}<small> / ${list.length}</small>`, `${list.length - vol} involuntary`)}${kcard("cal", "Average exit week", avgW, "Week of the 9-week program")}</div>
<div class="c">${ct("logout", "Exited trainees", `<span class="m small">Click a name for their record</span>`)}${list.length ? `<div class="tlist"><div class="tr8 h"><span>Trainee</span><span>Left</span><span>Reason</span><span>Type</span><span>Account</span></div>${rows}</div>` : '<div class="empty">No exits in this view.</div>'}</div>
<div class="g g2"><div class="c">${ct("bulb", "Why trainees leave")}<p class="sub" style="margin:-6px 0 8px">Number of exits per reason.</p>${byR.length ? hbars(byR, mxR, v => v, -1) : '<div class="empty">—</div>'}</div>
<div class="c">${ct("chart", "When trainees leave")}<p class="sub" style="margin:-6px 0 8px">Exits by program week — a cluster points to a week worth reviewing.</p>${hbars(byW, mxW, v => v, byW.reduce((m, x, j) => x[1] > byW[m][1] ? j : m, 0))}</div></div>`;
}
function exitModal(t) {
  const c = cohOf(t.cohort), days = Array.from({ length: Math.min(c.ci + 1, 45) }, (_, i) => i).reverse();
  modal(mh("logout", `Record exit · ${t.name}`, `${t.cohort} · ${t.emp} · currently ${WD(c.cw, c.cd)}`) + `<div class="mb">
<div class="fld"><label>Reason</label><select id="xr"><option value="">Choose a reason…</option>${EXIT_REASONS.map(([r, k], j) => `<option value="${j}">${r} · ${k}</option>`).join("")}</select></div>
<div class="fld"><label>Last day attended</label><select id="xd">${days.map(i => `<option value="${i}">${fd(c.plan[i])} · ${WDi(i)}${i === c.ci ? " (today)" : ""}</option>`).join("")}</select></div>
<div class="fld"><label>Note (kept on record)</label><textarea class="ta" id="xn" placeholder="e.g. Accepted another offer; returned laptop and PPE"></textarea></div>
<div class="rows"><div class="row">${chk(true)}<div class="rm"><b>Deactivate portal access now</b><span>They can't sign in. Lessons, scores and attendance are frozen as of the last day.</span></div></div>
<div class="row">${chk(true)}<div class="rm"><b>Notify manager (${"Priya Rao"}) and Operations</b><span>Operations removes SSO access and collects truck, tools and badge.</span></div></div>
<div class="row">${chk(true)}<div class="rm"><b>Keep the record</b><span>Removed from daily views and cohort averages; kept in Exits and reports.</span></div></div></div></div>
<div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn danger" data-act="exitok" data-id="${t.id}">${ic("logout")}Record exit &amp; deactivate</span></div>`);
}
/* ================= v8: mentor-owned rides · manager sharing · weekly cards · by-week progress · materials · review comments ================= */
/* ---- checkpoint results → manager ---- */
const mgrKey = (t, k) => t.id + "-" + k;
function mgrSent(t, k) {
  const s = S.mgr[mgrKey(t, k)]; if (s) return s;
  const e = EV(k), d = evData(t, k); if (!d || d.state !== "released" || S.ev[mgrKey(t, k)]) return null;
  return [...t.id].reduce((a, c) => a + c.charCodeAt(0), 0) % 4 ? { to: t.mgr.name, note: "", when: d.when, seeded: true } : null;
}
const mgrPill = (t, k) => { const m = mgrSent(t, k); return m ? pill("t", `${ic("send")}Manager · ${m.when}`) : pill("a", "Not sent to manager"); };
/* ---- mentor-owned ride-alongs: instructor sees changes, gives feedback ---- */
function mentorLog(c) {
  if (c.fin && cst(c) === "archived") return [];
  const out = [], rd = [...Array(45).keys()].filter(i => isRide(i) && i < c.ci).slice(-6);
  inC(c).forEach((t, k) => {
    const R = rng(t.id + "mlog");
    rd.forEach(i => { const l = rideLog(t, i);
      out.push({ id: `${t.id}-L${i}`, t, i, kind: l.a === "A" ? "att" : "logged", text: l.a === "A" ? "Marked the ride as Absent" : `Logged the ride: ${l.hrs}h, ${l.jobs} jobs`, note: l.note });
      if (R() < .35) { const j = Math.floor(R() * 8), a = 2 + Math.floor(R() * 3), b = Math.max(1, Math.min(5, a + (R() < .5 ? -1 : 1))); out.push({ id: `${t.id}-R${i}`, t, i, kind: "rated", text: `Changed “${RIDE_CRITERIA[j]}”: ${a} → ${b}`, note: "" }); } });
    RIDES.forEach(e => { if (c.ci > e.i) { const d = evData(t, e.k); if (d && d.state === "released") out.push({ id: `${t.id}-S${e.k}`, t, i: e.i, kind: "submit", text: `Submitted the Week ${e.wk} ride-along evaluation · avg ${d.avg.toFixed(1)} / 5`, note: "", k: e.k }); } });
  });
  return out.sort((a, b) => b.i - a.i || a.t.name.localeCompare(b.t.name));
}
const unseenN = () => scopeC().reduce((a, c) => a + mentorLog(c).filter(x => x.i >= c.ci - 3 && !S.mseen[x.id]).length, 0);
const MK = { logged: ["ride", "t"], att: ["warn", "r"], rated: ["star", "a"], submit: ["check", "g"] };
function vRideHub() {
  const T = S.rtab || "updates", c = pickC("rcoh", myC().filter(x => cst(x) !== "archived")), log = mentorLog(c), recent = log.filter(x => x.i >= c.ci - 3), un = recent.filter(x => !S.mseen[x.id]).length;
  const tabs = [["updates", `Mentor updates${un ? " · " + un : ""}`], ["evals", "Evaluations by mentor"], ["res", "Results & analytics"], ["l1", "L1 feedback"]].map(([k, l]) => `<span class="${T === k ? "on" : ""}" data-act="rtab" data-v="${k}">${l}</span>`).join("");
  const head = `<div class="hd"><div><div class="h1">Ride-alongs</div><div class="sub">Run and evaluated by the mentor (${c.mentor}). You see every change and give feedback.</div></div></div>${S.coh === "ALL" ? cohSeg("rcoh", myC().filter(x => cst(x) !== "archived")) : ""}<div><div class="seg">${tabs}</div></div>
`;
  if (T === "res") return head + vEvalResults("ride");
  if (T === "l1") return head + vL1Tab();
  if (T === "evals") {
    const rows = RIDES.map(e => { if (c.ci <= e.i) return `<div class="cpc off"><div class="lbl">${WDi(e.i)}</div><b>${e.title}</b><span class="m small">${ic("lock", 12)} Opens ${fs(c.plan[e.i])}</span></div>`;
      const ds = inC(c).map(t => evData(t, e.k)), sub = ds.filter(d => d.state === "released").length;
      return `<div class="cpc ${S.rk === e.k ? "on" : ""}" data-act="rk" data-v="${e.k}"><div class="lbl">${WDi(e.i)} · ${fs(c.plan[e.i])}</div><b>${e.title}</b><div class="kv">${sub}<small class="m" style="font-size:14px"> / ${ds.length}</small></div><span class="m small">submitted by ${c.mentor}</span><span class="cpf">${ds.length - sub} still with the mentor</span></div>`; }).join("");
    const reached = RIDES.filter(e => c.ci > e.i), sel = reached.find(e => e.k === S.rk) || reached[reached.length - 1];
    const list = sel ? inC(c).map(t => [t, evData(t, sel.k)]).sort((a, b) => (a[1].state === "released" ? 1 : 0) - (b[1].state === "released" ? 1 : 0) || (a[1].avg || 9) - (b[1].avg || 9)) : [];
    const tbl = sel ? `<div class="c">${ct("ride", `${sel.title} · every trainee`, `<span class="m small">Read-only · click to see ratings, history and give feedback</span>`)}<div class="tlist"><div class="tr7 h"><span>Trainee</span><span>Avg</span><span>Status</span><span>Your feedback</span></div>${list.map(([t, d]) => `<div class="tr7" data-act="rview" data-id="${t.id}" data-k="${sel.k}"><div class="nm">${av(t.name, 26)}<span>${t.name}</span></div><b class="${d.state === "released" && !d.pass ? "neg" : ""}">${d.state === "released" ? d.avg.toFixed(1) : "—"}</b><span>${d.state === "released" ? (d.pass ? pill("g", "Submitted · pass") : pill("r", "Submitted · not yet")) : pill("x", "With mentor")}</span><span>${S.rfb[t.id + "-" + sel.k] ? pill("t", "Sent") : `<span class="lnk">Give feedback ${ic("chev")}</span>`}</span></div>`).join("")}</div></div>` : `<div class="c"><div class="empty">No ride-along evaluations yet — the first is ${WDi(RIDES[0].i)}.</div></div>`;
    return `${head}<div class="cpcs c4">${rows}</div>${tbl}`;
  }
  const items = log.slice(0, 40).map(x => { const [i, cl] = MK[x.kind], seen = S.mseen[x.id] || x.i < c.ci - 3;
    return `<div class="mlog ${seen ? "" : "new"}">${av(x.t.name, 30)}<div class="rm"><b>${x.t.name} <span class="pill ${cl}">${ic(i)}${x.kind === "submit" ? "Evaluation" : x.kind === "rated" ? "Rating changed" : x.kind === "att" ? "Absent" : "Ride logged"}</span></b><span>${c.mentor} · ${WDi(x.i)} · ${fs(c.plan[x.i])} — ${esc(x.text)}${x.note ? ` · “${esc(x.note)}”` : ""}</span></div>${btn(ic("msg") + "Feedback", "rfeed", `data-id="${x.t.id}" data-x="${x.id}"`, "xs gh")}</div>`; }).join("");
  return `${head}<div class="c">${ct("refresh", "What the mentor changed", un ? btn(ic("check") + `Mark ${un} as seen`, "mseenall", `data-c="${c.id}"`, "xs gh") : `<span class="m small">All caught up</span>`)}<p class="sub" style="margin:-6px 0 8px">Newest first. Highlighted rows are from the last 3 training days and you haven't seen them yet.</p>${items || '<div class="empty">No ride-alongs yet for this cohort.</div>'}<div class="lg" style="margin-top:10px"><span>${pill("t", "Ride logged")}</span><span>${pill("a", "Rating changed")}</span><span>${pill("g", "Evaluation")}</span><span>${pill("r", "Absent")}</span></div></div>`;
}
function rideView(tid, k) {
  const t = tr(tid), d = evData(t, k), e = d.e, c = cohOf(t.cohort), hist = mentorLog(c).filter(x => x.t.id === tid && e.rides.concat([e.i]).includes(x.i));
  const rows = e.params.map(([n], j) => `<div class="prm"><div class="pn"><b>${j + 1}. ${n}</b></div><span class="stars">${SCALE[5].map((l, v) => `<span class="ro ${d.mentor[j] === v + 1 ? "on" : ""}" title="${l}">${v + 1}</span>`).join("")}</span><span class="plbl">${SCALE[5][d.mentor[j] - 1]}</span></div>`).join("");
  modal(mh("ride", `${t.name} · ${e.title}`, `${c.id} · evaluated by ${c.mentor} (mentor) · ${d.state === "released" ? "submitted " + d.when : "not submitted yet"}`) + `<div class="mb">
<div class="notice t">${ic("lock")}<span>Read-only — the mentor owns this evaluation. Use feedback below to follow up with ${first(t.name)}.</span></div>
<div class="evsec"><div class="evh"><i>1</i>Mentor's ratings ${d.state === "released" ? `<span style="margin-left:auto">${d.pass ? pill("g", "Pass · " + d.avg.toFixed(1)) : pill("r", "Not yet · " + d.avg.toFixed(1))}</span>` : `<span style="margin-left:auto">${pill("x", "Draft with mentor")}</span>`}</div>${rows}</div>
<div class="evsec"><div class="evh"><i>2</i>What the mentor changed</div>${hist.map(x => `<div class="lrow"><i class="ldot ${MK[x.kind][1] === "r" ? "r" : MK[x.kind][1] === "a" ? "a" : "g"}"></i><span class="lt">${esc(x.text)}<small>${WDi(x.i)} · ${fs(c.plan[x.i])}${x.note ? " · “" + esc(x.note) + "”" : ""}</small></span></div>`).join("") || '<div class="m small">No changes recorded.</div>'}</div>
<div class="evsec"><div class="evh"><i>3</i>Your feedback to ${first(t.name)}</div>${S.rfb[tid + "-" + k] ? `<div class="bub"><b>You · ${S.rfb[tid + "-" + k].when}</b>${esc(S.rfb[tid + "-" + k].text)}</div>` : ""}<textarea class="ta" id="rfbt" placeholder="e.g. Your mentor rated ONT activation 2 — let's practise it in tomorrow's lab."></textarea></div></div>
<div class="mf"><span class="btn gh" data-act="close">Close</span><span class="btn" data-act="rfbsend" data-id="${tid}" data-k="${k}">${ic("send")}Send feedback</span></div>`, true);
}
/* ---- trainees by week ---- */
function weekStats(t, c, w) {
  const idx = [0, 1, 2, 3, 4].map(j => (w - 1) * 5 + j), past = idx.filter(i => i < c.ci), ex = exitOf(t);
  if (!past.length) return null; const use = ex ? past.filter(i => i <= ex.i) : past; if (!use.length) return { exit: true };
  const on = pct(use.filter(i => ["d", "f", "k"].includes(t.days[i].st)).length, use.length), att = use.map(i => attAt(t, i)), base = att.filter(a => a !== "E").length;
  const lessons = use.reduce((a, i) => a + dItems(i), 0), open = use.reduce((a, i) => a + t.days[i].open, 0), late = use.filter(i => t.days[i].st === "l").length;
  const evs = EVALS.filter(e => idx.includes(e.i) && c.ci > e.i).map(e => [e, evData(t, e.k)]);
  return { on, att: pct(base - att.filter(a => a === "A").length, base || 1), abs: att.filter(a => a === "A").length, lateIn: att.filter(a => a === "L").length, lessons, open, late, evs, partial: past.length < 5 && !c.fin, n: use.length };
}
const wcls = s => !s ? "u" : s.exit ? "xo" : s.partial ? "t" : s.on >= 90 ? "d" : s.on >= 70 ? "l" : "b";
function weekGrid(list) {
  const single = S.coh !== "ALL" ? curC() : null;
  let h = `<div class="heat" style="grid-template-columns:minmax(150px,190px) repeat(9,minmax(0,1fr)) 64px"><div></div>${WEEKS.map(w => `<div class="hh ${single && single.cw === w.n && !single.fin ? "td" : ""}">W${w.n}<br>${WEEK_INFO[w.n][0].split(" ")[0]}</div>`).join("")}<div class="hh">Till date</div>`;
  list.forEach(t => { const c = cohOf(t.cohort), s = stat(t);
    h += `<div class="nm" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 24)}<span>${t.name}</span></div>`;
    WEEKS.forEach(w => { const ws = weekStats(t, c, w.n); h += `<div class="hc ${wcls(ws)}" data-act="wkinfo" data-id="${t.id}" data-w="${w.n}" title="Week ${w.n}${ws && !ws.exit ? ` · ${ws.on}% complete · attendance ${ws.att}%${ws.open ? " · " + ws.open + " open" : ""}` : ""}">${ws && !ws.exit ? ws.on + "%" : ""}</div>`; });
    h += `<div style="text-align:center">${pill(STAT[s.status][0], s.prog + "%")}</div>`; });
  return h + `</div><div class="lg" style="margin-top:10px"><span><i style="background:#34b38a"></i>90%+ on time</span><span><i style="background:#f2b03d"></i>70–89%</span><span><i style="background:#e06464"></i>Under 70%</span><span><i style="background:#bfe3dc"></i>Current week (so far)</span><span><i style="background:#eef2f1"></i>Not started</span><span class="m">Each cell = share of that week's work finished on its planned day. Click for the week's detail.</span></div>`;
}
function weekCard(t) {
  const c = cohOf(t.cohort);
  const rows = WEEKS.map(w => { const ws = weekStats(t, c, w.n);
    if (!ws) return `<div class="wkrow off"><b>Week ${w.n}</b><span class="m small">${WEEKS[w.n - 1].title} · opens ${fs(c.plan[(w.n - 1) * 5])}</span></div>`;
    if (ws.exit) return `<div class="wkrow off"><b>Week ${w.n}</b><span class="m small">After exit</span></div>`;
    return `<div class="wkrow" data-act="wkinfo" data-id="${t.id}" data-w="${w.n}"><b>Week ${w.n}${ws.partial ? ' <span class="pill t">so far</span>' : ""}</b><span class="m small">${WEEKS[w.n - 1].title}</span><div>${bar(ws.on, ws.on < 70 ? "r" : ws.on < 90 ? "a" : "")}<small>${ws.on}% complete</small></div><div><b class="small ${ws.att < 90 ? "neg" : ""}">${ws.att}%</b><small>attendance${ws.abs ? " · " + ws.abs + " absent" : ""}</small></div><div><b class="small">${ws.lessons}</b><small>lessons${ws.open ? ` · <span class="neg">${ws.open} not complete</span>` : ""}</small></div><div class="chips">${ws.evs.map(([e, d]) => d.state === "released" ? pill(d.pass ? "g" : "r", e.short + (d.pass ? " ✓" : " ✗")) : pill("a", e.short + " pending")).join("") || '<span class="m small">—</span>'}</div></div>`; }).join("");
  return `<div class="c">${ct("chart", "Week by week", `<span class="m small">Click a week for the detail</span>`)}<div class="wkh"><span>Week</span><span></span><span>Complete</span><span>Attendance</span><span>Lessons</span><span>Checkpoints & rides</span></div>${rows}</div>`;
}
/* ---- end-of-week performance card ---- */
const lastWeek = c => c.fin ? 9 : Math.max(1, c.cd === 5 ? c.cw : c.cw - 1);
function vWeekly() {
  const list = myC().filter(x => cst(x) !== "archived"), c = pickC("wcoh", list), maxW = lastWeek(c), W = Math.min(S.wsel[c.id] || maxW, c.fin ? 9 : c.cw), key = c.id + "-" + W, st = S.wk[key] || {};
  const ts = inC(c), rows = ts.map(t => [t, weekStats(t, c, W), stat(t)]).filter(r => r[1] && !r[1].exit);
  const N = rows.length || 1, on = Math.round(avg(rows.map(r => r[1].on)) || 0), att = Math.round(avg(rows.map(r => r[1].att)) || 0), open = rows.filter(r => r[1].open).length;
  const evs = EVALS.filter(e => [0, 1, 2, 3, 4].map(j => (W - 1) * 5 + j).includes(e.i) && c.ci > e.i);
  const evSum = evs.map(e => { const ds = ts.map(t => evData(t, e.k)).filter(d => d && d.state === "released"); return `${e.short}: ${ds.filter(d => d.pass).length}/${ds.length} passed${ts.length - ds.length ? ` · ${ts.length - ds.length} pending` : ""}`; });
  const exitsW = c.trainees.filter(t => exitOf(t) && Math.floor(exitOf(t).i / 5) + 1 === W);
  const top = rows.filter(r => r[1].on >= 95 && r[1].att >= 100).slice(0, 4), concern = rows.filter(r => r[1].on < 70 || r[1].att < 85 || r[1].open || r[1].evs.some(([, d]) => d.state === "released" && !d.pass));
  const reasons = r => [r[1].on < 70 ? `${r[1].on}% complete` : "", r[1].att < 85 ? `attendance ${r[1].att}%` : "", r[1].open ? `${r[1].open} lessons open` : "", ...r[1].evs.filter(([, d]) => d.state === "released" && !d.pass).map(([e]) => e.short + " not yet")].filter(Boolean).join(" · ");
  const weekTabs = Array.from({ length: c.fin ? 9 : c.cw }, (_, i) => i + 1).map(w => `<span class="${w === W ? "on" : ""}" data-act="wsel" data-c="${c.id}" data-w="${w}">Week ${w}${w === c.cw && !c.fin && c.cd < 5 ? " · so far" : ""}</span>`).join("");
  const stPill = st.shared ? pill("g", `Shared with managers · ${st.shared}`) : st.reviewed ? pill("t", "Reviewed · not shared") : pill("a", "Draft — review it");
  const tbl = rows.map(([t, w, s]) => `<div class="tr9" data-act="go" data-to="#/trainee/${t.id}"><div class="nm">${av(t.name, 26)}<span>${t.name}</span></div><span class="small m">${t.mgr.name}</span><div>${bar(w.on, w.on < 70 ? "r" : w.on < 90 ? "a" : "")}<small class="m">${w.on}%</small></div><b class="small ${w.att < 90 ? "neg" : ""}">${w.att}%</b><span class="small">${w.open ? `<b class="neg">${w.open} open</b>` : "—"}</span><span class="chips">${w.evs.map(([e, d]) => d.state === "released" ? pill(d.pass ? "g" : "r", e.short) : pill("a", e.short + " pending")).join("") || '<span class="m small">—</span>'}</span><span>${pill(STAT[s.status][0], STAT[s.status][1])}</span></div>`).join("");
  return `<div class="hd"><div><div class="h1">Weekly performance cards</div><div class="sub">Review the week, add notes, share with managers.</div></div><div class="r">${btn(ic("dl") + "Download card", "wkdl", `data-c="${c.id}" data-w="${W}"`, "gh")}${btn(ic("file") + "Print", "pdf", "", "gh")}</div></div>
${S.coh === "ALL" ? cohSeg("wcoh", list) : ""}<div><div class="seg">${weekTabs}</div></div>
<div class="c wcard"><div class="wch"><div><div class="eyebrow">${c.id} · ${c.site} · mentor ${c.mentor}</div><div class="h2" style="font-size:21px;margin-top:4px">Week ${W} · ${WEEKS[W - 1].title}</div><div class="m small">${fd(c.plan[(W - 1) * 5])} – ${fd(c.plan[(W - 1) * 5 + 4])} · ${WEEK_INFO[W][1]}</div></div><div style="margin-left:auto">${stPill}</div></div>
<div class="kgrid">${kcard("trend", "Complete", on + "%", "Average for the week")}${kcard("badge", "Attendance", att + "%", "Present or late this week")}${kcard("warn", "Carrying work", open, "Trainees with open lessons at week end", "", open ? "alert" : "")}${kcard("shield", "Checkpoints & rides", evs.length || "—", evs.length ? evs.map(e => e.short).join(" · ") : "None this week")}${kcard("logout", "Exits", exitsW.length, exitsW.length ? exitsW.map(t => first(t.name)).join(", ") : "No one left this week")}</div>
${evSum.length ? `<div class="note">${evSum.join(" · ")}</div>` : ""}
<div class="g g2"><div>${ct("star", "Highlights")}${top.length ? top.map(([t, w]) => `<div class="lrow"><i class="ldot g"></i><span class="lt">${t.name}<small>${w.on}% complete · full attendance</small></span></div>`).join("") : '<div class="m small">No standout this week.</div>'}</div>
<div>${ct("warn", "Concerns", `<span class="m small">${concern.length}</span>`)}${concern.length ? concern.slice(0, 8).map(r => `<div class="lrow"><i class="ldot r"></i><span class="lt">${r[0].name}<small>${reasons(r)}</small></span></div>`).join("") : '<div class="m small">Nothing to flag.</div>'}</div></div>
<div class="fld"><label>Your notes for managers</label><textarea class="ta" id="wnote" ${st.shared ? "readonly" : ""} placeholder="e.g. Strong week overall. Kevin and Tanya need to finish their asbestos lessons before Monday.">${esc(st.note || "")}</textarea></div>
<div class="lbl" style="margin-top:6px">Every trainee · week ${W} (${rows.length})</div><div class="tlist"><div class="tr9 h"><span>Trainee</span><span>Manager</span><span>Complete</span><span>Attend.</span><span>Open</span><span>Checkpoints / rides</span><span>Status</span></div>${tbl}</div>
<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap">${st.shared ? `<span class="m small" style="margin-right:auto">Shared ${st.shared}. Managers can't see changes made after sharing.</span>` : ""}${st.reviewed ? "" : btn(ic("check") + "Mark reviewed", "wkrev", `data-k="${key}"`, "gh")}${btn(ic("send") + (st.shared ? "Share again" : "Share with managers"), "wkshare", `data-c="${c.id}" data-w="${W}"`)}</div></div>`;
}
/* ---- programme materials ---- */
const MT = { guide: ["file", "Facilitator guide"], slides: ["layers", "Slides"], checklist: ["clip", "Checklist"], handout: ["file", "Handout"], video: ["play", "Video"], kit: ["lab", "Equipment"], exam: ["shield", "Exam"], form: ["clip", "Form"] };
const matRows = (c, i) => materialsFor(i).map(([n, ty, note]) => `<div class="mat"><span class="ico">${ic(MT[ty][0])}</span><div class="rm"><b>${n}</b><span>${MT[ty][1]} · ${note}</span></div>${btn(ic("ext") + "Open", "mopen", `data-n="${esc(n)}"`, "xs gh")}</div>`).join("");
function matModal(cid, i) { const c = cohOf(cid), m = materialsFor(i);
  modal(mh("file", `${CRS(courseOf(i)).name} · ${dTitle(i)}`, `${c.id} · ${WDi(i)} · ${fd(c.plan[i])}${dLab(i) ? " · " + dLab(i) : ""}`) + `<div class="mb">${matRows(c, i)}</div><div class="mf"><span class="btn gh" data-act="mall" data-c="${cid}" data-i="${i}">${ic("dl")}Download all (${m.length})</span><span class="btn" data-act="close">Done</span></div>`, true); }
function matPanel() {
  const cs = scopeC().filter(c => !c.fin && isActive(c));
  return `<div class="c">${ct("file", "Today's sessions & materials", lnk("#/resources", "All resources " + ic("chev")))}${cs.map(c => { const i = c.ci, m = materialsFor(i);
    return `<div class="matblk"><div class="mbh"><div><b>${CRS(courseOf(i)).name} · ${dTitle(i)}</b><span class="m small">${WD(c.cw, c.cd)} · ${dLab(i) || (isRide(i) ? "Ride day · mentor " + c.mentor : "Self-paced day")} · ${c.id}</span></div><span style="margin-left:auto"></span>${btn(ic("dl") + "Download all", "mall", `data-c="${c.id}" data-i="${i}"`, "xs gh")}</div>${matRows(c, i)}</div>`; }).join("") || '<div class="empty">No sessions today.</div>'}</div>`;
}
/* ---- review comments (same as the trainee prototype): pin, panel, download & import ---- */
const FB = {
  on: false, KEY: "fa-instructor-feedback-v1", lastImport: "",
  list() { try { return JSON.parse(localStorage.getItem(this.KEY)) || []; } catch (e) { return []; } },
  store(arr) { try { localStorage.setItem(this.KEY, JSON.stringify(arr)); } catch (e) {} },
  path(el) { const wrap = document.getElementById("wrap"), p = []; while (el && el !== wrap) { const par = el.parentElement; if (!par) return null; p.unshift([...par.children].indexOf(el)); el = par; } return el === wrap ? p.join(".") : null; },
  find(path) { let el = document.getElementById("wrap"); if (!el) return null; if (path === "") return el; for (const i of path.split(".")) el = el && el.children[+i]; return el || null; },
  label(el) { const t = (el.innerText || el.tagName).trim().replace(/\s+/g, " "); return t.slice(0, 70) + (t.length > 70 ? "…" : ""); },
  screen() { const h = location.hash, f = FLOW.find(x => x[0] === h); return f ? f[1] : h.replace("#/", ""); },
  pins() {
    document.querySelectorAll(".fbpin").forEach(p => p.remove());
    const sc = document.getElementById("sc"); if (!sc) return; const sr = sc.getBoundingClientRect();
    this.list().forEach((f, i) => { if (f.route !== location.hash) return; const el = this.find(f.path); if (!el) return; const r = el.getBoundingClientRect();
      const pin = document.createElement("div"); pin.className = "fbpin" + (f.resolved ? " res" : ""); pin.textContent = i + 1; pin.title = f.text;
      pin.style.left = (r.left - sr.left + Math.min(r.width - 14, Math.max(0, f.rx * r.width)) - 6) + "px"; pin.style.top = (r.top - sr.top + sc.scrollTop + Math.min(r.height - 14, Math.max(0, f.ry * r.height)) - 20) + "px";
      pin.onclick = e => { e.stopPropagation(); FB.view(f.id, e.clientX, e.clientY); }; sc.appendChild(pin); });
  },
  pop(html, x, y) { this.closePop(); const d = document.createElement("div"); d.className = "fbpop"; d.id = "fbpop"; d.innerHTML = html; d.style.left = Math.max(10, Math.min(window.innerWidth - 340, x + 10)) + "px"; d.style.top = Math.max(10, Math.min(window.innerHeight - 300, y + 10)) + "px"; document.body.appendChild(d); const t = d.querySelector("textarea"); if (t) t.focus(); },
  closePop() { const p = document.getElementById("fbpop"); if (p) p.remove(); },
  add(el, e) {
    const path = this.path(el); if (path === null) return toast("Click inside the page content to comment.", "msg");
    const r = el.getBoundingClientRect(); this._p = { path, rx: (e.clientX - r.left) / r.width, ry: (e.clientY - r.top) / r.height, label: this.label(el) };
    this.pop(`<b>Add feedback</b><div class="m">On: “${esc(this._p.label)}”</div><textarea id="fbtxt" placeholder="What should change here?"></textarea><input id="fbname" placeholder="Your name" value="${esc(localStorage.getItem("fa-fb-name") || "")}"><div style="display:flex;gap:8px;margin-top:10px;justify-content:flex-end"><span class="btn xs gh" data-fb="cancel">Cancel</span><span class="btn xs" data-fb="save">Save comment</span></div>`, e.clientX, e.clientY);
  },
  save() {
    const t = document.getElementById("fbtxt").value.trim(), n = document.getElementById("fbname").value.trim() || "Reviewer"; if (!t) return toast("Write a comment first.", "warn");
    localStorage.setItem("fa-fb-name", n);
    const arr = this.list(); arr.push(Object.assign({ id: "fbi" + Date.now() + Math.random().toString(36).slice(2, 6), app: "instructor", route: location.hash, screen: this.screen(), text: t, name: n, ts: new Date().toISOString(), resolved: false }, this._p));
    this.store(arr); this.closePop(); render(); toast("Comment saved.", "msg");
  },
  view(id, x, y) { const arr = this.list(), f = arr.find(z => z.id === id), n = arr.indexOf(f) + 1;
    this.pop(`<b>#${n} · ${esc(f.name)}</b><div class="m">${new Date(f.ts).toLocaleString()} · on “${esc(f.label)}”</div><p style="margin:8px 0;font-size:13.5px">${esc(f.text)}</p><div style="display:flex;gap:8px;justify-content:flex-end"><span class="btn xs gh" data-fb="del" data-id="${id}">Delete</span><span class="btn xs gh" data-fb="res" data-id="${id}">${f.resolved ? "Reopen" : "Resolve"}</span><span class="btn xs" data-fb="cancel">Close</span></div>`, x, y); },
  panel(refresh) {
    const ex = document.getElementById("fbpanel"); if (ex) { ex.remove(); if (!refresh) return; } else if (refresh) return;
    const arr = this.list(), d = document.createElement("div"); d.className = "fbpanel"; d.id = "fbpanel";
    d.innerHTML = `<div class="h">${ic("msg")}<b>Comments</b><span class="m small">${arr.filter(f => !f.resolved).length} open · ${arr.length} total</span><span class="ib s" style="margin-left:auto" data-fb="close">${ic("x")}</span></div>
<div class="bd">${arr.length ? arr.map((f, i) => `<div class="fbi ${f.resolved ? "res" : ""}"><div class="top3"><span class="n">${i + 1}</span><b style="color:var(--navy)">${esc(f.name)}</b><span>· ${esc(f.screen)}</span><span style="margin-left:auto">${new Date(f.ts).toLocaleDateString()}</span></div><p>${esc(f.text)}</p><div class="m small">On “${esc(f.label)}”</div><div style="display:flex;gap:6px;margin-top:8px"><span class="btn xs gh" data-fb="goto" data-id="${f.id}">Show</span><span class="btn xs gh" data-fb="res" data-id="${f.id}">${f.resolved ? "Reopen" : "Resolve"}</span><span class="btn xs gh" data-fb="del" data-id="${f.id}">Delete</span></div></div>`).join("") : `<div class="empty">No comments yet. Turn on <b>Feedback mode</b> and click anything on a screen.</div>`}</div>
<div class="fbshare"><div class="lbl" style="margin:0 0 4px">${ic("send")}Share comments without hosting</div><p class="m small">Download your comments as a file and send it (Teams / email). The other person clicks <b>Import</b> and picks the file — or drops it on this panel. Comments are merged; nothing is overwritten.</p><div class="fbsh-b"><span class="btn xs" data-fb="export">${ic("dl")}Download comments (${arr.length})</span><span class="btn xs gh" data-fb="import">${ic("up")}Import comments</span></div>${this.lastImport ? `<div class="fbimp">${ic("check")}${this.lastImport}</div>` : ""}</div>
<div class="ft"><span class="btn xs gh" data-fb="csv">${ic("dl")}CSV (Excel)</span>${arr.length ? `<span class="btn xs gh" data-fb="clear">Clear all</span>` : ""}<span style="margin-left:auto" class="m small">Saved in this browser</span></div>`;
    document.body.appendChild(d);
    d.addEventListener("dragover", e => { e.preventDefault(); d.classList.add("drop"); });
    d.addEventListener("dragleave", () => d.classList.remove("drop"));
    d.addEventListener("drop", e => { e.preventDefault(); d.classList.remove("drop"); const files = [...e.dataTransfer.files]; if (files.length) Promise.all(files.map(f => f.text().then(t => ({ name: f.name, t })))).then(rs => this.importTexts(rs)); });
  },
  exportFile() {
    const arr = this.list(), who = (localStorage.getItem("fa-fb-name") || "reviewer").replace(/[^a-z0-9]+/gi, "-").toLowerCase(), stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
    dl(JSON.stringify({ app: "fiber-academy-instructor-prototype", kind: "feedback-export", version: 1, exportedAt: new Date().toISOString(), exportedBy: localStorage.getItem("fa-fb-name") || "Reviewer", count: arr.length, comments: arr }, null, 2), `fiber-instructor-feedback_${who}_${stamp}.json`, "application/json");
    toast(`Downloaded ${arr.length} comment${arr.length === 1 ? "" : "s"}. Share the file — others import it.`, "dl");
  },
  pickFile() { const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json,application/json"; inp.multiple = true; inp.style.display = "none";
    inp.onchange = () => { const files = [...inp.files]; inp.remove(); if (files.length) Promise.all(files.map(f => f.text().then(t => ({ name: f.name, t })))).then(rs => this.importTexts(rs)); };
    document.body.appendChild(inp); inp.click(); },
  importTexts(files) {
    let incoming = [], bad = [];
    files.forEach(({ name, t }) => { try { const j = JSON.parse(t), arr = Array.isArray(j) ? j : j && Array.isArray(j.comments) ? j.comments : null; if (!arr) throw 0; incoming.push(...arr); } catch (e) { bad.push(name); } });
    const valid = incoming.filter(f => f && typeof f.id === "string" && typeof f.text === "string" && typeof f.route === "string");
    const map = new Map(this.list().map(f => [f.id, f])), stamp = x => x.updatedAt || x.ts || ""; let added = 0, updated = 0, same = 0;
    valid.forEach(f => { const cur = map.get(f.id); if (!cur) { map.set(f.id, f); added++; } else if (stamp(f) > stamp(cur)) { map.set(f.id, f); updated++; } else same++; });
    this.store([...map.values()].sort((a, b) => (a.ts || "").localeCompare(b.ts || "")));
    const ok = files.length - bad.length;
    this.lastImport = ok ? `Imported ${ok} file${ok === 1 ? "" : "s"}: ${added} new, ${updated} updated, ${same} already here${incoming.length - valid.length ? `, ${incoming.length - valid.length} skipped` : ""}.` : "";
    render(); this.panel(true); toast(bad.length ? `Couldn't read ${bad.join(", ")} — not a feedback file.` : this.lastImport, bad.length ? "warn" : "check");
  },
  handle(t) {
    const k = t.dataset.fb, id = t.dataset.id, arr = this.list();
    if (k === "cancel") return this.closePop();
    if (k === "save") return this.save();
    if (k === "close") return this.panel();
    if (k === "res") { const f = arr.find(z => z.id === id); if (f) { f.resolved = !f.resolved; f.updatedAt = new Date().toISOString(); this.store(arr); this.closePop(); render(); this.panel(true); } return; }
    if (k === "del") { if (!confirm("Delete this comment?")) return; this.store(arr.filter(f => f.id !== id)); this.closePop(); render(); this.panel(true); return toast("Comment deleted."); }
    if (k === "goto") { const f = arr.find(z => z.id === id); location.hash = f.route; setTimeout(() => { const el = this.find(f.path); if (el) el.scrollIntoView({ block: "center" }); }, 150); return; }
    if (k === "export") return this.exportFile();
    if (k === "import") return this.pickFile();
    if (k === "clear") { if (!confirm("Clear all comments from this browser? Download them first if you still need them.")) return; this.store([]); this.lastImport = ""; render(); this.panel(true); return; }
    if (k === "csv") return dl(toCSV([["#", "Screen", "Element", "Comment", "Name", "Date", "Status"], ...arr.map((f, i) => [i + 1, f.screen, f.label, f.text, f.name, f.ts, f.resolved ? "Resolved" : "Open"])]), "fiber-instructor-feedback.csv", "text/csv");
  }
};

/* ================= v10: cohort assignment · moves · graduation & exits · resources ================= */
const LOC = c => LOCATION(c.site);
/* ---- temporary coverage (lead instructor stays assigned) ---- */
const covering = c => { const x = S.cover[c.id]; return x && x.to >= iso(TODAY) ? x : null; };
const coveredBy = c => { const x = S.coverMine[c.id]; return x && x.to >= iso(TODAY) ? x : null; };
const workDays = n => { const out = []; let d = new Date(TODAY); while (out.length < n) { if (d.getDay() % 6 && !HOLIDAYS[iso(d)]) out.push(new Date(d)); d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); } return out; };
const dOpts = (sel) => workDays(15).map(d => `<option value="${iso(d)}" ${iso(d) === sel ? "selected" : ""}>${fd(d)}${same(d, TODAY) ? " (today)" : ""}</option>`).join("");
const fdi = s => fd(new Date(s + "T00:00"));
const range = x => x.from === x.to ? fdi(x.from) : `${fdi(x.from)} – ${fdi(x.to)}`;
function myModal() {
  const act = COH.filter(isActive), cov = act.filter(covering), cm = act.filter(coveredBy), other = act.filter(c => c.mine === false && !covering(c));
  const row = (c, right, sub) => `<div class="row"><span class="ico">${ic("layers")}</span><div class="rm"><b>${c.id} <span class="m small" style="font-weight:600">· ${LOC(c)}</span></b><span>${sub}</span></div>${right}</div>`;
  const groups = [...new Set(other.map(LOC))].map(l => `<div class="lbl" style="margin-top:8px">${l}</div><div class="rows">${other.filter(c => LOC(c) === l).map(c => row(c, btn("Cover", "coverform", `data-c="${c.id}"`, "xs"), `${WD(c.cw, c.cd)} · lead ${c.lead} · ${inC(c).length} trainees`)).join("")}</div>`).join("");
  modal(mh("users", "Cover a cohort", "Help out for a few days. The lead instructor stays assigned.") + `<div class="mb">
${cov.length ? `<div class="lbl">You're covering</div><div class="rows">${cov.map(c => row(c, btn("End cover", "coverend", `data-c="${c.id}"`, "xs gh"), `For ${c.lead} · ${range(covering(c))}`)).join("")}</div>` : ""}
${cm.length ? `<div class="lbl" style="margin-top:6px">Covering for you</div><div class="rows">${cm.map(c => row(c, btn("Cancel", "arrcancel", `data-c="${c.id}"`, "xs gh"), `${coveredBy(c).by} · ${range(coveredBy(c))}`)).join("")}</div>` : ""}
<div class="lbl" style="margin-top:6px">Cohorts you can cover</div>${groups || '<div class="empty">No other cohorts running.</div>'}</div>
<div class="mf"><span class="btn gh" data-act="arrange" style="margin-right:auto">${ic("cal")}Arrange cover for my cohort</span><span class="btn" data-act="close">Done</span></div>`, true);
}
function coverForm(cid) {
  const c = cohOf(cid), t = iso(TODAY), d5 = iso(workDays(5)[4]);
  modal(mh("users", `Cover ${c.id}`, `${c.site} · ${WD(c.cw, c.cd)} · lead instructor ${c.lead}`) + `<div class="mb">
<div class="g" style="grid-template-columns:1fr 1fr;gap:10px"><div class="fld"><label>From</label><select id="cvf">${dOpts(t)}</select></div><div class="fld"><label>Until</label><select id="cvt">${dOpts(d5)}</select></div></div>
<div class="fld"><label>Reason</label><select id="cvr">${COVER_REASONS.map((r, j) => `<option value="${j}">${r}</option>`).join("")}</select></div>
<div class="fld"><label>Note for ${first(c.lead)} (optional)</label><textarea class="ta" id="cvn" placeholder="e.g. I'll run the install labs while you're out."></textarea></div>
<div class="covsum">${ic("check")}<span><b>${c.lead} stays the lead instructor.</b> You'll see ${c.id} in your cohort list for these days, then it drops off on its own.</span></div></div>
<div class="mf"><span class="btn gh" data-act="mycoh">Back</span><span class="btn" data-act="coverok" data-c="${cid}">${ic("users")}Start covering</span></div>`);
}
function arrangeForm() {
  const mineL = COH.filter(c => isActive(c) && c.mine !== false), t = iso(TODAY), d2 = iso(workDays(2)[1]);
  modal(mh("users", "Arrange cover for my cohort", "Another instructor helps out; you stay the lead instructor") + `<div class="mb">
<div class="fld"><label>Cohort</label><select id="arc">${mineL.map(c => `<option value="${c.id}">${c.id} · ${c.site} · ${WD(c.cw, c.cd)}</option>`).join("")}</select></div>
<div class="fld"><label>Covering instructor</label><select id="ari">${INSTRUCTORS.map(n => `<option>${n}</option>`).join("")}</select></div>
<div class="g" style="grid-template-columns:1fr 1fr;gap:10px"><div class="fld"><label>From</label><select id="arf">${dOpts(t)}</select></div><div class="fld"><label>Until</label><select id="art">${dOpts(d2)}</select></div></div>
<div class="fld"><label>Handover note</label><textarea class="ta" id="arn" placeholder="e.g. Safety check is Thu. Kevin and Tanya are behind on Week 2 lessons."></textarea></div>
<div class="covsum">${ic("check")}<span><b>You stay the lead instructor.</b> Both of you see the cohort while the cover runs.</span></div></div>
<div class="mf"><span class="btn gh" data-act="mycoh">Back</span><span class="btn" data-act="arrok">${ic("send")}Arrange cover</span></div>`);
}
function coverNotices() {
  const out = [];
  COH.filter(isActive).forEach(c => { const x = covering(c), y = coveredBy(c);
    if (x && scopeC().includes(c)) out.push(`<div class="notice t">${ic("users")}<span>You're covering <b>${c.id}</b> for ${c.lead} · ${range(x)}.</span><div class="r">${btn("End cover", "coverend", `data-c="${c.id}"`, "xs gh")}</div></div>`);
    if (y && scopeC().includes(c)) out.push(`<div class="notice t">${ic("users")}<span><b>${y.by}</b> is covering ${c.id} · ${range(y)}. You stay the lead instructor.</span></div>`); });
  return out.join("");
}
/* ---- moves to another cohort (replaces "Extend") ---- */
const moveOf = t => S.move[t.id] || null;
const moveTargets = t => { const c = cohOf(t.cohort); return COH.filter(x => isActive(x) && x.id !== c.id && x.cw <= (c.fin ? 9 : c.cw)).sort((a, b) => b.cw - a.cw); };
function moveModal(t) {
  const c = cohOf(t.cohort), tg = moveTargets(t), s = stat(t);
  if (!tg.length) return toast("No later cohort is available to join right now", "warn");
  modal(mh("refresh", `Move ${t.name} to another cohort`, `${t.cohort} · ${c.fin ? "program ended" : WD(c.cw, c.cd)} · ${s.prog}% complete`) + `<div class="mb">
<div class="fld"><label>Move to</label><select id="mvto">${tg.map(x => `<option value="${x.id}">${x.id} · ${x.site} · currently Week ${x.cw}</option>`).join("")}</select></div>
<div class="fld"><label>Reason</label><select id="mvr">${MOVE_REASONS.map((r, j) => `<option value="${j}">${r}</option>`).join("")}</select></div>
<div class="fld"><label>Note</label><textarea class="ta" id="mvn" placeholder="e.g. Missed Week 6 for surgery; rejoins at Week 6."></textarea></div>
<div class="rows"><div class="row">${chk(true)}<div class="rm"><b>Progress so far is carried over</b><span>Lessons, attendance, checkpoints and ride evaluations stay on record.</span></div></div>
<div class="row">${chk(true)}<div class="rm"><b>Trainee, manager, mentor and instructors are notified</b><span>${first(t.name)} rejoins the new cohort at its current week.</span></div></div></div></div>
<div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="moveok" data-id="${t.id}">${ic("refresh")}Move to cohort</span></div>`);
}
function vGradHub() {
  const T = S.gtab || "grad", list = myC().filter(x => cst(x) !== "archived"), moved = myC().flatMap(c => c.trainees).filter(moveOf), exits = myC().flatMap(c => c.trainees).filter(exitOf);
  const tabs = [["grad", "Graduation"], ["moves", `Moved cohort · ${moved.length}`], ["exits", `Exits · ${exits.length}`]].map(([k, l]) => `<span class="${T === k ? "on" : ""}" data-act="gtab" data-v="${k}">${l}</span>`).join("");
  const head = `<div class="hd"><div><div class="h1">Graduation &amp; exits</div><div class="sub">Graduate trainees, move them to another cohort, or record an exit.</div></div></div><div><div class="seg">${tabs}</div></div>`;
  if (T === "exits") return head + vExits();
  if (T === "moves") {
    const rows = moved.map(t => { const m = moveOf(t); return `<div class="tr8" data-act="go" data-to="#/trainee/${t.id}"><div class="nm">${av(t.name, 28)}<div style="min-width:0"><span style="display:block">${t.name}</span><small class="m">${t.emp}</small></div></div><div><b>${t.cohort} → ${m.to}</b><small class="m" style="display:block">rejoins at Week ${m.week}</small></div><div>${MOVE_REASONS[m.reason]}<small class="m" style="display:block">${m.note ? esc(m.note) : "—"}</small></div><div>${pill("t", m.prog + "% carried")}</div><div>${btn("Undo", "moveundo", `data-id="${t.id}"`, "xs gh")}<small class="m" style="display:block">${m.when}</small></div></div>`; }).join("");
    return `${head}<div class="c">${ct("refresh", "Trainees moved to another cohort")}${rows ? `<div class="tlist"><div class="tr8 h"><span>Trainee</span><span>Move</span><span>Reason</span><span>Progress</span><span></span></div>${rows}</div>` : '<div class="empty">No one has been moved yet. Use “Move to cohort” on the Graduation tab or a trainee\'s page.</div>'}</div>`;
  }
  if (!list.length) return head + '<div class="c"><div class="empty">No cohorts to graduate.</div></div>';
  const c = list.includes(cohOf(S.gcoh)) ? cohOf(S.gcoh) : list.includes(cohOf(S.coh)) ? cohOf(S.coh) : (list.find(x => x.ci === 44) || list[0]);
  const seg = `<div class="seg">${list.map(x => `<span class="${c === x ? "on" : ""}" data-act="gcoh" data-v="${x.id}">${x.id} · ${x.fin ? "done" : "W" + x.cw}${x.ci === 44 && !x.fin ? " · today" : ""}</span>`).join("")}</div>`;
  return `${head}<div>${seg}</div>${vGrad(c)}`;
}
/* ---- Resources: organised by course ---- */
const RT_ICON = { guide: "file", slides: "layers", checklist: "clip", handout: "file", video: "play", kit: "lab", exam: "shield", form: "clip" };
const CRS = id => COURSES.find(c => c.id === id);
const wkLabel = c => !c.weeks.length ? "All weeks" : "Week " + c.weeks.join(", ");
function vResources() {
  const q = (S.rq || "").toLowerCase(), ty = S.rtype || "all";
  const todayC = [...new Set(scopeC().filter(c => !c.fin).map(c => courseOf(c.ci)))];
  const sel = CRS(S.rcourse) || CRS(todayC[0]) || COURSES[0];
  const match = r => (ty === "all" || r.type === ty) && (!q || (r.title + " " + r.note).toLowerCase().includes(q));
  const mat = r => `<div class="mat"><span class="ico">${ic(RT_ICON[r.type])}</span><div class="rm"><b>${r.title}</b><span>${RES_TYPES[r.type]} · ${r.note} · updated ${r.updated}</span></div>${btn(ic("ext") + "Open", "mopen", `data-n="${esc(r.title)}"`, "xs gh")}${btn(ic("dl"), "rdl", `data-n="${esc(r.title)}"`, "xs gh")}</div>`;
  const list = COURSES.map(c => { const n = RESOURCE_LIB.filter(r => r.course === c.id && match(r)).length;
    return `<div class="crs ${c === sel && !q ? "on" : ""} ${!n ? "dim" : ""}" data-act="rcourse" data-v="${c.id}"><div class="rm"><b>${c.name}</b><span>${wkLabel(c)}</span></div>${todayC.includes(c.id) ? pill("t", "Today") : ""}<span class="crn">${n}</span></div>`; }).join("");
  let body;
  if (q) { const hits = RESOURCE_LIB.filter(match);
    body = `<div class="c">${ct("search", `${hits.length} result${hits.length === 1 ? "" : "s"} for “${esc(S.rq)}”`)}${COURSES.filter(c => hits.some(r => r.course === c.id)).map(c => `<div class="lbl" style="margin-top:8px">${c.name}</div>${hits.filter(r => r.course === c.id).map(mat).join("")}`).join("") || '<div class="empty">Nothing matches.</div>'}</div>`; }
  else { const rs = RESOURCE_LIB.filter(r => r.course === sel.id && match(r));
    body = `<div class="c">${ct("file", sel.name, `<span class="m small">${wkLabel(sel)} · ${rs.length} material${rs.length === 1 ? "" : "s"}</span>`)}${rs.map(mat).join("") || '<div class="empty">No materials of this type.</div>'}${rs.length ? `<div style="margin-top:12px">${btn(ic("dl") + "Download all", "rdl", `data-n="${esc(sel.name)} materials"`, "xs gh")}</div>` : ""}</div>`; }
  return `<div class="hd"><div><div class="h1">Resources</div><div class="sub">Programme materials by course. Available whether or not you have a cohort.</div></div>
<div class="r"><select class="rsel" id="rtype"><option value="all">All types</option>${Object.entries(RES_TYPES).map(([k, l]) => `<option value="${k}" ${ty === k ? "selected" : ""}>${l}</option>`).join("")}</select><div class="cinput">${ic("search")}<input id="rq" placeholder="Search all courses" value="${esc(S.rq || "")}"></div></div></div>
<div class="g reslay"><div class="c crsl">${ct("layers", "Courses")}${list}</div>${body}</div>`;
}
function vNoCohort(r) {
  return `<div class="hd"><div><div class="h1">No active cohort</div><div class="sub">You aren't assigned to a cohort right now.</div></div></div>
<div class="c" style="text-align:center;padding:36px">${ic("layers", 32)}<div class="h2" style="margin-top:10px">Nothing to show on ${r === "today" ? "Today" : "this page"} yet</div><p class="sub">Cover a cohort at any location, or use the programme materials.</p>
<div style="display:flex;gap:8px;justify-content:center;margin-top:14px">${btn(ic("users") + "Cover a cohort", "mycoh")}${btn(ic("file") + "Open resources", "go", 'data-to="#/resources"', "gh")}</div></div>`;
}

/* ================= render ================= */
const tabs2 = (k, opts) => `<div><div class="seg">${opts.map(([v, l]) => `<span class="${S[k] === v ? "on" : ""}" data-act="${k}" data-v="${v}">${l}</span>`).join("")}</div></div>`;
const NEEDS_COH = ["today", "trainees", "attendance", "checkpoints", "rides", "coaching", "weekly", "insights", "uploads"];
const VIEWS = { flow: vFlow, today: vToday, trainees: vTrainees, trainee: a => vTrainee(a), attendance: vAttendance, uploads: vUploads,
  exits: () => { S.gtab = "exits"; return vGradHub(); }, graduation: vGradHub, resources: vResources,
  checkpoints: () => vEvalHub("prog"), rides: vRideHub, weekly: vWeekly, coaching: vCoaching,
  insights: () => tabs2("itab", [["ins", "Insights"], ["rep", "Reports"]]) + (S.itab === "rep" ? vReports() : vInsights()),
  reports: () => { S.itab = "rep"; return VIEWS.insights(); },
  cohorts: vCohorts, cohort: (a, b) => vCohort(a, b),
  schedule: () => tabs2("stab", [["cal", "Calendar"], ["plan", "9-week plan"]]) + (S.stab === "plan" ? vPlan() : vSchedule()),
  plan: () => { S.stab = "plan"; return VIEWS.schedule(); } };
let lastKey = "";
function render() {
  fixCoh(); const { r, a, b } = parse(), v = !activeC().length && NEEDS_COH.includes(r) ? () => vNoCohort(r) : (VIEWS[r] || vFlow), key = location.hash, old = document.getElementById("sc"), keep = key === lastKey && old ? old.scrollTop : 0;
  const idx = FLOW.findIndex(f => f[0] === location.hash), nx = r === "flow" ? FLOW[0] : idx >= 0 ? FLOW[idx + 1] : null;
  document.getElementById("root").innerHTML = shell(r, v(a, b)) + `<div class="pbar"><span class="tag">INSTRUCTOR PROTOTYPE</span><span>Today: <b>${fd(TODAY)}</b></span>${idx >= 0 ? `<span>· Step <b>${idx + 1} of ${FLOW.length}</b></span>` : ""}<span style="margin-left:auto"></span><span class="pb-btn fb ${FB.on ? "on" : ""}" data-act="fbmode">${ic("msg")}${FB.on ? "Feedback mode ON" : "Feedback mode"}</span><span class="pb-btn" data-act="fbpanel">${ic("clip")}Comments${FB.list().filter(f => !f.resolved).length ? " · " + FB.list().filter(f => !f.resolved).length : ""}</span><span class="pb-btn" data-act="go" data-to="#/flow">${ic("map")}Flow map</span>${idx > 0 ? `<span class="pb-btn" data-act="go" data-to="${FLOW[idx - 1][0]}">${ic("chevl")}Back</span>` : ""}${nx ? `<span class="pb-btn nx" data-act="go" data-to="${nx[0]}">Next: ${nx[1]}${ic("chev")}</span>` : ""}<span class="pb-btn" data-act="reset">${ic("refresh")}Reset</span></div>`;
  const sc = document.getElementById("sc"); if (sc) sc.scrollTop = keep; lastKey = key;
  if (q) { const i = document.getElementById("gq"); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
  save(); FB.pins();
}
/* ---------- modals / toasts ---------- */
function modal(h, wide) { closeModal(); const d = document.createElement("div"); d.className = "ovl"; d.id = "ovl"; d.innerHTML = `<div class="modal ${wide ? "wide" : ""}">${h}</div>`; d.onclick = e => { if (e.target === d) closeModal(); }; document.body.appendChild(d); }
function closeModal() { const o = document.getElementById("ovl"); if (o) o.remove(); }
const mh = (i, t, s) => `<div class="mh"><span class="ico">${ic(i, 20)}</span><div><h3>${t}</h3><p>${s}</p></div><span class="ib s x" data-act="close">${ic("x")}</span></div>`;
function toast(m, i = "check") { let t = document.getElementById("toasts"); if (!t) { t = document.createElement("div"); t.id = "toasts"; t.className = "toasts"; document.body.appendChild(t); } const e = document.createElement("div"); e.className = "toast"; e.innerHTML = ic(i) + `<span>${m}</span>`; t.appendChild(e); setTimeout(() => e.remove(), 3200); }
const dl = (txt, name, type) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); };
const toCSV = rows => rows.map(r => r.map(v => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`).join(",")).join("\r\n");
const nowStr = () => `${fs(TODAY)} · just now`;
function sendMsg(tid, text, aid) { S.sent.push({ tid, text, when: nowStr(), aid }); }
function msgModal(ids) {
  const many = ids.length > 1, t0 = tr(ids[0]);
  modal(mh("send", many ? `Message ${ids.length} trainees` : `Message ${t0.name}`, many ? "Each person gets their own copy · {first} is replaced with their name" : t0.cohort) + `<div class="mb"><div class="tpls">${FEED.map((x, i) => `<span data-act="mtpl" data-i="${i}">${x[0]}</span>`).join("")}</div><textarea class="ta" id="mtxt" style="min-height:110px">${esc(FEED[1][1])}</textarea></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="msend" data-ids="${ids.join(",")}">${ic("send")}Send${many ? " to " + ids.length : ""}</span></div>`);
}
function rideBody(e) { const r = S._r, a = avg(r).toFixed(1);
  return `<div class="mini"><div><span>Average</span><b style="color:${a < 3 ? "#b53232" : "inherit"}">${a} / 5</b></div><div><span>Result</span><b>${a >= 3 ? "Pass" : "Below 3"}</b></div><div><span>Week</span><b>${e.cp.short.replace("Ride ", "")}</b></div><div><span>Mentor</span><b style="font-size:13px">${e.c.mentor}</b></div></div>
${RIDE_CRITERIA.map((c, i) => `<div class="crit"><b style="font-size:13px;color:var(--navy)">${c}</b><span class="stars">${[1, 2, 3, 4, 5].map(v => `<span class="${r[i] === v ? "on" : ""} ${(crit(e.t, e.cp.k) || [])[i] === v ? "mt" : ""}" data-act="rate" data-id="${e.id}" data-c="${i}" data-v="${v}">${v}</span>`).join("")}</span></div>`).join("")}
<div class="fld"><label>Note to trainee (optional)</label><textarea id="rnote" class="ta" placeholder="e.g. Practise ONT activation before your next ride"></textarea></div>`; }
const upRender = () => { const m = document.querySelector("#ovl .modal"); if (m) m.innerHTML = upModal(); };
const setOv = (tid, k, v) => { S.ov[tid] = Object.assign({}, S.ov[tid], { [k]: v }); };
function sessModal(cid, i, refresh) {
  const c = cohOf(cid), ts = inC(c), n = k => ts.filter(t => attAt(t, i) === k).length;
  const html = mh("lab", dTitle(i), `${c.id} · ${fd(c.plan[i])} · ${WDi(i)} · ${dTitle(i)}`) + `<div class="mb"><div class="chips">${pill("g", n("P") + " present")}${pill("a", n("L") + " late")}${pill("r", n("A") + " absent")}${n("E") ? pill("x", n("E") + " excused") : ""}</div><p class="m small">Tap P, L, A or E to correct a mark. Changes update rates and alerts straight away.</p><div class="att">${ts.map(t => { const a = attAt(t, i); return `<div class="ap ${a}">${av(t.name, 26)}<b>${t.name}</b><span class="tg">${["P", "L", "A", "E"].map(k => `<span class="${a === k ? "on " + k : ""}" data-act="satt" data-id="${t.id}" data-i="${i}" data-v="${k}" title="${ATTL[k]}">${k}</span>`).join("")}</span></div>`; }).join("")}</div></div><div class="mf"><span class="btn" data-act="close">Done</span></div>`;
  if (refresh) { const m = document.querySelector("#ovl .modal"); if (m) { const sc = m.querySelector(".mb").scrollTop; m.innerHTML = html; m.querySelector(".mb").scrollTop = sc; return; } }
  modal(html, true);
}
function certModal(t) { const c = cohOf(t.cohort);
  modal(mh("cap", "Certificate of completion", `${t.name} · ${c.id}`) + `<div class="mb"><div class="cert"><div class="eyebrow">Fiber Academy · AT&amp;T Future Fiber</div><div class="h1" style="margin:10px 0 4px">${t.name}</div><p>has completed the <b>Reimagined New Hire Training</b> program and is certified as a Fiber Technician.</p><div class="cert-f"><div><b>${c.gradDate}, 2026</b><span>Graduated</span></div><div><b>${c.id}</b><span>Cohort</span></div><div><b>${ME.name}</b><span>Instructor</span></div></div></div></div><div class="mf"><span class="btn gh" data-act="close">Close</span><span class="btn" data-act="pdf">${ic("dl")}Download</span></div>`, true); }
/* ---------- actions ---------- */
const A = {
  go: d => { closeModal(); openDD = null; q = ""; S.drawer = null; if (d.gc) { S.gcoh = d.gc; S.gtab = "grad"; } nav(d.to); },
  close: () => closeModal(),
  reset: () => { if (confirm("Reset demo data?")) { S = fresh(); save(); nav("#/flow"); render(); } },
  dd: d => { openDD = openDD === d.v ? null : d.v; S.notifs = 0; render(); },
  open: d => { openDD = null; q = ""; S.drawer = null; closeModal(); nav("#/trainee/" + d.id); },
  closedr: () => { S.drawer = null; render(); },
  filt: d => { S.tf = d.v; S.page = 1; if (parse().r !== "trainees") nav("#/trainees"); else render(); },
  tday: d => { S.tday = S.tday === d.v ? "all" : d.v; S.page = 1; render(); },
  tdaygo: d => { S.tday = d.v; S.tf = "all"; S.page = 1; nav("#/trainees"); },
  range: d => { S.range = d.v; render(); },
  sort: d => { S.sort = d.v; render(); },
  pg: d => { S.page = +d.v; render(); },
  selone: d => { S.sel[d.id] = !S.sel[d.id]; render(); },
  selpage: () => { const ids = [...document.querySelectorAll(".tr2:not(.h) [data-act=selone]")].map(e => e.dataset.id), on = !ids.every(i => S.sel[i]); ids.forEach(i => S.sel[i] = on); render(); },
  selclear: () => { S.sel = {}; render(); },
  bulkmsg: () => msgModal(Object.keys(S.sel).filter(k => S.sel[k])),
  bulkpresent: () => { const ids = Object.keys(S.sel).filter(k => S.sel[k] && today(tr(k))); ids.forEach(i => S.att[i] = "P"); S.sel = {}; render(); toast(`${ids.length} marked present today`); },
  msg1: d => msgModal([d.id]),
  mtpl: d => { document.getElementById("mtxt").value = FEED[d.i][1]; },
  msend: d => { const raw = document.getElementById("mtxt").value.trim(); if (!raw) return toast("Write a message first", "warn"); const ids = d.ids.split(","); ids.forEach(id => { const t = tr(id); sendMsg(id, raw.replace("{first}", first(t.name)).replace("{n}", stat(t).open || 1).replace("{day}", "an earlier day")); }); closeModal(); S.sel = {}; render(); toast(`Sent to ${ids.length} trainee${ids.length > 1 ? "s" : ""}`, "send"); },
  nudge1: d => { const a = alerts().find(x => x.t.id === d.id && x.id.endsWith("beh")), t = tr(d.id); sendMsg(d.id, a ? fill(FEED[0][1], a) : `Hi ${first(t.name)}, please catch up on your open items today.`, a && a.id); render(); toast(`Nudge sent to ${first(t.name)}`, "send"); },
  nudgeall: () => { const l = openAlerts().filter(a => a.id.endsWith("beh")); l.forEach(a => sendMsg(a.t.id, fill(FEED[0][1], a), a.id)); render(); toast(`Catch-up nudge sent to ${l.length} trainee${l.length === 1 ? "" : "s"}`, "send"); },
  book1: d => { const t = tr(d.id); modal(mh("cal", `Book a 1:1 with ${t.name}`, "Sends a Teams invite in one of your free slots") + `<div class="mb"><div class="fld"><label>Pick a slot</label><select id="slot"><option>Today · 4:30 PM CT · 15 min</option><option>Tomorrow · 7:45 AM CT · 15 min</option><option>Tomorrow · 12:30 PM CT · 15 min</option></select></div><div class="fld"><label>Topic</label><input value="Catch-up plan"></div></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="bookok" data-id="${t.id}">${ic("cal")}Send invite</span></div>`); },
  bookok: d => { const t = tr(d.id), sl = document.getElementById("slot").value; sendMsg(d.id, `1:1 booked · ${sl}`); closeModal(); render(); toast(`Invite sent to ${first(t.name)} · ${sl}`, "cal"); },
  dayinfo: d => { const t = tr(d.id), c = cohOf(t.cohort), i = +d.i, x = t.days[i], a = i < c.ci ? attAt(t, i) : null, lab = dLab(i);
    modal(mh("cal", `${t.name} · ${WDi(i)}`, `${fd(c.plan[i])} · ${dTitle(i)}`) + `<div class="mb"><div class="mini" style="grid-template-columns:repeat(3,1fr)"><div><span>Status</span><b>${i === c.ci && !c.fin ? (today(t) ? today(t).l : "Today") : x ? HC[x.st][1] : "Upcoming"}</b></div><div><span>Attendance</span><b>${a ? { P: "Present", L: "Late", A: "Absent", E: "Excused" }[a] : i === c.ci ? (attTaken(t) || S.att[t.id] ? ATTL[attOf(t)] : "Not taken") : "—"}</b></div><div><span>Self-paced items</span><b>${dItems(i) || "—"}${x && x.open ? ` · ${x.open} open` : ""}</b></div></div>${lab ? `<p class="m small">Session: <b>${lab}</b></p>` : ""}<p class="m small">${WEEK_INFO[Math.floor(i / 5) + 1][1]}</p></div><div class="mf"><span class="btn" data-act="close">Close</span></div>`); },
  att: d => { S.att[d.id] = d.v; render(); },
  attrest: d => { inC(cohOf(d.c)).filter(t => attOf(t) === "?").forEach(t => S.att[t.id] = "P"); render(); },
  attlock: d => { const c = cohOf(d.c), miss = inC(c).filter(t => attOf(t) === "?"); if (miss.length) return toast(`${miss.length} trainee${miss.length > 1 ? "s are" : " is"} not marked yet — mark them or use "Mark all present"`, "warn"); inC(c).forEach(t => S.att[t.id] = attOf(t)); const ab = inC(c).filter(t => attOf(t) === "A").length; S.attLocked[d.c] = true; render(); toast(`Attendance confirmed for ${d.c}${ab ? ` · ${ab} absent — coaching alert created` : ""}`); },
  attunlock: d => { S.attLocked[d.c] = false; render(); },
  tweek: d => { S.tw[d.id] = +d.w; render(); },
  texp: d => { S.texp[d.k] = d.v === "1"; render(); },
  atab: d => { S.atab = d.v; if (parse().r !== "attendance") nav("#/attendance"); else render(); },
  pickc: d => { S[d.k] = d.v; S.ksel = null; render(); },
  sess: d => sessModal(d.c, +d.i),
  satt: d => { const t = tr(d.id), a = Object.assign({}, ov(t).att); a[+d.i] = d.v; setOv(t.id, "att", a); sessModal(t.cohort, +d.i, true); render(); },
  ride: d => { const t = tr(d.id), c = cohOf(t.cohort), i = +d.i, l = rideLog(t, i); modal(mh("ride", `${t.name} · ride-along`, `${fd(c.plan[i])} · ${WDi(i)} · mentor ${c.mentor}`) + `<div class="mb"><div class="mini" style="grid-template-columns:repeat(3,1fr)">${sbox("Attendance", ATTL[l.a], "marked by mentor", l.a === "A" ? "neg" : "")}${sbox("Hours", l.hrs, "with the mentor")}${sbox("Jobs", l.jobs, "installs / repairs")}</div><div class="bub them"><b>Mentor note · ${c.mentor}</b>${esc(l.note)}</div><div class="note">${ic("lock", 12)} Ride attendance and the ride log are recorded by the mentor. ${btn(ic("msg") + "Give feedback to " + first(t.name), "rfeed", `data-id="${t.id}"`, "xs gh")}</div></div><div class="mf"><span class="btn" data-act="close">Done</span></div>`); },
  ratt: d => { const t = tr(d.id), a = Object.assign({}, ov(t).att); a[+d.i] = d.v; setOv(t.id, "att", a); render(); A.ride(d); toast(`Ride attendance set to ${ATTL[d.v]}`); },
  l1rem: d => { const ids = d.ids.split(","); ids.forEach(id => sendMsg(id, `Hi ${first(tr(id).name)}, please complete your L1 feedback for Week ${d.k.slice(1)} — it takes about a minute.`)); render(); toast(`Reminder sent to ${ids.length} trainee${ids.length > 1 ? "s" : ""}`, "send"); },
    mycoh: () => myModal(),
    coverform: d => coverForm(d.c),
    coverok: d => { const f = document.getElementById("cvf").value, t = document.getElementById("cvt").value; if (t < f) return toast("“Until” must be on or after “From”", "warn"); const c = cohOf(d.c);
      S.cover[d.c] = { from: f, to: t, reason: +document.getElementById("cvr").value, note: document.getElementById("cvn").value.trim() }; if (S.coh === "NONE") S.coh = d.c; closeModal(); fixCoh(); render(); toast(`Covering ${d.c} for ${c.lead} · ${range(S.cover[d.c])}`, "users"); },
    coverend: d => { if (!confirm(`End your cover of ${d.c}? ${cohOf(d.c).lead} stays the lead instructor.`)) return; delete S.cover[d.c]; closeModal(); fixCoh(); render(); toast(`Cover of ${d.c} ended`); },
    arrange: () => arrangeForm(),
    arrok: () => { const cid = document.getElementById("arc").value, f = document.getElementById("arf").value, t = document.getElementById("art").value; if (t < f) return toast("“Until” must be on or after “From”", "warn");
      S.coverMine[cid] = { by: document.getElementById("ari").value, from: f, to: t, note: document.getElementById("arn").value.trim() }; closeModal(); render(); toast(`${S.coverMine[cid].by} will cover ${cid} · ${range(S.coverMine[cid])}`, "send"); },
    arrcancel: d => { delete S.coverMine[d.c]; closeModal(); render(); myModal(); toast(`Cover for ${d.c} cancelled`); },
  gtab: d => { S.gtab = d.v; render(); },
  gcoh: d => { S.gcoh = d.v; render(); },
  move1: d => moveModal(tr(d.id)),
  moveok: d => { const t = tr(d.id), to = cohOf(document.getElementById("mvto").value); S.move[t.id] = { to: to.id, week: to.cw, reason: +document.getElementById("mvr").value, note: document.getElementById("mvn").value.trim(), when: fs(TODAY), prog: stat(t).prog }; closeModal(); render(); toast(`${first(t.name)} moved to ${to.id} · rejoins at Week ${to.cw} · progress carried over`, "refresh"); },
  moveundo: d => { const t = tr(d.id); delete S.move[t.id]; render(); toast(`${first(t.name)} is back in ${t.cohort}`); },
  stab: d => { S.stab = d.v; render(); },
  itab: d => { S.itab = d.v; render(); },
  rcourse: d => { S.rcourse = d.v; S.rq = ""; render(); },
  rweek: d => { S.rweek = +d.v; render(); },
  rdl: d => toast(`Downloading “${d.n}” (demo)`, "dl"),
  rtab: d => { S.rtab = d.v; render(); },
  mseenall: d => { mentorLog(cohOf(d.c)).forEach(x => S.mseen[x.id] = true); render(); toast("Mentor updates marked as seen"); },
  rview: d => rideView(d.id, d.k),
  rfeed: d => { if (d.x) { S.mseen[d.x] = true; } const t = tr(d.id), c = cohOf(t.cohort), e = [...RIDES].reverse().find(x => c.ci > x.i) || RIDES[0]; closeModal(); if (c.ci > e.i) return rideView(d.id, e.k);
    modal(mh("msg", `Feedback to ${t.name}`, `About their ride-alongs with ${c.mentor}`) + `<div class="mb"><textarea class="ta" id="rfbt" placeholder="Your feedback"></textarea></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="rfbsend" data-id="${t.id}" data-k="ride">${ic("send")}Send feedback</span></div>`); },
  rfbsend: d => { const v = (document.getElementById("rfbt") || {}).value; if (!v || !v.trim()) return toast("Write your feedback first", "warn"); const t = tr(d.id); S.rfb[d.id + "-" + d.k] = { text: v.trim(), when: fs(TODAY) }; sendMsg(d.id, "Ride-along feedback: " + v.trim()); closeModal(); render(); toast(`Feedback sent to ${first(t.name)}`, "send"); },
  evmgr: () => { const mn = document.getElementById("evmn"); if (mn) S._f.mnote = mn.value; S._f.mgr = !S._f.mgr; evRefresh(); },
  mgrnow: d => { const t = tr(d.id); S.mgr[d.id + "-" + d.k] = { to: t.mgr.name, note: "", when: fs(TODAY) }; closeModal(); render(); toast(`Result sent to ${t.mgr.name}`, "send"); },
  mgrbulk: d => { const ids = d.ids.split(","), by = {}; ids.forEach(id => { const t = tr(id); S.mgr[id + "-" + d.k] = { to: t.mgr.name, note: "", when: fs(TODAY) }; by[t.mgr.name] = (by[t.mgr.name] || 0) + 1; }); render(); toast(`Sent · ${Object.entries(by).map(([n, c]) => `${n} (${c})`).join(", ")}`, "send"); },
  wsel: d => { S.wsel[d.c] = +d.w; render(); },
  wkrev: d => { const n = (document.getElementById("wnote") || {}).value || ""; S.wk[d.k] = Object.assign({}, S.wk[d.k], { reviewed: true, note: n }); render(); toast("Card marked as reviewed"); },
  wkshare: d => { const c = cohOf(d.c), w = +d.w, key = c.id + "-" + w, n = (document.getElementById("wnote") || {}).value || "", by = {}; inC(c).forEach(t => { by[t.mgr.name] = (by[t.mgr.name] || 0) + 1; });
    S.wk[key] = Object.assign({}, S.wk[key], { note: n });
    modal(mh("send", `Share Week ${w} card · ${c.id}`, "Each manager receives the card for their own trainees") + `<div class="mb"><div class="rows">${MANAGERS.filter(m => by[m.name]).map(m => `<div class="row">${av(m.name, 30)}<div class="rm"><b>${m.name}</b><span>${m.email} · ${by[m.name]} trainee${by[m.name] > 1 ? "s" : ""}</span></div>${chk(true)}</div>`).join("")}</div>${n.trim() ? `<div class="bub"><b>Your notes</b>${esc(n)}</div>` : `<p class="m small">No notes added — the card will go without them.</p>`}</div><div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="wkshareok" data-k="${key}">${ic("send")}Share with ${Object.keys(by).length} managers</span></div>`); },
  wkshareok: d => { S.wk[d.k] = Object.assign({}, S.wk[d.k], { reviewed: true, shared: fs(TODAY) }); closeModal(); render(); toast("Weekly card shared with managers", "send"); },
  wkdl: d => { const c = cohOf(d.c), w = +d.w; dl(toCSV([["Week " + w + " performance card", c.id, WEEKS[w - 1].title], [], ["Trainee", "Manager", "Complete %", "Attendance %", "Absences", "Open lessons", "Checkpoints / rides", "Status"], ...inC(c).map(t => { const s = weekStats(t, c, w), st = stat(t); return s && !s.exit ? [t.name, t.mgr.name, s.on, s.att, s.abs, s.open, s.evs.map(([e, x]) => e.short + ": " + (x.state === "released" ? (x.pass ? "pass" : "not yet") : "pending")).join("; "), STAT[st.status][1]] : null; }).filter(Boolean), [], ["Instructor notes", (S.wk[c.id + "-" + w] || {}).note || ""]]), `${c.id}-week-${w}-card.csv`, "text/csv"); toast("Card downloaded", "dl"); },
  wkinfo: d => { const t = tr(d.id), c = cohOf(t.cohort), w = +d.w, ws = weekStats(t, c, w); if (!ws || ws.exit) return;
    modal(mh("chart", `${t.name} · Week ${w}`, `${WEEKS[w - 1].title} · ${fs(c.plan[(w - 1) * 5])} – ${fs(c.plan[(w - 1) * 5 + 4])}`) + `<div class="mb"><div class="mini">${sbox("Complete", ws.on + "%", "lessons finished so far")}${sbox("Attendance", ws.att + "%", ws.abs + " absent · " + ws.lateIn + " late")}${sbox("Lessons", ws.lessons, "self-paced this week")}${sbox("Open", ws.open, "still open", ws.open ? "neg" : "")}</div><div class="strip" style="grid-template-columns:repeat(5,1fr)">${[0, 1, 2, 3, 4].map(j => cell(t, c, (w - 1) * 5 + j, false)).join("")}</div>${ws.evs.length ? `<div class="lbl">Checkpoints & rides</div>${ws.evs.map(([e, x]) => `<div class="lrow"><i class="ldot ${x.state !== "released" ? "x" : x.pass ? "g" : "r"}"></i><span class="lt">${e.title}<small>${x.state === "released" ? (x.pass ? "Pass" : "Not yet") : e.group === "ride" ? "With mentor" : "Waiting for you"}</small></span></div>`).join("")}` : ""}</div><div class="mf"><span class="btn" data-act="close">Close</span></div>`); },
  mats: d => matModal(d.c, +d.i),
  
  mopen: d => toast(`Opening “${d.n}” (demo — opens SharePoint in the real portal)`, "file"),
  mall: d => { const c = cohOf(d.c), i = +d.i; dl(["Fiber Academy · session materials", `${c.id} · ${WDi(i)} · ${fd(c.plan[i])} · ${dTitle(i)}`, "", ...materialsFor(i).map(([n, ty, note]) => `- ${n} (${MT[ty][1]}) — ${note}`)].join("\r\n"), `${c.id}-${WDi(i).replace(/ · /g, "-").replace(/ /g, "")}-materials.txt`, "text/plain"); toast("Materials pack downloaded", "dl"); },
  fbmode: () => { FB.on = !FB.on; document.body.classList.toggle("fbmode", FB.on); FB.closePop(); render(); const b = document.getElementById("fbbanner"); if (b) b.remove(); if (FB.on) { const x = document.createElement("div"); x.className = "fbbanner"; x.id = "fbbanner"; x.textContent = "Feedback mode — click anything on the page to comment. Press Esc to stop."; document.body.appendChild(x); } },
  fbpanel: () => FB.panel(),
  etab: d => { S.etab = Object.assign({}, S.etab, { [d.g]: d.v }); render(); },
  ek: d => { S.ek = S.ek === d.v ? "" : d.v; render(); },
  rk: d => { S.rk = d.v; render(); },
  lk: d => { S.lk = d.v; render(); },
  evopen: d => { if (EV(d.k).group === "ride") return rideView(d.id, d.k); S._f = null; evModal(d.id, d.k); },
  evedit: () => { const F = S._f; S._f = { edit: true }; evModal(F.id, F.k); },
  evrate: d => { S._f.params[+d.j] = +d.v; evRefresh(); },
  evsave: d => { const F = S._f, t = tr(F.id), e = EV(F.k), cm = document.getElementById("evc"); if (cm) F.comment = cm.value;
    if (d.v !== "draft") { const miss = F.params.filter(v => v == null).length; if (miss) return toast(`Rate all parameters first — ${miss} still blank`, "warn");
      const dd = evData(t, F.k), a = avg(F.params), pass = e.kind === "exam" ? dd.best >= 80 && !F.params.includes(1) : e.kind === "ride" ? a >= 3 && !F.params.includes(1) : a >= 2.5 && !F.params.includes(1);
      if (!pass && !(F.comment || "").trim()) return toast("Add a comment — it's required when the result is Not yet", "warn"); }
    S.ev[F.id + "-" + F.k] = { params: F.params.slice(), comment: F.comment, state: d.v === "draft" ? "draft" : "released" };
    if (d.v !== "draft" && (F.comment || "").trim()) sendMsg(F.id, `${e.title}: ${F.comment.trim()}`);
    const mn = document.getElementById("evmn"); if (mn) F.mnote = mn.value;
    if (d.v !== "draft" && e.group === "prog" && F.mgr) S.mgr[F.id + "-" + F.k] = { to: t.mgr.name, note: (F.mnote || "").trim(), when: fs(TODAY) };
    if (d.v === "next") { const q = evalItems(e.group).filter(x => x.state !== "done"); render(); if (q.length) { toast(`Released · ${first(t.name)}`); S._f = null; return evModal(q[0].t.id, q[0].e.k); } }
    closeModal(); render(); toast(d.v === "draft" ? `Draft saved · ${first(t.name)}` : `${e.title} released to ${first(t.name)}${e.group === "prog" && F.mgr ? " · sent to " + t.mgr.name : ""}`); },
  cf: d => { S.cf = d.v; S.csel = null; render(); },
  csel: d => { S.csel = d.id; render(); },
  tpl2: d => { const a = alerts().find(x => x.id === S.csel) || openAlerts()[0]; document.getElementById("ctxt").value = fill(FEED[d.i][1], a); },
  csend: d => { const a = alerts().find(x => x.id === d.id); sendMsg(a.t.id, document.getElementById("ctxt").value, a.id); S.csel = null; render(); toast(`Sent to ${first(a.t.name)}`, "send"); },
  cdismiss: d => { const a = alerts().find(x => x.id === d.id); S.sent.push({ tid: a.t.id, text: "(Dismissed without message)", when: nowStr(), aid: a.id }); S.csel = null; render(); },
  cm: d => { let m = S.cal.m + +d.v, y = S.cal.y; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } S.cal = { y, m }; render(); },
  sday: d => { const c = cohOf(d.c), i = +d.i; modal(mh("lab", dLab(i), `${c.id} · ${WDi(i)} · ${fd(c.plan[i])}`) + `<div class="mb"><p><b>${dTitle(i)}.</b> ${WEEK_INFO[Math.floor(i / 5) + 1][1]}</p><div class="m small">${c.trainees.length} trainees · ${c.site}</div><div class="lbl" style="margin-top:6px">Materials</div>${matRows(c, i)}</div><div class="mf">${i === c.ci ? `<span class="btn" data-act="go" data-to="#/attendance">Take attendance</span>` : ""}<span class="btn gh" data-act="close">Close</span></div>`); },
  ics: () => { const p = n => String(n).padStart(2, "0"), dt = x => `${x.getFullYear()}${p(x.getMonth() + 1)}${p(x.getDate())}`; let ev = "";
    scopeC().filter(c => !c.fin).forEach(c => c.plan.forEach((d, i) => { const lab = dLab(i); if (lab && i >= c.ci) ev += `BEGIN:VEVENT\r\nUID:fa-${c.id}-${i}\r\nDTSTAMP:${dt(TODAY)}T000000\r\nDTSTART;VALUE=DATE:${dt(d)}\r\nSUMMARY:${c.id} · ${lab}\r\nEND:VEVENT\r\n`; }));
    dl(`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Fiber Academy//Instructor//EN\r\n${ev}END:VCALENDAR`, "fiber-academy-instructor.ics", "text/calendar"); toast("Calendar file downloaded", "cal"); },
  csv: () => { dl(toCSV([["Trainee", "Employee ID", "Cohort", "Today", "Attendance today", "Carried over", "Status", "Till date %", "On-time %", "Attendance %", "Absences", "Safety check", "Capstone", "Ride avg", "Graduation ready"], ...scoped().map(t => { const s = stat(t), d = today(t), rv = ["r3", "r6", "r8", "r9"].map(k => score(t, k)).filter(v => v != null); return [t.name, t.emp, t.cohort, d ? d.l : "", d ? (attTaken(t) || S.att[t.id] ? ATTL[attOf(t)] : "Not taken") : "", s.open, STAT[s.status][1], s.prog, s.ontime, s.attPct, s.abs, examBest(t, "scc") ?? "", examBest(t, "cap") ?? "", rv.length ? avg(rv).toFixed(1) : "", ready(t) ? "Yes" : "No"]; })]), "fiber-academy-trainees.csv", "text/csv"); toast("Report downloaded", "dl"); },
  finalcsv: d => { const c = cohOf(d.c); dl(toCSV([["Trainee", "Employee ID", "Outcome", "On-time %", "Attendance %", "Safety check", "Capstone", "Practical", "Ride W3", "Ride W6", "Ride W8", "Ride W9", "Mentor sign-off"], ...c.trainees.map(t => { const s = stat(t); return [t.name, t.emp, STAT[s.status][1], s.ontime, s.attPct, examBest(t, "scc") ?? "", examBest(t, "cap") ?? "", score(t, "prac") || "", score(t, "r3") ?? "", score(t, "r6") ?? "", score(t, "r8") ?? "", score(t, "r9") ?? "", signed(t) ? "Yes" : "No"]; })]), `${c.id}-final-report.csv`, "text/csv"); toast("Final report downloaded", "dl"); },
  pdf: () => setTimeout(() => window.print(), 200),
  copy: d => { if (navigator.clipboard) navigator.clipboard.writeText(d.t); toast("Summary copied"); },
  sendmgr: d => toast(`Summary for ${d.c} sent to the manager`, "send"),
  /* uploads */
  upload: d => { const cid = d.c || (d.t === "sign" ? (activeC().find(c => c.ci >= 44) || curC()).id : S.coh === "ALL" ? curC().id : S.coh), c = cohOf(cid); U = { type: d.t || "scores", coh: cid, cp: c.ci > 33 ? "cap" : "scc", rows: null, opts: { release: true, alerts: true } }; modal(upModal(), true); },
  tpl: d => { const t = d.t, cid = U ? U.coh : S.coh === "ALL" ? curC().id : S.coh; dl(template(t, cid, false), `${cid}-${t}-template.csv`, "text/csv"); toast("Template downloaded — pre-filled with the roster", "dl"); },
  upsample: () => { U.raw = parseCSV(template(U.type, U.coh, true)); U.file = `sample-${U.type}.csv`; U.rows = true; validate(); upRender(); },
  upback: () => { U.rows = null; upRender(); },
  upopt: d => { U.opts[d.k] = !U.opts[d.k]; upRender(); },
  uperr: () => dl(toCSV([["Row", "Trainee", "Value", "Problem"], ...U.v.filter(r => !r.ok).map(r => [r.n, r.name, r.val, r.err])]), "upload-errors.csv", "text/csv"),
  upapply: () => { const c = cohOf(U.coh), ok = U.v.filter(r => r.ok);
    ok.forEach(r => { const t = r.t;
      if (U.type === "scores") setOv(t.id, r.att === 2 ? r.cp + "R" : r.cp, r.score);
      if (U.type === "rides") { setOv(t.id, "m" + r.k, r.crit); const o = S.ev[t.id + "-" + r.k]; if (!o || o.state !== "released") delete S.ev[t.id + "-" + r.k]; }
      if (U.type === "att") { if (r.i === c.ci && !c.fin) S.att[t.id] = r.st; else { const a = Object.assign({}, ov(t).att); a[r.i] = r.st; setOv(t.id, "att", a); } }
      if (U.type === "sign") setOv(t.id, "sign", r.b); });
    S.imports.push({ type: U.type, file: U.file, coh: U.coh, when: nowStr(), rows: U.v.length, ok: ok.length, err: U.v.length - ok.length });
    closeModal(); render(); toast(`${ok.length} row${ok.length === 1 ? "" : "s"} applied to ${U.coh}${U.v.length - ok.length ? ` · ${U.v.length - ok.length} skipped` : ""}`, "up"); },
  auto: d => { S.auto[d.k] = !S.auto[d.k]; render(); toast(`${AUTOS.find(a => a[0] === d.k)[1]} · ${S.auto[d.k] ? "on" : "off"}`, "bolt"); },
  exitrec: d => exitModal(tr(d.id)),
  exitok: d => { const r = document.getElementById("xr").value; if (r === "") return toast("Choose a reason first", "warn"); const t = tr(d.id);
    S.exit[t.id] = { i: +document.getElementById("xd").value, reason: +r, note: document.getElementById("xn").value.trim(), by: ME.name, on: fs(TODAY) }; S.drawer = null; closeModal(); render(); toast(`${first(t.name)} exited · portal access deactivated · manager & Operations notified`, "logout"); },
  exitundo: d => { const t = tr(d.id); if (!confirm(`Reinstate ${t.name}? Their portal access will be reactivated.`)) return; S.exit[t.id] = false; render(); toast(`${first(t.name)} reinstated · access reactivated`); },
  xf: d => { S.xf = d.v; render(); },
  exitcsv: () => { const rows = COH.flatMap(c => c.trainees.filter(exitOf).map(t => { const x = exitOf(t), [r, k] = XR(x); return [t.name, t.emp, c.id, WDi(x.i), iso(c.plan[x.i]), r, k, x.note, x.by, x.on, "Deactivated"]; })); dl(toCSV([["Trainee", "Employee ID", "Cohort", "Left (week/day)", "Last day", "Reason", "Type", "Note", "Recorded by", "Recorded on", "Account"], ...rows]), "fiber-academy-exits.csv", "text/csv"); toast("Exits exported", "dl"); },
  /* lifecycle */
  viewcoh: d => { S.coh = d.c; nav("#/today"); },
  grad1: d => { const t = tr(d.id); modal(mh("cap", `Graduate ${t.name}?`, `${t.cohort} · meets every requirement`) + `<div class="mb"><p>${first(t.name)} will be marked <b>Graduated</b>, get a certificate, and their manager is notified. They leave your daily views.</p></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="gradok" data-ids="${t.id}">${ic("cap")}Graduate</span></div>`); },
  gradall: d => { const ids = cohOf(d.c).trainees.filter(t => life(t) === "active" && ready(t)).map(t => t.id); modal(mh("cap", `Graduate ${ids.length} trainees?`, `${d.c} · everyone who meets every requirement`) + `<div class="mb"><div class="chips">${ids.map(i => `<span class="person">${av(tr(i).name, 22)}<b>${tr(i).name}</b></span>`).join("")}</div><p class="m small">Each gets a certificate and their manager is notified. Trainees who aren't ready stay on the list — graduate them later or extend them.</p></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="gradok" data-ids="${ids.join(",")}">${ic("cap")}Graduate ${ids.length}</span></div>`); },
  gradok: d => { const ids = d.ids.split(","); ids.forEach(i => S.grad[i] = true); closeModal(); render(); toast(`${ids.length} trainee${ids.length > 1 ? "s" : ""} graduated · certificates sent`, "cap"); },
  cert: d => certModal(tr(d.id)),
  closecoh: d => modal(mh("check", `Close ${d.c}?`, "Everyone has graduated or been extended") + `<div class="mb"><p>The cohort moves to <b>Completed</b>. It leaves your daily views but stays in Cohorts and Reports until you archive it.</p></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="closeok" data-c="${d.c}">Close cohort</span></div>`),
  closeok: d => { S.cst[d.c] = "completed"; if (S.coh === d.c) fixCoh(); closeModal(); nav("#/cohort/" + d.c); toast(`${d.c} completed`); },
  archive: d => { const c = cohOf(d.c), m = metrics(c); modal(mh("archive", `Archive ${d.c}?`, `${m.grads} graduated · ${m.ext} extended`) + `<div class="mb"><div class="rows"><div class="row">${tick(true)}<div class="rm"><b>Records are kept</b><span>Scores, attendance and reports stay available here and in Reports.</span></div></div><div class="row">${tick(true)}<div class="rm"><b>Read-only</b><span>No changes, alerts or reminders for this cohort.</span></div></div><div class="row">${tick(true)}<div class="rm"><b>Out of your way</b><span>Removed from the cohort switcher and daily views.</span></div></div>${m.ext ? `<div class="row">${tick(false)}<div class="rm"><b>${m.ext} extended trainee${m.ext > 1 ? "s" : ""}</b><span>They keep their record and continue under their extension plan.</span></div></div>` : ""}</div><p class="m small">You can restore an archived cohort at any time.</p></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="archok" data-c="${d.c}">${ic("archive")}Archive</span></div>`); },
  archok: d => { S.cst[d.c] = "archived"; S.archived[d.c] = fs(TODAY) + ", 2026"; if (S.coh === d.c) fixCoh(); closeModal(); render(); toast(`${d.c} archived`, "archive"); },
  restore: d => { S.cst[d.c] = "completed"; render(); toast(`${d.c} restored to Completed`); }
};
/* ---------- events ---------- */
document.addEventListener("click", e => {
  const f = e.target.closest("[data-fb]"); if (f) { e.preventDefault(); return FB.handle(f); }
  if (FB.on && e.target.closest("#wrap") && !e.target.closest(".fbpin") && !e.target.closest("#ovl")) { e.preventDefault(); e.stopPropagation(); return FB.add(e.target, e); }
  const t = e.target.closest("[data-act]");
  if (!t) { let ch = false; if (openDD && !e.target.closest(".dd-panel")) { openDD = null; ch = true; } if (q && !e.target.closest(".srch")) { q = ""; ch = true; } if (ch) render(); return; }
  if (t.classList.contains("dis")) return;
  e.preventDefault(); e.stopPropagation();
  const fn = A[t.dataset.act]; if (fn) fn(t.dataset);
}, true);
document.addEventListener("change", e => {
  const id = e.target.id;
  if (id === "rtype") { S.rtype = e.target.value; render(); }
  if (id === "cohsel") { if (e.target.value === "NONE") return; S.coh = e.target.value; S.page = 1; S.sel = {}; S.csel = null; S.tday = "all"; render(); }
  if (id === "uptype") { U.type = e.target.value; upRender(); }
  if (id === "upcoh") { U.coh = e.target.value; const c = cohOf(U.coh); U.cp = c.ci > 33 ? "cap" : "scc"; upRender(); }
  if (id === "upcp") U.cp = e.target.value;
  if (id === "upfile" && e.target.files[0]) { const f = e.target.files[0], rd = new FileReader(); rd.onload = () => { const raw = parseCSV(String(rd.result)); if (raw.length < 2) return toast("That file has no rows — use the template", "warn"); U.raw = raw; U.file = f.name; U.rows = true; validate(); upRender(); }; rd.readAsText(f); }
});
document.addEventListener("input", e => {
  if (e.target.id === "gq") { q = e.target.value; render(); }
  if (e.target.id === "rq") { S.rq = e.target.value; const p = e.target.selectionStart; render(); const i = document.getElementById("rq"); i.focus(); i.setSelectionRange(p, p); }
  if (e.target.id === "tq") { S.tq = e.target.value; S.page = 1; const p = e.target.selectionStart; render(); const i = document.getElementById("tq"); i.focus(); i.setSelectionRange(p, p); }
});
document.addEventListener("keydown", e => { if (e.target.id === "fbtxt" && e.key === "Enter" && (e.ctrlKey || e.metaKey)) FB.save(); if (e.key === "Escape") { closeModal(); FB.closePop(); if (FB.on) A.fbmode(); if (S.drawer) { S.drawer = null; render(); } } if (e.target.id === "gq" && e.key === "Enter") { const f = document.querySelector(".srch-res [data-act]"); if (f) f.click(); } });
window.addEventListener("hashchange", () => { openDD = null; q = ""; S.drawer = null; FB.closePop(); render(); });
window.addEventListener("resize", () => FB.pins());
if (!location.hash) location.hash = "#/flow";
render();
})();
