# AGENTS.md — DTU 10060 Physics Exam Toolkit

This repository contains an offline, single-file interactive exam toolkit and study reference for **DTU 10060 (and 10063) Physics**, alongside source lecture slides and past exam PDFs.

---

## 1. Repository Layout

- `DTU_10060_Physics_Exam_Toolkit-2.html` — The main deliverable (~7,100 lines): a 100% self-contained HTML/CSS/JS application with physics calculators, interactive `<canvas>` diagrams, ODE solvers, unit converter, scratchpad, formula sheets, and worked exam solutions.
- `Slides/` — **Read-only** reference material (Spring mechanics L1–L13, Autumn thermodynamics/gravitation/EM E00–E13, and `202412 - Exam.pdf`).
  - **Never modify, rename, or delete files in `Slides/`** unless explicitly requested.

### Quick Section Map (`DTU_10060_Physics_Exam_Toolkit-2.html`)

Because the file is large, locate sections by banner comments (`<!-- ====`, `// ----------`) and read/edit targeted line ranges instead of loading the entire file:

| Section | Approximate Location |
| --- | --- |
| CSS design system (light/dark themes, layout, diagram studio) | `<style>` (top of file) |
| Top bar & left sidebar navigation (`data-mod="mod-..."`) | `<!-- ================= TOP BAR ================= -->` |
| Modules `00`, `DG` (Visual Diagram Studio), `01`–`12` | `<!-- ==================== MODULE ... ==================== -->` |
| Right scratchpad & unit converter drawer | `<!-- ================= RIGHT SCRATCHPAD & UNIT DRAWER ================= -->` |
| `PHYS` constants, helpers (`$`, `num`, `fmt`, `formatDTU`, `evalMath`), `drawPlot` | `<script>` → `// ---------- CONSTANTS & HELPERS ----------` |
| Module `00`–`12` solver logic & Dec 2024 exam solutions | `// ---------- MODULE 00 ...` through `// ---------- MODULE 12 ...` |
| Visual Diagram Studio interactive canvas tools (1–11) & EM extra solvers | `// ---------- 1. 2D ELECTROSTATICS ...` through `// ---------- EM WEEK 1–6 ...` |
| Startup wiring & default pre-computations | `// ---------- INITIALIZATION ----------` (`DOMContentLoaded`) |

---

## 2. Non-Negotiable Technical Constraints

1. **100% Offline, Zero External Dependencies**
   - The toolkit is designed for an exam environment with **no internet access** and must open cleanly from `file://`.
   - **Never** add external CDNs, remote `<script>` / `<link>` tags, web fonts, MathJax/KaTeX CDN imports, or network `fetch()` calls.
2. **Single-File Architecture**
   - Keep all HTML, CSS, and JavaScript inside `DTU_10060_Physics_Exam_Toolkit-2.html` unless the user explicitly asks to split files or introduce a build pipeline.
3. **Light & Dark Theme Compatibility**
   - Always use the existing CSS custom properties (`--bg`, `--surface`, `--ink`, `--accent`, `--ok`, `--warn`, `--err`, `--canvas-bg`, etc.) and `getCanvasColors()` for `<canvas>` rendering so both `data-theme="light"` and `data-theme="dark"` remain legible.
4. **Reuse Existing Helpers & Conventions**
   - Use the shared utilities: `$()`, `num()`, `isNum()`, `fmt()`, `formatDTU()`, `evalMath()`, `resGrid()`, `setOut()`, `clearInputs()`, `drawPlot()`, and `getCanvasColors()`.
   - Pre-compute sensible defaults inside `DOMContentLoaded` so every calculator displays valid live output on load.
   - When adding a new module, solver, or formula card, make sure it is reachable from sidebar navigation and searchable via `runSearch()`.

---

## 3. Physics & DTU 10060 Standards

1. **Verify Against `Slides/`**
   - Treat the PDFs/PPTX in `Slides/` (especially `Slides/202412 - Exam.pdf` and the relevant lecture slides) as the authoritative source for course definitions, sign conventions, and notation.
2. **Independent Numerical Verification**
   - Before adding or modifying a physics solver or worked exam solution, independently check the math and edge cases (e.g., with `python3` or `node`) to ensure formulas, signs, and units are exact.
3. **Constants & Gravity (`g`)**
   - Pull physical constants from `PHYS`. Respect the `#globalG` selector wherever gravitational acceleration `g` is used (DTU commonly uses `9.82 m/s²` in Denmark or `9.81 m/s²` depending on the problem).
4. **DTU Uncertainty Rounding**
   - Use `formatDTU(val, unc)` for uncertainty-formatted outputs (2 significant digits on uncertainty when the leading digit is 1, 2, or 3; 1 significant digit otherwise; value rounded to the same decimal place).
5. **Defensive Input Handling**
   - Label units clearly on every input and output.
   - Guard against blank inputs, `NaN`, division by zero, negative square roots, and non-physical regimes with clear inline messages rather than uncaught exceptions or `NaN` displays.

---

## 4. Verification Checklist (Before Finishing Any Edit)

After editing `DTU_10060_Physics_Exam_Toolkit-2.html`:

1. **JavaScript Syntax Check**: Extract the `<script>` block and validate syntax with Node:
   ```bash
   python3 -c '
   import re
   html = open("DTU_10060_Physics_Exam_Toolkit-2.html", encoding="utf-8").read()
   scripts = re.findall(r"<script[^>]*>(.*?)</script>", html, re.S)
   open("/tmp/toolkit_check.js", "w", encoding="utf-8").write("\n".join(scripts))
   ' && node --check /tmp/toolkit_check.js && rm -f /tmp/toolkit_check.js
   ```
2. **Offline Guard Check**: Confirm no external resource tags (`http://` or `https://` in `src=`, `href=`, or `@import`) were introduced.
3. **Physics Spot-Check**: Verify modified formulas/solvers with an independent `python3` calculation on at least one realistic DTU exam test case (including edge cases).
4. **Runtime Smoke Check**: Ensure `DOMContentLoaded` executes cleanly without console errors and that modified UI/canvas elements render properly in both light and dark themes.

---

## 5. Git & Collaboration Hygiene

- Keep commits focused and descriptive (e.g., `Add Dec 2025 worked solutions`, `Fix Lenz law canvas direction in Module 11`).
- Do not commit temporary check scripts, browser dumps, or unrelated scratch files.
- Never rewrite history or force-push to `main` unless explicitly instructed.
