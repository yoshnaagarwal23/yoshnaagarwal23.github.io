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
    "I'm a CS junior at [the University of Georgia] focused on AI. Right now I'm leading a " +
    "[Mastercard] capstone team, doing satellite research with [VIPR], helping run [Kappa Theta Pi] and finding sponsors for [UGA Hacks].",
  status: "Open to AI/ML engineer, MLOps & forward-deployed roles · Graduating May 2027",
  // Photo: 4:5 portrait. Keep width/height in index.html in step if you change the ratio.
  photo: "assets/photo.webp",
  photoAlt: "Yoshna Agarwal smiling outdoors on campus, wearing a dark blazer",
};

// Projects: one full-width card each, shown in this order.
// status: "Shipped", "Built" or "In progress" (shipped/built get a solid dot, in progress a hollow one).
// Keep each summary to about two lines.
// repo: optional URL. Makes the whole card open it. demo: optional URL, shown as a "Live demo" link.
// Leave either as "" for none.
export const projects = [
  {
    title: "Change Guardian",
    status: "Built",
    summary:
      "Built for Mastercard Business Operations: an AI agent that groups related alerts into one incident, finds the likely cause and drafts a ticket for an engineer to approve.",
    tags: ["Python", "PyTorch", "FastAPI", "scikit-learn", "Streamlit"],
    repo: "https://github.com/yoshnaagarwal23/change-guardian",
    demo: "",
  },
  {
    title: "FinScope",
    status: "Shipped",
    summary:
      "A public AI agent that writes cited stock research briefings from live market data. Its fine-tuned sentiment model scores 0.839 macro-F1 vs 0.760 for a general LLM.",
    tags: ["Python", "DistilBERT", "Anthropic API", "Docker"],
    repo: "https://github.com/yoshnaagarwal23/finscope",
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
// A plain string is just listed. An object is clickable and shows where it was used:
//   used: project titles, or an experience entry's `short` name
//   how (optional): one plain sentence
// Only add `used` where the resume or a project really shows it.
export const skills = [
  {
    group: "Languages",
    items: [
      { name: "Python", used: ["Change Guardian", "FinScope", "Moodify", "VIPR", "Georgia Tech"] },
      "Java",
      "JavaScript",
      "C",
      "C++",
      "SQL",
      "HTML / CSS",
      "LaTeX",
    ],
  },
  {
    group: "AI / ML",
    items: [
      { name: "PyTorch", used: ["Change Guardian", "FinScope"], how: "Change Guardian uses it to fine-tune a small local language model. FinScope runs its sentiment model on it." },
      { name: "scikit-learn", used: ["Change Guardian", "Moodify"] },
      { name: "pandas", used: ["Moodify"] },
      { name: "NumPy", used: ["VIPR"], how: "Part of the pipeline that simulates blur, sensor noise and lighting changes in drone images." },
      { name: "Hugging Face", used: ["FinScope"] },
      { name: "LLM agents", used: ["Change Guardian", "FinScope"], how: "One triages incidents for an engineer to approve, the other writes cited stock research briefings." },
      { name: "Tool calling", used: ["FinScope"], how: "The agent calls tools to fetch live stock data and recent news before it writes." },
      { name: "Fine-tuning", used: ["FinScope"], how: "Fine-tuned DistilBERT for financial sentiment, reaching 0.845 macro-F1." },
      { name: "Evaluation", used: ["FinScope"], how: "Built an evaluation harness with guardrail checks and an LLM judge. It caught a real output bug." },
      { name: "Embeddings", used: ["Moodify"], how: "Sentence embeddings match a typed mood to songs." },
    ],
  },
  {
    group: "Backend & tools",
    items: [
      { name: "FastAPI", used: ["Change Guardian"], how: "Serves incident triage, engineer decisions and the audit log." },
      "REST APIs",
      "React",
      { name: "Docker", used: ["FinScope"] },
      { name: "PostgreSQL", used: ["Moodify"], how: "Stores each saved playlist." },
      "Linux",
      "Git & GitHub",
      { name: "Streamlit", used: ["Change Guardian", "FinScope", "Moodify"] },
    ],
  },
];

// Experience: a simple timeline, shown in this order. summary: one or two sentences.
// short (optional): the name skills use to link here.
// note (optional): a short handwritten aside under the summary.
// image (optional): a 3:2 photo shown under the summary, with imageAlt and an optional caption.
export const experience = [
  {
    date: "Aug 2026 – Present",
    role: "FinTech Consultant & Project Lead",
    org: "Mastercard × UGA FinTech Capstone",
    summary:
      "Built Change Guardian, an AI agent that groups related alerts into one incident, finds the likely cause and drafts a ticket for an engineer to approve. Lead a 5-person team and own Governance, Risk & Compliance.",
    image: "assets/mastercard-team.webp",
    imageAlt:
      "Yoshna and her capstone team standing in front of a projected title slide that reads AI Implementation Market Analysis, UGA FinTech Capstone × Mastercard Business Operations, Fall 2026.",
    caption: "Presenting our AI Implementation Market Analysis to Mastercard Business Operations, Fall 2026",
  },
  {
    date: "Current",
    role: "Researcher, AI-Enabled Small Satellites",
    org: "VIPR · University of Georgia",
    short: "VIPR",
    summary:
      "Built a reproducible image-degradation pipeline to test how NeRF and Gaussian Splatting reconstructions hold up. Presented at the Georgia Space Grant Consortium.",
  },
  {
    date: "Aug 2023 – May 2024",
    role: "Machine Learning Intern",
    org: "Georgia Institute of Technology",
    short: "Georgia Tech",
    summary:
      "Tested and debugged a physical robot platform in real time and optimized path-planning on a Jetson, improving resource use by 75%.",
  },
  {
    date: "Jan 2026 – Present",
    role: "VP of Internal Affairs",
    org: "Kappa Theta Pi Georgia",
    summary:
      "Oversee seven cabinet leads in a 100+ member chapter; launched an accountability system that raised committee productivity 80%. Building the chapter's self-hosted email.",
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
  lead: "I learn by building things from scratch. If I want to understand a tool, I make a small version of it, break it, and rebuild it until it makes sense.",
  // The playable path: drag the pickleball or pick a stop to read its story.
  // The drawing has room for exactly four stops; the last one is "what's next".
  // link (optional): { label, href } shown under the story.
  pathHint: "drag the ball",
  path: [
    {
      title: "Robot path-planning",
      detail: "Georgia Tech",
      story: "I tested and debugged a physical robot and optimized its path-planning on a Jetson, improving resource use by 75%.",
    },
    {
      title: "Satellite imagery",
      detail: "VIPR at UGA",
      story: "I built a pipeline that degrades images step by step, to test how well NeRF and Gaussian Splatting reconstructions hold up.",
    },
    {
      title: "LLM agents",
      detail: "Capstone with Mastercard",
      story: "I lead the team behind Change Guardian, which turns a flood of alerts into one incident and drafts the ticket for an engineer to approve.",
    },
    {
      title: "What's next",
      detail: "Graduating May 2027",
      story: "I'm looking for AI/ML engineer, MLOps and forward-deployed roles.",
      link: { label: "Get in touch", href: "#contact" },
    },
  ],
  // The sticker pile: these drawings are mixed in with the education facts below.
  // icon: "pickleball", "travel", "reading" or "friends".
  offClock: [
    { icon: "pickleball", label: "Pickleball" },
    { icon: "travel", label: "Traveling" },
    { icon: "reading", label: "Reading" },
    { icon: "friends", label: "Out with friends" },
  ],
};

// Shown as stickers in About. Use " · " in a value to split it into two stickers.
export const education = {
  school: "University of Georgia",
  degree: "B.S. Computer Science",
  details: [
    { label: "Emphasis", value: "Artificial Intelligence" },
    { label: "Minor", value: "Business Administration" },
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
