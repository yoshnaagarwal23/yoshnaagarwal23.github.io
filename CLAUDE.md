Build my personal portfolio website. I'm Yoshna Agarwal, a junior CS student at the University of Georgia (AI emphasis, General Business minor, GPA 3.90, graduating May 2027), targeting AI/ML engineer, MLOps and forward-deployed engineer roles.

## Git & GitHub (strict)
- I must be the ONLY contributor on GitHub. Never add Co-Authored-By, Claude-Session, or "Generated with Claude Code" lines to commits or PRs.
- Before any push, run git log and confirm no Claude trailers exist.
- Hooks in `.githooks/` enforce this (commit-msg blocks the lines; pre-push re-checks every outgoing commit). Activate them on a fresh clone with `git config core.hooksPath .githooks`. Never bypass them with `--no-verify`.

## Tech & hosting
- Plain HTML, CSS and vanilla JS (ES modules). No frameworks, no build step.
- Files: index.html, css/styles.css, js/data.js (ALL editable content), js/main.js (renders data.js), assets/, favicon.svg, README.md.
- Deploy on GitHub Pages (repo: <github-username>.github.io).

## Colors (CSS variables)
- --bg: #1B1D36 (Dark Knight) for the page background
- --surface: #1B365D (Deep Navy) for cards and the nav
- --border: #47565A (Asagi Koi) for borders, dividers and tag backgrounds
- --text: #F2EDE6 (cream) for headings and body
- --muted: #A9B1C2 for secondary text
- --accent: #A8714E (Drum Solo) for status dots, large headings and hover borders
- --accent-strong: #89532F (Deep Teak) as the primary button fill with cream text
- --accent-text: #C98E66 for small links and labels
- Rules: never use Deep Teak or Asagi Koi as text on the dark background. Keep the browns to ~10% of the page.
- --accent-text is only 4.4:1 on --surface, so use it on --bg only; text on cards stays cream or muted.

## Design
- Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (labels/tags). Self-hosted in assets/fonts/ (Latin subset, variable woff2) and preloaded with font-display: optional.
- 4px spacing scale, 880px max width, 12px card radius, pill buttons/badges.
- Hover effects only (150-200ms); respect prefers-reduced-motion. It shouldn't look like a template.

## Sections
1. Hero: name, "I build practical AI.", a 1-2 sentence intro, and "See my work" + "Contact" buttons.
2. Projects (cards with title, 2-line summary, tags, status badge). ALL are "In progress":
   - stress-notify: wearable stress estimation (WESAD) + a contextual bandit that decides whether to deliver, delay or batch notifications. PyTorch, XGBoost, FastAPI, Docker.
   - TripScout: travel decision engine; real data + deterministic scoring, with an LLM that only parses preferences and explains results. Python, FastAPI, Gemini, multi-agent, AWS.
   - AI Fraud & Anomaly Detector: real-time fraud detection on Kaggle credit card data, Isolation Forest vs XGBoost, live dashboard. XGBoost, SMOTE, FastAPI, React.
   - Prompt-Injection Guard: detects and blocks prompt-injection attacks on financial chatbots. LLMs, ML, security.
3. Experience:
   - Project Lead, FinTech Capstone with Mastercard (Fall 2026): leading a 5-person market analysis of AI in financial-services operations; I own Governance, Risk & Compliance.
   - VP of Internal Affairs, Kappa Theta Pi Georgia (UGA's first co-ed tech fraternity): board operations, cabinet accountability, conflict resolution; building the chapter's self-hosted email (Mailcow on Proxmox).
4. About: "Always sidequesting." I learn by building from scratch. Outside school: pickleball, travel, reading, friends. Add an education sidebar.
5. Contact: email, LinkedIn, GitHub, resume PDF (placeholders I can swap).

## Quality bar
- Semantic HTML, a skip link, a visible focus ring, alt text, and 4.5:1+ contrast for body text.
- Lighthouse 95+ in every category; page under 300KB (not counting the resume).
- Sticky nav that highlights the current section; responsive at 720px and 600px.
- Meta description, Open Graph tags, and a "YA" favicon in Drum Solo on Dark Knight.
- main is hidden (html.js-pending) until main.js renders data.js, with a 1.5s CSS fallback reveal. Keep this to hold CLS at 0.

## How to work
- Narrate what you're doing in short, plain sentences.
- Preview locally with `python3 -m http.server 8000` (ES modules don't load from file://).
