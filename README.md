# Fiber Academy · Instructor prototype · v15 changes

This release covers the client's comments. Open `index.html` to view the prototype.

| # | Client comment | Decision | In this mock |
|---|---|---|---|
| 1 | Week-level gating, not day-level | **Picked now** | Yes |
| 2 | Fix the wording; suggested messages should come from the database | **Wording fixed now. Database-driven messages later** | Wording only |
| 3 | How to add resources for each session | **Picked now (design below)** | Yes (display) |
| 4 | What does Download do when everything is an external link? | **Download removed** | Yes |
| 5 | Remove Excused from attendance; add notes for Late and Absent | **Picked now** | Yes |

---

## 1. Week-level gating (trainee only)

**Rule**
- Gating applies to the **trainee** only. Instructors, mentors and admins can always see every week.
- **Day level:** there is no lock. Lessons a trainee doesn't finish carry forward to the next day, and the trainee keeps working on them.
- **Week level:** the trainee moves on to the next week only when **every self-paced lesson in the current week is complete**. Until then the next week stays locked for that trainee, even if the calendar has moved on.
- Labs, field visits and checkpoints stay on their scheduled days and are recorded by the instructor or mentor. They don't block the week.

**Instructor view (trainee page › Modules & lessons)**
- **On track:** a note shows *"Unfinished lessons carry forward day to day. Week 3 opens for Aisha only after all of Week 2 is complete — 25 lessons left this week."*
- **Held:** if a past week is still incomplete, a red note shows *"Noah is held in Week 4. 2 lessons from Week 4 still open — Week 5 stays locked for Noah until they're done"*, with a **Nudge** button. Example in the demo: FF-HOU-2610 › Noah Bennett.
- Week tabs show a lock icon. Hovering over the next week shows "Opens for {name} once Week N is complete".
- The label "Not complete · behind" now reads **"Not complete · carried forward"**.

**Backend (small)**
- Each trainee's current week is the lowest week that still has an incomplete self-paced lesson, capped at the cohort's calendar week.
- A lesson is unlocked if its week ≤ the trainee's current week **and** its day has started. Unfinished earlier days stay open.
- No new table. The value is derived from lesson progress. Add `currentWeek` and `weekLocked` (true/false) to the trainee dashboard and plan responses.

**Trainee portal (follow-up):** show the next week as locked, with the message *"Finish the remaining N lessons in Week X to unlock Week Y."*

**To confirm:** what happens if a trainee is still held when the cohort reaches a checkpoint or field-visit week? We suggest the scheduled activity still goes ahead, and only the self-paced lessons stay locked.

---

## 2. Suggested messages

- **Now:** the wording is cleaned up and "Ride follow-up" is now **"Field visit follow-up"**. The label changes from "Or use a template" to **"Suggested messages"**.
- **Later (deferred, as agreed):** move the messages to the database. They would be an Admin-managed list with columns `id, title, body, placeholders, active, sort_order`, read by the Coaching and Message pop-ups. Placeholders such as `{first}`, `{day}`, `{n}` and `{next}` are filled in by the server. This is parked because choosing the right message per situation needs more design.

---

## 3. Resources for each session

**How they are added**
- **Admin** attaches resources to a **template day (session)** while building the program template. A resource is a title, type (guide, slides, checklist, handout, video, equipment list, form) and an **external link** (SharePoint or another source).
- Every cohort using that template gets them automatically. Nothing is added per cohort.
- Program-wide resources (handbook, overview deck) are attached at program level and show under **Resources › Program-wide**.
- Instructors **view and open** resources. They do not upload them.

**Data (minimal)**
- `resource (id, title, type, url, note, updated_at)`. Reuse the existing resources table if there is one.
- `template_day_resource (template_day_id, resource_id, sort_order)`. This is the only new link table.
- Program-wide resources are tagged by `program_id` (no day).

**In the mock:** each session's materials (Today, Schedule, session pop-up) show **"Open link"** with the line *"Links are added by Admin to this session in the program template."*

---

## 4. Download button: removed

Every resource is an external link, so the portal has no file to download.
- "Download all" (session pop-up, Today panel, Resources page) and the per-item download icon are **removed**.
- **Open link** opens the source in a new tab. If the source is SharePoint, the instructor downloads from there.
- Not added: a "copy all links" option (can be added later if asked).

Other downloads are unchanged because the portal generates those files itself: Excel exports, upload templates, Outlook calendar files, certificates and weekly cards.

---

## 5. Attendance: no Excused; notes for Late and Absent

- The marks are now **P (Present), L (Late) and A (Absent)**. The Excused option is removed everywhere: today's sheet, the correction pop-up, the upload template and parser, legends, KPIs and help text.
- **Rate** = present or late ÷ training days.
- Selecting **L** or **A** shows a note field. **The note is required.** Confirming attendance is blocked until every late or absent trainee has one ("Add a note for Dane (late or absent)").
- After confirming, the note shows under the mark. Notes also appear in:
  - the corrections pop-up (past days);
  - the progress grid tooltip and the day pop-up;
  - the trainee page: **"Late and absent · with notes"** (most recent 8).
- **Upload:** the attendance template now has a `note` column. A row with L or A and no note is rejected.
- **Cancelled field visits** (mentor's truck, weather, customer) stay as **"Ride cancelled"**. They are not counted against the trainee. This is not an Excused mark.

**Backend (small)**
- `attendance.status` allows `P | L | A` only. Existing `E` rows need migrating: we suggest P, to be confirmed with the client.
- Add `attendance.note` (text, required when status is L or A). Check this on save and on upload.

---

## Open points to confirm
1. Is a note **required** for both Late and Absent, or only for Absent? (The mock requires both.)
2. How should existing **Excused** records be migrated: to Present, or left out of the rate?
3. Gating: if a trainee is still held when the cohort reaches a field-visit or checkpoint week, does the scheduled activity go ahead? (We suggest yes; only self-paced lessons stay locked.)
4. Can instructors add their own links to a session, or is it Admin only? (The mock assumes Admin only.)

## Files changed
`app.js` (attendance, gating, resources, labels) · `data.js` (suggested message wording) · `styles.css` (note field) · `README.md` (this file)
