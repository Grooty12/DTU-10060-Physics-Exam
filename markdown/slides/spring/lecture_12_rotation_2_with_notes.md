---
title: "Lecture 12: Rotation 2 (With Notes)"
source: "Slides/Lecture 12 - Rotation 2 - with notes - Copy-1.pdf"
category: "slides/spring"
language: "da"
pages: 42
topics:
  - "Rotation"
  - "Kraftmoment (Torque)"
  - "Newtons anden lov for rotation (Impulsmomentsætningen)"
  - "Ren rulning og geometrisk bånd"
  - "Impulsmoment (Angular Momentum)"
  - "Bevarelse af impulsmoment"
  - "Repetition af forårssemesterets formler"
  - "Eksamensinformation"
---

# Fysik PG 10060 — Forårs-forelæsning #12: Rotation 2 (Med Noter)

**Forelæser:** Alexander Bagger, Lektor, DTU Fysik

---

## Slide 1: Forside

*(Title / Cover slide)*

**Fysik PG 10060**  
**Forårs-forelæsning #12**  
*Rotation 2*

**Forelæser:**  
Alexander Bagger,  
Lektor, DTU Fysik

**Handwritten Notes:**
- **Med Noter** *(underlined in red)*

---

## Slide 2: Kursusoverblik & Dagens forelæsning

**Overblik over forårets forelæsninger, foreløbig plan:**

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
- Uge 11: Rotation 1 (Kap. 10)
- **Uge 12: Rotation 2 (Kap. 11)** *(highlighted in yellow)*
- Uge 13: Energitema 1

**Dagens forelæsning: Uge 12: Rotation 2**

[Diagram: Photograph of a cyclist riding a bicycle along a suburban street, illustrating rolling wheels and rotational dynamics.]

- Kraftmoment
- Newtons anden lov for rotation
- Impulsmoment
- Eksamens info / Q&A

**Handwritten Notes:**
- Red arrow pointing to `Uge 12: Rotation 2 (Kap. 11)` and red underline + tick on `Energitema 1`.
- Red underlines under `Kraftmoment` and `Impulsmoment`.
- Below `Eksamens info / Q&A`: `1, 2, 3 -> 7 -> (4, 5, 6)` *(with `7` underlined)*.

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

$$\frac{dv}{dt} = a \Rightarrow \quad v(t) = \int_{0}^{t} a(t)\,dt + v_0$$

$$\frac{dx}{dt} = v \Rightarrow \quad x(t) = \int_{0}^{t} v(t)\,dt + x_0$$

### Frit fald acceleration

$$v = v_0 - gt \quad (\text{positive upward})$$

$$y = y_0 + v_0 t - \frac{1}{2}gt^2 \quad (\text{positive upward})$$

---

## Slide 4: Repetition (Kinematik 2D): Relevante formler

### Projektilbevægelse (skrå kast)

**Affyring/Landing Horizontal:**

- **Tid:**
  $$T_{\text{tof}} = \frac{2v_0 \sin(\theta_0)}{g}$$
- **Bane ligning:**
  $$y = \tan(\theta_0)x - \left[\frac{g}{2v_0^2 \cos^2(\theta)}\right]x^2$$
- **Højeste punkt:**
  $$y = \frac{(v_0 \sin(\theta))^2}{2g}$$
- **Længde:**
  $$R = \frac{v_0^2 \sin(2\theta_0)}{g}$$

**Generelt:**

$$x(t) = v_{0x}t$$

$$y(t) = v_{0y}t - \frac{1}{2}gt^2$$

$$v_x(t) = v_{0x}$$

$$v_y(t) = v_{0y} - gt$$

$$v_y^2 = v_{0y}^2 - 2g(y - y_0)$$

$$v^2 = v_0^2 - 2g(y - y_0)$$

$$y(x) = y_0 + \tan(\theta)x - \frac{g}{2v_0^2 \cos^2(\theta)}x^2$$

[Diagram: Vertical black arrow pointing upward labeled $y$, paired with a green downward arrow labeled $g$ indicating gravitational acceleration in the $-y$ direction.]

### Cirkel bevægelse

$$v = \frac{2\pi r}{T}$$

$$a_c = \frac{v^2}{r}$$

$$a_T = \frac{d|\vec{v}|}{dt}$$

### Relativ bevægelse

$$\vec{v}_{PS} = \vec{v}_{PS'} + \vec{v}_{S'S}$$

$$\vec{a}_{PS} = \vec{a}_{PS'} + \vec{a}_{S'S}$$

### Trigonometriske formler

---

## Slide 5: Repetition (Usikkerhed): Relevante formler

### Angivelse af usikkerhed

- $x$: bedste bud på størrelse
- $\delta x$: usikkerhed, positiv størrelse
- $x \pm \delta x$: absolut usikkerhed
- $\dfrac{\delta x}{|x|}$: relativ usikkerhed

### Måleserie

- Standardafgivelsen er $\delta x = \sqrt{\frac{\sum(\bar{x} - x_i)^2}{N - 1}}$ (målingerne er en stikprøve)
- Usikkerheden på gennemsnittet, $\bar{x}$, er $\delta \bar{x} = \frac{\delta x}{\sqrt{N}}$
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

- Uafhængige usikkerheder:
  $$z \pm \delta z = x \pm y \pm \sqrt{\delta x^2 + \delta y^2}$$
- Afhængige usikkerheder:
  $$z \pm \delta z = x \pm y \pm \delta x + \delta y$$

> **[Formula Verification Note]** For afhængige usikkerheder ved $z = x \pm y$ er usikkerheden $\delta z = \delta x + \delta y$, så med parenteser skrives $z \pm \delta z = (x \pm y) \pm (\delta x + \delta y)$.

**Beregn $z = x \cdot y$:**

- Uafhængige usikkerheder (relativ):
  $$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta x}{|x|}\right)^2}$$

> **[Formula Verification Note]** The slide contains a typo in the second term inside the square root ($\frac{\delta x}{|x|}$ is repeated instead of $\frac{\delta y}{|y|}$). The verified relative uncertainty formula for independent variables in $z = x \cdot y$ is:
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
- $\alpha = \lambda / \tau^2 = l/(l/g)$ (acceleration)

### Dimensionsmatricen

**Model:** $t = f(m, g, h, k)$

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

### Newtons love

- **N1:**
  $$\sum F = 0 \Longrightarrow v = \text{konstant}$$
- **N2:**
  $$\sum F = ma$$
- **N3:**
  $$\vec{F}_{AB} = -\vec{F}_{BA}$$

### Fem vigtige kræfter i mekanik

[Diagram: Five small mechanical force illustrations:
1. **Tyngdekraft**: Orange block with downward force arrow $\vec{w}$, equation $\vec{w} = \vec{F}_g = m\vec{g}$.
2. **Normalkraft**: Block on a horizontal surface with upward perpendicular arrow $\vec{n}$, and block on an inclined plane with arrow $\vec{n}$ perpendicular to the incline.
3. **Snorkraft**: Hand pulling a string attached to a block on a surface, tension arrow $\vec{T}$ pointing along the string up-left.
4. **Gnidningskraft**: Block on a horizontal surface with upward normal force $\vec{n}$ and horizontal friction force $\vec{f}$ pointing left opposing motion.
5. **Fjederkraft**: Block attached to a horizontal coiled spring anchored to a wall bracket on the left.]

Enheden for kraft: $\text{N} = \text{kg}\cdot\text{m/s}^2$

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

- **Arbejdssætningen:** Det **totale** arbejde udført af **alle** kræfter er lig ændringen i kinetisk energi:
  $$W_{\text{tot}} = \Delta K = K_2 - K_1, \qquad K = \frac{1}{2}mv^2$$

- **Effekt af en konstant kraft for en retlinet bevægelse:**
  $$P = \frac{\Delta W}{\Delta t} = Fv$$

- **Bevarelse af mekanisk energi:**
  $$\frac{1}{2}mv_1^2 + mgy_1 + \frac{1}{2}kx_1^2 = \frac{1}{2}mv_2^2 + mgy_2 + \frac{1}{2}kx_2^2$$

- **Den udvidet energi sætning:**
  $$K_1 + U_1 + W_{\text{andre}} = K_2 + U_2$$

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

- **(2) Energibevarelsen** *(for 1D elastisk stød)*:
  $$v_{B2} - v_{A2} = -(v_{B1} - v_{A1})$$

### 3 forskellige typer af kollisioner

1. **Elastisk kollision**
   - Impulsbevarelse
   - Bevarelse af kinetisk energi
   - [Diagram: Two spheres $A$ and $B$ approach with $\vec{v}_{A1}$ right and $\vec{v}_{B1}$ left, collide, and rebound apart with $\vec{v}_{A2}$ left and $\vec{v}_{B2}$ right.]

2. **Uelastisk kollision**
   - Impulsbevarelse
   - [Diagram: Two spheres $A$ and $B$ approach with $\vec{v}_{A1}$ and $\vec{v}_{B1}$, collide, and separate with smaller speeds $\vec{v}_{A2}$ and $\vec{v}_{B2}$.]

3. **Fuldstændig uelastisk kollision** *(Note: an orange stray text label "Elastisk" appears inside this box on the original slide.)*
   - Impulsbevarelse
   - De to legemer har fælles hastighed før eller efter stødet.
   - [Diagram: Two spheres $A$ and $B$ approach with $\vec{v}_{A1}$ and $\vec{v}_{B1}$, collide, and stick together moving with common final velocity $\vec{v}_2$.]

---

## Slide 12: Repetition (Rotation 1): Relevante formler

- **Rotationsenergi:**
  $$K_{\text{rot}} = \frac{1}{2}I\omega^2$$

- **Kinetisk energi af bevægende og roterende legeme:**
  $$K = K_{\text{rot}} + K_{\text{trans}} = \frac{1}{2}I_{\text{cm}}\omega^2 + \frac{1}{2}Mv_{\text{cm}}^2$$
  $\text{cm} = \text{center of mass}$

- **Energi bevarelse:**
  $$K_{1,\text{trans}} + K_{1,\text{rot}} + U_1 + W_{\text{other}} = K_{2,\text{trans}} + K_{2,\text{rot}} + U_2$$

- **Parallelaksesætningen:**
  $$I_{\parallel} = I_{\text{cm}} + Md^2$$

### Inertimomenter (Figure 10.20: Values of rotational inertia for common shapes of objects)

[Diagram: Standard textbook table of 10 rigid bodies showing rotation axes and dimensions $R, R_1, R_2, l, a, b$.]

| Object & Axis | Moment of Inertia |
| :--- | :--- |
| Hoop about cylinder axis (radius $R$) | $I = MR^2$ |
| Annular cylinder (or ring) about cylinder axis (radii $R_1, R_2$) | $I = \frac{M}{2}(R_1^2 + R_2^2)$ |
| Solid cylinder (or disk) about cylinder axis (radius $R$, length $l$) | $I = \frac{MR^2}{2}$ |
| Solid cylinder (or disk) about central diameter (radius $R$, length $l$) | $I = \frac{MR^2}{4} + \frac{Ml^2}{12}$ |
| Thin rod about axis through center $\perp$ to length (length $l$) | $I = \frac{Ml^2}{12}$ |
| Thin rod about axis through one end $\perp$ to length (length $l$) | $I = \frac{Ml^2}{3}$ |
| Solid sphere about any diameter (diameter $2R$) | $I = \frac{2MR^2}{5}$ |
| Thin spherical shell about any diameter (diameter $2R$) | $I = \frac{2MR^2}{3}$ |
| Hoop about any diameter (radius $R$) | $I = \frac{MR^2}{2}$ |
| Slab about $\perp$ axis through center (sides $a, b$) | $I = \frac{M(a^2 + b^2)}{12}$ |

**Handwritten Notes:**
- Red underline under $I$ in $K_{\text{rot}} = \frac{1}{2}I\omega^2$.
- Red underline under $I_{\text{cm}}$ in $K = K_{\text{rot}} + K_{\text{trans}} = \frac{1}{2}I_{\text{cm}}\omega^2 + \frac{1}{2}Mv_{\text{cm}}^2$.

---

## Slide 13: Relevante formler: Rotation 2

### Kraftmoment

$$\vec{\tau} = \vec{R} \times \vec{F}$$

### Newtons anden lov for rotation (impulsmomentsætningen IMS)

$$I_{\text{cm}}\alpha = \sum \tau_{\text{cm}}, \qquad M\vec{a}_{\text{cm}} = \sum \vec{F}_{\text{ydre}}$$

### Geometrisk bånd (Ren rulning)

$$x_{\text{cm}} = R\theta, \qquad v_{\text{cm}} = R\omega, \qquad a_{\text{cm}} = R\alpha$$

### Generelt

$$\omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} = \frac{d^2\theta}{dt^2}$$

### Impulsmoment (vinkel moment)

$$\vec{L} = \vec{R} \times \vec{p} = R_\perp p$$

$$L = I\omega$$

### Bevarelse af Impulsmoment

$$\sum \tau = 0 \Rightarrow \frac{dL}{dt} = 0 \Rightarrow L = l_1 + l_2 + \cdots = \text{konstant}$$

**Eksempel:**

$$I_1\omega_1 = I_2\omega_2$$

**Handwritten Notes:**
- Left side (Kraftmoment & IMS):
  - Labeled `(1)` next to $\vec{\tau} = \vec{R} \times \vec{F}$ (with $\vec{\tau}$, $\vec{R}$, $\vec{F}$ underlined).
  - Labeled `(2)` and red box around $I_{\text{cm}}\alpha = \sum \tau_{\text{cm}}$ (with arrows pointing to $I_{\text{cm}}$ and $\alpha$).
  - Labeled `(3)`:
    $$\vec{R} \times \vec{F} = I_{\text{cm}}\alpha$$
  - Red arrows next to `Geometrisk bånd` and `(Ren rulning):`, and red underlines under $x_{\text{cm}} = R\theta$, $v_{\text{cm}} = R\omega$, $a_{\text{cm}} = R\alpha$.
- Right side (Impulsmoment):
  - Red underline under `Impulsmoment` in both section titles.
  - Labeled `(1)` next to $\vec{L} = \vec{R} \times \vec{p} = R_\perp p$ and `(2)` next to $L = I\omega$.
  - Labeled `(3)`:
    $$\vec{R} \times \vec{p} = I\omega$$
  - Red underline under $I_1$ and small `R` annotation under $I_2$ in $I_1\omega_1 = I_2\omega_2$.

---

## Slide 14: Den centrale ide

Bevægelsen opdeles i:
1. bevægelsen af massemidtpunkt
2. rotationen om massemidtpunkt

[Diagram: Top shows a dumbbell/baton tossed in a parabolic trajectory (dashed blue curve) while simultaneously rotating. Bottom decomposes this motion into a sum of two parts:
- Left ("Rotation om MM"): dumbbell rotating purely around its center of mass, with curved rotation arrows.
- Plus (`+`)
- Right ("Bevægelse af MM"): dumbbell translating without rotation along the same parabolic center-of-mass trajectory.]

- **Rotation af MM:**
  $$I_{\text{cm}}\alpha = \sum \tau_{\text{cm}}$$

- **Bevægelse af MM:**
  $$M\vec{a}_{\text{cm}} = \sum \vec{F}_{\text{ydre}}$$

---

## Slide 15: Rotation af *stift* legeme om *fast* akse

$$\omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} = \frac{d^2\theta}{dt^2}$$

$$v = r\omega, \qquad a = r\alpha$$

| Kategori | Translation | Rotation |
| :--- | :--- | :--- |
| **Kinematik** | $x(t)$ | $\theta(t)$ |
| **Kinematik** | $v(t)$ | $\omega(t)$ |
| **Kinematik** | $a(t)$ | $\alpha(t)$ |
| **Kinematik / Inertimål** | $m$ | $I$ |
| **Kinetisk energi** | $K = \frac{1}{2}mv^2$ | $K = \frac{1}{2}I\omega^2$ |
| **Dynamik** | $F = ma$ | $\tau = I\alpha$ |

---

## Slide 16: Kraftmoment

[Diagram (top right): A wrench gripping a nut centered at pivot point $O$. Three forces are shown acting on the wrench handle: $\vec{F}_a$ applied close to $O$ perpendicular to the handle, $\vec{F}_b$ applied at the far end of the handle perpendicular to the handle, and $\vec{F}_c$ applied at the far end directed along the handle straight toward $O$.]

[Diagram (bottom right): Photograph of a bicycle rear wheel cassette with a wrench/lockring tool inserted at the hub, with a zoomed-in inset of the lockring showing the torque specification `LOCK ▶ 40 N·m` and a small red curved arrow showing tightening rotation.]

**Handwritten Notes:**

[Diagram (handwritten sketch, top left): Red pivot dot at bottom left with position vector $\vec{r}$ pointing up-right to the point of application. Force vector $\vec{F}$ points up-left from the tip of $\vec{r}$, making angle $\theta$ with the line of $\vec{r}$. The component perpendicular to $\vec{r}$ is bracketed and labeled $F_\perp$.]

$$F_\perp = F\sin\theta$$

$$\tau = r \cdot F_\perp = r \cdot F \cdot \sin\theta$$

$$\tau = r \cdot F \cdot \sin\theta$$

$$|\vec{A} \times \vec{B}| = |\vec{A}| \cdot |\vec{B}| \cdot \sin\theta$$

*(Curved red arrow connects $\tau = r \cdot F \cdot \sin\theta$ to the vector cross-product form below:)*

$$\vec{\tau} = \vec{r} \times \vec{F}$$

---

## Slide 17: Quiz (Vevox) — Største kraftmoment

**Vevox Question** (ID: 167-668-886)

De fire kræfter på figuren har alle samme størrelse: $F_1 = F_2 = F_3 = F_4$.

Hvilken kraft giver det største kraftmoment med hensyn til punktet $O$?

[Diagram: A horizontal reference line with pivot point $O$ (orange dot) on the right. Four equal-magnitude red force vectors act on points to the left of $O$:
- $F_1$ acts at the farthest point left of $O$, pointing straight upward ($\perp$ to the line).
- $F_2$ acts at the same farthest point left of $O$, pointing horizontally right directly toward $O$.
- $F_3$ acts at a closer point left of $O$, pointing straight upward ($\perp$ to the line).
- $F_4$ acts at the same closer point as $F_3$, pointing diagonally down-right at an oblique angle.]

- A. $F_1$
- B. $F_2$
- C. $F_3$
- D. $F_4$
- E. Ved ikke

---

## Slide 18: Quiz Results (Vevox) — Største kraftmoment

**Vevox Results** (57 responses):
- **A. $F_1$ — 91.23%** *(Correct — marked with red checkmark)*
- B. $F_2$ — 1.75%
- C. $F_3$ — 3.51%
- D. $F_4$ — 3.51%
- E. Ved ikke — 0%

**Handwritten Notes:**
- Red checkmark next to **A. $F_1$**.
- On the diagram: red right-angle marks at $F_1$ and $F_3$, horizontal lever-arm segments drawn from $O$ to $F_1$ (longer) and $F_3$ (shorter), a red loop emphasizing $F_1$, a red underline under $F_3$, and a vertical drop/arc on $F_4$ showing its smaller perpendicular component compared to $F_3$.

---

## Slide 19: Kraftmomentets retning

Bestem kraftmomentets retning ved hjælp af højrehåndsreglen:

Højreskrue *fra* **$r$** *til* **$F$**

[Diagram (left): Photograph of a right hand demonstrating the cross product $\vec{\tau} = \vec{r} \times \vec{F}$: thumb along $\vec{r}$ (blue), index finger along $\vec{F}$ (green) with angle $\theta$ between them, middle finger along $\vec{\tau}$ (red).]

[Diagram (right, two cases):
- Top: Wrench extending left from a vertical screw ($\vec{r}$ points left), force $\vec{F}$ (red dot, `ud af tavlen`) pushes out of the page at the handle end, turning the screw counterclockwise (viewed from above); right-hand curl gives thumb pointing upward along $\vec{\tau}$.
- Bottom: Wrench extending right from the screw ($\vec{r}$ points right), force $\vec{F}$ (red dot, `ud af tavlen`) pushes out of the page at the handle end, turning the screw clockwise (viewed from above); right-hand curl gives thumb pointing downward along $\vec{\tau}$.]

**Handwritten Notes:**

$$\vec{\tau} = \vec{R} \times \vec{F}$$

---

## Slide 20: Kraftmomentet og vinkelacceleration

**Kraftmoment og dets størrelse:**

$$\vec{\tau} = \vec{R} \times \vec{F} \qquad |\vec{\tau}| = |\vec{R}||\vec{F}|\sin\phi$$

Bestem kraftmomentets retning ved hjælp af højrehåndsreglen:

**Newtons anden lov for rotation (impulsmomentsætningen IMS):**

$$\sum \vec{\tau} = I\vec{\alpha}$$

[Diagram (top right): 3D coordinate system $(x, y, z)$ with origin $O$. Position vector $\vec{r}$ lies in the $xy$-plane to a point where force $\vec{F}$ acts at angle $\phi$ to the extension of $\vec{r}$, with perpendicular component $F\sin\phi$. Torque vector $\vec{\tau}$ points along the $+z$-axis.]

[Diagram (bottom right): Right-hand rule diagram showing fingers curling from vector $\vec{A}$ to vector $\vec{B}$ with thumb pointing upward along $\vec{C} = \vec{A} \times \vec{B}$.]

**Handwritten Notes:**
- Red underline under $\vec{\tau} = \vec{R} \times \vec{F}$.
- Red box around $\sum \vec{\tau} = I\vec{\alpha}$ with red underlines under $I$ and $\vec{\alpha}$.

---

## Slide 21: Kraftmoment og vinkelacceleration (Udledning)

[Diagram (right): Arbitrary 3D rigid body rotating about a fixed vertical rotation axis (`Rotationsakse`, $z$-axis) with origin $O$ and coordinate axes $x, y, z$. A mass element $m_1$ at position vector $\vec{r}$ moves along a blue circular path of perpendicular radius $r_1$ around the $z$-axis. Force components acting on $m_1$ are shown: $F_{1z}$ (parallel to $z$, underlined in red), $F_{1,\text{tan}}$ (tangent to the circle, circled in red, with red right-angle mark to $r_1$), and $F_{1,\text{rad}}$ (radially outward, underlined in red). A red curved arrow above $z$ indicates the direction of rotation.]

**Handwritten Notes:**

Derivation of $\sum \tau_i = I\alpha$:

$$\checkmark \; \sum \tau_i = I\alpha \; ?$$

Using Newton's 2nd law (`N2`) for the tangential component on particle $1$:

$$F_{1,\text{tan}} = m_1 \cdot a_{1,\text{tan}}$$

Multiplying both sides by $r_1$:

$$\underbrace{r_1 \cdot F_{1,\text{tan}}}_{\tau} = r_1 \cdot m_1 \cdot a_{1,\text{tan}}$$

Using the geometric constraint (`GB`, *geometrisk bånd*) boxed at the right:

$$a = r \cdot \alpha$$

Substituting $a_{1,\text{tan}} = r_1 \cdot \alpha$:

$$= r_1 \cdot m_1 \cdot r_1 \cdot \alpha$$

$$= (r_1^2 \cdot m_1) \cdot \alpha$$

Summing over all particles $i$ in the rigid body:

$$\sum \tau = \underbrace{\sum r_i^2 m_i}_{I} \cdot \alpha$$

$$\sum \tau = I \cdot \alpha$$

---

## Slide 22: Eksempel — Kraftmoment og kabel om trisse

**Eksempel:** Kraftmoment og kabel om trisse

Bestem vinkelaccelerationen

[Diagram (top right): A solid cylinder (`Massiv cylinder`) of mass $M$ and radius $R$ mounted on a fixed central horizontal axle (red dot at center). A cable wrapped around the cylinder is pulled horizontally to the left from the top edge with pulling force `Trækkraft` $F$. Handwritten red annotation with arrow to the cylinder: $I = \frac{1}{2}M \cdot R^2$.]

**Handwritten Notes:**

[Diagram (handwritten FBD, bottom right): Forces acting on the cylinder — gravity $Mg$ pointing straight down from the center, axle normal force $\vec{n}$ pointing up-right from the center, and pulling force $F$ pointing left at perpendicular distance $R$ above the center (with right-angle mark).]

Torques about the axle (gravity and normal force pass through the axle, so their torques vanish):

$$\tau_t = 0, \qquad \tau_n = 0, \qquad \tau_F = R \cdot F$$

System of equations:

$$\begin{bmatrix} \tau = I\alpha \\ \tau = r \cdot F \end{bmatrix}$$

Equating and substituting $I = \frac{1}{2}M R^2$ and $r = R$:

$$\frac{1}{2}M \cdot R^{\cancel{2}} \cdot \alpha = \cancel{R} \cdot F$$

Boxed answer:

$$\alpha = \frac{2F}{M \cdot R}$$

---

## Slide 23: Eksempel — Acceleration af lod i trisse (to legemer)

**Eksempel:** Acceleration af lod i trisse (to legemer)

Bestem accelerationen og farten af loddet efter stykket $h$ *(red underlines under `accelerationen`, `farten`, `h`)*.

[Diagram (right): A solid cylindrical pulley of mass $M$ and radius $R$ (annotated $I = \frac{1}{2}MR^2$) mounted on a fixed horizontal axle. A massless rope is wrapped around the pulley and hangs down from the left edge to a suspended block of mass $m$, located a vertical distance $h$ above the ground. Handwritten red FBD annotations:
- On the pulley: upward normal force $N$, downward gravity $Mg$, and downward string tension $S$ at the left edge at perpendicular lever arm $R$ (red right-angle mark).
- On the block: upward string tension $S$ and downward gravity $mg$.
- Coordinate axis arrow pointing downward labeled $y^+$.]

**Handwritten Notes:**

Newton's 2nd law (`N2`) for the hanging block (downward positive):

$$m \cdot a = mg - S \qquad (1)$$

Newton's 2nd law for rotation of the pulley:

$$I \cdot \alpha = \tau = S \cdot R$$

$$\frac{1}{2} \cdot M \cdot R^{\cancel{2}} \cdot \alpha = S \cdot \cancel{R}$$

Geometric constraint (`GB`, boxed):

$$\alpha \cdot R = a \Longleftrightarrow \alpha = \frac{a}{R}$$

Substituting $\alpha = \frac{a}{R}$:

$$\frac{1}{2} M \cancel{R} \frac{a}{\cancel{R}} = S$$

Substituting $S = \frac{1}{2}Ma$ into equation $(1)$:

$$m \cdot a = mg - \frac{1}{2}M \cdot a \Longleftrightarrow a\left(m + \frac{1}{2}M\right) = mg$$

Boxed acceleration:

$$a = \frac{mg}{m + \frac{1}{2}M}$$

Using constant-acceleration kinematics to find the speed $v$ after falling distance $h$ from rest ($v_0 = 0$):

$$v^2 = \cancel{v_0^2}^{\,0} + 2a \cdot h \Longrightarrow$$

Boxed final speed:

$$v = \sqrt{\frac{2mgh}{m + \frac{1}{2}M}}$$

---

## Slide 24: Quiz (Vevox) — Yo-Yo trukket opad

**Vevox Question** (ID: 167-668-886)

En Yo-Yo placeres på en horisontal flade som vist. Der er tilstrækkelig gnidning til at sikre at Yo-Yo'en ruller uden at glide. Hvis snoren trækkes med en kraft $F$ opad vil:

[Diagram: Side view of a Yo-Yo resting on a horizontal surface, consisting of a larger orange outer disk and a smaller concentric red inner axle/hub. A string unwinds vertically upward from the right side of the inner red hub, pulled straight upward by a red force arrow labeled $F$.]

- A. Yo-Yo'en rulle til højre
- B. Yo-Yo'en rulle til venstre
- C. Yo-Yo'en forblive i hvile.
- D. Svaret afhænger af, hvor stor trækkraften $F$ er i forhold til gnidningskraften.

---

## Slide 25: Quiz Results (Vevox) — Yo-Yo trukket opad

**Vevox Results** (49 responses):
- A. Yo-Yo'en rulle til højre — 6.12%
- **B. Yo-Yo'en rulle til venstre — 87.76%** *(Correct — verified on Slide 28: $\theta = 0^\circ$ gives negative $\alpha$, rolling left)*
- C. Yo-Yo'en forblive i hvile. — 0%
- D. Svaret afhænger af, hvor stor trækkraften $F$ er i forhold til gnidningskraften. — 6.12%

---

## Slide 26: Quiz (Vevox) — Yo-Yo trukket mod højre

**Vevox Question** (ID: 167-668-886)

En Yo-Yo placeres på en horisontal flade som vist. Der er tilstrækkelig gnidning til at sikre at Yo-Yo'en ruller uden at glide. Hvis snoren trækkes med en kraft $F$ mod højre vil:

[Diagram: Same Yo-Yo resting on a horizontal surface. The string unwinds horizontally to the right from the bottom of the inner red hub, pulled straight to the right by a red force arrow labeled $F$.]

- A. Yo-Yo'en rulle til højre.
- B. Yo-Yo'en rulle til venstre.
- C. Yo-Yo'en forblive i hvile
- D. Svaret afhænger af hvor stor trækkraften $F$ er i forhold til gnidningskraften

---

## Slide 27: Quiz Results (Vevox) — Yo-Yo trukket mod højre

**Vevox Results** (50 responses):
- **A. Yo-Yo'en rulle til højre. — 5.88%** *(Correct — proved on Slide 28: $\theta = 90^\circ$ gives $\sin 90^\circ - r/R > 0$, so positive $\alpha$, rolling right)*
- B. Yo-Yo'en rulle til venstre. — 56.86%
- C. Yo-Yo'en forblive i hvile — 17.65%
- D. Svaret afhænger af hvor stor trækkraften $F$ er i forhold til gnidningskraften — 19.61%

---

## Slide 28: Yo-Yo, der trækkes

[Diagram (top right): Yo-Yo of outer radius $R$ and inner axle radius $r$ resting on a horizontal surface. A string unwinds from the lower-right side of the inner hub and is pulled by force $\vec{F}$ at angle $\theta$ measured clockwise from the vertical dashed line (so $\theta = 0^\circ$ is straight up and $\theta = 90^\circ$ is horizontal to the right). Handwritten red annotations on the diagram:
- Coordinate system at top center: $+y$ upward, $+x$ to the right, clockwise rotation labeled $+$.
- Forces: normal force $n$ pointing upward, gravity $Mg$ pointing downward, static friction $f_s$ pointing left at the ground contact point, pulling force $\vec{F}$ tangent to the inner radius $r$ (perpendicular lever arm $r$ shown with right-angle mark).
- Example dimensions written to the right: $R = 13\text{ cm}$, $r = 9\text{ cm}$.]

**Handwritten Notes:**

Heading (boxed): **Fortegn $\alpha$**

Horizontal Newton's 2nd law `N2 (x)`:

$$Ma = F\sin\theta - f_s$$

Rotational equation about center of mass (clockwise positive):

$$I\alpha = \tau = R \cdot f_s - r \cdot F \Longleftrightarrow f_s = \frac{I\alpha + r \cdot F}{R}$$

Geometric constraint (`GB`, boxed):

$$a = R \cdot \alpha$$

Substituting $a = R\alpha$ and $f_s$ into `N2 (x)`:

$$M \cdot R \cdot \alpha = F\sin\theta - f_s = F\sin\theta - \frac{I\alpha}{R} - \frac{r \cdot F}{R}$$

Collecting $\alpha$ terms:

$$\left(M \cdot R + \frac{I}{R}\right)\alpha = F \cdot \sin\theta - \frac{r \cdot F}{R}$$

$$\alpha = \underbrace{\frac{F}{\left(M \cdot R + \frac{I}{R}\right)}}_{(+)} \cdot \underbrace{\left(\sin\theta - \frac{r}{R}\right)}_{\text{afhænger af } \theta, R, r}$$

Finding the critical angle where $\alpha = 0$:

$$\sin\theta - \frac{r}{R} = 0 \Longleftrightarrow \theta = \sin^{-1}\left(\frac{r}{R}\right) \approx 44^\circ \quad \left(\text{for } r = 9\text{ cm}, R = 13\text{ cm}\right)$$

Special cases (with two small Yo-Yo sketches on the right):
- Pull straight up ($\theta = 0$): **Negativ** ($\alpha < 0$, rolls left)
- Pull horizontally right ($\theta = 90^\circ$): **positiv** ($\alpha > 0$, rolls right)

Sign check with $r/R = 9/13$:
- $\theta = 90^\circ$: $\sin 90^\circ - \frac{9}{13} = 1 - \frac{9}{13} > 0 \;\to\;$ **positiv** *(written as `sin 90 = 1 - 9/13 > positiv`)*
- $\theta = 0^\circ$: $\sin 0^\circ - \frac{9}{13} = 0 - \frac{9}{13} < 0 \;\to\;$ **negativ** *(written as `sin 0 = 0 - 9/13 < negativ`)*

---

## Slide 29: Break

**Break**

10 min / 9 min / 8 min / 7 min / 6 min / 5 min / 4 min / 3 min / 2 min / 1 min / Time!

---

## Slide 30: Kraftmoment og impulsmoment

### Kraft $\to$ kraftmoment

$$\vec{\tau} = \vec{r} \times \vec{F}$$

[Diagram (top left): Right-hand rule photo with thumb along $\vec{r}$ (blue), index finger along $\vec{F}$ (green, angle $\theta$), middle finger along $\vec{\tau}$ (red).]

[Diagram (top right): 3D axes $(x, y, z)$ with origin $O$. Position vector $\vec{r}$ goes from $O$ to point $P$ in the $xy$-plane; force $\vec{F}$ acts at $P$ at angle $\phi$ to the extension of $\vec{r}$. Torque $\vec{\tau} = \vec{r} \times \vec{F}$ points upward along $+z$.]

### Impuls $\to$ impulsmoment

$$\vec{L} = \vec{r} \times \vec{p} = \vec{r} \times m\vec{v}$$

[Diagram (bottom left): Right-hand rule photo with thumb along $\vec{r}$ (blue), index finger along $\vec{p}$ (green, angle $\theta$), middle finger along $\vec{L}$ (red).]

[Diagram (bottom right): 3D axes $(x, y, z)$ with origin $O$. Position vector $\vec{r}$ goes from $O$ to mass $m$ in the $xy$-plane with linear momentum $\vec{p}$ at angle $\phi$ to the extension of $\vec{r}$. Angular momentum $\vec{L} = \vec{r} \times \vec{p}$ points upward along $+z$.]

---

## Slide 31: Quiz (Vevox) — Retning af impulsmoment

**Vevox Question** (ID: 167-668-886)

Hvilke af disse 4 impulser/bevægelsesmængder $P$ producere et impulsmoment omkring $O$ der peger ud af tavlen?

[Diagram (top right): Horizontal line with reference point $O$ (orange dot) on the right. Four red momentum vectors are shown to the left of $O$:
- $\vec{P}_1$ acts at the farthest point left of $O$, pointing straight upward.
- $\vec{P}_2$ acts at the same farthest point left of $O$, pointing horizontally right directly toward $O$.
- $\vec{P}_3$ acts at a closer point left of $O$, pointing straight upward.
- $\vec{P}_4$ acts at the same closer point as $\vec{P}_3$, pointing diagonally down-right.]

[Diagram (bottom right): Right-hand rule photo showing $\vec{r}$ (thumb, blue), $\vec{p}$ (index finger, green), $\vec{L}$ (middle finger, red).]

$\vec{r} = \text{FRA omdrejningspunktet TIL angrebspunktet}$

- A. P1
- B. P2
- C. P3
- D. P4
- E. No idea..

---

## Slide 32: Quiz Results (Vevox) — Retning af impulsmoment

**Vevox Results** (42 responses):
- A. P1 — 61.9%
- B. P2 — 0%
- C. P3 — 11.9%
- **D. P4 — 23.81%** *(Correct: $\vec{r}$ points left from $O$ to the point of application, so $\vec{r} \times \vec{P}_4$ points out of the board, whereas $\vec{r} \times \vec{P}_1$ and $\vec{r} \times \vec{P}_3$ point into the board and $\vec{r} \times \vec{P}_2 = \vec{0}$.)*
- E. No idea.. — 2.38%

**Handwritten Notes:**
- Formula written in red: $\vec{L} = \vec{r} \times \vec{p}$
- Red text (underlined): `Check quiz`
- Red brackets/arrows on the diagram showing $\vec{r}$ pointing left from $O$ to the application points of $P_1$ and $P_3/P_4$.
- Red parentheses highlighting `(` $r = \text{FRA omdrejningspunktet TIL angrebspunktet}$ `)`.
- Red dots/marks next to A, C, and D during discussion.

---

## Slide 33: Sammenhæng mellem kraftmoment og impulsmoment

**Handwritten Notes:**

Top left (bracketed definitions):

$$\begin{bmatrix} \vec{\tau} = \vec{r} \times \vec{F} \\ \vec{L} = \vec{r} \times \vec{p} \end{bmatrix}$$

Top right:

$$\vec{\tau} = \vec{r} \times \vec{F} = \vec{r} \times m\vec{a} = \vec{r} \times \underbrace{m\frac{d\vec{v}}{dt}}_{\frac{d\vec{p}}{dt}} = \vec{r} \times \frac{d\vec{p}}{dt}$$

Middle (product rule for cross product, transcribed verbatim from handwriting):

$$\frac{d}{dt}(\vec{A} \times \vec{B}) = \underbrace{\frac{d\vec{A}}{dt}}_{0} \cdot \vec{B} \times \vec{A} \frac{d\vec{B}}{dt}$$

*(Note: arrow from `0` points to the first term, because for $\vec{A} = \vec{r}$ and $\vec{B} = \vec{p}$, $\frac{d\vec{r}}{dt} \times \vec{p} = \vec{v} \times m\vec{v} = \vec{0}$.)*

> **[Formula Verification Note]** The handwritten product rule on the slide accidentally writes a dot and a cross in place of the cross products and plus sign. The exact verified product rule for differentiating a vector cross product is:
> $$\frac{d}{dt}(\vec{A} \times \vec{B}) = \frac{d\vec{A}}{dt} \times \vec{B} + \vec{A} \times \frac{d\vec{B}}{dt}$$
> Applied to $\vec{L} = \vec{r} \times \vec{p}$, this gives $\frac{d\vec{L}}{dt} = \frac{d\vec{r}}{dt} \times \vec{p} + \vec{r} \times \frac{d\vec{p}}{dt} = (\vec{v} \times m\vec{v}) + \vec{r} \times \vec{F} = \vec{0} + \vec{\tau} = \vec{\tau}$.

Bottom:

$$\vec{\tau} = \frac{d}{dt}\underbrace{(\vec{r} \times \vec{p})}_{\vec{L}} \Longrightarrow \frac{dL}{dt} = \tau$$

And for zero net torque:

$$\tau = 0 \implies L = \text{konstant}$$

---

## Slide 34: Kraftmoment og impulsmoment

**Generelt:**

$$\frac{d\vec{L}}{dt} = \sum \vec{\tau}_{\text{ext}} \quad \Longleftrightarrow \quad \text{Dette er rotations-ækvivalenten til Newtons anden lov:} \quad \frac{d\vec{p}}{dt} = \frac{m\,d\vec{v}}{dt} = m\vec{a} = \sum \vec{F}_{\text{ext}}$$

- $\sum \vec{\tau}_{\text{ext}}$ og $\vec{L}$ skal måles i forhold til samme origo.
- Dette gælder for ethvert origo, som sidder i et inertialsystem.

---

## Slide 35: Impulsmoment for en partikel

- Impulsmomentvektoren $\vec{L} = \vec{r} \times \vec{p} = \vec{r} \times m\vec{v}$ står vinkelret på figuren.
- Størrelsen:
  $$L = mvr\sin 90^\circ = mvr$$

[Diagram (right): 2D coordinate system $(x, y)$ with origin $O$ at the center of a dashed circular orbit. A particle of mass $m$ on the circle has position vector $\vec{r}$ from $O$ and tangent velocity vector $\vec{v}$ perpendicular to $\vec{r}$ (counterclockwise motion).]

**Impulsmomentbevarelse:**

$$\frac{d\vec{L}}{dt} = 0$$

En partikel under en jævn cirkelbevægelse har **konstant impulsmoment** omkring aksen gennem centrum for cirklen, men impulsen $\vec{p}$ ændrer sig hele tiden!

$$\frac{d\vec{L}}{dt} = 0 \Longleftrightarrow \tau = 0, \quad \text{så der er ingen ændring af cirkelbevægelsen}$$

---

## Slide 36: Quiz (Vevox) — Skøjteløberen

**Vevox Question** (ID: 167-668-886)

Skøjteløberen trækker armene ind mens han roterer på isen.  
Hvad sker der med:
- $\rightarrow$ Hans impulsmoment, $L$?
- $\rightarrow$ Hans kinetiske energi, $K$?

[Diagram (right): Two illustrations of a figure skater spinning on ice — left: arms outstretched horizontally (larger moment of inertia); right: arms crossed tightly against chest (smaller moment of inertia, spinning faster with motion blur).]

- A. $L$ og $K$ øges begge
- B. $L$ er konstant, $K$ øges
- C. $L$ øges, $K$ er konstant
- D. Både $L$ og $K$ er konstante

---

## Slide 37: Quiz Results (Vevox) — Skøjteløberen

**Vevox Results** (51 responses):
- A. $L$ og $K$ øges begge — 3.92%
- **B. $L$ er konstant, $K$ øges — 52.94%** *(Correct — marked with red checkmark and `K øges` underlined)*
- C. $L$ øges, $K$ er konstant — 29.41%
- D. Både $L$ og $K$ er konstante — 13.73%

**Handwritten Notes:**

- Red horizontal bar above the left skater's extended arm indicating larger radius / moment of inertia $I_1$.
- Under the left skater (arms out):
  $$L_1 = I_1 \omega_1, \qquad K_1 = \frac{1}{2} I_1 \cdot \omega_1^2$$
- Under the right skater (arms in):
  $$L_2 = I_2 \cdot \omega_2, \qquad K_2 = \frac{1}{2} I_2 \omega_2^2$$
- Derivation (bottom):
  - Conservation of angular momentum (boxed):
    $$L_1 = L_2, \qquad I_1\omega_1 = I_2 \cdot \omega_2 \implies \omega_2 = \frac{I_1}{I_2} \cdot \omega_1$$
    *(Note: instructor wrote `=` rather than `=>` before $\omega_2 = \frac{I_1}{I_2}\cdot \omega_1$.)*
  - Substituting $\omega_2$ into $K_2$:
    $$K_2 = \frac{1}{2}I_2 \cdot \left(\frac{I_1}{I_2} \cdot \omega_1\right)^2 = \frac{1}{2}\cancel{I_2}\frac{I_1^2}{I_2^{\cancel{2}}} \cdot \omega_1^2$$
    $$K_2 = \frac{I_1}{I_2} \cdot \underbrace{\frac{1}{2}I_1 \cdot \omega_1^2}_{K_1} = \frac{I_1}{I_2} \cdot K_1$$
  - Since pulling the arms in decreases the moment of inertia ($I_2 < I_1 \Rightarrow \frac{I_1}{I_2} > 1$), the kinetic energy increases ($K_2 > K_1$).

---

## Slide 38: Bevarelse af impulsmoment

**Bevarelse af impulsmoment:**

$$\sum \tau = 0 \Rightarrow \frac{dL}{dt} = 0 \Rightarrow L = l_1 + l_2 + \cdots = \text{konstant}$$

**Eksempel:**

$$I_1\omega_1 = I_2\omega_2$$

[Diagram (right): Still frame from a playground video showing a child sitting on a spinning pole/seat while an adult prepares to spin it, illustrating conservation of angular momentum as the child leans in/out.]

---

## Slide 39: Eksempel — Bevarelse af vinkel moment

**Eksempel:** Bevarelse af vinkel moment

[Diagram (right, two states — OpenStax *University Physics Vol. 1*, Example 11.9):
- Left (labeled `i` in red): A horizontal bullet (`2.0 g` in red) moving at `500 m/s` (green arrow) travels tangent to the edge of a stationary solid disk mounted on a vertical axis $A\text{--}A'$. The disk has radius $R$ (red annotation: `0.5`, i.e., $R = 0.5\text{ m}$), and a red dot marks the impact point on the rim at distance $r = R$.
- Right (labeled `f` in red): After the bullet embeds in the rim of the disk, the disk (red annotation: $M = 3.2\text{ kg}$, red `I`) and embedded bullet rotate together counterclockwise around axis $A\text{--}A'$ with angular velocity $\omega$ (red `w`).]

**Handwritten Notes:**

- Top left: `opg 5 og 6`
- Top right: `eksempel 11.9 bog` *(with `11.9` underlined)*
- Conservation of angular momentum (boxed and underlined):
  $$\rightarrow \; L_i = L_f$$
- Initial and final angular momentum (bracketed):
  $$\begin{bmatrix} L_i = p \cdot R = m \cdot v \cdot R \\ L_f = I \cdot \omega_f \end{bmatrix}$$
- Moment of inertia of bullet (point mass at rim) + solid disk (arrow from circled $I$):
  $$I = m \cdot R^2 + \frac{1}{2}M \cdot R^2$$
- Solving for $\omega_f$:
  $$mvR = \left(m \cdot R^2 + \frac{1}{2}M \cdot R^2\right)\omega_f$$
  $$\Longleftrightarrow \omega_f = \frac{mvR}{\left(mR^2 + \frac{1}{2}MR^2\right)} = 1.2\text{ rad/s}$$
  *(Final answer $1.2\text{ rad/s}$ double-underlined; verified with $m = 2.0\times 10^{-3}\text{ kg}$, $v = 500\text{ m/s}$, $M = 3.2\text{ kg}$, $R = 0.5\text{ m}$ giving $\omega_f = \frac{0.5}{0.4005} \approx 1.25 \approx 1.2\text{ rad/s}$.)*

---

## Slide 40: Eksempel — Person springer og griber fat i stang

**Opgavetekst:**

En person med massen $m$ springer fra en forhøjning med vandret starthastighed, $v_0$. Når personen (der i opgaven regnes for en partikel) er faldet højden $H$ griber personen fat i det nederste punkt på en tynd, homogen, lodret hængende stang. Efterfølgende er personen fastholdt for enden af stangen. Den lodrette stang har massen $M$ og længden $l$. Stangen er fastgjort til en vandret rotationsakse. Stangen kan rotere friktionsløst omkring aksen. I figuren nedenfor er vist både start- og slutsituation.

[Diagram (bottom left): A person on a rectangular platform jumps horizontally to the right with initial velocity $\vec{v}_0$, following a parabolic trajectory downward through vertical height $H$ to grab the bottom end of a thin uniform rod of mass $M$ and length $l$ pivoted at its top end (red dot at pivot). The rod+person then swings upward to the right until the bottom end reaches a maximum height $h$ above the lowest point (dashed horizontal reference line labeled `0` in red; rod center of mass marked with a red dot halfway along the rod).]

**Spørgsmål:**
- a) Hvad er farten af personen umiddelbart før han griber fat i stangen?
- b) Hvad er personens impulsmoment med hensyn til stangens ophængningspunkt umiddelbart før vedkommende griber fat i stangen.
- c) Hvad er stangens vinkelhastighed, $\omega$, lige efter personen har grebet fast i stangen?

Nu antages det at svaret på c) er en kendt størrelse, $\omega_0$.

- d) Hvor højt, $h$, svinger personen op sammen med stangen, før den står stille *(printed twice: "står stille står stille")* første gang?

**Handwritten Notes:**

- **a)** `fart`:
  $$|v| = \sqrt{v_x^2 + v_y^2} = \sqrt{v_0^2 + 2gH} \qquad (\text{boxed})$$
  Supporting calculation for $v_y$:
  $$v_y^2 = 2gH + \cancel{v_{y0}^2}^{\,0}$$

- **b)** Initial angular momentum about the pivot:
  $$\vec{L}_i = \vec{r} \times \vec{p} = m(\vec{r} \times \vec{v})$$
  With $\vec{r} = \begin{pmatrix} 0 \\ -l \end{pmatrix}$ and $\vec{v} = \begin{pmatrix} v_0 \\ v_y \end{pmatrix}$:
  $$\vec{r} \times \vec{v} = 0 \cdot v_y - (-l \cdot v_0) = l \cdot v_0$$
  Boxed answer:
  $$L_i = mlv_0$$

- **c)** Conservation of angular momentum during the collision (red arrow pointing to question c):
  $$L_i = L_f \implies mlv_0 = I \cdot \omega$$
  Total moment of inertia about the pivot (thin rod about one end + point mass $m$ at distance $l$):
  $$I = \frac{1}{3}Ml^2 + ml^2 \Longrightarrow mlv_0 = \left(\frac{1}{3}Ml^2 + ml^2\right)\omega$$
  Boxed answer:
  $$\Longleftrightarrow \omega = \frac{mlv_0}{\frac{1}{3}Ml^2 + ml^2}$$

- **d)** Conservation of mechanical energy (`EB`, *energibevarelse*) after catching the rod:
  $$K_{\text{rot}} = U \Longleftrightarrow \frac{1}{2}\left(\frac{1}{3}Ml^2 + ml^2\right)\omega^2 = mgh + Mg\frac{h}{2} = \left(mg + \frac{Mg}{2}\right)h$$
  Boxed answer:
  $$h = \frac{\frac{1}{2}\left(\frac{1}{3}Ml^2 + ml^2\right)\omega^2}{\left(mg + \frac{Mg}{2}\right)}$$
  *(Note: The problem prompt denotes the angular velocity from part c as $\omega_0$, while the handwritten solution writes $\omega$; substituting $\omega = \omega_0$ gives $h$ in terms of $\omega_0$. The center of mass of the uniform rod rises by $h/2$ when its bottom end rises by $h$.)*

---

## Slide 41: Eksamensinfo & Python-installation

**Python før eksamen:**
- Forud for de kommende eksamener skal I sikre jer, at I har en **funktionel Python-installation** på deres computer inden eksamensdagen.
- Hvis de studerende oplever problemer med installationen eller konfigurationen af Python, kan de få hjælp ved at møde op i **Python-supporten i bygning 302**.

**DTU Learn — Exam (10060 Physics (Polytechnical Foundation), Spring):**

[Diagram: Screenshot of the DTU Learn course page for 10060 Physics (Polytechnical Foundation), showing the `Exam` tab selected in the left navigation sidebar (listing `Exam_Physics_(PF)_Summer_2024`) and the exam policy text on the right.]

- Three components contribute to the final grade. Four lab reports (20%), a 2-hour test in the May exam period (20%), and the final written four-hour exam in December (60%). There is only one final grade.
- If you take the re-exam for the winter exam, you have to sign up for 10062 (10060 is the summer test for the current cohort). Results from the summer test and lab reports are automatically transferred. They are not transferred to a later attempt.
- There is only a re-exam for the final exam. It is not possible to redo experiments and the two-hour test, except by taking the whole course all over.

---

## Slide 42: Kursusoverblik & Gode studie vaner

**Overblik over forårets forelæsninger, foreløbig plan:**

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
- Uge 11: Rotation 1 (Kap. 10)
- **Uge 12: Rotation 2 (Kap. 11)** *(highlighted in yellow)*
- Uge 13: Energitema 1

**Lærebog og links:**
- Lærebogen er *University Physics* fra OpenStax, der er gratis tilgængelig på:
  - `https://openstax.org/details/books/university-physics-volume-1`
  - `https://openstax.org/details/books/university-physics-volume-2`
- Link til boghandel:
  - `https://polyteknisk.dk/home/dtu/soege_resultat?utf8=%E2%9C%93&q=10060&b=20&st=c&code=&exact_match=false`

**Gode studie vaner:**
- Læs kapitel inden forelæsning,
- Forelæsning
- Gruppe regning (lær af dine medstuderende)
- Færdiggør gruppe øvelser hjemme.

Repetition (3 gange) & øvelse er nøglen!
