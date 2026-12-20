---
title: "Lecture 6: Forces 2 (With Notes)"
source: "Slides/Lecture 6 - Forces 2 - with notes.pdf"
category: "slides/spring"
language: "da"
pages: 36
topics:
  - "Hooke's law and spring force"
  - "Static and kinetic friction"
  - "Inclined plane with friction"
  - "Drag force and terminal velocity"
  - "Stokes' law"
  - "Circular motion in polar coordinates"
  - "Tangential and centripetal acceleration"
  - "Conical pendulum"
  - "Rotating cylinder (rotor ride)"
---

# Fysik PG 10060 — Forårs-forelæsning #6: Kræfter 2 (Med Noter)

**Forelæser:** Alexander Bagger, Lektor, DTU Fysik

---

## Slide 1: Fysik PG 10060 — Forårs-forelæsning #6: Kræfter 2

*(Title / Cover slide)*

- **Kursus:** Fysik PG 10060
- **Forelæsning:** Forårs-forelæsning #6 — *Kræfter 2*
- **Forelæser:** Alexander Bagger, Lektor, DTU Fysik

**Handwritten Notes:**
- *Med Noter* (underlined)
- Boxed reminder on the right: *Sign up Experiment 3* (double-underlined)

---

## Slide 2: Kursusoverblik & Dagens forelæsning

### Kursusoverblik

Overblik over forårets forelæsninger, **foreløbig** plan:

- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Usikkerhed
- Uge 4: Eksperimenter
- Uge 5: Kræfter 1 (Kap. 5)
- **Uge 6: Kræfter 2 (Kap. 6)** *(highlighted in yellow)*
- Uge 7: Bevægelsesligninger (Kap. 15)
- Uge 8: Arbejde Og Energi (Kap. 7)
- Påske (30/3)
- Påske (6/4)
- Uge 9: Energibevarelse (Kap. 8)
- Uge 10: Stød Og Impulsbevarelse (Kap. 9)
- Uge 11: Rotation 1 (Kap. 10)
- Uge 12: Rotation 2 (Kap. 11)
- Uge 13: Energitema 1

### Dagens forelæsning: Uge 6: Kræfter

[Diagram: Photograph of stock racing cars driving around a banked circular track curve.]

- Fjederkraft (Hookes lov)
- Friktionskraft
  - Dynamisk/kinematisk
  - Statisk
- Modstandskraft
  - Case study (terminal hastighed)
- Cirkelbevægelse i detaljer

**Handwritten Notes:**
- Red arrows pointing to `Uge 2: Kinematik 2D (Kap. 4)` and `Uge 6: Kræfter 2 (Kap. 6)`.
- Red brackets grouping `Uge 7`–`Uge 8` and `Påske (30/3)`–`Påske (6/4)`.
- Red underlines under `Fjederkraft`, `Friktionskraft`, and `Cirkelbevægelse i detaljer`.
- Lecture breakdown noted on the right:
  - `3 Q` (3 quiz questions)
  - `3 E` (3 examples)
  - `1 forsøg` (1 classroom experiment)

---

## Slide 3: Repetition (Kinematik 1D): Relevante formler

### Konstant acceleration

| Equation | Contains |
| :--- | :--- |
| $v = v_0 + at$ | $v, a, t$; no $x$ |
| $x = x_0 + \frac{1}{2}(v_0 + v)t$ | $x, v, t$; no $a$ |
| $x = x_0 + v_0 t + \frac{1}{2}at^2$ | $x, a, t$; no $v$ |
| $v^2 = v_0^2 + 2a(x - x_0)$ | $x, v, a$; no $t$ |

### Frit fald acceleration

$$v = v_0 - gt \quad (\text{positive upward})$$

$$y = y_0 + v_0 t - \frac{1}{2}gt^2 \quad (\text{positive upward})$$

### General acceleration

$$\frac{dv}{dt} = a \Rightarrow \quad v(t) = \int_{0}^{t} a(t)\,dt + v_0$$

$$\frac{dx}{dt} = v \Rightarrow \quad x(t) = \int_{0}^{t} v(t)\,dt + x_0$$

---

## Slide 4: Repetition (Kinematik 2D): Relevante formler

### Projektilbevægelse (skrå kast)

[Diagram: Vertical axis labeled $y$ pointing upward, alongside a green arrow labeled $g$ pointing vertically downward.]

**Affyring / Landing Horizontal:**

- **Tid:**
  $$T_{\text{tof}} = \frac{2v_0 \sin(\theta_0)}{g}$$
- **Bane ligning:**
  $$y = \tan(\theta_0)\,x - \left[\frac{g}{2v_0^2 \cos^2(\theta)}\right] x^2$$
- **Højeste punkt:**
  $$y = \frac{(v_0 \sin(\theta))^2}{2g}$$
- **Længde:**
  $$R = \frac{v_0^2 \sin(2\theta_0)}{g}$$

**Generelt:**

$$x(t) = v_{0x} t$$

$$y(t) = v_{0y} t - \frac{1}{2}gt^2$$

$$v_x(t) = v_{0x}$$

$$v_y(t) = v_{0y} - gt$$

$$v_y^2 = v_{0y}^2 - 2g(y - y_0)$$

$$v^2 = v_0^2 - 2g(y - y_0)$$

$$y(x) = y_0 + \tan(\theta)\,x - \frac{g}{2v_0^2 \cos^2(\theta)} x^2$$

### Cirkel bevægelse

$$v = \frac{2\pi r}{T}$$

$$a_c = \frac{v^2}{r}$$

$$a_T = \frac{d|\mathbf{v}|}{dt}$$

### Relativ bevægelse

$$\mathbf{v}_{PS} = \mathbf{v}_{PS'} + \mathbf{v}_{S'S}$$

$$\mathbf{a}_{PS} = \mathbf{a}_{PS'} + \mathbf{a}_{S'S}$$

### Trigonometriske formler

**Handwritten Notes:**
- Large red box drawn around the entire **Cirkel bevægelse** section.
- Red underlines under $a_c$ and $a_T$.

---

## Slide 5: Repetition (Usikkerhed): Relevante formler

### Angivelse af usikkerhed

- $x$: bedste bud på størrelse
- $\delta x$: usikkerhed, positiv størrelse
- $x \pm \delta x$: absolut usikkerhed
- $\dfrac{\delta x}{|x|}$: relativ usikkerhed

### Måleserie

- Standardafgivelsen er:
  $$\delta x = \sqrt{\frac{\sum (\bar{x} - x_i)^2}{N - 1}} \quad (\text{målingerne er en stikprøve})$$
- Usikkerheden på gennemsnittet, $\bar{x}$, er:
  $$\delta\bar{x} = \frac{\delta x}{\sqrt{N}}$$
  $\rightarrow$ standard deviation of the mean (SDOM).

### Normal fordeling

$$f(x) = \frac{1}{\sqrt{2\pi}\sigma} e^{-\frac{1}{2\sigma^2}(x - \mu)^2}$$

$$P(\mu - \delta x \le x \le \mu + \delta x) = 0.68$$

$$P(\mu - 2\delta x \le x \le \mu + 2\delta x) = 0.95$$

$$P(\mu - 3\delta x \le x \le \mu + 3\delta x) = 0.99$$

### Tilfældige og systematiske usikkerheder

$$\delta x = \sqrt{(\delta x_{\text{tilfældige}})^2 + (\delta x_{\text{systematiske}})^2}$$

### Beregninger med størrelser med usikkerhed

**Beregn $z = x \pm y$**

- Uafhængige usikkerheder:
  $$z \pm \delta z = x \pm y \pm \sqrt{\delta x^2 + \delta y^2}$$
- Afhængige usikkerheder:
  $$z \pm \delta z = x \pm y \pm \delta x + \delta y$$

**Beregn $z = x \cdot y$**

- Uafhængige usikkerheder (relativ):
  $$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta x}{|x|}\right)^2}$$
- Afhængige usikkerheder (relativ):
  $$\frac{\delta z}{|z|} = \frac{\delta x}{|x|} + \frac{\delta y}{|y|}$$

**Fejlophobningsloven**

$$z = f(x, y), \quad x \pm \delta x, \quad y \pm \delta y$$

- Uafhængige usikkerheder:
  $$\delta z = \sqrt{\left(\frac{\partial f}{\partial x}\,\delta x\right)^2 + \left(\frac{\partial f}{\partial y}\,\delta y\right)^2}$$
- Afhængige usikkerheder:
  $$\delta z = \left|\frac{\partial f}{\partial x}\right|\delta x + \left|\frac{\partial f}{\partial y}\right|\delta y$$

> **[Formula Verification Note]**
> 1. Under **Beregn $z = x \cdot y$ (Uafhængige usikkerheder)**, the slide has a typographical error repeating $\left(\frac{\delta x}{|x|}\right)^2$ twice. The standard error propagation formula for independent variables is:
>    $$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta y}{|y|}\right)^2}$$
> 2. Under **Beregn $z = x \pm y$ (Afhængige usikkerheder)**, parentheses are omitted around the uncertainty sum; the standard expression is $z \pm \delta z = (x \pm y) \pm (\delta x + \delta y)$.

---

## Slide 6: Repetition (Eksperimenter): Relevante formler

### Standard score

$$\text{std}_{\text{score}} = \frac{x - \bar{x}}{\delta x}$$

| Criterion | Interpretation |
| :--- | :--- |
| $\text{std}_{\text{score}} < 2$ | *Good* |
| $2 < \text{std}_{\text{score}} < 3$ | *Grey zone* |
| $3 < \text{std}_{\text{score}}$ | *reject* |

### Sammenligning af to målinger

$$\text{std}_{\text{score}} = \frac{|z|}{\delta z}$$

$$z = x - y$$

$$\delta z = \sqrt{\delta x^2 + \delta y^2}$$

### Naturlige skalaer

- $\mu = m$ (masse)
- $\lambda = l$ (længde)
- $\tau = \sqrt{l/g}$ (tidsdimensionen)
- $\alpha = \lambda / \tau^2 = l / (l/g)$ (acceleration)

### Dimensionsmatricen

Model: $t = f(m, g, h, k)$

| | $m$ | $g$ | $h$ | $k$ |
| :--- | :---: | :---: | :---: | :---: |
| $\text{M}$ | $1$ | $0$ | $0$ | $1$ |
| $\text{L}$ | $0$ | $1$ | $1$ | $0$ |
| $\text{T}$ | $0$ | $-2$ | $0$ | $-1$ |

### Dimensionsløs formulering af modellen

- **Model:**
  $$v_2 = f(v_1, a, x)$$
- **Dimensionsløs formulering af modellen:**
  $$\frac{v_2}{v_1} = F\left(\frac{ax}{v_1^2}\right)$$

---

## Slide 7: Repetition (Newtons love): Relevante formler

### Newtons love

- **N1:**
  $$\sum F = 0 \implies v = \text{konstant}$$
- **N2:**
  $$\sum F = ma$$
- **N3:**
  $$\overrightarrow{F_{AB}} = -\overrightarrow{F_{BA}}$$

### Fem vigtige kræfter i mekanik

- **Tyngdekraft:** $\vec{w} = \vec{F}_g = m\vec{g}$
  [Diagram: Orange block with a vertical downward vector $\vec{w}$ originating from its center of mass.]
- **Normalkraft:**
  [Diagram: Two sub-figures: (left) orange block on a horizontal surface with upward perpendicular vector $\vec{n}$; (right) orange block on an inclined plane with vector $\vec{n}$ perpendicular to the slope.]
- **Snorkraft:**
  [Diagram: Hand pulling an orange block on a horizontal surface via a taut string angled upward-left with tension vector $\vec{T}$ along the string.]
- **Gnidningskraft:**
  [Diagram: Orange block on a horizontal surface with upward normal force $\vec{n}$ and horizontal leftward friction force $\vec{f}$ parallel to the surface.]
- **Fjederkraft:**
  [Diagram: Horizontal spring anchored to a wall bracket on the left and attached to a rectangular block resting on a horizontal surface on the right.]

Enheden for kraft: $\text{N} = \text{kg}\cdot\text{m}/\text{s}^2$

**Handwritten Notes:**
- Red underlines under `Gnidningskraft` and `Fjederkraft`.
- Red circle drawn around the friction vector $\vec{f}$.

---

## Slide 8: Relevante formler

### Fjederkraft, gnidning og modstandskraft

- **Hooke's lov for fjederkraften:**
  $$F_{\text{fjeder}} = -k \cdot (x - x_0)$$

- **Gnidningskraft:**
  $$f_k = \mu_k n \qquad \text{Kinematisk gnidning}$$
  $$f_s \le \mu_s n \qquad \text{Statisk gnidning}$$

- **Luft- og vandmodstand (generelt):**
  $$F_d = b \cdot v^n$$

- **Luft- og vandmodstand (drag):**
  $$f = D \cdot v^2$$
  $$D = \frac{1}{2} \cdot \rho_{\text{luft}} \cdot C_D \cdot A$$

- **Rundt object der falder i et medium (drag):**
  $$F_s = 6\pi r \eta v \qquad \text{Stokes' law}$$

### Cirkel bevægelse

$$\vec{r} = (x, y) = (r\cos\theta, r\sin\theta)$$

$$r = \sqrt{x^2 + y^2}$$

$$\theta = \tan^{-1}\left(\frac{y}{x}\right)$$

$$\omega = \frac{d\theta}{dt}$$

$$v = r\omega$$

$$\frac{d\omega}{dt} = \alpha$$

$$a_t = \frac{dv}{dt} = r\alpha \qquad \text{Bemærk: } a_t = 0 \text{ ved cirkelbevægelse med konstant fart!}$$

$$a_c = v\omega = r\omega^2 = \frac{v^2}{r}$$

$$v = \frac{\text{omkreds}}{\text{periode}} = \frac{2\pi R}{T}$$

**Handwritten Notes:**
- Left side:
  - Red underline under `Hooke` and small red arrow pointing to the minus sign in $F_{\text{fjeder}} = -k \cdot (x - x_0)$.
  - Large red brackets around the friction equations, with underlines under `Kinematisk` and `Statisk`.
  - Red brackets around $F_d = b \cdot v^n$, underline under $b$, red circle around $n$ connected by a dashed line to the red-circled exponent $2$ in $f = D \cdot v^2$.
  - Red underline under $D$ and the formula $D = \frac{1}{2}\cdot\rho_{\text{luft}}\cdot C_D \cdot A$.
  - Red circled exponent `1` added to $v$ in Stokes' law ($F_s = 6\pi r\eta v^1$).
- Right side:
  - Large red brackets around the polar coordinate definitions $\vec{r}, r, \theta$.
  - Red underline under $\omega$ and $\theta$ in $\omega = \frac{d\theta}{dt}$.
  - Red box around $v = r\omega$ with small arrows pointing up to $r$ and $\omega$.
  - Small arrows pointing to $\omega$ and $\alpha$ in $\frac{d\omega}{dt} = \alpha$.
  - Large red brackets around $a_c = v\omega = r\omega^2 = \frac{v^2}{r}$ and $v = \frac{\text{omkreds}}{\text{periode}} = \frac{2\pi R}{T}$, with red circle around $a_c$ and note to the right: `= N II: ma = \Sigma F` (with an arrow pointing to $a$).

---

## Slide 9: Vevox Quiz 1 — Bil på glat rampe (Spørgsmål)

**Vevox ID:** `146-128-994` (`vevox.app`)

> Et kabel er fastgjort til en bil og bilen holder i hvile på en meget glat rampe, som har vinklen $\alpha$ med vandret. Rampen udøver en normalkraft på bilen.
> $\rightarrow$ Hvordan er størrelsen af normalkraften $n$ i forhold til størrelsen af tyngdekraften $mg$ på bilen?

[Diagram: Blue car at rest on a smooth inclined ramp attached to a tow truck. The ramp makes an angle $\alpha$ with the horizontal. Three red force vectors act on the car's center of mass: normal force $n$ perpendicular to the ramp pointing up-left, cable tension $T$ parallel to the ramp pointing up-right, and weight $mg$ pointing vertically downward.]

- **A.** $n = mg$ *(0%)*
- **B.** $n > mg$ *(0%)*
- **C.** $n < mg$ *(0%)*
- **D.** Der er ikke tilstrækkelig information til at afgøre det. *(0%)*

---

## Slide 10: Vevox Quiz 1 — Bil på glat rampe (Resultater & Gennemgang)

**Vevox ID:** `146-128-994` (109 responses)

- **A.** $n = mg$ — `5.5%`
- **B.** $n > mg$ — `2.75%`
- **C.** $n < mg$ — `85.32%` **(Correct)**
- **D.** Der er ikke tilstrækkelig information til at afgøre det. — `6.42%`

**Handwritten Notes:**
- Underlined in prompt: `holder i hvile` and `normalkraften n`.
- Options A, B, and D marked with `%` (incorrect); Option **C** marked with a checkmark `✓`.
- Coordinate system added to the diagram: tilted $+x$-axis pointing up the ramp along $T$, tilted $+y$-axis pointing perpendicular to the ramp along $n$. The weight vector $mg$ is decomposed into components along $-y$ and $-x$, with angle $\alpha$ marked between $mg$ and the $-y$-axis (right angle marked on the $-y$-axis).
- Force balance in the $y$-direction (Newton's 1st law):
  $$\text{NI}(y): \quad 0 = n - \cos(\alpha) \cdot mg$$
  $$\Leftrightarrow \quad n = mg\underbrace{\cos(\alpha)}_{< 1} < mg$$
- Boxed conclusion: $n < mg$, with a long red arrow pointing to option **C**.

---

## Slide 11: Fjederkraft

**Hooke's lov for fjederkraften:**

$$F_{\text{fjeder}} = -k \cdot (x - x_0)$$

- $x_0$: Ligevægtsposition $[\text{m}]$
- $k$: Fjederkonstant $[\text{N/m}]$

**Vigtige pointer:**
- Fjederkraften peger altid langs fjederen
- Fjederkraftens størrelse er proportional med fjederens afvigelse fra ligevægtsposition

[Diagram: Three horizontal spring-block configurations along a $+x$-axis anchored to a wall on the left:]
1. **Ligevægt (ingen kraft):** Block rests at equilibrium position $x_0$; no force vector is shown.
2. **Udstrækning (kraft mod ligevægtsposition):** Spring is stretched so the block is at $x > x_0$; purple force arrow $F_x$ points left (toward $x_0$).
3. **Sammentrækning (kraft mod ligevægtsposition):** Spring is compressed so the block is at $x < x_0$; purple force arrow $F_x$ points right (toward $x_0$).

**Handwritten Notes:**
- Red underlines under `Hooke's lov`, `k`, `proportional`, and `Ligevægt`.
- Red circle around the minus sign in $F_{\text{fjeder}} = -k \cdot (x - x_0)$ with a long red arrow pointing to the $+x$-axis direction (signifying the restoring direction relative to $+x$).
- Brackets under $(x - x_0)$ and $x_0$ in the formula.
- Position labels added beneath the three diagrams:
  - Top: $x_0$ at the left edge of the block.
  - Middle: $x_0$ (dashed equilibrium line), $x$ (new position), and bracket $x - x_0$ between them.
  - Bottom: $x$ (left of equilibrium) and $x_0$ (dashed equilibrium line).

---

## Slide 12: Gnidningskraft

[Diagram: Two orientations of the same rectangular block resting on a horizontal surface—tall/vertical on the left (smaller contact area) and flat/horizontal on the right (larger contact area). An applied horizontal pushing force $\vec{F}$ acts to the right on each block, and a friction force $\vec{f}$ acts to the left at the contact interface. Two circular magnified callouts above the blocks show the microscopic roughness (peaks and valleys) at the interface between block and surface.]

**Handwritten Notes:**
- Red circles drawn around the rough microscopic contact interface inside both magnifying callouts.
- On the horizontal block (right): vertical normal force arrow $n$ pointing upward and gravity arrow $mg$ pointing downward from the center of mass.
- Small red leftward friction indicators drawn at the bottom edges of the blocks.
- Relation noted next to the friction vector on the right (with a leftward arrow above $\vec{f}$):
  $$\vec{f} \propto n$$

---

## Slide 13: Gnidningskraft — Kinematisk vs. Statisk gnidning

### Kinematisk gnidning

[Diagram: Orange block sliding on a horizontal surface with a motion trail behind it; a leftward pink friction arrow points opposite to motion.]

$$f_k = \mu_k n$$

**Bagudrettet** i forhold til bevægelsen.

### Statisk gnidning

[Diagram: Person pushing horizontally to the right with force $\vec{F}$ against a tall stationary gray block; static friction force $\vec{f}_s$ acts horizontally to the left at the base of the block.]

$$f_s \le \mu_s n$$

Kan være både **bagudrettet** og **fremadrettet** i forhold til **bevægelsen** (fx gang eller løb).

**Handwritten Notes:**
- Red underlines under `Kinematisk`, `Statisk`, `Bagudrettet`, $f_k$, $n$, $\mu_s$, and $n$.
- On the kinematic friction diagram: red rightward velocity arrow labeled $v$ above the block, and label $f_k$ above the leftward friction vector.
- Above $\mu_k$: `0 - 1` with an arrow pointing down to $\mu_k$ (typical range of values).
- To the right of $f_s \le \mu_s n$:
  $$f_s^{\max} = \mu_s n$$

---

## Slide 14: Statisk og dynamisk gnidningskoefficient

[Diagram: Four sequential force panels (a)–(d) above a graph of friction force $f$ (vertical axis) versus applied pulling tension $T$ (horizontal axis):]
- **(a)** Block at rest with slack string: only normal force $n$ (up) and weight $mg$ (down).
- **(b)** Small pulling tension $T$ to the right; block stays at rest as static friction $f_s$ balances $T$ to the left.
- **(c)** Larger tension $T$ just before slipping; static friction reaches maximum $f_s^{\max}$ to the left.
- **(d)** Block slides to the right with velocity $v$; kinetic friction $f_k$ acts to the left (smaller than $f_s^{\max}$).
- **Graph ($f$ vs. $T$):**
  - **Statisk gnidning:** Linear increase from origin $O$ with slope $1$ ($f = T$) up to a sharp peak at $f_s^{\max}$.
  - **Dynamisk (kinematisk) gnidning:** Drops abruptly from $f_s^{\max}$ down to a roughly constant fluctuating horizontal line around $f_k = \mu_k n$.

**Handwritten Notes:**
- Labels added on panels:
  - (a): $n$, $mg$, red checkmark by slack rope.
  - (b): circled `(b)`, $n$, $mg$, $f_s$, $T$; long red arrow connecting `(b)` to the rising static friction ramp.
  - (c): circled `(c)`, $f_s^{\max}$ (written $f_s^{Ms}$), $T$ (with length bracket); long red arrow connecting `(c)` to the circled peak of the graph.
  - (d): rightward velocity arrow $v$ above block, $f_k$, $T$ (with dashed bracket).
- Graph annotations:
  - Vertical axis labeled $f$, with horizontal dashed levels marked $f_s^{\max}$ and $f_k$.
  - Horizontal axis labeled $T$ (circled) and origin $O$ (circled).
  - Above the static region: $f < \mu_s n$.
  - Pointing to the peak: $f_s^{\max} = \mu_s n$.
  - Above the kinetic region: $f_k = \mu_k \cdot n$.

---

## Slide 15: Statisk og dynamisk gnidningskoefficient — Tabel 6.1

**Table 6.1: Approximate Coefficients of Static and Kinetic Friction**

| System | Static Friction $\mu_s$ | Kinetic Friction $\mu_k$ |
| :--- | :---: | :---: |
| Rubber on dry concrete | $1.0$ | $0.7$ |
| Rubber on wet concrete | $0.5\text{--}0.7$ | $0.3\text{--}0.5$ |
| Wood on wood | $0.5$ | $0.3$ |
| Waxed wood on wet snow | $0.14$ | $0.1$ |
| Metal on wood | $0.5$ | $0.3$ |
| Steel on steel (dry) | $0.6$ | $0.3$ |
| Steel on steel (oiled) | $0.05$ | $0.03$ |
| Teflon on steel | $0.04$ | $0.04$ |
| Bone lubricated by synovial fluid | $0.016$ | $0.015$ |
| Shoes on wood | $0.9$ | $0.7$ |
| Shoes on ice | $0.1$ | $0.05$ |
| Ice on ice | $0.1$ | $0.03$ |
| Steel on ice | $0.4$ | $0.02$ |

**Handwritten Notes:**
- Red underlines under $\mu_s$, $\mu_k$, `Rubber on dry concrete` ($1.0$), `Rubber on wet concrete` ($0.5\text{--}0.7$ and $0.3\text{--}0.5$).
- Red `>` symbols drawn between the $\mu_s$ and $\mu_k$ columns for the first three rows.
- Red arrow pointing to `Waxed wood on wet snow`.
- Large red inequality written to the right of the table:
  $$\mu_s \ge \mu_k$$

---

## Slide 16: Statisk og dynamisk gnidningskoefficient — Anvendelse: ABS bremser

**Anvendelse: ABS bremser – statisk friktion**

[Diagram: Two wheels moving to the right on a horizontal road (© 2012 Pearson Education, Inc.):]
- **(a) Skidding wheel (locked brake):** Top, center, and bottom of the wheel all move forward at velocity $\vec{v}$. The contact patch slides over the road, experiencing backward **kinetic friction** $\vec{f}_k$.
  - Caption: *"When a wheel skids, the force is kinetic friction."*
- **(b) Rolling wheel (clockwise rotation):** Top of the wheel moves at $2\vec{v}$, axle moves at $\vec{v}$, and the bottom contact point has instantaneous velocity $\vec{v} = 0$ relative to the road. Because the contact patch is momentarily at rest, it experiences backward **static friction** $\vec{f}_s$.
  - Caption: *"The bottom of the rolling wheel is momentarily at rest, so the force is static friction."*

**Handwritten Notes:**
- Red circles drawn around $\vec{f}_k$ in (a) and around $\vec{f}_s$, $2\vec{v}$, and $\vec{v} = 0$ in (b).
- Red dots placed at both wheel centers and red highlights traced over the velocity arrows.

---

## Slide 17: Eksempel: Lod på skråt plan

**Eksempel**

> Hvor stor skal vinklen være før loddet begynder at glide ned af det skrå plan?
> *(Loddet står stille)*

[Diagram: A rectangular block of mass $m$ resting on an inclined plane that makes an angle $\theta$ with the horizontal.]

**Handwritten Notes:**
- Coordinate system drawn to the right of the incline: $+x$-axis pointing down the incline, $+y$-axis pointing perpendicular upward from the incline.
- Free-body diagram on the block:
  - Normal force $n$ along $+y$.
  - Static friction force $f_s$ along $-x$ (up the incline).
  - Weight $mg$ vertically downward, decomposed into components with angle $\theta$ between $mg$ and the $-y$-axis.
- Friction relations noted below the diagram:
  $$f_s \le \mu_s \cdot n$$
  $$f_s^{\max} = \mu_s \cdot n$$
- Step-by-step derivation on the left:
  $$\text{NI}(y): \quad 0 = n - mg\cos\theta \iff n = mg\cos\theta$$
  $$\text{NII}(x): \quad ma = mg\sin\theta - f_s$$
  For sliding to begin, $a > 0$:
  $$mg\sin\theta - f_s > 0$$
  Substituting $f_s^{\max} = \mu_s n = \mu_s mg\cos\theta$:
  $$\cancel{mg}\sin\theta > \mu_s \cdot \cancel{mg}\cos\theta$$
  $$\tan\theta = \frac{\sin\theta}{\cos\theta} > \mu_s$$
  $$\iff \theta = \tan^{-1}(\mu_s)$$

> **[Formula Verification Note]**
> The critical threshold angle at which slipping is imminent is $\theta_{\text{crit}} = \tan^{-1}(\mu_s)$, and the block begins to slide down the incline for $\theta > \tan^{-1}(\mu_s)$.

---

## Slide 18: Eksperiment — Måling af statisk gnidningskoefficient

**Eksperiment**

*(Entirely handwritten in-class experiment using the Phyphox smartphone app to measure the tilt angle $\theta$ at which an object begins to slide on a tilted MacBook.)*

**Handwritten Notes:**

- Tool: `Phyphox app`
- Formula:
  $$\tan(\theta) = \mu_s$$
  $$\tan\left(\frac{35}{180} \cdot \pi\right) =$$

| Surface Pair | Measured Angle $\theta$ | Static Friction Coefficient $\mu_s$ |
| :--- | :---: | :---: |
| Macbook – mod – iphone | $\theta = 35^\circ$ | $\mu_s = 0.6$ |
| Macbook ($\text{Al}$) – mod – pointer ($\text{Al}$) | $\theta = 9.5^\circ$ | $\mu_s = 0.17$ |
| Macbook – mod – Base cover *(Bose/Base cover)* | $\theta = 20^\circ$ | $\mu_s = 0.36$ |
| *(Macbook – mod –)* cover | $\theta \approx 21^\circ$ | $\mu_s \approx 0.38$ |

> **[Formula Verification Note]**
> Evaluating $\mu_s = \tan(\theta)$ for each angle: $\tan(9.5^\circ) \approx 0.167 \approx 0.17$, $\tan(20^\circ) \approx 0.364 \approx 0.36$, and $\tan(21^\circ) \approx 0.384 \approx 0.38$. For the first row ($\theta = 35^\circ$), $\tan(35^\circ) = \tan\left(\frac{35}{180}\pi\right) \approx 0.700$, whereas the handwritten note on the slide records $\mu_s = 0.6$.

---

## Slide 19: Luft- og vandmodstand (drag)

[Diagram: Two photographs side by side: (left) a skydiver falling through the air above Earth; (right) a scuba diver swimming horizontally underwater beneath a coral reef.]

$$F_d = b \cdot v^n$$

Drag kraftens størrelse afhænger:
- Farten af legemet i forhold til luften/væsken.
- Legemets form og luftens/væskens egenskaber (beskrevet gennem konstanten $b$).

Drag kraften er bagudrettet i forhold til hastigheden.

**Handwritten Notes:**
- On the skydiver photo: red upward arrow labeled $f_D$ (drag) and red downward arrow labeled $mg$ (gravity).
- On the scuba diver photo: horizontal opposing red force arrows along the diver's body (thrust/motion vs. drag).
- Red circle around the exponent $n$ in $F_d = b \cdot v^n$ with two branching arrows:
  - `Stokes` $n = 1$
  - $n = 2$ `(luft og vand)`
- Red underlines under `Drag kraften`, `bagudrettet`, and `hastigheden`.

---

## Slide 20: Vevox Quiz 2 — Faldskærmsudspringer (Spørgsmål)

**Vevox ID:** `146-128-994` (`vevox.app`)

> En faldskærmsudspringer, inklusiv faldskærm og andet udstyr, har massen **$m = 70\text{ kg}$**. Når personen falder lodret ned ad med faldskærmen åben når personen en terminal fart på **$v = 15\text{ m/s}$**. På grund af faldskærmen virker der en luftmodstand under det lodrette fald af formen **$F = k v^2$**, hvor $k$ er en ukendt konstant. Man kan ignorere luftmodstanden på udspringeren. Faldskærmensudspringeren låner faldskærmen ud til en ven som har massen **$m = 90\text{ kg}$** der vil prøve et lodret faldskærmsudspring.
> $\rightarrow$ Hvad er terminalfarten for vennen under udspringet?

[Diagram: Black silhouette icon of a skydiver descending under an open parachute.]

- **A.** $11.7\text{ m/s}$ *(0%)*
- **B.** $13.2\text{ m/s}$ *(0%)*
- **C.** $17.0\text{ m/s}$ *(0%)*
- **D.** $19.3\text{ m/s}$ *(0%)*
- **E.** Der mangler oplysninger til at det kan afgøres. *(0%)*
- **F.** Ved ikke *(0%)*

---

## Slide 21: Vevox Quiz 2 — Faldskærmsudspringer (Resultater & Gennemgang)

**Vevox ID:** `146-128-994` (96 responses)

- **A.** $11.7\text{ m/s}$ — `1.04%`
- **B.** $13.2\text{ m/s}$ — `1.04%`
- **C.** $17.0\text{ m/s}$ — `83.33%` **(Correct)**
- **D.** $19.3\text{ m/s}$ — `11.46%`
- **E.** Der mangler oplysninger til at det kan afgøres. — `2.08%`
- **F.** Ved ikke — `1.04%`

**Handwritten Notes:**
- Underlined in prompt: `70`, `v_1 = 15`, `90`.
- Free-body diagram beside the parachutist: upward drag arrow $F$ and downward weight arrow $mg$.
- Checkmark `✓` beside option **C** (`17.0 m/s`), with bracket spanning C–D and `11.46%` underlined.
- Step-by-step derivation:
  $$\begin{cases} m_1 \cdot g = k v_1^2 \\ m_2 \cdot g = k v_2^2 \end{cases}$$
  $$k = \frac{m_1 \cdot g}{v_1^2}$$
  $$\iff m_2 \cancel{g} = \frac{m_1 \cdot \cancel{g}}{v_1^2} \cdot v_2^2$$
  $$v_2 = \sqrt{\frac{m_2}{m_1} \cdot v_1^2} = \sqrt{\frac{90\text{ kg}}{70\text{ kg}} \cdot (15\text{ m/s})^2} = 17\text{ m/s}$$

---

## Slide 22: Case study — Cykel rytter terminal hastighed ned af bjerg (Beregning)

**Case study** — *2018 @ Tourmalet*

Kraftens størrelse:

$$f_D = D \cdot v^2 \qquad D = \frac{1}{2} \cdot \rho_{\text{luft}} \cdot C \cdot A$$

[Diagram: Photograph of the lecturer with a road bicycle at the top of the Col du Tourmalet mountain road, with red arrows pointing to the cyclist's frontal area and bike.]

**Drag coefficient table:**

| Object | $C$ |
| :--- | :---: |
| Airfoil | $0.05$ |
| Toyota Camry | $0.28$ |
| Ford Focus | $0.32$ |
| Honda Civic | $0.36$ |
| Ferrari Testarossa | $0.37$ |
| Dodge Ram Pickup | $0.43$ |
| Sphere | $0.45$ |
| Hummer H2 SUV | $0.64$ |
| Skydiver (feet first) | $0.70$ |
| **Bicycle** *(boxed in red)* | **$0.90$** |

**Handwritten Notes:**
- Column header `C` circled in red, and row `Bicycle | 0.90` boxed in red; `Tour` underlined in `Tourmalet`.
- Right-triangle incline sketch (6% grade): vertical leg $6\text{ cm}$, horizontal leg $1\text{ m}$, incline angle $\theta$. A dot on the slope has $+x$-axis down the slope, drag force $f_D$ up the slope, and gravity $mg$ vertically downward (angle $\theta$ marked between $mg$ and normal).
- Slope angle calculation:
  $$\tan\theta = \frac{0.06\text{ m}}{1\text{ m}} \Rightarrow \theta = 3.4^\circ \approx 0.06\text{ rad}$$
- Force balance along the slope ($+x$ downward):
  $$\text{NI}(x): \quad 0 = mg\sin\theta - f_D$$
  $$\iff mg\sin\theta = \frac{1}{2}\rho_{\text{luft}} \cdot C \cdot A \cdot v^2$$
  $$v_T = \sqrt{\frac{2mg\sin\theta}{\rho_{\text{luft}} \cdot C \cdot A}}$$
- Numerical evaluation ($m = 80\text{ kg}$, $g = 9.8\text{ m/s}^2$, $\theta = 0.06\text{ rad}$, $\rho_{\text{luft}} = 1.21\text{ kg/m}^3$, $C = 0.9$, $A = 0.2\text{ m}^2$):
  $$v_T = \sqrt{\frac{2 \cdot 80\text{ kg} \cdot 9.8\text{ m/s}^2 \cdot \sin(0.06\text{ rad})}{1.21\text{ kg/m}^3 \cdot 0.9 \cdot 0.2\text{ m}^2}} = 20.76\text{ m/s} \approx 74\text{ km/t}$$

---

## Slide 23: Case study — Cykel rytter terminal hastighed ned af bjerg (Strava-data)

**Case study**

[Diagram: Screenshot of Strava ride analysis ("Alexander Bagger – Ride") showing the descent route from Super Barèges / Col du Tourmalet down to Luz-Saint-Sauveur on a topographic map, paired with elevation and speed profiles:]
- **Elevation profile:** Drops steadily from above $2000\text{ m}$ down to below $1000\text{ m}$ over $\sim 20\text{ km}$. At the vertical cursor line: distance `15.8 km`, elapsed time `22:54`, elevation `954 m`, grade `-6.0%`.
- **Speed profile:** `Max 72.7 km/h`, `Avg 38.1 km/h`, with the peak value `72.7 km/h` reached right around $16.0\text{ km}$ (closely matching the theoretical terminal speed $\approx 74\text{ km/t}$ from Slide 22).

**Handwritten Notes:**
- Red circle around the green start marker on the map near Super Barèges with a red line extending up-right.
- Red underline under `Speed` (`Max 72.7`, `Avg 38.1`).
- Red line drawn along the initial speed curve around $0\text{--}2\text{ km}$.
- Red circles around the speed peak at $\sim 16.0\text{ km}$ and around the large `72.7 km/h` readout on the bottom right.

---

## Slide 24: Break

**Break**

Countdown list: `10 min`, `9 min`, `8 min`, `7 min`, `6 min`, `5 min`, `4 min`, `3 min`, `2 min`, `1 min`, `Time!`

**Handwritten Notes:**
- Degree-to-radian reminder written on the right:
  $$\sin(90) = 1$$
  $$\sin\left(\frac{90}{180} \cdot \pi\right) = 1$$

---

## Slide 25: Cirkelbevægelse

[Diagram: Circular motion diagram showing a shaded circle rotating counterclockwise with angular velocity $\omega$. A particle at the rightmost point has tangential velocity $\mathbf{v}$ pointing vertically upward and total acceleration $\mathbf{a}$ pointing up-left (inward and forward). A second position at the bottom shows $\mathbf{v}$ pointing right and $\mathbf{a}$ pointing up-right. To the right of the circle, the acceleration vector $\mathbf{a}$ is decomposed into its radial (centripetal) component $\mathbf{a}_R$ pointing left (inward) and its tangential component $\mathbf{a}_\theta$ pointing upward.]

**Handwritten Notes:**
- Inside the circle: red radius vector from the center to the rightmost particle labeled $R$, plus a small red upward arc/tangential arrow.
- Bottom-left notes:
  - `Polær koordinater`
  - `Position, hastighed, acceleration` (underlined)

---

## Slide 26: Vevox Quiz 3 — Bil i cirkelbevægelse (Spørgsmål)

**Vevox ID:** `146-128-994` (`vevox.app`)

> En bil kører med konstant fart i en cirkelbevægelse.
> $\rightarrow$ Det følger at:

[Diagram: Red car driving counterclockwise along a horizontal circular path (shown in perspective as an ellipse with a center dot), with an orange tangential velocity arrow labeled $v$ at the front of the car.]

- **A.** Bilens bevæger sig med konstant hastighed. *(0%)*
- **B.** Bilens fart ændre sig *(0%)*
- **C.** bilen har ikke nogen acceleration *(0%)*
- **D.** bilen har en acceleration rettet mod centrum af cirklen *(0%)*

---

## Slide 27: Vevox Quiz 3 — Bil i cirkelbevægelse (Resultater & Gennemgang)

**Vevox ID:** `146-128-994` (100 responses)

- **A.** Bilens bevæger sig med konstant hastighed. — `5%`
- **B.** Bilens fart ændre sig — `0%`
- **C.** bilen har ikke nogen acceleration — `12%`
- **D.** bilen har en acceleration rettet mod centrum af cirklen — `83%` **(Correct)**

**Handwritten Notes:**
- Underlined in prompt: `konstant fart`, with an arrow downward from `fart` to $|\vec{v}|$.
- Underlined in options: `konstant hastighed` (A), `ikke` (C), `cc` in `acceleration` (D).
- Options A, B, and C marked `%` (incorrect); Option **D** marked with a checkmark `✓`.
- Added on the circular track diagram: red tangential velocity arrows labeled $v$ at the top and right sides of the circle (showing changing direction of $\vec{v}$), and an inward radial acceleration arrow pointing from the car toward the center dot labeled $a_c = \frac{v^2}{R}$.

---

## Slide 28: Polære koordinater

### Koordinatsammenhænge

$$x = r\cos\theta$$

$$y = r\sin\theta$$

$$r = \sqrt{x^2 + y^2}$$

$$\theta = \tan^{-1}\left(\frac{y}{x}\right)$$

### Polære enhedsvektorer

$$\hat{r} = (\cos\theta, \sin\theta)$$

$$\hat{t} = (-\sin\theta, \cos\theta)$$

[Diagram: Cartesian $(x, y)$ coordinate plane with a circular arc of radius $r$ centered at the origin. A position vector $\vec{r}$ extends from the origin to a point on the circle at angle $\theta$ from the $+x$-axis, sweeping an arc length $s$ (green) along the circle. At that point, four unit vectors are drawn: Cartesian $\hat{x}$ (right) and $\hat{y}$ (up), and polar $\hat{r}$ (radially outward along $\vec{r}$, red) and $\hat{t}$ (tangent to the circle counterclockwise, perpendicular to $\hat{r}$, blue).]

**Handwritten Notes:**
- Red brackets enclosing $x = r\cos\theta$ and $y = r\sin\theta$.
- Red underlines under $r$, $y$, and $\hat{t}$; dashed red circle around $\hat{t}$ in $\hat{t} = (-\sin\theta, \cos\theta)$.
- Projections drawn onto the axes of the diagram: vertical dashed line with right-angle mark labeled $y$, horizontal bracket $x = r\cos\theta$, vertical bracket $y = r\sin\theta$.
- Red pointer to the point on the circle labeled `(x, y) eller (r, \theta)`.

---

## Slide 29: Hastighed og konstant vinkelhastighed

[Diagram: First-quadrant circular arc in $(x, y)$ plane showing position vector $\vec{r}$ at angle $\theta$, outward unit vector $\hat{r}$, tangential unit vector $\hat{t}$, and tangential velocity vector $\vec{v}$ (yellow) aligned with $\hat{t}$.]

$$\vec{r} = (x, y) = (r\cos\theta, r\sin\theta)$$

$$\vec{v} = \frac{d\vec{r}}{dt} = \frac{d}{dt}(r\cos\theta, r\sin\theta) = \left(\frac{d}{dt}(r\cos\theta), \frac{d}{dt}(r\sin\theta)\right)$$

For **konstant baneradius** $r$ og med vinkelhastighed $\omega = \dfrac{d\theta}{dt}$ gælder:

$$= \left(-r\sin\theta\frac{d\theta}{dt}, r\cos\theta\frac{d\theta}{dt}\right) = r\frac{d\theta}{dt}(-\sin\theta, \cos\theta) = r\omega\hat{t} \qquad \hat{t} = (-\sin\theta, \cos\theta)$$

$$\boxed{v = r\omega}$$

**Handwritten Notes:**
- Label `Position` written above $\vec{r} = (x, y) = (r\cos\theta, r\sin\theta)$, with an arrow down into the derivative.
- Red box around $\vec{v}$ and dashed circle around $d\vec{r}$.
- Label $\theta(t)$ with arrow pointing to $\theta$ inside $\frac{d}{dt}(r\cos\theta)$, noting $\theta$ is a function of time (while $r$ is underlined as constant).
- Red box around $\omega = \frac{d\theta}{dt}$ and around $r\omega$.
- Chain rule reminder written at bottom left:
  $$(f(g(x)))' = f'(g(x)) \cdot g'(x)$$
  with an arrow pointing to the $\frac{d\theta}{dt}$ factor.
- Red underline beneath $(-\sin\theta, \cos\theta)$ with an arrow pointing right to $\hat{t} = (-\sin\theta, \cos\theta)$.
- Small red arrow pointing to the boxed result $v = r\omega$.

---

## Slide 30: Tangentiel del af acceleration ved cirkelbevægelse

[Diagram: First-quadrant circular arc for $\alpha > 0$ (speeding up), showing position vector $\vec{r}$, tangential velocity $\vec{v}$ (yellow), tangential acceleration component $a_t\hat{t}$ (red, along $+\hat{t}$), inward radial acceleration component $a_c\hat{r}$ (purple, pointing toward origin), and their vector sum $\vec{a}$ (blue).]

$$\vec{a}(t) = \frac{d}{dt}\vec{v}(t) = \frac{d}{dt}(v\hat{t}) = \left(\frac{dv}{dt}\right)\hat{t} + v\left(\frac{d\hat{t}}{dt}\right)$$

Det tangentielle bidrag til accelerationen:

$$\frac{dv}{dt} = \frac{d}{dt}(r\omega) = \left(\frac{dr}{dt}\right)\omega + r\left(\frac{d\omega}{dt}\right)$$

For **konstant baneradius** $r$ og med vinkelacceleration $\dfrac{d\omega}{dt} = \alpha$ gælder:

$$\boxed{a_t = \frac{dv}{dt} = r\alpha}$$

**Handwritten Notes:**
- Red underline under `Tangentiel del`.
- Subscript `t` and underlines emphasizing the product rule terms $\left(\frac{dv}{dt}\right)\hat{t}$ and $v\left(\frac{d\hat{t}}{dt}\right)$.
- `0` written above $\left(\frac{dr}{dt}\right)$ (since $r$ is constant), and `= r\alpha` written to the right of the product rule expansion:
  $$\frac{dv}{dt} = \underbrace{\left(\frac{dr}{dt}\right)}_{0}\omega + r\left(\frac{d\omega}{dt}\right) = r\alpha$$
- Red box around $\frac{d\omega}{dt} = \alpha$ and arrow pointing to the boxed result $a_t = \frac{dv}{dt} = r\alpha$.

---

## Slide 31: Radial del af acceleration ved cirkelbevægelse

[Diagram: Same first-quadrant circular arc diagram for $\alpha > 0$ as Slide 30, showing $\vec{r}$, $\vec{v}$, $a_t\hat{t}$, inward $a_c\hat{r}$, and resultant $\vec{a}$.]

$$\vec{a}(t) = \frac{d}{dt}\vec{v}(t) = \frac{d}{dt}(v\hat{t}) = \left(\frac{dv}{dt}\right)\hat{t} + v\left(\frac{d\hat{t}}{dt}\right)$$

Det radiale bidrag til accelerationen:

$$\frac{d}{dt}\hat{t} = \frac{d}{dt}(-\sin\theta, \cos\theta) = \left(-\cos\theta\frac{d\theta}{dt}, -\sin\theta\frac{d\theta}{dt}\right)$$

$$\frac{d}{dt}\hat{t} = -\frac{d\theta}{dt}(\cos\theta, \sin\theta) = -\omega\hat{r}$$

Reference identities on the right:

$$\hat{r} = (\cos\theta, \sin\theta)$$

$$\hat{t} = (-\sin\theta, \cos\theta)$$

$$v = r\omega$$

Magnitude of the radial (centripetal) acceleration:

$$\boxed{a_c = v\omega = r\omega^2 = \frac{v^2}{r}}$$

**Handwritten Notes:**
- Red bracket above $\left(\frac{d\hat{t}}{dt}\right)$ and underline beneath $v$.
- Red box around $\frac{d}{dt}\hat{t}$ and label $\theta(t)$ above $-\sin\theta$, with arrows pointing to $\frac{d\theta}{dt}$ (chain rule) and minus signs highlighted.
- Red box around $\hat{r} = (\cos\theta, \sin\theta)$ with a long curved arrow pointing back to $(\cos\theta, \sin\theta)$ in $-\frac{d\theta}{dt}(\cos\theta, \sin\theta) = -\omega\hat{r}$.
- Red box around $v = r\omega$ and underlines beneath $v, \omega, r, \omega$ in $a_c = v\omega = r\omega^2 = \frac{v^2}{r}$.

> **[Formula Verification Note]**
> In vector form, the radial acceleration term is $\vec{a}_c = v\frac{d\hat{t}}{dt} = -v\omega\hat{r} = -\frac{v^2}{r}\hat{r} = -a_c\hat{r}$, pointing radially **inward** (opposite to the outward unit vector $+\hat{r}$). The figure labels the inward-pointing vector arrow $a_c\hat{r}$, where $a_c = v\omega = r\omega^2 = \frac{v^2}{r} \ge 0$ is its magnitude.

---

## Slide 32: Cirkelbevægelse: Opsummering

Hastighed (kun tangentielt!):

$$v = r\omega$$

Accelerationen kan have **to** bidrag:

$$a_t = \frac{dv}{dt} = r\alpha$$

$$a_c = v\omega = r\omega^2 = \frac{v^2}{r}$$

Bemærk: $a_t = 0$ ved cirkelbevægelse med konstant fart!

[Diagram: Two first-quadrant circular motion vector diagrams on the right (below a repeated display of $a_c = v\omega = r\omega^2 = \frac{v^2}{r}$):]
- **Top ($\alpha = 0$):** Constant speed circular motion; velocity $\vec{v}$ is tangential and total acceleration $\vec{a}$ points purely radially inward toward the origin.
- **Bottom ($\alpha < 0$):** Decelerating circular motion; velocity $\vec{v}$ points counterclockwise along $+\hat{t}$, tangential acceleration $a_t\hat{t}$ points clockwise (opposite to $\vec{v}$), radial acceleration $a_c\hat{r}$ points inward, and resultant $\vec{a}$ points inward and backward.

**Handwritten Notes:**
- Red underlines under $v$, $\omega$, `to`, $a_t$, $a_c$, $0$, and `konstant fart!`.
- Large red bracket grouping $a_t$ and $a_c$ on the left, with Newton's 2nd law noted beside it:
  $$\text{N II}: \quad m a = \sum F$$
  with a red circle around $a$ and an arrow pointing to the bracketed components $a_t$ and $a_c$.

---

## Slide 33: Eksempel: Det koniske pendul (Opsætning)

**Eksempel**

> Find perioden $T$

[Diagram: Conical pendulum suspended from a ceiling pivot. A string of length $L$ makes a constant angle $\beta$ with the vertical dashed axis. The bob of mass $m$ travels at constant speed $v$ (green tangential arrow) around a dashed horizontal circular path of radius $R$.]

**Handwritten Notes:**
- Left side (strategy reminders):
  - `?` $\rightarrow$ $v = \dfrac{\text{omkreds}}{\text{periode }(T)}$
  - `?` $\rightarrow$ $a_c = \dfrac{v^2}{R}$
- Right side (known quantities and geometry):
  - `Kender:` $m, \beta, L$
  - $R = \sin\beta \cdot L$
- On the diagram: red underlines under $\beta$, $m$, and `T`; dashed circle around $L$; red right-angle mark at the center of the horizontal circle.

---

## Slide 34: Eksempel: Det koniske pendul (Løsning)

**Eksempel** — Find perioden $T$

[Diagram: Smaller copy of the conical pendulum diagram in the top right with handwritten force annotations: coordinate axes $+y$ vertically upward and $+x$ horizontally inward toward the circle center; string tension $S$ along the string (angle $\beta$ with vertical dashed line, decomposed into vertical and horizontal components); weight $mg$ pointing vertically downward.]

**Handwritten Notes:**

- Geometry:
  $$R = L\sin\beta$$
- Newton's 1st law in the $y$-direction:
  $$\text{NI}(y): \quad 0 = S\cos(\beta) - mg \iff S = \frac{mg}{\cos\beta}$$
- Newton's 2nd law in the $x$-direction (radial/centripetal):
  $$\text{NII}(x): \quad \cancel{m} \cdot a_c = S\sin(\beta) = \cancel{m}g\frac{\sin\beta}{\cos\beta}$$
- Kinematic relations:
  $$a_c = g \cdot \frac{\sin\beta}{\cos\beta}, \qquad a_c = \frac{v^2}{R}, \qquad v = \frac{2\pi R}{T}$$
- Expressing $a_c$ in terms of $R$ and $T$:
  $$a_c = \frac{v^2}{R} = \left(\frac{2\pi R}{T}\right)^2 \frac{1}{R} = \frac{4\pi^2 R^{\cancel{2}}}{T^2 \cancel{R}}$$
- Equating the two expressions for $a_c$ and solving for $T$:
  $$\frac{4\pi^2 \cdot R}{T^2} = g\frac{\sin\beta}{\cos\beta} \implies T = \sqrt{\frac{4\pi^2 R}{g} \cdot \frac{\cos\beta}{\sin\beta}}$$
- Substituting $R = L\sin\beta$:
  $$T = \sqrt{\frac{4\pi^2 L\cos\beta}{g}}$$
  *(double-underlined; equivalently $T = 2\pi\sqrt{\frac{L\cos\beta}{g}}$)*

---

## Slide 35: Eksempel: Find $v_{\min}$ så personen bliver hængende på væggen

**Eksempel** — Find $v_{\min}$ så personen bliver hængende på væggen

[Diagram: Vertical hollow cylinder (rotor amusement park ride) rotating about its vertical central axis (indicated by a curved rotation arrow on top). A stick-figure person is pressed against the left inner vertical wall.]

**Handwritten Notes:**

- Coordinate system drawn above the cylinder: $+y$ vertically upward, $+x$ horizontally inward (to the right, toward the cylinder's axis).
- Cylinder radius $R$ drawn from center to rim on top.
- Free-body diagram on the person:
  - Static friction $f_s$ pointing vertically upward ($+y$).
  - Weight $mg$ pointing vertically downward ($-y$).
  - Normal force $N$ from the wall pointing horizontally inward ($+x$).
- Newton's 1st law in the $y$-direction:
  $$\text{NI}(y): \quad 0 = f_s - mg \implies \boxed{f_s = mg}$$
- Newton's 2nd law in the $x$-direction:
  $$\text{NII}(x): \quad m a = N$$
- `Kinematisk betragtning`:
  $$a = a_c = \frac{v^2}{R}$$
  $$m \cdot \frac{v^2}{R} = N \iff v = \sqrt{\frac{R \cdot N}{m}}$$
- Static friction condition at minimum speed $v_{\min}$ (right side):
  $$f_s \le \mu_s \cdot n$$
  $$mg = \mu_s \cdot n \iff \boxed{n = \frac{mg}{\mu_s}}$$
- Substituting $N = n = \dfrac{mg}{\mu_s}$ (red arrow from boxed $n$ into $N$):
  $$v = \sqrt{\frac{R \cdot \cancel{m} g}{\cancel{m} \cdot \mu_s}} = \sqrt{\frac{R \cdot g}{\mu_s}}$$
  *(double-underlined)*

---

## Slide 36: Kursusoverblik

Overblik over forårets forelæsninger, **foreløbig** plan:

- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Usikkerhed
- Uge 4: Eksperimenter
- Uge 5: Kræfter 1 (Kap. 5)
- **Uge 6: Kræfter 2 (Kap. 6)** *(highlighted in yellow)*
- Uge 7: Bevægelsesligninger (Kap. 15)
- Uge 8: Arbejde Og Energi (Kap. 7)
- Påske (30/3)
- Påske (6/4)
- Uge 9: Energibevarelse (Kap. 8)
- Uge 10: Stød Og Impulsbevarelse (Kap. 9)
- Uge 11: Rotation 1 (Kap. 10)
- Uge 12: Rotation 2 (Kap. 11)
- Uge 13: Energitema 1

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
