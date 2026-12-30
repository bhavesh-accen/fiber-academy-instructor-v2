/* Fiber Academy · trainee prototype · identity context
   The trainee prototype used to hard-code one learner (Dane Johnson · FF-DAL-2611).
   This file is loaded FIRST and defines window.FA_CTX so the same code can run as:
     • ?ctx=cohort      (default)  the demo learner in a teaching cohort — unchanged behaviour
     • ?ctx=upskilling  an instructor/admin going through the program in their own
                        personal upskilling cohort (architecture doc §5, option A)
   Other query params: n = full name, i = user id, embed=1 = hosted inside another prototype.
   In production none of this exists: the trainee module reads GET /api/v2/trainee/me/dashboard
   and the identity comes from the token (see docs/Instructor_Trainee_Switch_Architecture.md §7). */
(function () {
  var q = new URLSearchParams(location.search);
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var mode = q.get("ctx") === "upskilling" ? "upskilling" : "cohort";
  var C = {
    mode: mode, embed: q.get("embed") === "1", uid: "demo",
    name: "Dane Johnson", first: "Dane", last: "Johnson", ini: "DJ",
    cohort: "FF-DAL-2611", cohortFull: "FF-DAL-2611 · Dallas", role: "Trainee",
    coach: "Tomás Nguyen", coachIni: "TN", coachDesc: "Runs your cohort and marks the Safety Competency Check.",
    emerg: "Laura Johnson"
  };
  if (mode === "upskilling") {
    var full = (q.get("n") || "Instructor").trim(), parts = full.split(/\s+/);
    C.uid = (q.get("i") || "me").replace(/[^\w-]/g, "");
    C.name = esc(full); C.first = esc(parts[0]); C.last = esc(parts.slice(1).join(" "));
    C.ini = esc((parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase());
    C.cohort = "UPSK-" + C.uid.toUpperCase();
    C.cohortFull = "Personal upskilling cohort";
    C.role = "Trainee · upskilling";
    C.coach = "Academy Support"; C.coachIni = "AS"; C.coachDesc = "Fiber Academy support team. Marks your checkpoints and answers your questions.";
    C.emerg = "";
  }
  C.storeSuffix = mode === "cohort" ? "" : ":" + mode + ":" + C.uid;
  window.FA_CTX = C;
  if (C.embed) document.documentElement.classList.add("embed");
})();
