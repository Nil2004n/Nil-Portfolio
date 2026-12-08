/**
 * Extra mentor guidance for each approved problem statement in content/mentoring.ts.
 * Drafted by an AI assistant to expand the approved text, then reviewed and approved by the author.
 * It is suggested guidance, not official SIH criteria.
 * Rubric weights sum to 100 per statement (checked by lib/mentoring.test.ts).
 */
export type Detail = {
  approach: string[];
  data: string;
  rubric: { criterion: string; weight: number; looksLike: string }[];
  outOfScope: string[];
  stretch: string[];
  risks: string[];
};

export const commonDeliverables = [
  "A working MVP that follows the demo scenario in the statement.",
  "A short README: how to run it, what is real, and what is simulated.",
  "Synthetic, public or consented demo data only, never real personal data.",
  "A three-to-five-minute demo that shows the happy path, one failure and one correction.",
];

export const details: Record<string, Detail> = {
  "PS-01": {
    approach: [
      "Resolve DOIs through a public registry such as Crossref and keep the raw response beside each field, so provenance can be shown.",
      "Store each field with a source label (resolved, entered by hand or extracted) and a reviewed flag. Never fill a missing field with a guess.",
      "Generate citation keys deterministically (first author surname, year, then a disambiguating letter) and keep them stable when a record is edited.",
      "Detect duplicates by normalised DOI first, then by normalised title, year and first author. Present candidates for a human merge.",
    ],
    data: "Twenty references mixing DOIs, plain URLs and hand-entered records. Include at least three duplicates (same DOI, or same title with different capitalisation), three incomplete records (missing year or author) and one DOI that does not resolve.",
    rubric: [
      { criterion: "Metadata accuracy", weight: 30, looksLike: "Every field matches its source and none is invented." },
      { criterion: "Duplicate handling", weight: 25, looksLike: "True duplicates are found and nothing is merged wrongly." },
      { criterion: "Compilable output", weight: 25, looksLike: "references.bib compiles and every \\cite in the sample document resolves." },
      { criterion: "Review experience", weight: 20, looksLike: "Provenance is visible, corrections are easy and incomplete records are flagged." },
    ],
    outOfScope: ["Full-text PDF parsing beyond the optional metadata extension.", "Journal-specific style files beyond the two required styles."],
    stretch: ["PDF metadata extraction with a confidence shown per field.", "A third style such as Harvard or Chicago.", "A warning when a key cited in the .tex file is missing from the .bib."],
    risks: [
      "A plausible but wrong record is worse than a blank field: prefer \"missing\" to a guess.",
      "Network failures: show which lookups failed instead of silently dropping references.",
    ],
  },
  "PS-02": {
    approach: [
      "Treat mandatory rules as hard constraints in a constraint solver or a backtracking search, and preferences as a weighted objective.",
      "Model locked slots as fixed assignments. When something changes, re-solve only the sessions it touches and penalise moving any other session.",
      "When no schedule fits, report the smallest blocking set in plain words, for example \"Lab L1 needs 14 hours but has 10 available\".",
      "If an AI layer turns a request into a rule, show the structured rule (who, what, when) for approval and never apply an unapproved rule.",
    ],
    data: "Two departments with six to eight courses each, four batches, ten to twelve faculty and eight rooms including one shared lab, on a five-day week with eight periods. Faculty availability comes from a spreadsheet.",
    rubric: [
      { criterion: "Mandatory-rule validity", weight: 30, looksLike: "No double bookings or capacity and lab violations in any view." },
      { criterion: "Unscheduled sessions", weight: 20, looksLike: "Every session is placed, or listed with the reason it could not be." },
      { criterion: "Repair stability", weight: 25, looksLike: "After an availability change, few unrelated slots move, and the count is shown." },
      { criterion: "Explanations", weight: 15, looksLike: "Infeasible requirements and rejected preferences are explained clearly." },
      { criterion: "Views and export", weight: 10, looksLike: "Student, faculty and room views export to a printable format." },
    ],
    outOfScope: ["Examination scheduling.", "Travel time between campuses."],
    stretch: ["A fairness report per faculty member.", "A what-if comparison before a change is applied.", "iCalendar export."],
    risks: [
      "A schedule that looks valid but quietly drops a session: report unscheduled sessions explicitly.",
      "Regeneration that reshuffles approved slots: measure and display how many slots moved.",
    ],
  },
  "PS-03": {
    approach: [
      "Use role-based access for alumni, students and staff, with one consent record per alumnus (visibility, contact, mentoring, announcements) checked on every query and every send.",
      "Search over public fields only. The private email stays on the server and is never present in an API response.",
      "Model mentoring requests as a small state machine: requested, then accepted, declined or expired.",
      "For announcements, filter the audience, show the exact recipient count and a sample, require staff approval and record who approved what and when. Check opt-outs at send time, not at draft time.",
    ],
    data: "A fictional directory of about sixty alumni across five batches and six industries, with varied consent settings and at least five opted-out people. No real names or email addresses.",
    rubric: [
      { criterion: "Targeting accuracy", weight: 30, looksLike: "The announcement reaches exactly the chosen batch and industry." },
      { criterion: "Privacy controls", weight: 30, looksLike: "Private fields never appear in search, responses or previews." },
      { criterion: "Opt-out enforcement", weight: 25, looksLike: "Opted-out recipients are excluded, including those who opt out after the draft." },
      { criterion: "Mentoring flow", weight: 15, looksLike: "A request can be made, accepted or declined, and the outcome is recorded." },
    ],
    outOfScope: ["Real email delivery (simulate it).", "Fundraising or payment features."],
    stretch: ["One-click unsubscribe handling.", "Event RSVP tracking.", "Alumni verification by a token sent to an institutional address."],
    risks: [
      "Preferences that change between draft and send: re-check at send time.",
      "Re-identifying a person through combined filters on a very small group: warn or set a minimum audience size.",
      "No real personal data in the demo.",
    ],
  },
  "PS-04": {
    approach: [
      "Run handwriting-capable OCR on each answer crop and keep a confidence per line. Low-confidence text goes to review and is not scored automatically.",
      "Store the rubric as structured data: marking points, accepted phrases or concepts, alternates and partial credit. Suggest marks by matching the transcription to points, and quote the evidence for each point.",
      "Add an image-quality gate for blur, skew, cropping and missing pages before OCR runs.",
      "Never finalise automatically: export only after the teacher approves, and record who approved.",
    ],
    data: "Short text answers (one to three lines) from fifteen to twenty consented, anonymised scripts. Include partial answers, alternate wording, a struck-out answer and three poor-quality photos.",
    rubric: [
      { criterion: "Transcription accuracy", weight: 25, looksLike: "Word-level accuracy is reported, with errors visible in the editable text." },
      { criterion: "Agreement with teacher marks", weight: 30, looksLike: "Suggested marks are close to the teacher's, with the gap reported." },
      { criterion: "Review-flag reliability", weight: 25, looksLike: "Ambiguous answers are flagged and clear ones are not." },
      { criterion: "Teacher workflow", weight: 20, looksLike: "Crop, transcription, marks and rubric points are visible together, and approval is required." },
    ],
    outOfScope: ["Diagrams, mathematical working and long essays.", "Fully automatic grading without teacher approval."],
    stretch: ["A per-question agreement report.", "Highlighting the matched words in the answer crop.", "A review queue sorted by uncertainty."],
    risks: [
      "Student privacy: use only consented, anonymised scripts and remove names and roll numbers.",
      "Uneven accuracy across handwriting styles: report accuracy per script, not just the average.",
      "Overconfident marks: show uncertainty and the rubric point behind every mark.",
    ],
  },
  "PS-05": {
    approach: [
      "Parse each log type into a common event record (UTC timestamp, source, actor, host, session, action and a reference to the original line) and keep the file and line number.",
      "Normalise time zones and clock skew explicitly. When two sources disagree, show both and flag a conflict instead of choosing one.",
      "Correlate by shared identifiers and label each link with its rule (same account, same session, same host within a window) and a confidence.",
      "Keep observed events and inferred relationships visibly separate, both in the interface and in the exported brief.",
    ],
    data: "An organiser-provided synthetic dataset with authentication, endpoint and web logs: routine traffic, a burst of failed logins followed by a success, a suspicious process, duplicate lines and a twenty-minute gap in one source.",
    rubric: [
      { criterion: "Event ordering", weight: 25, looksLike: "The timeline matches the judge's reference, including skewed clocks." },
      { criterion: "Evidence traceability", weight: 30, looksLike: "Every finding links back to the original records." },
      { criterion: "False correlations", weight: 20, looksLike: "Few or no links between unrelated events." },
      { criterion: "Handling of uncertainty", weight: 25, looksLike: "Gaps, duplicates and conflicts are flagged, and hypotheses are not presented as facts." },
    ],
    outOfScope: ["Live log collection.", "Attributing an attack to a named actor.", "Response or containment actions."],
    stretch: ["A visual timeline filterable by account or host.", "Detecting signs of log tampering, such as time moving backwards.", "A machine-readable version of the exported brief."],
    risks: [
      "Hypotheses written as facts: give every inference a label and its basis.",
      "Real logs can contain personal data: use synthetic data for the demo.",
      "Defensive use only: no exploitation features.",
    ],
  },
  "PS-06": {
    approach: [
      "Make the claim the unit of the portfolio: a statement, the student's role, evidence links, a status (self-reported, teammate-attested or faculty-verified) and a versioned history.",
      "Give every piece of evidence a visibility (private, mentor or public) and render public pages from public evidence only.",
      "Make review append-only: a verified version is never edited, and an edit creates a new version that needs review.",
      "Show commits as context only, and never compute a contribution score from commit counts.",
    ],
    data: "One team project with three students, each making two or three claims. Include one approved claim, one returned with comments and one with mentor-only evidence.",
    rubric: [
      { criterion: "Traceability", weight: 30, looksLike: "Each claim links to its evidence and review history." },
      { criterion: "Version handling", weight: 25, looksLike: "Viewers can tell which version was verified and when." },
      { criterion: "Privacy and visibility", weight: 25, looksLike: "A logged-out viewer sees no private or mentor-only evidence." },
      { criterion: "Verification clarity", weight: 20, looksLike: "The three claim statuses are unmistakable and never blurred." },
    ],
    outOfScope: ["Automatic contribution scoring.", "Issuing credentials on behalf of third parties."],
    stretch: ["A shareable link with an expiry.", "A PDF export that shows verification status.", "Simulated attestation requests to teammates."],
    risks: [
      "Treating activity as quality: do not rank people by commits.",
      "Leaking private evidence: test the public view while logged out.",
      "Teammates who disagree: show conflicting attestations instead of hiding them.",
    ],
  },
  "PS-07": {
    approach: [
      "Represent skills with levels and treat supply and demand as a graph. Find cycles (three-person exchanges) as well as direct pairs, and explain each match.",
      "Keep credits in a ledger that awards them only when both sides confirm completion. Hold them as pending until then.",
      "Represent availability as time windows and schedule only on overlaps. Detect double bookings.",
      "Give each session a state (confirmed, disputed or cancelled) and a manual resolution step for disputes.",
    ],
    data: "Twenty learners and fifteen skills at varied levels, with availability windows. Include one three-person cycle with no direct swap, one cancellation and one disputed session.",
    rubric: [
      { criterion: "Match relevance", weight: 25, looksLike: "Matches fit skill, level, language and time, with a clear explanation." },
      { criterion: "Scheduling conflicts", weight: 25, looksLike: "No double bookings, and conflicts are caught before confirmation." },
      { criterion: "Credit correctness", weight: 30, looksLike: "Credits move only after the required confirmations, and disputes hold them." },
      { criterion: "Explanations and progress", weight: 20, looksLike: "Progress is shown without treating attendance as mastery." },
    ],
    outOfScope: ["Payments or paid tutoring.", "Built-in video calling."],
    stretch: ["Reputation shown without public leaderboards.", "Group sessions.", "Suggesting skills to learn from stated goals."],
    risks: [
      "Credit farming: require the learner's confirmation and limit sessions per day.",
      "Misleading progress: ask for a demonstrated outcome, not just attendance.",
      "Safety: include a simple way to report or block a user.",
    ],
  },
  "PS-08": {
    approach: [
      "Parse with a library that keeps line and column positions and reports duplicate keys, since many parsers silently keep the last one.",
      "Validate against a JSON Schema per family (such as Docker Compose and GitHub Actions). Detect the family from structure, with a manual override.",
      "Keep policy rules in separate configuration, for example \"images must pin a tag\", and report them as warnings, never as errors.",
      "Stay static: never run containers or workflows, and use a safe YAML loader that cannot construct arbitrary objects.",
    ],
    data: "A test set with invalid syntax, a duplicate key, a wrong type, a missing required field, an unknown field, valid YAML that violates a policy, and clean files, in both families.",
    rubric: [
      { criterion: "Detection by finding type", weight: 30, looksLike: "Syntax errors, schema violations and policy warnings are each reported as the right kind." },
      { criterion: "Line accuracy", weight: 25, looksLike: "Reported file and line match the actual location." },
      { criterion: "False positives", weight: 25, looksLike: "Clean files produce no findings." },
      { criterion: "Review workflow", weight: 20, looksLike: "Comments, assignments and resolution history work and persist." },
    ],
    outOfScope: ["Executing or simulating workflows.", "Applying fixes automatically."],
    stretch: ["A third family such as Kubernetes manifests.", "A check mode for CI that returns an exit code.", "SARIF export."],
    risks: [
      "Reporting a preference as an error: keep warnings and errors visibly apart.",
      "Hostile or very large files: set size and time limits.",
    ],
  },
  "PS-09": {
    approach: [
      "Keep the profile as structured, user-confirmed facts and generate the CV only from them, so the system cannot add a skill.",
      "Extract requirements from the pasted job description into required and preferred lists, and show them for correction.",
      "Map each requirement to profile items and label it evidenced, weakly evidenced or not evidenced, citing the items used.",
      "Score from those labels, not from keyword counts, and test that repeating a keyword does not raise the rating.",
    ],
    data: "One candidate profile (education, three projects, one internship, skills) and two job descriptions: junior backend developer and security analyst.",
    rubric: [
      { criterion: "Evidence-based scoring", weight: 30, looksLike: "Ratings follow documented experience and cite it." },
      { criterion: "Explainability", weight: 25, looksLike: "Changing a requirement changes the rating in a way the page can explain." },
      { criterion: "Resistance to repetition", weight: 25, looksLike: "Stuffing a keyword does not raise the score." },
      { criterion: "Output quality", weight: 20, looksLike: "An editable document and a selectable-text PDF are produced." },
    ],
    outOfScope: ["Predicting hiring outcomes or employer screening scores.", "Searching or scraping job boards."],
    stretch: ["Suggestions for closing the remaining gaps.", "Several CV versions with a diff between them.", "An automatic check that wording suggestions add no new facts."],
    risks: [
      "Fabrication: rewording is fine, adding skills, metrics or history is not.",
      "Personal data: store it locally or with explicit consent.",
      "Implying a score means more than it does: label it as documentation of requirements, not a prediction.",
    ],
  },
  "PS-10": {
    approach: [
      "Treat the APK as a zip archive: read the decoded manifest, the certificate block and the file list with a static library, and never install or run the app.",
      "Record the SHA-256, package name and version name and code before anything else.",
      "Run each job in a container or process with no network access, CPU, memory and time limits, and a temporary directory deleted afterwards.",
      "Report in three tiers: verified package facts, review priorities, and what cannot be established statically.",
      "For a version comparison, diff permissions, exported components and signing certificate fingerprints as sets.",
    ],
    data: "Two versions of an organiser-provided or team-built APK, where the second adds a permission and an exported component. Also include a malformed file and a non-APK upload.",
    rubric: [
      { criterion: "Metadata accuracy", weight: 25, looksLike: "Hash, package, version, permissions and components match the package." },
      { criterion: "Traceability", weight: 20, looksLike: "Every observation points to the manifest entry or file it came from." },
      { criterion: "Isolation", weight: 30, looksLike: "A malformed upload fails alone, with no network and cleanup afterwards." },
      { criterion: "No unsupported claims", weight: 25, looksLike: "The report says \"declares\", not \"does\", and makes no malware verdicts." },
    ],
    outOfScope: ["Running or emulating the app.", "Malware verdicts.", "Reviewing apps without authorisation."],
    stretch: ["Highlighting changes in sensitive permissions between versions.", "Inventory of native libraries.", "A job queue with a concurrency limit."],
    risks: [
      "Zip bombs and malformed archives: limit sizes and handle errors per job.",
      "Wording that implies intent: describe declarations, not behaviour.",
      "Only authorised packages may be analysed.",
    ],
  },
};
