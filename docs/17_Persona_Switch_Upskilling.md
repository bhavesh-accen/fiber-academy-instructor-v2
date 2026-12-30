# API v2 · Instructor · 17 Persona switch › Trainee view (upskilling cohort)

**Scope.** The **persona switch** and the **Trainee view** an instructor reaches through it:
- the **persona chip** in the header and its menu (Instructor, Trainee);
- the Trainee **start page** ("Start my training": what the track is, start date, what is not counted);
- **provisioning** of the instructor's personal **upskilling cohort** (a cohort of one);
- **Restart my training**, **Reschedule my plan**, and **My training runs** (history);
- the **rolling plan** that keeps an instructor's run open after its first dates pass (instructors don't leave when a date ends, as trainees do);
- the rules that make an upskilling cohort behave differently from a standard cohort in every other module (section 0.1).

**Sources (instructor prototype v23):** `personaChip()`, `personaMenu()`, `meShell()`, `trFrame()`, `trState()`, actions `persona` `pdd` `trstart` `trrestart` in `app.js`. The trainee portal is the existing trainee prototype, parameterised by `trainee/ctx.js` (`FA_CTX`). Design reasons: `Instructor_Trainee_Switch_Architecture.md` (v1.1 or later). **This guide is the build contract; the architecture document is the reasoning.**

**Principle.** The switch is a **read of what the person already is**, plus **one write** that creates a personal cohort. Switching itself writes nothing. The Trainee view is the **real trainee module**; all trainee endpoints are reused unchanged, so a person in Trainee view is simply a trainee with an enrollment. The only new behaviour is: create the enrollment, and treat its cohort type differently in a short list of places (section 0.1).
> Read the existing code first (S2): find the current cohort-creation service (03 All cohorts, CO-3), the enrollment and exit services (03 Part C), the graduation service, the trainee navigation provider, and `fiber_central_config` reads. **Call those services. Do not copy their logic.**

## Endpoints (grouped by screen section)
`{base}` = `/api/v2/users/{actorType}/{actorId}` (the v1 shared multi-persona pattern). `actorType` is the persona the caller is acting as (`instructors` today); `actorId` must equal the signed-in user. Other persona types are added by a registry entry later (R2), not by new endpoints.

| # | Method | Endpoint | Screen section |
|---|---|---|---|
| UP-1 | GET | `{base}/personas` | **Persona chip and menu** (rows, state, "My training · 40%") |
| — | — | (none — route change, last route kept in the browser) | **Back to Instructor** / switching rows |
| UP-2 | GET | `{base}/upskilling-offer` | **Trainee start page** (track summary, start-date range, notices) |
| UP-3 | POST | `{base}/upskilling-enrollments` | **Start my training** |
| UP-4 | GET | `{base}/upskilling-enrollments/{enrollmentId}` | Target of the `Location` header of UP-3, UP-5 and UP-6 |
| UP-5 | POST | `{base}/upskilling-enrollments/{enrollmentId}/restarts` | **Restart my training** |
| UP-6 | POST | `{base}/upskilling-enrollments/{enrollmentId}/reschedules` | **Reschedule my plan** (leave, a busy teaching period) |
| UP-7 | GET | `{base}/upskilling-enrollments?status=` | **My training runs** (history: completed, ended, current) |

Everything inside the Trainee view (dashboard, plan, lessons, exams, schedule, progress) uses the **existing trainee endpoints, unchanged**.
Admin visibility of upskilling runs is **not a new endpoint**: it is a filter on 03 All cohorts (CO-2, `cohortType=UPSKILLING`, section 0.1).

## 0. Rules
| # | Rule |
|---|---|
| R1 | Shared rules S1–S12, X1–X10 and the shared checks apply. IDs are strings in JSON; dates `yyyy-MM-dd` in the site time zone; timestamps ISO-8601 with offset (context feed 4.4). |
| R2 | **Personas are derived, never stored.** UP-1 lists the personas the user holds (from `fiber_user_role`) through a **persona registry**: one entry per persona (`code`, `home` route, `contextProvider`). Adding a persona is a registry entry plus a provider class. Today the registry has `INSTRUCTOR` and `TRAINEE`; an instructor sees **only these two rows** (no Mentor, Admin or locked rows). |
| R3 | **No per-switch state.** Switching reads UP-1 and changes the route. There is no server "current persona", no write and no audit entry per switch (the access log is enough). The persona is carried by the URL namespace (`/instructor/...`, `/trainee/...`), never by the token or a header. |
| R4 | **Trainee persona is available to every active user** (PRD ON-02). If the codebase requires a `TRAINEE` role row and the instructor lacks one, UP-3 grants it through the existing role service (12 Users) with source `SELF`, in the same transaction, and audits it. 🟡 check first; most users already have it. |
| R5 | **One active enrollment per person, of any kind.** If the user already has an ACTIVE enrollment in a STANDARD cohort (they are a genuine new hire), UP-1 returns `trainingKind = STANDARD`, the Trainee persona opens that normal enrollment, and UP-3 returns `409 ENROLLED_IN_PROGRAM`. That enrollment counts in reports like any other. |
| R6 | **UP-3 is one transaction under a row lock on the user** (`SELECT … FOR UPDATE` on `fiber_user`, X7): (1) check R5 and an existing ACTIVE upskilling enrollment, and if one exists **return it with `200`** (idempotent, no duplicate on double-click or retry); (2) resolve the template (R7); (3) validate the start date (R8); (4) create the cohort **through the existing cohort-creation service** (`cohort_type = UPSKILLING`, `max_strength = 1`, site, time zone and holiday calendar from the person's training center, template version pinned); (5) generate the plan with the existing plan service; (6) create the enrollment with the existing enrollment service; (7) audit; (8) commit. Anything fails → nothing is created. |
| R7 | **Template.** `UPSKILLING_TEMPLATE_CODE` in `fiber_central_config` names the self-study template; the provisioner uses its **latest ACTIVE version** and stores that version on the cohort (`template_id`), so a later publish never changes a run in progress. No template configured or none ACTIVE → UP-2 returns `available: false` and UP-3 returns `422 TEMPLATE_NOT_PUBLISHED`. The track is **data** (Admin builds it in 08 Program templates), not code. |
| R8 | **Start date** is optional. It must be a working day in the cohort calendar, from today to today + `UPSKILLING_MAX_START_AHEAD_DAYS` (default 30), in the site time zone. Default: the next working day. Past dates and non-working days → `400 VALIDATION_ERROR` on `startDate`. |
| R9 | **No instructor row, ever.** An upskilling cohort has **no `fiber_cohort_instructor` rows**. This alone keeps it out of every instructor's cohort selector, Today list, watchlist and alerts. The conflict-of-interest guard (R10) protects the other direction. |
| R10 | **Conflict of interest.** A person can't be enrolled in and assigned as trainer or cover of the same cohort. Guard in the **enrollment service** (add trainee → `409 CONFLICT_OF_INTEREST` if the person is a trainer of that cohort) and in the **trainer service** (add trainer, 03 Part H → same code if the person is enrolled). Both call one shared check. An instructor never marks or releases their own work (no instructor-marked items exist in the track; see section 0.1). |
| R11 | **Restart (UP-5)** works only on the caller's own ACTIVE upskilling enrollment. In one transaction under the same lock: end the current enrollment with the existing exit service (reason `UPSKILLING_RESTART`; history is kept, nothing is deleted), close the old cohort with the existing cohort-close service, then run steps 2–8 of R6 for a fresh run. Not active → `409 CONFLICT` ("Nothing to restart; start instead"). Another person's or a STANDARD enrollment → `404 RESOURCE_NOT_FOUND`. |
| R12 | **Completion.** When the existing graduation rules pass, the existing graduation service marks the enrollment graduated. For an upskilling cohort the service **skips the technician certificate** (06 Certificates never creates a `fiber_certificate` row, and shows nothing for it). The **completion record is the existing learning record** (trainee Overview) with `completedOn`; no new artifact. The person can then **Start another** (UP-3 creates a new run because no enrollment is ACTIVE). |
| R13 | **Results are shown instantly.** Exams and knowledge checks in the track are auto-marked by the existing exam scoring and are released at submission. The track contains **no instructor-marked checkpoint, practical or field visit**; if the template does include one, it is **auto-marked and released at once** (never queued for an instructor). Driven by `CohortPolicy` (R14), not by screen code. |
| R14 | **Behaviour by cohort type lives in one place.** A `CohortPolicy.forType(type)` service reads the `UPSKILLING_*` keys of `fiber_central_config` (S9) and answers the questions in section 0.1 (generate attendance? send manager email? raise alerts? reportable?). Jobs and services ask the policy; **no `if (type == UPSKILLING)` is scattered through feature code**. |
| R15 | **Reports are isolated in one place.** One shared predicate (`ReportableCohorts`, a JPA Specification, plus an SQL fragment for native queries) means "cohort_type = STANDARD, or Admin included upskilling". **Every** report, insight, dashboard count and manager email reads through it. A build-failing test (ArchUnit if the project has it, otherwise a unit test that scans report repositories) fails if a report query reads `fiber_cohort` without it. |
| R16 | **Feature flag.** `UPSKILLING_ENABLED` (default true). When false: UP-1 returns `canStart: false`, UP-2 `available: false`, UP-3 and UP-5 `403 FEATURE_DISABLED`. Existing runs stay readable. Also exposed through the existing `GET /api/v2/system/features`. |
| R17 | **Audit and notifications (S7, S8).** UP-3 → `UPSKILLING_STARTED`, UP-5 → `UPSKILLING_RESTARTED` (entity ENROLLMENT, `cohort_id` set; payload: `templateCode`, `versionNo`, `startDate`, previous enrollment id). **No notification and no manager email** (the person did it themselves). Completion is audited by the graduation service as it is today. |
| R18 | **Caching (X9).** UP-1 is one indexed query (roles + latest enrollment + cohort type + overall progress for an ACTIVE run). Response header `Cache-Control: private, max-age=30`; the client invalidates it after UP-3, UP-5 and a lesson or exam completion. No server-side cache. UP-2 is cached 60 s per user's site. |
| R19 | **Admin visibility (D-U4).** Admin sees upskilling runs only through 03 All cohorts with `cohortType=UPSKILLING`. Default is `STANDARD`. Admin does not see lesson-level detail beyond what the cohort Trainees tab already shows. |
| R20 | **Rolling plan: an upskilling run never expires by date.** Trainees leave when their cohort ends; instructors don't, so the dates of an upskilling run **follow the person** instead of ending. The plan stays dated (so the trainee portal, gating and calendar work unchanged), but a **nightly rebase job** keeps it in front of them. For every ACTIVE upskilling enrollment that has an **incomplete plan day dated before today** (or an `end_date` before today), in the site time zone: keep completed days and their dates; re-date every incomplete day **in its original sequence order** onto working days starting the **next working day** (weekends and the cohort's holiday calendar respected); set `end_date` to the last re-dated day. Use the existing plan or extension service for the shift (03 Part C *move / extend*) 🟡 (A14); never hand-write date arithmetic. Result: nothing is ever "behind", the end date moves, and nobody is closed out. Switch off with `UPSKILLING_AUTO_REBASE = false`. |
| R21 | **Rebase job rules (X10).** Idempotent (a second run the same day finds nothing to move); runs per site after the site's day close; batches of 500; resumes after a failure; skips a row another transaction holds (`SKIP LOCKED`) and picks it up next night; touches ACTIVE UPSKILLING enrollments only. Audited as `UPSKILLING_REBASED` (payload: first moved day, days moved, new end date). **No notification** and no manager email. Volume is bounded by the number of upskilling instructors (about 45 rows each), so it stays small even with 1,000 idle runs. |
| R22 | **Lifecycle has no date-based exit.** The standard job that closes a cohort and graduates or exits its trainees **at the cohort end date must skip UPSKILLING** (`CohortPolicy.expiresAtEndDate = false`). An upskilling run ends only by: **completion** (R12) · **Restart** (R11) · **Admin closing it** through the existing cohort and enrollment services · **account deactivation** (the existing 12 Users handler ends the enrollment and closes the cohort 🟡 A15) · optionally **long inactivity**, `UPSKILLING_IDLE_CLOSE_DAYS` (default `0` = never). Closed or ended runs are read-only history. An instructor who stops holding the Instructor persona keeps the Trainee persona and their run. |
| R23 | **Reschedule (UP-6).** The person moves the remaining plan to a start date they choose, for example after leave or a heavy teaching block. Same date rules as R8. It uses the same shift as R20 with the chosen start day; completed days stay. Only the caller's own ACTIVE upskilling enrollment; anything else `404` or `409 CONFLICT`. Audited as `UPSKILLING_RESCHEDULED`. While the plan is parked in the future the rebase job leaves it alone (no incomplete day is in the past), and the trainee view shows its existing "nothing planned today" state. |
| R24 | **History (UP-7).** The person's own runs, newest first, **capped at 20** (not paged, X2: bounded). Status `ACTIVE` · `COMPLETED` · `ENDED` with `endedReason` ∈ `RESTARTED`, `CLOSED_BY_ADMIN`, `INACTIVE`, `ACCOUNT_DEACTIVATED`. The final percentage of an ended run is read from the progress service in one batched call (X4). No new table: history is the enrollments already kept. |

### 0.1 How an upskilling cohort differs from a standard cohort
This is the **change list** for the coding agent. "Owner" is the guide or service that must apply the change. Everything not listed is **identical** (week gating, carry-over, locked days, holiday and graduated states, lesson and exam behaviour, notifications to the trainee, SSE).

| # | Area | Standard cohort | Upskilling cohort | Owner (change needed in) |
|---|---|---|---|---|
| 1 | Created by | Admin (03 CO-3) | The person, by UP-3 | `UpskillingProvisioner` calls the CO-3 service |
| 2 | Size | Up to `max_strength` (500) | Exactly **1** | provisioner |
| 3 | Type flag | `cohort_type = STANDARD` | `cohort_type = UPSKILLING` | 1 new column (section 1) |
| 4 | Template | Admin picks per cohort | **Self-study template** from config; version pinned | 08 (data only), R7 |
| 5 | Start date | Admin sets | The person picks (R8) | provisioner |
| 6 | Instructors | Lead + co-trainers + cover | **None**, never a `fiber_cohort_instructor` row | 03 Part H guard, R9 |
| 7 | Mentor | Linked from field training | None. Ignored by `NO_MENTOR_IN_FIELD` and `MENTOR_COVER_ENDING` | 05, 01 |
| 8 | Attendance sessions | Generated, confirmed by instructor | **Not generated** | 03 Part D (`CA-`) |
| 9 | Marked items | Instructor marks and releases checkpoints and practicals | Self-study only; anything marked is **auto-marked, shown instantly** | 03 Part F (`SC-`), R13 |
| 10 | Field visits | In the template | Not in the track | 03 Part G (`FV-`) |
| 11 | Alerts and daily jobs | Behind, no-activity and attendance alerts; day-close jobs | **Skipped** (`NoActivityJob`, `AttendanceReminderJob`, alert generation, day-close attendance step) | automation jobs via `CohortPolicy` |
| 12 | Manager emails and scorecards | Yes | **Never** | notification / report jobs via `CohortPolicy` |
| 13 | Who sees progress | Instructor, Admin, manager | **The person and Admin only** | R19 |
| 14 | Reports, insights, dashboard counts | Included | **Excluded by default**; Admin can opt in with a filter. Affects `cohortsRunning`, `inTraining`, `behind`, `COHORT_BEHIND`, `RESULTS_TO_RELEASE`, `READY_TO_GRADUATE` and every `RP-` report | 02, 01 (DB-1, DB-2), R15 |
| 15 | Admin cohort list | Listed | **Hidden** unless `cohortType=UPSKILLING` or `ALL` (CO-2 gains this one parameter, default `STANDARD`) | 03 CO-2 |
| 16 | Instructor cohort selector | By assignment | **Never** (no instructor row) | instructor cohort queries |
| 17 | Graduation outcome | Certified Fiber Technician certificate | **Completion record only**, no `fiber_certificate` row | 06, R12 |
| 18 | Trainee navigation | Full 11 items | Server-driven: **Coaching & Feedback hidden**; People shows a **Support card** that points to Administrators instead of trainers and mentor | trainee navigation provider |
| 19 | Trainee identity | Name, cohort code from the cohort | The same fields, from the instructor's own record (cohort code like `FF-UPS-<site>-<yyMM>-<seq>`) | trainee dashboard mapper (read-only change) |
| 20 | Archive | By the existing rule | Only **completed or ended** runs, after `UPSKILLING_ARCHIVE_AFTER_DAYS` (default 90 🟡). An ACTIVE run is never archived | existing archive job |
| 21 | Active per person | One | One, and **not alongside a STANDARD enrollment** (R5) | provisioner |
| 22 | **End date** | Fixed by Admin. At the end date the cohort closes and trainees graduate or exit | **Never expires.** Dates roll forward (R20); the end-date close job **skips** upskilling (R22) | cohort-end job via `CohortPolicy`; rebase job |
| 23 | **Behind, late, overdue** | Derived statuses and alerts (`BEHIND`, `COHORT_BEHIND`, coaching alert) | Never raised: incomplete days are re-dated each night, and the alert jobs are skipped | rebase job, row 11 |
| 24 | Pace and breaks | Cohort calendar only; Admin moves or extends | Person can **Reschedule** (UP-6) | UP-6 |

### 0.2 Config keys (`fiber_central_config`, seeded by a data migration, no schema)
| Key | Default | Use |
|---|---|---|
| `UPSKILLING_ENABLED` | `true` | R16 |
| `UPSKILLING_TEMPLATE_CODE` | *(empty until Admin sets it)* | R7 |
| `UPSKILLING_MAX_START_AHEAD_DAYS` | `30` | R8 |
| `UPSKILLING_REPORTS_INCLUDED` | `false` | R15 (Admin can switch on) |
| `UPSKILLING_ARCHIVE_AFTER_DAYS` | `90` | row 20 (completed or ended runs only) |
| `UPSKILLING_AUTO_REBASE` | `true` | R20 |
| `UPSKILLING_IDLE_CLOSE_DAYS` | `0` (never) | R22 |
Edited through 14 Program settings (PS- endpoints) using the existing config-write service; no new endpoint.

## 1. Data
Minimum change. Reuse first (S3); one column and some config rows.
| Need | Decision | Why |
|---|---|---|
| Cohort type | **Add one column** `fiber_cohort.cohort_type VARCHAR(12) NOT NULL DEFAULT 'STANDARD'` (`STANDARD` / `UPSKILLING`). Backward compatible: v1 ignores it and every existing row is STANDARD. 🟡 If `fiber_cohort` already has a type or kind column that can carry this, **reuse it and add nothing**. | The only fact the schema cannot already express |
| One active enrollment per person | **No DDL.** Row lock on `fiber_user` in the provisioning transaction (R6) plus an existence check. 🟡 Add a unique index (generated column over active statuses) **only if** the concurrency test in section 5 cannot pass with the lock. | Keeps schema change minimal |
| Report isolation | **No view by default.** One shared predicate (R15). 🟡 Add a DB view only if report queries are native SQL that cannot share the fragment. | Same |
| Config | Insert rows in `fiber_central_config` (0.2). | Existing table |
| Template | Data created by Admin in 08. No migration. | Existing tables |
| Enrollment, plan days, lesson progress, instructor rows | **Existing tables and services, no change.** | Reuse |
| Completion record | Existing learning record. **No new table.** | Reuse |
| Index | **None** unless the admin cohort list measures slow with the default `STANDARD` filter (then `(cohort_type, lifecycle_status)`). 🟡 | Cohort count stays small |
Use the project's existing v2 migration tool (`db/migration/v2`). Never alter or drop v1 columns. The PR lists tables and columns reused, columns added (with reason) and each 🟡 decision.

## 2. Endpoints
### UP-1 · GET `{base}/personas`
```json
{ "status": "SUCCESS", "data": {
  "userId": "7001", "displayName": "Tomás Nguyen",
  "personas": [
    { "code": "INSTRUCTOR", "state": "ACTIVE", "home": "/instructor/today", "actorId": "7001" },
    { "code": "TRAINEE", "state": "ACTIVE", "home": "/trainee/dashboard", "actorId": "7001",
      "trainee": {
        "trainingKind": "UPSKILLING",
        "status": "ACTIVE",
        "canStart": false,
        "enrollment": { "enrollmentId": "9120", "cohortId": "4412", "cohortCode": "FF-UPS-DAL-2611-001",
          "cohortType": "UPSKILLING", "status": "ACTIVE", "programPct": 15,
          "startDate": "2026-11-09", "endDate": "2027-01-15", "completedOn": null } } } ] } }
```
- `trainee.trainingKind`: `NONE` (never started) · `UPSKILLING` · `STANDARD` (R5). `trainee.status`: `NOT_STARTED` · `ACTIVE` · `COMPLETED`. `canStart` is true only when no ACTIVE enrollment exists and R16 allows it.
- `state` is `ACTIVE` for every persona listed today. The field is kept for the future locked or waiting-for-approval case; the Administrator index (D4) says there is **no persona approval**, so it is not emitted now.
- `actorId` is the id used in that persona's own paths. 🟡 Confirm whether the trainee path id is the user id or a separate trainee id in the live code, and return the right one.
- `programPct` comes from the existing progress service and is computed only for an ACTIVE run; `100` and `completedOn` when COMPLETED.
- **Per-persona badges ("3 alerts") are deliberately not returned.** They need a cross-module count; add them later as an optional field.

### UP-2 · GET `{base}/upskilling-offer`
```json
{ "status": "SUCCESS", "data": { "available": true, "reason": null,
  "template": { "code": "FF-SELFSTUDY", "versionNo": 2, "name": "Self-study track", "weeks": 9, "lessons": 92,
    "includes": ["Self-paced lessons", "Knowledge checks, marked instantly"],
    "excludes": ["Labs", "Field visits", "Instructor-marked practicals", "Technician certificate"] },
  "startDate": { "default": "2026-11-11", "earliest": "2026-11-10", "latest": "2026-12-10" },
  "timezone": "America/Chicago",
  "notices": { "countedInReports": false, "visibleTo": ["YOU", "ADMINISTRATORS"], "outcome": "COMPLETION_RECORD", "datesRollForward": true },
  "newerVersionThanLastRun": false } }
```
`newerVersionThanLastRun` is true when the person has a completed run on an older template version, so the start page can say "A newer version of the track is available". `available: false` with `reason` ∈ `TEMPLATE_NOT_PUBLISHED`, `FEATURE_DISABLED`, `ENROLLED_IN_PROGRAM`. The UI then shows "Self-study isn't available yet. Ask your Administrator." (or the matching text) and no Start button. `includes` and `excludes` are derived from the template's content types, not typed text. 🟡 If that is hard, return the template's own description.

### UP-3 · POST `{base}/upskilling-enrollments`
```json
{ "startDate": "2026-11-11" }
```
`startDate` is optional. → `201 Created` with `Location: {base}/upskilling-enrollments/9120` and the same `enrollment` object as UP-1. An ACTIVE upskilling enrollment already exists → **`200`** with that enrollment (idempotent, R6). No notification (R17).

### UP-4 · GET `{base}/upskilling-enrollments/{enrollmentId}`
The `enrollment` object of UP-1. Only the caller's own enrollment of type UPSKILLING; otherwise `404 RESOURCE_NOT_FOUND`.

### UP-5 · POST `{base}/upskilling-enrollments/{enrollmentId}/restarts`
```json
{ "startDate": "2026-11-11" }
```
→ `201 Created` with `Location` of the **new** enrollment and `{ "enrollment": { … }, "previousEnrollmentId": "9120" }`. The old run is ended and kept as history (R11). The UI must ask for confirmation first ("Your progress in this upskilling cohort will be cleared"); the API does not.

### UP-6 · POST `{base}/upskilling-enrollments/{enrollmentId}/reschedules`
```json
{ "startDate": "2026-12-07" }
```
→ `200` with the updated `enrollment` (new `endDate`). Moves the **remaining** plan to start on `startDate` (R23); completed days are untouched. Date outside the allowed range or not a working day → `400 VALIDATION_ERROR`. No confirmation is needed in the API; the UI shows the new end date before sending.

### UP-7 · GET `{base}/upskilling-enrollments?status=`
```json
{ "status": "SUCCESS", "data": [
  { "enrollmentId": "9120", "cohortCode": "FF-UPS-DAL-2611-001", "template": { "name": "Self-study track", "versionNo": 2 },
    "status": "ACTIVE", "endedReason": null, "programPct": 40, "startDate": "2026-11-09", "endDate": "2027-01-29", "completedOn": null },
  { "enrollmentId": "8044", "cohortCode": "FF-UPS-DAL-2511-001", "template": { "name": "Self-study track", "versionNo": 1 },
    "status": "COMPLETED", "endedReason": null, "programPct": 100, "startDate": "2025-11-10", "endDate": "2026-02-13", "completedOn": "2026-02-06" } ] }
```
`status` filter: `ACTIVE`, `COMPLETED`, `ENDED` (default all). Newest first, at most 20 (R24). Only the caller's own runs.

## 3. Frontend
| Prototype element | API | Notes |
|---|---|---|
| Persona chip and menu (`personaChip`, `personaMenu`) | UP-1 (`['personas']`) | Row label from `trainee.status`: Start my training · My training · 40% · Completed. Loads once per app start and after a switch; refetch on window focus. |
| Switch row (`persona`) | none | Route to `/instructor/...` or `/trainee/...`; keep the last route of each persona in `sessionStorage`. |
| Back to Instructor (`tvb-*` bar) | none | Route to the stored last instructor route. |
| Trainee start page (`meShell`, `tvstart`) | UP-2 (`['upskilling-offer']`) | Renders `template`, `startDate`, `notices`; hides Start when `available` is false. |
| Start my training (`trstart`) | UP-3 | Then invalidate `['personas']` and route to `/trainee/dashboard`. Disable the button while in flight. |
| Restart my training (`trrestart`) | UP-5 | After the in-app confirm. Invalidate `['personas']` and every trainee query. |
| Reschedule my plan (new, in the Trainee profile menu and on the Trainee start page) | UP-6 | Date picker limited by `startDate.earliest/latest` from UP-2; show the new end date; then invalidate `['personas']` and trainee queries. |
| My training runs (new, Trainee profile menu; also on the completed state) | UP-7 (`['upskilling-runs']`) | Read-only list with status, dates and final %. "Start another" appears when none is ACTIVE. |
| Progress label in the chip (`fa:progress`) | UP-1 | Production: refetch UP-1 after a lesson or exam completion (existing SSE event). No `postMessage`. |
| Everything in the Trainee view | existing trainee endpoints | Unchanged. The server-driven navigation hides Coaching for upskilling (row 18). |
**Production differs from the prototype:** the Trainee view is a lazy-loaded module under `/trainee/...`, not an iframe; persona caches are namespaced and cleared for the persona being left; the run starts on the chosen date, not on the fixed demo day (Week 2 · Day 2).

## 4. Errors
`400 VALIDATION_ERROR` (start date, R8) · `403 FORBIDDEN` (caller isn't `actorId`, or doesn't hold that persona, or inactive) · `403 FEATURE_DISABLED` (R16) · `404 RESOURCE_NOT_FOUND` · `409 ENROLLED_IN_PROGRAM` (R5) · `409 CONFLICT` (nothing to restart or reschedule; stale lock) · `409 CONFLICT_OF_INTEREST` (R10) · `422 TEMPLATE_NOT_PUBLISHED` (R7). Shared checks otherwise.
🟡 The error envelope is whatever the existing v1 `ApiResponse` emits; the examples are abbreviated.

## 5. Edge cases
- [ ] Double-click or retry on **Start** → exactly one cohort and one enrollment; the second call returns `200` with the same enrollment.
- [ ] Two tabs press **Start** at once → one winner, the other gets the same enrollment back (lock, R6). Test with two threads.
- [ ] Instructor with no cohort yet → UP-1 still lists both rows; Trainee start works.
- [ ] Person is a genuine new hire in a STANDARD cohort → `trainingKind = STANDARD`; UP-3 → `409`; their progress **does** count in reports.
- [ ] No template configured → UP-2 `available: false`; UP-3 `422`; nothing created.
- [ ] Template republished mid-run → the run keeps its pinned version.
- [ ] Start date on a weekend or holiday of the site calendar → `400`.
- [ ] Add an enrolled person as trainer of their own cohort, or enrol a trainer into their own cohort → `409 CONFLICT_OF_INTEREST`.
- [ ] Complete the track → graduated, **no certificate row**, completion visible in the learning record; **Start another** works.
- [ ] Restart → old run ended and kept, new run at 0%, old cohort closed; the person never has two ACTIVE enrollments.
- [ ] **Isolation test:** with an upskilling cohort in each state, 02 Reports (all tabs and exports), 01 Dashboard (DB-1, DB-2), the sidebar counts, manager emails, coaching alerts and the instructor cohort selector contain **no trace** of it. With `UPSKILLING_REPORTS_INCLUDED = true` the reports include it.
- [ ] Jobs run on a database with 1,000 upskilling cohorts → no alert, email or attendance session is generated for them; runtime does not grow with them (they exit early).
- [ ] **Date passes with work left** → that night the rebase job moves the incomplete days to the next working days; the run stays ACTIVE, `endDate` moves, no alert, nothing is closed. Run the job twice → the second run changes nothing.
- [ ] **Cohort-end job** runs on the original end date → the upskilling run is **not** closed, graduated or exited.
- [ ] Person is idle for six months → run stays ACTIVE and re-dated nightly (or closes as `INACTIVE` only if `UPSKILLING_IDLE_CLOSE_DAYS` is set).
- [ ] Reschedule to a start date three weeks out → plan parked, no rebase until then; the trainee view shows "nothing planned today"; completed days unchanged.
- [ ] Rebase across a site holiday calendar change or a weekend → no day lands on a non-working day.
- [ ] Instructor finishes days early → those days keep their dates; only incomplete days move.
- [ ] UP-7 with 25 past runs → returns the newest 20.
- [ ] Deactivated user → `403 ACCOUNT_DEACTIVATED` on every call (existing guard).
- [ ] UP-1 p95 under 100 ms with 10,000 users; UP-3 under 1 s.
- [ ] Switching 100 times writes **zero** rows.

## 6. Done
UP-1…UP-7 on the existing cohort, enrollment, exit, graduation and role services; the nightly rebase job and the cohort-end job skip (R20–R22); the `cohort_type` column (or the reused column); config rows; `CohortPolicy` and `ReportableCohorts` wired into every place in section 0.1; trainee navigation for upskilling; certificate skip; conflict-of-interest guard in both services; Bruno requests; tests for section 5 including the isolation test; `API_V2.md` updated; PR lists reuse and 🟡 decisions.

## 7. Build order inside this module
1. `cohort_type` column (or reuse) and config rows; `CohortPolicy`; `ReportableCohorts` plus its architecture test. **Wire the reports and jobs first**, so nothing can leak before the first upskilling cohort exists.
2. Conflict-of-interest guard in the enrollment and trainer services.
3. `UpskillingProvisioner` (R6) and UP-2, UP-3, UP-4, UP-5.
4. UP-1 and the persona registry.
4a. **Rolling plan:** `CohortPolicy.expiresAtEndDate`, make the cohort-end job skip UPSKILLING (R22), the nightly rebase job (R20, R21), UP-6 and UP-7. Do this before the first upskilling run can reach its end date.
5. Trainee navigation and People card for upskilling; certificate skip; auto-release (R13); archive rule.
6. CO-2 `cohortType` filter in 03; the isolation test passes.

## 8. Decisions left to the agent (🟡)
Decide from the live code and record the answer in the PR. Don't ask; pick the option that reuses most.
| # | Question | Default if the code doesn't settle it |
|---|---|---|
| A1 | Is there already a cohort type or kind column? | Add `cohort_type`. |
| A2 | Column type and exact value names | `VARCHAR(12)`, `STANDARD` / `UPSKILLING`. |
| A3 | Is the trainee path id the user id or a trainee id? | Return the right one as `actorId` in UP-1. |
| A4 | Does every user already hold the `TRAINEE` role row? | If not, grant in UP-3 (R4). |
| A5 | Status used to end the old run on restart | The existing exit status, reason `UPSKILLING_RESTART`. |
| A6 | Cohort code generator and its sequence | The existing generator with prefix `FF-UPS-`; retry on a unique-code clash. |
| A7 | Which graduation requirements apply | Data: the self-study template carries its own requirement rows (all lessons, knowledge checks passed); **no mentor sign-off or attendance rule**. |
| A8 | Is exam or checkpoint release instructor-driven in the code? | Add the `CohortPolicy` auto-release (R13). |
| A9 | Real job and notifier class names to skip | Find by search; list them in the PR. |
| A10 | Shared predicate vs DB view; ArchUnit vs unit test | Predicate; ArchUnit only if already a dependency. |
| A11 | DB unique guard for one active enrollment | None, unless the section 5 race test fails. |
| A12 | Who the Support card points to | The existing Administrator contact; no new config. |
| A13 | Package and class names | `…persona.v2` (`controller`, `service`, `dto`, `mapper`); services `PersonaService`, `UpskillingProvisioner`, `CohortPolicy`. |
| A14 | How to shift the remaining plan days (R20, R23) | The existing move / extend service of 03 Part C; if it can't shift only the incomplete days, regenerate the remaining days with the plan service from the new start. |
| A15 | Which existing job closes cohorts at the end date, and what the account-deactivation handler does to enrollments | Find them; make the first skip UPSKILLING through `CohortPolicy`; reuse the second. List both in the PR. |
| A16 | Job runner for the nightly rebase | The existing scheduler and batch pattern (X10). |

## 9. Open points to confirm with the client
| # | Point | Default built |
|---|---|---|
| U1 | **D-02:** is upskilling progress real and tracked? | Yes, excluded from reports. Fallback: a sandbox context provider (in memory, nothing saved) behind the same UP-1 shape. |
| U2 | **D-U1:** what the self-study track contains | Self-paced lessons and knowledge checks. Content is data, so it can change without a release. |
| U3 | **D-U2:** certificate or completion record | Completion record only (R12). |
| U4 | **D-U3:** who supports an upskilling trainee | Administrators, through the Support card. No coaching. |
| U5 | **D-U6:** dated plan or open pace | **Decided: rolling dated plan** (R20). Dates follow the person, so no date ends the run. A date-free open pace is a later option, only if instructors find even rolling dates too rigid. |
| U7 | Should an inactive run ever close on its own? | No (`UPSKILLING_IDLE_CLOSE_DAYS = 0`). Admin can set a limit. |
| U8 | When a newer track version is published, do finished instructors get a top-up? | No. They are told a newer version exists and can **Start another**. |
| U6 | Persona approval (PRD ON-04a) vs Administrator index D4 ("no approval") | No approval; `state` field kept for later. |

## 10. Where this guide differs from the prototype and the PRD
| Where | Prototype v23 / PRD | This guide |
|---|---|---|
| Start | State kept in `localStorage` (`S.tr`) | UP-3 creates a real cohort and enrollment |
| Trainee view | iframe of the trainee prototype, fixed demo calendar | Lazy module on its own route, real dates |
| Progress in the chip | `postMessage fa:progress` | UP-1 refetch after completion event |
| Persona rows | Instructor and Trainee | Same; registry allows more later |
| PRD TR-05 (gating by role) | — | Gating follows the enrollment |
| PRD TR-08 (full program as participant) | — | Self-study track only (section 0.1 rows 8–10) |
| PRD certificate on graduation | — | Completion record only (R12) |
| Cohort end date (trainee model) | Standard plan ends at a fixed date, then graduation or exit | Rolling plan: dates follow the instructor, no date-based exit (R20–R22) |
| Architecture v1.1 | Generated column plus unique index; `vw_reportable_cohort`; `Idempotency-Key` | Row lock; shared predicate; natural-key idempotency (fewer schema changes) |
