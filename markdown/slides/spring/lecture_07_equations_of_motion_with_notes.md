---
title: "Lecture 7: Equations of Motion (With Notes)"
source: "Slides/Lecture 7 - Equations of Motion -with notes.pdf"
category: "slides/spring"
language: "Danish / English"
pages: 52
topics:
  - "Equations of Motion (Bevægelsesligninger)"
  - "Numerical Simulation of ODEs"
  - "First-Order System Reduction"
  - "Euler's Method & Euler-Cromer (Modified Euler) Method"
  - "SciPy solve_ivp & Event Detection"
  - "Harmonic, Damped, Forced, and Nonlinear Oscillations & Resonance"
  - "Projectile Motion & Free Fall with Air Resistance (Drag & Wind)"
  - "Curve Fitting & Residual Diagnostics"
---

# Fysik PG 10060 — Forårs-forelæsning #7: Bevægelsesligninger (Med Noter)

- **Course:** Fysik PG 10060 (DTU)
- **Lecturer:** Alexander Bagger, Lektor, DTU Fysik
- **Textbook Reference:** OpenStax *University Physics*, Chapter 15 (Kap. 15)

---

## Slide 1: Cover Slide — Bevægelsesligninger

*(Title / Cover slide)*

- **Fysik PG 10060**
- **Forårs-forelæsning #7**
- ***Bevægelsesligninger***
- **Forelæser:** Alexander Bagger, Lektor, DTU Fysik
- [Diagram: Portrait photograph of lecturer Alexander Bagger in the bottom-left corner.]

**Handwritten Notes:**
- Written in red at center: **"Med Noter"**

---

## Slide 2: Kursusoverblik — Dagens forelæsning

### Overblik over forårets forelæsninger, **foreløbig** plan:
- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Usikkerhed
- Uge 4: Eksperimenter
- Uge 5: Kræfter 1 (Kap. 5)
- Uge 6: Kræfter 2 (Kap. 6)
- **Uge 7: Bevægelsesligninger (Kap. 15)** *(highlighted in yellow)*
- Uge 8: Arbejde Og Energi (Kap. 7)
- Påske (30/3)
- Påske (6/4)
- Uge 9: Energibevarelse (Kap. 8)
- Uge 10: Stød Og Impulsbevarelse (Kap. 9)
- Uge 11: Rotation 1 (Kap. 10)
- Uge 12: Rotation 2 (Kap. 11)
- Uge 13: Energitema 1

### Dagens forelæsning: Uge 7: Bevægelsesligninger
[Diagram: Image of a laptop displaying a finite-element / CAD stress simulation of a wrench (color-coded blue to red stress map).]

- Hvorfor simuleringer?
- Eulers metode
- Numeriske løsning (scipy's `solve_ivp`)
- Events i simuleringer
  - Svingninger (fjeder) eksempel
  - Luftmodstand eksempel

**Handwritten Notes:**
- Red underline under `scipy's solve_ivp`.
- Red note **"S Q"** *(or possibly "5 Q")* written to the right of "Eulers metode".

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

$$\frac{dv}{dt} = a \Rightarrow v(t) = \int_{0}^{t} a(t)\,dt + v_0$$

$$\frac{dx}{dt} = v \Rightarrow x(t) = \int_{0}^{t} v(t)\,dt + x_0$$

### Frit fald acceleration

$$v = v_0 - gt \quad (\text{positive upward})$$

$$y = y_0 + v_0 t - \frac{1}{2}gt^2 \quad (\text{positive upward})$$

---

## Slide 4: Repetition (Kinematik 2D): Relevante formler

### Projektilbevægelse (skrå kast)

- **Affyring / Landing Horizontal:**
  - Tid:
    $$T_{tof} = \frac{2v_0 \sin(\theta_0)}{g}$$
  - Bane ligning:
    $$y = \tan(\theta_0)\, x - \left[\frac{g}{2v_0^2 \cos^2(\theta)}\right] x^2$$
  - Højeste punkt:
    $$y = \frac{(v_0 \sin(\theta))^2}{2g}$$
  - Længde:
    $$R = \frac{v_0^2 \sin(2\theta_0)}{g}$$

- **Generelt:**
  $$x(t) = v_{0x} t$$
  $$y(t) = v_{0y} t - \frac{1}{2}gt^2$$
  $$v_x(t) = v_{0x}$$
  $$v_y(t) = v_{0y} - gt$$
  $$v_y^2 = v_{0y}^2 - 2g(y - y_0)$$
  $$v^2 = v_0^2 - 2g(y - y_0)$$
  $$y(x) = y_0 + \tan(\theta)\, x - \frac{g}{2v_0^2 \cos^2(\theta)} x^2$$

[Diagram: Coordinate orientation sketch showing a vertical upward black arrow labeled $y$ and a downward green arrow labeled $g$.]

### Cirkel bevægelse

$$v = \frac{2\pi r}{T}$$

$$a_c = \frac{v^2}{r}$$

$$a_T = \frac{d|\mathbf{v}|}{dt}$$

### Relativ bevægelse

$$\mathbf{v}_{PS} = \mathbf{v}_{PS'} + \mathbf{v}_{S'S}$$

$$\mathbf{a}_{PS} = \mathbf{a}_{PS'} + \mathbf{a}_{S'S}$$

### Trigonometriske formler
*(Heading listed as reminder; no explicit identities printed.)*

---

## Slide 5: Repetition (Usikkerhed): Relevante formler

### Angivelse af usikkerhed
- $x$: bedste bud på størrelse
- $\delta x$: usikkerhed, positiv størrelse
- $x \pm \delta x$: absolut usikkerhed
- $\frac{\delta x}{|x|}$: relativ usikkerhed

### Måleserie
- Standardafgivelsen er $\delta x = \sqrt{\frac{\sum(\bar{x} - x_i)^2}{N - 1}}$ (målingerne er en stikprøve).
- Usikkerheden på gennemsnittet, $\bar{x}$, er $\delta \bar{x} = \frac{\delta x}{\sqrt{N}}$ -> standard deviation of the mean (SDOM).

### Normal fordeling

$$f(x) = \frac{1}{\sqrt{2\pi}\sigma} e^{-\frac{1}{2\sigma^2}(x - \mu)^2}$$

$$P(\mu - \delta x \le x \le \mu + \delta x) = 0.68$$

$$P(\mu - 2\delta x \le x \le \mu + 2\delta x) = 0.95$$

$$P(\mu - 3\delta x \le x \le \mu + 3\delta x) = 0.99$$

### Tilfældige og systematiske usikkerheder

$$\delta x = \sqrt{(\delta x_{\text{tilfældige}})^2 + (\delta x_{\text{systematiske}})^2}$$

### Beregninger med størrelser med usikkerhed

- **Beregn $z = x \pm y$:**
  - Uafhængige usikkerheder: $z \pm \delta z = x \pm y \pm \sqrt{\delta x^2 + \delta y^2}$
  - Afhængige usikkerheder: $z \pm \delta z = x \pm y \pm \delta x + \delta y$

- **Beregn $z = x \cdot y$:**
  - Uafhængige usikkerheder (relativ): $\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta x}{|x|}\right)^2}$
  - Afhængige usikkerheder (relativ): $\frac{\delta z}{|z|} = \frac{\delta x}{|x|} + \frac{\delta y}{|y|}$

### Fejlophobningsloven
For $z = f(x, y)$, $x \pm \delta x$, $y \pm \delta y$:
- Uafhængige usikkerheder:
  $$\delta z = \sqrt{\left(\frac{\partial f}{\partial x}\delta x\right)^2 + \left(\frac{\partial f}{\partial y}\delta y\right)^2}$$
- Afhængige usikkerheder:
  $$\delta z = \left|\frac{\partial f}{\partial x}\right|\delta x + \left|\frac{\partial f}{\partial y}\right|\delta y$$

> **[Formula Verification Note]**
> 1. Under **Beregn $z = x \cdot y$ (Uafhængige usikkerheder)**, the slide contains a typo repeating $\frac{\delta x}{|x|}$ in both terms. The standard verified formula is:
>    $$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta y}{|y|}\right)^2}$$
> 2. Under **Beregn $z = x \pm y$ (Afhængige usikkerheder)**, parentheses are omitted around the uncertainty sum; strictly, $\delta z = \delta x + \delta y$, so $z \pm \delta z = (x \pm y) \pm (\delta x + \delta y)$.
> 3. Under **Normal fordeling**, the $3\sigma$ interval probability is more precisely $P(\mu - 3\sigma \le x \le \mu + 3\sigma) \approx 0.9973$ (rounded to $0.99$ on the slide).

---

## Slide 6: Repetition (Eksperimenter): Relevante formler

### Standard Score ($\text{std}_{\text{score}}$)

$$\text{std}_{\text{score}} = \frac{x - \bar{x}}{\delta x}$$

- $\text{std}_{\text{score}} < 2$: *Good*
- $2 < \text{std}_{\text{score}} < 3$: *Grey zone*
- $3 < \text{std}_{\text{score}}$: *reject*

### Sammenligning af to målinger

$$\text{std}_{\text{score}} = \frac{|z|}{\delta z}, \qquad z = x - y, \qquad \delta z = \sqrt{\delta x^2 + \delta y^2}$$

### Naturlige skalaer
- $\mu = m$ (masse)
- $\lambda = l$ (længde)
- $\tau = \sqrt{l/g}$ (tidsdimensionen)
- $\alpha = \lambda/\tau^2 = l/(l/g)$ (acceleration)

### Model & Dimensionsmatricen
- **Model:** $t = f(m, g, h, k)$
- **Dimensionsmatricen:**

| | $m$ | $g$ | $h$ | $k$ |
| :--- | :---: | :---: | :---: | :---: |
| **M** | $1$ | $0$ | $0$ | $1$ |
| **L** | $0$ | $1$ | $1$ | $0$ |
| **T** | $0$ | $-2$ | $0$ | $-1$ |

### Dimensionsløs formulering af modellen
- **Model:** $v_2 = f(v_1, a, x)$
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
  [Diagram: Orange block with downward red vector $\vec{w}$ from its center.]
- **Normalkraft:**
  [Diagram: Left: orange block on horizontal surface with upward red vector $\vec{n}$. Right: orange block on an inclined plane with red vector $\vec{n}$ perpendicular to the incline.]
- **Snorkraft:**
  [Diagram: Hand pulling a string up and to the left attached to an orange block on a horizontal surface, with red tension vector $\vec{T}$ along the string.]
- **Gnidningskraft:**
  [Diagram: Orange block on a horizontal surface with upward normal force $\vec{n}$ and horizontal leftward friction force $\vec{f}$.]
- **Fjederkraft:**
  [Diagram: Wall-mounted horizontal coil spring attached to a beige block resting on a horizontal surface.]
- **Enheden for kraft:** $\text{N} = \text{kg}\cdot\text{m/s}^2$

---

## Slide 8: Repetition (kræfter 2): Relevante formler

### Kræfter
- **Hooke's lov for fjederkraften:**
  $$F_{\text{fjeder}} = -k \cdot (x - x_0)$$
- **Kinematisk gnidning:**
  $$f_k = \mu_k n$$
- **Statisk gnidning:**
  $$f_s \le \mu_s n$$
- **Luft- og vandmodstand (generelt):**
  $$F_d = b \cdot v^n$$
- **Luft- og vandmodstand (drag):**
  $$f = D \cdot v^2, \qquad D = \frac{1}{2} \cdot \rho_{\text{luft}} \cdot C_D \cdot A$$
- **Rundt object der falder I et medium (drag) — Stokes' law:**
  $$F_s = 6\pi r \eta v$$

### Cirkel bevægelse

$$\vec{r} = (x, y) = (r\cos\theta, r\sin\theta)$$

$$r = \sqrt{x^2 + y^2}$$

$$\theta = \tan^{-1}\left(\frac{y}{x}\right)$$

$$\omega = \frac{d\theta}{dt}$$

$$v = r\omega$$

$$\frac{d\omega}{dt} = \alpha$$

$$a_t = \frac{dv}{dt} = r\alpha \qquad \text{(Bemærk: } a_t = 0 \text{ ved cirkelbevægelse med konstant fart!)}$$

$$a_c = v\omega = r\omega^2 = \frac{v^2}{r}$$

$$v = \frac{\text{omkreds}}{\text{periode}} = \frac{2\pi R}{T}$$

**Handwritten Notes:**
- Small red closing bracket/mark drawn to the right of Hooke's law $F_{\text{fjeder}} = -k \cdot (x - x_0)$.

---

## Slide 9: Relevante formler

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

**Handwritten Notes:**
- Under **Eulers metode**: equations numbered `(1)` and `(2)` in red; red underlines under $x$, $x$, $t$, $v$, $\Delta t$ in (1) and under $v$, $v$, $a$, $\Delta t$ in (2).
- Under **Eulers-Cromers metode**: equations numbered `(1)` and `(2)` in red; red brackets highlight $v(t + \Delta t)$ in (1) and its updated use $v(t + \Delta t)\Delta t$ in (2), plus underlines under $v$ and $a$.
- Under **Scipy `solve_ivp`**: red underlines under `solve_ivp` on lines 3 and 11; red bracket marking `def f(t,y):` (lines 8–10); red small arrows pointing from `x,v = y` down to `v` and `-k*x/m`.
- Under **Events**: red vertical bracket next to `def hit_ground(t,z):` and red left-pointing arrows next to `hit_ground.terminal = True` and `hit_ground.direction = -1`.

---

## Slide 10: Hvorfor simuleringer?

- "Dovenskab"
- Analytisk løsning for kompliceret
- Ikke-lineære problemer
- "Billig" optimering

[Diagram: Top-right photograph of a Visma–Lease a Bike time-trial cyclist (2024 Giro Aerohead II aerodynamic helmet) riding a Cervélo TT bicycle. Bottom-right reference table titled "Measured Drag Coefficients" showing shapes and their drag coefficients:]

| Shape | Drag Coefficient |
| :--- | :---: |
| Sphere | $0.47$ |
| Half-sphere | $0.42$ |
| Cone | $0.50$ |
| Cube | $1.05$ |
| Long Cylinder | $0.82$ |
| Short Cylinder | $1.15$ |
| Streamlined Body | $0.04$ |
| Streamlined Half-body | $0.09$ |

**Handwritten Notes:**
- Red hatching drawn over the cyclist's oversized aerodynamic helmet, labeled **"2024"** (with an arrow to the helmet) and **"Bygne"** *(partially illegible label pointing to the helmet shape)*.
- In the drag coefficient table, **`0.04`** (Streamlined Body) is circled in red with a red arrow pointing to it.

---

## Slide 11: Vevox Question — Which equation is this?

**Question (Vevox ID: 154-907-470):** Which equation is this? (Select more)

$$m\ddot{x} + kx = 0$$

- A. It is a differential equation
- B. A homogenous differential equation
- C. There exists one solution
- D. It is a first order differential equation
- E. It is a inhomogenous differential equation
- F. There is 1 first order term.
- G. It is a second order differential equation.

*(Question slide: all options at 0%.)*

---

## Slide 12: Vevox Results — Which equation is this?

**Question:** Which equation is this? (Select more)

$$m\ddot{x} + kx = 0$$

| Option | Statement | Student Votes | Instructor Mark |
| :--- | :--- | :---: | :---: |
| **A.** | It is a differential equation | $81.18\%$ | $\checkmark$ **(Correct)** |
| **B.** | A homogenous differential equation | $80\%$ | $\checkmark$ **(Correct)** |
| **C.** | There exists one solution | $16.47\%$ | $\div$ *(Incorrect)* |
| **D.** | It is a first order differential equation | $12.94\%$ | $\div$ *(Incorrect)* |
| **E.** | It is a inhomogenous differential equation | $9.41\%$ | $\div$ *(Incorrect)* |
| **F.** | There is 1 first order term. | $21.18\%$ | $\div$ *(Incorrect)* |
| **G.** | It is a second order differential equation. | $72.94\%$ | $\checkmark$ **(Correct)** |

*(Note: Option G displays `72.94%` slightly overlapped with Vevox's `##.##%` placeholder text.)*

**Handwritten Notes:**
- Red underlines/brackets under $\ddot{x}$ and $kx$, and a red checkmark above $= 0$ (indicating homogeneous).
- Written in red below the equation:
  $$\frac{d^2 x}{dt^2} = \ddot{x}$$
  $$\dot{x} = \frac{dx}{dt}$$
- Red checkmarks ($\checkmark$) next to **A**, **B**, **G**; Danish incorrect marks ($\div$) next to **C**, **D**, **E**, **F**.

---

## Slide 13: Ligninger opskrives som første ordens ligninger

$$m\ddot{x} + kx = 0$$

[Diagram: Horizontal spring attached to a left wall and a blue mass block $m$ sliding along the $x$-axis. Equilibrium position marked by vertical dashed line $x = 0$; block displaced to $x > 0$ with leftward restoring force arrow labeled $F = -kx$.]

Reduced first-order system:
$$\dot{x} = v$$
$$\dot{v} = -\frac{k}{m} x$$

**Handwritten Notes:**
- Red underlines under $m$ and $k$ in $m\ddot{x} + kx = 0$.
- Top-right derivation in red:
  $$\ddot{x} = \frac{d^2 x}{dt^2} = \frac{dv}{dt} = a = \dot{v}$$
  $$\boxed{\dot{x} = \frac{dx}{dt} = v}$$
  *(Red arrow pointing from this box to $\dot{x} = v$ on the left.)*
- Middle-right derivation in red:
  $$m\dot{v} + kx = 0$$
  $$\boxed{\dot{v} = -\frac{k}{m} x}$$
  *(Red arrow pointing from this box to $\dot{v} = -\frac{k}{m} x$ on the left.)*
- Bottom-left code connection in red:
  - `f .....`
  - `return [v, -k/m x]`
  - Under `v`: labeled $\frac{dx}{dt}$.
  - Under $-\frac{k}{m}x$: underlined with arrow to $\frac{d^2 x}{dt^2}$.

---

## Slide 14: Eulers metode

$$x(t + \Delta t) \approx x(t) + v(t)\Delta t$$

$$v(t + \Delta t) \approx v(t) + a(t)\Delta t$$

**Handwritten Notes:**
- Dimensional check written above the first equation: `[m]` over $x(t)$ and `[m/s \cdot s]` over $v(t)\Delta t$.
- Brackets under $x(t)$ and $v(t)$ in the first equation, and under $v(t)$, $a(t)$, and $v(t) + a(t)\Delta t$ in the second equation.
- Handwritten Taylor expansion at bottom-left:
  $$\text{Taylor:} \quad x_0(t_0) + \sum_{n=1}^{\infty} \frac{x_0^{(n)} (t - t_0)}{n!}$$
  - Annotated above the terms: $x(t)$ bracketed over $x_0(t_0)$; $v(t)$ pointing to $x_0^{(n)}$ (for $n=1$); $\Delta t$ bracketed over $(t - t_0)$.
- [Diagram: Handwritten red $(t, x)$ coordinate graph on the right showing a point $x_1(t)$, an upward-right tangent arrow $v_1(t)$, a dotted downward-curving arrow $a_1(t)$, a horizontal time interval bracket $\Delta t$, and a new point shifted right labeled $x(t + \Delta t)$.]

> **[Formula Verification Note]**
> In the handwritten Taylor series note, the exponent $n$ on $(t - t_0)$ is omitted. The standard verified Taylor series expansion of $x(t)$ around $t_0$ is:
> $$x(t) = x(t_0) + \sum_{n=1}^{\infty} \frac{x^{(n)}(t_0)}{n!}(t - t_0)^n$$

---

## Slide 15: Eulers metode (Kode og plot)

```python
t1 = 0.0
t2 = 10.0
N = 1000
t = np.linspace(t1,t2,N+1)
h = (t2-t1)/N
x = np.zeros(N+1)
v = np.zeros(N+1)
m = 1.0
k = 10.0
x[0] = 0.1
v[0] = 0.0
def a(x):
    return -k*x/m
for i in range(N):
    v[i+1] = v[i] + a(x[i]) * h
    x[i+1] = x[i] + v[i] * h
```

[Diagram: Top-right shows the mass-spring diagram ($x = 0$, $F = -kx$, mass $m$). Below it is a plot of Position $x\text{ (m)}$ (vertical axis, $-0.15$ to $+0.15$) versus Time $t\text{ (s)}$ (horizontal axis, $0$ to $10$). The blue sinusoidal curve starts at $x(0) = 0.10\text{ m}$ and oscillates with period $\approx 2\text{ s}$, but its amplitude visibly grows linearly/exponentially with time, reaching $\approx 0.16\text{ m}$ at $t = 10\text{ s}$ (numerical instability of explicit Euler).]

**Handwritten Notes:**
- On the code: red arrows pointing to `t1 = 0.0` and `x[0] = 0.1`; red circles around `m` and `k`; red bracket beside `def a(x):`; `(2)` written next to `v[i+1] = ...` and `(1)` next to `x[i+1] = ...`; red bracket highlighting `[i]` in `v[i]` (uses old velocity).
- On the plot: red lines drawn across the upper peaks (sloping upward from $0.10$ to $\approx 0.16$, last peak circled) and lower troughs (sloping downward from $-0.10$ to $\approx -0.15$), plus a red curve traced along the first period showing overshoot; red underlines on `Position x (m)` and `Time t (s)`.

---

## Slide 16: Eulers metode vs. Modificeret Eulers metode

### Eulers metode

$$x(t + \Delta t) \approx x(t) + v(t)\Delta t$$

$$v(t + \Delta t) \approx v(t) + a(t)\Delta t$$

### Modificeret Eulers metode

$$v(t + \Delta t) \approx v(t) + a(t)\Delta t$$

$$x(t + \Delta t) \approx x(t) + v(t + \Delta t)\Delta t$$

**Handwritten Notes:**
- Top equations labeled `(1)` and `(2)` in red.
- [Diagram: Handwritten red $(t, x)$ graph beside Eulers metode showing a point $x_1$ stepping along a curved arrow to the next point $x$.]
- Bottom equations labeled `(1)` and `(2)` in red. Red brackets under $x(t + \Delta t)$, $x(t)$, and $v(t + \Delta t)\Delta t$, with `"v_2"` written beneath $v(t + \Delta t)\Delta t$.
- [Diagram: Handwritten red $(t, x)$ graph beside Modificeret Eulers metode showing point $x_1$ with tangent $v_1$ and dotted downward curvature $a_1$, stepping to $x_2$ with horizontal/updated velocity arrow $v_2$; a long red arrow loops from $v_2$ at $x_2$ back to `"v_2"` under $v(t + \Delta t)\Delta t$.]

---

## Slide 17: Modificeret Eulers metode (Kode og plot)

```python
t1 = 0.0
t2 = 10.0
N = 1000
t = np.linspace(t1,t2,N+1)
h = (t2-t1)/N
x = np.zeros(N+1)
v = np.zeros(N+1)
m = 1.0
k = 10.0
x[0] = 0.1
v[0] = 0.0
def a(x):
    return -k*x/m
for i in range(N):
    v[i+1] = v[i] + a(x[i]) * h
    x[i+1] = x[i] + v[i+1] * h
```

[Diagram: Top-right shows the mass-spring diagram ($x = 0$, $F = -kx$, mass $m$). Below it is a plot of Position $x\text{ (m)}$ ($-0.100$ to $+0.100$) versus Time $t\text{ (s)}$ ($0$ to $10$). The blue curve oscillates cleanly with constant amplitude $\pm 0.100\text{ m}$ across all 5 periods.]

**Handwritten Notes:**
- Red vertical line along the initialization block (`t1` through `v[0]`).
- `(1)` written next to `v[i+1] = v[i] + a(x[i]) * h` and `(2)` next to `x[i+1] = x[i] + v[i+1] * h`, with a red bracket under `[i+1]` in `v[i+1]` (uses newly updated velocity).
- On the plot: two horizontal red lines drawn across all upper peaks ($+0.100\text{ m}$) and lower troughs ($-0.100\text{ m}$), emphasizing constant amplitude (energy conservation in Euler-Cromer).

---

## Slide 18: `solve_ivp` metode

```python
from scipy.integrate import solve_ivp
t1 = 0.0
t2 = 10.0
m = 1.0
k = 10.0
def f(t,y):
    x,v = y
    return [v,-k*x/m]
sol = solve_ivp(f,[t1,t2],y0=[0.1,0.0])
display(sol)
t = sol.t
x = sol.y[0]
v = sol.y[1]
```

### SciPy v1.12.0 Manual — `scipy.integrate.solve_ivp`
Signature shown in screenshot:
`scipy.integrate.solve_ivp(fun, t_span, y0, method='RK45', t_eval=None, dense_output=False, events=None, vectorized=False, args=None, **options)`

- *Solve an initial value problem for a system of ODEs.*
- Integrates:
  ```text
  dy / dt = f(t, y)
  y(t0) = y0
  ```
- **Parameters documented:**
  - `fun`: callable — Right-hand side of the system: time derivative of state `y` at time `t`, signature `fun(t, y)`.
  - `t_span`: 2-member sequence — Interval of integration `(t0, tf)`.
  - `y0`: array_like, shape `(n,)` — Initial state.

**Handwritten Notes:**
- Red underline under `solve_ivp` (line 1), `f` (line 6 and line 9), and `v` and `-k*x/m` (line 8).
- Above `return [v,-k*x/m]`: red labels $\frac{dx}{dt}$ pointing to `v`, and $\frac{d^2 x}{dt^2}$ pointing to `-k*x/m`, with a red bracket enclosing lines 6–8.

---

## Slide 19: Vevox Question — What does `solve_ivp` return?

**Question (Vevox ID: 154-907-470):** What does `solve_ivp` return? (select more)

```python
from scipy.integrate import solve_ivp
t1 = 0.0
t2 = 10.0
m = 1.0
k = 10.0
def f(t,y):
    x,v = y
    return [v,-k*x/m]
sol = solve_ivp(f,[t1,t2],y0=[0.1,0.0])
display(sol)
t = sol.t
x = sol.y[0]
v = sol.y[1]
```

- A. `t, y`
- B. `fft, ifft`
- C. `t_events, y_events`
- D. `Success, fail`
- E. `Seterror, errorstate`
- F. `Derivative, Model`
- G. `Sol, nfev`

*(Question slide: all options at 0%.)*

---

## Slide 20: Vevox Results — What does `solve_ivp` return?

**Question:** What does `solve_ivp` return? (select more)

| Option | Fields | Student Votes | Instructor Mark |
| :--- | :--- | :---: | :---: |
| **A.** | `t, y` | $88.57\%$ | $\checkmark$ **(Correct)** |
| **B.** | `fft, ifft` | $1.43\%$ | $\div$ *(Incorrect)* |
| **C.** | `t_events, y_events` | $72.86\%$ | $\checkmark$ **(Correct)** |
| **D.** | `Success, fail` | $57.14\%$ | $\div$ *(Incorrect)* |
| **E.** | `Seterror, errorstate` | $2.86\%$ | $\div$ *(Incorrect)* |
| **F.** | `Derivative, Model` | $10\%$ | $\div$ *(Incorrect)* |
| **G.** | `Sol, nfev` | $70\%$ | $\checkmark$ **(Correct)** |

**Handwritten Notes:**
- Red checkmarks ($\checkmark$) next to **A**, **C**, **G**; red incorrect marks ($\div$) next to **B**, **D**, **E**, **F**.
- Red underlines under `t` and `y` in C, and under `Success` and `fail` in D (`success` is returned, but `fail` is not).

---

## Slide 21: `solve_ivp` metode (Returns Documentation)

Code (left):
```python
from scipy.integrate import solve_ivp
t1 = 0.0
t2 = 10.0
m = 1.0
k = 10.0
def f(t,y):
    x,v = y
    return [v,-k*x/m]
sol = solve_ivp(f,[t1,t2],y0=[0.1,0.0])
display(sol)
t = sol.t
x = sol.y[0]
v = sol.y[1]
```

### SciPy v1.12.0 Manual — Returns (Bunch object fields):
- **`t`** : `ndarray`, shape `(n_points,)` — Time points.
- **`y`** : `ndarray`, shape `(n, n_points)` — Values of the solution at `t`.
- **`sol`** : `OdeSolution` or `None` — Found solution as `OdeSolution` instance; `None` if `dense_output` was set to `False`.
- **`t_events`** : `list of ndarray` or `None` — Contains for each event type a list of arrays at which an event of that type was detected. `None` if `events` was `None`.
- **`y_events`** : `list of ndarray` or `None` — For each value of `t_events`, the corresponding value of the solution. `None` if `events` was `None`.
- **`nfev`** : `int` — Number of evaluations of the right-hand side.
- **`njev`** : `int` — Number of evaluations of the Jacobian.
- **`nlu`** : `int` — Number of LU decompositions.
- **`status`** : `int` — Reason for algorithm termination: `-1`: Integration step failed; `0`: Solver successfully reached the end of `tspan`; `1`: A termination event occurred.
- **`message`** : `string` — Human-readable description of the termination reason.

**Handwritten Notes:**
- On the code: next to `x,v = y`, red brackets label `y[0]` and `y[1]`; red underlines under `sol` (lines 9 and 11).
- On the documentation: red circles around `t`, `y`, `sol`, and `nfev`; red underlines under `t_events`, `y_events`, and `evaluations of the right-hand side`.

---

## Slide 22: `solve_ivp` metode — Code Input & Code Output

### Code input
```python
from scipy.integrate import solve_ivp
t1 = 0.0
t2 = 10.0
m = 1.0
k = 10.0
def f(t,y):
    x,v = y
    return [v,-k*x/m]
sol = solve_ivp(f,[t1,t2],y0=[0.1,0.0])
display(sol)
t = sol.t
x = sol.y[0]
v = sol.y[1]
```

### Code output
```text
 message: The solver successfully reached the end of the integration interval.
 success: True
  status: 0
       t: [ 0.000e+00  9.901e-04 ...  9.864e+00  1.000e+01]
       y: [[ 1.000e-01  1.000e-01 ...  9.770e-02  9.764e-02]
           [ 0.000e+00 -9.901e-04 ...  6.699e-02 -6.780e-02]]
     sol: None
t_events: None
y_events: None
    nfev: 218
    njev: 0
     nlu: 0
```

**Handwritten Notes:**
- On code input: red arrows pointing to `v` and `-k*x/m`.
- On code output: red underlines under `successfully`, `success`, `True`, and `y`; red arrow pointing to `t`; first row of `y` labeled `y[0]` and second row of `y` labeled `y[1]` in red; `nfev: 218` enclosed in a red box.

---

## Slide 23: `solve_ivp` metode — Code Input & Data Output

### Code input
*(Same 13-line `solve_ivp` code as Slide 22, using default tolerances.)*

### Data output
[Diagram: Three plots showing the default-tolerance `solve_ivp` output:]
1. **Top-middle:** Position $x\text{ (m)}$ ($-0.100$ to $+0.100$) vs. Time $t\text{ (s)}$ ($0$ to $10$). The blue curve appears noticeably jagged/polygonal because `solve_ivp` took relatively few adaptive time steps.
2. **Bottom-middle:** Velocity $v\text{ (m/s)}$ ($-0.3$ to $+0.3$) vs. Time $t\text{ (s)}$ ($0$ to $10$). Red curve, likewise jagged/polygonal.
3. **Right:** Phase plot of Velocity $v\text{ (m/s)}$ ($-0.3$ to $+0.3$) vs. Position $x\text{ (m)}$ ($-0.100$ to $+0.100$). Dashed black lines form coarse polygons around an ellipse. Caption inside plot: **"Phase plot shows velocity as a function of position."**

**Handwritten Notes:**
- Red circles around the axis labels `Position x (m)`, `Time t (s)` (on both time plots), `Velocity v (m/s)` (on both velocity and phase plots), and `Position x (m)` (on phase plot).
- Red dots placed at individual computed vertices along the first period of the $x(t)$ plot, plus a horizontal red line along $x = 0.100\text{ m}$.
- A smooth red ellipse sketched on the phase plot to show the true continuous harmonic-oscillator trajectory compared to the coarse polygonal segments.

---

## Slide 24: Forbedring af `solve_ivp`

### Code input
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

### Data output
[Diagram: Three plots with tightened tolerances `atol=1e-8, rtol=1e-8`:]
1. **Top-middle:** Smooth blue sinusoidal curve of Position $x\text{ (m)}$ vs. Time $t\text{ (s)}$.
2. **Bottom-middle:** Smooth red sinusoidal curve of Velocity $v\text{ (m/s)}$ vs. Time $t\text{ (s)}$.
3. **Right:** Smooth closed black ellipse in the Phase plot ($v$ vs. $x$), overlaid with green `+` markers. Annotation with arrow: **"Green points are the previously computed."**

**Handwritten Notes:**
- Red bracket/underline beneath `,atol=1e-8,rtol=1e-8` on line 11.
- Small red mark at the start of the $x(t)$ curve ($t = 0, x = 0.100$).
- Red circle and arrow highlighting one of the green `+` points on the phase plot.

---

## Slide 25: Løsning med `solve_ivp` metode (`t_eval`)

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.integrate import solve_ivp
t1 = 0.0
t2 = 10.0
N = 1000
t = np.linspace(t1,t2,N+1)
m = 1.0
k = 10.0
def f(t,y):
    x,v = y
    return [v,-k*x/m]
sol = solve_ivp(f,[t1,t2],t_eval=t,y0=[0.1,0.0])
t = sol.t
x = sol.y[0]
v = sol.y[1]
```

- Annotation: **"Time points at which to compute solution."** (dashed arrow to `t = np.linspace(t1,t2,N+1)` on line 7; solid arrow to `t_eval=t` on line 13).

**Handwritten Notes:**
- Red underline under `t = np.linspace(t1,t2,N+1)` with a curved red arrow pointing down to `t_eval=t` (bracketed in red).

---

## Slide 26: `solve_ivp` metode og events

### Event når svingningen når maximum
[Diagram: Green sinusoidal-like oscillation plot ($t \in [0, 20]$, amplitude $\approx 0.39$) with four red `+` event markers and black arrows pointing to the 4 maxima near $t \approx 1.2, 6.1, 11.0, 15.9$.]

```python
def maximum(t,z):
    x,v = z
    return v
```

### Event når banen af et projektil rammer jorden
[Diagram: Black downward parabolic curve of $y\text{ (m)}$ vs. $t\text{ (s)}$ ($t \in [0.00, 2.00]$) starting at $y(0) = 10.0\text{ m}$ and crossing the red dashed horizontal ground line $y = 0.0\text{ m}$ around $t \approx 1.43\text{ s}$ (marked by a black arrow), continuing down to $y \approx -9.6\text{ m}$ at $t = 2.00\text{ s}$.]

```python
def hit_ground(t,z):
    y,v = z
    return y
```

**Handwritten Notes:**
- On the left plot: axes labeled **$x$** (vertical) and **$t$** (horizontal) in red; on the first peak, an upward red arrow labeled $v+$, the peak circled with a horizontal arrow, and a downward red arrow labeled $v-$ (illustrating velocity crossing zero from positive to negative).
- On `def maximum`: red arrow pointing to `def`, red bracket around function, red underline under `v`.
- On the right plot: red **`+`** above $y = 0$ and red **`-`** below $y = 0$ near the crossing point; red underline under `y` in `return y`.

---

## Slide 27: Vevox Question — What is `solve_ivp` event flags/attributes?

**Question (Vevox ID: 154-907-470):** What is `solve_ivp` event flags/attributes? (select more)

- **Event** when the oscillation reaches a maximum:
  ```python
  def maximum(t,z):
      x,v = z
      return v
  ```
- **Event** when the trajectory of a projectile hits the ground:
  ```python
  def hit_ground(t,z):
      y,v = z
      return y
  ```

Options:
- A. `maximum.terminal=False`
- B. `hit_ground(terminal=False)`
- C. `maximum.terminal=None`
- D. `hit_ground.terminal=True`
- E. `maximum.direction=Max`
- F. `hit_ground.direction=0`
- G. `hit_gound.direction=-1` *(sic: typo for `hit_ground` on slide)*

*(Question slide: all options at 0%.)*

---

## Slide 28: Vevox Results — What is `solve_ivp` event flags/attributes?

**Question:** What is `solve_ivp` event flags/attributes? (select more)

| Option | Statement | Student Votes | Instructor Mark |
| :--- | :--- | :---: | :---: |
| **A.** | `maximum.terminal=False` | $61.84\%$ | $\checkmark$ **(Correct)** |
| **B.** | `hit_ground(terminal=False)` | $2.63\%$ | $\div$ *(Incorrect)* |
| **C.** | `maximum.terminal=None` | $18.42\%$ | $\div$ *(Incorrect)* |
| **D.** | `hit_ground.terminal=True` | $80.26\%$ | $\checkmark$ **(Correct)** |
| **E.** | `maximum.direction=Max` | $17.11\%$ | $\div$ *(Incorrect)* |
| **F.** | `hit_ground.direction=0` | $46.05\%$ | $\checkmark$ **(Correct)** |
| **G.** | `hit_gound.direction=-1` | $67.11\%$ | $\checkmark$ **(Correct)** |

**Handwritten Notes:**
- Red checkmarks ($\checkmark$) next to **A**, **D**, **F**, **G**; red incorrect marks ($\div$) next to **B**, **C**, **E**.
- Red underlines under `y` in `return y`, `None` in C, `Max` in E, and `direction=0` in F.

---

## Slide 29: `solve_ivp` metode og events (Direction & Terminal)

- **`hit_ground.direction = -1`**
  Kun events hvor $y$ går gennem nul for nedadgående findes.
- **`hit_ground.direction = +1`**
  Kun events hvor $y$ går gennem nul for opadgående findes.
- Hvis man ikke angiver en værdi for `hit_ground.direction` bliver alle skæringer fundet.
- **`hit_ground.terminal = True`**
  der gør at simuleringen stopper så snart den første event er fundet. Hvis man benytter `False` findes alle events indtil simuleringen er afsluttet.

```python
def hit_ground(t,z):
    y,v = z
    return y

hit_ground.terminal = True
hit_ground.direction = -1
```

[Diagram: Same $y(t)$ parabolic trajectory plot as Slide 26, starting at $y = 10.0\text{ m}$ and crossing $y = 0$ downward around $t \approx 1.43\text{ s}$.]

**Handwritten Notes:**
- Red underline under `-1` in `hit_ground.direction = -1`.
- On the plot: `y (m)` circled in red; an additional upward-sloping red curve drawn on the left crossing $y = 0$ from `-` to `+` (illustrating `direction = +1`), while the original downward crossing at $t \approx 1.43\text{ s}$ is circled in red with `+` above and `-` below (illustrating `direction = -1`).
- On the code: red underlines under `hit_ground` and `y`.

---

## Slide 30: Svingninger (Ikke-lineær fjeder med events)

### Code
```python
import numpy as np
from scipy.integrate import solve_ivp
m = 0.25
k1 = 0.4
k3 = 0.1
def f(t,z):
    x,v = z
    return [v,-k1*x/m-k3*x**3/m]
def maximum(t,z):
    x,v = z
    return v
maximum.direction = -1
sol = solve_ivp(f,t_span=[0,20],y0=[0.0,0.5],events=[maximum],atol=1e-8,rtol=1e-8)
display(sol)
```

### Solver Output (`display(sol)`)
```text
 message: The solver successfully reached the end of the integration interval.
 success: True
  status: 0
       t: [ 0.000e+00  1.215e-02 ...  1.992e+01  2.000e+01]
       y: [[ 0.000e+00  6.077e-03 ...  1.605e-01  1.959e-01]
           [ 5.000e-01  4.999e-01 ...  4.568e-01  4.339e-01]]
     sol: None
t_events: [array([ 1.224e+00,  6.122e+00,  1.102e+01,  1.592e+01])]
y_events: [array([[ 3.916e-01,  4.857e-17],
                  [ 3.916e-01,  2.845e-16],
                  [ 3.916e-01,  4.857e-17],
                  [ 3.916e-01, -5.447e-16]])]
    nfev: 1280
    njev: 0
     nlu: 0
```

### Extracting Event Times and Period
```python
print(sol.t_events[0])
```
Output:
```text
[ 1.22437054  6.12185272 11.01933491 15.9168171 ]
```

```python
print(sol.t_events[0][1:]-sol.t_events[0][:-1])
```
Output:
```text
[4.89748218 4.89748219 4.89748219]
```

### Plotting Code
```python
import matplotlib.pyplot as plt
plt.figure()
plt.plot(sol.t,sol.y[0],'g-')
plt.plot(sol.t_events[0],sol.y_events[0][:,0],'r+')
```

[Diagram: Green periodic waveform $x(t)$ vs. $t$ ($t \in [0, 20]$, amplitude $\approx 0.3916\text{ m}$, period $T \approx 4.8975\text{ s}$) with red `+` markers and black arrows pointing to the 4 maxima.]

**Handwritten Notes:**
- Red brackets next to `def f(t,z):`, `def maximum(t,z):`, `t`/`y`, `t_events`/`y_events`, and the plotting block (lines 15–18).
- `return v` boxed/circled on `v`; red arrow pointing to `maximum.direction = -1`.
- Under `y_events` columns: red **`x`** written under column 0 (`3.916e-01`) and red **`v`** written under column 1 (`~0`).
- On the plot: axes labeled **$x$** and **$t$** in red; all 4 maxima circled in red, plus the first minimum trough circled in red (contrasting maxima with minima).

---

## Slide 31: Break

**Break**
- 10 min
- 9 min
- 8 min
- 7 min
- 6 min
- 5 min
- 4 min
- 3 min
- 2 min
- 1 min
- Time!

---

## Slide 32: Svingninger (Generel svingningsligning)

$$m\ddot{x} + b\dot{x} + kx = A\sin(\omega t) \qquad \text{(generelt)}$$

### Three Cases

1. **No damping and no forcing, $\omega = \sqrt{\frac{k}{m}}$:**
   - Equation shown: $m\ddot{x} + b\dot{x} + kx = A\sin(\omega t)$ *(with $m\ddot{x}$ and $kx$ in red; $b\dot{x}$ and $A\sin(\omega t)$ set to $0$)*
   - [Diagram: Plot of $x\text{ (m)}$ ($-0.0100$ to $+0.0100$) vs. $t\text{ (s)}$ ($0$ to $10$) showing undamped harmonic oscillation with constant amplitude $0.0100\text{ m}$.]

2. **Damping and no forcing:**
   - Equation shown: $m\ddot{x} + b\dot{x} + kx = A\sin(\omega t)$ *(with $m\ddot{x} + b\dot{x} + kx$ in red; $A\sin(\omega t)$ set to $0$)*
   - [Diagram: Plot of $x\text{ (m)}$ ($-0.0075$ to $+0.0100$) vs. $t\text{ (s)}$ ($0$ to $10$) showing underdamped oscillation decaying exponentially from $x(0) = 0.0100\text{ m}$ toward $0$.]

3. **Time plot of forced oscillation:**
   - Equation shown: $m\ddot{x} + b\dot{x} + kx = A\sin(\omega t)$ *(all terms in red)*
   - [Diagram: Plot of $x\text{ (m)}$ ($-0.015$ to $+0.015$) vs. $t\text{ (s)}$ ($0$ to $50$) labeled **"Transient"** on the left ($t \lesssim 22\text{ s}$, irregular beating amplitude) and **"Steady state"** on the right ($t \gtrsim 22\text{ s}$, constant sinusoidal amplitude $\approx 0.013\text{ m}$).]

**Handwritten Notes:**
- Top right: **"kap 15"** in red; each of the four terms in the general equation underlined in red.
- Case 1: $\omega$ circled; $b\dot{x}$ and $A\sin(\omega t)$ scribbled out in red with **`0`** written above; horizontal red envelope lines drawn across top and bottom of plot.
- Case 2: "Damping" underlined; $A\sin(\omega t)$ scribbled out with **`0`** above; red exponential decay envelope curve drawn over the peaks.
- Case 3: "forced oscillation" bracketed; vertical red line separating Transient ($t \lesssim 22\text{ s}$) from Steady state ($t \gtrsim 22\text{ s}$), with red curves tracing the varying transient envelope and flat steady-state envelope.

---

## Slide 33: Forcerede svingninger

$$m\ddot{x} + b\dot{x} + kx = A\sin(\omega t)$$

### Time plot of forced oscillation
[Diagram: Same forced-oscillation $x(t)$ vs. $t$ plot ($t \in [0, 50\text{ s}]$, $x \in [-0.015, +0.015\text{ m}]$) showing **Transient** and **Steady state** regions.]

### Phase plane $(x, v)$
[Diagram: Plot of $v\text{ (m/s)}$ ($-0.04$ to $+0.04$) vs. $x\text{ (m)}$ ($-0.015$ to $+0.015$). Black trajectories start at $(0, 0)$, wind irregularly during the transient, and settle onto a dense closed elliptical limit cycle.]

**Handwritten Notes:**
- On the time plot: vertical red line dividing **Transient** and **Steady state** (both underlined); axis labels $x\text{ (m)}$ and $t\text{ (s)}$ circled.
- Red right-pointing arrow between the time plot and phase plane.
- On the phase plane: $v\text{ (m/s)}$ and $x\text{ (m)}$ circled; red curve traced over the steady-state closed loop (plus wavy outer transient path), with an arrow pointing to the limit cycle labeled: **"Red is stabl solution"** *(Red is stable solution)*.

---

## Slide 34: Resonans

$$m\ddot{x} + b\dot{x} + kx = A\sin(\omega t)$$

**How does the amplitude depend on the frequency of forcing?**

### Code
```python
import numpy as np
from scipy.integrate import solve_ivp
import matplotlib.pyplot as plt
m = 0.50
k = 10.0
b = 0.1
A = 0.1
omega = 2.0
def f(t,z):
    x,v = z
    dxdt = v
    dvdt = (A*np.sin(omega*t)-k*x-b*v)/m
    return [dxdt,dvdt]

transient = 100.0
duration = 20.0
t_eval = np.linspace(transient,transient+duration,500)
t_span = [0,transient+duration]
```

*(Annotation with arrow pointing to `t_eval`: **"Skip transient"**.)*

```python
omegas = []
amps = []
for omega in np.linspace(3.0,6.0,200):
    sol = solve_ivp(f,t_span=t_span,y0=[0,0],t_eval=t_eval,rtol=1e-8,atol=1e-8)
    t = sol.t
    x = sol.y[0]
    v = sol.y[1]
    omegas.append(omega)
    amps.append(np.max(x))
```

*(Annotations: arrow to `for omega in np.linspace(3.0,6.0,200):` — **"Vary angular frequency"**; arrow to `amps.append(np.max(x))` — **"Compute and add amplitude"**.)*

[Diagram: Resonance curve plot of Amplitude (m) ($0.00$ to $0.22$) vs. $\omega\text{ (1/s)}$ ($3.0$ to $6.0$), labeled $b = 0.1$. Blue curve starts near $0.02\text{ m}$ at $\omega = 3.0\text{ s}^{-1}$, rises sharply to a resonance peak of $\approx 0.224\text{ m}$ around $\omega_0 = \sqrt{k/m} = \sqrt{10.0/0.50} \approx 4.47\text{ s}^{-1}$, and drops off to $\approx 0.013\text{ m}$ at $\omega = 6.0\text{ s}^{-1}$.]

**Handwritten Notes:**
- Red underlines under $b\dot{x}$, $\omega$, `amplitude`, and `frequency of forcing`.
- Red boxes around `m = 0.50`, `k = 10.0`, `b = 0.1`; red bracket around `def f(t,z):`; red underlines on `f`, `dxdt`, `dvdt`, and `amps.append(np.max(x))`; `x` circled on `x = sol.y[0]`.
- On the resonance plot: $b = 0.1$ boxed in red; peak marked with red horizontal bar; $\omega \approx 4.5\text{ (1/s)}$ circled on the horizontal axis; small red dot at $\omega = 3.0$.

---

## Slide 35: Eksempel — Projektilbevægelse med luftmodstand

### Luft- og vandmodstand (drag)

$$f = D \cdot v^2$$

$$D = \frac{1}{2} \cdot \rho_{\text{luft}} \cdot C \cdot A$$

**Hvordan ser bevægelsesligningerne ud?**

[Diagram: Center free-body diagram of a blue circular projectile with upward $y$-axis and rightward $x$-axis. Vectors shown: downward gravity $mg$, backward-downward quadratic drag force $kv^2$ opposite to velocity, and forward-upward velocity vector $\vec{v}$ in the upper-right. Right plot shows $y\text{ (m)}$ ($0$ to $50$) vs. $x\text{ (m)}$ ($0$ to $250$) comparing **"Uden luftmodstand"** (blue symmetric parabola reaching $y \approx 42\text{ m}, x \approx 240\text{ m}$) and **"Med luftmodstand"** (magenta asymmetric curve reaching $y \approx 27\text{ m}, x \approx 105\text{ m}$).]

**Handwritten Notes:**
- $D$ circled in $f = D \cdot v^2$; $\frac{1}{2}\cdot\rho_{\text{luft}}\cdot C \cdot A$ bracketed underneath; $k$ circled in $kv^2$ *(notation switch $k \equiv D$)*.
- On velocity vector $\vec{v}$: right-triangle decomposition drawn in red with angle $\theta$, horizontal leg $v_x$, vertical leg $v_y$, and notes:
  $$\cos\theta \cdot v = v_x \Longleftrightarrow \cos\theta = \frac{v_x}{v}$$
- On drag vector $kv^2$: decomposed into leftward horizontal component and downward vertical component at angle $\theta$.
- On the trajectory plot: $y\text{ (m)}$ and $x\text{ (m)}$ circled in red.
- Complete handwritten derivation of equations of motion at bottom:
  $$\boxed{\begin{aligned} \dot{x} &= v_x \\ \dot{y} &= v_y \end{aligned}} \qquad \boxed{v = \sqrt{v_x^2 + v_y^2}}$$
  - **$N2(x)$:**
    $$m a_x = -k v^2 \cos\theta = -k v^{\cancel{2}} \cdot \frac{v_x}{\cancel{v}} = -k v v_x \Longleftrightarrow a_x = \boxed{\dot{v}_x = -\frac{k}{m} v v_x}$$
  - **$N2(y)$:**
    $$m a_y = -k v^2 \sin\theta - mg = -k v v_y - mg \Longleftrightarrow a_y = \boxed{\dot{v}_y = -\frac{k}{m} v v_y - g}$$

---

## Slide 36: Skråt kast med luftmodstand

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.integrate import solve_ivp
g = 9.82
m = 0.2
k = 0.002
v0 = 15.0
theta = 57.0*np.pi/180.0
def f(t,z):
    x,y,vx,vy = z
    v = np.sqrt(vx**2 + vy**2)
    dxdt = vx
    dydt = vy
    dvxdt = (-k*v*vx)/m
    dvydt = (-m*g-k*v*vy)/m
    return [dxdt,dydt,dvxdt,dvydt]
```

**Handwritten Notes:**
- Red arrow pointing to `v = np.sqrt(vx**2 + vy**2)`.
- Red brackets grouping `dxdt, dydt` (lines 12–13) and `dvxdt, dvydt` (lines 14–15).
- Four small red upward arrows pointing to each returned element `dxdt, dydt, dvxdt, dvydt` on line 16.
- [Diagram: Handwritten red trajectory sketch on the right with axes $y$ and $x$, showing a projectile arc starting at the origin with a red dot labeled **"Event"** at the apex and an arrow labeled **"Event"** where the curve lands on the $x$-axis.]

---

## Slide 37: Vevox Question — Projectile Motion Events (Apex & Ground)

**Question (Vevox ID: 154-907-470):** Projectile motion with air resistance. How is the apex (top point) found and when does it hit the ground?

*(Left: same 16-line projectile code as Slide 36.)*

Options:
- **A.**
  ```python
  def top(t,z):
      x,y,vx,vy=z
      return vy
  top.terminal=True
  top.direction=-1
  ```
- **B.**
  ```python
  def hit_ground(t,z):
      x,y,vx,vy=z
      return x
  hit_ground.terminal=True
  hit_ground.direction=-1
  ```
- **C.**
  ```python
  def ground(t,z):
      x,y,vx,vy=z
      return y
  ground.terminal=True
  ground.direction=-1
  ```
- **D.**
  ```python
  def hit_ground(t,z):
      x,y,vx,vy=z
      return y
  hit_ground.terminal=True
  hit_ground.direction=-1
  ```
- **E.**
  ```python
  def top(t,z):
      x,y,vx,vy=z
      return y
  top.terminal=True
  top.direction=1
  ```
- **F.**
  ```python
  def h(t,z):
      x,y,vx,vy=z
      return vy
  h.terminal=False
  h.direction=-1
  ```

*(Question slide: all options at 0%.)*

---

## Slide 38: Vevox Results — Projectile Motion Events (Apex & Ground)

**Question:** Projectile motion with air resistance. How is the apex (top point) found and when does it hit the ground?

| Option | Event Function Summary | Student Votes | Instructor Mark |
| :--- | :--- | :---: | :---: |
| **A.** | `top`: returns `vy`, `terminal=True`, `direction=-1` | $34.57\%$ | $\div$ *(Incorrect — stops at apex)* |
| **B.** | `hit_ground`: returns `x`, `terminal=True`, `direction=-1` | $24.69\%$ | $\div$ *(Incorrect — checks `x` instead of `y`)* |
| **C.** | `ground`: returns `y`, `terminal=True`, `direction=-1` | $44.44\%$ | $\checkmark$ **(Correct — hits ground)** |
| **D.** | `hit_ground`: returns `y`, `terminal=True`, `direction=-1` | $59.26\%$ | $\checkmark$ **(Correct — hits ground)** |
| **E.** | `top`: returns `y`, `terminal=True`, `direction=1` | $22.22\%$ | $\div$ *(Incorrect)* |
| **F.** | `h`: returns `vy`, `terminal=False`, `direction=-1` | $41.98\%$ | $\checkmark$ **(Correct — finds apex without stopping)** |

**Handwritten Notes:**
- Red checkmarks ($\checkmark$) next to **C**, **D**, **F**; red incorrect marks ($\div$) next to **A**, **B**, **E**.
- In **A**: `return vy` boxed, arrows at `terminal=True` (stops too early!) and `direction=-1`.
- In **B**: `return x` boxed.
- In **C** and **D**: `return y` boxed, checkmarks on `terminal=True` and `direction=-1`.
- In **E**: `return y` boxed, checkmark on `terminal=True`, `÷` on `direction=1`.
- In **F**: `return vy` boxed, checkmarks on `terminal=False` and `direction=-1`.
- [Diagram: Three small handwritten red $(x, y)$ sketches beside C/D, E, and F: (1) beside C/D showing trajectory crossing $y = 0$ from `+` to `-`; (2) beside E showing upward crossing of $y = 0$ (`direction=1`); (3) beside F showing $v_y = 0$ at the apex with trajectory continuing past the apex to the ground.]

---

## Slide 39: Skråt kast med luftmodstand (Sammenligning med og uden luftmodstand)

```python
t = np.linspace(0,3,500)
sol = solve_ivp(f,t_span=[t[0],t[-1]],t_eval=t,y0=[0,0,v...  # (clipped at right edge on slide)
x = sol.y[0]
y = sol.y[1]
plt.plot(x,y,'k-',label='Path with air resistance')
plt.xlabel('$x(t)$ (m)')
plt.ylabel('$y(t)$ (m)')
t = np.linspace(0,3,1000)
u = v0*np.cos(theta)*t
v = v0*np.sin(theta)*t-0.5*g*t**2
u1 = [X for X,Y in zip(u,v) if Y >= 0.0]
v1 = [Y for X,Y in zip(u,v) if Y >= 0.0]
plt.plot(u1,v1,'r--',label='Path without air resitance')  # (sic: 'resitance' on slide)
plt.legend()
plt.grid()
plt.show()
```

- Annotation with arrow pointing to lines 32–33: **"Select points on parabola above ground."**

[Diagram: Plot of $y(t)\text{ (m)}$ ($0$ to $8$) vs. $x(t)\text{ (m)}$ ($0$ to $21$). Solid black curve ("Path with air resistance") peaks at $(x \approx 9.2\text{ m}, y \approx 7.3\text{ m})$ and lands at $x \approx 17.6\text{ m}$. Red dashed curve ("Path without air resitance") peaks at $(x \approx 10.5\text{ m}, y \approx 8.1\text{ m})$ and lands at $x \approx 21.0\text{ m}$.]

**Handwritten Notes:**
- Two red arrows on the plot pointing to the black solid curve (with air resistance) and the red dashed curve (without air resistance).

---

## Slide 40: Quiz — Projectile Motion with Air Resistance: What Varies?

**Quiz:** Projectile motion with air resistance. What varies? Match letter with number. *(Timer: 3 min, 2 min, 1 min, Time!)*

[Diagram: Four panels of $y(t)\text{ (m)}$ vs. $x(t)\text{ (m)}$ trajectory families:]
- **A:** Symmetrical fountain of ~30 trajectories launched from $(0, 0)$ in both left and right directions ($x \in [-4, +4]\text{ m}$, $y \in [0, 2.5]\text{ m}$), launched at random angles.
- **B:** Family of 11 trajectories launched at the same initial angle from $(0, 0)$ with decreasing range from $x \approx 9.3\text{ m}$ down to $x \approx 2.2\text{ m}$ and decreasing peak height from $3.6\text{ m}$ down to $1.4\text{ m}$.
- **C:** Family of trajectories launched at varying steep angles from $(0, 0)$ over a step obstacle ($y = 0$ for $x < 6\text{ m}$, jumping vertically to $y = 2\text{ m}$ for $x \ge 6\text{ m}$), landing on both the lower ground and the upper plateau ($x \in [0, 12]\text{ m}$, $y \in [0, 7.5]\text{ m}$).
- **D:** Dense bundle of trajectories launched from $(0, 0)$ blown strongly asymmetrically to the right ($x \in [-1.5, +7.3]\text{ m}$, $y \in [0, 2.4]\text{ m}$).

Numbered options:
1. ~~Gravity~~
2. Wind to the left
3. Airresistantce *(sic: Air resistance)*
4. Wind to the right
5. Initial speed
6. Angle

**Handwritten Notes:**
- Above **A**: **"Vinkel"** (Angle $\rightarrow$ **6**).
- Above **B**: **"luft modstand"** (Air resistance $\rightarrow$ **3**), with red mark showing identical initial launch angle and a red horizontal bracket across the varying landing ranges.
- Below **C**: **"Vinkel"** (Angle $\rightarrow$ **6**), with red mark at launch angle spread.
- Above **D**: red right-pointing arrow labeled **"vind"** (Wind to the right $\rightarrow$ **4**).
- **`1. Gravity`** crossed out in red.
- At bottom right: **"↓ svært"** *(difficult)*.

---

## Slide 41: Skråt kast med luftmodstand (Varierende luftmodstand $k$)

```python
t = np.linspace(0,2,500)
for k in np.linspace(0.0,0.10,11):
    sol = solve_ivp(f,t_span=[t[0],t[-1]],t_eval...  # (clipped at right edge on slide)
    t = sol.t
    x = sol.y[0]
    y = sol.y[1]
    plt.plot(x,y,'k-')
plt.xlabel('$x(t)$ (m)')
plt.ylabel('$y(t)$ (m)')
plt.grid()
plt.show()
```

[Diagram: Plot of $y(t)\text{ (m)}$ ($0.0$ to $3.6$) vs. $x(t)\text{ (m)}$ ($0$ to $9.3$) showing 11 black curves corresponding to $k \in [0.0, 0.10]$ in steps of $0.01$ (matching Quiz panel B). The highest/longest curve is $k = 0.0$ (no drag); increasing $k$ progressively shrinks both range and peak height.]

**Handwritten Notes:**
- Red underlines under `k`, dots under `0.0, 0.10`, and red underline under `11` on line 22.

---

## Slide 42: Eksplosion i origo ($30$ fragmenter)

```python
t = np.linspace(0,3,1000)
rng = np.random.default_rng(5987495749)
for j in range(30):
    v0 = 10.0
    theta = np.pi/180.0*rng.uniform(1.0,179.0)
    sol = solve_ivp(f,t_span=[t[0],t[-1]],t_eval=t...  # (clipped at right edge on slide)
    x = sol.y[0]
    y = sol.y[1]
    plt.plot(x,y,'k-',linewidth=0.5)
plt.xlabel('$x(t)$ (m)')
plt.ylabel('$y(t)$ (m)')
plt.grid()
plt.show()
```

[Diagram: Plot of $y(t)\text{ (m)}$ ($0.0$ to $2.5$) vs. $x(t)\text{ (m)}$ ($-4$ to $+4$) showing 30 trajectories launched from $(0, 0)$ with $v_0 = 10.0\text{ m/s}$ and uniformly distributed random angles $\theta \in [1^\circ, 179^\circ]$ (matching Quiz panel A).]

**Handwritten Notes:**
- Red brackets under `theta` and `rng`, plus small red dots under `1.0` and `179.0` on line 25.

---

## Slide 43: Eksplosion i origo ($1000$ fragmenter og indhyllingskurve)

```python
t = np.linspace(0,2,1000)
rng = np.random.default_rng(5987495749)
for j in range(1000):
    v0 = 10.0
    theta = np.pi/180.0*rng.uniform(1.0,179.0)
    sol = solve_ivp(f,t_span=[t[0],t[-1]],t_eval=t...  # (clipped at right edge on slide)
    x = sol.y[0]
    y = sol.y[1]
    plt.plot(x,y,'k-',linewidth=0.1)
plt.xlabel('$x(t)$ (m)')
plt.ylabel('$y(t)$ (m)')
plt.grid()
plt.show()
```

[Diagram: Dense plot of 1000 trajectories ($y(t)$ vs. $x(t)$, $x \in [-4, +4]\text{ m}$, $y \in [0, 2.5]\text{ m}$) clearly delineating an outer bounding envelope (safety parabola / ballistic envelope with drag).]

**Handwritten Notes:**
- A thick red curve traced tightly along the outer upper boundary (envelope) of the 1000 trajectories from $x \approx -4.1\text{ m}$ over the peak at $(0, 2.5\text{ m})$ to $x \approx +4.0\text{ m}$.

---

## Slide 44: Skråt kast med luftmodstand (Med vind mod højre)

**Der er tilføjet vind i retning mod højre.**

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.integrate import solve_ivp
g = 9.82
m = 0.2
k = 0.002
v0 = 15.0
theta = 57.0*np.pi/180.0
def f(t,z):
    x,y,vx,vy = z
    v = np.sqrt(vx**2 + vy**2)
    dxdt = vx
    dydt = vy
    dvxdt = (-k*v*vx)/m
    dvydt = (-m*g-k*v*vy)/m
    return [dxdt,dydt,dvxdt,dvydt]
```

[Diagram: Dense trajectory plot ($y(t)$ vs. $x(t)$, $x \in [-1.5, +7.3]\text{ m}$, $y \in [0, 2.4]\text{ m}$, matching Quiz panel D) showing an explosion of projectiles at the origin pushed strongly toward $+x$ by rightward wind.]

**Handwritten Notes:**
- Above the plot: red rightward arrow labeled **$u$** (wind velocity).
- At the origin of the plot: small red diverging launch arrows showing isotropic initial explosion.
- Next to `def f(t,z):` (with arrow pointing to line 11): red bracket writing:
  $$\begin{cases} V_x = v_x + u_x \\ V_y = v_y + u_y \end{cases}$$

> **[Formula Verification Note]**
> For a projectile with ground-frame velocity $\vec{v} = (v_x, v_y)$ moving through air with wind velocity $\vec{u} = (u_x, u_y)$ (where $u_x > 0$ is wind to the right), the velocity of the projectile **relative to the air** is:
> $$\vec{v}_{\text{rel}} = \vec{v} - \vec{u} = (v_x - u_x, \, v_y - u_y)$$
> Using $\vec{F}_d = -k |\vec{v}_{\text{rel}}| \vec{v}_{\text{rel}}$, the equations of motion are:
> $$\frac{dv_x}{dt} = -\frac{k}{m}\sqrt{(v_x - u_x)^2 + (v_y - u_y)^2}\,(v_x - u_x), \qquad \frac{dv_y}{dt} = -g - \frac{k}{m}\sqrt{(v_x - u_x)^2 + (v_y - u_y)^2}\,(v_y - u_y)$$
> *(The handwritten note writes `+` instead of `-`, which corresponds to defining $\vec{u}$ opposite to the wind direction, or is a sign-convention slip.)*

---

## Slide 45: Skråt kast med luftmodstand (Trin / forhindring)

```python
plt.plot([0,L,L,2*L],[0,0,h,h],'k-')
for theta in np.linspace(50,80,31):
    v0 = 15.0
    sol = solve_ivp(f,t_span=[t[0],t[-1]]...  # (clipped at right edge on slide)
    x = sol.y[0]
    y = sol.y[1]
    plt.plot(x,y,'k-',linewidth=0.3)
```

[Diagram: Two plots:]
1. **Top-right:** Plot of $y(t)\text{ (m)}$ ($0$ to $7.5$) vs. $x(t)\text{ (m)}$ ($0$ to $12$) showing 31 trajectories for $\theta \in [50^\circ, 80^\circ]$ ($1^\circ$ increments) with a black step obstacle at $x = L = 6\text{ m}$, height $h = 2\text{ m}$ (matching Quiz panel C).
2. **Bottom-right (Zoomed inset):** $x \in [5.00, 6.40]\text{ m}$, $y \in [0, 4.5]\text{ m}$, showing the critical transition at the step corner $(6.00, 2.0)$: the **$74^\circ$** trajectory clears the corner and lands on the upper plateau ($x > 6.00$), whereas the **$75^\circ$** trajectory falls short and hits the vertical wall/lower ground ($x < 6.00$).

**Handwritten Notes:**
- On both plots, the step corner $(6, 2)$ is circled in red (with a small red arrow pointing to the corner in the zoomed inset).

---

## Slide 46: Fald med luftmodstand (Lineær luftmodstand & event)

```python
import numpy as np
from scipy.integrate import solve_ivp
g = 9.82
m = 0.25
k = 0.4
h = 10.0
def f(t,z):
    y,v = z
    return [v,-g-k*v/m]
def hit_ground(t,z):
    y,v = z
    return y
hit_ground.direction = -1
hit_ground.terminal = True
sol = solve_ivp(f,t_span=[0,10],y0=[h,0],events=[hit_ground],atol=1e-8,rtol=1e-8)
display(sol)
print(sol.t_events[0][0])
```

### Solver Output (`display(sol)`)
```text
 message: A termination event occurred.
 success: True
  status: 1
       t: [ 0.000e+00  6.176e-03 ...  2.142e+00  2.237e+00]
       y: [[ 1.000e+01  1.000e+01 ...  5.633e-01 -8.882e-16]
           [ 0.000e+00 -6.035e-02 ... -5.938e+00 -5.966e+00]]
     sol: None
t_events: [array([ 2.237e+00])]
y_events: [array([[-8.882e-16, -5.966e+00]])]
    nfev: 182
    njev: 0
     nlu: 0
```

- Annotation with arrow pointing to `2.237e+00`: **"The time the ground is hit: `t_events[0][0]`"**

[Diagram: Plot of height $y$ ($0$ to $10$) vs. time $t$ ($0.0$ to $2.237$) showing a green curve starting at $y(0) = 10\text{ m}$ with zero initial slope and terminating smoothly at the red dashed ground line $y = 0$ at $t \approx 2.237\text{ s}$.]

**Handwritten Notes:**
- Top-left: vertical red double-headed arrow labeled **$h$** (drop height).
- On code: red arrows pointing to `v` and `-g-k*v/m`; red bracket beside `def hit_ground(t,z):`; `y` circled in `return y`; red arrows pointing to `hit_ground.direction = -1` and `hit_ground.terminal = True`.
- On solver output: red brackets under `2.237e+00`, `-8.882e-16` (position $\approx 0$), and `-5.966e+00` (impact velocity $v \approx -5.966\text{ m/s}$).
- On plot: axes labeled **$y$** and **$t$** in red; red arrow pointing to $y = 0$ and impact point at $t \approx 2.24\text{ s}$.

---

## Slide 47: Fald med luftmodstand (Forskellige højder, uden luftmodstand)

```python
k = 0
t_eval = np.linspace(0,2,100)
plt.figure()
for h in np.linspace(0.1,10,20):
    sol = solve_ivp(f,t_span=[0,10],y0=[h,0],t_eval=t_eval,events=[hit_ground],atol=1e-8,rtol=1e-8)
    plt.plot(sol.t,sol.y[0],'g-')
plt.plot([sol.t[0],sol.t[-1]],[0,0],'r--')
plt.show()
```

- Annotations:
  - Arrow to `k = 0`: **"No air resistance yet"**
  - Arrow to `for h in np.linspace(0.1,10,20):`: **"For different heights"**

[Diagram: Plot of $y$ ($0$ to $10\text{ m}$) vs. $t$ ($0.0$ to $1.43\text{ s}$) showing 20 green free-fall parabolas released from rest at evenly spaced heights $h \in [0.1, 10]\text{ m}$, each terminating at the red dashed line $y = 0$.]

**Handwritten Notes:**
- Red underline under `k = 0`.
- On plot: axes labeled **$y$** and **$t$** in red; small red dot at $(0, 10)$ and red marks along the landing times on $y = 0$.

---

## Slide 48: Fald med luftmodstand (Gem højde og faldtid, $k = 0$)

```python
h_values = []
t_values = []
for h in np.linspace(1,20,20):
    sol = solve_ivp(f,t_span=[0,10],y0=[h,0],events=[hit_ground],atol=1e-8,rtol=1e-8)
    h_values.append(h)
    t_values.append(sol.t_events[0][0])
plt.figure()
plt.plot(h_values,t_values,'b+')
plt.show()
```

- Annotation with arrows to lines 5–6: **"Save the height and time"**

[Diagram: Scatter plot of fall time $t$ ($0.4$ to $2.05\text{ s}$) vs. drop height $h$ ($1$ to $20\text{ m}$) showing 20 blue `+` data points following a square-root curve $t \propto \sqrt{h}$.]

**Handwritten Notes:**
- On plot: vertical axis labeled **$t$** and horizontal axis labeled **$h$** in red; red smooth curve sketched through the blue `+` data points.

---

## Slide 49: Fald med luftmodstand (Curve fit uden luftmodstand)

```python
from scipy.optimize import curve_fit
def fit(t,A,B):
    return A*t**B
param,cov = curve_fit(fit,h_values,t_values)
display(param)
display(np.sqrt(np.diag(cov)))
```

### Output
```text
array([0.45129368, 0.5       ])

array([7.83131354e-17, 6.75349626e-17])
```

- Annotation with arrows pointing to both uncertainties: **"Looks good, small uncertainties"**

[Diagram: Plot of $t$ ($0.4$ to $2.05$) vs. $h$ ($1$ to $20$) showing the 20 blue `+` simulation points perfectly overlaid by the black dashed power-law fit $t = 0.45129368 \cdot h^{0.5}$.]

**Handwritten Notes:**
- In `return A*t**B`: `A`, `t`, and `B` underlined in red.
- On `param` output: `0.45129368` boxed and labeled **`A`**; `0.5` labeled **`B`**; exponents `-17` marked in red; **"Looks good, small uncertainties"** bracketed in red.
- Top-right analytical check in red:
  $$t = A \cdot h^B = 0.45 \cdot h^{1/2} = 0.45 \cdot \sqrt{h}$$
  $$\Longleftrightarrow h = \left(\frac{t}{0.45}\right)^2 = \left(\frac{1}{0.45}\right)^2 t^2$$
  $$\boxed{h(t) = \frac{1}{2} g \cdot t^2}$$
  *(Check: $A = \sqrt{2/g} = \sqrt{2/9.82} \approx 0.45129368\text{ s/m}^{1/2}$, and $(1/A)^2 = g/2 = 4.91\text{ m/s}^2$.)*
- On plot: axes labeled **$t$** and **$h$** in red.

---

## Slide 50: Fald med luftmodstand (Med luftmodstand $k = 0.4$)

```python
k = 0.4
h_values = []
t_values = []
for h in np.linspace(1,20,20):
    sol = solve_ivp(f,t_span=[0,10],y0=[h,0],events=[hit_ground],atol=1e-8,rtol=1e-8)
    h_values.append(h)
    t_values.append(sol.t_events[0][0])
plt.figure()
plt.plot(h_values,t_values,'b+')
plt.show()
```

- Annotations:
  - Arrow to `k = 0.4`: **"Now, with air resistance"**
  - Arrow to `for h in np.linspace(1,20,20):`: **"For different heights"**
  - Arrows to `h_values.append(h)` and `t_values.append(...)`: **"Save the height and time"**

**Handwritten Notes:**
- Red box drawn around `k = 0.4` on line 1.

---

## Slide 51: Fald med luftmodstand (Curve fit med luftmodstand & systematiske afvigelser)

```python
from scipy.optimize import curve_fit
def fit(t,A,B):
    return A*t**B
param,cov = curve_fit(fit,h_values,t_values)
display(param)
display(np.sqrt(np.diag(cov)))
```

### Output
```text
array([0.41078282, 0.74409693])

array([0.01123085, 0.0103219 ])
```

- Annotations:
  - Arrows to the two uncertainties: **"Looks ok, smallish uncertainties"**
  - Arrow pointing to the fitted plot: **"There seems to be some systematic deviations"**

[Diagram: Plot of $t$ ($0.5$ to $4.0$) vs. $h$ ($1$ to $20$) showing the 20 blue `+` points (for $k = 0.4$) and the black dashed power-law fit $t = 0.4108 \cdot h^{0.7441}$. The data points lie systematically slightly above the dashed curve at small $h$ ($h \lesssim 4$), below it in the middle ($h \in [6, 15]$), and above it again at large $h$ ($h \gtrsim 17$).]

**Handwritten Notes:**
- Red box around `A*t**B` on line 3.
- Red brackets under `0.01123085` and `0.0103219`.
- [Diagram: Handwritten red residual plot sketched above the main figure, showing a horizontal zero line crossed by a smooth red wave going below, above, and below again — illustrating systematic non-random residuals indicating that a simple power law $A h^B$ is not the exact physical model when air resistance is present.]

---

## Slide 52: Kursusoverblik & Gode studie vaner

### Overblik over forårets forelæsninger, **foreløbig** plan:
- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Usikkerhed
- Uge 4: Eksperimenter
- Uge 5: Kræfter 1 (Kap. 5)
- Uge 6: Kræfter 2 (Kap. 6)
- **Uge 7: Bevægelsesligninger (Kap. 15)** *(highlighted in yellow)*
- Uge 8: Arbejde Og Energi (Kap. 7)
- Påske (30/3)
- Påske (6/4)
- Uge 9: Energibevarelse (Kap. 8)
- Uge 10: Stød Og Impulsbevarelse (Kap. 9)
- Uge 11: Rotation 1 (Kap. 10)
- Uge 12: Rotation 2 (Kap. 11)
- Uge 13: Energitema 1

### Lærebog & Links
- Lærebogen er *University Physics* fra OpenStax, der er gratis tilgængelig på:
  - `https://openstax.org/details/books/university-physics-volume-1`
  - `https://openstax.org/details/books/university-physics-volume-2`
- Link til boghandel:
  - `https://polyteknisk.dk/home/dtu/soege_resultat?utf8=%E2%9C%93&q=10060&b=20&st=c&code=&exact_match=false`

### Gode studie vaner:
- Læs kapitel inden forelæsning,
- Forelæsning
- Gruppe regning (lær af dine medstuderende)
- Færdiggør gruppe øvelser hjemme.

**Repetition (3 gange) & øvelse er nøglen!**
