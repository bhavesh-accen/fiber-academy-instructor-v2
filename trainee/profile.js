/* ===== Fiber Academy · Trainee prototype · profile popup =====
   Click the avatar in the top bar or the profile card in the sidebar → "My profile".
   View → Edit → Save. The email is fixed (managed by AT&T); program details are managed by the training team.
   The profile photo can be uploaded (JPG/PNG/WebP ≤ 5 MB, cropped to a square) or removed.
   Works on every screen, including #/holiday and #/graduated. Prototype storage: this browser (localStorage).
   In the portal: GET/PATCH …/profile and PUT/DELETE …/profile/photo (see API_V2_Trainee_Profile.md).
   Load order: … app.js → states.js → profile.js                                                   */
(function () {
  "use strict";
  const KEY = "fa-profile-v1" + FA_CTX.storeSuffix, EMAIL = FA_CTX.mode === "cohort" ? "dane.johnson@att.com" : "", MAX_MB = 5, TYPES = ["image/jpeg", "image/png", "image/webp"];
  const DEF = { first: FA_CTX.first, last: FA_CTX.last, preferred: "", pronouns: "", phone: FA_CTX.mode === "cohort" ? "(214) 555-0142" : "", emergName: FA_CTX.emerg, emergPhone: FA_CTX.mode === "cohort" ? "(214) 555-0187" : "", about: "", photo: null, updatedAt: null };
  const I = {
    x: '<path d="M6 6l12 12M18 6L6 18"/>', cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>', heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>', check: '<path d="M5 12l5 5 9-11"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2.5"/><path d="M14 10h4M14 14h3"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.3.2 4 1.8 4.5 4.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>', warn: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.1"/>', up: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>'
  };
  const ic = (n, s) => `<svg ${s ? `width="${s}" height="${s}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${I[n] || ""}</svg>`;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const load = () => { try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { return Object.assign({}, DEF); } };
  const store = p => { try { localStorage.setItem(KEY, JSON.stringify(p)); return true; } catch (e) { return false; } };
  const initials = p => ((p.preferred || p.first || "?")[0] + (p.last || "")[0] || "").toUpperCase();
  const display = p => `${(p.preferred || p.first).trim()} ${p.last.trim()}`.trim();
  const graduated = () => /^#\/graduated/.test(location.hash);
  const team = id => (typeof TEAM !== "undefined" && TEAM.find(t => t.id === id)) || null;

  let S = null; // { mode: "view"|"edit", draft, errors, confirm, photoMsg }

  /* ---------- avatars everywhere ---------- */
  function apply() {
    const p = load(), ini = initials(p), name = display(p);
    document.querySelectorAll("#root .av0, #root .me .a").forEach(el => {
      el.innerHTML = p.photo ? `<img src="${p.photo}" alt="">` : esc(ini);
      el.classList.toggle("pf-has", !!p.photo);
      el.setAttribute("role", "button"); el.setAttribute("tabindex", "0"); el.setAttribute("aria-label", "View profile"); el.title = "View profile";
    });
    document.querySelectorAll("#root .me").forEach(el => { el.classList.add("pf-trigger"); el.title = "View profile"; const b = el.querySelector("b"); if (b && b.textContent !== name) b.textContent = name; });
  }

  /* ---------- popup ---------- */
  const avatar = (p, size) => `<div class="pf-av" style="width:${size}px;height:${size}px">${p.photo ? `<img src="${p.photo}" alt="Profile photo">` : `<span>${esc(initials(p))}</span>`}</div>`;
  function field(k, label, opt = {}) {
    const v = S.draft[k] || "", err = S.errors[k];
    const input = opt.area ? `<textarea id="pf-${k}" data-pf-f="${k}" rows="3" maxlength="${opt.max}" placeholder="${esc(opt.ph || "")}">${esc(v)}</textarea>`
      : opt.select ? `<select id="pf-${k}" data-pf-f="${k}">${opt.select.map(o => `<option value="${esc(o)}" ${o === v ? "selected" : ""}>${o || "Prefer not to say"}</option>`).join("")}</select>`
      : `<input id="pf-${k}" data-pf-f="${k}" value="${esc(v)}" maxlength="${opt.max || 50}" ${opt.type ? `type="${opt.type}"` : ""} placeholder="${esc(opt.ph || "")}" autocomplete="${opt.ac || "off"}">`;
    return `<label class="pf-fld ${err ? "err" : ""} ${opt.wide ? "wide" : ""}" for="pf-${k}"><span>${label}${opt.req ? ' <i>*</i>' : ""}</span>${input}${err ? `<em>${ic("warn", 12)}${err}</em>` : opt.hint ? `<small>${opt.hint}</small>` : ""}${opt.area ? `<small class="pf-cnt">${v.length} / ${opt.max}</small>` : ""}</label>`;
  }
  const vrow = (i, label, value, muted) => `<div class="pf-vr"><span class="pf-vi">${ic(i, 15)}</span><div><small>${label}</small><b class="${muted ? "mut" : ""}">${value}</b></div></div>`;

  function body() {
    const p = load(), d = S.draft, edit = S.mode === "edit", shown = edit ? d : p;
    const tn = team("tn"), rc = team("rc"), pr = team("pr");
    const head = `<div class="pf-head"><div class="pf-bg"></div><span class="pf-x" data-pf="close" title="Close">${ic("x", 18)}</span>
  <div class="pf-id"><div class="pf-avw">${avatar(shown, 96)}<label class="pf-cam" for="pf-file" title="Change photo">${ic("cam", 16)}</label></div>
    <div class="pf-nm"><h3>${esc(display(shown)) || "Your name"}</h3><div class="pf-tags"><span class="pf-tag ${graduated() ? "gold" : ""}">${graduated() ? "Graduate · Certified Fiber Technician" : "Trainee"}</span><span class="pf-tag soft">${FA_CTX.cohortFull}</span>${shown.pronouns ? `<span class="pf-tag soft">${esc(shown.pronouns)}</span>` : ""}</div>
      <div class="pf-mail">${ic("mail", 14)}<span>${EMAIL}</span><span class="pf-lock" title="Your email is managed by AT&T and can't be changed here">${ic("lock", 12)}Can't be changed</span></div></div></div>
  <input type="file" id="pf-file" accept="${TYPES.join(",")}" hidden></div>`;
    const photoBar = edit ? `<div class="pf-photo"><div><b>Profile photo</b><small>JPG, PNG or WebP · up to ${MAX_MB} MB · we'll crop it to a square</small>${S.photoMsg ? `<em class="${S.photoMsg[0]}">${S.photoMsg[1]}</em>` : ""}</div><label class="btn xs gh" for="pf-file">${ic("up", 13)}${d.photo ? "Change photo" : "Upload photo"}</label>${d.photo ? `<span class="btn xs gh pf-danger" data-pf="rmphoto">${ic("trash", 13)}Remove</span>` : ""}</div>` : "";
    const program = `<div class="pf-sec"><div class="pf-st">${ic("id", 15)}Program details<span>Managed by your training team</span></div><div class="pf-grid ro">
  ${vrow("id", "Employee ID", "E407919")}${vrow("cal", "Program", "Reimagined New Hire Training")}${vrow("cal", graduated() ? "Graduated" : "Started", graduated() ? "Fri, Jan 8 2027" : "Mon, Nov 2 2026")}
  ${vrow("users", "Instructor", tn ? tn.name : "—")}${vrow("users", "Field mentor", rc ? rc.name : "—")}${vrow("users", "Manager", pr ? pr.name : "—")}</div></div>`;
    let main;
    if (!edit) {
      main = `<div class="pf-sec"><div class="pf-st">${ic("user", 15)}About you</div><div class="pf-grid">
  ${vrow("user", "Full name", esc(`${p.first} ${p.last}`))}${vrow("user", "Preferred name", p.preferred ? esc(p.preferred) : "Not set", !p.preferred)}${vrow("user", "Pronouns", p.pronouns ? esc(p.pronouns) : "Not set", !p.pronouns)}
  ${vrow("phone", "Mobile phone", p.phone ? esc(p.phone) : "Not set", !p.phone)}${vrow("mail", "Email", EMAIL + ` <span class="pf-lk">${ic("lock", 11)}</span>`)}</div>
  ${p.about ? `<p class="pf-about">${esc(p.about)}</p>` : ""}</div>
  <div class="pf-sec"><div class="pf-st">${ic("heart", 15)}Emergency contact<span>Only used by your training team in an emergency</span></div><div class="pf-grid">
  ${vrow("user", "Name", p.emergName ? esc(p.emergName) : "Not set", !p.emergName)}${vrow("phone", "Phone", p.emergPhone ? esc(p.emergPhone) : "Not set", !p.emergPhone)}</div></div>${program}`;
    } else {
      main = `${photoBar}<div class="pf-sec"><div class="pf-st">${ic("user", 15)}About you</div><div class="pf-form">
  ${field("first", "First name", { req: true, ac: "given-name" })}${field("last", "Last name", { req: true, ac: "family-name" })}
  ${field("preferred", "Preferred name", { hint: "Shown across the portal instead of your first name", ph: "e.g. " + FA_CTX.ini + "" })}${field("pronouns", "Pronouns", { select: ["", "he/him", "she/her", "they/them"] })}
  ${field("phone", "Mobile phone", { type: "tel", ac: "tel", ph: "(214) 555-0100" })}
  <label class="pf-fld ro"><span>Email</span><div class="pf-roin">${ic("lock", 13)}${EMAIL}</div><small>Managed by AT&amp;T — contact your manager if it's wrong.</small></label>
  ${field("about", "About me", { area: true, max: 300, wide: true, ph: "A line or two your instructor and cohort will see" })}</div></div>
  <div class="pf-sec"><div class="pf-st">${ic("heart", 15)}Emergency contact</div><div class="pf-form">${field("emergName", "Contact name", { max: 80 })}${field("emergPhone", "Contact phone", { type: "tel", ph: "(214) 555-0100" })}</div></div>${program}`;
    }
    const foot = S.confirm
      ? `<div class="pf-foot warn"><span>${ic("warn", 15)}You have unsaved changes.</span><span class="btn xs gh" data-pf="keep">Keep editing</span><span class="btn xs pf-dbtn" data-pf="discard">Discard</span></div>`
      : edit ? `<div class="pf-foot"><small>${p.updatedAt ? "Last updated " + new Date(p.updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : ""}</small><span class="btn gh" data-pf="cancel">Cancel</span><span class="btn" data-pf="save">${ic("check", 14)}Save changes</span></div>`
      : `<div class="pf-foot"><small>${ic("info", 13)}Your instructor, mentor and manager can see your name, photo and phone.</small><span class="btn" data-pf="edit">${ic("edit", 14)}Edit profile</span></div>`;
    return head + `<div class="pf-body">${main}</div>` + foot;
  }
  function draw(focus) {
    let o = document.getElementById("pfovl");
    if (!o) { o = document.createElement("div"); o.id = "pfovl"; o.className = "pf-ovl"; o.innerHTML = `<div class="pf-modal" role="dialog" aria-modal="true" aria-label="My profile"></div>`; document.body.appendChild(o); }
    const m = o.querySelector(".pf-modal"), sc = m.querySelector(".pf-body"), top = sc ? sc.scrollTop : 0;
    m.innerHTML = body(); m.classList.toggle("editing", S.mode === "edit");
    const nb = m.querySelector(".pf-body"); if (nb) nb.scrollTop = top;
    if (focus) { const f = m.querySelector(focus); if (f) f.focus(); }
  }
  function open(mode) { S = { mode: mode || "view", draft: load(), errors: {}, confirm: false, photoMsg: null }; draw(); }
  function close(force) {
    if (!S) return;
    if (!force && S.mode === "edit" && dirty()) { S.confirm = true; return draw(); }
    const o = document.getElementById("pfovl"); if (o) o.remove(); S = null;
  }
  const FIELDS = ["first", "last", "preferred", "pronouns", "phone", "emergName", "emergPhone", "about", "photo"];
  const dirty = () => { const p = load(); return FIELDS.some(k => (p[k] || "") !== (S.draft[k] || "")); };
  function validate(d) {
    const e = {}, nameRe = /^[A-Za-zÀ-ÖØ-öø-ÿ' .-]+$/, phoneRe = /^[+()0-9 .-]{7,20}$/;
    ["first", "last"].forEach(k => { const v = (d[k] || "").trim(); if (!v) e[k] = "Required"; else if (!nameRe.test(v)) e[k] = "Letters, spaces, apostrophes and hyphens only"; });
    if (d.preferred && !nameRe.test(d.preferred.trim())) e.preferred = "Letters, spaces, apostrophes and hyphens only";
    ["phone", "emergPhone"].forEach(k => { const v = (d[k] || "").trim(); if (v && (!phoneRe.test(v) || v.replace(/\D/g, "").length < 7)) e[k] = "Enter a valid phone number"; });
    if (d.emergPhone && !d.emergName) e.emergName = "Add a name for this number";
    if ((d.about || "").length > 300) e.about = "Keep it under 300 characters";
    return e;
  }
  function save() {
    const d = Object.assign({}, S.draft); FIELDS.forEach(k => { if (typeof d[k] === "string") d[k] = d[k].trim(); });
    S.errors = validate(d);
    if (Object.keys(S.errors).length) { draw(); const f = document.querySelector(".pf-fld.err input, .pf-fld.err textarea"); if (f) f.focus(); return; }
    d.updatedAt = new Date().toISOString();
    if (!store(d)) { S.photoMsg = ["bad", "Couldn't save — the photo may be too large for this browser. Try a smaller one."]; return draw(); }
    S.mode = "view"; S.draft = load(); S.errors = {}; S.photoMsg = null; draw(); apply(); toast("Profile updated.");
  }
  function pickPhoto(file) {
    if (!file) return;
    if (TYPES.indexOf(file.type) < 0) { S.photoMsg = ["bad", "Use a JPG, PNG or WebP image."]; return draw(); }
    if (file.size > MAX_MB * 1024 * 1024) { S.photoMsg = ["bad", `That file is ${(file.size / 1048576).toFixed(1)} MB — the limit is ${MAX_MB} MB.`]; return draw(); }
    const r = new FileReader();
    r.onload = () => { const img = new Image(); img.onload = () => {
      if (img.width < 96 || img.height < 96) { S.photoMsg = ["bad", "That image is too small — use one at least 96 × 96 pixels."]; return draw(); }
      const s = Math.min(img.width, img.height), c = document.createElement("canvas"); c.width = c.height = 320;
      c.getContext("2d").drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 320, 320);
      if (S.mode !== "edit") S.mode = "edit";
      S.draft.photo = c.toDataURL("image/jpeg", 0.88); S.photoMsg = ["ok", "New photo ready — save to keep it."]; draw();
    }; img.onerror = () => { S.photoMsg = ["bad", "We couldn't read that image. Try another file."]; draw(); }; img.src = r.result; };
    r.readAsDataURL(file);
  }
  function toast(msg) { let t = document.getElementById("toasts"); if (!t) { t = document.createElement("div"); t.id = "toasts"; t.className = "toasts"; document.body.appendChild(t); } const e = document.createElement("div"); e.className = "toast"; e.innerHTML = ic("check") + `<span>${msg}</span>`; t.appendChild(e); setTimeout(() => e.remove(), 3200); }

  /* ---------- events (window capture runs before app.js's document handlers) ---------- */
  window.addEventListener("click", e => {
    const inPop = e.target.closest && e.target.closest("#pfovl");
    if (inPop) {
      e.stopPropagation();
      if (e.target.id === "pfovl") return close();
      const a = e.target.closest("[data-pf]"); if (!a) return;
      e.preventDefault();
      const act = a.dataset.pf;
      if (act === "close" || act === "cancel") close();
      else if (act === "edit") { S.mode = "edit"; S.draft = load(); S.errors = {}; draw("#pf-first"); }
      else if (act === "save") save();
      else if (act === "rmphoto") { S.draft.photo = null; S.photoMsg = ["ok", "Photo removed — save to confirm."]; draw(); }
      else if (act === "keep") { S.confirm = false; draw(); }
      else if (act === "discard") close(true);
      return;
    }
    const trg = e.target.closest && e.target.closest("#root .av0, #root .me");
    if (trg) { e.preventDefault(); e.stopPropagation(); open(); }
  }, true);
  window.addEventListener("keydown", e => {
    if (S && e.key === "Escape") { e.stopPropagation(); close(); return; }
    if (!S && (e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest("#root .av0, #root .me .a")) { e.preventDefault(); e.stopPropagation(); open(); }
  }, true);
  window.addEventListener("input", e => {
    if (!S || !e.target.dataset || !e.target.dataset.pfF) return;
    e.stopPropagation();
    const k = e.target.dataset.pfF; S.draft[k] = e.target.value; if (S.errors[k]) { delete S.errors[k]; e.target.closest(".pf-fld").classList.remove("err"); const em = e.target.closest(".pf-fld").querySelector("em"); if (em) em.remove(); }
    if (k === "about") { const c = e.target.closest(".pf-fld").querySelector(".pf-cnt"); if (c) c.textContent = `${e.target.value.length} / 300`; }
    if (["first", "last", "preferred"].includes(k)) { const h = document.querySelector(".pf-nm h3"); if (h) h.textContent = display(S.draft) || "Your name"; }
  }, true);
  window.addEventListener("change", e => {
    if (!S) return;
    if (e.target.id === "pf-file") { e.stopPropagation(); pickPhoto(e.target.files && e.target.files[0]); e.target.value = ""; }
    else if (e.target.dataset && e.target.dataset.pfF) { S.draft[e.target.dataset.pfF] = e.target.value; }
  }, true);

  const root = document.getElementById("root");
  if (root) new MutationObserver(apply).observe(root, { childList: true });
  window.FAProfile = { apply, open, close };
  apply();
})();
