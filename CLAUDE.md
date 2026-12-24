Build my personal portfolio website. I'm Yoshna Agarwal, a junior CS student at the University of Georgia (AI emphasis, Business Administration minor, GPA 3.89, graduating May 2027), targeting AI/ML engineer, MLOps and forward-deployed engineer roles.

## Git & GitHub (strict)
- I must be the ONLY contributor on GitHub. Never add Co-Authored-By, Claude-Session, or "Generated with Claude Code" lines to commits or PRs.
- Before any push, run git log and confirm no Claude trailers exist.
- Hooks in `.githooks/` enforce this (commit-msg blocks the lines; pre-push re-checks every outgoing commit). Activate them on a fresh clone with `git config core.hooksPath .githooks`. Never bypass them with `--no-verify`.

## Tech & hosting
- Plain HTML, CSS and vanilla JS (ES modules). No frameworks, no build step.
- Files: index.html, css/styles.css, js/data.js (ALL editable content), js/main.js (renders data.js), js/about.js (About interactions), assets/, favicon.svg, README.md.
- Deploy on GitHub Pages (repo: <github-username>.github.io).

## Colors (CSS variables): "Charcoal & browns"
Chosen Dec 2026, replacing the navy "Midnight" palette. The user doesn't like a white look or an all-brown page: keep the background neutral and let the browns pop.
- --bg: #1D1D1E (Charcoal) for the page; --surface: #282829 for the nav and secondary buttons; --border: #3D3D3E for borders and dividers, never text
- --text: #EEECE9 for headings and body; --muted: #ADAAA6 for secondary text
- --accent / --accent-text: #D29A62 (Caramel) for the name, large headings, links, handwritten notes and the primary button; --accent-hover: #E0B07E; --on-accent: #1D1D1E
- The browns (settled Dec 2026: brighter chestnut/cognac felt too bold, and greyer muted versions were rejected as ugly): --espresso #472A1C, --chestnut #673B27, --cognac #84583D, --camel #C9A177, with --cream #FFF5EC text (dark text on camel). Used for project cards (one brown each), the photo frame, the sidequest path and the contact band. The pickleball is the one exception: optic yellow #D3E04A, because in brown it looks like a cookie.

## Design
- Fonts: Bricolage Grotesque (headings), Instrument Sans (body, labels, tags), Covered By Your Grace (short handwritten notes only, used sparingly). Self-hosted in assets/fonts/ (Latin subset, variable woff2) and preloaded with font-display: optional.
- 4px spacing scale, 1120px max width, 12px card radius, pill buttons/badges.
- Style references the user likes: jyotils-portfolio.vercel.app/engineering and ryanmajd.com (big friendly hero with framed photo, Skills section, big contact block). Take ideas, never copy.
- Motion only in response to the visitor: hovers at 150-200ms, plus the About ball (the user asked for interactive pieces, Dec 2026). Nothing moves on its own. Keep the copy plain and specific: the user finds jokey or cutesy lines cringy. Respect prefers-reduced-motion. It shouldn't look like a template or AI-generated: keep the personal touches (tilted photo, handwritten notes, playable sidequest path with pickleball, tilted stickers).

## Sections
1. Hero: "Hi, I'm Yoshna Agarwal" (name in Caramel), "I build practical AI.", an intro with org names highlighted, "See my work" + "Resume" + "Contact" buttons, a status line, and the framed photo (assets/photo.webp, 4:5, metadata stripped).
2. Projects: simple stacked cards, one full-width card per project (title, status badge, ~2-line summary, tags). The user chose this twice. No cover graphics, grids, featured case study or "key decision" text: both richer versions were rejected as cramped/messy (Dec 2026). Status is "Shipped", "Built" or "In progress". A card with a repo is clickable as a whole and opens GitHub (small arrow by the title, no separate "Code" link).
   - Change Guardian (Built, listed first): AI agent built for Mastercard Business Operations (capstone); groups related alerts into one incident, finds the likely cause and drafts a ticket for an engineer to approve. Python, PyTorch, FastAPI, scikit-learn, Streamlit. Repo: github.com/yoshnaagarwal23/change-guardian. Don't claim deployment-risk prediction, rollbacks or LLM tool calling until the repo has them (checked Dec 2026).
   - FinScope (Shipped): public tool-using AI agent for cited stock research briefings; fine-tuned DistilBERT 0.845 macro-F1, beat a general LLM baseline 0.839 vs 0.760, 4.8/5 faithfulness.
   - Moodify (Shipped): mood-to-playlist recommender over 81K Spotify tracks; sentence embeddings + cosine similarity, PostgreSQL.
   - Prompt-Injection Guard (In progress): detects and blocks prompt-injection attacks on financial chatbots.
   - Dropped (Dec 2026), don't add back: stress-notify, TripScout, AI Fraud & Anomaly Detector (not actively working on them).
3. Skills: three groups from the resume (Languages, AI / ML, Backend & tools). Skills the resume ties to specific work are clickable and show where they were used, with links; the rest are plain text. Never link a skill without evidence.
4. Experience as a simple timeline (user's choice, Dec 2026): date on the left; role, org and a 1-2 sentence summary on the right; thin lines between rows; no tags, boxes or type labels; a role can have one 3:2 photo with a caption under its summary (Mastercard has assets/mastercard-team.webp) (source of truth: assets/resume.pdf): Mastercard FinTech capstone (Change Guardian, project lead, GRC), VIPR satellite research, Georgia Tech ML intern, Kappa Theta Pi VP of Internal Affairs (incl. self-hosted Mailcow on Proxmox), UGA Hacks sponsorship.
5. About: "Always sidequesting." I learn by building from scratch. The pickleball drags along a looping path (stops are also buttons) and each stop shows a short story. Education facts and outside-school drawings (pickleball, travel, reading, friends) are a loose pile of tilted stickers that stay still (dragging them was dropped as pointless: interactions should tell the visitor something). The user found the earlier paragraphs + education sidebar too "blocky".
6. Contact: big "Get in touch"; two emails shown large with a Copy button each (Personal agarwalyoshna@gmail.com first, since the UGA address ends after graduation; School ya56890@uga.edu); then Email me (uses the first email) / GitHub / LinkedIn / Resume buttons.

## Quality bar
- Semantic HTML, a skip link, a visible focus ring, alt text, and 4.5:1+ contrast for body text.
- Lighthouse 95+ in every category; page under 300KB (not counting the resume).
- Sticky nav that highlights the current section; responsive at 720px and 600px.
- Meta description, Open Graph tags, and a "YA" favicon in Caramel on Charcoal.
- main is hidden (html.js-pending) until main.js renders data.js, with a 1.5s CSS fallback reveal. Keep this to hold CLS at 0.

## How to work
- Narrate what you're doing in short, plain sentences.
- Preview locally with `python3 -m http.server 8000` (ES modules don't load from file://).
