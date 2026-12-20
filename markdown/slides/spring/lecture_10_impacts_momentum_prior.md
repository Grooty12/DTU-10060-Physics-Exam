---
title: "Lecture 10: Impacts & Conservation of Momentum (Prior Lecture)"
source: "Slides/Lecture 10 - Impacts and Conservation of Momentum - prior lecture - Copy.pdf"
category: "slides/spring"
language: "da"
pages: 37
topics:
  - "Momentum (Impuls)"
  - "Impulse (Kraftens impuls)"
  - "Newton's Second Law in Momentum Form"
  - "Conservation of Momentum (Impulsbevarelse)"
  - "Elastic Collisions (Elastiske kollisioner)"
  - "Inelastic Collisions (Uelastiske kollisioner)"
  - "Completely Inelastic Collisions (Fuldstændig uelastiske kollisioner)"
  - "Ballistic Pendulum (Ballistisk pendul)"
  - "2D Elastic Collisions (Billard)"
  - "Course Formula Review (Kinematics, Uncertainties, Forces, ODEs, Work & Energy)"
---

# Fysik PG 10060 — Forårs-forelæsning #10: Stød og impulsbevarelse (Prior Lecture)

**Forelæser:** Alexander Bagger, Lektor, DTU Fysik  
**Lærebog:** *University Physics*, OpenStax (Kap. 9)

---

## Slide 1: Titelblad

*(Title / Cover slide)*

**Fysik PG 10060**  
**Forårs-forelæsning #10**  
*Stød og impulsbevarelse*

**Forelæser:**  
Alexander Bagger,  
Lektor, DTU Fysik

[Diagram: Portrait photograph of lecturer Alexander Bagger in the bottom-left corner.]

---

## Slide 2: Kursusoverblik

**Overblik over forårets forelæsninger, foreløbig plan:**

- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Usikkerhed
- Uge 4: Eksperimenter
- Uge 5: Kræfter 1 (Kap. 5)
- Uge 6: Kræfter 2 (Kap. 6)
- Uge 7: Bevægelsesligninger (Kap. 15 )
- Uge 8: Arbejde Og Energi (Kap. 7)
- Påske (30/3)
- Påske (6/4)
- Uge 9: Energibevarelse (Kap. 8)
- **Uge 10: Stød Og Impulsbevarelse (Kap. 9)** *(fremhævet med gult)*
- Uge 11: Rotation 1 (Kap. 10)
- Uge 12: Rotation 2 (Kap. 11)
- Uge 13: Energitema 1

**Dagens forelæsning:**  
Uge 10: Stød og impulsbevarelse

[Diagram: Photograph of a baseball colliding with a wooden baseball bat held by a batter at the instant of impact.]

- Definition på impuls
- Kraftens impuls
- Impulsbevarelse
- Kollisioner
  - Elastisk
  - Uelastisk
  - Fuldstændig uelastisk

---

## Slide 3: Repetition (Kinematik 1D): Relevante formler

### Konstant acceleration

| Equation | Contains |
| --- | --- |
| $v = v_0 + at$ | $v, a, t$; no $x$ |
| $x = x_0 + \frac{1}{2}(v_0 + v)t$ | $x, v, t$; no $a$ |
| $x = x_0 + v_0 t + \frac{1}{2}at^2$ | $x, a, t$; no $v$ |
| $v^2 = v_0^2 + 2a(x - x_0)$ | $x, v, a$; no $t$ |

### Frit fald acceleration

$$v = v_0 - gt \quad (\text{positive upward})$$

$$y = y_0 + v_0 t - \frac{1}{2}gt^2 \quad (\text{positive upward})$$

### General acceleration

$$\frac{dv}{dt} = a \Rightarrow \quad v(t) = \int_0^t a(t)\,dt + v_0$$

$$\frac{dx}{dt} = v \Rightarrow \quad x(t) = \int_0^t v(t)\,dt + x_0$$

---

## Slide 4: Repetition (Kinematik 2D): Relevante formler

### Projektilbevægelse (skrå kast)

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

$$x(t) = v_{0x} t$$
$$y(t) = v_{0y} t - \frac{1}{2}gt^2$$
$$v_x(t) = v_{0x}$$
$$v_y(t) = v_{0y} - gt$$
$$v_y^2 = v_{0y}^2 - 2g(y - y_0)$$
$$v^2 = v_0^2 - 2g(y - y_0)$$
$$y(x) = y_0 + \tan(\theta)\,x - \frac{g}{2v_0^2 \cos^2(\theta)}x^2$$

[Diagram: Vertical black axis arrow pointing upward labeled $y$, adjacent to a green arrow pointing downward labeled $g$.]

### Cirkel bevægelse

$$v = \frac{2\pi r}{T}$$
$$a_c = \frac{v^2}{r}$$
$$a_T = \frac{d|\mathbf{v}|}{dt}$$

### Relativ bevægelse

$$\mathbf{v}_{PS} = \mathbf{v}_{PS'} + \mathbf{v}_{S'S}$$
$$\mathbf{a}_{PS} = \mathbf{a}_{PS'} + \mathbf{a}_{S'S}$$

### Trigonometriske formler

*(Heading only; no formulas listed.)*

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

-> standard deviation of the mean (SDOM).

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

> **[Formula Verification Note]** For dependent uncertainties in $z = x \pm y$, the maximum combined uncertainty is $\delta z = \delta x + \delta y$, so with explicit grouping parentheses: $z \pm \delta z = (x \pm y) \pm (\delta x + \delta y)$.

**Beregn $z = x \cdot y$**

- Uafhængige usikkerheder (relativ):
$$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta x}{|x|}\right)^2}$$

> **[Formula Verification Note]** The slide contains a typo in the second term under the square root (writing $\delta x / |x|$ twice). The verified standard formula for the relative uncertainty of a product $z = x \cdot y$ of independent variables is:
> $$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta y}{|y|}\right)^2}$$

- Afhængige usikkerheder (relativ):
$$\frac{\delta z}{|z|} = \frac{\delta x}{|x|} + \frac{\delta y}{|y|}$$

**Fejlophobningsloven**

$$z = f(x, y), \quad x \pm \delta x, \quad y \pm \delta y$$

- Uafhængige usikkerheder:
$$\delta z = \sqrt{\left(\frac{\partial f}{\partial x}\,\delta x\right)^2 + \left(\frac{\partial f}{\partial y}\,\delta y\right)^2}$$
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
- $\alpha = \lambda / \tau^2 = l / (l/g)$ (acceleration)

### Dimensionsmatricen

**Model:** $t = f(m, g, h, k)$

| | $m$ | $g$ | $h$ | $k$ |
| --- | :---: | :---: | :---: | :---: |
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

### Newtons love:

- **N1:**
$$\sum F = 0 \Longrightarrow v = \text{konstant}$$
- **N2:**
$$\sum F = ma$$
- **N3:**
$$\overrightarrow{F_{AB}} = -\overrightarrow{F_{BA}}$$

### Fem vigtige kræfter i mekanik

- **Tyngdekraft:** $\vec{w} = \vec{F}_g = m\vec{g}$  
  [Diagram: Orange block with a downward red arrow labeled $\vec{w}$.]
- **Normalkraft:**  
  [Diagram: Two sketches—(left) orange block on a horizontal surface with upward perpendicular red vector $\vec{n}$; (right) orange block on an inclined plane with red vector $\vec{n}$ perpendicular to the incline.]
- **Snorkraft:**  
  [Diagram: Hand pulling a taut string angled up-left attached to an orange block on a horizontal surface, with red tension vector $\vec{T}$ along the string.]
- **Gnidningskraft:**  
  [Diagram: Orange block on a horizontal surface with upward red normal force vector $\vec{n}$ and horizontal leftward red friction vector $\vec{f}$ along the surface.]
- **Fjederkraft:**  
  [Diagram: Horizontal coil spring attached to a fixed anchor on the left and connected to a rectangular block resting on a horizontal surface on the right.]

**Enheden for kraft:** $\text{N} = \text{kg}\cdot\text{m/s}^2$

---

## Slide 8: Repetition (kræfter 2): Relevante formler

### Kræfter og modstand

- **Hooke's lov for fjederkraften:**
$$F_{\text{fjeder}} = -k \cdot (x - x_0)$$
- **Kinematisk gnidning:**
$$f_k = \mu_k n$$
- **Statisk gnidning:**
$$f_s \le \mu_s n$$
- **Luft- og vandmodstand (generelt):**
$$F_d = b \cdot v^n$$
- **Luft- og vandmodstand (drag):**
$$f = D \cdot v^2$$
$$D = \frac{1}{2} \cdot \rho_{\text{luft}} \cdot C_D \cdot A$$
- **Rundt object der falder I et medium (drag) — Stokes' law:**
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

---

## Slide 9: Repetition (bevægelsesligninger): Relevante formler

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

## Slide 10: Repetition(Arbejde, energi og energibevarelse): Relevante formler

- **Arbejde udført af en konstant kraft for en retlinet bevægelse:**
$$W = \vec{F} \cdot \vec{s} = Fs\cos\phi \qquad (\phi \text{ er vinklen mellem } \vec{F} \text{ og } \vec{s})$$

- **Arbejde udført af en positionsafhængig kraft for en retlinet bevægelse:**
$$W = \int_{x_1}^{x_2} F(x)\,dx$$
  - Eks: Fjederkraftens arbejde:
  $$W_{\text{fjeder}} = \frac{1}{2}kx_1^2 - \frac{1}{2}kx_2^2$$
  - Eks: tyngdekraft arbejde:
  $$W_{\text{tyngdekraft}} = mg(x_1 - x_2)$$

- **Arbejde udført af en kraft langs en kurvet bevægelse:**
$$W = \int_{P_1}^{P_2} \vec{F} \cdot d\vec{l}$$

- **Arbejdssætningen:** Det **totale** arbejde udført af **alle** kræfter er lig ændringen i kinetisk energi
$$W_{\text{tot}} = \Delta K = K_2 - K_1, \qquad K = \frac{1}{2}mv^2$$

- **Effekt af en konstant kraft for en retlinet bevægelse:**
$$P = \frac{\Delta W}{\Delta t} = F v$$

- **Bevarelse af mekanisk energi:** *(indrammet)*
$$\frac{1}{2}mv_1^2 + mgy_1 + \frac{1}{2}kx_1^2 = \frac{1}{2}mv_2^2 + mgy_2 + \frac{1}{2}kx_2^2$$

- **Den udvidet energi sætning:** *(indrammet)*
$$K_1 + U_1 + W_{\text{andre}} = K_2 + U_2$$

---

## Slide 11: Relevante formler: Stød og Impulsbevarelse

### Grundlæggende formler

- **Impuls:**
$$\vec{p} = m\vec{v}$$
- **Kinetisk energi på impulsform:**
$$K = \frac{P^2}{2m}$$
- **Newtons 2. lov udtrykt ved impuls:**
$$\sum \vec{F} = \frac{d\vec{p}}{dt}$$
- **(1) Impulsbevarelse:**
$$m_A v_{A1} + m_B v_{B1} = m_A v_{A2} + m_B v_{B2}$$
- **(2) Energibevarelsen:**
$$v_{B2} - v_{A2} = -(v_{B1} - v_{A1})$$

> **[Formula Verification Note]** Equation (2), $v_{B2} - v_{A2} = -(v_{B1} - v_{A1})$, is the 1D relative-velocity relation obtained by combining momentum conservation and kinetic energy conservation specifically for a 1D **elastic** collision. On the slide, a floating orange text label "Elastisk" appears misplaced inside the third box ("Fuldstændig uelastisk kollision") on the right.

### 3 forskellige typer af kollisioner:

1. **Elastisk kollision**
   - Impulsbevarelse
   - Bevarelse af kinetisk energi
   - [Diagram: Two spheres $A$ and $B$ approach each other horizontally with velocities $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left), collide, and rebound apart with velocities $\vec{v}_{A2}$ (left) and $\vec{v}_{B2}$ (right).]

2. **Uelastisk kollision**
   - Impulsbevarelse
   - [Diagram: Two spheres $A$ and $B$ approach each other horizontally with velocities $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left), collide, and separate with smaller velocities $\vec{v}_{A2}$ (left) and $\vec{v}_{B2}$ (right).]

3. **Fuldstændig uelastisk kollision** *(contains stray orange text "Elastisk" in the box header area)*
   - Impulsbevarelse
   - De to legemer har fælles hastighed før eller efter stødet.
   - [Diagram: Two spheres $A$ and $B$ approach each other with velocities $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left), collide, and stick together moving to the right with common velocity $\vec{v}_2$.]

---

## Slide 12: Sproglig afklaring dansk/engelsk & Notationsmæssig afklaring

### Sproglig afklaring dansk/engelsk:

| Dansk | Engelsk | Fysisk størrelse |
| --- | --- | --- |
| Impuls/Bevægelsesmængde | Momentum | $\vec{p} = m\vec{v}$ |
| Kraftens impuls (impulsændring) | Impulse | $\vec{J} = \Delta \vec{p} = \int_{t_1}^{t_2} \overrightarrow{F(t)}\,dt$ |

### Notationsmæssig afklaring:

| Impuls før | Impuls efter | Partikel-betegnelser | Eksempel |
| --- | --- | --- | --- |
| $p_1 = mv_1$ | $p_2 = mv_2$ | $A, B, C, \dots$ | $p_{B2} = m_B v_{B2}$ |

---

## Slide 13: Vevox Quiz — Samme impuls (Question slide)

*(Vevox poll — Join at `vevox.app`, ID: `174-837-319`, unpolled 0/0)*

**Spørgsmål:** *Hvilke(n) af de fem brune kasser har samme impuls som den blå kasse øverst?*

**Givet:** Impuls: $\vec{p} = m\vec{v}$

[Diagram: One reference blue box at the top and five brown candidate boxes labeled A–E below, each with a mass and a green velocity arrow:
- **Blå kasse (øverst):** $m = 4\text{ kg}$, $v = 6\text{ m/s}$ pointing **right** ($\rightarrow$).
- **A:** $m = 4\text{ kg}$, $v = 6\text{ m/s}$ pointing **left** ($\leftarrow$).
- **B:** $m = 2\text{ kg}$, $v = 12\text{ m/s}$ pointing **right** ($\rightarrow$).
- **C:** $m = 1\text{ kg}$, $v = 12\text{ m/s}$ pointing **left** ($\leftarrow$).
- **D:** $m = 1\text{ kg}$, $v = 12\text{ m/s}$ pointing **right** ($\rightarrow$).
- **E:** $m = 8\text{ kg}$, $v = 3\text{ m/s}$ pointing **right** ($\rightarrow$).]

**Svarmuligheder:**
- **A** (0%)
- **B** (0%)
- **C** (0%)
- **D** (0%)
- **E** (0%)

*(No answer marked on this prior-lecture slide.)*

---

## Slide 14: Vevox Quiz — Samme impuls (Results slide)

*(Vevox Results Slide — Preparing Results, 0 responses)*

Repeats the question, formula ($\vec{p} = m\vec{v}$), diagram of the blue reference box and brown boxes A–E, and options A–E (all 0%) from Slide 13, overlaid with the `RESULTS SLIDE` banner.

---

## Slide 15: Impuls, masse og hastighed

[Diagram: 2D Cartesian coordinate system with axes $x$, $y$ and origin $O$. An orange sphere of mass $m$ moves diagonally upward and to the right, with a green velocity vector $\vec{v}$ and a parallel longer cyan/blue momentum vector $\vec{p} = m\vec{v}$ drawn alongside it.]

$$\vec{p} = m\vec{v}$$

---

## Slide 16: Newtons 2. lov udtrykt ved impuls

$$\sum \vec{F} = \frac{d\vec{p}}{dt}$$

---

## Slide 17: Vevox Quiz — Crash test: Kraftens impuls (Question slide)

*(Vevox poll — Join at `vevox.app`, ID: `174-837-319`, unpolled 0/0)*

**Spørgsmål:**  
Du er ved at teste en ny bil med crash test dukker. Du har to muligheder for at bremse bilen fra en hastighed på $90\text{ km/h}$ til et fuldstændigt stop.

(i) Du lader bilen køre ind i en væg.  
(ii) Du lader bilen køre ind i et kæmpe kar af gelatine.

I hvilken af de to situationer er den samlet krafts impuls størst på bilen?

[Diagram: Side-view crash-test photograph of a car cabin showing a crash test dummy impacting an inflated airbag.]

**Svarmuligheder:**
- **A.** Situation (i) (0%)
- **B.** Situation (ii) (0%)
- **C.** Kraftens impus er den samme i begge situationer *(exact slide spelling: "impus")* (0%)
- **D.** Der er ikke nok information (0%)

*(No answer marked on this prior-lecture slide.)*

---

## Slide 18: Vevox Quiz — Crash test: Kraftens impuls (Results slide)

*(Vevox Results Slide — Preparing Results, 0 responses)*

Repeats the crash-test question, photograph, and options A–D (all 0%) from Slide 17, overlaid with the `RESULTS SLIDE` banner.

---

## Slide 19: Kraftens impuls

[Diagram: Graph of net force component $\sum F_x$ (vertical axis) versus time $t$ (horizontal axis). A red bell-shaped curve shows a time-varying force acting from $t_1$ to $t_2$. Overlaid is a green rectangle of width $t_2 - t_1$ and constant height $(F_{\text{av}})_x$ enclosing the same area under the curve.]

**Kraftens impuls:**

$$\vec{J} = \int_{t_1}^{t_2} \left(\sum \vec{F}(t)\right) \mathrm{d}t = \Delta \vec{p}$$

**Gennemsnitskraft:**

$$\overrightarrow{F_{\text{av}}}\Delta t = \Delta \vec{p}$$

*(Left half of slide left blank for in-lecture derivation.)*

---

## Slide 20: Eksempel: Bold mod mur/ketcher (1D)

**Opgave:**  
Bestem gennemsnitskraften som væggen leverer under stødet.

[Diagram: Hand-sketched 1D collision diagram showing a vertical hatched wall on the left and a horizontal $+x$-axis pointing right:
- Above the $x$-axis (before impact): a ball of mass $m = 0.40\text{ kg}$ moving left toward the wall with velocity $v_1 = -30\text{ m/s}$ (arrow pointing left).
- Below the $x$-axis (after impact): the ball moving right away from the wall with velocity $v_2 = +20\text{ m/s}$ (arrow pointing right).]

**Kollisionstid med væg:** $\Delta t = 0.01\text{ s}$

[Diagram: Two high-speed photographs of a tennis ball colliding with and flattening against the strings of a tennis racket.]

*(Left area of slide left blank for in-lecture solution.)*

---

## Slide 21: Eksempel: Fodboldspark (2D)

**Opgave:**  
Bestem størrelsen og retningen af gennemsnitskraften som fodboldspilleren leverer under sparket.

[Diagram: Two-part figure:
- **(a) Før og efter diagram:** Coordinate system with origin $O$ at the player's foot, $+x$-axis pointing right, $+y$-axis pointing up. A soccer player kicks a soccer ball of mass $m = 0.40\text{ kg}$. *FØR* (before): ball moves left along the $-x$-axis with $v_1 = 20\text{ m/s}$. *EFTER* (after): ball moves up and to the right at an angle of $45^\circ$ above the $+x$-axis with $v_2 = 30\text{ m/s}$. Contact time: $\Delta t = 0.01\text{ s}$.
- **(b) Gennemsnitskraft på bolden:** Vector diagram showing average force $\vec{F}_{\text{av}}$ directed up and right at angle $\theta$ above the $+x$-axis, resolved into horizontal component $(F_{\text{av}})_x$ and vertical component $(F_{\text{av}})_y$.]

$$\Delta t = 0.01\text{ s}$$

*(Left half of slide left blank for in-lecture solution.)*

---

## Slide 22: Impuls- og kinetisk energiændring – en sammenligning

$$K_2 = K_1 + \int_{x_1}^{x_2} F(x)\,\mathrm{d}x$$

$$\vec{p}_2 = \vec{p}_1 + \int_{t_1}^{t_2} \vec{F}\,\mathrm{d}t$$

> **[Formula Verification Note]** In the original PDF rendering of this slide, the vector arrow glyphs above $\vec{p}_2$, $\vec{p}_1$, and $\vec{F}$ suffer from a font-encoding glitch (rendering as the letter `r` stacked above each symbol). They are restored here to the verified vector impulse-momentum relation $\vec{p}_2 = \vec{p}_1 + \int_{t_1}^{t_2} \vec{F}\,\mathrm{d}t$.

---

## Slide 23: Grib bolde – forskel på $\Delta K$ og $\Delta p$

[Diagram: Photograph of a baseball player reaching overhead with a mitt to catch a baseball in midair.]

*(Left half of slide left blank for in-lecture discussion.)*

---

## Slide 24: Impulsbevarelse

[Diagram: Illustration of two astronauts labeled $A$ and $B$ floating in outer space, pushing off against each other's outstretched hands.]

**Impulsbevarelse:** *(indrammet)*

$$\vec{p}_{A1} + \vec{p}_{B1} = \vec{p}_{A2} + \vec{p}_{B2}$$

Systemets **samlede impuls er bevaret**, hvis der *ingen samlet ydre kraft er på systemet.*

*(Left half of slide left blank for in-lecture derivation.)*

---

## Slide 25: Vevox Quiz — Rekylhastighed af riffel (Question slide)

*(Vevox poll — Join at `vevox.app`, ID: `174-837-319`, unpolled 0/0)*

[Diagram: Hand-sketched 1D recoil diagram along a horizontal $+x$-axis pointing right:
- Rifle of mass $m_R = 3.00\text{ kg}$ with leftward recoil velocity arrow labeled $v_{Rx} = ?$.
- Bullet of mass $m_B = 5.00\text{ g}$ moving to the right with velocity arrow labeled $v_{Bx} = 300\text{ m/s}$.]

**Spørgsmål:**  
Bestem rekylhastigheden $v_R$ af riflen samt riflens ($K_R$) og projektilets ($K_b$) kinetiske energi.

**Svarmuligheder:**
- **A.** $V_R = -0.25\text{ m/s}$ , $K_B = 425\text{ J}$, $K_R = 0.375\text{ J}$ (0%)
- **B.** $V_R = -0.5\text{ m/s}$ , $K_B = 325\text{ J}$, $K_R = 0.375\text{ J}$ (0%)
- **C.** $V_R = -0.25\text{ m/s}$ , $K_B = 225\text{ J}$, $K_R = 0.575\text{ J}$ (0%)
- **D.** $V_R = -0.5\text{ m/s}$ , $K_B = 225\text{ J}$, $K_R = 0.375\text{ J}$ (0%)
- **E.** $V_R = -0.25\text{ m/s}$ , $K_B = 225\text{ J}$, $K_R = 0.575\text{ J}$ *(identical to option C on original slide)* (0%)
- **F.** $V_R = -0.5\text{ m/s}$ , $K_B = 225\text{ J}$, $K_R = 0.575\text{ J}$ (0%)

*(No answer marked on this prior-lecture slide.)*

---

## Slide 26: Vevox Quiz — Rekylhastighed af riffel (Results slide)

*(Vevox Results Slide — Preparing Results, 0 responses)*

Repeats the rifle-recoil diagram, question, and options A–F (all 0%) from Slide 25, overlaid with the `RESULTS SLIDE` banner.

---

## Slide 27: Break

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

## Slide 28: Kollisioner (stødprocesser)

Vi skelner mellem 3 forskellige typer af kollisioner:

1. **Elastisk kollision**
   - Impulsbevarelse
   - Bevarelse af kinetisk energi
   - [Diagram: Two spheres $A$ and $B$ approach with $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left), collide, and rebound apart with $\vec{v}_{A2}$ (left) and $\vec{v}_{B2}$ (right).]

2. **Uelastisk kollision**
   - Impulsbevarelse
   - [Diagram: Two spheres $A$ and $B$ approach with $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left), collide, and separate with smaller velocities $\vec{v}_{A2}$ (left) and $\vec{v}_{B2}$ (right).]

3. **Fuldstændig uelastisk kollision**
   - Impulsbevarelse
   - De to legemer har fælles hastighed før eller efter stødet.
   - [Diagram: Two spheres $A$ and $B$ approach with $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left), collide, and stick together moving right with common velocity $\vec{v}_2$.]

---

## Slide 29: Elastisk 1D kollision

[Diagram: Three-stage illustration of two gliders $A$ and $B$ on a horizontal frictionless air track:
- **(a) Før kollision:** Gliders $A$ and $B$ equipped with facing bumper springs (*Fjedre*) move toward each other with velocities $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left).
- **(b) Elastisk kollision:** Gliders $A$ and $B$ are in contact with the springs compressed between them.
- **(c) Efter kollision:** Gliders $A$ and $B$ rebound apart with velocities $\vec{v}_{A2}$ (left) and $\vec{v}_{B2}$ (right), with springs relaxed.]

*(Left half of slide left blank for in-lecture derivation.)*

---

## Slide 30: Fuldstændig uelastisk kollision

[Diagram: Three-stage illustration of two gliders $A$ and $B$ on a horizontal frictionless air track:
- **(a) Før kollision:** Gliders $A$ and $B$ equipped with facing Velcro strips (*Burrebånd*) move toward each other with velocities $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left).
- **(b) Fuldstænding uelastisk kollision** *(exact slide spelling: "Fuldstænding")*: Gliders $A$ and $B$ collide and latch together via the Velcro.
- **(c) Efter kollision:** Gliders $A$ and $B$ move together as a single combined body to the right with common velocity $\vec{v}_2$.]

*(Left half of slide left blank for in-lecture derivation.)*

---

## Slide 31: Eksempel: Ballistisk pendul

[Diagram: Two-stage illustration of a ballistic pendulum:
- **Før kollision:** A bullet of mass $m_B$ travels horizontally to the right with velocity $v_1$ toward a stationary wooden block of mass $m_W$ suspended by two vertical strings from a ceiling.
- **Lige efter kollision / Topstilling:** The bullet is lodged inside the block (combined mass $m_B + m_W$), moving horizontally to the right immediately after impact with velocity $v_2$, and then swinging upward along a curved path to its highest position (*Topstilling*) at vertical height $y$ above its initial position.]

*(Left half of slide left blank for in-lecture derivation.)*

---

## Slide 32: Eksempel: Billard (elastisk stød 2-D)

[Diagram: Perspective 3D rendering of a pool/billiard table showing a cue stick aimed at the white cue ball toward several colored billiard balls on the table.]

*(Rest of slide left blank for in-lecture derivation.)*

---

## Slide 33: Eksempel: Billard (elastisk stød 2-D)

- Skalar produkt af to vektorer er nul, hvis en af to betingelser er opfyldt:
  - Længden af en vektor er $0$: frontalt sammenstød.
  - De to vektorer er vinkelrette ($90^\circ$ vinkel mellem kuglerne).

[Diagram: Three top-down photographs (`© W. Bauer and G.D. Westfall`) on a green billiard table:
1. Left: Cue stick striking a white cue ball horizontally left toward a stationary red ball.
2. Middle: Head-on collision showing the incoming ball stopped at the point of impact while the red ball moves away to the left.
3. Right: Multi-exposure stroboscopic photograph of an off-center 2D collision showing the white cue ball and red ball diverging after impact at approximately a $90^\circ$ angle.]

- Bemærk: Dette er en idealisering. I virkeligheden er vinklen mindre end $90^\circ$, fordi støddet ikke er helt elastisk: rullende bolde, friktion med bordet, … *(exact slide spelling: "støddet")*

---

## Slide 34: Quiz — Wozniacki returnering

**Wozniacki returnering: Hvad er den gennemsnitlige kraft fra ketcheren på bolden?**

[Diagram: Tennis racket hitting a yellow tennis ball of mass $m = 58\text{ g}$. Before contact, the ball approaches down and to the left with speed $v_1 = 16\text{ m/s}$ at an angle $\theta = 30^\circ$ below a horizontal dashed reference line. The ball is shown in contact with the racket strings. After contact, the ball leaves horizontally to the right with speed $v_2 = 24\text{ m/s}$.]

- En ketcher slår til en tennisbold som vist.
- Bolden er i kontakt med ketcheren i $0.004\text{ s}$.

---

## Slide 35: Vevox Quiz — Wozniacki returnering (Question slide)

*(Vevox poll — Join at `vevox.app`, ID: `174-837-319`, unpolled 0/0)*

**Wozniacki returnering: Hvad er den gennemsnitlige kraft fra ketcheren på bolden?**

- Bolden kontakt $0.004\text{ s}$.
- Impuls er en vektor – definér koordinatsystem, regn komponentvis...

[Diagram: Includes the tennis racket sketch from Slide 34 ($m = 58\text{ g}$, $\theta = 30^\circ$, $v_1 = 16\text{ m/s}$, $v_2 = 24\text{ m/s}$) plus a vector decomposition diagram:
- Coordinate axes with $+x$ pointing right and $+y$ pointing up.
- **Før:** Yellow ball with velocity vector $v_1$ pointing down-left at angle $\theta$ below the horizontal, decomposed into dashed horizontal component $v_1\cos(\theta)$ (left) and vertical component $v_1\sin(\theta)$ (down).
- **Efter:** Yellow ball with velocity vector $v_2$ pointing horizontally to the right.]

**Gennemsnitskraft:**

$$\overrightarrow{F_{\text{av}}}\Delta t = \Delta \vec{p}$$

**Svarmuligheder:**
- **A.** $\Delta F_{av,x} = 0.5\text{ kN}$ , $\Delta F_{av,y} = 0.1\text{ kN}$ (0%)
- **B.** $\Delta F_{av,x} = 0.3\text{ kN}$ , $\Delta F_{av,y} = 0.2\text{ kN}$ (0%)
- **C.** $\Delta F_{av,x} = 0.3\text{ kN}$ , $\Delta F_{av,y} = 0.1\text{ kN}$ (0%)
- **D.** $\Delta F_{av,x} = 0.5\text{ kN}$ , $\Delta F_{av,y} = 0.2\text{ kN}$ (0%)
- **E.** $\Delta F_{av,x} = 0.3\text{ kN}$ , $\Delta F_{av,y} = 0.3\text{ kN}$ (0%)
- **F.** $\Delta F_{av,x} = 0.5\text{ kN}$ , $\Delta F_{av,y} = 0.3\text{ kN}$ (0%)

> **[Formula Verification Note]** The options on the slide denote the components as $\Delta F_{av,x}$ and $\Delta F_{av,y}$; physically, these refer to the components of the average force $F_{\text{av},x} = \Delta p_x / \Delta t$ and $F_{\text{av},y} = \Delta p_y / \Delta t$ (without a $\Delta$ prefix on $F_{\text{av}}$).

*(No answer marked on this prior-lecture slide.)*

---

## Slide 36: Vevox Quiz — Wozniacki returnering (Results slide)

*(Vevox Results Slide — Preparing Results, 0 responses)*

Repeats the Wozniacki tennis return problem, diagrams, formula ($\overrightarrow{F_{\text{av}}}\Delta t = \Delta \vec{p}$), and options A–F (all 0%) from Slide 35, overlaid with the `RESULTS SLIDE` banner.

---

## Slide 37: Kursusoverblik

**Overblik over forårets forelæsninger, foreløbig plan:**

- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Usikkerhed
- Uge 4: Eksperimenter
- Uge 5: Kræfter 1 (Kap. 5)
- Uge 6: Kræfter 2 (Kap. 6)
- Uge 7: Bevægelsesligninger (Kap. 15 )
- Uge 8: Arbejde Og Energi (Kap. 7)
- Påske (30/3)
- Påske (6/4)
- Uge 9: Energibevarelse (Kap. 8)
- **Uge 10: Stød Og Impulsbevarelse (Kap. 9)** *(fremhævet med gult)*
- Uge 11: Rotation 1 (Kap. 10)
- Uge 12: Rotation 2 (Kap. 11)
- Uge 13: Energitema 1

Lærebogen er University Physics fra OpenStax, der er gratis tilgængelig på `https://openstax.org/details/books/university-physics-volume-1` og `https://openstax.org/details/books/university-physics-volume-2`.

Link til boghandel:  
`https://polyteknisk.dk/home/dtu/soege_resultat?utf8=%E2%9C%93&q=10060&b=20&st=c&code=&exact_match=false`

**Gode studie vaner:**
- Læs kapitel inden forelæsning,
- Forelæsning
- Gruppe regning (lær af dine medstuderende)
- Færdiggør gruppe øvelser hjemme.

Repetition (3 gange) & øvelse er nøglen!
