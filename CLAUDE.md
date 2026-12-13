Build my personal portfolio website. I'm Yoshna Agarwal, a junior CS student at the University of Georgia (AI emphasis, General Business minor, GPA 3.89, graduating May 2027), targeting AI/ML engineer, MLOps and forward-deployed engineer roles.

## Git & GitHub (strict)
- I must be the ONLY contributor on GitHub. Never add Co-Authored-By, Claude-Session, or "Generated with Claude Code" lines to commits or PRs.
- Before any push, run git log and confirm no Claude trailers exist.
- Hooks in `.githooks/` enforce this (commit-msg blocks the lines; pre-push re-checks every outgoing commit). Activate them on a fresh clone with `git config core.hooksPath .githooks`. Never bypass them with `--no-verify`.

## Tech & hosting
- Plain HTML, CSS and vanilla JS (ES modules). No frameworks, no build step.
- Files: index.html, css/styles.css, js/data.js (ALL editable content), js/main.js (renders data.js), assets/, favicon.svg, README.md.
- Deploy on GitHub Pages (repo: <github-username>.github.io).

## Colors (CSS variables): "Midnight"
- --bg: #0D1624 (Midnight) for the page background
- --surface: #13203A (Night Navy) for cards and the nav
- --border: #24324A (Slate) for borders, dividers and tag backgrounds
- --text: #E9EEF5 (ice white) for headings and body
- --muted: #9AA8BD for secondary text
- --accent: #6EA8FF (Sky) for status dots, large headings, links and the primary button fill
- --accent-hover: #8FBBFF for the primary button hover
- --on-accent: #0D1624 for text on Sky fills (7.5:1)
- --accent-text: #6EA8FF for small links and labels (7.5:1 on --bg, 6.7:1 on --surface)
- Rules: no browns or warm accents. Never use Slate as text. Keep Sky to ~10% of the page so it stays an accent.

## Design
- Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (labels/tags). Self-hosted in assets/fonts/ (Latin subset, variable woff2) and preloaded with font-display: optional.
- 4px spacing scale, 1120px max width, 12px card radius, pill buttons/badges.
- Style references the user likes: jyotils-portfolio.vercel.app/engineering and ryanmajd.com (big friendly hero with framed photo, Skills section, big contact block). Take ideas, never copy.
- Hover effects only (150-200ms); respect prefers-reduced-motion. It shouldn't look like a template.

## Sections
1. Hero: "Hi, I'm Yoshna Agarwal" (name in Sky), "I build practical AI.", an intro with org names highlighted, "See my work" + "Resume" + "Contact" buttons, a status line, and the framed photo (assets/photo.webp, 4:5, metadata stripped).
2. Projects: simple stacked cards, one full-width card per project (title, status badge, ~2-line summary, tags). The user chose this twice. No cover graphics, grids, featured case study or "key decision" text: both richer versions were rejected as cramped/messy (Dec 2026). Status is "Shipped", "Built" or "In progress".
   - Change Guardian (Built, listed first): agentic AI system built with Mastercard engineers (capstone); simulated telemetry + code-change data to predict deployment risk, detect incidents and recommend rollbacks with human approval; LLM tools link metric anomalies to code changes and cite playbooks. Python, scikit-learn, LLM tool calling, Streamlit.
   - FinScope (Shipped): public tool-using AI agent for cited stock research briefings; fine-tuned DistilBERT 0.845 macro-F1, beat a general LLM baseline 0.839 vs 0.760, 4.8/5 faithfulness.
   - Moodify (Shipped): mood-to-playlist recommender over 81K Spotify tracks; sentence embeddings + cosine similarity, PostgreSQL.
   - Prompt-Injection Guard (In progress): detects and blocks prompt-injection attacks on financial chatbots.
   - Dropped (Dec 2026), don't add back: stress-notify, TripScout, AI Fraud & Anomaly Detector (not actively working on them).
3. Skills: three groups from the resume (Languages, AI / ML, Backend & tools).
4. Experience as a simple timeline (user's choice, Dec 2026): date on the left; role, org and a 1-2 sentence summary on the right; thin lines between rows; no tags, boxes or type labels; a role can have one 16:9 photo with a caption under its summary (Mastercard has assets/mastercard-team.webp) (source of truth: assets/resume.pdf): Mastercard FinTech capstone (Change Guardian, project lead, GRC), VIPR satellite research, Georgia Tech ML intern, Kappa Theta Pi VP of Internal Affairs (incl. self-hosted Mailcow on Proxmox), UGA Hacks sponsorship.
5. About: "Always sidequesting." I learn by building from scratch. Outside school: pickleball, travel, reading, friends. Add an education sidebar.
6. Contact: big "Get in touch"; two emails shown large with a Copy button each (Personal agarwalyoshna@gmail.com first, since the UGA address ends after graduation; School ya56890@uga.edu); then Email me (uses the first email) / GitHub / LinkedIn / Resume buttons.

## Quality bar
- Semantic HTML, a skip link, a visible focus ring, alt text, and 4.5:1+ contrast for body text.
- Lighthouse 95+ in every category; page under 300KB (not counting the resume).
- Sticky nav that highlights the current section; responsive at 720px and 600px.
- Meta description, Open Graph tags, and a "YA" favicon in Sky on Midnight.
- main is hidden (html.js-pending) until main.js renders data.js, with a 1.5s CSS fallback reveal. Keep this to hold CLS at 0.

## How to work
- Narrate what you're doing in short, plain sentences.
- Preview locally with `python3 -m http.server 8000` (ES modules don't load from file://).
