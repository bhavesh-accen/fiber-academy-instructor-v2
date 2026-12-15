# Fiber Academy · Instructor prototype v19 — changes since v18.2

These changes apply on top of the v18.2 complete guide (`README_Instructor_v18_2.md`). Where they differ, this file replaces the matching rules in that guide.

## 1. Company account = user ID + company email
- A company account is identified by a **company user ID** such as `ab1235`. The sign-in email is always `ab1235@att.com`.
- The domain is a **single setting** (`COMPANY_DOMAIN`, currently `att.com`), so it isn't hard-coded anywhere else.
- Anywhere an ID is entered, the portal accepts either form, `ab1235` or `ab1235@att.com`, in any letter case. It stores the **user ID** and displays the **email**.
- **Format rule:** 2–3 letters followed by 3–6 digits. Examples: `ab1235`, `tjk48261`.
- **Checks:**
  - wrong format
  - a different email domain
  - an ID that is already in use by another person in the portal.
- Demo data now uses user IDs instead of `E######` employee numbers. This covers existing trainees, people who signed in as Trainee, and the sign-in demo.

## 2. Linking a single trainee
- **Link company account** on a row opens an in-app panel instead of a browser pop-up. It shows:
  - the trainee's name, temporary ID and cohort
  - one field with a fixed `@att.com` suffix
  - a live preview: *"Their sign-in will be tj4826@att.com"*
  - an error message under the field when the ID is invalid or already used
  - a note on what happens: history moves over, the temporary ID stops working, and company sign-in is used from then on.
- Enter or **Link** saves.

## 3. Bulk linking (**Link accounts in bulk**)
Clear three-step instructions:
1. **Download the list**: a CSV of everyone still on a temporary ID, with an empty last column. Or ask HR for one.
2. Fill in each person's **company user ID** (`ab1235`) or email (`ab1235@att.com`).
3. Paste it back, one person per line with the temporary ID first. Commas, tabs, semicolons or spaces all work, and a header row is ignored.

**Check the list** shows a preview before anything is saved. Each line is marked:

| Status | Meaning |
|---|---|
| Ready | Will be linked |
| Already linked | Skipped |
| Not a temporary ID in your cohorts | Skipped |
| Appears twice in the list | Same temporary ID or user ID used twice; the first one wins |
| Already in use | That user ID belongs to someone else |
| Format message | No temporary ID on the line, an invalid user ID, or the wrong domain |

**Link N trainees** links only the Ready lines and shows how many were skipped. **Check again** re-runs the check after you edit the list.

## 4. No browser pop-ups anywhere
- **Every** browser `confirm` and `prompt` in the prototype now uses an in-app dialog. That covers:
  - reset password
  - remove a trainee
  - cancel a cohort
  - end a cover
  - reinstate an exit
  - continue with no trainees
  - add a new hire with no contact details
  - reset demo data
  - delete or clear comments
  - the legacy manager-email edits.
- Each dialog has a title, a short explanation, **Cancel**, and **Continue** or **Yes, continue**. Destructive actions use a red button.
- Esc or clicking outside cancels.
- Dialogs sit above any open panel, so nothing typed in that panel is lost.

## 5. Text updates
- Trainee sign-in subtitle: *"New hires use a temporary ID until their company account (user ID @att.com) is linked."*
- New-hire form: **Already has a company account?** asks for the company user ID or email.
- Row action: **Link company account**. Header button: **Link accounts in bulk**.

## Backend notes
- `user.company_uid` is unique, and `work_email` = `company_uid@COMPANY_DOMAIN`.
- The linking APIs accept a user ID or email, normalise it to lowercase, and validate the format, domain and uniqueness.
- **Bulk link:** an endpoint that validates the whole list first and returns a status for each line, then a second call commits only the valid lines. Every link is recorded in `user_id_history`.

## Open questions
1. Is the user-ID format exactly 2 letters + 4 digits, or can it vary? The prototype allows 2–3 letters + 3–6 digits.
2. Is the domain always `att.com`, or are there contractor or partner domains?
3. Should bulk link also accept a file upload (CSV), not just pasting?
