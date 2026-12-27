import type { SiteConfig } from '../types';

export const siteConfig: SiteConfig = {
  profile: {
    name: "Harshal Rokde",
    title: "B.Tech CSE · Cybersecurity, Cloud & Full-Stack Intern",
    location: "Nagpur, Maharashtra, India",
    phone: "+91 7387553077",
    email: "harshalrokde23@gmail.com",
    pitch:
      "Second-year B.Tech CSE undergraduate seeking internships across Cybersecurity, Cloud Infrastructure, Full-Stack Web/UI Engineering, and Technical Content.",
    aboutBio:
      "Whether hardening a network against OWASP threats, deploying cloud infrastructure, or crafting a high-converting UI—I build with precision, speed, and security-first discipline. From developing NetGuard AI for Smart India Hackathon (SIH) 2026 and winning 2nd Place at HYPERTHON 2026 (Team AstraNova) to leading campus developer initiatives as GeeksforGeeks Campus Mantri, I bring Day-1 execution across security, cloud, and product engineering.",
    roles: [
      "Cybersecurity & SOC / WAPT Intern",
      "Cloud Infrastructure & Linux Learner",
      "Full-Stack Web & UI/UX Developer",
      "Technical Content & Video Editor"
    ],
    avatar: "/images/hero-pro.jpg",
    fullPortrait: "/images/about-pro.jpg",
    resumeUrl: "TODO",
    availability: "Open for Internships & Hackathons",
    degreeShort: "B.Tech CSE (2025–2029)"
  },

  stats: [
    {
      id: "stat-ethical-hacking",
      value: "98.67%",
      label: "Ethical Hacking Score",
      sublabel: "ISO 27001:2022 · ASD Academy"
    },
    {
      id: "stat-hyperthon",
      value: "2nd Place",
      label: "HYPERTHON 2026",
      sublabel: "NASA Space Apps · Team AstraNova"
    },
    {
      id: "stat-certs",
      value: "16+",
      label: "Verified Certs & Badges",
      sublabel: "AWS, Google Cloud, Credly, Tata, NPTEL"
    },
    {
      id: "stat-domains",
      value: "5 Domains",
      label: "Multi-Role Readiness",
      sublabel: "Security · Cloud · Web · UI/UX · Video"
    }
  ],

  services: [
    {
      id: "track-cybersecurity",
      title: "Cybersecurity & SOC / WAPT",
      description:
        "OWASP Top 10 testing, Burp Suite, Nmap, Wireshark, Metasploit, Splunk/Wazuh SIEM monitoring, and multi-vendor network auditing (98.67% ASD Academy Ethical Hacking).",
      icon: "shield",
      tags: ["OWASP Top 10", "Burp Suite", "Splunk / Wazuh", "Nmap"]
    },
    {
      id: "track-cloud",
      title: "Cloud Computing & Infrastructure",
      description:
        "AWS Cloud Practitioner Essentials, Google Cloud & AI skill badges, cloud database restoration and read replicas, and Linux Administration (96.88%).",
      icon: "cloud",
      tags: ["AWS Essentials", "Google Cloud", "Linux (96.88%)", "DB Replicas"]
    },
    {
      id: "track-fullstack",
      title: "Full-Stack Web Development",
      description:
        "Building responsive, production-ready web apps with React, TypeScript/JavaScript, Python, REST APIs, Supabase, Git/GitHub Actions, and Vercel & Render.",
      icon: "code",
      tags: ["React & TS", "Python & APIs", "Supabase", "Vercel / Render"]
    },
    {
      id: "track-uiux",
      title: "UI/UX Design & Frontend Engineering",
      description:
        "Crafting high-contrast responsive design systems, Tailwind CSS architectures, interactive 3D/motion interfaces (Three.js / Framer Motion), and user-centric workflows.",
      icon: "layout",
      tags: ["Tailwind CSS", "Framer Motion", "Three.js", "Design Systems"]
    },
    {
      id: "track-video",
      title: "Video Editing & Technical Content",
      description:
        "Producing promotional tech reels, hackathon pitch videos, tutorial editing, and technical visual storytelling for YouTube (@Cybersage999) and campus outreach.",
      icon: "video",
      tags: ["Hackathon Pitches", "Tech Reels", "Tutorial Editing", "YouTube"]
    }
  ],

  experience: [
    {
      id: "gfg-campus-mantri",
      role: "Campus Mantri (Student Ambassador)",
      company: "GeeksforGeeks",
      period: "Jan 2026 – Present",
      badge: "Leadership",
      points: [
        "Promoted technical workshops, coding courses, and peer learning initiatives among engineering students on campus.",
        "Coordinated student engagement tasks and acted as a liaison between the campus developer community and platform organizers."
      ]
    }
  ],

  education: [
    {
      id: "btech-cse",
      institution: "Smt Radhikatai Pandav College of Engineering",
      degree: "B.Tech in Computer Science and Engineering (2025–2029)",
      period: "Sep 2025 – Jul 2029",
      grade: "Pursuing (2nd Year)"
    },
    {
      id: "hsc-xii",
      institution: "Higher Secondary Certificate (Class XII)",
      degree: "Science Stream",
      period: "Jun 2023 – May 2025",
      grade: "69%"
    },
    {
      id: "ssc-x",
      institution: "Secondary School Certificate (Class X)",
      degree: "General Studies",
      period: "Jun 2022 – May 2023",
      grade: "87%"
    }
  ],

  skills: [
    {
      category: "Security & WAPT",
      items: [
        "OWASP Top 10",
        "Burp Suite",
        "Nmap",
        "Wireshark",
        "Metasploit",
        "Postman (API Security)",
        "Vulnerability Assessment"
      ]
    },
    {
      category: "SOC & Endpoint Security",
      items: [
        "EDR Telemetry Analysis",
        "SIEM (Splunk / Wazuh)",
        "Log Analysis",
        "Incident Response",
        "Threat Hunting"
      ]
    },
    {
      category: "Networking & Infrastructure",
      items: [
        "Cisco Packet Tracer",
        "OSPF Routing",
        "Standard/Extended ACLs",
        "TCP/IP",
        "Firewalls",
        "Linux Administration",
        "VMware & VirtualBox"
      ]
    },
    {
      category: "Programming & Tools",
      items: ["Java", "C", "Python", "Bash Scripting", "Git", "GitHub Actions"]
    },
    {
      category: "Soft Skills",
      items: [
        "Public Speaking",
        "Teamwork & Collaboration",
        "Problem Solving",
        "Leadership & Campus Outreach",
        "Event Coordination"
      ]
    }
  ],

  projects: [
    {
      id: "netguard-ai",
      title: "NetGuard AI",
      subtitle: "AI-Driven Multi-Vendor Network Security Compliance Auditor (SIH 2026)",
      category: "Cybersecurity",
      period: "Aug 2026 – Sep 2026",
      description:
        "Automated compliance auditing platform built for Smart India Hackathon (SIH) 2026 to inspect multi-vendor router and switch configurations, identify ACL gaps, and generate security scores.",
      problem:
        "Manual auditing of multi-vendor router and switch CLI configs is slow and error-prone, often leaving permissive ACLs, weak ciphers, or exposed management interfaces undetected.",
      architecture:
        "Python-based configuration parser + AI rule engine that normalizes vendor syntax, scores policy compliance against security baselines, and surfaces remediation steps in a React dashboard.",
      highlights: [
        "Automated multi-vendor network configuration compliance auditing",
        "Detects security misconfigurations & Access Control List (ACL) gaps, reducing manual audit time"
      ],
      tags: ["Python", "AI/ML", "Network Audit", "ACLs", "SIH 2026"],
      demoUrl: "https://netguard-ai-frontend.vercel.app/",
      repoUrl: "https://github.com/zaid4569-hrr/NetGuard-AI",
      image: "/images/projects/netguard-ai.jpg",
      highlight: true,
      award: "SIH 2026 Project"
    },
    {
      id: "space-mission-game",
      title: "Space Simulation",
      subtitle: "Interactive Orbital & Astrophysics Simulator",
      category: "3D & Web",
      period: "Aug 2026 – Aug 2026",
      description:
        "Interactive 3D space simulation model visualizing planetary orbits, gravitational mechanics, and celestial dynamics built with real NASA data.",
      problem:
        "Understanding orbital mechanics and gravitational trajectories from static textbooks or raw telemetry tables is unintuitive for students and mission enthusiasts.",
      architecture:
        "Interactive 3D WebGL scene powered by React and Three.js, driven by real NASA orbital parameters for real-time trajectory visualization and mission gameplay.",
      highlights: [
        "Visualizes planetary orbits, gravitational mechanics, and celestial dynamics",
        "Built for NASA Space Apps Challenge & HYPERTHON 2026 (Team AstraNova)"
      ],
      tags: ["React", "Three.js / 3D", "NASA Data", "Astrophysics"],
      demoUrl: "https://space-simulation-topaz.vercel.app/",
      repoUrl: "https://github.com/zaid4569-hrr/Space-simulation",
      image: "/images/projects/space-simulation.jpg",
      highlight: true,
      award: "2nd Place · HYPERTHON 2026"
    },
    {
      id: "college-community",
      title: "College Community",
      subtitle: "Innovative Titans — Campus Tech Community, Events & Hackathon Platform (SRPCE)",
      category: "Full-Stack",
      period: "2026",
      description:
        "Community platform for Smt. Radhikatai Pandav College of Engineering's Innovative Titans — a single place for 500+ student innovators to discover hackathons, fests and workshops, register, and track campus tech activity.",
      problem:
        "Campus tech events were scattered across posters, PDFs and chat groups with no unified place for students to discover hackathons and workshops, register, or track their participation.",
      architecture:
        "React 19 + TypeScript + Vite front-end with Zod-validated forms, Clerk authentication (email + Google) and Supabase Postgres (events, registrations, contact messages, audit logs), wrapped in GSAP, Framer Motion and React Three Fiber visuals with Vercel SPA routing and security headers.",
      highlights: [
        "Event discovery with search, mode and category filters across 25+ hackathons, fests and workshops",
        "Student dashboard, QR-based check-in and analytics for a 500+ member campus community"
      ],
      tags: ["React 19", "TypeScript", "Supabase", "Clerk Auth", "GSAP", "Three.js"],
      demoUrl: "https://innovative-titans-srpce.vercel.app/",
      repoUrl: "https://github.com/zaid4569-hrr/College-Community-",
      image: "/images/projects/college-community.jpg",
      highlight: true,
      award: "Campus Community Platform"
    }
  ],

  credentials: [
    {
      id: "asd-ethical-hacking",
      title: "Ethical Hacking",
      issuer: "ASD Academy (ISO 27001:2022)",
      category: "Certificate",
      date: "15 Oct 2026",
      validUntil: "15 Oct 2027",
      score: "98.67%",
      credentialId: "CERT-2026-001553",
      description: "Completed 1-month intensive Ethical Hacking training program with 98.67% overall performance score.",
      url: "https://skilltrack.top/verify.php"
    },
    {
      id: "asd-networking",
      title: "Networking",
      issuer: "ASD Academy (ISO 27001:2022)",
      category: "Certificate",
      date: "15 Aug 2026",
      validUntil: "15 Aug 2027",
      score: "97.28%",
      credentialId: "CERT-2026-000914",
      description: "Completed 1-month Networking training program achieving 97.28% overall performance score.",
      url: "https://skilltrack.top/verify.php"
    },
    {
      id: "asd-linux",
      title: "Linux Administration",
      issuer: "ASD Academy (ISO 27001:2022)",
      category: "Certificate",
      date: "17 Jul 2026",
      validUntil: "17 Jul 2027",
      score: "96.88%",
      credentialId: "CERT-2026-000258",
      description: "Completed 1-month Linux training program achieving 96.88% overall performance score.",
      url: "https://skilltrack.top/verify.php"
    },
    {
      id: "asd-wapt",
      title: "WAPT (Web Application Penetration Testing)",
      issuer: "ASD Academy (ISO 27001:2022)",
      category: "Certificate",
      date: "25 Nov 2026",
      validUntil: "25 Nov 2027",
      credentialId: "CERT-2026-001828",
      description: "Completed 1-month Web Application Penetration Testing (WAPT) training program.",
      url: "https://skilltrack.top/verify.php"
    },
    {
      id: "asd-api",
      title: "API (Application Programming Interface)",
      issuer: "ASD Academy (ISO 27001:2022)",
      category: "Certificate",
      date: "25 Nov 2026",
      validUntil: "25 Nov 2027",
      credentialId: "CERT-2026-001939",
      description: "Completed 1-month API security & programming interface training program.",
      url: "https://skilltrack.top/verify.php"
    },
    {
      id: "centri-darkweb",
      title: "Introduction to Dark Web Operations",
      issuer: "CENTRI",
      category: "Certificate",
      date: "26 Nov 2026",
      credentialId: "333626398",
      description: "Covered clear/deep/dark web operations, threat intelligence gathering, and practical dark web assessment.",
      url: "TODO"
    },
    {
      id: "tata-forage-iam",
      title: "Cybersecurity Analyst Job Simulation",
      issuer: "Tata · Forage",
      category: "Certificate",
      date: "07 Oct 2026",
      credentialId: "69aa9f98a0da4406065d9f45",
      description: "Practical tasks in Identity & Access Management (IAM) fundamentals, strategy assessment, custom IAM solutions, and platform integration.",
      url: "TODO"
    },
    {
      id: "aws-cloud-practitioner",
      title: "AWS Cloud Practitioner Essentials",
      issuer: "AWS Training & Certification",
      category: "Certificate",
      date: "05 Dec 2026",
      description: "Foundational cloud concepts, AWS core services, security, architecture, and pricing.",
      url: "TODO"
    },
    {
      id: "nptel-c-programming",
      title: "Problem Solving Through Programming In C",
      issuer: "NPTEL · IIT Kharagpur (MoE)",
      category: "Certificate",
      date: "Jan–Apr 2026",
      score: "56% (12-Week)",
      credentialId: "NPTEL26CS53S161800168",
      description: "12-week IIT Kharagpur NPTEL online certification (Assignments 24.31/25, Proctored Exam 31.5/75, 4 credits recommended).",
      url: "TODO"
    },
    {
      id: "gfg-python",
      title: "Python Programming Course – Self Paced",
      issuer: "GeeksforGeeks",
      category: "Certificate",
      date: "2026",
      description: "Completed GeeksforGeeks self-paced Python Programming course.",
      url: "https://media.geeksforgeeks.org/courses/certificates/cfb0c393144a7a46162e0cb908ae123c.pdf"
    },
    {
      id: "tutedude-java-dsa",
      title: "DSA With Java",
      issuer: "Tutedude",
      category: "Certificate",
      date: "27 Oct 2026",
      credentialId: "TD-HARS-DJ-2025",
      description: "Completed Data Structures and Algorithms with Java certification.",
      url: "TODO"
    },
    {
      id: "gcoen-codeventure",
      title: "Codeventure – Adhyaaya'26",
      issuer: "Government College of Engineering, Nagpur",
      category: "Hackathon",
      date: "9–11 Mar 2026",
      credentialId: "National Tech Symposium",
      description: "Certificate of Participation for outstanding performance in Codeventure at Adhyaaya'26.",
      url: "TODO",
      imageUrl: "/images/certs/codeventure-2026.jpg"
    },
    {
      id: "hyperthon-2026",
      title: "HYPERTHON 2026 – 2nd Place",
      issuer: "Team AstraNova · National Hackathon",
      category: "Hackathon",
      date: "Aug 2026",
      credentialId: "2nd Place Winner",
      description: "Secured 2nd Place building Space Simulation – Interactive Orbital & Astrophysics Simulator.",
      url: "https://space-simulation-topaz.vercel.app/"
    },
    {
      id: "nasa-space-apps",
      title: "NASA Space Apps Challenge",
      issuer: "NASA Space Apps",
      category: "Hackathon",
      date: "Aug 2026",
      credentialId: "Space Simulation",
      description: "Built an interactive 3D orbital & astrophysics simulator powered by real NASA data.",
      url: "https://github.com/zaid4569-hrr/Space-simulation"
    },
    {
      id: "sih-2026",
      title: "Smart India Hackathon (SIH) 2026",
      issuer: "SIH 2026 · NetGuard AI",
      category: "Hackathon",
      date: "Sep 2026",
      credentialId: "Network Compliance Auditor",
      description: "Developed NetGuard AI, an automated multi-vendor network security compliance & ACL auditor.",
      url: "https://github.com/zaid4569-hrr/NetGuard-AI"
    },
    {
      id: "credly-badges",
      title: "Credly Verified Digital Badges",
      issuer: "Credly · Harshal Rokde",
      category: "Badge",
      date: "Active",
      credentialId: "credly.com/users/harshal-rokde",
      description: "Official collection of verified cybersecurity, cloud, and networking digital badges on Credly.",
      url: "https://www.credly.com/users/harshal-rokde"
    }
  ],

  interests: [
    "Cybersecurity & WAPT",
    "SOC & Threat Hunting",
    "National Hackathons",
    "Campus Tech Communities"
  ],

  socials: {
    github: "https://github.com/zaid4569-hrr",
    linkedin: "https://www.linkedin.com/in/harshal-rokde-78a8022b6/",
    credly: "https://www.credly.com/users/harshal-rokde",
    leetcode: "https://leetcode.com/u/harshalrokde09",
    youtube: "https://www.youtube.com/@Cybersage999",
    instagram: "TODO",
    topmate: "",
    email: "harshalrokde23@gmail.com"
  },

  theme: {
    colors: {
      bg: "#0B0D17",
      surface: "#121526",
      primary: "#8B5CF6",
      secondary: "#14B8A6",
      accent: "#10B981",
      text: "#F3F4F6",
      muted: "#9CA3AF"
    }
  }
};
