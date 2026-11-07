// =============================================================================
// All editable site content lives here.
// Edit text, add/remove projects, or swap placeholders, then save and refresh.
// (Page <title>, meta description and Open Graph tags are in index.html <head>.)
// =============================================================================

export const hero = {
  name: "Yoshna Agarwal",
  eyebrow: "AI/ML engineering · MLOps · Forward-deployed",
  tagline: "I build practical AI.",
  intro:
    "I'm a CS junior at the University of Georgia with an AI emphasis. " +
    "I take models past the notebook: real data, clear decisions and services that actually ship.",
};

// status: keep "In progress" until a project is done.
// repo / demo: optional URLs. Leave as "" to hide the link.
export const projects = [
  {
    title: "stress-notify",
    summary:
      "Estimates stress from wearable data (WESAD), then uses a contextual bandit to decide whether to deliver, delay or batch each notification.",
    tags: ["PyTorch", "XGBoost", "FastAPI", "Docker"],
    status: "In progress",
    repo: "",
    demo: "",
  },
  {
    title: "TripScout",
    summary:
      "A travel decision engine built on real data and deterministic scoring. The LLM only parses preferences and explains the results.",
    tags: ["Python", "FastAPI", "Gemini", "Multi-agent", "AWS"],
    status: "In progress",
    repo: "",
    demo: "",
  },
  {
    title: "AI Fraud & Anomaly Detector",
    summary:
      "Real-time fraud detection on Kaggle credit card data, comparing Isolation Forest with XGBoost, plus a live dashboard.",
    tags: ["XGBoost", "SMOTE", "FastAPI", "React"],
    status: "In progress",
    repo: "",
    demo: "",
  },
  {
    title: "Prompt-Injection Guard",
    summary:
      "Detects and blocks prompt-injection attacks on financial chatbots before they reach the model.",
    tags: ["LLMs", "ML", "Security"],
    status: "In progress",
    repo: "",
    demo: "",
  },
];

export const experience = [
  {
    role: "Project Lead",
    org: "FinTech Capstone with Mastercard",
    date: "Fall 2026",
    points: [
      "Leading a 5-person market analysis of AI in financial-services operations.",
      "Own the Governance, Risk & Compliance workstream.",
    ],
  },
  {
    role: "VP of Internal Affairs",
    org: "Kappa Theta Pi Georgia",
    note: "UGA's first co-ed tech fraternity",
    date: "Current",
    points: [
      "Run board operations, cabinet accountability and conflict resolution.",
      "Building the chapter's self-hosted email server (Mailcow on Proxmox).",
    ],
  },
];

export const about = {
  heading: "Always sidequesting.",
  paragraphs: [
    "I learn by building things from scratch. If I want to understand a tool, I make a small version of it, break it, and rebuild it until it makes sense.",
    "Outside of school you'll find me playing pickleball, traveling, reading or out with friends.",
  ],
};

export const education = {
  school: "University of Georgia",
  degree: "Computer Science",
  details: [
    { label: "Emphasis", value: "Artificial Intelligence" },
    { label: "Minor", value: "General Business" },
    { label: "GPA", value: "3.90" },
    { label: "Graduating", value: "May 2027" },
  ],
};

// Swap the placeholders below for your real details.
// Put your resume at assets/resume.pdf (or change the path).
export const contact = {
  blurb:
    "Hiring for AI/ML, MLOps or forward-deployed roles? I'd love to hear from you.",
  links: [
    { label: "Email", value: "your.name@example.com", href: "mailto:your.name@example.com" },
    { label: "LinkedIn", value: "linkedin.com/in/your-handle", href: "https://www.linkedin.com/in/your-handle" },
    { label: "GitHub", value: "github.com/your-username", href: "https://github.com/your-username" },
    { label: "Resume", value: "Download PDF", href: "assets/resume.pdf" },
  ],
};
