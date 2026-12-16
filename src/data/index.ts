export const site = new URL(
  process.env.SITE_URL || "https://evajahan212.github.io",
);
export const profile = {
  name: "Eva Jahan",
  email: "evajahan36212@gmail.com",
  location: "Dhaka, Bangladesh",
  languages: "Bangla, English",
  github: "https://github.com/evaJahan212",
  linkedin: "https://linkedin.com/in/evajahan212/",
  role: "Computer Science & Engineering student",
  status: "Open to internships",
  intro:
    "I’m looking for an internship in software quality assurance or site reliability engineering.",
  about:
    "I study computer science and engineering at AIUB in Dhaka. On EyeGuard AI, my work focused on planning how to test a screening and referral system. In a different project, a teammate and I compared ways of identifying authors from text.",
  interests: [
    [
      "Software quality assurance",
      "How can a test plan cover the decisions people make at each step of a workflow?",
    ],
    [
      "Site reliability engineering",
      "How can a team spot a failing service early and restore it safely?",
    ],
    ["Applied AI", "When is a simpler model enough for a language task?"],
  ],
};
export const highlights = [
  ["3.91", "CGPA / 4.00"],
  ["03", "Dean’s Awards"],
  ["2027", "Expected graduation"],
];
export const filters = [
  "All",
  "Software Quality",
  "AI/NLP",
  "Web",
  "Desktop",
] as const;
export type Project = {
  slug: string;
  title: string;
  category: Exclude<(typeof filters)[number], "All">;
  summary: string;
  tools: string;
  repo?: string;
  preview?: [string, string, string];
  details: [string, string][];
};
export const projects: Project[] = [
  {
    slug: "eyeguard-ai",
    preview: [
      "eye",
      "Test plan · Title page excerpt",
      "Title of the EyeGuard AI software test plan, version 1.0",
    ],
    title: "EyeGuard AI",
    category: "Software Quality",
    summary:
      "I prepared the SQAT-C01 software test plan for an AI-assisted diabetic retinopathy screening and referral platform.",
    tools: "Software test planning · Technical documentation",
    repo: "eyeguard-ai-dr-screening-platform",
    details: [
      [
        "Screening and referral",
        "The platform connects two tasks. The first is screening for signs of diabetic retinopathy. The second is referring patients for follow-up.",
      ],
      [
        "My contribution",
        "My deliverable was SQAT-C01. It documents a plan for testing the software. Test execution results and clinical performance figures are outside the scope of this case study.",
      ],
    ],
  },
  {
    slug: "authorship-attribution",
    preview: [
      "nlp",
      "Saved notebook output",
      "Confusion matrix for logistic regression using TF-IDF, with predicted and true author labels",
    ],
    title: "Authorship Attribution",
    category: "AI/NLP",
    summary:
      "In a team of two, I compared approaches to identifying the author of a text, from linear classifiers to fine-tuned language models.",
    tools: "Python · scikit-learn · NLTK · PyTorch · Hugging Face",
    repo: "NLP_Authorship_Identification",
    details: [
      [
        "Classical models",
        "We compared Naive Bayes, Logistic Regression and Linear SVM on the authorship task.",
      ],
      [
        "Language models",
        "We also fine-tuned BERT and RoBERTa to classify text by author.",
      ],
      [
        "Combining predictions",
        "The comparison included a stacked ensemble, an approach that uses predictions from multiple models as inputs to another classifier.",
      ],
    ],
  },
  {
    slug: "job-portal",
    preview: [
      "job",
      "Web app · Sign in",
      "Job Portal sign-in form for four account roles",
    ],
    title: "Job Portal",
    category: "Web",
    summary:
      "A recruitment portal connecting job seekers, recruiters, employers and administrators.",
    tools: "PHP · MVC · JavaScript · AJAX · SQL",
    repo: "webtech_project",
    details: [
      [
        "Recruitment",
        "Jobs and applications form the core workflow. Messaging and alerts support communication as applications move through the portal.",
      ],
      [
        "Administration",
        "The portal also supports complaints and analytics across a system with four account roles.",
      ],
      [
        "Architecture",
        "The PHP application uses the model–view–controller pattern, with JavaScript and AJAX for browser interactions and SQL for data access.",
      ],
    ],
  },
  {
    slug: "travelmatrix",
    preview: [
      "travel",
      "Desktop app · Sign in",
      "TravelMatrix login window with travel illustration",
    ],
    title: "TravelMatrix",
    category: "Desktop",
    summary:
      "A Java Swing desktop application for managing travel packages and user accounts, built by a team of two.",
    tools: "Java · Swing · File-based storage",
    repo: "TravelMatrix",
    details: [
      [
        "Access",
        "Our application includes authentication and separate dashboards for administrators and users.",
      ],
      [
        "Managing records",
        "The app supports creating, reading, updating and deleting both travel packages and user records. It stores the data in files.",
      ],
    ],
  },
  {
    slug: "pashe-thakbo",
    title: "Pashe Thakbo",
    category: "Web",
    repo: "Pashe_Thakbo",
    tools: "Next.js · TypeScript · Bangla interface",
    preview: [
      "pashe",
      "Web app · Home",
      "Bangla support homepage with routes to evidence, reporting and support resources",
    ],
    summary:
      "I was the Gender & Survivor-Safety Lead on a five-person team building a Bangla-first support companion for survivors of technology-facilitated gender-based violence.",
    details: [
      [
        "Finding support",
        "The site guides people to resources for preserving evidence, requesting content removal and finding legal and emotional support.",
      ],
      [
        "Team role",
        "My focus during the AiDEA Hackathon was gender and survivor safety.",
      ],
    ],
  },
  {
    slug: "meghbhed",
    title: "MeghBhed",
    category: "Web",
    repo: "MeghBhed",
    tools: "NISAR · L-band radar · Vue · MapLibre",
    preview: [
      "megh",
      "Web app · Overview",
      "MeghBhed overview and map showing provisional flood results",
    ],
    summary:
      "I collected and validated data for a six-person team exploring how radar can reveal flooding beneath tree cover.",
    details: [
      [
        "The question",
        "Can NASA–ISRO NISAR L-band radar help identify flooding in villages under tree cover where C-band maps can miss it?",
      ],
      [
        "Map and data",
        "The web interface presents a flood map and figures by upazila. The team labels these results as provisional.",
      ],
    ],
  },
  {
    slug: "planpro",
    title: "PlanPro",
    category: "Desktop",
    summary:
      "A desktop event management application built in a team of two using C# and the .NET Framework.",
    tools: "C# · .NET Framework · Siticone UI · SQL Server",
    details: [
      [
        "Desktop interface",
        "We used Siticone UI for the event management interface in our C# application.",
      ],
      [
        "Data storage",
        "PlanPro uses SQL Server to store data for the desktop application.",
      ],
    ],
  },
];
export const skills = [
  ["Programming", "Java, C#, Python, PHP, JavaScript"],
  ["Frameworks & databases", "Django, .NET Framework, Java Swing, SQL Server"],
  ["AI & language", "NLP, CVPR, scikit-learn, NLTK, PyTorch, Hugging Face"],
  [
    "Quality & design",
    "Software test planning, technical documentation, OOP, CRUD design",
  ],
  ["Tools", "Git, GitHub, Microsoft Office"],
];
export type Entry = [string, string, string];
export const journey: Record<string, Entry[]> = {
  Education: [
    ["2027", "B.Sc. in CSE · AIUB", "CGPA 3.91/4.00 · Expected April/May 2027"],
    ["2021", "HSC · Udayan Uchcha Madhyamik Bidyalaya", "GPA 5.00"],
    ["2018", "SSC · Chinair Anjuman Ara High School", "GPA 5.00"],
  ],
  Leadership: [
    [
      "2025",
      "BASIS Students’ Forum",
      "Executive Assistant · Officer AIUB Chapter",
    ],
    ["AIUB", "AIUB Computer Club", "General Member and Public Relations"],
    ["2024", "ICCA 2024", "Volunteer"],
  ],
  Development: [
    ["Jun 2026", "AI-Powered Communication", "Grameenphone Academy"],
    ["Dec 2024", "Django", "ICT Division EDGE"],
    ["Jun 2024", "Career Pathways for Software Engineers", "Workshop"],
    ["Jun 2024", "Research Paper Writing", "Workshop"],
    ["Nov 2023", "After Effects Video Editing", "Workshop"],
  ],
  Achievements: [
    [
      "2026",
      "NASA Space Apps Challenge",
      "1st Runner-Up · Galactic Problem Solver Certificate · Team MeghBhed · Data Collection and Validation",
    ],
    ["2025–26", "Dean’s Award", "Fall 2025–26"],
    ["2024–25", "Dean’s Award", "Spring 2024–25"],
    ["2024–25", "Dean’s Award", "Fall 2024–25"],
  ],
};
