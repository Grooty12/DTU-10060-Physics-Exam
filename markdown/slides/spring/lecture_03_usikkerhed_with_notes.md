---
title: "Lecture 3: Usikkerhed (With Notes)"
source: "Slides/Lecture 3 - Usikkerhed - with notes - Copy (1)-1.pdf"
category: "slides/spring"
language: "da"
pages: 40
topics:
  - "Usikkerhed (Uncertainty)"
  - "Notation og afrunding"
  - "Afhængige og uafhængige usikkerheder"
  - "Fejlophobningsloven (Error Propagation)"
  - "Statistisk analyse af måleserie (Mean, Standard Deviation, SDOM)"
  - "Sandsynlighedsfordelinger (Normal-, firkant- og trekantfordeling)"
  - "Præcision og nøjagtighed"
  - "Tilfældige og systematiske usikkerheder"
  - "Python uncertainties & scipy.optimize"
---

# Fysik PG 10060 — Forårs-forelæsning #3: Usikkerhed (With Notes)

- **Forelæser:** Alexander Bagger, Lektor, DTU Fysik
- **Kursus:** Fysik PG 10060 (Forår)

---

## Slide 1: Titel / Forside

**Fysik PG 10060**

**Forårs-forelæsning #3**  
*Usikkerhed*

**Forelæser:**  
Alexander Bagger,  
Lektor, DTU Fysik

[Diagram: Portrait photo of lecturer Alexander Bagger in the bottom-left corner.]

**Handwritten Notes:**
- Written in red in the center (underlined): `With notes`

---

## Slide 2: Studenterfeedback (Padlet)

Two Padlet feedback boards from the previous lecture are displayed.

### Fungere godt
- **Adorable Cheetah:** Godt med slides, noter og eksempler *(1 like)*
- **Friendly Gecko:** Godt tempo, dejligt med mulighed for spørgsmål, hvis det er *(1 like)*
- **Awesome Shark:** Gerne større cursor så man kan se hvor du peger *(1 like)*
- **Brave Caribou:** Gode eksempler og godt med slide hvor alle de relevante formler står *(1 like)*
- **Reliable Badger:** Dejligt med gennemgang af opgaver
- **Anonymous Duck:** Gode eksempler, gode slides, god tempo
- **Invisible Rhino:** Det er lidt svært at kunne nå at skrive noter, så det er rart at slides med noter bliver lagt op
- **Secretive Caterpillar:** Ingen kritik

### Kunne være bedre
- **Creative Otter:** Gentage de spørgsmål du får, så alle kan høre det *(1 like)*
- **Adorable Cheetah:** Uddyb gerne hvor alle tal og variable kommer fra under regneeksempler
- **Trustworthy Boar:** Du går meget hurtigt fra et slide når du færdiggøre det. Det er svært at skrive noter til beregningerne du skriver ned.
- **Bubbly Octopus:** Det går generelt lidt for hurtigt med gennemgang af nye formler samt opgaver
- **Hopeful Hornet:** Powerpointen var bagud på livestreamen efter pausen i dag. Gjorde det lidt svært at følge med
- **Observant Armadillo:** Jeg synes det er fint med en masse eksempler og regneopgaver men jeg savner lidt dybdegående forklaringer af koncepterne. Altså forståelsen. Du kan måske også bruge sort istedet for rød 😊
- **Creative Otter:** Pej mere tydligt på hvad du snakker om, og sæt ord på det når du gør det
- **Creative Otter:** Kig gerne op når du snakker en gang i mellem, det kan være lidt svært at høre hvad du siger
- **67:** Det var meget bedre i dag end sidst, men mere dybdegående hva de forskellige ting betyder, og forklar hvad de forskellige bogstaver er
- **Reliable Newt:** Gerne give 30-60 sekunder ekstra efter der er skrevet mange noter på en slide, så man kan få noteret det sidste. Opgaverne til grupperegning kunne godt i første omgang hjælpe en til at blive mere fortrolig med ligningerne, der skal bruges, ved at beregne simple eksempler først. Derefter begynde at finde udtryk og sammenhænge, hvor ligninger evt. skal kobles, når man føler sig mere sikker i, hvordan de skal bruges og forståes.
- **Reliable Newt:** Grupperegningen er lang og svær. Den måtte gerne starte mere simpelt ud, så man kan bygge oven på.
- **Observant Shark:** Quiz spørgsmålene er et sjovt break i forelæsningen, men jeg ville foretrække, der blev brugt mere tid på at forklare begreber og give bedre forståelse for stoffet, end at bruge 10 min på quizzer i løbet af forelæsningen.

---

## Slide 3: Kursusoverblik & Dagens forelæsning

### Kursusoverblik
Overblik over forårets forelæsninger, **foreløbig** plan:
- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- **Uge 3: Usikkerhed** *(highlighted in yellow)*
- Uge 4: Eksperimenter + Eksperiment 1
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

### Dagens forelæsning: Uge 3: Usikkerhed

[Diagram: Three images side by side — a yellow/green tape measure, a red iOLab wireless sensor device with coordinate axes marked, and a photo of a student using a laptop next to an iOLab unit.]

*(Python eksempler)*

- Usikkerhed – notation og afrunding
- Beregning af størrelser m. usikkerhed
  - Afhængige usikkerhed
  - Uafhængige usikkerhed
  - Fejlophobnings lov
- Analyse af måleserie
- Præcision & nøjagtighed.
  - Tilfældige usikkerheder
  - Systemiske usikkerheder

**Handwritten Notes:**
- Red arrow pointing to `Uge 4: Eksperimenter + Eksperiment 1` labeled: `Check video` (underlined).
- Small red arrow pointing to the iOLab device image.
- Red underlines under `Usikkerhed` and `usikkerhed`.
- Red vertical bar spanning `Afhængige usikkerhed` and `Uafhængige usikkerhed` labeled `Q4` (or `G4`).
- Red arrow pointing to `Fejlophobnings lov` labeled: `Eksempel`.
- Red arrow pointing to `Analyse af måleserie`.

---

## Slide 4: Repetition (Kinematik 1D): Relevante formler

### Konstant acceleration

| Equation | Contains |
| :--- | :--- |
| $v = v_0 + a t$ | $v, a, t$; no $x$ |
| $x = x_0 + \frac{1}{2}(v_0 + v) t$ | $x, v, t$; no $a$ |
| $x = x_0 + v_0 t + \frac{1}{2} a t^2$ | $x, a, t$; no $v$ |
| $v^2 = v_0^2 + 2 a (x - x_0)$ | $x, v, a$; no $t$ |

### General acceleration

$$\frac{dv}{dt} = a \Rightarrow \quad v(t) = \int_{0}^{t} a(t)\,dt + v_0$$

$$\frac{dx}{dt} = v \Rightarrow \quad x(t) = \int_{0}^{t} v(t)\,dt + x_0$$

### Frit fald acceleration

$$v = v_0 - g t \quad (\text{positive upward})$$

$$y = y_0 + v_0 t - \frac{1}{2} g t^2 \quad (\text{positive upward})$$

---

## Slide 5: Repetition (Kinematik 2D): Relevante formler

### Projektilbevægelse (skrå kast)

[Diagram: Vertical coordinate axis $y$ pointing upward (black arrow) alongside gravitational acceleration vector $g$ pointing downward (green arrow).]

**Affyring/Landing Horizontal:**
- Tid:
  $$T_{\text{tof}} = \frac{2 v_0 \sin(\theta_0)}{g}$$
- Bane ligning:
  $$y = \tan(\theta_0)\, x - \left[\frac{g}{2 v_0^2 \cos^2(\theta)}\right] x^2$$
- Højeste punkt:
  $$y = \frac{(v_0 \sin(\theta))^2}{2g}$$
- Længde:
  $$R = \frac{v_0^2 \sin(2\theta_0)}{g}$$

**Generelt:**

$$x(t) = v_{0x} t$$

$$y(t) = v_{0y} t - \frac{1}{2} g t^2$$

$$v_x(t) = v_{0x}$$

$$v_y(t) = v_{0y} - g t$$

$$v_y^2 = v_{0y}^2 - 2 g (y - y_0)$$

$$v^2 = v_0^2 - 2 g (y - y_0)$$

$$y(x) = y_0 + \tan(\theta)\, x - \frac{g}{2 v_0^2 \cos^2(\theta)} x^2$$

### Cirkel bevægelse

$$v = \frac{2\pi r}{T}$$

$$a_c = \frac{v^2}{r}$$

$$a_T = \frac{d|\mathbf{v}|}{dt}$$

### Relativ bevægelse

$$\mathbf{v}_{PS} = \mathbf{v}_{PS'} + \mathbf{v}_{S'S}$$

$$\mathbf{a}_{PS} = \mathbf{a}_{PS'} + \mathbf{a}_{S'S}$$

### Trigonometriske formler

---

## Slide 6: Relevante formler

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

**Beregn $z = x \cdot y$:**
- Uafhængige usikkerheder (relativ): $\dfrac{\delta z}{|z|} = \sqrt{\left(\dfrac{\delta x}{|x|}\right)^2 + \left(\dfrac{\delta x}{|x|}\right)^2}$
- Afhængige usikkerheder (relativ): $\dfrac{\delta z}{|z|} = \dfrac{\delta x}{|x|} + \dfrac{\delta y}{|y|}$

**Fejlophobningsloven:**  
$z = f(x, y),\; x \pm \delta x,\; y \pm \delta y$
- Uafhængige usikkerheder:
  $$\delta z = \sqrt{\left(\frac{\partial f}{\partial x}\,\delta x\right)^2 + \left(\frac{\partial f}{\partial y}\,\delta y\right)^2}$$
- Afhængige usikkerheder:
  $$\delta z = \left|\frac{\partial f}{\partial x}\right|\delta x + \left|\frac{\partial f}{\partial y}\right|\delta y$$

> **[Formula Verification Note]**
> 1. In the printed slide under **Beregn $z = x \cdot y$ (Uafhængige usikkerheder)**, the second term erroneously repeats $\left(\frac{\delta x}{|x|}\right)^2$. The correct formula for independent uncertainties in multiplication/division is:
>    $$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta y}{|y|}\right)^2}$$
>    (The lecturer manually corrects this typo on Slides 17 and 18.)
> 2. Under **Beregn $z = x \pm y$ (Afhængige usikkerheder)**, parentheses are missing around the uncertainty sum; it should be written $z \pm \delta z = (x \pm y) \pm (\delta x + \delta y)$ (as written by the lecturer on Slide 13).

**Handwritten Notes:**
- Small red arrow pointing to $x$; red underlines under $\delta x$ and $x$ in $x \pm \delta x$.
- Under **Måleserie**: red underlines under `Standardafgivelsen er` and `Usikkerheden på gennemsnittet, \bar{x}, er`; red boxes drawn around $\delta x$ and $\delta \bar{x}$.
- Red vertical bar next to the Normal distribution formula $f(x)$.
- Large red curly brace grouping `Beregn z = x \pm y` and `Beregn z = x \cdot y` labeled `Special case` (with red underlines under `x \pm y` and `x \cdot y`).
- Large red curly brace next to `Fejlophobningsloven` labeled `generelt` (underlined).

---

## Slide 7: Hvorfor vurdere usikkerheder?

- Hvor nøjagtig er længden $7.612\text{ m}$?
- Er de to længder $3.71\text{ m}$ og $3.69\text{ m}$ næsten ens?

- Kvalitetskontrol af data; er data troværdige og brugbare?
- Sammenligning af målte størrelser med hinanden og mod standarder.
- Test af forudsigelser.
- Hjælpe med at forbedre målinger og beregninger.

---

## Slide 8: Angivelse af usikkerhed & Usikkerhed i Python

### Angivelse af usikkerhed

- $x$: bedste bud på størrelse
- $\delta x$: usikkerhed, positiv størrelse
- $x \pm \delta x$: absolut usikkerhed
- $\dfrac{\delta x}{|x|}$: relativ usikkerhed
- $\dfrac{\delta x}{|x|} \cdot 100\%$: Procentuel usikkerhed

Antallet af cifre i bedste bud og usikkerhed skal stemme overens.
- $L = 10.0 \pm 0.5\text{ m}$
- $A = 24.43 \pm 0.13\text{ m}^2$
- $L = 10.0\text{ m} \pm 1\%$

### Usikkerhed i Python

```python
import uncertainties as unc
x = unc.ufloat(9.23,0.44)
print(x)
print('{:.1u}'.format(x))
print('{:.2u}'.format(x))
x_nom = x.nominal_value
x_unc = x.std_dev
print(x_nom)
print(x_unc)
```

**Output:**
```text
9.2+/-0.4
9.2+/-0.4
9.23+/-0.44
9.23
0.44
```

**Handwritten Notes:**
- Red curly braces to the left of $\frac{\delta x}{|x|}$ and $\frac{\delta x}{|x|} \cdot 100\%$.
- Red underlines under `10.0` and `0.5` in $L = 10.0 \pm 0.5\text{ m}$, and under `.43` and `.13` in $A = 24.43 \pm 0.13\text{ m}^2$ (emphasizing matching decimal places).
- Above the Python code block: `pip install uncertainties` with `Sympy` written above `uncertainties`.
- Red underlines under `uncertainties`, `unc`, and `x` (line 2).
- Arrows pointing to `9.23` labeled `value` and to `0.44` labeled `uncertainty`.
- Long red curved arrow from line 3 (`print(x)`) to the first output line `9.2+/-0.4`.

---

## Slide 9: Afrunding af resultat og usikkerhed

Normalt afrundes usikkerheden til ét betydende ciffer. Hvis dette ciffer er 1, 2 eller 3 medtages et ekstra ciffer for at undgå for stor afrundingsfejl. Hvorfor det?

$$\delta x_1 = 0.44566 \to \delta x_1 = 0.4$$

$$\delta x_2 = 0.14327 \to \delta x_2 = 0.1$$

**Python example (right side):**
```python
from uncertainties import *
x = ufloat(3.0,0.15)
print(x)
x = ufloat(3.0,0.25)
print(x)
x = ufloat(3.0,0.35)
print(x)
x = ufloat(3.0,0.42)
print(x)
x = ufloat(3.0,0.45)
print(x)
x = ufloat(3.0,0.55)
print(x)
```

**Output:**
```text
3.00+/-0.15
3.00+/-0.25
3.00+/-0.35
3.0+/-0.4
3.0+/-0.5
3.0+/-0.6
```

**Handwritten Notes:**
- Red underlines under `1`, `2`, `3`, and `ekstra ciffer`.
- Red underlines under `0.4` (in $\delta x_1 = 0.4$), under `327` (in $0.14327$), and under `0.1` (in $\delta x_2 = 0.1$).

---

## Slide 10: Vevox Quiz — Afrundingsfejl (Question)

*(Vevox ID: 104-788-353 | Question slide | 103/34)*

Normalt afrundes usikkerheden til ét betydende ciffer. Hvis dette ciffer er 1, 2 eller 3 medtages et ekstra ciffer for at undgå for stor afrundingsfejl. Hvorfor det?

**Hvad er den procentvise fejl på disse 2 afrundinger?**

$$\delta x_1 = 0.44566 \to \delta x_1 = 0.4$$

$$\delta x_2 = 0.14327 \to \delta x_2 = 0.1$$

- **A:** $\delta x_1 = 4.5\%$ og $\delta x_2 = 4.3\%$
- **B:** $\delta x_1 = 11\%$ og $\delta x_2 = 4.3\%$
- **C:** $\delta x_1 = 11\%$ og $\delta x_2 = 43\%$
- **D:** $\delta x_1 = 1.1\%$ og $\delta x_2 = 43\%$
- **E:** $\delta x_1 = 0.1\%$ og $\delta x_2 = 4.3\%$

*(Same Python `ufloat` rounding example and output from Slide 9 shown on the right; Vevox QR code in bottom-left.)*

**Handwritten Notes:**
- Red underline under `2` in `disse 2 afrundinger`.

---

## Slide 11: Vevox Quiz — Afrundingsfejl (Results)

*(Vevox ID: 104-788-353 | Preparing Results | 103 participants)*

**Hvad er den procentvise fejl på disse 2 afrundinger?**

$$\delta x_1 = 0.44566 \to \delta x_1 = 0.4$$

$$\delta x_2 = 0.14327 \to \delta x_2 = 0.1$$

| Option | Statement | Votes | Correct |
| :--- | :--- | :---: | :---: |
| **A** | $\delta x_1 = 4.5\%$ og $\delta x_2 = 4.3\%$ | 4.85% | |
| **B** | $\delta x_1 = 11\%$ og $\delta x_2 = 4.3\%$ | 0% | |
| **C** | $\delta x_1 = 11\%$ og $\delta x_2 = 43\%$ | **88.35%** | **✓** |
| **D** | $\delta x_1 = 1.1\%$ og $\delta x_2 = 43\%$ | 4.85% | |
| **E** | $\delta x_1 = 0.1\%$ og $\delta x_2 = 4.3\%$ | 1.94% | |

*(Same Python `ufloat` rounding example and output shown on the right.)*

**Handwritten Notes:**
- Calculation written next to the two rounding examples:
  $$\frac{0.44566 - 0.4}{0.4} \cdot 100 \approx 11.14\% \quad \text{(written } 11{,}14\% \text{, underlined)}$$
  $$\frac{0.14327 - 0.1}{0.1} \cdot 100 \approx 43.27\% \quad \text{(written } 43{,}27\% \text{)}$$
- Red underline under `11%` in options B and C, red circle around `43%` in option C, checkmarks confirming option **C** (`88.35%` underlined with checkmark).

> **[Formula Verification Note]**
> In the handwritten calculation, $\frac{0.44566 - 0.4}{0.4} \times 100\% = 11.415\% \approx 11.42\%$ (the instructor wrote `11,14%` by transposing the digits `.41` $\to$ `.14`, which still rounds to $11\%$). Note also that these percentage errors are computed relative to the *rounded* values ($0.4$ and $0.1$); relative to the unrounded values ($0.44566$ and $0.14327$), the errors are $10.25\%$ and $30.20\%$.

---

## Slide 12: Afrunding af resultat og usikkerhed

Afrunding til ét ciffer:
- $0.10 \to 0.1$ (ingen fejl)
- $0.11 \to 0.1$ ($10\%$ fejl)
- $0.12 \to 0.1$ ($20\%$ fejl)
- $0.13 \to 0.1$ ($30\%$ fejl)
- $0.14 \to 0.1$ ($40\%$ fejl)
- $0.22 \to 0.2$ ($10\%$ fejl)
- $0.24 \to 0.2$ ($20\%$ fejl)

Derfor afrunder vi til to cifre når mest betydende ciffer i usikkerheden er 1, 2 eller 3.

**Handwritten Notes:**
- Small red mark under the `2` in `0.24`.
- Red underlines under `1`, `2`, and `3`.

---

## Slide 13: Beregninger med uafhængige og afhængige usikkerheder

### Beregninger med uafhængige usikkerheder

**Handwritten Notes:**
- Red underline under `uaf` in `uafhængige`.
- Formula written in red:
  $$z = x \pm y$$
  $$z \pm \delta z = x \pm y \pm \sqrt{\delta x^2 + \delta y^2}$$

### Beregninger med afhængige usikkerheder

**Handwritten Notes:**
- Red underline under `af` in `afhængige`.
- Formula written in red (with $(\delta x + \delta y)$ underlined):
  $$z \pm \delta z = x \pm y \pm (\delta x + \delta y)$$

---

## Slide 14: Længdemåling (Example)

[Diagram: Two contiguous horizontal rectangular segments placed end-to-end: segment `A` (grey, on the left) and segment `B` (green, on the right).]

Længderne af A og A+B måles uafhængigt med samme usikkerhed $\delta x$.

Hvad er usikkerheden på længden af B hvis denne beregnes?

**Handwritten Notes:**
- Red underlines under `A+B`, `uafhængigt`, `hed \delta x`, and `B`.
- Full worked derivation in red:
  $$L_A = l_A \pm \delta x, \qquad L_{A+B} = l_{A+B} \pm \delta x$$
  $$L_B = L_{A+B} - L_A$$
  $$= l_{A+B} - l_A \pm \sqrt{\delta x^2 + \delta x^2} = l_{A+B} - l_A \pm \underbrace{\sqrt{2\,\delta x^2}}_{\sqrt{2} \cdot \delta x}$$

---

## Slide 15: Addition med uafh. og afhængige usikkerheder

### Uafhængige usikkerheder (left)

```python
import numpy as np
import uncertainties as unc
x = unc.ufloat(10.3, 0.4)
y = unc.ufloat(10.3, 0.4)
f = x + y
print(f)
print(np.sqrt(0.4**2+0.4**2))
```

**Output:**
```text
20.6+/-0.6
0.5656854249492381
```

### Afhængige usikkerheder (right)

```python
import uncertainties as unc
x = unc.ufloat(10.3, 0.4)
y = x
f = x + y
print(f)
print(0.4+0.4)
```

**Output:**
```text
20.6+/-0.8
0.8
```

**Handwritten Notes:**
- Red underlines under `uafh.` (with arrow pointing to left snippet) and `af` in `afhængige` (with arrow pointing to right snippet).
- Left snippet: red underlines under `x`, `y`, `f`, `0.4`, `0.4`, and `np.sqrt(0.4**2+0.4**2)`; circles around `x` and `y` in `f = x + y`; handwritten $\sqrt{0.4^2 + 0.4^2}$ below line 7; red arrow pointing to `20.6+/-0.6` with `+/-0.6` circled.
- Right snippet: red underlines under `x`, `10.3`, `0.4`, `f`; red circle around `y = x`; red circle around `+/-0.8` in output `20.6+/-0.8`.
- Bottom summary written in red:
  $$\text{uafhængig} < \text{afhængige}$$

---

## Slide 16: Beregninger med størrelser med usikkerhed

Beregn $z = x \cdot y$

**Afhængige usikkerheder:**

$$\frac{\delta z}{|z|} = \frac{\delta x}{|x|} + \frac{\delta y}{|y|}$$

**Uafhængige usikkerheder:**  
Addition i kvadratur af relative usikkerheder

$$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta x}{|x|}\right)^2}$$

Resultatet gælder også for division, $z = x / y$.  
Resultatet gælder også hvis der er flere størrelser der multipliceres og/eller divideres.

> **[Formula Verification Note]**
> The printed formula for independent uncertainties erroneously repeats $\left(\frac{\delta x}{|x|}\right)^2$ in the second term. The correct formula is:
> $$\frac{\delta z}{|z|} = \sqrt{\left(\frac{\delta x}{|x|}\right)^2 + \left(\frac{\delta y}{|y|}\right)^2}$$

**Handwritten Notes:**
- Small red arrow pointing to the independent relative uncertainty formula.

---

## Slide 17: Vevox Quiz — Hvad er arealet? (Question)

*(Vevox ID: 104-788-353 | Question slide | 67/13)*

**Hvad er arealet?**

Given:
$$b = 51 \pm 1\text{ cm}$$
$$d = 52 \pm 5\text{ cm}$$

[Diagram: Photograph of a square wooden table with two perpendicular edges labeled `51 +- 1 cm` and `52 +- 5 cm` (both circled in red), and text `b = 51 ±1 cm`, `d = 52 ± 5 cm` in the lower right of the image.]

Options:
1. $A = 0.27 \pm 0.03\text{ m}^2$
2. $A = 0.265 \pm 0.03\text{ m}^2$
3. $A = 0.265 \pm 0.06\text{ m}^2$
4. $A = 0.265 \pm 0.026\text{ m}^2$
5. $A = 0.2652 \pm 0.026\text{ m}^2$

**Reference box (`Fra forige slide:`):**  
$z = x \cdot y$, gælder:
- Uafhængige usikkerheder: $\dfrac{\delta z}{|z|} = \sqrt{\left(\dfrac{\delta x}{|x|}\right)^2 + \left(\dfrac{\delta x}{|x|}\right)^2}$ *(manually corrected in red to $\frac{\delta y}{|y|}$)*
- Afhængige usikkerheder: $\dfrac{\delta z}{|z|} = \dfrac{\delta x}{|x|} + \dfrac{\delta y}{|y|}$

**Handwritten Notes:**
- Red arrows pointing to $b = 51 \pm 1\text{ cm}$ and $d = 52 \pm 5\text{ cm}$ on the left.
- Red circles around `51 +- 1 cm` and `52 +- 5 cm` on the table photo.
- In the `Fra forige slide:` box, the lecturer underlined `z = x \cdot y`, `Uafhængige usikkerheder`, and `Afhængige`, and crossed out the erroneous $x$'s in the second term of the square root, overwriting them in red with $y$ so it reads $\left(\frac{\delta y}{|y|}\right)^2$.

---

## Slide 18: Vevox Quiz — Hvad er arealet? (Results)

*(Vevox ID: 104-788-353 | Preparing Results | 67 participants)*

**Hvad er arealet?**

Given: $b = 51 \pm 1\text{ cm}$, $d = 52 \pm 5\text{ cm}$

| Option | Answer | Votes | Correct |
| :--- | :--- | :---: | :---: |
| **1** | $A = 0.27 \pm 0.03\text{ m}^2$ | 19.4% | |
| **2** | $A = 0.265 \pm 0.03\text{ m}^2$ | 2.99% | |
| **3** | $A = 0.265 \pm 0.06\text{ m}^2$ | 5.97% | |
| **4** | $A = 0.265 \pm 0.026\text{ m}^2$ | **64.18%** | **✓** |
| **5** | $A = 0.2652 \pm 0.026\text{ m}^2$ | 7.46% | |

*(Same table photo and corrected `Fra forige slide:` formula box as Slide 17.)*

**Handwritten Notes:**
- Red checkmarks on both sides of Option **4**, with `0.265` and `0.026` underlined.
- Red underlines under `51` and `52` on the table image; red correction of the second term in the formula box from $\frac{\delta x}{|x|}$ to $\frac{\delta y}{|y|}$ with an arrow pointing to it.
- Full worked calculation in red below the table image:
  $$A = 0.51 \times 0.52 = 0.2652\text{ m}^2 \approx 0.265\text{ m}^2$$
  $$\frac{\delta A}{|A|} = \sqrt{\left(\frac{0.01}{0.51}\right)^2 + \left(\frac{0.05}{0.52}\right)^2}$$
  $$\delta A = \sqrt{\left(\frac{0.01}{0.51}\right)^2 + \left(\frac{0.05}{0.52}\right)^2} \cdot 0.2652 = 0.026025 \approx 0.026$$
  *(Since the leading significant digit of $\delta A$ is $2$, two significant figures are kept: $0.026\text{ m}^2$, and $A$ is rounded to the matching third decimal place: $0.265\text{ m}^2$.)*

---

## Slide 19: Multiplikation med usikkerheder i Python

### In cm (left, labeled `cm` in red)

```python
import uncertainties as unc
b = unc.ufloat(51,1)
d = unc.ufloat(52,5)
area = b * d
print(area)
print('{:.1u}'.format(area))
```

**Output:**
```text
(2.65+/-0.26)e+03
(2.7+/-0.3)e+03
```

### In m (right, labeled `m` in red)

```python
import uncertainties as unc
b = unc.ufloat(0.51,0.01)
d = unc.ufloat(0.52,0.05)
area = b * d
print(area)
print('{:.1u}'.format(area))
```

**Output:**
```text
0.265+/-0.026
0.27+/-0.03
```

**Handwritten Notes:**
- `cm` written above the left snippet; `m` written above the right snippet.
- Left snippet: red underlines under `b`, `d`, `51`, `1`; curved red arrow from line 5 (`print(area)`) to `(2.65+/-0.26)e+03`, with `e` underlined.
- Right snippet: red underlines under `0.51` and `0.01`.

---

## Slide 20: Fejlophobning (Example)

Given:
$$x \pm \delta x, \qquad y \pm \delta y, \qquad z = f(x, y)$$

**Fejlophobningsloven:**
- **Uafhængige usikkerheder:**
  $$\delta z = \sqrt{\left(\frac{\partial f}{\partial x}\,\delta x\right)^2 + \left(\frac{\partial f}{\partial y}\,\delta y\right)^2}$$
- **Afhængige usikkerheder:**
  $$\delta z = \left|\frac{\partial f}{\partial x}\right|\delta x + \left|\frac{\partial f}{\partial y}\right|\delta y$$

Kan generaliseres til flere variable.

### Example (car on an inclined plane)

$$\theta = 30.5 \pm 0.5^\circ$$
$$g = 9.82 \pm 0.01\text{ m/s}^2$$

[Diagram: A blue car rolling down an inclined plane angled at $\theta$ above the horizontal, with the $x$-axis pointing down along the incline. Handwritten red vectors decompose the vertical gravitational acceleration $g$ (pointing straight down) into a component perpendicular to the incline (making angle $\theta$ with the vertical) and a component $g \cdot \sin\theta$ parallel to the incline pointing downhill.]

**Handwritten Notes:**
- Red underlines under `Uafhængige`, `\delta z`, and `Afhængige`; red dots `......` added after the right-hand side of both error propagation formulas to indicate generalization to more variables.
- Worked derivation in red:
  $$a(g, \theta) = g \cdot \sin\theta$$
  $$\delta a = \sqrt{\left(\frac{\partial a}{\partial g} \cdot \delta g\right)^2 + \left(\frac{\partial a}{\partial \theta} \cdot \delta \theta\right)^2}$$
  $$= \sqrt{(\sin\theta \cdot \delta g)^2 + (g \cos\theta \cdot \delta \theta)^2}$$
- Red arrow pointing up to $\theta$ with note: `Radianer` (reminding that angles/angular uncertainties $\delta\theta$ must be in radians when differentiating trigonometric functions).

---

## Slide 21: Hvad er usikkerhedsbidragene?

Hvad bliver beregnet?  
Hvordan kan vi forbedre resultatet?

Given (same incline diagram as Slide 20):
$$\theta = 30.5 \pm 0.5^\circ, \qquad g = 9.82 \pm 0.01\text{ m/s}^2$$

$$\delta z = \sqrt{\left(\frac{\partial f}{\partial x}\,\delta x\right)^2 + \left(\frac{\partial f}{\partial y}\,\delta y\right)^2}$$

**Python code:**
```python
import numpy as np
import uncertainties as unc
from uncertainties.umath import sin
theta = unc.ufloat(30.5,0.5,'theta')*np.pi/180.0
g = unc.ufloat(9.82,0.01,'g')
a = g*sin(theta)
print(a)
for var,error in a.error_components().items():
    print(var.tag,': ',error)
```

**Output:**
```text
4.98+/-0.07
theta :  0.0738378849842146
g :  0.005075383629607041
```

**Handwritten Notes:**
- Red underbrace beneath $\left(\frac{\partial f}{\partial x}\,\delta x\right)$ labeled: `Error component`.
- Manual calculation of the $g$ error component on the left:
  $$\frac{\partial a}{\partial g} \cdot \delta g$$
  $$\sin\theta \cdot \delta g$$
  $$\sin\left(\frac{30.5^\circ}{180} \cdot \pi\right) \cdot 0.01 \approx 0.00507$$
- Curved red arrow from `0.00507` to the Python output `g : 0.005075383629607041`.
- Curved red arrow from line 7 (`print(a)`) to `4.98+/-0.07`, with a small arrow pointing to `0.07` and red underline under `0.07` in `theta : 0.0738...` (showing that the uncertainty in $\theta$ completely dominates the total uncertainty, so improving the measurement of $\theta$ is how to improve the result).
- Red square brackets enclosing lines 8–9 (`for var,error in a.error_components().items():`), red underlines under `uncertainties`, `.umath`, `sin`, `theta`, `g`, `a`, `error_components()`, `theta`, `g`, and `0.01` in the top-right given value.

---

## Slide 22: Break

**Break**  
10 min — 9 min — 8 min — 7 min — 6 min — 5 min — 4 min — 3 min — 2 min — 1 min — Time!

---

## Slide 23: Typiske eksperimenter & Målinger

### Typiske eksperimenter
- Målinger af en størrelse der forventes at være konstant. Fx gentagelse af et faldeksperiment.
- Målinger der skal belyse en sammenhæng mellem to størrelser, fx $y = f(x)$. Vi kan fx måle variere $x$ og observere ændringen i $y$.
- I begge tilfælde er det oplagt at repræsentere data i en tabel og/eller en graf.

### Målinger
- Gentagne målinger giver forskellige værdier og kan give en fordeling.
- En model for en måling er at der trækkes et tilfældigt tal fra fordelingen.

**Handwritten Notes:**
- Red underlines under `faldeksperiment`, `y`, `f(x)`, `x`, `y`, and `model`.

---

## Slide 24: Eksempel på analog måling

Mål længden af et legeme.

[Diagram (top-left): A horizontal ruler marked 1 to 9 (with millimeter-style subdivisions) and a red rectangular bar aligned at 0 extending slightly past 3.]

Mål **omhyggeligt** - parallaksefejl

[Diagram (bottom-left): Zoomed-in view of the right end of the red bar resting on the top face of a thick ruler, with three dashed lines of sight radiating from the bar's end down across the scale at different viewing angles (left-tilted, vertical, right-tilted), illustrating parallax reading error.]

[Diagram (right): Symmetric triangular probability density distribution plotted on $x \in [0.0, 4.0]$ and $y \in [0.0, 1.0]$. The density is $0$ outside $[1.5, 2.5]$, rises linearly from $(1.5, 0)$ to a peak at $(2.0, 1.0)$, and falls linearly to $(2.5, 0)$ (total width $= 1.0$, area $A = 1$). A red dot marks a point on the left slope at $(1.65, 0.3)$.]

$$\delta x = \frac{\text{width}}{\sqrt{24}}$$

- Måleværdien ligger ikke udenfor intervallet.
- Mindre sandsynligt at måleværdien ligger yderligt.
- Mest sandsynligt at måleværdien ligger nær midten

**Handwritten Notes:**
- Red arrows pointing to `Mål omhyggeligt`, `parallaksefejl`, the zero-probability flat region of the plot, and the formula $\delta x = \frac{\text{width}}{\sqrt{24}}$.
- Vertical red dashed line drawn from the peak at $x = 2.0$ down to the $x$-axis, with an arrow pointing to the interior of the triangle labeled `A = 1`.
- Red curved line beneath the three dashed parallax sightlines at the bottom-left indicating the range of possible readings.

---

## Slide 25: Eksempel på digital måling

Mål temperatur.

[Diagram (left): A blue cylindrical sensor probe connected by a wire to a digital thermometer box with a thermometer icon and a digital display reading `36.5 °C`.]

[Diagram (right): Uniform (rectangular) probability density distribution plotted on $x \in [36.30, 36.70]$ and $y \in [0, 10]$. The density is $0$ outside $[36.45, 36.55]$ and constant at $10$ across the interval $[36.45, 36.55]$ (total width $= 0.10\ ^\circ\text{C}$, area $A = 10 \times 0.10 = 1$).]

$$\delta x = \frac{\text{width}}{\sqrt{12}}$$

- Måleværdien ligger ikke uden for intervallet.
- Alle værdier i intervallet er lige sandsynlige.

**Handwritten Notes:**
- Red underlines under `36.` and `5` in `36.5 °C`.
- On the rectangular distribution plot: vertical red line at $36.50$; label `A = 1` pointing inside the rectangle; several red `x` marks along the top edge ($y = 10$) indicating equally probable values inside $[36.45, 36.55]$; an arrow pointing to a red `x` at $36.38$ on the $x$-axis ($y = 0$) showing zero probability outside the interval.

---

## Slide 26: Statistisk analyse af måleserie

| Formula | Meaning |
| :--- | :--- |
| $x_1, x_2, x_3, \dots, x_N$ | måleserie |
| $\bar{x} = \dfrac{\sum_{i=1}^{N} x_i}{N}$ | middelværdi |
| $s_x = \sqrt{\dfrac{1}{N - 1} \sum_{i=1}^{N} (x_i - \bar{x})^2}$ | standardafvigelse |
| $\delta x = s_x$ | usikkerhed på den enkelte måling |
| $\delta \bar{x} = s_{\bar{x}} = \dfrac{s_x}{\sqrt{N}}$ | usikkerhed på middelværdi *(standard deviation of the mean (SDOM))* |

**Handwritten Notes:**
- Red underlines under `må` (in `måleserie`), `\bar{x}`, `s_x`, `standardafvigelse`, and `usikkerhed` (in `usikkerhed på den enkelte måling`).
- Red box drawn around $\delta \bar{x}$, and a small red arrow pointing to $s_x$ in the numerator of $\frac{s_x}{\sqrt{N}}$.

---

## Slide 27: Vevox Quiz — Match Letters with numbers (Question)

*(Vevox ID: 104-788-353 | Question slide | 103/64)*

**Match Letters with numbers**

- **A:** $x_1, x_2, x_3, \dots, x_N$ — måleserie
- **B:** $\bar{x} = \dfrac{\sum_{i=1}^{N} x_i}{N}$ — middelværdi
- **C:** $s_x = \sqrt{\dfrac{1}{N - 1} \sum_{i=1}^{N} (x_i - \bar{x})^2}$ — standardafvigelse ($\delta x = s_x$: usikkerhed på den enkelte måling)
- **D:** $\delta \bar{x} = s_{\bar{x}} = \dfrac{s_x}{\sqrt{N}}$ — usikkerhed på middelværdi

[Diagram: Plot with horizontal axis $0.0$ to $4.0$ (measurement index) and vertical axis $1.1$ to $1.5$. Five blue data points with vertical error bars of half-length $\approx 0.10$ are plotted at $(0, 1.20)$, $(1, 1.30)$, $(2, 1.40)$, $(3, 1.15)$, and $(4, 1.30)$. Three horizontal red lines span the plot: a central dashed red line at $\approx 1.27$ (labeled `1`) and two solid red lines symmetrically placed at $\approx 1.27 \pm 0.044$ (the lower solid red line / band is labeled `4`). Label `2` sits next to the data point at $(2, 1.40)$, and label `3` sits next to the lower half of the error bar at $(3, 1.15)$.]

*(Vevox QR code in bottom-left.)*

---

## Slide 28: Vevox Quiz — Match Letters with numbers (Results)

*(Vevox ID: 104-788-353 | Preparing Results | 103 participants)*

**Match Letters with numbers**

- **2. A:** $x_1, x_2, x_3, \dots, x_N$ — måleserie *(individual data points)*
- **1. B:** $\bar{x} = \dfrac{\sum_{i=1}^{N} x_i}{N}$ — middelværdi *(dashed horizontal red line)*
- **3. C:** $s_x = \sqrt{\dfrac{1}{N - 1} \sum_{i=1}^{N} (x_i - \bar{x})^2}$, $\delta x = s_x$ — standardafvigelse / usikkerhed på den enkelte måling *(half-length of individual blue error bars)*
- **4. D:** $\delta \bar{x} = s_{\bar{x}} = \dfrac{s_x}{\sqrt{N}}$ — usikkerhed på middelværdi *(distance from dashed mean line to solid red lines)*

**Correct responses:** $57.28\%$

**Handwritten Notes:**
- Red underlines under $x_1, x_2, x_3$, `må`, `middelværdi`, `standard`, and `57.28`%.
- Red circle around the data point at $(2, 1.40)$ next to `2`.
- Red box drawn around `usikkerhed på den enkelte måling` with a red arrow pointing to a red vertical bracket showing the half-height of the blue error bar at `3`.
- Red circle around `4` with a red vertical bracket showing the half-width between the dashed red mean line (`1`) and the lower solid red line (`4`), and a red arrow connecting `4` back to `usikkerhed på middelværdi`.
- Handwritten `tekst [ ]` placed along both the vertical and horizontal axes of the plot (pointing out that good physics plots should always have axis labels and units in brackets).

---

## Slide 29: Usikkerhed ud fra måleserie

### Computing mean, standard deviation, and SDOM (left)

```python
import numpy as np
import uncertainties as unc
x = np.array([1.2,1.3,1.4,1.15,1.3])
x_mean = np.mean(x)
x_std = np.std(x,ddof=1)
x_sdom = x_std / np.sqrt(np.size(x))
print(x_mean)
print(x_std)
print(x_sdom)
```

**Output:**
```text
1.27                   # mean
0.09746794344808965    # standard deviation
0.04358898943540674    # standard deviation of the mean
```

*Annotation pointing to `ddof=1`:* `ddof = number of parameters calculated from data`

### Constructing `ufloat` objects (right)

```python
x0 = unc.ufloat(x[0],x_std)        # <- use single measurement
xm = unc.ufloat(x_mean,x_sdom)     # <- use mean of measurements
print(x0)
print(xm)
```

**Output:**
```text
1.20+/-0.10            # <- single measurement
1.27+/-0.04            # <- mean of measurements
```

**Handwritten Notes:**
- Left snippet: red underlines under `x`, each element of `[1.2, 1.3, 1.4, 1.15, 1.3]` (with small arrow at `1.2`), `mean(x)`, and `sdom`; red curly brace grouping the three output numbers.
- Right snippet: red underline under `x[0]`, small red arrow pointing to `x_std`, and small red arrow pointing to `1.20+/-0.10`.

---

## Slide 30: Eksempel på målinger

En enkelt dataanalyse er vist for accelerationen.

[Diagram (top-left): Image of the red iOLab sensor unit and a photo of a student using a laptop with iOLab.]

[Diagram (bottom-left): iOLab software plot titled `Wheel - Acceleration (100 Hz)`, plotting $a_y\ (\text{m/s}^2)$ on the vertical axis ($-0.5$ to $2.5\text{ m/s}^2$) versus `Time (s)` on the horizontal axis ($14.5$ to $20.0\text{ s}$). The blue signal shows three flat-ish plateau pulses around $2.0\text{ m/s}^2$. A grey shaded selection window spans $t \approx 15.0\text{ s}$ to $15.6\text{ s}$ with summary statistics printed above: `Δt: 0.62052 s`, `μ: 2.006 m/s²`, `σ: 0.088 m/s²`, `a: 1.245 m/s`, `s: -0.07 m/s² (r²: 0.02)`.]

**Handwritten Notes:**
- Red underlines on the plot under `Wheel`, `Acceleration`, `(100 Hz)` (with arrow), `μ: 2.006 m/s²`, `σ: 0.088 m/s²`, and `Time (s)`; red circle around $a_y$; red hatching and bracket across the shaded selection region.
- Worked calculation in red on the right:
  $$a \pm \delta a$$
  $$\delta a = \frac{\sigma}{\sqrt{N}} = \frac{0.088}{\sqrt{62}} = 0.011$$
  $$N = f \cdot \Delta t = 100 \cdot 0.62\text{ s} = 62$$
  $$a \pm \delta a = 2.006 \pm 0.011\text{ m/s}^2 \quad \text{(double underlined)}$$

---

## Slide 31: Temperaturmåling

10000 datapunkter opsamlet med 50 Hz.

**Python code (top-right):**
```python
mean = np.mean(T)
std = np.std(T,ddof=1)
print('Mean = {:.2f}'.format(mean))
print('Std = {:.2f}'.format(std))
```

**Output:**
```text
Mean = 21.87
Std = 0.34
```

[Diagram (left): iOLab `Thermometer (50 Hz)` time-series plot showing $T\ (^\circ\text{C})$ on the vertical axis ($0$ to $40\ ^\circ\text{C}$) versus `Time (s)` ($0$ to $200\text{ s}$), fluctuating steadily around $21.9\ ^\circ\text{C}$. Two blue callout lines zoom into a short time interval ($100.2$ to $102.8\text{ s}$, vertical axis $20.5$ to $23.5\ ^\circ\text{C}$) revealing rapid random fluctuations.]

[Diagram (right): A small sideways histogram next to the time-series projects out via two blue lines into a large histogram titled `Fordeling af temperaturmålinger med normalfordeling`. Horizontal axis spans $20.5$ to $23.5\ ^\circ\text{C}$, vertical axis spans $0$ to $800+$ counts. The blue histogram bars peak near $21.87\ ^\circ\text{C}$ and are overlaid with a black dashed Gaussian curve.]

**Handwritten Notes:**
- Red underlines under `21.87` and `Std` in the Python output.
- Red `t` written below the zoomed time-series horizontal axis.
- Red arrow above the sideways histogram.
- On the large histogram: handwritten vertical axis label `N`, horizontal axis label `T (°C)`, vertical red dashed line through the center labeled `21.87`, and a horizontal red bar on the left half of the bell curve indicating one standard deviation $\sigma$ (`0.34`).

---

## Slide 32: Fordelinger som model for målinger

Figurerne viser for normalfordelingen en, to og tre standardafvigelser.  
For de andre fordelinger vises en standardafvigelse og de intervaller der svarer til 95% og 99%.

[Diagram: Three probability density plots side by side, each shaded in purple for the $\pm 1\sigma$ region, medium blue for the $95\%$ region, and light blue for the $99\%$ region:
1. **Normalfordeling** (left): Bell curve on $[-3.5, 3.5]$, peak at $(0, 0.40)$ with red dots at $x = 0, 1, 2$; shaded regions labeled `68%`, `95%`, `99%`.
2. **Firkant fordeling** (middle): Rectangular (uniform) distribution on $[-1.0, 1.0]$ with height $1.0$ (axes $[-1.5, 1.5] \times [0.0, 1.1]$); shaded regions labeled `58%`, `95%`, `99%`.
3. **Trekant fordeling** (right): Symmetric triangular distribution on $[-1.0, 1.0]$ with peak at $(0.0, 1.0)$ (axes $[-1.5, 1.5] \times [0.0, 1.0]$); shaded regions labeled `65%`, `95%`, `99%`.]

### Normalfordeling

$$P(\mu - \delta x \le x \le \mu + \delta x) = 0.68$$

$$P(\mu - 2\delta x \le x \le \mu + 2\delta x) = 0.95$$

$$P(\mu - 3\delta x \le x \le \mu + 3\delta x) = 0.99$$

### Firkant fordeling

$$P(\mu - \delta x \le x \le \mu + \delta x) = 0.58$$

$$P(\mu - 1.65\delta x \le x \le \mu + 1.65\delta x) = 0.95$$

$$P(\mu - 1.73\delta x \le x \le \mu + 1.73\delta x) = 1$$

### Trekant fordeling

$$P(\mu - \delta x \le x \le \mu + \delta x) = 0.65$$

$$P(\mu - 1.81\delta x \le x \le \mu + 1.81\delta x) = 0.95$$

$$P(\mu - 2.45\delta x \le x \le \mu + 2.45\delta x) = 1$$

> **[Formula Verification Note]**
> 1. For the **Trekant fordeling** (symmetric triangular distribution with half-width $a$ and standard deviation $\delta x = a / \sqrt{6}$), the exact $95\%$ coverage interval satisfies $1 - (1 - k/\sqrt{6})^2 = 0.95$, which gives $k = \sqrt{6}(1 - \sqrt{0.05}) \approx 1.90$ (EURAMET/GUM standard $95\%$ coverage factor $k = 1.90$), rather than $1.81$ as printed on the slide ($k = 1.81$ encloses $\approx 93.2\%$). The $\pm 1\delta x$ ($65.0\%$) and $100\%$ ($\sqrt{6} \approx 2.45\delta x$) values are exact.
> 2. For the **Normalfordeling**, the exact $\pm 1\sigma, \pm 2\sigma, \pm 3\sigma$ probabilities are $0.6827$, $0.9545$, and $0.9973$ (commonly rounded to $0.68, 0.95, 0.99$ or $0.997$).

---

## Slide 33: Fordelinger som model for målinger (Eksempel)

### Normalfordeling (left)

$$P(\mu - \delta x \le x \le \mu + \delta x) = 0.68$$

$$P(\mu - 2\delta x \le x \le \mu + 2\delta x) = 0.95$$

$$P(\mu - 3\delta x \le x \le \mu + 3\delta x) = 0.99$$

[Diagram: Standard normal distribution plot on $[-3.5, 3.5]$ showing shaded $68\%$, $95\%$, and $99\%$ regions. A red dashed vertical marker is drawn at $x = 2$, and a red arrow points to $x \approx 1.5$ along the horizontal axis.]

### Eksempel på måleserie (green box, right)

```text
x = [250, 200, 150, 100, 50]
```

En ny måling giver $270$, er det normalt?

**Handwritten Notes:**
- Red underline under `200`.
- Full worked calculation in red:
  $$\bar{x} = \frac{250 + 200 + 150 + 100 + 50}{5} = 150$$
  $$\delta x = \sqrt{\frac{1}{N - 1} \cdot \sum_i (x_i - \bar{x})^2}$$
  $$= \sqrt{\frac{1}{4}\left((250 - 150)^2 + (200 - 150)^2 \dots\right)} = 79$$
  $$\text{Standard score: } \frac{\text{Val} - \bar{x}}{\delta x} = \frac{270 - 150}{79} \approx 1.5$$
- `1.5` is enclosed in a dashed red circle, with a long red curved arrow pointing to $1.5$ on the horizontal axis of the normal distribution plot (inside the $95\%$ interval), annotated: `This is ok!`

---

## Slide 34: Find normalfordeling ud fra data

$$f(x) = \frac{1}{\sqrt{2\pi}\sigma} e^{-\frac{1}{2\sigma^2}(x - \mu)^2}$$

[Diagram (right): Grey filled histogram of $10^7$ normally distributed samples with $\mu = 0.8$ and $\sigma = 0.2$, overlaid with a black dashed curve. Horizontal axis spans $-0.3$ to $2.0$, vertical axis spans $0.00$ to $2.00$ (peak at $(0.8, 2.00)$).]

### Generating histogram and midpoints (top-left)

```python
import numpy as np
import matplotlib.pyplot as plt
rng = np.random.default_rng(598759759)
x = rng.normal(loc=0.8,scale=0.2,size=10000000)
plt.figure()
n,bins,patches = plt.hist(x,bins=200,color='lightgrey',density=True)
plt.plot((bins[0:np.size(bins)-1]+bins[1:])/2,n,'k--')
plt.show()
```

`(bins[0:np.size(bins)-1]+bins[1:])/2`  
Computes midpoints of bins

### Fitting normal distribution with `scipy.optimize.curve_fit` (bottom-left)

```python
from scipy.optimize import curve_fit
def f(x,mean,std):
    return 1/(np.sqrt(2.0*np.pi)*std)*np.exp(-1/2*(x-mean)**2/(std**2))
param,cov = curve_fit(f,(bins[0:np.size(bins)-1]+bins[1:])/2,n)
print(param)
print(np.sqrt(np.diag(cov)))
```

**Output:**
```text
[0.79982512 0.20011101]
[4.80885367e-05 3.92641265e-05]
```

**Handwritten Notes:**
- Red vertical stroke to the right of the first code block, small red arrow pointing into the Gaussian curve, and red vertical stroke to the right of line 3–4 in the `curve_fit` block.

---

## Slide 35: Præcision og nøjagtighed – Tilfældige & systematiske usikkerheder

### Præcision
- Ligger målinger tæt på hinanden har vi stor præcision.
- Udtrykker reproducerbarhed.

### Nøjagtighed
- Udtrykker om målinger ligger tæt på den "korrekte" værdi.

Hvis ens måleinstrument/målemetode er nøjagtig, men ikke præcis, *så* kan resultatet forbedres ved at gentage målingen flere gange.

[Diagram (right): 2×2 grid of circular targets plotted against a vertical axis labeled `Præcision` (pointing up) and a horizontal axis labeled `Nøjagtighed` (pointing right):
- **Top-left (High precision, Low accuracy):** Tight cluster of black dots off-center to the right of the target's true center (marked with red `x`, cluster circled in red).
- **Top-right (High precision, High accuracy):** Tight cluster of black dots centered directly on the true center (red `x`).
- **Bottom-left (Low precision, Low accuracy):** Wide scatter of black dots whose mean (small red circle) is shifted to the right of the true center (red `x`).
- **Bottom-right (Low precision, High accuracy):** Wide scatter of black dots evenly distributed around the center of the target (red arc sketched around the scatter).]

**Handwritten Notes:**
- Red underlines under `Præcision` (title and vertical axis) and `nøjagtighed` (title).
- On the bottom-left target: red arrow labeled `True` pointing to the red `x` at the center; horizontal red bracket above the scatter labeled `tilfældige` (illustrating random spread); horizontal red bracket below the target spanning the distance between the center `x` and the cluster's average (red circle) labeled `systematisk` (illustrating systematic offset).

---

## Slide 36: Typer af usikkerhed

*(Slide content is entirely handwritten in red beneath the printed title.)*

**Handwritten Notes:**
- **tilfældige u.:**
  - spredning ved gentagende måling
  - afvigelser $\pm$
  - kan skyldes instrument
- **Systematisk u.:**
  - sammen *(samme)* størrelse og fortegn
  - større eller mindre end måling
  - kan være svær at finde
- Combined uncertainty formula:
  $$\delta x = \sqrt{\delta x_{\text{tilfældig}}^2 + \delta x_{\text{systematisk}}^2}$$

---

## Slide 37: Vevox Quiz — Meteorhastighed (Question)

*(Vevox ID: 104-788-353 | Question slide | 111/62)*

En meteor er på vej mod jorden. 2 uafhængige videnskabs personer (A & B) laver målinger af farten.  
Hvilke af følgende udsagn er korrekte (vælg flere)?

[Diagram (top-left): Horizontal ruler-like scale at top with two horizontal dot clouds below:
- **A:** Broad horizontal distribution of black dots spanning roughly half the scale width, including a couple of outliers further left and right.
- **B:** Narrow, tightly clustered distribution of black dots centered at approximately the same horizontal scale position as A.]

[Diagram (bottom-center): Hand-drawn pencil sketch on graph paper showing Earth (`Earth`) surrounded by magnetic field lines (`magnetfelt`) and a flaming meteor heading along a dashed trajectory toward Earth, with notes `Rammer den jorden?` and `Vil jordens magnetfelt påvirke meteorens kurs?`.]

Options (select multiple):
- A har større tilfældig usikkerhed end B
- A har samme tilfældige usikkerhed som B
- A har mindre tilfældig usikkerhed end B
- A har større systematisk usikkerhed end B
- A har mindre systematisk usikkerhed end B
- A har samme systematiske usikkerhed end B
- A og B har omtrent samme middelværdi
- A og B har forskellig middelværdi

*(Vevox QR code in bottom-left.)*

---

## Slide 38: Vevox Quiz — Meteorhastighed (Results)

*(Vevox ID: 104-788-353 | Preparing Results | 111 participants)*

En meteor er på vej mod jorden. 2 uafhængige videnskabs personer (A & B) laver målinger af farten.  
Hvilke af følgende udsagn er korrekte (vælg flere)?

| Statement | Votes | Marked by Lecturer |
| :--- | :---: | :---: |
| A har større tilfældig usikkerhed end B | **95.5%** | **✓** |
| A har samme tilfældige usikkerhed som B | 2.7% | |
| A har mindre tilfældig usikkerhed end B | 0.9% | |
| A har større systematisk usikkerhed end B | 15.32% | *(parenthesized)* |
| A har mindre systematisk usikkerhed end B | 11.71% | |
| A har samme systematiske usikkerhed end B | **57.66%** | **✓** |
| A og B har omtrent samme middelværdi | **95.5%** | **✓** |
| A og B har forskellig middelværdi | 3.6% | |

*(Same dot plot and hand-drawn meteor/Earth sketch as Slide 37.)*

**Handwritten Notes:**
- Red underline under `farten`.
- On the dot plot: a vertical red line drawn down through the common mean position of both A and B; horizontal red span bars across A and B comparing their widths (showing A has a much larger spread than B); a red horizontal bracket above the scale indicating half-width of A.
- Red checkmarks next to `A har større tilfældig usikkerhed end B` (95.5%), `A har samme systematiske usikkerhed end B` (57.66%), and `A og B har omtrent samme middelværdi` (95.5%); red parentheses drawn around `15.32%`.

---

## Slide 39: Modstandsbestemmelse

Vi har foretaget fire målinger af strømmen gennem en modstand med forskellige spændinger over modstanden.

- Spænding, volt: $11.2,\; 13.4,\; 15.1,\; 17.7$
- Strøm, ampere: $4.67,\; 5.46,\; 6.28,\; 7.22$

Voltmeteret og amperemeteret har hver især en systematisk fejl på $2\%$.

$$\delta x = \sqrt{(\delta x_{\text{tilfældige}})^2 + (\delta x_{\text{systematiske}})^2}$$

### Python calculation (left)

```python
import numpy as np
import uncertainties as unc
V = np.array([11.2, 13.4, 15.1, 17.7])
I = np.array([4.67, 5.46, 6.28, 7.22])
R = V / I
print(R)
```

**Output:**
```text
[2.39828694 2.45421245 2.4044586  2.45152355]
```

```python
R_mean = np.mean(R)
print(R_mean)
R_sdom = np.std(R,ddof = 1)/np.sqrt(np.size(R))
print(R_sdom)
R_val = unc.ufloat(R_mean,R_sdom)
print(R_val)
```

**Output:**
```text
2.4271203841366096
0.014928771704828685
2.427+/-0.015
```

**Handwritten Notes:**
- Red underlines under `fire målinger`, `volt`, `systematisk fejl på 2%`, `V`, `I`, `R`, `mean(R)`, and the digits `98`, `54`, `04`, `51` in the printed $R$ array.
- Red box drawn around the combined uncertainty formula $\delta x = \sqrt{(\delta x_{\text{tilfældige}})^2 + (\delta x_{\text{systematiske}})^2}$ with a red arrow pointing down to it and small arrows beneath `tilfældige` and `systematiske`.
- On the second Python block: red curved arrow from `R_mean` to `2.4271203841366096`; small red arrows under `R_mean` and `R_sdom` in `unc.ufloat(R_mean, R_sdom)`; red box around `2.427` and circle around `-0.015` in `2.427+/-0.015` with an arrow labeling `0.015` as $\delta R_{\text{tilfældig}}$.
- Worked derivation in red on the right:
  $$\frac{\delta R_{\text{sys}}}{R} = \sqrt{\left(\frac{\delta V}{|V|}\right)^2 + \left(\frac{\delta I}{|I|}\right)^2}$$
  $$= (2\%)^2 + (2\%)^2 = 0.02818$$
  $$\delta R_{\text{sys}} = 0.02818 \cdot 2.427 = 0.0686$$
  $$\delta R = \sqrt{(0.015)^2 + (0.0686)^2} = 0.07\text{ Ohm}$$
  $$R = 2.43 \pm 0.07 \quad \text{(double underlined)}$$

> **[Formula Verification Note]**
> In the second handwritten line on the right, the square root sign was omitted while writing `= (2%)^2 + (2%)^2 = 0.02818`, and there is a minor transcription slip in the fourth decimal place (`0.02818` instead of `0.02828`):
> $$\frac{\delta R_{\text{sys}}}{R} = \sqrt{(0.02)^2 + (0.02)^2} = \sqrt{0.0008} \approx 0.028284$$
> Multiplying by $R = 2.42712\ \Omega$ gives $\delta R_{\text{sys}} = 0.028284 \times 2.42712 \approx 0.06865\ \Omega$ (matching the lecturer's $0.0686$), and $\delta R = \sqrt{(0.01493)^2 + (0.06865)^2} \approx 0.07025\ \Omega \approx 0.07\ \Omega$, confirming the final answer $R = 2.43 \pm 0.07\ \Omega$.

---

## Slide 40: Kursusoverblik (Afslutning)

### Overblik over forårets forelæsninger, foreløbig plan
- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- **Uge 3: Usikkerhed** *(highlighted in yellow)*
- Uge 4: Eksperimenter + Eksperiment 1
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

**Lærebog & links:**
- Lærebogen er *University Physics* fra OpenStax, der er gratis tilgængelig på:
  - `https://openstax.org/details/books/university-physics-volume-1`
  - `https://openstax.org/details/books/university-physics-volume-2`
- Link til boghandel:
  - `https://polyteknisk.dk/home/dtu/soege_resultat?utf8=%E2%9C%93&q=10060&b=20&st=c&code=&exact_match=false`

### Praktisk information
- **Forelæsninger (8:00-9:55):** 303A/aud. 42 & 43
- **Gruppe regning (10-12):** 302, stue + 1 sal
- **Hjælpelærer:** Albert, Arthus, Christoffer, Jens, Jeppe & Toke

### Gode studie vaner
- Læs kapitel inden forelæsning,
- Forelæsning
- Gruppe regning (lær af dine medstuderende)
- Færdiggør gruppe øvelser hjemme.

Repetition (3 gange) & øvelse er nøglen!
