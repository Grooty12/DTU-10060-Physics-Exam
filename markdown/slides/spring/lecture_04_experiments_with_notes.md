---
title: "Lecture 4: Experiments (With Notes)"
source: "Slides/Lecture 4 - Experiments - with Notes - Copy.pdf"
category: "slides/spring"
language: "da"
pages: 47
topics:
  - "Types of experiments (observation, test, application)"
  - "Standard score (std_score) and comparison of measurements"
  - "Natural scales and dimensionless quantities"
  - "Dimensional analysis and dimensional matrix"
  - "Linear regression, curve_fit, and residual analysis in Python"
  - "Pendulum period scaling"
  - "Determining gravitational acceleration g"
  - "Deriving 1D kinematics from experimental data"
  - "Fall time with linear air resistance (F = kv)"
---

# Fysik PG 10060 — Forårs-forelæsning #4: Experiments (With Notes)

- **Course:** Fysik PG 10060 (DTU)
- **Lecturer:** Alexander Bagger, Lektor, DTU Fysik
- **Source:** `Slides/Lecture 4 - Experiments - with Notes - Copy.pdf` (47 pages)

---

## Slide 1: Title Slide

*(Title / Cover slide)*

**Fysik PG 10060**
**Forårs-forelæsning #4**
*Experiments*

**Forelæser:**
Alexander Bagger,
Lektor, DTU Fysik

[Diagram: Portrait photograph of lecturer Alexander Bagger in the bottom-left corner.]

**Handwritten Notes:**
- Written in red in the center: `With Notes!`

---

## Slide 2: Kursusoverblik & Dagens forelæsning

**Overblik over forårets forelæsninger, foreløbig plan:**

- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Usikkerhed
- **Uge 4: Eksperimenter + Eksperiment 1** *(highlighted in yellow)*
- Uge 5: Kræfter 1 (Kap. 5) + Eksperiment 1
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

**Dagens forelæsning:**
**Uge 4: Eksperimenter**

[Diagram: Three photographs showing experimental equipment: a green/yellow tape measure, a red iOLab wireless sensor unit, and a student using a laptop connected to an iOLab unit.]

- Sammenligning af målinger
- Naturlige skalaer (dimensionsløse størrelser)
  - Eksempel 1: Pendul
  - Eksempel 2: Tyngdeacceleration
  - Eksempel 3: Kinematic 1D
- Dimensions analyse
- Dimensionsløs formulering af et problem
  - Eksempel 4: Fald med luftmodstand

**Handwritten Notes:**
- Red arrow `→` pointing to "Sammenligning af målinger".
- Red top-left corner bracket `┌` next to "Naturlige skalaer (dimensionsløse størrelser)".
- Bottom red summary note: `2 Q   3 SE` *(2 Vevox Quizzes, 3 Student Exercises)*.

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

$$\frac{dv}{dt} = a \Rightarrow \quad v(t) = \int_0^t a(t)\,dt + v_0$$

$$\frac{dx}{dt} = v \Rightarrow \quad x(t) = \int_0^t v(t)\,dt + x_0$$

**Handwritten Notes:**
- Red arrows `→` pointing to the third and fourth equations of constant acceleration:
  - $x = x_0 + v_0 t + \frac{1}{2}at^2$
  - $v^2 = v_0^2 + 2a(x - x_0)$

---

## Slide 4: Repetition (Kinematik 2D): Relevante formler

### Projektilbevægelse (skrå kast)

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
$$x(t) = v_{0x} t$$
$$y(t) = v_{0y} t - \frac{1}{2}gt^2$$
$$v_x(t) = v_{0x}$$
$$v_y(t) = v_{0y} - gt$$
$$v_y^2 = v_{0y}^2 - 2g(y - y_0)$$
$$v^2 = v_0^2 - 2g(y - y_0)$$
$$y(x) = y_0 + \tan(\theta)\,x - \frac{g}{2v_0^2 \cos^2(\theta)} x^2$$

[Diagram: Vertical black arrow pointing upward labeled $y$, beside a vertical green arrow pointing downward labeled $g$.]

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
- Standardafgivelsen er (målingerne er en stikprøve):
$$\delta x = \sqrt{\frac{\sum (\bar{x} - x_i)^2}{N - 1}}$$
- Usikkerheden på gennemsnittet, $\bar{x}$, er:
$$\delta \bar{x} = \frac{\delta x}{\sqrt{N}}$$
- $\rightarrow$ standard deviation of the mean (SDOM).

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
$z = f(x, y),\; x \pm \delta x,\; y \pm \delta y$
- Uafhængige usikkerheder:
$$\delta z = \sqrt{\left(\frac{\partial f}{\partial x}\,\delta x\right)^2 + \left(\frac{\partial f}{\partial y}\,\delta y\right)^2}$$
- Afhængige usikkerheder:
$$\delta z = \left|\frac{\partial f}{\partial x}\right|\delta x + \left|\frac{\partial f}{\partial y}\right|\delta y$$

> **[Formula Verification Note]**
> Two typos appear in the original slide under *Beregninger med størrelser med usikkerhed*:
> 1. For $z = x \cdot y$ with independent uncertainties, the second term inside the square root is printed as $\left(\frac{\delta x}{|x|}\right)^2$ instead of $\left(\frac{\delta y}{|y|}\right)^2$. The verified formula is:
>    $$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta y}{|y|}\right)^2}$$
> 2. For $z = x \pm y$ with dependent uncertainties, parentheses are omitted around the uncertainty sum; the standard form is $z \pm \delta z = (x \pm y) \pm (\delta x + \delta y)$ (so $\delta z = \delta x + \delta y$).
> 3. Also note that for the normal distribution, the $3\sigma$ probability is more precisely $P(\mu - 3\sigma \le x \le \mu + 3\sigma) \approx 0.997$.

---

## Slide 6: Relevante formler

### Standard score og sammenligning af målinger

$$\text{std}_{\text{score}} = \frac{x - \bar{x}}{\delta \bar{x}} \quad \text{(for et tal)}$$

$$\text{std}_{\text{score}} = \frac{x - \bar{x}}{\delta x} \quad \text{(for fordeling)}$$

| Criterion | Interpretation |
| :--- | :--- |
| $\text{std}_{\text{score}} < 2$ | *Good* |
| $2 < \text{std}_{\text{score}} < 3$ | *Grey zone* |
| $3 < \text{std}_{\text{score}}$ | *reject* |

**Sammenligning af to målinger:**

$$\text{std}_{\text{score}} = \frac{|z|}{\delta z}$$

$$z = x - y$$

$$\delta z = \sqrt{\delta x^2 + \delta y^2}$$

### Naturlige skalaer og dimensionsanalyse

**Naturlige skalaer:**
$$\mu = m \quad \text{(masse)}$$
$$\lambda = l \quad \text{(længde)}$$
$$\tau = \sqrt{l/g} \quad \text{(tidsdimensionen)}$$

**Model og dimensionsløs formulering:**
- Model:
$$v_2 = f(v_1, a, x)$$
- Dimensionsløs formulering af modellen:
$$\frac{v_2}{v_1} = F\left(\frac{ax}{v_1^2}\right)$$

**Dimensionsmatricen:**
- Model:
$$t = f(m, g, h, k)$$

| | $m$ | $g$ | $h$ | $k$ |
| :--- | :---: | :---: | :---: | :---: |
| $\text{M}$ | $1$ | $0$ | $0$ | $1$ |
| $\text{L}$ | $0$ | $1$ | $1$ | $0$ |
| $\text{T}$ | $0$ | $-2$ | $0$ | $-1$ |

**Handwritten Notes:**
- Vertical red line dividing the left column (standard score / measurement comparison) from the right column (natural scales / dimensional analysis).
- Red underlines emphasizing: $\text{std}_{\text{score}}$, `G` in *Good*, $\mu$, $\lambda$, $\tau$, $v_2$, $f$, $v_1$, $a$, $x$, and `Dim` in *Dimensionsmatricen*.

---

## Slide 7: Skabelse af ny viden: typer af eksperimenter

[Diagram: Cyclic flowchart of scientific knowledge creation. Top blue box "Observationseksperiment" connects clockwise via yellow arrow labeled "Identificér mønstre" to right red box "Forklaringer/Modeller", which connects via yellow arrow labeled "Lav forudsigelser" to bottom-center blue box "Testeksperiment". From "Testeksperiment", one yellow arrow branches left to red box "Revision af ideer" and back up to "Observationseksperiment" (closing the cycle), while another yellow arrow points straight down to blue box "Anvendelseseksperiment".]

### Observationseksperimenter
Bruges til at få ideer i forbindelse med et nyt fænomen. Der laves ingen forudsigelser. Der opsamles data, data analyseres og man leder efter mønstre.

### Testeksperimenter
Bruges til at afprøve ideer. Der opstilles forudsigelser, formuleres hypoteser om sammenhænge/relationer. Der opsamles data, data analyseres og der afprøves hypoteser.

### Anvendelseseksperimenter
Løser mere realistiske problemer, fx ved at bestemme ukendte fysiske størrelser. Benytter ideer og relationer der er udviklet tidligere.

---

## Slide 8: Vevox Quiz — Check statements that fit the experiment (Question Slide)

*Vevox Question Slide (ID: 153-621-205, 102/35)*

[Diagram: Fig. 1 titled "STATICS" from Deslauriers et al. (2019). Grouped bar chart with error bars comparing "passive" (light grey) and "active" (dark grey) students across five categories. Left y-axis: "Score on Test of Learning (1 = maximum score)" from $0$ to $1$ (applies to the first shaded category, "Test of learning": passive $\approx 0.64$, active $\approx 0.73$). Right y-axis: "level of agreement" from $1$ to $5$ (applies to four feeling-of-learning survey items: "I enjoyed this lecture": passive $\approx 4.1$, active $\approx 3.8$; "I feel like I learned a great deal from this lecture": passive $\approx 3.6$, active $\approx 3.2$; "Instructor was effective at teaching": passive $\approx 4.5$, active $\approx 3.9$; "I wish all my physics courses were taught this way": passive $\approx 3.6$, active $\approx 2.9$).]

*Caption:* **Fig. 1.** Comparison of performance on the test-of-learning and feeling-of-learning responses between students taught with a traditional lecture (passive) and students taught actively for the physics statics class.

*Reference:*
Measuring actual learning versus feeling of learning in response to being actively engaged in the classroom
Louis Deslauriers, Logan S. McCarty, Kelly Miller, Kristina Callaghan, and Greg Kestin
*PNAS* | September 24, 2019 | vol. 116 | no. 39 | 19251–19257

**Check statements that fit the experiment:**
- [ ] Passive students feel positively about lectures (0%)
- [ ] Active students are more uncomfortable than Passive students (0%)
- [ ] Passive students score of learning is 0.63 (0%)
- [ ] Feeling of learning is not equal to actual learning (0%)
- [ ] Active students learn more than passive students (0%)

---

## Slide 9: Vevox Quiz — Check statements that fit the experiment (Results & Notes)

*Vevox Preparing Results (ID: 153-621-205, 102 responses)*

Same Fig. 1 and citation as Slide 8.

**Poll Results:**
- Passive students feel positively about lectures — **91.18%**
- Active students are more uncomfortable than Passive students — **56.86%**
- Passive students score of learning is 0.63 — **91.18%**
- Feeling of learning is not equal to actual learning — **89.22%**
- Active students learn more than passive students — **86.27%**

**Handwritten Notes:**
- Instructor marks next to each statement:
  - `✓` Passive students feel positively about lectures
  - `✓` Active students are more uncomfortable than Passive students
  - `(✓)` Passive students score of learning is 0.63 *(parenthesized checkmark: bar is visually near $0.63\text{–}0.64$, exact value $0.641$ on Slide 13)*
  - `✓` Feeling of learning is not equal to actual learning
  - `✓` Active students learn more than passive students
- On Fig. 1: red arrows pointing to the "Test of learning" bars with a red dotted horizontal line from the passive bar to $\approx 0.64$ on the left axis; red underline under "I enjoyed this lecture" with red arrows pointing to its passive and active bars; red dash next to "passive" in the legend.

---

## Slide 10: Testeksperimenter - sammenligning af måling med referenceværdi

Ved testeksperimenter er det ofte nødvendigt at teste en målt værdi mod en værdi fra hypotesen.

Vi definerer en standard score der måler hvor mange usikkerheder man er væk fra den værdi der optræder i hypotesen:

$$\text{std}_{\text{score}} = \frac{\text{g\_measured} - g}{\delta \text{g\_measured}}$$

Pakken `uncertainties` har ufloat metoden `std_score`, den beregner dog med modsat fortegn af definitionen ovenfor.

```python
import uncertainties as unc
g = 9.82
g_measured = unc.ufloat(9.78,0.01)
print(g_measured.std_score(g))
g_measured = unc.ufloat(9.78,0.02)
print(g_measured.std_score(g))
g_measured = unc.ufloat(9.78,0.03)
print(g_measured.std_score(g))
g_measured = unc.ufloat(9.78,0.08)
print(g_measured.std_score(g))
```

**Output:**
```text
4.000000000000092
2.000000000000046
1.3333333333333641
0.5000000000000115
```

**Handwritten Notes:**
- Red underlines on `målt`, $\text{std}_{\text{score}}$, $\text{g\_measured} - g$, and $\delta$ in $\delta\text{g\_measured}$.
- In the code: red box around `g = 9.82`; red underlines under `g_measured`, `9.78`, `0.01`, `9.78` (line 5), `9.78` (line 7), `9.78` and `0.08` (line 9); red arrow pointing to line 10.
- In the output: red arrow pointing to `4.000000000000092` marked `÷` *(rejected)*; `0.5000000000000115` underlined and marked `✓` *(accepted)*.
- Decision rule summary written in red at bottom left:
  - $\text{std}_{\text{score}} < 2 \quad \checkmark$
  - $2 < \text{std}_{\text{score}} < 3 \quad (\checkmark)$
  - $3 < \quad \div$ *(reject)*

---

## Slide 11: Anvendelseseksperiment - sammenligning af to målinger

I anvendelseseksperimenter forsøger man om muligt at bestemme den samme fysiske størrelse på flere forskellige måder. For at afgøre om bestemmelsen giver den "samme" værdi skal man undersøge om de to målinger er sammenlignelige.

Så hvordan sammenligner vi to værdier?

[Diagram: Three stacked plots, each showing a horizontal ruler from $0.0$ to $1.0$ (ticks $1\text{–}9$) with two horizontal measurement points with error bars plotted above it (blue at $y = 4.0$, green at $y = 3.5$):
1. Top plot ("We are close!"): blue point at $x \approx 0.20 \pm 0.10$, green point at $x \approx 0.33 \pm 0.10$ — error bars overlap.
2. Middle plot ("We are not close!"): blue point at $x \approx 0.20 \pm 0.10$, green point at $x \approx 0.67 \pm 0.10$ — widely separated.
3. Bottom plot ("Blue: We are close! Green: We are not close!"): blue point at $x \approx 0.20 \pm 0.10$ (wide error bar), green point at $x \approx 0.40 \pm 0.03$ (narrow error bar) — illustrating asymmetry when uncertainties differ.]

**Handwritten Notes:**
- Red underline under `vi to værdier?`.
- Small red mark on the blue data point in the bottom plot.

---

## Slide 12: Sammenligning af to målinger

- Hvornår er to målinger overensstemmende?
  $$x \pm \delta x \quad \text{og} \quad y \pm \delta y.$$
- Hvis de to størrelser er ens er deres differens "nul"
  $$z = x - y$$
- Usikkerheden på differencen er
  $$\delta z = \sqrt{\delta x^2 + \delta y^2}$$
- $\text{std}_{\text{score}} = \dfrac{|z|}{\delta z}$ måler hvor mange usikkerheder differencen er fra nul.

```python
import numpy as np
import uncertainties as unc
g1 = unc.ufloat(9.76,0.03)
g2 = unc.ufloat(9.83,0.05)
dg = g1 - g2
print(dg)
print(np.abs(dg.nominal_value)/dg.std_dev)
g2 = unc.ufloat(9.85,0.02)
dg = g1 - g2
print(dg)
print(np.abs(dg.nominal_value)/dg.std_dev)
```

**Output:**
```text
-0.07+/-0.06
1.2004900959975666
-0.09+/-0.04
2.4961508830135273
```

**Handwritten Notes:**
- Red underlines under $x$, $\delta x$, $y$, $\delta y$, $z$, $x$, $y$, and $\delta z$.
- In the code: red underlines on `9.76`, `0.03`, `9.83`, `0.05`, `9.85`, `0.02`; red arrow pointing to `dg = g1 - g2` (line 5) and to line 8 (`g2 = unc.ufloat(9.85,0.02)`).
- In the output: red arrows pointing to `-0.07+/-0.06` and `1.2004900959975666`; red boxes drawn around `1.2004900959975666` and `2.4961508830135273`.

---

## Slide 13: Sammenligning af to målinger (Worked Example)

[Diagram: Cropped "Test of learning" bar chart from Deslauriers et al. (2019), showing passive (light grey, $\approx 0.641$) and active (dark grey, $\approx 0.732$) bars with error bars, and handwritten red dashed lines extending horizontally from the top of both bars to the y-axis.]

*Reference:*
Measuring actual learning versus feeling of learning in response to being actively engaged in the classroom
Louis Deslauriers, Logan S. McCarty, Kelly Miller, Kristina Callaghan, and Greg Kestin
*PNAS* | September 24, 2019 | vol. 116 | no. 39 | 19251–19257

**Handwritten Notes:**
- Comparing the passive and active test-of-learning scores (note: the lecturer initially wrote `Active s.` on the first line and `passive s.` on the second line, then drew a curved red arrow swapping the two labels so that passive corresponds to $0.641 \pm 0.021$ and active corresponds to $0.732 \pm 0.022$):
  $$\text{passive s. } (\leftrightarrow \text{Active s.}): \quad x \pm \delta x = 0.641 \pm 0.021$$
  $$\text{Active s. } (\leftrightarrow \text{passive s.}): \quad y \pm \delta y = 0.732 \pm 0.022$$
- Difference:
  $$|z| = |x - y| = |0.641 - 0.732| = \underline{0.09072}$$
- Uncertainty on the difference:
  $$\delta z = \sqrt{\delta x^2 + \delta y^2} = \sqrt{0.021^2 + 0.022^2} = \underline{0.032}$$
- Standard score:
  $$\text{std}_{\text{score}} = \frac{|z|}{\delta z} = \frac{0.09072}{0.032} \approx \underline{\underline{2.87}}$$

> **[Formula Verification Note]**
> Using the rounded three-digit numbers shown on the slide:
> $|0.641 - 0.732| = 0.091$, $\sqrt{0.021^2 + 0.022^2} = \sqrt{0.000925} \approx 0.03041$, which gives $|z|/\delta z \approx 2.99$.
> The handwritten intermediate values ($0.09072$, $0.032$, and $2.87$) reflect unrounded/paper values or slightly different standard-error rounding; note also that $0.09072 / 0.032 = 2.835$.

---

## Slide 14: Design af eksperimenter

[Diagram: Simple pendulum hanging from a horizontal ceiling. A dashed vertical equilibrium line drops from the pivot. The pendulum string of length $l$ is displaced to the right, holding a blue circular bob of mass $m$. A horizontal double-headed arrow beneath the bob denotes the horizontal amplitude $A$.]

Vi ønsker at bestemme svingningstiden, $T$, for et pendul.

$$T = f(m, g, l, A).$$

Vi kunne måle svingningstiden for forskellige kombinationer af parametrene til funktionen.
- $10$ forskellige værdier af hver parameter giver $10 \cdot 10 \cdot 10 \cdot 10 = 10000$.

Vi ønsker en systematisk metode til designe eksperimenter
- Naturlige skalaer
- Dimensionsløse størrelser

**Handwritten Notes:**
- Red annotation $[\text{m/s}^2]$ with arrow pointing to $g$ in $T = f(m, g, l, A)$; $m$ underlined; small red check near $l$ on diagram.
- Above the four factors of $10$ in $10 \cdot 10 \cdot 10 \cdot 10 = 10000$, labeled respectively: $m$, $g$, $l$, $A$; the first `10` is underlined.
- Natural scales box (bottom left):
  $$\begin{aligned}
  \text{masse:} \quad & \mu = m \\
  \text{længde:} \quad & \lambda = l \\
  \text{tid:} \quad & \tau = \sqrt{l/g}
  \end{aligned}$$
- Dimensional check of $\tau$:
  $$\sqrt{\frac{\text{m}}{(\text{m/s}^2)}} = \sqrt{\text{s}^2} = [\text{s}]$$
- Dimensionless reformulation (bottom center):
  $$\frac{T}{\tau} = f\left(\frac{m}{\mu},\; \frac{g}{\lambda/\tau^2},\; \frac{l}{\lambda},\; \frac{A}{\lambda}\right)$$
  $$\underbrace{\frac{T}{\sqrt{l/g}}}_{\pi_1} = f\left(\frac{m}{m},\; \frac{g}{l/(l/g)},\; \frac{l}{l},\; \frac{A}{l}\right) = f\left(1, 1, 1, \underbrace{\frac{A}{l}}_{\pi_2}\right)$$
  $$\pi_1 = F(\pi_2)$$
- [Diagram (handwritten, bottom right): 2D coordinate axes with vertical axis $\pi_1$ and horizontal axis $\pi_2$, showing a rising line with a slope triangle illustrating that only a single 1D function $F(\pi_2)$ needs to be measured.]

---

## Slide 15: Naturlige skalaer & dimensionsløse størrelser

[Diagram: Same simple pendulum diagram as Slide 14 showing length $l$, mass $m$, and amplitude $A$.]

I vores problem har vi en model for svingningstiden

$$T = f(m, g, l, A)$$

Ved at indføre de valgte referencer bliver denne ligning til

$$\frac{T}{\sqrt{l/g}} = f\left(\frac{m}{m}, \frac{g}{l/(l/g)}, \frac{l}{l}, \frac{A}{l}\right) = f\left(1, 1, 1, \frac{A}{l}\right) = F\left(\frac{A}{l}\right)$$

[Diagram: Plot of $\frac{T}{\sqrt{l/g}}$ (y-axis, from $6.3$ to $7.1$) versus $\frac{A}{l}$ (x-axis, from $0.0$ to $1.0$). A horizontal blue dashed line marks $2\pi \approx 6.283$. Black `+` markers start at $2\pi$ near $A/l = 0$ and curve monotonically upward, reaching $\approx 6.4$ at $A/l = 0.5$ and $\approx 7.08$ near $A/l = 0.98$.]

**Handwritten Notes:**
- Red bracket under $m$ in $T = f(m, g, l, A)$.
- On the plot: red label $\pi_1$ next to y-axis $\frac{T}{\sqrt{l/g}}$, red label $\pi_2$ next to x-axis $\frac{A}{l}$ (with underline); red curve traced smoothly over the data points up to $A/l \approx 0.7$ with a red arrow pointing to it labeled $F$.

---

## Slide 16: Hvordan bestemmer man tyngdeaccelerationen? (Student Exercise)

**Student Exercise**

Vi har problemet $g = f(t, h)$.

**Hvad er de naturlige skalaer ?**
*(Timer: 2 min, 1 min, Time!)*

**Hvordan omformuleres problemet, så vi kan finde $F$ ?**
*(Timer: 3 min, 2 min, 1 min, Time!)*

**Handwritten Notes:**
- Top-right red boxed note: `G. I. Taylor   Trinity test`
- Red underlines under $t$ and $h$ in $g = f(t, h)$.
- Natural scales (boxed in red):
  $$\tau = t$$
  $$\lambda = h$$
- Reformulation:
  $$\frac{g}{(\lambda/\tau^2)} = f\left(\frac{t}{\tau},\; \frac{h}{\lambda}\right) = f\left(\frac{t}{t},\; \frac{h}{h}\right) = \underbrace{f(1, 1)}_{= k} = k$$
  $$\frac{g}{(h/t^2)} = k \Leftrightarrow \boxed{g = k \cdot \frac{h}{t^2}}$$

---

## Slide 17: Hvordan bestemmer man tyngdeaccelerationen?

Vi har problemet $g = f(t, h)$.

$$g = k \frac{h}{t^2}$$

Problem: vi kender ikke $k$ (og $g$).

Analysen gælder også for andre bevægelser med konstant acceleration:
Vi har (fx med et skråplan) problemet $a = f(t, l)$. Der må gælde

$$a = k \frac{l}{t^2}$$

Vi kan fx måle acceleration af et legeme der glider ned ad et skråplan, samtidig med at vi måler længde og tid.

**Handwritten Notes:**
- Red underlines under `et skråplan`, $a$ in $a = f(t, l)$, and $a$ in $a = k \frac{l}{t^2}$.

---

## Slide 18: Hvordan bestemmer man tyngdeaccelerationen? (Skråplanseksperiment)

- Vi har ved et skråplanseksperiment målt samhørende værdier af acceleration, længde og tid. Her beregner vi ud fra disse værdier værdien af konstanten, $k$. Værdien ligger tæt på $2$.

```python
import numpy as np
a = np.array([0.37,0.56,0.89,1.4])
l = np.array([0.30,0.50,0.90,1.0])
t = np.array([1.29,1.31,1.41,1.23])
k = a*t**2/l
print(k)
```

**Output:**
```text
[2.05239  1.922032 1.96601  2.11806 ]
```

**Handwritten Notes:**
- Red underline under `2.` in the text.
- In the code: red underlines under `a`, `l`, `t`; red arrow pointing to `k` on line 5; small red check mark at top right.
- Four small red arrows pointing upward at each of the four printed $k$ values (`2.05239`, `1.922032`, `1.96601`, `2.11806`).

---

## Slide 19: Hvordan bestemmer man tyngdeaccelerationen? (Middelværdi og standard score for $k$)

- Vi beregner nu middelværdi og spredning (usikkerhed) for konstanten, $k$.
  $$k = 2.01 \pm 0.04$$
- $k = 2$; har en standard score på $-0.33$ dvs. at vi ikke kan afvise at $k = 2$.

```python
k_mean = np.mean(k)
k_sdom = np.std(k,ddof=1)/np.sqrt(np.size(k))
import uncertainties as unc
k = unc.ufloat(k_mean,k_sdom)
print(k)
print(k.std_score(2.0))
```

**Output:**
```text
2.01+/-0.04
-0.33356446901888265
```

**Handwritten Notes:**
- Red underlines on `2.01`, `2.`, `k` (line 1), `2.0` (line 6), and `-0.3335` in the output.
- Derivation written in red below the output:
  $$\frac{a \cdot t^2}{l} = k = 2 \Leftrightarrow \boxed{l(t) = \frac{1}{2} a t^2}$$
  - Arrow pointing up to $l(t) = \frac{1}{2} a t^2$ labeled: `Slide 3, kinematik 1D`
  - Curved red arrow pointing down to:
    $$\boxed{h(t) = \frac{1}{2} g \cdot t^2} \quad \text{frit fald}$$

---

## Slide 20: Regressionsanalyse

Givet måledata $(x_1, y_1), (x_2, y_2), \dots, (x_N, y_N)$.
Hvordan findes parametre så $y = A + Bx$, beskriver data "bedst" muligt.
Vælg parametrene så kvadratafvigelsen

$$d = \sum_{i=1}^{N} (y_i - A - Bx_i)^2$$

minimeres.

$d$ kaldes også for RSS (residual sum of squares).

[Diagram: Scatter plot of $N = 10$ black data points ($x$ from $64$ to $73$, $y$ from $130$ to $210$) with a positively sloped linear regression line running from $(65, \approx 153)$ to $(73, \approx 193)$. A black horizontal arrow extends from the RSS equation to the vertical deviation at $x = 67$.]

**Handwritten Notes:**
- Red vertical line segment drawn on the plot connecting the data point at $(67, \approx 178)$ (highlighted with a red dot) straight down to the fitted line at $(67, \approx 163)$, illustrating a single residual $y_i - (A + Bx_i)$.

---

## Slide 21: Oversigt (Lineær regression)

Givet måledata $(x_1, y_1), (x_2, y_2), \dots, (x_N, y_N)$.
Det antages, at usikkerheden på $x$ værdierne kan negliceres. $y$ usikkerhederne antages ens.

$$y = A + Bx$$

$$A = \frac{\sum x^2 \sum y - \sum x \sum xy}{N \sum x^2 - (\sum x)^2}$$

$$B = \frac{N \sum xy - \sum x \sum y}{N \sum x^2 - (\sum x)^2}$$

$$\delta y = \sqrt{\frac{1}{N - 2} \cdot \sum_{i=1}^{N} (y_i - A - Bx_i)^2}$$

$$\delta A = \delta y \sqrt{\frac{\sum x^2}{N \sum x^2 - (\sum x)^2}}$$

$$\delta B = \delta y \sqrt{\frac{N}{N \sum x^2 - (\sum x)^2}}$$

[Diagram: Same scatter plot with linear regression line as Slide 20 ($x \in [64, 73]$, $y \in [130, 210]$).]

**Handwritten Notes:**
- Red box around $y = A + Bx$, with $A$ and $B$ circled; red underlines under $A$, $B$, $\delta A$, and $\delta B$; curved red arrows connecting the boxed $y = A + Bx$ down to $\delta A$ and $\delta B$.

---

## Slide 22: Python (`curve_fit`)

```python
from scipy.optimize import curve_fit
def f(x,A,B):
    return A+B*x
param,cov = curve_fit(f,x,y)
print(param)
print(np.sqrt(np.diag(cov)))
import uncertainties as unc
A = unc.ufloat(param[0],np.sqrt(np.diag(cov))[0])
B = unc.ufloat(param[1],np.sqrt(np.diag(cov))[1])
print('A = {}'.format(A))
print('B = {}'.format(B))
x_values = np.linspace(t[0],t[-1],100)
plt.figure()
plt.plot(x,y,'b+')
plt.plot(x_values,f(x_values,*param),'r--')
plt.show()
```

**Output:**
```text
[3.01025173 0.19700328]
[0.00818197 0.00699436]
A = 3.010+/-0.008
B = 0.197+/-0.007
```

[Diagram: Plot of $y$ (from $3.0$ to $3.4$) versus $x$ (from $0.00$ to $2.00$). Blue `+` data points follow a linear upward trend from $(0.00, \approx 2.97)$ to $(2.00, \approx 3.40)$, closely fitted by a red dashed line $y = 3.010 + 0.197x$.]

**Handwritten Notes:**
- Red box around `def f(x,A,B): return A+B*x`, with `A` and `B` underlined; red arrow pointing to line 4 (`curve_fit`); long curved red arrow linking the boxed model `f` down to `A = 3.010+/-0.008` (with `A` and `B` underlined and an arrow beside `A`).
- On the plot: a large red oscillating cubic-like curve sketched across the graph to illustrate that `curve_fit` is general and can fit arbitrary nonlinear models `f(x, ...)` as well.

---

## Slide 23: Break

**Break**

10 min, 9 min, 8 min, 7 min, 6 min, 5 min, 4 min, 3 min, 2 min, 1 min, Time!

---

## Slide 24: Eksempel: Udled 1D kinematic formel fra et forsøg? (Student Exercise)

**Student Exercise**

En partikel
- $\rightarrow$ starter med starthastighed ($v_1$),
- $\rightarrow$ bevæger sig en strækning ($x$)
- $\rightarrow$ med konstant acceleration ($a$)
- $\rightarrow$ og opnår en slut hastighed ($v_2$).

Modellen vi ønsker at bestemme er

$$v_2 = f(v_1, a, x)$$

**Hvad er de naturlige skalaer ?**
*(Timer: 2 min, 1 min, Time!)*

**Hvordan omformuleres problemet, så vi kan finde $F$ ?**
*(Timer: 3 min, 2 min, 1 min, Time!)*

**Handwritten Notes:**
- Units written in red next to each bullet:
  - $v_1$: $[\text{m/s}]$
  - $x$: $[\text{m}]$
  - $a$: $[\text{m/s}^2]$
  - $v_2$: $[\text{m/s}]$
- Red underlines under $v_1$, $a$, $x$ in $v_2 = f(v_1, a, x)$.
- Natural scales:
  $$\lambda = x$$
  $$\tau = \frac{x}{v_1} \qquad \left[\frac{\text{m}}{(\text{m/s})}\right] = [\text{s}]$$
- Dimensionless reformulation:
  $$\frac{v_2}{(\lambda/\tau)} = f\left(\frac{v_1}{(\lambda/\tau)},\; \frac{a}{(\lambda/\tau^2)},\; \frac{x}{\lambda}\right)$$
  $$\frac{v_2}{x/(x/v_1)} = \underbrace{\frac{v_2}{v_1}}_{\pi_1} = f\left(\frac{v_1}{v_1},\; \frac{a \cdot x}{v_1^2},\; \frac{x}{x}\right) = F\left(\underbrace{\frac{a \cdot x}{v_1^2}}_{\pi_2}\right)$$
- [Diagram (handwritten, bottom right): Axes labeled $\pi_1$ (vertical) and $\pi_2$ (horizontal) with a rising red line labeled $F$, plus a small dashed dip indicating that the exact functional form of $F$ is initially unknown and will be found experimentally.]

---

## Slide 25: Eksempel: Udled 1D kinematic formel fra et forsøg? (Måle data)

**Måle data:**

```python
x = np.array([1.521,4.093,0.988,0.596,2.262,4.202,4.446,2.612,2.559,1.715,4.808,0.949,3.277,1.375,1.395,4.455,2.131,1.056,3.861,0.030,3.605])
a = np.array([-0.169,0.024,0.175,0.179,-0.050,-0.087,0.432,-0.287,0.158,0.108,-0.379,0.244,-0.160,0.333,-0.298,-0.252,-0.116,0.240,0.402,-0.468,-0.379])
v1 = np.array([1.690,4.582,8.889,5.454,9.954,8.430,9.528,1.275,5.392,0.822,2.180,7.152,9.001,8.248,2.239,5.331,7.307,3.985,8.909,6.263,2.657])
v2 = np.array([1.517,4.522,8.940,5.514,10.006,8.345,9.748,0.374,5.451,1.082,1.073,7.149,8.902,8.321,2.069,5.170,7.296,3.960,9.017,6.320,2.098])
```

```python
pi_1 = v2 / v1
pi_2 = a*x / v1**2
import matplotlib.pyplot as plt
plt.figure()
plt.plot(pi_2,pi_1,'bo')
plt.xlabel('$\pi_2$')
plt.ylabel('$\pi_1$')
plt.show()
```

[Diagram: Scatter plot of $\pi_1$ (y-axis, from $0.4$ to $1.2+$) versus $\pi_2$ (x-axis, from $-0.4$ to $0.3$). Blue circular points trace a smooth concave-down curve from $(-0.46, 0.29)$ through $(0.0, 1.0)$ (where many points cluster) up to $(0.27, 1.32)$.]

**Handwritten Notes:**
- Red underlines under `pi_1` and `pi_2` in the code.
- Red circles around the axis labels $\pi_1$ and $\pi_2$ on the plot.
- A red straight line sketched by hand across the blue data points on the plot to test whether the trend looks linear.

---

## Slide 26: Eksempel: Udled 1D kinematic formel fra et forsøg? (Lineær model)

```python
from scipy.optimize import curve_fit
def f(t,A,B):
    return A+B*t
param,cov = curve_fit(f,pi_2,pi_1)
print(param)
print(np.sqrt(np.diag(cov)))
```

**Output:**
```text
[0.99747219 1.35303714]
[0.00668226 0.04373297]
```

```python
plt.figure()
plt.plot(pi_2,f(pi_2,*param),'r-')
plt.plot(pi_2,pi_1,'bo')
plt.xlabel('$\pi_2$')
plt.ylabel('$\pi_1$')
plt.show()
```

[Diagram: Scatter plot of $\pi_1$ ($0.4\text{–}1.4$) vs $\pi_2$ ($-0.4\text{–}0.3$) showing the blue data points and the fitted red straight line $0.997 + 1.353\pi_2$. The line systematically lies above the endpoints and below the middle points around $\pi_2 \in [-0.3, -0.05]$.]

**Handwritten Notes:**
- Red label `Model` with arrow pointing to bracket around `def f(t,A,B): return A+B*t`.
- Under the output values: `0.99` and `1.35` underlined; `0.00668` underlined with arrow labeled $\sigma_A$; `0.043` underlined with arrow labeled $\sigma_B$.
- Arrow pointing from `cov` down to a sketched $2 \times 2$ covariance matrix with the diagonal entries circled:
  $$\begin{pmatrix} \sigma_A^2 & \sigma_A \cdot \sigma_B \\ \sigma_B \cdot \sigma_A & \sigma_B^2 \end{pmatrix}$$
- On the plot: red circles around $\pi_1$ and $\pi_2$; red dashed curve sketched through the blue points highlighting the concave-down curvature missed by the straight line.

> **[Formula Verification Note]**
> In the handwritten covariance matrix sketch, the diagonal entries $\sigma_A^2$ and $\sigma_B^2$ are exact (so `np.sqrt(np.diag(cov))` yields $[\sigma_A, \sigma_B]$). The off-diagonal entries of a general $2 \times 2$ covariance matrix are $\text{cov}(A, B) = \rho_{AB}\,\sigma_A \sigma_B$, where $\rho_{AB} \in [-1, 1]$ is the correlation coefficient (rather than $\sigma_A \sigma_B$ directly unless $|\rho_{AB}| = 1$).

---

## Slide 27: Eksempel: Udled 1D kinematic formel fra et forsøg? (Residuer)

Residuer er forskel på værdi og modelværdi

$$y_i - f(x_i, a, b)$$

Der er tydelige systematiske afvigelser, det vil sige at modellen nok ikke er god.

```python
plt.figure()
plt.plot(pi_2,pi_1-f(pi_2,*param),'ro')
plt.plot([np.min(pi_2),np.max(pi_2)],[0,0],'k--')
plt.xlabel('$\pi_2$')
plt.ylabel('residual $\pi_1$-f($\pi_2$)')
plt.show()
```

[Diagram: Residual plot of $\pi_1 - f(\pi_2)$ (y-axis, from $-0.08$ to $0.06$) versus $\pi_2$ (x-axis, from $-0.4$ to $0.3$), with a black horizontal dashed reference line at $0.00$. Red dots show a clear inverted-U systematic pattern: $-0.08$ at $\pi_2 \approx -0.46$, peaking near $+0.054$ at $\pi_2 \approx -0.19$, crossing $0$ near $\pi_2 = 0$, and dropping to $-0.052$ at $\pi_2 \approx 0.27$.]

**Handwritten Notes:**
- Red underlines under $y_i$ and $f(x_i, a, b)$.
- On the residual plot: red line underneath `residual` $\pi_1 - f(\pi_2)$, red circle around $\pi_2$, a smooth red inverted-U curve drawn through the residual points, and small red `x` marks placed along the $0.00$ dashed line illustrating what ideal random/zero residuals would look like.

---

## Slide 28: Eksempel: Udled 1D kinematic formel fra et forsøg? (Ny kvadratrodsmodel)

```python
from scipy.optimize import curve_fit
def f(t,A,B):
    return np.sqrt(A+B*t)
param,cov = curve_fit(f,pi_2,pi_1,p0=[1,2])
print(param)
print(np.sqrt(np.diag(cov)))
```

**Output:**
```text
[1.00850762 2.00871728]
[0.00854779 0.02802309]
```

[Diagram: Scatter plot of $\pi_1$ ($0.4\text{–}1.2+$) versus $\pi_2$ ($-0.4\text{–}0.3$) showing the blue data points.]

**Handwritten Notes:**
- Written at top of slide comparing the models:
  $$\overset{\text{Ny model}}{\sqrt{A + Bt}} \;\sim\; \overset{\text{gammel}}{A + Bt}$$
- Left side: `Ny Model` with red arrow pointing to red box around `def f(t,A,B): return np.sqrt(A+B*t)`.
- Red brackets with upward arrows underneath the two uncertainties `0.00854779` and `0.02802309`.
- Red underlines next to the axis labels $\pi_1$ and $\pi_2$ on the plot.

---

## Slide 29: Eksempel: Udled 1D kinematic formel fra et forsøg? (Plot af kvadratrodsmodel)

```python
pi_2_values = np.linspace(np.min(pi_2),np.max(pi_2),100)
plt.figure()
plt.plot(pi_2_values,f(pi_2_values,*param),'r-')
plt.plot(pi_2,pi_1,'bo')
plt.xlabel('$\pi_2$')
plt.ylabel('$\pi_1$')
plt.ylim(0,)
plt.grid()
plt.show()
```

[Diagram: Plot of $\pi_1$ (y-axis, from $0.0$ to $1.3+$) versus $\pi_2$ (x-axis, from $-0.4$ to $0.3$) with background grid lines. The solid red square-root curve $f(\pi_2) = \sqrt{A + B\pi_2}$ passes tightly through all blue data points from $(-0.46, 0.29)$ up to $(0.27, 1.32)$.]

**Handwritten Notes:**
- Tiny red vertical tick mark right below the rightmost data point at $\pi_2 \approx 0.27$.

---

## Slide 30: Eksempel: Udled 1D kinematic formel fra et forsøg? (Verifikation og udledt ligning)

```python
from uncertainties import *
A = ufloat(param[0],np.sqrt(np.diag(cov))[0])
B = ufloat(param[1],np.sqrt(np.diag(cov))[1])
print('A = {}'.format(A))
print('B = {}'.format(B))
```

**Output:**
```text
A = 1.009+/-0.009
B = 2.009+/-0.028
```

```python
print(A.std_score(1.0))
print(B.std_score(2.0))
```

**Output:**
```text
-0.9953000717567273
-0.3110748380956594
```

**Handwritten Notes:**
- Left side derivation recovering the 1D kinematics equation:
  $$\pi_1 = \sqrt{A + B\pi_2}$$
  $$\frac{v_2}{v_1} = \sqrt{1 + 2\frac{a \cdot x}{v_1^2}}$$
  $$v_2 = \sqrt{v_1^2 + 2ax}$$
  $$\boxed{v_2^2 = v_1^2 + 2ax}$$
  `1D kinematik ligning (See Slide 3)`
- Right side annotations:
  - Red underlines under `1.009` and `2.009` with vertical bar beside both lines.
  - Red arrows pointing to `1.0` and `2.0` in the `std_score` calls.
  - Next to the `std_score` outputs (`-0.995...` and `-0.311...`, both $< 2$ in magnitude): `A = 1` and `B = 2`.

---

## Slide 31: Faldtid med luftmodstand

Vi betragter en model af faldtiden for et legeme der påvirkes af luftmodstand.

$$t = f(m, g, h, k)$$

$t$ er faldtiden, $m$ er massen, $g$ er tyngdeaccelerationen, $h$ er højden og $k$ er en luftmodstandskoefficient.
Luftmodstanden antages at have størrelse $F = kv$.

$$[k] = \frac{[F]}{[v]} = \frac{\text{MLT}^{-2}}{\text{LT}^{-1}} = \text{MT}^{-1}$$

Dimensionsmatricen viser eksponenter for dimensionen af grundenhederne for de fysiske størrelser. Denne matrix viser sig at være meget brugbar når vi skal finde karakteristiske størrelser for systemet.

| | $m$ | $g$ | $h$ | $k$ |
| :--- | :---: | :---: | :---: | :---: |
| $\text{M}$ | $1$ | $0$ | $0$ | $1$ |
| $\text{L}$ | $0$ | $1$ | $1$ | $0$ |
| $\text{T}$ | $0$ | $-2$ | $0$ | $-1$ |

**Handwritten Notes:**
- Red underline under $f$ and small red arrows pointing up to $m$, $g$, and $k$ in $t = f(m, g, h, k)$.
- Red circle around the entry $1$ in row $\text{M}$, column $m$ of the dimensional matrix.

---

## Slide 32: Faldtid med luftmodstand (Karakteristiske størrelser)

For at undersøge relationen $t = f(m, g, h, k)$ vil vi bestemme karakteristiske masser, længde og tider, $\mu, \lambda, \tau$.

I stedet for at måle vores størrelser i SI systemet vil vi måle masser, længder og tider i forhold til disse karakteristiske størrelser. Dermed forsvinder enhederne fra ligningerne. Ligningen bliver dermed

$$\frac{t}{\tau} = f\left(\frac{m}{\mu},\; \frac{g}{\lambda/\tau^2},\; \frac{h}{\lambda},\; \frac{k}{\mu/\tau}\right)$$

Umiddelbart ser det ud til at problemet er blevet mere kompliceret (der er fx flere størrelser end før), men vi har endnu ikke bestemt, $\mu, \lambda, \tau$, og vi vil netop forsøge at bestemme dem så problemet bliver simplere.

Spørgsmålet er nu hvordan vi bestemmer de karakteristiske størrelser, $\mu, \lambda, \tau$.

**Handwritten Notes:**
- Red underline under $\mu, \lambda, \tau$ in the first paragraph.
- Red arrow pointing to the dimensionless equation and small red arrow pointing up to $\mu$ in $\frac{m}{\mu}$.

---

## Slide 33: Naturlige skalaer for et problem (Karakteristisk masse)

Find karakteristisk masse for problemet.

Vi ønsker at produktet giver en karakteristisk masse.

For at begge sider er ens må eksponenterne opfylde ligningerne.

**Handwritten Notes:**
- Underline under `karakteristisk masse`, followed by $t = f(m, g, h, k)$ (underlined) and ansatz:
  $$\mu = m^A \cdot g^B \cdot h^C \cdot k^D$$
- Dimensional expansion:
  $$\begin{aligned}
  \mu &= m^A \cdot g^B \cdot h^C \cdot k^D \\
      &= \text{M}^A \cdot (\text{L}/\text{T}^2)^B \cdot \text{L}^C \cdot (\text{M} \cdot \text{T}^{-1})^D \\
      &= \text{M}^A \cdot \text{L}^B \cdot \text{T}^{-2B} \cdot \text{L}^C \cdot \text{M}^D \cdot \text{T}^{-D}
  \end{aligned}$$
- Equating exponents with $\text{M}$:
  $$\text{M} = \text{M}^{A+D} \cdot \text{L}^{B+C} \cdot \text{T}^{-2B-D}$$
  $$\begin{aligned}
  A + D &= 1 \quad (\text{giver masse}) \\
  B + C &= 0 \quad (\text{ingen længde}) \\
  -2B - D &= 0 \quad (\text{inge[n] tid})
  \end{aligned}$$

---

## Slide 34: Naturlige skalaer for et problem (Ligningssystem for $\mu$)

Find karakteristisk masse for problemet.

$$\mu = m^A g^B h^C k^D$$

$$A + D = 1 \quad \text{(giver massedimension)}$$
$$B + C = 0 \quad \text{(ingen længededimension)}$$
$$-2B - D = 0 \quad \text{(ingen tidsdimension)}$$

Der er **3 ligninger med 4 ubekendte.**
- Vi vælger at varierer $C$ og laver en tabel over resultaterne med den karakteristiske masser.

---

## Slide 35: Faldtid med luftmodstand (Tabel over karakteristiske masser)

Der er fire ligninger med tre ubekendte, så for at bestemme en løsning må vi vælge en af eksponenterne. Ved at prøve forskellige eksponenter for en af variablene får vi forskellige karakteristiske masser. Vi vælger at **variere $C$** og laver en tabel over resultaterne med den karakteristiske masser.

$$[\text{M}^{A+D} \text{L}^{B+C} \text{T}^{-2B-D}] = \text{M}$$

For at begge sider er ens må eksponenterne opfylde ligningerne

$$A + D = 1 \quad \text{(giver massedimension)}$$
$$B + C = 0 \quad \text{(ingen længededimension)}$$
$$-2B - D = 0 \quad \text{(ingen tidsdimension)}$$

| $A$ | $B$ | $C$ | $D$ | Karakteristisk masse $\mu$ |
| :---: | :---: | :---: | :---: | :---: |
| $1$ | $0$ | $0$ | $0$ | $m$ *(highlighted in red, orange arrow)* |
| $-1$ | $-1$ | $1$ | $2$ | $\dfrac{hk^2}{mg}$ |
| $3$ | $1$ | $-1$ | $-2$ | $\dfrac{m^3 g}{hk^2}$ |
| $-3$ | $-2$ | $2$ | $4$ | $\dfrac{h^2 k^4}{m^3 g^2}$ |
| $5$ | $2$ | $-2$ | $-4$ | $\dfrac{m^5 g^3}{h^2 k^4}$ |

**Handwritten Notes:**
- Red underlines on column header $C$; on $0, 0, 0$ in row 1; on $-1, -1, 1, 2$ in row 2; and on $B$ and $D$ in $-2B - D = 0$.
- Red arrow pointing to $m$ (row 1) and red box drawn around $\dfrac{hk^2}{mg}$ (row 2).

> **[Formula Verification Note]**
> Two errata appear on the original slide:
> 1. The opening sentence states *"Der er fire ligninger med tre ubekendte"* (four equations with three unknowns); as correctly written on Slide 34, there are **3 equations with 4 unknowns** ($A, B, C, D$).
> 2. In the final row of the table ($A = 5, B = 2, C = -2, D = -4$), the fraction is printed as $\dfrac{m^5 g^3}{h^2 k^4}$ with $g^3$ instead of $g^2$. Since $B = 2$, the verified characteristic mass is:
>    $$\mu = m^5 g^2 h^{-2} k^{-4} = \frac{m^5 g^2}{h^2 k^4}$$
>    (Dimensional check: $[\frac{m^5 g^2}{h^2 k^4}] = \text{M}^5 (\text{LT}^{-2})^2 \text{L}^{-2} (\text{MT}^{-1})^{-4} = \text{M}$.)

---

## Slide 36: Faldtid med luftmodstand (Aflæsning fra dimensionsmatricen)

Ligningerne vi fandt var

$$A + D = 1$$
$$B + C = 0$$
$$-2B - D = 0$$

Der også kan skrives som

$$1 \cdot A + 0 \cdot B + 0 \cdot C + 1 \cdot D = 1$$
$$0 \cdot A + 1 \cdot B + 1 \cdot C + 0 \cdot D = 0$$
$$0 \cdot A - 2 \cdot B + 0 \cdot C - 1 \cdot D = 0$$

Vi har tidligere opstillet en dimensionsmatrix men ikke benyttet den.

| | $m$ | $g$ | $h$ | $k$ |
| :--- | :---: | :---: | :---: | :---: |
| $\text{M}$ | $1$ | $0$ | $0$ | $1$ |
| $\text{L}$ | $0$ | $1$ | $1$ | $0$ |
| $\text{T}$ | $0$ | $-2$ | $0$ | $-1$ |

Hvis vi sammenligner de tre ligninger i $A, B, C, D$ og rækkerne i dimensionsmatricen ser vi at vi kan aflæse ligningerne af matricen.

Har vi opstillet dimensionsmatricen er der derfor ikke behov for at udføre alle dimensionsberegningerne for at finder ligninger for $A, B, C, D$, disse kan direkte skrives op og løses.

**Handwritten Notes:**
- Red bracket on the left of the three expanded linear equations with a curved red arrow pointing down to row $\text{M}$ of the dimensional matrix.
- Small red underlines/dots highlighting corresponding matrix and equation coefficients: `1, 0, 0` (column $m$) and `0, 1, -2` (column $g$).

---

## Slide 37: Faldtid med luftmodstand (Karakteristisk længde)

Find **karakteristisk længde** for problemet.

$$\lambda = m^A g^B h^C k^D \quad \text{hvor } [m^A g^B h^C k^D] = \text{L}$$

$$[\text{M}^{A+D} \text{L}^{B+C} \text{T}^{-2B-D}] = \text{L}$$

$$A + D = 0$$
$$B + C = 1$$
$$-2B - D = 0$$

| $A$ | $B$ | $C$ | $D$ | Karakteristisk længde $\lambda$ |
| :---: | :---: | :---: | :---: | :---: |
| $0$ | $0$ | $1$ | $0$ | $h$ *(highlighted in red, orange arrow)* |
| $-2$ | $-1$ | $2$ | $2$ | $\dfrac{h^2 k^2}{m^2 g}$ |
| $2$ | $1$ | $0$ | $-2$ | $\dfrac{m^2 g}{k^2}$ |
| $-4$ | $-2$ | $3$ | $4$ | $\dfrac{h^3 k^4}{m^4 g^2}$ |
| $4$ | $2$ | $-1$ | $-4$ | $\dfrac{m^4 g^2}{hk^4}$ |

**Handwritten Notes:**
- Red underline under `karakteristisk længde`.
- Red bracket under $\text{L}^{B+C}$ and red brackets enclosing the three equations.
- Red circle around $h$ (row 1) and small red arrow pointing to $\dfrac{h^2 k^2}{m^2 g}$ (row 2).

---

## Slide 38: Faldtid med luftmodstand (Karakteristisk tid)

Find **karakteristisk tid** for problemet.

$$\tau = m^A g^B h^C k^D \quad \text{hvor } [m^A g^B h^C k^D] = \text{T}$$

$$[\text{M}^{A+D} \text{L}^{B+C} \text{T}^{-2B-D}] = \text{T}$$

$$A + D = 0$$
$$B + C = 0$$
$$-2B - D = 1$$

| $A$ | $B$ | $C$ | $D$ | Karakteristisk tid $\tau$ |
| :---: | :---: | :---: | :---: | :---: |
| $1$ | $0$ | $0$ | $-1$ | $\dfrac{m}{k}$ *(highlighted in red, orange arrow)* |
| $-1$ | $-1$ | $1$ | $1$ | $\dfrac{hk}{mg}$ |
| $3$ | $1$ | $-1$ | $-3$ | $\dfrac{m^3 g}{hk^3}$ |
| $-3$ | $-2$ | $2$ | $3$ | $\dfrac{h^2 k^3}{m^3 g^2}$ |
| $5$ | $2$ | $-2$ | $-5$ | $\dfrac{m^5 g^2}{h^2 k^5}$ |

**Handwritten Notes:**
- Red underlines under $1$ and $-1$ in the first row of the table.

---

## Slide 39: Faldtid med luftmodstand (Indsættelse af de simpleste skalaer)

Ud fra de, i princippet uendelig mange karakteristiske størrelser, vælger man gerne de simplest mulige.

Vi vælger her $\mu = m,\; \lambda = h,\; \tau = \dfrac{m}{k}$.

Disse skalaer indsætter vi i ligningen

$$\frac{t}{\tau} = f\left(\frac{m}{\mu},\; \frac{g}{\lambda/\tau^2},\; \frac{h}{\lambda},\; \frac{k}{\mu/\tau}\right)$$

hvorved vi får

$$\frac{t}{\dfrac{m}{k}} = f\left(\frac{m}{m},\; \frac{g}{h/\left(\dfrac{m}{k}\right)^2},\; \frac{h}{h},\; \frac{k}{m/\left(\dfrac{m}{k}\right)}\right)$$

der kan simplificeres til

$$\frac{t}{\dfrac{m}{k}} = f\left(1,\; \frac{m^2 g}{hk^2},\; 1,\; 1\right) = F\left(\frac{m^2 g}{hk^2}\right)$$

**Handwritten Notes:**
- Red box around $\mu = m,\; \lambda = h,\; \tau = \dfrac{m}{k}$.
- Red arrows `→` to the left of all three display equations.
- Red labels $\pi_1$ under $\dfrac{t}{m/k}$ and $\pi_2$ under $\dfrac{m^2 g}{hk^2}$ in the final equation.

---

## Slide 40: Faldtid med luftmodstand (Opsummering)

**Model af faldtiden for et legeme der påvirkes af luftmodstand:**

$$t = f(m, g, h, k)$$

Luftmodstanden antages at have størrelse $F = kv$.

**Dimensionsløs formulering af modellen:**

$$\frac{t}{\dfrac{m}{k}} = F\left(\frac{m^2 g}{hk^2}\right)$$

I eksperimenterne vil vi for forskellige **højder/masser** måle faldtiden og så plotte $\dfrac{t}{\frac{m}{k}}$ som funktion af $\dfrac{m^2 g}{hk^2}$.

**Handwritten Notes:**
- Red underlines under $t$, $f$, $F$, and $kv$ in the top box.
- In the bottom box: $\pi_1$ written beneath $\dfrac{t}{m/k}$, upward red arrow pointing to $F$, and $\pi_2$ written beneath $\dfrac{m^2 g}{hk^2}$.

---

## Slide 41: Dimensionsløs formulering af problem (Datakollaps)

$$\frac{t}{\dfrac{m}{k}} = F\left(\frac{m^2 g}{hk^2}\right)$$

[Diagram: Three side-by-side plots of $\pi_1 = t/(m/k)$ (y-axis, $0$ to $5$) versus $\pi_2 = m^2 g / (h k^2)$ (x-axis, $0$ to $40$):
1. Left plot ("Variation af højde, $h$"): green `+` markers decreasing sharply from $(0.3, \approx 3.5)$ down to $(5, \approx 0.9)$ and asymptotically flattening toward $\approx 0.2\text{–}0.3$ for $\pi_2 \in [10, 39]$.
2. Middle plot ("Variation af masse, $m$"): red `+` markers following the identical decaying curve from $(0.3, \approx 3.3)$ down to $(24, \approx 0.35)$.
3. Right plot ("Data fra variation af masse, $m$ og højde, $h$"): both green `+` and red `+` datasets overlaid on the same axes, collapsing cleanly onto a single universal curve $F(\pi_2)$.]

**Handwritten Notes:**
- Red circle around $h$ in the left plot title, red circle around $m$ in the middle plot title, and red underlines under $m$ and $h$ in the right plot title.
- Smooth red curve traced by hand along the data points in all three plots to emphasize that varying $h$ and varying $m$ yield the exact same dimensionless curve.

---

## Slide 42: Data analyse – uden luftmodstand (Student Exercise)

```python
from scipy.optimize import curve_fit
def fit(t,A,B):
    return A*t**B
param,cov = curve_fit(fit,h_values,t_values)
display(param)
display(np.sqrt(np.diag(cov)))
```

**Output:**
```text
array([0.45129368, 0.5       ])
array([7.83131354e-17, 6.75349626e-17])
```

[Diagram: Plot of fall time $T$ (s) (y-axis, $0.4$ to $2.0$) versus drop height $h$ (m) (x-axis, $0$ to $20.0$). Blue `+` data points follow a square-root curve from $(1.0, \approx 0.45)$ through $(10.0, \approx 1.43)$ to $(20.0, \approx 2.02)$, matched exactly by the black dashed fitted curve $T = 0.45129\,h^{0.5}$.]

**Student Exercise**
Hvad er $a$ i forsøget? (brug: $h = \frac{1}{2} a T^2$)
*(Timer: 3 min, 2 min, 1 min, Time!)*

**Handwritten Notes:**
- Red box around `def fit(t,A,B): return A*t**B`; large red brackets around the two output arrays with `A` labeled under `0.45129368` and `B` labeled under `0.5`.
- Red box around `(brug:` $h = \frac{1}{2} a T^2$`)` with $h$ underlined and an upward red arrow from $g$ pointing to $a$.
- On the plot: red lines beside `T (s)` and under `h (m)`; `1.4` circled on the y-axis with red dashed lines extending horizontally to the data point at $h = 10.0\text{ m}$ and vertically down to $10.0$.
- Solution derivation at bottom:
  $$\sqrt{\frac{2h}{a}} = T$$
  $$\underbrace{\sqrt{\frac{2}{a}}}_{A} \cdot \underbrace{\sqrt{h}}_{h^{1/2}} = T$$
  $$0.45129 = \sqrt{2/a}$$
  $$a = \frac{2}{0.45^2} = \underline{\underline{9.82}} = g$$

> **[Formula Verification Note]**
> Evaluating with the full fitted parameter gives $a = \dfrac{2}{0.45129368^2} = 9.8200\text{ m/s}^2$, matching the handwritten result $9.82$ (whereas using the rounded shorthand $0.45^2$ alone would give $2/0.45^2 \approx 9.88$).

---

## Slide 43: Data analyse – med luftmodstand

```python
from scipy.optimize import curve_fit
def fit(t,A,B):
    return A*t**B
param,cov = curve_fit(fit,h_values,t_values)
display(param)
display(np.sqrt(np.diag(cov)))
```

**Output:**
```text
array([0.41078282, 0.74409693])
array([0.01123085, 0.0103219 ])
```

[Diagram: Plot of fall time $T$ (s) (y-axis, $0.5$ to $4.0$) versus height $h$ (m) (x-axis, $0$ to $20.0$) for motion with air resistance. Blue `+` data points rise from $(1.0, \approx 0.51)$ to $(20.0, \approx 3.88)$. A black dashed power-law fit $T = 0.411\,h^{0.744}$ runs close to the points but shows slight systematic curvature mismatch.]

**Handwritten Notes:**
- Red underline under `med` in the title.
- Red box around `def fit(t,A,B): return A*t**B`.

---

## Slide 44: Data analyse – med luftmodstand (Residuer)

```python
plt.figure()
plt.plot(h_values,t_values-fit(h_values,*param),'b+')
plt.plot([0,20],[0,0],'k--')
plt.xlabel('$h$ (m)')
plt.ylabel('Residual')
plt.show()
print(np.std(t_values-fit(h_values,*param),ddof=2))
print(max(t_values-fit(h_values,*param)))
```

**Output:**
```text
0.045711702403701454
0.10200843106925883
```

[Diagram: Residual plot of `Residual` (y-axis, from $-0.04$ to $0.10$) versus $h$ (m) (x-axis, from $0.0$ to $20.0$) with a horizontal black dashed zero line. Blue `+` points display a pronounced U-shaped systematic residual curve: starting at $+0.102$ at $h = 1\text{ m}$, crossing $0$ near $h = 5.5\text{ m}$, reaching a minimum of $-0.042$ around $h = 10\text{–}11\text{ m}$, crossing $0$ again near $h = 16.5\text{ m}$, and rising to $+0.066$ at $h = 20\text{ m}$.]

**Handwritten Notes:**
- Red circles around `Residual` (y-axis) and `h` (x-axis).
- Smooth red U-shaped curve drawn through the blue residual points.
- Red annotation `luftmodstand` $D \cdot v^2$ with an arrow pointing to the rising right branch of the residual curve (noting quadratic drag / non-power-law behavior).

---

## Slide 45: Vevox Quiz — Naturlige skalaer (Question Slide)

*Vevox Question Slide (ID: 153-621-205, 107/55)*

I forbindelse med et eksperiment undersøges modellen

$$a = f(m, v, L, g, F),$$

hvor $a$ er en acceleration, $m$ er en masse, $v$ er en hastighed, $L$ er en længde, $g$ er tyngdeaccelerationen, $F$ er en kraft.

**Hvilke af følgende er naturlige skaler for længde ($\lambda$) og tid ($\tau$) i modellen?**

- A) $\lambda = v$ (0%)
- B) $\lambda = L$ (0%)
- C) $\lambda = vL$ (0%)
- D) $\lambda = v^2 / g$ (0%)
- E) $\tau = L / g$ (0%)
- F) $\tau = L / v$ (0%)
- G) $\tau = v / L$ (0%)
- H) $\tau = \sqrt{mL/F}$ (0%)
- I) Ved ikke (0%)

---

## Slide 46: Vevox Quiz — Naturlige skalaer (Results & Notes)

*Vevox Preparing Results (ID: 153-621-205, 107 responses)*

Same problem statement as Slide 45: $a = f(m, v, L, g, F)$.

**Poll Results & Instructor Solutions:**
- **A)** $\lambda = v$ — 0.93% $\quad\rightarrow\quad \div$ *(incorrect; $[v] = \text{m/s}$)*
- **B)** $\lambda = L$ — 95.33% $\quad\rightarrow\quad \checkmark$ *(correct; $[L] = \text{m}$)*
- **C)** $\lambda = vL$ — 0.93% $\quad\rightarrow\quad \div$ *(incorrect; $[vL] = \text{m/s} \cdot \text{m} = \text{m}^2/\text{s}$)*
- **D)** $\lambda = v^2 / g$ — 54.21% $\quad\rightarrow\quad \checkmark$ *(correct; $[v^2/g] = (\text{m/s})^2 / (\text{m/s}^2) = \text{m}$)*
- **E)** $\tau = L / g$ — 2.8% $\quad\rightarrow\quad \div$ *(incorrect; $[L/g] = \text{s}^2$)*
- **F)** $\tau = L / v$ — 81.31% $\quad\rightarrow\quad \checkmark$ *(correct; $[L/v] = \text{m}/(\text{m/s}) = \text{s}$)*
- **G)** $\tau = v / L$ — 20.56% $\quad\rightarrow\quad \div$ *(incorrect; $[v/L] = (\text{m/s})/\text{m} = 1/\text{s}$)*
- **H)** $\tau = \sqrt{mL/F}$ — 32.71% $\quad\rightarrow\quad \checkmark$ *(correct; $[\sqrt{mL/F}] = \text{s}$)*
- **I)** Ved ikke — 3.74% $\quad\rightarrow\quad \div$

**Correct Answers:** **B, D, F, H**

**Handwritten Notes:**
- Red underlines under $m$ in $a = f(m, v, L, g, F)$, and under `længde` and `tid`.
- Dimensional checks written next to the options:
  - A) $\text{m/s}$ ($\div$)
  - B) $\text{m}$ ($\checkmark$)
  - C) $\text{m/s} \cdot \text{m} = \text{m}^2/\text{s}$ ($\div$)
  - D) $(\text{m/s})^2 / (\text{m/s}^2)$ ($\checkmark$)
  - E) ($\div$)
  - F) $\text{m} / (\text{m/s}) = \text{s}$ ($\checkmark$)
  - G) $(\text{m/s}) / \text{m} \rightarrow 1/\text{s}$ ($\div$)
  - H) $mL$ circled, with dimensional check at bottom center ($\checkmark$):
    $$\sqrt{\frac{\text{M} \cdot \text{L}}{\text{M} \cdot \text{L} / \text{T}^2}} = \sqrt{\text{T}^2} \quad (= \text{T})$$
  - I) ($\div$)

---

## Slide 47: Kursusoverblik (Praktisk info og studievaner)

**Overblik over forårets forelæsninger, foreløbig plan:**
- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Usikkerhed
- **Uge 4: Eksperimenter + Eksperiment 1** *(highlighted in yellow)*
- Uge 5: Kræfter 1 (Kap. 5) + Eksperiment 1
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

**Lærebog:**
Lærebogen er *University Physics* fra OpenStax, der er gratis tilgængelig på:
- `https://openstax.org/details/books/university-physics-volume-1`
- `https://openstax.org/details/books/university-physics-volume-2`

Link til boghandel:
- `https://polyteknisk.dk/home/dtu/soege_resultat?utf8=%E2%9C%93&q=10060&b=20&st=c&code=&exact_match=false`

**Undervisning og hjælpelærere:**
- **Forelæsninger (8:00–9:55):** 303A/aud. 42 & 43
- **Gruppe regning (10–12):** 302, stue + 1 sal
- **Hjælpelærer:** Albert, Arthus, Christoffer, Jens, Jeppe & Toke

**Gode studie vaner:**
- Læs kapitel inden forelæsning,
- Forelæsning
- Gruppe regning (lær af dine medstuderende)
- Færdiggør gruppe øvelser hjemme.

Repetition (3 gange) & øvelse er nøglen!
