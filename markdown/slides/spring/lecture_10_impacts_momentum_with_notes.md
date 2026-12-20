---
title: "Lecture 10: Impacts & Conservation of Momentum (With Notes)"
source: "Slides/Lecture 10 - Impacts and Conservation of Momentum - with notes - Copy-1.pdf"
category: "slides/spring"
language: "da"
pages: 37
topics:
  - "Impuls (Momentum)"
  - "Kraftens impuls (Impulse)"
  - "Newtons 2. lov på impulsform"
  - "Impulsbevarelse (Conservation of Momentum)"
  - "Elastiske kollisioner (1D og 2D)"
  - "Uelastiske og fuldstændig uelastiske kollisioner"
  - "Ballistisk pendul"
  - "Billard (2D elastisk stød)"
  - "Repetition: Kinematik, Usikkerhed, Eksperimenter, Newtons love, Kræfter, Bevægelsesligninger, Arbejde og Energi"
---

# Fysik PG 10060 — Forårs-forelæsning #10: Stød og impulsbevarelse (Med noter)

**Forelæser:** Alexander Bagger, Lektor, DTU Fysik

---

## Slide 1: Fysik PG 10060 — Forårs-forelæsning #10

*(Title / Cover slide)*

- **Fysik PG 10060**
- **Forårs-forelæsning #10**
- *Stød og impulsbevarelse*
- **Forelæser:** Alexander Bagger, Lektor, DTU Fysik

[Diagram: Portrait photo of lecturer Alexander Bagger at the bottom left.]

**Handwritten Notes:**
- `Med Noter` (written in red and underlined in red in the center of the slide).

---

## Slide 2: Kursusoverblik

### Overblik over forårets forelæsninger, **foreløbig** plan:
- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Usikkerhed
- Uge 4: Eksperimenter
- Uge 5: Kræfter 1 (Kap. 5)
- Uge 6: Kræfter 2 (Kap. 6)
- Uge 7: Bevægelsesligninger (Kap. 15)
- Uge 8: Arbejde Og Energi (Kap. 7)
- Påske (30/3)
- Påske (6/4)
- Uge 9: Energibevarelse (Kap. 8)
- **Uge 10: Stød Og Impulsbevarelse (Kap. 9)** *(highlighted in yellow)*
- Uge 11: Rotation 1 (Kap. 10)
- Uge 12: Rotation 2 (Kap. 11)
- Uge 13: Energitema 1

### Dagens forelæsning: Uge 10: Stød og impulsbevarelse

[Diagram: Photograph of a baseball impacting a wooden baseball bat held by a batter.]

- Definition på impuls
- Kraftens impuls
- Impulsbevarelse
- Kollisioner
  - Elastisk
  - Uelastisk
  - Fuldstændig uelastisk

**Handwritten Notes:**
- Red right-parenthesis bracket grouping `Uge 11: Rotation 1 (Kap. 10)` and `Uge 12: Rotation 2 (Kap. 11)`.
- Red underline beneath `Impulsbevarelse`.
- Red annotation on the right: `4Q, 4E` (indicating 4 quiz questions and 4 examples).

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
$$\frac{dv}{dt} = a \Rightarrow v(t) = \int_0^t a(t)\,dt + v_0$$
$$\frac{dx}{dt} = v \Rightarrow x(t) = \int_0^t v(t)\,dt + x_0$$

---

## Slide 4: Repetition (Kinematik 2D): Relevante formler

### Projektilbevægelse (skrå kast)

[Diagram: Vertical black upward arrow labeled $y$ alongside a parallel green downward arrow labeled $g$.]

**Affyring/Landing Horizontal:**
- Tid:
  $$T_{\text{tof}} = \frac{2v_0 \sin(\theta_0)}{g}$$
- Bane ligning:
  $$y = \tan(\theta_0)\,x - \left[\frac{g}{2v_0^2 \cos^2(\theta)}\right] x^2$$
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
$$y(x) = y_0 + \tan(\theta)\,x - \frac{g}{2v_0^2 \cos^2(\theta)} x^2$$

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
- $\dfrac{\delta x}{|x|}$: relativ usikkerhed

### Måleserie
Standardafgivelsen er
$$\delta x = \sqrt{\frac{\sum (\bar{x} - x_i)^2}{N - 1}} \quad (\text{målingerne er en stikprøve})$$

Usikkerheden på gennemsnittet, $\bar{x}$, er
$$\delta \bar{x} = \frac{\delta x}{\sqrt{N}}$$
$\rightarrow$ standard deviation of the mean (SDOM).

### Normal fordeling
$$f(x) = \frac{1}{\sqrt{2\pi}\sigma} e^{-\frac{1}{2\sigma^2}(x - \mu)^2}$$
$$P(\mu - \delta x \le x \le \mu + \delta x) = 0.68$$
$$P(\mu - 2\delta x \le x \le \mu + 2\delta x) = 0.95$$
$$P(\mu - 3\delta x \le x \le \mu + 3\delta x) = 0.99$$

### Tilfældige og systematiske usikkerheder
$$\delta x = \sqrt{\left(\delta x_{\text{tilfældige}}\right)^2 + \left(\delta x_{\text{systematiske}}\right)^2}$$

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
  $$\delta z = \sqrt{\left(\frac{\partial f}{\partial x}\delta x\right)^2 + \left(\frac{\partial f}{\partial y}\delta y\right)^2}$$
- Afhængige usikkerheder:
  $$\delta z = \left|\frac{\partial f}{\partial x}\right|\delta x + \left|\frac{\partial f}{\partial y}\right|\delta y$$

> **[Formula Verification Note]**
> Three minor slide typos appear on Slide 5:
> 1. Under *Beregn $z = x \cdot y$ (Uafhængige usikkerheder)*, the slide repeats $\left(\frac{\delta x}{|x|}\right)^2$ twice; the standard formula is:
>    $$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta y}{|y|}\right)^2}$$
> 2. Under *Beregn $z = x \pm y$ (Afhængige usikkerheder)*, parentheses are omitted around the combined uncertainty: $z \pm \delta z = (x \pm y) \pm (\delta x + \delta y)$, i.e., $\delta z = \delta x + \delta y$.
> 3. Under *Normal fordeling*, the $3\sigma$ probability is approximately $0.997$ (rather than $0.99$), and $\sigma$ is standardly used in place of $\delta x$ in the probability intervals.

---

## Slide 6: Repetition (Eksperimenter): Relevante formler

### Standard score ($\text{std}_{\text{score}}$)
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
Model: $t = f(m, g, h, k)$

| | $m$ | $g$ | $h$ | $k$ |
| :--- | :---: | :---: | :---: | :---: |
| $\text{M}$ | $1$ | $0$ | $0$ | $1$ |
| $\text{L}$ | $0$ | $1$ | $1$ | $0$ |
| $\text{T}$ | $0$ | $-2$ | $0$ | $-1$ |

### Dimensionsløs formulering af modellen
- Model:
  $$v_2 = f(v_1, a, x)$$
- Dimensionsløs formulering af modellen:
  $$\frac{v_2}{v_1} = F\left(\frac{ax}{v_1^2}\right)$$

---

## Slide 7: Repetition (Newtons love): Relevante formler

### Newtons love:
- **N1:**
  $$\sum F = 0 \implies v = \text{konstant}$$
- **N2:**
  $$\sum F = ma$$
- **N3:**
  $$\vec{F}_{AB} = -\vec{F}_{BA}$$

### Fem vigtige kræfter i mekanik

[Diagram: Five small free-body / schematic illustrations:
1. **Tyngdekraft**: Orange block with downward force vector $\vec{w}$ from center, labeled $\vec{w} = \vec{F}_g = m\vec{g}$.
2. **Normalkraft**: Two sub-diagrams — an orange block on a horizontal surface with upward normal force $\vec{n}$, and an orange block on an inclined plane with $\vec{n}$ perpendicular to the incline.
3. **Snorkraft**: Hand pulling a string attached to an orange block on a horizontal surface, with tension vector $\vec{T}$ directed up-left along the string.
4. **Gnidningskraft**: Orange block on a horizontal surface with upward normal force $\vec{n}$ and leftward friction force $\vec{f}$ parallel to the surface.
5. **Fjederkraft**: A horizontal spring anchored on the left to a fixed support and attached on the right to a rectangular block resting on a horizontal surface.]

Enheden for kraft: $\text{N} = \text{kg}\cdot\text{m/s}^2$

**Handwritten Notes:**
- Red underline beneath $\sum F = ma$ (under N2).

---

## Slide 8: Repetition (kræfter 2): Relevante formler

### Kræfter og modstand
- **Hooke's lov for fjederkraften:**
  $$F_{\text{fjeder}} = -k \cdot (x - x_0)$$
- Kinematisk gnidning:
  $$f_k = \mu_k n$$
- Statisk gnidning:
  $$f_s \le \mu_s n$$
- Luft- og vandmodstand (generelt):
  $$F_d = b \cdot v^n$$
- Luft- og vandmodstand (drag):
  $$f = D \cdot v^2$$
  $$D = \frac{1}{2} \cdot \rho_{\text{luft}} \cdot C_D \cdot A$$
- **Rundt object der falder I et medium (drag):**
  $$F_s = 6\pi r \eta v \quad (\text{Stokes' law})$$

### Cirkel bevægelse
$$\vec{r} = (x, y) = (r\cos\theta, r\sin\theta)$$
$$r = \sqrt{x^2 + y^2}$$
$$\theta = \tan^{-1}\left(\frac{y}{x}\right)$$
$$\omega = \frac{d\theta}{dt}$$
$$v = r\omega$$
$$\frac{d\omega}{dt} = \alpha$$
$$a_t = \frac{dv}{dt} = r\alpha \quad (\text{Bemærk: } a_t = 0 \text{ ved cirkelbevægelse med konstant fart!})$$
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

hit_ground.terminal = True
hit_ground.direction = -1
```

---

## Slide 10: Repetition(Arbejde, energi og energibevarelse): Relevante formler

- **Arbejde udført af en konstant kraft for en retlinet bevægelse:**
  $$W = \vec{F} \cdot \vec{s} = Fs\cos\phi \quad (\phi \text{ er vinklen mellem } \vec{F} \text{ og } \vec{s})$$

- **Arbejde udført af en positionsafhængig kraft for en retlinet bevægelse:**
  $$W = \int_{x_1}^{x_2} F(x)\,dx$$
  - Eks: Fjederkraftens arbejde:
    $$W_{\text{fjeder}} = \frac{1}{2}kx_1^2 - \frac{1}{2}kx_2^2$$
  - Eks: tyngdekraft arbejde:
    $$W_{\text{tyngdekraft}} = mg(x_1 - x_2)$$

- **Arbejde udført af en kraft langs en kurvet bevægelse:**
  $$W = \int_{P_1}^{P_2} \vec{F} \cdot d\vec{l}$$

- **Arbejdssætningen:** Det **totale** arbejde udført af **alle** kræfter er lig ændringen i kinetisk energi:
  $$W_{\text{tot}} = \Delta K = K_2 - K_1, \qquad K = \frac{1}{2}mv^2$$

- **Effekt af en konstant kraft for en retlinet bevægelse:**
  $$P = \frac{\Delta W}{\Delta t} = Fv$$

- **Boxed summary (bottom right):**
  - **Bevarelse af mekanisk energi:**
    $$\frac{1}{2}mv_1^2 + mgy_1 + \frac{1}{2}kx_1^2 = \frac{1}{2}mv_2^2 + mgy_2 + \frac{1}{2}kx_2^2$$
  - **Den udvidet energi sætning:**
    $$K_1 + U_1 + W_{\text{andre}} = K_2 + U_2$$

**Handwritten Notes:**
- Red underline beneath $\frac{1}{2}mv_1^2 + mgy_1 + \frac{1}{2}kx_1^2 = \frac{1}{2}mv_2^2 + mgy_2 + \frac{1}{2}kx_2^2$.
- Red underline beneath $K_1 + U_1 + W_{\text{andre}} = K_2 + U_2$.

---

## Slide 11: Relevante formler: Stød og Impulsbevarelse

### Formler (venstre side)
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

### 3 forskellige typer af kollisioner:

1. **Elastisk kollision**
   - Impulsbevarelse
   - Bevarelse af kinetisk energi
   - [Diagram: Two spheres $A$ and $B$ approach each other with velocities $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left), collide at center, and separate with velocities $\vec{v}_{A2}$ (left) and $\vec{v}_{B2}$ (right).]

2. **Uelastisk kollision**
   - Impulsbevarelse
   - [Diagram: Two spheres $A$ and $B$ approach with $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left), collide, and separate with smaller speeds $\vec{v}_{A2}$ (left) and $\vec{v}_{B2}$ (right).]

3. **Fuldstændig uelastisk kollision** *(Note: an extraneous orange label `Elastisk` appears inside the top-right of this box on the slide)*
   - Impulsbevarelse
   - De to legemer har fælles hastighed før eller efter stødet.
   - [Diagram: Two spheres $A$ and $B$ approach with $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left), collide, and stick together moving right with common velocity $\vec{v}_2$.]

> **[Formula Verification Note]**
> Equation (2), $v_{B2} - v_{A2} = -(v_{B1} - v_{A1})$, holds specifically for **1D elastic collisions** (derived by combining momentum conservation and kinetic energy conservation, as shown on Slide 29). The orange text `Elastisk` inside the *Fuldstændig uelastisk kollision* box is a slide layout artifact (not present on Slide 28).

---

## Slide 12: Sproglig og notationsmæssig afklaring

### Sproglig afklaring dansk/engelsk:

| Dansk | Engelsk | Fysisk størrelse |
| :--- | :--- | :---: |
| Impuls/Bevægelsesmængde | Momentum | $\vec{\mathbf{p}} = m\vec{\mathbf{v}}$ |
| Kraftens impuls (impulsændring) | Impulse | $\vec{\mathbf{J}} = \Delta \vec{\mathbf{p}} = \displaystyle\int_{t_1}^{t_2} \overrightarrow{\mathbf{F}(t)}\,dt$ |

### Notationsmæssig afklaring:

| Impuls før | Impuls efter | Partikelbetegnelser | Eksempel |
| :---: | :---: | :---: | :---: |
| $p_1 = mv_1$ | $p_2 = mv_2$ | $A, B, C, \dots$ | $p_{B2} = m_B v_{B2}$ |

---

## Slide 13: Vevox Quiz 1 — Sammenligning af impuls (Question Slide)

**Vevox:** `vevox.app` | ID: `174-837-319` | Participants: `68/26`

**Spørgsmål:**
*Hvilke(n) af de fem brune kasser har samme impuls som den blå kasse øverst?*

**Givet formel:** Impuls: $\vec{p} = m\vec{v}$

[Diagram: One light-blue reference box at the top and five light-brown boxes labeled A–E below, each with a mass and green velocity arrow:
- **Blå kasse (reference):** $m = 4\text{ kg}$, $v = 6\text{ m/s}$ pointing right ($\rightarrow$).
- **A:** $m = 4\text{ kg}$, $v = 6\text{ m/s}$ pointing left ($\leftarrow$).
- **B:** $m = 2\text{ kg}$, $v = 12\text{ m/s}$ pointing right ($\rightarrow$).
- **C:** $m = 1\text{ kg}$, $v = 12\text{ m/s}$ pointing left ($\leftarrow$).
- **D:** $m = 1\text{ kg}$, $v = 12\text{ m/s}$ pointing right ($\rightarrow$).
- **E:** $m = 8\text{ kg}$, $v = 3\text{ m/s}$ pointing right ($\rightarrow$).]

**Svarmuligheder (før afstemning):**
- A (0%)
- B (0%)
- C (0%)
- D (0%)
- E (0%)

**Handwritten Notes:**
- Red rectangle drawn around `Impuls:` $\vec{p} = m\vec{v}$.
- Red curved arrow pointing to the blue box.
- Red arrow pointing toward box A.

---

## Slide 14: Vevox Quiz 1 — Sammenligning af impuls (Results & Solution)

**Vevox:** `vevox.app` | ID: `174-837-319` | Participants: `68` (Preparing Results)

**Spørgsmål:**
*Hvilke(n) af de fem brune kasser har samme impuls som den blå kasse øverst?*

**Resultater:**
- A: `29.41%` *(marked incorrect with red `÷` / cross-slash)*
- **B: `97.06%`** *(marked correct with red checkmark $\checkmark$)*
- C: `0%`
- D: `0%`
- **E: `91.18%`** *(marked correct with red checkmark $\checkmark$)*

**Korrekte svar:** **B** og **E**.

**Handwritten Notes:**
- Red circles around the vector arrows on $\vec{p}$ and $\vec{v}$ in $\vec{p} = m\vec{v}$ to emphasize that momentum is a vector (direction matters!).
- Red horizontal coordinate arrow pointing right labeled $x$ ($\xrightarrow{x}$).
- Above the blue box (with red arrow pointing to it):
  $$p = 4 \cdot 6 = \underline{24}$$
- Above box A:
  $$p_A = 4 \cdot (-6) = -24$$
- Above box B:
  $$p = 2 \cdot 12 = \underline{24}$$
- Red `÷` (incorrect mark) next to option A; red checkmarks $\checkmark$ next to options **B** and **E** (since $p_E = 8 \cdot 3 = 24$ pointing right).

---

## Slide 15: Impuls, masse og hastighed

$$\boxed{\vec{p} = m\vec{v}}$$

[Diagram: 2D $x$-$y$ coordinate system with origin $O$. An orange sphere of mass $m$ moves upward and to the right, with a green velocity vector $\vec{v}$ and a parallel teal momentum vector $\vec{p} = m\vec{v}$ pointing in the same direction.]

**Handwritten Notes:**
- Red dotted circles highlighting the vector arrows on $\vec{p}$ and $\vec{v}$ in $\vec{p} = m\vec{v}$ on the diagram, plus a red dot at the center of the sphere.
- **Kinetisk energi udtrykt ved impuls** (bottom left):
  $$\boxed{K = \frac{p^2}{2m}}$$
  $$K = \frac{1}{2}mv^2 = \frac{m^2 v^2}{2m} = \frac{p^2}{2m}$$
  *(with red dotted circle around $m^2 v^2$, small arrow pointing to $p^2$, and horizontal red brackets beneath $\frac{1}{2}mv^2$ and $\frac{p^2}{2m}$).*
- **Komponentform og længde i 3D** (bottom right):
  $$\begin{pmatrix} p_x \\ p_y \\ p_z \end{pmatrix} = m \begin{pmatrix} v_x \\ v_y \\ v_z \end{pmatrix}$$
  $$|\vec{p}| = \sqrt{p_x^2 + p_y^2 + p_z^2}$$

---

## Slide 16: Newtons 2. lov udtrykt ved impuls

$$\boxed{\sum \vec{F} = \frac{d\vec{p}}{dt}}$$

**Handwritten Notes:**
- Derivation written in red above the boxed formula (with a red arrow pointing from $\frac{dp}{dt}$ down to the boxed equation, red underline under $\sum \vec{F}$, and small arrow pointing to $\frac{d\vec{p}}{dt}$):
  $$\sum F = ma = m \cdot \frac{dv}{dt} = \frac{d}{dt}\underbrace{(m \cdot v)}_{p} = \frac{dp}{dt}$$
  *(dotted red underline beneath $m$ indicating constant mass moving inside the derivative).*

---

## Slide 17: Vevox Quiz 2 — Crash test dukker og kraftens impuls (Question Slide)

**Vevox:** `vevox.app` | ID: `174-837-319` | Participants: `68/24`

**Spørgsmål:**
Du er ved at teste en ny bil med crash test dukker. Du har to muligheder for at bremse bilen fra en hastighed på $90\text{ km/h}$ til et fuldstændigt stop.
- (i) Du lader bilen køre ind i en væg.
- (ii) Du lader bilen køre ind i et kæmpe kar af gelatine.

I hvilken af de to situationer er den samlet krafts impuls størst på bilen?

[Diagram: Photograph of a crash-test dummy inside a car cabin with deployed airbag during a crash test.]

**Svarmuligheder (før afstemning):**
- A. Situation (i) (0%)
- B. Situation (ii) (0%)
- C. Kraftens impus er den samme i begge situationer (0%) *(verbatim spelling `impus` on slide)*
- D. Der er ikke nok information (0%)

**Handwritten Notes:**
- Red underlines beneath `90 km/h`, `fuldstændigt stop`, and `krafts impuls`.

---

## Slide 18: Vevox Quiz 2 — Crash test dukker og kraftens impuls (Results & Solution)

**Vevox:** `vevox.app` | ID: `174-837-319` | Participants: `68` (Preparing Results)

**Spørgsmål:**
Du er ved at teste en ny bil med crash test dukker. Du har to muligheder for at bremse bilen fra en hastighed på $90\text{ km/h}$ til et fuldstændigt stop.
- (i) Du lader bilen køre ind i en væg.
- (ii) Du lader bilen køre ind i et kæmpe kar af gelatine.

I hvilken af de to situationer er den samlet krafts impuls størst på bilen?

**Resultater:**
- A. Situation (i): `25%`
- B. Situation (ii): `8.82%`
- **C. Kraftens impus er den samme i begge situationer: `66.18%`** *(marked correct with red checkmark $\checkmark$)*
- D. Der er ikke nok information: `0%`

**Korrekt svar:** **C** (Kraftens impuls er den samme i begge situationer).

**Handwritten Notes:**
- Red underlines beneath `hastighed på 90 km/h`, `fuldstændigt stop`, and `krafts impuls`.
- Red formula above options:
  $$J = \Delta p = p_{\underline{\text{Efter}}} - p_{\text{før}}$$
- Small red arrow pointing to the typo `impus` (missing `l`) in option C, and a red checkmark $\checkmark$ to the right of `66.18%`.

---

## Slide 19: Kraftens impuls

### Boxed formulas (bottom right)
- **Kraftens impuls:**
  $$\vec{J} = \int_{t_1}^{t_2} \left(\sum \vec{F}(t)\right) dt = \Delta \vec{p}$$
- **Gennemsnitskraft:**
  $$\vec{F}_{\text{av}} \Delta t = \Delta \vec{p}$$

[Diagram: Graph of net force $\sum F_x$ (vertical axis) versus time $t$ (horizontal axis). A red bell-shaped curve spans from $t_1$ to $t_2$ (interval width $t_2 - t_1$). Overlaid is a green rectangle from $t_1$ to $t_2$ of height $(F_{\text{av}})_x$ having the same area under the curve as the red force pulse.]

**Handwritten Notes:**
- Derivation on the left:
  $$\sum \vec{F}(t) = \frac{d\vec{p}}{dt} \iff \sum F(t)\,\underline{dt} = 1\,\underline{d\vec{p}}$$
  $$\underbrace{\int_{t_1}^{t_2} \sum F(t)\,dt}_{\text{Kraftens impuls } \vec{J}} = \int_{p_1}^{p_2} 1\,d\vec{p} = \vec{p}_2 - \vec{p}_1 = \underline{\Delta \vec{p}}$$
  $$\int_{t_1}^{t_2} \underline{\sum F(t)}\,dt = \boxed{\vec{F}_{\text{av}} \cdot \Delta t = \Delta p}$$
- Annotations on the graph: red circles around $\sum F_x$ and $t$; red arrow pointing to $(F_{\text{av}})_x$; red outline tracing both the force curve and the rectangle; red label $\Delta t$ written under $t_2 - t_1$.
- Annotations around the bottom-right box: red arrow pointing to the box, red note `Slide 12` to the right, red underline beneath $\int_{t_1}^{t_2} \left(\sum \vec{F}(t)\right) dt$, and red circle around $\Delta \vec{p}$.

---

## Slide 20: Eksempel — Bold mod mur/ketcher (1D)

**Opgave:**
Bestem gennemsnitskraften som væggen leverer under stødet.

**Givet:**
- Masse: $m = 0.40\text{ kg}$
- Hastighed før stød: $v_1 = -30\text{ m/s}$ (mod venstre, mod væggen)
- Hastighed efter stød: $v_2 = +20\text{ m/s}$ (mod højre, væk fra væggen)
- Kollisionstid med væg: $\Delta t = 0.01\text{ s}$

[Diagram: Vertical hatched wall on the left and a horizontal $x$-axis pointing to the right. Above the axis, a ball of mass $m = 0.40\text{ kg}$ moves left toward the wall with $v_1 = -30\text{ m/s}$. Below the axis, the ball rebounds right with $v_2 = +20\text{ m/s}$. Below the sketch are two high-speed photographs of a tennis ball colliding with and deforming against a tennis racket.]

**Handwritten Notes:**
- Red underline beneath `gennemsnitskraften`.
- Red circle around `x` with rightward arrow $\rightarrow$, red scribble on the incoming ball, and red underlines beneath `2` and `+` in $v_2 = +20\text{ m/s}$.
- Calculation in red:
  $$F_{\text{av}} \cdot \Delta t = \Delta p = p_2 - p_1$$
  $$= 20\text{ m/s} \cdot 0.4\text{ kg} - (-30\text{ m/s}) \cdot 0.4\text{ kg}$$
  $$F_{\text{av}} = \frac{20 \cdot 0.4 - (-30) \cdot 0.4}{0.01\text{ s}} = \underline{\underline{2.0\text{ kN}}}$$

---

## Slide 21: Eksempel — Fodboldspark (2D)

**Opgave:**
Bestem størrelsen og retningen af gennemsnitskraften som fodboldspilleren leverer under sparket.

**Givet:**
- $m = 0.40\text{ kg}$
- $v_1 = 20\text{ m/s}$ (vandret mod venstre, langs $-x$)
- $v_2 = 30\text{ m/s}$ (skråt opad mod højre, $45^\circ$ over $+x$-aksen)
- $\Delta t = 0.01\text{ s}$

[Diagram:
- **(a) Før og efter diagram:** A soccer player kicks a ball at the origin $O$ of an $x$-$y$ coordinate system ($+x$ right, $+y$ up). Before (`FØR`), the ball ($m = 0.40\text{ kg}$) travels horizontally left with $v_1 = 20\text{ m/s}$. After (`EFTER`), it leaves at $45^\circ$ above the $+x$-axis with $v_2 = 30\text{ m/s}$.
- **(b) Gennemsnitskraft på bolden:** Vector diagram showing $\vec{F}_{\text{av}}$ at angle $\theta$ above the $+x$-axis with components $(F_{\text{av}})_x$ and $(F_{\text{av}})_y$.]

**Handwritten Notes:**
- Red underlines and arrows on `størrelsen`, `retningen`, and `gennemsnitskraften`; red underline under `30`, `20`, and `0.01 s`; red circles around $y$ (with upward arrow) and $x$ (with rightward arrow); red dashed projection lines on diagram (a) with bracket labeled $v_2 \sin 45^\circ$ on the $y$-axis.
- Red vector triangle drawn below diagram (b) illustrating $\Delta \vec{p} = \vec{p}_2 - \vec{p}_1$: horizontal vector labeled $p_1$ (representing $-\vec{p}_1$), vector $p_2$ at $45^\circ$, and resultant vector at angle $27^\circ$.
- Full component calculation in red:
  $$\vec{F}_{\text{av}} \cdot \Delta t = \Delta \vec{p}$$

  **$x$-retning:**
  $$F_x \cdot \Delta t = p_{2x} - p_{1x} = m v_{2x} - m(-v_1)$$
  $$F_x = \frac{m(\cos(45^\circ) \cdot v_2 + v_1)}{\Delta t} = \underline{1.6\text{ kN}}$$

  **$y$-retning:**
  $$F_y \cdot \Delta t = p_{2y} - p_{1y} = m\sin(45^\circ) \cdot v_2$$
  $$F_y = \frac{m\sin(45^\circ) \cdot v_2}{\Delta t} = \underline{0.85\text{ kN}}$$

  **Størrelsen:**
  $$|F_{\text{av}}| = \sqrt{F_x^2 + F_y^2} = \underline{\underline{1.9\text{ kN}}}$$

  **Retning:**
  $$\tan(\theta) = \frac{F_y}{F_x} \implies \theta = \underline{\underline{27^\circ}}$$

---

## Slide 22: Impuls- og kinetisk energiændring – en sammenligning

### Printed equations (right side)
$$K_2 = K_1 + \int_{x_1}^{x_2} F(x)\,dx$$
$$\vec{p}_2 = \vec{p}_1 + \int_{t_1}^{t_2} \vec{F}\,dt$$

> **[Formula Verification Note]**
> On the original slide, a font-encoding glitch renders the character `r` above $p_2$, $p_1$, and $F$ instead of vector arrows. The standard vector form is $\vec{p}_2 = \vec{p}_1 + \int_{t_1}^{t_2} \vec{F}\,dt$.

**Handwritten Notes:**
- **Arbejdssætning:** $W = \Delta K$
  $$\underline{\int_{x_1}^{x_2} F(x)\,dx = K_2 - K_1} \longrightarrow K_2 = K_1 + \int_{x_1}^{x_2} F(x)\,dx$$
  *(with red brackets under $K_2$ and $K_1$).*
- **Impuls:**
  $$\underline{\int_{t_1}^{t_2} F(t)\,dt = \Delta p = p_2 - p_1} \longrightarrow \vec{p}_2 = \vec{p}_1 + \int_{t_1}^{t_2} \vec{F}\,dt$$
  *(with red dashed underline beneath the second printed equation and note `fx. opg 2.` at bottom right).*

---

## Slide 23: Grib bolde – forskel på $\Delta K$ og $\Delta p$

[Diagram: Photograph of a baseball player catching a fly ball in a mitt.]

**Handwritten Notes:**
- `to Bolde`
  - **A:** $m_A = 0.5\text{ kg}$, $v_A = 4\text{ m/s}$
  - **B:** $m_B = 0.1\text{ kg}$, $v_B = 20\text{ m/s}$

- **Impuls:**
  $$p_A = m_A \cdot v_A = 2\text{ kg}\cdot\text{m/s}$$
  $$p_B = m_B \cdot v_B = 2\text{ kg}\cdot\text{m/s}$$
  *(bracketed together on the right — both balls have the same momentum!)*

- **Kinetisk Energi:**
  $$K_A = \frac{1}{2} m_A \cdot v_A^2 = \frac{1}{2} \cdot \frac{1}{2} \cdot 4^2 = 4\text{ J}$$
  $$K_B = \frac{1}{2} m_B \cdot v_B^2 = \underline{20\text{ J}}$$
  *(bracketed together on the right — ball B has 5 times the kinetic energy despite equal momentum!)*

---

## Slide 24: Impulsbevarelse

[Diagram: Illustration of two astronauts labeled $A$ and $B$ floating in outer space pushing off against each other's hands.]

### Boxed summary (bottom right)
**Impulsbevarelse:**
$$\vec{p}_{A1} + \vec{p}_{B1} = \vec{p}_{A2} + \vec{p}_{B2}$$

Systemets **samlede impuls er bevaret**, hvis der *ingen samlet ydre kraft* er på systemet.

**Handwritten Notes:**
- Derivation from Newton's 2nd and 3rd laws (left side):
  1. $\vec{F}_{A \to B} = \dfrac{d\vec{p}_B}{dt}$ (`N2`)
  2. $\vec{F}_{B \to A} = \dfrac{d\vec{p}_A}{dt}$ (`N2`)
  3. $\vec{F}_{A \to B} = -\vec{F}_{B \to A}$ (`N3`)
  $$\hookrightarrow \frac{d\vec{p}_B}{dt} = -\frac{d\vec{p}_A}{dt}$$
  $$\iff 0 = \frac{dp_B}{dt} + \frac{dp_A}{dt} = \frac{d}{dt}\underbrace{(p_B + p_A)}_{\text{konstant}} = 0$$
- Label at bottom: `Impuls er bevaret` with a red curved arrow pointing to the boxed conservation equation.

---

## Slide 25: Vevox Quiz 3 — Rekylhastighed af riffel (Question Slide)

**Vevox:** `vevox.app` | ID: `174-837-319` | Participants: `58/14`

[Diagram: Schematic of a rifle of mass $m_R = 3.00\text{ kg}$ with recoil arrow pointing left labeled $v_{Rx} = ?$, and a bullet of mass $m_B = 5.00\text{ g}$ firing to the right along the $+x$-axis with $v_{Bx} = 300\text{ m/s}$.]

**Spørgsmål:**
Bestem rekylhastigheden $v_R$ af riflen samt riflens ($K_R$) og projektilets ($K_b$) kinetiske energi.

**Svarmuligheder (før afstemning):**
- A. $V_R = -0.25\text{ m/s}, \; K_B = 425\text{ J}, \; K_R = 0.375\text{ J}$ (0%)
- B. $V_R = -0.5\text{ m/s}, \; K_B = 325\text{ J}, \; K_R = 0.375\text{ J}$ (0%)
- C. $V_R = -0.25\text{ m/s}, \; K_B = 225\text{ J}, \; K_R = 0.575\text{ J}$ (0%)
- D. $V_R = -0.5\text{ m/s}, \; K_B = 225\text{ J}, \; K_R = 0.375\text{ J}$ (0%)
- E. $V_R = -0.25\text{ m/s}, \; K_B = 225\text{ J}, \; K_R = 0.575\text{ J}$ (0%) *(verbatim duplicate of C on slide)*
- F. $V_R = -0.5\text{ m/s}, \; K_B = 225\text{ J}, \; K_R = 0.575\text{ J}$ (0%)

---

## Slide 26: Vevox Quiz 3 — Rekylhastighed af riffel (Results & Solution)

**Vevox:** `vevox.app` | ID: `174-837-319` | Participants: `58` (Preparing Results)

**Spørgsmål:**
Bestem rekylhastigheden $v_R$ af riflen samt riflens ($K_R$) og projektilets ($K_b$) kinetiske energi.

**Resultater:**
- A. $V_R = -0.25\text{ m/s}, \; K_B = 425\text{ J}, \; K_R = 0.375\text{ J}$: `0%`
- B. $V_R = -0.5\text{ m/s}, \; K_B = 325\text{ J}, \; K_R = 0.375\text{ J}$: `1.72%`
- C. $V_R = -0.25\text{ m/s}, \; K_B = 225\text{ J}, \; K_R = 0.575\text{ J}$: `0%`
- **D. $V_R = -0.5\text{ m/s}, \; K_B = 225\text{ J}, \; K_R = 0.375\text{ J}$: `96.55%`** *(marked correct with red checkmark $\checkmark$)*
- E. $V_R = -0.25\text{ m/s}, \; K_B = 225\text{ J}, \; K_R = 0.575\text{ J}$: `0%`
- F. $V_R = -0.5\text{ m/s}, \; K_B = 225\text{ J}, \; K_R = 0.575\text{ J}$: `1.72%`

**Korrekt svar:** **D**.

**Handwritten Notes:**
- Red underlines beneath `v_{Bx}`, `m_B`, `rekylhastigheden v_R`, and `K_B`, `K_R` in option D; red checkmark $\checkmark$ next to option D.
- Derivation in red on the right:
  $$\left.\begin{aligned} p_1 &= 0 \\ p_2 &= m_B \cdot v_{Bx} + m_R \cdot v_{Rx} \end{aligned}\right\} \quad \begin{aligned} p_1 &= p_2 \\ 0 &= p_2 \end{aligned}$$
  $$v_{Rx} = -\frac{m_B}{m_R} \cdot v_{Bx} = \underline{\underline{-0.5\text{ m/s}}}$$
  $$K_B = \frac{1}{2} m_B \cdot v_{Bx}^2 = \underline{\underline{225\text{ J}}}$$
  $$K_R = \frac{1}{2} m_R \cdot v_{Rx}^2 = \underline{\underline{375\text{ J}}}$$

> **[Formula Verification Note]**
> In the last handwritten line, the lecturer wrote `375 J` (omitting the leading `0.` or the milli-prefix `m`). Substituting $m_R = 3.00\text{ kg}$ and $v_{Rx} = -0.5\text{ m/s}$ gives $K_R = \frac{1}{2}(3.00\text{ kg})(-0.5\text{ m/s})^2 = 0.375\text{ J}$ ($375\text{ mJ}$), matching the checked correct answer **D**.

---

## Slide 27: Break

- **Break**
- 10 min, 9 min, 8 min, 7 min, 6 min, 5 min, 4 min, 3 min, 2 min, 1 min, Time!

---

## Slide 28: Kollisioner (stødprocesser)

Vi skelner mellem 3 forskellige typer af kollisioner:

1. **Elastisk kollision**
   - Impulsbevarelse
   - Bevarelse af kinetisk energi
   - [Diagram: Two spheres $A$ and $B$ approach with $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left), collide, and separate with $\vec{v}_{A2}$ (left) and $\vec{v}_{B2}$ (right).]

2. **Uelastisk kollision**
   - Impulsbevarelse
   - [Diagram: Two spheres $A$ and $B$ approach with $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left), collide, and separate with smaller speeds $\vec{v}_{A2}$ (left) and $\vec{v}_{B2}$ (right).]

3. **Fuldstændig uelastisk kollision**
   - Impulsbevarelse
   - De to legemer har fælles hastighed før eller efter stødet.
   - [Diagram: Two spheres $A$ and $B$ approach with $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left), collide, and move together with common velocity $\vec{v}_2$ (right).]

---

## Slide 29: Elastisk 1D kollision

[Diagram: Three-step air-track glider illustration on the right:
- **(a) Før kollision:** Gliders $A$ and $B$ equipped with bumper springs (`Fjedre`) approach each other with $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left).
- **(b) Elastisk kollision:** Gliders $A$ and $B$ compress their springs in contact.
- **(c) Efter kollision:** Gliders $A$ and $B$ rebound apart with $\vec{v}_{A2}$ (left) and $\vec{v}_{B2}$ (right).]

**Handwritten Notes:**
- Red underline beneath title `Elastisk 1D kollision` and small red arrows beside diagrams (a) and (c).
- Complete derivation of the 1D elastic relative-velocity equation in red:
  - **K-Bev** (Kinetisk energibevarelse):
    $$\frac{1}{2} m_A \cdot v_{A1}^2 + \frac{1}{2} m_B \cdot v_{B1}^2 = \frac{1}{2} m_A \cdot v_{A2}^2 + \frac{1}{2} m_B \cdot v_{B2}^2$$
  - $\rightarrow$ **I-Bev** (Impulsbevarelse):
    $$m_A \cdot v_{A1} + m_B \cdot v_{B1} = m_A v_{A2} + m_B v_{B2}$$
  - **Omskriv K-bev:**
    $$m_A \cdot (v_{A1}^2 - v_{A2}^2) = m_B (v_{B2}^2 - v_{B1}^2)$$
    $$(1) \quad \cancel{m_A} (v_{A1} + v_{A2}) \cancel{(v_{A1} - v_{A2})} = \cancel{m_B} (v_{B2} + v_{B1}) \cancel{(v_{B2} - v_{B1})}$$
  - **Omskriv I-bev:**
    $$(2) \quad \cancel{m_A} \cancel{(v_{A1} - v_{A2})} = \cancel{m_B} \cancel{(v_{B2} - v_{B1})}$$
  - **Divider $(1)/(2)$:**
    $$(v_{A1} + v_{A2}) = (v_{B2} + v_{B1})$$
    $$v_{A1} - v_{B1} = v_{B2} - v_{A2}$$
    $$\boxed{v_{A1} - v_{B1} = -(v_{A2} - v_{B2})} \leftarrow \text{Relevante formler}$$

---

## Slide 30: Fuldstændig uelastisk kollision

[Diagram: Three-step air-track glider illustration on the right:
- **(a) Før kollision:** Gliders $A$ and $B$ fitted with Velcro (`Burrebånd`) approach each other with $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left).
- **(b) Fuldstænding uelastisk kollision** *(verbatim spelling on slide)*: Gliders $A$ and $B$ collide and stick together.
- **(c) Efter kollision:** Combined gliders $A$ and $B$ move together to the right with common velocity $\vec{v}_2$.]

**Handwritten Notes:**
- **Impuls bevarelse** (underlined in red):
  $$m_A \cdot v_{A1} + m_B \cdot v_{B1} = \underbrace{m_A \cdot v_{A2} + m_B v_{B2}}_{(m_A + m_B) \cdot v_2}$$
  *(with a red curved double-headed arrow connecting $v_2$ to the red-circled $\vec{v}_2$ in diagram (c)).*
- Boxed result:
  $$\boxed{v_2 = \frac{m_A v_{A1} + m_B v_{B1}}{(m_A + m_B)}}$$

---

## Slide 31: Eksempel — Ballistisk pendul

[Diagram: Two-stage ballistic pendulum diagram on the right:
- **Før kollision:** A bullet of mass $m_B$ moves horizontally right with velocity $v_1$ toward a suspended wooden block of mass $m_W$ hanging by two vertical strings.
- **Lige efter kollision / Topstilling:** The bullet embeds in the block (combined mass $m_B + m_W$), moving right with velocity $v_2$, and swings upward along a circular arc to a maximum height $y$ (`Topstilling`).]

**Handwritten Notes:**
- Red brackets under $m_B$ and $m_W$, red arrow pointing to $v_1$, red `0` and dashed reference line at the initial height, red dotted circle around the embedded bullet and $v_2$, and red `y` at the top height.
- Full derivation in red:
  - **Kender:** $m_B, m_W$
  - **Finder:** $v_1$, `Fuldstændigt uelastisk stød` $\rightarrow$ `Impulsbevarelse.`
  $$m_B \cdot v_1 + m_W \cdot 0 = (m_B + m_W) \cdot v_2$$
  $$\iff v_1 = \frac{m_B + m_W}{m_B} \cdot \underline{v_2}$$
  - **Efter stød** *(mekanisk energibevarelse)*:
    $$K_1 + \cancelto{0}{U_1} = \cancelto{0}{K_2} + U_2$$
    $$\frac{1}{2} \cdot \cancel{(m_B + m_W)} \cdot v_2^2 = \cancel{(m_B + m_W)} \cdot g \cdot y$$
    $$\iff v_2 = \sqrt{2gy}$$
  - **Samlet resultat:**
    $$\underline{\underline{v_1 = \frac{(m_B + m_W)}{m_B} \cdot \sqrt{2gy}}}$$

---

## Slide 32: Eksempel — Billard (elastisk stød 2-D)

[Diagram: View along a billiard cue stick aiming the white cue ball toward colored billiard balls on a pool table, with a red arrow drawn from the white ball toward the blue ball.]

**Handwritten Notes:**
*(For an elastic 2D collision between two equal-mass billiard balls $m_1 = m_2 = m$, where ball 2 is initially at rest: $\vec{p}_{i2} = \vec{0}$.)*

- **I-bev** (Impulsbevarelse):
  $$\vec{p}_{i1} = \vec{p}_{f1} + \vec{p}_{f2}$$
  $$\boxed{p_{i1}^2} = (\vec{p}_{f1} + \vec{p}_{f2})^2 = p_{f1}^2 + p_{f2}^2 + \underbrace{2\,\vec{p}_{f1} \cdot \vec{p}_{f2}}_{0}$$

- **E-bev** (Energibevarelse, underlined):
  $$\frac{\boxed{p_{i1}^2}}{\cancel{2m}} = \frac{p_{f1}^2}{\cancel{2m}} + \frac{p_{f2}^2}{\cancel{2m}}$$

- **Sammenligning giver (boxed):**
  $$\boxed{2\,\vec{p}_{f1} \cdot \vec{p}_{f2} = 0}$$

- **To muligheder:**
  1. $\vec{p}_{f1} \perp \vec{p}_{f2}$
  2. $\vec{p}_{f1} = 0 \;\lor\; \vec{p}_{f2} = 0$

*(Note: In the handwritten notes, vector arrows are omitted on $p_{i1}, p_{f1}, p_{f2}$, with the dot product written as $2 p_{f1} \cdot p_{f2} = 0$.)*

---

## Slide 33: Eksempel — Billard (elastisk stød 2-D)

- Skalar produkt af to vektorer er nul, hvis en af to betingelser er opfyldt:
  - Længden af en vektor er 0: frontalt sammenstød.
  - De to vektorer er vinkelrette ($90^\circ$ vinkel mellem kuglerne).

[Diagram: Three top-down photographs of billiard ball collisions (© W. Bauer and G.D. Westfall):
1. Left photo: Cue ball approaching a stationary red ball from the right; instructor drew two red outgoing rays with a $90^\circ$ right-angle symbol.
2. Middle photo: Head-on collision showing the cue ball stopping and transferring its velocity to the struck ball.
3. Right photo: Multi-exposure strobe photograph of an off-center elastic collision showing the red ball and white ball separating along perpendicular paths; instructor drew red lines along both paths with a $90^\circ$ angle mark.]

- Bemærk: Dette er en idealisering. I virkeligheden er vinklen mindre end $90^\circ$, fordi støddet ikke er helt elastisk: rullende bolde, friktion med bordet, …

**Handwritten Notes:**
- Red curved arrow from the bullet `Længden af en vektor er 0: frontalt sammenstød.` pointing to the middle photograph.
- Red right-angle trajectory overlays on the left and right photographs.

---

## Slide 34: Quiz — Wozniacki returnering

**Wozniacki returnering: Hvad er den gennemsnitlige kraft fra ketcheren på bolden?**

- En ketcher slår til en tennisbold som vist.
- Bolden er i kontakt med ketcheren i $0.004\text{ s}$.

[Diagram: A tennis racket on the left hits a yellow tennis ball of mass $m = 58\text{ g}$. Incoming velocity $v_1 = 16\text{ m/s}$ is directed down-left at an angle $\theta = 30^\circ$ below the horizontal. Outgoing velocity $v_2 = 24\text{ m/s}$ is directed horizontally to the right.]

**Handwritten Notes:**
- Small red mark inside the incoming ball and small red rightward indicator to the right of the outgoing velocity arrow.

---

## Slide 35: Vevox Quiz 4 — Wozniacki returnering (Question Slide)

**Vevox:** `vevox.app` | ID: `174-837-319` | Participants: `38/5`

**Wozniacki returnering: Hvad er den gennemsnitlige kraft fra ketcheren på bolden?**

- Bolden kontakt $0.004\text{ s}$.
- Impuls er en vektor – definér koordinatsystem, regn komponentvis...

[Diagram:
- Left inset: Same racket and ball schematic ($m = 58\text{ g}$, $\theta = 30^\circ$, $v_1 = 16\text{ m/s}$, $v_2 = 24\text{ m/s}$).
- Coordinate axes: $+x$ pointing right, $+y$ pointing up.
- **Før:** Vector $v_1$ pointing down-left at angle $\theta$ below horizontal, with dashed components $v_1 \cos(\theta)$ (horizontal) and $v_1 \sin(\theta)$ (vertical).
- **Efter:** Vector $v_2$ pointing horizontally to the right.
- **Gennemsnitskraft:** $\vec{F}_{\text{av}} \Delta t = \Delta \vec{p}$.]

**Svarmuligheder (før afstemning):**
- A. $\Delta F_{\text{av},x} = 0.5\text{ kN}, \; \Delta F_{\text{av},y} = 0.1\text{ kN}$ (0%)
- B. $\Delta F_{\text{av},x} = 0.3\text{ kN}, \; \Delta F_{\text{av},y} = 0.2\text{ kN}$ (0%)
- C. $\Delta F_{\text{av},x} = 0.3\text{ kN}, \; \Delta F_{\text{av},y} = 0.1\text{ kN}$ (0%)
- D. $\Delta F_{\text{av},x} = 0.5\text{ kN}, \; \Delta F_{\text{av},y} = 0.2\text{ kN}$ (0%)
- E. $\Delta F_{\text{av},x} = 0.3\text{ kN}, \; \Delta F_{\text{av},y} = 0.3\text{ kN}$ (0%)
- F. $\Delta F_{\text{av},x} = 0.5\text{ kN}, \; \Delta F_{\text{av},y} = 0.3\text{ kN}$ (0%)

**Handwritten Notes:**
- Red circles around `y` and `x` on the coordinate axes.
- Red underlines beneath `Før`, `Efter`, and $\cos(\theta)$ in $v_1 \cos(\theta)$.
- Red box drawn around $\vec{F}_{\text{av}} \Delta t = \Delta \vec{p}$.

---

## Slide 36: Vevox Quiz 4 — Wozniacki returnering (Results & Solution)

**Vevox:** `vevox.app` | ID: `174-837-319` | Participants: `38` (Preparing Results)

**Wozniacki returnering: Hvad er den gennemsnitlige kraft fra ketcheren på bolden?**

**Resultater:**
- **A. $\Delta F_{\text{av},x} = 0.5\text{ kN}, \; \Delta F_{\text{av},y} = 0.1\text{ kN}$: `57.89%`** *(marked correct with red checkmark $\checkmark$)*
- B. $\Delta F_{\text{av},x} = 0.3\text{ kN}, \; \Delta F_{\text{av},y} = 0.2\text{ kN}$: `21.05%`
- C. $\Delta F_{\text{av},x} = 0.3\text{ kN}, \; \Delta F_{\text{av},y} = 0.1\text{ kN}$: `10.53%`
- D. $\Delta F_{\text{av},x} = 0.5\text{ kN}, \; \Delta F_{\text{av},y} = 0.2\text{ kN}$: `5.26%`
- E. $\Delta F_{\text{av},x} = 0.3\text{ kN}, \; \Delta F_{\text{av},y} = 0.3\text{ kN}$: `2.63%`
- F. $\Delta F_{\text{av},x} = 0.5\text{ kN}, \; \Delta F_{\text{av},y} = 0.3\text{ kN}$: `2.63%`

**Korrekt svar:** **A**.

**Handwritten Notes:**
- Red underline beneath `0.004 s` and beneath $\vec{F}_{\text{av}} \Delta t = \Delta \vec{p}$; red note $p = m \cdot v$ beneath it.
- Red dotted lines tracing the $-x$ and $-y$ components of $v_1$ and a red dotted rightward extension arrow after $v_2$.
- Red checkmark $\checkmark$ next to option A and a red decreasing trend curve sketched across the response bars A–F.
- Component calculations in red:
  $$\Delta F_{\text{av},x} = \frac{\Delta p_x}{\Delta t} = \frac{m\bigl(v_2 - (-v_1 \cos(30^\circ))\bigr)}{0.004\text{ s}} = \underline{\underline{0.5\text{ kN}}}$$
  $$\Delta F_{\text{av},y} = \frac{\Delta p_y}{\Delta t} = \frac{m\bigl(0 - (-v_1 \sin(30^\circ))\bigr)}{0.004\text{ s}} = \underline{\underline{0.1\text{ kN}}}$$

> **[Formula Verification Note]**
> The slide options and handwritten derivation use the notation $\Delta F_{\text{av},x}$ and $\Delta F_{\text{av},y}$ to denote the components of the average force; standard physics notation is $F_{\text{av},x}$ and $F_{\text{av},y}$ (without $\Delta$). Numerically, with $m = 0.058\text{ kg}$:
> $$F_{\text{av},x} = \frac{0.058\,(24 + 16\cos 30^\circ)}{0.004} \approx 549\text{ N} \approx 0.5\text{ kN}$$
> $$F_{\text{av},y} = \frac{0.058\,(16\sin 30^\circ)}{0.004} = 116\text{ N} \approx 0.1\text{ kN}$$
> Both match option **A** to 1 significant figure.

---

## Slide 37: Kursusoverblik

### Overblik over forårets forelæsninger, **foreløbig** plan:
- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Usikkerhed
- Uge 4: Eksperimenter
- Uge 5: Kræfter 1 (Kap. 5)
- Uge 6: Kræfter 2 (Kap. 6)
- Uge 7: Bevægelsesligninger (Kap. 15)
- Uge 8: Arbejde Og Energi (Kap. 7)
- Påske (30/3)
- Påske (6/4)
- Uge 9: Energibevarelse (Kap. 8)
- **Uge 10: Stød Og Impulsbevarelse (Kap. 9)** *(highlighted in yellow)*
- Uge 11: Rotation 1 (Kap. 10)
- Uge 12: Rotation 2 (Kap. 11)
- Uge 13: Energitema 1

### Lærebog og links
Lærebogen er *University Physics* fra OpenStax, der er gratis tilgængelig på:
- `https://openstax.org/details/books/university-physics-volume-1`
- `https://openstax.org/details/books/university-physics-volume-2`

Link til boghandel:
- `https://polyteknisk.dk/home/dtu/soege_resultat?utf8=%E2%9C%93&q=10060&b=20&st=c&code=&exact_match=false`

### Gode studie vaner:
- Læs kapitel inden forelæsning,
- Forelæsning
- Gruppe regning (lær af dine medstuderende)
- Færdiggør gruppe øvelser hjemme.

Repetition (3 gange) & øvelse er nøglen!
