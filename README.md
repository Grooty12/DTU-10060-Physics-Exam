# DTU 10060 Physics — Offline Exam Toolkit

A 100% offline, single-file interactive exam toolkit and study reference for **DTU 10060 / 10063 Physics** (calculators, ODE solvers, interactive `<canvas>` diagrams, error propagation, unit converter, formula sheets, and worked past exam solutions).

The source code is split into small modular files under `src/` so multiple people can work in parallel over Git without merge conflicts, and `build.py` compiles everything into a single exam-ready HTML file in ~15 ms with **zero external dependencies**.

---

## Quick Start

Requires **Python 3** (standard library only — no `pip` or `npm` packages needed).

```bash
# 1. Build the single-file offline exam HTML
python3 build.py

# 2. Open the compiled file directly in your browser (works offline via file://)
#    -> dist/DTU_10060_Physics_Exam_Toolkit.html
```

Useful build commands:

```bash
python3 build.py --watch   # Auto-rebuild whenever you save a file in src/
python3 build.py --check   # Build + verify zero external CDNs & valid JS syntax (uses node if installed)
```

> **Note:** `dist/` is gitignored so nobody gets merge conflicts on the compiled 7,100-line output. Just run `python3 build.py` after `git pull`.

---

## Project Structure

```text
.
├── build.py                  # Zero-dependency Python 3 builder -> dist/DTU_10060_Physics_Exam_Toolkit.html
├── Slides/                   # Read-only lecture slides & past exams (do not edit)
└── src/
    ├── index.template.html   # Top-level HTML shell
    ├── styles/               # Split CSS (01-theme, 02-layout, 03-components, 04-diagrams)
    ├── html/
    │   ├── layout/           # Shared topbar, sidebar, scratchpad drawer
    │   ├── modules/          # One HTML file per physics module (00-overview .. 12-exam)
    │   └── diagrams/         # One HTML file per Visual Diagram Studio pane (01-elec .. 11-efield)
    └── js/
        ├── core/             # Physical constants (PHYS), helpers, canvas plotting
        ├── modules/          # One JS solver file per module (00-overview .. 11b-em-extras)
        ├── exams/            # Worked past exam datasets (2024, 2025, patterns) & hub logic
        ├── diagrams/         # Diagram engine + one JS file per interactive sketchpad (01 .. 11)
        └── app/              # Search index, navigation, theme toggle, startup init
```

---

## Collaborating Without Merge Conflicts

1. **Always edit files in `src/`**, never `dist/`.
2. **Coordinate by module / file** — e.g., one person edits `src/js/exams/02-exam-2025.js` while another edits `src/html/modules/08-thermo2.html` + `src/js/modules/08-thermo2.js`.
3. **Create a branch for your work**:
   ```bash
   git checkout -b feat/my-topic
   # edit files in src/, test with:
   python3 build.py --check
   git add src/
   git commit -m "Improve Module 08 entropy solver"
   git push -u origin feat/my-topic
   ```
4. **Adding a brand-new module, diagram, or exam set**:
   - `build.py` automatically includes files in sorted order inside each folder, so you usually don't need to touch `build.py`.
   - Just add your numbered `.html` / `.js` file, link it in `src/html/layout/sidebar.html` (if it's a new module) and `src/js/app/01-search-nav-theme.js` / `02-init.js` if needed, then run `python3 build.py --check`.
5. **Keep it 100% offline**: never add external CDN scripts, fonts, stylesheets, or network `fetch()` calls — `python3 build.py --check` will catch them.
