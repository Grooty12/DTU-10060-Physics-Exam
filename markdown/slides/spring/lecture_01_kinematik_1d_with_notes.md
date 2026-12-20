---
title: "Lecture 1: 1D Kinematics (With Notes)"
source: "Slides/10060_F2026_Lecture1_Kinematik_1D - with notes.pdf"
category: "slides/spring"
language: "Danish / English"
pages: 50
topics:
  - "Course introduction and structure (DTU 10060)"
  - "1D kinematics: position, displacement, time, average velocity"
  - "Speed vs. velocity"
  - "Instantaneous velocity and acceleration"
  - "Motion with constant acceleration (derivation and equations)"
  - "Problem-solving strategy for constant acceleration"
  - "Vertical motion in a gravitational field (free fall)"
  - "Motion with non-constant acceleration (integration for a(t), a(v), a(x))"
  - "Use of LLMs (AI) in physics problem solving"
  - "Exam format and sample exam questions"
  - "Exercise sets and Python/SymPy Jupyter notebooks"
---

# Fysik PG 10060 — Forårs-forelæsning #1: Introduktion, kursus indhold og kinematik 1D

**Forelæser:** Alexander Bagger, Lektor, DTU Fysik

---

## Slide 1: Fysik PG 10060 — Forårs-forelæsning #1

*(Title / Cover slide)*

**Fysik PG 10060**

**Forårs-forelæsning #1**
*Introduktion, kursus indhold og kinematik 1D*

**Forelæser:**
Alexander Bagger,
Lektor, DTU Fysik

[Diagram: Portrait photo of lecturer Alexander Bagger in the bottom-left corner.]

**Handwritten Notes:**
- `Test` (written in red ink in the middle of the slide as a stylus test).

---

## Slide 2: Forelæserpræsentation

**Forelæser:**
Alexander Bagger,
Lektor, DTU Fysik

**CV:**
- Cand Polyt. i Fysik, DTU, 2010–2016
- PhD i Teoretisk Katalyse KU 2019
- Data Scientist, IBM, 2019–2020
- Postdoc, KU 2020–2022
- Forsker, Imperial College London, 2022–2023,
- Adjunk, DTU Fysik, 2023–2024
- Lektor, DTU Fysik, 2024 - nu

**Undervisning:**
- Fysik PG (2024, 2025)
- UDTU (Universitets pædagogik)
- MatA, MatIntro..
- Katalyse kursus..

**Forskning:**
- Teoretisk katalyse; fokus på P2X

[Diagram: Top-left portrait of Alexander Bagger. On the right, two illustrations of Power-to-X (P2X) electrolysis/catalysis: (1) a wind turbine next to an electrochemical cell with negative Cathode producing $\text{H}_2$ (Hydrogen) and positive Anode producing $\text{O}_2$ (Oxygen); (2) a nanoparticle catalyst model plugged into an electrical outlet converting $\text{CO}_2$/$\text{H}_2\text{O}$ molecules along a reaction arrow.]

---

## Slide 3: Forelæsninger

Du kan følge hvilken forelæsning du vil, såfremt der er plads i foredragssalen

- Mandag morgen foredrag på dansk
- Tirsdag morgen foredrag på engelsk
- Onsdag eftermiddags foredrag på dansk
- Torsdag eftermiddagsforedrag på dansk

**Handwritten Notes:**
- Next to "Mandag morgen foredrag på dansk": `Mig` (underlined in red).

---

## Slide 4: Eksperimenter

Der er fire eksperimenter, to i foråret og to i efteråret.

De tæller med i den endelige karakter (vejledende vægt 20%), men er ikke obligatoriske.

==Det er påkrævet at tilmelde sig disse inden den deadline, der vil blive offentliggjort.==

==Der vil ikke være nogen sen tilmelding.== I tilfælde af sygdom skal du dokumentere dette med en lægeerklæring eller lignende.

Hvert eksperiment tager fire timer og udbydes i alle elleve moduler over en to-ugers periode, det er ikke i kursets modul. ==Det er ikke muligt at lave eksperimenter på andre tidspunkter.==

Eksperimenter udføres i grupper af tre, der afleverer én fælles laboratorierapport (max 3 sider). Deadline er en time efter forsøget er afsluttet. ==Der er ingen sene afleveringer.==

*(Note: Highlighted text above corresponds to yellow highlighting on the slide.)*

---

## Slide 5: Eksamen og karakter

Der er én endelig karakter. Der er ingen karakterer for de enkelte komponenter.

Den er baseret på en sommer to-timers skriftlig test (20%), fire laboratorierapporter (20%), og en sidste fire timers skriftlig eksamen (60%) om vinteren.

Skriftlig to-timers test og laboratorierapporter kan ikke laves om senere, der er ingen omprøve.

| Prøve | Dato | DTU Eksamensplan |
| :--- | :--- | :--- |
| **To timers skriftlig prøve** | 2/6 2026 | F7, E7, 10060 (delprøve og reeksamen), 10065 (reeksamen); Reeksamen af 3-ugers kurser fra januar |
| **Fire timers skriftlig eksamen** | 22/12 2026 | E7, 10060, 10065; Reeksamen af 3-ugers kursus fra august |

Den skriftlige prøve og eksamens format er multiple choice.

**Handwritten Notes:**
- Red underlines under `to-timers`, `20%` (first occurrence), `20%` (second occurrence), `2/6 2026`, and `22/12`.

---

## Slide 6: Re-eksamen, hvis du ikke består

| Prøve | Dato | DTU Eksamensplan |
| :--- | :--- | :--- |
| **4-timers re-eksamen** | 2/6 2027 | F7, E7, 10060 (delprøve og reeksamen), 10065 (reeksamen); Reeksamen af 3-ugers kurser fra januar |

Din to-timers skriftlige prøve og laboratorierapporterne overføres automatisk til den først kommende genprøve. Det overføres ikke til senere omprøver, så skal du følge kurset igen.

**Handwritten Notes:**
- Red underline under `2/6 2027`.

---

## Slide 7: Kursusoverblik

Overblik over forårets forelæsninger, **foreløbig** plan:

- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Eksperimenter 1
- Uge 4: Eksperimenter 2 (se video) ==+ Eksperiment 1==
- Uge 5: Kræfter 1 (Kap. 5) ==+ Eksperiment 1==
- Uge 6: Kræfter 2 (Kap. 6)
- Uge 7: Bevægelsesligninger (Kap. 15)
- Uge 8: Arbejde Og Energi (Kap. 7) ==+ Eksperiment 2==
- Uge 9: Energibevarelse (Kap. 8) ==+ Eksperiment 2==
- Uge 10: Stød Og Impulsbevarelse (Kap. 9)
- Påske (14/3)
- Påske (21/3)
- Uge 12: Rotation 1 (Kap. 10)
- Uge 13: Rotation 2 (Kap. 11)
- Uge 11: Energitema 1 (12/4)

**Forelæsninger (8:00-9:55):** 303A/aud. 42 & 43
**Gruppe regning (10-12):** 302, stue + 1 sal

**Hjælpelærer:**
Albert, Arthur, Christoffer, Jens, Jeppe & Toke

**Lærebogen:**
Lærebogen er *University Physics* fra OpenStax, der er gratis tilgængelig på:
- `https://openstax.org/details/books/university-physics-volume-1`
- `https://openstax.org/details/books/university-physics-volume-2`

Link til boghandel:
- `https://polyteknisk.dk/home/dtu/soege_resultat?utf8=%E2%9C%93&q=10060&b=20&st=c&code=&exact_match=false`

**Gode studie vaner:**
- Læs kapitel inden forelæsning,
- Forelæsning
- Gruppe regning (lær af dine medstuderende)
- Færdiggør gruppe øvelser hjemme.

Repetition (3 gange) & øvelse er nøglen!

**Handwritten Notes:**
- Red underlines under `303A`, `42`, `43`, and `302, stue + 1 sal`.
- Red mark next to the OpenStax Volume 1/2 links (pointing toward `1`).

---

## Slide 8: Kursusoverblik — 10060 Fysik (Polyteknisk grundlag)

*(Screenshot from the DTU course database)*

**Overordnede kursusmål:**
At introducere den studerende til mekanikken, termodynamikken og elektromagnetismens grundbegreber samt at sætte den studerende i stand til at løse idealiserede mekaniske, termodynamiske, elektromagnetiske og tekniske problemer. Desuden trænes den studerende i at benytte idealiserede modeller til beskrivelse af virkelige systemer gennem projektarbejde. Gennem hele kurset benyttes programmeringssproget Python.

**Læringsmål:**
En studerende, der fuldt ud har opfyldt kursets mål, vil kunne:

*(Boxed in dark blue — Spring semester learning objectives)*
- analysere kinematikken af systemer vha. kinematiske relationer, data, grafer, tabeller, bevægelsesdiagrammer, og funktioner.
- analysere bevægelse af systemer bestående af partikler og stive legemer vha. kraftanalyse med kraftdiagrammer, Newtons love, impulsmomentsætningen og geometriske bånd.
- analysere systemers opførsel vha. arbejde, potentiel og kinetisk energi samt arbejdssætningen og bevarelse af mekanisk energi.
- analysere systemers opførsel under anvendelse af bevarelsessætningerne for energi, impuls og impulsmoment.
- kombinere forskellige analyser, af systemers opførsel samt anvende analytiske og/eller numeriske løsninger.
- designe og udføre forsøg som løsning til eksperimentelle problemer og organisere, repræsentere og analysere eksperimentelle data med vurderinger af usikkerhed og fejlophobning, samt skrive korte, præcise journaler over eksperimenter.
- anvende fysiske begreber i forbindelse med energiomsætninger mellem mekaniske, termodynamiske og elektromagnetiske systemer.

*(Unboxed — Fall semester learning objectives)*
- anvende idealgasligningen og udføre simple beregninger af mikroskopiske egenskaber af molekyler, samt kunne forklare og anvende termodynamikkens første og anden hovedsætning.
- genkende simple termodynamiske processer (isochore, isobare, isoterme og adiabatiske processer) og beregne udført arbejde og varmetilførsel under processer (herunder kredsprocesser) sammensat af disse og andre processer.
- anvende begreberne ladning, elektrisk felt og potentialer samt magnetfelt og Lorentz kraft til at analysere simple elektriske og/eller elektromagnetiske systemer.
- anvende Faradays induktionslov med begrebet magnetisk flux til analyse af simple systemer og beregne elektriske og magnetiske kræfter på en bevæget ladning samt anvende det til analyse af simple systemer.

*(Boxed in dark blue — Python throughout the course)*
- anvende programmeringssproget Python til at importere, analysere og visualisere data, vurdere usikkerheder og anvende fejlophobning, samt anvende symbolske og numeriske metoder til at løse ligninger, herunder differentialligningssystemer.

**Kursusindhold:**
Bevægelse i 1+2+3 dimensioner. Newtons love. Arbejde og kinetisk energi. Potentiel energi og energibevarelse. Impuls og stød. Stive legemers rotation. Stive legemers bevægelse. Gravitation. Temperatur og varme. Stofs termiske egenskaber. Termodynamikkens første og anden hovedsætninger. Elektromagnetisme. Eksperimenter.

**Evalueringsform:**
Skriftlig eksamen og bedømmelse af øvelse(r)
Den endelige karakter er en helhedsvurdering. Skriftlige eksamener (70%) og journaler (30%). Der er en to-timers skriftlig midtvejseksamen om sommeren (20%) og en afsluttende skriftlig fire-timers eksamen om vinteren (50%). Den afsluttende eksamen kan dække alle emner. *(Note: Slide 5 specifies the updated F2026 weighting as 20% / 20% / 60%.)*

**Eksamensvarighed:**
Skriftlig eksamen: 4 timer

**Handwritten Notes:**
- Red vertical bar next to the first boxed group (Spring topics).
- Red bracket next to the unboxed thermodynamics/electromagnetism group labeled `Efter somm` (i.e. Efter sommer / Autumn semester).
- Red left-pointing arrow `<-` pointing to the bottom Python box.

---

## Slide 9: Dagens forelæsning: Uge 1: Kinematik 1D (Kap. 3)

**Dagens emner:**
- Position, tid, gennemsnitshastighed
- Gennemsnitlig og instantan hastighed & acceleration
- Bevægelse med konstant acceleration
- Frit fald
- AI / Large Language model (ChatGPT/Gemini)
- Hvad tester eksamen?
- Regneøvelser

**Eksperiment:**
- To kugler frigives samtidigt fra samme startpunkt.
- Kugle 1 følger en horisontal bane.
- Kugle 2 følger en "rollercoaster"-bane.

**Eksempel: Hvilken kugle kommer først i mål?**

[Diagram: Photograph of a wooden demonstration apparatus with two parallel metal tracks running from a "START" sign on the left to a checkered finish flag on the right. Both tracks start with an identical short downward ramp from the left. Track 1 then continues completely flat and horizontal to the finish. Track 2 dips down into a lower horizontal valley across the middle section and climbs back up to the same final height just before the finish flag.]

---

## Slide 10: Relevante formler

### Konstant acceleration

| Equation | Contains |
| :--- | :--- |
| $v = v_0 + at$ | $v, a, t$; no $x$ |
| $x = x_0 + \frac{1}{2}(v_0 + v)t$ | $x, v, t$; no $a$ |
| $x = x_0 + v_0 t + \frac{1}{2}at^2$ | $x, a, t$; no $v$ |
| $v^2 = v_0^2 + 2a(x - x_0)$ | $x, v, a$; no $t$ |

### General acceleration

$$\frac{dv}{dt} = a \Rightarrow \quad v(t) = \int_0^t a(t)\,dt + v_0$$

$$\frac{dx}{dt} = v \Rightarrow \quad x(t) = \int_0^t v(t)\,dt + x_0$$

### Frit fald acceleration

$$v = v_0 - gt \quad (\text{positive upward})$$

$$y = y_0 + v_0 t - \frac{1}{2}gt^2 \quad (\text{positive upward})$$

**Handwritten Notes:**
- In the "Contains" column: red underlines under `v`, `a`, `t`, `x` in row 1 (`v, a, t; no x`) and under `x`, `v`, `a`, `t` in row 4 (`x, v, a; no t`).
- Under "Frit fald acceleration": red vertical bar to the left of both equations, and red underline under the minus sign (`-`) in $v = v_0 - gt$.

---

## Slide 11: Position, tid, gennemsnitshastighed

[Diagram: 1D motion schematic of an orange race car moving to the right along a straight track from START to FINISH. Beneath the track is an $x$-axis starting at origin $O$ pointing right. Point $P_1$ ("Position at $t_1$") corresponds to coordinate $x_1$; point $P_2$ ("Position at $t_2$") corresponds to coordinate $x_2$. A blue arrow spans from $P_1$ to $P_2$, and a dimension arrow beneath the $x$-axis indicates the displacement $\Delta x = (x_2 - x_1)$.]

**Handwritten Notes:**
- Red underlines under $t_1$, $P_1$, and $t_2$; red circles around $x_1$ and $x_2$ on the $x$-axis.
- Formula written in red below the diagram:
$$\bar{v} = \frac{x_2 - x_1}{t_2 - t_1} = \frac{\Delta x}{\Delta t}$$

---

## Slide 12: Vevox Quiz — Hvordan er farten? (Spørgsmål)

**Vevox Poll** (`vevox.app`, ID: `116-963-185`, Question slide)

**Question 4 (Difficulty: 1):**
Figuren viser hastigheden af bil som funktion af tiden.

[Diagram: Velocity-versus-time graph with vertical axis $v\text{ (m/s)}$ ranging from $-5$ to $10$ and horizontal axis $t\text{ (s)}$ ranging from $0$ to $10$. A straight black line with constant positive slope $+1\text{ m/s}^2$ begins at $(t = 0\text{ s},\, v = -3\text{ m/s})$, crosses the horizontal axis ($v = 0$) at $t = 3\text{ s}$, and ends at $(t = 10\text{ s},\, v = 7\text{ m/s})$.]

I det viste tidsinterval er farten af bilen:
- Voksende
- Aftagende
- Først voksende og dernæst aftagende
- først aftagende og dernæst voksende

*(Countdown timer displayed on right: 5 min, 4 min, 3 min, 2 min, 1 min, Time!)*

**Handwritten Notes:**
- Red underlines under $v\text{ (m/s)}$ and $t\text{ (s)}$ on the graph axes, and a small red mark under the participant count.

---

## Slide 13: Vevox Quiz — Hvordan er farten? (Resultater og løsning)

**Vevox Poll Results** (211 responses):
- Voksende: **52.61%**
- Aftagende: **0.95%**
- Først voksende og dernæst aftagende: **0.95%**
- **først aftagende og dernæst voksende**: **45.5%** *(Correct answer — marked with a red checkmark)*

[Diagram: Same $v(t)$ graph as Slide 12, annotated in red: the initial point $(0, -3)$ is marked with a red dot, and the negative-velocity portion for $t \in [0, 3]\text{ s}$ is reflected across the $t$-axis into the first quadrant as a red line segment descending from $(0, 3)$ to $(3, 0)$, labeled `fart` with a red arrow.]

**Handwritten Notes:**
- Red underline under `farten` in the heading "Hvordan er farten?".
- Red checkmark (`✓`) next to the correct option `først aftagende og dernæst voksende`.
- Written above the graph:
$$\text{fart} = |v|$$
- Because speed is $|v|$, it decreases from $3\text{ m/s}$ at $t = 0\text{ s}$ down to $0\text{ m/s}$ at $t = 3\text{ s}$, and then increases from $0\text{ m/s}$ to $7\text{ m/s}$ at $t = 10\text{ s}$.

---

## Slide 14: Instantan hastighed

[Diagram: Three side-by-side position-versus-time graphs $x\text{ (m)}$ vs. $t\text{ (s)}$ (vertical axis $0$ to $400\text{ m}$, horizontal axis $0$ to $5\text{ s}$) showing the same upward-curving trajectory $x(t)$ in blue, with a fixed point $p_1$ at $t = 1\text{ s}$:
- **(a):** Point $p_2$ is at $t = 3\text{ s}$. A green secant line passes through $p_1$ and $p_2$ with dashed right-triangle legs labeled $\Delta t$ (horizontal) and $\Delta x$ (vertical).
- **(b):** Point $p_2$ moves closer to $p_1$, at $t = 2\text{ s}$. The green secant line becomes less steep, with smaller $\Delta t$ and $\Delta x$.
- **(c):** In the limit as $p_2 \to p_1$, the green line becomes the tangent line at $p_1$. A dashed slope triangle extending from $t = 1\text{ s}$ to $t = 5\text{ s}$ has horizontal run $4.0\text{ s}$ and vertical rise $160\text{ m}$ (giving slope $160\text{ m} / 4.0\text{ s} = 40\text{ m/s}$).]

**Handwritten Notes:**
- On graph (a): `Position` with red arrow pointing to $x\text{ (m)}$ (underlined); `Sekant` with red arrow pointing to the green secant line; `tid` with red arrow pointing to $t\text{ (s)}$.
- Below graph (a):
$$\bar{v} = \frac{\Delta x}{\Delta t}$$
`hældning` (slope).
- Below graph (b):
$$t \to 0$$
- On graph (c): `tangent` with red arrow pointing to the green tangent line, and a red arrow pointing to $p_1$.
- Below graph (c):
$$v_x = \frac{dx}{dt}$$
with a red arrow pointing to $\frac{dx}{dt}$ labeled `tangent hældning`.

> **[Formula Verification Note]**
> Under graph (b), the handwritten note says $t \to 0$; mathematically, taking the limit from the secant line to the tangent line is $\Delta t \to 0$, i.e. $v_x = \lim_{\Delta t \to 0} \frac{\Delta x}{\Delta t} = \frac{dx}{dt}$.

---

## Slide 15: Instantan hastighed – eksempel

[Diagram: Two-part figure illustrating the relation between an $x(t)$ graph and 1D motion snapshots along the $x$-axis:
- **Left ($x$ vs. $t$ graph):** A blue position curve $x(t)$ starts negative at $t = 0$ (point $A$), rises steeply across $x = 0$ (point $B$), reaches a positive maximum (point $C$), descends past point $D$, and asymptotically approaches $x = 0$ from above through point $E$. Green tangent lines are drawn at each point: positive moderate slope at $A$, steep positive slope at $B$, zero (horizontal) slope at $C$, negative slope at $D$, and small negative slope at $E$.
- **Right (1D motion snapshots along the $x$-axis at five times):**
  - $t_A = 0$: particle at $x < 0$, green velocity vector $\vec{v}$ pointing right (moderate length).
  - $t_B$: particle at $x = 0$, long green velocity vector $\vec{v}$ pointing right.
  - $t_C$: particle at maximum positive $x$, $v = 0$ (no arrow).
  - $t_D$: particle at intermediate positive $x$, green velocity vector $\vec{v}$ pointing left.
  - $t_E$: particle slightly above $x = 0$, short green velocity vector $\vec{v}$ pointing left.]

**Handwritten Notes:**
- Red underlines under axis labels $x$ and $t$.
- Red strokes emphasizing the tangent slopes at point $A$ and point $C$ (horizontal tangent).
- Red arrow pointing up to the particle at $t_C$ where $v = 0$.

---

## Slide 16: Gennemsnitlig og instantan acceleration

[Diagram: Velocity-versus-time graph $v_x(t)$ (green upward-curving line) plotted on axes $v_x$ (vertical) vs. $t$ (horizontal) from origin $O$. Two points $p_1 = (t_1, v_{1x})$ and $p_2 = (t_2, v_{2x})$ are marked on the curve. Dashed lines form a slope triangle with horizontal leg $\Delta t = t_2 - t_1$ and vertical leg $\Delta v_x = v_{2x} - v_{1x}$. Two orange straight lines are drawn through $p_1$: the steeper upper line is the secant through $p_1$ and $p_2$, and the shallower lower line is the tangent to $v_x(t)$ at $p_1$.]

**Handwritten Notes:**
- On the left side of the slide:
  - `gennemsnitlig acc.`
    $$\bar{a}_x = \frac{\Delta v_x}{\Delta t}$$
  - `instantant acc.`
    $$a_x = \frac{dv_x}{dt}$$
  - `bemærk at`
    $$\text{positiv } a \neq \text{positiv } v$$
- On the graph:
  - `hastighed` with red arrow pointing to $v_x$ (underlined).
  - `tid` with red arrow pointing to $t$.
  - `Sekant` with red arrow pointing to the secant line between $p_1$ and $p_2$.
  - `tangent` with red arrow pointing to the tangent line at $p_1$.

---

## Slide 17: Hastighed og acceleration: kort opsummering

- **Ændring i position:**
$$\Delta x = x_{\text{slut}} - x_{\text{start}}$$

- **Gennemsnitshastighed:**
$$\overline{v_x} = \frac{\Delta x}{\Delta t}$$

- **Instantan hastighed:**
$$v_x = \frac{dx}{dt}$$

- **Gennemsnitsacceleration:**
$$\overline{a_x} = \frac{\Delta v_x}{\Delta t}$$

- **Instantan acceleration:**
$$a_x = \frac{dv_x}{dt} = \frac{d^2 x}{dt^2}$$

**Handwritten Notes:**
- Red underline beneath $v_x = \frac{dx}{dt}$.
- Below the instantaneous acceleration formula, expanded step in red:
$$= \frac{d}{dt} \frac{dx}{dt} = \frac{d^2 x}{dt^2}$$

---

## Slide 18: Vevox Quiz — fart (Spørgsmål)

**Vevox Poll** (`vevox.app`, ID: `116-963-185`, Question slide)

**fart**

Grafen viser positionen $x$ af en partikel som funktion af tiden $t$. Ved hvilke af de fire punkter er farten størst?

- Punkt P.
- Punkt Q.
- Punkt R.
- Punkt S.

[Diagram: Position-versus-time graph ($x$ vertical, $t$ horizontal, origin $O$). The blue curve starts horizontally at the origin $(0,0)$, curves upward through an inflection point $P$ (where $x > 0$ and slope is positive), reaches a local maximum at point $Q$ ($x > 0$, slope $0$), plunges steeply downward across the $t$-axis at point $R$ ($x = 0$, steep negative slope), reaches a sharp local minimum at point $S$ ($x < 0$, slope $0$), and turns back upward.]

*(Countdown timer displayed on right: 3 min, 2 min, 1 min, Time!)*

---

## Slide 19: Vevox Quiz — fart (Resultater og løsning)

**Vevox Poll Results** (203 responses):
- Punkt P.: **6.4%**
- Punkt Q.: **1.97%**
- **Punkt R.**: **91.13%** *(Correct answer — marked with a red checkmark)*
- Punkt S.: **0.49%**

[Diagram: Same $x(t)$ graph as Slide 18, annotated with red tangent line segments at all four points: positive slope at $P$ (labeled `+`), horizontal tangent at $Q$ (slope $0$), very steep negative slope at $R$ (labeled `-`), and horizontal tangent at $S$ (slope $0$).]

**Handwritten Notes:**
- Red checkmark (`✓`) next to `Punkt R.`.
- Tangent lines drawn at $P$ (`+`), $Q$ (flat), $R$ (`-`, steepest), and $S$ (flat), showing that speed $|v| = \left|\frac{dx}{dt}\right|$ is greatest at $R$.

---

## Slide 20: Vevox Quiz — Acceleration (Spørgsmål)

**Vevox Poll** (`vevox.app`, ID: `116-963-185`, Question slide)

**Acceleration**

Samme graf som tidligere. Ved hvilke af de fire punkter er accelerationen størst?

- Punkt P.
- Punkt Q.
- Punkt R.
- Punkt S.

[Diagram: Same $x(t)$ graph as Slide 18 showing points $P$ (inflection point on upward rise), $Q$ (local maximum, concave down), $R$ (inflection/zero crossing on steep downward drop), and $S$ (sharp local minimum, strongly concave up).]

*(Countdown timer displayed on right: 3 min, 2 min, 1 min, Time!)*

---

## Slide 21: Vevox Quiz — Acceleration (Resultater og løsning)

**Vevox Poll Results** (184 responses):
- Punkt P.: **21.74%**
- Punkt Q.: **7.61%**
- Punkt R.: **11.41%**
- **Punkt S.**: **59.24%** *(Correct answer — marked with a red checkmark)*

[Diagram: Same $x(t)$ graph annotated in red, accompanied by two small hand-drawn $v(t)$ sketches at the top:
- Near $P$, a thick red tangent segment follows the nearly straight curve, and the top-left mini-plot of $v$ vs. $t$ shows a horizontal line of red crosses (`x`) at a constant positive velocity (labeled $\frac{dx}{dt} = v$), indicating $a \approx 0$.
- Near $S$, three red tangent strokes show the slope changing rapidly from strongly negative (left of $S$), to zero (at $S$), to strongly positive (right of $S$). The top-right mini-plot of $v$ vs. $t$ shows a steep upward-sloping dotted line passing through $(t_S, 0)$ from negative $v$ to positive $v$, indicating a large positive acceleration $a = \frac{dv}{dt} > 0$ at $S$.]

**Handwritten Notes:**
- Red checkmark (`✓`) next to `Punkt S.`.
- Red underlines under $x$ and $t$ axis labels.
- Formula below the graph:
$$a = \frac{d^2 x}{dt^2} = \frac{dv}{dt}$$
- Above $P$: mini $v(t)$ plot labeled $\frac{dx}{dt} = v$ with horizontal line of points (constant slope $\implies a = 0$).
- Above/at $S$: mini $v(t)$ plot showing steep positive slope through $S$ (maximum positive curvature / acceleration at $S$).

---

## Slide 22: Udledning af ligninger for bevægelse med konstant acceleration

[Diagram: Velocity-versus-time graph ($v_x$ vertical, $t$ horizontal, origin $O$) for constant acceleration $a_x$. A green straight line starts at $(0, v_{0x})$ and rises linearly to $(t, v_x)$. The area under the line from $0$ to $t$ is shaded light blue and divided by a horizontal dashed line at $v_{0x}$ into a bottom rectangle of height $v_{0x}$ and an upper right triangle of height $a_x t$. Dimension arrows on the right indicate $v_{0x}$, $a_x t$, and total height $v_x$.]

**Handwritten Notes:**
- Red marks on the axes ($v_x$, $t$), red dots at $v_x$ and $v_{0x}$ on the vertical axis, red underline under $a_x$ in $a_x t$.
- Numbered derivations below the graph:
  - **(1)** `linær sammenhæng i tid`
    $$v_x = v_{0x} + a_x \cdot t$$
  - **(2)** `gennemsnits hastighed`
    $$\bar{v} = \frac{v_x - v_{0x}}{2} + \frac{2 v_{0x}}{2} = \frac{v_x + v_{0x}}{2}$$

---

## Slide 23: Udledning af ligninger for bevægelse med konstant acceleration (fortsat)

**Handwritten Notes:**

From the previous slide:
$$(1) \quad v = v_0 + at, \qquad (2) \quad \bar{v} = \frac{v + v_0}{2}$$

**position $x(t)$:**
$$\bar{v} = \frac{\Delta x}{\Delta t} = \frac{x - x_0}{t - t_0} = \frac{x - x_0}{t}, \qquad t_0 = 0$$

$$x - x_0 = \bar{v} \cdot t = \left(\frac{v + v_0}{2}\right) \cdot t = \left(\frac{v_0 + at + v_0}{2}\right) \cdot t = v_0 \cdot t + \frac{1}{2} a t^2$$

$$\boxed{x(t) = x_0 + v_0 t + \frac{1}{2} a t^2}$$

**fra (1):**
$$t = \frac{v - v_0}{a}$$

$$x - x_0 = \left(\frac{v + v_0}{2}\right) \cdot \left(\frac{v - v_0}{a}\right) = \frac{v^2 - v_0^2}{2a} \iff \boxed{v^2 = v_0^2 + 2a(x - x_0)}$$

---

## Slide 24: Bevægelse med konstant acceleration (retlinet bevægelse)

$$v = v_0 + at$$

$$x = x_0 + v_0 t + \frac{1}{2}at^2$$

$$v^2 = v_0^2 + 2a(x - x_0)$$

$$x - x_0 = \frac{v_0 + v}{2} t$$

**Handwritten Notes:**
A two-column red table written to the right of the four equations listing the variables included vs. omitted in each equation:

| Equation | Variables present | Variable omitted |
| :--- | :--- | :--- |
| $v = v_0 + at$ | $v, a, t$ | No $x$ |
| $x = x_0 + v_0 t + \frac{1}{2}at^2$ | $x, a, t$ | No $v$ |
| $v^2 = v_0^2 + 2a(x - x_0)$ | $v, a, x$ | No $t$ |
| $x - x_0 = \frac{v_0 + v}{2} t$ | $x, v, t$ | No $a$ |

---

## Slide 25: Break

**Break**
10 min — 9 min — 8 min — 7 min — 6 min — 5 min — 4 min — 3 min — 2 min — 1 min — Time!

---

## Slide 26: Løsningsstrategi for problemer med konstant acceleration

- Koordinatsystem (sæt $t = 0$ når $x_0 = 0$, om muligt)
- Vælg positiv retning (den retning, hvor $x$, $v$ og $a$ regnes for positive)
- Omform de givne oplysning til symbolske størrelser
- Angiv kendte størrelser, angiv de ønskede størrelser
- Vær opmærksom på "skjulte" informationer
- Opstil de relevante ligninger
- Enhedskontrol og grænsekontrol

---

## Slide 27: Eksempel på bevægelse med (næsten) konstant acceleration: Et fly, der letter

[Diagram: Experimental scatter plot of acceleration $a\text{ (m/s}^2)$ vs. time $t\text{ (s)}$ (vertical axis $0$ to $6\text{ m/s}^2$, horizontal axis $0$ to $\approx 19\text{ s}$, McGraw-Hill figure). Red data points rise rapidly from $\approx 3.2\text{ m/s}^2$ at $t = 0\text{ s}$ to a nearly flat plateau around $4.3\text{--}4.6\text{ m/s}^2$, gently tapering down to $\approx 4.2\text{ m/s}^2$ until $t \approx 18\text{ s}$ (take-off). A horizontal red handwritten approximation line is drawn through the data at $a = 4.3\text{ m/s}^2$, and a vertical dashed red line drops down from the end of the data to the time axis labeled $18\text{ s}$.]

a) Find $v$ ved take-off
b) Hvor langt har flyet bevæget sig på startbanen?

**Handwritten Notes:**
- On the graph: red curve pointing to the average horizontal plateau labeled $4{,}3\text{ m/s}^2$; dashed vertical line dropping to $18\text{ s}$ on the $t$-axis; red underlines under $a$, $t$, `v` in part a), and `b)` and `langt` in part b).
- **Worked solution (right side of slide):**
  - **a)**
    $$v = \cancelto{0}{v_0} + a \cdot t$$
    $$= 4{,}3\text{ m/s}^2 \cdot 18\text{ s} = 77{,}3\text{ m/s} \approx \underline{\underline{280\text{ km/t}}}$$
  - **b)**
    $$x = x_0 + \frac{1}{2}(v_0 + v)\cdot t$$
    $$x = \cancelto{0}{x_0} + \cancelto{0}{v_0 t} + \underline{\frac{1}{2} a t^2}$$
    $$= \frac{1}{2} \cdot 4{,}3\text{ m/s}^2 \cdot (18\text{ s})^2 = \underline{\underline{696{,}3\text{ m}}}$$

> **[Formula Verification Note]**
> Transcribed faithfully from the instructor's handwritten notes (`77,3 m/s` and `696,3 m`). Using exact arithmetic with $a = 4.3\text{ m/s}^2$ and $t = 18\text{ s}$ yields $v = 4.3 \times 18 = 77.4\text{ m/s}$ ($278.64\text{ km/t} \approx 280\text{ km/t}$) and $x = \frac{1}{2}(4.3)(18)^2 = 696.6\text{ m}$.

---

## Slide 28: Eksempel: Fang en person med konstant acceleration

[Diagram: Hand-drawn 1D motion sketch in red ink along a horizontal line. At position $x = 0$, a taller stick figure (person $m$) starts with initial velocity $v_{0,m}$ (labeled `(1) v_{0,m}`). At distance $x_0$ ahead of person $m$, a smaller stick figure (person $B$) starts with constant velocity $v_{0,B}$. At a further distance $L$ ahead of person $B$'s starting position (total distance $x_0 + L$ from the origin), there is a hazard/staircase going down (and a small box/doorway symbol above it), with an arrow pointing to the edge labeled time $t^*$.]

**Handwritten Notes:**

**Given values (boxed in top-right):**
$$x_0 = 1{,}0$$
$$L = 1{,}2$$
$$v_{0,B} = 1\text{ m/s}$$
$$v_{0,m} = 0{,}9\text{ m/s}$$

**Derivation:**
$$(1) \quad x_m(t) = v_{0,m} \cdot t + \frac{1}{2} a t^2, \qquad x_B(t) = x_0 + v_{0,B} \cdot t$$

At the catching time $t^*$ (when person $B$ reaches the edge at $x_0 + L$):
$$x_B(t^*) = \cancel{x_0} + L = \cancel{x_0} + v_{0,B} \cdot t^* \iff \boxed{t^* = \frac{L}{v_{0,B}}}$$

Requiring person $m$ to reach $x_0 + L$ at time $t^*$ (dashed box around the equation, arrow pointing to $a$):
$$x_m(t^*) = x_0 + L = v_{0,m} \cdot \frac{L}{v_{0,B}} + \frac{1}{2} a \cdot \left(\frac{L}{v_{0,B}}\right)^2$$

`Solve`:
$$\boxed{a = 1{,}5\text{ m/s}^2}$$

> **[Formula Verification Note]**
> The symbolic equation $x_0 + L = v_{0,m}\frac{L}{v_{0,B}} + \frac{1}{2}a\left(\frac{L}{v_{0,B}}\right)^2$ is exact. Substituting the handwritten numbers $x_0 = 1.0\text{ m}$, $L = 1.2\text{ m}$, $v_{0,B} = 1\text{ m/s}$, $v_{0,m} = 0.9\text{ m/s}$ gives $t^* = 1.2\text{ s}$ and $2.2 = 0.9(1.2) + \frac{1}{2}a(1.2)^2 \implies 1.12 = 0.72 a \implies a = \frac{1.12}{0.72} \approx 1.56\text{ m/s}^2$ (which rounds to $1.6\text{ m/s}^2$, whereas the instructor's boxed answer writes $1.5\text{ m/s}^2$).

---

## Slide 29: 1D konstant acceleration: Lodret bevægelse i tyngdefeltet

Tæt ved jordoverfladen kan vi rimeligvis antage at $g$ er konstant.

$$g \cong 9.8\ \frac{\text{m}}{\text{s}^2}$$

Valg af koordinatsystem påvirker formen på bevægelsesligningerne:

### Left column: Positive $y$-axis pointing DOWNWARD ($y +$ downward, $g\ (+)$ downward)

[Diagram: Orange vertical arrow pointing downward labeled `y +`, alongside a green vertical arrow pointing downward labeled `g (+)`.]

$$y = y_0 + v_{0y} t + \frac{1}{2} g t^2$$

$$y = y_0 + \bar{v} t$$

$$v_y = v_{0y} + gt$$

$$v_y^2 = v_{0y}^2 + 2g(y - y_0)$$

### Right column: Positive $y$-axis pointing UPWARD ($y +$ upward, $g\ (-)$ downward)

[Diagram: Orange vertical arrow pointing upward labeled `y +`, alongside a green vertical arrow pointing downward labeled `g (-)`.]

$$y = y_0 + v_{0y} t - \frac{1}{2} g t^2$$

$$y = y_0 + \bar{v} t$$

$$v_y = v_{0y} - gt$$

$$v_y^2 = v_{0y}^2 - 2g(y - y_0)$$

**Handwritten Notes:**
- Red underline under $g \cong 9.8\ \frac{\text{m}}{\text{s}^2}$.
- On the left column, red circles around all three `+` signs in front of the $g$ terms.
- On the right column, an extra small red upward arrow drawn above the `y +` axis, a red underline under `g` in `g (-)`, and red circles around all three `-` signs in front of the $g$ terms.

---

## Slide 30: Vevox Quiz — Bold kastet op i luften (Spørgsmål)

**Vevox Poll** (`vevox.app`, ID: `116-963-185`, Question slide)

Du kaster en bold op i luften (op ad regnes som positiv retning). Bolden er kun påvirket af tyngdekraften.

Hvilke af følgende udsagn er korrekt, når bolden når sit højeste punkt?

- A. Hastigheden er nul og accelerationen er nul
- B. Hastigheden er nul og accelerationen er positiv
- C. Hastigheden er nul og accelerationen er negativ
- D. Hastivheden er positiv og accelerationen er nul
- E. Hastigheden er negativ og accelerationen er nul

[Diagram: Vertical orange arrow pointing upward labeled `+`, indicating upward as the positive direction.]

---

## Slide 31: Vevox Quiz — Bold kastet op i luften (Resultater og løsning)

**Vevox Poll Results** (141 responses):
- A. Hastigheden er nul og accelerationen er nul: **21.28%** *(marked with red `X`)*
- B. Hastigheden er nul og accelerationen er positiv: **5.67%**
- **C. Hastigheden er nul og accelerationen er negativ**: **77.3%** *(Correct answer — marked with red checkmark `✓`)*
- D. Hastivheden er positiv og accelerationen er nul: **0.71%**
- E. Hastigheden er negativ og accelerationen er nul: **0%**

[Diagram: Three vertically aligned kinematics plots vs. Time, $t$ (Pearson Education figure) with a vertical dashed line aligning the peak time across all three graphs:
1. **Height, $y$ vs. Time, $t$:** Symmetric downward-opening parabola starting and ending at $y = 0$, peaking at point $P$. Callout: "At the peak of its flight, the ball is instantaneously at rest."
2. **Velocity, $v$ vs. Time, $t$:** Straight line with constant negative slope starting at $+v_0$, crossing $v = 0$ at the peak time, and ending at $-v_0$. Callout: "Just before the peak, $v$ is positive; just after, it's negative."
3. **Acceleration, $a$ vs. Time, $t$:** Horizontal line at constant $a = -9.8\text{ m/s}^2$ for the entire flight. Callout: "Since $v$ is steadily decreasing, the acceleration is constant and negative."]

**Handwritten Notes:**
- Red `X` next to option A; red checkmark (`✓`) next to option C.
- On the $y(t)$ graph: red horizontal tangent line drawn at the peak $P$, and red underlines under $y$ and $t$.
- On the $v(t)$ graph: red line traced along the linearly decreasing velocity curve from $v_0$ through $0$ to $-v_0$.
- On the $a(t)$ graph: red arrow pointing to $-9.8\text{ m/s}^2$, with red crosses (`x`) marked along the constant horizontal line $a = -9.8\text{ m/s}^2$.

---

## Slide 32: Bevægelse med varierende acceleration: Hastighed og position ved integration

[Diagram: Graph of acceleration $a_x$ (vertical) vs. time $t$ (horizontal) from origin $O$. An orange curve rises from $t_1$ to $t_2$. The region under the curve between $t_1$ and $t_2$ is approximated by 7 green vertical Riemann-sum rectangles of width $\Delta t$. One central rectangle (darker green) has its top height marked on the vertical axis as $a_{\text{av-}x}$.]

**Printed Equations (bottom right):**
$$v = v_0 + \int_0^t a\,dt$$

$$x = x_0 + \int_0^t v\,dt$$

**Handwritten Notes:**
- On the graph: red underlines under $a_x$ and $t$; red dots marked along the curve at the top of the Riemann rectangles.
- On the left side (Riemann sum to integral derivation):
  $$\Delta v = a(t)\,\Delta t$$
  $$\sum \Delta v = \sum a(t)\,\Delta t, \qquad t \to 0$$
  $$\int_{v_0}^v 1\,dv = \int_0^t a(t)\,dt$$
  $$v - v_0 = \int_0^t a(t)\,dt$$
  *(Dashed red arrow connects this to the printed equation $v = v_0 + \int_0^t a\,dt$, with $v$ and $v_0$ underlined in red.)*
- Below a horizontal red divider line:
  $$\Delta x = \bar{v}\,\Delta t$$
  $$\int_{x_0}^x 1\,dx = \int_0^t v\,dt$$
  $$x - x_0 = \int_0^t v(t)\,dt$$
  *(Dashed red arrow connects this to the printed equation $x = x_0 + \int_0^t v\,dt$.)*

> **[Formula Verification Note]**
> In the handwritten limit condition $\sum \Delta v = \sum a(t)\,\Delta t,\ t \to 0$, the intended Riemann-sum limit is $\Delta t \to 0$.

---

## Slide 33: Eksempel: Bevægelse med varierende acceleration

Bestem hastighedsfunktionen $v(t)$

[Diagram: Two stacked graphs on the right:
1. **Top graph ($a_x\text{ (m/s}^2)$ vs. $t\text{ (s)}$):** Orange straight line descending linearly from $(0\text{ s},\, 2.0\text{ m/s}^2)$, crossing $a_x = 0$ at $t = 20\text{ s}$, down to $(30\text{ s},\, -1.0\text{ m/s}^2)$.
2. **Bottom graph ($v_x\text{ (m/s)}$ vs. $t\text{ (s)}$):** Green parabolic curve starting at $(0\text{ s},\, 10\text{ m/s})$ (with `10` circled in red), rising to a maximum of $30\text{ m/s}$ at $t = 20\text{ s}$ (marked with a vertical dashed line), and curving down to $25\text{ m/s}$ at $t = 30\text{ s}$.]

**Handwritten Notes:**
- Above the $a_x(t)$ graph (with red dashed underlines and a red line connecting to the orange graph):
  $$a(t) = 2{,}0\text{ m/s}^2 - 0{,}1\text{ m/s}^3 \cdot t$$
- Red underlines under axis labels $a_x$, $v_x$, and $t$; red circle around $v_0 = 10$ on the $v_x$-axis.
- Worked derivation on the left:
  $$v(t) = v_0 + \int_0^t a(t)\,dt$$
  $$= 10\text{ m/s} + \int_0^t (2 - 0.1 \cdot t)\,dt$$
  $$\boxed{v(t) = 10\text{ m/s} + 2t - 0.1 \cdot \frac{1}{2} t^2}$$

---

## Slide 34: Hastighed via integration af ikke-konstant acceleration

- **$a(t)$ – integrér direkte mht. tiden:**
  $$\frac{dv}{dt} = a(t) \Rightarrow v(t) = v_0 + \int_0^t a(t)\,dt$$

- **$a(v)$ – separation af de variable:**
  $$\frac{dv}{dt} = a(v) \Rightarrow \int_{v_0}^v \frac{1}{a(v)}\,dv = t$$

- **$a(x)$ – omskriv og foretag separation:**
  $$\frac{dv}{dt} = a(x) \Rightarrow v^2 = v_0^2 + 2 \int_{x_0}^x a(x)\,dx$$

**Handwritten Notes:**
- Red underlines under `t` in $a(t)$, under `v` in $a(v)$, under `x` in $a(x)$, and under $v(t) = v_0 + \int_0^t a(t)\,dt$ (with a small downward arrow above the integral).
- The third formula is boxed in red (with an inner dashed box around $v^2 = v_0^2 + 2\int_{x_0}^x a(x)\,dx$) and a red arrow pointing below $a(x)$ labeled $\frac{dx}{dx}$.
- **Step-by-step derivation of the $a(x)$ formula (written to the right of a vertical dashed red divider):**
  $$\frac{dv}{dt} = a(x) \cdot \frac{dx}{dx}$$
  $$\underbrace{\frac{dx}{dt}}_{v} \cdot dv = a(x)\,dx$$
  $$\int_{v_0}^v v\,dv = \int_{x_0}^x a(x)\,dx$$
  $$\left[\frac{1}{2} v^2\right]_{v_0}^v = \int_{x_0}^x a(x)\,dx$$
  $$\frac{1}{2}\left(v^2 - v_0^2\right) = \int_{x_0}^x a(x)\,dx$$
  *(A red arrow moves the factor $\frac{1}{2}$ from the left side to multiply the right side by $2$, yielding $v^2 = v_0^2 + 2\int_{x_0}^x a(x)\,dx$.)*

---

## Slide 35: Relevante formler (Opsummering)

*(Identical summary formula sheet to Slide 10, without handwritten annotations)*

### Konstant acceleration

| Equation | Contains |
| :--- | :--- |
| $v = v_0 + at$ | $v, a, t$; no $x$ |
| $x = x_0 + \frac{1}{2}(v_0 + v)t$ | $x, v, t$; no $a$ |
| $x = x_0 + v_0 t + \frac{1}{2}at^2$ | $x, a, t$; no $v$ |
| $v^2 = v_0^2 + 2a(x - x_0)$ | $x, v, a$; no $t$ |

### General acceleration

$$\frac{dv}{dt} = a \Rightarrow \quad v(t) = \int_0^t a(t)\,dt + v_0$$

$$\frac{dx}{dt} = v \Rightarrow \quad x(t) = \int_0^t v(t)\,dt + x_0$$

### Frit fald acceleration

$$v = v_0 - gt \quad (\text{positive upward})$$

$$y = y_0 + v_0 t - \frac{1}{2}gt^2 \quad (\text{positive upward})$$

---

## Slide 36: Top Large Language Models as of 2026

[Diagram: Graphic grid titled "Top Large Language Models as of 2026" displaying logos and names of six major LLMs in a 2×3 grid: Open AI, Claude, Gemini, Qwen, DeepSeek, Grok.]

---

## Slide 37: Eksempel — Hvilken kugle kommer først i mål? Og hvorfor?

**Hvilken kugle kommer først i mål? Og hvorfor?**

[Diagram: Same wooden two-track demonstration apparatus as Slide 9, with START sign on left, checkered flag on right, Track 1 (flat horizontal middle section) and Track 2 (dipped "rollercoaster" middle section).]

*(Countdown timer displayed on right: 5 min, 4 min, 3 min, 2 min, 1 min, Time!)*

---

## Slide 38: AI / Gemini Eksempel (Del 1: Konceptuel forklaring)

*(Screenshots of a Gemini conversation titled "Physics Puzzle: Which Ball Wins?")*

**User Prompt (with image of the two-track apparatus attached):**
> Please help me with this physics exercise and explain the result.
>
> In the attached figure is a track with two rolling balls from start to the flag pole. Ball one follows track 1 and ball two follows track two.
>
> Which ball reaches the flag pole first?

**Gemini Response:**
> This is a classic physics puzzle that often trips people up because our intuition tells us "the shortest distance is a straight line." While that's true for distance, it isn't always true for **time**.
>
> The winner is **Ball 2**.
>
> **Why Ball 2 Wins**
> Even though Track 2 is physically longer than Track 1, Ball 2 will reach the flag pole first. Here is the breakdown of why:
> - **Acceleration and Velocity:** At the start, both balls have the same potential energy. However, Ball 2 immediately drops to a lower elevation. As it descends, it converts that potential energy into **kinetic energy** (speed).
> - **The "Speed Boost":** For the entire middle section of the race, Ball 2 is traveling at a significantly higher velocity than Ball 1.
> - **The Trade-off:** While Ball 2 has to "climb" back up at the end—which slows it back down to the same final speed as Ball 1—the time it gained by zooming through the lower section more than compensates for the extra distance it traveled.
>
> **The Physics Logic**
> Think of it in terms of **Average Speed**:
> 1. **Ball 1** maintains a constant, relatively slow speed across the flat track.
> 2. **Ball 2** spends the majority of the trip moving much faster than Ball 1.
> 3. Because $\text{Time} = \frac{\text{Distance}}{\text{Velocity}}$, the massive increase in $\text{Velocity}$ for Ball 2 reduces the $\text{Time}$ more than the slight increase in $\text{Distance}$ adds to it.
>
> **Fun Fact:** This concept is related to the **Brachistochrone curve**, which is the path of "fastest descent" between two points. It's almost never a straight line!
>
> Would you like to see the mathematical formula (using conservation of energy) to see exactly how much faster Ball 2 is moving in that lower section?

**User Follow-up:**
> yes

**Handwritten Notes:**
- Red line traced along Track 2 in the attached thumbnail.
- Red underlines under `Ball 2`, `Ball 2 immediately`, `lower elevation`, `descends`, `potential`, `kinetic energy`, `Speed Boost`, `Ball 1`, `Ball 2`, and a red box drawn around `Brachistochrone curve`.

---

## Slide 39: AI / Gemini Eksempel (Del 2: Energibevarelse)

*(Continuation of the Gemini conversation)*

**Gemini Response:**
> To see exactly why Ball 2 wins, we can look at the **Law of Conservation of Energy**.
>
> Assuming both balls start with the same initial velocity ($v_1$) at the top of the track, let's look at what happens when Ball 2 drops into the dip.
>
> **1. Conservation of Energy**
> As Ball 2 goes down the slope, its **potential energy ($PE$)** is converted into **kinetic energy ($KE$)**. If we define the depth of the dip as $h$, the energy equation for Ball 2 at the bottom of the dip is:
> $$\frac{1}{2} m v_1^2 + mgh = \frac{1}{2} m v_2^2$$
> Where:
> - $m$ is the mass of the ball.
> - $v_1$ is the velocity on the high track.
> - $v_2$ is the velocity in the dip.
> - $g$ is the acceleration due to gravity ($9.81\text{ m/s}^2$).
>
> **2. Solving for the New Speed**
> If we cancel out the mass ($m$) and solve for the velocity of Ball 2 ($v_2$), we get:
> $$v_2 = \sqrt{v_1^2 + 2gh}$$
> Because $2gh$ is a positive value, $v_2$ **must** be greater than $v_1$.
>
> **3. Why the Time Difference Wins**
> While Ball 2 has to travel a slightly longer distance (the two diagonal slopes), velocity is the dominant factor.
> - **Ball 1** travels distance $d$ at velocity $v_1$.
> - **Ball 2** travels distance $d + \Delta d$ at velocity $v_2$.
>
> In physics, the "gain" in speed from the $2gh$ term is usually much larger than the "loss" from the extra distance added by the slopes. This allows Ball 2 to finish the "long" path in a shorter amount of time than Ball 1 takes to finish the "short" path.
>
> **A Small Technical Note (Rotational Energy)**
> Since these are **rolling** balls and not sliding blocks, some of that potential energy also goes into **rotational kinetic energy**. The formula changes slightly to account for the moment of inertia, but the result remains the same: the ball at the lower elevation is always moving faster than the ball at the higher elevation.
>
> Would you like to see how the moment of inertia changes the calculation for a solid sphere versus a hollow one?

**Handwritten Notes:**
- On the track thumbnail: red vertical dimension mark labeled `h` showing the depth of the dip.
- Red underlines under `potential energy` and `kinetic energy`.
- Red box drawn around $\frac{1}{2}mv_1^2 + mgh = \frac{1}{2}mv_2^2$, with red arrows pointing to $\frac{1}{2}mv_1^2$ and $mgh$, and a long curved red arrow connecting the boxed conservation equation down to $v_2 = \sqrt{v_1^2 + 2gh}$.

---

## Slide 40: AI / Gemini Eksempel (Del 3: Hastigheds- og accelerationsgrafer)

*(Continuation of the Gemini conversation)*

**User Follow-up Prompt:**
> can you plot the acceleration and velocity curve for the two balls

[Diagram: Two stacked matplotlib plots generated by Gemini for Ball 1 (blue) and Ball 2 (orange) vs. Time (s) from $t = 0$ to $\approx 6.5\text{ s}$:
1. **Top plot — Velocity vs Time** ($v\text{ (m/s)}$ from $0.0$ to $3.3$ vs. $t\text{ (s)}$ from $0$ to $6.5$):
   - Both balls accelerate identically down the initial ramp from $t = 0$ to $t \approx 1\text{ s}$, reaching $v \approx 1.7\text{ m/s}$.
   - **Ball 1 (blue)** remains at constant velocity $v \approx 1.7\text{ m/s}$ until reaching the finish at $t \approx 6.4\text{ s}$.
   - **Ball 2 (orange)** accelerates down into the dip between $t \approx 1.7\text{ s}$ and $t \approx 2.1\text{ s}$ up to $v \approx 3.15\text{ m/s}$, maintains this high speed until $t \approx 3.4\text{ s}$, decelerates climbing back up between $t \approx 3.4\text{ s}$ and $t \approx 3.9\text{ s}$ back down to $v \approx 1.7\text{ m/s}$, and finishes earlier at $t \approx 5.1\text{ s}$.
2. **Bottom plot — Acceleration vs Time** ($a\text{ (m/s}^2)$ from $-4.5$ to $+4.5$ vs. $t\text{ (s)}$ from $0$ to $6.5$):
   - Both balls experience positive acceleration $\approx +2\text{ m/s}^2$ on the initial ramp ($t \in [0, 1]\text{ s}$), then $a = 0$.
   - **Ball 1 (blue)** stays at $a = 0$ for the remainder of the flat track.
   - **Ball 2 (orange)** exhibits a strong positive acceleration peak ($\approx +4.2\text{ m/s}^2$) around $t \approx 1.9\text{ s}$ (going down into the dip), $a = 0$ across the flat valley, and a symmetric negative acceleration trough ($\approx -4.2\text{ m/s}^2$) around $t \approx 3.6\text{ s}$ (climbing out of the dip), then $a = 0$ to the finish.]

**Handwritten Notes:**
- Red underlines under `acceleration` and `velocity` in the prompt.
- On the track thumbnail: red circles highlighting the downward slope into the dip and the upward slope out of the dip.
- On the Velocity vs Time plot: red dot at the start, red highlights along the acceleration ramp, the climb to peak velocity, and the high-velocity plateau; red `t` added at the right end of the time axis.
- On the Acceleration vs Time plot: red traces highlighting the initial ramp acceleration, the positive peak (dip entry), and a red circle around the negative trough (dip exit).

---

## Slide 41: AI / Gemini Eksempel (Del 4: Python-kode og eksamenshjælpemidler)

*(Screenshot showing Gemini's "Vis kode" Python snippet alongside the DTU exam aid policy)*

**Python code shown in Gemini (`Vis kode <>`):**
```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.interpolate import interp1d
from scipy.integrate import cumtrapz

g = 9.81
factor = 5/7  # For a rolling solid sphere

def get_track_data(name, x_points, y_points):
    x = np.linspace(0, 10, 1000)
    # Using a smooth interpolation for the track to avoid discontinuities in acce...
    # Using cubic interpolation or similar
    from scipy.interpolate import pchip_interpolate
    y = pchip_interpolate(x_points, y_points, x)
    # y' for slope
```

**DTU Kursusbeskrivelse (bottom left):**
- **Hjælpemidler:** Alle hjælpemidler - uden adgang til internettet

---

## Slide 42: Eksempel: Hvilken kugle kommer først i mål? (Konklusion)

Lad os se på accelerationerne og hastighederne...

[Diagram: Track apparatus photograph aligned vertically above two schematic plots of $a_x(x)$ and $v_x(x)$ as functions of horizontal position $x$:
- **Track 1 (top plot):** $a_x(x)$ (green) is constant positive on the initial ramp, then drops to $0$ for the rest of the track. $v_x(x)$ (blue) increases on the initial ramp and then stays constant until the finish.
- **Track 2 (bottom plot):** $a_x(x)$ (red) is constant positive on the initial ramp, $0$ on the short upper flat section, positive on the downward slope into the dip, $0$ along the bottom of the dip, negative on the upward slope out of the dip, and $0$ on the final flat section. $v_x(x)$ (orange) increases on the initial ramp, stays equal to Ball 1 on the short flat section, increases to a higher plateau in the dip, and decreases back to the same speed as Ball 1 after climbing out.
- The entire dip region (from entry slope through bottom valley to exit slope) is shaded light blue across both plots, with a callout box inside:]

> Kugle 2 er hurtigere i hele dette interval.
> På resten af turen er de lige hurtige.
> $\rightarrow$ Kugle 2 kommer først!

---

## Slide 43: Vevox Quiz — Hvad er udfordringen ved brug af Large Language Models (LLMs)? (Spørgsmål)

**Vevox Poll** (`vevox.app`, ID: `116-963-185`, Question slide)

Hvad er udfordringen ved brug af Large Language Models (LLMs) ?

- Hallucinationer og nøjagtighed
- Høje omkostninger og ressourcer
- Databeskyttelse og sikkerhed
- Bias
- Vidensafskæringer
- Kontekstuel forståelse

[Diagram: Four-quadrant graphic displaying logos of Gemini, Claude, ChatGPT, and deepseek, with a Vevox QR code below.]

---

## Slide 44: Vevox Quiz — Hvad er udfordringen ved brug af Large Language Models (LLMs)? (Resultater)

**Vevox Poll Results** (155 responses, multiple selections allowed):
- Hallucinationer og nøjagtighed: **80%**
- Høje omkostninger og ressourcer: **70.32%**
- Databeskyttelse og sikkerhed: **69.03%**
- Bias: **71.61%**
- Vidensafskæringer: **69.68%**
- Kontekstuel forståelse: **81.94%**

**Handwritten Notes:**
In the four-quadrant LLM logo diagram, country of origin written in red beneath each logo:
- Gemini: `US`
- Claude: `US`
- ChatGPT: `US`
- deepseek: `China`

---

## Slide 45: Hvad tester eksamen?

*(Section divider slide)*

**Hvad tester eksamen?**

---

## Slide 46: Eksamen tester: Begrebsforståelse

**Spørgsmål 1**

En bil kører på en vandret, vej som vist i figuren. Bilens hastighedsvektor, $\vec{v}$, er vist på et bestemt sted på vejen. I den viste situation bremser bilen mens den kører. I figuren er desuden vist seks mulige retninger for bilens accelerationsvektor.

Hvilken retning peger accelerationsvektoren i?

- A) A
- B) B
- C) C
- **D) D** *(Correct answer — marked with green arrow; annotated: `2D bevægelse. [Uge 2] + Krafter. [Uge 5+6]`)*
- E) E
- F) F
- G) Ved ikke

[Diagram: Top-down curved road curving downward and to the right (clockwise curve). At a point along the curve, the velocity vector $\vec{v}$ points tangentially forward (down-right). Six dashed arrows originate from the car's position: A points tangentially backward (up-left), B points radially outward (up-right), C points forward-outward (right), D points inward and backward (down-left, highlighted in solid green as the correct total acceleration vector combining inward centripetal acceleration and backward tangential braking acceleration), E points radially inward (down-left, perpendicular to $\vec{v}$), and F points inward and forward (down-right).]

---

## Slide 47: Eksamen tester: Graf-forståelse

**Spørgsmål 1.**

En bold kastes i en parabelformet bane. Banen starter og slutter i samme højde. På figuren til højre er vist den kinetiske energi som funktion af tiden under kastet. Der er på figuren afmærket et interval $A$. Intervallet $A$ kan repræsentere

- A) Forskellen i potentiel energi fra start til slut.
- B) Forskellen i kinetisk energi fra start til slut.
- **C) Den maksimale potentielle energi** *(Correct answer — marked with green arrow; annotated: `Energibevarelse. [Uge 9]`)*
- D) Den maksimale kinetiske energi
- E) Ved ikke

[Diagram: Graph of kinetic energy $K$ (vertical axis) vs. time $t$ (horizontal axis). The curve is a symmetric U-shaped parabola starting at a high positive value $K_{\max}$ at $t = 0$, dipping to a positive minimum $K_{\min} > 0$ at the midpoint (peak of the trajectory), and returning to $K_{\max}$ at the end. A vertical double-headed arrow labeled $A$ spans from $K_{\min}$ up to the initial/final level $K_{\max}$ (representing $\Delta K = K_{\max} - K_{\min} = U_{\max}$ when $U = 0$ at launch height).]

---

## Slide 48: Eksamen tester: Beregningsfærdighed

**Spørgsmål 9.**

En bowlingkugle med radius $r = 10\text{ cm}$ og massen $m = 5.0\text{ kg}$ bliver sendt tilbage til spillerne af en flad rampe med en forhøjning for enden. Bowlingkuglen ruller uden at glide og har på det flade stykke hastigheden $v_1 = 4.0\text{ m/s}$.

[Diagram: Side-view schematic of a bowling ball rolling to the right on a flat lower track with speed $v_1$ (clockwise rotation arrow inside the ball), then rolling up a smooth curved ramp of vertical height $h$ onto a flat elevated track where it continues to the right with speed $v_2$.]

Hvad er den kinetiske energi af bowlingkuglen inden den rammer forhøjningen?

- A) $16\text{ J}$
- B) $32\text{ J}$
- C) $40\text{ J}$
- **D) $56\text{ J}$** *(Correct answer — marked with green arrow; annotated: `Energi bevarelse [Uge 8] + Rotation [Uge 12+13].`)*
- E) $67\text{ J}$
- F) $72\text{ J}$
- G) $80\text{ J}$
- H) Ved ikke

---

## Slide 49: Eksamen tester: Metodekendskab

**Spørgsmål 3**

En kasse er placeret oven på en anden kasse. Den øverste kasse har massen, $m_1 = 3.00\text{ kg}$. Den nederste kasse har massen, $m_2 = 4.00\text{ kg}$. Den øverste kasse er fastgjort til en væg gennem en snor. Der trækkes med en konstant, vandret kraft, $F$, i den nederste kasse. Den statiske friktionskoefficient mellem de to kasser og mellem den nederste kasse og underlaget er $\mu_s = 0.800$.

Hvad er den største værdi af kraften, $F$, der kan tillades hvis den nederste kasse ikke må bevæge sig.

- A) $31.4\text{ N}$
- B) $54.9\text{ N}$
- C) $23.5\text{ N}$
- D) $78.4\text{ N}$
- E) Ved ikke

[Diagram: Side-view schematic of two stacked rectangular boxes resting on a horizontal floor next to a vertical wall on the left. The smaller upper box ($m_1$) is tied horizontally to the left wall by a taut string. A horizontal arrow pointing right labeled $F$ pulls on the larger lower box ($m_2$).]

**Spørgsmål 4 (fortsættelse af det foregående spørgsmål)**

Hvilke af følgende elementer har du brugt/vil du bruge i besvarelsen af det foregående spørgsmål?

- **A) Et kraftdiagram** *(marked with green arrow)*
- B) Energibevarelse
- **C) Newtons anden lov og/eller Newtons første lov** *(marked with green arrow)*
- **D) Newtons tredje lov** *(marked with green arrow)*
- E) Et koordinatsystem
- F) Ved ikke

*(Green annotation beside arrows: `Kræfter og Newtons love [Uge 5 & 6].`)*

---

## Slide 50: Regne øvelser

### DTU Learn Module Overview (`Kinematics 1D`)

- Read Chapter 3 in Volume 1 of the textbook.
- Study notebook on kinematics in 1D.
- Study notebook on numpy if you are not already familiar with it.

Sidebar items under **Spring $\rightarrow$ Kinematics 1D**:
- `Kinematics1D notebook`
- `Numpy notebook`
- `Problems_in_chapter_3_Physics`
- `Problems_in_chapter_3_answers_Physics`

### Jupyter notebooks (`Kinematics1D notebook (1)`)

**Examples of solution of kinematics 1D problems**

**Problem:**
A stone is thrown up in the air with initial velocity $v_1$. The stone is thrown from the height $h$ over the ground.
- a) How long time does it take for the stone to reach its highest point?
- b) How long time does it take for the stone to reach the ground?
- c) What is the velocity at time of impact with the ground?

For each problem we set up one or more symbolic equations in a general form, then substitute specific information in to the equation(s), and then we solve the equation(s). We print out the general solution(s), then select the proper solution (if there are more solutions).

```python
from sympy import symbols, Eq, solve, Rational
# Problem a
t, y1, y2, v1, v2, a, g, h = symbols('t,y_1,y_2,v_1,v_2,a,g,h')
eq = Eq(v2, v1 + a*t)
print('Equation:')
display(eq)
print('Equation after substitution:')
eq = eq.subs({a: -g, v2: 0})
display(eq)
sol = solve(eq, t)
print('Solution:')
display(sol)
print('Final solution:')
display(sol[0])
```

**Notebook output:**
- `Equation:` $v_2 = at + v_1$
- `Equation after substitution:` $0 = -gt + v_1$
- `Solution:` $[v_1 / g]$
- `Final solution:` $\frac{v_1}{g}$

### Problem sets (`Chapter 3 - Problems`, Physics, Page 1 of 13)

**Problem 1.**

A researcher study wild wolves in Jutland. A certain wolf is captured and equipped with a GPS tracker, so that the researcher can follow the motion of the wolf. The graph below shows the velocity of the wolf as a function of time as it travels on a straight path through the woods.

[Diagram: Velocity-versus-time graph with vertical axis `hastighed, v` and horizontal axis `tid, t`. The curve starts at $v = 0$ at point $A$, rises through point $B$ to a positive maximum at point $C$, descends through point $D$, crosses the $t$-axis ($v = 0$) at point $E$, reaches a negative minimum at point $F$, rises through point $G$, and returns to $v = 0$ at point $H$.]

In which if the marked points (A-H) does the wolf not move?
- A) Only E
- B) A, E and H
- C) C and F
- D) None of the marked points, the wolf is constantly moving.
- E) Don't know

In which of the marked points (A-H) does the wolf not accelerate?
- A) Only E
- B) A, E and H
- C) C and F
- D) In all points, the wolf never accelerates
- E) Don't know
