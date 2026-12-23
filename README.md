# yoshna-portfolio

Personal portfolio for Yoshna Agarwal. Plain HTML, CSS and vanilla JS (ES modules). No framework, no build step.

## Files

| Path | What it is |
|---|---|
| `index.html` | Page structure, `<title>`, meta description, Open Graph tags |
| `css/styles.css` | All styles. Color, type and spacing tokens are at the top in `:root` |
| `js/data.js` | **All editable content**: hero (incl. photo path), projects, skills, experience, about, education, contact |
| `js/main.js` | Renders `data.js` into the page and highlights the current nav link |
| `assets/` | `photo.webp` (hero photo, 480×600), `resume.pdf`, and an optional `og-image.png` (1200×630) |
| `assets/fonts/` | Self-hosted Space Grotesk, Inter, JetBrains Mono (Latin, variable woff2) |
| `favicon.svg` | "YA" favicon |

## Updating content

Open `js/data.js` and edit the text.

- **Projects:** copy one object in the `projects` array and change its fields. Each shows as a full-width card in list order. `status` is `"Shipped"` or `"In progress"` (the badge style follows it). A `repo` or `demo` URL shows a link; leave it as `""` to hide it.
- **Experience photo:** any role can have `image` (16:9, 960×540 WebP is plenty), `imageAlt` and `caption`.
- **Hero intro:** wrap a name in `[square brackets]` to highlight it in white.
- **Sidequest path:** edit the four stops in `about.path`. The last one is drawn as "what's next".
- **Photo:** replace `assets/photo.webp` with a 4:5 portrait (800×1000 stays sharp on high-density screens). If you rename it, update `hero.photo` in `data.js` and the preload link in `index.html`.
- **Resume:** replace `assets/resume.pdf`, keeping that exact filename.

Before going live:

- `js/data.js`: add `repo` / `demo` links for projects that have them

## Previewing locally

ES modules don't load from `file://`, so run a tiny local server from this folder:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Color rules ("Midnight")

- `--bg` #0D1624, `--surface` #13203A, `--border` #24324A, `--text` #E9EEF5, `--muted` #9AA8BD, `--accent` #6EA8FF.
- Sky (`--accent`) passes contrast on both the page and cards (7.5:1 and 6.7:1), so it can be used for small links and labels anywhere. Text on a Sky fill uses `--on-accent`.
- `--border` (Slate) is never used as text.
- No browns or warm accents. Keep Sky to about 10% of the page so it stays an accent.

## Git hooks

`.githooks/` blocks any commit or push that credits anyone but me (Co-Authored-By, Claude-Session, "Generated with Claude Code", or a Claude/Anthropic author). They're already enabled here. On a fresh clone, run:

```sh
git config core.hooksPath .githooks
```
