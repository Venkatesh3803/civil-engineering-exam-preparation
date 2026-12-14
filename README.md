# STRUCTURA — Civil Engineering Academy

An interactive learning platform for the **HMWSSB Manager (Civil)** examination
(Paper II — Civil Engineering, Degree Level), built with **Next.js**.

Strength of Materials is taught topic by topic, in official syllabus order,
with derivations, SVG technical diagrams, interactive Three.js models,
canvas charts, solved problems, a formula bank and knowledge checks.
Progress, bookmarks, notes and quiz scores persist in `localStorage`.

Published modules: Simple Stresses & Strains · Compound Bars &
Temperature Stresses · Shear Force & Bending Moment Diagrams ·
Principal Stresses & Mohr's Circle · Theory of Bending & Bending Stresses ·
Shear Stress Distribution in Beams · Theory of Torsion · Springs.

## Run

```bash
yarn install
yarn dev     # development server (http://localhost:3000)
yarn build   # production build
yarn start   # serve the production build
```

## Structure

| Path | Contents |
| --- | --- |
| `app/` | Next.js App Router layout (metadata, fonts, KaTeX + app CSS) and the single entry page. Hash routing (`#/topic/som-03` …) is preserved from the original site, so every existing link keeps working. |
| `components/` | Reusable React components: `shell/AppShell`, `Rail`, `Topbar`, `SearchOverlay`, `NotesDrawer`, `SiteFooter`, `Toast`, plus `ui/Icon`. `StructuraApp` boots the engine on the client. |
| `lib/` | The learning engine, migrated from the static site: syllabus and formula data (`data/`), topic content, problems and quizzes (`topics/`), store and UI helpers (`core/`), Three.js scenes and canvas charts (`viz/`), and the views (`views/`). Loaded in the original order via `lib/client-entry.js`. |
| `public/` | Static assets served verbatim: the design stylesheet (`assets/css/style.css`) and vendored libraries (`vendor/`_three.js, OrbitControls, KaTeX + fonts). |

## Notes

- Three.js, KaTeX and `localStorage` are browser-only and are loaded on the
  client after mount; the React shell itself is server-rendered.
- Units are SI throughout. Formula conditions and assumptions are stated on
  every formula card.
