---
title: "Lecture 8: Work and Energy (With Notes)"
source: "Slides/Lecture 8 - Work and Energy - with notes - Copy-1.pdf"
category: "slides/spring"
language: "da"
pages: 38
topics:
  - "Work (Arbejde)"
  - "Kinetic Energy (Kinetisk energi)"
  - "Work-Energy Theorem (Arbejdssætningen)"
  - "Gravitational Work (Tyngdekraftens arbejde)"
  - "Spring Force and Hooke's Law (Fjederkraft)"
  - "Line Integrals and Variable Forces"
  - "Power and Velocity (Effekt og hastighed)"
  - "Mechanics and Uncertainty Review"
---

# Fysik PG 10060 — Forårs-forelæsning #8: Arbejde og Energi (Med Noter)

- **Course:** Fysik PG 10060
- **Lecturer:** Alexander Bagger, Lektor, DTU Fysik
- **Reference Textbook:** *University Physics* (OpenStax), Kap. 7

---

## Slide 1: Fysik PG 10060 — Forårs-forelæsning #8: Arbejde og Energi

*(Title / Cover slide)*

**Fysik PG 10060**

**Forårs-forelæsning #8**  
*Arbejde og Energi*

Forelæser:  
Alexander Bagger,  
Lektor, DTU Fysik

**Handwritten Notes:**
- `Med Noter!` (underlined in red)

---

## Slide 2: Kursusoverblik

**Overblik over forårets forelæsninger, foreløbig plan:**

- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Usikkerhed
- Uge 4: Eksperimenter
- Uge 5: Kræfter 1 (Kap. 5)
- Uge 6: Kræfter 2 (Kap. 6)
- Uge 7: Bevægelsesligninger (Kap. 15)
- **Uge 8: Arbejde Og Energi (Kap. 7)** *(highlighted in yellow)*
- Påske (30/3)
- Påske (6/4)
- Uge 9: Energibevarelse (Kap. 8)
- Uge 10: Stød Og Impulsbevarelse (Kap. 9)
- Uge 11: Rotation 1 (Kap. 10)
- Uge 12: Rotation 2 (Kap. 11)
- Uge 13: Energitema 1

**Dagens forelæsning:**  
Uge 8: Arbejde og Energi

[Diagram: Illustration of a cyclist riding over a green hill. At the bottom left: "Kinetic energy"; cycling uphill: "Energy in"; at the crest of the hill: "Potential energy"; coasting downhill: "Energy out"; at the bottom right: "Kinetic energy".]

- Arbejde
- Energi
- Power/Effekt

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

$$\frac{dv}{dt} = a \Rightarrow v(t) = \int_{0}^{t} a(t)\,dt + v_0$$

$$\frac{dx}{dt} = v \Rightarrow x(t) = \int_{0}^{t} v(t)\,dt + x_0$$

**Handwritten Notes:**
- Red arrow pointing to the fourth constant-acceleration equation: $v^2 = v_0^2 + 2a(x - x_0)$ ($x, v, a$; no $t$).

---

## Slide 4: Repetition (Kinematik 2D): Relevante formler

### Projektilbevægelse (skrå kast)

[Diagram: Vertical black axis pointing upward labeled $y$, paired with a downward green arrow labeled $g$.]

**Affyring/Landing Horizontal:**

- Tid:
$$T_{\text{tof}} = \frac{2v_0 \sin(\theta_0)}{g}$$

- Bane ligning:
$$y = \tan(\theta_0)\,x - \left[\frac{g}{2v_0^2 \cos^2(\theta)}\right]x^2$$

- Højeste punkt:
$$y = \frac{(v_0 \sin(\theta))^2}{2g}$$

- Længde:
$$R = \frac{v_0^2 \sin(2\theta_0)}{g}$$

**Generelt:**

$$x(t) = v_{0x}t$$

$$y(t) = v_{0y}t - \frac{1}{2}gt^2$$

$$v_x(t) = v_{0x}$$

$$v_y(t) = v_{0y} - gt$$

$$v_y^2 = v_{0y}^2 - 2g(y - y_0)$$

$$v^2 = v_0^2 - 2g(y - y_0)$$

$$y(x) = y_0 + \tan(\theta)\,x - \frac{g}{2v_0^2 \cos^2(\theta)}x^2$$

### Cirkel bevægelse

$$v = \frac{2\pi r}{T}$$

$$a_c = \frac{v^2}{r}$$

$$a_T = \frac{d|\mathbf{v}|}{dt}$$

### Relativ bevægelse

$$\mathbf{v}_{PS} = \mathbf{v}_{PS'} + \mathbf{v}_{S'S}$$

$$\mathbf{a}_{PS} = \mathbf{a}_{PS'} + \mathbf{a}_{S'S}$$

### Trigonometriske formler

---

## Slide 5: Repetition (Usikkerhed): Relevante formler

### Angivelse af usikkerhed

- $x$: bedste bud på størrelse
- $\delta x$: usikkerhed, positiv størrelse
- $x \pm \delta x$: absolut usikkerhed
- $\frac{\delta x}{|x|}$: relativ usikkerhed

### Måleserie

Standardafgivelsen er

$$\delta x = \sqrt{\frac{\sum (\bar{x} - x_i)^2}{N - 1}} \quad \text{(målingerne er en stikprøve)}$$

Usikkerheden på gennemsnittet, $\bar{x}$, er

$$\delta \bar{x} = \frac{\delta x}{\sqrt{N}}$$

$\rightarrow$ standard deviation of the mean (SDOM).

### Normal fordeling

$$f(x) = \frac{1}{\sqrt{2\pi}\sigma} e^{-\frac{1}{2\sigma^2}(x - \mu)^2}$$

$$P(\mu - \delta x \le x \le \mu + \delta x) = 0.68$$

$$P(\mu - 2\delta x \le x \le \mu + 2\delta x) = 0.95$$

$$P(\mu - 3\delta x \le x \le \mu + 3\delta x) = 0.99$$

### Tilfældige og systematiske usikkerheder

$$\delta x = \sqrt{(\delta x_{\text{tilfældige}})^2 + (\delta x_{\text{systematiske}})^2}$$

### Beregninger med størrelser med usikkerhed

**Beregn $z = x \pm y$:**

- Uafhængige usikkerheder:
$$z \pm \delta z = x \pm y \pm \sqrt{\delta x^2 + \delta y^2}$$

- Afhængige usikkerheder:
$$z \pm \delta z = x \pm y \pm \delta x + \delta y$$

> **[Formula Verification Note]** For dependent uncertainties in $z = x \pm y$, the upper bound on the combined uncertainty is $\delta z = \delta x + \delta y$, so the full expression should include parentheses: $z \pm \delta z = (x \pm y) \pm (\delta x + \delta y)$.

**Beregn $z = x \cdot y$:**

- Uafhængige usikkerheder (relativ):
$$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta x}{|x|}\right)^2}$$

> **[Formula Verification Note]** The slide contains a typographical error in the second term under the square root, repeating $\frac{\delta x}{|x|}$ instead of $\frac{\delta y}{|y|}$. The verified standard formula for independent uncertainties in $z = x \cdot y$ is:
> $$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta y}{|y|}\right)^2}$$

- Afhængige usikkerheder (relativ):
$$\frac{\delta z}{|z|} = \frac{\delta x}{|x|} + \frac{\delta y}{|y|}$$

### Fejlophobningsloven

$$z = f(x, y), \quad x \pm \delta x, \quad y \pm \delta y$$

- Uafhængige usikkerheder:
$$\delta z = \sqrt{\left(\frac{\partial f}{\partial x}\delta x\right)^2 + \left(\frac{\partial f}{\partial y}\delta y\right)^2}$$

- Afhængige usikkerheder:
$$\delta z = \left|\frac{\partial f}{\partial x}\right|\delta x + \left|\frac{\partial f}{\partial y}\right|\delta y$$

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

## Slide 7: Repetition (Newtons love): Relevante formler

### Newtons love

- **N1:**
$$\sum F = 0 \Longrightarrow v = \text{konstant}$$

- **N2:**
$$\sum F = ma$$

- **N3:**
$$\vec{F}_{AB} = -\vec{F}_{BA}$$

### Fem vigtige kræfter i mekanik

[Diagram: Five small free-body diagrams illustrating fundamental mechanical forces:
1. **Tyngdekraft:** Orange block with downward red vector $\vec{w}$, labeled $\vec{w} = \vec{F}_g = m\vec{g}$.
2. **Normalkraft:** Two blocks—one on a horizontal surface with upward perpendicular vector $\vec{n}$, and one on an inclined plane with perpendicular vector $\vec{n}$ pointing up and right.
3. **Snorkraft:** Hand pulling an orange block on a horizontal surface via a string angled up-left, with red vector $\vec{T}$ along the string.
4. **Gnidningskraft:** Orange block on a horizontal surface with upward normal vector $\vec{n}$ and horizontal leftward friction vector $\vec{f}$.
5. **Fjederkraft:** Horizontal spring anchored at a wall on the left and attached to a block on the right resting on a horizontal surface.]

Enheden for kraft: $\text{N} = \text{kg}\cdot\text{m/s}^2$

**Handwritten Notes:**
- Red arrow pointing to `Fjederkraft`.

---

## Slide 8: Repetition (kræfter 2): Relevante formler

### Hooke's lov for fjederkraften

$$F_{\text{fjeder}} = -k \cdot (x - x_0)$$

### Gnidning og modstandskræfter

- Kinematisk gnidning:
$$f_k = \mu_k n$$

- Statisk gnidning:
$$f_s \le \mu_s n$$

- Luft- og vandmodstand (generelt):
$$F_d = b \cdot v^n$$

- Luft- og vandmodstand (drag):
$$f = D \cdot v^2, \qquad D = \frac{1}{2} \cdot \rho_{\text{luft}} \cdot C_D \cdot A$$

- Rundt object der falder i et medium (drag) — Stokes' law:
$$F_s = 6\pi r \eta v$$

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
- Red underline under $F_{\text{fjeder}} = -k \cdot$ in Hooke's law.

---

## Slide 9: Relevante formler (bevægelses ligninger): relevante formler

### Eulers metode

$$x(t + \Delta t) \approx x(t) + v(t)\Delta t$$

$$v(t + \Delta t) \approx v(t) + a(t)\Delta t$$

### Eulers-Cromers metode

$$v(t + \Delta t) \approx v(t) + a(t)\Delta t$$

$$x(t + \Delta t) \approx x(t) + v(t + \Delta t)\Delta t$$

### Scipy `solve_ivp`

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.integrate import solve_ivp
t1 = 0.0
t2 = 10.0
m = 1.0
k = 10.0
def f(t,y):
    x,v = y
    return [v,-k*x/m]
sol = solve_ivp(f,[t1,t2],y0=[0.1,0.0],atol=1e-8,rtol=1e-8)
t = sol.t
x = sol.y[0]
v = sol.y[1]
```

### Events

```python
def hit_ground(t,z):
    y,v = z
    return y
```

```python
hit_ground.terminal = True
hit_ground.direction = -1
```

---

## Slide 10: Relevante formler

**Arbejde udført af en konstant kraft for en retlinet bevægelse:**

$$W = \vec{F} \cdot \vec{s} = Fs\cos\phi \qquad (\phi \text{ er vinklen mellem } \vec{F} \text{ og } \vec{s})$$

---

**Arbejde udført af en positionsafhængig kraft for en retlinet bevægelse:**

$$W = \int_{x_1}^{x_2} F(x)\,dx$$

- Eks: Fjederkraftens arbejde:
$$W_{\text{fjeder}} = \frac{1}{2}kx_1^2 - \frac{1}{2}kx_2^2$$

- Eks: tyngdekraft arbejde:
$$W_{\text{tyngdekraft}} = mg(x_1 - x_2)$$

---

**Arbejde udført af en kraft langs en kurvet bevægelse:**

$$W = \int_{P_1}^{P_2} \vec{F} \cdot d\vec{l}$$

---

**Arbejdssætningen:** Det **totale** arbejde udført af **alle** kræfter er lig ændringen i kinetisk energi

$$W_{\text{tot}} = \Delta K = K_2 - K_1 \qquad K = \frac{1}{2}mv^2$$

---

**Effekt af en konstant kraft for en retlinet bevægelse:**

$$P = \frac{\Delta W}{\Delta t} = F\,v$$

**Handwritten Notes:**
- Red underlines emphasizing: `Arbejde` (in all three work definitions), $\vec{F}$, $\vec{s}$, $dx$, $x_1^2$, $x_2^2$, $d\vec{l}$, `Arbejdssætningen`, $W_{\text{tot}}$, $\Delta K$, $\frac{1}{2}mv^2$ (bracketed underneath), `Effekt`, $F$, and $v$.

---

## Slide 11: Fra Newtons ligning til Energi og arbejde

[Diagram: Three images from left to right connected by arrows: (1) Isaac Newton sitting beneath an apple tree with a falling red apple, (2) blue arrow pointing to a photo of wind turbines and solar panels, (3) an icon of a running person.]

**Handwritten Notes:**
- Labels under the three images: `Newton` $\rightarrow$ `Energy` | `arbejde`.
- Derivation on the left from Newton's 2nd law:
  - $\text{N2}: \quad m \cdot a = F(x)$
  - $m \cdot \frac{dv}{dt} = F(x)$
  - $m \cdot \frac{dv}{dx} \cdot \underbrace{\frac{dx}{dt}}_{v} = F(x)$
  - $m \cdot v \cdot \frac{dv}{dx} = F(x)$
  - $\int m v \, dv = \int F(x)\,dx$
  - Boxed result:
    $$\underbrace{\frac{1}{2} m v^2}_{\text{Kinetisk Energy}} = \int F(x)\,dx = W$$
  - Arrow pointing to the boxed equation labeled `Arbejds sætning`.
  - Arrow pointing to $W$ labeled `Arbejde`.

> **[Formula Verification Note]** Writing the derivation with definite limits from state $1$ ($x_1, v_1$) to state $2$ ($x_2, v_2$) yields the full work-energy theorem:
> $$\int_{v_1}^{v_2} m v\,dv = \frac{1}{2}mv_2^2 - \frac{1}{2}mv_1^2 = \Delta K = \int_{x_1}^{x_2} F(x)\,dx = W$$
> The slide's indefinite-integral shorthand implicitly takes $v_1 = 0$.

---

## Slide 12: Eksempel — Kinetisk energi og arbejdssætningen

[Diagram: A block of mass $m$ sliding to the right along a horizontal $x$-axis from initial position $x_1$ (dashed outline, speed $v_1$) to final position $x_2$ (solid orange block, speed $v_2$) under a constant rightward force $\vec{F}$. A blue displacement arrow below the axis from $x_1$ to $x_2$ is labeled $\vec{s}$.]

**Handwritten Notes:**
- Red underlines on the diagram under $v_1$, $v_2$, $m$, $\vec{F}$, $x$, $x_1$, $\vec{s}$, $x_2$.
- Derivation below the diagram:
  - $\text{N2}(x): \quad m \cdot [a] = F, \quad a \text{ er konstant}$
  - Konstant acc. formel:
    $$v_2^2 = v_1^2 + 2 a \cdot s \iff a = \frac{v_2^2 - v_1^2}{2s}$$
  - Substituting $a$ into N2:
    $$m \cdot \left(\frac{v_2^2 - v_1^2}{2s}\right) = F$$
  - Multiplying through by $s$:
    $$\iff \underbrace{\frac{1}{2} m v_2^2}_{\substack{\text{Kinetisk Energy} \\ K_2}} - \underbrace{\frac{1}{2} m v_1^2}_{K_1} = \underbrace{F \cdot s}_{\text{Arbejde}} \;\rightarrow\; \boxed{\Delta K = W}$$

---

## Slide 13: Definition af arbejde

[Diagram: A block sliding along a horizontal $x$-axis from an initial position (pale orange) to a final position (solid orange) over a rightward blue displacement vector $\vec{s}$, while a constant rightward pink force vector $\vec{F}$ acts on it.]

**Handwritten Notes:**
- Top right: $W = \vec{F} \cdot \vec{s} = F \cdot s \cdot \cos(\theta)$ (written using bar vector notation $\bar{F} \cdot \bar{s}$, with $\theta$ underlined).
- Above the block: $W = F \cdot s \quad (\theta = 0)$, with arrow pointing to the displacement.
- Above $\vec{F}$: `konstant` with downward arrow, and unit `(N)` next to $\vec{F}$.
- Next to $\vec{s}$: unit `(m)`.
- Bottom (dimensional/unit analysis):
  $$[W] = \text{N} \cdot \text{m} = \underbrace{\text{kg} \cdot \frac{\text{m}}{\text{s}^2}}_{\text{N}} \cdot \text{m} = \text{kg}\frac{\text{m}^2}{\text{s}^2} = \text{Joule} \; (\underline{\text{J}})$$

---

## Slide 14: Arbejde fra en konstant kraft

$$W = \vec{F} \cdot \vec{s}$$

[Diagram: Three cases (a), (b), (c) of a block displaced rightward by $\vec{s}$ under a constant force $\vec{F}$ at angle $\phi$ to the displacement, each accompanied by a vector component diagram showing $F_\parallel = F\cos\phi$ and $F_\perp$:
- **(a)** $\vec{F}$ points up and right at an acute angle $\phi$ ($0^\circ \le \phi < 90^\circ$); $F_\parallel = F\cos\phi$ points in the same direction as $\vec{s}$ (positive work).
- **(b)** $\vec{F}$ points up and left at an obtuse angle $\phi$ ($90^\circ < \phi \le 180^\circ$); $F_\parallel = F\cos\phi$ points opposite to $\vec{s}$ (negative work).
- **(c)** $\vec{F}$ points straight upward at $\phi = 90^\circ$, perpendicular to $\vec{s}$ (zero work).]

**Handwritten Notes:**
- Red box drawn around $W = \vec{F} \cdot \vec{s}$.
- Left side: $\vec{F} \cdot \vec{s} = F \cdot s \cdot \cos\theta$ (bar notation $\bar{F}\cdot\bar{s}$, small arrow under $\theta$), with a small unit-circle sketch below highlighting the negative-cosine half on the left of the vertical axis.
- On **(a)**: $W > 0$, red rightward arrow below $\vec{s}$, red arc inside angle $\phi$.
- On **(b)**: $W < 0$ with a leftward arrow indicating $F_\parallel$ opposes motion, red rightward arrow below $\vec{s}$.
- On **(c)**: $W = 0$, red right-angle symbol drawn on the block between $\vec{F}$ and horizontal, red rightward arrow below $\vec{s}$.

---

## Slide 15: Arbejde - vægtløfter

Vær opmærksom på hvilket objekt kraften udfører et arbejde på

[Diagram: Three illustrations of a weightlifter lowering a barbell vertically downward by displacement $\vec{s}$:
- **(a)** Weightlifter lowering the barbell from shoulder height to the floor; blue downward arrow labeled $\vec{s}$.
- **(b)** Focus on the weightlifter's hands: downward force vector $\vec{F}_{\text{barbell on hands}}$ acting on the hands, alongside the downward displacement $\vec{s}$.
- **(c)** Focus on the barbell: upward force vector $\vec{F}$ (hands pushing upward on the barbell), alongside the downward displacement $\vec{s}$.]

**Handwritten Notes:**
- On **(b)**: $\vec{F}_{\text{barbell on hands}}$ underlined in red. Below diagram: two downward arrows labeled $F$ and $s$, followed by $\Rightarrow W > 0$.
- On **(c)**: Top right: $\cos(180^\circ) = -1$ and $\phi = 180^\circ$. Below diagram: one upward arrow (for $\vec{F}$) and one downward arrow (for $\vec{s}$), followed by $W < 0$.

---

## Slide 16: Vevox Quiz 1 (Question) — Tre kasser forbundet med snore

*(Vevox ID: 121-113-044 — Question slide)*

Tre kasser er forbundet. Snore og trisser kan regnes for masseløse. Når kasse C slippes, bevæger den sig nedad, B bevæger sig op ad skråplanet og A bevæger sig mod højre.

Når hver kasse har bevæget sig stykket $d$, har tyngdekraften udført et arbejde som er

[Diagram: Three connected blocks. Block A sits on a horizontal surface at the left, connected by a horizontal string passing over a pulley at the base of a $36.9^\circ$ incline to Block B on the incline. Block B is connected by a string running up the incline over a pulley at the top to hanging Block C on the right.]

- **A.** Positivt på både A, B og C
- **B.** Nul på A, positivt på B og negativt på C
- **C.** Nul på A, negativt på B og positivt på C.
- **D.** Ingen af ovenstående

---

## Slide 17: Vevox Quiz 1 (Results & Solution) — Tre kasser forbundet med snore

*(Vevox ID: 121-113-044 — Preparing Results, 103 responses)*

Tre kasser er forbundet. Snore og trisser kan regnes for masseløse. Når kasse C slippes, bevæger den sig nedad, B bevæger sig op ad skråplanet og A bevæger sig mod højre.

Når hver kasse har bevæget sig stykket $d$, har tyngdekraften udført et arbejde som er

- **A.** Positivt på både A, B og C — **7.77%**
- **B.** Nul på A, positivt på B og negativt på C — **7.77%**
- **C.** Nul på A, negativt på B og positivt på C. — **82.52%** *(Correct answer — marked with red checkmark)*
- **D.** Ingen af ovenstående — **1.94%**

**Handwritten Notes:**
- Red checkmark `✓` next to **C**, with red brackets underlining `Nul på A`, `negativt på B`, and `positivt på C`.
- Annotations on the diagram:
  - **Block A:** Downward arrow $mg$, rightward arrow $s$; above: $F s \cos 90 = 0$, $\theta = 90$.
  - **Block B:** Downward arrow $mg$, arrow up the incline $s$; above: $\theta > 90$, $F s \cos\theta < 0$.
  - **Block C:** Downward arrow $mg$, downward arrow $s$ (same direction, so work is positive).

---

## Slide 18: Arbejde udført af tyngdekraften

$$W_{\text{tyngde}} = \vec{F} \cdot \vec{s} = -mg(y_2 - y_1)$$

[Diagram: Vertical $y$-axis pointing upward from origin $O$ on the ground. An orange block moves along a curved dashed blue path from initial height $y_1$ down to final height $y_2$. At an intermediate point along the curve, two forces act on the block: downward gravity $\vec{w} = m\vec{g}$ and an arbitrary other force $\vec{F}_{\text{andre}}$ pointing up and right.]

- **Tyngdekraftens arbejde afhænger kun af forskellen mellem start- og sluthøjde og ikke banens vej!**
- Arbejdet fra tyngdekraften er positiv, hvis legemet bevæger sig ned ad.
- Arbejdet fra tyngdekraften er negativ, hvis legemet bevæger sig op ad.

**Handwritten Notes:**
- Red circle around the $y$-axis label `y`.
- Red brackets under `-`, `m`, and `g` in $-mg(y_2 - y_1)$.
- Red arrow pointing up to $y_2$ labeled `slut`, and red arrow pointing up to $y_1$ labeled `start`.

---

## Slide 19: Energi

- **Kinetisk energi:** $E = \frac{1}{2}mv^2$  
  [Diagram: Small airplane with four force vectors: Lift (up), Weight (down), Thrust (left), Drag (right).]

- **Potentiel energi:** $E = mgh$  
  [Diagram: Photo of a skydiver falling high above the Earth.]

- **Elektriskenergi:** $E = IU = \frac{U^2}{R}$  
  [Diagram: Glowing incandescent light bulb.]

> **[Formula Verification Note]** The formula $IU = \frac{U^2}{R}$ gives **electrical power** $P$ (in Watts, $\text{J/s}$), not electrical energy $E$ (in Joules). Electrical energy dissipated over a time interval $t$ is:
> $$E = P \cdot t = IUt = \frac{U^2}{R}t$$

- **Kerneenergi:** $E = mc^2$  
  [Diagram: Photo of nuclear power plant cooling towers.]

- **Strålingsenergi:** $E = \hbar\omega$  
  [Diagram: Cosmic/galaxy illustration representing electromagnetic radiation.]

- **Indre energi:** $E = c_v N T$  
  [Diagram: Steaming kettle heating on a red burner. Here $c_v$ denotes the heat capacity per particle at constant volume and $N$ is the number of particles (equivalently $U = n C_V T$ using moles $n$ and molar heat capacity $C_V$).]

**Handwritten Notes:**
- Large red box enclosing the top two mechanical energy forms (`Kinetisk energi` and `Potentiel energi`)—highlighting the focus of mechanics.
- Red underlines beneath $E = IU = \frac{U^2}{R}$ and $E = c_v N T$.

---

## Slide 20: Potentiel $\Leftrightarrow$ bevægelsesenergi

[Diagram: Two illustrations of energy conversion:
1. **Left:** A person standing on a ledge holding a red ball ("Potential energy"), then releasing the ball so it falls straight downward ("Potential energy transforming into kinetic energy").
2. **Right:** A swinging blue pendulum suspended from a horizontal bar. Left extreme: "Highest point of swing"; lowest point: "Maximum kinetic energy"; right extreme: "Maximum potential energy (no kinetic energy)".]

**Handwritten Notes:**
- Vertical red bracket along the height of the ledge labeled $h$.
- Underneath the falling-ball diagram:
  $$\underbrace{E = mgh}_{\text{potentiel}} \;\rightarrow\; \underbrace{E = \frac{1}{2}mv^2}_{\text{kinetisk}}$$

---

## Slide 21: Eksempel — Arbejde fra flere kræfter

Bestem arbejde på brændet fra de forskellige kræfter

Vi kender $\mu_k$, $m$, $T$, $\phi$, og strækningen $\Delta s$.

[Diagram: A wooden sled loaded with firewood logs being pulled horizontally to the right by a tractor via a rope angled upward at angle $\phi$ above the horizontal.]

**Handwritten Notes:**
- Top center: $W = \vec{F} \cdot \vec{s} = F \cdot s \cdot \cos\theta$ (using bar notation $\bar{F}\cdot\bar{s}$).
- Red underlines under $\mu_k$ and $m$ in the problem statement.
- Coordinate system sketch: $y$-axis pointing up, $x$-axis pointing right.
- Free-body diagram drawn on the log sled:
  - Normal force $N$ pointing straight up (with right-angle mark at ground)
  - Weight $mg$ pointing straight down
  - Kinetic friction $f_k = \mu_k \cdot N$ pointing left
  - Rope tension $T$ pointing up-right at angle $\phi$ above horizontal, with vertical component labeled $T \cdot \sin(\phi)$
  - Horizontal displacement bracket beneath sled: $|\vec{s}| = \Delta s$ (written $|\bar{s}| = \Delta s$).
- Equilibrium in $y$-direction (Newton's 1st law):
  $$\text{N1}(y): \quad 0 = N - mg + T\sin\phi$$
  $$\iff N = mg - T\sin\phi$$
- Work done by each individual force:
  - $W_{\text{tyngde}} = mg\,\Delta s\cos(90^\circ) = 0$
  - $W_N = N \cdot \Delta s\cos(90^\circ) = 0$
  - $W_f = \mu_k \cdot N \cdot \Delta s \cdot \cos(180^\circ) = -\mu_k N \Delta s = -\mu_k \cdot (mg - T\sin\phi) \cdot \Delta s$
  - $W_T = T \cdot \Delta s \cdot \cos\phi$
- Total work:
  $$W_{\text{total}} = \cancelto{0}{W_{\text{tyngde}}} + \cancelto{0}{W_N} + W_f + W_T$$
  $$= \underbrace{\left(T\cdot\cos\phi - \mu_k(mg - T\sin\phi)\right)}_{\sum F_x} \cdot \Delta s$$

---

## Slide 22: Kinetisk energi og arbejdssætningen

[Diagram: Same block displacement diagram as Slide 12: mass $m$ moves horizontally along $x$ from $x_1$ (speed $v_1$) to $x_2$ (speed $v_2$) through displacement $\vec{s}$ under constant rightward force $\vec{F}$.]

- **Kinetisk energi:**
$$K = \frac{1}{2}mv^2$$

- **Arbejdssætningen:**
$$\Delta K = W_{\text{tot}}$$

**OBS:** Arbejdssætningen relaterer ændringen i den kinetiske energi til det **totale** arbejde udført af **alle** kræfter!

---

## Slide 23: Vevox Quiz 2 (Question) — To isbåde

*(Vevox ID: 121-113-044 — Question slide)*

To isbåde (den ene med masse $m$, den anden med masse $2m$) kører om kap på en gnidningsfri, vandret tilfrosset sø. Begge isbåde starter fra hvile, og vinden påvirker begge isbåde med samme konstante kraft.

**Hvilken af isbådene krydser mållinjen med størst kinetisk energi?**

[Diagram: Two iceboats racing from a "Start" line to a "Finish" line separated by distance $s$. The red iceboat has mass $m$ and experiences rightward wind force $F$; the blue iceboat has mass $2m$ and experiences the same rightward wind force $F$.]

- **A.** Den med masse $m$: Den har dobbelt så megen kinetisk energi
- **B.** Den med masse $2m$: Den har dobbelt så megen kinetisk energi
- **C.** Den med masse $2m$: Den har 4 gange så megen kinetisk energi
- **D.** De krydser begge målstregen med samme mængde kinetisk energi

---

## Slide 24: Vevox Quiz 2 (Results & Solution) — To isbåde

*(Vevox ID: 121-113-044 — Preparing Results, 96 responses)*

To isbåde (den ene med masse $m$, den anden med masse $2m$) kører om kap på en gnidningsfri, vandret tilfrosset sø. Begge isbåde starter fra hvile, og vinden påvirker begge isbåde med samme konstante kraft.

**Hvilken af isbådene krydser mållinjen med størst kinetisk energi?**

- **A.** Den med masse $m$: Den har dobbelt så megen kinetisk energi — **4.17%**
- **B.** Den med masse $2m$: Den har dobbelt så megen kinetisk energi — **36.46%**
- **C.** Den med masse $2m$: Den har 4 gange så megen kinetisk energi — **10.42%**
- **D.** De krydser begge målstregen med samme mængde kinetisk energi — **48.96%** *(Correct answer — marked with red checkmark)*

**Handwritten Notes:**
- Red underlines under `m`, `størst kinetisk energi`, and `s`; red circles around both wind force vectors $F$ connected by a double-headed arrow (showing equal force).
- Red checkmark `✓` beside **D**.
- Work-energy analysis (right side):
  $$\Delta K = W_{\text{tot}} = F \cdot s$$
  - Blå: $\Delta K = \boxed{K_{\text{slut}}^{\text{blå}}} = \boxed{F \cdot s}$
  - rød: $\Delta K = \boxed{K_{\text{slut}}^{\text{rød}}} = \boxed{F \cdot s}$
  - (Both boats have the exact same final kinetic energy $F \cdot s$.)
- Follow-up question (`hvem vinder?`) at the bottom:
  $$K_{\text{rød}} = K_{\text{blå}}$$
  $$\cancel{\frac{1}{2}}\cancel{m} \cdot v_r^2 = \cancel{\frac{1}{2}} \cdot 2\cancel{m} \cdot v_b^2$$
  $$v_r = \sqrt{2} \cdot v_b$$
  - Label `vinder` with arrow pointing to $v_r$ (the lighter red iceboat is faster and wins the race).

---

## Slide 25: Arbejde og ændring af fart

[Diagram: Three scenarios (a), (b), (c) of a hand exerting a force $F$ on a block moving to the right with velocity $v$ (green arrow) over a rightward displacement $\vec{s}$ (blue arrow), each shown above its corresponding free-body diagram ($n$ up, $w$ down, applied force $F$):
- **(a)** Hand pushes the block to the right (same direction as $v$ and $\vec{s}$); FBD shows $F$ pointing right.
- **(b)** Hand pushes the block to the left (opposite to $v$ and $\vec{s}$); FBD shows $F$ pointing left.
- **(c)** Hand pushes straight downward on top of the block (perpendicular to $v$ and $\vec{s}$); FBD shows $F$ pointing down alongside $w$, balanced by a larger upward $n$.]

**Handwritten Notes:**
- **Under (a):** Red rightward arrow labeled $F$ above hand.
  - $W_{\text{tot}} > 0$
  - $\Delta K > 0$
  - `Slut fart > start fart`
- **Under (b):** Red arrows indicating motion right while force pushes left.
  - $W_{\text{tot}} < 0$
  - $\Delta K < 0$
  - `Slut fart < start fart`
- **Under (c):** Red downward arrow above hand and red right-angle mark between force and velocity $v$.
  - $W_{\text{tot}} = 0$
  - $\Delta K = 0$
  - `Slut = start`

---

## Slide 26: Vevox Quiz 3 (Question) — Forbundne kasser (6.00 kg og 8.00 kg)

*(Vevox ID: 121-113-044 — Question slide)*

En $6.00\text{-kg}$ kasse og en $8.00\text{-kg}$ kasse er forbundet som vist. Når de slippes, accelererer $6.00\text{-kg}$ kassen nedad og $8.00\text{-kg}$ kassen accelererer mod højre. Når hver kasse har bevæget sig $2.00\text{ m}$, er det samlede arbejde på $8.00\text{-kg}$ kassen

[Diagram: An $8.00\text{ kg}$ yellow block rests on a horizontal tabletop, connected by a horizontal string passing over a pulley clamped to the edge of the table to a hanging $6.00\text{ kg}$ red block.]

- **A.** Større end på 6.00-kg kassen
- **B.** Det samme som på 6.00-kg kassen
- **C.** Mindre end på 6.00-kg kassen.
- **D.** Der er ikke tilstrækkelig information til at kunne afgøre det

---

## Slide 27: Vevox Quiz 3 (Results & Solution) — Forbundne kasser (6.00 kg og 8.00 kg)

*(Vevox ID: 121-113-044 — Preparing Results, 93 responses)*

En $6.00\text{-kg}$ kasse og en $8.00\text{-kg}$ kasse er forbundet som vist. Når de slippes, accelererer $6.00\text{-kg}$ kassen nedad og $8.00\text{-kg}$ kassen accelererer mod højre. Når hver kasse har bevæget sig $2.00\text{ m}$, er det samlede arbejde på $8.00\text{-kg}$ kassen

- **A.** Større end på 6.00-kg kassen — **36.56%** *(Correct answer — red arrow from derivation points to A)*
- **B.** Det samme som på 6.00-kg kassen — **46.24%**
- **C.** Mindre end på 6.00-kg kassen. — **15.05%**
- **D.** Der er ikke tilstrækkelig information til at kunne afgøre det — **2.15%**

**Handwritten Notes:**
- Top right (force-times-distance approach):
  - $W = F \cdot s$
  - $W_M = T \cdot d$
  - $W_m = (mg - T)\,d$
- On the diagram:
  - $8.00\text{ kg}$ block labeled $M$, rightward tension $T$ drawn on string.
  - $6.00\text{ kg}$ block labeled $m$, upward tension $T$, downward gravity $mg$, and downward displacement arrow $d$.
- Bottom (work-energy theorem approach):
  $$W_M^{\text{tot}} = \Delta K = K_2 - \cancelto{0}{K_1} = \boxed{\frac{1}{2} M \cdot v^2}$$
  $$W_m^{\text{tot}} = \Delta K = K_2 - \cancelto{0}{K_1} = \boxed{\frac{1}{2} m \cdot v^2}$$
  - Double-headed arrow between $v^2$ and $v^2$ labeled `ens` (both blocks have the same speed $v$).
  - Since $M = 8.00\text{ kg} > m = 6.00\text{ kg}$, $W_M^{\text{tot}} > W_m^{\text{tot}}$, with a long red arrow pointing up from $\frac{1}{2} M \cdot v^2$ to **Option A**.

---

## Slide 28: Break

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

## Slide 29: Arbejde for retlinet bevægelse med en positionsafhængig kraft

$$W = \int_{x_1}^{x_2} F(x)\,\mathrm{d}x$$

[Diagram: Plot of a smooth curve $F_x$ versus $x$ between $x_1$ and $x_2$. The area under the curve is partitioned into vertical rectangular strips of width $\Delta x_i$ and height $F_{xi}$ (Riemann sum), with one representative strip shaded in light orange.]

---

## Slide 30: Arbejde fra en fjederkraft

Fjederkraft (Hookes lov):

$$F_{\text{fjeder}} = -kx$$

Nulpunkt: Altid $x = 0$ ved den ustrakte fjeder

[Diagram: Four panels on the right illustrating a horizontal spring-block system and its force graph:
1. Unstretched spring at $x = 0$: $F_x = 0$.
2. Stretched spring ($x > 0$): leftward restoring force $F_x\hat{i}$; caption: "$F_x = -kx$ is negative because $x$ is positive."
3. Compressed spring ($x < 0$): rightward restoring force $F_x\hat{i}$; caption: "$F_x = -kx$ is positive because $x$ is negative."
4. Plot of $F_x$ versus $x$: straight line of negative slope $-k$ passing through the origin, with the negative area under the line between $x_i$ and $x_f$ shaded in light brown.]

**Handwritten Notes:**
- Red underlines under $F_{\text{fjeder}}$ and $-kx$, with a long red arrow connecting $-kx$ to the linear $F_x(x)$ graph at bottom right.
- Derivation on the left:
  $$W = \int_{x_1}^{x_2} F(x)\,dx$$
  $$W_{\text{fjeder}} = \int_{x_1}^{x_2} -kx\,dx = \left[-\frac{1}{2}kx^2\right]_{x_1}^{x_2} = -\frac{1}{2}kx_2^2 - \left(-\frac{1}{2}kx_1^2\right)$$
  $$\boxed{W_f = \frac{1}{2}kx_1^2 - \frac{1}{2}kx_2^2}$$

---

## Slide 31: Vevox Quiz 4 (Question) — Fjeder og stålkugle

*(Vevox ID: 121-113-044 — Question slide)*

En (masseløs) fjeder placeret på en glat, horisontal overflade bliver trykket $4.35\text{ cm}$ sammen fra ligevægtspositionen. Fjederen har en fjederkonstakt $k$ på $1460\text{ N/m}$. En stålkugle med en masse på $0.075\text{ kg}$ placeres dernæst foran fjederen, der så bliver sluppet.

**Med hvilken hastighed forlader kuglen fjederen ?**

[Diagram: Three stages of a horizontal spring launcher:
- **(a)** Uncompressed spring with end-plate at equilibrium position $x_0$.
- **(b)** Spring compressed to position $x_c$ (red arrow from $x_0$ to $x_c$) with a blue steel ball placed against the end-plate at rest ($v_x = 0$).
- **(c)** Spring back at equilibrium position $x_0$ as the ball leaves to the right with velocity $v_x = ?$.]

- **A.** 6.1 m/s
- **B.** 2.3 m/s
- **C.** 5.1 m/s
- **D.** 4 m/s
- **E.** 8.4 m/s
- **F.** 3.7 m/s

**Handwritten Notes:**
- Red underlines under `4.35 cm`, `k`, and `1460 N/m`, with a red arrow from `4.35 cm` pointing to diagram (b).
- Formula hints written beside the options:
  $$W_F = \frac{1}{2}k \cdot x^2$$
  $$E_K = \frac{1}{2} \cdot m \cdot v^2$$
- Note beside the ball in (b): `0.075 g` *(handwritten unit slip for $0.075\text{ kg}$; corrected on Slide 32)*.
- Red upward arrow beneath the ball in (c).

---

## Slide 32: Vevox Quiz 4 (Results & Solution) — Fjeder og stålkugle

*(Vevox ID: 121-113-044 — Preparing Results, 85 responses)*

En (masseløs) fjeder placeret på en glat, horisontal overflade bliver trykket $4.35\text{ cm}$ sammen fra ligevægtspositionen. Fjederen har en fjederkonstakt $k$ på $1460\text{ N/m}$. En stålkugle med en masse på $0.075\text{ kg}$ placeres dernæst foran fjederen, der så bliver sluppet.

**Med hvilken hastighed forlader kuglen fjederen ?**

- **A.** 6.1 m/s — **87.06%** *(Correct answer — shaded in red, arrow and checkmarks)*
- **B.** 2.3 m/s — **2.35%**
- **C.** 5.1 m/s — **5.88%**
- **D.** 4 m/s — **2.35%**
- **E.** 8.4 m/s — **2.35%**
- **F.** 3.7 m/s — **0%**

**Handwritten Notes:**
- Red underlines under `1460 N/m` and `0.075 kg`.
- Worked solution:
  $$\begin{cases} W_F = \frac{1}{2}kx^2 \\ E_K = \frac{1}{2}mv^2 \end{cases}$$
  $$\cancel{\frac{1}{2}}kx^2 = \cancel{\frac{1}{2}}mv^2$$
  $$v = \sqrt{\frac{kx^2}{m}} = \sqrt{\frac{1460\text{ N/m} \cdot (0.0435\text{ m})^2}{0.075\text{ kg}}} = 6.1\text{ m/s} \approx 22\text{ km/t}$$

---

## Slide 33: Arbejde for bevægelse langs en kurve

$$W_F = \int_{P_1}^{P_2} \vec{F} \cdot d\vec{l}$$

[Diagram: Two panels illustrating work along a curved path from $P_1$ to $P_2$:
- **(a)** Curved dashed trajectory from $P_1$ to $P_2$ showing an infinitesimal tangent displacement vector $d\vec{l}$ and force vector $\vec{F}$ making angle $\phi$ with the tangent.
- **(b)** Decomposition of $\vec{F}$ into components parallel and perpendicular to $d\vec{l}$: $F_\parallel = F\cos\phi$ along $d\vec{l}$ and $F_\perp$ perpendicular to $d\vec{l}$.]

**Handwritten Notes:**
- Label `kurve integral` with red arrow pointing to $\int_{P_1}^{P_2} \vec{F} \cdot d\vec{l}$, and red underlines beneath $\vec{F}$ and $d\vec{l}$.
- Red curve traced along the trajectory in (a), with equation written below:
  $$dW = \vec{F} \cdot d\vec{l}$$
  *(written in bar vector notation $\bar{F} \cdot d\bar{l}$)*.

---

## Slide 34: Effekt og hastighed

$$dW = \vec{F} \cdot d\vec{r}$$

$$\boxed{P = \frac{dW}{dt} = \vec{F} \cdot \frac{d\vec{r}}{dt} = \vec{F} \cdot \vec{v}}$$

$$P: \quad \frac{\text{J}}{\text{s}} = \text{Watt}$$

**Handwritten Notes:**
- Red underlines highlighting $dW$, $\vec{F}$, $d\vec{r}$, $P$, $dW$ (wavy), $\vec{F}$, $\vec{v}$, $\text{J}$, $\text{s}$, and $\text{Watt}$.

---

## Slide 35: Eksempel — Passo dello Stelvio, Italy

**Passo dello Stelvio, Italy**  
$23.6\text{ km}$ @ $8.2\%$

[Diagram: Photograph on the right showing the famous hairpin switchbacks climbing up Passo dello Stelvio in the Italian Alps.]

**Handwritten Notes:**
- Red underlines under `23,6 km` and `8,2 %`.
- Cyclist parameters (bottom right):
  - $v = 13.5\text{ km/t} = 3.75\text{ m/s}$
  - $m = 80\text{ kg}$
- Incline & free-body diagram (top center):
  - Right-triangle incline with vertical rise `8.2 cm` (per $1\text{ m}$ horizontal run) and angle $\theta$:
    $$\theta = \tan^{-1}\left(\frac{0.082}{1}\right) \approx 0.0818\text{ rad}$$
  - Tilted coordinate axis $x$ pointing up the slope; velocity $v$ up the slope; normal force $N$ perpendicular to slope; gravity $mg$ straight down; rolling friction $f_k$ and air drag $f_d$ pointing down the slope.
- Force and power calculation (left):
  - $P = F \cdot v$
  - $F_g = mg\sin\theta$
  - $F_k = \mu_k \cdot N = \mu_k \cdot mg\cos\theta$
  - $F_D = \frac{1}{2} C_D \cdot A \cdot \rho \cdot v^2$
  - Total power required to climb at constant speed $v$:
    $$P = (F_g + F_k + F_d) \cdot v$$
    $$= \left(80\text{ kg} \cdot 9.8\sin(0.0818) + 0.005 \cdot 80 \cdot 9.8\cos(0.0818) + \frac{1}{2} \cdot 0.9 \cdot 0.2\text{ m}^2 \cdot 1.21\text{ kg/m}^3 \cdot (3.75\text{ m/s})^2\right) \cdot 3.75\text{ m/s}$$
    $$\approx 260\text{ W} \times 1.05 = 273\text{ W}$$
    *(where the factor $1.05$ accounts for $\sim 5\%$ mechanical/drivetrain losses)*.
  - Individual power breakdown written below:
    - $F_g = 240\text{ W}$
    - $F_k = 14.6\text{ W}$
    - $F_D = 5.74\text{ W}$

> **[Formula Verification Note]** In the bottom breakdown line, the instructor writes $F_g = 240\text{ W}$, $F_k = 14.6\text{ W}$, and $F_D = 5.74\text{ W}$ as shorthand for the **power** contributions $P_g = F_g v \approx 240.2\text{ W}$, $P_k = F_k v \approx 14.65\text{ W}$, and $P_D = F_D v \approx 5.74\text{ W}$ (the forces themselves are in Newtons: $F_g \approx 64.1\text{ N}$, $F_k \approx 3.91\text{ N}$, $F_D \approx 1.53\text{ N}$). All numerical values match the substituted parameters ($g = 9.8\text{ m/s}^2$, $\mu_k = 0.005$, $C_D = 0.9$, $A = 0.2\text{ m}^2$, $\rho = 1.21\text{ kg/m}^3$, $v = 3.75\text{ m/s}$).

---

## Slide 36: Eksempel — Strava-data for Passo Stelvio

[Diagram: Screenshot of a Strava segment page for **Passo Stelvio** (`23.60 km`, elevation gain `1,821 m`, average grade `8.2%`, Category `HC`), with elevation profile graph and map of the route near Bormio/Trafoi/Biosfera Val Müstair.]

**Recorded Effort (Roberto Vallascas):**
- **This Effort:** `1:45:06` (Moving Time: `1:45:05`)
- **Speed:** AVG `13.5 km/h` | MAX `34.6 km/h`
- **Cadence:** AVG `0` | MAX `0`
- **Heart Rate:** AVG `156 bpm` | MAX `217 bpm`
- **Est Power:** `294 W`
- **VAM:** `1040`
- **Elev Diff:** `1,821 m`

**Top 10 All-Time Leaderboard:**

| Rank | Athlete | Time | Avg Speed |
| :---: | :--- | :---: | :---: |
| 1 | Jack Burke | 1:08:32 | 20.7 km/h |
| 2 | Jai Hindley | 1:09:41 | 20.3 km/h |
| 3 | Vincenzo Nibali | 1:12:14 | 19.6 km/h |
| 4 | Patrick Konrad | 1:13:23 | 19.3 km/h |
| 4 | Hermann Pernsteiner | 1:13:23 | 19.3 km/h |
| 6 | Fausto Masnada | 1:13:28 | 19.3 km/h |
| 7 | Daan Vermeulen | 1:15:06 | 18.9 km/h |
| 8 | Mattia Gaffuri | 1:15:11 | 18.8 km/h |
| 9 | Thomas Gschnitzer | 1:15:30 | 18.8 km/h |
| 10 | Michael Spögler | 1:16:03 | 18.6 km/h |

**Handwritten Notes:**
- Red box around `Passo Stelvio`; red underlines beneath `8.2%`, `1:45:06`, `13.5 km/h`, and `294 W`.
- Handwritten next to the effort summary row: `~ 80 kg` (comparing Strava's `294 W` estimate to the `273 W` model calculation on Slide 35).
- In the Top 10 list: red arrows pointing to `#1 Jack Burke` (`20.7 km/h`) and `#2 Jai Hindley` (`20.3 km/h`), and red underline under `#3 Vincenzo Nibali`.

---

## Slide 37: Andre enheder for effekt

### Kilowatt og kilowatt-time

$$1\text{ kW} = 10^3\text{ W}$$

Kendes fra $\text{kWh}$ som er en enhed for *energi* = den energi man får ved en effekt på $1\text{ kW}$ over $1\text{ time}$.  
Da $1\text{ time} = 3600\text{ s}$ har vi at:

$$1\text{ kWh} = 3.6 \times 10^6\text{ J} = 3.6\text{ MJ}$$

...koster ca. 2 kr. hvis det er elektricitet.

### Hestekræfter (Horsepower)

$$1\text{ hp} = 746\text{ W} \qquad (\text{hestekræfter})$$

Den effekt det kræver at løfte $550\text{ pund}$ op $1\text{ fod}$ i løbet af $1\text{ sekund}$...

En gokart har ca. $10\text{ hp}$. En bil har ca. $100\text{ hp}$.

[Diagram: Silhouette of a horse pulling a rope over a pulley to lift a mass $m = 550\text{ lb}$ vertically by $\Delta h = 1\text{ ft}$ in time $\Delta t = 1\text{ s}$ (shown with a stopwatch icon). Title in diagram: "Horsepower — $1\text{ hp} = 745.7\text{ watts}$".]

---

## Slide 38: Kursusoverblik

**Overblik over forårets forelæsninger, foreløbig plan:**

- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Usikkerhed
- Uge 4: Eksperimenter
- Uge 5: Kræfter 1 (Kap. 5)
- Uge 6: Kræfter 2 (Kap. 6)
- Uge 7: Bevægelsesligninger (Kap. 15)
- **Uge 8: Arbejde Og Energi (Kap. 7)** *(highlighted in yellow)*
- Påske (30/3)
- Påske (6/4)
- Uge 9: Energibevarelse (Kap. 8)
- Uge 10: Stød Og Impulsbevarelse (Kap. 9)
- Uge 11: Rotation 1 (Kap. 10)
- Uge 12: Rotation 2 (Kap. 11)
- Uge 13: Energitema 1

**Lærebog & links:**
- Lærebogen er *University Physics* fra OpenStax, der er gratis tilgængelig på:
  - https://openstax.org/details/books/university-physics-volume-1
  - https://openstax.org/details/books/university-physics-volume-2
- Link til boghandel:
  - https://polyteknisk.dk/home/dtu/soege_resultat?utf8=%E2%9C%93&q=10060&b=20&st=c&code=&exact_match=false

**Gode studie vaner:**
- Læs kapitel inden forelæsning,
- Forelæsning
- Gruppe regning (lær af dine medstuderende)
- Færdiggør gruppe øvelser hjemme.

Repetition (3 gange) & øvelse er nøglen!
