# yoshna-portfolio

Personal portfolio for Yoshna Agarwal. Plain HTML, CSS and vanilla JS (ES modules). No framework, no build step.

## Files

| Path | What it is |
|---|---|
| `index.html` | Page structure, `<title>`, meta description, Open Graph tags |
| `css/styles.css` | All styles. Color, type and spacing tokens are at the top in `:root` |
| `js/data.js` | **All editable content**: hero (incl. photo path), projects, skills, experience, about, education, contact |
| `js/main.js` | Renders `data.js` into the page and highlights the current nav link |
| `js/about.js` | The draggable ball in About |
| `assets/` | `photo.webp` (hero photo, 480×600), `resume.pdf`, and an optional `og-image.png` (1200×630) |
| `assets/fonts/` | Self-hosted Bricolage Grotesque, Instrument Sans, Covered By Your Grace (Latin, woff2) |
| `favicon.svg` | "YA" favicon |

## Updating content

Open `js/data.js` and edit the text.

- **Projects:** copy one object in the `projects` array and change its fields. Each shows as a full-width card in list order. `status` is `"Shipped"` or `"In progress"` (the badge style follows it). A `repo` URL makes the whole card open it; a `demo` URL shows a "Live demo" link. Leave either as `""` for none.
- **Experience photo:** any role can have `image` (3:2, 1120×747 WebP is ideal), `imageAlt` and `caption`.
- **Hero intro:** wrap a name in `[square brackets]` to highlight it.
- **Handwritten notes:** an optional `note` on any experience role. Keep them short, plain and few.
- **Skills:** a plain string is just listed. `{ name, used, how }` makes it clickable; `used` takes project titles or an experience role's `short` name. Only link work that really used it.
- **Stickers:** `education` facts plus `about.offClock` drawings. Icons: `pickleball`, `travel`, `reading`, `friends`.
- **Sidequest path:** edit the four stops and their stories in `about.path`. It needs exactly four.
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

## Color rules ("Charcoal & browns")

- The background stays neutral: `--bg` #1D1D1E, `--surface` #282829, `--border` #3D3D3E, `--text` #EEECE9, `--muted` #ADAAA6.
- `--accent` (Caramel #D29A62) is for the name, large headings, links, handwritten notes and the main button. Text on it uses `--on-accent`.
- The browns (`--espresso`, `--chestnut`, `--cognac`, `--camel`) fill the project cards, photo frame, sidequest path and contact band. Cards take them in order and repeat after four.

## Git hooks

`.githooks/` blocks any commit or push that credits anyone but me (Co-Authored-By, Claude-Session, "Generated with Claude Code", or a Claude/Anthropic author). They're already enabled here. On a fresh clone, run:

```sh
git config core.hooksPath .githooks
```
