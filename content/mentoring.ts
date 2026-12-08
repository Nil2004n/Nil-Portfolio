/**
 * IceBerg Cosmos hackathon mentoring: problem statements.
 * Text supplied by the site owner. These are proposed, SIH-style statements,
 * not official Smart India Hackathon entries. Edit here, not in components.
 */
export type ProblemStatement = {
  id: string; // "PS-01"
  slug: string;
  title: string;
  theme: string;
  users: string;
  background: string;
  expected: string[];
  mvp: string;
};

export const mentoring = {
  title: "IceBerg Cosmos Hackathon Mentoring",
  summary:
    "Ten proposed Smart India Hackathon–inspired problem statements, all in the Software category. They are not official SIH entries.",
  role: "Mentor",
};

export const problemStatements: ProblemStatement[] = [
  {
    id: "PS-01",
    slug: "citation-bibtex-bot",
    title: "Citation and LaTeX BibTeX Generator Bot",
    theme: "Smart Education and Research Productivity",
    users: "Students, researchers, faculty, and academic writing teams",
    background:
      "Students and researchers collect references as DOI links, webpages, PDFs, and notes. Turning them into a bibliography involves resolving duplicates and checking metadata. A correctly formatted citation can still name the wrong author, year, or publication. Build a citation assistant that creates a reviewable bibliography from mixed inputs without inventing missing metadata.",
    expected: [
      "Accept DOI identifiers, URLs, and manually entered metadata. PDF metadata extraction is an optional extension.",
      "Show metadata provenance and allow corrections.",
      "Generate BibTeX entries, stable citation keys, and copy-ready commands such as \\cite{sen2025}.",
      "Preview at least two citation styles, such as APA and IEEE.",
      "Flag incomplete records and likely duplicates, allow reviewed merges, and export a .bib file.",
    ],
    mvp:
      "Demonstrate 20 references with mixed inputs, duplicates, and incomplete records. Export references.bib and compile a sample LaTeX document. Judge metadata accuracy, duplicate detection, and successful resolution of the cited entries.",
  },
  {
    id: "PS-02",
    slug: "academic-timetable-generator",
    title: "AI-Assisted Academic Timetable and Routine Generator",
    theme: "Smart Education and Institutional Automation",
    users: "Academic coordinators, department administrators, faculty, and students",
    background:
      "Academic schedules must reconcile faculty availability, classroom capacity, laboratory requirements, course hours, and student batches. A change to one slot can create conflicts elsewhere. Build a generator that produces valid schedules, explains infeasible requirements, and repairs affected slots while preserving approved ones where possible.",
    expected: [
      "Import courses, batches, faculty, rooms, teaching hours, and availability from spreadsheets.",
      "Separate mandatory rules, such as no double bookings, from preferences, such as fewer gaps or fair distribution of early classes.",
      "Allow coordinators to lock slots and regenerate affected portions of the timetable.",
      "Identify blocking requirements when no schedule fits.",
      "Provide student, faculty, and room views with printable export.",
    ],
    mvp:
      "Schedule two departments sharing a lab, then remove a faculty member’s availability for one day. Judge mandatory-rule violations, unscheduled sessions, and unrelated slots moved during repair. If AI translates requests such as “keep final-year labs in the afternoon,” show the interpreted rule for approval before scheduling.",
  },
  {
    id: "PS-03",
    slug: "alumni-network-mailing",
    title: "Verified Alumni Network and Institution Mailing Assistant",
    theme: "Education, Employment, and Community Engagement",
    users: "Students, alumni, placement cells, and alumni offices",
    background:
      "Alumni directories and informal messaging groups make it difficult for students to discover relevant mentors and for staff to reach the right recipients without exposing personal contact details. Build a verified alumni network and consent-aware mailing assistant.",
    expected: [
      "Verify alumni through an institution-approved workflow and let them control profile visibility, contact preferences, and mentoring availability.",
      "Enable search by graduation year, industry, role, expertise, or location without exposing private email addresses by default.",
      "Support structured mentoring requests that alumni can accept or decline.",
      "Let authorized staff draft announcements, select eligible recipients, and preview content and audience before sending.",
      "Record approvals and send history while honoring preferences and opt-outs.",
    ],
    mvp:
      "Use a fictional directory to demonstrate mentor discovery, a response, and an event announcement targeting a batch and industry. Simulate delivery. Judge targeting accuracy, privacy controls, and exclusion of opted-out recipients.",
  },
  {
    id: "PS-04",
    slug: "answer-script-checking",
    title: "AI-Assisted Exam Answer Script Checking from Images",
    theme: "Smart Education and Assessment",
    users: "Teachers, faculty, and examination coordinators",
    background:
      "Checking handwritten scripts requires matching answers to questions, applying a rubric, awarding partial credit, and handling unreadable text. Build an assistant that extracts answers from images and suggests marks, with teachers retaining authority over final grading.",
    expected: [
      "Accept photos or scans and flag poor-quality or missing images.",
      "Use optical character recognition (OCR) to transcribe handwritten text and group answers by question.",
      "Let teachers define accepted concepts, alternate answers, marking points, and partial-credit rules.",
      "Show the original answer crop, editable transcription, suggested marks, and the supporting rubric points.",
      "Route ambiguous responses to manual review and require teacher approval before export.",
    ],
    mvp:
      "Start with short, text-based answers. Use consented, anonymized scripts containing partial answers, alternate wording, and poor-quality images. Judge transcription accuracy, alignment with teacher scores, and the reliability of manual-review flags.",
  },
  {
    id: "PS-05",
    slug: "cyber-incident-reconstruction",
    title: "Reconstruct a Cyber Incident from Logs",
    theme: "Cybersecurity and Digital Forensics",
    users: "Security operations teams, incident responders, campus IT teams, and educators",
    background:
      "Incident evidence may span logs with different timestamps, formats, and identifiers. Build a defensive investigation workspace that reconstructs a timeline from uploaded logs and connects each finding to supporting records without presenting hypotheses as facts.",
    expected: [
      "Import at least three log types, such as authentication, endpoint, and web application logs.",
      "Normalize timestamps and key fields while retaining links to original records.",
      "Correlate by shared account, host, or session identifiers and explain each grouping.",
      "Distinguish observed events from inferred relationships and flag gaps or conflicting timestamps.",
      "Export a brief with the timeline, affected entities, evidence, and unresolved questions.",
    ],
    mvp:
      "Use an organizer-provided synthetic dataset with routine activity, relevant security events, duplicates, and an evidence gap. Compare the reconstruction against a judge-held reference. Judge event ordering, evidence traceability, false correlations, and treatment of uncertainty.",
  },
  {
    id: "PS-06",
    slug: "student-project-portfolio",
    title: "Evidence-Based Student Project Portfolio",
    theme: "Smart Education, Employability, and Credential Verification",
    users: "Students, faculty mentors, recruiters, and internship coordinators",
    background:
      "A project title or team certificate rarely shows what a particular student contributed. Build a portfolio platform that allows students to attach evidence to individual claims and lets authorized reviewers verify those claims without exposing private material.",
    expected: [
      "Structure entries around the problem, role, contributions, and outcomes.",
      "Accept evidence such as commits, issue discussions, design artifacts, demo videos, and test reports.",
      "Distinguish self-reported, teammate-attested, and faculty-verified claims.",
      "Preserve dated review history so viewers can identify the verified version.",
      "Provide shareable portfolios with visibility controls and selective disclosure.",
    ],
    mvp:
      "Show three students making distinct claims on one team project. Include an approved claim, a claim returned for revision, and evidence visible to a mentor but not the public. Judge traceability, version handling, and privacy. Do not equate commit count with contribution quality.",
  },
  {
    id: "PS-07",
    slug: "peer-skills-exchange",
    title: "Peer-to-Peer Skills Exchange and Training Portal",
    theme: "Smart Education and Skill Development",
    users: "Students, campus clubs, community learning groups, and training coordinators",
    background:
      "Peers may be able to teach what others want to learn without forming direct reciprocal pairs. Build a portal that discovers and coordinates exchanges across learners’ goals, skill levels, and availability.",
    expected: [
      "Capture teachable skills, desired skills, proficiency, goals, and availability.",
      "Match by skill fit, level, language, and availability, and explain recommendations.",
      "Support requests, scheduling, completion confirmation, feedback, and reporting.",
      "Enable direct swaps or non-monetary credits that can be earned by teaching one person and spent learning from another.",
      "Show learning progress without treating attendance as proof of mastery.",
    ],
    mvp:
      "Demonstrate a direct match and a three-person exchange with no direct swap, plus a cancellation or disputed completion. Judge match relevance, scheduling conflicts, and whether credits are awarded only after the required confirmation.",
  },
  {
    id: "PS-08",
    slug: "yaml-config-review",
    title: "YAML Configuration Bug Detection and Review Platform",
    theme: "Secure Software Engineering and Developer Productivity",
    users: "Developers, DevOps teams, students, and repository maintainers",
    background:
      "A YAML file can parse successfully while violating the application’s configuration rules. Build a static review platform that distinguishes syntax errors, schema violations, and organization-specific policy warnings without executing the files or workflows.",
    expected: [
      "Accept .yml and .yaml files and identify the applicable schema, with manual override.",
      "Detect malformed syntax, duplicate keys, invalid types, missing required fields, and unsupported fields when the schema disallows them.",
      "Show file and line locations, severity, the relevant rule, and a proposed correction for review.",
      "Support configurable policies, assignments, comments, and resolution history.",
      "Keep analysis read-only by default and distinguish policy warnings from configuration errors.",
    ],
    mvp:
      "Support two configuration families, such as Docker Compose and GitHub Actions. Test invalid syntax, valid YAML that fails a schema check, a configurable warning, and clean files. Judge detection by finding type, line-location accuracy, and false positives.",
  },
  {
    id: "PS-09",
    slug: "cv-creator-role-alignment",
    title: "AI CV Creator with Job-Role Alignment Rating",
    theme: "Employability and Career Development",
    users: "Students, job seekers, placement cells, and career counselors",
    background:
      "Generic CVs can bury relevant experience, while keyword scores can reward repetition over evidence. Build a CV creator that drafts role-specific CVs from user-confirmed experience and explains how well they document the selected role’s requirements. The rating must not claim to predict hiring outcomes or an employer’s screening score.",
    expected: [
      "Build an editable profile from supplied education, skills, projects, internships, work history, and achievements.",
      "Extract required and preferred qualifications from a pasted job description and allow corrections.",
      "Map each requirement to relevant CV content and label it evidenced, weakly evidenced, or not evidenced.",
      "Suggest clearer wording without fabricating skills, metrics, achievements, or employment history.",
      "Explain overall ratings and export an editable document and a selectable-text PDF.",
    ],
    mvp:
      "Tailor one candidate profile for two roles, such as junior backend developer and security analyst. Show which evidence is emphasized and what gaps remain. Judge whether scores reflect documented experience, remain explainable when requirements change, and resist keyword repetition.",
  },
  {
    id: "PS-10",
    slug: "apk-inspection-sandbox",
    title: "Isolated APK Inspection Sandbox for Defensive Analysis",
    theme: "Cybersecurity, Mobile Application Assurance, and Digital Forensics",
    users: "Mobile security teams, developers, app reviewers, and educators",
    background:
      "Reviewing an Android application package (APK) means pulling together manifest declarations, permissions, signing metadata, and bundled files. Build an isolated, static-first workspace for authorized review that reports package contents without running the app or treating indicators as evidence of malicious behavior.",
    expected: [
      "Accept authorized APKs and record the file hash, package name, and version.",
      "Inspect manifest declarations, requested permissions, components declared as exported, signing metadata, and packaged files.",
      "Explain what each observation establishes. A declared permission does not prove that the app exercised it.",
      "Process uploads in isolated, resource-limited analysis jobs with network access disabled and temporary files removed afterward.",
      "Separate verified package facts, review priorities, and behavior that static inspection cannot establish.",
    ],
    mvp:
      "Compare two versions of an organizer-provided or team-built APK. Show changes in permissions and exported-component declarations, plus whether signing metadata differs. Show how a malformed upload is handled without disrupting other jobs. Judge metadata accuracy, traceability, isolation, and avoidance of unsupported behavioral claims.",
  },
];
