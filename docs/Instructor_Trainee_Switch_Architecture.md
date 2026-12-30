# Instructor ⇄ Trainee switch — design and architecture plan

**Status:** v1.3, refined proposal for team review, now with a build brief for the coding agent (§14) and the API contract (`17_Persona_Switch_Upskilling.md`). The PRD is a reference, not a constraint: where it is wrong or silent for this feature, this plan says so (§1.2). A brief Word version is in `Instructor_Trainee_Switch_Plan.docx`. · **Inputs:** `Fiber_Academy_v2_PRD 1.docx` (v1.0 draft), the trainee prototype (`fiber-trainee-v2`), the instructor prototype (this repo, `main` at `8e7b73a`), the admin and mentor prototypes, and the v2 API docs (`Fiber Portal - API Docs`).
**Scope:** how an instructor switches to the Trainee persona, which cohort (if any) they are tagged to, how the switched view mimics the trainee portal, and an architecture that scales. The same mechanism covers every persona (PRD ON-04a), not just instructors.

---

## 0. The answers in one page

| Question | Recommendation |
|---|---|
| **Is the instructor tagged to a cohort in Trainee view?** | **Yes, but never to a cohort they teach.** Trainee view needs one active *enrollment*. The portal auto-creates a personal **upskilling cohort** (a cohort of one) the first time the instructor chooses "Start my training". Their teaching cohorts are a different relationship and are never touched. |
| **Is it a separate view?** | **No separate app and no separate copy.** It is the real Trainee module, rendered under the Trainee persona. Only a thin context layer changes: the person's name and cohort, a "Back to Instructor" control, and a few hidden items. |
| **How does the switch work?** | One sign-in, one token. The persona is chosen by the **URL** (`/trainee/...` or `/instructor/...`), not stored in the token or on the server. A persona chip in the header lists the person's personas with their state (active, waiting for approval, not requested). |
| **Does the progress count?** | It is **real and tracked** (PRD D-02 recommendation), but **excluded from every report, manager email and alert**. One cohort-type flag drives that. |
| **Which personas does an instructor switch between?** | **Instructor and Trainee only.** No Mentor or other rows are shown to an instructor. The persona mechanism stays generic underneath, so other roles can use it later. |
| **What do they actually study?** | A dedicated **self-study track** (self-paced lessons and auto-marked knowledge checks). Instructor-led sessions, field visits and instructor-marked practicals have nobody to run or mark them, so they are not in the track. This refines PRD TR-08 (§1.2). |
| **What about the old "sample run"?** | It becomes the same thing. "Start over" restarts the upskilling cohort. A time-travel "Next day" button stays in demo environments only. |
| **Does the plan survive if the client says no to D-02?** | Yes. The persona layer is unchanged. Only the *context provider* is swapped for a sandbox one (in memory, not saved). See §5.5. |

Minimum schema change: **one column** (`fiber_cohort.cohort_type`, or an existing equivalent if the code has one). No new tables, no view, no unique index by default: one-active-enrollment is enforced by a row lock in the provisioning transaction, and report isolation by one shared predicate (§6.5, §14).

---

## 1. What the PRD already says

| Ref | Text (short) | Effect on the switch |
|---|---|---|
| ON-02 | Everyone gets the Trainee persona by default at first sign-in. | The `TRAINEE` role already exists for every user, so existing `hasRole('TRAINEE')` guards already pass. Only the enrollment is missing. |
| ON-02a, ON-04a | A person can hold several personas and switch. **Locked personas show as waiting for approval.** | The switcher must render a locked state, not just two buttons. |
| TR-08 | An instructor can go through the program as a participant for upskilling and toggle to the instructor view. | Core requirement. |
| D-02 (High, open) | Should upskilling record real progress and count in cohort reports? Recommended: use the Trainee persona in an upskilling cohort; exclude it from program reports. | This plan follows the recommendation and isolates the open part (§5.5). |
| G-06 | The instructor prototype offers a read-only Trainee view; the Admin prototype gives a real Trainee persona. | Close by replacing the preview (§7). |
| TR-04, TR-05 | Gating applies to trainees only; instructors always see every week. | **Wording conflict, see §1.1.** |
| CV-05 | The cohort selector groups Leading, Covering, Completed. | The upskilling cohort must never appear there. |
| §4 matrix | "Switch between own personas": Instructor, Mentor, Admin, Super User = Yes. "View plan, complete lessons": Instructor = *As Trainee (D-02)*. | Build once for all personas. |
| NFR Scale | 3,500+ mentors, server-side lists, no manual approval queues. | The switch must add no per-switch server state and no approval step. |

### 1.1 Gaps and conflicts found in the PRD

1. **TR-05 vs TR-08.** "Gating applies to trainees only; instructors always see every week" is written by *role*. An instructor upskilling should be gated like any trainee. Gating must key off the **acting persona / enrollment**, not the role. Suggested wording: *"Gating applies whenever a person acts under a Trainee enrollment."*
2. **"Upskilling cohort" is never defined.** D-02 uses the term, but CO-01…CO-14 do not say how one is created, who owns it, or its lifecycle. Draft requirements are in Appendix A.
3. **Three API path styles exist.** `/api/v2/trainee/me/...` (Dashboard, Plan, Climb docs: "no trainee id in the URL"), `/api/v2/users/trainees/{traineeId}/...` (holiday/graduated change doc, which says keep whichever is implemented), and `/api/v2/users/instructors/{instructorId}/...`. Decide before building the switch. Recommendation in §6.3.
4. **G-07 is stale.** A mentor prototype now exists (`fiber-mentor-v2`). It has no persona switcher, so the shared switcher component (§4) applies to it too.
5. **Co-instructors (D-01).** The Admin prototype already supports one lead plus any number of co-trainers; the Instructor prototype supports lead plus cover only. This affects what the Instructor persona's cohort scope looks like, not the Trainee switch, but both must be settled together (§5.1).
6. **Instructor facilitator.** An upskilling trainee has nobody to coach or rate them. PRD is silent (see decisions D-U3, D-U4 in §12).

### 1.2 Where this plan deliberately departs from the PRD

| # | PRD says | This plan | Why |
|---|---|---|---|
| 1 | TR-05: gating applies to trainees only; instructors always see every week. | Gating follows the **enrollment** the person is acting under, not their role. | An instructor in Trainee view must experience the real program; role-based gating makes the view unrepresentative. |
| 2 | TR-08: the instructor goes through the program as a participant. | They take a **self-study track**: self-paced lessons and knowledge checks only. | The full program includes labs, field visits and instructor-marked practicals. In a cohort of one nobody runs them, and an instructor must never mark themselves. |
| 3 | Checkpoints are marked and released by the instructor. | In upskilling, exams are **auto-marked and shown instantly** (the existing "results shown instantly" setting). | No independent marker exists; avoids a conflict of interest and a support queue. |
| 4 | Graduation yields the Certified Fiber Technician certificate. | Upskilling ends with a **completion record**, never the technician certificate. | The certificate attests field competence validated by mentors and instructors. Self-study cannot prove that. |
| 5 | D-02 leaves progress tracking open. | Decided here as **tracked, visible to the person and to Admin only**, excluded from reports. | A sandbox gives no value (nothing to resume) and keeps the duplicate UI the PRD already flags as a gap (G-06). The fallback in §5.5 stays available. |
| 6 | "Upskilling cohort" is undefined (D-02). | Defined as a **personal cohort of one**, created on request (§5.3, App. A). | Reuses plan generation, gating, holidays and graduated state with no new code path. |
| 7 | Persona switcher shows every persona incl. locked ones (ON-04a). | An instructor sees **only Instructor and Trainee**. | A locked row for a role the person never asked for is noise. The locked state is kept for requested personas. |
| 8 | A cohort has a fixed end date; at the end trainees graduate or exit. | An upskilling run has **no date-based exit**: dates roll forward and the end-date close job skips it. | Instructors are permanent staff; an expiring run would lock them out of their own training and raise false "behind" signals. |

---

## 2. What exists today

| Source | Finding | Consequence |
|---|---|---|
| Instructor prototype `app.js` v22 (`pvShell`, `pvHome`, `pvLearn`, `pvSched`, `pvResults`, `pvVisits`, ~lines 1865–1935) | "Trainee view" is a **re-implementation** of five trainee screens, driven by a fake `PREVIEW` cohort and an in-memory `PVDONE` set. Nothing is saved. A "Next day" button simulates time. | Drifts from the real trainee portal by design. Cannot satisfy TR-08 (tracked progress). |
| Trainee prototype `app.js` | 11 nav items (`NAV`, line 133), top bar with plan chip, notifications, dark mode, profile menu (`mePanel`). **Identity is hard-coded**: "Dane Johnson", `DJ`, "Trainee · FF-DAL-2611" (`shell`, lines 143–155), and in `data.js` (`TEAM`, `COHORT_ALL`, resources). Own state key `fa-trainee-v14`. Holiday and graduated states live in `states.js`. | The trainee prototype is the source of truth for "mimic", but it cannot yet be hosted for someone else. |
| Admin prototype | Multiple roles shown as chips; a role switcher appears at sign-in; one lead plus co-trainers; temporary assignment. | Confirms the multi-persona and co-trainer model. |
| Mentor prototype | No switcher. | Same gap. |
| API docs | Auth is Entra ID/OIDC with `@PreAuthorize("hasRole('TRAINEE')")`; instructor endpoints also check cohort scope. Dashboard requires an **ACTIVE enrollment in an ACTIVE cohort**, else `404 ENROLLMENT_NOT_FOUND`. **Navigation is server-driven "so features can be toggled per persona".** `GET /api/v2/system/features` already exists for flags. `fiber_cohort_instructor(cohort_id, instructor_id, assigned_on, removed_on)` ties instructors to cohorts. `fiber_enrollment` carries `graduation_status`. | Most of the plumbing exists. The switch is a **provisioning + routing + context** problem, not a new data path. |

---

## 3. Design principles

1. **Reuse, never copy.** The switched view is the real Trainee module. No parallel implementation.
2. **Persona is a route, not a session flag.** Deep links, refresh, back button and multiple tabs all work. Two tabs can show two personas.
3. **Identity once, context per persona.** One token. Each persona resolves its own scope (cohorts, enrollment, pairing).
4. **No new data path.** The same trainee APIs, budgets and caches serve instructors in Trainee view.
5. **Isolation by construction.** Upskilling data is excluded from reporting in one place, not in every query.
6. **Config over code.** Behaviour differences for upskilling live in `fiber_central_config` (AD-06), not in screens.
7. **Always one click back.** The person always knows which hat they wear and can leave it.

---

## 4. Switch UX

### 4.1 Where it lives
A **persona chip** in the top bar (left of notifications), identical in all five portals, plus the same list in the profile menu. Today the instructor prototype puts a two-button segmented control at the top of the sidebar (`personaSw`); keep the component, move it to the header so it survives sidebar collapse and fits the trainee shell too.

```
 ┌──────────────────────────────────────────────────────────────────────┐
 │  [search …………………]        9-week plan   ☾   🔔   [ ▣ Instructor ▾ ]  TN │
 └───────────────────────────────────────────┬──────────────────────────┘
                                             ▼
                              ┌───────────────────────────────┐
                              │ Switch view                   │
                              │ ● Instructor        3 alerts  │  ← current
                              │ ○ Trainee    My training · 40%│
                              └───────────────────────────────┘
```

Each row shows a **badge for work waiting in that persona** (for example "3 alerts" on Instructor while in Trainee view), so an instructor deep in a lesson still knows the classroom needs them. Badges come from the persona bootstrap call (§6.1), not from polling.

### 4.2 States of the Trainee row

| State | Row shows | Click does |
|---|---|---|
| Not started | "Start my training" | Opens a one-screen confirm (template, start date, "not counted in reports"), then provisions and routes to the dashboard. |
| Active | "My training · 40%" | Routes to `/trainee/dashboard` (or the last trainee route). |
| Completed | "My training · Completed" | Opens the graduated, read-only trainee state (already prototyped in `states.js`), with "Start another". |
| Pending approval (other personas) | Greyed, "Waiting for approval" | Nothing. Shows who approves (PRD ON-04a). |

### 4.3 What changes inside the Trainee view

| Element | Behaviour |
|---|---|
| **Look and feel** | Exact trainee shell: 11-item nav, plan chip, notifications, dark mode, blue accent. The accent change is itself the main "you are in another view" cue. |
| **Identity** | Instructor's own name, avatar and upskilling cohort code (for example `FF-UPS-0412`), not "Dane Johnson / FF-DAL-2611". |
| **Persona ribbon** | A slim, dismissible strip on first entry only: "You are in your Trainee view. Your progress here is not counted in cohort reports. [Back to Instructor]". After that, the chip is enough. (The current full-width `pvbar` is too heavy to keep on every screen.) |
| **Nav** | Server-driven (§6.4). Default for upskilling: hide *Coaching & Feedback* and show a *Support* card in *People* until a facilitator is set (D-U3). |
| **Gating, carry-over, locked days** | Identical to a trainee (TR-04). |
| **Attendance, field visits, practicals** | Not applicable by default; shown as "Not part of upskilling" where the template includes them (D-U1). |
| **Time travel ("Next day")** | Demo environments only (`feature: previewClock`). Never in production. |

### 4.4 Navigation rules
- Switching **pushes** a new history entry; **Back to Instructor** returns to the *last instructor route* (stored per persona in `sessionStorage`, as the prototype does with `S.lastInst`).
- **Unsaved work guard.** If the current persona has unconfirmed work (for example attendance marked but not confirmed), confirm before leaving.
- A lesson open in the external learning system is unaffected; confirmation is server-side (TR-03).
- Landing rules: first sign-in is Trainee (ON-02). Afterwards, land on the **last used persona**. An approved Instructor with no cohort yet lands on "Create your first cohort".
- A deep link to a persona the person lacks returns `403 PERSONA_NOT_ALLOWED` with a "Request access" action.

---

## 5. Cohort tagging and context model

### 5.1 Persona versus context

A **persona** is a capability. A **context** is the data scope that persona operates on. Keeping them apart is what lets one person wear several hats safely.

| Persona | Context | Source | Cardinality |
|---|---|---|---|
| Instructor | Cohorts they lead, co-teach or cover | `fiber_cohort_instructor` | many (add `role` LEAD/CO/COVER and `to_date` for CV-04/CV-05/D-01) |
| **Trainee** | **Their own enrollment** | `fiber_enrollment` | 0..1 **active** |
| Mentor | Their paired trainee | mentor pairing (FV-02/03) | 0..1 active |
| Admin | Everything | n/a | n/a |
| Super User | Everything, read-only | n/a | n/a |

### 5.2 Options considered

| # | Option | Verdict |
|---|---|---|
| A | **Preview only** (today): fake cohort, in memory | Cheap, but no tracked progress (fails TR-08/D-02), duplicate UI, drifts. Keep only as the fallback (§5.5). |
| **B** | **Personal upskilling cohort** (cohort of one, auto-provisioned) | **Recommended.** Reuses plan generation, holiday calendars, lesson status view, gating, graduated state and jobs with zero new code paths. |
| C | **Shared upskilling cohort** (Admin creates, many instructors enrol) | Supported by the same model. Useful for instructor onboarding batches. Not the default because a cohort has one start date and individuals start when they choose. |
| D | Enrol the instructor in a cohort they teach | **Rejected.** Pollutes reports, attendance and ratings, and creates a conflict of interest (they would rate themselves). |
| E | Per-enrollment rolling plan (no cohort) | Rejected for v2. Needs a new plan model; PRD asks for no breaking changes. |
| F | "View as a specific trainee" (impersonation) | **Different feature.** Useful for support, but it exposes a real person's data. If wanted later, make it read-only, audited and Admin/Instructor-own-cohort only (§9). Do not mix it into this switch. |

### 5.3 Upskilling cohort definition

- Same table as every cohort, with `cohort_type = 'UPSKILLING'` (default `'STANDARD'`). Additive; v1 ignores it.
- **Provisioning** (first "Start my training"): create cohort (`code` like `FF-UPS-<site>-<yyMM>-<seq>`, site and holiday calendar from the instructor's training center, template = Admin-published template, start = chosen date or next training day) → generate the 45-day plan → create the enrollment. One transaction, idempotent.
- **Template.** Admin publishes one **self-study track** template (self-paced lessons and auto-marked knowledge checks; no labs, field visits or instructor-marked practicals). This is data, not schema (CO-04/CO-05 already support several templates). The template **version is pinned** on the cohort at creation, so a later program edit never changes a run in progress.
- **Pace: a rolling dated plan.** The run uses the same dated plan and completion-based week gating as a trainee, starting on the date the instructor picks. Because **instructors don't leave when a date ends** (trainees do), no date may end the run: a nightly job re-dates the *incomplete* days onto the next working days whenever any of them has slipped into the past, and the end date moves with them. Nothing is ever "behind", nothing is closed out, and the trainee portal, gating and calendar work unchanged. The person can also **Reschedule** the remaining plan (leave, a heavy teaching block). A date-free open pace stays a later option (D-U6) because it needs a new plan model.
- **Lifecycle.** Active (**open-ended**) → Graduated (read-only, existing `readOnly` state and `TraineeWriteGuard`) → archived after the configured delay (CO-11, completed or ended runs only). The standard job that closes a cohort at its end date **skips upskilling cohorts**. A run ends only by completion, *Restart* (withdraws the current enrollment and provisions a fresh cohort), Admin closing it, account deactivation, or an optional long-inactivity limit (off by default). History is kept and listed for the person.
- **Conflict guard.** A person may not hold an enrollment and an instructor assignment on the same cohort. Enforced in the service and covered by a test.
- **One active enrollment per person.** Default (no DDL): take a row lock on the user (`SELECT … FOR UPDATE` on `fiber_user`) inside the provisioning transaction, check for an active enrollment, and return the existing one if found. Only if a concurrency test cannot pass with the lock, fall back to a generated column `active_user_id = IF(graduation_status IN ('IN_TRAINING','READY','EXTENDED'), trainee_id, NULL)` with a unique index (MySQL 8 has no partial unique index).

### 5.4 What differs between cohort types (all config, no screen logic)

| Behaviour | STANDARD | UPSKILLING |
|---|---|---|
| Attendance sessions generated | Yes | No |
| Instructor coaching alerts (CM-01) and daily jobs | Yes | No (`NoActivityJob`, `AttendanceReminderJob`, alert generation skip) |
| Manager emails and weekly scorecards (EV-03, CM-04, RP-05) | Yes | No |
| Mentor pairing (FV-*) | Yes | None |
| Auto-marked exams and knowledge checks | Yes | Yes |
| Instructor-marked checkpoints (for example Safety Competency Check) | Marked and released by the instructor | **Auto-marked, results shown instantly** (no self-marking) |
| Practicals and field-visit evaluations | Yes | Not in the track |
| Who can see the progress | Instructor, Admin, manager (shared updates) | The person and Admin only |
| Week gating (TR-04) | Yes | Yes |
| Appears in instructor insights, Admin reports, executive reports (RP-01…03) | Yes | **No** (Admin can opt in with a filter) |
| Appears in an instructor's cohort selector (CV-05) | By assignment | Never |
| Certificate | Certified Fiber Technician | **Completion record only**, never the technician certificate (§1.2 #4) |

Stored as `UPSKILLING_*` keys in `fiber_central_config` (the table the API docs already use for thresholds).

### 5.5 If the client rejects "real progress" (D-02 = No)

Persona layer, routing, switcher, server-driven nav and frontend reuse stay as designed. Only the **context provider** for the Trainee persona changes:

```
interface TraineeContextProvider { resolve(user) → TraineeContext }
  EnrollmentContextProvider   // real: active enrollment (this plan)
  SandboxContextProvider      // fallback: in-memory sample run, nothing persisted
```

So the D-02 decision does not block building the switch.

---

## 6. Backend architecture

### 6.1 Request flow

```
Browser ──(Entra ID token)──► API gateway
                                 │
                       1 Authentication filter        who is this user?
                       2 PersonaResolver              path namespace → persona; role APPROVED?
                       3 ContextProvider (per persona) enrollment / cohort set / pairing
                       4 Guards                       TraineeWriteGuard, CohortScopeGuard, …
                       5 Controller → feature services (unchanged)
                                 │
                       ActingContext { userId, persona, enrollmentId?, cohortIds? }  (request scope)
```

`PersonaResolver` and the context providers are registered from a **persona registry** (`code, homeRoute, contextProvider, navProvider, requiresApproval`). Adding or changing a persona is a registry entry, not a new filter.

### 6.2 New endpoints (all under the existing envelope and conventions)

**`GET /api/v2/users/me/personas`**: called once per app load and after a switch; `Cache-Control: private, max-age=60`; invalidated by approval, provisioning, graduation.

```json
{ "status": "SUCCESS", "data": {
  "userId": "7001", "displayName": "Tomás Nguyen", "lastUsed": "INSTRUCTOR",
  "personas": [
    { "code": "INSTRUCTOR", "state": "ACTIVE", "home": "/instructor/today", "badge": 3,
      "context": { "leading": 2, "covering": 1, "completed": 4 } },
    { "code": "TRAINEE", "state": "ACTIVE", "home": "/trainee/dashboard", "badge": 0,
      "context": { "enrollment": null, "canStartUpskilling": true } },
    { "code": "MENTOR", "state": "PENDING_APPROVAL" }
  ] } }
```
An instructor's list contains only the personas they hold or have requested (Instructor, Trainee). `badge` is **optional and deferred to Phase 3**: it needs a cross-module count per persona, so v1 returns state only and the chip shows no counts.

`state`: `ACTIVE · PENDING_APPROVAL · REJECTED · NOT_REQUESTED`. When enrolled, `enrollment` is `{ enrollmentId, cohortCode, cohortType, programPct, status }`.

**Start:** body `{ startDate? }`. Idempotent by natural key (one active upskilling enrollment per person): `201` on create, `200` with the existing enrollment if one is active. Errors: `403 PERSONA_NOT_ALLOWED`, `409 ENROLLED_IN_PROGRAM`, `422 TEMPLATE_NOT_PUBLISHED`, `409 CONFLICT_OF_INTEREST`. **Restart** withdraws the active upskilling enrollment and provisions a new one.

> **Final paths and shapes are in `17_Persona_Switch_Upskilling.md` (UP-1…UP-7).** They follow the v1 pattern `/api/v2/users/{actorType}/{actorId}/…` (context feed §4.4) instead of the `/users/me/…` paths first sketched here, so the switch matches the other v2 guides. The template is chosen by config (`UPSKILLING_TEMPLATE_CODE`), not by the client. The persona list in the guide also drops `lastUsed` (kept in the browser, so a switch writes nothing), the per-persona `badge` (deferred) and the `PENDING_APPROVAL` row (the Administrator index, D4, says there is no persona approval).

**Reused unchanged:** every trainee endpoint. The instructor's request resolves to their enrollment exactly like a new hire's.

### 6.3 Path convention
Recommend `/api/v2/trainee/me/...` for all trainee reads and writes ("always the signed-in trainee, no id in the URL"). It removes the IDOR class entirely and is what the instructor needs. If `/users/trainees/{traineeId}` is already implemented, add a guard that `traineeId == principal.userId` (Admin read-only excepted) and keep a single `/me` alias.

### 6.4 Server-driven navigation
The trainee `nav` array already comes from the server. Make it a function of `(persona, cohortType)`; for upskilling, drop or replace Coaching and People items by config. The front end renders what it is given, so no client-side persona `if`s.

### 6.5 Reporting isolation
- One definition: a shared predicate `ReportableCohorts` (JPA Specification plus an SQL fragment for native queries) = `cohort_type = 'STANDARD'`, or any type when Admin sets `UPSKILLING_REPORTS_INCLUDED`. A database view is added only if native report queries cannot share the fragment.
- **Every** report, insight, dashboard count, executive and manager-email query goes through it, never `fiber_cohort` directly.
- A build-failing test (ArchUnit if already a dependency, otherwise a unit test scanning report repositories) fails if a report query reads the base table without it.

### 6.6 Jobs, notifications, events
- Jobs (`DayCloseJob`, `NoActivityJob`, `AttendanceReminderJob`, weekly scorecard, manager emails) consult `CohortPolicy.forType(type)` from config and skip upskilling behaviours.
- Realtime stays SSE-only. One connection per tab carries events tagged with a persona; the front end closes and reopens it on switch and uses tagged events to update the other personas' badges.
- Notifications are scoped to the **active persona**, with other personas surfaced only as badge counts.

### 6.7 Audit
Log persona *changes* (approvals, removals, provisioning, restart, conflict rejections) in the audit log (AD-05). Do **not** write every switch to it (low value, high volume); write switches to the access log only.

---

## 7. Frontend architecture: "mimic by reuse"

### 7.1 Production shape
```
shell/                  auth, persona registry, persona chip, route guards, theme tokens,
                        notifications, SSE client, server-driven nav renderer
  ├─ trainee/  (lazy)   THE trainee module: screens, API client, state
  ├─ instructor/ (lazy)
  ├─ mentor/   (lazy)
  └─ admin/    (lazy)
```
- Same design tokens everywhere; each persona sets only its accent (trainee blue, instructor teal).
- **State isolation:** query/cache keys are namespaced `persona:scope:resource`; the cache is cleared for the persona being left, so instructor data can never render in Trainee view.
- **Per-persona last route** kept in `sessionStorage`; **last used persona** in `localStorage` (optionally mirrored server-side later).
- No persona logic inside screens. Differences arrive through `PersonaContext` (identity, cohort label, nav, banner, flags).

### 7.2 Prototype plan (static HTML prototypes)
The prototypes are separate single-file apps, so the goal is the same: **embed the real trainee prototype**, do not re-draw it.

1. **Parametrize the trainee prototype** with one context object, for example `window.FA_CTX = { mode, name, ini, cohortLabel }` (defaults keep today's Dane Johnson). Replace the hard-coded strings in `app.js` (`shell`, `mePanel`), `data.js` (`TEAM`, `COHORT_ALL`, the Teams resource) and `states.js` (lines 54–60).
2. **Separate storage per context**: key `fa-trainee-v14:<mode>:<user>` so an instructor's run never overwrites the demo trainee's.
3. **Bundle the trainee prototype under `/trainee/`** in the instructor package (a one-line sync script copies `fiber-trainee-v2` so it stays current).
4. **Replace the `#/pv/*` routes** with a full-page frame of `trainee/index.html?ctx=upskilling` and a slim host bar (persona chip + Back). Delete `pvShell`, `pvHome`, `pvLearn`, `pvSched`, `pvResults`, `pvVisits`, `PV_START`, `PVD`, `PVDONE` and the `pv*` actions (`pvnext` becomes a demo-only control inside the trainee prototype).
5. Messaging: `postMessage({type:"fa:back"})` for Back; `fa:progress` for the "not counted" counter if still wanted.
6. Add the same persona chip to the trainee, mentor and admin prototypes so the pattern is consistent.

**Status in the instructor prototype (v23, branch `feature/trainee-persona-switch`)**

| Step | Status | Notes |
|---|---|---|
| 1 Parametrize | Done | `trainee/ctx.js` defines `window.FA_CTX` (`?ctx=cohort` default, `?ctx=upskilling&n=<name>&i=<id>&embed=1`). Names, initials, cohort label, coach and profile defaults all read from it. |
| 2 Storage per context | Done | `fa-trainee-v14:upskilling:<uid>` and `fa-profile-v1:upskilling:<uid>`. The demo trainee's keys are untouched. |
| 3 Bundle under `/trainee/` | Done, manual | A copy of `fiber-trainee-v2` lives in `trainee/`. The sync script is not written yet, so re-copy and re-apply the `FA_CTX` patch when the trainee prototype changes. |
| 4 Replace `#/pv/*` | Done | Route is `#/me/training`. All `pv*` code, actions and CSS are removed. The trainee portal is one iframe kept outside `#root`, so it is not reloaded when the header re-renders or the persona changes. |
| 5 Messaging | Partly | `fa:progress` is implemented (feeds the "My training · %" label). `fa:back` is not needed: Back is a button in the host bar, outside the iframe. The demo-only "next day" control is not built. |
| 6 Chip in other prototypes | Not done | Only the instructor prototype has the chip. |

How the switch behaves in the prototype:
- **Persona chip** in the header (replaces the old sidebar toggle). Menu rows: Instructor and Trainee only (Not started, then "My training · %"). Instructors do not get a Mentor row; the locked "waiting for approval" state (PRD ON-04a) stays in the design for personas a person has requested.
- **First time:** the Trainee persona shows a start page explaining the personal upskilling cohort ("Your own cohort", "Not counted", "Switch any time"). **Start my training** creates the cohort-of-one in the prototype's state (`S.tr`).
- **Per-persona place:** the instructor returns to the exact instructor screen they left (`S.lastInst`); the trainee returns to the exact trainee screen (the iframe keeps its own hash).
- **Restart** (host bar, or the profile menu inside the trainee portal) asks for confirmation, clears only the upskilling keys and reloads the trainee portal.
- **Demo reset** in the instructor prototype also clears the upskilling run.
- **Known prototype limit:** the trainee prototype has a fixed demo calendar (Week 2 · Day 2, Tue Nov 10 2026), so a new run opens on that day with week 1 and the start of week 2 already filled in. In production the run starts on Day 1 of the instructor's own dates (`UpskillingProvisioner`, §6).

---

## 8. Scale and performance

| Concern | Position |
|---|---|
| **New data volume** | One personal cohort per upskilling instructor: 45 `fiber_cohort_day` rows + lesson progress created on first start. Even 1,000 instructors is tens of thousands of rows, small next to trainee data. |
| **Mentors (3,500+)** | Not affected. Mentors use pairing, not cohorts. |
| **Per-switch cost** | Zero server writes. The persona list is one cached read (`max-age=60`); target p95 under 100 ms (single query across user, roles, active enrollment, cohort counts). |
| **Hot path** | Unchanged trainee endpoints and their existing budget (dashboard p95 under 250 ms). |
| **Jobs** | Cohort count grows by at most the number of upskilling instructors. Skip upskilling in alert-producing jobs, and run the remainder in the low-priority batch. |
| **Lists** | Admin cohort list and reports default-filter to `STANDARD` with server-side paging (NFR Scale). |
| **Provisioning** | Rare, idempotent, transactional; unique active-enrollment guard prevents duplicate cohorts on double-click or retry. |
| **Multi-instance** | Stateless: persona is in the URL, not server memory. SSE fan-out follows the same topology decision as the instructor feed. |
| **Extensibility** | Persona registry and per-type config mean a new persona or cohort type is configuration plus one provider class. |

---

## 9. Security

| Risk | Control |
|---|---|
| Privilege escalation through the persona path | `PersonaResolver` requires an APPROVED role for the namespace; never trusts a client header. |
| IDOR on trainee data | `/trainee/me` resolves the enrollment from the token; no id in the path. |
| Instructor rates or marks themselves | Conflict-of-interest rule (§5.3) plus tests; upskilling has no instructor-rated items by default. |
| Data bleed between personas in the browser | Namespaced caches cleared on switch; separate storage keys (§7). |
| Impersonation creep | "View as another trainee" is out of this scope. If added: read-only, Admin or own-cohort instructor only, reason captured, every view audited, banner always visible. |
| Reports polluted | Single reportable view plus architecture test (§6.5). |
| Locked personas | State comes from the server; the client never infers approval. |

---

## 10. Edge cases

| Case | Handling |
|---|---|
| Instructor with no cohort yet | Lands on "Create your first cohort"; Trainee row still available. |
| Persona approved while the person is signed in | The personas call is re-fetched on focus and after approval events; the chip updates. |
| Instructor removed or deactivated mid-upskilling | Enrollment stays; Trainee view keeps working unless the account is deactivated (`403 ACCOUNT_DEACTIVATED`). |
| Two tabs, two personas | Supported (persona is in the URL). SSE connection per tab. |
| Instructor is genuinely a new hire in a STANDARD cohort | Same switch. Their enrollment is a normal one and **does** count in reports. |
| Admin or Super User as trainee | Same mechanism. Super User read-only applies to organisation data, not their own learning record. |
| Holiday, weekend, before start, after end | Existing trainee `dayContext` states (holiday hero, graduated view) apply unchanged. For upskilling, "after end" never happens (rolling plan); a rescheduled plan shows the existing "nothing planned today" state. |
| Planned date passes with work left | The nightly job moves the incomplete days forward; the run stays active. |
| Instructor leaves a half-done form | Unsaved-work guard on switch (§4.4). |
| Time zone | Cohort time zone of the instructor's training center; "today" is always server-derived. |

---

## 11. Delivery plan

| Phase | Deliverable | Exit criteria |
|---|---|---|
| **0 Decide** | Answers to D-02, D-U1…U4 (below); API path convention; agree PRD wording fixes (§1.1, App. A). | Decisions logged; PRD v1.1. |
| **1 Prototype alignment (closes G-06)** | §7.2 steps 1–6; persona chip in all prototypes; persona states (locked, not started, active, completed). | Instructor can start, work and return; trainee prototype unchanged for its own persona; no `pv*` code left. |
| **2 Backend MVP** | `cohort_type`, active-enrollment guard, `GET me/personas`, `POST me/upskilling` and restart, reportable view, job skips, conflict rule. | Contract and security tests pass; reports verified free of upskilling data. |
| **3 Front end** | Shell with persona chip, route guards, server-driven nav, cache isolation, SSE per persona, badges. | Persona switch under 200 ms perceived; no data bleed in tests. |
| **4 Extensions** | Admin-created group upskilling cohorts; completion record or certificate; optional "My training" card on the instructor Today screen; optionally read-only "view as trainee" for support. | Per client priority. |

### Acceptance checklist
- Instructor with no enrollment sees "Start my training"; one click provisions exactly one cohort even on double-click.
- Trainee view shows the instructor's identity and the full 11-item nav (minus config-hidden items).
- Gating, carry-over and locked days match the trainee prototype.
- No report, insight, manager email or coaching alert references an upskilling cohort.
- The instructor cohort selector never lists the upskilling cohort.
- Switching never reloads data from the other persona; deep link without the persona returns `403 PERSONA_NOT_ALLOWED`.
- Back to Instructor restores the last instructor route.

---

## 12. Decisions needed

| ID | Question | Recommended default | Owner |
|---|---|---|---|
| **D-02** | Real tracked progress, excluded from reports? | Yes (PRD recommendation). Fallback in §5.5. | Client |
| D-U1 | Which items apply in upskilling? | **Decided in this plan:** a self-study track (self-paced lessons and knowledge checks). Client to confirm the content list. | Client |
| D-U2 | Certificate or completion record on finishing? | **Decided in this plan:** completion record only; never the technician certificate. | Client to confirm |
| D-U6 | Dated plan or open pace? | **Decided: rolling dated plan** (dates follow the person; reuses the plan model). Date-free open pace later, only if even rolling dates prove too rigid. | Team |
| D-U3 | Who facilitates an upskilling trainee (coaching, support)? | No coaching by default; Support card points to Admin. Optional named facilitator later. | Client / team |
| D-U4 | Can Admin see upskilling progress? | Yes, in a dedicated filter, never in standard reports. | Team |
| D-U5 | Allow several restarts? | Yes; history kept; one active at a time. | Team |
| D-01 | Co-instructors? | Yes, equal access, one lead (matches the Admin prototype). | Client |
| API-1 | Trainee path style. | `/api/v2/trainee/me/...` | Team |

---

## 13. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Upskilling data leaks into a report | Wrong numbers sent to managers | One reportable view, build-failing architecture test, acceptance check (§6.5, §11). |
| Cohort-of-one clutter in admin lists | Admin screens slow and noisy | Default `STANDARD` filter, server-side paging. |
| Self-study track content is thin | Instructors drop out | Content review with the client (D-U1); track is data, so it can change without a release. |
| Trainee prototype copy drifts from the original | Instructor sees an outdated trainee view | Sync script; long term, one shared trainee module (§7.1). |
| D-02 reversed late | Rework of the Trainee context | Context provider split (§5.5); persona layer unaffected. |
| Instructors feel watched | Low adoption | Progress visible to the person and Admin only (§5.4). |

## Appendix A. Draft PRD text to add

- **CO-15 Upskilling cohort.** A cohort of type *Upskilling* holds people who are completing the program for their own learning. It is created automatically for a person on request, or by Admin for a group. It has no attendance sessions, no mentor pairing and no manager emails, and is excluded from program reports unless Admin includes it.
- **TR-08a.** An instructor chooses *Start my training* to be enrolled in an upskilling cohort. Progress is recorded and is visible to the person and to Admin.
- **TR-08b.** An instructor can switch between Instructor and Trainee views at any time. The Trainee view is identical to the trainee portal. Week gating applies to the enrollment (amends TR-05).
- **TR-08c.** A person cannot be enrolled in, and assigned as an instructor of, the same cohort.
- **ON-04b.** The persona switcher shows each persona's state (active, waiting for approval, not requested) and the number of items waiting in each.
- **RP-07.** Reports, insights, alerts and manager updates exclude upskilling cohorts by default.
- **AD-07.** Admin can configure upskilling behaviour (notifications, reporting inclusion, template, archive delay) without code.

## Appendix B. Assumptions to confirm
- Instructors number in the hundreds to low thousands (not tens of thousands).
- The access-request model (ON-02a, ON-17) records a status per persona; if `fiber_user_role` lacks one, add `status`.
- `fiber_cohort_instructor` will gain `role` and an end date for covers and co-trainers (CV-04, CV-05, D-01); this plan only depends on it for the Instructor context.
- MySQL 8.0 generated columns and functional indexes are available in the target environment.
- Front end stack for v2 production is not stated in the PRD or API docs; the module structure in §7.1 is framework-neutral.

---

## 14. Build brief for the coding agent

**Read in this order:** this section → `17_Persona_Switch_Upskilling.md` (the contract: rules R1–R24, endpoints UP-1…UP-7, edge cases) → the live code (the guide's S2 list). If the guide and this document disagree, **the guide wins**. If the guide and the live code disagree on a name or a column, **the code wins**; record it in the PR.

### 14.1 What an upskilling cohort is, in one paragraph
A **cohort of one**, created automatically for an instructor who chooses *Start my training*, using the same cohort, plan, enrollment and graduation services as any cohort. It is tagged `cohort_type = UPSKILLING`. It has **no instructor, no mentor, no attendance sessions, no manager email, no coaching alerts and no technician certificate**, and it is **excluded from reports**. Gating, holidays, lessons, exams and the trainee portal are **identical** to a real trainee's.

### 14.2 Key changes: upskilling cohort versus a standard cohort
| Area | Standard | Upskilling |
|---|---|---|
| Created by | Admin | The person, on request |
| Size | Up to 500 | 1 |
| Type flag | `STANDARD` | `UPSKILLING` (the only new column) |
| Content | Full program (lessons, labs, field visits, practicals) | **Self-study track**: lessons and knowledge checks |
| Marking | Instructor marks and releases | **Auto-marked, shown instantly** |
| End date | Fixed; the cohort closes and trainees graduate or exit | **None.** Dates roll forward nightly; the end-date job skips it. Person can Reschedule |
| Behind, late, overdue | Derived and alerted | **Never** (incomplete days are re-dated) |
| Instructor, mentor | Yes | **None** (never an instructor row) |
| Attendance, alerts, daily jobs | Yes | **Skipped** |
| Manager emails, scorecards | Yes | **Never** |
| Who sees progress | Instructor, Admin, manager | **The person and Admin only** |
| Reports, dashboard counts, insights | Included | **Excluded** (Admin can opt in) |
| Admin cohort list | Shown | **Hidden unless filtered** |
| Trainee nav | 11 items | **Coaching hidden; Support card → Administrators** |
| On finishing | Technician certificate | **Completion record only** |
| Same in both | Week gating, carry-over, locked days, holiday and graduated states, lessons, exams, notifications to the trainee, SSE | |
The full change list with the owning module for each row is `17_Persona_Switch_Upskilling.md` §0.1.

### 14.3 What to build (in this order)
1. **Type flag and policy.** `cohort_type` column (or reuse), `UPSKILLING_*` config rows, `CohortPolicy`, `ReportableCohorts` and its build-failing test. **Wire reports, dashboard counts and jobs first** so nothing can leak.
2. **Conflict-of-interest guard** in the enrollment and trainer services.
3. **`UpskillingProvisioner`** and UP-2…UP-5 (start, read, restart) on the existing services; one transaction, row lock on the user, idempotent.
4. **Persona registry and UP-1.**
4a. **Rolling plan:** make the cohort-end job skip upskilling, add the nightly rebase job, UP-6 (reschedule) and UP-7 (my runs). Do this before any run can reach its first end date.
5. **Trainee-side changes:** navigation for upskilling, People support card, certificate skip, auto-release of results, archive rule.
6. **Admin filter** on 03 CO-2 (`cohortType`, default `STANDARD`).
7. **Tests:** the isolation test, race test (double start), conflict test, completion without certificate, restart.

### 14.4 Guardrails
- **Minimum schema change.** Reuse tables and services first; one column at most; no new table; no version column. Add a unique index or a DB view **only** when a test proves the lock or the shared predicate is not enough, and say why in the PR.
- **v1 is never changed.** v2 lives in a `v2` package next to v1. Same envelope, auth guard, paging helper and audit and notification services.
- **One service per rule.** Never copy cohort creation, plan generation, enrollment, exit or graduation logic into the provisioner; call it.
- **No `if (UPSKILLING)` in feature code.** Ask `CohortPolicy`.
- **No hard-coded values.** Thresholds and toggles come from `fiber_central_config`.
- **Never expose badges, approval states or `lastUsed` on the server** in this release (§6.2 note).

### 14.5 Left to the agent
Names, types and defaults the guide cannot know are listed as A1–A13 in the guide's section 8 (column type, trainee path id, role row, restart status, cohort-code generator, graduation requirement rows, job class names, predicate vs view). Decide from the live code, prefer the option that reuses the most, and list each decision in the PR.

### 14.6 Not in this release
Per-persona badges on the chip; date-free open-pace plans (the rolling plan covers instructors for now); admin-created group upskilling cohorts; read-only "view as trainee" for support; persona chip in the trainee, mentor and admin portals; a sync script for the prototype's `trainee/` copy.
