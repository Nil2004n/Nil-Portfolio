/**
 * `confirmed: false` marks an item that comes from the CV and still needs the
 * owner's confirmation (current status, dates, title) before public launch.
 */
export type Role = {
  org: string;
  title: string;
  start: string;
  end: string; // "Present" or a month/year
  summary: string;
  confirmed: boolean;
};

export const experience: Role[] = [
  {
    org: "ProperWeb Technologies",
    title: "Software Development Engineer Intern",
    start: "Oct 2026",
    end: "Present",
    summary:
      "Developing a CI/CD workbench plugin for OpenCode and Claude Code, building RAG chatbot plugins for websites, and contributed to a release shipped for beta testing.",
    confirmed: true,
  },
  {
    org: "Kryvasis",
    title: "Co-founder",
    start: "Aug 2026",
    end: "Present",
    summary:
      "Leading development of a SIEM and network traffic monitoring platform for small and mid-sized security teams: backend services, traffic ingestion, agent-level data capture, CI/CD, and Docker deployment workflows.",
    confirmed: true,
  },
  {
    org: "Oratech.labs",
    title: "Edge Computing & Cloud Infrastructure Engineering Intern",
    start: "Nov 2025",
    end: "Mar 2026",
    summary:
      "Contributed to a wearable IoT health-monitoring prototype: designed edge server architecture, developed embedded C/C++ components, and supported backend and deployment workflows.",
    confirmed: true,
  },
];

export const education = {
  school: "RCC Institute of Information Technology, Kolkata",
  degree: "B.Tech in Information Technology",
  years: "2024–2028 (expected)",
};

export const leadership = [
  {
    org: "Ignitex Club, RCCIIT",
    title: "Chief Lead (promoted from Cybersecurity Associate)",
    summary:
      "Led workshops, built infrastructure and challenges for two CTFs, and coordinated student teams and external sponsors.",
  },
  {
    // The CV start date is incomplete, so no dates are shown.
    org: "IEI Student Chapter, Department of Information Technology",
    title: "Co-convenor",
    summary: "",
  },
];

export const credentials = [
  "ISO/IEC 27001:2025 Lead Auditor, Mastermind Assurance",
  "Certified SME Cybersecurity Officer (CSCSO), ICTTF / EU Cyber Academy, 2026",
  "Certified Ransomware Protection Officer (CRPO), ICTTF / EU Cyber Academy, 2026",
  "Blue Team Junior Analyst, Centri, 2026",
  "Ethical Hacker and Junior Cybersecurity Analyst, Cisco Networking Academy, 2025",
  "Linux Foundation courses: XSS Exploits and Defenses; EU Cyber Resilience Act, 2025",
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "Java", "C/C++", "Bash", "JavaScript"] },
  { group: "Frameworks & data", items: ["Spring Boot", "FastAPI", "Flask", "PostgreSQL", "SQLite"] },
  { group: "Systems", items: ["Linux", "Docker", "CI/CD", "QEMU/KVM", "Raspberry Pi"] },
  { group: "Focus areas", items: ["Security monitoring", "Edge infrastructure"] },
];
