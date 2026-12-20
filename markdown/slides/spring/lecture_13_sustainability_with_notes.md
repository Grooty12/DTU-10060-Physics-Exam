---
title: "Fysik 1 10060 — Forårs-forelæsning #13: Energitema 1 / Sustainability (Med Noter)"
source: "Slides/10060_F2024_Lecture13_Sustainability - with notes.pdf"
category: "slides/spring"
language: "da/en"
pages: 56
topics:
  - "Course Review (Kinematics 1D/2D, Uncertainty, Experiments, Newton's Laws, Forces, Equations of Motion, Energy Conservation, Momentum & Collisions, Rotation)"
  - "World Energy Consumption & Power Scales"
  - "Renewable Energy & Energy Storage Timescales"
  - "Flywheels (Svinghjul)"
  - "Rotational Kinetic Energy"
  - "Material Stress, Strain, and Tensile Strength"
  - "Hoop Stress Derivation & Volumetric/Specific Energy Density Limits"
  - "Energy Density Comparison (Flywheels, Batteries/Power Banks, Chemical Energy / Mars Bar)"
  - "Fusion Energy & JET Flywheels"
---

# Fysik 1 10060 — Forårs-forelæsning #13: Energitema 1 (Med Noter)

**Forelæser:** Alexander Bagger, Adjunkt, DTU Fysik

---

## Slide 1: Forside — Fysik 1 10060, Forårs-forelæsning #13

*(Title / Cover slide)*

- **Kursus:** Fysik 1 10060
- **Forårs-forelæsning #13**
- **Tema:** *Energitema 1*
- **Forelæser:** Alexander Bagger, Adjunk [sic: Adjunkt], DTU Fysik

**Handwritten Notes:**
- `Med Noter` (underlined in red).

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
- Uge 12: Rotation 2 (Kap. 11)
- **Uge 13: Energitema 1** *(highlighted in yellow)*

**Dagens forelæsning — Uge 13: Energitema:**

[Diagram: Black-and-white historical photograph of a large industrial steel flywheel connected to a steam engine inside a factory hall.]

- The scales of world energy
- Energy Storage
- Flywheel (svinghjul)
  - Kinetic energy
  - Stress/strain
  - Limitations

---

## Slide 3: Repetition (Kinematik 1D): Relevante formler

**Konstant acceleration**

| Equation | Contains |
| :--- | :--- |
| $v = v_0 + a t$ | $v, a, t$; no $x$ |
| $x = x_0 + \frac{1}{2}(v_0 + v) t$ | $x, v, t$; no $a$ |
| $x = x_0 + v_0 t + \frac{1}{2} a t^2$ | $x, a, t$; no $v$ |
| $v^2 = v_0^2 + 2 a (x - x_0)$ | $x, v, a$; no $t$ |

**General acceleration**

$$\frac{dv}{dt} = a \Rightarrow v(t) = \int_{0}^{t} a(t)\,dt + v_0$$

$$\frac{dx}{dt} = v \Rightarrow x(t) = \int_{0}^{t} v(t)\,dt + x_0$$

**Frit fald acceleration**

$$v = v_0 - g t \quad (\text{positive upward})$$

$$y = y_0 + v_0 t - \frac{1}{2} g t^2 \quad (\text{positive upward})$$

---

## Slide 4: Repetition (Kinematik 2D): Relevante formler

### Projektilbevægelse (skrå kast)

**Affyring / Landing Horizontal:**

- **Tid:**
  $$T_{\text{tof}} = \frac{2 v_0 \sin(\theta_0)}{g}$$
- **Bane ligning:**
  $$y = \tan(\theta_0) x - \left[\frac{g}{2 v_0^2 \cos^2(\theta)}\right] x^2$$
- **Højeste punkt:**
  $$y = \frac{(v_0 \sin(\theta))^2}{2 g}$$
- **Længde:**
  $$R = \frac{v_0^2 \sin(2\theta_0)}{g}$$

[Diagram: Vertical coordinate axis $y$ pointing upward (black arrow) alongside a downward green arrow labeled $g$ for gravitational acceleration.]

**Generelt:**

$$x(t) = v_{0x} t$$

$$y(t) = v_{0y} t - \frac{1}{2} g t^2$$

$$v_x(t) = v_{0x}$$

$$v_y(t) = v_{0y} - g t$$

$$v_y^2 = v_{0y}^2 - 2 g (y - y_0)$$

$$v^2 = v_0^2 - 2 g (y - y_0)$$

$$y(x) = y_0 + \tan(\theta) x - \frac{g}{2 v_0^2 \cos^2(\theta)} x^2$$

### Cirkel bevægelse

$$v = \frac{2\pi r}{T}$$

$$a_c = \frac{v^2}{r}$$

$$a_T = \frac{d|\mathbf{v}|}{dt}$$

### Relativ bevægelse

$$\mathbf{v}_{PS} = \mathbf{v}_{PS'} + \mathbf{v}_{S'S}$$

$$\mathbf{a}_{PS} = \mathbf{a}_{PS'} + \mathbf{a}_{S'S}$$

### Trigonometriske formler

*(Section header only)*

---

## Slide 5: Repetition (Usikkerhed): Relevante formler

### Angivelse af usikkerhed

- $x$: bedste bud på størrelse
- $\delta x$: usikkerhed, positiv størrelse
- $x \pm \delta x$: absolut usikkerhed
- $\frac{\delta x}{|x|}$: relativ usikkerhed

### Måleserie

- Standardafgivelsen [sic: standardafvigelsen] er:
  $$\delta x = \sqrt{\frac{\sum (\bar{x} - x_i)^2}{N - 1}} \quad (\text{målingerne er en stikprøve})$$
- Usikkerheden på gennemsnittet, $\bar{x}$, er:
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

> **[Formula Verification Note]** For dependent uncertainties in $z = x \pm y$, parentheses are intended around the combined uncertainty: $z \pm \delta z = (x \pm y) \pm (\delta x + \delta y)$, i.e., $\delta z = \delta x + \delta y$.

**Beregn $z = x \cdot y$:**

- Uafhængige usikkerheder (relativ):
  $$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta x}{|x|}\right)^2}$$
- Afhængige usikkerheder (relativ):
  $$\frac{\delta z}{|z|} = \frac{\delta x}{|x|} + \frac{\delta y}{|y|}$$

> **[Formula Verification Note]** The slide contains a typo in the independent relative uncertainty formula for $z = x \cdot y$ (repeating $\delta x / |x|$ twice). The standard verified formula is:
> $$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta y}{|y|}\right)^2}$$

**Fejlophobningsloven:**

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
- $\alpha = \lambda / \tau^2 = l / (l/g)$ (acceleration)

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
  $$\frac{v_2}{v_1} = F\left(\frac{a x}{v_1^2}\right)$$

---

## Slide 7: Repetition (Newtons love): Relevante formler

### Newtons love

- **N1:**
  $$\sum F = 0 \Longrightarrow v = \text{konstant}$$
- **N2:**
  $$\sum F = m a$$
- **N3:**
  $$\overrightarrow{F_{AB}} = -\overrightarrow{F_{BA}}$$

### Fem vigtige kræfter i mekanik

[Diagram: Five free-body / mechanical force illustrations:]
1. **Tyngdekraft:** Orange block with downward force arrow $\vec{w}$, labeled $\vec{w} = \vec{F}_g = m\vec{g}$.
2. **Normalkraft:** Two orange blocks—one on a horizontal surface with upward normal vector $\vec{n}$, and one on an inclined plane with $\vec{n}$ pointing perpendicular to the incline.
3. **Snorkraft:** Orange block on a horizontal surface pulled upward-left by a hand via a string, with tension vector $\vec{T}$ along the string.
4. **Gnidningskraft:** Orange block on a horizontal surface with upward normal vector $\vec{n}$ and horizontal friction vector $\vec{f}$ opposing motion (pointing left).
5. **Fjederkraft:** Horizontal coil spring anchored to a wall bracket on the left and attached to a block on a horizontal surface on the right.

Enheden for kraft: $\text{N} = \text{kg}\cdot\text{m/s}^2$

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
- **Rundt object [sic] der falder i et medium (drag) — Stokes' law:**
  $$F_s = 6 \pi r \eta v$$

### Cirkel bevægelse

$$\vec{r} = (x, y) = (r \cos\theta, r \sin\theta)$$

$$r = \sqrt{x^2 + y^2}$$

$$\theta = \tan^{-1}\left(\frac{y}{x}\right)$$

$$\omega = \frac{d\theta}{dt}$$

$$v = r \omega$$

$$\frac{d\omega}{dt} = \alpha$$

$$a_t = \frac{dv}{dt} = r \alpha \quad \text{Bemærk: } a_t = 0 \text{ ved cirkelbevægelse med konstant fart!}$$

$$a_c = v \omega = r \omega^2 = \frac{v^2}{r}$$

$$v = \frac{\text{omkreds}}{\text{periode}} = \frac{2\pi R}{T}$$

---

## Slide 9: Repetition (bevægelsesligninger): Relevante formler

### Eulers metode

$$x(t + \Delta t) \approx x(t) + v(t) \Delta t$$

$$v(t + \Delta t) \approx v(t) + a(t) \Delta t$$

### Eulers-Cromers metode

$$v(t + \Delta t) \approx v(t) + a(t) \Delta t$$

$$x(t + \Delta t) \approx x(t) + v(t + \Delta t) \Delta t$$

### Scipy `solve_ivp`

```python
import numpy as np
import matplotlib.pyplot as plt
from scipy.integrate import solve_ivp

t1 = 0.0
t2 = 10.0
m = 1.0
k = 10.0

def f(t, y):
    x, v = y
    return [v, -k*x/m]

sol = solve_ivp(f, [t1, t2], y0=[0.1, 0.0], atol=1e-8, rtol=1e-8)
t = sol.t
x = sol.y[0]
v = sol.y[1]
```

### Events

```python
def hit_ground(t, z):
    y, v = z
    return y

hit_ground.terminal = True
hit_ground.direction = -1
```

---

## Slide 10: Repitetion [sic] (Energibevarelse): Relevante formler

### Arbejde

$$W = \vec{F} \cdot \vec{s}$$

### Kinetisk Energi

$$E = \frac{1}{2} m v^2$$

### Potentiel Energi

$$\Delta E = m g \Delta h$$

### Fjederkraft (Hookes lov)

$$F_{\text{fjeder}} = -k x$$

### Arbejde fra en fjederkraft

$$W_{\text{fjeder}} = \int_{x_1}^{x_2} F_{\text{fjeder}}(x) \, \mathrm{d}x = \frac{1}{2} k x_1^2 - \frac{1}{2} k x_2^2$$

### Effekt

$$P = \frac{W}{\Delta t} = F \frac{\Delta s}{\Delta t} = F v$$

---

## Slide 11: Repetition (Stød og Impulsbevarelse): Relevante formler

### Impuls

$$\vec{p} = m \vec{v}$$

### Kinetisk energi på impulsform

$$K = \frac{P^2}{2m}$$

### Newtons 2. lov udtrykt ved impuls

$$\sum \vec{F} = \frac{d\vec{p}}{dt}$$

### (1) Impulsbevarelse

$$m_A v_{A1} + m_B v_{B1} = m_A v_{A2} + m_B v_{B2}$$

### (2) Energibevarelsen

$$v_{B2} - v_{A2} = -(v_{B1} - v_{A1})$$

*(Valid for 1D elastic collisions.)*

### 3 forskellige typer af kollisioner

1. **Elastisk kollision**
   - Impulsbevarelse
   - Bevarelse af kinetisk energi
   - [Diagram: Two spheres $A$ and $B$ approach with $\vec{v}_{A1}$ (right) and $\vec{v}_{B1}$ (left), collide, and rebound cleanly with $\vec{v}_{A2}$ (left) and $\vec{v}_{B2}$ (right).]
2. **Uelastisk kollision**
   - Impulsbevarelse
   - [Diagram: Spheres $A$ and $B$ approach with $\vec{v}_{A1}$ and $\vec{v}_{B1}$, collide with deformation/spark, and separate with smaller speeds $\vec{v}_{A2}$ and $\vec{v}_{B2}$.]
3. **Fuldstændig uelastisk kollision** *(Note: an orange stray text label "Elastisk" appears inside this box on the slide, likely misplaced from the elastic energy conservation formula on the left.)*
   - Impulsbevarelse
   - De to legemer har fælles hastighed før eller efter stødet.
   - [Diagram: Spheres $A$ and $B$ approach with $\vec{v}_{A1}$ and $\vec{v}_{B1}$, collide, and stick together moving with a single common velocity $\vec{v}_2$.]

---

## Slide 12: Repetition (Rotation 1): Relevante formler

### Rotationsenergi

$$K_{\text{rot}} = \frac{1}{2} I \omega^2$$

### Kinetisk energi af bevægende og roterende legeme

$$K = K_{\text{rot}} + K_{\text{trans}} = \frac{1}{2} I_{\text{cm}} \omega^2 + \frac{1}{2} M v_{\text{cm}}^2$$

$\text{cm} = \text{center of mass}$

### Energi bevarelse

$$K_{1,\text{trans}} + K_{1,\text{rot}} + U_1 + W_{\text{other}} = K_{2,\text{trans}} + K_{2,\text{rot}} + U_2$$

### Parallelaksesætningen

$$I_{\parallel} = I_{\text{cm}} + M d^2$$

### Inertimomenter

[Diagram: Figure 10.20 "Values of rotational inertia for common shapes of objects" showing 10 rigid-body geometries and their rotation axes:]

| Shape & Axis | Moment of Inertia |
| :--- | :--- |
| Hoop about cylinder axis (radius $R$) | $I = M R^2$ |
| Annular cylinder (or ring) about cylinder axis (radii $R_1, R_2$) | $I = \frac{M}{2}(R_1^2 + R_2^2)$ |
| Solid cylinder (or disk) about cylinder axis (radius $R$, length $l$) | $I = \frac{M R^2}{2}$ |
| Solid cylinder (or disk) about central diameter (radius $R$, length $l$) | $I = \frac{M R^2}{4} + \frac{M l^2}{12}$ |
| Thin rod about axis through center $\perp$ to length (length $l$) | $I = \frac{M l^2}{12}$ |
| Thin rod about axis through one end $\perp$ to length (length $l$) | $I = \frac{M l^2}{3}$ |
| Solid sphere about any diameter (diameter $2R$) | $I = \frac{2 M R^2}{5}$ |
| Thin spherical shell about any diameter (diameter $2R$) | $I = \frac{2 M R^2}{3}$ |
| Hoop about any diameter (radius $R$) | $I = \frac{M R^2}{2}$ |
| Slab about $\perp$ axis through center (dimensions $a \times b$) | $I = \frac{M(a^2 + b^2)}{12}$ |

---

## Slide 13: Repetition (Rotation 1): Relevante formler

### Kraftmoment

$$\vec{\tau} = \vec{R} \times \vec{F}$$

### Newtons anden lov for rotation (impulsmomentsætningen IMS)

$$I_{\text{cm}} \alpha = \sum \tau_{\text{cm}}, \qquad M \vec{a}_{\text{cm}} = \sum \vec{F}_{\text{ydre}}$$

### Geometrisk bånd (Ren rulning)

$$x_{\text{cm}} = R \theta, \qquad v_{\text{cm}} = R \omega, \qquad a_{\text{cm}} = R \alpha$$

### Generelt

$$\omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} = \frac{d^2\theta}{dt^2}$$

### Impulsmoment (vinkel moment)

$$\vec{L} = \vec{R} \times \vec{p} = R_{\perp} p$$

$$L = I \omega$$

### Bevarelse af Impulsmoment

$$\sum \tau = 0 \Rightarrow \frac{dL}{dt} = 0 \Rightarrow L = l_1 + l_2 + \cdots = \text{konstant}$$

**Eksempel:**

$$I_1 \omega_1 = I_2 \omega_2$$

**Handwritten Notes:**
- Red arrows pointing to $\vec{\tau} = \vec{R} \times \vec{F}$, $I_{\text{cm}} \alpha = \sum \tau_{\text{cm}}$, and $I_1 \omega_1 = I_2 \omega_2$.
- Red vertical bracket grouping $\vec{L} = \vec{R} \times \vec{p} = R_\perp p$ and $L = I\omega$.
- Under "Geometrisk bånd (Ren rulning)": red underlines under $x_{\text{cm}} = R\theta$ and $a_{\text{cm}} = R\alpha$, and a red box around $v_{\text{cm}} = R\omega$.

---

## Slide 14: Physical energy storage: Flywheels

- **Ca 1890:** Steel flywheel for steam engines
  - [Diagram: Historical black-and-white photograph of a massive spoked steel flywheel attached to a horizontal steam engine.]
- **2022:** Grid frequency stabilization via 3 MW flywheel (ABB/ S4 power, Netherlands)
  - [Diagram: Modern industrial hall containing large white circular enclosed vertical-axis flywheel units topped with dark blue vertical electrical motor-generator units and heavy power cabling.]

---

## Slide 15: Vevox Question — Rank the energy sources with the largest first

*(Vevox poll — Join at: `vevox.app`, ID: `156-296-554`, 33/29 responses)*

**Question:** Rank the energy sources with the largest first

Options (unranked list shown on question slide):
- Coal
- Hydropower
- Gas
- Oil
- Renewables (wind/solar)
- Nuclear

---

## Slide 16: Vevox Results — Rank the energy sources with the largest first

*(Vevox Results Slide — ID: `156-296-554`, 33 participants)*

**Correct order (as configured in Vevox):**
1. Oil
2. Coal
3. Gas
4. Nuclear
5. Hydropower
6. Renewables (wind/solar)

**Correct responses:** $3\%$

*(Note: Compare with the 2021 BP Statistical Review percentages on Slide 17, where Hydro is $6.9\%$, Renewables $5.7\%$, and Nuclear $4.3\%$.)*

---

## Slide 17: Setting the stage: World energy

- **Total energy:** $570\text{ EJ/yr} = 18\text{ TW}$
  - Oil: $31.2\%$
  - Coal: $27.2\%$
  - Gas: $24.7\%$
  - Nuclear: $4.3\%$
  - Hydro: $6.9\%$
  - Renewables: $5.7\%$

*2021 data: Source BP Statistical Review of World Energy. `https://www.energyinst.org/statistical-review`*

[Diagram: Stacked area chart titled "World consumption (Exajoules)" from 2000 to 2021 (x-axis ticks: 00, 03, 06, 09 [labeled 19 in graphic], 12, 15, 18, 21; y-axis 0 to 600 EJ). Layers from bottom to top: Oil (green, ~160–200 EJ), Natural gas (red), Coal (grey), Nuclear energy (yellow-orange), Hydroelectricity (blue), Renewables (orange, growing noticeably after 2010). Total climbs from ~400 EJ in 2000 to ~595 EJ in 2019, dips in 2020, and rebounds near ~595 EJ in 2021.]

---

## Slide 18: Power ($\text{W} = \text{J/s}$): orders of magnitude

[Diagram: Horizontal yellow logarithmic scale arrow spanning orders of magnitude of power from left to right with representative icons:]

| Power Scale | Prefix | Example Icon |
| :--- | :--- | :--- |
| $1\text{ W}$ | — | Smartphone |
| $10^3\text{ W}$ | kilo | Toaster |
| $10^6\text{ W}$ | mega | Supercar (Bugatti Veyron) |
| $10^9\text{ W}$ | giga | Nuclear power plant cooling towers |
| $10^{12}\text{ W}$ | tera | World map labeled **$18\text{ TW}$** |

**Denmark:**
$24\text{ GW}$ total power (ca $4.5\text{ GW}$ of electricity)

---

## Slide 19: Power per captia [sic: capita]

- **World** *(world map icon)*: $2.3\text{ kW/person}$
- **Denmark** *(Denmark map icon)*: $4.1\text{ kW/person}$
- **USA** *(US map icon)*: $8.4\text{ kW/person}$

[Diagram: Log-log scatter plot of "Energy Use Per Capita (kg of oil equivalent)" on the y-axis (ticks: $100$, $1{,}000$, $10{,}000$) versus "GDP Per Capita, PPP (2018 international \$)" on the x-axis (ticks: $\$1{,}000$, $\$10{,}000$, $\$100{,}000$). Countries plotted include Haiti, Bangladesh, India, Philippines, Colombia, World, Brazil, China, Japan, Russia, U.K., Germany, Hong Kong, Canada, U.S., Singapore, Iceland, and Qatar, showing a strong positive power-law correlation.]

**Handwritten Notes:**
- Red underlines emphasizing the logarithmic tick marks on both axes: $\$1{,}000$, $\$10{,}000$, $\$100{,}000$ (x-axis) and $100$, $1{,}000$, $10{,}000$ (y-axis).
- A straight red trend line drawn diagonally across the log-log scatter plot from the lower-left cluster (Bangladesh/Haiti) through India, World, and U.S. up to Qatar.

---

## Slide 20: Renewable energies need storage

**Renewable energies need storage**

Several time-scales are relevant:
- Summer-winter
- Weeks
- Day-night
- Minute
- Sub-second

[Diagram: Stacked area plot titled "Total net electricity generation in Germany in week 30 2022 (Energetically corrected values)" from Energy-Charts.info (ENTSO-E, AG Energiebilanzen). X-axis: Date (GMT+2) from 07/25/2022 to 07/31/2022; Y-axis: Power (MW) from $0$ to $90{,}000\text{ MW}$. Base layers: Nuclear (red, ~4 GW), Hydro Run-of-River (dark blue), Biomass (green), Fossil brown coal/lignite (tan), Fossil hard coal (dark grey), Fossil gas (orange). Variable upper layers: Wind offshore/onshore (olive/pale green), Hydro pumped storage (bright blue), and large daily midday peaks of Solar (yellow, reaching ~70–82 GW total generation). A black curve shows electrical Load (~40–70 GW), oscillating daily and dipping on the weekend (07/30–07/31).]

---

## Slide 21: Motivation: Why store energy?

- Because the sun doesn't always shine and the wind doesn't always blow.
- Renewable energy sources *demand* energy storage in the system/grid.

[Diagram: Isometric illustration of solar panels and a wind turbine connected to a large green-and-white cylindrical battery and a row of modular grid battery cabinets.]

---

## Slide 22: Many technologies in play

| Timescale | Solves | Technologies, Mechanisms & Main Disadvantages |
| :--- | :--- | :--- |
| **Summer-winter** | Seasonal variations | **Hydropower** (perhaps pumped hydro)<br>• *Mechanism:* Physical, $E = mgh$<br>• *Main disadvantage:* Requires mountains<br><br>**Synthetic fuels** *(Also solves: Non-electrifiable necessities!)*<br>• *Mechanism:* Chemical, via $\text{O}_2$<br>• *Main disadvantage:* Very low energy conversion efficiency |
| **Weeks** | Weather variations | **Batteries** (perhaps redox-flow batteries)<br>• *Mechanism:* Electrochemical<br>• *Main disadvantage:* Expensive; Could depend on expensive/scarce elements<br><br>**Compressed air (CAES)**<br>• *Mechanism:* Physical, $E = pV$<br>• *Main disadvantage:* Requires natural underground caverns; Efficiency is so-so |
| **Day-night (hours)** | Demand variations and solar on-off problem | **Batteries**<br>• *Mechanism:* Electrochemical<br>• *Main disadvantage:* Expensive; Could depend on expensive/scarce elements |
| **Minute** | Grid frequency instability caused by industrial loads or clouds over solar | **Flywheels**<br>• *Mechanism:* Physical, $E = \frac{1}{2} m v^2$<br>• *Main disadvantage:* Expensive; Dangerous<br><br>**Ultracapacitors**<br>• *Mechanism:* Electrochemical + electrostatic<br>• *Main disadvantage:* Expensive |
| **Sub-second** | Grid shocks/spikes; Electrical faults & surges | **Flywheels**<br>• *Mechanism:* Physical, $E = \frac{1}{2} m v^2$<br>• *Main disadvantage:* Expensive; Dangerous<br><br>**Ultracapacitors**<br>• *Mechanism:* Electrochemical + electrostatic<br>• *Main disadvantage:* Expensive |

---

## Slide 23: Big picture (ignoring the short term leveling)

[Diagram: Systems overview figure from Z. W. Seh et al., *Science*, 355, 6321 (2017) showing an integrated sustainable energy and chemical cycle:
- Renewable inputs: Solar, wind, and hydro produce Electricity.
- Electricity powers Batteries (for cars) and Electrocatalysis (using $\text{N}_2$, $\text{CO}_2$, $\text{H}_2\text{O}$ to produce $\text{H}_2$, $\text{NH}_3$, $\text{O}_2$, and carbon fuels $\text{C}_x\text{H}_y\text{O}_z$), coupled with Thermal catalysis.
- $\text{H}_2$ storage feeds Fuel cells (trucks/cars) and thermal catalysis; $\text{NH}_3$ supports Agriculture (Food + Non-edible biomass $\rightarrow$ Upgrading non-edible biomass $\rightarrow$ $\text{C}_x\text{H}_y\text{O}_z$ Fuel storage & Fuel transmission by ship/pipeline).
- Fuels supply Power plants (emitting $\text{CO}_2$ recycled to agriculture/catalysis), aviation/combustion transportation, and Chemicals and materials (plastics, paints, pharmaceuticals).]

*Reference:* Z. W. Seh et al. Science, 355, 6321 (2017), `https://www.science.org/doi/full/10.1126/science.aad4998`

---

## Slide 24: Flywheels in the Energy Storage Landscape

- Flywheels are not relevant for large scale energy storage...
- But they ARE relevant for short duration, high power energy storage and delivery.
- Batteries + flywheels make sense with wind and solar

*Reference:* `https://en.wikipedia.org/wiki/Energy_storage`

[Diagram: Log-log chart (Source: School of Engineering, RMIT University, 2015) plotting "Discharge Time" (y-axis: $1\text{ Minute}$ to $1\text{ Year}$) vs. "Storage Capacity" (x-axis: $1\text{ kWh}$ to $100\text{ TWh}$):
- **Flywheel:** seconds–minutes, $\sim 1\text{ kWh}$–$100\text{ kWh}$ (pointed to by a red arrow from text and linked by green line to a historical steel flywheel photo).
- **Batteries:** minutes–hours, $\sim 10\text{ kWh}$–$10\text{ MWh}$ (linked to a photo of a Tesla utility battery container).
- **Compressed air Storage:** hours–days, $\sim 10\text{ MWh}$–$1\text{ GWh}$ (linked to a CAES salt-dome cavern schematic).
- **Pumped Storage:** hours–weeks, $\sim 100\text{ MWh}$–$10\text{ GWh}$ (linked to a closed-loop pumped storage hydropower diagram with Upper/Lower Reservoirs).
- **Hydrogen (Power-to-Gas):** days–months, $\sim 1\text{ GWh}$–$1\text{ TWh}$.
- **Methane (Power-to-Gas):** weeks–1 year, $\sim 10\text{ GWh}$–$10\text{ TWh}$.
- Bottom-left inset photo shows an offshore wind turbine array.]

---

## Slide 25: Example application - clouds over solar field

- 15 MW solar power plant in Yamanashi, Japan

[Diagram: System schematic illustrating flywheel smoothing of solar intermittency:
- Clouds passing in front of the sun produce "Unstable sunlight" onto an aerial view of the 15 MW Yamanashi solar field.
- "Unstable power supply" (dashed red arrow) flows into a "System connecting device".
- A "Flywheel power storage system" exchanges power bidirectionally (green double-arrow: "Charge and discharge electricity according to fluctuation of solar power") with the connecting device.
- The connecting device outputs a "Stable power supply" (solid red arrow) to the "Commercial power system".
- Inset graph labeled "Averaging mega solar power generation" shows spiky green/orange raw solar output across hours 0–24 smoothed into a clean red bell curve by the flywheel.]

---

## Slide 26: Basic principle: Q & A

[Diagram: 3D CAD drawing of a spoked flywheel (labeled "Flywheel of mass $M\text{ kg}$", red radial arrow labeled "Radius $R\text{ m(meter)}$") mounted on a horizontal shaft supported by two pillow-block bearings ("Bearing"), with curved rotation arrow labeled "$W\text{ rad/sec}$ Angular Velocity".]

1. **Q:** In what form does such a device store energy?
2. **Q:** What limits how long energy can be stored?
3. **Q:** What limits how much power can be delivered?
4. **Q:** What limits how much energy can be stored?

**Handwritten Notes:**
- Under Q1 (`Q` circled in red):
  - `Kinetisk Energi`
  - $$E = \frac{1}{2} m v^2$$
  - $$= \frac{1}{2} I \omega^2$$
- Under Q2:
  - `Friktion`
    - `* Kugleleje`
    - `* Luftmodstand`
- Under Q3:
  - `(størrelse)`
  - `* generator.`
- Under Q4 (`Q` circled in red):
  - `* Materiale egenskab` *(an upward red arrow connects the bracketed list below to `Materiale egenskab`)*
  - Bracketed items:
    - `* \omega_{\max}` (`Max rotation`)
    - `* vægt`
    - `* radius`

---

## Slide 27: Kinetic energy in the flywheel

[Diagram: Same 3D flywheel diagram as Slide 26 (mass $M\text{ kg}$, radius $R\text{ m}$, angular velocity $\omega$, two bearings), with a red arc sketched along the outer rim.]

Boxed formula (bottom-left):

$$E_{\text{kin}} = \frac{1}{2} m v^2$$

**Minor problem:**
$v$ scales with the radius from the rotation axis:

$$v(r) = r \omega$$

**Solution 1: Integration**

$$E = \frac{1}{2} \int_{0}^{R} m(r) (v(r))^2 \, dr$$

*(Here $m(r)$ denotes the radial mass density $dm/dr$.)*

**Solution 2:**
Look up the moment of inertia and use:

$$E_{\text{kin}} = \frac{1}{2} I \omega^2$$

**Solution 3:**
Consider a simple geometry where mass is at the same radius and therefore the same speed.
(This will be our approach)

**Handwritten Notes:**
- Red vertical bracket next to **Solution 3**, with red underlines under `simple`, `mass`, `same radius`, and `same speed`.
- Small red mark on the outer rim of the flywheel diagram.

---

## Slide 28: Energy is limited by materials strength - but how, exactly?

[Diagram: Same 3D flywheel CAD illustration (mass $M\text{ kg}$, radius $R\text{ m}$, angular velocity $W\text{ rad/sec}$, two bearings).]

**Handwritten Notes:**
- Red underlines under `Energy` and `materials strength` in the slide title.

---

## Slide 29: Can we calculate the maximum flywheel $\omega$

- **Strategy:**
  - 1) Simplify the geometry as much as possible
  - 2) Assume constant circular motion
  - 3) Use knowledge of circ. mot. to find the *material stress,* $\sigma$
  - 4) Find how stress relates to rotational energy
  - 5) Find the limiting energy density of flywheels for various materials

**Handwritten Notes:**
- Red underlines under `imum` (in `maximum`), `ω`, `metry` (in `geometry`), `constant circular motion`, `material stress, σ`, `stress`, `rotational energy`, `limiting energy density`, `flywheels`, and `materials`.
- Small downward red arrow above `material stress, σ`.

---

## Slide 30: First: What is material stress, $\sigma$?

- *Stress* is force/area (unit: $\text{N/m}^2 = \text{Pa}$):
  $$\sigma = F / A_0$$
- Stress causes *strain*, $\varepsilon$ (material deformation):
  $$\varepsilon = \Delta L / L_0$$

[Diagram: Orange horizontal cylindrical rod of original length $L_0$ and cross-sectional area $A_0$ (highlighted at mid-section) pulled outward at both ends by equal and opposite axial forces $F$ (blue arrows), stretching by an elongation $\Delta L$.]

**Handwritten Notes:**
- Red underlines under `Stress`, `force`, `area`, `es` (in `Stress`), `strain`, `ε`, and under `ε`, `ΔL`, `L_0` and both `F` labels on the diagram.
- Red outline tracing the cross-sectional area $A_0$ with small red arrows pointing to the rod and cross-section.

---

## Slide 31: What happens when stress is applied?

$$\sigma = F / A_0$$

- Axial stress causes the material to stretch (strain)
- At $\sigma > \sigma_{\max}$, the material breaks (or deforms permanently)
- Our flywheel cannot be allowed to reach a stress above $\sigma_{\max}$

[Diagram: Stress-strain graph plotting "Stress, $\sigma$ (MPa)" on the vertical axis versus "Strain, $\varepsilon$ (mm/mm)" on the horizontal axis:
- **Brittle material (e.g. carbon fiber):** Steep straight black line from origin terminating abruptly at fracture point labeled $\sigma_{\max}$ (circled in red at top).
- **Ductile material (e.g. metal):** Blue curve rising linearly up to its yield point labeled $\sigma_{\max}$ (circled in red), then curving plastically over a peak and down to fracture.
- **Range of reversible strain (at $\sigma < \sigma_{\max}$):** Horizontal red double-headed arrow along the strain axis corresponding to the linear elastic region of the ductile material.]

**Handwritten Notes:**
- Red underlines under $\sigma_{\max}$ (in bullet 3 and next to both arrows on the plot), `Stress`, and `Strain`.
- Red vertical line dropped from the brittle fracture point through the ductile yield point to mark the elastic strain limit, with small up/down red arrows along the linear blue elastic line showing reversible loading/unloading.

---

## Slide 32: Which materials have high $\sigma_{\max}$ ?

[Diagram: Photograph of Auguste Rodin's sculpture *The Thinker*.]

**Handwritten Notes:**
- Red handwritten list on the right:
  - `Titanium`
  - `Stål`
  - `diamant`
  - `kompositer (glas fiber, carbon....)`

---

## Slide 33: Some materials data

### Typical tensile strengths of some materials (Table 1 — Left)

| Material | Yield strength (MPa) | Ultimate strength (MPa) | Density ($\text{g/cm}^3$) |
| :--- | :--- | :--- | :--- |
| Structural steel ASTM A36 steel | 250 | 400 | 7.8 |
| Mild steel 1090 | 248 | 841 | 7.58 |
| Human skin | 15 | 20 | 2.2 |
| 2800 Maraging steel | 2617 | 2693 | 8.00 |
| AISI 4130 Steel, water quenched $855^\circ\text{C}$ ($1570^\circ\text{F}$), $480^\circ\text{C}$ ($900^\circ\text{F}$) temper | 951 | 1110 | 7.85 |
| Titanium 11 (Ti-6Al-2Sn-1.5Zr-1Mo-0.35Bi-0.1Si), Aged | 940 | 1040 | 4.50 |
| Steel, API 5L X65 | 448 | 531 | 7.8 |
| Steel, high strength alloy ASTM A514 | 690 | 760 | 7.8 |
| High-density polyethylene (HDPE) | 26–33 | 37 | 0.95 |
| Polypropylene | 12–43 | 19.7–80 | 0.91 |
| Stainless steel AISI 302 - Cold-rolled | 520 | 860 | 8.19 |
| Cast iron 4.5% C, ASTM A-48 | 130 | 200 | |
| "Liquidmetal" alloy | 1723 | 550–1600 | 6.1 |
| Beryllium 99.9% Be | 345 | 448 | 1.84 |
| Aluminium alloy 2014-T6 | 414 | 483 | 2.8 |
| Polyester resin (unreinforced) | 55 | | |
| Polyester and Chopped Strand Mat Laminate 30% E-glass | 100 | | |
| S-Glass Epoxy composite | 2358 | | |
| Aluminium alloy 6061-T6 | 241 | 300 | 2.7 |
| Copper 99.9% Cu | 70 | 220 | 8.92 |
| Cupronickel 10% Ni, 1.6% Fe, 1% Mn, balance Cu | 130 | 350 | 8.94 |
| Brass | 200 + | 550 | |
| Tungsten | | 1510 | 19.25 |
| Glass | | 33 | 2.53 |
| E-Glass | N/A | 1500 for laminates, 3450 for fibers alone | 2.57 |
| S-Glass | N/A | 4710 | 2.48 |
| Basalt fiber | N/A | 4840 | 2.7 |
| Marble | N/A | 15 | |
| Concrete | N/A | 3 | 2.7 |

### Typical tensile strengths of some materials (Table 2 — Right)

| Material | Yield strength (MPa) | Ultimate strength (MPa) | Density ($\text{g/cm}^3$) |
| :--- | :--- | :--- | :--- |
| Carbon fiber | N/A | 1600 for Laminate, 4137 for fiber alone | 1.75 |
| Carbon fiber (Toray T1000G) | | 6370 fibre alone | 1.80 |
| Human hair | | 380 | |
| Bamboo | | 350–500 | 0.4 |
| Spider silk (See note below) | | 1000 | 1.3 |
| Darwin's bark spider silk | 1652 | | |
| Silkworm silk | 500 | | 1.3 |
| Polybenzoxazole (Zylon) | | 2700 | 1.56 |
| Pine wood (parallel to grain) | | 40 | |
| Bone (limb) | 104–121 | 130 | 1.6 |
| Nylon, type 6/6 | 45 | 75 | 1.15 |
| Epoxy adhesive | - | 12 - 30 | |
| Rubber | - | 15 | |
| Boron | N/A | 3100 | 2.46 |
| Silicon, monocrystalline (m-Si) | N/A | 7000 | 2.33 |
| Silicon carbide (SiC) | N/A | 3440 | |
| Ultra-pure silica glass fiber-optic strands | | 4100 | |
| Sapphire ($\text{Al}_2\text{O}_3$) | 400 at $25^\circ\text{C}$, 275 at $500^\circ\text{C}$, 345 at $1000^\circ\text{C}$ | 1900 | 3.9–4.1 |
| Boron Nitride Nanotube | N/A | 33000 | ? |
| Diamond | 1600 | 2800 | 3.5 |
| Graphene | N/A | 130000 | 1.0 |
| First carbon nanotube ropes | ? | 3600 | 1.3 |
| Colossal carbon tube | N/A | 7000 | 0.116 |
| Carbon nanotube (see note below) | N/A | 11000–63000 *(partially covered by URL overlay)* | 0.037–1.34 *(partially covered)* |
| Carbon nanotube composites | *(covered)* | *(covered)* | *(covered)* |
| Iron (pure mono-crystal) | *(covered)* | *(covered)* | *(covered)* |

**Sources (bottom right):**
- `https://www.engineersedge.com/`
- `https://matweb.com/`

**Handwritten Notes:**
- Left table: downward red arrows pointing to column headers `Yield strength (MPa)`, `Ultimate strength (MPa)`, and `Density (g/cm^3)`.
- Red circles and arrows highlighting:
  - `Structural steel ASTM A36 steel`: Yield strength `250` MPa
  - `Titanium 11 (...)`: Yield strength `940` MPa
  - `Steel, high strength alloy ASTM A514`: Yield strength `690` MPa
  - `Aluminium alloy 2014-T6`: Yield strength `414` MPa
- Right table:
  - `Carbon fiber` underlined in red, with red arrow pointing to `1600 for Laminate, 4137 for fiber alone` (circled in red).
  - `Rubber` circled in red and its Ultimate strength `15` MPa circled in red.
- Red brackets enclosing the two source URLs at bottom-right.

---

## Slide 34: Can we calculate the maximum flywheel $\omega$ (Step 1)

- **Strategy:**
  - **1) Simplify the geometry as much as possible** *(bold)*
  - 2) Assume constant circular motion
  - 3) Use knowledge of circ. mot. to find the *material stress,* $\sigma$
  - 4) Find how stress relates to rotational energy
  - 5) Find the limiting energy density of flywheels for various materials

**Handwritten Notes:**
- Red underline under `material stress, σ`.

---

## Slide 35: Geometry

- Assume a simple geometry:
- The flywheel is just a thin hoop of material.
- Inner radius: $R$,
- Outer radius: $R + \Delta R$
- Length (depth): $L$
- All mass moves at the same speed

$$R \gg \Delta R \Rightarrow \frac{(R + \Delta R)}{R} \sim 1$$

[Diagram: Two views of a thin cylindrical hoop (blue):
- Left (side/perspective view): hoop of axial length (depth) $L$ and radius $R$.
- Right (front view): thin circle of radius $R$ and total mass $m$ rotating counter-clockwise with angular velocity $\omega$.]

---

## Slide 36: Can we calculate the maximum flywheel $\omega$ (Step 2)

- **Strategy:**
  - 1) Simplify the geometry as much as possible
  - **2) Assume constant circular motion** *(bold)*
  - 3) Use knowledge of circ. mot. to find the *material stress,* $\sigma$
  - 4) Find how stress relates to rotational energy
  - 5) Find the limiting energy density of flywheels for various materials

---

## Slide 37: Circular motion

- Assume constant angular speed $\omega$
- Gives rise to a centripetal acceleration $a_c$
  $$a_c = R \omega^2$$
- Consider a segment of the flywheel
  $$dm = \frac{m}{2\pi} d\theta$$
- Apply Newton's 2nd law to find $F$
  $$|\vec{F}| = a_c \, dm$$
- Find $y$- (and $x$-) component of $F$
  $$\overrightarrow{dF_x} = a_c \cos(\theta) \, dm$$
  $$\overrightarrow{dF_y} = a_c \sin(\theta) \, dm$$

[Diagram: Blue circle representing the thin hoop with a small highlighted arc segment at angle $\theta$ (measured counter-clockwise from the positive $x$-axis) spanning angle $d\theta$ and having mass $dm$ ("small segment: with angle $d\theta$, mass: $dm$"). A red radial inward vector $F$ points from the segment toward the center, resolved into horizontal component $F_x$ (pointing left) and vertical component $F_y$ (pointing down).]

**Handwritten Notes:**
- Red underlines under $\omega$, $a_c$, $a_c$, $R$, $\omega^2$, $dm$, $d\theta$, $|\vec{F}| = a_c dm$, and each factor in $\overrightarrow{dF_x} = a_c \cos(\theta) dm$.
- Small red arrow pointing to $\overrightarrow{dF_x}$.
- On the diagram: red box around the small arc segment labeled `dm` with arrow, and `d\theta` written inside the wedge; red ticks marking the projections $F_x$ and $F_y$.

> **[Formula Verification Note]** In the slide's component equations, $\overrightarrow{dF_x}$ and $\overrightarrow{dF_y}$ denote the magnitudes of the inward centripetal force components (pointing in the $-\hat{x}$ and $-\hat{y}$ directions in the first quadrant). More strictly as scalar magnitudes: $dF_x = a_c \cos(\theta)\,dm$ and $dF_y = a_c \sin(\theta)\,dm$ (or with signs, $dF_x = -a_c\cos(\theta)\,dm$, $dF_y = -a_c\sin(\theta)\,dm$).

---

## Slide 38: Can we calculate the maximum flywheel $\omega$ (Step 3)

- **Strategy:**
  - 1) Simplify the geometry as much as possible
  - 2) Assume constant circular motion
  - **3) Use knowledge of circ. mot. to find the *material stress,* $\sigma$** *(bold)*
  - 4) Find how stress relates to rotational energy
  - 5) Find the limiting energy density of flywheels for various materials

**Handwritten Notes:**
- Red underlines under `circ. mot.` and `material stress, σ`.

---

## Slide 39: Calculate the force due to circ. mot. (Setup)

$$a_c = R \omega^2 \qquad dm = \frac{m}{2\pi} d\theta \qquad |\vec{F}| = a_c \, dm$$

$$\overrightarrow{dF_y} = a_c \sin(\theta) \, dm$$

[Diagram: Two figures on the right:
1. Top: Same circular hoop segment diagram showing $d\theta$, $dm$, $\theta$, $F$, $F_x$, $F_y$.
2. Bottom: Blue hoop rotating counter-clockwise at $\omega$, split horizontally across its diameter into top and bottom halves, with vertical tension arrows $T$ at the left and right cuts (downward red arrow labeled $T$ on the right cut pulling on the top half, and equal/opposite upward pale-red reaction arrows).]

**Handwritten Notes:**
- Red underlines under $a_c = R\omega^2$, $dm = \frac{m}{2\pi}d\theta$, $|\vec{F}| = a_c dm$, and bracket over $\frac{m}{2\pi}$.
- Red arrow pointing to $\overrightarrow{dF_y} = a_c \sin(\theta) dm$.
- Handwritten substitution below:
  $$dF_y = a_c \sin(\theta) \frac{m}{2\pi} d\theta$$
- On the bottom-right hoop diagram: red coordinate axes ($x$ right, $y$ up) drawn at the left cut, horizontal reference line and angle arc at center.

---

## Slide 40: Calculate the force due to circ. mot. (Integration)

Typed equations at top:

$$a_c = R \omega^2 \qquad \overrightarrow{dF_y} = a_c \frac{m}{2\pi} \sin(\theta) \, d\theta$$

[Diagram: Same two figures on the right as Slide 39 (segment diagram at top; horizontally cut rotating hoop at bottom).]

**Handwritten Notes:**
- Red derivation integrating over the top half of the hoop ($\theta = 0$ to $\theta = \pi$):
  $$2T = \int_{\text{Top wheel}} dF_y = \int_{0}^{\pi} a_c \frac{m}{2\pi} \sin\theta \, d\theta$$
  $$= a_c \frac{m}{2\pi} \int_{0}^{\pi} \sin\theta \, d\theta = a_c \frac{m}{2\pi} \left[-\cos\theta\right]_{0}^{\pi}$$
  $$= a_c \frac{m}{2\pi} \left(-\underbrace{\cos(\pi)}_{-1} - (-\underbrace{\cos(0)}_{1})\right)$$
  $$\cancel{2} T = a_c \frac{m}{2\pi} \cdot \cancel{2}$$
- Boxed final expression (substituting $a_c = R\omega^2$):
  $$T = \frac{R m}{2\pi} \cdot \omega^2$$
  *(Arrow to $T$ labeled `Kraft`; small arrows pointing to $R$, $m$, and $\omega^2$.)*
- On the bottom-right hoop diagram: `0` labeled at the right horizontal cut ($\theta = 0$), `\pi` labeled at the left cut ($\theta = \pi$), and `T` marked on both downward tension forces acting on the top half.

---

## Slide 41: Calculate stress in the wheel

Typed formulas:

$$T = \frac{m R \omega^2}{2\pi} \qquad \sigma = \frac{F}{A} \qquad A = (\Delta R) L$$

Volume of the flywheel is:

$$V \approx 2\pi R A \Rightarrow m = \rho V = \rho 2\pi R A$$

[Diagram: Two figures on the right:
1. Top: Thickened blue hoop rotating counter-clockwise, cut horizontally with tension arrows $T$ at both sides. Caption: "Length in the ($z$-direction) is $L$".
2. Bottom: Zoomed arc segment at angle $\theta$, inner radius $R_1$, radial thickness $\Delta R$.]

**Handwritten Notes:**
- Red underlines under `stress` and `heel` in title; $T$ and $F$ circled in red; underlines under $\sigma$, $A$, $V$, $2\pi R A$, $m$, $\rho$, $\rho 2\pi R A$.
- Label `Densitet` with arrow pointing to $\rho$.
- On the top-right hoop diagram: red annotations showing cross-section dimensions $\Delta R$ and $L$ at the left cut.
- Red algebraic derivation:
  $$\sigma = \frac{T}{A} = \frac{m R \omega^2}{2\pi A}$$
  $$\sigma = \frac{\rho \cancel{2\pi} R \cancel{A} \cdot R \omega^2}{\cancel{2\pi} \cancel{A}} = \rho \cdot R^2 \cdot \omega^2$$
- Boxed result:
  $$\sigma = \rho R^2 \omega^2$$

---

## Slide 42: Stress in the flywheel

$$\sigma = \rho R^2 \omega^2$$

- The material stress, $\sigma$, scales with:
  - the material density
  - the square of the flywheel radius
  - the square of the rotational speed

[Diagram: Same rotating blue hoop cut horizontally with vertical tension forces $T$; caption: "Length in the ($z$-direction) is $L$".]

---

## Slide 43: Can we calculate the maximum flywheel $\omega$ (Step 4)

- **Strategy:**
  - 1) Simplify the geometry as much as possible
  - 2) Assume constant circular motion
  - 3) Use knowledge of circ. mot. to find the *material stress,* $\sigma$
  - **4) Find how stress relates to rotational energy** *(bold)*
  - 5) Find the limiting energy density of flywheels for various materials

---

## Slide 44: How energy relates to stress

Typed boxed formula:

$$\sigma = \rho R^2 \omega^2$$

[Diagram: Blue circular thin hoop of radius $R$ and mass $m$ rotating counter-clockwise with angular velocity $\omega$.]

**Handwritten Notes:**
- Rearranging the stress equation:
  $$\rightarrow \frac{\sigma}{\rho} = R^2 \cdot \omega^2$$
- Rotational kinetic energy (with $v = R\omega$ noted above $v^2$):
  $$E_k = \frac{1}{2} m v^2 = \frac{1}{2} m R^2 \omega^2$$
- Substituting $R^2 \omega^2 = \sigma / \rho$:
  $$E_{\text{kin}} = \frac{1}{2} m \frac{\sigma}{\rho}$$
  *(Dashed circle around $m$ and $\rho$ linked to $\frac{m}{V}$, since $\rho = m/V \Rightarrow m/\rho = V$.)*
  $$E_{\text{kin}} = \frac{1}{2} \sigma \cdot V$$
- Boxed final result:
  $$\Leftrightarrow \frac{E_{\text{kin}}}{V} = \frac{\sigma}{2}$$

---

## Slide 45: Can we calculate the maximum flywheel $\omega$ (Step 5)

- **Strategy:**
  - 1) Simplify the geometry as much as possible
  - 2) Assume constant circular motion
  - 3) Use knowledge of circ. mot. to find the *material stress,* $\sigma$
  - 4) Find how stress relates to rotational energy
  - **5) Find the limiting energy density of flywheels for various materials** *(bold)*

---

## Slide 46: Limiting energy in a flywheel

$$\frac{E_{\text{kin}}}{V} = \frac{\sigma}{2}$$

- Remarkable result: The energy per volume depends **only on the stress in the material**!
- I.e. it does not depend on material density, flywheel radius or rotational speed!
- **Conclusion: The maximum volumetric energy density of a flywheel depends ONLY on the maximum allowable stress.**

**Examples from the previous table:**

- Structural Steel, $\sigma_{\max} = 250\text{ MPa} \Rightarrow E / V \le 125\text{ MJ/m}^3$
- Carbon fiber, $\sigma_{\max} = 1600\text{ MPa} \Rightarrow E / V \le 800\text{ MJ/m}^3$

[Diagram: Small inset thumbnail of the Table 1 materials tensile strength table from Slide 33 at top-right.]

---

## Slide 47: Break

Countdown timer slide:
12 min, 11 min, 10 min, 9 min, 8 min, 7 min, 6 min, 5 min, 4 min, 3 min, 2 min, 1 min, Time!

---

## Slide 48: Real world flywheels?

- Two sources of friction:
  - Friction in the bearings
  - Air drag

**Photos & Annotations:**
- *Superconducting bearing* (NEDO photo of cylindrical magnetic bearing assembly)
- *2 meter diameter carbon fiber flywheel* (NEDO photo of large black cylindrical CFRP flywheel being lowered with a crane)
- Source URL: `www.furukawa.co.jp/en/release/2015/kenkai_150415.html`

[Diagram: Cutaway technical schematic of the NEDO / Yamanashi carbon-fiber flywheel energy storage system with labeled subsystems:
- **Generator motor by RTRI:** Converts between rotating energy and electrical energy to store/discharge electricity.
- **CFRP flywheel by Kubotek Corporation:** Succeeded in manufacturing world's largest-class CFRP flywheel with 2-meter diameter by unique carbon fiber weaving method (`2 m in diameter` double red arrow).
- **Vacuum vessel by Mirapro Co., Ltd.:** Decompresses the airtight vessel to reduce energy loss by air resistance to flywheel.
- **Connected to megawatt solar power system / System connection with the solar power plant by Public Enterprise Bureau of Yamanashi Prefecture:** Connects flywheel power storage system and solar power plant, and stabilizes power supply.
- **Superconducting magnetic bearing by RTRI and Furukawa Electric Co., Ltd.:** Succeeded in contactless, low-loss bearing generating powerful magnetic field by superconducting coil and bulk (labels: "Rotating shaft containing superconducting bulk", "Superconducting coil (bearing)").
- **System specifications:**
  - Output: $300\text{ kW}$
  - Storage capacity: $100\text{ kWh}$
  - Maximum rotating speed: $6{,}000\text{ rpm}$
  - Output and capacity can be changed with different combination of the motor and fly wheel, according to different usages.]

**Handwritten Notes:**
- Red bracket grouping `Friction in the bearings` and `Air drag`, with red underlines under both.
- Red arrows pointing to the NEDO logo, `2 m` flywheel inside the cutaway, `Rotating shaft containing superconducting bulk`, the URL, and check/underlines on `Vacuum`, `300 kW`, and `6,000` rpm in System specifications.
- Red vertical bracket next to `Superconducting bearing`.

---

## Slide 49: Power Banks versus flywheel

If a power bank is marked as $10{,}000\text{ mAh}\ 3.8\text{ V}$ ($38\text{ Wh}$), that means its battery capacity is $10{,}000\text{ mAh}$, the voltage of the battery core is $3.8\text{ V}$, and the battery core energy is $38\text{ Wh}$.

$$\text{Energy: } 38\text{ Wh} = 38 \cdot 60 \cdot 60\text{ J} = 0.137\text{ MJ}$$

$$\frac{\text{Energy}}{\text{mass}} = \frac{0.137\text{ MJ}}{220\text{ g}} = 620\text{ J/g}$$

**Teknisk info:**
- Batteriklasse: Lithium Polymer $3.8\text{ V}\ 10000\text{ mAh}$ **$38\text{ Wh}$** *(highlighted yellow)*
- Driftstemperatur: $5^\circ\text{C}$ til $35^\circ\text{C}$
- Dimensioner ($\text{LxHxB}$): $25 \times 150 \times 90\text{ mm}$
- **Vægt: $220\text{ g}$** *(highlighted yellow)*

[Diagram: Product photo of a dark grey rectangular 10K Lithium Polymer power bank labeled "reddot winner 2022".]

**Handwritten Notes:**
- Red underlines under `wer Banks`, `wheel`, `38 Wh`, `38`, `60`, `60`, `0.137 MJ`, `620 J/g`, `3,8V`, `10000`, and `220 g`.
- Red arrows pointing to $\frac{\text{Energy}}{\text{mass}}$ and to the power bank image.

---

## Slide 50: Power Banks versus flywheel (Comparison)

- **Power Bank:**
  $$\frac{\text{Energy}}{\text{mass}} = \frac{0.137\text{ MJ}}{220\text{ g}} = \mathbf{620\text{ J/g}}$$

- **Flywheel:**
  - **Structural Steel:**
    $$\frac{E}{V} \le 125\ \frac{\text{J}}{\text{cm}^3}, \qquad \text{density} = 7.8\ \frac{\text{g}}{\text{cm}^3} \Rightarrow \frac{\text{Energy}}{\text{mass}} = \mathbf{16\text{ J/g}}$$
  - **Carbon fiber:**
    $$\frac{E}{V} \le 800\ \frac{\text{J}}{\text{cm}^3}, \qquad \text{density} = 1.75\ \frac{\text{g}}{\text{cm}^3} \Rightarrow \frac{\text{Energy}}{\text{mass}} = \mathbf{460\text{ J/g}}$$

*(Note: $1\text{ MJ/m}^3 = 1\text{ J/cm}^3$. The derived $\text{Energy}/\text{mass}$ values represent the upper limits $\le 16\text{ J/g}$ and $\le 460\text{ J/g}$.)*

**Handwritten Notes:**
- Red underlines under `Power Bank`, `620 J/g`, `Flywheel`, `Steel`, `125 J/cm3`, `cm^3`, `16 J/g`, `Carbon`, `800 J/cm3`, and `460 J/g`.
- Small upward red carets under `7.8` and `1.75`, and a downward arrow above `Energy / mass`.
- Long red curved arrow connecting `16 J/g` up to `620 J/g` for direct comparison.

---

## Slide 51: Quiz — Power Banks/flywheel versus mars bar

*(Quiz timer: 3 min, 2 min, 1 min, Time!)*

- **Power Bank:**
  $$\frac{\text{Energy}}{\text{mass}} = \frac{0.137\text{ MJ}}{220\text{ g}} = \mathbf{620\text{ J/g}}$$
- **Flywheel:**
  - **Structural Steel:** $\frac{E}{V} \le 125\ \frac{\text{J}}{\text{cm}^3}$, $\text{density} = 7.8\ \frac{\text{g}}{\text{cm}^3} \Rightarrow \frac{\text{Energy}}{\text{mass}} = \mathbf{16\text{ J/g}}$
  - **Carbon fiber:** $\frac{E}{V} \le 800\ \frac{\text{J}}{\text{cm}^3}$, $\text{density} = 1.75\ \frac{\text{g}}{\text{cm}^3} \Rightarrow \frac{\text{Energy}}{\text{mass}} = \mathbf{460\text{ J/g}}$

**Quiz Question:**
What is the **energy / mass** in a **mars bar**?

[Diagram: Image of a $51\text{ g}$ Mars chocolate bar.]

**Handwritten Notes:**
- Red underline under `620 J/g`.
- Under the Mars bar image: `Kemisk Energi`.
- Handwritten calculation:
  $$\frac{E}{\text{mass}} = \frac{960\text{ kJ}}{51\text{ g}} = 19\text{ kJ/g} = 19{.}000\text{ J/g}$$
  *(Red underline under `19.000 J/g` with a long red arrow pointing up to Carbon fiber's `460 J/g` to emphasize the ~40x higher chemical energy density.)*
- Cycling power comparison below (FTP = Functional Threshold Power for 1 hour):
  $$\text{FTP}: 280\text{ W} \cdot 60 \cdot 60 = 1008\text{ kJ}$$
  *(Double-underlined in red, with a red arrow pointing from `1008 kJ` up to `960 kJ`.)*

---

## Slide 52: Verdens største tokamak: JET (Joint European Torus)

- Bygget i 1983 ved Oxford, UK

[Diagram: Three visual elements:
1. Left: Illustration of nuclear **fission** (a large heavy nucleus splitting into two medium nuclei).
2. Center: Illustration of nuclear **fusion** (two light nuclei combining into a heavier nucleus).
3. Right: Detailed 3D cutaway architectural illustration of the JET tokamak torus surrounded by toroidal/poloidal field coils and orange iron transformer limbs, with a human figure standing at the bottom-left for scale.]

---

## Slide 53: Fusionsplasma i JET

[Diagram: Split side-by-side photographs of the interior of the JET tokamak vacuum vessel:
- Left: Unlit metallic interior wall lined with armor tiles and diagnostic ports.
- Right: Bright glowing toroidal plasma discharge during operation, labeled **$200\text{ mio. }^\circ\text{C}$**.]

---

## Slide 54: Avedøreværket

Den **samlede produktionskapacitet** for Avedøreværkets to blokke er på **$793\text{ MW}$ el** og **$918\text{ MJ/s}$ varme**. Avedøreværket forsyner $200{.}000$ husstande med varme og producerer ca. **$30\ \%$ af elforbruget på Sjælland**.

[Diagram: Aerial photograph of the coastal Avedøreværket combined heat and power plant with two tall smokestacks, white boiler buildings, thermal storage tanks, and wind turbines along the shoreline.]

---

## Slide 55: Fusion reactor Joint European Torus (JET)

- JET has **two $775\text{ t}$ flywheels** (installed in 1981) that spin up to $225\text{ rpm}$.
- Each flywheel **stores $3.75\text{ GJ}$** and can deliver at up to **$400\text{ MW}$**
- **$2 \times 400\text{ MW} \sim$ Avedøreværkets $793\text{ MW}$ el**
- **Duration of a single experimental [sic: experiment] is $60\text{ second}$**

[Diagram: Photograph of one of JET's massive horizontal-axis / pit-mounted $775\text{ t}$ flywheel generators under assembly/inspection in a concrete pit, with several engineers standing on and around the bolted steel rotor rim for scale (photo credit `JP81-T-1677c-05`).]

---

## Slide 56: Kursusoverblik & Gode studie vaner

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
- Uge 12: Rotation 2 (Kap. 11)
- **Uge 13: Energitema 1** *(highlighted in yellow)*

**Lærebog & links:**
- Lærebogen er *University Physics* fra OpenStax, der er gratis tilgængelig på:
  - `https://openstax.org/details/books/university-physics-volume-1`
  - `https://openstax.org/details/books/university-physics-volume-2`
- Link til boghandel:
  - `https://polyteknisk.dk/home/dtu/soege_resultat?utf8=%E2%9C%93&q=10060&b=20&st=c&code=&exact_match=false`

**Gode studie vaner:**
- **Læs kapitel inden forelæsning,** *(underlined)*
- Forelæsning
- Gruppe regning (lær af dine medstuderende)
- Færdiggør gruppe øvelser hjemme.

Repetition (3 gange) & øvelse er nøglen!
