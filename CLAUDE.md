# CLAUDE.md

Interactive math visualizations, published with GitHub Pages (Jekyll) at
https://panreta.github.io/LLM-Structure/. There is no build step and no package
manager: the site is Markdown, YAML, one HTML shell and plain JavaScript.
`README.md` documents how to add a diagram; read it before adding one.

## Layout

- `_data/diagrams.yml`: one entry per diagram (`id`, `title`, `labels`, `description`, optional `figure`). Order is home-page order.
- `_posts/<id>/2026-01-01-<slug>.md`: one file per block. Front matter: `title`, `kind`, `order`, `tex`, `from`/`to` (rails only), `diagram`. The body is the notes shown in the details panel.
- `index.html`: Liquid template that renders every diagram and block into hidden `<section>`/`<article>` elements, then loads MathJax, `figures.js` and `app.js`.
- `assets/app.js`: reads that hidden data and routes on the hash (`#`, `#<diagram>`, `#<diagram>/<block>`): home cards, filter chips, flow diagrams, details panel.
- `assets/figures.js`: interactive SVG figures (600×400 viewBox), one entry in `specs` per `figure:` name. `Painter` helpers (`p.g`, `p.line`, `p.label`, `p.axes`, …) draw; parts tagged with a block slug are tappable. `story: true` makes the blocks numbered steps and redraws the figure per block.
- `assets/latex-expr.js`: compiles a typed LaTeX/plain formula into a complex function of θ; used only by `fourier-lab.html`.
- `fourier-lab.html`: standalone Fourier series lab page.
- `assets/style.css`: shared styles.
- `tips.html` + `assets/tips.js`: the separate "Tips for Math" page (linked from home, not a diagram). One file per tip in `_tips/` (front matter `title`, `topic`, `order`, `type` = image/pdf/notes/code, `file` = the original picture or PDF, copied to `assets/tips/<n>.<ext>` (personal details cropped out; the raw `Tips.for.math/` folder is not committed), `pages`, `note`, optional `source`); the body is the tip itself, in English: Markdown + MathJax + inline SVG drawings (`<figure class="tip-fig">`); the original is only linked, never embedded.

Vocabulary: each section of a diagram is a **block** (never "chapter" or "part").

## Conventions

- **Newest diagram first.** Insert each new entry at the *top* of `_data/diagrams.yml` (right after the header comments), never at the end.
- **Label every plotted curve.** In `figures.js`, every drawn function gets an in-figure formula label via `p.label` (e.g. `y = x\log x`), and every spec has a `describe(state)` (or `byBlock({...})`) that gives a one-line description, shown as the first line of the readout. Check that labels fit at phone width.
- **No bare pipes in post math.** In `_posts/`, write `\lvert x\rvert` / `\lVert x\rVert`, never `|x|`: kramdown's GFM input turns a paragraph line containing `|` into a table. Grep new block bodies for `|` before committing.
- **Keep formulas narrow.** Split long display formulas and `tex:` headers with `aligned`/`gathered` so they fit the details panel. Keep `tex:` in single quotes.
- Math in notes uses `$$...$$` (kramdown + MathJax).
- Match the existing prose style: short, plain sentences; a few plain words per block.

## Checking work

Jekyll is not installed locally, so there is usually no local build. Review the
Liquid/YAML/Markdown by eye, run `node --check assets/*.js` after JS edits, and
verify on the live site after pushing (Pages rebuilds a minute or two after a push).

## Finishing a task

When a task is done, commit with a clear message and `git push origin main`
without asking first: the user checks results on the live Pages site, which only
rebuilds after a push to main. Say in one line what each git command does before
running it.
