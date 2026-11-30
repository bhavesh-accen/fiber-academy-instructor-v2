# Instructor prototype v12: checkpoints, ride-alongs, weekly cards

**Scope.** v12 builds every fix from the gap review into the working instructor prototype, so they are no longer a separate edge-states page. It also corrects the ride-along model:

- **The mentor evaluates every ride.** There is no weekly evaluation window and no minimum number of rides.
- **The instructor never evaluates rides.** They see the mentor's evaluations (read-only) and follow up with the trainee.

**How to review.** Open `index.html`, then use **Demo date** in the bottom bar:
- **Nov 10:** normal day.
- **Nov 20:** a Day 5, plus a graduation.
- **Nov 26:** Thanksgiving.
- **Dec 30:** a program week that runs across Christmas.

The flow map lists a "What's new in v12" card with a link to each area.

---

## 1. Ride-alongs: corrected model

| Before (v11 and the gap review) | Now (v12) |
|---|---|
| 4 window evaluations (Ride W3, W6, W8, W9) covering several rides each | **One evaluation per ride.** Every ride a trainee takes gets its own mentor evaluation on the 8 RIDE criteria. |
| The instructor "confirmed or adjusted" the mentor's ratings and released them | **The mentor submits; the instructor only views.** The rating form, "Upload mentor ratings", the pre-fill automation and "Mentor vs your rating" are all removed. |
| Draft rating changes appeared in the feed | The feed shows only **ride logged / absent / cancelled / evaluation submitted / evaluation updated**. Drafts are never shown. |
| Graduation needed "4 ride evaluations passed" | Graduation needs **every ride evaluated by the mentor**. The mentor sign-off remains the readiness judgement. |
| D2 "minimum rides to evaluate" | **Dropped.** Absent and cancelled rides have no evaluation; they only affect ride attendance. |
| R8 "move in the middle of a ride window" | **Doesn't apply any more.** Each ride belongs to the cohort and mentor where it happened. |

**Screens**
- **Ride-alongs › Mentor updates:** what the mentor did, newest first. Each row has View and Feedback.
- **Ride-alongs › Ride evaluations:**
  - KPIs: rides evaluated ÷ rides taken, waiting with the mentor (with the overdue count), average RIDE score, rides below standard.
  - **Waiting for the mentor** list: due date (the next training day) and overdue count in **training days**. There's a Remind button, limited to once a day per ride day.
  - Trainee × ride-day matrix. Each cell is the average for that ride, or ⏱ (not submitted), A (absent), C (cancelled) or E (excused). There's a week filter, and a holiday marker in the column header.
- **Ride-alongs › Results & analytics:** average per RIDE criterion (weakest highlighted), average by ride week, and every trainee sorted lowest first.
- **Ride view (modal):** ride log, then the mentor's evaluation of *that* ride:
  - before the mentor submits: "Waiting for Rob · due … · N training days overdue" and Remind;
  - after: read-only stars, Meets / Below standard, and the submitted date.
  
  Then the ride's history and feedback to the trainee. Feedback is closed for graduated, exited and moved trainees.
- **Trainee profile:** rides grouped by week as chips (average, With mentor, Overdue, Absent, Cancelled). Click a chip for the ride.
- **Attendance › Ride-alongs:** cancelled rides show **C** and don't count against the trainee. The column after a holiday shows "after holiday".
- **Today / Graduation:** shows "N ride evaluations overdue with the mentor", and the "can't graduate until … evaluates their remaining rides" notice with Remind. Graduate stays off until every ride is evaluated.

**Rules used (from config)**
- **Meets standard:** average ≥ `rideStandard` (3) **and** no criterion at 1.
- **Due:** by the end of the next training day (`mentorDueDays` = 1). Weekends and holidays are skipped automatically, because days are counted in the plan.
- **Coaching alert:** when the latest submitted ride is below standard.
- **Early warning:** when the last 2 submitted rides are below standard.

---

## 2. Gap review status

| # | Item | Status in v12 |
|---|---|---|
| X1 | No holiday/weekend state | **Done.** Per-cohort `dayContext`:<ul><li>Today shows a holiday card with the resume date.</li><li>Attendance, Ride-alongs, Trainees and Checkpoints show a banner.</li><li>"Today is a ride day", attendance badges and today's session are hidden.</li><li>The grid "today" cell is not shown.</li></ul> |
| X2 | Temp-ID trainees | **Done.**<ul><li>`TMP-…` ID with a Temporary ID tag in the list, profile, drawer, queues, exits and moves.</li><li>Search and uploads match on the temp ID.</li><li>CSV exports use employee ID or temp ID.</li></ul> |
| X3 | Hard-coded thresholds | **Done.** `CONFIG` in `data.js` holds attendance threshold, exam pass, practical pass, ride standard, retakes allowed, day close time and mentor due days. Screens read from it. |
| X4 | Certificate year | **Done.** Shows the full date with the year (FF-DAL-2611 → Jan 8, 2027). Archive date also has the year. |
| X5 | Removed items still in code | **Done.** Book 1:1 (button, action and template), pre-fill rides toggle, "Mentor vs your rating", the ride branch of the rating form, and the ride upload type are all deleted, not hidden. |
| X6 | Extended vs Moved | **Done.** Two outcomes. If no later cohort exists, the move dialog offers **Extend instead**. |
| C1 | Released with no attempt | **Done.**<ul><li>The row shows "No attempt yet / Not assessed · absent <date>".</li><li>Release is disabled.</li><li>**Book make-up** goes on the next training day; the trainee and manager are notified.</li></ul> |
| C2 | Retake / re-assess loop | **Done.**<ul><li>A retake score after a Not yet puts the trainee back in the queue as **attempt 2** ("Retake in · 87% (was 74%)").</li><li>A Not-yet practical has **Re-assess**.</li><li>Earlier attempts are listed in the dialog.</li><li>Retakes are limited by `retakesAllowed` (1); after that, the dialog points to move, extend or exit.</li></ul> |
| C3 | Editing final results | **Done.** No Edit for graduated, exited or moved trainees or a non-active cohort. The dialog shows "Final — graduated Jan 8, 2027. Contact Admin to correct." |
| C4 | Moved trainees | **Partly done in the prototype.** The move dialog states the rule (passed checkpoints carry over; not-yet ones are retaken). Because the prototype doesn't render the target cohort's roster, "Carried over" rows there aren't shown. |
| C5 | Open evaluations of exited/moved trainees | Already excluded from queues and counts (non-active enrollments). |
| C6 | No manager | **Done.**<ul><li>"No manager assigned" pill.</li><li>Release goes in-portal only.</li><li>Bulk send skips them and says how many were skipped.</li></ul> |
| C7 | Edit after sending to the manager | **Done.** On re-release: "Priya got the earlier result on … — send the updated result". The send is marked as an update. |
| C8 | Retake date over a holiday | **Done.** The template uses `{next}` = the next training day. Make-up and retake dates skip holidays. |
| C9 | Released by (cover) | **Done.** "Released by Tomás Nguyen (cover) · Nov 20". |
| R1 | Scores visible before submit | **Done.** Nothing is shown before submission: the modal, feed, matrix, profile and weekly card show only "With mentor". |
| R2 | Due / overdue / chase | **Done.** See §1. |
| R3 | Minimum rides | **Dropped** (see §1). |
| R4 | Cancelled ride | **Done** as Excused with a reason (no schema change). Shown as **C**. |
| R5 | Holiday inside rides | **Done.** "After holiday" marker in the ride log and the evaluation matrix. |
| R6 | Feedback to graduated/exited/moved trainees | **Done.** Closed, with the reason shown. |
| R7 | Final rides vs graduation | **Done.**<ul><li>Graduation notice with Remind.</li><li>L1 W9: graduated trainees can still answer for 7 days (Remind is hidden after that).</li></ul> |
| R8 | Move mid-window | Not applicable (per-ride model). |
| W1 | Day-5 card shared too early | **Done.** The default is the last *closed* week. The current week is "in progress", and Share is disabled until `<Day 5>, 5:00 PM`. |
| W2 | Program week ≠ calendar week | **Done.** Holiday chips (e.g. Christmas Eve, Christmas Day) and "5 training days over 9 calendar days". The automation runs per cohort after the week closes, not on Friday. |
| W3 | All-excused shows 0% | **Done.** Shows "—" and is left out of averages (attendance rate is `null`). |
| W4 | Moves on the card | **Done.** KPI "Left this week: exits · moved"; the row is tagged "Moved to …". Moves now record the day of the move. |
| W5 | No manager on share | **Done.** The share dialog lists who is skipped. |
| W6 | Notes after sharing | **Done.** **Edit & share again** unlocks the notes; "Shared Nov 20 · updated Nov 23". |
| W7 | Results not released yet | **Done.** The share dialog warns about pending checkpoints, and about rides still with the mentor (count only). |
| W8 | Final-week outcomes | **Done.** Week 9 of a completed cohort shows the outcomes KPI. |
| W9 | Shared by (cover) | **Done.** |
| W10 | Exited in the card's week | **Done.** Included in that week only, tagged "Exited". |

---

## 3. API impact (no new tables)

| Change | Where |
|---|---|
| **Ride evaluations keyed per ride, not per week window.** Replace `/ride-evaluations/{code}` (r3/r6/r8/r9) with `/ride-evaluations/{rideId}` on the instructor read endpoints, and drop any window/code grouping. | Instructor ride read service |
| Ride evaluation item: `{ rideId, date, planDay, attendance, cancelReason, hours, jobs, mentorNote, status: SUBMITTED\|WITH_MENTOR, dueDate, overdueTrainingDays, submittedOn, params[8]\|null, avg\|null, meetsStandard\|null }`. `params` and `avg` are **null until SUBMITTED** (`RideVisibilityPolicy`). | Same DTO |
| Summary per trainee and per cohort: `ridesTaken`, `evaluated`, `withMentor`, `overdue`, `avg`, `belowStandard` (submitted only). | Ride summary query, weekly card, graduation readiness |
| Graduation readiness: ride requirement = `withMentor == 0`. | Readiness service |
| `POST …/rides/{rideDate}/mentor-reminders`: existing notification, at most once per ride day per day. | Notifications |
| Remove all instructor **write** endpoints for ride evaluations, and the ride-ratings upload type. | Ride service, uploads |
| Checkpoints: `422 NO_ATTEMPT` on release; `409 RECORD_FINAL` on draft/reopen for graduated, exited or moved trainees or a non-active cohort; a newer attempt → `PENDING` with `releaseNo + 1`, history kept; `releasedBy` returned. | Checkpoint evaluation service |
| `dayContext` per cohort on the instructor shell/Today (reuse `DayContextService`). | Shell |
| `manager: null` plus `skipped[]` on manager sends and the weekly share; `identity { state, employeeId, tempId }` on trainee DTOs. | DTO mapper, share services |
| Weekly card: `closed` flag (last plan day + `DAY_CLOSE_TIME` passed); share returns `409 WEEK_NOT_CLOSED`; `joinedOn` / `movedOutOn` on rows; `attendancePct` can be null. | Weekly card service |

---

## 4. Open decisions (defaults used in the prototype)

| # | Question | Default used |
|---|---|---|
| D1 | Retakes per checkpoint | 1 (`retakesAllowed`) |
| D2 | Is a ride pass/fail needed for graduation, beyond "every ride evaluated" and the mentor sign-off? | No. Below-standard rides drive alerts and coaching only. |
| D3 | Cancelled ride: Excused + reason, or its own status | Excused + reason |
| D4 | L1 W9 after graduation | Answerable for 7 days |
| D5 | Mentor due time for a ride evaluation | End of the next training day |
| D6 | Weekly card trigger | After the week's last training day closes, per cohort |
| D7 | Temp-ID trainee graduating before verification | Allowed, with a warning; the certificate shows the employee ID once issued |
| D8 | CLIMB practical owner | Still open; no change |

---

## 5. Where the code changed

| File | Change |
|---|---|
| `data.js` |<ul><li>`DEMO_DATES` and `TODAY` read from the switcher.</li><li>`CONFIG`.</li><li>`EVALS` holds checkpoints only.</li><li>`RIDE_RULE`, `L1_POINTS`, `RIDE_CANCEL`.</li><li>Templates: Book 1:1 removed, retake uses `{next}`.</li><li>`MENTOR_ACTIONS` removed.</li></ul>|
| `app.js` | Seeding:<ul><li>`dayContext` (`off`, `offName`).</li><li>Temp IDs and no-manager trainees.</li><li>Absent-on-checkpoint cases, retake history, cancelled rides.</li></ul>Engine: `evData` (attempts, `noAtt`, make-up), `finalWhy`, ride model (`rideOf`, `ridesOf`, `rideSum`).<br>Rewritten: `vEvalHub`, `evForm`, `evModal`, `vRideHub`, `vRideResults`, `rideView`, `vRides`, the weekly functions (`weekStats` … `vWeekly`) and `reqs`.<br>New actions: `makeup`, `reassess`, `mrem`, `mremall`, `wkedit`, `extok`. |
| `styles.css` | v12 block at the end: holiday states, ride chips and matrix, temp-ID tag, checkpoint states, demo-date control. |

---

## 6. Tests to add
- [ ] **Thanksgiving (Nov 26), FF-DAL-2611.** Today shows the holiday card with "resumes Mon Nov 30". There is no attendance badge, no "ride day" and no today cell.
- [ ] **Every ride gets exactly one evaluation.** Absent, cancelled and excused rides have none. No minimum count anywhere.
- [ ] **Before the mentor submits,** no score appears anywhere: modal, feed, matrix, profile chips, weekly card, CSV.
- [ ] **Overdue on Dec 30 is counted in training days** across Christmas (Dec 28 ride → 1 day overdue).
- [ ] **Graduate is disabled** while any ride is with the mentor, then enabled once all are submitted.
- [ ] **Exam not attempted:** Release is disabled; make-up is booked on the next training day; the uploaded score returns the trainee to the queue.
- [ ] **Retake after Not yet:** "Retake in · x% (was y%)" appears; history shows attempt 1.
- [ ] **Graduated trainee:** no Edit, feedback closed, the certificate year is 2027 for FF-DAL-2611.
- [ ] **Weekly card on Fri Nov 20 (Day 5):** Share is disabled and the "in progress" notice is shown.
- [ ] **Week 8 on Dec 30:** Christmas chips are shown. An all-excused trainee shows "—".
- [ ] **Temp-ID trainee:** found by TMP ID; skipped on manager sends with a message; release shows in-portal only.
