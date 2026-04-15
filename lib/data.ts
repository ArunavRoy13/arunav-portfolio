export const PERSONAL = {
  name: "Arunav Roy",
  title: "Cyber Security Student",
  subtitle: "Aspiring Cyber Security Specialist",
  location: "Parul University, Vadodara, India",
  email: "hironyaroy13@gmail.com",
  linkedin: "https://www.linkedin.com/in/arunav-roy-36502a2a4",
  github: "https://github.com/ArunavRoy13",
  tagline: "Building tomorrow's defenses. One exploit at a time.",
  status: "Open to Internships & Entry-Level Roles",
};

export const TYPEWRITER_ROLES = [
  "Cyber Security Student_",
  "Aspiring SOC Analyst_",
  "Network Security Engineer_",
  "Threat Hunter_",
  "Ethical Hacker_",
];

export const ABOUT = `I'm a Cyber Security student at Parul University (2023–2027), building a strong foundation to become a Cyber Security Specialist. My interests include network security, ethical hacking, threat analysis, and incident response. I'm focused on understanding how attacks happen, how systems are secured, and how to respond to security incidents in real-world environments.`;

export const SKILLS = [
  { name: "Cyber Operations", category: "offensive", percent: 60 },
  { name: "Network Security", category: "defensive", percent: 68 },
  { name: "Information Security", category: "defensive", percent: 65 },
  { name: "Internet Security", category: "defensive", percent: 62 },
  { name: "Threat Analysis", category: "analytical", percent: 55 },
  { name: "Security", category: "core", percent: 70 },
  { name: "Incident Response", category: "defensive", percent: 48 },
  { name: "Ethical Hacking", category: "offensive", percent: 52 },
];

export const SKILL_CATEGORIES = [
  {
    title: "OFFENSIVE SECURITY",
    skills: ["Ethical Hacking", "Penetration Testing", "Vulnerability Analysis", "OSINT"],
  },
  {
    title: "DEFENSIVE SECURITY",
    skills: ["Network Security", "Incident Response", "SOC Operations", "Threat Analysis"],
  },
  {
    title: "CORE CONCEPTS",
    skills: ["CIA Triad", "Cryptography", "Network Protocols", "Security Policies"],
  },
  {
    title: "TOOLS & PLATFORMS",
    skills: ["Cisco Packet Tracer", "Wireshark (learning)", "Kali Linux (learning)", "Nmap (learning)"],
  },
];

export const TECH_PILLS = [
  "Linux", "TCP/IP", "CIA Triad", "Cisco", "Python basics", "OSINT", "SOC", "IDS/IPS",
];

export const EDUCATION = [
  {
    year: "2023 — 2027",
    degree: "B.Tech — Cyber Security",
    institution: "Parul University",
    location: "Vadodara, Gujarat, India",
    status: "IN PROGRESS",
    details: ["Network Security", "Ethical Hacking", "Threat Analysis", "Incident Response"],
  },
  {
    year: "2023",
    degree: "Introduction to Cybersecurity",
    institution: "Cisco Networking Academy",
    location: "Online",
    status: "COMPLETED",
    details: ["CIA Triad", "Types of Attacks", "Network Security", "Security Policies"],
  },
];

export const CERTIFICATIONS = [
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    year: "2023",
    status: "VERIFIED",
    skills: ["CIA Triad", "Attack Vectors", "Network Defense", "Security Policies"],
    credUrl: "#",
  },
  {
    name: "CompTIA Security+",
    issuer: "CompTIA",
    year: "2025",
    status: "IN PROGRESS",
    skills: [],
  },
  {
    name: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    year: "2026",
    status: "PLANNED",
    skills: [],
  },
];

export const PROJECTS = [
  {
    id: "01",
    name: "Network Vulnerability Scanner",
    desc: "A Python-based utility to scan local networks for open ports and common misconfigurations. Built as part of hands-on security lab practice.",
    stack: ["Python", "Nmap", "Socket Programming"],
    status: "COMPLETED",
    github: "#",
  },
  {
    id: "02",
    name: "Phishing Awareness Research",
    desc: "Comprehensive study of phishing attack vectors, social engineering tactics, and recommendations for organizational awareness training.",
    stack: ["OSINT", "Social Engineering", "Technical Writing"],
    status: "COMPLETED",
    github: "#",
  },
  {
    id: "03",
    name: "SOC Home Lab",
    desc: "Building a personal security operations center with log aggregation, SIEM configuration, and threat detection rules.",
    stack: ["Linux", "Splunk", "Suricata", "VirtualBox"],
    status: "IN PROGRESS",
    github: "#",
  },
];

export const NAV_LINKS = [
  { label: "about", href: "#about" },
  { label: "skills", href: "#skills" },
  { label: "education", href: "#education" },
  { label: "projects", href: "#projects" },
  { label: "contact", href: "#contact" },
];
