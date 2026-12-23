// =============================================================================
// All editable site content lives here.
// Edit text, add/remove items, or swap placeholders, then save and refresh.
// (Page <title>, meta description and Open Graph tags are in index.html <head>.)
// =============================================================================

// In `intro`, wrap a name in [square brackets] to highlight it.
export const hero = {
  name: "Yoshna Agarwal",
  tagline: "I build practical AI.",
  intro:
    "I'm a CS junior at [the University of Georgia] with a habit of taking on one more project. Right now that means leading a " +
    "[Mastercard] capstone team, satellite research with [VIPR], helping run [Kappa Theta Pi] and finding sponsors for [UGA Hacks].",
  status: "Open to AI/ML engineer, MLOps & forward-deployed roles · Graduating May 2027",
  // Photo: 4:5 portrait. Keep width/height in index.html in step if you change the ratio.
  photo: "assets/photo.webp",
  photoNote: "hi, that's me!", // handwritten note under the photo
  photoAlt: "Yoshna Agarwal smiling outdoors on campus, wearing a dark blazer",
};

// Projects: one full-width card each, shown in this order.
// status: "Shipped", "Built" or "In progress" (shipped/built get a solid dot, in progress a hollow one).
// Keep each summary to about two lines.
// repo / demo: optional URLs. Leave as "" to hide the link.
export const projects = [
  {
    title: "Change Guardian",
    status: "Built",
    summary:
      "Built with Mastercard engineers: an agentic AI system that predicts deployment risk, detects incidents and recommends rollbacks for human approval.",
    tags: ["Python", "scikit-learn", "LLM tool calling", "Streamlit"],
    repo: "",
    demo: "",
  },
  {
    title: "FinScope",
    status: "Shipped",
    summary:
      "A public AI agent that writes cited stock research briefings from live market data. Its fine-tuned sentiment model scores 0.839 macro-F1 vs 0.760 for a general LLM.",
    tags: ["Python", "DistilBERT", "Anthropic API", "Docker"],
    repo: "",
    demo: "",
  },
  {
    title: "Moodify",
    status: "Shipped",
    summary:
      "A music recommender over 81K Spotify tracks. Describe a mood in plain words and get a playlist, saved to PostgreSQL.",
    tags: ["scikit-learn", "Sentence-Transformers", "PostgreSQL", "Streamlit"],
    repo: "",
    demo: "",
  },
  {
    title: "Prompt-Injection Guard",
    status: "In progress",
    summary:
      "Detects and blocks prompt-injection attacks on financial chatbots before they reach the model.",
    tags: ["LLMs", "ML", "Security"],
    repo: "",
    demo: "",
  },
];

// Skills, grouped. Taken from the resume.
export const skills = [
  {
    group: "Languages",
    items: ["Python", "Java", "JavaScript", "C", "C++", "SQL", "HTML / CSS", "LaTeX"],
  },
  {
    group: "AI / ML",
    items: [
      "PyTorch",
      "scikit-learn",
      "pandas",
      "NumPy",
      "Hugging Face",
      "LLM agents",
      "Tool calling",
      "Fine-tuning",
      "Evaluation",
      "Embeddings",
    ],
  },
  {
    group: "Backend & tools",
    items: ["FastAPI", "REST APIs", "React", "Docker", "PostgreSQL", "Linux", "Git & GitHub", "Streamlit"],
  },
];

// Experience: a simple timeline, shown in this order. summary: one or two sentences.
// note (optional): a short handwritten aside under the summary.
// image (optional): a 16:9 photo shown under the summary, with imageAlt and an optional caption.
export const experience = [
  {
    date: "Aug 2026 – Present",
    role: "FinTech Consultant & Project Lead",
    org: "Mastercard × UGA FinTech Capstone",
    summary:
      "Built Change Guardian, an agentic AI system that predicts deployment risk, detects incidents and recommends rollbacks with human approval. Lead a 5-person team and own Governance, Risk & Compliance.",
    image: "assets/mastercard-team.webp",
    imageAlt:
      "Yoshna and her capstone team standing in front of a projected title slide that reads AI Implementation Market Analysis, UGA FinTech Capstone × Mastercard Business Operations, Fall 2026.",
    caption: "Presenting our AI Implementation Market Analysis to Mastercard Business Operations, Fall 2026",
  },
  {
    date: "Current",
    role: "Researcher, AI-Enabled Small Satellites",
    org: "VIPR · University of Georgia",
    summary:
      "Built a reproducible image-degradation pipeline to test how NeRF and Gaussian Splatting reconstructions hold up. Presented at the Georgia Space Grant Consortium.",
  },
  {
    date: "Aug 2023 – May 2024",
    role: "Machine Learning Intern",
    org: "Georgia Institute of Technology",
    summary:
      "Tested and debugged a physical robot platform in real time and optimized path-planning on a Jetson, improving resource use by 75%.",
  },
  {
    date: "Jan 2026 – Present",
    role: "VP of Internal Affairs",
    org: "Kappa Theta Pi Georgia",
    summary:
      "Oversee seven cabinet leads in a 100+ member chapter; launched an accountability system that raised committee productivity 80%. Building the chapter's self-hosted email.",
    note: "yes, our own mail server. on purpose.",
  },
  {
    date: "May 2026 – Present",
    role: "Organizer, Sponsorship Team",
    org: "UGA Hacks",
    summary: "Run sponsor outreach and pitch new partnership ideas to fund the hackathon.",
  },
];

export const about = {
  heading: "Always sidequesting.",
  // The drawn path under the heading. The drawing has room for exactly four stops;
  // the last one is shown as a hollow dot (what's next).
  path: [
    { title: "Robot path-planning", detail: "Georgia Tech" },
    { title: "Satellite imagery", detail: "VIPR at UGA" },
    { title: "LLM agents", detail: "Capstone with Mastercard" },
    { title: "What's next", detail: "Graduating May 2027" },
  ],
  paragraphs: [
    "I learn by building things from scratch. If I want to understand a tool, I make a small version of it, break it, and rebuild it until it makes sense.",
    "That habit has taken me from robot path-planning to satellite imagery to LLM agents. The thread is the same: get it working on real data, measure it honestly, then ship it.",
  ],
  // Small drawings under the text. icon: "pickleball", "travel", "reading" or "friends".
  offClockTitle: "off the clock",
  offClock: [
    { icon: "pickleball", label: "Pickleball" },
    { icon: "travel", label: "Traveling" },
    { icon: "reading", label: "Reading" },
    { icon: "friends", label: "Out with friends" },
  ],
};

export const education = {
  school: "University of Georgia",
  degree: "B.S. Computer Science",
  details: [
    { label: "Emphasis", value: "Artificial Intelligence" },
    { label: "Minor", value: "General Business" },
    { label: "Certificate", value: "Data Science & FinTech" },
    { label: "GPA", value: "3.89" },
    { label: "Honors", value: "Dean's List · Presidential Scholar" },
    { label: "Graduating", value: "May 2027" },
  ],
};

// Your resume lives at assets/resume.pdf.
export const contact = {
  heading: "Get in touch",
  blurb: "Hiring for AI/ML, MLOps or forward-deployed roles? I'd love to hear from you.",
  // The first email is used for the "Email me" button.
  emails: [
    { label: "Personal", address: "agarwalyoshna@gmail.com" },
    { label: "School", address: "ya56890@uga.edu" },
  ],
  github: "https://github.com/yoshnaagarwal23",
  linkedin: "https://www.linkedin.com/in/yoshna-agarwal",
  resume: "assets/resume.pdf",
};
