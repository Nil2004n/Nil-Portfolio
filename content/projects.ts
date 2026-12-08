/**
 * Only CV-supported facts. No invented metrics, repo URLs, screenshots or
 * testimonials. `links` stays empty until a public URL is confirmed; a case
 * study with no links renders without an external button.
 */
export type Project = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  status: "prototype" | "in development" | "build workflow";
  statusNote: string;
  problem: string;
  role: string;
  decisions: string[];
  result: string;
  stack: string[];
  figure?: "pinaca" | "trinity";
  /** Shown as a "draft for author review" notice on the case study until the author has reviewed the text. */
  draftNote?: string;
  links: { label: string; href: string }[];
};

export const featured: Project[] = [
  {
    slug: "cortex",
    title: "CORTEX",
    kicker: "Network configuration assurance prototype",
    summary:
      "Turns authorized network configuration evidence into explainable, reviewable findings and locally signed, tamper-evident assessment receipts.",
    status: "prototype",
    statusNote:
      "A local prototype. No production validation and no accuracy figure is claimed. It is the project behind the 1st runner-up result in the Monk Developers track at DevNexus 2.0 (2025).",
    problem:
      "Assess network device configurations from several vendors in a way a reviewer can trust: show which checks passed, failed, need manual review or were not tested, instead of turning missing evidence into false confidence.",
    role: "Co-founder, working in a two-person team.",
    decisions: [
      "One authoritative path: file upload and authorized collection converge before evaluation, and only the Java engine produces verdicts and scores.",
      "Honest results: pass, fail, manual review, not tested and error stay distinct, so missing evidence is never shown as a pass.",
      "AI stays advisory: an optional LLM writes explanations (labelled AI-written and unverified) and a TF-IDF/KNN model suggests rules for unknown syntax, but neither can create a score.",
      "Governed learning: a new recognition rule stays inert as a draft until a different reviewer approves it and its regression examples pass.",
      "Tamper-evident evidence: a per-session hash chain, then an Ed25519-signed Merkle receipt that a separate command-line verifier can check. This is local integrity only, not a blockchain or an external ledger.",
      "Fixes are shown, never applied: file-relative remediation diffs and predicted score previews are for a person to review.",
    ],
    result:
      "Current status: a working local prototype with a React workspace, a Flask API and a Java assessment engine, handling Cisco, Juniper, FortiOS, PAN-OS, SONiC and AWS configurations at uneven depth. All vendors are marked not production validated. A 21-case synthetic regression corpus checks consistency only and is not an accuracy measurement; independent accuracy is unmeasured.",
    stack: ["React", "Vite", "Python", "Flask", "Java", "C++ (optional probes)", "Ed25519 receipts", "Optional LLM (advisory)"],
    links: [],
  },
  {
    slug: "pinaca",
    title: "PINACA",
    kicker: "Portable edge security appliance",
    summary:
      "Local threat classification, event logging, and remote management on a Raspberry Pi.",
    status: "prototype",
    statusNote: "An edge security appliance project, not a proven production deployment.",
    problem:
      "Classify and log suspected threats on the device itself, and manage the appliance remotely, instead of depending on a central service for every decision.",
    role: "Project author.",
    decisions: [
      "Run on a Raspberry Pi so the appliance is small and portable.",
      "Classify events locally with Ollama rather than sending them to a hosted model.",
      "Keep events in SQLite, a single-file store that suits a small device.",
      "Reach the appliance for remote management through Cloudflare.",
      "Python, C++ and Bash cover the services, lower-level components and glue.",
    ],
    result:
      "Current status: a working edge security appliance prototype. No production deployment is claimed.",
    stack: ["Raspberry Pi", "Python", "C++", "Bash", "SQLite", "Ollama", "Cloudflare"],
    figure: "pinaca",
    links: [],
  },
  {
    slug: "kryvasis-monitoring",
    title: "Kryvasis security monitoring platform",
    kicker: "SIEM and network traffic monitoring",
    summary:
      "Agent-level capture, backend ingestion, and deployment for a monitoring platform aimed at small and mid-sized security teams.",
    status: "in development",
    statusNote: "Work in development. No public release is implied.",
    problem:
      "Small and mid-sized security teams need monitoring of their network traffic and events in one platform.",
    role: "Co-founder. I lead development, including backend services, traffic ingestion, agent-level data capture, CI/CD, and Docker deployment workflows.",
    decisions: [
      "Agent-level capture collects data where it originates.",
      "Backend services ingest and process that data.",
      "CI/CD and Docker-based deployment workflows keep releases repeatable.",
    ],
    result:
      "Current status: in development. Internal architecture, client details and metrics are not published.",
    stack: ["Backend services", "Traffic ingestion", "Agent-level capture", "CI/CD", "Docker"],
    links: [],
  },
  {
    slug: "trinity-os",
    title: "Trinity OS",
    kicker: "Debian-based security Linux distribution",
    summary:
      "A Debian-based distribution with a Docker-based bootable ISO build workflow, validated in QEMU.",
    status: "build workflow",
    statusNote: "A build and validation workflow. No public release or adoption is claimed.",
    problem:
      "Produce a bootable security-focused Linux image repeatably, and check it boots, without hand-built steps.",
    role: "Built the automated ISO build and its QEMU validation.",
    decisions: [
      "Build inside Docker so the ISO build does not depend on the host machine.",
      "Automate the bootable ISO build.",
      "Validate each build by booting it in QEMU.",
    ],
    result:
      "Current status: automated Docker ISO builds validated in QEMU. No public release is claimed.",
    stack: ["Debian", "Docker", "QEMU", "Bash"],
    figure: "trinity",
    links: [],
  },
];

export const otherProjects = [
  {
    title: "Kalki",
    summary:
      "An AI-assisted security testing framework, described here at portfolio level: it aims to support security testing with AI assistance, within defined isolation boundaries.",
  },
];

export const awardedProjects = [
  {
    title: "CORTEX",
    // Only the award is stated: no description of what CORTEX does has been provided yet.
    summary: "The project behind our 1st runner-up result in the Monk Developers track at DevNexus 2.0. See the case study under Featured work.",
    award: "1st runner-up, DevNexus 2.0 (2025)",
  },
  {
    title: "NilCode IDE",
    summary: "An edge AI-supported development environment for single-board computers.",
    award: "Winner, iMeet 2025 — Pitch.exe",
  },
  {
    title: "LUMO",
    summary:
      "An IoT and edge AI accessibility and navigation prototype for visually impaired users.",
    award: "Winner, IceBerg Cosmos Pro",
  },
];

export function getProject(slug: string) {
  return featured.find((p) => p.slug === slug);
}
