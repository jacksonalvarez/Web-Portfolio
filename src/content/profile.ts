export type Experience = {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  detailed: string[];
  signals: string[];
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  detail: string;
  resumeLine: string;
  resumeDetail: string;
  resumeStack?: string;
  technologies: string[];
  href?: string;
  status: "shipped" | "research" | "evolving";
};

export const profile = {
  name: "Jackson Alvarez",
  shortName: "Jackson",
  headline: "Software Engineer & Automation Architect",
  resumeTitle: "Full-Stack Software Engineer",
  resumeTitleDetailed: "Full-Stack Software Engineer",
  location: "Charlotte, NC",
  email: "alvarezjd404@gmail.com",
  phone: "704-777-1158",
  github: "jacksonalvarez",
  linkedin: "https://www.linkedin.com/in/jackson-alvarez-911b12187/",
  website: "https://jackson-alvarez.dev",
  websiteLabel: "jackson-alvarez.dev",
  availability: "Open to nationwide relocation",
  summary:
    "Systems-minded software engineer and automation specialist building scalable production systems, enterprise tooling, and cloud-native workflows across higher education, SaaS, and government-adjacent environments.",
  extendedSummary:
    "I operate across engineering, infrastructure, security, automation, and executive communication layers. My work spans AWS architecture, compliance readiness, product delivery, deployment pipelines, and operational reporting for high-impact organizations and rapidly evolving products.",
  resumeSummary:
    "Full-stack software engineer whose main priorities are making planned software releases and deploying them to 20,000+ end users supporting NC HOMES/HEAR. Builds and ships production Next.js, Python, and GraphQL applications on AWS that administer $5M+ in federal energy-rebate funds. Owns features end to end, debugs live systems, automates operations with LLM integrations, and led the company's SOC 2 compliance effort. Open to nationwide relocation.",
  resumeSummaryDetailed:
    "I am a full-stack software engineer building and shipping production Next.js, Python, and GraphQL applications on AWS. At Everblue I work as a Product Support Engineer on a 3-engineer product team, on a rebate-administration platform that has processed 626 redeemed reservations worth $5M+ in federal IRA (HOMES/HEAR) funds. My main priorities are making planned software releases and deploying them to 20,000+ end users supporting NC HOMES/HEAR. I own features end to end, debug live systems from worker logs and database state, and automate operations with LLM integrations. I also led the company's SOC 2 compliance effort. I am open to nationwide relocation.",
  story: [
    "My path into technology started at 11 with basic HTML and CSS, then widened into Python, Java, small games, and the question that still drives my work: how do all these systems fit together?",
    "At Appalachian State University, computer science gave that curiosity structure. A mathematics minor sharpened the way I reason about systems; enterprise IT work gave me an arena where reliability and communication mattered as much as code.",
    "Today I work across product support, security engineering, cloud infrastructure, and production delivery at Everblue while building independent automation products through Vector Labs.",
    "The thread through all of it is systems thinking: understand the real workflow, remove repetitive effort, build the right layer of automation, and leave behind documentation that another engineer can trust.",
  ],
  education: {
    degree: "B.S. Computer Science",
    minor: "Minor in Mathematics",
    school: "Appalachian State University",
    location: "Boone, NC",
    completed: "Jul 2025",
    completedLong: "July 2025",
  },
  certification: {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issued: "December 2026",
    validThrough: "December 2029",
    verificationUrl: "https://aws.amazon.com/verification",
    validationCode: "14c56aaa7304482aa341006036c2c975",
  },
} as const;

export const experience: Experience[] = [
  {
    id: "everblue",
    role: "Product Support Engineer",
    organization: "Everblue",
    period: "Sep 2025 – Present",
    location: "Charlotte, NC",
    summary:
      "Building and shipping full-stack features for a rebate-administration platform while owning production debugging, automation, and SOC 2 evidence collection.",
    highlights: [
      "Make planned software releases and deploy them to 20,000+ end users supporting NC HOMES/HEAR.",
      "Build and maintain full-stack features (Next.js, Python, GraphQL) for a rebate-administration platform that has processed 626 redeemed reservations worth $5M+ in federal IRA (HOMES/HEAR) funds, as part of a 3-engineer product team.",
      "Pitched automation initiatives to the CTO and shipped them end to end, including a Python webhook service that ingests WooCommerce events and uses GPT/LLMs to auto-enroll students into the correct courses via Airtable.",
      "Ship code changes and peer reviews on production software; resolve production defects—bad data, failed transactions, workflow bugs—by tracing root causes through worker logs and database state.",
      "Owned 50%+ of SOC 2 controls, driving evidence collection with the CTO and one engineer and completing the audit for about $2K in external cost instead of a compliance consultant.",
      "Built internal full-stack tools and automations, including web scrapers for Secureframe, deployed on AWS with Terraform, Docker, and GitHub CI/CD.",
    ],
    detailed: [
      "My main priorities are making planned software releases and deploying them to 20,000+ end users supporting NC HOMES/HEAR.",
      "I build and maintain full-stack features in Next.js, Python, and GraphQL for Everblue's rebate-administration platform. The platform has processed 626 redeemed reservations worth $5M+ in federal IRA (HOMES/HEAR) funds, and I do that work as part of a 3-engineer product team.",
      "I shipped automation initiatives end to end after pitching them to the CTO. One of those systems is a Python webhook service that ingests WooCommerce events and uses GPT/LLMs to auto-enroll students into the correct courses via Airtable.",
      "I ship code changes and peer reviews on production software, and I resolve production defects such as bad data, failed transactions, and workflow bugs by tracing root causes through worker logs and database state.",
      "I owned 50%+ of SOC 2 controls, drove evidence collection with the CTO and one engineer, and completed the audit for about $2K in external cost instead of a compliance consultant.",
      "I also built internal full-stack tools and automations, including web scrapers for Secureframe, and deployed them on AWS with Terraform, Docker, and GitHub CI/CD.",
    ],
    signals: ["$5M+ IRA funds", "Next.js + GraphQL", "SOC 2 controls", "AWS + Terraform"],
  },
  {
    id: "vector-labs",
    role: "Founder & Lead Automation Engineer",
    organization: "Vector Labs",
    period: "Mar 2025 – Present",
    location: "Charlotte, NC",
    summary:
      "Independent automation studio for operational workflows, internal systems, and AI-assisted tooling.",
    highlights: [
      "Founded Vector Labs to help businesses modernize operational workflows, internal systems, and AI-assisted automation.",
      "Architect and prototype automation pipelines, AI-integrated tooling, cloud-native infrastructure, and web applications, from backend and deployment through product iteration.",
    ],
    detailed: [
      "I founded Vector Labs to help businesses modernize operational workflows, internal systems, and AI-assisted automation. The studio is where I design and prototype that work, from the first backend through deployment and later product iteration.",
      "I architect and prototype automation pipelines, AI-integrated tooling, cloud-native infrastructure, and web applications.",
    ],
    signals: ["Automation pipelines", "AI tooling", "Cloud infrastructure", "Web applications"],
  },
  {
    id: "app-state",
    role: "Systems Engineer I",
    organization: "Appalachian State University",
    period: "Mar 2023 – May 2025",
    location: "Boone, NC",
    summary:
      "Automated and operated university-scale device management, software delivery, and internal reporting systems.",
    highlights: [
      "Developed PowerShell automations supporting SCCM and Azure AD across 8,000+ devices, reducing deployment time and configuration drift.",
      "Maintained 400+ software packages and automated system-usage reporting and monitoring pipelines within SCCM.",
      "Authored documentation and trained student developers on automation workflows using Agile practices.",
    ],
    detailed: [
      "I developed PowerShell automations supporting SCCM and Azure AD across 8,000+ devices, reducing deployment time and configuration drift.",
      "I maintained 400+ software packages and automated system-usage reporting and monitoring pipelines within SCCM.",
      "I authored documentation and trained student developers on automation workflows using Agile practices.",
    ],
    signals: ["8,000+ devices", "400+ packages", "PowerShell", "SCCM + Azure AD"],
  },
  {
    id: "hypermill",
    role: "Computer Science Intern",
    organization: "Hypermill.digital",
    period: "May 2022 – Aug 2022",
    location: "Cornelius, NC",
    summary:
      "Built a centralized product-data system for a Fortune 500 client and automated the workflows around it.",
    highlights: [
      "Built a centralized GraphCRM/Retool system managing 10,000+ product SKUs for a Fortune 500 client, structuring dynamic product data and automating workflows for marketing and support teams.",
    ],
    detailed: [
      "I built a centralized GraphCRM/Retool system managing 10,000+ product SKUs for a Fortune 500 client. The work meant structuring dynamic product data and automating workflows for marketing and support teams.",
    ],
    signals: ["10,000+ SKUs", "Retool", "GraphCRM", "Fortune 500 client"],
  },
];

export const projects: Project[] = [
  {
    slug: "vibecode-cli",
    name: "VibeCodeCLI",
    description:
      "A cross-language developer CLI assistant for execution, testing, and automation across 10+ programming languages.",
    detail:
      "Built dynamic token budgeting, runtime orchestration, and context-aware cost optimization into a Python-first development suite.",
    resumeStack: "Python",
    resumeLine:
      "CLI assistant for code execution and testing across 10+ languages; built dynamic token budgeting and cost-tracking using context modeling.",
    resumeDetail:
      "A cross-language developer CLI assistant for execution, testing, and automation across 10+ programming languages. Built dynamic token budgeting, runtime orchestration, and context-aware cost optimization into a Python-first development suite, with cost-tracking using context modeling.",
    technologies: ["Python", "LLM tooling", "Runtime orchestration", "Prompt engineering"],
    href: "https://github.com/jacksonalvarez/VibeCodeCLI",
    status: "evolving",
  },
  {
    slug: "runoff-lstm",
    name: "Runoff Forecasting with LSTM",
    description:
      "A machine-learning flood prediction system using recurrent neural networks and time-series forecasting.",
    detail:
      "Preprocessed environmental datasets and trained LSTM models to forecast runoff patterns and hydrological behavior.",
    resumeStack: "Python, TensorFlow",
    resumeLine:
      "Flood-prediction model; preprocessed time-series data and trained an LSTM to forecast runoff patterns.",
    resumeDetail:
      "A machine-learning flood prediction system using recurrent neural networks and time-series forecasting. Preprocessed environmental datasets and trained LSTM models to forecast runoff patterns and hydrological behavior.",
    technologies: ["Python", "TensorFlow", "LSTM", "Environmental data"],
    href: "https://github.com/jacksonalvarez/LSTM-Runoff-Forecasting",
    status: "research",
  },
  {
    slug: "y86-simulator",
    name: "y86-64 Simulator & Compiler",
    description:
      "A low-level simulator and compiler built to understand assembly and CPU architecture.",
    detail: "Implemented as coursework. Source is not public.",
    resumeLine:
      "Low-level simulator and compiler for assembly and CPU architecture. Coursework; source is not public.",
    resumeDetail:
      "A low-level simulator and compiler built to understand assembly and CPU architecture. Implemented as coursework. Source is not public.",
    technologies: ["C / C++", "Assembly", "Computer architecture"],
    status: "shipped",
  },
  {
    slug: "backrooms",
    name: "Backrooms",
    description:
      "A Unity WebGL horror exploration game: fluorescent halls, wrong geometry, no clear exit.",
    detail:
      "Shipped into Arcade Lab as a click-to-load cartridge so the homepage never pays the WebGL cost.",
    resumeStack: "Unity WebGL",
    resumeLine:
      "Horror exploration game shipped into Arcade Lab as a click-to-load cartridge, so the homepage never pays the WebGL cost.",
    resumeDetail:
      "A Unity WebGL horror exploration game: fluorescent halls, wrong geometry, no clear exit. Shipped into Arcade Lab as a click-to-load cartridge so the homepage never pays the WebGL cost.",
    technologies: ["Unity", "C#", "WebGL"],
    status: "shipped",
  },
  {
    slug: "the-lighthouse",
    name: "The Lighthouse",
    description:
      "A hobbyist Unity story game: a horror-movie parody inspired by The Lighthouse.",
    detail:
      "Earlier proof that I think in game runtimes, not just web canvases.",
    resumeLine:
      "A hobbyist Unity story game: a horror-movie parody inspired by The Lighthouse.",
    resumeDetail:
      "Earlier proof that I think in game runtimes, not just web canvases.",
    technologies: ["Unity", "C#", "Narrative systems"],
    status: "research",
  },
  {
    slug: "haskell-rasterizer",
    name: "2D Drawing Engine",
    description:
      "A functional graphics engine built in Haskell with custom rendering algorithms and recursive pattern generation.",
    detail:
      "An experiment in declarative graphics, tokenization, custom file types, and modular architecture.",
    resumeLine:
      "A functional graphics engine built in Haskell with custom rendering algorithms and recursive pattern generation.",
    resumeDetail:
      "An experiment in declarative graphics, tokenization, custom file types, and modular architecture.",
    technologies: ["Haskell", "Rasterization", "Tokenization", "Functional design"],
    href: "https://github.com/jacksonalvarez/Rasterization-Engine-in-Haskell",
    status: "shipped",
  },
  {
    slug: "portfolio",
    name: "This Portfolio",
    description:
      "A content-first engineering portfolio with a live GitHub signal and a Unity arcade slot for Backrooms.",
    detail:
      "Next.js renders the professional record; EmailJS handles contact without storage; Backrooms loads only after an explicit click.",
    resumeLine:
      "A content-first engineering portfolio with a live GitHub signal and a Unity arcade slot for Backrooms.",
    resumeDetail:
      "Next.js renders the professional record; EmailJS handles contact without storage; Backrooms loads only after an explicit click.",
    technologies: ["Next.js", "TypeScript", "Vercel", "Agentic workflows"],
    href: "https://github.com/jacksonalvarez/Web-Portfolio",
    status: "evolving",
  },
];

export const resumeExperience = experience.filter(
  (item) => item.id !== "vector-labs",
);

export const resumeProjects = projects.filter((project) =>
  ["vibecode-cli", "runoff-lstm"].includes(project.slug),
);

export const detailedResumeProjects = projects.filter((project) =>
  ["vibecode-cli", "runoff-lstm", "y86-simulator", "backrooms"].includes(
    project.slug,
  ),
);

export const resumeSkills = {
  languages: "Python, JavaScript/TypeScript, Java, C/C++/C#, SQL, Rust, PHP",
  frameworks:
    "Next.js, React, Node.js, GraphQL, AWS, Terraform, Docker, GitHub CI/CD, Flask, TensorFlow, OpenAI API",
  alsoUsed: "Haskell, MATLAB, Lua, R, PowerShell",
} as const;

export const capabilityGroups = [
  {
    id: "programming",
    label: "Programming",
    description: "Languages used across product, automation, systems, and research work.",
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "Java",
      "C / C++",
      "SQL",
      "Rust",
      "PHP",
      "Haskell",
      "MATLAB",
      "PowerShell",
      "Lua",
      "R",
    ],
  },
  {
    id: "platforms",
    label: "Platforms",
    description: "The delivery surface: web products, cloud infrastructure, and enterprise systems.",
    items: [
      "AWS",
      "Next.js",
      "React",
      "Node.js",
      "Azure AD",
      "GitHub",
      "SCCM",
      "Terraform",
      "TensorFlow",
      "Flask",
      "OpenAI APIs",
    ],
  },
  {
    id: "operating",
    label: "Operating modes",
    description: "The layers where I am most useful when the problem is ambiguous.",
    items: [
      "Systems architecture",
      "Automation strategy",
      "Cloud infrastructure",
      "Security operations",
      "Product engineering",
      "Technical leadership",
      "Compliance readiness",
      "Executive communication",
    ],
  },
] as const;

