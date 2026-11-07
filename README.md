# yoshna-portfolio

Personal portfolio for Yoshna Agarwal. Plain HTML, CSS and vanilla JS (ES modules). No framework, no build step.

## Files

| Path | What it is |
|---|---|
| `index.html` | Page structure, `<title>`, meta description, Open Graph tags |
| `css/styles.css` | All styles. Color, type and spacing tokens are at the top in `:root` |
| `js/data.js` | **All editable content**: hero, projects, experience, about, education, contact |
| `js/main.js` | Renders `data.js` into the page and highlights the current nav link |
| `assets/` | Put `resume.pdf` here (and an optional `og-image.png`, 1200×630) |
| `assets/fonts/` | Self-hosted Space Grotesk, Inter, JetBrains Mono (Latin, variable woff2) |
| `favicon.svg` | "YA" favicon |

## Updating content

Open `js/data.js` and edit the text. For example, to add a project, copy one object in the `projects` array and change its fields. A `repo` or `demo` URL shows a link on the card; leave it as `""` to hide it.

Placeholders to swap before going live:

- `js/data.js` → `contact.links`: email, LinkedIn, GitHub
- `assets/resume.pdf`: add your resume with this exact filename
- `index.html` → `og:url`: your real GitHub Pages URL

## Previewing locally

ES modules don't load from `file://`, so run a tiny local server from this folder:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Color rules

- `--accent-strong` (Deep Teak) and `--border` (Asagi Koi) are never used as text on the dark background.
- `--accent-text` (#C98E66) is used only on `--bg`. On `--surface` cards it drops to about 4.4:1, so card text stays cream or muted.
- Keep the browns to about 10% of the page.

## Git hooks

`.githooks/` blocks any commit or push that credits anyone but me (Co-Authored-By, Claude-Session, "Generated with Claude Code", or a Claude/Anthropic author). They're already enabled here. On a fresh clone, run:

```sh
git config core.hooksPath .githooks
```
