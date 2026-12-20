---
title: "Lecture 5: Forces 1 (With Notes)"
source: "Slides/Lecture 5 - Forces 1 - with notes-2.pdf"
category: "slides/spring"
language: "da"
pages: 43
topics:
  - "Kinematik 1D & 2D (repetition)"
  - "Usikkerhed og eksperimenter (repetition)"
  - "Fem vigtige kræfter i mekanik (tyngdekraft, normalkraft, snorkraft, gnidningskraft, fjederkraft)"
  - "Komponenter af vektorer og resulterende kraft"
  - "Newtons første lov"
  - "Inertialsystemer og fiktive kræfter"
  - "Newtons anden lov"
  - "Newtons tredje lov (aktions-reaktionskraft-par)"
  - "Standardmetoden og kraftdiagrammer (free-body diagrams)"
  - "Eksempler: to kasser på skråplan, flaske på bardisk, Atwoods maskine, trissesystem, bjørneforanstaltning"
---

# Fysik PG 10060 — Forårs-forelæsning #5: Kræfter 1 (With Notes)

- **Kursus:** Fysik PG 10060 (DTU Fysik)
- **Forelæser:** Alexander Bagger, Lektor, DTU Fysik
- **Emne:** Kræfter 1 (Kap. 5)

---

## Slide 1: Titel / Forside

*(Title / Cover slide)*

**Fysik PG 10060**

**Forårs-forelæsning #5**
*Kræfter 1*

**Forelæser:**
Alexander Bagger,
Lektor, DTU Fysik

**Handwritten Notes:**
- `With Notes` (written in red in the center of the slide).

---

## Slide 2: Kursusoverblik og Dagens forelæsning

### Kursusoverblik

Overblik over forårets forelæsninger, **foreløbig** plan:

- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Usikkerhed
- Uge 4: Eksperimenter + Eksperiment 1
- **Uge 5: Kræfter 1 (Kap. 5) + Eksperiment 1** *(highlighted in yellow)*
- Uge 6: Kræfter 2 (Kap. 6)
- Uge 7: Bevægelsesligninger (Kap. 15)
- Uge 8: Arbejde Og Energi (Kap. 7) + Eksperiment 2
- Påske (30/3)
- Påske (6/4)
- Uge 9: Energibevarelse (Kap. 8) + Eksperiment 2
- Uge 10: Stød Og Impulsbevarelse (Kap. 9)
- Uge 11: Rotation 1 (Kap. 10)
- Uge 12: Rotation 2 (Kap. 11)
- Uge 13: Energitema 1

### Dagens forelæsning: Uge 5: Kræfter 1

[Diagram: Portrait of Sir Isaac Newton alongside a photograph of an open copy of his *Philosophiæ Naturalis Principia Mathematica*.]

- Fem vigtige kræfter i mekanik
- Newtons første lov
- Inertialsystem
- Newtons anden lov
- Newtons tredje lov
- Standardmetoden

**Handwritten Notes:**
- Red arrow pointing left (`←`) next to `Uge 5: Kræfter 1 (Kap. 5) + Eksperiment 1`.
- Red underline beneath `2` in `Uge 6: Kræfter 2 (Kap. 6)`.
- To the right of the agenda bullets:
  - `7 Q` (7 Vevox quiz questions)
  - `5 E` (5 worked examples)

---

## Slide 3: Repetition (Kinematik 1D): Relevante formler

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

## Slide 4: Repetition (Kinematik 2D): Relevante formler

### Projektilbevægelse (skrå kast)

[Diagram: Vertical coordinate axis labeled $y$ pointing upward, paired with a green downward arrow labeled $g$.]

**Affyring / Landing Horizontal:**

- **Tid:**
  $$T_{\text{tof}} = \frac{2 v_0 \sin(\theta_0)}{g}$$
- **Bane ligning:**
  $$y = \tan(\theta_0)\,x - \left[\frac{g}{2 v_0^2 \cos^2(\theta)}\right] x^2$$
- **Højeste punkt:**
  $$y = \frac{(v_0 \sin(\theta))^2}{2g}$$
- **Længde:**
  $$R = \frac{v_0^2 \sin(2\theta_0)}{g}$$

> **[Formula Verification Note]** In the slide's trajectory equation (*Bane ligning*) and maximum height equation (*Højeste punkt*), $\theta_0$ and $\theta$ are used interchangeably to denote the initial launch angle $\theta_0$: $y = \tan(\theta_0)\,x - \frac{g}{2 v_0^2 \cos^2(\theta_0)} x^2$ and $y_{\max} = \frac{(v_0 \sin\theta_0)^2}{2g}$.

**Generelt:**

$$x(t) = v_{0x} t$$

$$y(t) = v_{0y} t - \frac{1}{2}gt^2$$

$$v_x(t) = v_{0x}$$

$$v_y(t) = v_{0y} - gt$$

$$v_y^2 = v_{0y}^2 - 2g(y - y_0)$$

$$v^2 = v_0^2 - 2g(y - y_0)$$

$$y(x) = y_0 + \tan(\theta)\,x - \frac{g}{2 v_0^2 \cos^2(\theta)} x^2$$

> **[Formula Verification Note]** In the general equations above, $y(t) = v_{0y}t - \frac{1}{2}gt^2$ omits the initial height $y_0$ (implicitly $y_0 = 0$), whereas $y(x)$ includes $y_0$; with nonzero initial height, $y(t) = y_0 + v_{0y}t - \frac{1}{2}gt^2$.

### Cirkel bevægelse

$$v = \frac{2\pi r}{T}$$

$$a_c = \frac{v^2}{r}$$

$$a_T = \frac{d|\mathbf{v}|}{dt}$$

### Relativ bevægelse

$$\mathbf{v}_{PS} = \mathbf{v}_{PS'} + \mathbf{v}_{S'S}$$

$$\mathbf{a}_{PS} = \mathbf{a}_{PS'} + \mathbf{a}_{S'S}$$

### Trigonometriske formler

*(Heading only)*

---

## Slide 5: Repetition (Usikkerhed): Relevante formler

### Angivelse af usikkerhed

- $x$: bedste bud på størrelse
- $\delta x$: usikkerhed, positiv størrelse
- $x \pm \delta x$: absolut usikkerhed
- $\dfrac{\delta x}{|x|}$: relativ usikkerhed

### Måleserie

- Standardafgivelsen er $\delta x = \sqrt{\dfrac{\sum (\bar{x} - x_i)^2}{N - 1}}$ (målingerne er en stikprøve)
- Usikkerheden på gennemsnittet, $\bar{x}$, er $\delta \bar{x} = \dfrac{\delta x}{\sqrt{N}}$
  $\to$ standard deviation of the mean (SDOM).

### Normal fordeling

$$f(x) = \frac{1}{\sqrt{2\pi}\sigma} e^{-\frac{1}{2\sigma^2}(x - \mu)^2}$$

$$P(\mu - \delta x \le x \le \mu + \delta x) = 0.68$$

$$P(\mu - 2\delta x \le x \le \mu + 2\delta x) = 0.95$$

$$P(\mu - 3\delta x \le x \le \mu + 3\delta x) = 0.99$$

### Tilfældige og systematiske usikkerheder

$$\delta x = \sqrt{(\delta x_{\text{tilfældige}})^2 + (\delta x_{\text{systematiske}})^2}$$

### Beregninger med størrelser med usikkerhed

**Beregn $z = x \pm y$:**

- Uafhængige usikkerheder: $z \pm \delta z = x \pm y \pm \sqrt{\delta x^2 + \delta y^2}$
- Afhængige usikkerheder: $z \pm \delta z = x \pm y \pm \delta x + \delta y$

> **[Formula Verification Note]** For dependent uncertainties in $z = x \pm y$, parentheses are omitted on the slide; the uncertainty adds as $\delta z = \delta x + \delta y$, i.e., $z \pm \delta z = (x \pm y) \pm (\delta x + \delta y)$.

**Beregn $z = x \cdot y$:**

- Uafhængige usikkerheder (relativ): $\dfrac{\delta z}{|z|} = \sqrt{\left(\dfrac{\delta x}{|x|}\right)^2 + \left(\dfrac{\delta x}{|x|}\right)^2}$
- Afhængige usikkerheder (relativ): $\dfrac{\delta z}{|z|} = \dfrac{\delta x}{|x|} + \dfrac{\delta y}{|y|}$

> **[Formula Verification Note]** The slide contains a typographical error in the independent-uncertainty formula for $z = x \cdot y$, repeating $\left(\frac{\delta x}{|x|}\right)^2$ twice. The standard formula is:
> $$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta y}{|y|}\right)^2}$$

**Fejlophobningsloven:**

$$z = f(x, y), \quad x \pm \delta x, \quad y \pm \delta y$$

- Uafhængige usikkerheder: $\delta z = \sqrt{\left(\dfrac{\partial f}{\partial x}\,\delta x\right)^2 + \left(\dfrac{\partial f}{\partial y}\,\delta y\right)^2}$
- Afhængige usikkerheder: $\delta z = \left|\dfrac{\partial f}{\partial x}\right|\delta x + \left|\dfrac{\partial f}{\partial y}\right|\delta y$

---

## Slide 6: Repetition (Eksperimenter): Relevante formler

### Standard score

$$\text{std}_{\text{score}} = \frac{x - \bar{x}}{\delta x}$$

- $\text{std}_{\text{score}} < 2$: *Good*
- $2 < \text{std}_{\text{score}} < 3$: *Grey zone*
- $3 < \text{std}_{\text{score}}$: *reject*

### Sammenligning af to målinger

$$\text{std}_{\text{score}} = \frac{|z|}{\delta z}$$

$$z = x - y$$

$$\delta z = \sqrt{\delta x^2 + \delta y^2}$$

### Naturlige skalaer

- $\mu = m$ (masse)
- $\lambda = l$ (længde)
- $\tau = \sqrt{l/g}$ (tidsdimensionen)
- $\alpha = \lambda/\tau^2 = l/(l/g)$ (acceleration)

### Dimensionsmatricen

**Model:** $t = f(m, g, h, k)$

| | $m$ | $g$ | $h$ | $k$ |
| :--- | :---: | :---: | :---: | :---: |
| $\text{M}$ | $1$ | $0$ | $0$ | $1$ |
| $\text{L}$ | $0$ | $1$ | $1$ | $0$ |
| $\text{T}$ | $0$ | $-2$ | $0$ | $-1$ |

### Dimensionsløs formulering af modellen

- **Model:** $v_2 = f(v_1, a, x)$
- **Dimensionsløs formulering af modellen:**
  $$\frac{v_2}{v_1} = F\left(\frac{ax}{v_1^2}\right)$$

---

## Slide 7: Vevox Quiz 1 (Question)

**Hvilke af disse kræfter er virkelige kræfter?**

- $m \cdot a$ *(written as `m * a`)*
- Normalkraften
- Den resulterende kraft
- Centrifugalkaften *(sic)*

*(Vevox question slide, ID: 124-779-283, all bars at 0%.)*

---

## Slide 8: Vevox Quiz 1 (Results)

**Hvilke af disse kræfter er virkelige kræfter?**

| Option | Votes | Correct? |
| :--- | :---: | :---: |
| `m * a` | 76.7% | Incorrect (`÷`) |
| **Normalkraften** | **85.44%** | **Correct (`✓`)** |
| Den resulterende kraft | 51.46% | Incorrect (`÷`) |
| Centrifugalkaften *(sic)* | 43.69% | Incorrect (`÷`) |

**Handwritten Notes:**
- Red `÷` (wrong) next to `m * a`, `Den resulterende kraft`, and `Centrifugalkaften`.
- Red checkmark `✓` next to `Normalkraften`, with `85.44%` underlined in red.
- Red arrow from `Den resulterende kraft` pointing to $\sum F$.
- Red arrow from `Centrifugalkaften` pointing to `Fiktiv kraft`.

---

## Slide 9: Relevante formler

### Newtons love:

- **N1:**
  $$\sum F = 0 \Longrightarrow v = \text{konstant}$$
- **N2:**
  $$\sum F = ma$$
- **N3:**
  $$\overrightarrow{F_{AB}} = -\overrightarrow{F_{BA}}$$

### Fem vigtige kræfter i mekanik

1. **Tyngdekraft:** $\vec{w} = \vec{F}_g = m\vec{g}$
   [Diagram: Orange block with a black center dot and a downward pink arrow labeled $\vec{w}$.]
2. **Normalkraft:**
   [Diagram: Two sub-illustrations — left: orange block on a horizontal surface with upward pink normal vector $\vec{n}$ perpendicular to the surface; right: orange block on an inclined plane with pink normal vector $\vec{n}$ perpendicular to the inclined surface.]
3. **Snorkraft:**
   [Diagram: Hand pulling a string attached to an orange block on a horizontal surface, with pink tension arrow $\vec{T}$ pointing up-left along the string.]
4. **Gnidningskraft:**
   [Diagram: Orange block on a horizontal surface with upward normal force $\vec{n}$ and horizontal leftward friction force $\vec{f}$ parallel to the surface.]
5. **Fjederkraft:**
   [Diagram: Horizontal coiled spring attached to a fixed anchor on the left and a block on a horizontal surface on the right.]

- **Enheden for kraft:** $\text{N} = \text{kg}\cdot\text{m/s}^2$

**Handwritten Notes:**
- Red underlines under `N1`, `N2`, `ma`, and `Fjederkraft`.
- On **Normalkraft** diagrams: red dashed perpendicular normal lines drawn through both blocks, with red right-angle marks at the horizontal and inclined surfaces.
- On **Snorkraft** diagram: `,` $\bar{S}$ added in red next to $\vec{T}$ (Danish notation $\vec{S}$ / $\bar{S}$ for *snorkraft*).

---

## Slide 10: Tyngdekraft

[Diagram: Orange block with a center dot and a downward pink force vector arrow.]

$$F_g = m\vec{g}$$

$$\vec{w} = m\vec{g}$$

Kaldes også "vægt"

> **[Formula Verification Note]** The slide omits the vector arrow on $F_g$ in $F_g = m\vec{g}$; in vector form it is $\vec{F}_g = m\vec{g}$ (or in magnitude $F_g = mg$).

**Handwritten Notes:**
- Red dot in the center of the block; red underlines beneath $F_g$ and $\vec{w}$ (and a small red dot under $m$).
- Below the equations:
  $$g = 9{,}8\text{ m/s}^2$$
  $$g_{\text{DTU}} = 9{,}8155\text{ m/s}^2$$

---

## Slide 11: Normalkraft

[Diagram: Two illustrations of an orange block — left: resting on a horizontal surface with upward normal force vector $\vec{n}$; right: resting on a downward-sloping inclined plane with normal force vector $\vec{n}$ pointing up-right perpendicular to the surface.]

Virker **vinkelret** *(underlined)* på underlaget

**Handwritten Notes:**
- Red dashed lines drawn along the normal direction through the center of both blocks, with red right-angle symbols showing the $90^\circ$ angle between $\vec{n}$ and the supporting surface.
- Small red upward tick beneath the inclined surface on the right.

---

## Slide 12: Snorkraft

[Diagram (top): A hand pulling a string attached to an orange block on a horizontal surface, with pink vector arrow $\vec{T}$ directed up-left along the string.]

[Diagram (bottom): Block $A$ resting on a horizontal table, connected by a horizontal string passing over a pulley clamped to the right edge of the table to a hanging block $B$.]

**Handwritten Notes:**
- Top diagram: `,` $\bar{S}$ added in red next to $\vec{T}$.
- Bottom diagram:
  - `(1)` written above block $A$, and `(2)` written to the right of block $B$.
  - Red tension arrow labeled $S$ pointing right along the horizontal string pulling block $A$.
  - Red tension arrow labeled $S$ pointing up along the vertical string pulling block $B$.
  - Red line pointing to the string with text:
    $$\text{Snoren er ideel:} \begin{cases} \text{Masseløs} \\ \text{bøjelig} \\ \text{udstrakt} \end{cases}$$
  - Red arrow pointing to the pulley with text: `Trisse er masseløs`.

---

## Slide 13: Komponenter af en vektor

[Diagram (top): A person walking up an inclined plane pulling a crate with a rope at an angle above the incline. Origin $O$ is at the crate's attachment point; $x$-axis lies along the incline upward, $y$-axis is perpendicular to the incline. Rope force $\vec{F}$ is decomposed into components $F_x$ (along $x$) and $F_y$ (along $y$).]

[Diagram (bottom): Two equivalent depictions of a force on a horizontal block — (a) A single hand pulling at angle $\theta$ above the horizontal $x$-axis with force $\vec{F}$, decomposed via a dotted rectangle into $\vec{F}_x$ along $x$ and $\vec{F}_y$ along $y$; (b) Two separate hands pulling directly along the $x$- and $y$-axes with $\vec{F}_x$ and $\vec{F}_y$ simultaneously.]

**Handwritten Notes:**
- Top diagram: $\vec{F}$ circled in red; red dashed extensions along the $x$- and $y$-axes and a small red curl on the $\vec{F}$ arrow.
- Bottom-left diagram (a): $\vec{F}$ and $\vec{F}_y$ circled in red, red right-angle square at bottom-right corner of the component rectangle, small red arrow pointing up at $\vec{F}_x$, and red arrow from the left pointing to $\vec{F}_y$. On the orange block: red line at the surface, upward red arrow and downward red arrow sketched on the block.
- Handwritten formulas at bottom left:
  $$F_y = F \cdot \sin\theta$$
  $$F_x = F \cos\theta$$

---

## Slide 14: Resulterende kraft: Summen af kræfter

[Diagram: (a) A sphere pulled by two ropes with blue force vectors $\vec{F}_1$ (pointing up-right) and $\vec{F}_2$ (pointing down-right). (b) Parallelogram / vector-addition diagram showing $\vec{F}_1$ and $\vec{F}_2$ originating from the same point, with the magenta resultant vector $\vec{F}_{\text{net}}$ along the diagonal.]

**Handwritten Notes:**
- Red underlines beneath $\vec{F}_1$ and $\vec{F}_2$ in (a).
- Red arrow from the center of the sphere pointing right to the equation:
  $$\bar{F}_{\text{net}} = \bar{F}_{\text{res}} = \bar{F}_1 + \bar{F}_2$$
  *(using overbar vector notation $\bar{F}$ for $\vec{F}$).*
- Red dashed vector copy of $\vec{F}_2$ traced along the upper-right side of the parallelogram in (b) to illustrate head-to-tail addition ($\vec{F}_1 + \vec{F}_2 = \vec{F}_{\text{net}}$).

---

## Slide 15: Vevox Quiz 2 (Question)

En elevator løftes med konstant fart af et stålkabel fæstnet til en elektrisk motor. Der er ingen luftmodstand eller gnidning mellem elevatoren og elevatorskaktens vægge. Den opadrettede kraft fra kablet på elevatoren er?

[Diagram: An orange box labeled "Elevator" suspended by a vertical black line labeled "Cable" wound around a circular pulley labeled "Motor". A green upward arrow beside the cable is labeled $v$.]

- **A.** Større end tyngdekaften *(sic)* på elevatoren.
- **B.** Lig med tyngdekaften *(sic)* på elevatoren.
- *(C.)* Mindre end tyngdekaften *(sic)* på elevatoren.
- *(D.)* Ingen af ovennævnte - det afhænger af elevatorens fart.

*(Vevox question slide, ID: 124-779-283, all bars at 0%.)*

---

## Slide 16: Vevox Quiz 2 (Results)

En elevator løftes med konstant fart af et stålkabel fæstnet til en elektrisk motor. Der er ingen luftmodstand eller gnidning mellem elevatoren og elevatorskaktens vægge. Den opadrettede kraft fra kablet på elevatoren er?

| Option | Votes | Correct? |
| :--- | :---: | :---: |
| A. Større end tyngdekaften på elevatoren. | 40.54% | Incorrect (`÷`) |
| **B. Lig med tyngdekaften på elevatoren.** | **58.56%** | **Correct (`✓`)** |
| Mindre end tyngdekaften på elevatoren. | 0% | Incorrect (`÷`) |
| Ingen af ovennævnte - det afhænger af elevatorens fart. | 2.7% | Incorrect (`÷`) |

**Handwritten Notes:**
- `konstant fart` boxed in red in the question prompt.
- Red checkmark `✓` next to option B; red `÷` next to options A, C, and D.
- On the diagram:
  - Red upward arrow along the cable labeled $S$.
  - Red downward arrow from the elevator's center labeled $F_g = m \cdot g$.
  - Red upward coordinate axis arrow to the right labeled $y$.
- Below the diagram:
  $$\text{N I:} \quad 0 = S - mg$$

---

## Slide 17: Newtons første lov

$$\boxed{\sum \vec{F} = \vec{0} \Longleftrightarrow \vec{v} = \overrightarrow{\text{konst}}}$$

[Diagram (b): Top-down view of an orange puck on a smooth horizontal surface being pushed simultaneously from the left by $\vec{F}_1$ and from the right by $\vec{F}_2$ (equal and opposite forces from two curved guides/sticks), with label $\sum \vec{F} = 0$, $\vec{a} = 0$.]

**Handwritten Notes:**
- Red underlines beneath $\vec{0}$ and $\vec{v}$ in the boxed law.
- To the right of the boxed law: $(\text{inkl. } \bar{0})$ (i.e., including $\vec{v} = \vec{0}$).
- To the right of diagram (b): `N I`.

---

## Slide 18: Inertialsystemer (Accelerating Train)

**Inertialsystem** = et koordinatsystem hvor Newtons 1. lov gælder.

- **Sort** = inertialsystem (sidder fast på skinnerne)
- **Orange** = *ikke* inertialsystem (følger med accelererende tog)

[Diagram (a): Four snapshots at $t = 0$, $t = \Delta t$, $t = 2\Delta t$, $t = 3\Delta t$ of a person on roller skates standing inside a railcar on tracks. Caption at top: "Initially, you and the vehicle are at rest." At $t = 0$, $\vec{v} = \mathbf{0}$ and the car begins accelerating to the right with constant $\vec{a}$ (orange arrow). A black coordinate system is fixed to the tracks; an orange coordinate system moves with the railcar. As $t$ increases, the railcar moves right with increasing $\vec{v}$ (green arrow) while the skater remains stationary relative to the tracks (thus moving toward the back of the car). Caption at bottom: "You tend to remain at rest as the vehicle accelerates around you."]

---

## Slide 19: Inertialsystemer (Turning Train)

**Inertialsystem** = et koordinatsystem hvor Newtons 1. lov gælder.

- **Sort** = inertialsystem (sidder fast på skinnerne)
- **Orange** *(printed in green text)* = *ikke* inertialsystem (følger med accelererende tog)
- Du vil føle en udad rette *(sic)* **fiktiv** *(underlined)* centrifugal kraft

[Diagram (c): Top-down view at $t = 0$, $t = \Delta t$, $t = 2\Delta t$ of a railcar rounding a turn to the left (downward-left in the image) at constant speed, with centripetal acceleration $\vec{a}$ pointing inward toward the center of the turn and velocity $\vec{v}$ tangent to the track. Caption at top: "The vehicle rounds a turn at constant speed." Black coordinate axes are fixed to the ground; orange coordinate axes rotate/move with the railcar. The skater on roller skates moves in a straight line relative to the ground and hits the outer wall of the car. Caption at bottom: "You tend to continue moving in a straight line as the vehicle turns."]

**Handwritten Notes:**
- Red underline beneath `udad rette`.
- On diagram (c): a vertical red straight line is drawn straight downward through the skater's position across $t = 0$, $t = \Delta t$, and $t = 2\Delta t$ (highlighting the inertial straight-line path), with a red arrow pointing to the skater at $t = 0$ and red highlights along the fixed black axes at $t = \Delta t$.

---

## Slide 20: Vevox Quiz 3 (Question)

Fra vejsiden observere *(sic)* du en lastbil der kører forbi dig med konstant hastighed. Det følger at:

[Diagram: Photograph of a semi-truck driving along a highway.]

- **A.** Ingen kræfter virker på lastbilen.
- **B.** Den resulterende kraft er konstant og virker i bevægelsesretningen.
- **C.** Den resulterende kraft på lastbilen er nul.
- **D.** Den resulterende kraft på lastbilen er lig med dets vægt.

*(Vevox question slide, ID: 124-779-283, all bars at 0%.)*

---

## Slide 21: Vevox Quiz 3 (Results)

Fra vejsiden observere *(sic)* du en lastbil der kører forbi dig med konstant hastighed. Det følger at:

| Option | Votes | Correct? |
| :--- | :---: | :---: |
| A. Ingen kræfter virker på lastbilen. | 0.83% | — |
| B. Den resulterende kraft er konstant og virker i bevægelsesretningen. | 15.7% | — |
| **C. Den resulterende kraft på lastbilen er nul.** | **86.78%** | **Correct (`✓`)** |
| D. Den resulterende kraft på lastbilen er lig med dets vægt. | 3.31% | — |

**Handwritten Notes:**
- `konstant hastighed.` boxed in red, followed by $\text{N I}: F_{\text{res}} = 0$.
- Red underline under `kraft er konstant` in option B.
- Red checkmark `✓` next to option C (`86.78%`).
- Below the options: a long right-pointing red arrow labeled $v$, with $F_{\text{res}} > 0$ written below it (showing why option B would cause acceleration rather than constant velocity).

---

## Slide 22: På vej mod Newtons anden lov

[Diagram: Three sequential strobe-like strips (a), (b), (c) showing an orange puck sliding to the right on a frictionless surface:
- **(a)** Five positions with identical rightward green velocity arrows $\vec{v}$ and label $\sum \vec{F} = 0$, $\vec{a} = 0$.
- **(b)** A hand continuously pushes the puck to the right with constant rightward net force $\sum \vec{F}$ (pink arrow) and constant rightward acceleration $\vec{a}$ (orange arrow); the green rightward velocity arrow $\vec{v}$ grows longer from left to right.
- **(c)** A hand pushes the puck to the left (opposing motion) with constant leftward net force $\sum \vec{F}$ (pink arrow) and leftward acceleration $\vec{a}$ (orange arrow); the green rightward velocity arrow $\vec{v}$ shrinks from left to right.]

**Handwritten Notes:**
- Next to (a): `N I`.
- Next to (b): `accelerer (N II)` (with the first and last $\vec{v}$ vectors circled in red to emphasize increasing velocity).
- Next to (c): `Bremse (N II)` (with the first and last $\vec{v}$ vectors circled in red to emphasize decreasing velocity).

---

## Slide 23: Masse og kraft

[Diagram (left column — varying force on fixed mass $m$ along $x$-axis using a spring scale):
- **(a)** Mass $m$ pulled with $\sum \vec{F} = \vec{F}_1$ produces acceleration $\vec{a}$.
- **(b)** Mass $m$ pulled with $\sum \vec{F} = 2\vec{F}_1$ produces acceleration $2\vec{a}$.
- **(c)** Mass $m$ pulled with $\sum \vec{F} = \frac{1}{2}\vec{F}_1$ produces acceleration $\frac{\vec{a}}{2}$.]

[Diagram (right column — fixed net force $\sum \vec{F}$ on varying mass along $x$-axis):
- **(a)** Mass $m_1$ pulled by $\sum \vec{F}$ has large acceleration $\vec{a}_1$.
- **(b)** Larger mass $m_2$ pulled by the same $\sum \vec{F}$ has smaller acceleration $\vec{a}_2$.
- **(c)** Combined mass $m_1 + m_2$ pulled by the same $\sum \vec{F}$ has even smaller acceleration $\vec{a}_3$.]

**Handwritten Notes:**
- Above left (a): $F \propto a$.
- Left column: red dot under $m$ in (a); red underline under $2\vec{F}_1$ in (b); $\frac{\vec{a}}{2}$ circled in red and $\frac{1}{2}$ underlined in red in (c).
- Right column: $\sum \vec{F}$ circled in red in (a), (b), and (c); $\vec{a}_2$ circled in (b); $\vec{a}_3$ circled in (c).

---

## Slide 24: Newtons anden lov

$$\boxed{\sum \vec{F} = m\vec{a}}$$

- Arrow pointing to $\sum \vec{F}$: **Årsag**
- Arrow pointing to $m\vec{a}$: **Virkning**

**Komponentform:**

$$\sum F_x = m a_x$$

$$\sum F_y = m a_y$$

$$\sum F_z = m a_z$$

**Vigtige egenskaber:**

- Vektorligning
- $\sum \vec{F}$: Kun eksterne kræfter
- Kun for konstant $m$ (udvides senere)
- Kun gyldig i et inertialsystem (kan udvides)

**Handwritten Notes:**
- Red underlines beneath `konstant m`, `Kun`, and `inertialsystem`.

---

## Slide 25: Vevox Quiz 4 (Question)

Grafen til højre viser hastigheden af et legeme som funktion af tiden. Hvilke af graferne viser bedst den samlede kaft *(sic)* som funktion af tiden?

[Diagram (top right): Plot of $v_x$ versus $t$ (green curve). For the first interval, $v_x$ is positive and constant (horizontal line); in the middle interval, $v_x$ increases linearly with a constant positive slope; in the final interval, $v_x$ is again constant at a higher positive value (horizontal line).]

[Diagram (options — four plots of $\sum F_x$ versus $t$, red curves):
- **A.** Identical shape to $v_x(t)$: positive constant, then linear ramp up, then higher positive constant.
- **B.** Zero, then linear ramp up, then positive constant.
- **C.** Zero, then linear ramp up, then sudden vertical dashed drop back to zero, then zero.
- **D.** Zero, then vertical dashed step up to a positive constant plateau, then vertical dashed step back down to zero, then zero.]

- **A.**
- **B.**
- **C.**
- **D.**

*(Vevox question slide, ID: 124-779-283, all bars at 0%.)*

---

## Slide 26: Vevox Quiz 4 (Results)

Grafen til højre viser hastigheden af et legeme som funktion af tiden. Hvilke af graferne viser bedst den samlede kaft *(sic)* som funktion af tiden?

| Option | Votes | Correct? |
| :--- | :---: | :---: |
| A. | 1.85% | Incorrect (`÷`) |
| B. | 0.93% | Incorrect (`÷`) |
| C. | 7.41% | Incorrect |
| **D.** | **89.81%** | **Correct (`✓`)** |

**Handwritten Notes:**
- Red checkmark `✓` next to option D (`89.81%`).
- On the $v_x(t)$ graph:
  - Both flat horizontal segments highlighted in red, with arrow pointing to: $v_x = \text{konstant} \Rightarrow \sum F_x = 0$.
  - Arrow pointing from the middle linear ramp to: $\text{Lineær} \Rightarrow a_x > 0$.
- Below graphs A and B: red `÷`. Small red arrows on graphs B, C, and D marking the zero and nonzero segments to verify that only D matches $\sum F_x = 0 \to \text{const} > 0 \to 0$.

---

## Slide 27: Newtons tredje lov

$$\boxed{\vec{F}_{A \to B} = -\vec{F}_{B \to A}}$$

[Diagram: A foot/shoe labeled $A$ kicking a soccer ball labeled $B$. A pink force arrow $\vec{F}_{A \text{ på } B}$ points up-right on the ball, and an equal-length opposite pink force arrow $\vec{F}_{B \text{ på } A}$ points down-left on the shoe.]

**OBS!**
Aktions-reaktionskraft-parret virker på ***forskellige legemer***

**Handwritten Notes:**
- Red dot in the center of ball $B$.
- Red underline under $A$ in $\vec{F}_{A \text{ på } B}$, with $F_{AB}$ written beneath it and a long red arrow pointing up-right.
- Small red arrow beside $\vec{F}_{B \text{ på } A}$, with $F_{BA}$ written beneath it.
- Red underlines beneath `Aktions-reaktionskraft-parret` and `forskellige legemer`.

---

## Slide 28: Newtons tredje lov: æble på bord

[Diagram: Four panels showing an apple resting on a table above the Earth:
- **(a)** Forces acting on the apple: upward normal force $\vec{F}_{\text{bord på æble}}$ and downward gravitational force $\vec{F}_{\text{jord på æble}}$ (balanced on the same object — Newton's 1st law, NOT a 3rd-law pair).
- **(b)** Gravitational action-reaction pair between Earth and apple: downward $\vec{F}_{\text{jord på æble}}$ on the apple and upward $\vec{F}_{\text{æble på jord}}$ on the Earth, with printed equation $\vec{F}_{\text{æble på jord}} = -\vec{F}_{\text{jord på æble}}$.
- **(c)** Contact action-reaction pair between table and apple: upward $\vec{F}_{\text{bord på æble}}$ on the apple and downward $\vec{F}_{\text{æble på bord}}$ on the table, with printed equation $\vec{F}_{\text{æble på bord}} = -\vec{F}_{\text{bord på æble}}$.
- **(d)** Table removed: $\vec{F}_{\text{bord på æble}} = 0$ (dashed ghost arrow), leaving downward $\vec{F}_{\text{jord på æble}}$ accelerating the falling apple and upward $\vec{F}_{\text{æble på jord}}$ pulling on the Earth.]

**Handwritten Notes:**
- Under **(a)**:
  - Red arrows labeling $\vec{F}_{\text{bord på æble}}$ as $N$ and $\vec{F}_{\text{jord på æble}}$ as $F_g$.
  - `N I æble`
  - $F_{\text{res}} = F_N + F_g = 0$
- Under **(b)**:
  - `(b)` underlined in red; subscripts underlined.
  - `N III` *(underlined)*
  - $F_{\text{æj}} = -F_{\text{jæ}}$
- Under **(c)**:
  - Subscripts underlined.
  - `N III` *(underlined)*
  - $F_{\text{bæ}} = -F_{\text{æb}}$
- Under **(d)**:
  - Red arrow from $\vec{F}_{\text{jord på æble}}$ labeled `Tyngdekraft.`
  - Red arrow pointing right from the table labeled `Fjern bord`.
  - Below panel (d): `N 2`.

---

## Slide 29: Break

**Break**

10 min
9 min
8 min
7 min
6 min
5 min
4 min
3 min
2 min
1 min
Time!

---

## Slide 30: Hvordan gør man i praksis? Standardmetoden!

1. Tegn et kraftdiagram for **hvert** *(underlined)* legeme
2. Indfør koordinatsystem(er)
3. Opstil Newtons 1. lov/Newtons 2. lov i hhv. $x$ og $y$-retning for **hvert** *(underlined)* legeme
4. Kinematik/Geometrisk(e) bånd, f.eks., viden om acceleration eller cirkelbevægelse
5. Løs ligningerne
6. Kontrollér svaret

---

## Slide 31: Om at tegne et kraftdiagram

- God, stor figur
- Vælg hvilket legeme der betragtes
- Newton I og II gælder for det valgte legeme
- Kun kræfter på legemet!
- "Free-body diagram"

**Pas på!**
Kan du for hver kraft i et kraftdiagrammet *(sic)* for legemet svare på:
*- Hvilket andet legeme leverer denne kraft ?*

**Pas på!**
- Der er ingen "accelerationskraft" !
- Der er ingen "$m\mathbf{a}$ kraft" !
- Der er ingen separat "resulterende kraft"

---

## Slide 32: Eksempel — To kasser på et skråplan

[Diagram (top left): Block $A$ resting on top of block $B$ on an upward-sloping inclined plane; a string attached to block $A$ runs parallel up the incline to a vertical wall. A gray isolation loop is drawn around block $A$.]

[Diagram (bottom left): Same setup, with a gray isolation loop drawn around block $B$.]

**Handwritten Notes:**
- Bottom left: `Fig 5.32 i bog` *(underlined in red — OpenStax University Physics Vol. 1, Fig. 5.32)*.
- **Free-body diagram for block $A$ (top right):**
  - Condition written above: $\Sigma F = 0$.
  - [Diagram: Dot representing block $A$ with four red force vectors:
    - $T$: pointing up-right parallel to the incline (string tension).
    - $N_{BA}$ *(dashed-circled in red)*: pointing up-left perpendicular to the incline (normal force from $B$ on $A$).
    - $f_{BA}$ *(dashed-circled in red)*: pointing down-left parallel to the incline (friction from $B$ on $A$).
    - $w_A$: pointing straight down (weight of $A$).]
- Horizontal red dividing line separating the two analyses.
- **Free-body diagram for block $B$ (bottom right):**
  - Condition written above (boxed): $\boxed{\Sigma F = 0}$.
  - [Diagram: Dot representing block $B$ with tilted axes ($x$ up-right along incline, $y$ up-left perpendicular to incline) and five red force vectors:
    - $N_B$: pointing up-left perpendicular to the incline (normal force from incline on $B$).
    - $N_{AB}$: pointing down-right perpendicular to the incline (normal force from $A$ on $B$, Newton's 3rd law partner of $N_{BA}$).
    - $f_{AB}$ *(dashed-circled in red)*: pointing up-right along the incline (friction from $A$ on $B$, Newton's 3rd law partner of $f_{BA}$).
    - $f_B$: pointing up-right along the incline (friction from incline on $B$).
    - $w_B$: pointing straight down (weight of $B$).]

---

## Slide 33: Vevox Quiz 5 (Question)

En kraft $F$ påvirker en kasse med massen $m$. Hvilke af diagrammer resultere *(sic)* i den største horisontale accelleration *(sic)*?

[Diagram: Four panels showing a gray rectangular box on a horizontal surface pushed/pulled by a force arrow of magnitude $F$:
- **(1)** Horizontal rightward arrow $F$ pulling from the right face.
- **(2)** Slanted arrow $F$ pulling up-right from the top-right corner.
- **(3)** Horizontal rightward arrow $F$ pushing on the left face.
- **(4)** Slanted arrow $F$ pushing down-right onto the top-left corner.]

- **A.** 1 og 3
- **B.** 2
- **C.** 3
- **D.** 2 og 4

*(Vevox question slide, ID: 124-779-283, all bars at 0%.)*

---

## Slide 34: Vevox Quiz 5 (Results)

En kraft $F$ påvirker en kasse med massen $m$. Hvilke af diagrammer resultere *(sic)* i den største horisontale accelleration *(sic)*?

| Option | Votes | Correct? |
| :--- | :---: | :---: |
| **A. 1 og 3** | **81.55%** | **Correct (`✓`)** |
| B. 2 | 15.53% | — |
| C. 3 | 2.91% | — |
| D. 2 og 4 | 0% | — |

**Handwritten Notes:**
- Red checkmark `✓` next to option A (`1 og 3`, `81.55%`).
- Red horizontal bracket connecting diagrams (1) and (3) underneath, showing both deliver the full horizontal force $F_x = F$.
- On diagrams (2) and (4): red component triangles drawn to show that the horizontal component is smaller than $F$; on diagram (2), an additional red leftward arrow at the base and an upward-then-rightward sketch indicate the discussion of friction/vertical component (in the frictionless case assumed here, horizontal acceleration depends solely on $F_x$).

---

## Slide 35: Eksempel — Flaske på bardisk

**Bestem gnidningskraften**

[Diagram (top right): A bottle on a horizontal bar counter slides to the right along the $x$-axis starting at $x = 0$ with initial velocity $v_{0x}$ (rightward arrow) and comes to rest ($v_x = 0$) after sliding a distance $L$.]

**Handwritten Notes:**
- On the diagram:
  - Coordinate axes sketched in red to the left of the bottle: $x$ pointing right, $y$ pointing up.
  - Mass $m$ noted at top of bottle; $v_{0x}$ and $L$ dashed-circled; $v_x = 0$ boxed in red.
  - Free-body forces drawn on the initial bottle: upward normal force $N$, downward weight $mg$, leftward friction force $f$.
- Step-by-step derivation:
  $$\text{N I}(y): \quad 0 = N - mg \iff N = mg$$
  $$\text{N II}(x): \quad m \cdot a = -f$$
  $$\text{GB (konst. } a\text{):} \quad v_x^2 = v_{0x}^2 + 2a\Delta x$$
  $$0 = v_{0x}^2 + 2aL$$
  $$\iff a = -\frac{v_{0x}^2}{2L}$$
  $$f = -ma = -m\left(-\frac{v_{0x}^2}{2L}\right) = \underline{\underline{\frac{m v_{0x}^2}{2L}}}$$

---

## Slide 36: Vevox Quiz 6 (Question)

Et $10\text{ kg}$ lod hænger i en kraftmåler. Elevatoren bevæger sig og kraftmåleren viser $127\text{ N}$.

Hvad kan man sige om bevægelsesretningen?

[Diagram: A person standing inside an elevator cabin watching a fish/weight hanging from a circular spring scale attached to the ceiling of the elevator.]

- **A:** Elevatoren bevæger sig ned ad.
- **B:** Elevatoren bevæger sig op ad.
- **C:** Man kan ikke afgøre hvilken vej elevatoren bevæger sig
- **D:** Elevatoren står stille

*(Vevox question slide, ID: 124-779-283, all bars at 0%.)*

---

## Slide 37: Vevox Quiz 6 (Results)

Et $10\text{ kg}$ lod hænger i en kraftmåler. Elevatoren bevæger sig og kraftmåleren viser $127\text{ N}$.

Hvad kan man sige om bevægelsesretningen?

| Option | Votes | Correct? |
| :--- | :---: | :---: |
| A: Elevatoren bevæger sig ned ad. | 6.67% | Incorrect (`÷`) |
| B: Elevatoren bevæger sig op ad. | 78.1% | Incorrect (`÷`) |
| **C: Man kan ikke afgøre hvilken vej elevatoren bevæger sig** | **15.24%** | **Correct (`✓`)** |
| D: Elevatoren står stille | 0% | Incorrect (`÷`) |

**Handwritten Notes:**
- Red underlines beneath `10 kg` and `127` in the problem statement.
- Red checkmark `✓` next to option C (`15.24%`); red `÷` next to options A, B, and D.
- On the diagram:
  - Red upward tension arrow $S$ and downward weight arrow $mg$ drawn on the hanging mass.
  - Red upward coordinate axis $y$ and upward acceleration arrow $a$ to the right of the elevator.
- Calculation below the diagram:
  $$\text{N II}(y): \quad ma = S - mg$$
  $$= 127\text{ N} - 10\text{ kg} \cdot 9.8\text{ m/s}^2$$
  $$= 127\text{ N} - 98\text{ N} > 0$$
  `a er positiv.` *(Knowing $a > 0$ only tells us the acceleration is upward; the elevator could be moving upward and speeding up, or moving downward and slowing down.)*

---

## Slide 38: Eksempel — Atwoods maskine

**Bestem accelerationen af lodderne**

[Diagram (right): An Atwood's machine consisting of a ceiling-mounted pulley with a string hanging over it, supporting block $m$ on the left and a lower block $M$ on the right.]

**Handwritten Notes:**
- On the diagram:
  - Pulley labeled `masseløs`; string labeled `Ideel`.
  - Block $m$ labeled `(1)` with upward tension $S_1$ and downward weight $mg$.
  - Block $M$ labeled `(2)` with upward tension $S_2$ and downward weight $Mg$.
  - Upward coordinate axis $y$ drawn to the right.
- Boxed ideal-pulley/string relation:
  $$\boxed{S_1 = S_2}$$
- Step-by-step derivation:
  $$\text{N II}(y, 1): \quad m \cdot a = S_1 - mg$$
  $$\text{N II}(y, 2): \quad M \cdot (-a) = S_2 - M \cdot g$$
  Using $S_1 = S_2$:
  $$ma = S_1 - mg \quad (1)$$
  $$M(-a) = S_1 - Mg \quad (2)$$
  Subtracting $(1) - (2)$:
  $$ma - (-Ma) = \cancel{S_1} - mg - (\cancel{S_1} - Mg)$$
  $$a(m + M) = g(M - m)$$
  $$\boxed{a = \frac{(M - m)}{(m + M)} \cdot g}$$
- Limiting-case checks (with $m$ lightly struck out in the boxed formula to illustrate the $M \gg m$ limit):
  $$m = M \implies a = 0$$
  $$M \gg m \implies a \approx g$$

---

## Slide 39: Eksempel — Kasse trukket af lod via trisser

**Bestem accelerationen af loddet $m_1$**

[Diagram (right): Block $m_1$ rests on a frictionless horizontal table. A string attached to its right side passes horizontally over a fixed pulley clamped to the table edge, goes down and wraps around a movable pulley (from which block $m_2$ hangs via a second short vertical string), and then goes vertically up to a fixed hook on an overhead support.]

**Handwritten Notes:**
- On the diagram:
  - Block $m_1$ labeled `(1)` with coordinate axes ($x$ right, $y$ up), upward normal force $N$, downward weight $m_1 g$, rightward string tension $S_1$, and horizontal displacement $x_1$ marked above.
  - Block $m_2$ labeled `(2)` with downward coordinate axis $y$, upward tension $S_2$, downward weight $m_2 g$, and vertical displacement $\frac{1}{2}x_1$ marked to its left.
  - Separate FBD at bottom right for the movable pulley labeled `(3)` ($m = 0$) with downward axis $y$, two upward tensions $S_1$, and one downward tension $S_2$.
- Step-by-step derivation:
  $$\text{N I}(y, 1): \quad 0 = N - m_1 g \iff N = m_1 \cdot g$$
  $$\text{N II}(x, 1): \quad m_1 \cdot a_1 = S_1 \quad (i)$$
  $$\text{N II}(y, 2): \quad m_2 \cdot a_2 = m_2 \cdot g - S_2 \quad (ii)$$
  $$\text{N II}(y, 3): \quad 0 \cdot a_3 = S_2 - 2S_1 \iff \boxed{S_2 = 2S_1} \quad (iii)$$
  **GB (Konst. accel, $x = \frac{1}{2}at^2$):**
  $$\begin{rcases} (1) \quad x_1 = \frac{1}{2} a_1 t^2 \\ (2) \quad \frac{1}{2}x_1 = \frac{1}{2} a_2 \cdot t^2 \end{rcases} \quad \frac{1}{2} = \frac{a_2}{a_1} \quad (iv)$$
  Solving equations $(i)$–$(iv)$ for $a_1$:
  $$\boxed{a_1 = \frac{2 m_2 \cdot g}{4 m_1 + m_2}}$$

---

## Slide 40: Vevox Quiz 7 (Question)

En $80\text{ kg}$ mand skubber en $40\text{ kg}$ hund, begge på skøjter, med en kraft på $100\text{ N}$. Kraften som hunden påvirker manden med er:

[Diagram: Photograph of a dog wearing ice skates on an ice rink holding a hockey stick in its mouth.]

- **A.** $200\text{ N}$
- **B.** $100\text{ N}$
- **C.** $50\text{ N}$
- **D.** $40\text{ N}$

*(Vevox question slide, ID: 124-779-283, all bars at 0%.)*

---

## Slide 41: Vevox Quiz 7 (Results)

En $80\text{ kg}$ mand skubber en $40\text{ kg}$ hund, begge på skøjter, med en kraft på $100\text{ N}$. Kraften som hunden påvirker manden med er:

| Option | Votes | Correct? |
| :--- | :---: | :---: |
| A. $200\text{ N}$ | 0% | — |
| **B. $100\text{ N}$** | **75.96%** | **Correct (`✓`)** |
| C. $50\text{ N}$ | 21.15% | — |
| D. $40\text{ N}$ | 2.88% | — |

**Handwritten Notes:**
- Red underline beneath `100N`.
- Above the options: $F_{MH} = 100\text{ N}$, $F_{HM} = 100\text{ N}$.
- Next to option B (`75.96%`): red checkmark `✓` and `N III` *(with `III` underlined)*.

---

## Slide 42: Eksempel — Bjørneforanstaltning

[Diagram (top right): A food bag of mass $m$ hanging from the midpoint of a rope stretched between two tree trunks above a bear reaching up from below. Both halves of the rope make an angle $\theta = 22^\circ$ below the horizontal.]

**Handwritten Notes:**
- On the top-right diagram: `22°` underlined twice in red; red dot on the food bag labeled $m \cdot g$.
- **Free-body diagram (bottom right):**
  - [Diagram: Coordinate axes with horizontal dashed $x$-axis (pointing right) and vertical dashed $y$-axis (pointing up). From the origin: downward weight vector $F_g$, up-right tension vector $T_1$ at angle $\theta$ above the positive $x$-axis (with vertical component bracketed), and up-left tension vector $T_2$ at angle $\theta$ above the negative $x$-axis (with vertical component bracketed).]
- Step-by-step derivation (using overbar vector notation $\bar{F}_g, \bar{T}_1, \bar{T}_2$):
  $$\text{N I:} \quad \Sigma F = 0 = \bar{F}_g + \bar{T}_1 + \bar{T}_2$$
  $$\text{N I}(x) = 0 = T_{1x} - T_{2x} = T_1 \cos\theta - T_2 \cos\theta$$
  $$\text{N I}(y) = 0 = T_{1y} + T_{2y} - F_g = T_1 \cdot \sin\theta + T_2 \sin(\theta) - mg$$
  $$\text{GB:} \quad |T_1| = |T_2| \implies T_1 = T_2$$
  Substituting $T_1 = T_2$ into $\text{N I}(y)$ (indicated with a red underbrace):
  $$2 T_1 \sin\theta - mg = 0$$
  $$\iff T_1 = \frac{mg}{2\sin\theta}$$
- **Check svar:**
  $$\theta \to 0 \implies T_1 = T_2 \to \infty$$

---

## Slide 43: Kursusoverblik og Gode studievaner

### Kursusoverblik

Overblik over forårets forelæsninger, **foreløbig** plan:

- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Usikkerhed
- Uge 4: Eksperimenter + Eksperiment 1
- **Uge 5: Kræfter 1 (Kap. 5) + Eksperiment 1** *(highlighted in yellow)*
- Uge 6: Kræfter 2 (Kap. 6)
- Uge 7: Bevægelsesligninger (Kap. 15)
- Uge 8: Arbejde Og Energi (Kap. 7) + Eksperiment 2
- Påske (30/3)
- Påske (6/4)
- Uge 9: Energibevarelse (Kap. 8) + Eksperiment 2
- Uge 10: Stød Og Impulsbevarelse (Kap. 9)
- Uge 11: Rotation 1 (Kap. 10)
- Uge 12: Rotation 2 (Kap. 11)
- Uge 13: Energitema 1

Lærebogen er *University Physics* fra OpenStax, der er gratis tilgængelig på:
- https://openstax.org/details/books/university-physics-volume-1
- https://openstax.org/details/books/university-physics-volume-2

Link til boghandel:
- https://polyteknisk.dk/home/dtu/soege_resultat?utf8=%E2%9C%93&q=10060&b=20&st=c&code=&exact_match=false

### Gode studie vaner:

- Læs kapitel inden forelæsning,
- Forelæsning
- Gruppe regning (lær af dine medstuderende)
- Færdiggør gruppe øvelser hjemme.

Repetition (3 gange) & øvelse er nøglen!
