// All entries are taken from Resume V2.4. Do not add claims that are not on the CV.
export const capabilities = [
  {
    id: "market-entry",
    title: "Market Entry",
    summary: "Introducing unfamiliar medical technology to hospitals and winning adoption.",
    items: [
      { skill: "National market capture", evidence: "Introduced AI-based MRI software to all Kuwait hospitals and clinics and captured 100% of the market." },
      { skill: "Hospital market development", evidence: "Installed in 6 government hospitals and secured a contract with a private hospital." },
      { skill: "Cross-department introduction", evidence: "Engaged OMFS, Periodontics, Prosthodontics, ENT, Plastic Surgery and Head & Neck departments with custom implant solutions." },
      { skill: "Product and market research", evidence: "Studied 10+ new products and wrote technical overviews with strategic insights." },
    ],
  },
  {
    id: "clinical-distribution",
    title: "Clinical Distribution & Surgical Support",
    summary: "Operating-room coordination and the full case lifecycle for custom implants.",
    items: [
      { skill: "Complex surgical case support", evidence: "Supported 15+ CMF and reconstructive surgeries and handled about 20 custom implant cases: subperiosteal, 3D mesh, pterygoid, zygomatic." },
      { skill: "OR planning and readiness", evidence: "Prepared surgical overviews covering screw sizing, fixation plans and placement guidance, and ensured full material readiness." },
      { skill: "Case lifecycle management", evidence: "Digital planning coordination, OT scheduling, inventory, order pad development and post-operative follow-up." },
      { skill: "Clinical education", evidence: "Built product presentations and case galleries; trained 50+ hospital staff on AI MRI software." },
    ],
  },
  {
    id: "enterprise-systems",
    title: "Enterprise Systems",
    summary: "Software deployment, workflow tooling and technical depth behind the sales work.",
    items: [
      { skill: "AI software deployment", evidence: "Installed and serviced deep-learning MRI software; cut scan times by 30% and improved image quality by 20%." },
      { skill: "Process documentation", evidence: "Wrote an installation guide that reduced onboarding time for new employees by 40%." },
      { skill: "Operations workspace", evidence: "Built a 10+ page Notion workspace tracking 50+ hospital interactions and market forecasts." },
      { skill: "Programming", evidence: "Python, C++, C#, .NET Core, MAUI, Azure, MATLAB, LabView; built mobile and web prototypes." },
    ],
  },
] as const;

export const milestones = [
  {
    period: "Jan 2025 – Jan 2026",
    title: "Sales & Marketing Specialist (Product Specialist)",
    org: "New Osler, Hawally, Kuwait",
    detail:
      "Custom implant commercialization in complex CMF and reconstructive surgery. Supported 15+ surgeries and handled about 20 custom implant cases across the BTK, CPMH and Avinent portfolios, engaged six surgical specialties, and managed each case from planning to follow-up.",
    tags: ["Custom Implants", "Operating Room", "Surgeon Relations"],
  },
  {
    period: "Sep 2023 – Dec 2024",
    title: "Sales & Service Engineer",
    org: "Life Quality Medicine, Sharq, Kuwait",
    detail:
      "Led introduction of AI-based MRI software to Kuwait: 100% market capture, 6 government hospital installations, a private hospital contract, 50+ staff trained, 30% faster scans and 20% better image quality.",
    tags: ["AI Software", "MRI", "Market Capture"],
  },
  {
    period: "Jul – Sep 2022",
    title: "Biomedical Software Engineer (Internship)",
    org: "JoVision, Irbid, Jordan",
    detail:
      "Resolved 15+ technical issues, cutting debugging time by 20%, and built iOS, Android and web prototypes with MAUI.",
    tags: ["Software", "MAUI", "Troubleshooting"],
  },
  {
    period: "2019 – Jun 2023",
    title: "B.Sc. Biomedical Engineering (GPA 3.57/4.0)",
    org: "Jordan University of Science and Technology",
    detail:
      "Graduation project: a multisensor muscle-sensing product with a Bluetooth mobile app, tested in 4+ scenarios. Additional training in PCB design, defibrillators, and AI MRI software integration in South Korea.",
    tags: ["Biomedical", "Embedded", "Mobile"],
  },
] as const;

// Status values must be honest: "Live", "In progress", or "Planned".
// Confirm each item is okay to show publicly before deploying.
export const projects = [
  {
    title: "Executive portfolio & case study engine",
    status: "Live",
    detail: "This site: a data-driven case study system built with Next.js, TypeScript and Tailwind.",
    tags: ["Next.js", "TypeScript", "Personal brand"],
  },
  {
    title: "Medical equipment servicing channel, Kuwait",
    status: "In progress",
    detail: "Building a clinic pipeline for imaging equipment service, from first visits to recurring service contracts.",
    tags: ["Business development", "Imaging", "Clinics"],
  },
  {
    title: "Clinic CRM and sales dashboard",
    status: "Planned",
    detail: "A Python/Notion-based pipeline tracker for doctors, clinics and follow-ups, extending the hospital-tracking workspace built at Life Quality Medicine.",
    tags: ["Python", "Notion", "Sales systems"],
  },
] as const;

// Set to true to show the "Currently Working On" section and its nav link.
export const showNowSection = false;
