/* ===== Fiber Academy · Instructor prototype · data =====
   Same 9-week Reimagined New Hire Training plan as the trainee portal.
   Instructor: Tomás Nguyen · Dallas Training Center.             */
/* demo date — switch it from the prototype bar (Nov 10 default · Fri Nov 20 · Thanksgiving · Dec 30) */
const DEMO_DATES = [["2026-11-10", "Tue, Nov 10 · normal day"], ["2026-11-20", "Fri, Nov 20 · Day 5 · graduation"], ["2026-11-26", "Thu, Nov 26 · Thanksgiving"], ["2026-12-30", "Wed, Dec 30 · after Christmas"]];
const TODAY = (() => { let v = null; try { v = localStorage.getItem("fa-instructor-demo-date"); } catch (e) {} const ok = DEMO_DATES.some(d => d[0] === v); const [y, m, d] = (ok ? v : "2026-11-10").split("-").map(Number); return new Date(y, m - 1, d); })();
/* values that come from configuration in the real portal (never hard-coded in screens) */
const CONFIG = { attThreshold: 90, examPass: 80, pracPassAvg: 2.5, rideStandard: 3, retakesAllowed: 1, dayCloseTime: "5:00 PM", mentorDueDays: 1 };
const HOLIDAYS = { "2026-07-03": "Independence Day (observed)", "2026-09-07": "Labor Day", "2026-11-26": "Thanksgiving", "2026-11-27": "Day after Thanksgiving", "2026-12-24": "Christmas Eve", "2026-12-25": "Christmas Day", "2027-01-01": "New Year's Day" };
function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function buildPlan(start) {
  const out = []; let c = new Date(start);
  for (let i = 0; i < 45; i++) {
    while (c.getDay() === 0 || c.getDay() === 6 || HOLIDAYS[iso(c)]) c = new Date(c.getFullYear(), c.getMonth(), c.getDate() + 1);
    out.push(new Date(c)); c = new Date(c.getFullYear(), c.getMonth(), c.getDate() + 1);
  }
  return out;
}
/* ---- 9-week template ---- segs: [type, label, days] */
const WEEKS = [
  { n: 1, title: "Ladder and Pole Aptitude", segs: [["train", "Ladder and Pole Aptitude", 5]] },
  { n: 2, title: "Safety Fundamentals", segs: [["train", "Safety Fundamentals", 5]] },
  { n: 3, title: "Field Mentor Dispatch", segs: [["disp", "Field Mentor Dispatch", 3], ["chk", "Safety Competency Check", 1], ["disp", "Field Mentor Dispatch", 1]] },
  { n: 4, title: "Expert Path Fiber Installation · Part 1", segs: [["train", "Expert Path Fiber Installation", 5]] },
  { n: 5, title: "Expert Path Fiber Installation · Part 2", segs: [["train", "Expert Path Fiber Installation", 5]] },
  { n: 6, title: "Onboarding · Dispatch & Field Visits", segs: [["disp", "Onboarding Vehicle, Tools, & Supplies", 1], ["ride", "New Hire Dispatch & Field Visit", 2], ["chk", "L1 Feedback and Field Visit Observation", 1], ["ride", "New Hire Dispatch & Field Visit", 1]] },
  { n: 7, title: "Expert Path Fiber Repair · Capstone", segs: [["train", "Expert Path Fiber Repair", 3], ["chk", "Capstone", 2]] },
  { n: 8, title: "Leading Installs", segs: [["ride", "New Hire Dispatch & Field Visit", 3], ["chk", "L1 Feedback and Field Visit Observation", 1], ["ride", "New Hire Dispatch & Field Visit", 1]] },
  { n: 9, title: "Working Independently", segs: [["ride", "New Hire Dispatch & Field Visit", 3], ["chk", "L1 Feedback and Field Visit Observation", 1], ["ride", "New Hire Dispatch & Field Visit", 1]] }
];
function dayType(w, d) { let k = 1; for (const s of WEEKS[w - 1].segs) { if (d >= k && d < k + s[2]) return { type: s[0], label: s[1] }; k += s[2]; } }
const WEEK_INFO = {
  1: ["Getting started", "Orientation, then ladders and poles in the pole yard."],
  2: ["Safety first", "Voltage testing, PPE, hazards, driving and first aid, practised in the Safety Lab."],
  3: ["Out in the field", "Field visits with the mentor on live jobs. Safety Competency Check on Day 4."],
  4: ["Building the connection", "Expert Path Install part 1: fiber, PFP, serving terminal, premises."],
  5: ["Lights on", "Expert Path Install part 2: closeout and full install in the lab."],
  6: ["Your own truck", "Vehicle and tools, then leading parts of real installs. Field visit review Day 4."],
  7: ["Fix it right", "Repair process and lab, then the two-day Capstone."],
  8: ["Leading the job", "Trainees lead installs. Field visit review Day 4."],
  9: ["Ready to go", "Independent jobs, final field visit review, graduation."]
};
/* day titles + number of self-paced items + whether you run a lab that day */
const DAY_INFO = {
  1: [["Welcome & orientation", 2, "Orientation + pole yard"], ["Ladders in the pole yard", 1, "Pole yard"], ["Pole climbing", 1, "Pole yard"], ["Working at height", 1, "Pole yard"], ["Climb practical", 1, "Pole yard · practical"]],
  2: [["Safety self-study", 16, ""], ["Confined spaces + Safety Lab", 7, "Lab B · Safety Fundamentals Lab"], ["Field safety & emergencies", 12, ""], ["Defensive driving + conduct", 10, "Classroom · Defensive Driving"], ["First aid & hazard communication", 3, "Classroom · First Aid / CPR / AED"]],
  3: [["Field visit with mentor", 0, ""], ["Field visit with mentor", 0, ""], ["Field visit with mentor", 0, ""], ["Safety Competency Check", 0, "Exam in portal"], ["Field visit with mentor", 0, ""]],
  4: [["Fiber fundamentals & the PFP", 7, "Install lab · PFP"], ["Mechanical connections & terminal", 14, "Install lab · Mechanical connections"], ["Serving terminal lab + premises", 3, "Install lab · Serving terminal"], ["Premises lab + test & turn-up", 5, "Install lab · Premises"], ["Internet & Phone", 4, "Install lab · Internet & Phone"]],
  5: [["Closeout & full install", 2, "Install lab · Expert Path Install"], ["Install practice", 0, "Install lab"], ["Install practice", 0, "Install lab"], ["Install practice", 0, "Install lab"], ["Install review", 0, "Install lab · review"]],
  6: [["Truck, tools & supplies", 0, ""], ["Field visit with mentor", 0, ""], ["Field visit with mentor", 0, ""], ["Feedback + field visit review", 0, "Field visit review"], ["Field visit with mentor", 0, ""]],
  7: [["Ladders refresher lab", 0, "Pole yard · refresher"], ["Repair process", 3, ""], ["Repair lab", 0, "Install lab · Expert Path Repair"], ["Capstone · written", 0, "Exam in portal"], ["Capstone · practical", 0, "Install lab · practical"]],
  8: [["Lead installs", 0, ""], ["Lead installs", 0, ""], ["Lead installs", 0, ""], ["Feedback + field visit review", 0, "Field visit review"], ["Lead installs", 0, ""]],
  9: [["Work on your own", 0, ""], ["Work on your own", 0, ""], ["Work on your own", 0, ""], ["Final feedback + field visit review", 0, "Field visit review"], ["Graduation", 0, "Graduation"]]
};
const RIDE_CRITERIA = ["Safety & PPE on site", "Customer greeting & professionalism", "Drop placement", "ONT install & activation", "Testing & documentation", "Clean-up & site exit", "Asks for help appropriately", "Time management"];
/* v15 · suggested messages — in the live portal these come from the database (Admin-managed list), not from code */
const FEEDBACK_TEMPLATES = [
  ["Catch up today", "Hi {first}, you have {n} lesson(s) still open from {day}. Please finish them before today's lab. I'll check in with you at the end of the day."],
  ["Great progress", "Great work this week, {first}. You're up to date with everything. Keep it up."],
  ["Missed session", "Hi {first}, I didn't see you at {day}'s session. Please let me know what happened so we can plan a make-up."],
  ["Retake booked", "Hi {first}, let's go through your exam together. Your retake opens on {next}. Please review the lessons linked in your result first."],
  ["Field visit follow-up", "Hi {first}, your mentor's notes from {day}'s field visit point to a few areas to work on. Let's go over them before your next field visit."]
];
/* ---- instructor + cohorts (seeded demo data) ---- */
const ME = { name: "Tomás Nguyen", ini: "TN", role: "Instructor", site: "Dallas Training Center" };
const NAMES = ["Dane Johnson", "Tanya Brooks", "Marcus Lee", "Sofia Reyes", "Kevin Park", "Aisha Khan", "Luis Ortega", "Mei Chen", "Jordan Hayes", "Priscilla Gomez", "Andre Williams", "Hannah Patel", "Victor Nguyen", "Brianna Scott", "Omar Haddad", "Emily Carter", "Tyrell Jackson", "Grace Kim", "Noah Bennett", "Chloe Adams", "Ethan Rivera", "Zoe Mitchell", "Isaac Turner", "Lily Foster", "Mason Hughes", "Ava Coleman", "Lucas Price", "Nora Simmons", "Owen Ward", "Ruby Bryant", "Caleb Flores", "Ivy Russell", "Leo Griffin", "Maya Hayes", "Julian Diaz", "Stella Myers", "Adrian Ford", "Hazel Hamilton", "Miles Graham", "Violet Sullivan", "Ezra Wallace", "Aurora West", "Silas Cole", "Naomi Jordan", "Felix Reynolds", "Clara Ellis", "Hugo Fisher", "Iris Webb", "Theo Kelly", "Elena Ross", "Jasper Hunt", "Lucy Palmer", "Rowan Black", "Sadie Stone"];
const FIRST = ["Aaron","Bella","Carlos","Dana","Eli","Fatima","Gabe","Hana","Ian","Jade","Kofi","Lena","Marco","Nia","Oscar","Paige","Quinn","Rosa","Sam","Tara","Uma","Vince","Wes","Xena","Yusuf","Zara","Ben","Cora","Dev","Erin"];
const LAST = ["Alvarez","Brooks","Chen","Dawson","Evans","Garcia","Hill","Ibarra","James","Kim","Lopez","Moore","Nash","Owens","Patel","Quintero","Reed","Shah","Torres","Usman","Vega","Wright","Young","Zamora","Baker","Cruz","Diaz","Ellis"];
const nameAt = i => i < NAMES.length ? NAMES[i] : FIRST[i % FIRST.length] + " " + LAST[(i * 7 + 3) % LAST.length];
/* status: active (in training) · completed (graduated, not yet archived) · archived (read-only, kept for reports) */
const COHORTS = [
  { id: "FF-DAL-2611", start: new Date(2026, 10, 2), size: 18, mentor: "Rob Castillo", site: "Dallas · Lab B", status: "active" },
  { id: "FF-HOU-2610", start: new Date(2026, 9, 9), size: 16, mentor: "Ana Morales", site: "Houston · Install lab", status: "active" },
  { id: "FF-DAL-2612", start: new Date(2026, 8, 21), size: 22, mentor: "Dee Williams", site: "Dallas · Install lab", status: "active" },
  { id: "FF-AUS-2609", start: new Date(2026, 8, 9), size: 17, mentor: "Ray Ortiz", site: "Austin · Install lab", status: "active" },
  { id: "FF-DAL-2608", start: new Date(2026, 7, 3), size: 20, mentor: "Rob Castillo", site: "Dallas · Install lab", status: "completed" },
  { id: "FF-DAL-2605", start: new Date(2026, 5, 1), size: 20, mentor: "Dee Williams", site: "Dallas · Lab B", status: "archived", archivedOn: "Sep 4, 2026" }
];
/* ---- modules → lessons per training day (from the PWTIT course map; SW region) ----
   key "w-d" → [[module, [[lesson, kind]]]]   kind: s self-paced · l instructor-led lab/classroom */
const S_ = t => [t, "s"], L_ = t => [t, "l"];
const LESSON_MAP = {
  "1-1": [["Orientation", [L_("AT&T Orientation")]], ["Ladders and poles", [L_("Working with Ladders and Poles · Day 1")]]],
  "1-2": [["Ladders and poles", [L_("Working with Ladders and Poles · Day 2")]]],
  "1-3": [["Ladders and poles", [L_("Working with Ladders and Poles · Day 3")]]],
  "1-4": [["Ladders and poles", [L_("Working with Ladders and Poles · Day 4")]]],
  "1-5": [["Ladders and poles", [L_("Climb practical")]]],
  "2-1": [["Voltage detection", [S_("AC Foreign Voltage Detector"), S_("DC FVD Safety and Use")]],
          ["Electrical safety", [S_("Elec Safety Insulating Glvs and Blnkt"), S_("Electrical Safety Awareness")]],
          ["Tools & ergonomics", [S_("Working with Hand and Power Tools"), S_("Drilling Operations and Ergonomics")]],
          ["Health & environmental hazards", [S_("Heat Illness Prevention"), S_("Noise Safety Awareness"), S_("Respirators: Filtering Facepiece"), S_("Slips, Trips, and Falls Awareness"), S_("Plants, Animals and Insect Hazards")]],
          ["Asbestos & EH&S", [S_("What Is Asbestos & Why Is It Dangerous?"), S_("How Asbestos Affects Health"), S_("Asbestos Work Procedures - Outside Plant"), S_("Asbestos: Preventing Exposure"), S_("EH&S Orientation for New Employees-US")]]],
  "2-2": [["Confined spaces & attics", [S_("Confined Space Awareness"), S_("Attics and Crawlspaces Safety"), S_("Attic and Crawlspace Safety Activity")]],
          ["Safety Fundamentals Lab", [L_("Safety Fundamentals - Lab")]],
          ["Workplace practices", [S_("Operating Practice No 78 PSAC"), S_("Work Area Protection - Ntwk Exposures"), S_("Security Awareness at AT&T")]]],
  "2-3": [["Field tech expectations", [S_("Field Tech Expectations Prem Wire")]],
          ["Emergencies & personal safety", [S_("ATT Emergency Preparedness Training"), S_("Building Safety"), S_("Hostile Intruder Training"), S_("Street Smart Training")]],
          ["Outdoor hazards", [S_("Portable Fire Extinguisher Awareness"), S_("Tree Trimming Safety"), S_("Inclement Weather & Natural Disasters"), S_("Wildfire Awareness")]],
          ["Materials, RF & lead", [S_("Materials of Trade & Other Exceptions"), S_("RF Safety Awareness"), S_("AT&T Lead Safety Training")]]],
  "2-4": [["Defensive Driving", [L_("Defensive Driving - Classroom")]],
          ["Conduct, privacy & ethics", [S_("Code of Business Conduct"), S_("Protecting CPNI & Sensitive Information"), S_("Fraud Basics"), S_("Records & Information Management"), S_("Privacy@AT&T"), S_("Ethics in Every Choice"), S_("Device Handling Acknowledgement"), S_("EEO and Anti-Harassment Policy"), S_("Small Spill Cleanup")]]],
  "2-5": [["First Aid / CPR / AED", [L_("First Aid/CPR/AED Training - Classroom")]],
          ["Hazard communication & yards", [S_("Hazard Communication for Chemical Users"), S_("Warehouse, Storerooms, Docks, and Yards")]]],
  "4-1": [["Fiber fundamentals", [S_("Introduction to Fiber"), S_("Scoping and Cleaning"), S_("Testing and Loss"), S_("Interpreting TRUE Fiber Results")]],
          ["Customer & the PFP", [S_("Customer Contact"), S_("Working at the PFP")]],
          ["PFP lab", [L_("Working at the PFP – Lab")]]],
  "4-2": [["Mechanical connections lab", [L_("Mechanical Connections – Lab")]],
          ["Serving terminal", [S_("Serving Terminal: Aerial"), S_("Serving Terminal: Buried"), S_("APN Strand Change")]],
          ["Field safety", [S_("Optical Fiber Safety Training"), S_("Battery Safety Awareness"), S_("Hazardous Waste Disposal"), S_("Wire, Fiber, and Samson Rope")]],
          ["Timekeeping in Infor", [S_("Intro to Infor"), S_("Infor Positive Time"), S_("Infor Timesheet"), S_("Infor Absences"), S_("Accessing Infor via Atlas")]]],
  "4-3": [["Serving terminal lab", [L_("Working at the Serving Terminal – Lab")]], ["Working at the premises", [S_("Working at the Premises"), S_("Working at the Premises: Inside")]]],
  "4-4": [["Premises lab", [L_("Working at the Premises – Lab")]], ["Test & turn-up", [S_("Test and Turn-up"), S_("Interpreting LSBBT Results")]], ["AT&T Internet & the customer", [S_("AT&T Internet"), S_("SHM: Customer Conversations")]]],
  "4-5": [["Internet & Phone support", [S_("AT&T Internet: Support"), S_("AT&T Phone")]], ["Internet & Phone lab", [L_("AT&T Internet and AT&T Phone – Lab")]], ["Service orders", [S_("Service Orders")]]],
  "5-1": [["Closeout & install process", [S_("Fiber Closeout"), S_("Expert Path Install Process")]], ["Expert Path Install lab", [L_("Expert Path Install – Lab")]]],
  "5-2": [["Install practice", [L_("Install practice")]]], "5-3": [["Install practice", [L_("Install practice")]]], "5-4": [["Install practice", [L_("Install practice")]]], "5-5": [["Install review", [L_("Week 4–5 review")]]],
  "7-1": [["Ladders refresher lab", [L_("Working with Ladders Refresher – Lab")]]],
  "7-2": [["Repair process", [S_("Technician Resources and Programs"), S_("Expert Path Repair Process"), S_("Fiber Drop Repair Kit")]]],
  "7-3": [["Expert Path Repair lab", [L_("Expert Path Repair – Lab")]]]
};
/* self-paced lesson count per day now comes from the map (keeps every screen consistent) */
Object.keys(DAY_INFO).forEach(w => DAY_INFO[w].forEach((d, k) => { const m = LESSON_MAP[w + "-" + (k + 1)]; if (m) d[1] = m.reduce((a, x) => a + x[1].filter(l => l[1] === "s").length, 0); }));
/* L1 feedback survey (trainee answers at each field visit review) */
const L1_QUESTIONS = ["Overall, this week's training prepared me for live work.", "My field mentor explained each step before I did it.", "I feel ready to complete a standard install on my own.", "The lessons were the right length for one day."];
const L1_COMMENTS = ["More time on ONT activation would help.", "Mentor was great at explaining each step.", "The repair lab felt rushed.", "Would like a cheat-sheet for test results.", "Driving between jobs took most of the day.", "Loved leading the customer conversation.", "Need more practice splicing before going solo.", "Lessons on Day 2 were too long for one day.", "", "", ""];
const EXAM_SECTIONS = { scc: ["Electrical safety", "Gloves, blankets & FVD", "PPE & respirators", "Ladders & poles", "Asbestos & hazards"], cap: ["Install process", "Testing & turn-up", "Repair process", "Customer & closeout"] };

/* ================= Evaluations =================
   Two separate kinds, never mixed:
   · Program checkpoints — the INSTRUCTOR rates fixed parameters and releases (practicals + exams)
   · Field visit evaluations — the MENTOR evaluates EVERY field visit on the field visit criteria and submits it.
     The instructor only views them (scores stay hidden until the mentor submits). */
const SCALE = {
  4: ["Not yet", "Developing", "Proficient", "Exceeds"],
  5: ["Unsafe / not done", "Needs work", "Meets standard", "Strong", "Excellent"]
};
const EVALS = [
  { k: "climb", group: "prog", i: 4, kind: "prac", scale: 4, title: "Climb practical", short: "Climb practical", course: "Ladder and Pole Aptitude",
    input: "Observed by you in the pole yard", rule: "Pass = no parameter at 1 (Not yet) and an average of 2.5 or more.",
    params: [["Pole inspection & sounding", "Checks tags, condition and sounds the pole before climbing"], ["Gaff & harness check", "Inspects gaffs, harness and lanyard; fits them correctly"], ["Climbing technique", "Steady three-point climb, correct gaff angle, no slips"], ["Working position at height", "Sets belt, works hands-free and stays stable"], ["Descent & fall protection", "Controlled descent; fall protection used throughout"]] },
  { k: "scc", group: "prog", i: 13, kind: "exam", scale: 4, title: "Safety Competency Check", short: "Safety check", course: "Safety Fundamentals",
    input: "25-question exam, auto-marked by section + a short safety demonstration you observe", rule: "Pass = exam score 80% or more and no demonstration parameter at 1 (Not yet).",
    params: [["Voltage test with FVD", "Self-tests the detector on a known source; tests before touching"], ["Glove air test & inspection", "Air-tests rubber gloves, checks for damage, wears protectors"], ["PPE fit & respirator seal check", "Correct PPE for the task; performs a user seal check"], ["Hazard spotting walk-through", "Identifies asbestos, confined-space and outdoor hazards on a mock site"]] },
  { k: "cap", group: "prog", i: 33, kind: "exam", scale: 4, title: "Capstone · written", short: "Capstone written", course: "Expert Path Install & Repair",
    input: "Written exam, auto-marked by section + 3 short answers you mark", rule: "Pass = exam score 80% or more and no short answer at 1 (Not yet).",
    params: [["Short answer · install process", "Explains the Expert Path install steps in order"], ["Short answer · test results", "Reads TRUE Fiber / LSBBT results and names the fault"], ["Short answer · repair diagnosis", "Diagnoses a repair scenario and picks the right fix"]] },
  { k: "prac", group: "prog", i: 34, kind: "prac", scale: 4, title: "Capstone · practical", short: "Capstone practical", course: "Expert Path Install & Repair",
    input: "Observed by you in the install lab", rule: "Pass = no parameter at 1 (Not yet) and an average of 2.5 or more.",
    params: [["Safety & site setup", "PPE, voltage test, work-area protection before starting"], ["Drop placement & workmanship", "Neat, secure drop that follows the standard"], ["Connectorization", "Scopes, cleans and connects fiber correctly first time"], ["Test & turn-up", "Runs the tests, reads results and activates service"], ["Documentation & closeout", "Completes job notes, photos and closeout in the tools"], ["Customer interaction", "Greets, explains the work and hands over clearly"]] }
];
const RIDE_DESC = ["PPE on, voltage test done, work area protected", "Introduces self, explains the visit, respectful", "Drop routed and secured to standard", "ONT mounted, powered and activated", "Tests run and job notes / photos complete", "Site left clean; customer walked through", "Asks the mentor at the right moments", "Keeps to the job time without cutting corners"];
const RIDE_RULE = "Meets standard = average 3 or more and no criterion at 1. Every field visit is evaluated by the mentor.";
/* L1 feedback (trainee survey) is collected on the field visit review days — separate from field visit evaluations */
const L1_POINTS = [{ k: "l6", wk: 6, i: 28 }, { k: "l8", wk: 8, i: 38 }, { k: "l9", wk: 9, i: 43 }];
const RIDE_CANCEL = ["Mentor's truck out of service", "Severe weather", "Customer cancelled the jobs"];
/* ---- trainee exits (left the program before graduating) ---- */
const EXIT_REASONS = [
  ["Accepted another job", "Voluntary"], ["Personal / family reasons", "Voluntary"], ["Not a fit for field work", "Voluntary"], ["Relocation", "Voluntary"],
  ["Medical", "Voluntary"], ["Attendance / no-show", "Involuntary"], ["Did not pass checkpoints after retake", "Involuntary"], ["Conduct / policy violation", "Involuntary"]
];
/* seeded exits: cohort → [trainee index, last program day attended (0-based), reason index, note] */
const EXIT_SEED = {
  "FF-DAL-2612": [[12, 17, 0, "Took a role closer to home."], [19, 29, 6, "Capstone written 64% → retake 71%."]],
  "FF-HOU-2610": [[9, 8, 5, "No-show 3 days in a row, no response to calls."]],
  "FF-AUS-2609": [[14, 22, 1, ""]],
  "FF-DAL-2608": [[11, 21, 2, "Uncomfortable working at height."]],
  "FF-DAL-2605": [[4, 6, 3, ""]]
};
/* ================= v8 additions ================= */
/* each trainee's line manager (checkpoint results + weekly cards go to them) */
const MANAGERS = [
  { id: "pr", name: "Priya Rao", email: "priya.rao@att.com" },
  { id: "do", name: "Daniel Ortiz", email: "daniel.ortiz@att.com" },
  { id: "gl", name: "Grace Lin", email: "grace.lin@att.com" }
];
/* programme materials per training day — what the instructor needs for that day's session.
   [title, type, note]  type: guide · slides · checklist · handout · video · kit · exam · form */
const MAT_LIB = {
  pole:   [["Pole yard facilitator guide", "guide", "Run sheet, safety brief, rotations"], ["Ladder & pole safety slides", "slides", "Opening brief · 18 slides"], ["Climb readiness checklist", "checklist", "Per trainee · print 1 each"], ["Equipment list · pole yard", "kit", "Gaffs, harnesses, ladders, hard hats"], ["Ladder & pole quick guide", "handout", "Trainee take-away"]],
  safety: [["Safety Fundamentals Lab guide", "guide", "Stations, timings, debrief questions"], ["Safety lab slides", "slides", "Voltage, gloves, PPE · 24 slides"], ["Glove air-test & FVD station checklist", "checklist", "Sign off each trainee"], ["Equipment list · Safety Lab", "kit", "FVDs, rubber gloves, blankets, respirators"], ["Asbestos work procedures card", "handout", "Outside plant"]],
  class:  [["Classroom facilitator guide", "guide", "Agenda and attendance sheet"], ["Course slides", "slides", "Vendor deck"], ["Sign-in sheet", "form", "Paper backup for attendance"]],
  inst:   [["Install lab facilitator guide", "guide", "Lab stations and order of tasks"], ["Expert Path Install slides", "slides", "Process walk-through"], ["Install lab task checklist", "checklist", "Per trainee"], ["Equipment list · install lab", "kit", "Scopes, cleaners, OLTS, ONTs, drops"], ["Expert Path install quick card", "handout", "Pocket reference"], ["TRUE Fiber results demo", "video", "6 min"]],
  repair: [["Repair lab facilitator guide", "guide", "Fault scenarios and answer key"], ["Expert Path Repair slides", "slides", "Process walk-through"], ["Fiber drop repair kit checklist", "checklist", "Per station"], ["Fault scenario cards", "handout", "Set of 8"]],
  exam:   [["Exam proctor guide", "guide", "Rules, timing, retake policy"], ["Demonstration rubric", "form", "Fixed parameters for your rating"], ["Room setup checklist", "checklist", "Laptops, ID check"]],
  ride:   [["Field visit brief for mentors", "guide", "Shared with the mentor"], ["Field visit safety reminders", "handout", "Trainee pre-visit card"]],
  grad:   [["Graduation run sheet", "guide", "Order of the day"], ["Certificates print pack", "form", "One per graduate"]]
};
function materialsFor(i) {
  const w = Math.floor(i / 5) + 1, d = i % 5 + 1, lab = (DAY_INFO[w][d - 1][2] || ""), ty = dayType(w, d).type;
  if (/Graduation/.test(lab)) return MAT_LIB.grad;
  if (ty === "chk" || /Exam/.test(lab) || /practical/.test(lab)) return MAT_LIB.exam.concat(/Pole/.test(lab) ? MAT_LIB.pole.slice(2, 3) : /Install/.test(lab) ? MAT_LIB.inst.slice(2, 3) : []);
  if (ty === "ride" || ty === "disp") return MAT_LIB.ride;
  if (/Pole/.test(lab) || w === 1) return MAT_LIB.pole;
  if (/Safety/.test(lab)) return MAT_LIB.safety;
  if (/Classroom/.test(lab)) return MAT_LIB.class;
  if (/Repair/.test(lab) || w === 7) return MAT_LIB.repair;
  if (/Install/.test(lab) || w === 4 || w === 5) return MAT_LIB.inst;
  return [["Week " + w + " facilitator notes", "guide", "Self-paced day — check-in prompts"]];
}
/* ================= v10 additions ================= */
const MOVE_REASONS = ["Missed days (medical / personal)", "Needs to repeat a block", "Checkpoint not passed — retake with a later cohort", "Schedule or location change", "Other"];
/* cohorts at other locations that you're not assigned to (yet) — you can switch to or cover them */
COHORTS.forEach(c => { if (c.mine !== false) c.lead = "Tomás Nguyen"; });
COHORTS.push(
  { id: "FF-SAT-2611", start: new Date(2026, 10, 2), size: 15, mentor: "Luis Ortega", site: "San Antonio · Install lab", status: "active", mine: false, lead: "Maria Lopez" },
  { id: "FF-HOU-2612", start: new Date(2026, 8, 28), size: 19, mentor: "Ana Morales", site: "Houston · Install lab", status: "active", mine: false, lead: "James Carter" }
);
const LOCATION = s => s.split(" · ")[0];
/* temporary coverage */
const INSTRUCTORS = ["Maria Lopez", "James Carter", "Aisha Bello", "Ken Watanabe"];
const COVER_REASONS = ["Lead instructor on leave", "Extra support for a busy week", "Location short-staffed", "Other"];
/* ---- programme resources, organised by course ---- */
const RES_TYPES = { guide: "Facilitator guide", slides: "Slides", checklist: "Checklist", handout: "Handout", video: "Video", kit: "Equipment list", exam: "Exam", form: "Form" };
const COURSES = [
  { id: "ladder", name: "Ladder and Pole Aptitude", weeks: [1, 7], keys: ["pole"] },
  { id: "safety", name: "Safety Fundamentals", weeks: [2], keys: ["safety", "class"] },
  { id: "fmd", name: "Field Mentor Dispatch", weeks: [3], keys: ["ride"] },
  { id: "install", name: "Expert Path Fiber Installation", weeks: [4, 5], keys: ["inst"], extra: [["Fiber splicing refresher", "video", "12 min · for your own practice"]] },
  { id: "onboard", name: "Onboarding Vehicle, Tools & Supplies", weeks: [6], keys: [], extra: [["Vehicle, tools & supplies checklist", "checklist", "Truck stock list"], ["Daily truck check guide", "guide", "Pre-trip inspection steps"]] },
  { id: "ride", name: "New Hire Dispatch & Field Visit", weeks: [6, 8, 9], keys: ["ride"], extra: [["Field visit criteria explained", "handout", "The 8 criteria mentors rate"]] },
  { id: "repair", name: "Expert Path Fiber Repair", weeks: [7], keys: ["repair"] },
  { id: "checks", name: "Safety Competency Check & Capstone", weeks: [3, 7], keys: ["exam"] },
  { id: "grad", name: "Graduation", weeks: [9], keys: ["grad"] },
  { id: "general", name: "Program-wide", weeks: [], keys: [], extra: [["Instructor handbook · Reimagined New Hire Training", "guide", "How the 9 weeks run, roles, policies"], ["Program overview slides", "slides", "Day 1 welcome deck · 22 slides"], ["Coaching conversations guide", "guide", "Catch-up, retake and exit conversations"]] }
];
const RESOURCE_LIB = COURSES.flatMap(c => [...c.keys.flatMap(k => MAT_LIB[k]), ...(c.extra || [])].map(([title, type, note], j) =>
  ({ id: c.id + "-" + j, course: c.id, title, type, note, updated: ["Oct 12", "Sep 30", "Oct 28", "Nov 2", "Aug 19", "Oct 5"][(c.id.length + j) % 6] })));
/* which course a program day belongs to */
function courseOf(i) {
  const w = Math.floor(i / 5) + 1, d = i % 5 + 1, ty = dayType(w, d).type;
  if (w === 1) return "ladder"; if (w === 2) return "safety";
  if (w === 3) return ty === "chk" ? "checks" : "fmd";
  if (w === 4 || w === 5) return "install";
  if (w === 6) return d === 1 ? "onboard" : "ride";
  if (w === 7) return d === 1 ? "ladder" : d <= 3 ? "repair" : "checks";
  if (w === 9 && d === 5) return "grad";
  return "ride";
}

/* ================= v13: scale — many active, completed and archived cohorts =================
   An instructor can lead or cover 10–15 cohorts at once, with many more completed and archived. */
(() => {
  const A = (id, y, m, d, size, mentor, site, extra) => Object.assign({ id, start: new Date(y, m, d), size, mentor, site, status: "active", lead: "Tomás Nguyen" }, extra || {});
  COHORTS.push(
    /* active */
    A("FF-HOU-2609", 2026, 8, 14, 15, "Ana Morales", "Houston · Lab C"),
    A("FF-ARL-2609", 2026, 8, 21, 17, "Dee Williams", "Arlington · Install lab"),
    A("FF-AUS-2610", 2026, 9, 5, 18, "Ray Ortiz", "Austin · Lab A"),
    A("FF-ELP-2610", 2026, 9, 12, 12, "Jo Hernandez", "El Paso · Install lab"),
    A("FF-PLA-2610", 2026, 9, 19, 14, "Kim Tran", "Plano · Install lab"),
    A("FF-DAL-2613", 2026, 9, 26, 20, "Rob Castillo", "Dallas · Lab B"),
    A("FF-FRS-2611", 2026, 10, 3, 16, "Sam Patel", "Frisco · Lab A"),
    A("FF-FTW-2611", 2026, 10, 9, 16, "Sam Patel", "Fort Worth · Lab A"),
    /* completed (graduated, not archived yet) */
    A("FF-HOU-2607", 2026, 6, 20, 18, "Ana Morales", "Houston · Install lab", { status: "completed" }),
    A("FF-AUS-2607", 2026, 6, 13, 16, "Ray Ortiz", "Austin · Install lab", { status: "completed" }),
    A("FF-PLA-2608", 2026, 7, 10, 14, "Kim Tran", "Plano · Install lab", { status: "completed" }),
    /* archived (read-only, kept for reports) */
    A("FF-FTW-2606", 2026, 5, 8, 15, "Sam Patel", "Fort Worth · Lab A", { status: "archived" }),
    A("FF-AUS-2605", 2026, 4, 4, 17, "Ray Ortiz", "Austin · Install lab", { status: "archived" }),
    A("FF-PLA-2604", 2026, 3, 13, 13, "Kim Tran", "Plano · Install lab", { status: "archived" }),
    A("FF-HOU-2604", 2026, 3, 6, 19, "Ana Morales", "Houston · Install lab", { status: "archived" }),
    A("FF-DAL-2603", 2026, 2, 2, 21, "Rob Castillo", "Dallas · Lab B", { status: "archived" }),
    A("FF-AUS-2602", 2026, 1, 9, 16, "Ray Ortiz", "Austin · Install lab", { status: "archived" }),
    A("FF-HOU-2602", 2026, 1, 2, 18, "Ana Morales", "Houston · Install lab", { status: "archived" }),
    A("FF-DAL-2601", 2026, 0, 5, 20, "Dee Williams", "Dallas · Install lab", { status: "archived" }),
    A("FF-DAL-2511", 2025, 10, 3, 19, "Rob Castillo", "Dallas · Lab B", { status: "archived" }),
    A("FF-HOU-2510", 2025, 9, 6, 17, "Ana Morales", "Houston · Install lab", { status: "archived" }),
    A("FF-AUS-2509", 2025, 8, 8, 15, "Ray Ortiz", "Austin · Install lab", { status: "archived" }),
    A("FF-DAL-2508", 2025, 7, 4, 22, "Dee Williams", "Dallas · Install lab", { status: "archived" })
  );
  /* archive date = 30 days after graduation (the auto-archive rule) */
  const MN = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  COHORTS.forEach(c => { if (c.status === "archived" && !c.archivedOn) { const g = buildPlan(c.start)[44], a = new Date(g.getFullYear(), g.getMonth(), g.getDate() + 30); c.archivedOn = `${MN[a.getMonth()]} ${a.getDate()}, ${a.getFullYear()}`; } });
  Object.assign(EXIT_SEED, {
    "FF-ARL-2609": [[3, 12, 0, "Took a role closer to home."], [10, 26, 5, ""]],
    "FF-ELP-2610": [[5, 9, 2, "Not comfortable at height."]],
    "FF-HOU-2607": [[7, 15, 1, ""], [12, 30, 6, ""]],
    "FF-AUS-2605": [[2, 11, 3, ""]],
    "FF-DAL-2603": [[6, 19, 0, ""], [15, 33, 5, ""]],
    "FF-DAL-2511": [[9, 24, 4, ""]],
    "FF-DAL-2508": [[1, 7, 2, ""], [18, 28, 0, ""]]
  });
})();
