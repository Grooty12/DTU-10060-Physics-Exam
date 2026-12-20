---
title: "Lecture 2: 2D Kinematics (With Notes)"
source: "Slides/10060_F2026_Lecture2_Kinematik_2D_with_notes.pdf"
category: "slides/spring"
language: "da"
pages: 36
topics:
  - "2D og 3D kinematik"
  - "Positions-, hastigheds- og accelerationsvektor"
  - "Parallel (tangentiel) og vinkelret (radiel) acceleration"
  - "Projektilbevægelse (skrå kast)"
  - "Cirkulær bevægelse (konstant og ikke-konstant fart)"
  - "Relativ bevægelse i 2D"
---

# Fysik PG 10060 — Forårs-forelæsning #2: Kinematik 2D (With Notes)

- **Course:** Fysik PG 10060 (Polytechnical Foundation, Spring 2026)
- **Lecturer:** Alexander Bagger, Lektor, DTU Fysik
- **Note on handwritten vector notation:** In the handwritten instructor notes, vectors are written using Danish overbar notation (e.g., $\bar{v}$, $\bar{r}$, $\bar{a}$); these are transcribed below using standard LaTeX vector arrows ($\vec{v}$, $\vec{r}$, $\vec{a}$).

---

## Slide 1: Fysik PG 10060 — Forårs-forelæsning #2: Kinematik 2D

*(Title / Cover slide)*

**Fysik PG 10060**
**Forårs-forelæsning #2**
*Kinematik 2D*

**Forelæser:**
Alexander Bagger,
Lektor, DTU Fysik

[Diagram: Portrait photo of lecturer Alexander Bagger in the bottom-left corner.]

**Handwritten Notes:**
- **With notes** *(underlined)*
- Vi er lidt forsinket pga. IT-udfordringer

---

## Slide 2: Kursusoverblik

**Overblik over forårets forelæsninger, foreløbig plan:**

- Uge 1: Kinematik 1D (Kap. 3)
- **Uge 2: Kinematik 2D (Kap. 4)** *(highlighted in yellow)*
- Uge 3: Usikkerhed (python notes)
- Uge 4: Eksperimenter (python notes) + Eksperiment 1
- Uge 5: Kræfter 1 (Kap. 5) + Eksperiment 1
- Uge 6: Kræfter 2 (Kap. 6)
- Uge 7: Bevægelsesligninger (Kap. 15 )
- Uge 8: Arbejde Og Energi (Kap. 7) + Eksperiment 2
- Uge 9: Energibevarelse (Kap. 8) + Eksperiment 2
- Uge 10: Stød Og Impulsbevarelse (Kap. 9)
- Påske (30/3)
- Påske (6/4)
- Uge 12: Rotation 1 (Kap. 10)
- Uge 13: Rotation 2 (Kap. 11)
- Uge 14: Energitema 1

**Dagens forelæsning: Uge 2: Kinematik 2D (Kap. 4)**

[Diagram: Two photographs illustrating 2D kinematics: (left) glowing sparks ejected upward and following parabolic projectile trajectories; (right) a Formula 1 race car (McLaren MP4-29) cornering along a curved track illustrating circular motion.]

- Bevægelse i 2 og 3 dimensioner
  - Position
  - Hastighed og fart
  - Acceleration
- Projektilbevægelse (skrå kast)
  - Eksempel 1
  - Eksempel 2
- Cirkel bevægelse
  - Case study
- Relativ bevægelse
  - Eksempel 4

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

## Slide 4: Relevante formler

### Projektilbevægelse (skrå kast)

**Affyring/Landing Horizontal:**

- Tid:
  $$T_{\text{tof}} = \frac{2v_0 \sin(\theta)}{g}$$
- Bane ligning:
  $$y = \tan(\theta)\,x - \left[\frac{g}{2v_0^2 \cos^2(\theta)}\right] x^2$$
- Højeste punkt:
  $$y = \frac{(v_0 \sin(\theta))^2}{2g}$$
- Længde:
  $$R = \frac{v_0^2 \sin(2\theta)}{g}$$

**Generelt:**

$$x(t) = v_{0x} t$$

$$y(t) = v_{0y} t - \frac{1}{2}gt^2$$

$$v_x(t) = v_{0x}$$

$$v_y(t) = v_{0y} - gt$$

$$v_y^2 = v_{0y}^2 - 2g(y - y_0)$$

$$v^2 = v_0^2 - 2g(y - y_0)$$

$$y(x) = y_0 + \tan(\theta)\,x - \frac{g}{2v_0^2 \cos^2(\theta)} x^2$$

[Diagram: Vertical coordinate convention showing a black upward arrow labeled $y$ and a parallel green downward arrow labeled $g$.]

### Cirkel bevægelse

$$v = \frac{2\pi r}{T}$$

$$a_c = \frac{v^2}{r}$$

$$a_T = \frac{d|\mathbf{v}|}{dt}$$

### Relativ bevægelse

$$\mathbf{v}_{PS} = \mathbf{v}_{PS'} + \mathbf{v}_{S'S}$$

$$\mathbf{a}_{PS} = \mathbf{a}_{PS'} + \mathbf{a}_{S'S}$$

### Trigonometriske formler

$$\sin(2\theta) = 2\sin(\theta)\cos(\theta)$$

$$\tan(\theta) = \frac{\sin(\theta)}{\cos(\theta)}$$

**Handwritten Notes:**
- Red dots placed next to $T_{\text{tof}}$, $y$ (højeste punkt), and $R$ (længde), and a red arrow pointing to the trajectory equation (*Bane ligning*).
- Red underline under "Generelt".
- Red left bracket grouping the two trigonometric formulas.

> **[Formula Verification Note]** Under *Generelt*, the slide writes $x(t) = v_{0x} t$ and $y(t) = v_{0y} t - \frac{1}{2}gt^2$ (assuming $x_0 = 0, y_0 = 0$), whereas the general forms with nonzero initial position (consistent with $y_0$ appearing in the last three equations) are $x(t) = x_0 + v_{0x} t$ and $y(t) = y_0 + v_{0y} t - \frac{1}{2}gt^2$.

---

## Slide 5: Gennemsnitlig hastighedsvektor

[Diagram: 3D Cartesian coordinate system ($x$, $y$, $z$ with origin $O$). A dashed blue trajectory curve passes through point $P_1$ at time $t_1$ and point $P_2$ at time $t_2$. Blue position vectors $\vec{r}_1$ and $\vec{r}_2$ extend from $O$ to $P_1$ and $P_2$. A blue displacement vector $\Delta\vec{r}$ (underlined in red) connects $P_1$ to $P_2$. A green average velocity vector $\vec{v}_{\text{av}} = \frac{\Delta\vec{r}}{\Delta t}$ is drawn parallel to $\Delta\vec{r}$ alongside the chord. Handwritten red geometric construction adds $-\vec{r}_1$ from $P_2$ (dotted red line) to a point near the $y$-axis, showing $\Delta\vec{r} = \vec{r}_2 - \vec{r}_1$ drawn from $O$ to that endpoint.]

**Handwritten Notes:**

**positionsvektor:** *(underlined)*

$$\vec{r}(t) = \begin{pmatrix} x(t) \\ y(t) \\ z(t) \end{pmatrix}$$

*(Note: written as $r(t)$ without vector arrow in the first line.)*

**Ændring i position:**

$$\Delta\vec{r} = \vec{r}_2 - \vec{r}_1$$

**gen. hastighedsvektor:** *(underlined)*

$$\vec{v}_{\text{av}} = \frac{\Delta\vec{r}}{\Delta t} = \frac{\vec{r}_2 - \vec{r}_1}{t_2 - t_1}$$

---

## Slide 6: Instantan (øjeblikkelig) hastighedsvektor

[Diagram: 3D Cartesian coordinate system ($x$, $y$, $z$ with origin $O$). A dashed blue curved trajectory passes through points $P_1$ and $P_2$. Tangent lines are drawn at both points, with green instantaneous velocity vectors $\vec{v}_1$ (tangent at $P_1$) and $\vec{v}_2$ (tangent at $P_2$).]

**Handwritten Notes:**

$$\vec{v} = \begin{pmatrix} \dfrac{dx(t)}{dt} \\[8pt] \dfrac{dy(t)}{dt} \\[8pt] \dfrac{dz(t)}{dt} \end{pmatrix} = \begin{pmatrix} v_x \\ v_y \\ v_z \end{pmatrix} = \begin{pmatrix} x'(t) \\ y'(t) \\ z'(t) \end{pmatrix}$$

*(With a dashed red circle around $\frac{dx(t)}{dt}$.)*

**fart:**

$$|\vec{v}| = \sqrt{v_x^2 + v_y^2 + v_z^2}$$

*(With a red wavy underline under $v_z^2$.)*

---

## Slide 7: Komponenter af en hastighedsvektor

[Diagram: 2D $x$-$y$ coordinate plane (origin $O$; axes $x$ and $y$ underlined in red). A dashed blue trajectory curves through a red dot where the green velocity vector $\vec{v}$ (handwritten `(t)` appended to read $\vec{v}(t)$) is tangent to the curve. Green horizontal and vertical component vectors $v_x$ and $v_y$ (both underlined in red) form a rectangle with dashed gray sides and red handwritten right-angle markers at the top-left and bottom-right corners. Angle $\alpha$ (underlined in red) is marked between $v_x$ and $\vec{v}$.]

**Handwritten Notes:**

$$v_x = v(t) \cdot \cos(\alpha)$$

$$v_y = v(t) \cdot \sin(\alpha)$$

**fart:**

$$|\vec{v}| = \sqrt{v_x^2 + v_y^2}$$

**vinkel / retning:**

$$\tan(\alpha) = \frac{v_y}{v_x}$$

$$\alpha = \tan^{-1}\left(\frac{v_y}{v_x}\right)$$

*(In the right margin, separated by a vertical wavy red line):*
- alm Trigonometri

---

## Slide 8: Accelerationsvektoren

[Diagram: Three-panel figure (a), (b), (c) showing acceleration along a curved path:
- **(a)** A red car travels along a curved road from $P_1$ to $P_2$ with tangent velocity vectors $\vec{v}_1$ and $\vec{v}_2$ (traced over in red). A red dashed arrow points from (a) to (b).
- **(b)** Velocity vectors $\vec{v}_1$ and $\vec{v}_2$ at $P_1$ and $P_2$ are translated tail-to-tail to form a vector triangle showing $\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$ (underlined in red) pointing inward toward the concave side of the curve.
- **(c)** Alongside the path between $P_1$ and $P_2$, green $\Delta\vec{v}$ and parallel orange average acceleration vector $a_{\text{av}} = \frac{\Delta\vec{v}}{\Delta t}$ (underlined in red) are shown pointing inward.]

**Handwritten Notes:**

**Ændring i hastighedsvektor:**

$$\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$$

**gen. acceleration:**

$$\vec{a}_{\text{av}} = \frac{\Delta\vec{v}}{\Delta t}$$

---

## Slide 9: Instantan (øjeblikkelig) accelerationsvektor

[Diagram: Two-step limit diagram connected by a downward block arrow:
- **Top:** Along a dashed blue curved path, point $P_2$ (with velocity $\vec{v}_2$) slides along a gray curved arrow toward $P_1$ (with velocity $\vec{v}_1$), annotated in red with $\Delta t \to 0$.
- **Bottom:** At point $P_1$, green tangent velocity vector $\vec{v}_1$ and orange instantaneous acceleration vector $\vec{a} = \lim_{\Delta t \to 0} \frac{\Delta\vec{v}}{\Delta t}$ pointing inward toward the concave side of the curve.]

**Handwritten Notes:**

$$\Delta t \to 0$$

$$\vec{a} = \frac{d\vec{v}}{dt} = \begin{pmatrix} \dfrac{dv_x}{dt} \\[8pt] \dfrac{dv_y}{dt} \\[8pt] \dfrac{dv_z}{dt} \end{pmatrix} = \begin{pmatrix} a_x \\ a_y \\ a_z \end{pmatrix}$$

---

## Slide 10: Parallel og vinkelret komponent af accelerationsvektor

[Diagram: Four panels illustrating the decomposition of $\vec{a}$ along a curved dashed blue trajectory at point $P$:
- **(a)** Velocity $\vec{v}$ is tangent to the curve; acceleration $\vec{a}$ is purely perpendicular to $\vec{v}$, pointing inward along the normal line (traced with red dashes).
- **(b)** Acceleration $\vec{a}$ points forward and inward (acute angle with $\vec{v}$); red right-angle mark and projection highlight the positive tangential component along $\vec{v}$.
- **(c)** Acceleration $\vec{a}$ points backward and inward (obtuse angle with $\vec{v}$); red right-angle mark shows perpendicular axis.
- **Bottom:** At point $P$, orthogonal axes along and perpendicular to $\vec{v}$ decompose $\vec{a}$ into parallel component $a_\parallel$ (circled in red, along $\vec{v}$) and perpendicular component $a_\perp$ (circled in red, pointing inward perpendicular to $\vec{v}$).]

**Handwritten Notes:**
- **(a):** konstant fart
- **(b):** fart $\uparrow$
- **(c):** fart $\downarrow$
- *(Arrow from circled $a_\parallel$):* tangentiel $a_\parallel$ : ændring i $|\vec{v}|$
- *(Arrow from circled $a_\perp$):* Radiel $a_\perp$ : ændring af $\vec{v}$

---

## Slide 11: Vevox Question — Cirkelformet bane med konstant fart

*(Vevox Question slide — Join at: `vevox.app`, ID: `192-692-974`, 123/116)*

Et legeme bevæger sig langs en cirkelformet bane med konstant fart (i urets retning). Centrum er i punktet $O$. Hvilken retning peger legemets acceleration i punktet $P$?

[Diagram: Circle with center $O$ and point $P$ on the upper-left circumference (~10:30 position). Five blue arrows originate from $P$:
- `#1`: radially outward (away from $O$)
- `#2`: tangent to the circle in the clockwise direction of motion
- `#3`: inward and forward, between `#2` and `#4`
- `#4`: radially inward, pointing directly toward $O$
- `#5`: backward and outward relative to motion]

**Options:**
- `#1 (væk fra O)` — 0%
- `#2 (langs bevægelsesretningen)` — 0%
- `#3 (mellem bevægelses retning og O)` — 0%
- `#4 (ind mod O)` — 0%
- `#5 (skråt bagud)` — 0%

---

## Slide 12: Vevox Results — Cirkelformet bane med konstant fart

*(Vevox Results slide — ID: `192-692-974`, 123 respondents)*

Et legeme bevæger sig langs en cirkelformet bane med **konstant fart** *(underlined in red)* (i urets retning). Centrum er i punktet $O$. Hvilken retning peger legemets acceleration i punktet $P$?

[Diagram: Same circle diagram as Slide 11, with a red dashed line drawn through $P$ and $O$ along direction `#4`.]

**Results:**
- `#1 (væk fra O)`: 1.6%
- `#2 (langs bevægelsesretningen)`: 6.4%
- `#3 (mellem bevægelses retning og O)`: 6.4%
- **`#4 (ind mod O)`: 84.8%** *(Correct — marked with red checkmark)*
- `#5 (skråt bagud)`: 0.8%

**Handwritten Notes:**
- Red underline beneath "konstant fart".
- Red dashed radial line drawn from $P$ through center $O$ along arrow `#4`.
- Red checkmark next to `#4 (ind mod O)`.

---

## Slide 13: Banekurve, hastighedsvektor, accelerationsvektor

**Parameterfremstilling for banekurven. Positionsvektoren.**

$$\vec{r}(t) = \begin{pmatrix} x(t) \\ y(t) \\ z(t) \end{pmatrix}$$

**Hastighedsvektoren** fås ved komponentvis differentiation. Den er altid tangent til banekurven

$$\vec{r}'(t) = \begin{pmatrix} x'(t) \\ y'(t) \\ z'(t) \end{pmatrix} = \vec{v}(t) = \begin{pmatrix} v_x(t) \\ v_y(t) \\ v_z(t) \end{pmatrix} \qquad x'(t) = \frac{dx(t)}{dt}$$

**Accelerationsvektoren** fås ved komponentvis differentiation af hastighedsvektoren. Det er tit en fordel at opdele accelerationsvektoren i en *radial* og en *tangentiel komposant*.

$$\vec{r}''(t) = \begin{pmatrix} x''(t) \\ y''(t) \\ z''(t) \end{pmatrix} = \vec{v}'(t) = \vec{a}(t) = \begin{pmatrix} a_x(t) \\ a_y(t) \\ a_z(t) \end{pmatrix} \qquad x''(t) = \frac{d^2 x(t)}{dt^2}$$

**Handwritten Notes:**
- Red underlines under $\vec{r}$ and $\vec{r}'$, red dashed highlights around the prime in $\vec{r}'$ and double prime in $\vec{r}''$, and red emphasis marks above $x$ and beneath $dt$ in $x'(t) = \frac{dx(t)}{dt}$ and $x''(t) = \frac{d^2 x(t)}{dt^2}$.

---

## Slide 14: Projektilbevægelse

[Diagram: Parabolic projectile trajectory in the $x$-$y$ plane (origin $O$; axes $x$ and $y$ underlined in red).
- Launch at $O$ with initial velocity $\vec{v}_0$ at angle $\alpha_0$ above the $x$-axis, with components $v_{0x}$ and $v_{0y}$.
- Ascending point: velocity $\vec{v}_1$ at angle $\alpha$ with components $v_{1x}$ and $v_{1y}$.
- Apex: horizontal velocity $\vec{v}_2$ ($v_{2y} = 0$).
- Descending point (same height as $\vec{v}_1$): velocity $\vec{v}_3$ at angle $\alpha$ below horizontal, with components $v_{3x}$ and $v_{3y}$.
- Constant downward acceleration vector $a_y = -g$ (orange arrow) shown below the apex.
- Horizontal projection below the $x$-axis shows uniform motion with equal horizontal arrows $v_{0x} = v_{1x} = v_{2x} = v_{3x}$.
- Vertical projection to the right shows 1D free-fall motion with upward vectors $v_{0y}, v_{1y}$, zero velocity at apex, and downward vector $v_{3y}$.]

**Handwritten Notes:**

**Forudsætning:**
1) kun tyngdekraft dvs. ingen luftmodstand
2) punktformet partikel

$$\text{Find } \big(x(t),\ y(t)\big)$$

---

## Slide 15: Projektilbevægelse (Ligninger for acceleration, hastighed og position)

[Diagram: Thumbnail of the projectile motion diagram from Slide 14 in the top-right corner, with a red highlight on launch angle $\alpha_0$.]

**Fra forelæsning 1:**
Formler for bevægelse med konstant acceleration i 1D

$$v = v_0 + at$$

$$x = x_0 + v_0 t + \frac{1}{2}at^2$$

*(Red underlines under $v$, $a$, and $x$.)*

**Handwritten Notes:**

**acceleration:** *(underlined)*

$$\left.\begin{aligned} a_x &= 0 \\ a_y &= -g \end{aligned}\right\} \text{ konstant i tid}$$

**hastighed:** *(underlined)*

$$v_x = v_{0,x} = |\vec{v}_0| \cdot \cos(\alpha_0)$$

$$v_y = v_{0,y} - g \cdot t = |\vec{v}_0| \cdot \sin(\alpha_0) - g \cdot t$$

**position:** *(underlined)*

$$x(t) = x_0 + v_{0,x} \cdot t \qquad (\text{lineær i tid})$$

$$y(t) = y_0 + v_{0,y} \cdot t - \frac{1}{2} g t^2 \qquad (\text{kvadratisk i tid})$$

---

## Slide 16: Projektilbevægelse — Banekurve

[Diagram: Thumbnail of the projectile motion diagram from Slide 14 in the top-right corner, with red arrows/marks indicating the origin $(0,0)$, an intermediate height on the $y$-axis, and a point on the descending branch of the parabola.]

**Banekurve:** *(underlined in red)*

**Handwritten Notes:**

$$y(x), \quad x_0 = y_0 = 0$$

$$x(t) = v_0 \cos(\alpha_0) \cdot t \iff t = \frac{x}{v_0 \cos(\alpha_0)}$$

$$\to \quad y(t) = v_0 \sin(\alpha_0) \cdot t - \frac{1}{2} g \cdot t^2$$

$$= \frac{\cancel{v_0} \sin(\alpha_0) \cdot x}{\cancel{v_0} \cos(\alpha_0)} - \frac{1}{2} g \cdot \left(\frac{x}{v_0 \cos(\alpha_0)}\right)^2$$

$$\boxed{y(x) = \tan(\alpha_0) \cdot x - \frac{g}{2 v_0^2 \cos^2(\alpha_0)} \cdot x^2}$$

---

## Slide 17: Vevox Question — Tabt bold vs. horisontalt kastet bold

*(Vevox Question slide — Join at: `vevox.app`, ID: `192-692-974`, 115/68)*

Du taber en bold fra hvile og samtidig kaster en anden, identisk bold horisontalt med samme højde som den første bold. Hvilken bold rammer jorden først? Se bort fra luftmodstand.

**Options:**
- `Bolden der tabes` — 0%
- `Bolden der kastes` — 0%
- `De rammer jorden på samme tid` — 0%
- `Svaret afhænger af hvilken far den anden bold kasted af sted med` *(verbatim typo on slide for "fart ... kastes")* — 0%

---

## Slide 18: Vevox Results — Tabt bold vs. horisontalt kastet bold

*(Vevox Results slide — ID: `192-692-974`, 115 respondents)*

Du taber en bold fra hvile og samtidig kaster en anden, identisk bold horisontalt med samme højde som den første bold. Hvilken bold rammer jorden først? Se bort fra luftmodstand.

**Results:**
- `Bolden der tabes`: 5.98%
- `Bolden der kastes`: 1.71%
- **`De rammer jorden på samme tid`: 91.45%** *(Correct — marked with red checkmark)*
- `Svaret afhænger af hvilken far den anden bold kasted af sted med`: 0.85%

**Handwritten Notes:**

$$y(t) = \cancel{y_0} + \cancelto{0}{v_{0,y} \cdot t} - \frac{1}{2} g t^2$$

*(With a red bracket/underline beneath $-\frac{1}{2}gt^2$, indicating both balls share the same vertical motion since $v_{0,y} = 0$ for both.)*

---

## Slide 19: Eksempel 1 (Del 1)

2 lande er I krig: Det ene land beskyder det andet land med et missil. Missilet skal rejse $L = 30\text{ km}$ for at ramme målet og holde sig under $h = 1\text{ km}$ højde for ikke at blive skudt ned.

a) Hvad er hastigheden på missile ? Og hvad er affyrings vinklen?
b) Hvor lang tid er missile undervejs?

**Handwritten Notes:**
- *(Top right):* `problem 5, 8, 10`
- *(Trigonometric identity):* $\sin(2\theta) = 2\sin(\theta) \cdot \cos(\theta)$

[Diagram: Handwritten sketch of horizontal launch-to-landing distance $L = 30\text{ km}$, launch velocity vector $v_0$ at angle $\alpha$, vertical dashed line to peak height $h = 1\text{ km}$, and landing point labeled $t$.]

- **højest punkt:**

$$h = y = \frac{(v_0 \sin(\theta))^2}{2g} \iff v_0 = \sqrt{\frac{h \cdot 2g}{\sin^2 \theta}}$$

- **Længde:**

$$L = R = \frac{v_0^2 \cdot \sin(2\theta)}{g} = \frac{h \cdot 2\cancel{g} \cdot \sin(2\theta)}{\cancel{g} \sin^2 \theta} = 2 \cdot \frac{2h \cos\theta}{\sin\theta}$$

$$\iff \frac{\sin\theta}{\cos(\theta)} = \frac{2 \cdot 2h}{L} \iff \tan\theta = \frac{2 \cdot 2h}{L}$$

$$\theta = \tan^{-1}\left(\frac{2 \cdot 2h}{L}\right) = \tan^{-1}\left(\frac{4 \cdot 1000\text{ m}}{30 \cdot 1000\text{ m}}\right) \approx 0.13\text{ rad} \approx \underline{\underline{7.59^\circ}}$$

---

## Slide 20: Eksempel 1 (Del 2)

2 lande er I krig: Det ene land beskyder det andet land med et missil. Missilet skal rejse $L = 30\text{ km}$ for at ramme målet og holde sig under $h = 1\text{ km}$ højde for ikke at blive skudt ned.

a) Hvad er **hastigheden** *(underlined)* på missile ? Og hvad er affyrings **vinklen** *(underlined)*?
b) Hvor **lang tid er missile** *(dashed underline)* undervejs?

**Handwritten Notes:**

$$v_0 = \sqrt{\frac{h \cdot 2g}{\sin^2 \theta}} = \sqrt{\frac{1000\text{ m} \cdot 2 \cdot 9.8\text{ m/s}^2}{\sin^2(0.13\text{ rad})}} = 1059\text{ m/s} \approx 3813\text{ km/t}$$

$$T_{\text{tof}} = \frac{2 \cdot v_0 \cdot \sin(\theta)}{g} = \frac{2 \cdot 1059\text{ m/s} \cdot \sin(0.13\text{ rad})}{9.8\text{ m/s}^2} = \underline{28\text{ s}}$$

> **[Formula Verification Note]** Using the unrounded launch angle $\theta = \tan^{-1}\!\left(\frac{4}{30}\right) \approx 0.13255\text{ rad}$ ($7.595^\circ$), one obtains $v_0 = \frac{\sqrt{2gh}}{\sin\theta} = \frac{140\text{ m/s}}{0.132164} \approx 1059.3\text{ m/s} \approx 3813.4\text{ km/t}$ (matching the slide) and $T_{\text{tof}} = \frac{2v_0\sin\theta}{g} = 2\sqrt{\frac{2h}{g}} = \frac{280}{9.8}\text{ s} \approx 28.57\text{ s}$. Substituting the rounded angle $0.13\text{ rad}$ into the $T_{\text{tof}}$ expression yields $28.02\text{ s} \approx 28\text{ s}$, as written on the slide.

---

## Slide 21: Eksempel 2 (Vevox Question)

*(Vevox Question slide — Join at: `vevox.app`, ID: `192-692-974`, 65/55)*

2 lande er I krig: Det ene land beskyder det andet land **fra et bjerg på 500 m** med et missil. Missilet skal rejse $L = 30\text{ km}$ for at ramme målet og holde sig under $h = 1\text{ km}$ højde for ikke at blive skudt ned.

**Hvad er hastigheden på missilet ?**

**Options:**
- `1230 m/s` — 0%
- `1059 m/s` — 0%
- `1420 m/s` — 0%
- `1140 m/s` — 0%

[Diagram: 2x2 logo grid on the right showing four generative AI tools: Gemini, Claude, ChatGPT, and deepseek.]

---

## Slide 22: Eksempel 2 (Vevox Results & Eksamensregler)

*(Vevox Results slide — ID: `192-692-974`, 65 respondents)*

2 lande er I krig: Det ene land beskyder det andet land **fra et bjerg på 500 m** med et missil. Missilet skal rejse $L = 30\text{ km}$ for at ramme målet og holde sig under $h = 1\text{ km}$ højde for ikke at blive skudt ned.

**Hvad er hastigheden på missilet ?**

**Results:**
- **`1230 m/s`: 66.15%** *(Correct — marked with red checkmark)*
- `1059 m/s`: 9.23%
- `1420 m/s`: 21.54%
- `1140 m/s`: 3.08%

[Diagram: Same 2x2 AI logo grid (Gemini, Claude, ChatGPT, deepseek) above an official DTU exam-aids notice.]

**Hjælpemidler:** Alle hjælpemidler - uden adgang til internettet
`https://student.dtu.dk/studieregler/eksamen/brug-af-hjaelpemidler-ved-skriftlig-eksamen`

> Alle hjælpemidler tilladt - uden adgang til internettet, dvs. udover skriftlige hjælpemidler er det også tilladt at medbringe bærbar computer, tablet og lignende. Det er ikke tilladt at bruge generativ AI.

---

## Slide 23: Eksempel 2 (Opstilling af ligninger)

2 lande er I krig: Det ene land beskyder det andet land **fra et bjerg på 500 m** med et missil. Missilet skal rejse $L = 30\text{ km}$ for at ramme målet og holde sig under $h = 1\text{ km}$ højde for ikke at blive skudt ned.

a) Hvad er hastigheden på missile ? Og hvad er affyrings vinklen?
b) Hvor lang tid er missile undervejs?

**Handwritten Notes:**

[Diagram: Handwritten sketch of a mountain of height $500\text{ m}$ on the left with a launch arrow, a dashed vertical line up to peak height $h = 1\text{ km}$ reached at time $t^*$, and a horizontal ground baseline of length $L = 30\text{ km}$ ending at landing time $T$.]

*(Left side — general kinematic equations):*

$$x(t) = v_{0x} \cdot t$$

$$y(t) = v_{0y} t - \frac{1}{2} g t^2 + 500\text{ m}$$

$$v_x = v_{0x}$$

$$v_y = v_{0y} - g t$$

*(Right side — bracketed system as written on the slide):*

$$\begin{bmatrix} x(t = T) = L = v_{0x} \cdot T \\[4pt] y(t = T) = 0 = v_{0y} \cdot T - \frac{1}{2} g T^2 \\[4pt] v_x(t^*) = v_{0x} \\[4pt] v_y(t^*) = 0 = v_{0y} - g \cdot t^* \\[4pt] \dfrac{v_{0x}}{v_{0y}} = \dfrac{v_0 \sin\theta}{v_0 \cos(\theta)} \iff \tan\theta = \dfrac{v_{0y}}{v_{0x}} \end{bmatrix}$$

**5 eq. 5 unknowns** *(underlined in red)*

> **[Formula Verification Note]** Three handwritten slips occur in the bracketed system on Slide 23 (all of which are corrected in the SymPy code on Slide 24):
> 1. The second equation omits the initial mountain height $+ 500\text{ m}$; it should be $y(T) = v_{0y} T - \frac{1}{2}gT^2 + 500\text{ m} = 0$.
> 2. The third equation writes the identity $v_x(t^*) = v_{0x}$ instead of the peak-height condition $y(t^*) = v_{0y} t^* - \frac{1}{2}g(t^*)^2 + 500\text{ m} = 1000\text{ m}$.
> 3. In the fifth equation, the left-hand fraction is inverted; it should be $\frac{v_{0y}}{v_{0x}} = \frac{v_0 \sin\theta}{v_0 \cos\theta} = \tan\theta$.

---

## Slide 24: Eksempel 2 (SymPy-løsning)

2 lande er I krig: Det ene land beskyder det andet land **fra et bjerg på 500 m** med et missil. Missilet skal rejse $L = 30\text{ km}$ for at ramme målet og holde sig under $h = 1\text{ km}$ højde for ikke at blive skudt ned.

a) Hvad er hastigheden på missile ? Og hvad er affyrings vinklen?
b) Hvor lang tid er missile undervejs?

**Python / SymPy Code (`In [4]:`):**

```python
from sympy import symbols,solve,Eq,sin,cos,tan,Rational
g,theta,V0x,V0y,T,t,L = symbols('g,theta,V0x,V0y,T,t,L')
eq1 = Eq(V0x*T,L)
eq2 = Eq(V0y*T-Rational(1,2)*g*T**2+500,0)
eq3 = Eq(V0y-g*t,0)
eq4 = Eq(V0y*t-Rational(1,2)*g*t**2+500,1000)
eq5 = Eq(V0y/V0x,tan(theta))

eq_const1 = Eq(g,9.8)
eq_const2 = Eq(L,30*1000)

print('Equations:')
display(eq1)
display(eq2)
display(eq3)
display(eq4)
display(eq5)
display(eq_const1)
display(eq_const2)
print('Solution:')
sol = solve([eq1,eq2,eq3,eq4,eq5,eq_const1, eq_const2],[g,theta,V0x,V0y,T,t,L],set=True)
display(sol)
```

**Printed Equations Output:**

$$T V_{0x} = L$$

$$-\frac{T^2 g}{2} + T V_{0y} + 500 = 0$$

$$V_{0y} - g t = 0$$

$$V_{0y} t - \frac{g t^2}{2} + 500 = 1000$$

$$\frac{V_{0y}}{V_{0x}} = \tan(\theta)$$

$$g = 9.8$$

$$L = 30000$$

**Printed Solution Output:**

```text
Solution:
([L, T, V0x, V0y, g, t, theta],
 {(30000.0000000000,
   -24.3872397312364,
   -1230.15151901650,
   -98.9949493661167,
   9.80000000000000,
   -10.1015254455221,
   0.0803007404166302),
  (30000.0000000000,
   -4.18418884019218,
   -7169.84848098350,
   98.9949493661167,
   9.80000000000000,
   10.1015254455221,
   -0.0138062414657192),
  (30000.0000000000,
   4.18418884019218,
   7169.84848098350,
   -98.9949493661167,
   9.80000000000000,
   -10.1015254455221,
   -0.0138062414657192),
  (30000.0000000000,
   24.3872397312364,
   1230.15151901650,
   98.9949493661167,
   9.80000000000000,
   10.1015254455221,
   0.0803007404166302)})
```

**Handwritten Notes:**
- *(Top right):* `problem 6`
- Red dots next to `eq1` through `eq5`.
- In the variable list `[L, T, V0x, V0y, g, t, theta]`: `V0x` is circled in red and `V0y` is underlined in red.
- The first three solution tuples are bracketed and rejected (marked with `%` / reject symbol) due to unphysical negative values: `-24` circled in tuple 1 ($T < 0$), `-4` circled in tuple 2 ($T < 0$), and `-98` circled in tuple 3 ($V_{0y} < 0, t < 0$).
- A red arrow points to `1230.15151901650` in the fourth (physical) solution tuple: $T \approx 24.39\text{ s}$, $V_{0x} \approx 1230.15\text{ m/s}$, $V_{0y} \approx 98.99\text{ m/s}$, $t \approx 10.10\text{ s}$, $\theta \approx 0.0803\text{ rad}$ ($\approx 4.60^\circ$).

> **[Formula Verification Note]** In the physical solution, the horizontal velocity component is $v_{0x} = 1230.15\text{ m/s}$ and the vertical component is $v_{0y} = 98.995\text{ m/s}$. The total launch speed is $v_0 = \sqrt{v_{0x}^2 + v_{0y}^2} = \sqrt{1230.15^2 + 98.995^2} \approx 1234.1\text{ m/s}$ (which rounds to $1230\text{ m/s}$ to 3 significant figures, matching the Vevox answer on Slide 22).

---

## Slide 25: Eksperimenter

[Diagram: Two DTU Learn portal screenshots showing where to find and sign up for course experiments:
- **Left screenshot (`10060 Physics (Polytechnical Foundation), Spring ...`):** Navigation bar with `Course Admin` crossed out in red, `My Course` circled in red, and sidebar item `Experiments` underlined in red. Schedule table displays:
  - **Spring 2026:** Experiment 1 (23 February – 6 March, underlined in red), Experiment 2 (16 – 27 March)
  - **Autumn 2026:** Experiment 3 (21 September – 2 October), Experiment 4 (19 – 30 October)
  - *Timeslots for experiments:* "Each experiment runs for two weeks across all modules (if there are enough students signed up). You should only participate in one timeslot, which is [4] hours. The timeslots are 8-12 and 13-17 on all days, and additionally 18-[22] Tuesdays."
- **Right screenshot (`Groups` / `My Groups`):** `Experiment 1 Pick date and time` (Expiry Date: 16 February, 2026) listing sessions `Experiment 1-2026-02-23_8-12` (red arrow pointing to it, `45/80` members circled in red), `Experiment 1-2026-02-23_13-17` (`42/80`), `Experiment 1-2026-02-24_8-12` (`30/80`), `Experiment 1-2026-02-24_13-17` (`28/80`).]

---

## Slide 26: Break

*(Break countdown timer slide)*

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

## Slide 27: Vevox Question — Stuntman på motorcykel

*(Vevox Question slide — Join at: `vevox.app`, ID: `192-692-974`, 64/43)*

En stuntman kører en motocykel op ad en rampe, forlader rampen med starthastigheden, $v_0$, og lander efterfølgende på en anden rampe.
Hvilke grafer viser bedst den **lodrette hastighedskomposant** af motorcyklen som function af tiden?

[Diagram: A stuntman on a motorcycle launches off an upward-sloping ramp with initial velocity $\vec{v}_0$ at $30^\circ$ above horizontal. The dashed parabolic trajectory crosses a horizontal gap of $20\text{ m}$ and lands $3\text{ m}$ lower on a downward-sloping landing ramp. Below are five $v$ vs. $t$ graphs (origin $O$):
- **I:** Straight line starting at $(0, 0)$ with positive slope.
- **II:** Constant horizontal line above the $t$-axis ($v > 0$).
- **III:** Straight line starting at a positive $v$-intercept with constant negative slope, crossing the $t$-axis into negative $v$.
- **IV:** Constant horizontal line below the $t$-axis ($v < 0$).
- **V:** Downward-opening parabola starting at $(0, 0)$, rising to a positive peak, and returning to $0$.]

**Options:**
- `I` — 0%
- `II` — 0%
- `III` — 0%
- `IV` — 0%
- `V` — 0%

---

## Slide 28: Vevox Results — Stuntman på motorcykel

*(Vevox Results slide — ID: `192-692-974`, 64 respondents)*

En stuntman kører en motocykel op ad en rampe, forlader rampen med starthastigheden, $v_0$, og lander efterfølgende på en anden rampe.
Hvilke grafer viser bedst den **lodrette hastighedskomposant** *(underlined in red)* af motorcyklen som function af tiden?

[Diagram: Same ramp-jump diagram and five $v(t)$ graphs as Slide 27, with red dots marked at the launch lip, trajectory apex, and landing point; on Graph III, red dots mark the positive $v$-intercept and $t$-axis crossing, with a red line along the negative slope and a red arrow pointing from the equation.]

**Results:**
- `I`: 1.54%
- `II`: 3.08%
- **`III`: 86.15%** *(Correct — marked with red checkmark)*
- `IV`: 0%
- `V`: 9.23%

**Handwritten Notes:**
- Red underline beneath "lodrette hastighedskomposant".
- Annotated above Graph III:

$$v_y(t) = v_{0y} - g \cdot t$$

- Red checkmark beneath Graph III.

---

## Slide 29: Cirkulær bevægelse med konstant fart

[Diagram: Uniform circular motion diagram (© 2020 Pearson Education, Inc.) showing a dashed blue circle with six equally spaced particle positions moving counterclockwise. At each point, a green tangent velocity vector $\vec{v}$ of equal length points counterclockwise, and an orange radial acceleration vector $\vec{a}_{\text{rad}}$ of equal length points straight toward the center along dashed radial lines. A red handwritten radius labeled $R$ is drawn from the center to the upper-right point.]

**Handwritten Notes:**

$$\text{Konstant fart} \Rightarrow |\vec{v}| = \text{konstant}$$

$$|\vec{a}_{\text{rad}}| = \frac{v^2}{R}$$

$$v = \frac{\text{omkreds}}{\text{omløbstid}} = \frac{2\pi \cdot R}{T}$$

$$|a_{\text{rad}}| = \frac{\left(\dfrac{2\pi R}{T}\right)^2}{R} = \frac{4\pi^2 \cdot R^{\cancel{2}}}{T^2 \cdot \cancel{R}} = \frac{4\pi^2 \cdot R}{T^2}$$

*(Red left-pointing emphasis arrows placed beside $|\vec{a}_{\text{rad}}| = \frac{v^2}{R}$ and $v = \frac{2\pi \cdot R}{T}$.)*

---

## Slide 30: Vevox Question — Cyklist i en cirkel

*(Vevox Question slide — Join at: `vevox.app`, ID: `192-692-974`, 65/19)*

En cykelist kører rundt I en cirkel på 30 sekunder og med hastigheden $10\text{ km/t}$.
Hvad er accelerationen som cykelisten bliver påvirket af? (brug $g = 9.8\text{ m/2}^2$)

*(Given formulas top right):*

$$a_{\text{rad}} = \frac{v^2}{r} \qquad v = \frac{2\pi r}{T}$$

**Options:**
- `Acceleration er 0.04 g` — 0%
- `Acceleration er 0.05 g` — 0%
- `Acceleration er 0.06 g` — 0%
- `Acceleration er 0.07 g` — 0%
- `Acceleration er 0.08 g` — 0%

> **[Formula Verification Note]** The slide text contains a typo in the units of $g$: `m/2^2` instead of $\text{m/s}^2$.

---

## Slide 31: Vevox Results — Cyklist i en cirkel

*(Vevox Results slide — ID: `192-692-974`, 65 respondents)*

En cykelist kører rundt I en cirkel på **30 sekunder** *(underlined)* og med hastigheden $10\text{ km/t}$.
Hvad er **accelerationen** *(underlined)* som cykelisten bliver påvirket af? (brug $g = 9.8\text{ m/2}^2$)

$$a_{\text{rad}} = \frac{v^2}{r} \qquad v = \frac{2\pi r}{T}$$

*(Red underlines under $a_{\text{rad}}$ and $r$ in $v^2/r$; red dashed circle around $r$ in $2\pi r/T$.)*

**Results:**
- `Acceleration er 0.04 g`: 3.08%
- `Acceleration er 0.05 g`: 7.69%
- **`Acceleration er 0.06 g`: 70.77%** *(Correct — `0.06 g` boxed in red and marked with red checkmark)*
- `Acceleration er 0.07 g`: 7.69%
- `Acceleration er 0.08 g`: 10.77%

**Handwritten Notes:**

$$r = \frac{v \cdot T}{2\pi} = \frac{\left(\dfrac{10 \cdot 10^3}{60 \cdot 60}\right)\text{ m/s} \cdot 30\text{ s}}{2\pi} = \underline{\underline{13.3\text{ m}}}$$

$$a_{\text{rad}} = \frac{\left(\dfrac{10 \cdot 10^3}{60 \cdot 60}\right)^2}{13.3\text{ m}} = \underline{\underline{0.58\text{ m/s}^2}}$$

$$\frac{0.58}{9.8} = \underline{\underline{0.06\,g}}$$

---

## Slide 32: Cirkulær bevægelse med ikke-konstant fart

**Eksempel: Lodret loop**

[Diagram: Vertical dashed blue circular loop with counterclockwise motion:
- **Top ("Laveste fart"):** Shortest green velocity vector pointing left; downward orange radial acceleration vector.
- **Bottom ("Højeste fart"):** Longest green velocity vector pointing right; largest upward orange radial acceleration vector.
- **Center label (with lines pointing to top and bottom):** $|\vec{a}| = a_{\text{rad}}$.
- **Left side ("Fart øges", downward curved blue arrow):** At upper-left point, green $\vec{v}$ points down-left, total orange acceleration $\vec{a}$ is decomposed into forward tangential component $a_{\text{tan}}$ (circled in red) and inward radial component $a_{\text{rad}}$ (circled in red). At lower-left point, $\vec{v}$ is longer and $\vec{a}$ remains angled forward-inward.
- **Right side ("Fart aftages", upward curved blue arrow):** At lower-right and upper-right points, $\vec{v}$ shortens while $\vec{a}$ points backward-inward (with red handwritten sketch tracing $\vec{v}$, backward $a_{\text{tan}}$, inward $a_{\text{rad}}$, and resultant $\vec{a}$ at the upper-right point).]

**Handwritten Notes:**

$$a_{\text{rad}} = \frac{v^2}{R}$$

$$a_{\text{tan}} = \frac{d|\vec{v}|}{dt} \quad \leftarrow \text{fart}$$

$$\boxed{\frac{d|\vec{v}|}{dt} \neq \left|\frac{d\vec{v}}{dt}\right|}$$

$$\frac{d\vec{v}}{dt} = \vec{a}_{\text{total}}$$

$$\left|\frac{d\vec{v}}{dt}\right| = |a_{\text{total}}| = \sqrt{a_{\text{rad}}^2 + a_{\text{tan}}^2}$$

*(A red curly brace over $\sqrt{a_{\text{rad}}^2 + a_{\text{tan}}^2}$ has a long curved arrow pointing back up to $a_{\text{tan}}$, contrasting the tangential component with the magnitude of total acceleration.)*

---

## Slide 33: Case study

[Diagram: Photograph of a hand-drawn notebook page titled "Case study: centrifugeringsmaskine, hvordan fungere den? hvor kan der være fejl?" with a sketch of a cylindrical centrifuge rotor containing sample tubes, a circular rotation arrow labeled $a \to v \to -a$, a downward gravity arrow $-g$, and bottom label "Life Science & Technology". Below the photo is a red handwritten circle with radius labeled $30\text{ cm}$ and a tangent acceleration arrow $a_t$.]

En centrifuge har en konstant tangential acceleration på $a_t = 8\text{ m/s}^2$ i $15\text{ s}$ hvorefter den opnår centrifuge hastigheden. *(Red underlines under $= 8\text{ m/s}^2$ and $15$.)*

a) Hvad er denne hastighed?
b) Hvor mange omdrejninger per minut (rpm) har centrifuen efter accelerationen?

**Handwritten Notes:**

$$\boxed{\frac{d|\vec{v}|}{dt} = a_t}$$

$$v(t) = \int a_t\,dt = \int_{0}^{15\text{ s}} a_t\,dt = \Big[a_t \cdot t\Big]_{0}^{15} = 8\text{ m/s}^2 \cdot 15\text{ s} = \underline{\underline{120\text{ m/s}}}$$

$$O = 2\pi \cdot R = 2\pi \cdot 0.3\text{ m} = 1.8\text{ m}$$

$$\text{RPM} = \frac{120\text{ m/s}}{1.8\text{ m}} = 56.5\text{ rps} \cdot 60 = \underline{\underline{3400\text{ RPM}}}$$

> **[Formula Verification Note]** The handwritten calculation for part (b) assumes a centrifuge radius of $R = 0.3\text{ m}$ ($30\text{ cm}$, not stated in the printed prompt) and contains two arithmetic errors:
> 1. The circumference for $R = 0.3\text{ m}$ is $O = 2\pi R = 2\pi(0.3\text{ m}) \approx 1.885\text{ m}$ (rather than $1.8\text{ m}$).
> 2. Using the standard relation $f = \frac{v}{2\pi R}$ and $\text{RPM} = 60 f = \frac{60 v}{2\pi R}$: with $v = 120\text{ m/s}$ and $R = 0.3\text{ m}$, $f = \frac{120}{1.885} \approx 63.66\text{ rps}$ and $\text{RPM} \approx 3820\text{ RPM}$ (or using the truncated $O = 1.8\text{ m}$, $f = \frac{120}{1.8} \approx 66.67\text{ rps}$ and $\text{RPM} = 4000\text{ RPM}$, rather than $56.5\text{ rps}$ / $3400\text{ RPM}$).

---

## Slide 34: Relativ hastighed i to dimensioner

[Diagram: Top-down schematic of an orange airplane labeled `Fly (F)` pointing straight north (upward) in horizontal blue wind streamlines pointing west (leftward) labeled `Luft (L)`, above green trees on the ground labeled `Jord (J)`. Above the airplane's nose (red point `A`), a right-angled vector triangle is drawn:
- Vertical upward green vector $\vec{v}_{F|L}$ (underlined in red, with red upward arrow) from `A` to red point `B`
- Horizontal leftward green vector $\vec{v}_{L|J}$ from `B` to red point `C`
- Diagonal upward-left resultant green vector $\vec{v}_{F|J}$ (boxed in red) from `A` to `C`]

Hvad er **flyets** *(underlined)* hastighed i forhold til **jorden** *(underlined)*?

**Handwritten Notes:**

$$\vec{v}_{F|J} = \vec{v}_{F|L} + \vec{v}_{L|J}$$

**fart:**

$$|v_{F|J}| = \sqrt{v_{F|L}^2 + v_{L|J}^2}$$

*(Applies here because $\vec{v}_{F|L} \perp \vec{v}_{L|J}$.)*

---

## Slide 35: Eksempel: Relativ hastighed i to dimensioner

**Legend:**
- $F = \text{Flyet}$
- $L = \text{Luft}$
- $J = \text{Jord}$

**Question:**
Hvilken kurs skal flyet have for at kompensere for sidevinden?

[Diagram: Compass rose showing N, E, S, W. Three snapshots of an airplane traveling straight north along a vertical green vector $\vec{v}_{F|J}$ (`mod nord`) from red point `A` at the bottom to red point `B` at the top right, while its fuselage points west of north at angle $\beta$ (circled in red). The right triangle of velocities consists of:
- Hypotenuse (pointing up-left at angle $\beta$ west of north): $\vec{v}_{F|L} = 240\text{ km/h}$, vinkel $\beta$ ($\vec{v}_{F|L}$ circled in red)
- Top horizontal leg (pointing east): $\vec{v}_{L|J} = 100\text{ km/h}$, mod øst (`100` underlined in red)
- Right vertical leg (pointing north): $\vec{v}_{F|J}$, mod nord, with a red right-angle marker at top-right corner `B`.]

**Handwritten Notes:**

$$\sin(\beta) = \frac{\text{modstående katete}}{\text{hypotenusen}} = \frac{|v_{L|J}|}{|v_{F|L}|}$$

$$\beta = \sin^{-1}\left(\frac{100\,\cancel{\text{km/h}}}{240\,\cancel{\text{km/h}}}\right) = 24.6^\circ$$

*(I.e., $24.6^\circ$ vest for nord.)*

---

## Slide 36: Feedback on padlet

[Diagram: Large QR code linking to the course Padlet feedback board.]

`https://dtudk.padlet.org/alexbag/input-til-fysik-pg-forel-sninger-g895lnd9fafle6kz`
