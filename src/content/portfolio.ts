export interface NavItem {
  id: string;
  label: string;
}

export interface EducationEntry {
  qualification: string;
  institution: string;
  period: string;
  note?: string;
}

export interface SkillGroup {
  category: string;
  skills: Array<string>;
}

export interface Project {
  title: string;
  tags: Array<string>;
  description: string;
}

export const profile = {
  name: "Maryam Munir",
  role: "BS Cybersecurity Student",
  university: "Air University, Islamabad",
  program: "Bachelor of Science in Cybersecurity",
  programPeriod: "2024 - 2028 (expected)",
  currentSemester: "5th semester",
  interest: "Digital forensics",
  intro:
    "Cybersecurity student at Air University, Islamabad, learning to understand security threats, analyse network traffic and investigate digital evidence.",
  about: [
    "I am a cybersecurity student with hands-on experience in basic cybersecurity practices and tools such as Nmap, Burp Suite and Wireshark for network scanning and traffic analysis.",
    "I am interested in understanding security threats and investigating digital evidence, and I am looking for opportunities to grow in the field of digital forensics.",
  ],
  linkedin: "https://linkedin.com/in/maryam-munir-23471a324",
  contactMessage:
    "I am always happy to connect with instructors, classmates and anyone working in cybersecurity or digital forensics. Send me a message on LinkedIn and say hello.",
};

export const navItems: Array<NavItem> = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const education: Array<EducationEntry> = [
  {
    qualification: "BS Cybersecurity",
    institution: "Air University, Islamabad",
    period: "2024 - 2028 (expected)",
    note: `Currently in ${profile.currentSemester}`,
  },
  {
    qualification: "ICS (Physics)",
    institution: "Punjab College H-11/4, Islamabad",
    period: "2022 - 2024",
  },
];

export const skillGroups: Array<SkillGroup> = [
  { category: "Programming Languages", skills: ["Python", "C++", "Bash", "MASM"] },
  { category: "Security Tools", skills: ["Burp Suite", "Nmap", "Wireshark", "Kali Linux"] },
  { category: "Operating Systems", skills: ["Kali Linux (primary)", "Ubuntu", "Windows"] },
  {
    category: "Soft Skills",
    skills: ["Communication", "MS Office", "Report Writing", "Teamwork"],
  },
];

export const projects: Array<Project> = [
  {
    title: "Port Scanner Tool",
    tags: ["Python", "Linux", "Network Security"],
    description:
      "Multi-threaded port scanner that identifies open, closed and filtered ports across defined ranges, with OS fingerprinting to detect the operating system of scanned hosts. Useful for security audits and firewall testing.",
  },
  {
    title: "Digital Signature Verification Tool",
    tags: ["C++", "Cryptography"],
    description:
      "Command-line tool to generate, sign and verify digital signatures for messages and files using hash-based signing, with a custom hashing function. Demonstrates non-repudiation and tamper detection.",
  },
  {
    title: "File Integrity Checker",
    tags: ["C++", "OOP", "Security"],
    description:
      "File integrity monitoring tool that detects unauthorized modifications by comparing hash values over time, using a custom hash function and stored baseline fingerprints. Built with OOP principles.",
  },
  {
    title: "IP Address Geolocation Tool",
    tags: ["C++", "REST APIs", "Networking"],
    description:
      "Command-line app that retrieves location data (country, city, GPS) by querying the ipinfo.io API, with IPv4 validation using regular expressions and HTTP requests via the curl library.",
  },
  {
    title: "VPN Automation Tool",
    tags: ["C++", "WireGuard", "Bash", "Linux"],
    description:
      "WireGuard and zero-touch provisioning: automates VPN deployment with key generation, interface setup, NAT and IP forwarding, plus QR codes for mobile onboarding. Deployed across a Kali Linux server, Ubuntu client and mobile device.",
  },
  {
    title: "Financial Fraud Detection System",
    tags: ["C++", "Data Structures", "Graph Algorithms"],
    description:
      "Hawala/Hundi detection: models transaction relationships as a graph using adjacency lists and hash maps, uses BFS traversal to trace money flows and classify entities as Collectors, Distributors or Front Companies, and loads transaction records from CSV files.",
  },
];

export const achievement = {
  title: "COOK3D CTF Competition",
  place: "Air University, Islamabad",
  award: "Certificate of Participation",
  description: "Hands-on challenges covering network analysis, cryptography and exploitation.",
};
