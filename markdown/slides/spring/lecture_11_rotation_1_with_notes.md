---
title: "Lecture 11: Rotation 1 (With Notes)"
source: "Slides/Lecture 11- Rotation 1 - with notes2026-1.pdf"
category: "slides/spring"
language: "da"
pages: 52
topics:
  - "Rotational kinematics"
  - "Angular velocity and angular acceleration"
  - "Rigid body rotation about a fixed axis"
  - "Rotational kinetic energy"
  - "Moment of inertia (discrete and continuous)"
  - "Center of mass"
  - "Parallel-axis theorem"
  - "Combined translational and rotational kinetic energy"
  - "Rolling motion and energy conservation"
---

# Fysik PG 10060 — Forårs-forelæsning #11: Rotation 1 (Med Noter)

- **Course:** Fysik PG 10060 (Polytechnical Foundation, DTU)
- **Lecture:** Forårs-forelæsning #11 — Rotation 1 (Kap. 10)
- **Lecturer:** Alexander Bagger, Lektor, DTU Fysik
- **Source:** `Slides/Lecture 11- Rotation 1 - with notes2026-1.pdf` (52 slides, annotated with instructor's handwritten notes)

---

## Slide 1: Cover Slide — Fysik PG 10060, Forårs-forelæsning #11: Rotation 1

*(Title / Cover slide)*

- **Title:** Fysik PG 10060
- **Subtitle:** **Forårs-forelæsning #11** — *Rotation 1*
- **Forelæser:** Alexander Bagger, Lektor, DTU Fysik *(portrait photo in bottom left)*

**Handwritten Notes:**
- `Med Noter` (written in red ink in the center of the slide)

---

## Slide 2: Kursusoverblik & Dagens forelæsning

### Kursusoverblik

Overblik over forårets forelæsninger, **foreløbig** plan:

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
- Uge 10: Stød Og Impulsbevarelse (Kap. 9)
- **Uge 11: Rotation 1 (Kap. 10)** *(highlighted in yellow)*
- Uge 12: Rotation 2 (Kap. 11)
- Uge 13: Energitema 1

### Dagens forelæsning: Uge 11: Rotation

[Diagram: Black-and-white photograph of a propeller-driven airplane on a runway with its propeller spinning rapidly, creating a visible circular motion blur, while a person stands on the landing gear near the wing.]

- Kinematiske ligninger for rotation
- Inertimoment
  - Parallelaksesætningen
- Rotationsenergi

**Handwritten Notes:**
- Red arrow pointing to `Uge 11: Rotation 1 (Kap. 10)`.
- Red underline under `Kinematiske` in "Kinematiske ligninger for rotation".
- Red left bracket grouping `Inertimoment` and `Parallelaksesætningen`, with `Parallel` underlined in red.
- Red left bracket next to `Rotationsenergi`.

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

**Handwritten Notes:**
- Red left bracket grouping the bottom three constant-acceleration equations ($x = x_0 + \frac{1}{2}(v_0+v)t$, $x = x_0 + v_0 t + \frac{1}{2}at^2$, and $v^2 = v_0^2 + 2a(x-x_0)$).

---

## Slide 4: Repetition (Kinematik 2D): Relevante formler

### Projektilbevægelse (skrå kast)

[Diagram: Vertical black arrow pointing upward labeled $y$, paired with a parallel vertical green arrow pointing downward labeled $g$.]

**Affyring / Landing Horizontal:**

- Tid:
  $$T_{\text{tof}} = \frac{2 v_0 \sin(\theta_0)}{g}$$
- Bane ligning:
  $$y = \tan(\theta_0)x - \left[\frac{g}{2v_0^2 \cos^2(\theta)}\right] x^2$$
- Højeste punkt:
  $$y = \frac{(v_0 \sin(\theta))^2}{2g}$$
- Længde:
  $$R = \frac{v_0^2 \sin(2\theta_0)}{g}$$

**Generelt:**

$$x(t) = v_{0x} t$$

$$y(t) = v_{0y} t - \frac{1}{2} g t^2$$

$$v_x(t) = v_{0x}$$

$$v_y(t) = v_{0y} - g t$$

$$v_y^2 = v_{0y}^2 - 2g(y - y_0)$$

$$v^2 = v_0^2 - 2g(y - y_0)$$

$$y(x) = y_0 + \tan(\theta)x - \frac{g}{2v_0^2 \cos^2(\theta)} x^2$$

> **[Formula Verification Note]** Under *Generelt*, the slide omits the initial height term $y_0$ in $y(t) = v_{0y}t - \frac{1}{2}gt^2$ (the general form is $y(t) = y_0 + v_{0y}t - \frac{1}{2}gt^2$), and mixes $\theta_0$ and $\theta$ for the launch angle.

### Cirkel bevægelse

$$v = \frac{2\pi r}{T}$$

$$a_c = \frac{v^2}{r}$$

$$a_T = \frac{d|\mathbf{v}|}{dt}$$

### Relativ bevægelse

$$\mathbf{v}_{PS} = \mathbf{v}_{PS'} + \mathbf{v}_{S'S}$$

$$\mathbf{a}_{PS} = \mathbf{a}_{PS'} + \mathbf{a}_{S'S}$$

### Trigonometriske formler

*(Heading only; no formulas printed beneath.)*

---

## Slide 5: Repetition (Usikkerhed): Relevante formler

### Angivelse af usikkerhed

- $x$: bedste bud på størrelse
- $\delta x$: usikkerhed, positiv størrelse
- $x \pm \delta x$: absolut usikkerhed
- $\frac{\delta x}{|x|}$: relativ usikkerhed

### Måleserie

Standardafgivelsen er (målingerne er en stikprøve):

$$\delta x = \sqrt{\frac{\sum(\bar{x} - x_i)^2}{N - 1}}$$

Usikkerheden på gennemsnittet, $\bar{x}$, er ($\to$ standard deviation of the mean (SDOM)):

$$\delta \bar{x} = \frac{\delta x}{\sqrt{N}}$$

### Normal fordeling

$$f(x) = \frac{1}{\sqrt{2\pi\sigma}} e^{-\frac{1}{2\sigma^2}(x - \mu)^2}$$

> **[Formula Verification Note]** On the slide, the square root bar erroneously extends over $\sigma$ ($\sqrt{2\pi\sigma}$). The standard normal probability density function is:
> $$f(x) = \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{1}{2\sigma^2}(x - \mu)^2}$$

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

> **[Formula Verification Note]** For dependent uncertainties in $z = x \pm y$, the upper-bound total uncertainty is $\delta z = \delta x + \delta y$, i.e., $z \pm \delta z = (x \pm y) \pm (\delta x + \delta y)$.

**Beregn $z = x \cdot y$**

- Uafhængige usikkerheder (relativ):
  $$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta x}{|x|}\right)^2}$$

> **[Formula Verification Note]** Typo on slide: the second term inside the square root is printed as $\left(\frac{\delta x}{|x|}\right)^2$ instead of $\left(\frac{\delta y}{|y|}\right)^2$. The verified formula for independent uncertainties is:
> $$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta y}{|y|}\right)^2}$$

- Afhængige usikkerheder (relativ):
  $$\frac{\delta z}{|z|} = \frac{\delta x}{|x|} + \frac{\delta y}{|y|}$$

### Fejlophobningsloven

$$z = f(x, y), \quad x \pm \delta x, \quad y \pm \delta y$$

- Uafhængige usikkerheder:
  $$\delta z = \sqrt{\left(\frac{\partial f}{\partial x}\,\delta x\right)^2 + \left(\frac{\partial f}{\partial y}\,\delta y\right)^2}$$
- Afhængige usikkerheder:
  $$\delta z = \left|\frac{\partial f}{\partial x}\right|\delta x + \left|\frac{\partial f}{\partial y}\right|\delta y$$

---

## Slide 6: Repetition (Eksperimenter): Relevante formler

### Standard Score

$$\text{std}_{\text{score}} = \frac{x - \bar{x}}{\delta x}$$

- $\text{std}_{\text{score}} < 2 \qquad \text{Good}$
- $2 < \text{std}_{\text{score}} < 3 \qquad \text{Grey zone}$
- $3 < \text{std}_{\text{score}} \qquad \text{reject}$

### Sammenligning af to målinger

$$\text{std}_{\text{score}} = \frac{|z|}{\delta z}$$

$$z = x - y$$

$$\delta z = \sqrt{\delta x^2 + \delta y^2}$$

### Naturlige skalaer

- $\mu = m \quad (\text{masse})$
- $\lambda = l \quad (\text{længde})$
- $\tau = \sqrt{l/g} \quad (\text{tidsdimensionen})$
- $\alpha = \lambda/\tau^2 = l/(l/g) \quad (\text{acceleration})$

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

### Newtons love

**N1:**
$$\sum F = 0 \implies v = \text{konstant}$$

**N2:**
$$\sum F = ma$$

**N3:**
$$\vec{F}_{AB} = -\vec{F}_{BA}$$

### Fem vigtige kræfter i mekanik

- **Tyngdekraft:** $\vec{w} = \vec{F}_g = m\vec{g}$
  [Diagram: Orange square block with downward red force arrow labeled $\vec{w}$ originating from its center.]
- **Normalkraft:**
  [Diagram: Two free-body sketches: (1) block on a horizontal surface with upward perpendicular arrow $\vec{n}$; (2) block on an inclined surface with arrow $\vec{n}$ perpendicular to the incline pointing up and right.]
- **Snorkraft:**
  [Diagram: Hand pulling a taut string attached to a block on a horizontal surface, with red tension vector $\vec{T}$ pointing up and left along the string.]
- **Gnidningskraft:**
  [Diagram: Block on a horizontal surface showing upward normal force $\vec{n}$ and horizontal friction force $\vec{f}$ pointing left along the surface.]
- **Fjederkraft:**
  [Diagram: Horizontal coil spring attached to a fixed anchor on the left and a block on a horizontal surface on the right.]

Enheden for kraft: $\text{N} = \text{kg}\cdot\text{m}/\text{s}^2$

---

## Slide 8: Repetition (kræfter 2): Relevante formler

### Hooke's lov for fjederkraften

$$F_{\text{fjeder}} = -k \cdot (x - x_0)$$

### Gnidning og modstand

- Kinematisk gnidning:
  $$f_k = \mu_k n$$
- Statisk gnidning:
  $$f_s \le \mu_s n$$
- Luft- og vandmodstand (generelt):
  $$F_d = b \cdot v^n$$
- Luft- og vandmodstand (drag):
  $$f = D \cdot v^2, \qquad D = \frac{1}{2} \cdot \rho_{\text{luft}} \cdot C_D \cdot A$$

### Rundt object der falder i et medium (drag)

- Stokes' law:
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

hit_ground.terminal = True
hit_ground.direction = -1
```

---

## Slide 10: Repetition (Arbejde, energi og energibevarelse): Relevante formler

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

### Boxed Summary: Energibevarelse

**Bevarelse af mekanisk energi:**
$$\frac{1}{2}mv_1^2 + mgy_1 + \frac{1}{2}kx_1^2 = \frac{1}{2}mv_2^2 + mgy_2 + \frac{1}{2}kx_2^2$$

**Den udvidet energi sætning:**
$$K_1 + U_1 + W_{\text{andre}} = K_2 + U_2$$

**Handwritten Notes:**
- Red arrow pointing to $K_1$ and red underlines beneath each term ($K_1$, $U_1$, $W_{\text{andre}}$, $K_2$, $U_2$) in *Den udvidet energi sætning*.

---

## Slide 11: Repetition (Stød og Impulsbevarelse): Relevante formler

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

### 3 forskellige typer af kollisioner

1. **Elastisk kollision**
   - Impulsbevarelse
   - Bevarelse af kinetisk energi
   [Diagram: Two spheres $A$ and $B$ approach head-on with velocities $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left), collide, and rebound apart with velocities $\vec{v}_{A2}$ (left) and $\vec{v}_{B2}$ (right).]

2. **Uelastisk kollision**
   - Impulsbevarelse
   [Diagram: Two spheres $A$ and $B$ approach with $\vec{v}_{A1}$ and $\vec{v}_{B1}$, collide, and separate with smaller post-collision velocities $\vec{v}_{A2}$ and $\vec{v}_{B2}$.]

3. **Fuldstændig uelastisk kollision** *(Note: an orange label `Elastisk` also appears inside the top-right of this box on the slide, likely a misplaced label from the elastic collision / energy conservation section.)*
   - Impulsbevarelse
   - De to legemer har fælles hastighed før eller efter stødet.
   [Diagram: Two spheres $A$ and $B$ approach with $\vec{v}_{A1}$ and $\vec{v}_{B1}$, collide, and stick together moving with a single common velocity $\vec{v}_2$ to the right.]

---

## Slide 12: Relevante formler: Rotation 1

### Rotationsenergi

$$K_{\text{rot}} = \frac{1}{2} I \omega^2$$

### Kinetisk energi af bevægende og roterende legeme

$$K = K_{\text{rot}} + K_{\text{trans}} = \frac{1}{2} I_{\text{cm}} \omega^2 + \frac{1}{2} M v_{\text{cm}}^2$$

$\text{cm} = \text{center of mass}$

### Energi bevarelse

$$K_{1,\text{trans}} + K_{1,\text{rot}} + U_1 + W_{\text{other}} = K_{2,\text{trans}} + K_{2,\text{rot}} + U_2$$

### Parallelaksesætningen

$$I_{\parallel} = I_{\text{cm}} + M d^2$$

### Inertimomenter (Figure 10.20: Values of rotational inertia for common shapes of objects)

[Diagram: Standard OpenStax Figure 10.20 table showing 10 common rigid-body shapes, their symmetry/rotation axes, dimensions, and moments of inertia:]

| Object & Axis | Moment of Inertia $I$ |
| :--- | :--- |
| Hoop about cylinder axis (radius $R$) | $I = MR^2$ |
| Annular cylinder (or ring) about cylinder axis (inner radius $R_1$, outer radius $R_2$) | $I = \frac{M}{2}(R_1^2 + R_2^2)$ |
| Solid cylinder (or disk) about cylinder axis (radius $R$, length $l$) | $I = \frac{MR^2}{2}$ |
| Solid cylinder (or disk) about central diameter (radius $R$, length $l$) | $I = \frac{MR^2}{4} + \frac{Ml^2}{12}$ |
| Thin rod about axis through center $\perp$ to length (length $l$) | $I = \frac{Ml^2}{12}$ |
| Thin rod about axis through one end $\perp$ to length (length $l$) | $I = \frac{Ml^2}{3}$ |
| Solid sphere about any diameter (diameter $2R$) | $I = \frac{2MR^2}{5}$ |
| Thin spherical shell about any diameter (diameter $2R$) | $I = \frac{2MR^2}{3}$ |
| Hoop about any diameter (radius $R$) | $I = \frac{MR^2}{2}$ |
| Slab about $\perp$ axis through center (sides $a$ and $b$) | $I = \frac{M(a^2 + b^2)}{12}$ |

**Handwritten Notes:**
- Red arrow pointing to boxed $K_{\text{rot}} = \frac{1}{2}I\omega^2$, with `rot` underlined.
- In $K = K_{\text{rot}} + K_{\text{trans}} = \frac{1}{2}I_{\text{cm}}\omega^2 + \frac{1}{2}Mv_{\text{cm}}^2$: red underlines under `K`, `rot`, `trans`, and small red arrows pointing up to $\omega$ and $v$.
- Next to *Energi bevarelse* box: red arrow and label `opg 3, 4, 6`, with red underlines under $K_{1,\text{trans}}$, $K_{1,\text{rot}}$, $U_1$, and $W_{\text{other}}$.
- Next to *Parallelaksesætningen* box: red arrow and label `opg 2`, with red underlines under $\parallel$, $\text{cm}$, and $Md^2$.
- Under *Inertimomenter* heading: red underline under `In`; red underline under $I$ and handwritten `cm` beneath `I = MR²` (Hoop about cylinder axis); red underline under $I$ in `I = MR²/2` (Solid cylinder about cylinder axis).

---

## Slide 13: Vevox Quiz — Racerløb mellem rullende kugler (Question)

*(Vevox Question slide — ID: 150-367-695)*

En lille, let kugle og en stor, tung kugle ruller om kap ned af et skråplan. Begge er homogene. Hvilken kommer først ned?

[Diagram: Inclined plane of vertical height $h$ with several rolling objects (solid sphere, hoop, solid cylinder, hollow sphere, thin cylinder) lined up at the top edge held back by a rod gripped by a hand.]

- **A.** Den lille, lette kugle *(0%)*
- **B.** Den store, tunge kugle *(0%)*
- **C.** De kommer samtidigt ned *(0%)*

---

## Slide 14: Vevox Quiz — Racerløb mellem rullende kugler (Results)

*(Vevox Preparing Results slide — 62 responses)*

En lille, let kugle og en stor, tung kugle ruller om kap ned af et skråplan. Begge er homogene. Hvilken kommer først ned?

- **A.** Den lille, lette kugle — **30.65%**
- **B.** Den store, tunge kugle — **29.03%**
- **C.** De kommer samtidigt ned — **40.32%** *(Correct answer; derived on Slide 43)*

**Handwritten Notes:**
- Red left bracket spanning options A, B, and C.
- Written in red ink to the left: `Svar Eft pausen` ("Answer after the break").

---

## Slide 15: Den centrale ide

Bevægelsen opdeles i:
1. bevægelsen af massemidtpunkt
2. rotationen om massemidtpunkt

### Bevægelse af MM

$$M\vec{a}_{\text{cm}} = \sum \vec{F}_{\text{ydre}}$$

[Diagram: (Center) A dumbbell/baton tossed into the air follows a parabolic blue dashed trajectory of its center of mass while rotating. Below it, the motion is decomposed into: `Rotation om MM` (pure rotation of the baton around its center of mass, with curved rotation arrows) `+` `Bevægelse af MM` (pure parabolic translation of the horizontal baton without rotation). (Right) Stroboscopic photograph of a red wrench tossed in air, showing its center of mass (white dot) moving along a smooth trajectory while the wrench rotates about it.]

**Handwritten Notes:**
- Red highlights drawn along the rotating baton at several positions along the parabola, with a curved red arrow from the baton to `Rotation om MM`.
- Red dot on the blue parabolic trajectory labeled `x, y` with a curved red arrow pointing to `Bevægelse af MM`.

---

## Slide 16: Kinematik for rotation

[Diagram: A yellow circular disk tilted in 3D perspective, rotating about a dashed brown axis passing through its center perpendicular to the disk. A dashed horizontal `Reference line` lies in the disk plane. A point $P_i$ at radial distance $r_i$ and angle $\theta_i$ from the reference line moves through an infinitesimal angle $d\theta$ along an arc length $ds_i$.]

**Handwritten Notes:**

On the left side of the slide (derivation connecting linear arc length, speed, and acceleration to angular quantities):

$$ds = r \cdot d\theta$$

$$\text{(K)} \quad \boxed{s = r \cdot \theta} \qquad \text{GB}$$

$$\frac{ds}{dt} = r \frac{d\theta}{dt}$$

$$\boxed{v = r \omega} \qquad \text{GB}$$

- Curved red arrow from the boxed $v = r\omega$ to the note:
  - `fx i opg 4`
  - $K = \frac{1}{2} m \underline{v}^2 + \frac{1}{2} I \underline{\omega}^2$ *(dashed red curve linking the boxed $v = r\omega$ directly to $\omega$ in $\frac{1}{2}I\omega^2$)*

$$\frac{dv}{dt} = r \frac{d\omega}{dt}$$

$$\boxed{\underline{a} = r \underline{\alpha}} \qquad \text{GB}$$

On the diagram (right):
- Red handwritten $\theta$ near the rotation arrow around the axis.
- Red dashed circle around $d\theta$, red dot and arc highlighting $P_i$ and $ds_i$, and red tick marks along $r_i$.

---

## Slide 17: Vevox Quiz — To punkter på en roterende disk (Question)

*(Vevox Question slide — ID: 150-367-695)*

To punkter, A og B, er på en disk, der roterer om en akse. Punkt A er tre gange så langt væk fra rotationsaksen som punkt B. Hvis farten for punkt B er $v$, hvad er så farten for punk A?

[Diagram: Gray circular disk rotating counterclockwise about a dashed orange central axis. Red dot `B` is close to the axis with a red tangential velocity arrow labeled $v$; blue dot `A` is near the outer edge at three times the radial distance of `B`.]

- **A.** $v$ *(0%)*
- **B.** $3v$ *(0%)*
- **C.** $v/3$ *(0%)*
- $9v$ *(0%; no option letter printed)*

---

## Slide 18: Vevox Quiz — To punkter på en roterende disk (Results)

*(Vevox Preparing Results slide — 63 responses)*

To punkter, A og B, er på en disk, der roterer om en akse. Punkt A er tre gange så langt væk fra rotationsaksen som punkt B. Hvis farten for punkt B er $v$, hvad er så farten for punk A?

- **A.** $v$ — **0%**
- **B.** $3v$ — **84.38%** *(Marked correct with red checkmark and underline)*
- **C.** $v/3$ — **0%**
- $9v$ — **15.63%**

**Handwritten Notes:**
- On the diagram: red $\omega$ next to the rotation arrow; radial distance from axis to B labeled $r$; radial distance from axis to A labeled $3r$.
- Derivation below the options:
  - $B: \quad \underline{v_B} = \underline{r}\,\underline{\omega}$
  - $A: \quad v_A = 3 \underbrace{r \omega}_{v_B}$
  - $v_A = 3 v_B$

---

## Slide 19: Acceleration ved cirkelbevægelse

$$a_t = \frac{dv}{dt} = r\alpha$$

$$a_C = v\omega = r\omega^2 = \frac{v^2}{r}$$

[Diagram: Four xy-plane circular-motion vector diagrams showing a particle on a circular arc at position $\vec{r}$ (red arrow from origin) with tangential velocity $\vec{v}$ (yellow arrow tangent to the circle, counterclockwise):
1. Top-right (enlarged) & bottom-left ($\alpha > 0$, speeding up): tangential acceleration $a_t\hat{t}$ points along $\vec{v}$, centripetal acceleration $a_c\hat{r}$ points radially inward toward the origin; total acceleration $\vec{a} = a_c\hat{r} + a_t\hat{t}$ (blue arrow) points inward and slightly forward.
2. Bottom-center ($\alpha = 0$, constant speed): $a_t = 0$, so total acceleration $\vec{a}$ points purely radially inward.
3. Bottom-right ($\alpha < 0$, slowing down): $a_t\hat{t}$ points opposite to $\vec{v}$, $a_c\hat{r}$ points radially inward; total acceleration $\vec{a}$ points inward and backward.]

---

## Slide 20: Kinematik for cirkelbevægelse med konstant vinkelacceleration

$$\omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} = \frac{d^2\theta}{dt^2}$$

### Analogi

| Translation | Rotation |
| :---: | :---: |
| $x(t)$ | $\theta(t)$ |
| $v(t)$ | $\omega(t)$ |
| $a(t)$ | $\alpha(t)$ |

| Konstant acceleration | Konstant vinkelacceleration |
| :--- | :--- |
| $v_x = v_{0x} + a_x t$ | $\omega = \omega_0 + \alpha t$ |
| $x - x_0 = v_{0x} t + \frac{1}{2} a_x t^2$ | $\theta - \theta_0 = \omega_0 t + \frac{1}{2}\alpha t^2$ |
| $v_x^2 = v_{0x}^2 + 2a_x(x - x_0)$ | $\omega^2 = \omega_0^2 + 2\alpha(\theta - \theta_0)$ |

---

## Slide 21: Rotation om fast akse: Stift legeme

Stift legeme, der roterer om fast akse: Alle dele har samme $\omega$.

[Diagram: (Top) Solid green cylinder of radius $R$ rotating about its central axis (black line through the center), with a curved red arrow indicating rotation. (Bottom) `Eksempel på et ikke-stift legeme`: Five separate point masses $(m_1, \omega_1)$ through $(m_5, \omega_5)$ orbiting a central vertical axis in horizontal circular paths of radii $r_1, r_2, r_3, r_4, r_5$ with potentially different angular velocities $\omega_i$.]

---

## Slide 22: Rotation af stift legeme om fast akse

$$\omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} = \frac{d^2\theta}{dt^2}$$

$$v = r\omega, \qquad a = r\alpha$$

| Category | Translation | Rotation | Note |
| :--- | :---: | :---: | :--- |
| Rotation: Kinematik | $x(t)$ | $\theta(t)$ | |
| Rotation: Kinematik | $v(t)$ | $\omega(t)$ | |
| Rotation: Kinematik | $a(t)$ | $\alpha(t)$ | |
| | $m$ | $I$ | *(I dag!)* |
| | $K = \frac{1}{2}mv^2$ | $K = \frac{1}{2}I\omega^2$ | *(I dag!)* |

**Handwritten Notes:**
- Red horizontal bracket/underline beneath $\frac{1}{2}mv^2$ with a red arrow `->` pointing to a red underline beneath $\frac{1}{2}I\omega^2$.

---

## Slide 23: Rotationsenergi

Printed boxed formula (bottom right):

$$K_{\text{rot}} = \frac{1}{2} I \omega^2$$

**Handwritten Notes:**

[Diagram: Handwritten red sketch in top left showing an irregular 2D rigid body rotating about a tilted axis with angular speed $\omega$ (curved arrow). A small mass element $m_i$ lies at perpendicular distance $r_i$ from the axis with tangential velocity $v_i$.]

Step-by-step derivation written in red ink:

$$K_i = \frac{1}{2} m_i \cdot v_i^2, \qquad v_i = r_i \cdot \omega$$

$$= \frac{1}{2} m_i (r_i \omega)^2 = \frac{1}{2} m_i r_i^2 \omega^2$$

$$K = \sum K_i = \frac{1}{2} \underbrace{\sum_i m_i r_i^2}_{I} \omega^2 = \frac{1}{2} I \omega^2$$

$$m \Leftrightarrow I$$

- Small red curved arrow pointing to the boxed printed formula $K_{\text{rot}} = \frac{1}{2}I\omega^2$.

---

## Slide 24: Inertimoment

- **Legeme bestående af punktmasser:**
  $$I = \sum_{i} m_i r_i^2$$

- **Legeme med ikke-konstant densitet:**
  $$I = \int_{V} \rho(\vec{r}) r_{\perp}^2 \, dV$$

- **Legeme med konstant densitet:**
  $$I = \frac{M}{V} \int_{V} r_{\perp}^2 \, dV$$

[Diagram: Irregular 3D translucent green solid rotating about a straight axis (curved red rotation arrow at top). A small cubic volume element $dV$ lies at perpendicular distance $r_{\perp}$ (thick black arrow forming a right angle with the axis) from the rotation axis.]

---

## Slide 25: Vevox Quiz — Håndvægt med to punktmasser (Question)

*(Vevox Question slide — ID: 150-367-695)*

En håndvægt beskrives som to punktmasser $m$ adskilt fra hinanden med afstanden $2L$. Hvad er inertimomentet om aksen A?

[Diagram: Two equal point masses $m$ connected by a horizontal rod of total length $2L$. A vertical dashed rotation axis labeled `A` passes perpendicularly through the midpoint of the rod, at distance $L$ from each mass $m$. Below the diagram: $I = \sum_{i=1}^{n} m_i r_i^2$.]

- **A.** $mL^2$ *(0%)*
- **B.** $\frac{1}{2} m L^2$ *(0%)*
- **C.** $2 m L^2$ *(0%)*
- **E.** $4 m L^2$ *(0%; option letter D is omitted on the slide)*

**Handwritten Notes:**
- Red bracket under the left distance $L$, red circle around the bottom label `A`, and small red arrow next to $I = \sum_{i=1}^{n} m_i r_i^2$.

---

## Slide 26: Vevox Quiz — Håndvægt med to punktmasser (Results)

*(Vevox Preparing Results slide — 61 responses)*

En håndvægt beskrives som to punktmasser $m$ adskilt fra hinanden med afstanden $2L$. Hvad er inertimomentet om aksen A?

- **A.** $mL^2$ — **1.64%**
- **B.** $\frac{1}{2} m L^2$ — **0%**
- **C.** $2 m L^2$ — **91.8%** *(Marked correct with red checkmark)*
- **E.** $4 m L^2$ — **6.56%**

**Handwritten Notes:**
- Red arrows pointing to both masses $m$, red underline under $L$ (right) and under $r_i^2$ in $I = \sum_{i=1}^{n} m_i r_i^2$.
- Calculation in red ink:
  $$I = m \cdot L^2 + m \cdot L^2 = \underline{\underline{2 m L^2}}$$

---

## Slide 27: Vevox Quiz — Tre rotationsakser på en stang (Question)

*(Vevox Question slide — ID: 150-367-695)*

To objekter, hver med masser $m$ er forbundet med en tynd, masseløs stang. Tre forskellige lodrette akser kan vælges (a), (b), og (c). Hvilke af de tre skitserede systemer har det største inertimoment?

[Diagram: Three configurations of two blue spheres of mass $m$ joined by a horizontal thin massless rod of total length $r$, with a vertical dashed rotation axis and red rotation arrow:
- **(a):** Axis passes through the midpoint, at distances $\frac{1}{2}r$ and $\frac{1}{2}r$ from the two masses.
- **(b):** Axis passes at distance $\frac{1}{5}r$ from the left mass and $\frac{4}{5}r$ from the right mass.
- **(c):** Axis passes directly through the left mass (distance $0$), at distance $r$ from the right mass.
Below the diagram: $I = \sum_{i=1}^{n} m_i r_i^2$.]

- **(a)** *(0%)*
- **(b)** *(0%)*
- **(c)** *(0%)*

---

## Slide 28: Vevox Quiz — Tre rotationsakser på en stang (Results)

*(Vevox Preparing Results slide — 57 responses)*

To objekter, hver med masser $m$ er forbundet med en tynd, masseløs stang. Tre forskellige lodrette akser kan vælges (a), (b), og (c). Hvilke af de tre skitserede systemer har det største inertimoment?

- **(a)** — **7.02%**
- **(b)** — **10.53%**
- **(c)** — **82.46%** *(Marked correct with red checkmark)*

**Handwritten Notes:**

Calculations in red ink:

$$I_a = m \cdot \left(\frac{1}{2}r\right)^2 + m\left(\frac{1}{2}r\right)^2 = \frac{1}{2}mr^2$$

$$I_b = m\left(\frac{r}{5}\right)^2 + m\left(\frac{4r}{5}\right)^2 = \frac{17}{25}mr^2$$

$$I_c = \underbrace{m(0 \cdot r)^2}_{0} + m r^2 = m r^2 \quad \checkmark$$

Key takeaway enclosed in large red square brackets:
- `masse er veldefineret`
- `Inertimoment afhænger af akse`

*(Small red arrows also point to the left mass $m$ in diagram (a) and the axis through the left mass in diagram (c).)*

---

## Slide 29: Inertimoment og rotationsakse

[Diagram: Three disks/masses $A$ (mass $m_A$), $B$ (mass $m_B$), and $C$ (mass $m_C$) connected by rigid massless rods forming a right triangle with a $90^\circ$ angle at vertex $C$. Horizontal leg $AC$ has length $r_1$, vertical leg $BC$ has length $r_3$, and hypotenuse $AB$ has length $r_2$. Handwritten red axes are overlaid: Axis A passes through mass $A$ perpendicular to the plane of the triangle (with curved rotation arrow labeled $\omega$); Axis B is a vertical red line passing straight through both $B$ and $C$ along leg $r_3$.]

**Handwritten Notes:**

**rotations akse A:**

$$I_A = \sum_i m_i r_i^2$$

$$= m_A \cdot \cancel{r_A^2}^{\to 0} + m_B \cdot r_2^2 + m_C \cdot r_1^2$$

$$= \underline{m_B} r_2^2 + \underline{m_C} r_1^2$$

**rotations akse B:**

$$I_B = m_A \cdot r_1^2$$

Given $m_A = m_B = m_C$ (denoted $m$), enclosed in red brackets:

$$\begin{bmatrix} I_A = m\left(r_2^2 + r_1^2\right) \\ I_B = m r_1^2 \end{bmatrix} \qquad I_A > I_B$$

---

## Slide 30: Beregning af inertimomenter: homogen stang

[Diagram: A thin homogeneous cylindrical rod of total mass $M$ and length $L$ lying along the $x$-axis. A vertical blue rotation axis (`Akse`, with curved rotation arrow) passes perpendicularly through the rod at origin $O$, located at distance $h$ from the left end and distance $L - h$ from the right end. A differential slice of thickness $dx$ and mass $dm$ is shaded at coordinate $x$. Handwritten red marks indicate a second vertical line across the rod, $dm$, and interval limits $-h$ and $L - h$.]

**Handwritten Notes:**

Linear mass density definitions (written to the right):
$$dm = \lambda \cdot dx, \qquad \frac{M}{L} = \lambda$$

Integration derivation (written on the left):

$$I = \int r_{\perp}^2 \, dm$$

$$= \int x^2 \cdot \frac{M}{L} \cdot dx$$

$$= \frac{M}{L} \int_{-h}^{L-h} x^2 \, dx = \frac{M}{3L} \left[ x^3 \right]_{-h}^{L-h}$$

$$= \frac{M}{3L} \left( (L - h)^3 - (-h)^3 \right) = \frac{M}{3L} \left( L^3 - 3L^2 h + 3 L h^2 - \cancel{h^3} - \cancel{(-h)^3} \right)$$

$$= \frac{M}{3L} \left( L^3 - \underline{3L^2 h} + \underline{3L h^2} \right)$$

Special cases (enclosed in large red square brackets):

- $h = 0$:
  $$I = \frac{M}{3\cancel{L}} \cdot L^{\cancel{3}} = \frac{ML^2}{3}$$
- $h = L$:
  $$I = \frac{ML^2}{3} \qquad \text{(arrow linking symmetry with } h = 0\text{)}$$
- $h = \frac{1}{2}L$:
  $$I = \underline{\frac{1}{12} ML^2}$$

---

## Slide 31: Inertimomenter

[Diagram: Full-size display of Figure 10.20 (*Values of rotational inertia for common shapes of objects*), identical to the 10-shape table on Slide 12:]

- Hoop about cylinder axis: $I = MR^2$
- Annular cylinder (or ring) about cylinder axis: $I = \frac{M}{2}(R_1^2 + R_2^2)$
- Solid cylinder (or disk) about cylinder axis: $I = \frac{MR^2}{2}$
- Solid cylinder (or disk) about central diameter: $I = \frac{MR^2}{4} + \frac{Ml^2}{12}$
- Thin rod about axis through center $\perp$ to length: $I = \frac{Ml^2}{12}$
- Thin rod about axis through one end $\perp$ to length: $I = \frac{Ml^2}{3}$
- Solid sphere about any diameter: $I = \frac{2MR^2}{5}$
- Thin spherical shell about any diameter: $I = \frac{2MR^2}{3}$
- Hoop about any diameter: $I = \frac{MR^2}{2}$
- Slab about $\perp$ axis through center: $I = \frac{M(a^2 + b^2)}{12}$

**Handwritten Notes:**
- Red arrows pointing to the two thin-rod entries:
  - Thin rod through center $\perp$ to length: vertical red axis line drawn through center, red underline under `12` in $I = \frac{Ml^2}{12}$, and red arrows on both sides.
  - Thin rod through one end $\perp$ to length: red mark at top of axis and red arrow pointing to $I = \frac{Ml^2}{3}$.

---

## Slide 32: Vevox Quiz — Centrifuge krans (Question)

*(Vevox Question slide — ID: 150-367-695)*

En centrifuge krans antages at være en hul cylinder med massen $M = 1\text{ kg}$, indre radius $5\text{ cm}$ og en ydre radius $6\text{ cm}$. Centrifugen rotere med $500\text{ omdrejninger/sekund}$. **Hvad er den kinetiske energi?**

[Diagram: (Top right) Cross-section of a thick circular ring rotating counterclockwise with angular speed $\omega$, labeled with inner radius $R_1 = 5\text{ cm}$ and outer radius $R_2 = 6\text{ cm}$. (Middle right) Green boxed formula $K = \frac{1}{2}I\omega^2$. (Bottom right) Textbook figure `(e) Hollow cylinder` showing a hollow cylinder of inner radius $R_1$ and outer radius $R_2$ rotating about its central axis with formula $I = \frac{1}{2}M(R_1^2 + R_2^2)$.]

- **A)** $2.7\text{ kJ}$ *(0%)*
- **B)** $15\text{ kJ}$ *(0%)*
- **C)** $30\text{ kJ}$ *(0%)*
- **D)** $42\text{ kJ}$ *(0%)*
- **E)** $78\text{ kJ}$ *(0%)*
- **F)** Ved ikke *(0%)*

**Handwritten Notes:**
- Red underline under `M=1kg` and red arrow pointing to the ring diagram.

---

## Slide 33: Vevox Quiz — Centrifuge krans (Results)

*(Vevox Preparing Results slide — 53 responses)*

En centrifuge krans antages at være en hul cylinder med massen $M = 1\text{ kg}$, indre radius $5\text{ cm}$ og en ydre radius $6\text{ cm}$. Centrifugen rotere med $500\text{ omdrejninger/sekund}$. **Hvad er den kinetiske energi?**

- **A)** $2.7\text{ kJ}$ — **3.77%**
- **B)** $15\text{ kJ}$ — **77.36%** *(Marked correct with red checkmark)*
- **C)** $30\text{ kJ}$ — **5.66%**
- **D)** $42\text{ kJ}$ — **5.66%**
- **E)** $78\text{ kJ}$ — **3.77%**
- **F)** Ved ikke — **3.77%**

**Handwritten Notes:**
- Red underline under `500 omdrejninger/sekund`; red underlines/arrows on $K$, $I$, and $\omega^2$ in $K = \frac{1}{2}I\omega^2$ and on $I$ in $I = \frac{1}{2}M(R_1^2 + R_2^2)$.
- Full calculation in red ink:

$$I = \frac{1}{2} \cdot 1\text{ kg} \left(0.05\text{ m}^2 + 0.06\text{ m}^2\right) = 0.0031\text{ kg}\cdot\text{m}^2$$

> **[Formula Verification Note]** The instructor omits parentheses around the radii when writing `0.05 m² + 0.06 m²`, but evaluates the squares numerically: $I = \frac{1}{2}(1\text{ kg})\left((0.05\text{ m})^2 + (0.06\text{ m})^2\right) = \frac{1}{2}(0.0025 + 0.0036)\text{ kg}\cdot\text{m}^2 = 0.00305\text{ kg}\cdot\text{m}^2 \approx 0.0031\text{ kg}\cdot\text{m}^2$.

$$\omega = 500 \frac{\cancel{\text{omd.}}}{\text{s}} \cdot 2\pi \frac{\text{rad}}{\cancel{\text{omd.}}} = 3141 \frac{\text{rad}}{\text{s}}$$

$$K = \frac{1}{2} \cdot 0.0031\text{ kg}\cdot\text{m}^2 \cdot \left(3141 \frac{\text{rad}}{\text{s}}\right)^2$$

$$= 1.5 \cdot 10^4\text{ J} = 15\text{ kJ}$$

---

## Slide 34: Fysik PG 10060 — Kursus evaluering

- **Din mulighed for at give konstruktiv feedback**
- Timer: `4 min`, `3 min`, `2 min`, `1 min`, `Time!`

[Diagram: Screenshots showing (1) DTU Learn navigation menu (`My Course` $\to$ `Course Evaluation`, highlighted with a red handwritten arrow) and (2) F25 course evaluation summary for `10060 Physics (Polytechnical Foundation) F25 (Alexander Tholstrup Bagger)` with 108 out of 1040 responses (10%). Bar chart for "1.1 The lecturer has given me a good overview of the academic content": Completely disagree 2/108, Disagree 4/108, Neutral 10/108, Agree 31/108, Completely agree 60/108. Right panel shows sample student feedback comments under "2.1 Do you have constructive feedback for the lecturer?".]

**Handwritten Notes:**
- Red arrows pointing to `Course Evaluation`, `Alexander Tholstrup Bagger`, and section `2.1` feedback comments.

---

## Slide 35: Break

- **Break**
- Countdown timer: `10 min`, `9 min`, `8 min`, `7 min`, `6 min`, `5 min`, `4 min`, `3 min`, `2 min`, `1 min`, `Time!`

---

## Slide 36: Et nyttigt begreb: Massemidpunkt

$$\mathbf{r}_{CM} = \frac{m_1 \mathbf{r}_1 + m_2 \mathbf{r}_2 + m_3 \mathbf{r}_3 + \cdots + m_N \mathbf{r}_N}{m_1 + m_2 + m_3 + \cdots + m_N} = \frac{\sum m_i \mathbf{r}_i}{\sum m_i}$$

Udtrykket ser lidt formidabelt ud, men i mange situationer med symmetri er resultatet simpelt:

- [Diagram (Top right): Three homogeneous objects (`Cube`, `Sphere`, `Cylinder`) each with a black dot at its geometric center labeled `Center of mass`. Caption: *"If a homogeneous object has a geometric center, that is where the center of mass is located."*]
- [Diagram (Middle right): A `Disk` and a `Donut` (torus) each with a vertical `Axis of symmetry`. Caption: *"If an object has an axis of symmetry, the center of mass lies along it. As in the case of the donut, the center of mass may not be within the object."*]
- [Diagram (Bottom right): Photograph of a high jumper executing a Fosbury flop arching backwards over the bar; a red `X cm` marker sits *below* the athlete's arched body and below the bar, showing the center of mass can lie outside the body.]

Og hvad kan det så bruges til:
- **Forsimplinger af inertimoment-beregninger!**

**Handwritten Notes:**
- Red arrows pointing to $m_i$, $\mathbf{r}_i$, and $\sum m_i$ in the $\mathbf{r}_{CM}$ formula.
- Red underline beneath `Forsimplinger af inertimoment-beregninger!`.
- Red sketches tracing the donut ring and the arch of the high jumper's body.

---

## Slide 37: Parallelaksesætningen

Boxed formula:

$$I_{\parallel} = I_{\text{cm}} + M d^2$$

- $I_{\text{cm}}$ = inertimomentet om en akse gennem massemidtpunktet
- $M$ = massen af objektet
- $d$ = afstanden fra massemidtpunktet til omdrejningsaksen

[Diagram: Irregular 2D body in the $xy$-plane with origin $O$ at the center of mass (`cm`). A parallel axis passes perpendicularly through point $P$ at coordinates $(a, b)$, at distance $d = \sqrt{a^2 + b^2}$ from $O$. A mass element $m_i$ lies at $(x_i, y_i)$, so its displacements from $P$ are $(x_i - a)$ horizontally and $(y_i - b)$ vertically.]

**Handwritten Notes:**

Full proof written in red ink on the left:

$$I_{\text{cm}} = \sum m_i r_i^2 = \sum m_i \left(x_i^2 + y_i^2\right)$$

$$I_P = \sum m_i \left((x_i - a)^2 + (y_i - b)^2\right)$$

$$= \sum m_i \left(\underline{x_i^2} + a^2 - 2 a x_i + \underline{y_i^2} + b^2 - 2 b y_i\right)$$

$$= I_{\text{cm}} + \sum m_i \left(a^2 - 2 a x_i + b^2 - 2 b y_i\right)$$

$$= I_{\text{cm}} + \underbrace{\sum m_i}_{M} a^2 - 2a \cancel{\sum m_i x_i}^{\to 0} + \underbrace{\sum m_i}_{M} b^2 - 2b \cancel{\sum m_i y_i}^{\to 0}$$

$$= I_{\text{cm}} + M\left(a^2 + b^2\right)$$

$$= I_{\text{cm}} + M d^2$$

Additional red annotations:
- Red arrow pointing to boxed $I_{\parallel} = I_{\text{cm}} + Md^2$ with label `opg 2`, and small arrow under $I_{\text{cm}}$.
- Red marks on the diagram highlighting origin $O$, $y_i$, $y_i - b$, $P$, and $m_i$.

---

## Slide 38: Vevox Quiz — Stang med kugle i enden (Question)

*(Vevox Question slide — ID: 150-367-695)*

Stang med kugle i enden. **Hvad er inertimomentet?**

[Diagram: (Top right) Horizontal thin rod of mass $M$ and length $L$ attached at its left end to a vertical rotation axis (with curved rotation arrow). Attached to the right end of the rod is a red sphere of mass $M$ and radius $R = \frac{L}{5}$ (touching the end of the rod, so its center is at distance $L + R = L + \frac{L}{5}$ from the axis). (Middle right) Boxed formula $I_{\parallel} = I_{\text{cm}} + Md^2$. (Bottom right) Two reference inertia figures: (1) `Thin rod about axis through one end ⊥ to length`: $I = \frac{Ml^2}{3}$; (2) `Thin spherical shell about any diameter`: $I = \frac{2MR^2}{3}$.]

- **A)** $1.2\,ML^2$ *(0%)*
- **B)** $1.8\,ML^2$ *(0%)*
- **C)** $2.0\,ML^2$ *(0%)*
- **D)** $2.2\,ML^2$ *(0%)*
- **E)** Ved ikke *(0%)*

**Handwritten Notes:**
- Red arrow pointing to $I_{\parallel} = I_{\text{cm}} + Md^2$; red `cm` written beneath $I$ in both reference figures on the bottom right.

---

## Slide 39: Vevox Quiz — Stang med kugle i enden (Results)

*(Vevox Preparing Results slide — 43 responses)*

Stang med kugle i enden. **Hvad er inertimomentet?**

- **A)** $1.2\,ML^2$ — **23.26%**
- **B)** $1.8\,ML^2$ — **44.19%** *(Marked correct with red checkmark)*
- **C)** $2.0\,ML^2$ — **13.95%**
- **D)** $2.2\,ML^2$ — **9.3%**
- **E)** Ved ikke — **9.3%**

**Handwritten Notes:**
- On the diagram: red dashed vertical axis drawn through the center of the sphere, distance $R$ marked inside the sphere, and underlines/arrows on $L$, $I_{\text{cm}}$, $d$, and the two reference formulas ($I = \frac{Ml^2}{3}$ and $I = \frac{2MR^2}{3}$).
- Calculation in red ink:

$$I = \frac{ML^2}{3} + \frac{2M}{3}\left(\frac{L}{5}\right)^2 + M\left(\overbrace{L + \frac{L}{5}}^{d}\right)^2$$

$$= \frac{1}{3} ML^2 + \frac{2}{125} ML^2 + \frac{36}{25} ML^2$$

$$= 1\frac{296}{375} ML^2 \approx 1.789 ML^2 \approx \underline{\underline{1.8\,ML^2}}$$

> **[Formula Verification Note]** There is a minor arithmetic slip in the second handwritten line: $\frac{2}{3}\left(\frac{1}{5}\right)^2 = \frac{2}{3 \cdot 25} = \frac{2}{75}$, not $\frac{2}{125}$. Using the exact term $\frac{2}{75}$ gives:
> $$I = \left(\frac{1}{3} + \frac{2}{75} + \frac{36}{25}\right)ML^2 = \left(\frac{25 + 2 + 108}{75}\right)ML^2 = \frac{135}{75}ML^2 = \frac{9}{5}ML^2 = 1.8\,ML^2 \text{ (exact).}$$
> Both give option **B) $1.8\,ML^2$**.

---

## Slide 40: Kinetisk energi af bevægende og roterende legeme

$$K = K_{\text{rot}} + K_{\text{trans}} = \frac{1}{2} I_{\text{cm}} \omega^2 + \frac{1}{2} M v_{\text{cm}}^2$$

[Diagram: Tossed rotating dumbbell following a parabolic trajectory (top left), decomposed below into pure rotation about the center of mass labeled $K_{\text{rot}} = \frac{1}{2}I_{\text{cm}}\omega^2$ plus pure parabolic translation of the center of mass labeled $K_{\text{trans}} = \frac{1}{2}Mv_{\text{cm}}^2$.]

**Handwritten Notes:**
- Red arrows pointing to the combined motion trajectory, the rotational decomposition, the translational decomposition, and the boxed total kinetic energy formula.

---

## Slide 41: Eksempel — Lod på trisse med masse

Bestem den fart $v$ loddet har når det rammer jorden.

$$I_{\text{cm}} = \frac{1}{2} M R^2$$

[Diagram: Two-panel sketch `(a)` and `(b)` of a pulley (solid disk of mass $M$ and radius $R$) mounted on a fixed horizontal axle, with a string wrapped around it supporting a hanging block of mass $m$:
- **(a) Initial state:** Block $m$ is held at rest at height $h$ above the ground. Energy bar chart shows $E = K + U$ with $K = 0$ and $U = E$.
- **(b) Final state:** Block $m$ reaches the ground with downward speed $v$ while the pulley rotates counterclockwise with angular speed $\omega$. Energy bar chart shows $E = K + U$ with $U = 0$ and $K = E$.]

**Handwritten Notes:**

**Energi bevarelse:**

$$K_{1,\text{trans}} + K_{1,\text{rot}} + U_1 + W = K_{2,\text{trans}} + K_{2,\text{rot}} + U_2$$

$$0 + 0 + mgh + 0 = \frac{1}{2} m v^2 + \frac{1}{2} \underline{I} \omega^2 + 0$$

$$mgh = \frac{1}{2} m \underline{v}^2 + \frac{1}{2} \cdot \frac{1}{2} M \cdot R^2 \underline{\omega}^2$$

No-slip condition (written on the right):
$$\text{GB} \qquad v = R \cdot \omega \iff \omega^2 = \left(\frac{v}{R}\right)^2$$

Continuing the derivation on the left:

$$mgh = \frac{1}{2} m v^2 + \frac{1}{4} M \cancel{R^2} \frac{v^2}{\cancel{R^2}}$$

$$= \left(\frac{1}{2} m + \frac{1}{4} M\right) v^2$$

$$\Rightarrow \quad v = \underline{\underline{\sqrt{\frac{mgh}{\left(\frac{1}{2} m + \frac{1}{4} M\right)}}}}$$

Limiting cases (written below center):

$$M \gg m \quad \Rightarrow \quad v \to 0$$

$$M \ll m \quad \Rightarrow \quad v \to \sqrt{2gh}$$

Reference note at bottom: `opg. 3, 4, 6`

*(Also on the diagram: red `0` marking the ground reference level, red arrows pointing to pulley $M$, block $m$, and final velocity $v$, and red underline under $I_{\text{cm}} = \frac{1}{2}MR^2$.)*

---

## Slide 42: Quiz — Racerløb mellem rullende kugler

En lille, let kugle og en stor, tung kugle ruller om kap ned af et skråplan. Begge er homogene. Hvilken kommer først ned?

[Diagram: Same inclined plane of height $h$ with rolling bodies lined up at the top edge as on Slide 13.]

- **A.** Den lille, lette kugle
- **B.** Den store, tunge kugle
- **C.** De kommer samtidig ned

**Handwritten Notes:**
- Vertical red line drawn to the left of options A, B, and C.

---

## Slide 43: Racerløb mellem rullende kugler (Derivation)

[Diagram: Same inclined plane of height $h$ in top right, plus a handwritten red side-view sketch in top left showing a ramp of height $h$ with a rolling sphere at position `(1)` at the top and position `(2)` at the bottom.]

**Handwritten Notes:**

Given relations (written on the right):

$$I_{\text{cm}} = \frac{2}{5} m R^2$$

$$v = R\omega \iff \omega^2 = \left(\frac{v}{R}\right)^2$$

**Energi bevarelse:**

$$\cancel{K_{1,\text{rot}}}^{0} + \cancel{K_{1,\text{trans}}}^{0} + U_1 = K_{2,\text{rot}} + K_{2,\text{trans}} + \cancel{U_2}^{0}$$

$$mgh = \frac{1}{2} \cdot \frac{2}{5} m R^2 \cdot \underline{\omega}^2 + \frac{1}{2} m \underline{v}^2$$

$$\cancel{m}gh = \cancel{\frac{1}{2}} \cdot \frac{2}{5} \cdot \cancel{m}\cancel{R^2} \cdot \frac{v^2}{\cancel{R^2}} + \cancel{\frac{1}{2}}\cancel{m} v^2$$

$$2gh = \frac{2}{5} v^2 + v^2 = \left(\frac{2}{5} + 1\right) v^2$$

$$\iff \quad v = \sqrt{\frac{2gh}{\frac{2}{5} + 1}}$$

Conclusion to the right of the formula:
- Arrow pointing to the result: `No mass`, `No R` `= Når ned sam tidigt` *(independent of mass $m$ and radius $R$, so both spheres reach the bottom at the same time — Option C).*

---

## Slide 44: Vevox Quiz — Racerløb mellem rullende legemer (Question)

*(Vevox Question slide — ID: 150-367-695)*

Racerløb mellem rullende legemer. Vi har nu en homogen, massiv kugle, en hul cylinder og en homogen, massiv cylinder som alle har samme radius. Cylinderne har samme længde.

[Diagram: Inclined plane of height $h$ with the various rolling shapes lined up at the top.]

- **A.** Den hule cylinder kommer først *(0%)*
- **B.** Den massive kugle kommer først *(0%)*
- **C.** Den massive cylinder kommer først *(0%)*
- **D.** De kommer samdigt ned *(0%)*

---

## Slide 45: Vevox Quiz — Racerløb mellem rullende legemer (Results)

*(Vevox Results slide — unanswered, 0% on all options)*

Racerløb mellem rullende legemer. Vi har nu en homogen, massiv kugle, en hul cylinder og en homogen, massiv cylinder som alle har samme radius. Cylinderne har samme længde.

- **A.** Den hule cylinder kommer først — **0%**
- **B.** Den massive kugle kommer først — **0%**
- **C.** Den massive cylinder kommer først — **0%**
- **D.** De kommer samdigt ned — **0%**

---

## Slide 46: Racerløb mellem rullende legemer

*(Workspace slide with title and the inclined plane of height $h$ diagram; no handwritten annotations.)*

[Diagram: Inclined plane of vertical height $h$ with rolling objects lined up at the top.]

---

## Slide 47: Vevox Quiz — Kabeludrulning fra tromle: Vinkelhastighed (Question)

*(Vevox Question slide — ID: 150-367-695)*

Kabeludrulning fra tromle. Et masseløst kabel er bundet om en cylinder med **masse 50 kg** og **diameter 0.120 m**, der roterer om en fikseret horizontal akse.

Der trækkes med en kraft **$F = 9.0\text{ N}$** så rebet rules **2.0 meter** ud. Rebet glider ikke af cylinderen.
**Hvad er vinkelhastigheden af cylinderen?**

[Diagram: Solid orange cylindrical drum of mass $50\text{ kg}$ and diameter $0.120\text{ m}$ mounted on a fixed horizontal axle supported by a gray stand. A horizontal cable unwinds from the top of the drum to the left, pulled by a red force arrow of $9.0\text{ N}$ over an unrolled length of $2.0\text{ m}$.]

Printed formula below diagram:

$$K_1 + U_1 + W_{\text{other}} = K_2 + U_2$$

- **a)** $\omega = 10\text{ rad/s}$ *(printed as `w = 10 rad/s`; 0%)*
- **b)** $\omega = 20\text{ rad/s}$ *(0%)*
- **c)** $\omega = 30\text{ rad/s}$ *(0%)*
- **d)** $\omega = 40\text{ rad/s}$ *(0%)*
- **e)** $\omega = 50\text{ rad/s}$ *(0%)*
- **f)** ved ikke *(0%)*

---

## Slide 48: Vevox Quiz — Kabeludrulning fra tromle: Vinkelhastighed (Results)

*(Vevox Results slide — unanswered, 0% on all options; identical problem statement, diagram, and formula $K_1 + U_1 + W_{\text{other}} = K_2 + U_2$ as Slide 47.)*

- **a)** $w = 10\text{ rad/s}$ — **0%**
- **b)** $w = 20\text{ rad/s}$ — **0%**
- **c)** $w = 30\text{ rad/s}$ — **0%**
- **d)** $w = 40\text{ rad/s}$ — **0%**
- **e)** $w = 50\text{ rad/s}$ — **0%**
- **f)** ved ikke — **0%**

---

## Slide 49: Vevox Quiz — Kabeludrulning fra tromle: Sluthastighed (Question)

*(Vevox Question slide — ID: 150-367-695)*

Kabeludrulning fra tromle. Et masseløst kabel er bundet om en cylinder med **masse 50 kg** og **diameter 0.120 m**, der roterer om en fikseret horizontal akse.

Der trækkes med en kraft **$F = 9.0\text{ N}$** så rebet rules **2.0 meter** ud. Rebet glider ikke af cylinderen.
**Hvad er sluthastigheden af rebet?**

[Diagram: Same unwinding drum diagram as Slide 47 ($M = 50\text{ kg}$, diameter $0.120\text{ m}$, pulling force $9.0\text{ N}$ over $2.0\text{ m}$).]

- **a)** $v = 10\text{ m/s}$ *(0%)*
- **b)** $v = 1.2\text{ m/s}$ *(0%)*
- **c)** $v = 1.4\text{ m/s}$ *(0%)*
- **d)** $v = 1.6\text{ m/s}$ *(0%)*
- **e)** $v = 1.8\text{ m/s}$ *(0%)*
- **f)** ved ikke *(0%)*

---

## Slide 50: Vevox Quiz — Kabeludrulning fra tromle: Sluthastighed (Results)

*(Vevox Results slide — unanswered, 0% on all options; identical problem statement and diagram as Slide 49.)*

- **a)** $v = 10\text{ m/s}$ — **0%**
- **b)** $v = 1.2\text{ m/s}$ — **0%**
- **c)** $v = 1.4\text{ m/s}$ — **0%**
- **d)** $v = 1.6\text{ m/s}$ — **0%**
- **e)** $v = 1.8\text{ m/s}$ — **0%**
- **f)** ved ikke — **0%**

---

## Slide 51: Opg. 2

*(Timer on left: `2 min`, `1 min`, `Time!`)*

**Problem 2.**
A thin, homogeneous cylinder has mass $M$ and radius $6R$. A hole with radius $R$ is drilled into the right side of the cylinder.

[Diagram: Cross-section of a large green solid circle (cylinder) of radius $6R$ with a black dot marking its center. Inside the right side of the circle, a smaller white circular hole of radius $R$ is cut out so that its rightmost edge is tangent to the outer circumference of the large cylinder (placing the hole's center at distance $6R - R = 5R$ to the right of the cylinder's center).]

What is the moment of inertia of the cylinder with the hole with respect to an axis perpendicular to the paper's plane and going through the center of the cylinder?

---

## Slide 52: Kursusoverblik & Gode studie vaner

### Kursusoverblik

Overblik over forårets forelæsninger, **foreløbig** plan:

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
- Uge 10: Stød Og Impulsbevarelse (Kap. 9)
- **Uge 11: Rotation 1 (Kap. 10)** *(highlighted in yellow)*
- Uge 12: Rotation 2 (Kap. 11)
- Uge 13: Energitema 1

Lærebogen er *University Physics* fra OpenStax, der er gratis tilgængelig på:
- `https://openstax.org/details/books/university-physics-volume-1`
- `https://openstax.org/details/books/university-physics-volume-2`

Link til boghandel:
- `https://polyteknisk.dk/home/dtu/soege_resultat?utf8=%E2%9C%93&q=10060&b=20&st=c&code=&exact_match=false`

### Gode studie vaner

- Læs kapitel inden forelæsning,
- Forelæsning
- Gruppe regning (lær af dine medstuderende)
- Færdiggør gruppe øvelser hjemme.

Repetition (3 gange) & øvelse er nøglen!
