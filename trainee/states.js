/* ===== Fiber Academy · Trainee prototype · day-state scenarios =====
   Adds two dashboard states without changing app.js:
     #/holiday                 what the trainee sees on a holiday (Thanksgiving, Thu Nov 26 2026)
     #/graduated               graduated trainee: celebratory, metrics-rich, view-only
     #/graduated/record        view-only learning record (+ coaching notes)
     #/graduated/certificate   certificate preview + PDF download
   In the real portal the same dashboard endpoint returns these states (see API_CHANGES.md).
   Load order: data.js → curriculum.js → app.js → states.js                                    */
(function () {
  "use strict";
  const root = document.getElementById("root"); if (!root) return;

  /* ---------- helpers (same look as app.js) ---------- */
  const P = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>', plan: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v16M3 14.5h18"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    check: '<path d="M5 12l5 5 9-11"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 21h6"/>',
    book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20"/>', shield: '<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
    ride: '<path d="M2 7h12v9H2z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>', dl: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    file: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', chev: '<path d="M9 6l6 6-6 6"/>', map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>', msg: '<path d="M4 5h16v11H8l-4 4z"/>', grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', mtn: '<path d="M3 20l6-10 4 6 3-4 5 8z"/><path d="M14 6l1-3 1 3"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.3.2 4 1.8 4.5 4.5"/>',
    coffee: '<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>', next: '<path d="M5 12h14M13 6l6 6-6 6"/>', eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>', bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>', ladder: '<path d="M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10"/>', route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
    quote: '<path d="M7 7h4v4c0 3-1.5 5-4 6M15 7h4v4c0 3-1.5 5-4 6"/>', up: '<path d="M4 16l6-6 4 4 6-7"/><path d="M15 7h5v5"/>'
  };
  const ic = (n, s) => `<svg ${s ? `width="${s}" height="${s}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${P[n] || ""}</svg>`;
  const GLOBE = '<svg viewBox="0 0 48 48" width="40" height="40"><circle cx="24" cy="24" r="21" fill="#00A8E0"/><path d="M6 17c8 3 28 3 36 0M4 25c10 3 30 3 40 0M7 33c8 3 26 3 34 0" stroke="#fff" stroke-width="3.2" fill="none"/></svg>';
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], DOWL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], MONL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const fd = d => `${DOW[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`, fs = d => `${MON[d.getMonth()]} ${d.getDate()}`, fl = d => `${DOWL[d.getDay()]}, ${MONL[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const pill = (c, t) => `<span class="pill ${c}">${t}</span>`;
  const WD = (w, d) => `Week ${w} · Day ${d}`;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const take = arr => `<ul class="take sm">${arr.map(t => `<li>${ic("check")}<span>${t}</span></li>`).join("")}</ul>`;
  const go = (to, label, cls = "") => `<span class="btn ${cls}" data-act="go" data-to="${to}">${label}</span>`;
  const sx = (act, label, cls = "") => `<span class="btn ${cls}" data-sx="${act}">${label}</span>`;
  const bar = p => `<div class="bar"><i style="width:${p}%"></i></div>`;
  const wdOf = i => ({ w: Math.floor(i / 5) + 1, d: i % 5 + 1 });
  const lessonsUpTo = (w, d) => LESSONS.filter(l => l.status !== "na" && (l.week < w || (l.week === w && l.day <= d)));
  const REQ = LESSONS.filter(l => l.status !== "na"), TOTAL = REQ.length;
  const kcard = (i, k, v, f, p, col) => `<div class="kcard sx-k"><div class="kt"><span class="ki">${ic(i)}</span>${k}</div><div class="kv">${v}</div>${p != null ? `<div class="bar"><i style="width:${p}%;${col ? "background:" + col : ""}"></i></div>` : ""}<div class="kf">${f}</div></div>`;
  const ct = (i, t, r = "") => `<div class="ct">${ic(i)}${t}<div class="r">${r}</div></div>`;
  const f1 = n => (Math.round(n * 10) / 10).toFixed(1);

  /* ---------- shell (mirrors app.js layout) ---------- */
  function shell(mode, active, body) {
    const NAVS = mode === "grad"
      ? [["home", "Dashboard", "#/graduated"], ["file", "Learning record", "#/graduated/record"], ["award", "Certificate", "#/graduated/certificate"]]
      : [["home", "Dashboard", "#/holiday"], ["plan", "Program Plan", "#/plan"], ["mtn", "My Climb", "#/climb"], ["grid", "Courses", "#/courses"], ["cal", "Schedule", "#/schedule"], ["chart", "Progress & Cert.", "#/progress"], ["msg", "Coaching & Feedback", "#/coaching"], ["users", "People", "#/people"]];
    const nav = NAVS.map(([i, l, h]) => `<div class="nl ${l === active ? "on" : ""}" data-act="go" data-to="${h}">${ic(i)}<span>${l}</span>${mode === "hol" && l === "Schedule" ? '<span class="new hol">BREAK</span>' : ""}</div>`).join("");
    const role = mode === "grad" ? "Graduate · " + FA_CTX.cohort + "" : "Trainee · " + FA_CTX.cohort + "";
    const chip = mode === "grad" ? `<span class="topplan sx-grad-chip">${ic("trophy")}<span>Certified Fiber Technician</span></span>` : `<span class="topplan sx-hol">${ic("sun")}<span>Holiday · no training today</span></span>`;
    const today = mode === "grad" ? "Tue, Jan 12 2027" : "Thu, Nov 26 2026";
    const side = mode === "grad" ? `<div class="sx-sbcard"><div class="sx-sbseal">${ic("award", 22)}</div><b>Class of Jan 2027</b><span>Certificate ${G.cert}</span><span class="sx-sbdl" data-sx="certpdf">${ic("dl", 13)}Download</span></div>` : "";
    return `<div class="app sx-app sx-${mode}"><aside class="sb"><div class="brand" data-act="go" data-to="#/flow">${GLOBE}<div><b>Fiber Academy</b><small>AT&amp;T FUTURE FIBER</small></div></div>
<div class="ml">MENU</div><div class="nav">${nav}</div>${side}
<div class="me"><div class="a">${FA_CTX.ini}</div><div><b>${FA_CTX.name}</b><small>${role}</small></div></div></aside>
<div class="main"><div class="top"><div class="srch">${ic("search")}<input placeholder="${mode === "grad" ? "Search your record" : "Search lessons, courses, people"}" disabled></div>
<div class="tr">${chip}<span class="ib" title="${mode === "hol" ? "Reminders are paused for the holiday" : "No new notifications"}">${ic("bell")}</span><span class="av0">${FA_CTX.ini}</span></div></div>
<div class="sc" id="sc"><div class="wrap sx-wrap" id="wrap" data-sx-view="${mode}">${body}</div></div></div></div>
<div class="pbar"><span class="tag">PROTOTYPE</span><span>Scenario: <b>${mode === "grad" ? "Graduated trainee" : "Holiday (Thanksgiving)"}</b> · Today: <b>${today}</b></span><span style="margin-left:auto"></span>
${mode === "grad" && !CONFIG.showHolidays ? "" : `<span class="pb-btn" data-act="go" data-to="#/${mode === "grad" ? "holiday" : "graduated"}">${ic(mode === "grad" ? "sun" : "award")}${mode === "grad" ? "Holiday scenario" : "Graduated scenario"}</span>`}<span class="pb-btn" data-act="go" data-to="#/dashboard">${ic("home")}Normal day</span><span class="pb-btn nx" data-act="go" data-to="#/flow">${ic("map")}Flow map</span></div>`;
  }

  /* =================== HOLIDAY =================== */
  const H_TODAY = new Date(2026, 10, 26);
  function vHoliday() {
    const name = HOLIDAYS[iso(H_TODAY)] || "Holiday";
    let pi = -1, ni = -1; PLAN.forEach((p, i) => { if (p < H_TODAY) pi = i; if (ni < 0 && p > H_TODAY) ni = i; });
    const prev = PLAN[pi], next = PLAN[ni], { w: NW, d: ND } = wdOf(ni), { w: PW, d: PD } = wdOf(pi);
    const away = Math.round((next - H_TODAY) / 864e5), offDays = Math.round((next - prev) / 864e5) - 1;
    const [nt, ndesc, ntake] = DAY_INFO[NW][ND - 1];
    const done = lessonsUpTo(PW, PD).length, overall = Math.round(((PW - 1) * 5 + PD) / 45 * 100);
    const cps = CHECKPOINTS.filter(c => c.week < PW || (c.week === PW && c.day <= PD)).length;
    const rides = FIELD_VISITS.filter(([w, d]) => w < PW || (w === PW && d <= PD)).length;
    const nls = LESSONS.filter(l => l.week === NW && l.day === ND && l.status !== "na");
    const mods = [...new Set(nls.map(l => l.block))].map(b => { const ls = nls.filter(l => l.block === b); return { name: MODULE_NAMES(NW, ND, b), n: ls.length, min: ls.reduce((a, l) => a + l.min, 0), lab: ls.every(l => l.type === "lab") }; });
    const hm = m => m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? " " + (m % 60) + "m" : ""}` : `${m} min`;
    const tl = [`<div class="brk-d done"><small>${DOW[prev.getDay()]} ${prev.getDate()}</small><b>${WD(PW, PD)}</b><span>${ic("check", 12)}Last training day</span></div>`];
    for (let k = 1; k <= offDays; k++) { const d = add(prev, k), h = HOLIDAYS[iso(d)], today = iso(d) === iso(H_TODAY);
      tl.push(`<div class="brk-d ${h ? "hol" : "we"} ${today ? "today" : ""}"><small>${DOW[d.getDay()]} ${d.getDate()}</small><b>${h ? esc(h) : "Weekend"}</b><span>${today ? "Today" : h ? "No training" : "Off"}</span></div>`); }
    tl.push(`<div class="brk-d back"><small>${DOW[next.getDay()]} ${next.getDate()}</small><b>${WD(NW, ND)}</b><span>${ic("next", 12)}Training resumes</span></div>`);
    const upcoming = Object.keys(HOLIDAYS).filter(k => k > iso(next)).map(k => { const d = new Date(k + "T00:00"); return `<div class="row"><div class="ico sx-sun">${ic("sun")}</div><div class="rm"><b>${HOLIDAYS[k]}</b><span>${fd(d)} · no training · your plan moves on to the next working day</span></div></div>`; }).join("");
    const recap = LESSONS.filter(l => l.week === PW && l.day <= PD && l.type === "el" && l.status !== "na").slice(0, 3);
    return `<div class="hd"><div><div class="h1">Happy ${esc(name)}, <em>${FA_CTX.first}</em></div><div class="sub">${fl(H_TODAY)} · No training today · Week ${PW} of 9 is paused and resumes ${fd(next)}</div></div></div>
<div class="sx-hero hol" style="--img:url('img/holiday.jpg')"><div class="sx-hero-in">
  <div class="tmeta"><span class="chipw sx-chip-hol">${ic("sun")}Holiday · ${esc(name)}</span><span class="chipw ghost">Dallas Training Center closed</span></div>
  <h2>No training today — enjoy the break</h2>
  <p>Your plan is paused for ${offDays} days. <b>Nothing is due and nothing will be marked behind</b> while you're off. Reminders and coaching alerts are paused too.</p>
  <div class="sx-back"><div class="sx-cd"><b>${away}</b><span>day${away === 1 ? "" : "s"} until<br>training resumes</span></div><div><div class="lbl" style="margin:0 0 2px">Back on</div><b class="sx-bk">${fl(next)}</b><div class="m small">${WD(NW, ND)} · ${esc(nt)}</div></div></div>
</div></div>
<div class="c">${ct("cal", "Your break at a glance", `${offDays} days off · weekends and holidays are skipped`)}<div class="brk">${tl.join("")}</div></div>
<div class="kgrid">${kcard("mtn", "Program progress", overall + "%", `Week ${PW} of 9 · paused`, overall)}${kcard("book", "Lessons completed", `${done}<small> / ${TOTAL}</small>`, "None behind · nothing due", Math.round(done / TOTAL * 100))}${kcard("shield", "Checkpoints done", `${cps}<small> / 5</small>`, "Next: L1 feedback · Week 6", cps * 20)}${kcard("ride", "Field visits", `${rides}<small> / 5</small>`, "Week 3 complete · dispatch from Week 6", Math.round(rides / 5 * 100))}</div>
<div class="g sx-g2">
  <div class="c sx-next">${ct("next", "When you're back", pill("b", fd(next)))}
    <div class="eyebrow">${WD(NW, ND)} · ${WEEKS[NW - 1].title}</div><div class="h2" style="margin-top:4px">${esc(nt)}</div><p class="sub">${esc(ndesc)}</p>
    <div class="sx-mods">${mods.map((m, i) => `<div class="sx-mod"><span>${i + 1}</span><div><b>${esc(m.name)}</b><small>${m.lab ? "Instructor-led" : m.n + " item" + (m.n > 1 ? "s" : "")} · ≈ ${hm(m.min)}</small></div></div>`).join("")}</div>
    <div class="lbl" style="margin-top:14px">By the end of that day</div>${take(ntake)}
    <div class="sx-foot">${ic("lock", 13)}This day opens on ${fd(next)} — lessons can't be started early.</div></div>
  <div class="g" style="align-content:start">
    <div class="c">${ct("coffee", "Optional while you're off")}<p class="sub" style="margin-top:-4px">Nothing here is required and it doesn't change your progress. If you'd like a quick refresher before ${DOW[next.getDay()]}:</p>
      <div class="rows" style="margin-top:6px">${recap.map(l => `<div class="row"><div class="ico">${ic("eye")}</div><div class="rm"><b>${esc(l.title)}</b><span>Review · ${WD(l.week, l.day)} · ${l.min} min</span></div>${pill("g", "Done")}</div>`).join("")}</div></div>
    <div class="c">${ct("sun", "Coming up: other breaks", "Graduation stays " + fd(PLAN[44]))}<div class="rows">${upcoming}</div></div>
  </div>
</div>
<div class="notice b">${ic("msg")}<span>Your instructor is off until ${fd(next)}. You can still send a question from <b>Coaching &amp; Feedback</b> — it will be answered when training resumes.</span>${go("#/coaching", "Open " + ic("chev"), "xs gh")}</div>`;
  }

  /* =================== GRADUATED =================== */
  /* Demo values. In the portal every number comes from the dashboard `summary` block (API_CHANGES.md §1.5). */
  const G = {
    cert: "FA-2611-0412",
    att: { P: 40, L: 2, A: 1, E: 2 },
    attWeeks: [[5, 0, 0, 0], [4, 1, 0, 0], [5, 0, 0, 0], [3, 0, 1, 1], [5, 0, 0, 0], [4, 1, 0, 0], [5, 0, 0, 0], [4, 0, 0, 1], [5, 0, 0, 0]],
    late: 6,
    /* field days attended: 5 field visits (Week 3) + 11 dispatch days (Weeks 6, 8, 9) — attendance only, no mentor scores */
    rideHours: [6.5, 7, 7.5, 7, 7.5, 7.5, 7, 7.5, 8, 7.5, 7, 8, 8, 7.5, 8, 7.5],
    rideJobs: [2, 2, 3, 3, 3, 3, 3, 4, 4, 3, 4, 4, 4, 4, 4, 4],
    scc: 92, capW: 88, capP: 3.4,
    notes: [["tn", "" + FA_CTX.first + " was one of the most consistent people in the lab — careful, prepared and always helping others. Your testing and documentation are already at field standard.", "Final note · Week 9"],
      ["pr", "Congratulations on graduating. Your instructor and mentor feedback has been shared with me, and I'm looking forward to having you on the team.", "Manager · Jan 8"]]
  };
  const gradDate = () => PLAN[44];
  const attRate = () => { const a = G.att; return Math.round((a.P + a.L) / (a.P + a.L + a.A) * 100); };
  const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
  const sum = a => a.reduce((x, y) => x + y, 0);
  const team = id => TEAM.find(t => t.id === id) || { ini: "?", color: "#0568ae", name: "", role: "" };

  /* ----- small SVG kit ----- */
  function donut(segs, size, thick, center, sub) {
    const r = (size - thick) / 2, cx = size / 2, C = 2 * Math.PI * r, tot = sum(segs.map(s => s.v)) || 1, live = segs.filter(s => s.v > 0), gap = live.length > 1 ? 2 : 0;
    let off = 0; const arcs = live.map(s => { const len = C * s.v / tot, el = `<circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${s.c}" stroke-width="${thick}" stroke-dasharray="${Math.max(.01, len - gap)} ${C}" stroke-dashoffset="${-off}"><title>${esc(s.l)}: ${s.t || s.v}</title></circle>`; off += len; return el; }).join("");
    return `<svg class="sx-donut" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><g transform="rotate(-90 ${cx} ${cx})"><circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="#eef2f6" stroke-width="${thick}"/>${arcs}</g><text x="${cx}" y="${cx + (sub ? 2 : 8)}" text-anchor="middle" class="sx-dc1">${center}</text>${sub ? `<text x="${cx}" y="${cx + 20}" text-anchor="middle" class="sx-dc2">${sub}</text>` : ""}</svg>`;
  }
  function spark(vals, col, w = 120, h = 34) {
    const mn = Math.min(...vals), mx = Math.max(...vals), x = i => 3 + i * (w - 6) / (vals.length - 1), y = v => h - 4 - (mx === mn ? .5 : (v - mn) / (mx - mn)) * (h - 10);
    const d = vals.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" "), gid = "sp" + Math.random().toString(36).slice(2, 7);
    return `<svg class="sx-spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".3"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><path d="${d} L${x(vals.length - 1)},${h} L${x(0)},${h} Z" fill="url(#${gid})"/><path d="${d}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x(vals.length - 1)}" cy="${y(vals[vals.length - 1])}" r="3.2" fill="#fff" stroke="${col}" stroke-width="2"/></svg>`;
  }
  function radar(labels, series, mx) {
    const W = 520, H = 340, cx = W / 2, cy = H / 2 + 2, R = 112, n = labels.length, a = i => -Math.PI / 2 + i * 2 * Math.PI / n, pt = (i, v) => [cx + Math.cos(a(i)) * R * v / mx, cy + Math.sin(a(i)) * R * v / mx];
    const poly = f => labels.map((_, i) => pt(i, f(i)).map(v => v.toFixed(1)).join(",")).join(" ");
    let s = ""; for (let k = 1; k <= mx; k++) s += `<polygon points="${poly(() => k)}" class="sx-rg${k === 3 ? " pass" : ""}"/>`;
    labels.forEach((_, i) => { const p = pt(i, mx); s += `<line x1="${cx}" y1="${cy}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" class="sx-rg"/>`; });
    series.forEach(se => { s += `<polygon points="${poly(i => se.v[i])}" fill="${se.fill}" stroke="${se.c}" stroke-width="2.2" stroke-linejoin="round" ${se.dash ? 'stroke-dasharray="5 4"' : ""}/>`; se.v.forEach((v, i) => { const p = pt(i, v); s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${se.dash ? 3 : 4}" fill="${se.dash ? "#fff" : se.c}" stroke="${se.c}" stroke-width="2"><title>${esc(labels[i])} · ${se.n}: ${v} / ${mx}</title></circle>`; }); });
    labels.forEach((l, i) => { const p = pt(i, mx * 1.2), c = Math.cos(a(i)), anc = c > .3 ? "start" : c < -.3 ? "end" : "middle", words = l.split(" "), lines = []; let cur = ""; words.forEach(w => { if ((cur + " " + w).trim().length > 16 && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }); lines.push(cur);
      s += `<text x="${p[0].toFixed(1)}" y="${(p[1] - (lines.length - 1) * 6 + 4).toFixed(1)}" text-anchor="${anc}" class="sx-rl">${lines.map((t, j) => `<tspan x="${p[0].toFixed(1)}" dy="${j ? 12 : 0}">${esc(t)}</tspan>`).join("")}</text>`; });
    return `<svg viewBox="0 0 ${W} ${H}" class="sx-svg sx-radar">${s}</svg>`;
  }
  function attWeeksChart() {
    const W = 560, H = 262, L = 26, B = 26, T = 14, bw = (W - L - 6) / 9, y = v => T + (1 - v / 5) * (H - T - B), cols = ["#2ca01c", "#e39b2d", "#d64545", "#9aa7b8"], names = ["Present", "Late", "Absent", "Excused"];
    let s = ""; [0, 1, 2, 3, 4, 5].forEach(v => s += `<line x1="${L}" x2="${W - 6}" y1="${y(v)}" y2="${y(v)}" class="sx-grid"/>${v % 5 === 0 ? `<text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" class="sx-ax">${v}</text>` : ""}`);
    G.attWeeks.forEach((wk, i) => { const x0 = L + i * bw + bw * .22, w = bw * .56; let acc = 0;
      wk.forEach((v, k) => { if (!v) return; s += `<rect class="sx-bar" x="${x0}" y="${y(acc + v)}" width="${w}" height="${y(acc) - y(acc + v) - (acc + v < 5 ? 0 : 0)}" fill="${cols[k]}" rx="${acc + v === 5 || acc === 0 ? 5 : 0}"><title>Week ${i + 1} · ${names[k]}: ${v} day${v > 1 ? "s" : ""}</title></rect>`; acc += v; });
      s += `<text x="${x0 + w / 2}" y="${H - 8}" text-anchor="middle" class="sx-ax">W${i + 1}</text>`; });
    return `<svg viewBox="0 0 ${W} ${H}" class="sx-svg">${s}</svg><div class="sx-lg">${names.map((n, k) => `<span><i style="background:${cols[k]}"></i>${n}</span>`).join("")}</div>`;
  }
  function heatmap() {
    const byDay = {}; REQ.forEach(l => { const k = l.week + "-" + l.day; byDay[k] = (byDay[k] || 0) + 1; });
    const mx = Math.max(...Object.values(byDay)), lvl = n => n === 0 ? 0 : n <= mx * .15 ? 1 : n <= mx * .35 ? 2 : n <= mx * .65 ? 3 : 4;
    const rows = WEEKS.map(w => `<div class="hm-row"><span class="hm-w">W${w.n}</span>${[1, 2, 3, 4, 5].map(d => { const t = dayType(w.n, d).type, n = byDay[w.n + "-" + d] || 0, dt = wday(w.n, d), lab = dayType(w.n, d).label;
      const cls = t === "chk" ? "chk" : (t === "ride" || t === "disp") ? "field" : "l" + lvl(n), tip = `${fd(dt)} · ${WD(w.n, d)} · ${t === "chk" ? lab + " (checkpoint)" : (t === "ride" || t === "disp") ? lab + " (field day)" : n + " item" + (n === 1 ? "" : "s") + " completed"}`;
      return `<div class="hm-c ${cls}" title="${esc(tip)}">${t === "chk" ? ic("shield", 13) : (t === "ride" || t === "disp") ? ic("ride", 13) : n ? `<b>${n}</b>` : ""}<small>${fs(dt)}</small></div>`; }).join("")}</div>`).join("");
    return `<div class="hm">${rows}</div><div class="sx-lg hm-lg"><span>Fewer items</span><i class="hm-c l1"></i><i class="hm-c l2"></i><i class="hm-c l3"></i><i class="hm-c l4"></i><span>More</span><span class="hm-sep"></span><i class="hm-c field"></i><span>Field day</span><i class="hm-c chk"></i><span>Checkpoint</span></div>`;
  }
  function bullet(label, sub, val, disp, pass, max, passLabel) {
    const p = val / max * 100, pp = pass / max * 100;
    return `<div class="sx-bul"><div class="sx-bul-h"><div><b>${label}</b><small>${sub}</small></div><strong>${disp}</strong></div><div class="sx-bul-t"><i style="width:${p}%"></i><em style="left:${pp}%" title="${passLabel}"></em></div><div class="sx-bul-f"><span>0</span><span style="left:${pp}%">${passLabel}</span><span>${max === 100 ? "100%" : max}</span></div></div>`;
  }
  const RO_NOTE = `<div class="sx-ro-note">${ic("check", 15)}<span><b>Your record is saved.</b> Everything from your program stays here as view-only — nothing is due and nothing can change.</span></div>`;

  function vGraduated() {
    const gd = gradDate(), start = PLAN[0];
    const learnMin = sum(REQ.map(l => l.min)), labMin = sum(REQ.filter(l => l.type === "lab").map(l => l.min)), selfMin = sum(REQ.filter(l => l.type === "el" || l.type === "doc").map(l => l.min)), pracMin = sum(REQ.filter(l => !["lab", "el", "doc"].includes(l.type)).map(l => l.min));
    const fieldH = sum(G.rideHours), jobs = sum(G.rideJobs), onTime = Math.round((TOTAL - G.late) / TOTAL * 100);
    const FD = [...FIELD_VISITS, ...DISPATCH_DAYS], nFV = FIELD_VISITS.length, nDD = DISPATCH_DAYS.length;
    const hrs = m => Math.round(m / 60);
    const timeSegs = [{ l: "Instructor-led labs", v: hrs(labMin), c: "#0568ae", t: hrs(labMin) + " h" }, { l: "Field days with mentor", v: Math.round(fieldH), c: "#00A8E0", t: Math.round(fieldH) + " h" }, { l: "Self-study & practice", v: hrs(selfMin + pracMin), c: "#7c5cc4", t: hrs(selfMin + pracMin) + " h" }];
    const totalH = sum(timeSegs.map(s => s.v));
    const highlights = [
      ["clock", "Hours of training", `${totalH}<small> h</small>`, "Labs, self-study and field", "b1", spark([12, 30, 52, 90, 128, 160, 190, 240, totalH], "#0568ae")],
      ["ride", "Hours in the field", `${Math.round(fieldH)}<small> h</small>`, `${FD.length} field days · avg ${f1(fieldH / FD.length)} h`, "b2", spark(G.rideHours, "#00A8E0")],
      ["wrench", "Jobs in the field", `${jobs}`, `${f1(jobs / G.rideJobs.length)} per day, rising`, "b3", spark(G.rideJobs, "#7c5cc4")],
      ["clock", "Finished on time", `${onTime}<small>%</small>`, `${TOTAL - G.late} of ${TOTAL} lessons on their day`, "b4", `<div class="sx-hl-meter"><i style="width:${onTime}%"></i></div>`],
      ["ride", "Field visits attended", `${nFV}<small> / ${nFV}</small>`, `Week 3 · plus ${nDD} dispatch days`, "b5", `<div class="sx-hl-meter"><i style="width:100%"></i></div>`],
      ["shield", "Safety check", `${G.scc}<small>%</small>`, "Pass mark 80%", "b6", `<div class="sx-hl-meter g"><i style="width:${G.scc}%"></i><em style="left:80%"></em></div>`]
    ].map(([i, k, v, f, cls, viz]) => `<div class="sx-hl ${cls}"><div class="sx-hl-top"><span class="sx-hl-ic">${ic(i)}</span><span>${k}</span></div><div class="sx-hl-v">${v}</div><div class="sx-hl-f">${f}</div><div class="sx-hl-viz">${viz}</div></div>`).join("");

    const MS = [[1, 1, "flag", "Program start", "Joined " + FA_CTX.cohort + ""], [1, 5, "ladder", "Climb practical", "Passed in the pole yard"], [3, 1, "ride", "First field visit", "With Rob Castillo"], [3, 4, "shield", "Safety check", G.scc + "% · passed"], [5, 5, "bolt", "Install training", "Weeks 4–5 complete"], [6, 2, "route", "First dispatch day", "With Rob Castillo"], [7, 5, "award", "Capstone", G.capW + "% · passed"], [8, 1, "star", "Leading installs", "Weeks 8–9"], [9, 5, "trophy", "Graduated", fs(PLAN[44])]];
    const track = `<div class="ms"><div class="ms-line"><i></i></div>${WEEKS.map((w, i) => `<span class="ms-wk" style="left:${(i * 5 + 2) / 44 * 100}%">W${w.n}</span>`).join("")}${MS.map(([w, d, i, t, s], k) => { const idx = (w - 1) * 5 + d - 1; return `<div class="ms-p ${k % 2 ? "dn" : "up"} ${i === "trophy" ? "fin" : ""} ${k === 0 ? "first" : k === MS.length - 1 ? "last" : ""}" style="left:${idx / 44 * 100}%"><span class="ms-dot">${ic(i === "flag" ? "mtn" : i, 14)}</span><div class="ms-t"><b>${t}</b><small>${s}</small><em>${fs(wday(w, d))}</em></div></div>`; }).join("")}</div>`;

    const BADGES = [["ladder", "Climbing at height", "Week 1", "#0568ae,#00A8E0"], ["shield", "Safety certified", "Week 3 · " + G.scc + "%", "#1f8a3b,#2ca01c"], ["bolt", "Fiber installation", "Weeks 4–5", "#7c5cc4,#a98ae6"], ["route", "Field dispatch", "Week 6", "#00879f,#00c2d6"], ["wrench", "Fiber repair", "Week 7 · Capstone", "#c2541d,#f08a3c"], ["trophy", "Leads installs solo", "Weeks 8–9", "#b98900,#ffc93c"]];
    const badges = BADGES.map(([i, t, s, g]) => `<div class="sx-bdg"><div class="sx-bdg-m" style="--g:linear-gradient(140deg,${g})">${ic(i, 26)}</div><b>${t}</b><small>${s}</small></div>`).join("");

    const reqs = [["All lessons & labs", `${TOTAL} / ${TOTAL}`], ["Safety check ≥ 80% · one attempt", G.scc + "%"], ["Field visits attended", `${nFV} / ${nFV}`], ["L1 feedback sent", "3 of 3"], ["Capstone passed", G.capW + "%"], ["Attendance ≥ target", attRate() + "%"]];
    const a = G.att, attSegs = [{ l: "Present", v: a.P, c: "#2ca01c" }, { l: "Late", v: a.L, c: "#e39b2d" }, { l: "Absent", v: a.A, c: "#d64545" }, { l: "Excused", v: a.E, c: "#9aa7b8" }];

    return `
<div class="sx-hero grad" style="--img:url('img/graduation.jpg')"><div class="sx-confetti">${Array.from({ length: 18 }, (_, i) => `<i style="left:${48 + (i * 29) % 50}%;animation-delay:${(i % 6) * .35}s;background:${["#ffd77a", "#7fd3f7", "#ffffff", "#ffb45e"][i % 4]}"></i>`).join("")}</div><div class="sx-hero-in">
  <div class="tmeta"><span class="chipw sx-chip-grad">${ic("trophy")}Graduated · ${fd(gd)}</span><span class="chipw ghost">Class of Jan 2027 · ${FA_CTX.cohortFull}</span></div>
  <h2>Congratulations, ${FA_CTX.first} —<br>you're a certified Fiber Technician</h2>
  <p>Nine weeks, ${totalH} hours of training and ${FD.length} days in the field. You completed Reimagined New Hire Training and every certification requirement.</p>
  <div class="tcta">${sx("certpdf", ic("dl") + "Download certificate")}${go("#/graduated/certificate", ic("eye") + "View certificate", "gh sx-ghw")}${sx("recordcsv", ic("file") + "Learning record (CSV)", "gh sx-ghw")}</div>
  <div class="sx-hstats">${[["9 / 9", "weeks complete"], [`${TOTAL}`, "lessons & labs"], ["5 / 5", "checkpoints passed"], [attRate() + "%", "attendance"]].map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("")}</div>
</div></div>
${RO_NOTE}
<div class="sx-hls">${highlights}</div>
<div class="c sx-pad">${ct("mtn", "Your 9-week journey", `${fs(start)}, ${start.getFullYear()} → ${fs(gd)}, ${gd.getFullYear()} · 45 training days`)}${track}</div>
<div class="g sx-g2b">
  <div class="c">${ct("grid", "Learning activity", "Items completed on each training day")}${heatmap()}</div>
  <div class="c">${ct("clock", "Where your time went", totalH + " hours in total")}<div class="sx-time">${donut(timeSegs, 176, 22, totalH + "h", "TOTAL")}<div class="sx-tl">${timeSegs.map(s => `<div><i style="background:${s.c}"></i><span>${s.l}</span><b>${s.t}</b><em>${Math.round(s.v / totalH * 100)}%</em></div>`).join("")}</div></div></div>
</div>
<div class="g sx-g2b">
  <div class="c">${ct("cal", "Attendance by week", pill("g", attRate() + "% overall"))}${attWeeksChart()}</div>
  <div class="c">${ct("users", "Attendance overall", "Target 90%")}<div class="sx-att">${donut(attSegs, 150, 18, attRate() + "%", "ATTENDED")}<div class="sx-tl">${attSegs.map(s => `<div><i style="background:${s.c}"></i><span>${s.l}</span><b>${s.v} day${s.v === 1 ? "" : "s"}</b></div>`).join("")}</div></div><div class="sx-att-x"><div><b>24 days</b><span>Longest attendance streak</span></div><div><b>${Math.round(a.P / (a.P + a.L) * 100)}%</b><span>Arrived on time</span></div><div><b>0</b><span>Absences after Week 4</span></div></div><p class="sx-cap">Excused days don't count against the rate.</p></div>
</div>
<div class="c">${ct("shield", "Assessment results", pill("g", "All passed"))}<div class="sx-buls">
  ${bullet("Safety Competency Check", "Exam · Week 3", G.scc, G.scc + "%", 80, 100, "Pass 80%")}
  ${bullet("Capstone · written", "Exam · Week 7", G.capW, G.capW + "%", 80, 100, "Pass 80%")}
  ${bullet("Capstone · practical", "Rubric 1–4 · Week 7", G.capP, G.capP + " / 4", 2.5, 4, "Pass 2.5")}
</div></div>
<div class="c">${ct("ride", "Your time in the field", "Attendance · mentor Rob Castillo")}<div class="sx-mini3">${[["ride", `${nFV} / ${nFV}`, "Field visits · Week 3"], ["route", `${nDD} / ${nDD}`, "Dispatch days · Weeks 6, 8, 9"], ["clock", f1(fieldH / FD.length) + " h", "Avg per field day"]].map(([i, v, l]) => `<div><span>${ic(i, 16)}</span><b>${v}</b><small>${l}</small></div>`).join("")}</div></div>
<div class="c">${ct("award", "Skills you earned", `${BADGES.length} badges`)}<div class="sx-bdgs">${badges}</div></div>
<div class="g sx-g2b">
  <div class="c">${ct("quote", "What your team said")}<div class="sx-quotes">${G.notes.map(([id, t, s]) => { const p = team(id); return `<div class="sx-q"><p>“${esc(t)}”</p><div><span class="sx-qa" style="background:${p.color}">${p.ini}</span><b>${esc(p.name)}</b><small>${esc(p.role)} · ${s}</small></div></div>`; }).join("")}</div></div>
  <div class="c">${ct("check", "Certification requirements", pill("g", "6 of 6 met"))}<div class="sx-reqs">${reqs.map(([t, v]) => `<div><span class="st done">${ic("check")}</span><b>${t}</b><em>${v}</em></div>`).join("")}</div></div>
</div>
<div class="g sx-g3">
  <div class="c sx-link" data-act="go" data-to="#/graduated/record"><span class="ico">${ic("file")}</span><div><b>Learning record</b><small>Every week, checkpoint and ride</small></div>${ic("chev", 16)}</div>
  <div class="c sx-link" data-act="go" data-to="#/graduated/certificate"><span class="ico">${ic("award")}</span><div><b>Certificate</b><small>${G.cert} · issued ${fs(gd)}</small></div>${ic("chev", 16)}</div>
  <div class="c sx-link" data-act="go" data-to="#/graduated/record"><span class="ico">${ic("msg")}</span><div><b>Coaching notes</b><small>Notes from your instructor</small></div>${ic("chev", 16)}</div>
</div>`;
  }
  function vRecord() {
    const gd = gradDate(), rides = [...FIELD_VISITS, ...DISPATCH_DAYS];
    const wkAtt = G.attWeeks.map(w => { const at = w[0] + w[1], base = at + w[2]; return base ? Math.round(at / base * 100) : 100; });
    const cps = [["Safety Competency Check", "Exam · Week 3 · one attempt", G.scc + "%"], ["L1 feedback", "Week 6", "Sent"], ["Capstone", "Written + practical · Week 7", G.capW + "% · " + G.capP + " / 4"], ["L1 feedback", "Week 8", "Sent"], ["L1 feedback", "Week 9", "Sent"]];
    const notes = [["tn", "Final note", "Week 9", G.notes[0][1]], ["tn", "Capstone feedback", "Week 7", "Strong practical — your test & turn-up was clean and well documented."], ["tn", "Field week check-in", "Week 6", "Good start on your dispatch days. Keep asking your mentor questions on every job."]];
    return `<div class="hd"><div><div class="h1">Learning record</div><div class="sub">Your complete program record · graduated ${fl(gd)}</div></div><div class="r">${sx("recordcsv", ic("dl") + "Download CSV", "gh")}${sx("certpdf", ic("award") + "Certificate (PDF)")}</div></div>
${RO_NOTE}
<div class="g sx-g2b"><div class="c">${ct("cal", "Week by week")}<div class="rows">${WEEKS.map((w, i) => `<div class="row"><span class="st done">${ic("check")}</span><div class="rm"><b>Week ${w.n} · ${w.title}</b><span>${fs(PLAN[i * 5])} – ${fs(PLAN[i * 5 + 4])} · attendance ${wkAtt[i]}%</span></div><div style="width:90px">${bar(100)}</div></div>`).join("")}</div></div>
<div class="g" style="align-content:start"><div class="c">${ct("shield", "Checkpoints")}<div class="rows">${cps.map(c => `<div class="row"><span class="st done">${ic("check")}</span><div class="rm"><b>${c[0]}</b><span>${c[1]}</span></div>${pill("g", c[2])}</div>`).join("")}</div></div>
<div class="c">${ct("msg", "Coaching notes", "From your instructor · view-only")}<div class="rows">${notes.map(([id, t, s, x]) => { const p = team(id); return `<div class="row"><span class="sx-qa" style="background:${p.color}">${p.ini}</span><div class="rm"><b>${t} · ${esc(p.name)}</b><span>${s} · ${esc(x)}</span></div></div>`; }).join("")}</div></div></div></div>
<div class="c">${ct("ride", "Field days attended", `${FIELD_VISITS.length} field visits · ${DISPATCH_DAYS.length} dispatch days · mentor Rob Castillo`)}<div class="tw"><table><tr><th>#</th><th>Day</th><th>Date</th><th>Type</th><th>Hours</th><th>Jobs</th><th>Attendance</th></tr>${rides.map(([w, d], i) => `<tr><td class="m">${i + 1}</td><td><b>${WD(w, d)}</b></td><td>${fd(wday(w, d))}</td><td>${w === 3 ? "Field visit" : "Dispatch"}</td><td>${G.rideHours[i]} h</td><td>${G.rideJobs[i]}</td><td>${pill("g", "Attended")}</td></tr>`).join("")}</table></div></div>
<div class="note">Certificate ${G.cert}. This record is view-only. For corrections, contact your manager.</div>`;
  }
  function certHTML() {
    const gd = gradDate();
    return `<div class="sx-cert"><div class="sx-cert-in">
  <div class="sx-cert-top">${GLOBE}<div><b>Fiber Academy</b><small>AT&amp;T FUTURE FIBER</small></div></div>
  <div class="sx-cert-k">Certificate of Completion</div>
  <div class="sx-cert-p">This certifies that</div>
  <div class="sx-cert-name">${FA_CTX.name}</div>
  <div class="sx-cert-p">has successfully completed the</div>
  <div class="sx-cert-prog">Reimagined New Hire Training · Fiber Technician</div>
  <div class="sx-cert-p">a 9-week program of classroom, lab and field training, including five field visits, the Safety Competency Check and the Capstone.</div>
  <div class="sx-cert-meta"><div><b>${fl(gd)}</b><span>Date of completion</span></div><div class="sx-seal">${ic("award", 34)}<small>CERTIFIED</small></div><div><b>${FA_CTX.cohortFull}</b><span>Cohort</span></div></div>
  <div class="sx-cert-sign"><div><i>${FA_CTX.coach}</i><span>Instructor</span></div><div><i>Rob Castillo</i><span>Field mentor</span></div></div>
  <div class="sx-cert-id">Certificate ID ${G.cert}</div>
</div></div>`;
  }
  function vCertificate() {
    const gd = gradDate();
    return `<div class="hd"><div><div class="h1">Certificate</div><div class="sub">Issued ${fl(gd)} · ${G.cert}</div></div><div class="r">${sx("certpdf", ic("dl") + "Download PDF")}</div></div>
<div class="c sx-cert-wrap">${certHTML()}</div>
<div class="note"><b>Tip:</b> “Download PDF” opens your browser's print window — choose <b>Save as PDF</b>. In the live portal the certificate PDF is generated by the server.</div>`;
  }

  /* ---------- routing ---------- */
  const ROUTES = { "#/holiday": ["hol", "Dashboard", vHoliday], "#/graduated": ["grad", "Dashboard", vGraduated], "#/graduated/record": ["grad", "Learning record", vRecord], "#/graduated/certificate": ["grad", "Certificate", vCertificate] };
  let busy = false;
  function draw() {
    const r = ROUTES[location.hash];
    if (r) {
      if (root.querySelector("[data-sx-view]") && root.dataset.sxHash === location.hash) return;
      busy = true; root.innerHTML = shell(r[0], r[1], r[2]()); root.dataset.sxHash = location.hash; busy = false;
      document.body.classList.remove("dark"); const sc = document.getElementById("sc"); if (sc) sc.scrollTop = 0; return;
    }
    root.dataset.sxHash = "";
    if (location.hash === "#/flow" || location.hash === "") addFlowCards();
  }
  function addFlowCards() {
    const g = document.querySelector(".flowgrid"); if (!g || g.querySelector(".sx-fs")) return;
    const n = g.children.length;
    g.insertAdjacentHTML("beforeend", `${CONFIG.showHolidays ? `<div class="fstep sx-fs" data-act="go" data-to="#/holiday"><div class="n">${n + 1}</div><b>Holiday day</b><span>What a trainee sees on Thanksgiving: plan paused, back-on date, nothing due</span></div>` : ""}<div class="fstep sx-fs" data-act="go" data-to="#/graduated"><div class="n">${n + (CONFIG.showHolidays ? 2 : 1)}</div><b>Graduated</b><span>Celebration, results, charts, badges and certificate download (view-only)</span></div>`);
  }
  new MutationObserver(() => { if (!busy) draw(); }).observe(root, { childList: true });
  window.addEventListener("hashchange", draw);

  /* ---------- actions (view-only: downloads only) ---------- */
  function toast(msg) { let t = document.getElementById("toasts"); if (!t) { t = document.createElement("div"); t.id = "toasts"; t.className = "toasts"; document.body.appendChild(t); } const e = document.createElement("div"); e.className = "toast"; e.innerHTML = ic("check") + `<span>${msg}</span>`; t.appendChild(e); setTimeout(() => e.remove(), 3200); }
  function certPdf() {
    let p = document.getElementById("certprint"); if (p) p.remove();
    p = document.createElement("div"); p.id = "certprint"; p.innerHTML = certHTML(); document.body.appendChild(p);
    document.body.classList.add("printcert"); toast("Choose “Save as PDF” in the print window.");
    const done = () => { document.body.classList.remove("printcert"); const x = document.getElementById("certprint"); if (x) x.remove(); window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done); setTimeout(() => window.print(), 250);
  }
  function recordCsv() {
    const gd = gradDate(), rows = [["Fiber Academy · learning record"], ["Trainee", "" + FA_CTX.name + ""], ["Cohort", "" + FA_CTX.cohortFull + ""], ["Status", "Graduated " + fl(gd)], ["Certificate", G.cert], [], ["Week", "Title", "Present", "Late", "Absent", "Excused", "Status"], ...WEEKS.map((w, i) => [w.n, w.title, ...G.attWeeks[i], "Complete"]), [], ["Assessment", "Result", "Status"], ["Safety Competency Check", G.scc + "%", "Passed"], ["Capstone written", G.capW + "%", "Passed"], ["Capstone practical", G.capP + " / 4", "Passed"], [], ["Field day", "Type", "Attendance"], ...[...FIELD_VISITS, ...DISPATCH_DAYS].map(([w, d]) => [WD(w, d), w === 3 ? "Field visit" : "Dispatch", "Attended"])];
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\r\n")], { type: "text/csv" })); a.download = "fiber-academy-learning-record.csv"; document.body.appendChild(a); a.click(); a.remove();
    toast("Learning record downloaded.");
  }
  document.addEventListener("click", e => { const t = e.target.closest("[data-sx]"); if (!t) return; e.preventDefault(); if (t.dataset.sx === "certpdf") certPdf(); if (t.dataset.sx === "recordcsv") recordCsv(); });
  draw();
})();
