export const capabilities = [
  {
    id: "market-entry",
    title: "Market Entry",
    summary: "Turning an unproven position into a repeatable regional revenue engine.",
    items: [
      { skill: "Market segmentation & account prioritisation", level: 90 },
      { skill: "Go-to-market sequencing", level: 88 },
      { skill: "Distributor & partner enablement", level: 85 },
      { skill: "Negotiation & deal structuring", level: 80 },
    ],
  },
  {
    id: "regulatory-clinical",
    title: "Medical Regulatory & Clinical Distribution",
    summary: "Bridging biomedical engineering, compliance, and clinician adoption.",
    items: [
      { skill: "Regulatory pathway & documentation readiness", level: 82 },
      { skill: "Clinical training programme design", level: 88 },
      { skill: "Implant & biologic product knowledge", level: 90 },
      { skill: "Hospital procurement & stakeholder alignment", level: 84 },
    ],
  },
  {
    id: "enterprise-systems",
    title: "Enterprise Systems",
    summary: "Operating infrastructure that makes commercial execution faster and visible.",
    items: [
      { skill: "Process mapping & workflow automation", level: 88 },
      { skill: "Digital presence & brand governance", level: 85 },
      { skill: "Dashboards & decision intelligence", level: 82 },
      { skill: "Cross-border operations coordination", level: 80 },
    ],
  },
] as const;

// Skill levels are self-assessed placeholders; adjust to reflect reality.

export const milestones = [
  {
    period: "Present",
    title: "Business Development Transition & Industry Exposure",
    org: "Al Ain Oil Services, LQM exposure",
    detail:
      "Building technical-commercial fluency in oil & gas projects and services while developing a custom implant distribution opportunity.",
    tags: ["Oil & Gas", "Distribution", "Commercial"],
  },
  {
    period: "Prior",
    title: "Commercial & Clinical Enablement",
    org: "Medical sector (placeholder)",
    detail:
      "Supported market development for advanced medical solutions: stakeholder engagement, product training, and account growth. Replace with verified roles and dates.",
    tags: ["Medical", "Training", "Accounts"],
  },
  {
    period: "Prior",
    title: "Operations, Digital & Systems Work",
    org: "Cross-functional (placeholder)",
    detail:
      "Led brand, digital, and process initiatives that consolidated assets and automated routine workflows. Replace with verified roles and dates.",
    tags: ["Operations", "Digital", "Automation"],
  },
  {
    period: "Foundation",
    title: "B.Sc. Biomedical Engineering",
    org: "University (placeholder)",
    detail:
      "Technical grounding in medical devices, biomaterials, and clinical systems that underpins credibility with both engineers and clinicians.",
    tags: ["Biomedical", "Engineering"],
  },
] as const;
