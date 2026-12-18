/* ===== Fiber Academy · Instructor prototype · app logic =====
   v20 · "Ride-along" renamed to "Field visit" in every instructor screen (route #/visits; #/rides kept as an alias).
         Trainee view (v22): a sample run of the program to see how trainees complete lessons; never counted.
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
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>', logout:'<path d="M15 4h4v16h-4"/><path d="M10 8l-4 4 4 4M6 12h10"/>', ext:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v6H4V6h6"/>', plus:'<path d="M12 5v14M5 12h14"/>', lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>'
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
/* evaluations (program checkpoints + field visit evaluations) live in data.js → EVALS */
const CP = k => EVALS.find(c => c.k === k), EV = CP;
const PROG = EVALS;
const fsY = d => `${MON[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
/* identity: temp-ID trainees have no employee ID / email yet (and often no manager) */
const idOf = t => t.emp || t.tempId;
const idH = t => t.emp ? t.emp : `${t.tempId} <span class="pill x tmp">Temporary ID</span>`;
const mgrN = t => t.mgr ? t.mgr.name : null;
/* ---------- seeded demo data ---------- */
function rng(seed) { let h = 1779033703; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 3432918353), h = h << 13 | h >>> 19; return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
/* v16 · cohorts created by the instructor (kept across demo dates) + people who signed in as Trainee but aren't in a cohort */
const CKEY = "fa-instructor-created-v19";
const CREATED_SEED = [{ id: "FF-DAL-2701", site: "Dallas · Lab B", start: "2027-01-04", tpl: "rnht9", hol: { t: "us-std", off: [], add: {} }, lead: "Tomás Nguyen", createdOn: "2026-11-05",
  people: [["Jamal Reed", "jr2044", null, "priya.rao@att.com"], ["Olivia Grant", "og2051", null, "priya.rao@att.com"], ["Nina Kowalski", "nk2077", null, "daniel.ortiz@att.com"]].map(([name, emp, tmp, mgr]) => ({ name, emp, tmp, mgr, email: name.toLowerCase().replace(" ", ".") + "@att.com", src: "pool", pid: emp || tmp }))
    .concat([{ name: "Ruben Soto", personal: "ruben.soto88@gmail.com", phone: null, email: null, emp: null, tmp: "TMP-DAL-00591", mgr: null, src: "new", pid: null },
      { name: "Carla Mendes", personal: null, phone: null, email: null, emp: null, tmp: "TMP-DAL-00592", mgr: null, src: "new", pid: null }]) }];
const POOL = [["Jamal Reed", "jr2044", null, "Dallas", "priya.rao@att.com"], ["Olivia Grant", "og2051", null, "Dallas", "priya.rao@att.com"], ["Nina Kowalski", "nk2077", null, "Dallas", "daniel.ortiz@att.com"],
  ["Derek Lam", "dl2090", null, "Dallas", "grace.lin@att.com"], ["Selena Ruiz", "sr2103", null, "Dallas", "priya.rao@att.com"], ["Tobias Hale", "th2109", null, "Dallas", null], ["Ava Thompson", "at2118", null, "Dallas", "daniel.ortiz@att.com"],
  ["Marcus Bell", "mb2126", null, "Dallas", "grace.lin@att.com"], ["Keisha Moore", "km2133", null, "Houston", "priya.rao@att.com"], ["Diego Navarro", "dn2140", null, "Houston", "daniel.ortiz@att.com"], ["Hailey Brooks", "hb2150", null, "Austin", null],
  ["Samir Patel", "sp2158", null, "Austin", "grace.lin@att.com"], ["Lauren Fisher", "lf2161", null, "Plano", "priya.rao@att.com"], ["Caleb Young", "cy2175", null, "Fort Worth", "daniel.ortiz@att.com"]]
  .map(([name, emp, tmp, loc, mgr], k) => ({ name, emp, tmp, loc, mgr, email: name.toLowerCase().replace(" ", ".") + "@att.com", pid: emp || tmp, on: ["Nov 3", "Nov 4", "Nov 5", "Nov 6", "Nov 9"][k % 5] }));
let CREATED; try { CREATED = JSON.parse(localStorage.getItem(CKEY)) || JSON.parse(JSON.stringify(CREATED_SEED)); } catch (e) { CREATED = JSON.parse(JSON.stringify(CREATED_SEED)); }
const saveCreated = () => { try { localStorage.setItem(CKEY, JSON.stringify(CREATED)); } catch (e) {} };
/* v17 · holiday templates (published by Admin) + per-cohort adjustments */
const HOL_T = [
  { id: "us-std", name: "US standard holidays", note: "Published by Admin · default for most locations", days: Object.assign({}, HOLIDAYS) },
  { id: "us-ext", name: "US standard + Veterans Day & New Year's Eve", note: "Published by Admin · sample regional list", days: Object.assign({}, HOLIDAYS, { "2026-11-11": "Veterans Day", "2026-12-31": "New Year's Eve", "2027-11-11": "Veterans Day" }) },
  { id: "none", name: "No holiday list", note: "Trains every weekday — add closures for this cohort yourself", days: {} }];
const HC0 = () => ({ t: "us-std", off: [], add: {} });
const holT = hc => HOL_T.find(x => x.id === (hc || {}).t) || HOL_T[0];
const holMap = hc => { hc = hc || HC0(); const m = Object.assign({}, holT(hc).days); (hc.off || []).forEach(d => delete m[d]); return Object.assign(m, hc.add || {}); };
function buildPlanH(start, H) { const out = []; let c = new Date(start); for (let i = 0; i < 45; i++) { while (c.getDay() === 0 || c.getDay() === 6 || H[iso(c)]) c = new Date(c.getFullYear(), c.getMonth(), c.getDate() + 1); out.push(new Date(c)); c = new Date(c.getFullYear(), c.getMonth(), c.getDate() + 1); } return out; }
let nameIdx = 0;
function buildCoh(c) {
  const HM = c.hol ? holMap(c.hol) : HOLIDAYS, plan = buildPlanH(c.start, HM); let ci = plan.filter(p => p < TODAY).length; const fin = ci >= 45; if (fin) ci = 45;
  /* dayContext — same rule as the trainee portal: is today a training day for this cohort? */
  const off = !fin && !same(plan[ci], TODAY), offName = off ? (HM[iso(TODAY)] || (TODAY.getDay() % 6 ? "No training" : "Weekend")) : "";
  if (fin && c.status === "active" && iso(TODAY) !== "2026-11-10") c = Object.assign({}, c, { status: "completed" });
  const cw = fin ? 9 : Math.floor(ci / 5) + 1, cd = fin ? 5 : ci % 5 + 1, trainees = [];
  for (let k = 0; k < c.size; k++) {
    const name = c.names ? c.names[k] : nameAt(nameIdx++), R = rng(c.id + name);
    let risk = Math.pow(R(), 4) * .75; if (k === 1 || k === 8) risk = .62 + R() * .2; if (k === 0 && c.id === "FF-DAL-2611") risk = .25;
    if (fin) risk *= .6;
    const extended = fin && k === 6;  // one trainee per finished cohort didn't make it
    const days = [];
    for (let i = 0; i < ci; i++) {
      const items = dItems(i), t = dayType(Math.floor(i / 5) + 1, i % 5 + 1).type, r1 = R(), r2 = R();
      let att = r1 < .01 + risk * .07 ? "A" : r1 < .06 + risk * .2 ? "L" : "P";
      if (extended && i % 7 === 3) att = "A";
      let st;
      if (t === "chk") st = "k"; else if (t === "ride" || t === "disp") st = att === "A" ? "ab" : "f";
      let cx = null; if ((t === "ride" || t === "disp") && ((att === "E" && (k + i) % 2 === 0) || (c.id === "FF-DAL-2612" && i === 27 && k % 5 === 1) || (c.id === "FF-DAL-2611" && i === 36 && k % 6 === 2))) { att = "E"; cx = RIDE_CANCEL[(k + i) % RIDE_CANCEL.length]; }
      else if (!items) st = att === "A" ? "ab" : "d";
      else if (!fin && i >= ci - 2 && (r2 < risk * .3 || (att === "A" && risk > .3))) st = "b";
      else st = i < ci - 2 && r2 < risk * .07 ? "b" : "d";
      days.push({ st, att, cx, open: st === "b" ? 1 + Math.floor(R() * Math.min(2, items)) : 0 });
    }
    /* seeded edge cases: absent on a checkpoint day → no attempt / not assessed */
    if (k === 5 && c.id === "FF-DAL-2611" && days[4]) days[4].att = "A";
    if (k === 4 && c.id === "FF-HOU-2610" && days[13]) days[13].att = "A";
    if (k === 0 && c.id === "FF-DAL-2611") days[5] = { st: "b", att: "P", open: 1 };
    const tItems = fin ? 0 : dItems(ci), ck = R();
    const act = ck < .9 - risk * .5;
    const today = fin ? null : { items: tItems, done: tItems && act ? Math.max(1, Math.round(tItems * Math.max(0, Math.min(1, .35 + R() * (1.25 - risk))))) : 0, act, at: `${7 + Math.floor(R() * 2)}:${String(Math.floor(R() * 59)).padStart(2, "0")} AM` };
    // scores
    const sc = {}, crit = {};
    const ex = () => Math.round(Math.max(58, Math.min(100, 97 - risk * 30 + (R() - .5) * 8)));
    if (ci > 13) { sc.scc = ex(); if (sc.scc < 80 && ci > 16) sc.sccR = 80 + Math.floor(R() * 12); }
    if (ci > 33) { sc.cap = ex(); if (sc.cap < 80 && ci > 37) sc.capR = (extended ? 72 : 80 + Math.floor(R() * 10)); if (extended) { sc.cap = 71; } }
    /* absent on an exam/practical day in the last 2 weeks → no attempt yet (older absences were made up) */
    const missed = e => !fin && days[e.i] && days[e.i].att === "A" && ci - e.i <= 10;
    ["scc", "cap"].forEach(x => { const e = EVALS.find(y => y.k === x); if (missed(e)) { delete sc[x]; delete sc[x + "R"]; } });
    const sign = fin ? !extended : ci >= 44 ? R() > .22 : false;
    // instructor evaluations: older ones done; the latest one in each group is partly still waiting for you
    const ev = {}, latest = g => EVALS.filter(e => e.group === g && ci > e.i).pop();
    EVALS.forEach(e => { if (ci <= e.i) return;
      if (missed(e)) { ev[e.k] = { state: "pending" }; return; }
      const retake = e.kind === "exam" && sc[e.k + "R"] != null, rel1 = retake ? { no: 1, pass: false, score: sc[e.k], on: fs(plan[Math.min(44, e.i + 1)]), by: c.lead || ME.name } : null;
      if (retake && !fin && ci - e.i <= 6) { ev[e.k] = { state: "pending", att: 2, hist: [rel1] }; return; }
      const waiting = !fin && e === latest(e.group) && e.i >= ci - 8 && (k + e.i) % 3 !== 0;
      if (waiting) { ev[e.k] = { state: (k + e.i) % 7 === 1 ? "draft" : "pending" }; if (ev[e.k].state === "draft") ev[e.k].params = e.params.map((_, j) => j < 2 ? 3 : null); return; }
      const base = 3.4 - risk * 2.4;
      const params = e.params.map(() => Math.max(1, Math.min(4, Math.round(base + (R() - .5) * 1.6))));
      if ((fin && !extended) || e.k === "climb" || retake) for (let j = 0; j < params.length; j++) if (params[j] === 1) params[j] = 2;
      ev[e.k] = { state: "released", params, comment: "", att: retake ? 2 : 1, hist: rel1 ? [rel1] : [], by: c.lead || ME.name, on: fs(plan[Math.min(44, e.i + (retake ? 4 : 1))]) };
    });
    if (extended && ev.prac) ev.prac.params = ev.prac.params.map((v, j) => j === 2 ? 1 : v);
    const rel = {};
    const xs = (EXIT_SEED[c.id] || []).find(x => x[0] === k), exit = xs && xs[1] < ci ? { i: xs[1], reason: xs[2], note: xs[3], by: ME.name, on: fs(plan[Math.min(44, xs[1] + 1)]), seeded: true } : null;
    /* temp-ID trainees: provisioned before HR issues an employee ID / email; manager often not assigned yet */
    const tmp = (c.id === "FF-DAL-2611" && (k === 16 || k === 17)) || (c.id === "FF-HOU-2610" && k === 15) || (c.id === "FF-AUS-2609" && k === 16);
    const tempId = tmp ? `TMP-${c.id.slice(3, 6)}-${String(410 + k).padStart(5, "0")}` : null, mgr = tmp && k !== 16 ? null : MANAGERS[k % 3];
    trainees.push({ mgr, exit, ev, id: c.id + "-" + k, name, emp: tmp ? null : ini(name).toLowerCase() + String(1000 + (nameIdx * 7919) % 8999), tempId, cohort: c.id, risk, days, today, sc, crit, sign, rel, extended,
      last: fin ? "—" : today.act ? `Today ${today.at}` : R() < .5 ? "Yesterday" : "2 days ago" });
  }
  return Object.assign({}, c, { plan, ci, cw, cd, fin, off, offName, trainees, gradDate: fs(plan[44]), gradDateY: fsY(plan[44]) });
}
const COH = COHORTS.map(buildCoh);
/* v16 · a cohort you created becomes a normal active cohort on its start date */
CREATED.filter(x => x.start <= iso(TODAY) && x.people.length).forEach(x => {
  const c = buildCoh({ id: x.id, start: new Date(x.start + "T00:00"), size: x.people.length, names: x.people.map(p => p.name), mentor: "assigned per trainee", hol: x.hol || HC0(), site: x.site, status: "active", lead: ME.name, created: true, tpl: x.tpl });
  c.trainees.forEach((t, k) => { const p = x.people[k]; t.emp = p.emp || null; t.tempId = p.emp ? null : (p.tmp || "TMP-" + x.id.slice(3, 6) + "-" + String(700 + k).padStart(5, "0")); t.mgr = p.mgr ? { id: "x" + k, name: p.mgr.split("@")[0].split(".").map(w => w[0].toUpperCase() + w.slice(1)).join(" "), email: p.mgr } : null; t.exit = null; });
  COH.push(c);
});
const ALLC = () => COH, cohOf = id => id === "PREVIEW" ? pvCoh() : COH.find(c => c.id === id);
const ALLT = () => COH.flatMap(c => c.trainees), tr = id => ALLT().find(t => t.id === id);
/* ---------- state ---------- */
const KEY = "fa-instructor-v13-" + iso(TODAY);
function fresh() { return { coh: "FF-DAL-2611", tf: "all", tday: "all", tq: "", sort: "today", page: 1, sel: {}, drawer: null, range: "10", att: {}, attLocked: {}, rel: {}, ov: {}, done: {}, sent: [],
  cf: "alert", csel: null, cal: { y: 2026, m: 10 }, efilter: "exam", notifs: 3, cst: {}, archived: {}, grad: {}, ext: {}, imports: [], ctab: "overview", ins: "all", tw: {}, texp: {}, atab: "today", ktab: "exam", l1rem: {}, ev: {}, mk: {}, mrem: {}, rsel: null, etab: {}, ek: "", exit: {}, xf: "all", mgr: {}, mseen: {}, rfb: {}, rtab: "updates", wk: {}, wsel: {}, move: {}, cover: {}, coverMine: {}, rcourse: "", gtab: "grad", cfl: "all", cq: "", cloc: "all", csort: "grad", hpage: 1, hyear: "all", gf: "all", greq: -1, gq: "", rf: "all", rsort: "status", stab: "cal", itab: "ins", rtopic: "all", rweek: 0, rq: "", rtype: "all",
  auto: { prefill: true, attremind: true, noact: true, evremind: true, mgrsend: true, nudge: true, weekly: true, grad: false, archive: true } }; }
let S; try { S = JSON.parse(localStorage.getItem(KEY)) || fresh(); if (!S.auto || !S.texp || !S.ev || !S.exit || !S.mseen || !S.cover || !S.mk || !S.mrem) S = fresh(); } catch (e) { S = fresh(); }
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
/* ---- evaluation engine: program checkpoints only (instructor-rated) ---- */
const passOf = (e, P, best) => !P.every(v => v != null) ? null : e.kind === "exam" ? best >= CONFIG.examPass && !P.includes(1) : avg(P) >= CONFIG.pracPassAvg && !P.includes(1);
function evData(t, k) {
  const e = EV(k), c = cohOf(t.cohort); if (!e || c.ci <= e.i) return null;
  const seed = t.ev[k] || { state: "pending" }, o = S.ev[t.id + "-" + k] || {};
  const auto = e.kind === "exam" ? (ov(t)[k] !== undefined ? ov(t)[k] : t.sc[k]) : null, autoR = e.kind === "exam" ? (ov(t)[k + "R"] !== undefined ? ov(t)[k + "R"] : t.sc[k + "R"]) : null;
  const absent = attAt(t, e.i) === "A";
  /* no attempt (exam) / not assessed (practical): absent on the day and nothing uploaded */
  const mk = S.mk[t.id + "-" + k] || null;
  const noAtt = e.kind === "exam" ? auto == null : absent && !c.fin && c.ci - e.i <= 10 && !mk && !o.state && !(o.params || []).some(v => v != null) && !(seed.params || []).length && seed.state !== "released";
  let state = o.state || seed.state, hist = (o.hist || seed.hist || []).slice(), att = o.att || seed.att || 1;
  /* retake loop: a newer exam attempt arrived after release → back in the queue as the next attempt */
  const attempts = e.kind === "exam" ? (autoR != null ? 2 : auto != null ? 1 : 0) : att;
  if (e.kind === "exam" && state === "released" && attempts > att) { hist.push({ no: att, pass: false, score: auto, on: o.on || seed.on || fs(c.plan[e.i]), by: o.by || seed.by || ME.name }); att = attempts; state = "pending"; }
  let params = (state === "pending" && att > 1 && !o.params ? e.params.map(() => null) : (o.params || seed.params || e.params.map(() => null))).slice();
  const done = params.every(v => v != null);
  const a = done ? avg(params) : null, best = auto == null ? null : (att > 1 && autoR != null ? autoR : Math.max(auto, autoR || 0));
  const pass = noAtt ? null : passOf(e, params, best);
  return { e, state, params, auto, autoR, best, avg: a, pass, done, att, hist, noAtt, absent, mk, retakeLeft: att <= CONFIG.retakesAllowed,
    comment: o.comment != null ? o.comment : seed.comment || "", when: fs(c.plan[e.i]), by: o.by || seed.by || null, on: o.on || seed.on || null };
}
const released = (t, k) => { const d = evData(t, k); return !!d && d.state === "released"; };
const evPass = (t, k) => { const d = evData(t, k); return d && d.state === "released" ? d.pass : null; };
/* final = no edits: graduated, exited, moved, or the cohort is no longer active */
const finalWhy = t => { const c = cohOf(t.cohort), L = life(t); if (L === "grad") return `Final — graduated ${c.gradDateY}`; if (L === "exit") return `Final — exited ${exitOf(t).on}`; if (L === "moved") return `Final — moved to ${moveOf(t).to}; passed results carry over`; if (cst(c) !== "active") return `Final — cohort ${cst(c)}`; return null; };
/* legacy accessors used by analytics: exams → auto score; practicals → pass/redo once released */
const score = (t, k) => { const base = k.replace(/R$/, ""), e = EV(base);
  if (e && e.kind === "exam" || !e) return ov(t)[k] !== undefined ? ov(t)[k] : t.sc[k];
  const d = evData(t, k); if (!d || d.state !== "released") return null;
  return d.pass ? "pass" : "redo"; };
const examBest = (t, k) => { const a = score(t, k), b = score(t, k + "R"); return a == null ? null : Math.max(a, b || 0); };
/* ---- field visits: the mentor evaluates EVERY field visit; instructor view only ---- */
const isRide = i => { const t = dayType(Math.floor(i / 5) + 1, i % 5 + 1); return (t.type === "ride" || t.type === "disp") && !/Onboarding/.test(t.label) && !/Graduation/.test(DAY_INFO[Math.floor(i / 5) + 1][i % 5][2]); };
const RIDE_DAYS = [...Array(45).keys()].filter(isRide);
const hsh = s => [...s].reduce((a, ch) => a + ch.charCodeAt(0), 0);
function rideLog(t, i) { const R = rng(t.id + "R" + i), a = attAt(t, i), notes = ["Strong on safety setup.", "Needs practice on ONT activation.", "Great with the customer.", "Slow on drop placement.", "Asked good questions.", "Led the second job on own."]; return { a, hrs: a === "A" || a === "E" ? 0 : +(6 + Math.round(R() * 5) / 2).toFixed(1), jobs: a === "A" || a === "E" ? 0 : 2 + Math.floor(R() * 3), note: a === "A" ? "Did not attend." : a === "E" ? "" : notes[Math.floor(R() * notes.length)] }; }
function rideOf(t, i) {
  if (t.preview) return null; /* the instructor's own preview profile has no mentor field visits */
  const c = cohOf(t.cohort), X = exitOf(t); if (i >= c.ci || (X && i > X.i)) return null;
  const d = t.days[i], a = attAt(t, i), log = rideLog(t, i), base = { i, a, log, date: c.plan[i] };
  if (d.cx && a === "E") return Object.assign(base, { kind: "cancel", why: d.cx });
  if (a === "A") return Object.assign(base, { kind: "absent" });
  if (a === "E") return Object.assign(base, { kind: "excused" });
  const R = rng(t.id + "RE" + i), params = RIDE_CRITERIA.map(() => Math.max(1, Math.min(5, Math.round(4.2 - t.risk * 2.2 + (R() - .5) * 2))));
  const due = i + CONFIG.mentorDueDays; let sub = true;
  if (!c.fin) { if (i === c.ci - 1) sub = R() < .5; else if (i >= c.ci - 6 && hsh(t.id) % 7 === 0 && i === RIDE_DAYS.filter(x => x < c.ci - 1).pop()) sub = false; }
  const av_ = avg(params), ok = av_ >= CONFIG.rideStandard && !params.includes(1), upd = sub && R() < .08 ? { j: Math.floor(R() * 8) } : null;
  if (upd) upd.from = Math.max(1, params[upd.j] - 1);
  return Object.assign(base, { kind: "ride", sub, params: sub ? params : null, avg: sub ? av_ : null, ok: sub ? ok : null, due, dueDate: c.plan[Math.min(44, due)], overdue: sub ? 0 : Math.max(0, c.ci - due), subOn: sub ? c.plan[Math.min(c.ci - 1, due)] : null, upd });
}
const ridesOf = t => { const c = cohOf(t.cohort); return RIDE_DAYS.filter(i => i < c.ci).map(i => rideOf(t, i)).filter(Boolean); };
function rideSum(t, idx) {
  const r = ridesOf(t).filter(x => !idx || idx.includes(x.i)), rode = r.filter(x => x.kind === "ride"), sub = rode.filter(x => x.sub);
  return { all: r, rode, sub, pend: rode.filter(x => !x.sub), over: rode.filter(x => !x.sub && x.overdue > 0), below: sub.filter(x => !x.ok), avg: sub.length ? avg(sub.map(x => x.avg)) : null, absent: r.filter(x => x.kind === "absent").length, cancel: r.filter(x => x.kind === "cancel").length };
}
const rcls = x => x.kind === "ride" ? (x.sub ? (x.ok ? "g" : "r") : x.overdue ? "po" : "p") : x.kind === "absent" ? "ab" : x.kind === "cancel" ? "cx" : "ex";
const rlab = x => x.kind === "ride" ? (x.sub ? x.avg.toFixed(1) : x.overdue ? "Overdue" : "With mentor") : x.kind === "absent" ? "Absent" : "Cancelled";
const rtip = x => x.kind === "ride" ? (x.sub ? `Evaluated · avg ${x.avg.toFixed(1)} / 5 · ${x.ok ? "meets standard" : "below standard"}` : `Waiting for the mentor · ${dueTxt(x)}`) : x.kind === "cancel" ? "Visit cancelled by the mentor · " + x.why : x.kind === "absent" ? "Didn't attend · no evaluation" : "Excused · no evaluation";
const RLEG = `<div class="lg" style="margin-top:10px"><span><i style="background:#34b38a"></i>Meets standard</span><span><i style="background:#e06464"></i>Below standard</span><span><i style="background:#e8eef7;border:1px dashed #8aa2c8"></i>With mentor</span><span><i style="background:#fff1d6;border:1px dashed #d9a53c"></i>Overdue</span><span><i style="background:repeating-linear-gradient(135deg,#e06464 0 3px,#f08a8a 3px 6px)"></i>Absent</span><span><i style="background:#eef2f1"></i>Cancelled / excused</span></div>`;
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const dueTxt = x => x.overdue ? `due ${fs(x.dueDate)} · ${plural(x.overdue, "training day")} overdue` : `due ${fs(x.dueDate)}${same(x.dueDate, TODAY) ? " (today)" : ""}`;
const attAt = (t, i) => (ov(t).att || {})[i] || t.days[i].att;
const attOf = t => S.att[t.id] || (S.auto.prefill ? "P" : "?");
const attSrc = t => S.att[t.id] ? "you" : S.auto.prefill ? "default" : "";
const attTaken = t => !!S.attLocked[t.cohort];
const ATTL = { P: "Present", L: "Late", A: "Absent", E: "Visit cancelled", "?": "Not marked" };
/* v15 · a note is required for every Late or Absent mark (today's sheet, corrections and uploads) */
const NOTE_SEED = { L: ["Traffic on I-35", "Car trouble", "Dropped child at school", "Badge issue at the gate", "Overslept"], A: ["Sick — called in", "Family emergency", "No call, no show", "Medical appointment", "Car broke down"] };
const noteAt = (t, i) => { const k = t.id + "-" + i, a = attAt(t, i); if (a !== "L" && a !== "A") return ""; if (S.attN && S.attN[k] !== undefined) return S.attN[k]; const R2 = rng(k + "N"); return NOTE_SEED[a][Math.floor(R2() * NOTE_SEED[a].length)]; };
const noteToday = t => (S.attN || {})[t.id + "-today"] || "";
const lastAct = t => t.today && t.today.act ? "First activity " + t.today.at : "No lesson activity yet today";
const openItems = t => Math.max(0, t.days.reduce((a, d) => a + d.open, 0) - (S.done[t.id] || 0));
function reqs(t) {
  const c = cohOf(t.cohort), s = stat(t), at = (i, f) => c.ci > i ? f() : null;
  const st = k => { const d = evData(t, k); return !d ? "upcoming" : d.noAtt ? (d.e.kind === "exam" ? "no attempt" : "not assessed") : d.state !== "released" ? "waiting for you" : d.pass ? "passed" : "not yet"; };
  const rs = rideSum(t), rideTxt = !rs.rode.length ? (c.ci > RIDE_DAYS[0] ? "No field visits taken yet" : "First field visit " + fs(c.plan[RIDE_DAYS[0]])) : `${rs.sub.length} of ${rs.rode.length} field visits evaluated${rs.avg != null ? " · avg " + rs.avg.toFixed(1) + " / 5" : ""}${rs.pend.length ? ` · ${rs.pend.length} with ${c.mentor}${rs.over.length ? " (" + rs.over.length + " overdue)" : ""}` : ""}`;
  return [
    ["All lessons & labs complete", c.ci >= 44 ? !openItems(t) : null, openItems(t) ? `${openItems(t)} item${openItems(t) > 1 ? "s" : ""} open` : c.ci >= 44 ? "Complete" : `${s.prog}% so far`],
    ["Climb practical & Safety Competency Check passed", at(13, () => evPass(t, "climb") === true && evPass(t, "scc") === true), `Climb ${st("climb")} · Safety check ${st("scc")}${score(t, "scc") != null ? " (" + examBest(t, "scc") + "%)" : ""}`],
    ["Capstone passed (written + practical)", at(34, () => evPass(t, "cap") === true && evPass(t, "prac") === true), c.ci <= 33 ? "Week 7 · Days 4–5" : `Written ${st("cap")} · practical ${st("prac")}`],
    ["Every field visit evaluated by the mentor", c.ci >= 44 ? rs.pend.length === 0 : null, rideTxt],
    [`Attendance ≥ ${CONFIG.attThreshold}%`, c.ci >= 44 ? s.attPct != null && s.attPct >= CONFIG.attThreshold : null, `${s.attPct == null ? "—" : pctS(s.attPct)} · ${s.abs} absent`]
  ];
}
const ready = t => reqs(t).every(r => r[1] === true);
const exitOf = t => S.exit[t.id] === false ? null : S.exit[t.id] || t.exit;
const inC = c => c.trainees.filter(t => !exitOf(t) && !S.move[t.id]);
const XR = x => EXIT_REASONS[x.reason] || ["Other", "Voluntary"];
function life(t) { if (exitOf(t)) return "exit"; if (S.move[t.id]) return "moved"; const c = cohOf(t.cohort); if (S.grad[t.id] || (c.fin && !t.extended && !S.ext[t.id])) return "grad"; if (S.ext[t.id] || (c.fin && t.extended)) return "ext"; return "active"; }
function warn(t) {
  const c = cohOf(t.cohort), r = [], s0 = statBase(t);
  if (s0.attPct != null && s0.attPct < CONFIG.attThreshold) r.push(`Attendance ${s0.attPct}%`);
  const abs10 = t.days.slice(-10).filter((d, j) => attAt(t, t.days.length - Math.min(10, t.days.length) + j) === "A").length; if (abs10 >= 2) r.push(`${abs10} absences in 10 days`);
  if (t.days.length >= 10) { const rate = a => pct(a.filter(d => ["d", "f", "k"].includes(d.st)).length, a.length); const drop = rate(t.days.slice(0, -5)) - rate(t.days.slice(-5)); if (drop >= 25) r.push(`On-time down ${drop} pts`); }
  EVALS.forEach(e => { if (evPass(t, e.k) === false) r.push(`${e.short} not yet passed`); });
  const lr = rideSum(t).sub.slice(-2); if (lr.length === 2 && lr.every(x => !x.ok)) r.push("Last 2 field visits below standard");
  if (live(c) && t.today && t.today.items && !t.today.act) r.push("No lesson activity today");
  return r;
}
function statBase(t) {
  const ds = t.days, att = ds.map((d, i) => attAt(t, i)), cnt = k => att.filter(a => a === k).length, base = att.filter(a => a !== "E").length;
  return { attPct: base ? pct(base - cnt("A"), base) : null, abs: cnt("A"), lateIn: cnt("L") };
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
const STAT = { ok: ["t", "On track"], risk: ["a", "At risk"], behind: ["r", "Behind"], grad: ["g", "Graduated"], ext: ["x", "Extended"], moved: ["x", "Moved cohort"], exit: ["r", "Exited"] };
const live = c => !c.fin && !c.off;
const pctS = v => v == null ? "—" : v + "%", lowA = v => v != null && v < CONFIG.attThreshold;
/* daily status — the first thing you see for every trainee */
function today(t) {
  const c = cohOf(t.cohort); if (!isActive(c) || !live(c) || exitOf(t) || S.move[t.id]) return null;
  const a = attOf(t), it = t.today.items;
  if (S.att[t.id] === "A" || (attTaken(t) && a === "A")) return { k: "abs", l: "Absent", c: "r" };
  if (!it) { const ty = dayType(c.cw, c.cd).type; return { k: "field", l: ty === "chk" ? "Checkpoint day" : ty === "ride" || ty === "disp" ? "On a field visit" : dLab(c.ci).includes("Graduation") ? "Graduation" : "In lab", c: "t" }; }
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
    out.push({ id: t.id + "-" + e.k, t, c, e, d, group: e.group, state: d.state === "released" ? "done" : d.noAtt ? (d.mk ? "mk" : "noatt") : d.state, flag: d.done && d.pass === false });
  })));
  return out;
}
const wkDue = () => activeC().filter(x => !x.fin && lastWeek(x) >= 1 && !(S.wk[x.id + "-" + lastWeek(x)] || {}).shared).length;
const pendingN = g => evalItems(g).filter(x => x.state !== "done" && x.state !== "mk").length;
/* ---------- coaching alerts ---------- */
function alerts() {
  const out = [];
  scoped().forEach(t => { if (life(t) !== "active") return; const s = stat(t), c = cohOf(t.cohort);
    if (s.open) { const bi = t.days.map((d, i) => [d, i]).filter(([d]) => d.st === "b").pop(); const dI = bi ? bi[1] : c.ci - 1;
      out.push({ id: t.id + "-beh", t, title: `${s.open} item${s.open > 1 ? "s" : ""} behind`, text: `${first(t.name)} hasn't finished ${s.open} lesson${s.open > 1 ? "s" : ""} from ${WDi(dI)} (${fs(c.plan[dI])}).`, day: WDi(dI), n: s.open, tpl: 0 }); }
    const abs = t.days.slice(-3).filter((d, j) => attAt(t, t.days.length - Math.min(3, t.days.length) + j) === "A").length + (attOf(t) === "A" ? 1 : 0);
    if (abs) out.push({ id: t.id + "-abs", t, title: "Missed a session", text: `${first(t.name)} was marked absent ${abs}× in the last few days.`, day: "a recent", n: abs, tpl: 2 });
    EVALS.forEach(e => { if (evPass(t, e.k) === false && evData(t, e.k).retakeLeft) out.push({ id: t.id + "-f" + e.k, t, title: `${e.short} · not yet passed`, text: `${first(t.name)} didn't pass the ${e.title}. The retake opens on ${fd(nextDay(c))}.`, day: "", n: 0, tpl: 3 }); });
    const lr = rideSum(t).sub.slice(-1)[0]; if (lr && !lr.ok && lr.i >= c.ci - 3) out.push({ id: t.id + "-rd" + lr.i, t, title: "Field visit below standard", text: `${c.mentor} rated ${first(t.name)}'s field visit on ${fd(lr.date)} below standard (avg ${lr.avg.toFixed(1)} / 5).`, day: fd(lr.date), n: 0, tpl: 4 });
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
const HC = { d: ["d", "Complete"], l: ["d", "Complete"], b: ["b", "Not complete · behind"], f: ["f", "Field visit day"], k: ["k", "Checkpoint"], ab: ["ab", "Absent"] };
const LEGEND = `<div class="lg"><span><i style="background:#34b38a"></i>Complete</span><span><i style="background:#e06464"></i>Not complete (behind)</span><span><i style="background:#cfe6f5"></i>Field day</span><span><i style="background:#ffe9a8"></i>Checkpoint</span><span><i style="background:repeating-linear-gradient(135deg,#e06464 0 3px,#f08a8a 3px 6px)"></i>Absent</span><span><i style="background:#bfe3dc"></i>Today</span></div>`;
const FEED = FEEDBACK_TEMPLATES;
/* metric glossary — every number on screen says what it means */
const DEF = {
  ontime: ["Complete", "share of lessons finished so far; anything still open counts as not complete."],
  att: ["Attendance", "days present or late ÷ training days so far."],
  prog: ["Till date", "how much of the 9-week, 45-day program is complete."],
  open: ["Carried over", "lessons still open from an earlier day."],
  
  exAvg: ["Exam avg", "average of the Safety Competency Check and Capstone scores so far."],
  behind: ["Behind", "has lessons still open from an earlier day."],
  risk: ["At risk", "nothing open, but 2+ warning signs (attendance under 90%, on-time dropping, checkpoint below pass)."],
  ok: ["On track", "nothing open and no warning signs."],
  scc: ["Safety check", "average exam score on the Safety Competency Check and the share who passed your evaluation (exam 80%+ and demonstration)."],
  cap: ["Capstone", "share who passed both the written and the practical evaluation."],
  ride: ["Visit avg", "the mentor's submitted evaluations of every field visit, averaged across the 8 field visit criteria, out of 5 (standard 3)."],
  proj: ["Projected", "trainees on course to graduate on time (on track, or at most 2 lessons behind)."],
  outcome: ["Outcome", "projected graduates for active cohorts; actual graduates for finished ones."],
  today: ["Today", "progress on today's self-paced lessons."],
  atttoday: ["Attendance today", "your mark for today — shown once you take attendance."],
  rate: ["Rate", "days present or late ÷ training days."],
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
  "Visit avg": "Mentor's submitted field visit evaluations, out of 5; standard is 3.",
  "Field visits evaluated": "Field visits the mentor has evaluated ÷ field visits the trainees actually took.",
  "With the mentor": "Field visits taken but not evaluated yet. Due by the end of the next training day.",
  "Below standard": "Submitted field visit evaluations with an average under 3 or any criterion at 1.",
  "Projected graduates": "On course to graduate on time if nothing changes.",
  "Graduated": "Completed every requirement and received a certificate.",
  "Ready to graduate": "Meet all five requirements, including every field visit evaluated by the mentor.",
  "Active cohorts": "In training — led or covered by you. Click to list only these.",
  "Graduating soon": "In Week 9 — graduation within the next 5 training days.",
  "Needs attention": "Under 80% projected to graduate, attendance under the threshold, or 4+ trainees behind.",
  "Ready to archive": "Graduated and closed, not archived yet. Archive to clear them from daily views.",
  "Archived": "Read-only history — kept for reports and comparison.",
  "Moved / extended": "Continuing with a later cohort or on a catch-up plan.",
  "Exited": "Left the program before graduating; access deactivated.",
  "On course": "Nothing failed so far — the rest of the checks open later in the program.",
  "Something to fix": "At least one requirement already not met — see What's left.",
  "Not ready": "Missing at least one requirement — What's left shows the next step.",
  "Extended": "No suitable later cohort — continuing on a catch-up (extension) plan.",
  "Exits": "Trainees who left before graduating; their access is deactivated.",
  "Attrition rate": "Share of enrolled trainees who left the program.",
  "Voluntary": "Left by choice (resigned, personal, relocation, medical).",
  "Average exit week": "On average, the program week in which trainees leave."
};
const sbox = (k, v, d, cls = "") => `<div><span>${k}</span><b class="${cls}">${v}</b><small>${d}</small></div>`;
const nextDay = c => c.plan[Math.min(44, c.off ? c.ci : c.ci + 1)];
const fill = (s, a) => s.replace("{first}", first(a.t.name)).replace("{n}", a.n || 1).replace("{day}", a.day || "an earlier day").replace("{next}", fd(nextDay(cohOf(a.t.cohort))));
/* ---------- routing / shell ---------- */
const FLOW = [["#/today", "Today"], ["#/trainees", "Trainees · daily status"], ["#/trainee/FF-DAL-2611-1", "Trainee · progress till date"], ["#/attendance", "Attendance"], ["#/coaching", "Coaching"], ["#/checkpoints", "Program checkpoints"], ["#/visits", "Field visits · mentor updates"], ["#/weekly", "Weekly performance card"], ["#/cohorts", "Cohorts · cover another"], ["#/graduation", "Graduation & exits"], ["#/schedule", "Schedule & program plan"], ["#/resources", "Resources"], ["#/insights", "Insights & reports"], ["#/uploads", "Uploads & automation"], ["#/newcohort", "Create a cohort"], ["#/setup/FF-DAL-2701", "Upcoming cohort · set-up"], ["#/cover", "Cover & access"], ["#/pv/home", "Trainee view · preview"], ["#/access", "Trainee sign-in · temporary IDs"], ["#/login", "Sign-in demo · first login"]];
function parse() { const p = (location.hash || "#/flow").replace(/^#\//, "").split("/"); return { r: p[0] || "flow", a: p[1], b: p[2] }; }
function nav(h) { if (location.hash === h) render(); else location.hash = h; }
let openDD = null, q = "";
function shell(r, body) {
  const pP = pendingN("prog"), pR = unseenN(), al = openAlerts().length, attP = scopeC().filter(x => live(x) && isActive(x) && !S.attLocked[x.id]).length;
  const gradToday = activeC().filter(c => c.ci === 44).length;
  const upN = upcoming().length, covN = COH.filter(c => isActive(c) && covering(c)).length;
  const G = [["", "", [["home", "Today", "today", ""]]],
    ["run", "RUN TRAINING", [["users", "Trainees", "trainees", ""], ["badge", "Attendance", "attendance", attP ? `<span class="cnt">${attP}</span>` : ""], ["msg", "Coaching", "coaching", al ? `<span class="cnt">${al}</span>` : ""], ["cal", "Schedule", "schedule", ""]]],
    ["ass", "ASSESS", [["shield", "Checkpoints", "checkpoints", pP ? `<span class="cnt t">${pP}</span>` : ""], ["ride", "Field visits", "visits", pR ? `<span class="cnt t">${pR}</span>` : ""], ["chart", "Weekly cards", "weekly", wkDue() ? `<span class="cnt t">${wkDue()}</span>` : ""]]],
    ["coh", "COHORTS", [["layers", "All cohorts", "cohorts", upN ? `<span class="cnt t" title="Upcoming cohorts you set up">${upN}</span>` : ""], ["lock", "Trainee sign-in", "access", (() => { const n = tmpRows().filter(needsAct).length; return n ? `<span class="cnt">${n}</span>` : ""; })()], ["users", "Cover & access", "cover", covN ? `<span class="cnt t">${covN}</span>` : ""], ["cap", "Graduation & exits", "graduation", gradToday ? `<span class="cnt t">${gradToday}</span>` : ""]]],
    ["lib", "TOOLS", [["file", "Resources", "resources", ""], ["bulb", "Insights & reports", "insights", ""], ["up", "Uploads & automation", "uploads", ""]]]];
  const on = { rides: "visits", trainee: "trainees", cohort: "cohorts", setup: "cohorts", newcohort: "cohorts", exits: "graduation", plan: "schedule", reports: "insights" }[r] || r;
  const navc = S.navc || {};
  const navh = personaSw("instructor") + G.map(([k, g, it]) => { const has = it.some(x => x[2] === on), shut = !!navc[k] && !has, sum = it.map(x => x[3]).join("");
    return `${g ? `<div class="ml mlg" data-act="navg" data-g="${k}" title="${shut ? "Show" : "Hide"} ${g.toLowerCase()}"><span>${g}</span>${shut && sum ? '<i class="mdot"></i>' : ""}<span class="mch ${shut ? "" : "op"}">${ic("chev", 12)}</span></div>` : '<div class="ml0"></div>'}${shut ? "" : `<div class="nav">${it.map(([i, l, h, x]) => `<div class="nl ${on === h ? "on" : ""}" data-act="go" data-to="#/${h}" ${h === "newcohort" ? 'data-nw="1"' : ""}>${ic(i)}<span>${l}</span>${x}</div>`).join("")}</div>`}`; }).join("");
  const act = activeC(), done = myC().filter(c => cst(c) === "completed");
  const leadL = act.filter(c => c.mine !== false), covL = act.filter(c => c.mine === false), o = (c, x) => `<option value="${c.id}" ${S.coh === c.id ? "selected" : ""}>${c.id} · ${LOC(c)} · W${c.cw} D${c.cd}${x}</option>`;
  const opts = `${act.length ? `<option value="ALL" ${S.coh === "ALL" ? "selected" : ""}>All my cohorts · ${act.reduce((a, c) => a + inC(c).length, 0)} trainees</option>${leadL.length ? `<optgroup label="Leading · ${leadL.length}">${leadL.map(c => o(c, coveredBy(c) ? " · covered by " + first(coveredBy(c).by) : "")).join("")}</optgroup>` : ""}${covL.length ? `<optgroup label="Covering · ${covL.length}">${covL.map(c => o(c, " · until " + fs(new Date(covering(c).to + "T00:00")))).join("")}</optgroup>` : ""}` : `<option value="NONE" selected>No active cohort</option>`}${done.length ? `<optgroup label="Completed">${done.map(c => `<option value="${c.id}" ${S.coh === c.id ? "selected" : ""}>${c.id} · graduated</option>`).join("")}</optgroup>` : ""}`;
  return `<div class="app"><aside class="sb"><div class="brand" data-act="go" data-to="#/flow">${GLOBE}<div><b>Fiber Academy</b><small>INSTRUCTOR</small></div></div>${navh}
<div class="me"><div class="a">${ME.ini}</div><div><b>${ME.name}</b><small>${ME.role} · ${act.length ? [...new Set(act.map(LOC))].join(", ") : "no active cohort"}</small></div></div></aside>
<div class="main"><div class="top"><div class="cohsel">${ic("users")}<select id="cohsel">${opts}</select><span class="ib s" data-act="go" data-to="#/cover" title="Cover &amp; access">${ic("users")}</span></div><div class="srch">${ic("search")}<input id="gq" placeholder="Find a trainee (any cohort)" autocomplete="off" value="${esc(q)}">${q ? srchRes() : ""}</div>
<div class="tr"><span class="btn xs tnew" data-act="newcoh" title="Set up a new cohort">${ic("plus")}New cohort</span><span class="ib" data-act="dd" data-v="n">${ic("bell")}${S.notifs ? '<i class="dot"></i>' : ""}</span><span class="av0">${ME.ini}</span>${openDD === "n" ? notifs() : ""}</div></div>
<div class="sc" id="sc"><div class="wrap" id="wrap">${body}</div></div></div></div>`;
}
function srchRes() { const k = q.toLowerCase(), l = myC().flatMap(c => c.trainees).filter(t => t.name.toLowerCase().includes(k) || idOf(t).toLowerCase().includes(k)).slice(0, 8); return `<div class="srch-res">${l.map(t => `<div class="dd-item" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 28)}<div style="flex:1"><b>${t.name}</b><span>${t.cohort} · ${idOf(t)} · ${STAT[stat(t).status][1]}${cst(cohOf(t.cohort)) === "archived" ? " · archived" : ""}</span></div></div>`).join("") || '<div class="empty">No match</div>'}</div>`; }
function notifs() { const a = openAlerts().slice(0, 4), pp = pendingN("prog"), pr = unseenN(), g = activeC().filter(c => c.ci === 44);
  return `<div class="dd-panel"><div class="hdr">Notifications</div>${g.map(c => `<div class="dd-item" data-act="go" data-to="#/graduation" data-gc="${c.id}"><span class="ico">${ic("cap")}</span><div><b>${c.id} graduates today</b><span>${c.trainees.filter(ready).length} of ${c.trainees.length} ready</span></div></div>`).join("")}${pp ? `<div class="dd-item" data-act="go" data-to="#/checkpoints"><span class="ico">${ic("shield")}</span><div><b>${pp} checkpoint evaluations waiting</b><span>Rate the fixed parameters, then release</span></div></div>` : ""}${pr ? `<div class="dd-item" data-act="go" data-to="#/visits"><span class="ico">${ic("ride")}</span><div><b>${pr} new mentor updates</b><span>Field visits logged and field visit evaluations submitted</span></div></div>` : ""}${a.map(x => `<div class="dd-item" data-act="open" data-id="${x.t.id}">${av(x.t.name, 30)}<div><b>${x.t.name} · ${x.title}</b><span>${x.t.cohort}</span></div></div>`).join("")}</div>`; }
function crumbs(p) { return `<div class="bc">${p.map(([h, t], i) => (i ? '<span class="m">›</span>' : "") + (h ? lnk(h, t) : `<b>${t}</b>`)).join("")}</div>`; }
/* ================= SCREENS ================= */
function vFlow() {
  const d = ["Today's status for every trainee first", "Daily status board, list and progress grid", "Full 9-week journey, scores, attendance", "One pass: everyone starts as Present", "Automatic alerts with ready-to-send messages", "Rate fixed parameters, then release; sent to managers", "Mentor evaluates every field visit — you view and follow up", "End-of-week card, shared with managers", "Your cohorts; cover another one for a few days", "Graduate, move to another cohort, or record an exit", "Calendar of your sessions + the 9-week plan", "Every programme material, with or without a cohort", "Cohort comparison, trends and auto-drafted reports", "Bulk uploads and automations", "You set it up and you are the primary instructor", "Checklist, holidays and trainees, editable until Day 1", "Your cohorts stay yours while you cover; past covers stay view-only", "See how trainees complete lessons and how the program flows — never counted", "New hires without any account: temporary ID, one-time password, link employee ID later", "What people see at sign-in: temp ID, company account, role choice, linking"];
  return `<div class="hd"><div><div class="h1">Fiber Academy · instructor prototype</div><div class="sub">${ME.name} · ${ME.site} · ${activeC().length} active cohorts (${activeC().reduce((a, c) => a + c.trainees.length, 0)} trainees), 1 completed, 1 archived · Today is <b>${fd(TODAY)}</b>.</div></div><div class="r">${btn(ic("play") + "Start walkthrough", "go", 'data-to="#/today"')}</div></div>
<div class="notice t">${ic("bolt")}<span><b>Daily status up front, full history on drill-down.</b> Progress, lateness and alerts are calculated from lesson activity; attendance takes one pass (everyone starts as Present); exam scores and attendance sheets can be bulk-uploaded. Field visit evaluations come only from the mentor.</span></div>
<div class="c v12">${ct("star", "What's new in v20")}<div class="v12g">${[
  ["ride", "Field visits", "Ride-alongs are now called field visits across the instructor portal, as in the trainee portal.", "#/visits"],
  ["cap", "Trainee view · preview", "See how a trainee completes lessons and how the program flows, in a sample run. Nothing is saved or counted.", "#/pv/home"],
  ["shield", "Field visit criteria", "The mentor's 8 RIDE criteria and the related course names are now field visit criteria and field visit courses.", "#/visits"]].map(([i, b, t, h]) => `<div class="v12i" data-act="go" data-to="${h}"><span class="ico">${ic(i)}</span><div><b>${b}</b><span>${t}</span></div></div>`).join("")}</div></div>
<div class="c v12">${ct("star", "What's new in v16")}<div class="v12g">${[
  ["plus", "Create a cohort", "You set it up and you're the primary instructor: dates, template, trainees.", "#/newcohort"],
  ["cal", "Upcoming cohort set-up", "Checklist and trainee list, editable until Day 1.", "#/setup/FF-DAL-2701"],
  ["users", "Cover & access", "Covering never removes your own cohorts. Past covers stay view-only.", "#/cover"],
  ["cap", "Trainee view", "Switch persona to see how a trainee completes lessons (sample run, not counted).", "#/pv/home"]].map(([i, b, t, h]) => `<div class="v12i" data-act="go" data-to="${h}"><span class="ico">${ic(i)}</span><div><b>${b}</b><span>${t}</span></div></div>`).join("")}</div></div>
<div class="c v12">${ct("bolt", "What's new in v12", `<span class="m small">Switch the demo date in the bar at the bottom to see each case</span>`)}<div class="v12g">${[
  ["ride", "Every field visit is evaluated by the mentor", "No weekly windows, no minimum number of field visits. You only view — scores appear once the mentor submits.", "#/visits"],
  ["cal", "Holidays & weekends", "Thanksgiving / Christmas show a no-training state with the resume date. Try <b>Thu, Nov 26</b>.", "#/today"],
  ["shield", "Checkpoint edge cases", "No attempt / not assessed, make-up, retake loop, final (read-only) results, released by.", "#/checkpoints"],
  ["chart", "Weekly cards", "Share only after the week's last training day closes; holiday chips; moves and exits.", "#/weekly"],
  ["badge", "Temp-ID trainees", "TMP- IDs with a Temporary ID tag, searchable; no-manager trainees are skipped when sharing.", "#/trainee/FF-DAL-2611-17"],
  ["cap", "Graduated & exited", "Results final, feedback closed, certificate shows the right year.", "#/graduation"]].map(([i, b, t, h]) => `<div class="v12i" data-act="go" data-to="${h}"><span class="ico">${ic(i)}</span><div><b>${b}</b><span>${t}</span></div></div>`).join("")}</div></div>
<div class="flowgrid">${FLOW.map((f, i) => `<div class="fstep" data-act="go" data-to="${f[0]}"><div class="n">${i + 1}</div><b>${f[1]}</b><span>${d[i]}</span></div>`).join("")}</div>`;
}
/* ---- holiday / weekend: no training for the cohort today (dayContext) ---- */
const offBanner = (c, extra = "") => `<div class="notice hol">${ic("cal")}<span><b>${c.offName} · no training for ${c.id}</b> — resumes ${fd(c.plan[c.ci])} (${WDi(c.ci)} · ${dTitle(c.ci)}).${extra ? " " + extra : ""}</span></div>`;
const offBanners = (extra) => scopeC().filter(c => c.off && isActive(c)).map(c => offBanner(c, extra)).join("");
/* ---- daily status board (shared by Today + Trainees) ---- */
function dayBoard(ts, clickable) {
  const T = ts.map(t => [t, today(t)]).filter(x => x[1]), N = T.length;
  const n = k => T.filter(([, s]) => (k === "abs" ? ["abs", "exc"] : [k]).includes(s.k)).length, carry = T.filter(([t]) => openItems(t)).length;
  const items = [...new Set(scopeC().filter(live).map(c => dItems(c.ci)))].filter(Boolean);
  const tiles = [
    ["done", "Finished today", n("done"), "g", "okc", `Completed all ${items.length === 1 ? items[0] : "of today's"} self-paced lessons planned for today.`],
    ["prog", "In progress", n("prog"), "t", "clock", "Opened today's lessons but haven't finished all of them yet."],
    ["ns", "Not started", n("ns"), "a", "play", "No lesson opened yet today — may need a nudge."],
    ["field", "In lab or on a field visit", n("field"), "t", "lab", "No self-paced work today; with you in the lab or with their mentor."],
    ["abs", "Absent", n("abs"), "r", "badge", "Marked absent in today's attendance."],
    ["carry", "Carrying over work", carry, "r", "warn", "Still have lessons open from an earlier day (behind)."]];
  return `<div class="dboard">${tiles.map(([k, l, v, c, i, d]) => `<div class="dbt ${c} ${S.tday === k ? "on" : ""}" ${clickable ? `data-act="tday" data-v="${k}"` : `data-act="tdaygo" data-v="${k}"`} title="${d}"><div class="dbh"><span class="ico">${ic(i)}</span><b>${v}<small> / ${N}</small></b></div><div class="dbl">${l}</div><p>${d}</p></div>`).join("")}</div>`;
}
/* ---- Today ---- */
function vToday() {
  const ts = scoped(), c = curC(), all = S.coh === "ALL", T = ts.filter(t => today(t));
  const pP = pendingN("prog"), pR = unseenN(), al = openAlerts(), noAtt = scopeC().filter(x => live(x) && isActive(x) && !S.attLocked[x.id]), offC = scopeC().filter(x => x.off && isActive(x));
  const overR = scopeC().filter(isActive).flatMap(x => inC(x).flatMap(t => rideSum(t).over));
  const acts = [];
  activeC().filter(x => x.ci === 44).forEach(x => acts.push(["cap", `${x.id} graduates today`, `${x.trainees.filter(ready).length} of ${x.trainees.length} meet every requirement · see the checklist for what's blocking the rest`, btn(ic("cap") + "Open graduation", "go", `data-to="#/graduation" data-gc="${x.id}"`, "xs"), false]));
  if (noAtt.length) acts.push(["badge", `Attendance not taken yet · ${noAtt.map(x => x.id).join(", ")}`, S.auto.prefill ? "Everyone starts as Present — mark anyone late or absent (with a short note), then confirm. Takes under a minute." : "Mark each trainee present, late or absent, then confirm.", btn("Take attendance", "go", 'data-to="#/attendance"', "xs"), true]);
  if (pP) acts.push(["shield", `${pP} program checkpoint evaluation${pP > 1 ? "s" : ""} to complete`, "Practicals and exams waiting for your ratings on the fixed parameters. Nothing is released until you submit.", btn("Evaluate", "go", 'data-to="#/checkpoints"', "xs"), false]);
  if (pR) acts.push(["ride", `${pR} new mentor update${pR > 1 ? "s" : ""} on field visits`, "Field visits logged and field visit evaluations submitted by mentors. Review and follow up with trainees where needed.", btn("Review", "go", 'data-to="#/visits"', "xs"), false]);
  if (overR.length) acts.push(["clock", `${plural(overR.length, "field visit evaluation")} overdue with the mentor`, "Mentors evaluate every field visit by the end of the next training day. You can send a reminder.", btn("View", "rtabgo", 'data-v="evals"', "xs"), false]);
  scopeC().filter(x => !x.fin && isActive(x) && lastWeek(x) >= 1 && !(S.wk[x.id + "-" + lastWeek(x)] || {}).shared).forEach(x => acts.push(["chart", `Week ${lastWeek(x)} card for ${x.id} not shared yet`, "The week has closed. Review the performance card and share it with managers.", btn("Open card", "go", 'data-to="#/weekly"', "xs"), false]));
  if (al.length) acts.push(["msg", `${al.length} coaching alert${al.length > 1 ? "s" : ""}`, "Trainees who are behind, missed a session or scored below the pass mark — each has a suggested message", btn(ic("send") + "Nudge all behind", "nudgeall", "", "xs") + btn("Open", "go", 'data-to="#/coaching"', "xs gh"), true]);
  if (!acts.length) acts.push(["okc", "You're all caught up", "Nothing needs your attention right now", "", false]);
  const actH = acts.map(([i, t, s, b, hi]) => `<div class="act ${hi ? "hi" : ""}"><span class="ico ${hi ? "red" : ""}">${ic(i)}</span><div class="rm"><b>${t}</b><span>${s}</span></div><div style="display:flex;gap:6px">${b}</div></div>`).join("");
  // today's sessions, one per cohort in scope
  const sess = scopeC().filter(x => !x.fin).map(x => { if (x.off) return `<div class="sess off"><div class="ss-l"><span class="chipw ghost">${ic("cal")}${x.id} · ${x.offName}</span><div class="h2" style="margin-top:8px">No training today</div><p class="sub" style="margin-top:2px">Next: <b>${dTitle(x.ci)}</b> on ${fd(x.plan[x.ci])} (${WDi(x.ci)}).</p></div><div class="ss-r"><div class="big" style="font-size:18px">${fs(x.plan[x.ci])}</div><span class="m small">training resumes</span></div></div>`; const lab = dLab(x.ci), it = dItems(x.ci), tt = x.trainees.filter(t => today(t)), fin = tt.filter(t => today(t).k === "done").length;
    return `<div class="sess"><div class="ss-l"><span class="chipw">${ic("cal")}${x.id} · ${WD(x.cw, x.cd)}</span><div class="h2" style="margin-top:8px">${dTitle(x.ci)}</div><p class="sub" style="margin-top:2px">${lab ? `<b>${lab}</b> — you're running it.` : "Self-paced day — no session for you."} ${WEEK_INFO[x.cw][1]}</p><div style="margin-top:8px">${btn(ic("file") + `Materials (${materialsFor(x.ci).length})`, "mats", `data-c="${x.id}" data-i="${x.ci}"`, "xs gh")}</div></div>
<div class="ss-r">${it ? `<div class="big">${pct(fin, tt.length)}%</div><span class="m small">of trainees finished all ${it} of today's lessons</span>${bar(pct(fin, tt.length))}` : (S.attLocked[x.id] ? `<div class="big">${tt.filter(t => ["P", "L"].includes(attOf(t))).length}<small>/${tt.length}</small></div><span class="m small">marked present or late</span>` : `<div class="big" style="font-size:18px">Not taken</div><span class="m small">attendance for today</span>`)}</div></div>`; }).join("");
  const watch = ts.filter(t => life(t) === "active").map(t => [t, stat(t)]).filter(([, s]) => s.status !== "ok").sort((a, b) => b[1].open - a[1].open || b[1].warn.length - a[1].warn.length).slice(0, 8).map(x => x[0]);
  return `<div class="hd"><div><div class="h1">Good morning, <em>${first(ME.name)}</em></div><div class="sub">${fd(TODAY)} · ${all ? `All ${activeC().length} active cohorts · ${T.length} trainees in training today` : c.off ? `${c.id} · ${c.offName} · no training` : `${c.id} · ${WD(c.cw, c.cd)} · ${WEEK_INFO[c.cw][0]}`}</div></div></div>
${coverNotices()}${T.length ? offBanners("No attendance, lessons or field visits today.") : ""}${T.length || !offC.length ? `<div class="c">${ct("clock", "Daily status", `<span class="m small">Updated from lesson activity · click a tile to see who</span>`)}${dayBoard(ts, false)}</div>` : `<div class="c holhero"><div class="hh-ic">${ic("cal", 30)}</div><div><div class="eyebrow">${fd(TODAY)}</div><div class="h2">${offC[0].offName} — no training today</div><p class="sub">Daily status, attendance and field visit days resume on <b>${fd(offC[0].plan[offC[0].ci])}</b>. Nothing is counted against trainees for today.</p></div></div>`}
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
  if (i === c.ci && live(c)) { const p = t.today.items ? pct(t.today.done, t.today.items) : null; return `<div class="hc t" data-act="open" data-id="${t.id}" title="Today${p != null ? " · " + p + "%" : ""}">${dense ? "" : p != null ? p + "%" : ""}</div>`; }
  const ex = exitOf(t); if (ex && i > ex.i) return `<div class="hc xo" title="${fs(c.plan[i])} · after exit"></div>`;
  if (i >= c.ci) return `<div class="hc u" title="${fs(c.plan[i])} · upcoming"></div>`;
  const d = t.days[i], a = attAt(t, i), st = a === "A" && (d.st === "f" || d.st === "d") ? "ab" : d.st, [cl, lb] = HC[st];
  return `<div class="hc ${cl}" data-act="dayinfo" data-id="${t.id}" data-i="${i}" title="${WDi(i)} · ${fs(c.plan[i])} · ${lb}${d.open ? " · " + d.open + " open" : ""} · ${{ P: "present", L: "late", A: "absent", E: "visit cancelled" }[a]}${noteAt(t, i) ? " · " + noteAt(t, i) : ""}">${dense ? "" : d.st === "b" ? d.open : a === "A" ? "A" : a === "L" ? "L" : ""}</div>`;
}
const rangeSeg = () => `<div class="seg">${[["byweek", "By week"], ["week", "This week"], ["10", "Last 10 days"], ["all", "Till date"]].map(([k, l]) => `<span class="${S.range === k ? "on" : ""}" data-act="range" data-v="${k}">${l}</span>`).join("")}</div>`;
/* ---- Trainees ---- */
function vTrainees() {
  const fin = scopeC().every(c => c.fin);
  let list = scoped().map(t => [t, stat(t), today(t)]);
  const cnt = k => list.filter(([, s]) => k === "all" || s.status === k).length;
  if (S.tf !== "all") list = list.filter(([, s]) => s.status === S.tf);
  if (S.tday !== "all") list = list.filter(([t, , d]) => S.tday === "carry" ? openItems(t) : d && (S.tday === "abs" ? ["abs", "exc"].includes(d.k) : d.k === S.tday));
  if (S.tq) list = list.filter(([t]) => (t.name + " " + idOf(t)).toLowerCase().includes(S.tq.toLowerCase()));
  const TO = { abs: 0, ns: 1, prog: 2, field: 3, exc: 4, done: 5 }, ord = { behind: 0, risk: 1, ok: 2, ext: 3, moved: 3, grad: 4, exit: 5 };
  const sorters = { today: (a, b) => (a[2] ? TO[a[2].k] : 9) - (b[2] ? TO[b[2].k] : 9) || b[1].open - a[1].open, status: (a, b) => ord[a[1].status] - ord[b[1].status] || b[1].open - a[1].open, name: (a, b) => a[0].name.localeCompare(b[0].name), prog: (a, b) => a[1].prog - b[1].prog, att: (a, b) => (a[1].attPct ?? 101) - (b[1].attPct ?? 101) };
  list.sort(sorters[S.sort] || sorters.today);
  const per = 15, pages = Math.max(1, Math.ceil(list.length / per)); if (S.page > pages) S.page = pages;
  const page = list.slice((S.page - 1) * per, S.page * per), selN = Object.keys(S.sel).filter(k => S.sel[k]).length, allOn = page.length && page.every(([t]) => S.sel[t.id]);
  const H = (k, t, cls = "") => `<span class="sortable ${cls}" data-act="sort" data-v="${k}">${t}${S.sort === k ? " ▾" : ""}</span>`;
  const rows = page.map(([t, s, d]) => { const a = attOf(t);
    return `<div class="tr2 ${S.sel[t.id] ? "sel" : ""}" data-act="open" data-id="${t.id}"><span data-act="selone" data-id="${t.id}">${chk(S.sel[t.id])}</span><div class="nm">${av(t.name)}<div style="min-width:0"><span style="display:block">${t.name}</span><small class="m" style="font-weight:600">${S.coh === "ALL" ? t.cohort + " · " : ""}${idH(t)}</small></div></div>
<div>${d ? `${pill(d.c, d.l)}${t.today.items ? `<div style="margin-top:5px">${bar(pct(t.today.done, t.today.items), d.k === "ns" ? "a" : "")}</div>` : ""}` : pill(STAT[s.status][0], STAT[s.status][1])}</div>
<div class="hide-sm">${d ? (attTaken(t) || S.att[t.id] ? `<span class="small ${["A", "?"].includes(a) ? "neg" : ""}" style="font-weight:700">${ATTL[a]}</span>` : '<span class="m small">Not taken</span>') : '<span class="m small">—</span>'}</div>
<div class="hide-xs">${s.open ? `<b class="neg">${s.open} open</b>` : '<span class="m">—</span>'}</div><div class="hide-sm">${bar(s.prog)}<span class="m small">${s.prog}% · att ${pctS(s.attPct)}</span></div><div class="hide-sm" style="text-align:right"><span class="lnk" data-act="go" data-to="#/trainee/${t.id}">Progress ${ic("chev")}</span></div></div>`; }).join("");
  const segs = [["all", "All"], ["behind", "Behind"], ["risk", "At risk"], ["ok", "On track"], ...(fin ? [["grad", "Graduated"], ["ext", "Extended"]] : []), ...(cnt("exit") ? [["exit", "Exited"]] : []), ...(cnt("moved") ? [["moved", "Moved"]] : [])].map(([k, l]) => `<span class="${S.tf === k ? "on" : ""}" data-act="filt" data-v="${k}">${l} · ${cnt(k)}</span>`).join("");
  return `<div class="hd"><div><div class="h1">Trainees</div><div class="sub">${fin ? "Final results for this cohort." : `Daily status for ${fd(TODAY)} first — open anyone for their full progress till date.`}</div></div><div class="r">${btn(ic("dl") + "Export", "csv", "", "gh")}</div></div>
${offBanners()}${fin || scopeC().every(c => c.off || c.fin) ? "" : `<div class="c" style="padding:14px 16px">${dayBoard(scoped(), true)}${S.tday !== "all" ? `<div style="margin-top:10px"><span class="lnk" data-act="tday" data-v="all">${ic("x")} Clear daily filter</span></div>` : ""}</div>`}
<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><div class="seg">${segs}</div><div class="cinput" style="margin-left:auto">${ic("search")}<input id="tq" placeholder="Name, employee ID or temp ID" value="${esc(S.tq)}"></div></div>
${selN ? `<div class="bulk">${selN} selected<span style="margin-left:auto"></span>${btn(ic("send") + "Send message", "bulkmsg", "", "xs")}${fin ? "" : btn("Mark present today", "bulkpresent", "", "xs gh")}${btn("Clear", "selclear", "", "xs gh")}</div>` : ""}
<div class="c" style="padding:12px"><div class="tlist"><div class="tr2 h"><span data-act="selpage">${chk(allOn)}</span>${H("name", "Trainee")}${H("today", fin ? "Result" : "Today")}<span class="hide-sm">Attendance today</span><span class="hide-xs">Carried over</span>${H("prog", "Till date", "hide-sm")}<span class="hide-sm"></span></div>${rows || '<div class="empty">No trainees match.</div>'}</div>
${defs(["today", "atttoday", "open", "prog", "behind", "risk"])}<div class="pager"><span class="m">${list.length} trainee${list.length === 1 ? "" : "s"}</span><span class="ib s ${S.page === 1 ? "dis" : ""}" data-act="pg" data-v="${S.page - 1}">${ic("chevl")}</span>${Array.from({ length: pages }, (_, i) => `<span class="pgn ${i + 1 === S.page ? "on" : ""}" data-act="pg" data-v="${i + 1}">${i + 1}</span>`).join("")}<span class="ib s ${S.page === pages ? "dis" : ""}" data-act="pg" data-v="${S.page + 1}">${ic("chev")}</span></div></div>
<div class="c">${ct("chart", "Progress grid", rangeSeg())}<div style="margin-top:12px">${S.range === "byweek" ? weekGrid(page.map(x => x[0])) : LEGEND + grid(page.map(x => x[0]), S.range)}</div><p class="m small" style="margin-top:8px;${S.range === "byweek" ? "display:none" : ""}">Each square is one training day. The number in a red square is how many lessons are still open from that day; "A" = absent, "L" = late. The last column is progress till date. Hover a cell for details. ${S.range === "all" ? "Till date shows every program day from Week 1." : "Switch to <b>Till date</b> for the whole program."}</p></div>`;
}
/* ---- quick view drawer ---- */
function drawer() {
  if (!S.drawer) return ""; const t = tr(S.drawer); if (!t) return ""; const s = stat(t), c = cohOf(t.cohort), d = today(t);
  const strip = t.days.slice(-10).map((x, k) => cell(t, c, t.days.length - Math.min(10, t.days.length) + k, false)).join("") + (live(c) ? cell(t, c, c.ci, false) : "");
  return `<div class="drawer" id="drawer"><div class="dh">${av(t.name, 44)}<div style="flex:1"><div class="h2">${t.name}</div><div class="m small">${t.cohort} · ${idH(t)} · ${c.fin ? "program complete" : c.off ? c.offName + " · no training" : WD(c.cw, c.cd)}</div></div><span class="ib s" data-act="closedr">${ic("x")}</span></div>
<div class="db">${exitOf(t) ? exitBanner(t, exitOf(t), false) : ""}${c.off && life(t) === "active" ? `<div class="tnow x"><b style="font-size:16px">${c.offName} · no training</b><div class="small" style="margin-top:4px">Resumes ${fd(c.plan[c.ci])}</div></div>` : d ? `<div class="tnow ${d.c}"><div class="lbl" style="margin:0">Today · ${dTitle(c.ci)}</div><div style="display:flex;align-items:center;gap:10px;margin-top:6px"><b style="font-size:18px">${d.l}</b><span style="margin-left:auto" class="small">${lastAct(t)}</span></div>${t.today.items ? `<div style="margin-top:8px">${bar(pct(t.today.done, t.today.items))}</div>` : ""}${s.open ? `<div class="small neg" style="margin-top:8px">+ ${s.open} item${s.open > 1 ? "s" : ""} carried over from earlier days</div>` : ""}</div>` : `<div class="tnow g"><b style="font-size:18px">${STAT[s.status][1]}</b></div>`}
<div class="mini">${sbox("Till date", s.prog + "%", "of the program done")}${sbox("Complete", s.ontime + "%", "lessons finished so far")}${sbox("Attendance", pctS(s.attPct), "days present or late", lowA(s.attPct) ? "neg" : "")}${sbox("Exam avg", s.exAvg != null ? s.exAvg + "%" : "—", "checkpoint exams")}</div>
<div><div class="lbl">Last 10 training days${live(c) ? " + today" : ""}</div><div class="strip" style="grid-template-columns:repeat(${Math.min(10, t.days.length) + (live(c) ? 1 : 0)},1fr)">${strip}</div></div>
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
      if (i < c.ci) { const x = t.days[i], a = attAt(t, i); cls = HC[a === "A" && (x.st === "f" || x.st === "d") ? "ab" : x.st][0]; lab = HC[cls][1]; sub = { P: "", L: "late in", A: "absent", E: "cancelled" }[a]; if (x.open) sub = x.open + " open"; }
      else if (i === c.ci && live(c)) { cls = "t"; lab = d ? d.l : "Today"; }
      return `<div class="jd hc ${cls}" data-act="dayinfo" data-id="${t.id}" data-i="${i}" title="${WDi(i)} · ${dTitle(i)}"><small>${DOW[dd.getDay()]} ${fs(dd)}</small><b>${lab}</b>${sub ? `<span>${sub}</span>` : ""}</div>`; }).join("")}<div class="jwp">${wp == null ? '<span class="m small">—</span>' : `<b>${wp}%</b><span class="m small">complete</span>`}</div></div>`; }).join("");
  const evList = () => PROG.map(e => { const d = evData(t, e.k);
    const right = !d ? `<span class="m small">${fs(c.plan[e.i])}</span>` : d.noAtt ? pill("a", d.mk ? "Make-up " + d.mk.on : e.kind === "exam" ? "No attempt" : "Not assessed") : d.state !== "released" ? pill(EVST[d.state][0], d.att > 1 ? "Attempt " + d.att + " · " + EVST[d.state][1].toLowerCase() : EVST[d.state][1]) : `${e.kind === "exam" ? `<b class="small">${d.best}%</b>` : ""} ${resPill(d)} ${mgrPill(t, e.k)}`;
    return `<div class="row ${d ? "clk" : ""}" ${d ? `data-act="evopen" data-id="${t.id}" data-k="${e.k}"` : ""}><span class="ico">${ic(e.kind === "exam" ? "shield" : "lab")}</span><div class="rm"><b>${e.title}</b><span>${WDi(e.i)}${d ? " · " + evInput(t, d) : " · upcoming"}${d && d.hist.length ? ` · attempt ${d.att}` : ""}</span></div>${right}</div>`; }).join("");
  const rs = rideSum(t), byW = [3, 6, 8, 9].map(w => [w, rs.all.filter(x => Math.floor(x.i / 5) + 1 === w)]).filter(x => x[1].length);
  const rideList = byW.length ? byW.map(([w, l]) => `<div class="rwk"><div class="lbl" style="margin:0">Week ${w}</div><div class="rchips">${l.map(x => `<span class="rchip ${rcls(x)}" data-act="rview" data-id="${t.id}" data-i="${x.i}" title="${esc(rtip(x))}"><small>${DOW[x.date.getDay()]} ${fs(x.date)}</small><b>${rlab(x)}</b></span>`).join("")}</div></div>`).join("") : `<div class="empty">${c.ci > RIDE_DAYS[0] ? "No field visits yet." : "First field visit: " + fd(c.plan[RIDE_DAYS[0]]) + " with " + c.mentor + "."}</div>`;
  const R = reqs(t), att = t.days.map((x, i) => attAt(t, i)), ac = k => att.filter(a => a === k).length;
  const laList = t.days.map((x, i) => [attAt(t, i), i]).filter(([a]) => a === "A" || a === "L");
  const msgs = S.sent.filter(m => m.tid === t.id).slice(-4).reverse().map(m => `<div class="bub"><b>You · ${m.when}</b>${esc(m.text)}</div>`).join("");
  const gradBtn = L === "grad" ? btn(ic("cap") + "Certificate", "cert", `data-id="${t.id}"`, "gh") : (!arch && c.ci >= 44 && ready(t)) ? btn(ic("cap") + "Graduate", "grad1", `data-id="${t.id}"`) : "";
  return `${crumbs([["#/trainees", "Trainees"], [null, t.name]])}
<div class="c phead">${av(t.name, 56)}<div style="flex:1;min-width:0"><div class="h1" style="font-size:22px">${t.name}</div><div class="sub" style="margin-top:2px">${idH(t)} · ${t.cohort} · ${c.site} · mentor ${c.mentor} · manager ${mgrN(t) || '<span class="amb">not assigned</span>'} · ${c.fin ? `program ended ${c.gradDateY}` : `${c.off ? c.offName + " · " : ""}${WD(c.cw, c.cd)} of 9 weeks · graduation ${c.gradDateY}`}</div><div class="chips" style="margin-top:8px">${pill(STAT[s.status][0], STAT[s.status][1])}${arch ? pill("x", "Archived cohort · read-only") : ""}${s.warn.map(w => pill("a", w)).join("")}</div></div>
<div class="r" style="display:flex;gap:8px;flex-wrap:wrap">${arch || X ? "" : btn(ic("send") + "Message", "msg1", `data-id="${t.id}"`, "gh") + (s.open ? btn("Nudge", "nudge1", `data-id="${t.id}"`, "gh") : "")}${gradBtn}${!arch && !X && L === "active" ? btn(ic("refresh") + "Move to cohort", "move1", `data-id="${t.id}"`, "gh") + btn(ic("logout") + "Record exit", "exitrec", `data-id="${t.id}"`, "gh dng") : ""}</div></div>
${moveOf(t) ? `<div class="notice t">${ic("refresh")}<span><b>Moved to ${moveOf(t).to}</b> · rejoins at Week ${moveOf(t).week} · ${MOVE_REASONS[moveOf(t).reason]} · progress carried over (${moveOf(t).prog}%)</span><div class="r">${btn("Undo", "moveundo", `data-id="${t.id}"`, "xs gh")}</div></div>` : ""}
${X ? exitBanner(t, X, !arch && isActive(c)) : ""}
<div class="g g12">
<div class="c">${ct("clock", "Today")}${d ? `<div class="tnow ${d.c}" style="margin:0"><div class="small" style="font-weight:700">${dTitle(c.ci)}</div><b style="font-size:20px;display:block;margin-top:4px">${d.l}</b>${t.today.items ? `<div style="margin-top:8px">${bar(pct(t.today.done, t.today.items))}</div><div class="small" style="margin-top:4px">${t.today.done} of ${t.today.items} items</div>` : ""}<div class="small" style="margin-top:6px">${lastAct(t)} · attendance ${attTaken(t) || S.att[t.id] ? ATTL[attOf(t)].toLowerCase() : "not taken yet"}</div></div>` : `<div class="empty">${L === "grad" ? "Graduated · " + c.gradDateY : L === "ext" ? "Extended · continuing on a catch-up plan" : L === "moved" ? "Moved to another cohort" : L === "exit" ? "Left the program · access deactivated" : c.off ? `${c.offName} · no training today — resumes ${fd(c.plan[c.ci])}` : "Program complete"}</div>`}</div>
<div class="c">${ct("trend", "Progress till date", `<span class="m small">${c.ci} of 45 training days</span>`)}<div class="stats6">${sbox("Program", s.prog + "%", "of the 9-week program complete")}${sbox("Complete", s.ontime + "%", "of lessons finished so far")}${sbox("Not complete", s.open, "lessons still open from earlier days (behind)", s.open ? "neg" : "")}${sbox("Attendance", pctS(s.attPct), "days present or late", lowA(s.attPct) ? "neg" : "")}${sbox("Exam avg", s.exAvg != null ? s.exAvg + "%" : "—", "Safety check and Capstone; pass 80%")}</div></div></div>
${weekCard(t)}${lessonCard(t)}
<div class="c">${ct("cal", "Full journey · every training day", LEGEND)}<div class="journey">${journey}</div><p class="m small" style="margin-top:8px">Click a day for details. Weekends and holidays are skipped.</p></div>
<div class="g g2"><div class="c">${ct("shield", "Program checkpoints", lnk("#/checkpoints", "All " + ic("chev")))}<div class="rows">${evList()}</div></div><div class="c">${ct("ride", "Field visit evaluations · by mentor", lnk("#/visits", "All " + ic("chev")))}<p class="sub" style="margin:-6px 0 10px">${c.mentor} evaluates every field visit. ${rs.rode.length ? `<b>${rs.sub.length} of ${rs.rode.length}</b> evaluated${rs.avg != null ? ` · avg <b>${rs.avg.toFixed(1)}</b> / 5` : ""}${rs.below.length ? ` · <span class="neg">${rs.below.length} below standard</span>` : ""}${rs.pend.length ? ` · ${rs.pend.length} with mentor` : ""}.` : ""} Scores show only after the mentor submits.</p>${rideList}${RLEG}</div></div><div class="g g2">
<div class="c">${ct("badge", "Attendance till date")}<div class="mini" style="grid-template-columns:repeat(3,1fr)">${sbox("Present", ac("P"), "days")}${sbox("Late", ac("L"), "days")}${sbox("Absent", ac("A"), "days", ac("A") ? "neg" : "")}</div><p class="m small" style="margin-top:8px">Rate ${pctS(s.attPct)} — present or late ÷ training days so far.</p>${laList.length ? `<div class="lbl" style="margin-top:12px">Late and absent · with notes</div><div class="rows">${laList.slice(-8).reverse().map(([a, i]) => `<div class="row"><span class="pill ${a === "A" ? "r" : "a"}">${ATTL[a]}</span><div class="rm"><b>${fd(c.plan[i])} · ${WDi(i)}</b><span>${esc(noteAt(t, i)) || "No note"}</span></div></div>`).join("")}</div>` : `<p class="m small" style="margin-top:10px">No late or absent days.</p>`}</div>
<div class="c">${ct("cap", "Graduation readiness", L === "grad" ? pill("g", "Graduated") : ready(t) ? pill("g", "Ready") : "")}<div class="rows">${R.map(([l, v, dt]) => `<div class="row">${tick(v)}<div class="rm"><b style="font-size:13px">${l}</b><span>${dt}</span></div></div>`).join("")}</div>${t.tempId && L !== "exit" ? `<div class="note" style="margin-top:10px">${ic("badge", 12)} <b>Identity not verified yet</b> (${t.tempId}). They can graduate; the certificate shows the employee ID once HR issues it.</div>` : ""}</div></div>
<div class="c">${ct("msg", "Messages from you")}${msgs || '<div class="m small">No messages yet.</div>'}</div>`;
}
/* ---- Attendance ---- */
function vAttendance() {
  const T = S.atab || "today", tabs = [["today", "Today"], ["live", "Live sessions"], ["ride", "Field visits"]].map(([k, l]) => `<span class="${T === k ? "on" : ""}" data-act="atab" data-v="${k}">${l}</span>`).join("");
  const head2 = `<div class="hd"><div><div class="h1">Attendance</div><div class="sub">You take attendance for your live sessions. <b>Today</b> is where you mark it; <b>Live sessions</b> shows the history. Field visit attendance is recorded by the mentor and shown read-only in <b>Field visits</b>.</div></div><div class="r">${btn(ic("up") + "Upload sign-in sheet", "upload", 'data-t="att"', "gh")}</div></div><div><div class="seg">${tabs}</div></div>`;
  if (T === "live") return head2 + vLive();
  if (T === "ride") return head2 + vRides();
  const cs = scopeC().filter(c => !c.fin && isActive(c));
  if (cs.length && cs.every(c => c.off)) return head2 + cs.map(c => offBanner(c, "Nothing to mark today.")).join("");
  if (!cs.length) return `<div class="h1">Attendance</div><div class="c"><div class="empty">This cohort has finished. ${lnk("#/cohort/" + S.coh, "See final attendance in the cohort")}</div></div>`;
  const blocks = cs.map(c => { if (c.off) return offBanner(c, "Nothing to mark today."); const lab = isRide(c.ci) ? `Field visit day · with mentor ${c.mentor} (mentor records field visit attendance; mark only who reported in)` : dLab(c.ci) || "Self-paced day", ts = inC(c), locked = S.attLocked[c.id], n = k => ts.filter(t => attOf(t) === k).length;
    const cards = ts.map(t => { const a = attOf(t), src = attSrc(t);
      return `<div class="ap ${a === "?" ? "U" : a}">${av(t.name, 28)}<b>${t.name}<small>${a === "?" ? "Not marked" : src === "you" ? "Set by you" : "Present (default)"}</small></b>${locked ? pill(a === "P" ? "g" : a === "L" ? "a" : "r", ATTL[a]) + (a === "L" || a === "A" ? `<small class="attnote">${esc(noteToday(t))}</small>` : "") : `<span class="tg">${["P", "L", "A"].map(k => `<span class="${a === k ? "on " + k : ""}" data-act="att" data-id="${t.id}" data-v="${k}" title="${ATTL[k]}">${k}</span>`).join("")}</span>${a === "L" || a === "A" ? `<input class="attn ${noteToday(t) ? "" : "need"}" data-k="${t.id}-today" placeholder="${a === "L" ? "Why late? (required)" : "Why absent? (required)"}" value="${esc(noteToday(t))}">` : ""}`}</div>`; }).join("");
    return `<div class="c">${ct("badge", `${c.id} · ${fd(TODAY)}`, locked ? pill("g", "Confirmed") : pill("a", "Not confirmed"))}
<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px"><div><b style="color:var(--navy)">${lab}</b><div class="m small">${WD(c.cw, c.cd)} · ${dTitle(c.ci)}</div></div><span style="margin-left:auto"></span>${pill("g", n("P") + " present")}${pill("a", n("L") + " late")}${pill("r", n("A") + " absent")}${n("?") ? pill("x", n("?") + " not marked") : ""}</div>
${locked ? "" : `<div class="notice t" style="margin-bottom:12px">${ic("badge")}<span>${S.auto.prefill ? "<b>Everyone starts as Present.</b> Tap L or A for anyone who's late or absent and add a short note, then confirm." : "<b>Mark each trainee</b> P, L or A (add a note for L and A), then confirm."} Trainees and managers see attendance once you confirm.</span><div class="r">${n("?") ? btn("Mark all present", "attrest", `data-c="${c.id}"`, "xs gh") : ""}</div></div>`}
<div class="att">${cards}</div>
<div style="display:flex;gap:8px;margin-top:14px;align-items:center;flex-wrap:wrap"><span class="m small"><b>P</b> present · <b>L</b> late · <b>A</b> absent. A note is required for late and absent. Absences create a coaching alert.</span><span style="margin-left:auto"></span>${locked ? btn("Edit", "attunlock", `data-c="${c.id}"`, "gh xs") : btn(ic("check") + "Confirm attendance", "attlock", `data-c="${c.id}"`)}</div></div>`; }).join("");
  const c = curC(), rows = c.trainees.map(t => { const s = stat(t), att = t.days.map((x, i) => attAt(t, i)); return [t, s, att.filter(a => a === "L").length, att.filter(a => a === "A").length]; }).sort((a, b) => (a[1].attPct ?? 101) - (b[1].attPct ?? 101));
  return `${head2}${blocks}
<div class="c">${ct("chart", `Attendance till date · ${c.id}`, `<span class="m small">${c.ci} training days · lowest rate first</span>`)}<div class="tlist"><div class="tr3 h"><span>Trainee</span><span>Rate</span><span>Late</span><span>Absent</span><span class="hide-sm">Last 10 days</span></div>${rows.map(([t, s, l, a]) => `<div class="tr3" data-act="go" data-to="#/trainee/${t.id}"><div class="nm">${av(t.name, 26)}<span>${t.name}</span></div><div>${bar(s.attPct || 0, lowA(s.attPct) ? "r" : "")}<b class="small ${lowA(s.attPct) ? "neg" : ""}">${pctS(s.attPct)}</b></div><b>${l}</b><b class="${a ? "neg" : ""}">${a}</b><div class="hide-sm mstrip">${t.days.slice(-10).map((x, k) => { const a2 = attAt(t, t.days.length - Math.min(10, t.days.length) + k); return `<i class="${a2}" title="${ATTL[a2]}"></i>`; }).join("")}</div></div>`).join("")}</div>${defs(["rate", "latec"])}<div class="lg" style="margin-top:8px"><span><i style="background:#34b38a"></i>Present</span><span><i style="background:#f2b03d"></i>Late</span><span><i style="background:#e06464"></i>Absent</span><span class="m">Under 90% is shown in red.</span></div></div>`;
}
/* ---- Bulk upload & automations ---- */
const UPT = {
  scores: { title: "Exam scores", icon: "shield", desc: "Safety Competency Check or Capstone written scores from a paper sitting, make-up or MS Forms export. Attempt 2 = retake; it puts the trainee back in your queue.", cols: ["trainee_id", "employee_id", "trainee_name", "checkpoint", "score", "attempt"] },
  att: { title: "Attendance sheet", icon: "badge", desc: "A paper sign-in sheet or spreadsheet for any training day — handy for back-filling past days.", cols: ["trainee_id", "employee_id", "trainee_name", "date", "status", "note"] }
};
const AUTOS = [
  ["prefill", "Start each day's attendance with everyone Present", "You only change the few who are late or absent, add a note, then confirm.", "On for all cohorts"],
  ["attremind", "Remind me if attendance isn't confirmed by 10 AM", "Adds a reminder to Today and a notification until you confirm.", "Next: today 10:00 AM"],
  ["noact", "Flag trainees with no lesson activity by 1 PM", "They show as Not started and get a ready-to-send nudge in Coaching.", "Next: today 1:00 PM"],
  ["mgrsend", "Send checkpoint results to the trainee's manager on release", "Includes the result, ratings and your notes for the manager.", "On for all cohorts"],
  ["evremind", "Remind me about evaluations waiting more than 2 days", "A daily nudge on Today until the queue is clear.", "Next: tomorrow 8:00 AM"],
  ["nudge", "Nudge trainees who are behind at 8 AM", "Sends the “Catch up today” message to anyone with open items from earlier days.", "Ran today · 6 sent"],
  ["weekly", "Draft the weekly card when a program week closes", "Runs per cohort after the week's last training day closes (5 PM) — not on a fixed Friday, because holidays shift program weeks.", "Next: after each cohort's Day 5"],
  ["grad", "Graduate trainees automatically on graduation day", "Only trainees who meet every requirement; you get a summary to confirm.", "Off"],
  ["archive", "Archive cohorts 30 days after graduation", "Archived cohorts are read-only and leave your daily views; records stay in reports.", "Next: FF-DAL-2608 on Nov 5 → due"]
];
function vUploads() {
  const tiles = Object.entries(UPT).map(([k, u]) => `<div class="c utile"><span class="ico">${ic(u.icon)}</span><b>${u.title}</b><p class="sub">${u.desc}</p><div style="display:flex;gap:8px;margin-top:auto;padding-top:12px">${btn(ic("up") + "Upload", "upload", `data-t="${k}"`, "xs")}${btn(ic("dl") + "Template", "tpl", `data-t="${k}"`, "xs gh")}</div></div>`).join("");
  const hist = S.imports.slice().reverse().map(h => `<div class="row"><span class="ico">${ic(UPT[h.type].icon)}</span><div class="rm"><b>${UPT[h.type].title} · ${esc(h.file)}</b><span>${h.coh} · ${h.when} · ${h.rows} rows</span></div>${pill("g", h.ok + " applied")}${h.err ? pill("r", h.err + " skipped") : ""}</div>`).join("") || '<div class="empty">No uploads yet. Try one above — use the sample file if you don\'t have one.</div>';
  return `<div class="hd"><div><div class="h1">Uploads &amp; automation</div><div class="sub">Load results in one go instead of typing them in, and let routine work run on its own.</div></div></div>
<div class="g g2">${tiles}</div>
<div class="note"><b>Field visit evaluations aren't uploaded here</b> — mentors submit one for every field visit in their own portal. <b>How uploads work:</b> download the template (it's pre-filled with your cohort's roster), fill in the scores, upload the CSV. You'll see a preview with every row checked — unknown trainees, out-of-range scores and duplicates are skipped — before anything is saved.</div>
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
<p class="m small" style="text-align:center">Trainees are matched by trainee ID (enrollment ref), then employee ID or temp ID, then name. Excel: Save As → CSV.</p></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span></div>`;
  }
  const V = U.v, ok = V.filter(r => r.ok).length, err = V.length - ok, warnN = V.filter(r => r.ok && r.warn).length;
  return mh(u.icon, `Check ${u.title.toLowerCase()} · ${esc(U.file)}`, `Step 2 of 2 · ${U.coh} · nothing is saved until you apply`) + `<div class="mb"><div class="steps2"><span class="dn">1 Choose file</span><span class="on">2 Check &amp; apply</span></div>
<div class="chips">${pill("g", ok + " ready")}${warnN ? pill("a", warnN + " with notes") : ""}${err ? pill("r", err + " will be skipped") : ""}</div>
<div class="tw2"><table><tr><th>#</th><th>Trainee</th><th>Value</th><th>Result</th></tr>${V.slice(0, 80).map(r => `<tr class="${r.ok ? "" : "bad"}"><td class="m">${r.n}</td><td><b>${esc(r.name)}</b></td><td>${esc(r.val)}</td><td>${r.ok ? (r.warn ? `<span class="pill a">${r.warn}</span>` : '<span class="pill g">OK</span>') : `<span class="pill r">${r.err}</span>`}</td></tr>`).join("")}</table></div>
${U.type === "scores" ? `<div class="note">Scores fill in the exam part only. Each trainee still goes to <b>Program checkpoints</b> for you to rate the fixed parameters and release. A make-up sitting counts as attempt 1; a retake is attempt 2.</div>` : ""}
${U.type === "att" ? `<label class="opt2" data-act="upopt" data-k="alerts">${chk(U.opts.alerts)}<span>Create coaching alerts for absences</span></label>` : ""}</div>
<div class="mf">${err ? btn(ic("dl") + "Error report", "uperr", "", "xs gh") : ""}<span style="margin-right:auto"></span><span class="btn gh" data-act="upback">Back</span><span class="btn ${ok ? "" : "dis"}" data-act="upapply">${ic("check")}Apply ${ok} row${ok === 1 ? "" : "s"}</span></div>`;
}
function parseCSV(txt) { const rows = []; let row = [], f = "", qd = false; for (let i = 0; i < txt.length; i++) { const ch = txt[i]; if (qd) { if (ch === '"') { if (txt[i + 1] === '"') { f += '"'; i++; } else qd = false; } else f += ch; } else if (ch === '"') qd = true; else if (ch === ",") { row.push(f); f = ""; } else if (ch === "\n" || ch === "\r") { if (ch === "\r" && txt[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; } else f += ch; } if (f || row.length) { row.push(f); rows.push(row); } return rows.filter(r => r.some(x => String(x).trim())); }
function parseDate(s, c) { s = String(s).trim(); let d = null; let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/); if (m) d = new Date(+m[1], +m[2] - 1, +m[3]); m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); if (m) d = new Date(+m[3], +m[1] - 1, +m[2]); if (!d) return -2; const i = c.plan.findIndex(p => same(p, d)); return i; }
function validate() {
  const c = cohOf(U.coh), rows = U.raw, hdr = rows[0].map(h => h.trim().toLowerCase().replace(/\s+/g, "_")), col = n => hdr.indexOf(n), seen = {}, out = [];
  rows.slice(1).forEach((r, k) => { const g = n => (col(n) >= 0 ? String(r[col(n)] || "").trim() : ""), res = { n: k + 2, name: g("trainee_name") || g("trainee_id") || "(blank)", val: "", ok: false, err: "", warn: "" };
    let t = c.trainees.find(x => x.id === g("trainee_id")) || c.trainees.find(x => idOf(x) === g("employee_id"));
    if (!t && g("trainee_name")) { t = c.trainees.find(x => x.name.toLowerCase() === g("trainee_name").toLowerCase()); if (t) res.warn = "Matched by name"; }
    if (!t) { res.err = "Not in " + c.id; out.push(res); return; }
    res.name = t.name; res.t = t;
    if (U.type === "scores") { const raw = g("score"), cpRaw = g("checkpoint").toLowerCase(), cp = !cpRaw ? U.cp : /cap/.test(cpRaw) ? "cap" : /scc|safety/.test(cpRaw) ? "scc" : null, att = g("attempt") === "2" ? 2 : 1, key = t.id + cp + att;
      res.val = `${raw || "—"} · ${cp ? CP(cp).short : cpRaw} · attempt ${att}`;
      if (!cp) res.err = "Unknown checkpoint"; else if (raw === "") res.err = "No score"; else if (isNaN(+raw) || +raw < 0 || +raw > 100) res.err = "Score must be 0–100"; else if (seen[key]) res.err = "Duplicate row"; else if (c.ci <= CP(cp).i && !c.fin) res.err = "Checkpoint not reached yet";
      else { res.ok = true; res.cp = cp; res.att = att; res.score = Math.round(+raw); const old = score(t, att === 2 ? cp + "R" : cp); if (old != null && !res.warn) res.warn = `Replaces ${old}%`; if (res.score < 80 && !res.warn) res.warn = "Below 80% · alert"; }
      seen[key] = 1; }
    if (U.type === "att") { const i = parseDate(g("date"), c), sRaw = g("status").toUpperCase(), st = { P: "P", PRESENT: "P", L: "L", LATE: "L", A: "A", ABSENT: "A" }[sRaw], key = t.id + i;
      res.val = `${g("date")} · ${sRaw}`;
      if (i === -2) res.err = "Date not recognised"; else if (i < 0) res.err = "Not a training day"; else if (i > c.ci) res.err = "Date is in the future"; else if (!st) res.err = "Status must be P, L or A"; else if ((st === "L" || st === "A") && !g("note")) res.err = "Note required for late or absent"; else if (seen[key]) res.err = "Duplicate row";
      else { res.ok = true; res.i = i; res.st = st; const old = i === c.ci ? attOf(t) : attAt(t, i); if (old !== st && old !== "?") res.warn = `Changes ${old} → ${st}`; }
      seen[key] = 1; }
    out.push(res); });
  U.v = out;
}
function template(type, cid, sample) {
  const c = cohOf(cid), u = UPT[type], R = rng("sample" + cid + type), rows = [u.cols];
  c.trainees.forEach(t => { const base = [t.id, idOf(t), t.name];
    if (type === "scores") rows.push([...base, U && U.cp === "cap" ? "Capstone" : "SCC", sample ? 62 + Math.floor(R() * 38) : "", 1]);
    if (type === "att") rows.push([...base, iso(c.fin ? c.plan[44] : TODAY), sample ? (R() < .82 ? "P" : R() < .5 ? "L" : "A") : ""]); if (type === "att" && sample) { const r = rows[rows.length - 1]; r.push(r[r.length - 1] === "L" ? "Traffic" : r[r.length - 1] === "A" ? "Sick — called in" : ""); }
    });
  if (sample) { rows.push(["", "", "Jamie Unknown", ...rows[1].slice(3)]); rows.push(rows[2].slice()); if (type === "scores") rows[3][4] = 104; }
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
<div><div class="lbl">Suggested messages</div><div class="tpls">${FEED.map((x, i) => `<span data-act="tpl2" data-i="${i}">${x[0]}</span>`).join("")}</div></div>
<div style="display:flex;gap:8px;flex-wrap:wrap">${isSent(sel) ? pill("g", "Handled") : btn(ic("send") + "Send", "csend", `data-id="${sel.id}"`)}${isSent(sel) ? "" : btn("Dismiss", "cdismiss", `data-id="${sel.id}"`, "gh")}</div></div>`;
  return `<div class="hd"><div><div class="h1">Coaching</div><div class="sub">Alerts appear automatically when a day closes with work unfinished, a session is missed or a checkpoint is below the pass mark — each with a ready-to-send message.</div></div><div class="r">${al.filter(a => !isSent(a) && a.id.endsWith("beh")).length ? btn(ic("send") + "Nudge all behind", "nudgeall") : ""}</div></div>
<div><div class="seg">${segs}</div></div><div class="c inbox"><div class="ilist">${items}</div>${f === "sent" ? '<div class="cdet"><div class="note">Your sent messages, newest first. Trainees see them under <b>Coaching &amp; Feedback</b> in their portal.</div></div>' : det || '<div class="cdet"><div class="empty">Select an alert.</div></div>'}</div>`;
}
/* ---- metrics shared by Insights + Cohort pages ---- */
let MCACHE = new Map();
function metrics(c) { if (!MCACHE.has(c.id)) MCACHE.set(c.id, metrics0(c)); return MCACHE.get(c.id); }
function metrics0(c) {
  const ts = inC(c), st = ts.map(stat), rel = (k) => ts.filter(t => score(t, k) != null);
  const scc = rel("scc").map(t => score(t, "scc")), cap = rel("cap").map(t => score(t, "cap")), rides = ts.flatMap(t => rideSum(t).sub.map(x => x.avg));
  const exits = c.trainees.filter(exitOf).length, grads = ts.filter(t => life(t) === "grad").length, ext = ts.filter(t => life(t) === "ext").length, moved = c.trainees.filter(t => S.move[t.id]).length;
  const proj = c.fin ? grads : st.filter(s => s.status === "ok" || (s.status === "behind" && s.open <= 2)).length;
  return { n: ts.length, ontime: Math.round(avg(st.map(s => s.ontime))), att: Math.round(avg(st.map(s => s.attPct).filter(v => v != null)) || 0), scc: scc.length ? Math.round(avg(scc)) : null, sccPass: scc.length ? pct(ts.filter(t => evPass(t, "scc")).length, scc.length) : null, cap: cap.length ? Math.round(avg(cap)) : null, capPass: cap.length ? pct(ts.filter(t => evPass(t, "cap") && evPass(t, "prac")).length, cap.length) : null, ride: rides.length ? avg(rides).toFixed(1) : null, moved, behind: st.filter(s => s.status === "behind").length, risk: st.filter(s => s.status === "risk").length, grads, ext, proj, exits, enrolled: c.trainees.length };
}
const weekOn = (c, w) => { const idx = [0, 1, 2, 3, 4].map(j => (w - 1) * 5 + j).filter(i => i < c.ci); if (!idx.length) return null; return Math.round(avg(c.trainees.map(t => pct(idx.filter(i => ["d", "f", "k"].includes(t.days[i].st)).length, idx.length)))); };
const LC = ["#0f766e", "#2b6cb0", "#b45309", "#7c3aed", "#be185d", "#64748b"];
/* on-time by week: up to 6 cohort lines + the range (band) and average (dashed) of finished cohorts as the benchmark —
   stays readable no matter how many completed / archived cohorts there are */
function lineChart(cs, bench) {
  bench = (bench || []).filter(c => !cs.includes(c));
  const vals = [...cs.slice(0, 6), ...bench].flatMap(c => [...Array(9).keys()].map(k => weekOn(c, k + 1))).filter(v => v != null), lo0 = Math.max(0, Math.min(80, Math.floor(((vals.length ? Math.min(...vals) : 50) - 3) / 10) * 10));
  const W = 640, H = 210, px = 34, py = 18, x = i => px + i * (W - px - 10) / 8, y = v => H - py - (v - lo0) / (100 - lo0) * (H - py * 2), cl = v => Math.max(lo0, Math.min(100, v));
  let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" style="display:block">`;
  [lo0, Math.round((lo0 + 100) / 2), 100].forEach(v => s += `<line x1="${px}" x2="${W - 10}" y1="${y(v)}" y2="${y(v)}" stroke="#e1eae8" stroke-dasharray="3 4"/><text x="${px - 6}" y="${y(v) + 4}" font-size="10" text-anchor="end" fill="#5a6b68">${v}%</text>`);
  for (let w = 1; w <= 9; w++) s += `<text x="${x(w - 1)}" y="${H - 2}" font-size="10" text-anchor="middle" fill="#5a6b68" font-weight="700">W${w}</text>`;
  if (bench.length) {
    const wk = Array.from({ length: 9 }, (_, k) => bench.map(c => weekOn(c, k + 1)).filter(v => v != null)), idx = [...Array(9).keys()].filter(k => wk[k].length);
    const lo = wk.map(a => a.length ? Math.min(...a) : null), hi = wk.map(a => a.length ? Math.max(...a) : null), av_ = wk.map(a => a.length ? avg(a) : null);
    if (idx.length > 1) s += `<polygon points="${idx.map(k => x(k) + "," + y(cl(hi[k]))).join(" ")} ${idx.slice().reverse().map(k => x(k) + "," + y(cl(lo[k]))).join(" ")}" fill="#dfe8e6" opacity=".8"/><polyline points="${idx.map(k => x(k) + "," + y(cl(av_[k]))).join(" ")}" fill="none" stroke="#7f918e" stroke-width="2" stroke-dasharray="5 4"/>`;
  }
  const show = cs.slice(0, 6);
  show.forEach((c, j) => { const col = LC[j], pts = []; for (let w = 1; w <= 9; w++) { const v = weekOn(c, w); if (v != null) pts.push([x(w - 1), y(cl(v))]); }
    if (pts.length > 1) s += `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linejoin="round"/>`; pts.forEach(p => s += `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${col}"/>`); });
  return s + "</svg>" + `<div class="lg" style="margin-top:6px">${show.map((c, j) => `<span><i style="background:${LC[j]}"></i>${c.id}</span>`).join("")}${cs.length > 6 ? `<span class="m">+${cs.length - 6} more — pick one cohort in the top bar to compare it alone</span>` : ""}${bench.length ? `<span><i style="background:#dfe8e6;border:1px dashed #7f918e"></i>Range of ${plural(bench.length, "finished cohort")} · dashed = average</span>` : ""}</div>`;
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
  const rows = bench.map(c => { const m = metrics(c), s = cst(c); return `<tr class="${cs.includes(c) ? "hl" : ""}" data-act="go" data-to="#/cohort/${c.id}" style="cursor:pointer"><td><b>${c.id}</b><div class="m small">${s === "active" ? WD(c.cw, c.cd) : s === "archived" ? "Archived" : "Completed"}</div></td><td>${m.n}</td><td><b>${m.ontime}%</b></td><td><b class="${m.att < 90 ? "neg" : ""}">${m.att}%</b></td><td>${m.scc != null ? m.scc + "% · " + m.sccPass + "% pass" : "—"}</td><td>${m.cap != null ? m.capPass + "% pass" : "—"}</td><td>${m.ride || "—"}</td><td>${s === "active" ? `<b>${m.proj}</b> of ${m.n} projected` : `<b>${m.grads}</b> graduated${m.ext ? " · " + m.ext + " extended" : ""}${m.moved ? " · " + m.moved + " moved" : ""}`}</td></tr>`; }).join("");
  const early = ts.map(t => [t, stat(t)]).filter(([, s]) => s.warn.length).sort((a, b) => b[1].warn.length - a[1].warn.length).slice(0, 8);
  const sp = struggle(myC()), wa = weekdayAtt(cs), sccV = cs.flatMap(c => c.trainees).map(t => score(t, "scc")).filter(v => v != null);
  const top = ts.map(t => [t, stat(t)]).filter(([, s]) => s.status === "ok").sort((a, b) => b[1].ontime - a[1].ontime || b[1].attPct - a[1].attPct).slice(0, 5);
  const mx = Math.max(10, ...wa);
  return `<div class="hd"><div><div class="h1">Insights</div><div class="sub">${S.coh === "ALL" ? "All active cohorts" : S.coh} compared against every cohort you've taught, including completed and archived ones.</div></div><div class="r">${btn(ic("dl") + "Export", "csv", "", "gh")}</div></div>
<div class="c">${ct("layers", "Cohort comparison", `<span class="m small">Highlighted = current view · click a row to open</span>`)}<div class="tw2"><table class="cmp"><tr><th>Cohort</th><th>Trainees</th><th>Complete</th><th>Attendance</th><th>Safety check</th><th>Capstone</th><th>Visit avg</th><th>Outcome</th></tr>${rows}</table></div>${defs(["ontime", "att", "scc", "cap", "ride", "outcome"])}</div>
<div class="g g2"><div class="c">${ct("trend", "On-time completion by week")}<p class="sub" style="margin:-6px 0 8px">For each week, the share of that week's lessons that trainees finished on their planned day.</p>${lineChart(cs, myC().filter(c => cst(c) !== "active"))}<p class="m small">Completed and archived cohorts are your benchmark: a dip in the same week usually means the content, not the cohort.</p></div>
<div class="c">${ct("warn", "Early warnings", `<span class="m small">${early.length} trainee${early.length === 1 ? "" : "s"}</span>`)}<p class="sub" style="margin:-6px 0 8px">Trainees showing signs of slipping before they fall behind.</p><div class="rows">${early.map(([t, s]) => `<div class="row clk" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 30)}<div class="rm"><b>${t.name} <span class="m small" style="font-weight:600">· ${t.cohort}</span></b><div class="chips" style="margin-top:4px">${s.warn.map(w => `<span class="pill a">${w}</span>`).join("")}</div></div>${btn(ic("send"), "msg1", `data-id="${t.id}"`, "xs gh")}</div>`).join("") || '<div class="empty">No early warnings.</div>'}</div><p class="m small" style="margin-top:8px">Signals: attendance under the configured threshold, 2+ absences in 10 days, on-time rate dropping 25+ points, checkpoint below pass, last 2 field visits below standard, no activity today.</p></div></div>
<div class="g g3"><div class="c">${ct("bulb", "Where trainees struggle", `<span class="m small">all cohorts</span>`)}<p class="sub" style="margin:-6px 0 8px">Training days where the most trainees fell behind (not complete).</p><div class="rows">${sp.map(([i, p, n]) => `<div class="row"><div class="rm"><b>${WDi(i)} · ${dTitle(i)}</b><span>${p}% fell behind (not complete) · ${n} trainees · ${dItems(i)} items</span></div><div style="width:70px">${bar(p, p > 25 ? "r" : "a")}</div></div>`).join("")}</div><div class="note" style="margin-top:10px"><b>Tip:</b> ${sp[0] ? `${WDi(sp[0][0])} has ${dItems(sp[0][0])} self-paced items — consider spreading them over two days or opening them a day early.` : ""}</div></div>
<div class="c">${ct("badge", "Late or absent by weekday")}<p class="sub" style="margin:-6px 0 4px">Share of attendance marks on each weekday that were late or absent.</p><div class="hist">${["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, k) => `<div><b>${wa[k]}%</b><i style="height:${Math.max(4, wa[k] / mx * 110)}px;background:${wa[k] === Math.max(...wa) ? "#d98a00" : "#8fd3c8"}"></i><span>${d}</span></div>`).join("")}</div><p class="m small" style="margin-top:8px">${["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"][wa.indexOf(Math.max(...wa))]}s have the most late arrivals and absences.</p></div>
<div class="c">${ct("shield", "Safety check score spread")}<p class="sub" style="margin:-6px 0 4px">How many trainees scored in each range. Red bars are below the 80% pass mark.</p>${sccV.length ? hist(sccV) + `<p class="m small" style="margin-top:8px">${sccV.length} scores · first-attempt pass ${pct(sccV.filter(v => v >= 80).length, sccV.length)}%</p>` : '<div class="empty">No scores yet in this view.</div>'}</div></div>
<div class="c">${ct("star", "Doing great — worth a shout-out")}<div class="chips">${top.map(([t, s]) => `<span class="person" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 26)}<b>${t.name}</b><span class="m small">${s.ontime}% complete · ${pctS(s.attPct)} att.</span></span>`).join("") || '<span class="m">—</span>'}</div></div>`;
}
/* ---- Cohorts (built for 10–15 active cohorts and many more completed / archived) ---- */
const cHealth = c => { if (cst(c) !== "active") return []; const m = metrics(c), why = []; if (m.n && m.proj / m.n < .8) why.push(`${m.proj} of ${m.n} projected to graduate`); if (m.att < CONFIG.attThreshold) why.push(`attendance ${m.att}%`); if (m.behind >= 4) why.push(`${m.behind} trainees behind`); return why; };
const needsAttn = c => cHealth(c).length > 0;
const gradSoon = c => cst(c) === "active" && c.ci >= 40;
const tDaysLeft = c => Math.max(0, 44 - c.ci);
/* trainee status mix as one stacked bar */
function statusMix(c) {
  const fin = cst(c) !== "active", ts = c.trainees, N = ts.length || 1;
  const parts = fin ? [["g", ts.filter(t => life(t) === "grad").length, "graduated"], ["x", ts.filter(t => ["ext", "moved"].includes(life(t))).length, "moved / extended"], ["r", ts.filter(t => life(t) === "exit").length, "exited"]]
    : (() => { const st = inC(c).map(stat); return [["g", st.filter(s => s.status === "ok").length, "on track"], ["a", st.filter(s => s.status === "risk").length, "at risk"], ["r", st.filter(s => s.status === "behind").length, "behind"], ["x", ts.length - st.length, "exited / moved"]]; })();
  return { bar: `<div class="stk">${parts.map(([k, n]) => n ? `<i class="${k}" style="width:${n / N * 100}%"></i>` : "").join("")}</div>`, txt: parts.filter(p => p[1]).map(([, n, l]) => `${n} ${l}`).join(" · ") };
}
function cCard(c) {
  const m = metrics(c), s = cst(c), h = cHealth(c), gToday = s === "active" && c.ci === 44, mix = statusMix(c);
  const hp = gToday ? pill("g", "Graduates today") : c.off ? pill("hol", c.offName) : h.length ? pill("a", "Needs attention") : pill("t", "On course");
  const ladder = `<div class="wkl">${WEEKS.map(w => `<i class="${w.n < c.cw ? "d" : w.n === c.cw ? "cur" : ""}" title="Week ${w.n} · ${w.title}"></i>`).join("")}</div>`;
  return `<div class="c ccard2 ${h.length ? "attn" : ""}" data-act="go" data-to="#/cohort/${c.id}">
<div class="cc-h"><div style="min-width:0"><b class="h2" style="font-size:16px">${c.id}</b><div class="m small">${c.site} · mentor ${c.mentor}</div></div><span style="margin-left:auto">${hp}</span></div>
${covering(c) ? `<div class="covtag">${ic("users")}Covering for ${c.lead} · ${range(covering(c))}</div>` : coveredBy(c) ? `<div class="covtag">${ic("users")}${coveredBy(c).by} covering · ${range(coveredBy(c))}</div>` : ""}
<div class="cc-w"><div class="cc-wl"><b>${WD(c.cw, c.cd)}</b><span>${WEEKS[c.cw - 1].title}</span></div><div class="cc-wr"><b>${gToday ? "Today" : fs(c.plan[44])}</b><span>${gToday ? "graduation" : `graduation · ${plural(tDaysLeft(c), "training day")} to go`}</span></div></div>${ladder}
<div class="mini" style="margin-top:12px">${sbox("Trainees", m.n, "in training")}${sbox("Complete", m.ontime + "%", "lessons so far")}${sbox("Attendance", m.att + "%", "till date", m.att < CONFIG.attThreshold ? "neg" : "")}${sbox("Projected", `${m.proj}/${m.n}`, "on course", m.n && m.proj / m.n < .8 ? "neg" : "")}</div>
<div class="cc-mix">${mix.bar}<small>${mix.txt}</small></div>
${h.length ? `<div class="chips" style="margin-top:8px">${h.map(x => pill("a", x)).join("")}</div>` : ""}
<div class="cc-a">${btn("Open", "go", `data-to="#/cohort/${c.id}"`, "xs gh")}${btn(ic("users") + "Daily view", "viewcoh", `data-c="${c.id}"`, "xs gh")}${c.ci >= 40 ? btn(ic("cap") + "Graduation", "go", `data-to="#/graduation" data-gc="${c.id}"`, "xs") : ""}</div></div>`;
}
/* timeline (Gantt) of active cohorts: each bar spans start → graduation, filled to today */
function cTimeline(cs) {
  if (!cs.length) return '<div class="empty">No active cohorts match.</div>';
  const t0 = Math.min(...cs.map(c => +c.plan[0])), t1 = Math.max(...cs.map(c => +c.plan[44])), span = (t1 - t0) || 1, P = d => (+d - t0) / span * 100;
  const months = []; for (let d = new Date(new Date(t0).getFullYear(), new Date(t0).getMonth() + 1, 1); +d <= t1; d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) months.push(d);
  const tp = Math.max(0, Math.min(100, P(TODAY))), grid = months.map(m => `<i class="mline" style="left:${P(m)}%"></i>`).join("") + `<i class="now" style="left:${tp}%"></i>`;
  const ax = `<div class="tlr ax"><span></span><div class="tick">${months.map(m => `<span style="left:${P(m)}%">${MON[m.getMonth()]}</span>`).join("")}<span class="nowl" style="left:${tp}%">Today</span></div><span class="tlh">Trainees</span></div>`;
  const rows = cs.map(c => { const h = cHealth(c), l = P(c.plan[0]), w = P(c.plan[44]) - l, mix = statusMix(c), cls = c.ci >= 44 ? "g" : h.length ? "a" : "";
    return `<div class="tlr" data-act="go" data-to="#/cohort/${c.id}" title="${c.id} · ${fs(c.plan[0])} – ${fs(c.plan[44])}${h.length ? " · " + h.join(", ") : ""}"><div class="tll"><b>${c.id}${h.length ? ` <i class="hdot"></i>` : ""}</b><small>${LOC(c)} · ${c.mentor}</small></div>
<div class="trk">${grid}<div class="span ${cls}" style="left:${l}%;width:${w}%"><i style="width:${Math.round(c.ci / 45 * 100)}%"></i><em>${c.ci >= 44 ? "Graduates today" : "W" + c.cw}</em></div></div><div class="tlx">${mix.bar}<small>${inC(c).length} · ${mix.txt.split(" · ").slice(0, 2).join(" · ")}</small></div></div>`; }).join("");
  return `<div class="tl">${ax}${rows}</div><div class="lg" style="margin-top:10px"><span><i style="background:var(--deep)"></i>Done so far</span><span><i style="background:#d98a00"></i>Needs attention</span><span><i style="background:#2ca01c"></i>Graduating</span><span><i style="background:#cdeee9"></i>Still to come</span><span><i style="background:#b53232;width:3px"></i>Today</span><span class="m">Each bar runs from Day 1 to graduation. Click a row to open the cohort.</span></div>`;
}
/* outcomes of finished cohorts, oldest → newest; dashed line = average graduation rate */
function outcomeChart(cs) {
  if (!cs.length) return '<div class="empty">No finished cohorts match.</div>';
  const L = cs.slice().sort((a, b) => a.plan[44] - b.plan[44]).map(c => { const m = metrics(c), E = m.enrolled || 1; return [c, m, pct(m.grads, E), pct(m.ext + m.moved, E), pct(m.exits, E)]; });
  const av_ = Math.round(avg(L.map(r => r[2]))), best = L.reduce((a, r) => r[2] > a[2] ? r : a), low = L.reduce((a, r) => r[2] < a[2] ? r : a);
  return `<p class="sub" style="margin:-6px 0 10px">Average graduation rate <b style="color:var(--navy)">${av_}%</b> across ${plural(L.length, "cohort")} · best ${best[0].id} (${best[2]}%) · lowest ${low[0].id} (${low[2]}%).</p>
<div class="obw"><div class="obars" style="min-width:${L.length * 46}px">${L.map(([c, m, g, e, x]) => `<div class="ob" data-act="go" data-to="#/cohort/${c.id}" title="${c.id} · graduated ${c.gradDateY} · ${m.grads} of ${m.enrolled} graduated (${g}%) · ${m.ext + m.moved} moved / extended · ${m.exits} exited"><b class="${g < av_ - 5 ? "neg" : ""}">${g}%</b><div class="obc"><u style="bottom:${av_}%"></u><i class="r" style="height:${x}%"></i><i class="x" style="height:${e}%"></i><i class="g" style="height:${g}%"></i></div><span>${c.id.slice(3)}</span><small>${MON[c.plan[44].getMonth()]} ’${String(c.plan[44].getFullYear()).slice(2)}</small></div>`).join("")}</div></div>
<div class="lg" style="margin-top:8px"><span><i style="background:#34b38a"></i>Graduated</span><span><i style="background:#b9c6c3"></i>Moved / extended</span><span><i style="background:#e06464"></i>Exited</span><span><i style="background:none;border-top:2px dashed #0b2e2b;height:0;width:14px;border-radius:0"></i>Average</span><span class="m">Click a bar to open the cohort.</span></div>`;
}
function hRow(c) {
  const m = metrics(c), s = cst(c), mix = statusMix(c);
  return `<div class="tr10" data-act="go" data-to="#/cohort/${c.id}"><div class="nm2"><span class="ico">${ic(s === "archived" ? "archive" : "cap")}</span><div style="min-width:0"><b>${c.id}</b><small>${c.site} · mentor ${c.mentor}</small></div></div>
<div>${pill(s === "completed" ? "g" : "x", s === "completed" ? "Completed" : "Archived")}<small>${s === "archived" ? archivedOn(c) : "not archived yet"}</small></div>
<div class="small hide-sm"><b>${c.gradDateY}</b><small>started ${fs(c.plan[0])}</small></div>
<div class="hide-sm">${mix.bar}<small>${m.grads} of ${m.enrolled} graduated · ${pct(m.grads, m.enrolled || 1)}%</small></div>
<b class="hide-sm">${m.ride || "—"}</b>
<div class="ra">${btn(ic("dl"), "finalcsv", `data-c="${c.id}" title="Final report"`, "xs gh")}${s === "completed" ? btn(ic("archive") + "Archive", "archive", `data-c="${c.id}"`, "xs") : btn("Restore", "restore", `data-c="${c.id}"`, "xs gh")}</div></div>`;
}
function upSection() { const u = upcoming(); if (!u.length) return `<div class="c upe"><span class="ico">${ic("cal")}</span><div class="rm"><b>No upcoming cohorts</b><span>Set up the next one: dates, holidays, template and trainees. You'll be its primary instructor.</span></div>${btn(ic("plus") + "New cohort", "newcoh", "", "xs")}</div>`;
  return `<div class="c" style="padding:14px 16px">${ct("cal", "Upcoming · set up by you", `<span class="m small">${u.length} · editable until Day 1</span>`)}<div class="rows">${u.map(x => { const noM = x.people.filter(p => !p.mgr).length; return `<div class="row clk" data-act="go" data-to="#/setup/${x.id}"><span class="ico">${ic("cal")}</span><div class="rm"><b>${x.id} <span class="m small" style="font-weight:600">· ${x.site}</span></b><span>Starts ${fdi(x.start)} · ${plural(x.people.length, "trainee")} · you're the primary instructor</span></div>${(() => { const nc = x.people.filter(p => p.tmp && ACCT[p.tmp] && ACCT[p.tmp].status === "nocontact").length; return !x.people.length ? pill("a", "Needs trainees") : nc ? pill("a", `${nc} slip${nc > 1 ? "s" : ""} to print`) : pill("g", "Ready"); })()}${btn("Open", "go", `data-to="#/setup/${x.id}"`, "xs gh")}</div>`; }).join("")}</div></div>`; }
function vCohorts() {
  const all = myC(), act = all.filter(isActive), comp = all.filter(c => cst(c) === "completed"), arch = all.filter(c => cst(c) === "archived"), others = COH.filter(c => isActive(c) && c.mine === false && !covering(c));
  const F = S.cfl || "all", soon = act.filter(gradSoon), attn = act.filter(needsAttn), q = (S.cq || "").toLowerCase();
  const match = c => (!q || `${c.id} ${c.site} ${c.mentor} ${c.lead || ""}`.toLowerCase().includes(q)) && (S.cloc === "all" || LOC(c) === S.cloc);
  const kc = (k, i, l, v, f, cls = "") => kcard(i, l, v, f, `data-act="cfl" data-v="${k}" title="${F === k ? "Click to clear the filter" : "Click to filter"}"`, (F === k ? "on " : "") + cls);
  const kp = `<div class="kgrid">${kc("active", "layers", "Active cohorts", act.length, `${act.reduce((a, c) => a + inC(c).length, 0)} trainees in training`)}${kc("soon", "cap", "Graduating soon", soon.length, soon.length ? soon.slice().sort((a, b) => a.ci < b.ci ? 1 : -1).slice(0, 2).map(c => `${c.id.slice(3)} · ${fs(c.plan[44])}`).join(" · ") + (soon.length > 2 ? ` +${soon.length - 2}` : "") : "No cohort in Week 9")}${kc("attn", "warn", "Needs attention", attn.length, attn.length ? attn.slice(0, 2).map(c => c.id.slice(3)).join(" · ") + (attn.length > 2 ? ` +${attn.length - 2}` : "") : "Every cohort on course", attn.length ? "alert" : "")}${kc("completed", "check", "Ready to archive", comp.length, comp.length ? (S.auto.archive ? "Auto-archive 30 days after graduation" : "Archive them manually") : "Nothing waiting")}${kc("archived", "archive", "Archived", arch.length, `${arch.reduce((a, c) => a + metrics(c).grads, 0)} graduates on record`)}</div>`;
  const FL = { active: "Active cohorts", soon: "Graduating soon", attn: "Needs attention", completed: "Ready to archive", archived: "Archived" };
  const locs = [...new Set(all.map(LOC))].sort();
  const tools = `<div class="ctool"><div class="cinput">${ic("search")}<input id="cq" placeholder="Cohort, location or mentor" value="${esc(S.cq || "")}"></div><select class="rsel" id="cloc"><option value="all">All locations</option>${locs.map(l => `<option ${S.cloc === l ? "selected" : ""}>${l}</option>`).join("")}</select>${F !== "all" ? `<span class="fchip">${ic("bolt", 12)}${FL[F]}<span data-act="cfl" data-v="${F}" title="Clear">${ic("x", 12)}</span></span>` : ""}<span style="margin-left:auto"></span>${["all", "active", "soon", "attn"].includes(F) ? `<span class="m small">Sort</span><select class="rsel" id="csort">${[["grad", "Graduation date"], ["attn", "Needs attention first"], ["start", "Newest first"], ["name", "Cohort ID"]].map(([k, l]) => `<option value="${k}" ${S.csort === k ? "selected" : ""}>${l}</option>`).join("")}</select>` : ""}</div>`;
  let body = "";
  if (["all", "active", "soon", "attn"].includes(F)) {
    const so = { grad: (a, b) => a.plan[44] - b.plan[44], attn: (a, b) => cHealth(b).length - cHealth(a).length || a.plan[44] - b.plan[44], start: (a, b) => b.plan[0] - a.plan[0], name: (a, b) => a.id.localeCompare(b.id) };
    const L = (F === "soon" ? soon : F === "attn" ? attn : act).filter(match).sort(so[S.csort] || so.grad);
    body += `<div class="c">${ct("cal", "Timeline · active cohorts", `<span class="m small">${plural(L.length, "cohort")}${L.length !== act.length ? ` of ${act.length}` : ""}</span>`)}${cTimeline(L)}</div>
<div class="lbl">${F === "all" ? "Active" : FL[F]} · ${L.length}</div>${L.length ? `<div class="g g3 cgrid">${L.map(cCard).join("")}</div>` : '<div class="c"><div class="empty">No active cohorts match.</div></div>'}`;
  }
  if (["all", "completed", "archived"].includes(F)) {
    const base = (F === "completed" ? comp : F === "archived" ? arch : [...comp, ...arch]).filter(match), years = [...new Set(base.map(c => c.plan[44].getFullYear()))].sort((a, b) => b - a);
    const H = base.filter(c => S.hyear === "all" || c.plan[44].getFullYear() === +S.hyear).sort((a, b) => b.plan[44] - a.plan[44]);
    const per = 8, pages = Math.max(1, Math.ceil(H.length / per)); if (S.hpage > pages) S.hpage = pages; const pg = H.slice((S.hpage - 1) * per, S.hpage * per);
    body += `<div class="c">${ct("chart", "Outcomes · finished cohorts", `<select class="rsel" id="hyear"><option value="all">All years</option>${years.map(y => `<option ${String(y) === String(S.hyear) ? "selected" : ""}>${y}</option>`).join("")}</select>`)}${outcomeChart(H)}</div>
<div class="c" style="padding:14px 16px">${ct("archive", F === "completed" ? "Ready to archive" : F === "archived" ? "Archived cohorts" : "Completed & archived", `<span class="m small">Newest graduation first · ${H.length}</span>`)}${H.length ? `<div class="tlist"><div class="tr10 h"><span>Cohort</span><span>Status</span><span class="hide-sm">Graduated</span><span class="hide-sm">Outcome</span><span class="hide-sm">Visit avg</span><span></span></div>${pg.map(hRow).join("")}</div>
<div class="pager"><span class="m">${H.length} cohort${H.length === 1 ? "" : "s"}</span><span class="ib s ${S.hpage === 1 ? "dis" : ""}" data-act="hpg" data-v="${S.hpage - 1}">${ic("chevl")}</span>${Array.from({ length: pages }, (_, i) => `<span class="pgn ${i + 1 === S.hpage ? "on" : ""}" data-act="hpg" data-v="${i + 1}">${i + 1}</span>`).join("")}<span class="ib s ${S.hpage === pages ? "dis" : ""}" data-act="hpg" data-v="${S.hpage + 1}">${ic("chev")}</span></div>` : '<div class="empty">No finished cohorts match.</div>'}</div>`;
  }
  if (F === "all" && others.length) body += `<div class="c" style="padding:14px 16px">${ct("users", "Other locations · you can cover", `<span class="m small">${others.length}</span>`)}<div class="rows">${others.filter(match).map(c => `<div class="row"><span class="ico">${ic("layers")}</span><div class="rm"><b>${c.id} <span class="m small" style="font-weight:600">· ${c.site}</span></b><span>${WD(c.cw, c.cd)} · lead ${c.lead} · ${c.trainees.length} trainees · graduation ${fs(c.plan[44])}</span></div>${btn(ic("users") + "Cover", "coverform", `data-c="${c.id}"`, "xs")}</div>`).join("") || '<div class="empty">No match.</div>'}</div></div>`;
  return `<div class="hd"><div><div class="h1">Cohorts</div><div class="sub">Every cohort you set up, lead or cover — from set-up to archive. Click a number to filter.</div></div><div class="r">${btn(ic("users") + "Cover &amp; access", "go", 'data-to="#/cover"', "gh")}${btn(ic("plus") + "New cohort", "newcoh")}</div></div>${coverNotices()}${upSection()}${kp}${tools}${body}`;
}
function vCohort(id, tab) {
  const c = cohOf(id); if (!c) return '<div class="empty">Cohort not found.</div>';
  const s = cst(c), m = metrics(c), T = tab || "overview", arch = s === "archived", h = cHealth(c);
  const tabs = [["overview", "Overview"], ["roster", "Roster"]].map(([k, l]) => `<span class="${T === k ? "on" : ""}" data-act="go" data-to="#/cohort/${c.id}${k === "overview" ? "" : "/" + k}">${l}</span>`).join("");
  const head = `${crumbs([["#/cohorts", "Cohorts"], [null, c.id]])}<div class="c phead"><span class="ico" style="width:52px;height:52px;border-radius:14px">${ic(arch ? "archive" : s === "completed" ? "cap" : "layers", 24)}</span><div style="flex:1"><div class="h1" style="font-size:22px">${c.id}</div><div class="sub" style="margin-top:2px">${c.site} · ${c.mine === false ? "lead " + c.lead : "primary instructor <b>you</b>"}${coveredBy(c) ? " · covered by " + coveredBy(c).by + " " + range(coveredBy(c)) : ""} · mentor ${c.mentor} · ${fd(c.start)} – ${c.gradDate} · ${m.n} trainees</div><div class="chips" style="margin-top:8px">${pill(s === "active" ? "t" : s === "completed" ? "g" : "x", s === "active" ? WD(c.cw, c.cd) : s === "completed" ? "Completed · graduated " + c.gradDate : "Archived " + archivedOn(c) + " · read-only")}${h.map(x => pill("a", x)).join("")}</div>${s === "active" ? `<div class="wkl big" style="margin-top:10px">${WEEKS.map(w => `<i class="${w.n < c.cw ? "d" : w.n === c.cw ? "cur" : ""}" title="Week ${w.n} · ${w.title}"></i>`).join("")}</div>` : ""}</div>
<div style="display:flex;gap:8px;flex-wrap:wrap">${s === "active" ? btn(ic("users") + "Daily view", "viewcoh", `data-c="${c.id}"`, "gh") + (c.ci >= 40 ? btn(ic("cap") + "Graduation", "go", `data-to="#/graduation" data-gc="${c.id}"`, "gh") : "") + (c.ci === 44 && c.trainees.every(t => life(t) !== "active") ? btn(ic("check") + "Close cohort", "closecoh", `data-c="${c.id}"`) : "") : s === "completed" ? btn(ic("dl") + "Final report", "finalcsv", `data-c="${c.id}"`, "gh") + btn(ic("archive") + "Archive cohort", "archive", `data-c="${c.id}"`) : btn(ic("dl") + "Final report", "finalcsv", `data-c="${c.id}"`, "gh") + btn("Restore", "restore", `data-c="${c.id}"`, "gh")}</div></div>
${arch ? `<div class="notice t">${ic("archive")}<span>This cohort is archived: it's read-only and hidden from your daily views. Records stay available here and in reports.</span></div>` : s === "completed" ? `<div class="notice t">${ic("cap")}<span>Everyone has graduated or moved. Archive the cohort to remove it from your daily views${S.auto.archive ? " — it will be archived automatically 30 days after graduation" : ""}.</span></div>` : ""}
<div><div class="seg">${tabs}</div></div>`;
  if (T === "roster") {
    const ord = { behind: 0, risk: 1, ok: 2, ext: 3, moved: 3, grad: 4, exit: 5 }, all = c.trainees.map(t => [t, stat(t), rideSum(t).sub.map(x => x.avg)]);
    const cnt = k => all.filter(([, st]) => k === "all" || st.status === k).length;
    const rv = r => r[2].length ? avg(r[2]) : 99, sorters = { status: (a, b) => ord[a[1].status] - ord[b[1].status], name: (a, b) => a[0].name.localeCompare(b[0].name), prog: (a, b) => a[1].prog - b[1].prog, att: (a, b) => (a[1].attPct ?? 101) - (b[1].attPct ?? 101), scc: (a, b) => (examBest(a[0], "scc") ?? 101) - (examBest(b[0], "scc") ?? 101), cap: (a, b) => (examBest(a[0], "cap") ?? 101) - (examBest(b[0], "cap") ?? 101), ride: (a, b) => rv(a) - rv(b) };
    if (S.rf !== "all" && !cnt(S.rf)) S.rf = "all";
    const rows = all.filter(([, st]) => S.rf === "all" || st.status === S.rf).sort(sorters[S.rsort] || sorters.status);
    const segs = [["all", "All"], ["behind", "Behind"], ["risk", "At risk"], ["ok", "On track"], ["grad", "Graduated"], ["ext", "Extended"], ["moved", "Moved"], ["exit", "Exited"]].filter(([k]) => k === "all" || cnt(k)).map(([k, l]) => `<span class="${S.rf === k ? "on" : ""}" data-act="rf" data-v="${k}">${l} · ${cnt(k)}</span>`).join("");
    const Hd = (k, t, cls = "") => `<span class="sortable ${cls}" data-act="rsort" data-v="${k}" title="${k === "name" || k === "status" ? "Sort" : "Lowest first"}">${t}${S.rsort === k ? " ▾" : ""}</span>`;
    return head + `<div><div class="seg">${segs}</div></div><div class="c" style="padding:12px"><div class="tlist"><div class="tr4 h">${Hd("name", "Trainee")}${Hd("status", "Status")}${Hd("prog", "Till date")}${Hd("att", "Attendance", "hide-sm")}${Hd("scc", "Safety", "hide-sm")}${Hd("cap", "Capstone", "hide-sm")}${Hd("ride", "Visit avg", "hide-sm")}</div>${rows.map(([t, st, r]) => `<div class="tr4" data-act="go" data-to="#/trainee/${t.id}"><div class="nm">${av(t.name, 28)}<span>${t.name}</span></div><div>${pill(STAT[st.status][0], STAT[st.status][1])}</div><div>${bar(st.prog)}<span class="m small">${st.prog}% · ${st.ontime}% complete</span></div><b class="hide-sm ${lowA(st.attPct) ? "neg" : ""}">${pctS(st.attPct)}</b><b class="hide-sm ${examBest(t, "scc") != null && examBest(t, "scc") < CONFIG.examPass ? "neg" : ""}">${examBest(t, "scc") != null ? examBest(t, "scc") + "%" : "—"}</b><b class="hide-sm ${examBest(t, "cap") != null && examBest(t, "cap") < CONFIG.examPass ? "neg" : ""}">${examBest(t, "cap") != null ? examBest(t, "cap") + "%" : "—"}</b><b class="hide-sm ${r.length && avg(r) < CONFIG.rideStandard ? "neg" : ""}">${r.length ? avg(r).toFixed(1) : "—"}</b></div>`).join("") || '<div class="empty">No trainees match.</div>'}</div><p class="m small" style="margin-top:8px">Click a column to sort — numbers sort lowest first, so the people who need help are on top.</p></div>`;
  }
  if (T === "grad") { S.gcoh = c.id; S.gtab = "grad"; return vGradHub(); }
  const sp = struggle([c]), wa = weekdayAtt([c]), mx = Math.max(10, ...wa), sccV = c.trainees.map(t => score(t, "scc")).filter(v => v != null);
  const go = (to, extra) => `data-act="cohgo" data-c="${c.id}" data-to="${to}" ${extra || ""}`, roster = rs => go(`#/cohort/${c.id}/roster`, `data-rs="${rs}"`);
  const ckGo = !arch && m.scc != null ? go("#/checkpoints", 'data-tab="ck" data-k="scc"') : "", rideGo = !arch && m.ride ? go("#/visits", 'data-tab="ride"') : "";
  const gradGo = arch ? roster("status") + ' data-rf="grad"' : go("#/graduation", 'data-tab="grad"');
  return head + `<div class="kgrid">${kcard("trend", "Complete", m.ontime + "%", "Cohort average · lowest first →", roster("prog"))}${kcard("badge", "Attendance", m.att + "%", "Cohort average · lowest first →", roster("att"), m.att < CONFIG.attThreshold ? "alert" : "")}${kcard("shield", "Safety check", m.scc != null ? m.scc + "%" : "—", m.sccPass != null ? m.sccPass + "% passed first time" + (ckGo ? " →" : "") : "Week 3 · Day 4", ckGo)}${kcard("ride", "Visit avg", m.ride || "—", "Mentor evaluations of every field visit" + (rideGo ? " →" : ""), rideGo)}${kcard("cap", s === "active" ? "Projected graduates" : "Graduated", s === "active" ? `${m.proj}<small> / ${m.n}</small>` : `${m.grads}<small> / ${m.n}</small>`, (s === "active" ? `${m.behind} behind · ${m.risk} at risk` : `${m.ext} extended · ${m.moved} moved`) + " →", gradGo)}</div>
<div class="g g2"><div class="c">${ct("trend", "On-time by week · vs your finished cohorts")}${lineChart([c], myC().filter(x => x !== c && cst(x) !== "active"))}</div><div class="c">${ct("bulb", "Where this cohort struggled")}<div class="rows">${sp.map(([i, p]) => `<div class="row"><div class="rm"><b>${WDi(i)} · ${dTitle(i)}</b><span>${p}% behind</span></div><div style="width:70px">${bar(p, p > 25 ? "r" : "a")}</div></div>`).join("") || '<div class="empty">Not enough data yet.</div>'}</div></div></div>
<div class="g g2"><div class="c">${ct("badge", "Late or absent by weekday")}<div class="hist">${["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, k) => `<div><b>${wa[k]}%</b><i style="height:${Math.max(4, wa[k] / mx * 110)}px;background:#8fd3c8"></i><span>${d}</span></div>`).join("")}</div></div><div class="c">${ct("shield", "Safety check score spread")}${sccV.length ? hist(sccV) : '<div class="empty">Opens ' + fs(c.plan[13]) + '</div>'}</div></div>`;
}
/* ---- Graduation checklist (enhanced) ---- */
const REQ_SHORT = [["Lessons & labs", "Every lesson and lab complete"], ["Climb + Safety check", "Week 1 climb practical and Week 3 Safety Competency Check passed"], ["Capstone", "Written + practical passed"], ["Field visits evaluated", "Every field visit evaluated by the mentor"], [`Attendance ≥ ${CONFIG.attThreshold}%`, "Present or late on training days"]];
function reqShort(t, j, v) {
  const c = cohOf(t.cohort), s = stat(t), nm = { climb: "Climb", scc: "Safety", cap: "Written", prac: "Practical" }, notP = ks => ks.filter(k => evPass(t, k) !== true).map(k => nm[k]).join(" + ");
  if (j === 0) return openItems(t) ? `${openItems(t)} open` : c.ci >= 44 ? "Done" : `${s.prog}%`;
  if (j === 1) return v == null ? "Week 3" : v ? "Passed" : notP(["climb", "scc"]);
  if (j === 2) return v == null ? "Week 7" : v ? "Passed" : notP(["cap", "prac"]);
  if (j === 3) { const r = rideSum(t); return r.rode.length ? `${r.sub.length}/${r.rode.length}` : "—"; }
  return pctS(s.attPct);
}
function nextSteps(x) {
  const t = x.t, c = cohOf(t.cohort), out = [];
  x.miss.forEach(j => {
    if (j === 0) out.push(["r", `Finish ${plural(openItems(t), "open lesson")}`]);
    if (j === 1 || j === 2) (j === 1 ? ["climb", "scc"] : ["cap", "prac"]).forEach(k => { const d = evData(t, k); if (!d || evPass(t, k) === true) return; const e = EV(k);
      out.push(d.noAtt ? ["a", `${e.short}: ${d.mk ? "make-up " + d.mk.on : "book a make-up"}`] : d.state !== "released" ? ["a", `${e.short}: waiting for your rating`] : d.retakeLeft ? ["r", `${e.short}: retake`] : ["r", `${e.short}: no retakes left`]); });
    if (j === 3) { const r = rideSum(t); out.push(["a", `${plural(r.pend.length, "field visit")} with ${first(c.mentor)}${r.over.length ? ` · ${r.over.length} overdue` : ""}`]); }
    if (j === 4) out.push(["r", `Attendance ${pctS(stat(t).attPct)}`]);
  });
  return out;
}
function vGrad(c) {
  const arch = cst(c) === "archived", open = c.ci >= 44 && !arch, pre = !open && !c.fin;
  const X = c.trainees.map(t => { const R = reqs(t); return { t, R, L: life(t), r: ready(t), miss: R.map((x, j) => x[1] === false ? j : -1).filter(j => j >= 0) }; });
  X.forEach(x => x.ok = pre ? !x.miss.length : x.r);
  const A = X.filter(x => x.L === "active"), okL = A.filter(x => x.ok), notL = A.filter(x => !x.ok), gN = X.filter(x => x.L === "grad").length, mvN = X.filter(x => x.L === "ext" || x.L === "moved").length, exN = X.filter(x => x.L === "exit").length;
  const F = S.gf || "all", RQ = S.greq, q = (S.gq || "").toLowerCase();
  const blk = REQ_SHORT.map((r, j) => [j, A.filter(x => x.R[j][1] === false).length]).sort((a, b) => b[1] - a[1])[0];
  const kc = (k, i, l, v, f, cls = "") => kcard(i, l, v, f, `data-act="gf" data-v="${k}" title="${F === k ? "Click to clear the filter" : "Click to filter the checklist"}"`, (F === k ? "on " : "") + cls);
  const kp = `<div class="kgrid">${kc("ready", "check", pre ? "On course" : "Ready to graduate", okL.length, pre ? "Nothing failing so far" : open ? "Meet every requirement" : "Met every requirement")}${kc("not", "warn", pre ? "Something to fix" : "Not ready", notL.length, notL.length && blk[1] ? `Top blocker: ${REQ_SHORT[blk[0]][0]} (${blk[1]})` : "Nobody blocked", notL.length ? "alert" : "")}${kc("grad", "cap", "Graduated", gN, c.fin ? "Program complete" : open ? "Today" : "On " + fd(c.plan[44]))}${kc("moved", "refresh", "Moved / extended", mvN, "Later cohort or catch-up plan")}${kc("exit", "logout", "Exited", exN, "Left before graduating")}</div>`;
  const N = A.length || 1, reqChart = `<div class="c">${ct("chart", pre ? "Requirements so far" : "What's blocking graduation", `<span class="m small">${A.length} trainees still in training · click a bar to filter</span>`)}${A.length ? `<div class="rqbs">${REQ_SHORT.map(([l, d], j) => { const met = A.filter(x => x.R[j][1] === true).length, no = A.filter(x => x.R[j][1] === false).length, pd = A.length - met - no;
    return `<div class="rqb ${RQ === j ? "on" : ""}" data-act="greq" data-v="${j}" title="${d}"><span class="rql"><b>${l}</b><small>${d}</small></span><div class="stk big"><i class="g" style="width:${met / N * 100}%"></i><i class="r" style="width:${no / N * 100}%"></i></div><span class="rqn">${no ? `<b class="neg">${no}</b> not met` : pd ? `<b>${pd}</b> not due yet` : `<b class="pos">All ${met}</b> met`}</span></div>`; }).join("")}</div><div class="lg" style="margin-top:10px"><span><i style="background:#34b38a"></i>Met</span><span><i style="background:#e06464"></i>Not met</span><span><i style="background:#eef2f1"></i>Not due yet</span></div>` : '<div class="empty">Nobody is still in training.</div>'}</div>`;
  const ordL = { active: 0, ext: 1, moved: 1, grad: 2, exit: 3 };
  const list = X.filter(x => F === "all" || (F === "ready" ? x.L === "active" && x.ok : F === "not" ? x.L === "active" && !x.ok : F === "grad" ? x.L === "grad" : F === "moved" ? (x.L === "ext" || x.L === "moved") : x.L === "exit"))
    .filter(x => RQ < 0 || (x.L === "active" && x.R[RQ][1] === false)).filter(x => !q || `${x.t.name} ${idOf(x.t)}`.toLowerCase().includes(q))
    .sort((a, b) => ordL[a.L] - ordL[b.L] || (a.ok ? 1 : 0) - (b.ok ? 1 : 0) || b.miss.length - a.miss.length || a.t.name.localeCompare(b.t.name));
  const status = x => { const t = x.t; if (x.L === "grad") return `<span class="nx g">${ic("cap", 12)}Graduated ${c.gradDate}</span>`; if (x.L === "exit") return `<span class="nx r">${ic("logout", 12)}Exited ${exitOf(t).on}</span>`; if (x.L === "moved") return `<span class="nx">${ic("refresh", 12)}Moved to ${moveOf(t).to}</span>`; if (x.L === "ext") return `<span class="nx">${ic("cal", 12)}Extended · catch-up plan</span>`;
    const st = nextSteps(x); if (!st.length) return x.r ? `<span class="nx g">${ic("check", 12)}Ready</span>` : `<span class="nx">${ic("clock", 12)}Nothing failing yet</span>`;
    return st.slice(0, 2).map(([k, l]) => `<span class="nx ${k}">${ic(k === "r" ? "x" : "clock", 12)}${l}</span>`).join("") + (st.length > 2 ? `<span class="nx">+${st.length - 2} more</span>` : ""); };
  const action = x => { const t = x.t; if (x.L === "grad") return btn(ic("cap") + "Certificate", "cert", `data-id="${t.id}"`, "xs gh"); if (x.L !== "active" || arch) return "";
    if (x.r && open) return btn(ic("cap") + "Graduate", "grad1", `data-id="${t.id}"`, "xs");
    return (openItems(t) ? btn(ic("send") + "Nudge", "nudge1", `data-id="${t.id}"`, "xs gh") : "") + (cst(c) === "active" && (open || x.miss.length) ? btn(ic("refresh"), "move1", `data-id="${t.id}" title="Move to a later cohort"`, "xs gh") : ""); };
  const rows = list.map(x => `<div class="gr ${x.L !== "active" ? "dim" : x.ok ? "okr" : ""}"><div class="nm" data-act="go" data-to="#/trainee/${x.t.id}">${av(x.t.name, 28)}<div style="min-width:0"><span style="display:block">${x.t.name}</span><small class="m">${idH(x.t)}</small></div></div>${x.R.map((r, j) => `<div class="rc" title="${esc(r[0] + ": " + r[2])}">${tick(x.L === "active" || x.L === "grad" ? r[1] : null)}<small>${reqShort(x.t, j, r[1])}</small></div>`).join("")}<div class="nxs">${status(x)}</div><div class="ga">${action(x)}</div></div>`).join("");
  const waitL = A.filter(x => x.R[3][1] === false), rideOnly = waitL.filter(x => x.miss.length === 1).length, pendIs = [...new Set(waitL.flatMap(x => rideSum(x.t).pend.map(r => r.i)))].filter(i => !reminded(c, i));
  const FLb = { ready: pre ? "On course" : "Ready to graduate", not: pre ? "Something to fix" : "Not ready", grad: "Graduated", moved: "Moved / extended", exit: "Exited" };
  const chips = [F !== "all" ? `<span class="fchip">${FLb[F]}<span data-act="gf" data-v="${F}" title="Clear">${ic("x", 12)}</span></span>` : "", RQ >= 0 ? `<span class="fchip">Missing: ${REQ_SHORT[RQ][0]}<span data-act="greq" data-v="${RQ}" title="Clear">${ic("x", 12)}</span></span>` : ""].join("");
  return `${waitL.length && open ? `<div class="notice t">${ic("ride")}<span><b>${plural(waitL.length, "trainee")} can't graduate until ${c.mentor} evaluates their remaining field visits</b>${rideOnly ? ` (for ${rideOnly === waitL.length ? (rideOnly > 1 ? "all of them" : "them") : rideOnly}, it's the only thing missing)` : ""}.</span><div class="r">${pendIs.length ? btn(ic("send") + "Remind " + first(c.mentor), "mremall", `data-c="${c.id}" data-is="${pendIs.join(",")}"`, "xs") : `<span class="m small">${ic("check", 12)} Reminded today</span>`}${btn(ic("ride") + "View", "rtabgo", `data-v="evals" data-c="${c.id}"`, "xs gh")}</div></div>` : ""}${pre ? `<div class="notice t">${ic("clock")}<span>Graduation is on <b>${fd(c.plan[44])}</b> (Week 9 · Day 5) — ${plural(tDaysLeft(c), "training day")} to go. This preview shows who is on course; Graduate opens on the day.</span></div>` : ""}
${kp}${reqChart}
<div class="c">${ct("cap", "Graduation checklist", `<div class="cinput">${ic("search")}<input id="gsq" placeholder="Name or ID" value="${esc(S.gq || "")}"></div>${btn(ic("dl") + "Export", "gradcsv", `data-c="${c.id}"`, "xs gh")}${open && okL.length ? btn(ic("cap") + `Graduate all ready (${okL.length})`, "gradall", `data-c="${c.id}"`, "xs") : ""}`)}
${chips ? `<div class="chips" style="margin:-4px 0 10px">${chips}<span class="lnk" data-act="gclear">Clear all</span></div>` : ""}
<div class="gr h"><span>Trainee</span>${REQ_SHORT.map(([l]) => `<span>${l.replace(" + ", " +<br>").replace("Attendance ", "Attend.<br>")}</span>`).join("")}<span>What's left</span><span></span></div>${rows || '<div class="empty">No trainees match.</div>'}
<div class="lg" style="margin-top:12px"><span>${tick(true)}Met</span><span>${tick(false)}Not met</span><span>${tick(null)}Not due yet</span><span class="m">Hover a tick for the detail · click a name for the full record.</span></div></div>`;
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
<div class="c">${ct("clock", "Next sessions")}<div class="rows">${up.slice(0, 8).map(([d, cid, lab, wd, ii]) => `<div class="row clk" data-act="mats" data-c="${cid}" data-i="${ii}"><span class="ico">${ic(lab.includes("Exam") ? "shield" : lab.includes("Field visit") ? "ride" : lab.includes("Graduation") ? "cap" : "lab")}</span><div class="rm"><b>${lab}</b><span>${fd(d)} · ${cid} · ${wd}</span></div></div>`).join("") || '<div class="empty">Nothing scheduled.</div>'}</div></div></div>`;
}
/* ---- Program plan ---- */
function vPlan() {
  let h = `<div class="ph blank"></div>` + ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(d => `<div class="ph">${d}</div>`).join("");
  WEEKS.forEach(w => { h += `<div class="pw">Week ${w.n}</div>`; let d = 1;
    w.segs.forEach(([t, label, n]) => { const merge = t === "train" || label === "Capstone", parts = merge ? [[d, n]] : Array.from({ length: n }, (_, i) => [d + i, 1]);
      parts.forEach(([sd, span]) => { const tags = activeC().filter(c => c.cw === w.n && c.cd >= sd && c.cd < sd + span).map(c => `<i>${c.id.slice(3)}</i>`).join("");
        h += `<div class="pcell k-${label === "Capstone" ? "train" : t}" style="grid-column:span ${span}">${esc(label)}${tags ? `<span class="tags">${tags}</span>` : ""}</div>`; }); d += n; }); });
  return `<div class="hd"><div><div class="h1">Program Plan</div><div class="sub">Reimagined New Hire Training · 9 weeks. Tags show where each active cohort is today.</div></div></div>
<div class="c"><div class="p9">${h}</div><div class="lg" style="margin-top:12px"><span><i style="background:#b85a27"></i>Classroom & lab</span><span><i style="background:#6fa3d9"></i>Dispatch / onboarding</span><span><i style="background:#a8d672"></i>Field visit (mentor)</span><span><i style="background:#f5ea4c"></i>Checkpoint</span></div></div>
<div class="g g2">${activeC().map(c => `<div class="c">${ct("users", c.id, pill("t", WD(c.cw, c.cd)))}<b style="color:var(--navy)">${WEEKS[c.cw - 1].title}</b><p class="sub">${WEEK_INFO[c.cw][1]}</p><div class="m small" style="margin-top:8px">${c.trainees.length} trainees · ${c.site} · graduation ${c.gradDate}</div></div>`).join("")}</div>`;
}
/* ---- Reports ---- */
function vReports() {
  const sums = scopeC().map(c => { const st = c.trainees.map(stat), m = metrics(c), beh = c.trainees.filter((t, i) => st[i].status === "behind");
    const txt = c.fin ? `${c.id} completed on ${c.gradDate}. ${m.grads} of ${m.n} graduated${m.ext ? `, ${m.ext} extended` : ""}. On-time completion ${m.ontime}%, attendance ${m.att}%, Safety check average ${m.scc}%, field visit average ${m.ride}.` : `${c.id} is on ${WD(c.cw, c.cd)} (${WEEKS[c.cw - 1].title}). ${m.n} trainees · on-time ${m.ontime}% · attendance ${m.att}%. ${beh.length ? `${beh.length} behind (${beh.map(t => t.name).slice(0, 4).join(", ")}${beh.length > 4 ? "…" : ""}) — all have been messaged.` : "No one is behind."} ${m.risk ? m.risk + " at risk and being watched." : ""} Projected to graduate on time: ${m.proj} of ${m.n}.`;
    return `<div class="c">${ct("file", `${c.fin ? "Final summary" : "Weekly summary"} · ${c.id}`, btn("Copy", "copy", `data-t="${esc(txt)}"`, "xs gh") + btn(ic("send") + "Send to manager", "sendmgr", `data-c="${c.id}"`, "xs"))}<div class="mini" style="margin-bottom:12px">${sbox("Complete", m.ontime + "%", "lessons finished so far")}${sbox("Attendance", m.att + "%", "present or late, till date")}${c.fin ? sbox("Graduated", m.grads, "certified") : sbox("Behind", m.behind, "lessons open from earlier")}${c.fin ? sbox("Moved cohort", m.ext, "continuing with a later cohort") : sbox("Projected", m.proj + "/" + m.n, "on course to graduate")}</div><div class="bub">${esc(txt)}</div></div>`; }).join("");
  const arch = COH.filter(c => cst(c) !== "active").map(c => `<div class="row"><span class="ico">${ic(cst(c) === "archived" ? "archive" : "cap")}</span><div class="rm"><b>${c.id} · final cohort report</b><span>${cst(c) === "archived" ? "Archived " + archivedOn(c) : "Completed " + c.gradDate} · ${metrics(c).grads} graduated</span></div>${btn(ic("dl") + "CSV", "finalcsv", `data-c="${c.id}"`, "xs gh")}</div>`).join("");
  return `<div class="hd"><div><div class="h1">Reports</div><div class="sub">Generated from the same data you see every day — nothing to compile by hand.</div></div><div class="r">${btn(ic("dl") + "Export CSV", "csv", "", "gh")}${btn(ic("file") + "Print / PDF", "pdf")}</div></div>
<div class="notice t">${ic("bolt")}<span>${S.auto.weekly ? "A weekly summary is drafted automatically every Friday at 4 PM." : "Weekly auto-drafts are off — turn them on in Uploads & automation."} Review and send, or let it go to managers as is.</span></div>${sums}
<div class="c">${ct("archive", "Completed & archived cohorts")}<div class="rows">${arch}</div></div>`;
}
/* ================= v5: lesson detail · live sessions · field visits · checkpoints & L1 ================= */
const LM = i => LESSON_MAP[(Math.floor(i / 5) + 1) + "-" + (i % 5 + 1)] || [];
const isLive = i => { const l = dLab(i); return !!l && !/Exam|Field visit review|Graduation/.test(l); };
const AK = { P: "att", L: "attl", A: "abs", E: "exc" }; /* E = visit cancelled by the mentor (no Excused mark any more) */
const LS = { ok: ["g", "Complete"], late: ["g", "Complete"], open: ["r", "Not complete · carried forward"], prog: ["t", "In progress"], ns: ["x", "Not started"], up: ["u", "Upcoming"], att: ["g", "Attended"], attl: ["a", "Attended · late"], abs: ["r", "Absent"], exc: ["x", "Visit cancelled"], today: ["t", "Today's session"], pvlab: ["x", "Instructor-led session"] };
const LLEG = `<div class="lg"><span><i class="ldot g"></i>Complete / attended</span><span><i class="ldot r"></i>Not complete (behind) / absent</span><span><i class="ldot a"></i>Arrived late to a lab</span><span><i class="ldot t"></i>In progress / today</span><span><i class="ldot x"></i>Not started</span><span class="m">Lab = instructor-led session; its status is the attendance mark.</span></div>`;
/* lessons of one training day for one trainee, grouped by module */
function dayDetail(t, i) {
  if (t.preview) return pvDay(t, i);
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
/* ---- v15 · trainee week gating (applies to the TRAINEE only — instructors see everything) ----
   Day level: unfinished lessons carry forward to the next day (no day lock).
   Week level: the trainee moves to the next week only when every self-paced lesson of the current week is complete. */
function weekGate(t) {
  const c = cohOf(t.cohort); if (c.fin || exitOf(t)) return null;
  for (let w = 1; w <= c.cw; w++) {
    const left = [0, 1, 2, 3, 4].map(j => (w - 1) * 5 + j).filter(i => i <= c.ci).reduce((a, i) => a + lessonsOf(t, i).filter(l => l.kind === "s" && !["ok", "late"].includes(l.st)).length, 0);
    const future = w === c.cw ? [0, 1, 2, 3, 4].map(j => (w - 1) * 5 + j).filter(i => i > c.ci).reduce((a, i) => a + LM(i).reduce((b, m) => b + m[1].filter(l => l[1] === "s").length, 0), 0) : 0;
    if (w < c.cw && left) return { w, left, held: true };
    if (w === c.cw) return { w, left: left + future, held: false };
  }
  return null;
}
function gateNote(t, g) {
  if (!g) return "";
  const nm = first(t.name);
  return g.held
    ? `<div class="notice r" style="margin-bottom:12px">${ic("lock")}<span><b>${nm} is held in Week ${g.w}.</b> ${plural(g.left, "lesson")} from Week ${g.w} still open — Week ${g.w + 1} stays locked for ${nm} until they're done. Work carried forward from earlier days is allowed.</span><div class="r">${btn(ic("send") + "Nudge", "nudge1", `data-id="${t.id}"`, "xs gh")}</div></div>`
    : `<div class="notice t" style="margin-bottom:12px">${ic("lock")}<span><b>Trainee gating:</b> unfinished lessons carry forward day to day. Week ${g.w + 1 <= 9 ? g.w + 1 : g.w} opens for ${nm} only after all of Week ${g.w} is complete — <b>${plural(g.left, "lesson")} left</b> this week.</span></div>`;
}
/* ---- trainee page: modules & lessons by week ---- */
function lessonCard(t) {
  const c = cohOf(t.cohort), maxW = c.fin ? 9 : c.cw, W = Math.min((S.tw || {})[t.id] || maxW, maxW), tot = lessonTotals(t);
  const g = weekGate(t);
  const tabs = WEEKS.map(w => w.n <= maxW ? `<span class="${w.n === W ? "on" : ""}" data-act="tweek" data-id="${t.id}" data-w="${w.n}">Week ${w.n}</span>` : `<span class="off" title="${g && w.n === g.w + 1 ? `Opens for ${first(t.name)} once Week ${g.w} is complete` : "Opens " + fs(c.plan[(w.n - 1) * 5])}">${ic("lock", 11)} Week ${w.n}</span>`).join("");
  const days = [0, 1, 2, 3, 4].map(j => { const i = (W - 1) * 5 + j, key = t.id + "-" + i, mods = dayDetail(t, i), self = mods.flatMap(m => m.ls).filter(l => l.kind === "s"), done = self.filter(l => ["ok", "late"].includes(l.st)).length, nOpen = self.filter(l => l.st === "open").length, nLate = 0;
    const ty = dayType(W, j + 1), future = i > c.ci || (i === c.ci && c.fin && false);
    const pill2 = i > c.ci ? pill("x", "Upcoming") : i === c.ci && !c.fin ? pill("t", "Today") : !self.length ? pill("x", ty.type === "chk" ? "Checkpoint" : isRide(i) ? "Field visit day" : "Lab day") : nOpen ? pill("r", nOpen + " carried forward") : pill("g", "All complete");
    const isOpen = S.texp[key] !== undefined ? S.texp[key] : (i === c.ci || nOpen > 0);
    const body = !mods.length ? `<div class="m small" style="padding:6px 2px">${isRide(i) ? `Field visit with mentor ${c.mentor}${i < c.ci ? " · " + (ATTL[attAt(t, i)] || "") : ""}` : ty.type === "chk" ? `Checkpoint: ${ty.label}` : "Instructor-led day"}</div>` : mods.map(m => { const ms = m.ls.filter(l => l.kind === "s"), md = ms.filter(l => ["ok", "late"].includes(l.st)).length; return `<div class="mdl"><div class="mdh"><b>${esc(m.name)}</b><span>${ms.length ? `${md} of ${ms.length} done` : "Instructor-led"}</span></div>${m.ls.map(lrow).join("")}</div>`; }).join("");
    return `<div class="dayx ${isOpen ? "open" : ""}"><div class="dxh" data-act="texp" data-k="${key}" data-v="${isOpen ? 0 : 1}"><span class="chev">${ic("chev", 14)}</span><div class="dxt"><b>Day ${j + 1} · ${dTitle(i)}</b><span>${fd(c.plan[i])} · ${mods.length ? `${mods.length} module${mods.length > 1 ? "s" : ""} · ${self.length} self-paced lesson${self.length === 1 ? "" : "s"}` : ty.label}</span></div>${self.length && i <= c.ci ? `<div class="dxp">${bar(pct(done, self.length), nOpen ? "r" : "")}<span>${done}/${self.length}</span></div>` : ""}${pill2}</div>${isOpen ? `<div class="dxb">${body}</div>` : ""}</div>`; }).join("");
  return `<div class="c">${ct("layers", "Modules & lessons", `<span class="m small">Click a day to see every lesson</span>`)}
${gateNote(t, g)}<div class="ltot">${sbox("Complete", `${tot.ok + tot.late}<small> / ${tot.all}</small>`, "self-paced lessons finished so far")}${sbox("Not complete", tot.open, "still open from earlier days (carried forward)", tot.open ? "neg" : "")}${sbox("Completion", pct(tot.ok + tot.late, tot.all) + "%", "of lessons due so far")}</div>
<div class="wtabs">${tabs}</div><p class="sub" style="margin:2px 0 10px"><b style="color:var(--navy)">Week ${W} · ${WEEKS[W - 1].title}</b> — ${WEEK_INFO[W][1]}</p>${days}${LLEG}</div>`;
}
/* ---- drawer: which lessons are open, today's modules ---- */
function drawerLessons(t) {
  const c = cohOf(t.cohort), openL = []; for (let i = 0; i < c.ci; i++) if (t.days[i].st === "b") lessonsOf(t, i).filter(l => l.st === "open").forEach(l => openL.push(l));
  const todayM = !c.fin ? dayDetail(t, c.ci) : [];
  return `${openL.length ? `<div><div class="lbl">Open lessons · behind</div>${openL.slice(0, 6).map(l => `<div class="lrow"><i class="ldot r"></i><span class="lt">${esc(l.title)}<small>${esc(l.mod)} · ${WDi(l.i)}</small></span></div>`).join("")}${openL.length > 6 ? `<div class="m small">+${openL.length - 6} more</div>` : ""}</div>` : ""}
${todayM.length ? `<div><div class="lbl">Today's modules</div>${todayM.map(m => { const s = m.ls.filter(l => l.kind === "s"), d = s.filter(l => l.st === "ok").length; return `<div class="lrow"><i class="ldot ${!s.length ? LS[m.ls[0].st][0] : d === s.length ? "g" : d ? "t" : "x"}"></i><span class="lt">${esc(m.name)}</span><span class="ls">${s.length ? `${d}/${s.length} done` : "Lab"}</span></div>`; }).join("")}</div>` : ""}`;
}
/* ---- field visit log + L1 + exam sections (seeded) ---- */
function l1Of(t, k) { const c = cohOf(t.cohort); if (c.ci <= L1_POINTS.find(p => p.k === k).i) return null; const R = rng(t.id + k + "l1"); if (!(S.l1rem || {})[t.id + k] && R() < .08 + t.risk * .15) return { resp: false }; return { resp: true, a: L1_QUESTIONS.map(() => Math.max(1, Math.min(5, Math.round(4.3 - t.risk * 2 + (R() - .5) * 1.8)))), cm: L1_COMMENTS[Math.floor(R() * L1_COMMENTS.length)] }; }
function secOf(t, k) { const v = score(t, k); if (v == null) return null; const R = rng(t.id + k + "sec"); return EXAM_SECTIONS[k].map(() => Math.max(20, Math.min(100, Math.round((v + (R() - .5) * 26) / 5) * 5))); }
const hbars = (rows, max, fmt, low) => `<div class="hbars">${rows.map(([l, v], k) => `<div class="hb ${k === low ? "low" : ""}"><span>${l}</span><div class="bar ${v / max < .6 ? "r" : v / max < .75 ? "a" : ""}"><i style="width:${pct(v, max)}%"></i></div><b>${fmt(v)}</b></div>`).join("")}</div>`;
const pickC = (key, list) => { const l = list || activeC(); if (S.coh !== "ALL" && cohOf(S.coh) && l.includes(cohOf(S.coh))) return cohOf(S.coh); return cohOf(S[key]) && l.includes(cohOf(S[key])) ? cohOf(S[key]) : l[0]; };
const cohSeg = (key, list) => S.coh !== "ALL" ? "" : (list || activeC()).length > 6 ? `<div class="ctool"><span class="m small" style="font-weight:700">Cohort</span><select class="rsel" data-pk="${key}">${(list || activeC()).map(c => `<option value="${c.id}" ${pickC(key, list) === c ? "selected" : ""}>${c.id} · ${LOC(c)} · ${cst(c) === "active" ? "W" + c.cw : cst(c)}</option>`).join("")}</select></div>` : `<div class="seg">${(list || activeC()).map(c => `<span class="${pickC(key, list) === c ? "on" : ""}" data-act="pickc" data-k="${key}" data-v="${c.id}">${c.id} · W${c.cw}</span>`).join("")}</div>`;
/* ---- Attendance › Live sessions ---- */
function vLive() {
  const c = pickC("acoh"), ts = inC(c), past = [...Array(45).keys()].filter(i => isLive(i) && i < c.ci), next = [...Array(45).keys()].filter(i => isLive(i) && i >= c.ci).slice(0, 3);
  if (!past.length) return `${cohSeg("acoh")}<div class="c"><div class="empty">No live sessions held yet for ${c.id}. ${next[0] != null ? `First one: <b>${dLab(next[0])}</b> on ${fd(c.plan[next[0]])}.` : ""}</div></div>`;
  const rows = past.map(i => { const n = k => ts.filter(t => attAt(t, i) === k).length, P = n("P"), L = n("L"), A = n("A"), E = n("E"), base = ts.length - E; return { i, P, L, A, E, rate: pct(P + L, base) }; });
  const avgR = Math.round(avg(rows.map(r => r.rate))), lateT = rows.reduce((a, r) => a + r.L, 0), absT = rows.reduce((a, r) => a + r.A, 0);
  const worst = ts.map(t => [t, past.filter(i => attAt(t, i) === "A").length, past.filter(i => attAt(t, i) === "L").length]).filter(x => x[1] || x[2] > 1).sort((a, b) => b[1] - a[1] || b[2] - a[2]).slice(0, 5);
  return `${cohSeg("acoh")}<div class="kgrid k4">${kcard("lab", "Sessions held", past.length, "Labs & classroom days run by you", "", "")}${kcard("badge", "Avg session attendance", avgR + "%", "Present or late ÷ trainees expected")}${kcard("clock", "Late arrivals", lateT, "Across all sessions so far")}${kcard("warn", "Absences", absT, "Across all sessions so far", "", absT ? "alert" : "")}</div>
<div class="g gside"><div class="c">${ct("lab", `Live sessions · ${c.id}`, `<span class="m small">Newest first · click a session to see or correct the roster</span>`)}<div class="tlist"><div class="tr5 h"><span>Session</span><span>Attendance</span><span>Present</span><span>Late</span><span>Absent</span></div>${rows.slice().reverse().map(r => `<div class="tr5" data-act="sess" data-c="${c.id}" data-i="${r.i}"><div><b>${dTitle(r.i)}</b><small>${dLab(r.i)} · ${fd(c.plan[r.i])} · ${WDi(r.i)}</small></div><div><div class="stk"><i class="g" style="width:${pct(r.P, ts.length)}%"></i><i class="a" style="width:${pct(r.L, ts.length)}%"></i><i class="r" style="width:${pct(r.A, ts.length)}%"></i></div><small>${r.rate}% attended</small></div><b>${r.P}</b><b class="${r.L ? "amb" : ""}">${r.L}</b><b class="${r.A ? "neg" : ""}">${r.A}</b></div>`).join("")}</div>
<div class="lg" style="margin-top:10px"><span><i style="background:#34b38a"></i>Present</span><span><i style="background:#f2b03d"></i>Late</span><span><i style="background:#e06464"></i>Absent</span><span class="m">Cancelled field visit days are left out of the rate.</span></div></div>
<div class="g" style="align-content:start"><div class="c">${ct("warn", "Most missed")}<p class="sub" style="margin:-6px 0 6px">Trainees with absences or repeated late arrivals at live sessions.</p>${worst.length ? worst.map(([t, a, l]) => `<div class="row clk" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 28)}<div class="rm"><b>${t.name}</b><span>${a} absent · ${l} late</span></div></div>`).join("") : '<div class="empty">Full attendance so far.</div>'}</div>
<div class="c">${ct("cal", "Next sessions")}${next.map(i => `<div class="row"><span class="ico">${ic("lab")}</span><div class="rm"><b>${dTitle(i)}</b><span>${dLab(i)} · ${fd(c.plan[i])}${i === c.ci ? " · today" : ""}</span></div></div>`).join("") || '<div class="empty">No more sessions.</div>'}</div></div></div>`;
}
/* ---- Attendance › Field visits ---- */
function vRides() {
  const c = pickC("acoh"), ts = inC(c), rd = RIDE_DAYS.filter(i => i < c.ci);
  if (!rd.length) return `${cohSeg("acoh")}<div class="c"><div class="empty">No field visits yet for ${c.id}. First field visit: <b>${WDi(RIDE_DAYS[0])}</b> · ${fd(c.plan[RIDE_DAYS[0]])} with ${c.mentor}.</div></div>`;
  const logs = ts.map(t => rd.map(i => rideOf(t, i))), flat = logs.flat().filter(Boolean), rode = flat.filter(l => l.kind === "ride"), base = flat.filter(l => l.kind === "ride" || l.kind === "absent").length;
  const todayRide = isRide(c.ci) && live(c);
  const head = rd.map((i, j) => `<div class="hh">${j && holGap(c, rd[j - 1], i) ? `<span class="hgap" title="${esc(holGap(c, rd[j - 1], i))}">${ic("cal", 10)} after holiday</span>` : ""}W${Math.floor(i / 5) + 1}·D${i % 5 + 1}<br>${fs(c.plan[i])}</div>`).join("");
  let g = `<div class="heat" style="grid-template-columns:minmax(150px,190px) repeat(${rd.length},minmax(0,1fr)) 80px"><div></div>${head}<div class="hh">Field visits · hours</div>`;
  ts.forEach((t, k) => { const L = logs[k], r = L.filter(l => l && l.kind === "ride").length, h = L.reduce((a, l) => a + (l ? l.log.hrs : 0), 0), n = L.filter(l => l && (l.kind === "ride" || l.kind === "absent")).length;
    g += `<div class="nm" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 24)}<span>${t.name}</span></div>${L.map((l, j) => !l ? `<div class="hc u" title="After exit"></div>` : `<div class="hc ${l.kind === "cancel" ? "cx" : l.a === "P" ? "d" : l.a === "L" ? "l" : l.a === "A" ? "ab" : "u"}" data-act="rview" data-id="${t.id}" data-i="${rd[j]}" title="${fs(c.plan[rd[j]])} · ${l.kind === "cancel" ? "Cancelled by mentor · " + esc(l.why) : ATTL[l.a] + " · " + l.log.hrs + "h · " + l.log.jobs + " jobs"}">${l.kind === "cancel" ? "C" : l.a === "P" ? l.log.hrs : l.a}</div>`).join("")}<div style="text-align:center"><b class="small">${r}/${n}</b><span class="m small"> · ${h}h</span></div>`; });
  g += "</div>";
  return `${cohSeg("acoh")}${c.off ? offBanner(c, "No field visit today.") : ""}${todayRide ? `<div class="notice t">${ic("ride")}<span><b>Today is a field visit day for ${c.id}.</b> ${c.mentor} records who attended and evaluates every field visit; it appears here as they log it.</span><div class="r">${btn("Mentor updates", "go", 'data-to="#/visits"', "xs")}</div></div>` : ""}
<div class="kgrid k4">${kcard("ride", "Field visits so far", `${rode.length}<small> / ${base}</small>`, `${rd.length} field visit days × ${ts.length} trainees, cancelled field visits not counted`)}${kcard("badge", "Field visit attendance", pct(rode.length, base) + "%", "Field visits taken ÷ field visits scheduled (cancelled not counted)")}${kcard("clock", "Hours with mentor", Math.round(rode.reduce((a, l) => a + l.log.hrs, 0)), `Avg ${(avg(rode.map(l => l.log.hrs)) || 0).toFixed(1)} h per field visit`)}${kcard("check", "Jobs per field visit", (avg(rode.map(l => l.log.jobs)) || 0).toFixed(1), "Average installs or repairs worked")}</div>
<div class="c">${ct("ride", `Field visit log · ${c.id}`, `<span class="m small">Mentor: ${c.mentor} · click a cell for the field visit</span>`)}<p class="sub" style="margin:-6px 0 10px">One column per field visit day. The number is hours on the visit; <b>A</b> = absent, <b>L</b> = late, <b>C</b> = cancelled by the mentor (weather, truck, customer — not counted against the trainee). Ratings are under <b>Field visits › Field visit evaluations</b>.</p>${g}
<div class="lg" style="margin-top:10px"><span><i style="background:#34b38a"></i>Attended</span><span><i style="background:#f2b03d"></i>Late start</span><span><i style="background:repeating-linear-gradient(135deg,#e06464 0 3px,#f08a8a 3px 6px)"></i>Absent</span><span><i style="background:#dfe5e4"></i>C · Cancelled by mentor</span><span class="m">"after holiday" in a header = a holiday fell between two field visit days (hover for which)</span></div></div>`;
}
/* holiday between two plan days (shown as a divider in field visit logs / weekly cards) */
function holGap(c, a, b) { const out = []; for (let d = new Date(c.plan[a].getFullYear(), c.plan[a].getMonth(), c.plan[a].getDate() + 1); d < c.plan[b]; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) if (HOLIDAYS[iso(d)]) out.push(`${HOLIDAYS[iso(d)]} (${fs(d)})`); return out.join(", "); }
const holIn = (c, a, b) => { const out = []; for (let d = new Date(c.plan[a]); d <= c.plan[b]; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) if (HOLIDAYS[iso(d)]) out.push([HOLIDAYS[iso(d)], d]); return out; };
/* ================= v6 → v12: program checkpoints (instructor-rated) ================= */
const scaleLbl = (e, v) => v == null ? "—" : `${v} · ${SCALE[e.scale][v - 1]}`;
const EVST = { pending: ["a", "To evaluate"], draft: ["t", "Draft saved"], done: ["g", "Released"], noatt: ["a", "No attempt"], mk: ["x", "Make-up booked"] };
const resPill = d => !d.done ? pill("x", "Not rated") : d.pass ? pill("g", "Pass") : pill("r", "Not yet");
const absTxt = (t, d) => `absent ${fd(cohOf(t.cohort).plan[d.e.i])}`;
const evInput = (t, d) => d.noAtt ? (d.mk ? `Make-up booked for ${d.mk.on}` : `${d.e.kind === "exam" ? "No attempt yet" : "Not assessed"} · ${absTxt(t, d)}`) : d.e.kind === "exam" ? (d.att > 1 && d.state !== "released" ? `Retake in · ${d.autoR}% (was ${d.auto}%)` : `Exam ${d.auto}%${d.autoR != null ? " → retake " + d.autoR + "%" : ""} · auto-marked`) : d.att > 1 && d.state !== "released" ? `Re-assessment · attempt ${d.att}` : "Observed in the lab · rate from your notes";
function evRow(x, showC) {
  const { t, d, e } = x, st = EVST[x.state], na = x.state === "noatt" || x.state === "mk";
  const act = na ? (x.state === "noatt" ? btn(ic("cal") + "Book make-up", "makeup", `data-id="${t.id}" data-k="${e.k}"`, "xs") : btn("View", "evopen", `data-id="${t.id}" data-k="${e.k}"`, "xs gh")) : btn(x.state === "done" ? "View" : x.state === "draft" ? "Continue" : "Evaluate", "evopen", `data-id="${t.id}" data-k="${e.k}"`, "xs " + (x.state === "done" ? "gh" : ""));
  return `<div class="qitem2 ${na ? "na" : ""}" data-act="evopen" data-id="${t.id}" data-k="${e.k}">${av(t.name, 30)}<div class="rm"><b>${t.name}${t.tempId ? ' <span class="pill x tmp">Temp ID</span>' : ""}</b><span>${e.title}${showC ? " · " + x.c.id : ""} · ${d.when}${d.att > 1 ? ` · <b class="amb">attempt ${d.att}</b>` : ""}</span></div><span class="small m qin">${evInput(t, d)}</span><span>${x.state === "done" ? resPill(d) : pill(st[0], d.att > 1 && !na ? (e.kind === "exam" ? "Retake in" : "Re-assess") : st[1])}</span>${act}</div>`;
}
const rubricBox = e => `<div class="rub"><div class="lbl">Fixed parameters · rated ${e.scale === 4 ? "1–4" : "1–5"}</div>${e.params.map(([n, dsc], j) => `<div class="rubr"><b>${j + 1}. ${n}</b><span>${dsc}</span></div>`).join("")}<div class="rubs">${SCALE[e.scale].map((l, j) => `<span><i>${j + 1}</i>${l}</span>`).join("")}</div><div class="note" style="margin-top:8px"><b>Result rule:</b> ${e.rule} Retakes allowed: ${CONFIG.retakesAllowed}.</div></div>`;
function vEvalHub() {
  const group = "prog", T = (S.etab || {})[group] || "todo";
  const all = evalItems(group), pend = all.filter(x => x.state !== "done"), multi = S.coh === "ALL";
  const tabs = [["todo", `To evaluate · ${pend.filter(x => x.state !== "mk").length}`], ["res", "Results & analytics"]].map(([k, l]) => `<span class="${T === k ? "on" : ""}" data-act="etab" data-g="${group}" data-v="${k}">${l}</span>`).join("");
  const head = `<div class="hd"><div><div class="h1">Program checkpoints</div><div class="sub">Checks that a trainee has learnt each course: practicals you observe and exams that are auto-marked, each rated by you on fixed parameters. Field visits are evaluated by the mentor, not here.</div></div><div class="r">${btn(ic("up") + "Upload exam scores", "upload", `data-t="scores"`, "gh")}</div></div>${offBanners("Checkpoint work can still be done; make-up and retake dates skip the holiday.")}<div><div class="seg">${tabs}</div></div>`;
  if (T === "res") return head + vEvalResults(group);
  const cards = PROG.map(e => { const items = all.filter(x => x.e.k === e.k), p = items.filter(x => x.state !== "done").length, dn = items.length - p, reached = items.length > 0, na = items.filter(x => x.state === "noatt" || x.state === "mk").length;
    const nxt = scopeC().map(c => c.ci <= e.i ? c.plan[e.i] : null).filter(Boolean).sort((a, b) => a - b)[0];
    return `<div class="ecard ${S.ek === e.k ? "on" : ""} ${reached ? "" : "off"}" ${reached ? `data-act="ek" data-v="${e.k}"` : ""}><div class="lbl">${WDi(e.i)}</div><b>${e.title}</b><span class="m small">${e.course}</span>${reached ? `<div class="ecn"><span><b class="${p ? "amb" : ""}">${p - na}</b> to evaluate</span><span><b>${dn}</b> released</span>${na ? `<span><b class="amb">${na}</b> absent</span>` : ""}</div>` : `<span class="m small" style="margin-top:6px">${ic("lock", 12)} ${nxt ? "Opens " + fs(nxt) : "Not reached"}</span>`}</div>`; }).join("");
  const sel = PROG.find(e => e.k === S.ek) || null, fl = sel ? pend.filter(x => x.e.k === sel.k) : pend;
  const rank = x => x.d.att > 1 && x.state === "pending" ? 0 : x.state === "draft" ? 1 : x.state === "pending" ? 2 : x.state === "noatt" ? 3 : 4;
  const ord = fl.slice().sort((a, b) => rank(a) - rank(b) || b.e.i - a.e.i), rateable = ord.filter(x => x.state === "pending" || x.state === "draft");
  return `${head}<div class="ecards">${cards}</div>
${sel ? `<div class="c">${ct("clip", `What you rate · ${sel.title}`, `<span class="lnk" data-act="ek" data-v="">${ic("x")} Show all</span>`)}<p class="sub" style="margin:-6px 0 10px">${sel.input}.</p>${rubricBox(sel)}</div>` : `<p class="m small" style="margin:-4px 0 0">Click a card to see its fixed parameters and filter the list.</p>`}
<div class="c">${ct("clip", `Waiting for you${sel ? " · " + sel.short : ""}`, rateable.length ? btn(ic("play") + "Start evaluating", "evopen", `data-id="${rateable[0].t.id}" data-k="${rateable[0].e.k}"`, "xs") : "")}${ord.length ? ord.map(x => evRow(x, multi)).join("") : `<div class="empty">Nothing waiting${sel ? " for " + sel.short : ""} — all evaluated.</div>`}
<p class="m small" style="margin-top:10px"><b>Absent on the day</b> = no attempt (exam) or not assessed (practical). It can't be released — book a make-up on the next training day. <b>Retake in / Re-assess</b> = a second attempt after a Not yet; the first result stays in history.</p></div>`;
}
function vEvalResults() {
  const list = PROG, c = pickC("kcoh", myC().filter(x => cst(x) !== "archived")), ts = inC(c);
  const reached = list.filter(e => c.ci > e.i), sel = reached.find(e => e.k === S.rk) || reached[reached.length - 1];
  const cards = list.map(e => { if (c.ci <= e.i) return `<div class="cpc off"><div class="lbl">${WDi(e.i)}</div><b>${e.title}</b><span class="m small">${ic("lock", 12)} Opens ${fs(c.plan[e.i])}</span></div>`;
    const ds = ts.map(t => evData(t, e.k)).filter(d => d.state === "released"), pass = ds.filter(d => d.pass).length;
    return `<div class="cpc ${sel === e ? "on" : ""}" data-act="rk" data-v="${e.k}"><div class="lbl">${WDi(e.i)} · ${fs(c.plan[e.i])}</div><b>${e.title}</b><div class="kv">${ds.length ? pct(pass, ds.length) + "%" : "—"}</div><span class="m small">${ds.length ? `passed · ${pass} of ${ds.length} released` : "none released yet"}</span><span class="cpf">${ts.length - ds.length} still to evaluate</span></div>`; }).join("");
  if (!sel) return `${S.coh === "ALL" ? cohSeg("kcoh", myC().filter(x => cst(x) !== "archived")) : ""}<div class="cpcs c4">${cards}</div><div class="c"><div class="empty">${c.id} hasn't reached any of these yet.</div></div>`;
  const rel = ts.map(t => [t, evData(t, sel.k)]).filter(([, d]) => d.state === "released");
  const pavg = sel.params.map(([n], j) => [n, avg(rel.map(([, d]) => d.params[j])) || 0]), low = pavg.reduce((m, x, j) => x[1] < pavg[m][1] ? j : m, 0);
  let extra = "";
  if (sel.kind === "exam") { const v = rel.map(([t]) => score(t, sel.k)), secs = EXAM_SECTIONS[sel.k].map((n, j) => [n, avg(rel.map(([t]) => secOf(t, sel.k)[j])) || 0]), lo2 = secs.reduce((m, x, j) => x[1] < secs[m][1] ? j : m, 0);
    extra = `<div class="g g2"><div class="c">${ct("chart", "Exam score spread")}<p class="sub" style="margin:-6px 0 4px">Auto-marked first attempts. Red bars are below the ${CONFIG.examPass}% pass mark.</p>${hist(v)}</div><div class="c">${ct("bulb", "Exam average by section")}<p class="sub" style="margin:-6px 0 8px">The weakest section is highlighted.</p>${hbars(secs, 100, x => Math.round(x) + "%", lo2)}</div></div>`; }
  const unsent = rel.filter(([t]) => !mgrSent(t, sel.k)), noMgr = unsent.filter(([t]) => !t.mgr), canSend = unsent.filter(([t]) => t.mgr);
  extra += `<div class="notice t">${ic("send")}<span><b>Managers:</b> ${rel.length - unsent.length} of ${rel.length} released results have been sent to the trainee's manager.${noMgr.length ? ` ${noMgr.length} trainee${noMgr.length > 1 ? "s have" : " has"} no manager assigned — they'll be skipped.` : ""}</span>${canSend.length ? `<div class="r">${btn(ic("send") + `Send ${canSend.length} to managers`, "mgrbulk", `data-k="${sel.k}" data-ids="${canSend.map(([t]) => t.id).join(",")}" data-skip="${noMgr.length}"`, "xs")}</div>` : ""}</div>`;
  const rows = rel.sort((a, b) => a[1].avg - b[1].avg).map(([t, d]) => { const lo = d.params.reduce((m, v, j) => v < d.params[m] ? j : m, 0);
    return `<div class="tr7" data-act="evopen" data-id="${t.id}" data-k="${sel.k}"><div class="nm">${av(t.name, 26)}<span>${t.name}</span></div><b class="${d.pass ? "" : "neg"}">${sel.kind === "exam" ? d.best + "%" : d.avg.toFixed(1)}</b><span class="small ${d.params[lo] <= 1 ? "neg" : ""}">${sel.params[lo][0]} · ${d.params[lo]}</span><span>${resPill(d)}${d.att > 1 ? ' <span class="pill x">2nd attempt</span>' : ""}</span></div>`; }).join("");
  return `${S.coh === "ALL" ? cohSeg("kcoh", myC().filter(x => cst(x) !== "archived")) : ""}<div class="cpcs c4">${cards}</div>
<div class="g g2"><div class="c">${ct("bulb", "Average by parameter", `<span class="m small">${rel.length} released</span>`)}<p class="sub" style="margin:-6px 0 8px">Your ratings across ${c.id} on the fixed parameters (1–${sel.scale}). The weakest is highlighted — worth a recap.</p>${rel.length ? hbars(pavg, sel.scale, x => x.toFixed(1), low) : '<div class="empty">Nothing released yet.</div>'}</div>
<div class="c">${ct("users", "Every trainee", `<span class="m small">Lowest first · click to open the evaluation</span>`)}<div class="tlist"><div class="tr7 h"><span>Trainee</span><span>${sel.kind === "exam" ? "Exam" : "Avg"}</span><span>Lowest parameter</span><span>Result</span></div>${rows || '<div class="empty">Nothing released yet.</div>'}</div></div></div>${extra}`;
}
function vL1Tab() {
  const c = pickC("rcoh", myC().filter(x => cst(x) !== "archived")), ts = inC(c), reached = L1_POINTS.filter(p => c.ci > p.i), sel = (reached.find(p => p.k === S.lk) || reached[reached.length - 1] || {}).k;
  const cards = L1_POINTS.map(p => { if (c.ci <= p.i) return `<div class="cpc off"><div class="lbl">${WDi(p.i)}</div><b>L1 feedback · Week ${p.wk}</b><span class="m small">${ic("lock", 12)} Opens ${fs(c.plan[p.i])}</span></div>`;
    const R = ts.map(t => l1Of(t, p.k)), resp = R.filter(r => r && r.resp); return `<div class="cpc ${p.k === sel ? "on" : ""}" data-act="lk" data-v="${p.k}"><div class="lbl">${WDi(p.i)}</div><b>L1 feedback · Week ${p.wk}</b><div class="kv">${pct(resp.length, ts.length)}%</div><span class="m small">${resp.length} of ${ts.length} responded</span><span class="cpf">Avg overall ${(avg(resp.map(r => r.a[0])) || 0).toFixed(1)} / 5</span></div>`; }).join("");
  let det = `<div class="c"><div class="empty">L1 feedback opens on the Week 6 review day (${fd(c.plan[28])}).</div></div>`;
  if (sel) { const R = ts.map(t => [t, l1Of(t, sel)]), resp = R.filter(([, r]) => r && r.resp), none = R.filter(([, r]) => r && !r.resp).map(x => x[0]);
    const qa = L1_QUESTIONS.map((q, j) => [q, avg(resp.map(([, r]) => r.a[j])) || 0]), low = qa.reduce((m, x, j) => x[1] < qa[m][1] ? j : m, 0), cms = resp.filter(([, r]) => r.cm);
    const gradDone = c.fin && sel === "l9", daysSince = c.fin ? Math.round((TODAY - c.plan[44]) / 864e5) : 0, canRem = !gradDone || daysSince <= 7;
    det = `<div class="g g2"><div class="c">${ct("chart", "Average answer per question")}<p class="sub" style="margin:-6px 0 8px">1 = strongly disagree · 5 = strongly agree. Lowest highlighted.</p>${hbars(qa, 5, v => v.toFixed(1), low)}</div><div class="c">${ct("msg", "What trainees said", `<span class="m small">${cms.length} comments</span>`)}${cms.slice(0, 6).map(([t, r]) => `<div class="bub them"><b>${t.name}</b>${esc(r.cm)}</div>`).join("") || '<div class="empty">No comments.</div>'}</div></div>
<div class="c">${ct("clock", "Not responded yet", none.length && canRem ? btn(ic("send") + `Remind ${none.length}`, "l1rem", `data-k="${sel}" data-ids="${none.map(t => t.id).join(",")}"`, "xs") : "")}${gradDone ? `<p class="sub" style="margin:-6px 0 8px">${canRem ? `Graduated trainees can still answer the Week 9 survey for 7 days after graduation (until ${fd(new Date(c.plan[44].getFullYear(), c.plan[44].getMonth(), c.plan[44].getDate() + 7))}) — it's the only thing they can submit.` : "The 7-day window after graduation has closed — no more reminders."}</p>` : ""}${none.length ? `<div class="chips">${none.map(t => `<span class="person" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 24)}<b>${t.name}</b></span>`).join("")}</div>` : '<div class="empty">Everyone has responded.</div>'}</div>`; }
  return `<div class="notice t">${ic("bulb")}<span>Trainees answer 4 quick questions on the field visit review days (Weeks 6, 8, 9). It's not graded and isn't part of the mentor's field visit evaluations.</span></div><div class="cpcs">${cards}</div>${det}`;
}
/* ---- the checkpoint evaluation form (instructor) ---- */
function evForm(tid, k) {
  const t = tr(tid), d = evData(t, k), e = d.e, c = cohOf(t.cohort), F = S._f, P = F.params, ro = F.ro, fin = finalWhy(t);
  const full = P.every(v => v != null), a = full ? avg(P) : null, best = d.best, pass = d.noAtt ? null : passOf(e, P, best);
  const histH = d.hist.length ? `<div class="evsec"><div class="evh"><i>${ic("refresh", 12)}</i>Earlier attempts</div>${d.hist.map(h => `<div class="lrow"><i class="ldot ${h.pass ? "g" : "r"}"></i><span class="lt">Attempt ${h.no} · ${h.pass ? "Pass" : "Not yet"}${h.score != null ? " · " + h.score + "%" : ""}<small>Released ${h.on} by ${h.by}</small></span></div>`).join("")}</div>` : "";
  if (d.noAtt) return `<div class="mb" id="evbody"><div class="evres na"><div><b>${e.kind === "exam" ? "No attempt yet" : "Not assessed"}</b><span>${first(t.name)} was absent on ${fd(c.plan[e.i])}. A result can't be released without an attempt.</span></div><div class="evnum">—</div></div>
${d.mk ? `<div class="bub"><b>Make-up booked · ${d.mk.when}</b>${d.mk.on} · ${first(t.name)}${t.mgr ? " and " + t.mgr.name : ""} notified.${e.kind === "exam" ? " The score arrives from the exam (or upload it as attempt 1), then it comes back here to rate." : " Rate it here once it's done."}</div>` : `<p class="m small">Book a make-up on the next training day (<b>${fd(nextDay(c))}</b>${c.off ? ` — ${c.offName} is skipped` : ""}). It's the same ${e.kind === "exam" ? "exam" : "practical"}, just a new date; ${first(t.name)}${t.mgr ? " and their manager are" : " is"} notified.</p>`}
${fin ? `<div class="note">${ic("lock", 12)} ${fin}. No make-up can be booked.</div>` : ""}</div>`;
  let s1;
  if (e.kind === "exam") { const sec = secOf(t, k) || []; s1 = `<div class="mini" style="grid-template-columns:repeat(3,1fr)">${sbox("Exam score", d.auto + "%", "first attempt · pass " + CONFIG.examPass + "%", d.auto < CONFIG.examPass ? "neg" : "")}${sbox("Retake", d.autoR != null ? d.autoR + "%" : "—", "second attempt")}${sbox("Counts", best + "%", d.att > 1 ? "retake" : "best attempt", best < CONFIG.examPass ? "neg" : "")}</div>${hbars(EXAM_SECTIONS[k].map((n, j) => [n, sec[j]]), 100, v => v + "%", sec.indexOf(Math.min(...sec)))}`; }
  else s1 = `<p class="m small" style="margin:0">No auto-marked part — rate what you observed in the ${e.k === "climb" ? "pole yard" : "install lab"}${d.att > 1 ? " at the re-assessment" : d.mk ? " at the make-up on " + d.mk.on : " on " + d.when}.</p>`;
  const rows = e.params.map(([n, dsc], j) => `<div class="prm ${P[j] == null ? "need" : ""}"><div class="pn"><b>${j + 1}. ${n}</b><span>${dsc}</span></div><span class="stars">${SCALE[e.scale].map((l, v) => `<span class="${P[j] === v + 1 ? "on" : ""} ${ro ? "ro" : ""}" ${ro ? "" : `data-act="evrate" data-j="${j}" data-v="${v + 1}"`} title="${l}">${v + 1}</span>`).join("")}</span><span class="plbl">${P[j] ? SCALE[e.scale][P[j] - 1] : "Not rated"}</span></div>`).join("");
  const lastTry = d.att > CONFIG.retakesAllowed;
  const nxt = pass === false ? (lastTry ? `This was the last allowed attempt (${CONFIG.retakesAllowed} retake). Releasing creates a coaching alert — next step is moving ${first(t.name)} to a later cohort, an extension plan or an exit.` : e.kind === "exam" ? `Releasing opens the retake on ${fd(nextDay(c))} and sends the lessons to review.` : `Releasing lets you re-assess on ${fd(nextDay(c))} (attempt 2).`) : pass ? "The trainee sees the result and their ratings in their portal." : "";
  const sent = mgrSent(t, k), relBy = d.state === "released" && d.by ? `<p class="m small" style="margin-top:6px">${ic("check", 12)} Released by ${d.by}${d.on ? " · " + d.on : ""}</p>` : "";
  const mgrSec = !t.mgr ? `<div class="evsec"><div class="evh"><i>4</i>Share with manager</div><div class="note">${ic("warn", 12)} <b>No manager assigned yet</b>${t.tempId ? " (temp-ID trainee)" : ""}. The result goes to ${first(t.name)} in the portal only${t.tempId ? " — no email until the identity is verified" : ""}. Operations assigns the manager.</div></div>`
    : `<div class="evsec"><div class="evh"><i>4</i>Share with ${t.mgr.name} (manager)</div>${sent ? `<div class="bub"><b>Sent to ${sent.to} · ${sent.when}${sent.upd ? " · updated" : ""}</b>${esc(sent.note || "Result and ratings shared.")}</div>` : ""}${ro ? (sent || fin ? "" : `<p class="m small">Not sent yet.</p>${btn(ic("send") + "Send result to manager", "mgrnow", `data-id="${tid}" data-k="${k}"`, "xs")}`) : `<label class="opt2" data-act="evmgr">${chk(F.mgr)}<span>${sent ? `${t.mgr.name} got the earlier result on ${sent.when} — send the updated result and my notes` : `Send the result, ratings and my notes to ${t.mgr.name} when I release`}</span></label><div class="fld" style="margin-top:8px"><label>Notes for the manager</label><textarea class="ta" id="evmn" placeholder="e.g. Passed comfortably; keep an eye on PPE fit during field visits.">${esc(F.mnote || "")}</textarea></div>`}</div>`;
  return `<div class="mb" id="evbody">${histH}<div class="evsec"><div class="evh"><i>1</i>What's already in${d.att > 1 ? ` <span class="pill a" style="margin-left:8px">Attempt ${d.att}</span>` : ""}</div>${s1}</div>
<div class="evsec"><div class="evh"><i>2</i>Rate each parameter <span class="m small" style="font-weight:600;margin-left:auto">${P.filter(v => v != null).length} of ${P.length} rated</span></div>${rows}<div class="rubs" style="margin-top:8px">${SCALE[e.scale].map((l, j) => `<span><i>${j + 1}</i>${l}</span>`).join("")}</div></div>
<div class="evsec"><div class="evh"><i>3</i>Result</div><div class="evres ${pass == null ? "" : pass ? "g" : "r"}"><div><b>${pass == null ? "Rate every parameter to see the result" : pass ? "Pass" : "Not yet"}</b><span>${e.rule}</span></div><div class="evnum">${e.kind === "exam" ? `${best}%<small>exam</small>` : a != null ? `${a.toFixed(1)}<small>avg / ${e.scale}</small>` : "—"}</div></div>${nxt && !ro ? `<p class="m small" style="margin-top:6px">${nxt}</p>` : ""}${relBy}
<div class="fld" style="margin-top:10px"><label>Comment to trainee ${pass === false ? "(required)" : "(optional)"}</label><textarea class="ta" id="evc" ${ro ? "readonly" : ""} placeholder="${pass === false ? "What to work on before the retake" : "Optional note"}">${esc(F.comment || "")}</textarea></div></div>
${mgrSec}</div>`;
}
function evModal(tid, k) {
  const t = tr(tid), d = evData(t, k), e = d.e, c = cohOf(t.cohort), fin = finalWhy(t), ro = (d.state === "released" && !(S._f && S._f.edit)) || !!fin;
  S._f = { id: tid, k, params: d.params.slice(), comment: d.comment, ro, mgr: S.auto.mgrsend !== false && !!t.mgr, mnote: "" };
  const q = evalItems(e.group).filter(x => (x.state === "pending" || x.state === "draft") && !(x.t.id === tid && x.e.k === k)), more = q.length;
  const canReassess = d.state === "released" && d.pass === false && e.kind === "prac" && d.retakeLeft && !fin;
  const foot = d.noAtt ? `<span style="margin-right:auto">${fin ? pill("x", "Final") : ""}</span><span class="btn gh" data-act="close">Close</span>${!fin && !d.mk ? `<span class="btn" data-act="makeup" data-id="${tid}" data-k="${k}">${ic("cal")}Book make-up · ${fs(nextDay(c))}</span>` : ""}${!fin && d.mk && e.kind === "prac" ? `<span class="btn" data-act="evopen" data-id="${tid}" data-k="${k}">Rate make-up</span>` : ""}<span class="btn dis" title="Can't release without an attempt">${ic("check")}Submit &amp; release</span>`
    : ro ? `${fin ? `<span class="finalnote">${ic("lock", 12)} ${fin}. Contact Admin to correct a record.</span>` : pill("g", "Released")}<span style="margin-right:auto"></span>${canReassess ? `<span class="btn gh" data-act="reassess" data-id="${tid}" data-k="${k}">${ic("refresh")}Re-assess (attempt ${d.att + 1})</span>` : ""}${fin ? "" : `<span class="btn gh" data-act="evedit">Edit</span>`}<span class="btn" data-act="close">Close</span>`
    : `<span class="btn gh" data-act="evsave" data-v="draft">Save draft</span><span style="margin-right:auto"></span><span class="btn gh" data-act="evsave" data-v="rel">${ic("check")}Submit &amp; release</span>${more ? `<span class="btn" data-act="evsave" data-v="next">Submit &amp; next (${more}) ${ic("chev")}</span>` : ""}`;
  modal(mh(e.kind === "exam" ? "shield" : "lab", `${t.name} · ${e.title}`, `${c.id} · ${WDi(e.i)} · ${d.when} · ${e.course}${t.tempId ? " · " + t.tempId : ""}`) + evForm(tid, k) + `<div class="mf">${foot}</div>`, true);
}
const evRefresh = () => { const b = document.getElementById("evbody"), F = S._f, cm = document.getElementById("evc"), mn = document.getElementById("evmn"); if (cm) F.comment = cm.value; if (mn) F.mnote = mn.value; if (b) { const sc = b.scrollTop; b.outerHTML = evForm(F.id, F.k); document.getElementById("evbody").scrollTop = sc; } };
/* ================= v7: trainee exits ================= */
function exitBanner(t, X, canUndo) {
  const c = cohOf(t.cohort), [r, cat] = XR(X);
  return `<div class="notice r xban">${ic("logout")}<span><b>Exited the program · last day ${fd(c.plan[X.i])} (${WDi(X.i)})</b><br>${r} · ${cat}${X.note ? " — " + esc(X.note) : ""}<br><small>Recorded by ${X.by} on ${X.on} · portal access <b>deactivated</b> · ${X.eq ? "equipment " + ({ all: "all returned", part: "some still out", none: "none issued" })[X.eq] + " · " : ""}manager &amp; Admin notified · record kept for reports</small></span>${canUndo ? `<div class="r">${btn("Reinstate", "exitundo", `data-id="${t.id}"`, "xs gh")}</div>` : ""}</div>`;
}
/* scope picker for the Exits tab — sits in the tab bar, lists only cohorts that have exits */
function exitTools() {
  const n = c => c.trainees.filter(exitOf).length, withX = myC().filter(c => n(c));
  if (S.xf !== "all" && !withX.some(c => c.id === S.xf)) S.xf = "all";
  const total = withX.reduce((a, c) => a + n(c), 0);
  const groups = [["active", "Active"], ["completed", "Completed"], ["archived", "Archived"]].map(([k, l]) => { const cs = withX.filter(c => cst(c) === k); return cs.length ? `<optgroup label="${l}">${cs.map(c => `<option value="${c.id}" ${S.xf === c.id ? "selected" : ""}>${c.id} · ${LOC(c)} (${n(c)})</option>`).join("")}</optgroup>` : ""; }).join("");
  return `<label class="scope" title="Filter exits by cohort">${ic("layers")}<select id="xfsel"><option value="all">All cohorts (${total})</option>${groups}</select></label>${btn(ic("dl") + "Export", "exitcsv", "", "gh xs")}`;
}
function vExits() {
  const cs = myC().filter(c => S.xf === "all" || c.id === S.xf), list = cs.flatMap(c => c.trainees.filter(exitOf).map(t => [t, c, exitOf(t)])).sort((a, b) => (cst(a[1]) === "active" ? 0 : 1) - (cst(b[1]) === "active" ? 0 : 1));
  const enrolled = cs.reduce((a, c) => a + c.trainees.length, 0), vol = list.filter(([, , x]) => XR(x)[1] === "Voluntary").length;
  const byR = EXIT_REASONS.map((r, j) => [r[0], list.filter(([, , x]) => x.reason === j).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
  const byW = Array.from({ length: 9 }, (_, w) => ["Week " + (w + 1), list.filter(([, , x]) => Math.floor(x.i / 5) === w).length]);
  const avgW = list.length ? (avg(list.map(([, , x]) => Math.floor(x.i / 5) + 1))).toFixed(1) : "—";
  const mxR = Math.max(1, ...byR.map(x => x[1])), mxW = Math.max(1, ...byW.map(x => x[1]));
  const rows = list.map(([t, c, x]) => { const [r, cat] = XR(x); return `<div class="tr8" data-act="go" data-to="#/trainee/${t.id}"><div class="nm">${av(t.name, 28)}<div style="min-width:0"><span style="display:block">${t.name}</span><small class="m">${idH(t)} · ${c.id}</small></div></div><div><b>${WDi(x.i)}</b><small class="m" style="display:block">last day ${fs(c.plan[x.i])}</small></div><div>${r}<small class="m" style="display:block">${x.note ? esc(x.note) : "—"}</small></div><div>${pill(cat === "Voluntary" ? "a" : "r", cat)}</div><div>${pill("x", "Deactivated")}<small class="m" style="display:block">${x.on}</small></div></div>`; }).join("");
  return `<div class="kgrid k4">${kcard("logout", "Exits", list.length, `of ${enrolled} enrolled`)}${kcard("trend", "Attrition rate", pct(list.length, enrolled) + "%", "Exits ÷ trainees enrolled")}${kcard("users", "Voluntary", `${vol}<small> / ${list.length}</small>`, `${list.length - vol} involuntary`)}${kcard("cal", "Average exit week", avgW, "Week of the 9-week program")}</div>
<div class="c">${ct("logout", S.xf === "all" ? "Exited trainees" : `Exited trainees · ${S.xf}`, `<span class="m small">${plural(list.length, "trainee")}</span>`)}<p class="sub" style="margin:-6px 0 10px">Portal access is deactivated on exit; records stay for reports. Click a name for the full record.</p>${list.length ? `<div class="tlist"><div class="tr8 h"><span>Trainee</span><span>Left</span><span>Reason</span><span>Type</span><span>Account</span></div>${rows}</div>` : '<div class="empty">No exits in this view.</div>'}</div>
<div class="g g2"><div class="c">${ct("bulb", "Why trainees leave")}<p class="sub" style="margin:-6px 0 8px">Number of exits per reason.</p>${byR.length ? hbars(byR, mxR, v => v, -1) : '<div class="empty">—</div>'}</div>
<div class="c">${ct("chart", "When trainees leave")}<p class="sub" style="margin:-6px 0 8px">Exits by program week — a cluster points to a week worth reviewing.</p>${hbars(byW, mxW, v => v, byW.reduce((m, x, j) => x[1] > byW[m][1] ? j : m, 0))}</div></div>`;
}
function exitModal(t) {
  const c = cohOf(t.cohort), days = Array.from({ length: Math.min(c.ci + 1, 45) }, (_, i) => i).reverse();
  modal(mh("logout", `Record exit · ${t.name}`, `${t.cohort} · ${idOf(t)} · currently ${WD(c.cw, c.cd)}`) + `<div class="mb">
<div class="fld"><label>Reason</label><select id="xr"><option value="">Choose a reason…</option>${EXIT_REASONS.map(([r, k], j) => `<option value="${j}">${r} · ${k}</option>`).join("")}</select></div>
<div class="fld"><label>Last day attended</label><select id="xd">${days.map(i => `<option value="${i}">${fd(c.plan[i])} · ${WDi(i)}${i === c.ci ? " (today)" : ""}</option>`).join("")}</select></div>
<div class="fld"><label>Equipment returned</label><select id="xq"><option value="">Choose…</option><option value="all">All returned (truck, tools, badge, laptop)</option><option value="part">Some still out — list them in the note</option><option value="none">None issued yet</option></select></div>
<div class="fld"><label>Note (kept on record)</label><textarea class="ta" id="xn" placeholder="e.g. Accepted another offer; returned laptop and PPE"></textarea></div>
<div class="rows"><div class="row">${chk(true)}<div class="rm"><b>Deactivate portal access now</b><span>They can't sign in. Lessons, scores and attendance are frozen as of the last day.</span></div></div>
<div class="row">${chk(true)}<div class="rm"><b>${t.mgr ? `Notify manager (${t.mgr.name}) and Admin` : "Notify Admin (no manager email on record)"}</b><span>Admin is told the trainee has left.${t.tempId ? " Temp ID " + t.tempId + " is deactivated too." : ""}</span></div></div>
<div class="row">${chk(true)}<div class="rm"><b>Keep the record</b><span>Removed from daily views and cohort averages; kept in Exits and reports.</span></div></div></div></div>
<div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn danger" data-act="exitok" data-id="${t.id}">${ic("logout")}Record exit &amp; deactivate</span></div>`);
}
/* ================= v8: mentor-owned field visits · manager sharing · weekly cards · by-week progress · materials · review comments ================= */
/* ---- checkpoint results → manager ---- */
const mgrKey = (t, k) => t.id + "-" + k;
function mgrSent(t, k) {
  const s = S.mgr[mgrKey(t, k)]; if (s) return s; if (!t.mgr) return null;
  const d = evData(t, k); if (!d || d.state !== "released" || S.ev[mgrKey(t, k)]) return null;
  return hsh(t.id) % 4 ? { to: t.mgr.name, note: "", when: d.on || d.when, seeded: true } : null;
}
const mgrPill = (t, k) => { if (!t.mgr) return pill("x", "No manager assigned"); const m = mgrSent(t, k); return m ? pill("t", `${ic("send")}Manager · ${m.when}`) : pill("a", "Not sent to manager"); };
/* ---- field visits: mentor-owned. The instructor sees field visits logged and evaluations SUBMITTED (never drafts). ---- */
function mentorLog(c) {
  if (cst(c) === "archived") return [];
  const out = [], rd = RIDE_DAYS.filter(i => i < c.ci).slice(-6);
  inC(c).forEach(t => rd.forEach(i => { const x = rideOf(t, i); if (!x) return;
    if (x.kind === "cancel") out.push({ id: `${t.id}-C${i}`, t, i, at: i, kind: "cancel", text: `Cancelled the field visit · ${x.why}` });
    else if (x.kind === "absent") out.push({ id: `${t.id}-L${i}`, t, i, at: i, kind: "att", text: "Marked the field visit as Absent" });
    else if (x.kind === "ride") { out.push({ id: `${t.id}-L${i}`, t, i, at: i, kind: "logged", text: `Logged the field visit: ${x.log.hrs}h, ${x.log.jobs} jobs`, note: x.log.note });
      if (x.sub) { const at = Math.min(c.ci - 1, x.due); out.push({ id: `${t.id}-S${i}`, t, i, at, kind: "submit", text: `Submitted the field visit evaluation · avg ${x.avg.toFixed(1)} / 5 · ${x.ok ? "meets standard" : "below standard"}` });
        if (x.upd) out.push({ id: `${t.id}-U${i}`, t, i, at, kind: "upd", text: `Updated the submitted evaluation · “${RIDE_CRITERIA[x.upd.j]}” ${x.upd.from} → ${x.params[x.upd.j]}` }); } } }));
  return out.sort((a, b) => b.at - a.at || b.i - a.i || a.t.name.localeCompare(b.t.name));
}
const unseenN = () => scopeC().reduce((a, c) => a + mentorLog(c).filter(x => x.at >= c.ci - 3 && !S.mseen[x.id]).length, 0);
const MK = { logged: ["ride", "t", "Field visit logged"], att: ["warn", "r", "Absent"], cancel: ["x", "x", "Cancelled"], submit: ["check", "g", "Evaluation submitted"], upd: ["refresh", "a", "Evaluation updated"] };
const remKey = (c, i) => c.id + "-" + i, reminded = (c, i) => S.mrem[remKey(c, i)] === iso(TODAY);
/* feedback is only possible while the trainee is active */
const fbClosed = t => { const L = life(t); return L === "grad" ? "Program complete — feedback closed" : L === "exit" ? "Exited — feedback closed" : L === "moved" ? `Moved to ${moveOf(t).to} — follow up there` : L === "ext" ? null : null; };
function vRideHub() {
  const T = S.rtab || "updates", list = myC().filter(x => cst(x) !== "archived"), c = pickC("rcoh", list), log = mentorLog(c), recent = log.filter(x => x.at >= c.ci - 3), un = recent.filter(x => !S.mseen[x.id]).length;
  const ts = inC(c), sums = ts.map(t => [t, rideSum(t)]), pendAll = sums.flatMap(([t, r]) => r.pend.map(x => [t, x])), overN = pendAll.filter(([, x]) => x.overdue).length;
  const tabs = [["updates", `Mentor updates${un ? " · " + un : ""}`], ["evals", `Field visit evaluations${pendAll.length ? " · " + pendAll.length + " with mentor" : ""}`], ["res", "Results & analytics"], ["l1", "L1 feedback"]].map(([k, l]) => `<span class="${T === k ? "on" : ""}" data-act="rtab" data-v="${k}">${l}</span>`).join("");
  const head = `<div class="hd"><div><div class="h1">Field visits</div><div class="sub">${c.mentor} (mentor) runs the field visits and <b>evaluates every field visit</b> on the 8 field visit criteria. You have a view on it — scores appear once the mentor submits — and you follow up with trainees.</div></div></div>${S.coh === "ALL" ? cohSeg("rcoh", list) : ""}${c.off ? offBanner(c, "No field visits today.") : ""}<div><div class="seg">${tabs}</div></div>
`;
  if (T === "l1") return head + vL1Tab();
  if (!RIDE_DAYS.some(i => i < c.ci) && T !== "updates") return head + `<div class="c"><div class="empty">No field visits yet for ${c.id}. First field visit: <b>${fd(c.plan[RIDE_DAYS[0]])}</b> (${WDi(RIDE_DAYS[0])}) with ${c.mentor}.</div></div>`;
  if (T === "res") return head + vRideResults(c, sums);
  if (T === "evals") {
    const rodeN = sums.reduce((a, [, r]) => a + r.rode.length, 0), subN = sums.reduce((a, [, r]) => a + r.sub.length, 0), below = sums.reduce((a, [, r]) => a + r.below.length, 0), allSub = sums.flatMap(([, r]) => r.sub.map(x => x.avg));
    const rd = RIDE_DAYS.filter(i => i < c.ci), W = S.rweek && rd.some(i => Math.floor(i / 5) + 1 === S.rweek) ? S.rweek : 0, cols = W ? rd.filter(i => Math.floor(i / 5) + 1 === W) : rd.slice(-8);
    const wseg = `<div class="seg">${[[0, "Latest field visits"], ...[3, 6, 8, 9].filter(w => rd.some(i => Math.floor(i / 5) + 1 === w)).map(w => [w, "Week " + w])].map(([w, l]) => `<span class="${W === w ? "on" : ""}" data-act="rwk" data-v="${w}">${l}</span>`).join("")}</div>`;
    let g = `<div class="heat rheat" style="grid-template-columns:minmax(150px,190px) repeat(${cols.length},minmax(0,1fr)) 92px"><div></div>${cols.map((i, j) => `<div class="hh">${j && holGap(c, cols[j - 1], i) ? `<span class="hgap" title="${esc(holGap(c, cols[j - 1], i))}">${ic("cal", 10)} after holiday</span>` : ""}${DOW[c.plan[i].getDay()]} ${fs(c.plan[i])}<br><span class="m">W${Math.floor(i / 5) + 1}·D${i % 5 + 1}</span></div>`).join("")}<div class="hh">Evaluated · avg</div>`;
    sums.forEach(([t, r]) => { g += `<div class="nm" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 24)}<span>${t.name}</span></div>${cols.map(i => { const x = r.all.find(y => y.i === i); return !x ? `<div class="hc u"></div>` : `<div class="hc rc ${rcls(x)}" data-act="rview" data-id="${t.id}" data-i="${i}" title="${esc(rtip(x))}">${x.kind === "ride" ? (x.sub ? x.avg.toFixed(1) : ic("clock", 12)) : x.kind === "absent" ? "A" : x.kind === "cancel" ? "C" : "E"}</div>`; }).join("")}<div style="text-align:center"><b class="small">${r.sub.length}/${r.rode.length}</b><span class="m small"> · ${r.avg != null ? r.avg.toFixed(1) : "—"}</span></div>`; });
    g += "</div>";
    const pendRows = pendAll.sort((a, b) => b[1].overdue - a[1].overdue || a[1].i - b[1].i).map(([t, x]) => `<div class="tr7 rp" data-act="rview" data-id="${t.id}" data-i="${x.i}"><div class="nm">${av(t.name, 26)}<span>${t.name}</span></div><span class="small">${fd(x.date)} · ${WDi(x.i)}</span><span>${x.overdue ? pill("a", `Overdue · ${plural(x.overdue, "day")}`) : pill("x", "Due " + (same(x.dueDate, TODAY) ? "today" : fs(x.dueDate)))}</span><span class="small m">${x.log.hrs}h · ${x.log.jobs} jobs</span></div>`).join("");
    const remAll = [...new Set(pendAll.filter(([, x]) => x.overdue).map(([, x]) => x.i))].filter(i => !reminded(c, i));
    return `${head}<div class="kgrid k4">${kcard("check", "Field visits evaluated", `${subN}<small> / ${rodeN}</small>`, "Every field visit a trainee took gets its own evaluation")}${kcard("clock", "With the mentor", pendAll.length, overN ? `${overN} overdue (counted in training days)` : "None overdue", "", overN ? "alert" : "")}${kcard("star", "Avg field visit score", allSub.length ? avg(allSub).toFixed(1) : "—", `Submitted evaluations · standard ${CONFIG.rideStandard}`)}${kcard("warn", "Below standard", below, "Field visits with avg under 3 or any criterion at 1", "", below ? "alert" : "")}</div>
${pendAll.length ? `<div class="c">${ct("clock", `Waiting for ${c.mentor}`, remAll.length ? btn(ic("send") + `Remind ${first(c.mentor)} about overdue (${overN})`, "mremall", `data-c="${c.id}" data-is="${remAll.join(",")}"`, "xs") : overN ? `<span class="m small">${ic("check", 12)} Reminded today</span>` : "")}<p class="sub" style="margin:-6px 0 8px">Field visits the trainees took that the mentor hasn't evaluated yet. Due by the end of the next training day; scores stay hidden until submitted.</p><div class="tlist"><div class="tr7 h"><span>Trainee</span><span>Field visit</span><span>Status</span><span>Field visit log</span></div>${pendRows}</div></div>` : ""}
<div class="c">${ct("ride", `Every field visit · ${c.id}`, wseg)}<p class="sub" style="margin:-2px 0 10px">One column per field visit day; one evaluation per field visit. Number = mentor's average for that field visit (1–5). ${ic("clock", 11)} = not submitted yet. Click any cell for the ratings, the field visit log and the history.</p>${g}${RLEG}</div>`;
  }
  const items = log.slice(0, 40).map(x => { const [i, cl, lab] = MK[x.kind], seen = S.mseen[x.id] || x.at < c.ci - 3, fc = fbClosed(x.t);
    return `<div class="mlog ${seen ? "" : "new"}">${av(x.t.name, 30)}<div class="rm"><b>${x.t.name} <span class="pill ${cl}">${ic(i)}${lab}</span></b><span>${c.mentor} · field visit on ${fs(c.plan[x.i])} (${WDi(x.i)}) — ${esc(x.text)}${x.note ? ` · “${esc(x.note)}”` : ""}</span></div>${btn("View", "rview", `data-id="${x.t.id}" data-i="${x.i}" data-x="${x.id}"`, "xs gh")}${fc ? "" : btn(ic("msg") + "Feedback", "rview", `data-id="${x.t.id}" data-i="${x.i}" data-x="${x.id}" data-fb="1"`, "xs gh")}</div>`; }).join("");
  return `${head}<div class="c">${ct("refresh", "What the mentor did", un ? btn(ic("check") + `Mark ${un} as seen`, "mseenall", `data-c="${c.id}"`, "xs gh") : `<span class="m small">All caught up</span>`)}<p class="sub" style="margin:-6px 0 8px">Newest first: field visits logged and evaluations <b>submitted</b> (drafts are never shown). Highlighted rows are from the last 3 training days and you haven't seen them yet.</p>${items || '<div class="empty">No field visits yet for this cohort.</div>'}<div class="lg" style="margin-top:10px">${Object.values(MK).map(([, cl, lab]) => `<span>${pill(cl, lab)}</span>`).join("")}</div></div>`;
}
function vRideResults(c, sums) {
  const sub = sums.flatMap(([t, r]) => r.sub.map(x => [t, x])), N = sub.length;
  if (!N) return `<div class="c"><div class="empty">No field visit evaluations submitted yet for ${c.id}.</div></div>`;
  const pavg = RIDE_CRITERIA.map((n, j) => [n, avg(sub.map(([, x]) => x.params[j]))]), low = pavg.reduce((m, x, j) => x[1] < pavg[m][1] ? j : m, 0);
  const byW = [3, 6, 8, 9].map(w => [w, sub.filter(([, x]) => Math.floor(x.i / 5) + 1 === w)]).filter(x => x[1].length);
  const trend = byW.map(([w, l]) => ["Week " + w + ` · ${l.length} field visits`, avg(l.map(([, x]) => x.avg))]);
  const rows = sums.filter(([, r]) => r.rode.length).sort((a, b) => (a[1].avg ?? 9) - (b[1].avg ?? 9)).map(([t, r]) => { const pj = RIDE_CRITERIA.map((_, j) => avg(r.sub.map(x => x.params[j])) || 0), lo = r.sub.length ? pj.reduce((m, v, j) => v < pj[m] ? j : m, 0) : -1;
    return `<div class="tr7" data-act="go" data-to="#/trainee/${t.id}"><div class="nm">${av(t.name, 26)}<span>${t.name}</span></div><b class="${r.avg != null && r.avg < CONFIG.rideStandard ? "neg" : ""}">${r.avg != null ? r.avg.toFixed(1) : "—"}</b><span class="small">${r.sub.length} of ${r.rode.length} evaluated${lo >= 0 ? ` · lowest: ${RIDE_CRITERIA[lo]} ${pj[lo].toFixed(1)}` : ""}</span><span>${r.below.length ? pill("r", plural(r.below.length, "field visit") + " below") : r.sub.length ? pill("g", "All meet standard") : pill("x", "With mentor")}</span></div>`; }).join("");
  return `<div class="g g2"><div class="c">${ct("bulb", "Average by field visit criterion", `<span class="m small">${N} field visits evaluated</span>`)}<p class="sub" style="margin:-6px 0 8px">The mentor's ratings across ${c.id} (1–5). The weakest criterion is highlighted — worth covering in the next lab.</p>${hbars(pavg, 5, x => x.toFixed(1), low)}</div>
<div class="c">${ct("trend", "Average by field visit week")}<p class="sub" style="margin:-6px 0 8px">How the cohort's field visit scores move as trainees take the lead on jobs.</p>${hbars(trend, 5, x => x.toFixed(1), -1)}<p class="m small" style="margin-top:8px">Below standard = average under ${CONFIG.rideStandard} or any criterion at 1. There is no minimum number of field visits — every field visit a trainee takes is evaluated.</p></div></div>
<div class="c">${ct("users", "Every trainee", `<span class="m small">Lowest average first · click for their profile</span>`)}<div class="tlist"><div class="tr7 h"><span>Trainee</span><span>Avg</span><span>Field visits</span><span>Result</span></div>${rows}</div></div>`;
}
/* one field visit, one evaluation — read-only for the instructor */
function rideView(tid, i, focusFb) {
  const t = tr(tid), c = cohOf(t.cohort), x = rideOf(t, +i); if (!x) return;
  const hist = mentorLog(c).filter(y => y.t.id === tid && y.i === +i), fc = fbClosed(t), key = tid + "-r" + i, fb = S.rfb[key];
  let ev;
  if (x.kind !== "ride") ev = `<div class="evres ${x.kind === "absent" ? "r" : ""}"><div><b>${x.kind === "absent" ? "Didn't attend — no evaluation" : x.kind === "cancel" ? "Visit cancelled by the mentor" : "No evaluation"}</b><span>${x.kind === "cancel" ? esc(x.why) + ". Not counted against " + first(t.name) + "'s field visit attendance." : x.kind === "absent" ? "Absences count against field visit attendance. The mentor evaluates only field visits that happen." : "This field visit is not counted against attendance."}</span></div></div>`;
  else if (!x.sub) ev = `<div class="evres na"><div><b>Waiting for ${c.mentor}</b><span>Scores appear once the mentor submits. ${dueTxt(x)[0].toUpperCase() + dueTxt(x).slice(1)}.</span></div><div class="evnum">${ic("clock", 22)}</div></div>${x.overdue ? `<div style="margin-top:8px">${reminded(c, x.i) ? `<span class="m small">${ic("check", 12)} ${first(c.mentor)} was reminded today</span>` : btn(ic("send") + `Remind ${first(c.mentor)}`, "mrem", `data-c="${c.id}" data-i="${x.i}" data-id="${tid}"`, "xs gh")}</div>` : ""}`;
  else ev = `${RIDE_CRITERIA.map((n, j) => `<div class="prm"><div class="pn"><b>${j + 1}. ${n}</b><span>${RIDE_DESC[j]}</span></div><span class="stars">${SCALE[5].map((l, v) => `<span class="ro ${x.params[j] === v + 1 ? "on" : ""}" title="${l}">${v + 1}</span>`).join("")}</span><span class="plbl">${SCALE[5][x.params[j] - 1]}</span></div>`).join("")}<div class="evres ${x.ok ? "g" : "r"}" style="margin-top:8px"><div><b>${x.ok ? "Meets standard" : "Below standard"}</b><span>${RIDE_RULE}</span></div><div class="evnum">${x.avg.toFixed(1)}<small>avg / 5</small></div></div><p class="m small" style="margin-top:6px">Submitted by ${c.mentor} · ${fd(x.subOn)}</p>`;
  modal(mh("ride", `${t.name} · field visit on ${fd(x.date)}`, `${c.id} · ${WDi(x.i)} · ${dTitle(x.i)} · mentor ${c.mentor}`) + `<div class="mb">
<div class="notice t">${ic("lock")}<span>Read-only — the mentor evaluates every field visit. You can see it and follow up with ${first(t.name)}.</span></div>
<div class="evsec"><div class="evh"><i>1</i>Field visit log</div><div class="mini" style="grid-template-columns:repeat(3,1fr)">${sbox("Attendance", x.kind === "cancel" ? "Cancelled" : ATTL[x.a], "marked by mentor", x.a === "A" ? "neg" : "")}${sbox("Hours", x.log.hrs, "with the mentor")}${sbox("Jobs", x.log.jobs, "installs / repairs")}</div>${x.log.note ? `<div class="bub them" style="margin-top:8px"><b>Mentor note · ${c.mentor}</b>${esc(x.log.note)}</div>` : ""}</div>
<div class="evsec"><div class="evh"><i>2</i>Mentor's evaluation of this field visit</div>${ev}</div>
<div class="evsec"><div class="evh"><i>3</i>History</div>${hist.map(h => `<div class="lrow"><i class="ldot ${MK[h.kind][1] === "r" ? "r" : MK[h.kind][1] === "a" ? "a" : MK[h.kind][1] === "x" ? "x" : "g"}"></i><span class="lt">${esc(h.text)}<small>${fd(c.plan[h.at])}</small></span></div>`).join("") || '<div class="m small">Older than the last 6 field visit days — see the field visit log above.</div>'}</div>
<div class="evsec" id="fbsec"><div class="evh"><i>4</i>Your feedback to ${first(t.name)}</div>${fc ? `<div class="note">${ic("lock", 12)} ${fc}.</div>` : `${fb ? `<div class="bub"><b>You · ${fb.when}</b>${esc(fb.text)}</div>` : ""}<textarea class="ta" id="rfbt" placeholder="${x.sub && !x.ok ? `e.g. ${c.mentor.split(" ")[0]} rated ${RIDE_CRITERIA[x.params.indexOf(Math.min(...x.params))]} ${Math.min(...x.params)} — let's practise it before your next field visit.` : "e.g. Good field visit — keep the same routine on the next one."}"></textarea>`}</div></div>
<div class="mf"><span class="btn gh" data-act="close">Close</span>${fc ? "" : `<span class="btn" data-act="rfbsend" data-id="${tid}" data-k="r${i}">${ic("send")}Send feedback</span>`}</div>`, true);
  if (focusFb) { const f = document.getElementById("rfbt"); if (f) { f.scrollIntoView({ block: "center" }); f.focus(); } }
}
/* ---- trainees by week (a program week = 5 TRAINING days; it can span holidays/weekends) ---- */
const wkIdx = w => [0, 1, 2, 3, 4].map(j => (w - 1) * 5 + j);
const wkClosed = (c, w) => c.fin || (w - 1) * 5 + 4 < c.ci;   // the week's last training day has closed
function weekStats(t, c, w) {
  const idx = wkIdx(w), past = idx.filter(i => i < c.ci), ex = exitOf(t), mv = moveOf(t);
  if (!past.length) return null; let use = ex ? past.filter(i => i <= ex.i) : past; if (mv && mv.i != null) use = use.filter(i => i < mv.i);
  if (!use.length) return ex ? { exit: true } : { moved: true };
  const on = pct(use.filter(i => ["d", "f", "k"].includes(t.days[i].st)).length, use.length), att = use.map(i => attAt(t, i)), base = att.filter(a => a !== "E").length;
  const lessons = use.reduce((a, i) => a + dItems(i), 0), open = use.reduce((a, i) => a + t.days[i].open, 0), late = use.filter(i => t.days[i].st === "l").length;
  const evs = EVALS.filter(e => idx.includes(e.i) && c.ci > e.i).map(e => [e, evData(t, e.k)]);
  const rs = rideSum(t, idx);
  return { on, att: base ? pct(base - att.filter(a => a === "A").length, base) : null, abs: att.filter(a => a === "A").length, lateIn: att.filter(a => a === "L").length, lessons, open, late, evs, rs, partial: !wkClosed(c, w), n: use.length,
    exitW: ex && idx.includes(ex.i) ? ex : null, movedW: mv && mv.i != null && idx.includes(mv.i) ? mv : null };
}
const wcls = s => !s ? "u" : s.exit || s.moved ? "xo" : s.partial ? "t" : s.on >= 90 ? "d" : s.on >= 70 ? "l" : "b";
const evChip = ([e, d]) => d.noAtt ? pill("a", e.short + (d.mk ? " · make-up" : " · absent")) : d.state === "released" ? pill(d.pass ? "g" : "r", e.short + (d.pass ? " ✓" : " ✗")) : pill("a", e.short + " pending");
const rideChip = rs => !rs.all.length ? "" : rs.rode.length ? pill(rs.below.length ? "r" : rs.sub.length ? "g" : "x", `${plural(rs.rode.length, "field visit")}${rs.avg != null ? " · " + rs.avg.toFixed(1) : ""}${rs.pend.length ? " · " + rs.pend.length + " with mentor" : ""}`) : pill("r", rs.absent ? "Missed field visits" : "Visits cancelled");
function weekGrid(list) {
  const single = S.coh !== "ALL" ? curC() : null;
  let h = `<div class="heat" style="grid-template-columns:minmax(150px,190px) repeat(9,minmax(0,1fr)) 64px"><div></div>${WEEKS.map(w => `<div class="hh ${single && single.cw === w.n && !single.fin ? "td" : ""}">W${w.n}<br>${WEEK_INFO[w.n][0].split(" ")[0]}</div>`).join("")}<div class="hh">Till date</div>`;
  list.forEach(t => { const c = cohOf(t.cohort), s = stat(t);
    h += `<div class="nm" data-act="go" data-to="#/trainee/${t.id}">${av(t.name, 24)}<span>${t.name}</span></div>`;
    WEEKS.forEach(w => { const ws = weekStats(t, c, w.n); h += `<div class="hc ${wcls(ws)}" data-act="wkinfo" data-id="${t.id}" data-w="${w.n}" title="Week ${w.n}${ws && ws.on != null ? ` · ${ws.on}% complete · attendance ${pctS(ws.att)}${ws.open ? " · " + ws.open + " open" : ""}` : ""}">${ws && ws.on != null ? ws.on + "%" : ""}</div>`; });
    h += `<div style="text-align:center">${pill(STAT[s.status][0], s.prog + "%")}</div>`; });
  return h + `</div><div class="lg" style="margin-top:10px"><span><i style="background:#34b38a"></i>90%+ on time</span><span><i style="background:#f2b03d"></i>70–89%</span><span><i style="background:#e06464"></i>Under 70%</span><span><i style="background:#bfe3dc"></i>Current week (so far)</span><span><i style="background:#eef2f1"></i>Not started</span><span class="m">Each cell = share of that week's work finished on its planned day. Click for the week's detail.</span></div>`;
}
function weekCard(t) {
  const c = cohOf(t.cohort);
  const rows = WEEKS.map(w => { const ws = weekStats(t, c, w.n);
    if (!ws) return `<div class="wkrow off"><b>Week ${w.n}</b><span class="m small">${WEEKS[w.n - 1].title} · opens ${fs(c.plan[(w.n - 1) * 5])}</span></div>`;
    if (ws.exit || ws.moved) return `<div class="wkrow off"><b>Week ${w.n}</b><span class="m small">${ws.exit ? "After exit" : "After move"}</span></div>`;
    return `<div class="wkrow" data-act="wkinfo" data-id="${t.id}" data-w="${w.n}"><b>Week ${w.n}${ws.partial ? ' <span class="pill t">so far</span>' : ""}</b><span class="m small">${WEEKS[w.n - 1].title}</span><div>${bar(ws.on, ws.on < 70 ? "r" : ws.on < 90 ? "a" : "")}<small>${ws.on}% complete</small></div><div><b class="small ${lowA(ws.att) ? "neg" : ""}">${pctS(ws.att)}</b><small>attendance${ws.abs ? " · " + ws.abs + " absent" : ws.att == null ? " · only cancelled field visit days" : ""}</small></div><div><b class="small">${ws.lessons}</b><small>lessons${ws.open ? ` · <span class="neg">${ws.open} not complete</span>` : ""}</small></div><div class="chips">${ws.evs.map(evChip).join("")}${rideChip(ws.rs)}${!ws.evs.length && !ws.rs.all.length ? '<span class="m small">—</span>' : ""}</div></div>`; }).join("");
  return `<div class="c">${ct("chart", "Week by week", `<span class="m small">Click a week for the detail</span>`)}<div class="wkh"><span>Week</span><span></span><span>Complete</span><span>Attendance</span><span>Lessons</span><span>Checkpoints & field visits</span></div>${rows}</div>`;
}
/* ---- end-of-week performance card ----
   Shareable only after the week's last training day closes (CONFIG.dayCloseTime, cohort time zone). */
const lastWeek = c => c.fin ? 9 : Math.floor(c.ci / 5);
function vWeekly() {
  const list = myC().filter(x => cst(x) !== "archived"), c = pickC("wcoh", list), closed = lastWeek(c), maxTab = c.fin ? 9 : Math.min(9, c.cw), W = Math.min(S.wsel[c.id] || Math.max(1, closed), maxTab), key = c.id + "-" + W, st = S.wk[key] || {};
  const idx = wkIdx(W), isClosed = wkClosed(c, W), editing = st.shared && st.editing;
  const ts = c.trainees.filter(t => !S.move[t.id] || (moveOf(t).i != null && moveOf(t).i > idx[0])).filter(t => !exitOf(t) || exitOf(t).i >= idx[0]);
  const rows = ts.map(t => [t, weekStats(t, c, W), stat(t)]).filter(r => r[1] && !r[1].exit && !r[1].moved);
  const attV = rows.map(r => r[1].att).filter(v => v != null), on = Math.round(avg(rows.map(r => r[1].on)) || 0), att = attV.length ? Math.round(avg(attV)) : null, open = rows.filter(r => r[1].open).length;
  const evs = EVALS.filter(e => idx.includes(e.i) && c.ci > e.i);
  const evSum = evs.map(e => { const ds = rows.map(r => evData(r[0], e.k)).filter(d => d && d.state === "released"); return `${e.short}: ${ds.filter(d => d.pass).length}/${ds.length} passed${rows.length - ds.length ? ` · ${rows.length - ds.length} not released` : ""}`; });
  const unrel = rows.reduce((a, r) => a + r[1].evs.filter(([, d]) => d.state !== "released").length, 0);
  const rsAll = rows.map(r => r[1].rs), rRode = rsAll.reduce((a, r) => a + r.rode.length, 0), rSub = rsAll.flatMap(r => r.sub), rPend = rsAll.reduce((a, r) => a + r.pend.length, 0);
  const exitsW = c.trainees.filter(t => exitOf(t) && idx.includes(exitOf(t).i)), movedW = c.trainees.filter(t => moveOf(t) && moveOf(t).i != null && idx.includes(moveOf(t).i));
  const thr = CONFIG.attThreshold;
  const concern = rows.filter(r => !r[1].exitW && (r[1].on < 70 || lowA(r[1].att) || r[1].open || r[1].evs.some(([, d]) => d.state === "released" && !d.pass) || r[1].rs.below.length)), top = rows.filter(r => r[1].on >= 95 && r[1].att === 100 && !concern.includes(r)).slice(0, 4);
  const reasons = r => [r[1].on < 70 ? `${r[1].on}% complete` : "", lowA(r[1].att) ? `attendance ${r[1].att}%` : "", r[1].open ? `${r[1].open} lessons open` : "", ...r[1].evs.filter(([, d]) => d.state === "released" && !d.pass).map(([e]) => e.short + " not yet"), r[1].rs.below.length ? plural(r[1].rs.below.length, "field visit") + " below standard" : ""].filter(Boolean).join(" · ");
  const weekTabs = Array.from({ length: maxTab }, (_, i) => i + 1).map(w => `<span class="${w === W ? "on" : ""}" data-act="wsel" data-c="${c.id}" data-w="${w}">Week ${w}${!wkClosed(c, w) ? " · in progress" : (S.wk[c.id + "-" + w] || {}).shared ? " ✓" : ""}</span>`).join("");
  const hol = holIn(c, idx[0], idx[4]), spanDays = Math.round((c.plan[idx[4]] - c.plan[idx[0]]) / 864e5) + 1;
  const stPill = !isClosed ? pill("t", "In progress") : st.shared ? pill("g", `Shared with managers · ${st.shared}${st.updated ? " · updated " + st.updated : ""}`) : st.reviewed ? pill("t", "Reviewed · not shared") : pill("a", "Draft — review it");
  const outcomes = c.fin && W === 9 ? (() => { const L = c.trainees.map(life); return kcard("cap", "Outcomes", `${L.filter(x => x === "grad").length}`, `graduated · ${L.filter(x => x === "ext").length} extended · ${c.trainees.filter(t => S.move[t.id]).length} moved`); })() : "";
  const tbl = rows.map(([t, w, s]) => `<div class="tr9 ${w.exitW ? "xrow" : ""}" data-act="go" data-to="#/trainee/${t.id}"><div class="nm">${av(t.name, 26)}<span>${t.name}${w.exitW ? ' <span class="pill r">Exited ' + w.exitW.on + "</span>" : w.movedW ? ' <span class="pill x">Moved to ' + w.movedW.to + "</span>" : ""}</span></div><span class="small ${t.mgr ? "m" : "amb"}">${t.mgr ? t.mgr.name : "No manager"}</span><div>${bar(w.on, w.on < 70 ? "r" : w.on < 90 ? "a" : "")}<small class="m">${w.on}%</small></div><b class="small ${lowA(w.att) ? "neg" : ""}" title="${w.att == null ? "Only cancelled field visit days — left out of the average" : ""}">${pctS(w.att)}</b><span class="small">${w.open ? `<b class="neg">${w.open} open</b>` : "—"}</span><span class="chips">${w.evs.map(evChip).join("")}${rideChip(w.rs)}${!w.evs.length && !w.rs.all.length ? '<span class="m small">—</span>' : ""}</span><span>${pill(STAT[s.status][0], STAT[s.status][1])}</span></div>`).join("");
  const shareBtn = !isClosed ? `<span class="btn dis" title="Shares after the week's last training day closes">${ic("send")}Share with managers</span>` : st.shared && !editing ? btn(ic("refresh") + "Edit & share again", "wkedit", `data-k="${key}"`, "gh") : btn(ic("send") + (st.shared ? "Share update" : "Share with managers"), "wkshare", `data-c="${c.id}" data-w="${W}"`);
  return `<div class="hd"><div><div class="h1">Weekly performance cards</div><div class="sub">One card per <b>program week</b> (5 training days). Review it once the week closes, add notes, share with managers.</div></div><div class="r">${btn(ic("dl") + "Download card", "wkdl", `data-c="${c.id}" data-w="${W}"`, "gh")}${btn(ic("file") + "Print", "pdf", "", "gh")}</div></div>
${S.coh === "ALL" ? cohSeg("wcoh", list) : ""}<div><div class="seg">${weekTabs}</div></div>
${!isClosed ? `<div class="notice t">${ic("clock")}<span><b>Week ${W} is in progress</b> — figures are so far. It can be shared after its last training day closes: <b>${fd(c.plan[idx[4]])}, ${CONFIG.dayCloseTime}</b>.</span></div>` : ""}
<div class="c wcard"><div class="wch"><div><div class="eyebrow">${c.id} · ${c.site} · mentor ${c.mentor}</div><div class="h2" style="font-size:21px;margin-top:4px">Week ${W} · ${WEEKS[W - 1].title}</div><div class="m small">${fd(c.plan[idx[0]])} – ${fd(c.plan[idx[4]])} · ${WEEK_INFO[W][1]}</div><div class="chips" style="margin-top:6px">${hol.map(([n, d]) => `<span class="pill hol">${ic("cal")}${n} · ${fs(d)} · no training</span>`).join("")}${spanDays > 7 || c.plan[idx[0]].getDay() !== 1 ? `<span class="pill x" title="Holidays and the cohort's start day shift program weeks">Program week · 5 training days over ${spanDays} calendar days</span>` : ""}</div></div><div style="margin-left:auto;text-align:right">${stPill}${st.sharedBy ? `<div class="m small" style="margin-top:4px">by ${st.sharedBy}</div>` : ""}</div></div>
<div class="kgrid">${kcard("trend", "Complete", on + "%", isClosed ? "Average for the week" : "So far this week")}${kcard("badge", "Attendance", pctS(att), `Present or late ÷ training days`, "", lowA(att) ? "alert" : "")}${kcard("warn", "Carrying work", open, "Trainees with open lessons at week end", "", open ? "alert" : "")}${kcard("shield", "Checkpoints", evs.length || "—", evs.length ? evs.map(e => e.short).join(" · ") : "None this week")}${kcard("ride", "Field visits evaluated", rRode ? `${rSub.length}<small> / ${rRode}</small>` : "—", rRode ? `${rSub.length ? "avg " + avg(rSub.map(x => x.avg)).toFixed(1) + " · " : ""}${rPend ? rPend + " still with the mentor" : "all submitted"}` : "No field visits this week")}${kcard("logout", "Left this week", exitsW.length + movedW.length, exitsW.length || movedW.length ? [exitsW.length ? plural(exitsW.length, "exit") + " (" + exitsW.map(t => first(t.name)).join(", ") + ")" : "", movedW.length ? movedW.length + " moved (" + movedW.map(t => first(t.name)).join(", ") + ")" : ""].filter(Boolean).join(" · ") : "No exits or moves")}${outcomes}</div>
${evSum.length ? `<div class="note">${evSum.join(" · ")}</div>` : ""}
<div class="g g2"><div>${ct("star", "Highlights")}${top.length ? top.map(([t, w]) => `<div class="lrow"><i class="ldot g"></i><span class="lt">${t.name}<small>${w.on}% complete · full attendance</small></span></div>`).join("") : '<div class="m small">No standout this week.</div>'}</div>
<div>${ct("warn", "Concerns", `<span class="m small">${concern.length}</span>`)}${concern.length ? concern.slice(0, 8).map(r => `<div class="lrow"><i class="ldot r"></i><span class="lt">${r[0].name}<small>${reasons(r)}</small></span></div>`).join("") : '<div class="m small">Nothing to flag.</div>'}<p class="m small" style="margin-top:6px">Concern = under 70% complete, attendance under ${thr}% (config), open lessons, a checkpoint not yet passed or a field visit below standard.</p></div></div>
<div class="fld"><label>Your notes for managers</label><textarea class="ta" id="wnote" ${st.shared && !editing ? "readonly" : ""} placeholder="e.g. Strong week overall. Kevin and Tanya need to finish their asbestos lessons before Monday.">${esc(st.note || "")}</textarea></div>
<div class="lbl" style="margin-top:6px">Every trainee · week ${W} (${rows.length})</div><div class="tlist"><div class="tr9 h"><span>Trainee</span><span>Manager</span><span>Complete</span><span>Attend.</span><span>Open</span><span>Checkpoints / field visits</span><span>Status</span></div>${tbl}</div>
<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap;align-items:center">${st.shared ? `<span class="m small" style="margin-right:auto">Shared ${st.shared}${st.updated ? ", updated " + st.updated : ""}${st.sharedBy ? " by " + st.sharedBy : ""}. ${editing ? "Edit your notes, then share the update." : "Managers don't see later changes until you share again."}</span>` : !isClosed ? `<span class="m small" style="margin-right:auto">Shares after ${fd(c.plan[idx[4]])}, ${CONFIG.dayCloseTime}.</span>` : ""}${st.reviewed || !isClosed ? "" : btn(ic("check") + "Mark reviewed", "wkrev", `data-k="${key}"`, "gh")}${shareBtn}</div></div>`;
}
/* ---- programme materials ---- */
const MT = { guide: ["file", "Facilitator guide"], slides: ["layers", "Slides"], checklist: ["clip", "Checklist"], handout: ["file", "Handout"], video: ["play", "Video"], kit: ["lab", "Equipment"], exam: ["shield", "Exam"], form: ["clip", "Form"] };
const matRows = (c, i) => materialsFor(i).map(([n, ty, note]) => `<div class="mat"><span class="ico">${ic(MT[ty][0])}</span><div class="rm"><b>${n}</b><span>${MT[ty][1]} · ${note}</span></div>${btn(ic("ext") + "Open link", "mopen", `data-n="${esc(n)}"`, "xs gh")}</div>`).join("") + `<p class="m small" style="margin-top:6px">${ic("link") ? "" : ""}Links are added by Admin to this session in the program template.</p>`;
function matModal(cid, i) { const c = cohOf(cid), m = materialsFor(i);
  modal(mh("file", `${CRS(courseOf(i)).name} · ${dTitle(i)}`, `${c.id} · ${WDi(i)} · ${fd(c.plan[i])}${dLab(i) ? " · " + dLab(i) : ""}`) + `<div class="mb">${matRows(c, i)}</div><div class="mf"><span class="btn" data-act="close">Done</span></div>`, true); }
function matPanel() {
  const cs = scopeC().filter(c => live(c) && isActive(c));
  return `<div class="c">${ct("file", "Today's sessions & materials", lnk("#/resources", "All resources " + ic("chev")))}${cs.map(c => { const i = c.ci, m = materialsFor(i);
    return `<div class="matblk"><div class="mbh"><div><b>${CRS(courseOf(i)).name} · ${dTitle(i)}</b><span class="m small">${WD(c.cw, c.cd)} · ${dLab(i) || (isRide(i) ? "Field visit day · mentor " + c.mentor : "Self-paced day")} · ${c.id}</span></div></div>${matRows(c, i)}</div>`; }).join("") || '<div class="empty">No sessions today.</div>'}</div>`;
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
    if (k === "del") { if (!cf("Delete this comment?")) return; this.store(arr.filter(f => f.id !== id)); this.closePop(); render(); this.panel(true); return toast("Comment deleted."); }
    if (k === "goto") { const f = arr.find(z => z.id === id); location.hash = f.route; setTimeout(() => { const el = this.find(f.path); if (el) el.scrollIntoView({ block: "center" }); }, 150); return; }
    if (k === "export") return this.exportFile();
    if (k === "import") return this.pickFile();
    if (k === "clear") { if (!cf("Clear all comments from this browser? Download them first if you still need them.")) return; this.store([]); this.lastImport = ""; render(); this.panel(true); return; }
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
<div class="mf"><span class="btn gh" data-act="go" data-to="#/cover">Open Cover &amp; access</span><span class="btn gh" data-act="arrange" style="margin-right:auto">${ic("cal")}Arrange cover for my cohort</span><span class="btn" data-act="close">Done</span></div>`, true);
}
function coverForm(cid) {
  const c = cohOf(cid), t = iso(TODAY), d5 = iso(workDays(5)[4]);
  modal(mh("users", `Cover ${c.id}`, `${c.site} · ${WD(c.cw, c.cd)} · lead instructor ${c.lead}`) + `<div class="mb">
<div class="g" style="grid-template-columns:1fr 1fr;gap:10px"><div class="fld"><label>From</label><select id="cvf">${dOpts(t)}</select></div><div class="fld"><label>Until</label><select id="cvt">${dOpts(d5)}</select></div></div>
<div class="fld"><label>Reason</label><select id="cvr">${COVER_REASONS.map((r, j) => `<option value="${j}">${r}</option>`).join("")}</select></div>
<div class="fld"><label>Note for ${first(c.lead)} (optional)</label><textarea class="ta" id="cvn" placeholder="e.g. I'll run the install labs while you're out."></textarea></div>
<div class="covsum">${ic("check")}<span><b>${c.lead} stays the lead instructor.</b> You'll have full access to ${c.id} for these days, then it moves to <b>Covered earlier</b> (view only). Your own cohorts stay in your list with full access the whole time.</span></div></div>
<div class="mf"><span class="btn gh" data-act="mycoh">Back</span><span class="btn" data-act="coverok" data-c="${cid}">${ic("users")}Start covering</span></div>`);
}
function arrangeForm() {
  const mineL = COH.filter(c => isActive(c) && c.mine !== false), t = iso(TODAY), d2 = iso(workDays(2)[1]);
  modal(mh("users", "Arrange cover for my cohort", "Another instructor helps out; you stay the lead instructor") + `<div class="mb">
<div class="fld"><label>Cohort</label><select id="arc">${mineL.map(c => `<option value="${c.id}">${c.id} · ${c.site} · ${WD(c.cw, c.cd)}</option>`).join("")}</select></div>
<div class="fld"><label>Covering instructor</label><select id="ari">${INSTRUCTORS.map(n => `<option>${n}</option>`).join("")}</select></div>
<div class="g" style="grid-template-columns:1fr 1fr;gap:10px"><div class="fld"><label>From</label><select id="arf">${dOpts(t)}</select></div><div class="fld"><label>Until</label><select id="art">${dOpts(d2)}</select></div></div>
<div class="fld"><label>Handover note</label><textarea class="ta" id="arn" placeholder="e.g. Safety check is Thu. Kevin and Tanya are behind on Week 2 lessons."></textarea></div>
<div class="covsum">${ic("check")}<span><b>You stay the lead instructor and keep full access.</b> Both of you see the cohort while the cover runs.</span></div></div>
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
  if (!tg.length) return modal(mh("refresh", `No later cohort for ${t.name}`, `${t.cohort} · ${c.fin ? "program ended" : WD(c.cw, c.cd)}`) + `<div class="mb"><p>No active cohort is at or before Week ${c.fin ? 9 : c.cw} right now, so ${first(t.name)} can't join one.</p><div class="rows"><div class="row"><span class="ico">${ic("cal")}</span><div class="rm"><b>Extend instead</b><span>${first(t.name)} stays in ${t.cohort}'s records and continues on a catch-up (extension) plan. Shows as <b>Extended</b>, not Moved.</span></div></div></div></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="extok" data-id="${t.id}">${ic("cal")}Extend</span></div>`);
  modal(mh("refresh", `Move ${t.name} to another cohort`, `${t.cohort} · ${c.fin ? "program ended" : WD(c.cw, c.cd)} · ${s.prog}% complete`) + `<div class="mb">
<div class="fld"><label>Move to</label><select id="mvto">${tg.map(x => `<option value="${x.id}">${x.id} · ${x.site} · currently Week ${x.cw}</option>`).join("")}</select></div>
<div class="fld"><label>Reason</label><select id="mvr">${MOVE_REASONS.map((r, j) => `<option value="${j}">${r}</option>`).join("")}</select></div>
<div class="fld"><label>Note</label><textarea class="ta" id="mvn" placeholder="e.g. Missed Week 6 for surgery; rejoins at Week 6."></textarea></div>
<div class="rows"><div class="row">${chk(true)}<div class="rm"><b>Progress so far is carried over</b><span>Lessons, attendance and field visit evaluations stay on record. <b>Passed</b> checkpoints carry over and aren't repeated; a checkpoint not yet passed (or not reached) is taken in the new cohort as the next attempt.</span></div></div>
<div class="row">${chk(true)}<div class="rm"><b>Trainee, manager, mentor and instructors are notified</b><span>${first(t.name)} rejoins the new cohort at its current week.</span></div></div></div></div>
<div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="moveok" data-id="${t.id}">${ic("refresh")}Move to cohort</span></div>`);
}
function vGradHub() {
  const T = S.gtab || "grad", list = myC().filter(x => cst(x) !== "archived"), moved = myC().flatMap(c => c.trainees).filter(moveOf), exits = myC().flatMap(c => c.trainees).filter(exitOf);
  const tabs = [["grad", "Graduation"], ["moves", `Moved cohort · ${moved.length}`], ["exits", `Exits · ${exits.length}`]].map(([k, l]) => `<span class="${T === k ? "on" : ""}" data-act="gtab" data-v="${k}">${l}</span>`).join("");
  const head = `<div class="hd"><div><div class="h1">Graduation &amp; exits</div><div class="sub">Graduate trainees, move them to another cohort, or record an exit.</div></div></div><div class="gbar"><div class="seg">${tabs}</div>${T === "exits" ? `<div class="gbar-r">${exitTools()}</div>` : ""}</div>`;
  if (T === "exits") return head + vExits();
  if (T === "moves") {
    const rows = moved.map(t => { const m = moveOf(t); return `<div class="tr8" data-act="go" data-to="#/trainee/${t.id}"><div class="nm">${av(t.name, 28)}<div style="min-width:0"><span style="display:block">${t.name}</span><small class="m">${idH(t)}</small></div></div><div><b>${t.cohort} → ${m.to}</b><small class="m" style="display:block">rejoins at Week ${m.week}</small></div><div>${MOVE_REASONS[m.reason]}<small class="m" style="display:block">${m.note ? esc(m.note) : "—"}</small></div><div>${pill("t", m.prog + "% carried")}</div><div>${btn("Undo", "moveundo", `data-id="${t.id}"`, "xs gh")}<small class="m" style="display:block">${m.when}</small></div></div>`; }).join("");
    return `${head}<div class="c">${ct("refresh", "Trainees moved to another cohort")}${rows ? `<div class="tlist"><div class="tr8 h"><span>Trainee</span><span>Move</span><span>Reason</span><span>Progress</span><span></span></div>${rows}</div>` : '<div class="empty">No one has been moved yet. Use “Move to cohort” on the Graduation tab or a trainee\'s page.</div>'}</div>`;
  }
  if (!list.length) return head + '<div class="c"><div class="empty">No cohorts to graduate.</div></div>';
  const up = list.filter(isActive).sort((a, b) => a.plan[44] - b.plan[44]), done = list.filter(x => cst(x) === "completed").sort((a, b) => b.plan[44] - a.plan[44]);
  const c = list.includes(cohOf(S.gcoh)) ? cohOf(S.gcoh) : list.includes(cohOf(S.coh)) && cohOf(S.coh).ci >= 40 ? cohOf(S.coh) : (up[0] || list[0]);
  const chip = x => { const m = metrics(x), td = x.ci >= 44, rd = inC(x).filter(ready).length, n = inC(x).length || 1, v = td ? rd : m.proj;
    return `<div class="gchip ${x === c ? "on" : ""} ${td ? "today" : ""}" data-act="gcoh" data-v="${x.id}" title="${x.id} · ${x.site}"><div class="gd"><span>${MON[x.plan[44].getMonth()]}</span><b>${x.plan[44].getDate()}</b></div><div class="rm"><b>${x.id}</b><span>${td ? "Graduates today" : x.ci >= 40 ? `Week 9 · ${plural(tDaysLeft(x), "day")} to go` : `W${x.cw} · ${plural(tDaysLeft(x), "day")} to go`}</span>${bar(pct(v, n), td ? "" : v / n < .85 ? "a" : "")}<small>${td ? `${rd} of ${inC(x).length} ready` : `${m.proj} of ${m.n} on course`}</small></div></div>`; };
  const pipe = `<div class="c" style="padding:16px 18px">${ct("cal", "Graduation calendar", `<span class="m small">${plural(up.length, "active cohort")}, soonest first</span>${done.length ? `<select class="rsel" id="gcsel"><option value="">Completed · ${done.length}</option>${done.map(x => `<option value="${x.id}" ${x === c ? "selected" : ""}>${x.id} · graduated ${x.gradDate}</option>`).join("")}</select>` : ""}`)}<div class="gpipe">${up.map(chip).join("") || '<div class="empty">No active cohorts.</div>'}</div></div>`;
  const sel = `<div class="gsel"><span class="ico">${ic(c.fin ? "cap" : "layers")}</span><div class="rm"><b>${c.id} · ${c.site}</b><span>Mentor ${c.mentor} · ${c.fin ? "graduated " + c.gradDateY : `graduation ${fd(c.plan[44])}`} · ${inC(c).length} trainees</span></div>${btn("Open cohort", "go", `data-to="#/cohort/${c.id}"`, "xs gh")}</div>`;
  return `${head}${pipe}${sel}${vGrad(c)}`;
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
  const mat = r => `<div class="mat"><span class="ico">${ic(RT_ICON[r.type])}</span><div class="rm"><b>${r.title}</b><span>${RES_TYPES[r.type]} · ${r.note} · updated ${r.updated}</span></div>${btn(ic("ext") + "Open link", "mopen", `data-n="${esc(r.title)}"`, "xs gh")}</div>`;
  const list = COURSES.map(c => { const n = RESOURCE_LIB.filter(r => r.course === c.id && match(r)).length;
    return `<div class="crs ${c === sel && !q ? "on" : ""} ${!n ? "dim" : ""}" data-act="rcourse" data-v="${c.id}"><div class="rm"><b>${c.name}</b><span>${wkLabel(c)}</span></div>${todayC.includes(c.id) ? pill("t", "Today") : ""}<span class="crn">${n}</span></div>`; }).join("");
  let body;
  if (q) { const hits = RESOURCE_LIB.filter(match);
    body = `<div class="c">${ct("search", `${hits.length} result${hits.length === 1 ? "" : "s"} for “${esc(S.rq)}”`)}${COURSES.filter(c => hits.some(r => r.course === c.id)).map(c => `<div class="lbl" style="margin-top:8px">${c.name}</div>${hits.filter(r => r.course === c.id).map(mat).join("")}`).join("") || '<div class="empty">Nothing matches.</div>'}</div>`; }
  else { const rs = RESOURCE_LIB.filter(r => r.course === sel.id && match(r));
    body = `<div class="c">${ct("file", sel.name, `<span class="m small">${wkLabel(sel)} · ${rs.length} material${rs.length === 1 ? "" : "s"}</span>`)}${rs.map(mat).join("") || '<div class="empty">No materials of this type.</div>'}</div>`; }
  return `<div class="hd"><div><div class="h1">Resources</div><div class="sub">Programme materials by course. Available whether or not you have a cohort.</div></div>
<div class="r"><select class="rsel" id="rtype"><option value="all">All types</option>${Object.entries(RES_TYPES).map(([k, l]) => `<option value="${k}" ${ty === k ? "selected" : ""}>${l}</option>`).join("")}</select><div class="cinput">${ic("search")}<input id="rq" placeholder="Search all courses" value="${esc(S.rq || "")}"></div></div></div>
<div class="g reslay"><div class="c crsl">${ct("layers", "Courses")}${list}</div>${body}</div>`;
}
function vNoCohort(r) {
  return `<div class="hd"><div><div class="h1">No active cohort</div><div class="sub">You aren't assigned to a cohort right now.</div></div></div>
<div class="c" style="text-align:center;padding:36px">${ic("layers", 32)}<div class="h2" style="margin-top:10px">Nothing to show on ${r === "today" ? "Today" : "this page"} yet</div><p class="sub">Cover a cohort at any location, or use the programme materials.</p>
<div style="display:flex;gap:8px;justify-content:center;margin-top:14px">${btn(ic("plus") + "New cohort", "newcoh")}${btn(ic("users") + "Cover a cohort", "mycoh", "", "gh")}${btn(ic("file") + "Open resources", "go", 'data-to="#/resources"', "gh")}</div></div>`;
}

/* ================= render ================= */
const tabs2 = (k, opts) => `<div><div class="seg">${opts.map(([v, l]) => `<span class="${S[k] === v ? "on" : ""}" data-act="${k}" data-v="${v}">${l}</span>`).join("")}</div></div>`;
const NEEDS_COH = ["today", "trainees", "attendance", "checkpoints", "rides", "visits", "coaching", "weekly", "insights", "uploads"];
const VIEWS = { flow: vFlow, today: vToday, trainees: vTrainees, trainee: a => vTrainee(a), attendance: vAttendance, uploads: vUploads,
  exits: () => { S.gtab = "exits"; return vGradHub(); }, graduation: vGradHub, resources: vResources,
  checkpoints: () => vEvalHub("prog"), rides: vRideHub, visits: vRideHub, weekly: vWeekly, coaching: vCoaching,
  insights: () => tabs2("itab", [["ins", "Insights"], ["rep", "Reports"]]) + (S.itab === "rep" ? vReports() : vInsights()),
  reports: () => { S.itab = "rep"; return VIEWS.insights(); },
  cohorts: vCohorts, cohort: (a, b) => vCohort(a, b),
  schedule: () => tabs2("stab", [["cal", "Calendar"], ["plan", "9-week plan"]]) + (S.stab === "plan" ? vPlan() : vSchedule()),
  plan: () => { S.stab = "plan"; return VIEWS.schedule(); } };
let lastKey = "";
function render() {
  MCACHE = new Map(); fixCoh(); const { r, a, b } = parse(), v = !activeC().length && NEEDS_COH.includes(r) ? () => vNoCohort(r) : (VIEWS[r] || vFlow), key = location.hash, old = document.getElementById("sc"), keep = key === lastKey && old ? old.scrollTop : 0;
  if (r !== "pv" && r !== "login") S.lastInst = location.hash;
  const idx = FLOW.findIndex(f => f[0] === location.hash), nx = r === "flow" ? FLOW[0] : idx >= 0 ? FLOW[idx + 1] : null;
  document.getElementById("root").innerHTML = (r === "pv" ? pvShell(a) : r === "login" ? vLogin() : shell(r, v(a, b))) + `<div class="pbar"><span class="tag">INSTRUCTOR PROTOTYPE</span><span class="dsel">${ic("cal")}Demo date <select id="demodate">${DEMO_DATES.map(([v, l]) => `<option value="${v}" ${v === iso(TODAY) ? "selected" : ""}>${l}</option>`).join("")}</select></span>${idx >= 0 ? `<span>· Step <b>${idx + 1} of ${FLOW.length}</b></span>` : ""}<span style="margin-left:auto"></span><span class="pb-btn fb ${FB.on ? "on" : ""}" data-act="fbmode">${ic("msg")}${FB.on ? "Feedback mode ON" : "Feedback mode"}</span><span class="pb-btn" data-act="fbpanel">${ic("clip")}Comments${FB.list().filter(f => !f.resolved).length ? " · " + FB.list().filter(f => !f.resolved).length : ""}</span><span class="pb-btn" data-act="go" data-to="#/flow">${ic("map")}Flow map</span><span class="pb-btn" data-act="go" data-to="#/login">${ic("lock")}Sign-in demo</span>${idx > 0 ? `<span class="pb-btn" data-act="go" data-to="${FLOW[idx - 1][0]}">${ic("chevl")}Back</span>` : ""}${nx ? `<span class="pb-btn nx" data-act="go" data-to="${nx[0]}">Next: ${nx[1]}${ic("chev")}</span>` : ""}<span class="pb-btn" data-act="reset">${ic("refresh")}Reset</span></div>`;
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
const upRender = () => { const m = document.querySelector("#ovl .modal"); if (m) m.innerHTML = upModal(); };
const setOv = (tid, k, v) => { S.ov[tid] = Object.assign({}, S.ov[tid], { [k]: v }); };
function sessModal(cid, i, refresh) {
  const c = cohOf(cid), ts = inC(c), n = k => ts.filter(t => attAt(t, i) === k).length;
  const html = mh("lab", dTitle(i), `${c.id} · ${fd(c.plan[i])} · ${WDi(i)} · ${dTitle(i)}`) + `<div class="mb"><div class="chips">${pill("g", n("P") + " present")}${pill("a", n("L") + " late")}${pill("r", n("A") + " absent")}</div><p class="m small">Tap P, L or A to correct a mark. Late and absent need a short note. Changes update rates and alerts straight away.</p><div class="att">${ts.map(t => { const a = attAt(t, i); return `<div class="ap ${a}">${av(t.name, 26)}<b>${t.name}</b>${a === "E" ? pill("x", "Visit cancelled") : `<span class="tg">${["P", "L", "A"].map(k => `<span class="${a === k ? "on " + k : ""}" data-act="satt" data-id="${t.id}" data-i="${i}" data-v="${k}" title="${ATTL[k]}">${k}</span>`).join("")}</span>${a === "L" || a === "A" ? `<input class="attn ${noteAt(t, i) ? "" : "need"}" data-k="${t.id}-${i}" placeholder="Note (required)" value="${esc(noteAt(t, i))}">` : ""}`}</div>`; }).join("")}</div></div><div class="mf"><span class="btn" data-act="close">Done</span></div>`;
  if (refresh) { const m = document.querySelector("#ovl .modal"); if (m) { const sc = m.querySelector(".mb").scrollTop; m.innerHTML = html; m.querySelector(".mb").scrollTop = sc; return; } }
  modal(html, true);
}
function certModal(t) { const c = cohOf(t.cohort);
  modal(mh("cap", "Certificate of completion", `${t.name} · ${c.id}`) + `<div class="mb"><div class="cert"><div class="eyebrow">Fiber Academy · AT&amp;T Future Fiber</div><div class="h1" style="margin:10px 0 4px">${t.name}</div><div class="m small">${t.emp ? "Employee ID " + t.emp : "Employee ID shown once issued by HR"}</div><p>has completed the <b>Reimagined New Hire Training</b> program and is certified as a Fiber Technician.</p><div class="cert-f"><div><b>${c.gradDateY}</b><span>Graduated</span></div><div><b>${c.id}</b><span>Cohort</span></div><div><b>${ME.name}</b><span>Instructor</span></div></div></div></div><div class="mf"><span class="btn gh" data-act="close">Close</span><span class="btn" data-act="pdf">${ic("dl")}Download</span></div>`, true); }
/* ---------- actions ---------- */
const A = {
  go: d => { closeModal(); openDD = null; q = ""; S.drawer = null; if (d.gc) { S.gcoh = d.gc; S.gtab = "grad"; S.gf = "all"; S.greq = -1; S.gq = ""; } nav(d.to); },
  close: () => closeModal(),
  reset: () => { if (cf("Reset demo data?")) { S = fresh(); save(); nav("#/flow"); render(); } },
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
  dayinfo: d => { const t = tr(d.id), c = cohOf(t.cohort), i = +d.i, x = t.days[i], a = i < c.ci ? attAt(t, i) : null, lab = dLab(i);
    modal(mh("cal", `${t.name} · ${WDi(i)}`, `${fd(c.plan[i])} · ${dTitle(i)}`) + `<div class="mb"><div class="mini" style="grid-template-columns:repeat(3,1fr)"><div><span>Status</span><b>${i === c.ci && !c.fin ? (today(t) ? today(t).l : "Today") : x ? HC[x.st][1] : "Upcoming"}</b></div><div><span>Attendance</span><b>${a ? ATTL[a] + (noteAt(t, i) ? `<small style="display:block;font-weight:600;font-size:11px;color:var(--mut)">${esc(noteAt(t, i))}</small>` : "") : i === c.ci ? (attTaken(t) || S.att[t.id] ? ATTL[attOf(t)] : "Not taken") : "—"}</b></div><div><span>Self-paced items</span><b>${dItems(i) || "—"}${x && x.open ? ` · ${x.open} open` : ""}</b></div></div>${lab ? `<p class="m small">Session: <b>${lab}</b></p>` : ""}<p class="m small">${WEEK_INFO[Math.floor(i / 5) + 1][1]}</p></div><div class="mf"><span class="btn" data-act="close">Close</span></div>`); },
  att: d => { S.att[d.id] = d.v; render(); },
  attrest: d => { inC(cohOf(d.c)).filter(t => attOf(t) === "?").forEach(t => S.att[t.id] = "P"); render(); },
  attlock: d => { const c = cohOf(d.c), miss = inC(c).filter(t => attOf(t) === "?"); if (miss.length) return toast(`${miss.length} trainee${miss.length > 1 ? "s are" : " is"} not marked yet — mark them or use "Mark all present"`, "warn"); const noN = inC(c).filter(t => ["L", "A"].includes(attOf(t)) && !noteToday(t).trim()); if (noN.length) return toast(`Add a note for ${noN.map(t => first(t.name)).join(", ")} (late or absent)`, "warn"); inC(c).forEach(t => S.att[t.id] = attOf(t)); const ab = inC(c).filter(t => attOf(t) === "A").length; S.attLocked[d.c] = true; render(); toast(`Attendance confirmed for ${d.c}${ab ? ` · ${ab} absent — coaching alert created` : ""}`); },
  attunlock: d => { S.attLocked[d.c] = false; render(); },
  tweek: d => { S.tw[d.id] = +d.w; render(); },
  texp: d => { S.texp[d.k] = d.v === "1"; render(); },
  atab: d => { S.atab = d.v; if (parse().r !== "attendance") nav("#/attendance"); else render(); },
  pickc: d => { S[d.k] = d.v; S.ksel = null; render(); },
  sess: d => sessModal(d.c, +d.i),
  satt: d => { const t = tr(d.id), a = Object.assign({}, ov(t).att); a[+d.i] = d.v; setOv(t.id, "att", a); sessModal(t.cohort, +d.i, true); render(); },
  l1rem: d => { const ids = d.ids.split(","); ids.forEach(id => sendMsg(id, `Hi ${first(tr(id).name)}, please complete your L1 feedback for Week ${d.k.slice(1)} — it takes about a minute.`)); render(); toast(`Reminder sent to ${ids.length} trainee${ids.length > 1 ? "s" : ""}`, "send"); },
    mycoh: () => myModal(),
    coverform: d => coverForm(d.c),
    coverok: d => { const f = document.getElementById("cvf").value, t = document.getElementById("cvt").value; if (t < f) return toast("“Until” must be on or after “From”", "warn"); const c = cohOf(d.c);
      S.cover[d.c] = { from: f, to: t, reason: +document.getElementById("cvr").value, note: document.getElementById("cvn").value.trim() }; if (S.coh === "NONE") S.coh = d.c; closeModal(); fixCoh(); render(); toast(`Covering ${d.c} for ${c.lead} · ${range(S.cover[d.c])}`, "users"); },
    coverend: d => { if (!cf(`End your cover of ${d.c}? ${cohOf(d.c).lead} stays the lead instructor.`)) return; delete S.cover[d.c]; closeModal(); fixCoh(); render(); toast(`Cover of ${d.c} ended`); },
    arrange: () => arrangeForm(),
    arrok: () => { const cid = document.getElementById("arc").value, f = document.getElementById("arf").value, t = document.getElementById("art").value; if (t < f) return toast("“Until” must be on or after “From”", "warn");
      S.coverMine[cid] = { by: document.getElementById("ari").value, from: f, to: t, note: document.getElementById("arn").value.trim() }; closeModal(); render(); toast(`${S.coverMine[cid].by} will cover ${cid} · ${range(S.coverMine[cid])}`, "send"); },
    arrcancel: d => { delete S.coverMine[d.c]; closeModal(); render(); myModal(); toast(`Cover for ${d.c} cancelled`); },
  gtab: d => { S.gtab = d.v; render(); },
  gcoh: d => { S.gcoh = d.v; S.gf = "all"; S.greq = -1; S.gq = ""; render(); },
  gf: d => { S.gf = S.gf === d.v ? "all" : d.v; render(); },
  greq: d => { S.greq = S.greq === +d.v ? -1 : +d.v; render(); },
  gclear: () => { S.gf = "all"; S.greq = -1; S.gq = ""; render(); },
  gradcsv: d => { const c = cohOf(d.c); dl(toCSV([["Trainee", "Employee / temp ID", "Status", ...REQ_SHORT.map(r => r[0]), "What's left"], ...c.trainees.map(t => { const R = reqs(t), L = life(t), x = { t, miss: R.map((r, j) => r[1] === false ? j : -1).filter(j => j >= 0) }; return [t.name, idOf(t), L === "active" ? (ready(t) ? "Ready" : "Not ready") : STAT[L][1], ...R.map((r, j) => (r[1] === true ? "Met" : r[1] === false ? "Not met" : "Not due") + " · " + reqShort(t, j, r[1])), L === "active" ? nextSteps(x).map(n => n[1]).join("; ") : ""]; })]), `${c.id}-graduation-checklist.csv`, "text/csv"); toast("Checklist downloaded", "dl"); },
  cfl: d => { S.cfl = S.cfl === d.v ? "all" : d.v; S.hpage = 1; render(); },
  hpg: d => { S.hpage = +d.v; render(); },
  rf: d => { S.rf = d.v; render(); },
  rsort: d => { S.rsort = d.v; render(); },
  cohgo: d => { const c = cohOf(d.c); if (d.rs) { S.rsort = d.rs; S.rf = d.rf || "all"; }
    if (d.tab === "ck") { S.etab = Object.assign({}, S.etab, { prog: "res" }); S.kcoh = c.id; if (d.k) S.rk = d.k; }
    if (d.tab === "ride") { S.rtab = "res"; S.rcoh = c.id; }
    if (d.tab === "grad") { S.gcoh = c.id; S.gtab = "grad"; S.gf = "all"; S.greq = -1; S.gq = ""; }
    if ((d.tab === "ck" || d.tab === "ride") && S.coh !== "ALL" && cst(c) !== "archived") S.coh = c.id;
    nav(d.to); },
  move1: d => moveModal(tr(d.id)),
  moveok: d => { const t = tr(d.id), to = cohOf(document.getElementById("mvto").value); S.move[t.id] = { i: cohOf(t.cohort).ci, to: to.id, week: to.cw, reason: +document.getElementById("mvr").value, note: document.getElementById("mvn").value.trim(), when: fs(TODAY), prog: stat(t).prog }; closeModal(); render(); toast(`${first(t.name)} moved to ${to.id} · rejoins at Week ${to.cw} · progress carried over`, "refresh"); },
  moveundo: d => { const t = tr(d.id); delete S.move[t.id]; render(); toast(`${first(t.name)} is back in ${t.cohort}`); },
  stab: d => { S.stab = d.v; render(); },
  itab: d => { S.itab = d.v; render(); },
  rcourse: d => { S.rcourse = d.v; S.rq = ""; render(); },
  rweek: d => { S.rweek = +d.v; render(); },
  rdl: d => toast(`Downloading “${d.n}” (demo)`, "dl"),
  rtab: d => { S.rtab = d.v; render(); },
  mseenall: d => { mentorLog(cohOf(d.c)).forEach(x => S.mseen[x.id] = true); render(); toast("Mentor updates marked as seen"); },
  rview: d => { if (d.x) S.mseen[d.x] = true; closeModal(); rideView(d.id, +d.i, d.fb === "1"); if (d.x) render(); },
  rtabgo: d => { S.rtab = d.v; if (d.c) { S.rcoh = d.c; if (S.coh !== "ALL" && S.coh !== d.c && activeC().includes(cohOf(d.c))) S.coh = d.c; } nav("#/visits"); },
  rwk: d => { S.rwk = +d.v; render(); },
  mrem: d => { const c = cohOf(d.c); S.mrem[remKey(c, +d.i)] = iso(TODAY); closeModal(); render(); rideView(d.id, +d.i); toast(`Reminder sent to ${c.mentor} · field visit on ${fs(c.plan[+d.i])}`, "send"); },
  mremall: d => { const c = cohOf(d.c), is = d.is.split(",").filter(Boolean); is.forEach(i => S.mrem[remKey(c, +i)] = iso(TODAY)); render(); toast(`${c.mentor} reminded about ${plural(is.length, "field visit day")} · at most once a day`, "send"); },
  rfbsend: d => { const v = (document.getElementById("rfbt") || {}).value; if (!v || !v.trim()) return toast("Write your feedback first", "warn"); const t = tr(d.id); if (fbClosed(t)) return toast(fbClosed(t), "warn"); S.rfb[d.id + "-" + d.k] = { text: v.trim(), when: fs(TODAY) }; sendMsg(d.id, "Field visit feedback: " + v.trim()); closeModal(); render(); toast(`Feedback sent to ${first(t.name)}${t.tempId ? " · in-portal only (no email yet)" : ""}`, "send"); },
  evmgr: () => { const mn = document.getElementById("evmn"); if (mn) S._f.mnote = mn.value; S._f.mgr = !S._f.mgr; evRefresh(); },
  mgrnow: d => { const t = tr(d.id); if (!t.mgr) return toast("No manager assigned yet", "warn"); S.mgr[d.id + "-" + d.k] = { to: t.mgr.name, note: "", when: fs(TODAY) }; closeModal(); render(); toast(`Result sent to ${t.mgr.name}`, "send"); },
  mgrbulk: d => { const ids = d.ids.split(","), by = {}; ids.forEach(id => { const t = tr(id); if (!t.mgr) return; S.mgr[id + "-" + d.k] = { to: t.mgr.name, note: "", when: fs(TODAY) }; by[t.mgr.name] = (by[t.mgr.name] || 0) + 1; }); render(); toast(`Sent · ${Object.entries(by).map(([n, c]) => `${n} (${c})`).join(", ")}${+d.skip ? ` · ${d.skip} skipped (no manager)` : ""}`, "send"); },
  wsel: d => { S.wsel[d.c] = +d.w; render(); },
  wkrev: d => { const n = (document.getElementById("wnote") || {}).value || ""; S.wk[d.k] = Object.assign({}, S.wk[d.k], { reviewed: true, note: n }); render(); toast("Card marked as reviewed"); },
  wkedit: d => { S.wk[d.k] = Object.assign({}, S.wk[d.k], { editing: true }); render(); const n = document.getElementById("wnote"); if (n) n.focus(); },
  wkshare: d => { const c = cohOf(d.c), w = +d.w, key = c.id + "-" + w, idx = wkIdx(w), n = (document.getElementById("wnote") || {}).value || "", by = {}, st = S.wk[key] || {};
    if (!wkClosed(c, w)) return toast(`Week ${w} shares after ${fd(c.plan[idx[4]])}, ${CONFIG.dayCloseTime}`, "warn");
    const ts = c.trainees.filter(t => weekStats(t, c, w) && !weekStats(t, c, w).moved && !(exitOf(t) && exitOf(t).i < idx[0]) && !(S.move[t.id] && !(moveOf(t).i > idx[0]))), noM = ts.filter(t => !t.mgr);
    ts.filter(t => t.mgr).forEach(t => { by[t.mgr.name] = (by[t.mgr.name] || 0) + 1; });
    const unrel = ts.reduce((a, t) => a + weekStats(t, c, w).evs.filter(([, x]) => x.state !== "released").length, 0), pendR = ts.reduce((a, t) => a + weekStats(t, c, w).rs.pend.length, 0);
    S.wk[key] = Object.assign({}, st, { note: n });
    modal(mh("send", `${st.shared ? "Share update · " : "Share "}Week ${w} card · ${c.id}`, "Each manager receives the card for their own trainees") + `<div class="mb"><div class="rows">${MANAGERS.filter(m => by[m.name]).map(m => `<div class="row">${av(m.name, 30)}<div class="rm"><b>${m.name}</b><span>${m.email} · ${by[m.name]} trainee${by[m.name] > 1 ? "s" : ""}</span></div>${chk(true)}</div>`).join("")}</div>
${noM.length ? `<div class="note">${ic("warn", 12)} <b>${noM.length} trainee${noM.length > 1 ? "s have" : " has"} no manager</b> (${noM.map(t => t.name + (t.tempId ? " · " + t.tempId : "")).join(", ")}) — they won't be included. Operations assigns managers.</div>` : ""}
${unrel ? `<div class="note">${ic("clock", 12)} ${plural(unrel, "checkpoint result")} ${unrel > 1 ? "aren't" : "isn't"} released yet — managers will see <b>pending</b>.</div>` : ""}${pendR ? `<div class="note">${ic("ride", 12)} ${plural(pendR, "field visit")} ${pendR > 1 ? "are" : "is"} still with the mentor — managers see the count only, no scores.</div>` : ""}
${n.trim() ? `<div class="bub"><b>Your notes</b>${esc(n)}</div>` : `<p class="m small">No notes added — the card will go without them.</p>`}</div><div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="wkshareok" data-k="${key}" data-c="${c.id}">${ic("send")}Share with ${Object.keys(by).length} manager${Object.keys(by).length === 1 ? "" : "s"}</span></div>`); },
  wkshareok: d => { const st = S.wk[d.k] || {}, c = cohOf(d.c); S.wk[d.k] = Object.assign({}, st, { reviewed: true, shared: st.shared || fs(TODAY), updated: st.shared ? fs(TODAY) : st.updated, editing: false, sharedBy: ME.name + (covering(c) ? " (cover)" : "") }); closeModal(); render(); toast(st.shared ? "Updated card shared with managers" : "Weekly card shared with managers", "send"); },
  wkdl: d => { const c = cohOf(d.c), w = +d.w; dl(toCSV([["Week " + w + " performance card", c.id, WEEKS[w - 1].title, fs(c.plan[(w - 1) * 5]) + " – " + fs(c.plan[(w - 1) * 5 + 4])], [], ["Trainee", "Employee / temp ID", "Manager", "Complete %", "Attendance %", "Absences", "Open lessons", "Checkpoints", "Field visits (mentor)", "Status"], ...inC(c).map(t => { const s = weekStats(t, c, w), st = stat(t); return s && s.on != null ? [t.name, idOf(t), mgrN(t) || "No manager", s.on, s.att ?? "—", s.abs, s.open, s.evs.map(([e, x]) => e.short + ": " + (x.noAtt ? "no attempt" : x.state === "released" ? (x.pass ? "pass" : "not yet") : "pending")).join("; "), `${s.rs.sub.length}/${s.rs.rode.length} evaluated${s.rs.avg != null ? " · avg " + s.rs.avg.toFixed(1) : ""}`, STAT[st.status][1]] : null; }).filter(Boolean), [], ["Instructor notes", (S.wk[c.id + "-" + w] || {}).note || ""]]), `${c.id}-week-${w}-card.csv`, "text/csv"); toast("Card downloaded", "dl"); },
  wkinfo: d => { const t = tr(d.id), c = cohOf(t.cohort), w = +d.w, ws = weekStats(t, c, w); if (!ws || ws.on == null) return;
    modal(mh("chart", `${t.name} · Week ${w}`, `${WEEKS[w - 1].title} · ${fs(c.plan[(w - 1) * 5])} – ${fs(c.plan[(w - 1) * 5 + 4])}${ws.partial ? " · so far" : ""}`) + `<div class="mb"><div class="mini">${sbox("Complete", ws.on + "%", "lessons finished so far")}${sbox("Attendance", pctS(ws.att), ws.att == null ? "only cancelled field visit days" : ws.abs + " absent · " + ws.lateIn + " late")}${sbox("Lessons", ws.lessons, "self-paced this week")}${sbox("Open", ws.open, "still open", ws.open ? "neg" : "")}</div><div class="strip" style="grid-template-columns:repeat(5,1fr)">${[0, 1, 2, 3, 4].map(j => cell(t, c, (w - 1) * 5 + j, false)).join("")}</div>${ws.evs.length ? `<div class="lbl">Checkpoints</div>${ws.evs.map(([e, x]) => `<div class="lrow"><i class="ldot ${x.state !== "released" ? "x" : x.pass ? "g" : "r"}"></i><span class="lt">${e.title}<small>${x.noAtt ? "No attempt · absent" : x.state === "released" ? (x.pass ? "Pass" : "Not yet") : "Waiting for you"}</small></span></div>`).join("")}` : ""}${ws.rs.all.length ? `<div class="lbl">Field visits · evaluated by ${c.mentor}</div><div class="rchips">${ws.rs.all.map(x => `<span class="rchip ${rcls(x)}" data-act="rview" data-id="${t.id}" data-i="${x.i}" title="${esc(rtip(x))}"><small>${DOW[x.date.getDay()]} ${fs(x.date)}</small><b>${rlab(x)}</b></span>`).join("")}</div>` : ""}</div><div class="mf"><span class="btn" data-act="close">Close</span></div>`); },
  mats: d => matModal(d.c, +d.i),
  
  mopen: d => toast(`Opening “${d.n}” in a new tab (demo — external link set by Admin)`, "ext"),
  mall: d => { const c = cohOf(d.c), i = +d.i; dl(["Fiber Academy · session materials", `${c.id} · ${WDi(i)} · ${fd(c.plan[i])} · ${dTitle(i)}`, "", ...materialsFor(i).map(([n, ty, note]) => `- ${n} (${MT[ty][1]}) — ${note}`)].join("\r\n"), `${c.id}-${WDi(i).replace(/ · /g, "-").replace(/ /g, "")}-materials.txt`, "text/plain"); toast("Materials pack downloaded", "dl"); },
  fbmode: () => { FB.on = !FB.on; document.body.classList.toggle("fbmode", FB.on); FB.closePop(); render(); const b = document.getElementById("fbbanner"); if (b) b.remove(); if (FB.on) { const x = document.createElement("div"); x.className = "fbbanner"; x.id = "fbbanner"; x.textContent = "Feedback mode — click anything on the page to comment. Press Esc to stop."; document.body.appendChild(x); } },
  fbpanel: () => FB.panel(),
  etab: d => { S.etab = Object.assign({}, S.etab, { [d.g]: d.v }); render(); },
  ek: d => { S.ek = S.ek === d.v ? "" : d.v; render(); },
  rk: d => { S.rk = d.v; render(); },
  lk: d => { S.lk = d.v; render(); },
  evopen: d => { S._f = null; evModal(d.id, d.k); },
  makeup: d => { const t = tr(d.id), c = cohOf(t.cohort), e = EV(d.k), on = fd(nextDay(c)); S.mk[d.id + "-" + d.k] = { on, when: fs(TODAY) }; sendMsg(d.id, `${e.title} make-up booked for ${on}.`); closeModal(); render(); toast(`Make-up booked · ${first(t.name)} · ${on}${t.mgr ? " · " + t.mgr.name + " notified" : " · no manager to notify"}`, "cal"); },
  reassess: d => { const t = tr(d.id), dd = evData(t, d.k); S.ev[d.id + "-" + d.k] = { state: "pending", att: dd.att + 1, hist: dd.hist.concat([{ no: dd.att, pass: false, on: dd.on || fs(TODAY), by: dd.by || ME.name }]) }; closeModal(); render(); toast(`${first(t.name)} is back in your queue · attempt ${dd.att + 1}`, "refresh"); S._f = null; evModal(d.id, d.k); },
  extok: d => { const t = tr(d.id); S.ext[t.id] = true; closeModal(); render(); toast(`${first(t.name)} extended · continues on a catch-up plan`, "cal"); },
  evedit: () => { const F = S._f; S._f = { edit: true }; evModal(F.id, F.k); },
  evrate: d => { S._f.params[+d.j] = +d.v; evRefresh(); },
  evsave: d => { const F = S._f, t = tr(F.id), e = EV(F.k), cm = document.getElementById("evc"); if (cm) F.comment = cm.value;
    if (d.v !== "draft") { const miss = F.params.filter(v => v == null).length; if (miss) return toast(`Rate all parameters first — ${miss} still blank`, "warn");
      const dd = evData(t, F.k), pass = passOf(e, F.params, dd.best);
      if (!pass && !(F.comment || "").trim()) return toast("Add a comment — it's required when the result is Not yet", "warn"); }
    const d0 = evData(t, F.k), prevSent = mgrSent(t, F.k);
    S.ev[F.id + "-" + F.k] = { params: F.params.slice(), comment: F.comment, state: d.v === "draft" ? "draft" : "released", att: d0.att, hist: d0.hist, by: d.v === "draft" ? d0.by : ME.name + (covering(cohOf(t.cohort)) ? " (cover)" : ""), on: d.v === "draft" ? d0.on : fs(TODAY) };
    if (d.v !== "draft" && (F.comment || "").trim()) sendMsg(F.id, `${e.title}: ${F.comment.trim()}`);
    const mn = document.getElementById("evmn"); if (mn) F.mnote = mn.value;
    if (d.v !== "draft" && t.mgr && F.mgr) S.mgr[F.id + "-" + F.k] = { to: t.mgr.name, note: (F.mnote || "").trim(), when: fs(TODAY), upd: !!prevSent };
    if (d.v === "next") { const q = evalItems(e.group).filter(x => x.state === "pending" || x.state === "draft"); render(); if (q.length) { toast(`Released · ${first(t.name)}`); S._f = null; return evModal(q[0].t.id, q[0].e.k); } }
    closeModal(); render(); toast(d.v === "draft" ? `Draft saved · ${first(t.name)}` : `${e.title} released to ${first(t.name)}${t.tempId ? " · in-portal only (no email yet)" : ""}${t.mgr && F.mgr ? (prevSent ? " · update sent to " : " · sent to ") + t.mgr.name : !t.mgr ? " · no manager assigned" : ""}`); },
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
  csv: () => { dl(toCSV([["Trainee", "Employee / temp ID", "Cohort", "Today", "Attendance today", "Carried over", "Status", "Till date %", "On-time %", "Attendance %", "Absences", "Safety check", "Capstone", "Visit avg (mentor)", "Graduation ready"], ...scoped().map(t => { const s = stat(t), d = today(t), rv = rideSum(t).sub.map(x => x.avg); return [t.name, idOf(t), t.cohort, d ? d.l : "", d ? (attTaken(t) || S.att[t.id] ? ATTL[attOf(t)] : "Not taken") : "", s.open, STAT[s.status][1], s.prog, s.ontime, s.attPct, s.abs, examBest(t, "scc") ?? "", examBest(t, "cap") ?? "", rv.length ? avg(rv).toFixed(1) : "", ready(t) ? "Yes" : "No"]; })]), "fiber-academy-trainees.csv", "text/csv"); toast("Report downloaded", "dl"); },
  finalcsv: d => { const c = cohOf(d.c); dl(toCSV([["Trainee", "Employee / temp ID", "Outcome", "On-time %", "Attendance %", "Safety check", "Capstone", "Practical", "Field visits taken", "Field visits evaluated", "Visit avg", "Field visits below standard"], ...c.trainees.map(t => { const s = stat(t), r = rideSum(t); return [t.name, idOf(t), STAT[s.status][1], s.ontime, s.attPct ?? "", examBest(t, "scc") ?? "", examBest(t, "cap") ?? "", score(t, "prac") || "", r.rode.length, r.sub.length, r.avg != null ? r.avg.toFixed(1) : "", r.below.length]; })]), `${c.id}-final-report.csv`, "text/csv"); toast("Final report downloaded", "dl"); },
  pdf: () => setTimeout(() => window.print(), 200),
  copy: d => { if (navigator.clipboard) navigator.clipboard.writeText(d.t); toast("Summary copied"); },
  sendmgr: d => toast(`Summary for ${d.c} sent to the manager`, "send"),
  /* uploads */
  upload: d => { const cid = d.c || (S.coh === "ALL" ? curC().id : S.coh), c = cohOf(cid); U = { type: d.t || "scores", coh: cid, cp: c.ci > 33 ? "cap" : "scc", rows: null, opts: { release: true, alerts: true } }; modal(upModal(), true); },
  tpl: d => { const t = d.t, cid = U ? U.coh : S.coh === "ALL" ? curC().id : S.coh; dl(template(t, cid, false), `${cid}-${t}-template.csv`, "text/csv"); toast("Template downloaded — pre-filled with the roster", "dl"); },
  upsample: () => { U.raw = parseCSV(template(U.type, U.coh, true)); U.file = `sample-${U.type}.csv`; U.rows = true; validate(); upRender(); },
  upback: () => { U.rows = null; upRender(); },
  upopt: d => { U.opts[d.k] = !U.opts[d.k]; upRender(); },
  uperr: () => dl(toCSV([["Row", "Trainee", "Value", "Problem"], ...U.v.filter(r => !r.ok).map(r => [r.n, r.name, r.val, r.err])]), "upload-errors.csv", "text/csv"),
  upapply: () => { const c = cohOf(U.coh), ok = U.v.filter(r => r.ok);
    ok.forEach(r => { const t = r.t;
      if (U.type === "scores") setOv(t.id, r.att === 2 ? r.cp + "R" : r.cp, r.score);
      if (U.type === "att") { if (r.i === c.ci && !c.fin) S.att[t.id] = r.st; else { const a = Object.assign({}, ov(t).att); a[r.i] = r.st; setOv(t.id, "att", a); } }
      });
    S.imports.push({ type: U.type, file: U.file, coh: U.coh, when: nowStr(), rows: U.v.length, ok: ok.length, err: U.v.length - ok.length });
    closeModal(); render(); toast(`${ok.length} row${ok.length === 1 ? "" : "s"} applied to ${U.coh}${U.v.length - ok.length ? ` · ${U.v.length - ok.length} skipped` : ""}`, "up"); },
  auto: d => { S.auto[d.k] = !S.auto[d.k]; render(); toast(`${AUTOS.find(a => a[0] === d.k)[1]} · ${S.auto[d.k] ? "on" : "off"}`, "bolt"); },
  exitrec: d => exitModal(tr(d.id)),
  exitok: d => { const r = document.getElementById("xr").value; if (r === "") return toast("Choose a reason first", "warn"); const eq = document.getElementById("xq").value; if (!eq) return toast("Record whether equipment was returned", "warn"); if (eq === "part" && !document.getElementById("xn").value.trim()) return toast("List what's still out in the note", "warn"); const t = tr(d.id);
    S.exit[t.id] = { i: +document.getElementById("xd").value, reason: +r, note: document.getElementById("xn").value.trim(), eq, by: ME.name, on: fs(TODAY) }; S.drawer = null; closeModal(); render(); toast(`${first(t.name)} exited · portal access deactivated · manager & Admin notified`, "logout"); },
  exitundo: d => { const t = tr(d.id); if (!cf(`Reinstate ${t.name}? Their portal access will be reactivated.`)) return; S.exit[t.id] = false; render(); toast(`${first(t.name)} reinstated · access reactivated`); },
  xf: d => { S.xf = d.v; render(); },
  exitcsv: () => { const rows = myC().filter(c => S.xf === "all" || c.id === S.xf).flatMap(c => c.trainees.filter(exitOf).map(t => { const x = exitOf(t), [r, k] = XR(x); return [t.name, idOf(t), c.id, WDi(x.i), iso(c.plan[x.i]), r, k, x.note, x.by, x.on, "Deactivated"]; })); dl(toCSV([["Trainee", "Employee ID", "Cohort", "Left (week/day)", "Last day", "Reason", "Type", "Note", "Recorded by", "Recorded on", "Account"], ...rows]), `fiber-academy-exits${S.xf === "all" ? "" : "-" + S.xf}.csv`, "text/csv"); toast("Exits exported", "dl"); },
  /* lifecycle */
  viewcoh: d => { S.coh = d.c; nav("#/today"); },
  grad1: d => { const t = tr(d.id); modal(mh("cap", `Graduate ${t.name}?`, `${t.cohort} · meets every requirement`) + `<div class="mb"><p>${first(t.name)} will be marked <b>Graduated</b>, get a certificate${t.mgr ? ", and their manager is notified" : ""}. They leave your daily views; their results become final.</p>${t.tempId ? `<div class="note">${ic("badge", 12)} Identity not verified yet (${t.tempId}). The certificate shows the employee ID once HR issues it.</div>` : ""}</div><div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="gradok" data-ids="${t.id}">${ic("cap")}Graduate</span></div>`); },
  gradall: d => { const ids = cohOf(d.c).trainees.filter(t => life(t) === "active" && ready(t)).map(t => t.id); modal(mh("cap", `Graduate ${ids.length} trainees?`, `${d.c} · everyone who meets every requirement`) + `<div class="mb"><div class="chips">${ids.map(i => `<span class="person">${av(tr(i).name, 22)}<b>${tr(i).name}</b></span>`).join("")}</div><p class="m small">Each gets a certificate and their manager is notified. Trainees who aren't ready stay on the list — graduate them later or extend them.</p></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="gradok" data-ids="${ids.join(",")}">${ic("cap")}Graduate ${ids.length}</span></div>`); },
  gradok: d => { const ids = d.ids.split(","); ids.forEach(i => S.grad[i] = true); closeModal(); render(); toast(`${ids.length} trainee${ids.length > 1 ? "s" : ""} graduated · certificates sent`, "cap"); },
  cert: d => certModal(tr(d.id)),
  closecoh: d => modal(mh("check", `Close ${d.c}?`, "Everyone has graduated or been extended") + `<div class="mb"><p>The cohort moves to <b>Completed</b>. It leaves your daily views but stays in Cohorts and Reports until you archive it.</p></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="closeok" data-c="${d.c}">Close cohort</span></div>`),
  closeok: d => { S.cst[d.c] = "completed"; if (S.coh === d.c) fixCoh(); closeModal(); nav("#/cohort/" + d.c); toast(`${d.c} completed`); },
  archive: d => { const c = cohOf(d.c), m = metrics(c); modal(mh("archive", `Archive ${d.c}?`, `${m.grads} graduated · ${m.ext} extended`) + `<div class="mb"><div class="rows"><div class="row">${tick(true)}<div class="rm"><b>Records are kept</b><span>Scores, attendance and reports stay available here and in Reports.</span></div></div><div class="row">${tick(true)}<div class="rm"><b>Read-only</b><span>No changes, alerts or reminders for this cohort.</span></div></div><div class="row">${tick(true)}<div class="rm"><b>Out of your way</b><span>Removed from the cohort switcher and daily views.</span></div></div>${m.ext ? `<div class="row">${tick(false)}<div class="rm"><b>${m.ext} extended trainee${m.ext > 1 ? "s" : ""}</b><span>They keep their record and continue under their extension plan.</span></div></div>` : ""}</div><p class="m small">You can restore an archived cohort at any time.</p></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="archok" data-c="${d.c}">${ic("archive")}Archive</span></div>`); },
  archok: d => { S.cst[d.c] = "archived"; S.archived[d.c] = fsY(TODAY); if (S.coh === d.c) fixCoh(); closeModal(); render(); toast(`${d.c} archived`, "archive"); },
  restore: d => { S.cst[d.c] = "completed"; render(); toast(`${d.c} restored to Completed`); }
};
/* ---------- events ---------- */
/* ================= v16 · instructor runs cohort set-up · cover keeps access · grouped sidebar · trainee view =================
   - The instructor creates cohorts (and is the primary instructor), picks the template, adds trainees and managers' emails.
   - Covering another cohort never removes access to your own cohorts; cohorts you covered stay visible (view only).
   - Sidebar grouped by job, collapsible; persona switcher (Instructor ↔ Trainee view, read-only preview). */
const SITES = [...new Set(COHORTS.map(c => c.site))].sort();
const LOC_CODE = { Dallas: "DAL", Houston: "HOU", Austin: "AUS", Arlington: "ARL", "El Paso": "ELP", Plano: "PLA", Frisco: "FRS", "Fort Worth": "FTW", "San Antonio": "SAT" };
const MENTORS = [...new Set(COHORTS.map(c => c.mentor))].sort();
const TEMPLATES = [{ id: "rnht9", name: "Reimagined New Hire Training", weeks: 9, days: 45, note: "Published by Admin · 9 weeks · 45 training days · 4 program checkpoints" }];
const tplOf = id => TEMPLATES.find(x => x.id === id) || TEMPLATES[0];
const isoD = s => new Date(s + "T00:00");
const upcoming = () => CREATED.filter(x => x.start > iso(TODAY)).sort((a, b) => a.start.localeCompare(b.start));
const crOf = id => CREATED.find(x => x.id === id);
const usedIds = () => new Set(CREATED.flatMap(x => x.people.map(p => p.pid)).filter(Boolean));
const poolFree = () => { const u = usedIds(); return POOL.filter(p => !u.has(p.pid) && !((S && S.flag) || {})[p.pid]); };
const planOf = (start, hc) => buildPlanH(isoD(start), holMap(hc));
const gradOf = (start, hc) => planOf(start, hc)[44];
const day1Of = (start, hc) => iso(planOf(start, hc)[0]);
const tomorrow = () => { const d = new Date(TODAY); d.setDate(d.getDate() + 1); return iso(d); };
const maxStart = () => { const d = new Date(TODAY); d.setFullYear(d.getFullYear() + 1); return iso(d); };
function holRows(start, hc) { const a = iso(isoD(start)), b = iso(planOf(start, Object.assign({}, hc, { off: [] }))[44]), tdays = holT(hc).days, out = [];
  Object.entries(tdays).forEach(([d, n]) => { if (d >= a && d <= b && isoD(d).getDay() % 6) out.push({ d, n, on: !(hc.off || []).includes(d), add: false }); });
  Object.entries(hc.add || {}).forEach(([d, n]) => out.push({ d, n, on: true, add: true }));
  return out.sort((x, y) => x.d.localeCompare(y.d)); }
const holSum = hc => `${holT(hc).name}${(hc.off || []).length ? ` · ${(hc.off || []).length} switched off` : ""}${Object.keys(hc.add || {}).length ? ` · ${Object.keys(hc.add).length} closure${Object.keys(hc.add).length > 1 ? "s" : ""} added` : ""}`;
function holPanel(scope, start, hc) { const rows = holRows(start, hc);
  return `<div class="fld"><label>Holiday template</label><select id="${scope}ht" data-hs="${scope}">${HOL_T.map(t => `<option value="${t.id}" ${t.id === hc.t ? "selected" : ""}>${t.name}</option>`).join("")}</select><small class="hint">${holT(hc).note}. Changes below apply to this cohort only.</small></div>
<div class="hlist">${rows.map(x => `<div class="hrow ${x.on ? "" : "off"}"><span class="hd">${fdi(x.d)}</span><span class="hn">${esc(x.n)}${x.add ? ' <span class="pill a">Added</span>' : ""}</span>${x.add ? `<span class="ib s" data-act="hdel" data-s="${scope}" data-d="${x.d}" title="Remove closure">${ic("x")}</span>` : `<span class="tgl ${x.on ? "on" : ""}" data-act="htog" data-s="${scope}" data-d="${x.d}" title="${x.on ? "Holiday — no training" : "Switched off — training goes ahead"}"><i></i></span>`}</div>`).join("") || '<div class="empty" style="padding:10px">No holidays in this cohort\'s dates.</div>'}</div>
<div class="hadd"><input type="date" class="inp" id="${scope}hd" min="${tomorrow()}" max="${maxStart()}"><input class="inp" id="${scope}hn" placeholder="Reason, e.g. Site closed"><span class="btn xs gh" data-act="hadd" data-s="${scope}">${ic("plus")}Add closure</span></div>`; }
const hcOf = scope => scope === "w" ? W.hol : crOf(scope.slice(1)).hol || (crOf(scope.slice(1)).hol = HC0());
const hcSave = scope => { if (scope !== "w") saveCreated(); render(); };
const mentorNote = `<div class="lockf">${ic("ride", 14)}<b>Mentors are paired per trainee</b><span>Not set here. Each trainee gets one mentor later: the mentor's manager assigns the trainee, the mentor opts in, and it syncs to the portal.</span></div>`;
const holsOn_unused = start => { const a = iso(isoD(start)), b = iso(gradOf(start)); return Object.entries(HOLIDAYS).filter(([d]) => d >= a && d <= b && isoD(d).getDay() % 6); };
const mondays = n => { const out = []; let d = new Date(TODAY); d.setDate(d.getDate() + 1); while (out.length < n) { if (d.getDay() === 1) out.push(iso(d)); d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); } return out; };
function newId(site, start) { const code = LOC_CODE[LOCATION(site)] || LOCATION(site).slice(0, 3).toUpperCase(), d = isoD(start), base = `FF-${code}-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}`;
  const taken = new Set([...COH.map(c => c.id), ...CREATED.map(c => c.id)]); if (!taken.has(base)) return base; for (const s of "BCDEFGH") if (!taken.has(base + s)) return base + s; return base + "X"; }
const pidOf = p => p.emp || p.tmp || p.email;
const daysTo = s => Math.round((isoD(s) - TODAY) / 864e5);
const emailOk = s => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const stepBar = (n, labels) => `<div class="steps2">${labels.map((l, i) => `<span class="${i + 1 === n ? "on" : i + 1 < n ? "dn" : ""}">${i + 1 < n ? "✓ " : (i + 1) + " · "}${l}</span>`).join("")}</div>`;
const pplRow = (p, right) => `<div class="row">${av(p.name, 30)}<div class="rm"><b>${esc(p.name)}${p.tmp && !p.emp ? ' <span class="pill x tmp">Temporary ID</span>' : ""}</b><span>${esc(p.emp || p.tmp || "No ID yet")} · ${p.src === "new" ? esc(p.personal || p.phone || "no email or mobile") : esc(p.email || "")}${p.src === "new" && !p.emp ? " · new hire" : " · manager from their account"}</span></div>${right || ""}</div>`;
const signTag = p => acctTag(p);

/* ---------- Create a cohort (3 steps) ---------- */
let W = null;
const wInit = () => { const loc = LOCATION(ME.site.replace(" Training Center", "")), site = SITES.find(s => LOCATION(s) === loc) || SITES[0]; W = { step: 1, site, start: mondays(1)[0], tpl: TEMPLATES[0].id, hol: HC0(), sel: [], inv: [], pq: "", all: false }; };
function wPeople() { const fr = poolFree(); return [...W.sel.map(id => Object.assign({ src: "pool" }, fr.find(p => p.pid === id))).filter(p => p.name), ...W.inv]; }
function vNewCohort() {
  if (!W) wInit();
  const d1 = day1Of(W.start, W.hol), id = newId(W.site, d1), g = gradOf(W.start, W.hol), hr = holRows(W.start, W.hol).filter(x => x.on), ppl = wPeople(), tp = tplOf(W.tpl);
  const head = `${crumbs([["#/cohorts", "Cohorts"], [null, "New cohort"]])}<div class="hd"><div><div class="h1">Create a cohort</div><div class="sub">You'll be the primary instructor. You can edit everything here until the cohort starts.</div></div></div>${stepBar(W.step, ["Details", "Trainees", "Review & create"])}`;
  let body = "";
  if (W.step === 1) body = `<div class="g g2 wz"><div class="c"><div class="fld"><label>Location &amp; room</label><select id="wsite">${SITES.map(s => `<option ${s === W.site ? "selected" : ""}>${s}</option>`).join("")}</select></div>
<div class="fld"><label>Start date (Day 1)</label><input type="date" class="inp" id="wstart" value="${W.start}" min="${tomorrow()}" max="${maxStart()}">${d1 !== W.start ? `<small class="hint warnh">${fdi(W.start)} is ${isoD(W.start).getDay() % 6 ? "a holiday" : "a weekend"} — Day 1 will be <b>${fdi(d1)}</b>.</small>` : `<small class="hint">Any future date. Weekends and holidays are skipped automatically.</small>`}</div>
<div class="fld"><label>Program template</label>${TEMPLATES.map(x => `<div class="tplc on"><span class="chk on">${ic("check")}</span><div><b>${x.name}</b><span>${x.note}</span></div></div>`).join("")}<small class="hint">Only templates Admin has published appear here.</small></div>
<div class="fld"><label>Primary instructor</label><div class="lockf">${ic("lock", 14)}<b>You · ${ME.name}</b><span>Set automatically. Need help? Arrange cover once the cohort is running.</span></div></div>
${mentorNote}</div>
<div class="c">${ct("cal", "Holidays &amp; dates")}${holPanel("w", W.start, W.hol)}<div class="rows" style="margin-top:4px">${[["layers", "Cohort ID", `<strong>${id}</strong> — set automatically from location and start month`], ["cal", "Dates", `${fdi(d1)} → graduation <strong>${fd(g)}, ${g.getFullYear()}</strong> · ${tp.days} training days · ${plural(hr.length, "holiday")} skipped`], ["shield", "Checkpoints", EVALS.filter(e => e.group === "prog").map(e => `${e.short} (${WDi(e.i)})`).join(" · ")]].map(([i, b, t]) => `<div class="row"><span class="ico">${ic(i)}</span><div class="rm"><b>${b}</b><span>${t}</span></div></div>`).join("")}</div></div></div>`;
  if (W.step === 2) { const fr = poolFree(), loc = LOCATION(W.site), k = W.pq.toLowerCase(), list = fr.filter(p => (W.all || p.loc === loc) && (!k || `${p.name} ${p.email} ${p.emp || ""} ${p.tmp || ""}`.toLowerCase().includes(k)));
    body = `<div class="g g2 wz"><div class="c">${ct("users", "Signed in as Trainee · not in a cohort", `<span class="m small">${list.length} of ${fr.length}</span>`)}
<p class="sub" style="margin:-4px 0 10px">People with a company account pick their role at first sign-in. Anyone who chose <b>Trainee</b> and isn't in a cohort shows here. Not a trainee? Use the ${ic("warn", 12)} flag.</p>
<div class="ctool" style="margin-bottom:8px"><div class="cinput">${ic("search")}<input id="wpq" placeholder="Name, email or ID" value="${esc(W.pq)}"></div><div class="seg"><span class="${!W.all ? "on" : ""}" data-act="wall" data-v="0">${loc}</span><span class="${W.all ? "on" : ""}" data-act="wall" data-v="1">All locations</span></div></div>
${list.length ? `<div class="row clk" data-act="wselall" style="border-top:none">${chk(list.every(p => W.sel.includes(p.pid)))}<div class="rm"><b>Select all ${list.length}</b></div></div>` : ""}
<div class="rows wpool">${list.map(p => `<div class="row clk" data-act="wsel" data-id="${p.pid}">${chk(W.sel.includes(p.pid))}${av(p.name, 30)}<div class="rm"><b>${esc(p.name)}${p.tmp ? ' <span class="pill x tmp">Temporary ID</span>' : ""}</b><span>${esc(p.emp || p.tmp)} · ${p.loc} · signed in ${p.on}</span></div><span class="ib s" data-act="pflag" data-id="${p.pid}" title="Not a trainee? Flag to Admin for a role check">${ic("warn")}</span></div>`).join("") || '<div class="empty">Nobody matches. New hires who aren\'t in any system yet: add them on the right.</div>'}</div></div>
<div class="c">${ct("check", `Added · ${ppl.length}`)}<div class="rows">${ppl.map((p, j) => pplRow(p, `${signTag(p)}<span class="ib s" data-act="wrm" data-j="${j}" title="Remove">${ic("x")}</span>`)).join("") || '<div class="empty">No trainees yet.</div>'}</div>
<div class="lbl" style="margin-top:14px">New hires · not in any system yet</div>${nhForm("w")}</div></div>`; }
  if (W.step === 3) { const noM = ppl.filter(p => !p.mgr).length, inv = ppl.filter(p => p.src === "new" && p.tmp).length, nc = ppl.filter(p => p.tmp && !hasContact(p)).length;
    body = `<div class="g g2 wz"><div class="c">${ct("layers", id)}<div class="rows">${[["Location", W.site], ["Dates", `${fdi(d1)} → ${fd(g)}, ${g.getFullYear()}`], ["Template", tp.name + " · " + tp.weeks + " weeks"], ["Holidays", holSum(W.hol) + ` · ${plural(hr.length, "day")} off`], ["Primary instructor", "You · " + ME.name], ["Mentors", "Paired per trainee later (mentor's manager assigns, mentor opts in)"], ["Trainees", plural(ppl.length, "trainee") + (inv ? ` · ${inv} new hire${inv > 1 ? "s" : ""} with a temporary ID${nc ? ` (${nc} without email or mobile — print slips)` : ""}` : "")], ["Managers", "Taken from each trainee's account · they get updates by email"]].map(([k, v]) => `<div class="row"><div class="rm"><span>${k}</span><b>${v}</b></div></div>`).join("")}</div></div>
<div class="c">${ct("send", "When you create it")}<div class="rows">${[["Trainees are added", "New hires get their temporary ID and a one-time password by email or text (no contact? print a slip from Trainee sign-in). People with a company account just sign in. Everyone you add is a Trainee — nobody picks a role."], ["It shows under Upcoming", "Edit dates, template, holidays or trainees any time before Day 1."], ["It starts on its own", `On ${fdi(d1)} it moves to your active cohorts and daily views.`], ["You stay the primary instructor", "Admin can also see and change the cohort."]].map(([b, t]) => `<div class="row"><span class="ico">${ic("check")}</span><div class="rm"><b>${b}</b><span>${t}</span></div></div>`).join("")}</div>${!ppl.length ? `<div class="notice r" style="margin-top:10px">${ic("warn")}<span>No trainees yet — you can still create it and add them later.</span></div>` : ""}</div></div>`; }
  const foot = `<div class="wfoot">${W.step > 1 ? btn(ic("chevl") + "Back", "wstep", `data-v="${W.step - 1}"`, "gh") : btn("Cancel", "wcancel", "", "gh")}<span style="margin-left:auto"></span>${W.step < 3 ? btn("Next" + ic("chev"), "wstep", `data-v="${W.step + 1}"`) : btn(ic("check") + "Create cohort", "wcreate")}</div>`;
  return head + body + foot;
}
const invForm = p => `<div class="g invf" style="grid-template-columns:1fr 1fr;gap:8px"><div class="fld"><label>Full name</label><input class="inp" id="${p}in" placeholder="e.g. Jamie Cole"></div><div class="fld"><label>Work email</label><input class="inp" id="${p}ie" placeholder="name@att.com"></div><div class="fld"><label>ID (optional)</label><input class="inp" id="${p}id" placeholder="E123456 or TMP-…"></div></div><small class="hint">Their manager comes from their account — no need to enter it.</small><div style="display:flex;justify-content:flex-end;margin-top:6px">${btn(ic("send") + "Add &amp; invite", p === "w" ? "winv" : "uinv", p === "w" ? "" : `data-c="${p.slice(1)}"`, "xs")}</div>`;
function readInv(p, taken) {
  const v = k => (document.getElementById(p + k) || {}).value || "", name = v("in").trim(), email = v("ie").trim().toLowerCase(), idv = v("id").trim().toUpperCase(), mgr = v("im").trim().toLowerCase();
  if (!name) return toast("Add the person's full name", "warn"); if (!emailOk(email)) return toast("Add a valid work email", "warn"); if (mgr && !emailOk(mgr)) return toast("Manager's email doesn't look right", "warn");
  if (taken.some(x => x.email === email) || POOL.some(x => x.email === email)) return toast("That email is already added or already signed in — pick them from the list", "warn");
  return { name, email, emp: /^E\d+$/.test(idv) ? idv : null, tmp: idv && !/^E\d+$/.test(idv) ? idv : null, mgr: mgr || null, src: "invite", pid: null };
}

/* ---------- Upcoming cohort (set-up) page ---------- */
function vSetup(id) {
  const x = crOf(id); if (!x) return `<div class="c"><div class="empty">Cohort not found. ${lnk("#/cohorts", "Back to cohorts")}</div></div>`;
  if (x.start <= iso(TODAY)) { const c = cohOf(id); if (c) return vCohort(id); }
  x.hol = x.hol || HC0(); const g = gradOf(x.start, x.hol), noM = x.people.filter(p => !p.mgr).length, inv = x.people.filter(p => p.tmp && ["sent", "slip", "nocontact"].includes(acctOf(p.tmp).status)).length, nc = x.people.filter(p => p.tmp && acctOf(p.tmp).status === "nocontact").length, d = daysTo(x.start);
  const ck = [[true, "Template", tplOf(x.tpl).name], [true, "Start date", `${fdi(x.start)} · graduation ${fd(g)}, ${g.getFullYear()}`], [x.people.length > 0, "Trainees", x.people.length ? plural(x.people.length, "trainee") : "None yet — add at least one"], [!nc, "Everyone can sign in", nc ? `${nc} new hire${nc > 1 ? "s" : ""} without email or mobile — print sign-in slips` : inv ? `${inv} new hire${inv > 1 ? "s" : ""} not signed in yet · fine before Day 1` : "Everyone has signed in"], [true, "Holiday calendar", holSum(x.hol) + ` · ${plural(holRows(x.start, x.hol).filter(h => h.on).length, "day")} off`]];
  const ready = x.people.length > 0;
  return `${crumbs([["#/cohorts", "Cohorts"], [null, x.id]])}<div class="c phead"><span class="ico" style="width:52px;height:52px;border-radius:14px">${ic("cal", 24)}</span><div style="flex:1"><div class="h1" style="font-size:22px">${x.id}</div><div class="sub" style="margin-top:2px">${x.site} · ${tplOf(x.tpl).name} · primary instructor <b>you</b> · mentors paired per trainee</div><div class="chips" style="margin-top:8px">${pill("t", `Upcoming · starts in ${plural(d, "day")}`)}${pill(!ready ? "a" : nc ? "a" : "g", !ready ? "Needs trainees" : nc ? `${nc} sign-in slip${nc > 1 ? "s" : ""} to print` : "Ready to start")}</div></div>
<div style="display:flex;gap:8px;flex-wrap:wrap">${btn(ic("gear") + "Edit details", "uedit", `data-c="${x.id}"`, "gh")}${btn(ic("users") + "Add trainees", "uadd", `data-c="${x.id}"`)}</div></div>
<div class="g g2"><div class="c">${ct("clip", "Set-up checklist", `<span class="m small">${ck.filter(r => r[0]).length} of ${ck.length} done</span>`)}<div class="rows">${ck.map(([ok, b, t], j) => `<div class="row"><span class="ico ${ok ? "" : j === 5 ? "" : "w"}">${ic(ok ? "okc" : j === 5 ? "clock" : "warn")}</span><div class="rm"><b>${b}</b><span>${t}</span></div></div>`).join("")}</div></div>
<div class="c">${ct("cal", "Program dates")}<div class="rows">${WEEKS.map(w => { const p = planOf(x.start, x.hol); return `<div class="row"><div class="rm"><b>Week ${w.n} · ${w.title}</b><span>${fs(p[(w.n - 1) * 5])} – ${fs(p[(w.n - 1) * 5 + 4])}</span></div></div>`; }).join("")}</div></div></div>
<div class="g g2"><div class="c">${ct("cal", "Holidays", `<span class="m small">Dates update straight away</span>`)}${holPanel("u" + x.id, x.start, x.hol)}</div><div class="c">${ct("ride", "Mentors")}${mentorNote}</div></div>
<div class="c">${ct("users", `Trainees · ${x.people.length}`, btn(ic("lock") + "Trainee sign-in", "go", 'data-to="#/access"', "xs gh") + btn(ic("users") + "Add trainees", "uadd", `data-c="${x.id}"`, "xs gh"))}<div class="rows">${x.people.map((p, j) => pplRow(p, `${signTag(p)}<span class="ib s" data-act="urm" data-c="${x.id}" data-j="${j}" title="Remove from cohort">${ic("x")}</span>`)).join("") || '<div class="empty">No trainees yet.</div>'}</div></div>
<div class="c dz"><div class="rm"><b>Cancel this cohort</b><span>Only before Day 1. Trainees go back to the not-in-a-cohort list.</span></div>${btn("Cancel cohort", "ucancel", `data-c="${x.id}"`, "xs gh dng")}</div>`;
}
function editModal(id) { const x = crOf(id);
  modal(mh("gear", `Edit ${x.id}`, "Changes apply straight away. Trainees see the new dates when they sign in.") + `<div class="mb">
<div class="fld"><label>Start date (Day 1)</label><input type="date" class="inp" id="ust" value="${x.start}" min="${tomorrow()}" max="${maxStart()}"><small class="hint">Weekends and this cohort's holidays are skipped automatically.</small></div>
<div class="fld"><label>Program template</label><select id="utp">${TEMPLATES.map(t => `<option value="${t.id}" ${t.id === x.tpl ? "selected" : ""}>${t.name} · ${t.weeks} weeks</option>`).join("")}</select><small class="hint">Only published templates. After Day 1 the template is locked for this cohort.</small></div>
<div class="covsum">${ic("lock")}<span>Location and cohort ID can't change. To use another location, cancel and create a new cohort.</span></div></div>
<div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="ueditok" data-c="${x.id}">${ic("check")}Save</span></div>`); }
function addModal(id) { const x = crOf(id), loc = LOCATION(x.site), fr = poolFree().sort((a, b) => (b.loc === loc) - (a.loc === loc));
  modal(mh("users", `Add trainees to ${x.id}`, "Pick people who already signed in as Trainee, or add new hires") + `<div class="mb">
<div class="lbl">Signed in as Trainee · not in a cohort · ${fr.length}</div><div class="rows wpool">${fr.map(p => `<div class="row clk" data-act="mtog" data-id="${p.pid}">${chk(false)}${av(p.name, 28)}<div class="rm"><b>${esc(p.name)}</b><span>${esc(p.emp || p.tmp)} · ${p.loc}${p.loc === loc ? " · this location" : ""}</span></div></div>`).join("") || '<div class="empty">Nobody waiting.</div>'}</div>
<div class="lbl" style="margin-top:8px">New hires · not in any system yet</div>${nhForm("u" + x.id)}</div>
<div class="mf"><span class="btn gh" data-act="close">Close</span><span class="btn" data-act="uaddok" data-c="${x.id}">${ic("check")}Add selected</span></div>`, true); }

/* ---------- Cover & access page ---------- */
const pastCovers = () => { const m = Object.assign({}, S.pastCover || {}); Object.entries(S.cover).forEach(([k, v]) => { if (v.to < iso(TODAY)) m[k] = Object.assign({ ended: v.to }, v); }); return Object.entries(m).filter(([k]) => cohOf(k) && !covering(cohOf(k))).map(([k, v]) => [cohOf(k), v]); };
const viewOnly = c => !mine(c) && pastCovers().some(([x]) => x === c);
function vCover() {
  const act = COH.filter(isActive), own = act.filter(c => c.mine !== false), cov = act.filter(covering), cm = own.filter(coveredBy), other = act.filter(c => c.mine === false && !covering(c)), past = pastCovers();
  const row = (c, right, sub, go) => `<div class="row ${go ? "clk" : ""}" ${go ? `data-act="go" data-to="#/cohort/${c.id}"` : ""}><span class="ico">${ic("layers")}</span><div class="rm"><b>${c.id} <span class="m small" style="font-weight:600">· ${LOC(c)}</span></b><span>${sub}</span></div>${right || ""}</div>`;
  return `<div class="hd"><div><div class="h1">Cover &amp; access</div><div class="sub">Covering another cohort never removes your own. Cohorts you covered stay visible to you (view only).</div></div><div class="r">${btn(ic("cal") + "Arrange cover for my cohort", "arrange", "", "gh")}</div></div>
<div class="g g2"><div class="c">${ct("layers", `Your cohorts · full access`, `<span class="m small">${own.length} active</span>`)}<div class="rows">${own.map(c => row(c, coveredBy(c) ? `${pill("a", "Covered by " + first(coveredBy(c).by))}${btn("Cancel", "arrcancel", `data-c="${c.id}"`, "xs gh")}` : pill("t", "Lead · you"), `${WD(c.cw, c.cd)} · ${inC(c).length} trainees${coveredBy(c) ? ` · ${coveredBy(c).by} helps ${range(coveredBy(c))} · you keep full access` : ""}`, true)).join("") || '<div class="empty">You aren\'t leading an active cohort.</div>'}</div></div>
<div class="c">${ct("users", "You're covering", `<span class="m small">${cov.length}</span>`)}<div class="rows">${cov.map(c => row(c, btn("End cover", "coverend", `data-c="${c.id}"`, "xs gh"), `For ${c.lead} · ${range(covering(c))} · full access while covering`, true)).join("") || '<div class="empty">Not covering anyone right now.</div>'}</div>
<div class="lbl" style="margin-top:14px">Covered earlier · view only</div><div class="rows">${past.map(([c, v]) => row(c, pill("x", "View only"), `For ${c.lead} · ${range(v)} · records you entered stay`, true)).join("") || '<div class="empty">None yet.</div>'}</div></div></div>
<div class="c">${ct("map", "Cohorts you can cover", `<span class="m small">${other.length}</span>`)}<div class="rows">${other.map(c => row(c, btn(ic("users") + "Cover", "coverform", `data-c="${c.id}"`, "xs"), `${WD(c.cw, c.cd)} · lead ${c.lead} · ${inC(c).length} trainees`)).join("") || '<div class="empty">No other cohorts running.</div>'}</div></div>`;
}
function voCohort(c, tab) {
  let h = vCohort(c.id, tab);
  h = h.replace(/<span class="btn[^"]*" data-act="(viewcoh|closecoh|archive|restore|go)"[^>]*>[\s\S]*?<\/span>/g, "").replace(/data-act="(cohgo|go)" (data-c="[^"]*" )?data-to="#\/(trainee|checkpoints|rides|visits|graduation)[^"]*"/g, "");
  const v = pastCovers().find(([x]) => x === c)[1];
  return `<div class="notice t" style="margin-bottom:12px">${ic("lock")}<span><b>View only.</b> You covered ${c.id} for ${c.lead} (${range(v)}). You can see the cohort and its roster; changes are made by the lead instructor.</span></div>` + h;
}

/* ---------- Trainee view (persona switcher) — see how a trainee completes lessons, never counted ----------
   v22 · Purpose: the instructor sees how trainees complete courses and how the program flows for them. That's all.
   It is a sample run of the published program: not a real cohort (no cohort picker), not any trainee's data.
   The instructor goes through it as themselves, starting on the first day with self-paced lessons, and can step to the next day to see
   carry-over and week gating. Progress lives in memory only (cleared on reload / Start over) and is never counted. */
const PV_START = () => { for (let i = 0; i < 45; i++) if (LM(i).some(([, ls]) => ls.some(l => l[1] === "s"))) return i; return 0; }; /* first day with self-paced lessons */
let PVDONE = new Set(), PVD = PV_START(); /* lessons completed + current program day in the sample run — memory only, never saved */
const PV_ID = "PREVIEW";
function pvCoh() { const ci = Math.min(PVD, 45), fin = ci >= 45, plan = []; let d = new Date(TODAY), k = 0;
  while (d.getDay() === 0 || d.getDay() === 6) d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  const step = (x, n) => { let y = new Date(x); while (n) { y = new Date(y.getFullYear(), y.getMonth(), y.getDate() + Math.sign(n)); if (y.getDay() % 6) n -= Math.sign(n); } return y; };
  for (let i = 0; i < 45; i++) plan.push(step(d, i - Math.min(ci, 44)));
  return { id: PV_ID, preview: true, plan, ci, fin, off: false, offName: "", cw: fin ? 9 : Math.floor(ci / 5) + 1, cd: fin ? 5 : ci % 5 + 1, site: "Sample run of the program", mentor: "—", status: "active", trainees: [], gradDate: fs(plan[44]), gradDateY: fsY(plan[44]) }; }
const pvT = () => ({ id: "PV-" + ME.name, preview: true, name: ME.name, cohort: PV_ID, emp: null, tempId: null, mgr: null, risk: 0, ev: {}, sc: {}, crit: {}, rel: {}, exit: null, extended: false, sign: false,
  days: Array.from({ length: Math.min(PVD, 45) }, () => ({ st: "d", att: "P", cx: null, open: 0 })), today: { items: dItems(Math.min(PVD, 44)), done: 0, act: false, at: "" }, last: "—" });
const pvKey = (t, i, title) => t.cohort + "|" + i + "|" + title;
function pvDay(t, i) { const c = cohOf(t.cohort);
  return LM(i).map(([name, ls]) => ({ name, ls: ls.map(([title, kind]) => ({ title, kind, st: i > c.ci ? "up" : kind === "l" ? "pvlab" : PVDONE.has(pvKey(t, i, title)) ? "ok" : i < c.ci ? "open" : "ns" })) })); }
const pvnTxt = () => PVDONE.size ? `Not counted · ${plural(PVDONE.size, "lesson")} done` : "Not counted";
/* a lesson row the instructor can open (self-paced lessons only; upcoming lessons stay closed, as for a trainee) */
const pvLrow = (l, i, mod) => l.kind === "s" && l.st !== "up" ? lrow(l).replace('<div class="lrow">', `<div class="lrow pvl" data-act="pvlesson" data-i="${i}" data-t="${esc(l.title)}" data-m="${esc(mod || "")}" data-st="${l.st}" title="Open this lesson — your progress here is not counted">`) : lrow(l);
function pvShell(tab) {
  const t = pvT(), T = tab || "home";
  const N = [["home", "Home", "home"], ["learn", "My learning", "layers"], ["sched", "Schedule", "cal"], ["results", "Results", "shield"], ["visits", "Field visits", "ride"]];
  const sw = personaSw("trainee");
  const side = `<aside class="sb pvsb"><div class="brand" data-act="go" data-to="#/pv/home">${GLOBE}<div><b>Fiber Academy</b><small>TRAINEE VIEW · PREVIEW</small></div></div>${sw}<div class="nav">${N.map(([k, l, i]) => `<div class="nl ${T === k ? "on" : ""}" data-act="go" data-to="#/pv/${k}">${ic(i)}<span>${l}</span></div>`).join("")}</div>${t ? `<div class="me"><span class="av" style="background:${avc(t.name)};width:36px;height:36px">${ini(t.name)}</span><div><b>${t.name} (you)</b><small>Trainee preview · sample run</small></div></div>` : ""}</aside>`;
  const pc = pvCoh();
  const banner = `<div class="pvbar">${ic("lock")}<span><b>Trainee view · preview.</b> See how a trainee goes through the program and completes lessons. This is a sample run of the program — not a real cohort or trainee — and nothing here is saved or counted.</span><span class="pvn" id="pvn">${pvnTxt()}</span><span class="pvday">${pc.fin ? "Program complete" : WD(pc.cw, pc.cd)}</span>${pc.fin ? "" : btn("Next day" + ic("chev"), "pvnext", 'title="Move the sample run to the next training day — see how unfinished lessons carry over and how week gating works"', "xs gh")}${PVD !== PV_START() || PVDONE.size ? btn(ic("refresh") + "Start over", "pvreset", "", "xs gh") : ""}${btn(ic("chevl") + "Back to instructor", "persona", 'data-v="instructor"', "xs gh")}</div>`;
  const body = ({ home: pvHome, learn: pvLearn, sched: pvSched, results: pvResults, visits: pvVisits }[T] || pvHome)(t);
  return `<div class="app pv">${side}<div class="main">${banner}<div class="sc" id="sc"><div class="wrap" id="wrap">${body}</div></div></div></div>`;
}
const pvLess = t => { const r = lessonTotals(t), c = cohOf(t.cohort), td = c.fin ? [] : lessonsOf(t, c.ci).filter(l => l.kind === "s"); return { done: r.ok + r.late + td.filter(l => l.st === "ok").length, all: r.all + td.length, open: r.open }; };
const pvGate = (t, g) => !g ? "" : g.held ? `<div class="notice r">${ic("lock")}<span><b>Week ${g.w + 1} is locked.</b> Finish ${plural(g.left, "lesson")} left in Week ${g.w} to unlock it. You can keep working on them today.</span></div>` : `<div class="notice t">${ic("lock")}<span>Unfinished lessons carry over to the next day. <b>Week ${Math.min(9, g.w + 1)}</b> opens once all of Week ${g.w} is complete — <b>${plural(g.left, "lesson")} left</b>.</span></div>`;
function pvHome(t) {
  const c = cohOf(t.cohort), L = pvLess(t), s = t.preview ? null : stat(t), rs = rideSum(t), nx = EVALS.find(e => e.i >= c.ci), mods = c.fin ? [] : dayDetail(t, c.ci);
  const openL = []; for (let i = 0; i < c.ci; i++) lessonsOf(t, i).filter(l => l.st === "open").forEach(l => openL.push(l));
  return `<div class="hd"><div><div class="h1">Hi ${first(t.name)}</div><div class="sub">${c.fin ? "Program complete" : `${WD(c.cw, c.cd)} · ${dTitle(c.ci)} · ${fd(c.preview ? c.plan[c.ci] : TODAY)}`}</div></div></div>${c.off ? `<div class="notice hol">${ic("cal")}<span><b>${c.offName} · no training today.</b> Back on ${fd(c.plan[c.ci])}.</span></div>` : ""}
<div class="kgrid k4">${kcard("layers", "Lessons completed", pct(L.done, L.all) + "%", `${L.done} of ${L.all} lessons so far`)}${s ? kcard("badge", "Attendance", pctS(s.attPct), `${s.abs} absent · ${s.lateIn} late`) : kcard("badge", "Attendance", "—", "Marked by the instructor · not in preview")}${s ? kcard("ride", "Field visits attended", rs.rode.length, `${rs.sub.length} observation form${rs.sub.length === 1 ? "" : "s"} received`) : kcard("ride", "Field visits", RIDE_DAYS.filter(i => i >= c.ci).length, "still ahead in the program")}${kcard("shield", "Next checkpoint", nx ? nx.short : "All done", nx ? fd(c.plan[nx.i]) : "")}</div>
${pvGate(t, weekGate(t))}
<div class="g g2"><div class="c">${ct("play", "Today")}${mods.length ? mods.map(m => `<div class="mdl"><div class="mdh"><b>${esc(m.name)}</b></div>${m.ls.map(l => pvLrow(l, c.ci, m.name)).join("")}</div>`).join("") : `<div class="empty">${c.fin ? "You've finished the program." : isRide(c.ci) ? "Field visit with your mentor today." : "Instructor-led day — no self-paced lessons."}</div>`}</div>
<div class="c">${ct("clock", "Carried over", `<span class="m small">${openL.length}</span>`)}${openL.length ? openL.slice(0, 8).map(l => `<div class="lrow pvl" data-act="pvlesson" data-i="${l.i}" data-t="${esc(l.title)}" data-m="${esc(l.mod)}" data-st="open"><i class="ldot r"></i><span class="lt">${esc(l.title)}<small>${esc(l.mod)} · ${WDi(l.i)}</small></span></div>`).join("") : '<div class="empty">Nothing left over. Nice work.</div>'}</div></div>`;
}
function pvLearn(t) {
  const c = cohOf(t.cohort), g = weekGate(t), maxW = c.fin ? 9 : (g && g.held ? g.w : c.cw), W0 = Math.min(S.pvw || maxW, maxW);
  const tabs = WEEKS.map(w => w.n <= maxW ? `<span class="${w.n === W0 ? "on" : ""}" data-act="pvw" data-v="${w.n}">Week ${w.n}</span>` : `<span class="off">${ic("lock", 11)} Week ${w.n}</span>`).join("");
  const days = [0, 1, 2, 3, 4].map(j => { const i = (W0 - 1) * 5 + j, mods = dayDetail(t, i); return `<div class="dayx open"><div class="dxh"><div class="dxt"><b>Day ${j + 1} · ${dTitle(i)}</b><span>${fd(c.plan[i])}</span></div></div><div class="dxb">${mods.length ? mods.map(m => `<div class="mdl"><div class="mdh"><b>${esc(m.name)}</b></div>${m.ls.map(l => pvLrow(l, i, m.name)).join("")}</div>`).join("") : `<div class="m small" style="padding:6px 2px">${isRide(i) ? "Field visit with your mentor" : dayType(W0, j + 1).label}</div>`}</div></div>`; }).join("");
  return `<div class="hd"><div><div class="h1">My learning</div><div class="sub">Week ${W0} · ${WEEKS[W0 - 1].title}</div></div></div>${pvGate(t, g)}<div class="c"><div class="wtabs">${tabs}</div>${days}${LLEG}</div>`;
}
function pvSched(t) { const c = cohOf(t.cohort);
  return `<div class="hd"><div><div class="h1">Schedule</div><div class="sub">${c.preview ? "Program plan · sample dates" : `${t.cohort} · ${c.site} · graduation ${c.gradDateY}`}</div></div></div><div class="c"><div class="rows">${WEEKS.map(w => { const a = (w.n - 1) * 5, cur = !c.fin && w.n === c.cw; return `<div class="row ${cur ? "pvcur" : ""}"><span class="ico">${ic(w.n < c.cw || c.fin ? "okc" : cur ? "play" : "cal")}</span><div class="rm"><b>Week ${w.n} · ${w.title}</b><span>${fs(c.plan[a])} – ${fs(c.plan[a + 4])} · ${WEEK_INFO[w.n][1]}</span></div>${cur ? pill("t", "This week") : ""}</div>`; }).join("")}</div></div>`; }
function pvResults(t) { const c = cohOf(t.cohort);
  if (t.preview) return `<div class="hd"><div><div class="h1">Results</div><div class="sub">A trainee sees each result here once their instructor releases it.</div></div></div><div class="c"><div class="rows">${EVALS.filter(e => e.group === "prog").map(e => `<div class="row"><span class="ico">${ic("shield")}</span><div class="rm"><b>${e.title}</b><span>${WDi(e.i)} · ${e.course}</span></div>${c.ci <= e.i ? pill("x", "Upcoming · " + fs(c.plan[e.i])) : pill("x", "Not attempted · preview")}</div>`).join("")}</div><p class="m small" style="margin-top:8px">Checkpoints are rated by the instructor, so they aren't taken in preview.</p></div>`;
  return `<div class="hd"><div><div class="h1">Results</div><div class="sub">You see a result once your instructor releases it.</div></div></div><div class="c"><div class="rows">${EVALS.filter(e => e.group === "prog").map(e => { const d = evData(t, e.k); const r = !d ? pill("x", "Upcoming · " + fs(c.plan[e.i])) : d.noAtt ? pill("a", "Not taken yet") : d.state !== "released" ? pill("x", "Waiting for release") : d.pass ? pill("g", "Passed" + (e.kind === "exam" && d.best != null ? " · " + d.best + "%" : "")) : pill("r", "Not yet passed" + (e.kind === "exam" && d.best != null ? " · " + d.best + "%" : "")); return `<div class="row"><span class="ico">${ic("shield")}</span><div class="rm"><b>${e.title}</b><span>${WDi(e.i)} · ${e.course}</span></div>${r}</div>`; }).join("")}</div></div>`; }
function pvVisits(t) { const rs = rideSum(t);
  if (t.preview) { const c = cohOf(t.cohort); return `<div class="hd"><div><div class="h1">Field visits</div><div class="sub">A trainee sees each field visit day here, with their attendance and the observation form their mentor fills in.</div></div></div>
<div class="c"><div class="rows">${RIDE_DAYS.map(i => `<div class="row"><span class="ico">${ic("ride")}</span><div class="rm"><b>${fd(c.plan[i])} · ${WDi(i)}</b><span>${dTitle(i)}</span></div>${pill("x", i < c.ci ? "Past · not tracked in preview" : "Ahead")}</div>`).join("")}</div><p class="m small" style="margin-top:8px">Field visits are run by the mentor, so nothing is logged or evaluated in preview.</p></div>`; }
  return `<div class="hd"><div><div class="h1">Field visits</div><div class="sub">Days you attended and the observation forms your mentor filled — tracked separately.</div></div></div>
<div class="kgrid k4">${kcard("ride", "Days attended", rs.rode.length, "field visits you went on")}${kcard("clip", "Observation forms", rs.sub.length, "filled by your mentor")}${kcard("clock", "Forms pending", rs.pend.length, "with your mentor")}${kcard("x", "Missed / cancelled", rs.absent + rs.cancel, `${rs.absent} absent · ${rs.cancel} cancelled`)}</div>
<div class="c"><div class="rows">${rs.all.slice().reverse().map(x => `<div class="row"><span class="ico">${ic("ride")}</span><div class="rm"><b>${fd(x.date)} · ${WDi(x.i)}</b><span>${x.kind === "ride" ? (x.sub ? "Observation form received" : "Form with your mentor") : x.kind === "absent" ? "You were absent" : "Cancelled by the mentor"}</span></div>${pill(x.kind === "ride" ? "g" : x.kind === "absent" ? "r" : "x", x.kind === "ride" ? "Attended" : x.kind === "absent" ? "Absent" : "Cancelled")}</div>`).join("") || '<div class="empty">No field visits yet.</div>'}</div></div>`; }
const personaSw = cur => `<div class="psw" role="group" aria-label="Switch persona"><span class="${cur === "instructor" ? "on" : ""}" data-act="persona" data-v="instructor">${ic("badge", 14)}<em>Instructor</em></span><span class="${cur === "trainee" ? "on" : ""}" data-act="persona" data-v="trainee">${ic("cap", 14)}<em>Trainee view</em></span></div>`;

/* ---------- actions ---------- */
const swap = (arr, j) => arr.splice(+j, 1);
Object.assign(A, {
  persona: d => { closeModal(); openDD = null; q = ""; S.drawer = null; if (d.v === "trainee") { if (parse().r !== "pv") S.lastInst = location.hash; nav("#/pv/home"); } else nav(S.lastInst && !/^#\/pv/.test(S.lastInst) ? S.lastInst : "#/today"); },
  pvw: d => { S.pvw = +d.v; render(); },
  pvreset: () => { PVDONE = new Set(); PVD = PV_START(); S.pvw = 0; render(); toast("Sample run restarted"); },
  pvnext: () => { if (PVD >= 45) return; PVD++; S.pvw = 0; render(); const c = pvCoh(); toast(c.fin ? "Sample run complete" : `Moved to ${WD(c.cw, c.cd)} · unfinished lessons carry over`, "cal"); },
  pvack: () => { const l = document.querySelector("#ovl .pvack"), b = document.getElementById("pvdoneb"); if (!l) return; const on = !l.classList.contains("on"); l.classList.toggle("on", on); const k = l.querySelector(".chk"); k.classList.toggle("on", on); k.innerHTML = on ? ic("check") : ""; if (b) b.classList.toggle("dis", !on); },
  pvdone: d => { const t = pvT(); if (!t) return; PVDONE.add(pvKey(t, +d.i, d.t)); closeModal(); render(); toast("Lesson complete · preview only, not counted", "check"); },
  pvlesson: d => { const t = pvT(); if (!t) return; const c = cohOf(t.cohort), i = +d.i, st = LS[d.st] ? d.st : "ns", done = st === "ok" || st === "late";
    modal(mh("layers", esc(d.t), `${esc(d.m)} · ${WDi(i)}`) + `<div class="mb">
<div class="notice t">${ic("lock")}<span><b>Preview — not counted.</b> This is how a trainee completes a lesson. Your progress stays in this preview and isn't saved or counted anywhere.</span></div>
<div class="pvles"><div class="pvlv">${ic("play", 30)}<b>Lesson content</b><span>Same player and content a trainee gets</span></div></div>
<div class="mini" style="grid-template-columns:repeat(2,1fr)">${sbox("Your status", LS[st][1], "in your preview")}${sbox("In the program", WDi(i), dTitle(i))}</div>
${done ? "" : `<label class="opt2 pvack" data-act="pvack">${chk(false)}<span>I've finished this lesson and understood it</span></label>`}</div>
<div class="mf"><span class="m small" style="margin-right:auto">${ic("lock", 12)} Works as for a trainee · never counted</span><span class="btn gh" data-act="close">Close</span>${done ? "" : `<span class="btn dis" id="pvdoneb" data-act="pvdone" data-i="${i}" data-t="${esc(d.t)}">${ic("check")}Mark as complete</span>`}</div>`, true); },
  navg: d => { S.navc = S.navc || {}; S.navc[d.g] = !S.navc[d.g]; render(); },
  newcoh: () => { wInit(); nav("#/newcohort"); },
  wstep: d => { const n = +d.v; if (n === 3 && W.step === 2 && !wPeople().length && !cf("No trainees added yet. Continue to review?")) return; W.step = n; render(); },
  wcancel: () => { W = null; nav("#/cohorts"); },
  wall: d => { W.all = d.v === "1"; render(); },
  wsel: d => { const i = W.sel.indexOf(d.id); if (i >= 0) W.sel.splice(i, 1); else W.sel.push(d.id); render(); },
  wselall: () => { const loc = LOCATION(W.site), k = W.pq.toLowerCase(), l = poolFree().filter(p => (W.all || p.loc === loc) && (!k || `${p.name} ${p.email} ${p.emp || ""} ${p.tmp || ""}`.toLowerCase().includes(k))).map(p => p.pid), on = !l.every(id => W.sel.includes(id)); W.sel = on ? [...new Set([...W.sel, ...l])] : W.sel.filter(id => !l.includes(id)); render(); },
  wrm: d => { const j = +d.j, ns = W.sel.length; if (j < ns) W.sel.splice(j, 1); else W.inv.splice(j - ns, 1); render(); },
  winv: () => { const ps = readNH("w", wPeople(), W.site); if (!ps) return; W.inv.push(...ps); render(); toast(`${ps.length > 1 ? plural(ps.length, "new hire") : first(ps[0].name)} added · ${ps.some(p => p.tmp) ? "temporary ID ready · " : ""}sign-in details go out when you create the cohort`, "send"); },
  wcreate: () => { const d1 = day1Of(W.start, W.hol), id = newId(W.site, d1), ppl = wPeople().map(p => ({ name: p.name, email: p.email || null, personal: p.personal || null, phone: p.phone || null, emp: p.emp || null, tmp: p.tmp || null, mgr: p.mgr || null, src: p.src, pid: p.pid || null }));
    CREATED.push({ id, site: W.site, start: d1, tpl: W.tpl, hol: JSON.parse(JSON.stringify(W.hol)), lead: ME.name, people: ppl, createdOn: iso(TODAY) }); ppl.forEach(p => p.tmp && provision(p)); saveCreated(); W = null; nav("#/setup/" + id);
    toast(`${id} created · you're the primary instructor${ppl.length ? ` · ${plural(ppl.length, "trainee")} added` : ""}${ppl.some(p => p.tmp) ? " · sign-in details sent to new hires" : ""}`, "check"); },
  htog: d => { const hc = hcOf(d.s); hc.off = hc.off || []; const i = hc.off.indexOf(d.d); if (i >= 0) hc.off.splice(i, 1); else hc.off.push(d.d); hcSave(d.s); },
  hdel: d => { const hc = hcOf(d.s); delete hc.add[d.d]; hcSave(d.s); },
  hadd: d => { const hc = hcOf(d.s), dt = document.getElementById(d.s + "hd").value, nm = document.getElementById(d.s + "hn").value.trim(); if (!dt) return toast("Pick the closure date", "warn"); if (!(isoD(dt).getDay() % 6)) return toast("That's a weekend — no training anyway", "warn"); if (holMap(hc)[dt]) return toast("That date is already a holiday", "warn"); hc.add = hc.add || {}; hc.add[dt] = nm || "Closure"; hcSave(d.s); toast(`${fdi(dt)} added — dates moved`); },
  uedit: d => editModal(d.c),
  ueditok: d => { const x = crOf(d.c); const v = document.getElementById("ust").value; if (!v || v < tomorrow()) return toast("Pick a start date after today", "warn"); x.start = day1Of(v, x.hol || HC0()); x.tpl = document.getElementById("utp").value; saveCreated(); closeModal(); render(); toast(`${x.id} updated`); },
  uadd: d => addModal(d.c),
  mtog: (d, el) => { const r = document.querySelector(`[data-act="mtog"][data-id="${d.id}"]`); r.classList.toggle("sel"); const on = r.classList.contains("sel"), c = r.querySelector(".chk"); c.classList.toggle("on", on); c.innerHTML = on ? ic("check") : ""; },
  uaddok: d => { const x = crOf(d.c), ids = [...document.querySelectorAll('[data-act="mtog"].sel')].map(e => e.dataset.id); if (!ids.length) return toast("Select at least one person, or use Add & invite", "warn"); const fr = poolFree(); ids.forEach(id => { const p = fr.find(y => y.pid === id); if (p) x.people.push({ name: p.name, email: p.email, emp: p.emp || null, tmp: p.tmp || null, mgr: p.mgr || null, src: "pool", pid: p.pid }); }); saveCreated(); closeModal(); render(); toast(`${plural(ids.length, "trainee")} added to ${x.id}`); },
  uinv: d => { const x = crOf(d.c), ps = readNH("u" + x.id, x.people, x.site); if (!ps) return; ps.forEach(p => { x.people.push(p); if (p.tmp) provision(p); }); saveCreated(); closeModal(); render(); const nc = ps.filter(p => p.tmp && !hasContact(p)).length; toast(`${plural(ps.length, "new hire")} added · sign-in details sent${nc ? ` · ${nc} need a printed slip (Trainee sign-in)` : ""}`, "send"); },
  urm: d => { const x = crOf(d.c), p = x.people[+d.j]; if (!cf(`Remove ${p.name} from ${x.id}?${p.src === "pool" ? " They go back to the not-in-a-cohort list." : ""}`)) return; swap(x.people, d.j); saveCreated(); render(); toast(`${first(p.name)} removed`); },
  umgr: d => { const x = crOf(d.c), p = x.people[+d.j], m = pr(`Manager's email for ${p.name}`, ""); if (m == null) return; if (!emailOk(m.trim())) return toast("That email doesn't look right", "warn"); p.mgr = m.trim().toLowerCase(); saveCreated(); render(); toast("Manager's email added"); },
  ucancel: d => { const x = crOf(d.c); if (!cf(`Cancel ${x.id}? ${plural(x.people.length, "trainee")} will be removed from it. This can't be undone.`)) return; CREATED.splice(CREATED.indexOf(x), 1); saveCreated(); nav("#/cohorts"); toast(`${x.id} cancelled`); },
  coverend: d => { if (!cf(`End your cover of ${d.c}? ${cohOf(d.c).lead} stays the lead instructor. You'll still be able to view it under Covered earlier.`)) return; S.pastCover = S.pastCover || {}; S.pastCover[d.c] = Object.assign({}, S.cover[d.c], { to: iso(TODAY), ended: iso(TODAY) }); delete S.cover[d.c]; closeModal(); fixCoh(); render(); toast(`Cover of ${d.c} ended · still visible under Cover & access (view only)`); },
  arrcancel: d => { delete S.coverMine[d.c]; closeModal(); render(); if (parse().r !== "cover") myModal(); toast(`Cover for ${d.c} cancelled`); },
  mgredit: d => { const t = tr(d.id), m = pr(`Manager's work email for ${t.name}`, t.mgr ? t.mgr.email : ""); if (m == null) return; const e = m.trim().toLowerCase(); if (!emailOk(e)) return toast("That email doesn't look right", "warn");
    const k = MANAGERS.find(x => x.email === e), v = k ? { id: k.id, name: k.name, email: e } : { id: "x", name: e.split("@")[0].split(".").map(w => w[0].toUpperCase() + w.slice(1)).join(" "), email: e }; S.mgrX = S.mgrX || {}; S.mgrX[t.id] = v; t.mgr = v; render(); toast(`Manager set to ${v.name} · weekly cards and results go to ${e}`); },
  reset: () => { if (cf("Reset demo data? Cohorts you created are removed too.")) { S = fresh(); S.pastCover = PAST_SEED(); CREATED = JSON.parse(JSON.stringify(CREATED_SEED)); saveCreated(); save(); location.hash = "#/flow"; location.reload(); } }
});
Object.assign(VIEWS, { newcohort: vNewCohort, setup: a => vSetup(a), cover: vCover, cohort: (a, b) => { const c = cohOf(a); if (!c && crOf(a)) return vSetup(a); if (c && !mine(c) && viewOnly(c)) return voCohort(c, b); return vCohort(a, b); } });
const PAST_SEED = () => ({ "FF-SAT-2611": { from: "2026-11-02", to: "2026-11-06", reason: 0, note: "", ended: "2026-11-06" } });
if (!S.pastCover) S.pastCover = PAST_SEED();
Object.entries(S.mgrX || {}).forEach(([id, m]) => { const t = tr(id); if (t) t.mgr = m; });
document.addEventListener("change", e => {
  const id = e.target.id; if (!W && id[0] === "w") return;
  if (id === "wsite") { W.site = e.target.value; render(); } if (id === "wstart") { const v = e.target.value; if (!v || v < tomorrow() || v > maxStart()) { toast("Pick a date between tomorrow and a year from now", "warn"); render(); return; } W.start = v; render(); }
  if (e.target.dataset && e.target.dataset.hs) { const sc = e.target.dataset.hs, hc = hcOf(sc); hc.t = e.target.value; hc.off = []; hcSave(sc); toast(`Holiday template: ${holT(hc).name}`); }
  
});
document.addEventListener("input", e => { if (e.target.id === "wpq" && W) { W.pq = e.target.value; const p = e.target.selectionStart; render(); const i = document.getElementById("wpq"); if (i) { i.focus(); i.setSelectionRange(p, p); } } });

/* ================= v18 · onboarding: new hires who are not in any system yet =================
   Instructor adds the person (name + personal email or mobile) → portal creates the account, a TEMPORARY ID and a
   ONE-TIME PASSWORD (unique per person) → sent by email/text, or printed on a sign-in slip → first sign-in: set own password
   → role is already Trainee (no role choice). When the employee ID arrives: trainee links it at their first company sign-in,
   or the instructor/Admin links it (one click on a suggested match, inline, or a pasted list). No separate temp-ID table. */
const COMPANY_DOMAIN = "att.com"; /* one setting: the company email domain */
const UID_RX = /^[a-z]{2,3}\d{3,6}$/;
const uidMail = u => u ? `${u}@${COMPANY_DOMAIN}` : "";
/* accepts "ab1235" or "ab1235@att.com" (any case) → { uid } or { err } */
function normUid(v) { v = String(v || "").trim().toLowerCase(); if (!v) return { err: "Enter the company user ID or email" };
  if (v.includes("@")) { const [u, d] = v.split("@"); if (d !== COMPANY_DOMAIN) return { err: `Use a @${COMPANY_DOMAIN} email` }; v = u; }
  if (!UID_RX.test(v)) return { err: `That doesn't look like a company user ID (e.g. ab1235)` }; return { uid: v }; }
const uidTaken = (u, except) => COH.some(c => c.trainees.some(t => t.emp === u && t.tempId !== except)) || POOL.some(p => p.emp === u) || CREATED.some(x => x.people.some(p => p.emp === u && p.tmp !== except));
const AKEY = "fa-acct-v19";
const ACCT_SEED = { "TMP-DAL-00591": { status: "sent", otp: "Rk7-pQ2m", sent: "Nov 5" }, "TMP-DAL-00592": { status: "nocontact", otp: "Wd4-hT9x" }, _n: 620 };
let ACCT; try { ACCT = JSON.parse(localStorage.getItem(AKEY)) || JSON.parse(JSON.stringify(ACCT_SEED)); } catch (e) { ACCT = JSON.parse(JSON.stringify(ACCT_SEED)); }
const saveAcct = () => { try { localStorage.setItem(AKEY, JSON.stringify(ACCT)); } catch (e) {} };
const OTPC = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
const genOtp = () => { let s = ""; for (let i = 0; i < 8; i++) s += OTPC[Math.floor(Math.random() * OTPC.length)]; return s.slice(0, 3) + "-" + s.slice(3); };
const nextTmp = site => { const code = LOC_CODE[LOCATION(site)] || LOCATION(site).slice(0, 3).toUpperCase(); ACCT._n = (ACCT._n || 620) + 1; saveAcct(); return `TMP-${code}-${String(ACCT._n).padStart(5, "0")}`; };
/* seeded temp-ID trainees already in running cohorts: signed in; one locked out (too many wrong passwords) */
const acctDefault = tmp => /DAL-00427$/.test(tmp) ? { status: "locked", otp: null } : { status: "in", otp: null };
function acctOf(tmp) { if (!tmp) return null; if (!ACCT[tmp]) { ACCT[tmp] = Object.assign({}, ACCT_SEED[tmp] || acctDefault(tmp)); } return ACCT[tmp]; }
const hasContact = p => !!(p.personal || p.phone);
function provision(p) { ACCT[p.tmp] = { status: hasContact(p) ? "sent" : "nocontact", otp: genOtp(), sent: hasContact(p) ? fs(TODAY) : null }; saveAcct(); }
/* apply links made earlier (temp ID → employee ID): history stays on the same record */
COH.forEach(c => c.trainees.forEach(t => { const a = t.tempId && ACCT[t.tempId]; if (a && a.link) t.emp = a.link; }));
CREATED.forEach(x => x.people.forEach(p => { const a = p.tmp && ACCT[p.tmp]; if (a && a.link) p.emp = a.link; }));
const AST = { nocontact: ["a", "Slip not printed"], sent: ["x", "Details sent"], slip: ["x", "Slip printed"], in: ["t", "Using temporary ID"], locked: ["r", "Locked out"], linked: ["g", "Linked"] };
function acctTag(p) { if (p.src === "pool") return pill("g", "Signed in · company account"); if (p.src === "invite") return pill("a", "Invited · not signed in"); if (!p.tmp) return pill("t", "Has employee ID · company sign-in"); if (!ACCT[p.tmp]) return pill("t", "Temporary ID · details sent on save"); const a = acctOf(p.tmp); return pill(AST[a.status][0], a.status === "linked" ? "Linked · " + uidMail(a.link) : AST[a.status][1]); }
/* everyone with a temporary ID in my upcoming + active cohorts */
function tmpRows() {
  const out = [];
  upcoming().forEach(x => x.people.forEach((p, j) => { if (p.tmp) out.push({ key: p.tmp, name: p.name, cohort: x.id, upc: true, contact: p.personal || p.phone || "", p, x, j }); }));
  COH.filter(c => isActive(c) && mine(c)).forEach(c => c.trainees.forEach(t => { if (t.tempId && !exitOf(t)) out.push({ key: t.tempId, name: t.name, cohort: c.id, upc: false, contact: t.name.toLowerCase().replace(/[^a-z]+/g, ".") + "@gmail.com", t }); }));
  out.forEach(r => r.a = acctOf(r.key)); return out;
}
/* company sign-ins that look like a temp-ID trainee (same name + location) → one-click link */
const SSO_SEEN = () => tmpRows().filter(r => r.a.status === "in" && !r.upc && !(S.nomatch || {})[r.key]).slice(0, 2).map((r, k) => ({ key: r.key, name: r.name, emp: "E6" + String(12480 + k * 37), on: ["Nov 9", "Nov 10"][k], loc: LOC(cohOf(r.cohort)) }));
function linkTmp(key, emp) { const a = acctOf(key); a.status = "linked"; a.link = emp; a.linkedOn = fs(TODAY); saveAcct();
  COH.forEach(c => c.trainees.forEach(t => { if (t.tempId === key) t.emp = emp; })); CREATED.forEach(x => x.people.forEach(p => { if (p.tmp === key) p.emp = emp; })); saveCreated(); }
const needsAct = r => ["nocontact", "locked"].includes(r.a.status);

/* ---------- add new hires (not in any system yet) ---------- */
const nhForm = p => `<div class="nhf"><div class="g" style="grid-template-columns:1fr 1fr;gap:8px"><div class="fld"><label>First name</label><input class="inp" id="${p}nf" placeholder="e.g. Jamie"></div><div class="fld"><label>Last name</label><input class="inp" id="${p}nl" placeholder="e.g. Cole"></div><div class="fld"><label>Personal email</label><input class="inp" id="${p}ne" placeholder="jamie.cole@gmail.com"></div><div class="fld"><label>Mobile</label><input class="inp" id="${p}nm" placeholder="(214) 555-0134"></div></div>
<details class="nhx"><summary>Already has a company account?</summary><div class="fld" style="margin-top:6px"><label>Company user ID or email</label><input class="inp" id="${p}nx" placeholder="ab1235 or ab1235@${COMPANY_DOMAIN}"><small class="hint">Then they sign in with their company account — no temporary ID needed.</small></div></details>
<details class="nhx"><summary>Paste several people at once</summary><textarea class="ta" id="${p}np" placeholder="One person per line: First Last, email or mobile&#10;Jamie Cole, jamie.cole@gmail.com&#10;Ray Ortiz, 214-555-0199"></textarea></details>
<div class="nhb"><small class="hint">${ic("lock", 12)} A temporary ID and a one-time password are created for each person. They're sent by email or text; anyone without either gets a printable sign-in slip.</small>${btn(ic("plus") + "Add", p === "w" ? "winv" : "uinv", p === "w" ? "" : `data-c="${p.slice(1)}"`, "xs")}</div></div>`;
function readNH(p, taken, site) {
  const v = k => ((document.getElementById(p + k) || {}).value || "").trim(), paste = v("np");
  const dup = (nm, e, ph) => taken.some(x => (e && x.personal === e) || (ph && x.phone === ph) || x.name.toLowerCase() === nm.toLowerCase());
  const mk = (name, personal, phone, emp) => ({ name, personal: personal || null, phone: phone || null, email: null, emp: emp || null, tmp: emp ? null : nextTmp(site), mgr: null, src: "new", pid: null });
  if (paste) { const out = [], bad = []; paste.split(/\n+/).map(l => l.trim()).filter(Boolean).forEach(l => { const [nm, c] = l.split(/[,\t]/).map(x => (x || "").trim()); if (!nm || nm.split(/\s+/).length < 2) return bad.push(l); const e = c && c.includes("@") ? c.toLowerCase() : null, ph = c && !e && c.replace(/\D/g, "").length >= 10 ? c : null; if (c && !e && !ph) return bad.push(l); if (dup(nm, e, ph) || out.some(o => o.name.toLowerCase() === nm.toLowerCase())) return bad.push(l + " (already added)"); out.push(mk(nm, e, ph)); });
    if (bad.length) toast(`${plural(bad.length, "line")} skipped: ${bad.slice(0, 2).join("; ")}${bad.length > 2 ? "…" : ""}`, "warn"); return out.length ? out : null; }
  const f = v("nf"), l = v("nl"), e = v("ne").toLowerCase(), ph = v("nm"), xr = v("nx") ? normUid(v("nx")) : {}, x = xr.uid || "";
  if (!f || !l) return toast("Add first and last name", "warn"); if (e && !emailOk(e)) return toast("That email doesn't look right", "warn"); if (ph && ph.replace(/\D/g, "").length < 10) return toast("Mobile needs 10 digits", "warn"); if (xr.err) return toast(xr.err, "warn"); if (x && uidTaken(x)) return toast(`${uidMail(x)} is already in the portal`, "warn");
  if (dup(f + " " + l, e, ph)) return toast("Already added", "warn");
  if (!e && !ph && !x && !cf(`No email or mobile for ${f}. You'll need to print a sign-in slip and hand it over. Add anyway?`)) return;
  return [mk(f + " " + l, e, ph, x)];
}

/* ---------- Trainee sign-in (instructor) ---------- */
function vAccess() {
  const all = tmpRows(), F = S.acf || "all", k = (S.acq || "").toLowerCase(), C = S.acc || "all";
  const grp = { act: r => needsAct(r), wait: r => ["sent", "slip"].includes(r.a.status), in: r => r.a.status === "in", linked: r => r.a.status === "linked" };
  const cohs = [...new Set(all.map(r => r.cohort))];
  const L = all.filter(r => (F === "all" || grp[F](r)) && (C === "all" || r.cohort === C) && (!k || `${r.name} ${r.key}`.toLowerCase().includes(k)));
  const kc = (f, i, l, sub, cls = "") => kcard(i, l, all.filter(grp[f]).length, sub, `data-act="acf" data-v="${f}"`, (F === f ? "on " : "") + cls);
  const next = r => { const s = r.a.status;
    return s === "nocontact" || s === "slip" ? btn(ic("file") + "Print slip", "slip1", `data-k="${r.key}"`, "xs gh")
      : s === "sent" ? btn(ic("send") + "Resend", "resend", `data-k="${r.key}"`, "xs gh")
      : s === "locked" ? btn(ic("refresh") + "Reset password", "areset", `data-k="${r.key}"`, "xs gh")
      : s === "in" ? btn("Link company account", "alink", `data-k="${r.key}"`, "xs gh") + `<span class="ib s" data-act="areset" data-k="${r.key}" title="Reset password">${ic("refresh")}</span>` : ""; };
  return `<div class="hd"><div><div class="h1">Trainee sign-in</div><div class="sub">New hires use a temporary ID until their company account (user ID @${COMPANY_DOMAIN}) is linked.</div></div><div class="r">${btn(ic("badge") + "Link accounts in bulk", "apaste", "", "gh")}</div></div>
<details class="c howto"><summary>${ic("bulb", 15)}How it works</summary><ol><li><b>You add them</b> — name + personal email or mobile.</li><li><b>Portal sends</b> a temporary ID and one-time password (or you print a slip).</li><li><b>First sign-in</b> — they set their own password. Already a Trainee.</li><li><b>AT&amp;T ID arrives</b> — they link it at their first company sign-in, or you link it here.</li></ol></details>
<div class="kgrid k4">${kc("act", "warn", "Needs you", "Locked out, or slip not printed", all.filter(grp.act).length ? "alert" : "")}${kc("wait", "send", "Not signed in yet", "Details sent or slip printed")}${kc("in", "clock", "Using temporary ID", "Waiting for AT&T ID")}${kc("linked", "check", "Linked", "Now use company sign-in")}</div>
<div class="c" style="padding:14px 16px"><div class="ctool" style="margin-bottom:6px"><div class="cinput">${ic("search")}<input id="acq" placeholder="Name or temporary ID" value="${esc(S.acq || "")}"></div><select class="rsel" id="acc"><option value="all">All cohorts</option>${cohs.map(c => `<option ${C === c ? "selected" : ""}>${c}</option>`).join("")}</select>${F !== "all" ? `<span class="fchip">${{ act: "Needs you", wait: "Not signed in yet", in: "Using temporary ID", linked: "Linked" }[F]}<span data-act="acf" data-v="${F}">${ic("x", 12)}</span></span>` : ""}<span style="margin-left:auto" class="m small">${(L.length === 1 ? "1 person" : L.length + " people")}</span></div>
<div class="tlist">${L.map(r => `<div class="arow">${av(r.name, 30)}<div class="rm"><b>${esc(r.name)}</b><span>${r.key}${r.a.link ? " → " + uidMail(r.a.link) : ""} · ${r.cohort}${r.upc ? " · upcoming" : ""}</span></div><div class="ast">${pill(AST[r.a.status][0], AST[r.a.status][1])}</div><div class="acts">${next(r)}</div></div>`).join("") || '<div class="empty">Nobody here.</div>'}</div>
${F === "act" && L.some(r => ["nocontact", "slip"].includes(r.a.status)) ? `<div style="display:flex;justify-content:flex-end;margin-top:10px">${btn(ic("file") + "Print all slips", "slipall", "", "xs")}</div>` : ""}</div>`;
}
function slipModal(keys) {
  const rows = tmpRows().filter(r => keys.includes(r.key));
  rows.forEach(r => { r.a.otp = genOtp(); if (r.a.status === "nocontact") r.a.status = "slip"; }); saveAcct();
  const html = rows.map(r => `<div class="slip"><b>Fiber Academy · sign-in</b><div>${esc(r.name)} · ${r.cohort}</div><div class="sl2"><span>Temporary ID</span><code>${r.key}</code></div><div class="sl2"><span>One-time password</span><code>${r.a.otp}</code></div><ol><li>Open the Fiber Academy portal and choose <b>Use a temporary ID</b>.</li><li>Enter the ID and one-time password above.</li><li>Set your own password. Keep it private.</li></ol></div>`).join("");
  S._slip = html;
  modal(mh("file", `Sign-in slip${rows.length > 1 ? "s · " + rows.length : ""}`, "A new one-time password is created now — any earlier one stops working") + `<div class="mb"><div class="slips">${html}</div></div><div class="mf"><span class="btn gh" data-act="close">Close</span><span class="btn" data-act="slipdl">${ic("dl")}Download to print</span></div>`, true);
  render();
}

/* ---------- Sign-in demo (what new hires and other users see) ---------- */
let LG = { v: "start" };
function vLogin() {
  const rows = tmpRows(), first1 = rows.find(r => ["sent", "slip", "nocontact"].includes(r.a.status)), inRow = rows.find(r => r.a.status === "in" && !r.upc);
  const box = b => `<div class="lgcard">${b}</div>`, back = `<span class="lnk" data-act="lg" data-v="start">${ic("chevl", 12)} Back to sign-in</span>`;
  let b = "";
  if (LG.v === "start") b = box(`<div class="lgh">${GLOBE}<div><b>Fiber Academy</b><span>Sign in</span></div></div>
${btn(ic("badge") + "Sign in with company account", "lg", 'data-v="sso"', "wide")}
<div class="or"><span>New trainee without a company account?</span></div>
<div class="fld"><label>Temporary ID</label><input class="inp" id="lgid" placeholder="TMP-DAL-00000" value="${esc(LG.id || "")}"></div><div class="fld"><label>Password</label><input class="inp" id="lgpw" type="password" placeholder="One-time or your own password" value="${esc(LG.pw || "")}"></div>
${LG.err ? `<div class="notice r">${ic("warn")}<span>${LG.err}</span></div>` : ""}${btn("Sign in", "lgtmp", "", "wide")}<span class="lnk" data-act="lg" data-v="forgot" style="align-self:center">Forgot password?</span>`);
  if (LG.v === "forgot") b = box(`<h3>Forgot your password?</h3><p class="sub">Ask your instructor or Admin. They reset it and you get a new one-time password by email or text, or on a printed slip. Then you set your own password again.</p>${back}`);
  if (LG.v === "setpw") b = box(`<h3>Welcome, ${first(LG.name)}</h3><p class="sub">That one-time password works only once. Create your own password to finish signing in.</p><div class="fld"><label>New password</label><input class="inp" id="np1" type="password"></div><div class="fld"><label>Confirm password</label><input class="inp" id="np2" type="password"></div><small class="hint">At least 8 characters, with a letter and a number.</small>${LG.err ? `<div class="notice r">${ic("warn")}<span>${LG.err}</span></div>` : ""}${btn("Save password", "lgsetpw", "", "wide")}`);
  if (LG.v === "done") { const r = tmpRows().find(x => x.key === LG.key) || {}, c = r.cohort && cohOf(r.cohort), up = r.upc;
    b = box(`<h3>You're in</h3><div class="rows">${[["Name", LG.name], ["Role", "Trainee — set by your instructor"], ["Cohort", r.cohort || "—"], ["Starts", up ? fdi(crOf(r.cohort).start) : c ? "Running · " + WD(c.cw, c.cd) : "—"], ["Sign in with", LG.key + " + your password"]].map(([k, v]) => `<div class="row"><div class="rm"><span>${k}</span><b>${v}</b></div></div>`).join("")}</div>${up ? `<div class="notice t">${ic("cal")}<span>Your cohort hasn't started. Week 1 opens on Day 1.</span></div>` : btn("Open my portal", "lgopen", "", "wide")}${back}`); }
  if (LG.v === "sso") b = box(`<h3>Company sign-in</h3><p class="sub">Demo: choose who is signing in.</p><div class="rows">${[["ssoq", "Kim Alvarez · ka2301@" + COMPANY_DOMAIN, "First company sign-in"], ...(inRow ? [["ssoq1", `${inRow.name} · tj4826@${COMPANY_DOMAIN}`, `First company sign-in · started on ${inRow.key}`]] : [])].map(([v, n, s]) => `<div class="row clk" data-act="lg" data-v="${v}">${av(n, 30)}<div class="rm"><b>${n}</b><span>${s}</span></div>${ic("chev")}</div>`).join("")}</div>${back}`);
  if (LG.v === "ssoq" || LG.v === "ssoq1") b = box(`<h3>First time here with your AT&amp;T ID</h3><p class="sub">Did you start training with a temporary ID?</p>${btn("Yes, link my temporary ID", "lg", `data-v="${LG.v === "ssoq1" ? "ssolink" : "ssolink2"}"`, "wide")}${btn("No", "lg", 'data-v="ssonew"', "wide gh")}${back}`);
  if (LG.v === "ssonew") b = box(`<h3>Hi Kim — what's your role?</h3><p class="sub">Pick once. Admin can change it later if needed.</p><div class="rolec">${[["cap", "Trainee", "I'm in new-hire training", "Trainee"], ["users", "Instructor", "I run training cohorts", "Instructor"], ["ride", "Mentor", "I take trainees on field visits", "Mentor"]].map(([i, n, s, v]) => `<div class="rcard" data-act="lgrole" data-v="${v}">${ic(i, 22)}<b>${n}</b><span>${s}</span></div>`).join("")}</div><small class="hint">Admin and Super-user access is given by Admin only.</small>${back}`);
  if (LG.v === "role") b = box(LG.role === "Trainee" ? `<h3>You're registered as a Trainee</h3><p class="sub">Your instructor adds you to your cohort — you'll see it here as soon as they do.</p><div class="notice t">${ic("badge")}<span>Started with a temporary ID? ${lnkA("Link it now", "lg", "ssolink2")} so your history comes with you.</span></div><span class="lnk" data-act="lg" data-v="ssonew">Picked the wrong role? Change it</span>${back}`
    : `<h3>Waiting for Admin to confirm</h3><p class="sub">You chose <b>${LG.role}</b>. Admin confirms ${LG.role} access before you can see cohorts — you'll get an email.</p><div class="notice t">${ic("clock")}<span>Until then you'll see an empty dashboard with this message.</span></div><span class="lnk" data-act="lg" data-v="ssonew">Picked the wrong role? Change it</span>${back}`);
  if (LG.v === "ssolink" || LG.v === "ssolink2") { const nm = LG.v === "ssolink" && inRow ? inRow.name : "Kim Alvarez";
    b = box(`<h3>Did you start with a temporary ID?</h3><p class="sub">${LG.v === "ssolink" ? `` : ""}Enter it and your password once — your lessons, attendance and results move to your employee ID.</p><div class="fld"><label>Temporary ID</label><input class="inp" id="lkid" value="${LG.v === "ssolink" && inRow ? inRow.key : ""}"></div><div class="fld"><label>Password</label><input class="inp" id="lkpw" type="password" placeholder="Demo: any 8+ characters"></div>${LG.err ? `<div class="notice r">${ic("warn")}<span>${LG.err}</span></div>` : ""}${btn("Link my history", "lglink", "", "wide")}<span class="lnk" data-act="lg" data-v="start">No, I didn't</span>`); }
  if (LG.v === "linked") b = box(`<h3>All set</h3><p class="sub">${LG.key} is now linked to <b>${uidMail(LG.emp)}</b>. From now on, use <b>Sign in with company account</b>. The temporary ID no longer works but stays in your history.</p>${btn("Open my portal", "lgopen", "", "wide")}${back}`);
  const demo = `<div class="lgdemo"><b>Try it</b>${first1 ? `<span class="lnk" data-act="lgfill" data-k="${first1.key}">New hire · first sign-in (${first1.name})</span>` : ""}<span class="lnk" data-act="lg" data-v="sso">First company sign-in (new, or linking a temporary ID)</span><span class="lnk" data-act="lgfill" data-k="TMP-DAL-00427">Locked-out trainee</span><span class="lnk" data-act="go" data-to="#/access">Instructor view: Trainee sign-in</span></div>`;
  return `<div class="lgpage"><div class="lgside"><div class="lgt">How people get in</div>${[["Added by an instructor, no company account yet", "Temporary ID + one-time password (email, text or printed slip) → set own password → straight into their cohort as a Trainee."], ["Has a company account", "Sign in with company account. If an instructor already added them they're in; if not, they pick a role once (Trainee, Instructor or Mentor)."], ["Employee ID arrives later", "Their first company sign-in asks if they started with a temporary ID; they link it once. Or the instructor links it."], ["Forgot password / locked out", "Instructor or Admin resets it. A new one-time password goes out."]].map(([b, t]) => `<div class="lgi"><b>${b}</b><span>${t}</span></div>`).join("")}${demo}</div><div class="lgmain">${b}</div></div>`;
}
const lnkA = (t, act, v) => `<span class="lnk" data-act="${act}" data-v="${v}">${t}</span>`;

/* ---------- actions ---------- */
Object.assign(A, {
  acf: d => { S.acf = S.acf === d.v ? "all" : d.v; render(); },
  slip1: d => slipModal([d.k]),
  slipall: () => slipModal(tmpRows().filter(r => ["nocontact", "slip"].includes(r.a.status)).map(r => r.key)),
  slipdl: () => { dl(`<!doctype html><meta charset="utf-8"><title>Sign-in slips</title><style>body{font-family:Arial;margin:20px}.slip{border:1px dashed #555;padding:14px;margin:0 0 14px;page-break-inside:avoid;width:380px}.sl2{display:flex;justify-content:space-between;margin:6px 0}code{font-size:16px;font-weight:bold}</style>${S._slip || ""}`, "sign-in-slips.html", "text/html"); toast("Slips downloaded — print and hand them over", "dl"); },
  resend: d => { const a = acctOf(d.k); a.otp = genOtp(); a.sent = fs(TODAY); saveAcct(); render(); toast("New one-time password sent · the earlier one stops working", "send"); },
  areset: d => { const r = tmpRows().find(x => x.key === d.k); if (!cf(`Reset the password for ${r.name}? They get a new one-time password${r.contact ? " by email or text" : " on a slip"} and set their own again.`)) return; const a = r.a; a.otp = genOtp(); a.tries = 0; a.pw = null; a.status = r.contact ? "sent" : "slip"; a.sent = r.contact ? fs(TODAY) : null; saveAcct(); if (!r.contact) return slipModal([d.k]); render(); toast(`Password reset · new one-time password sent to ${r.name}`, "refresh"); },
  alink: d => linkModal(d.k),
  alinkok: d => { const r = tmpRows().find(x => x.key === d.k), inp = document.getElementById("lkuid"), n = normUid(inp.value), er = document.getElementById("lkerr");
    const bad = n.err || (uidTaken(n.uid, d.k) ? `${uidMail(n.uid)} is already linked to someone else` : ""); if (bad) { er.textContent = bad; inp.classList.add("bad"); inp.focus(); return; }
    linkTmp(d.k, n.uid); closeModal(); render(); toast(`${first(r.name)} linked to ${uidMail(n.uid)} · history kept · company sign-in from now on`); },
  amatch: d => { linkTmp(d.k, d.e); render(); toast(`Linked ${d.k} → ${d.e} · history kept`); },
  anomatch: d => { S.nomatch = S.nomatch || {}; S.nomatch[d.k] = 1; render(); toast("Dismissed — link it later when the right ID shows up"); },
  apaste: () => { S._bulk = null; bulkModal(); },
  apcheck: () => { const t = document.getElementById("aptxt").value; S._bulk = bulkParse(t); bulkModal(t); },
  apdl: () => { dl(toCSV([["Temporary ID", "Name", "Cohort", "Company user ID or email"], ...tmpRows().filter(r => r.a.status !== "linked").map(r => [r.key, r.name, r.cohort, ""])]), "temporary-ids-to-link.csv", "text/csv"); toast("List downloaded — fill in the last column, then paste it back", "dl"); },
  apasteok: () => { const ok = (S._bulk || []).filter(x => x.st === "ok"); ok.forEach(x => linkTmp(x.key, x.uid)); const sk = (S._bulk || []).length - ok.length; S._bulk = null; closeModal(); render(); toast(`${plural(ok.length, "trainee")} linked${sk ? ` · ${sk} line${sk > 1 ? "s" : ""} skipped` : ""}`); },
  pflag: d => { S.flag = S.flag || {}; S.flag[d.id] = 1; render(); toast("Flagged to Admin for a role check — hidden from this list"); },
  lg: d => { LG = Object.assign({}, LG, { v: d.v, err: "" }); render(); },
  lgfill: d => { const a = acctOf(d.k); LG = { v: "start", id: d.k, pw: a.otp || "" }; render(); },
  lgtmp: () => { const id = document.getElementById("lgid").value.trim().toUpperCase(), pw = document.getElementById("lgpw").value; const r = tmpRows().find(x => x.key === id); LG.id = id; LG.pw = "";
    if (!r) { LG.err = "We don't recognise that temporary ID."; return render(); } const a = r.a;
    if (a.status === "linked") { LG.err = `This temporary ID is now linked to ${uidMail(a.link)}. Use Sign in with company account.`; return render(); }
    if (a.status === "locked") { LG.err = "Too many wrong passwords — this account is locked. Ask your instructor or Admin to reset it."; return render(); }
    const first_ = ["sent", "slip", "nocontact"].includes(a.status), okPw = first_ ? pw === a.otp : (a.pw ? pw === a.pw : pw.length >= 8);
    if (!okPw) { a.tries = (a.tries || 0) + 1; if (a.tries >= 5) a.status = "locked"; saveAcct(); LG.err = a.status === "locked" ? "Account locked after 5 tries. Ask your instructor or Admin to reset it." : `Wrong password · ${5 - a.tries} tries left.`; return render(); }
    a.tries = 0; saveAcct(); LG = { v: first_ ? "setpw" : "done", key: id, name: r.name }; render(); },
  lgsetpw: () => { const p1 = document.getElementById("np1").value, p2 = document.getElementById("np2").value; if (p1.length < 8 || !/[A-Za-z]/.test(p1) || !/\d/.test(p1)) { LG.err = "Use at least 8 characters with a letter and a number."; return render(); } if (p1 !== p2) { LG.err = "The passwords don't match."; return render(); }
    const a = acctOf(LG.key); a.status = "in"; a.pw = p1; a.otp = null; a.firstIn = fs(TODAY); saveAcct(); LG = { v: "done", key: LG.key, name: LG.name }; render(); },
  lgrole: d => { LG = { v: "role", role: d.v }; render(); },
  lglink: () => { const id = document.getElementById("lkid").value.trim().toUpperCase(), pw = document.getElementById("lkpw").value, r = tmpRows().find(x => x.key === id);
    if (!r || r.a.status === "linked") { LG.err = r ? "That temporary ID is already linked." : "We don't recognise that temporary ID."; return render(); } if (pw.length < 8) { LG.err = "Wrong password."; return render(); }
    const emp = LG.v === "ssolink" ? "tj4826" : "ka2301"; linkTmp(id, emp); LG = { v: "linked", key: id, emp, tid: r.t ? r.t.id : null }; render(); },
  lgopen: () => { const r = tmpRows().find(x => x.key === LG.key) || {}; const t = r.t || (LG.tid && tr(LG.tid)); if (t) { S.coh = t.cohort; S.pv = t.id; LG = { v: "start" }; nav("#/pv/home"); } else { LG = { v: "start" }; nav("#/access"); } },
  urm: d => { const x = crOf(d.c), p = x.people[+d.j]; if (!cf(`Remove ${p.name} from ${x.id}?${p.src === "pool" ? " They go back to the not-in-a-cohort list." : p.tmp ? " Their temporary ID stops working." : ""}`)) return; if (p.tmp && ACCT[p.tmp]) { ACCT[p.tmp].status = "removed"; delete ACCT[p.tmp]; saveAcct(); } x.people.splice(+d.j, 1); saveCreated(); render(); toast(`${first(p.name)} removed`); }
});
const _reset0 = A.reset; A.reset = () => { if (!cf("Reset demo data? Cohorts you created and sign-in accounts are reset too.")) return; try { localStorage.removeItem(AKEY); } catch (e) {} S = fresh(); S.pastCover = PAST_SEED(); CREATED = JSON.parse(JSON.stringify(CREATED_SEED)); saveCreated(); save(); location.hash = "#/flow"; location.reload(); };
Object.assign(VIEWS, { access: vAccess, login: vLogin });
document.addEventListener("change", e => { if (e.target.id === "acc") { S.acc = e.target.value; render(); } });
document.addEventListener("input", e => { if (e.target.id === "acq") { S.acq = e.target.value; const p = e.target.selectionStart; render(); const i = document.getElementById("acq"); if (i) { i.focus(); i.setSelectionRange(p, p); } } });
document.addEventListener("keydown", e => { if (e.key === "Enter" && (e.target.id === "lgpw" || e.target.id === "lgid")) A.lgtmp(); });


/* ================= v19 · in-app dialogs (no browser pop-ups) · company user IDs · bulk link with preview ================= */
let LASTACT = null, CFOK = null, PRV = null;
function cfBox(h) { const o = document.getElementById("cfo"); if (o) o.remove(); const d = document.createElement("div"); d.className = "ovl cfo"; d.id = "cfo"; d.innerHTML = `<div class="modal cfm">${h}</div>`; d.onclick = e => { if (e.target === d || e.target.closest("[data-cf=no]")) d.remove(); }; document.body.appendChild(d); }
/* drop-in for confirm(): first call opens the dialog and returns false; "Yes" re-runs the same action, which then gets true */
function cf(msg) { if (CFOK === msg) { CFOK = null; return true; } const run = LASTACT, danger = /remove|cancel|delete|clear|reset|end your/i.test(msg);
  const [t, ...rest] = msg.split(/(?<=[?.])\s+/); cfBox(`<div class="mh"><span class="ico ${danger ? "w" : ""}">${ic(danger ? "warn" : "check", 20)}</span><div><h3>${esc(t)}</h3>${rest.length ? `<p>${esc(rest.join(" "))}</p>` : ""}</div></div><div class="mf"><span class="btn gh" data-cf="no">Cancel</span><span class="btn ${danger ? "danger" : ""}" id="cfyes">${danger ? "Yes, continue" : "Continue"}</span></div>`);
  document.getElementById("cfyes").onclick = () => { document.getElementById("cfo").remove(); CFOK = msg; if (run) run(); CFOK = null; }; return false; }
/* drop-in for prompt(): same pattern, returns the typed value on the re-run */
function pr(msg, def) { if (PRV && PRV.msg === msg) { const v = PRV.v; PRV = null; return v; } const run = LASTACT;
  cfBox(`<div class="mh"><span class="ico">${ic("msg", 20)}</span><div><h3>${esc(msg)}</h3></div></div><div class="mb"><input class="inp" id="prin" value="${esc(def || "")}"></div><div class="mf"><span class="btn gh" data-cf="no">Cancel</span><span class="btn" id="cfyes">Save</span></div>`);
  setTimeout(() => { const i = document.getElementById("prin"); if (i) i.focus(); }, 0);
  document.getElementById("cfyes").onclick = () => { const v = document.getElementById("prin").value; document.getElementById("cfo").remove(); PRV = { msg, v }; if (run) run(); PRV = null; }; return null; }
function linkModal(key) { const r = tmpRows().find(x => x.key === key);
  modal(mh("badge", `Link ${r.name}'s company account`, `${r.key} · ${r.cohort}`) + `<div class="mb">
<div class="fld"><label>Company user ID or email</label><div class="uidf"><input class="inp" id="lkuid" placeholder="ab1235" autocomplete="off" data-k="${key}"><span>@${COMPANY_DOMAIN}</span></div><small class="hint" id="lkprev">Their sign-in will be <b>…@${COMPANY_DOMAIN}</b></small><small class="err" id="lkerr"></small></div>
<div class="covsum">${ic("check")}<span>All their lessons, attendance and results move to this account. ${r.key} stops working and stays in their ID history. From then on they use company sign-in.</span></div></div>
<div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="alinkok" data-k="${key}">${ic("check")}Link</span></div>`);
  setTimeout(() => { const i = document.getElementById("lkuid"); if (i) i.focus(); }, 0); }
function bulkParse(txt) {
  const mine = new Map(tmpRows().map(r => [r.key, r])), seenT = new Set(), seenU = new Set();
  return txt.split(/\n+/).map(l => l.trim()).filter(l => l && !/^temporary id/i.test(l)).map(l => {
    const parts = l.split(/[,\t;]+|\s+/).map(x => x.replace(/^"|"$/g, "").trim()).filter(Boolean), key = (parts.find(p => /^tmp-/i.test(p)) || "").toUpperCase(), raw = parts.filter(p => !/^tmp-/i.test(p)).pop() || "";
    const n = normUid(raw), r = mine.get(key), o = { line: l, key, uid: n.uid, name: r ? r.name : "" };
    o.st = !key ? "fmt" : n.err ? "fmt" : !r ? "notmine" : r.a.status === "linked" ? "done" : seenT.has(key) || seenU.has(n.uid) ? "dup" : uidTaken(n.uid, key) ? "taken" : "ok";
    o.why = { fmt: !key ? "No temporary ID on this line" : n.err, notmine: "Not a temporary ID in your cohorts", done: "Already linked", dup: "Appears twice in the list", taken: `${uidMail(n.uid)} is already in use`, ok: "Ready" }[o.st];
    if (o.st === "ok") { seenT.add(key); seenU.add(n.uid); } return o; });
}
function bulkModal(txt) { const B = S._bulk, ok = B ? B.filter(x => x.st === "ok").length : 0;
  modal(mh("badge", "Link company accounts in bulk", "For trainees still using a temporary ID") + `<div class="mb">
<div class="steps3"><div><b>1</b><span>${btn(ic("dl") + "Download the list", "apdl", "", "xs gh")} of everyone still on a temporary ID — or ask HR for one.</span></div><div><b>2</b><span>Fill in each person's <b>company user ID</b> (like <code>ab1235</code>) or email (<code>ab1235@${COMPANY_DOMAIN}</code>).</span></div><div><b>3</b><span>Paste it below — one person per line, temporary ID first. Commas, tabs or spaces all work.</span></div></div>
<textarea class="ta mono" id="aptxt" placeholder="TMP-DAL-00426, tj4826&#10;TMP-HOU-00425  mh5517@${COMPANY_DOMAIN}">${esc(txt || "")}</textarea>
${B ? `<div class="bres">${B.map(x => `<div class="brow ${x.st}"><span class="bk">${esc(x.key || x.line)}</span><span class="bn">${esc(x.name)}</span><span class="bu">${x.uid ? uidMail(x.uid) : ""}</span><span class="bs">${pill(x.st === "ok" ? "g" : x.st === "done" ? "x" : "r", x.why)}</span></div>`).join("") || '<div class="empty">Nothing to check.</div>'}</div>` : ""}</div>
<div class="mf"><span class="btn gh" data-act="close">Cancel</span>${B ? `<span class="btn gh" data-act="apcheck">${ic("refresh")}Check again</span><span class="btn ${ok ? "" : "dis"}" data-act="apasteok">${ic("check")}Link ${plural(ok, "trainee")}</span>` : `<span class="btn" data-act="apcheck">${ic("search")}Check the list</span>`}</div>`, true); }
document.addEventListener("input", e => { if (e.target.id === "lkuid") { const n = normUid(e.target.value), p = document.getElementById("lkprev"), er = document.getElementById("lkerr"); e.target.classList.remove("bad"); er.textContent = ""; p.innerHTML = n.uid ? `Their sign-in will be <b>${uidMail(n.uid)}</b>` : `Their sign-in will be <b>…@${COMPANY_DOMAIN}</b>`; } });
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "lkuid") A.alinkok({ k: e.target.dataset.k }); if (e.key === "Escape") { const o = document.getElementById("cfo"); if (o) o.remove(); } });
document.addEventListener("click", e => {
  const f = e.target.closest("[data-fb]"); if (f) { e.preventDefault(); LASTACT = () => FB.handle(f); return FB.handle(f); }
  if (FB.on && e.target.closest("#wrap") && !e.target.closest(".fbpin") && !e.target.closest("#ovl")) { e.preventDefault(); e.stopPropagation(); return FB.add(e.target, e); }
  const t = e.target.closest("[data-act]");
  if (!t) { let ch = false; if (openDD && !e.target.closest(".dd-panel")) { openDD = null; ch = true; } if (q && !e.target.closest(".srch")) { q = ""; ch = true; } if (ch) render(); return; }
  if (t.classList.contains("dis")) return;
  e.preventDefault(); e.stopPropagation();
  const fn = A[t.dataset.act]; if (fn) { LASTACT = () => fn(t.dataset); fn(t.dataset); }
}, true);
document.addEventListener("change", e => {
  const id = e.target.id;
  if (id === "rtype") { S.rtype = e.target.value; render(); }
  if (id === "cloc") { S.cloc = e.target.value; S.hpage = 1; render(); }
  if (id === "csort") { S.csort = e.target.value; render(); }
  if (id === "hyear") { S.hyear = e.target.value; S.hpage = 1; render(); }
  if (id === "gcsel" && e.target.value) { S.gcoh = e.target.value; S.gf = "all"; S.greq = -1; S.gq = ""; render(); }
  if (id === "xfsel") { S.xf = e.target.value; render(); }
  if (e.target.dataset && e.target.dataset.pk) { S[e.target.dataset.pk] = e.target.value; render(); }
  if (id === "demodate") { try { localStorage.setItem("fa-instructor-demo-date", e.target.value); } catch (x) {} location.reload(); }
  if (id === "cohsel") { if (e.target.value === "NONE") return; S.coh = e.target.value; S.page = 1; S.sel = {}; S.csel = null; S.tday = "all"; render(); }
  if (id === "uptype") { U.type = e.target.value; upRender(); }
  if (id === "upcoh") { U.coh = e.target.value; const c = cohOf(U.coh); U.cp = c.ci > 33 ? "cap" : "scc"; upRender(); }
  if (id === "upcp") U.cp = e.target.value;
  if (id === "upfile" && e.target.files[0]) { const f = e.target.files[0], rd = new FileReader(); rd.onload = () => { const raw = parseCSV(String(rd.result)); if (raw.length < 2) return toast("That file has no rows — use the template", "warn"); U.raw = raw; U.file = f.name; U.rows = true; validate(); upRender(); }; rd.readAsText(f); }
});
document.addEventListener("input", e => {
  if (e.target.classList && e.target.classList.contains("attn")) { S.attN = S.attN || {}; S.attN[e.target.dataset.k] = e.target.value; e.target.classList.toggle("need", !e.target.value.trim()); save(); return; }
  if (e.target.id === "gq") { q = e.target.value; render(); }
  if (e.target.id === "rq") { S.rq = e.target.value; const p = e.target.selectionStart; render(); const i = document.getElementById("rq"); i.focus(); i.setSelectionRange(p, p); }
  if (e.target.id === "cq" || e.target.id === "gsq") { const id = e.target.id, k = id === "cq" ? "cq" : "gq"; S[k] = e.target.value; if (k === "cq") S.hpage = 1; const p = e.target.selectionStart; render(); const i = document.getElementById(id); if (i) { i.focus(); i.setSelectionRange(p, p); } }
  if (e.target.id === "tq") { S.tq = e.target.value; S.page = 1; const p = e.target.selectionStart; render(); const i = document.getElementById("tq"); i.focus(); i.setSelectionRange(p, p); }
});
document.addEventListener("keydown", e => { if (e.target.id === "fbtxt" && e.key === "Enter" && (e.ctrlKey || e.metaKey)) FB.save(); if (e.key === "Escape") { closeModal(); FB.closePop(); if (FB.on) A.fbmode(); if (S.drawer) { S.drawer = null; render(); } } if (e.target.id === "gq" && e.key === "Enter") { const f = document.querySelector(".srch-res [data-act]"); if (f) f.click(); } });
window.addEventListener("hashchange", () => { openDD = null; q = ""; S.drawer = null; FB.closePop(); render(); });
window.addEventListener("resize", () => FB.pins());
if (!location.hash) location.hash = "#/flow";
render();
})();
