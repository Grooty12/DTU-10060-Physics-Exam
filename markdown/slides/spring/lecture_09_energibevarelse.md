---
title: "Forårs-forelæsning #9: Potentiel energi og energibevarelse"
source: "Slides/Lecture 9 - energibevarelse - Copy (1).pdf"
category: "slides/spring"
language: "da"
pages: 37
topics:
  - "Konservative og ikke-konservative kræfter"
  - "Potentiel energi (gravitation og fjeder)"
  - "Bevarelse af mekanisk energi"
  - "Den udvidede energisætning og friktion"
  - "Kræfter fra potentialer i 1D"
  - "Lennard-Jones potential"
---

# Forårs-forelæsning #9: Potentiel energi og energibevarelse

- **Kursus:** Fysik PG 10060 (DTU Fysik)
- **Forelæser:** Anders Henry Nielsen, Seniorforsker, DTU Fysik
- **Dato:** 13. april 2026
- **Kapitel:** Kapitel 8 Energibevarelse

---

## Slide 1: Fysik PG 10060 — Forårs-forelæsning #9

*(Title / Cover slide)*

**Fysik PG 10060**

**Forårs-forelæsning #9**
*Potentiel energi og energibevarelse*

**Forelæser:**
Anders Henry Nielsen
Seniorforsker, DTU Fysik

[Diagram: Portrait photograph of lecturer Anders Henry Nielsen in the bottom-right corner.]

---

## Slide 2: Kursusoverblik og Dagens Menu

### Kursusoverblik

Overblik over forårets forelæsninger, **foreløbig** plan:

- Lektion 1: Kinematik 1D (4/2, Kap. 3) (Alexander Bagger)
- Lektion 2: Kinematik 2D (11/2, Kap. 4)
- Lektion 3: Eksperimenter 1 (18/2)
- Lektion 4: Eksperimenter 2 (25/2) + **Eks 1** *(highlighted)*
- Lektion 5: Kræfter 1 (4/3, Kap. 5) + **Eks 1** *(highlighted)* (AB)
- Lektion 6: Kræfter 2 (11/3, Kap. 6)
- Lektion 7: Bevægelsesligninger (18/3, notebook) + **Eks 2** *(highlighted)*
- Lektion 8: Arbejde Og Energi (25/3, Kap. 7) + Eks 2
- **Easter holiday**
- **Lektion 9: Energibevarelse (8/4, 13/4 Kap. 8)** *(highlighted)*
- Lektion 10: Stød Og Impulsbevarelse (15/4, Kap. 9)
- Lektion 11: Rotation 1 (22/4, Kap. 10)
- Lektion 12: Rotation 2 (29/4, Kap. 11)
- Lektion 13: Energitema 1 (6/5)

### Dagens Menu:

- **Konservative kræfter**
- **Mekanisk energi**
- **Potential energi — Gravitation, Fjeder**
- **Ikke konservative kræfter**
- **Energibevarelse**

---

## Slide 3: Opsummering fra lektion 8

- Arbejde udført af en **konstant** kraft for en retlinet bevægelse:

$$W = \vec{F} \cdot \vec{s} = F s \cos\phi$$

$\phi$ er vinklen mellem $\vec{F}$ og $\vec{s}$

---

- Arbejde udført af en positionsafhængig kraft for en retlinet bevægelse:

$$W = \int_{x_1}^{x_2} F(x)\,dx$$

Eks: Fjederkraftens arbejde

$$W_{\text{fjeder}} = \frac{1}{2} k x_1^2 - \frac{1}{2} k x_2^2$$

---

- Arbejde udført af en kraft langs en kurvet bevægelse:

$$W = \int_{P_1}^{P_2} \vec{F} \cdot d\vec{l}$$

---

- Arbejdssætningen: Det **totale** arbejde udført af **alle** kræfter er lig ændringen i kinetisk energi

$$W_{\text{tot}} = \Delta K = K_2 - K_1 \qquad K = \frac{1}{2} m v^2$$

---

- Effekt af en konstant kraft for en retlinet bevægelse:

$$P = \frac{\Delta W}{\Delta t} = F v$$

---

## Slide 4: Bevægelsesenergi

$$K = \frac{1}{2} m v^2$$

[Diagram: Two free-body/force illustrations on the right. Top: A yellow light airplane flying left with four force arrows: green upward arrow "Lift", magenta downward arrow "Weight", red leftward arrow "Thrust", and blue rightward arrow "Drag". Bottom: A cyclist riding to the right with a green rightward arrow "Bicycle Force", four red leftward arrows "Drag Force", and caption "Net Force = Bicycle Force - Drag Force".]

---

## Slide 5: Potentiel (højde) energi

$$\Delta U = m g \Delta h$$

[Diagram: A rock on a horizontal ledge is tied by a rope over the cliff edge to a climber hanging down the cliff face. The horizontal distance from the rock to the cliff edge is labeled $51\text{ m}$. A dotted arrow points to the vertical rope segment with caption: "The rope connects climber and rock, so they have the same acceleration." (Pearson Education, 2012).]

---

## Slide 6: Potentiel og bevægelsesenergi

**The stored Potential energy has the potential to be converted into kinetic energy**

[Diagram: Left illustration: A person standing on an elevated ledge holds a red ball ("Potential energy"); next to it, the ball is dropped over the ledge with downward blue arrows ("Potential energy transforming into kinetic energy"). Right illustration: A pendulum suspended from a horizontal frame showing three positions along its arc: left extreme ("Highest point of swing"), bottom center ("Maximum kinetic energy"), and right extreme ("Maximum potential energy (no kinetic energy)").]

---

## Slide 7: Energi

> **Energien er bevaret** *(highlighted in yellow box with blue border)*

- Kinetisk energi:

$$E = \frac{1}{2} m v^2$$

- Potentiel energi:

$$E = m g h$$

- Elektriskenergi:

$$E = I U \Delta t = \frac{U^2}{R} \Delta t$$

- Kerneenergi:

$$E = m c^2$$

- Strålingsenergi:

$$E = \hbar \omega$$

- Indre energi:

$$E = c_v N T$$

[Diagram: Six illustrative images paired with the energy forms: an airplane with Lift/Weight/Thrust/Drag forces (kinetic), a skydiver falling over Earth (potential), a glowing incandescent light bulb (electrical), nuclear power plant cooling towers (nuclear), a cosmic galaxy/radiation illustration (radiant), and a steaming kettle on a stove burner (internal/thermal).]

---

## Slide 8: Energi

*(Highlighted inside a red box:)*
- Kinetisk energi: $E = \frac{1}{2} m v^2$
- Potentiel energi: $E = m g h$

*(Outside the red box:)*
- Elektriskenergi: $E = I U \Delta t = \frac{U^2}{R} \Delta t$
- Indre energi: $E = c_v N T$
- Kerneenergi: $E = m c^2$
- Strålingsenergi: $E = \hbar \omega$

> **Energien er bevaret** *(highlighted in yellow box)*

***Follow the energy***

**Men hvad er energi?**
**Evnen til at udføre arbejde**

---

## Slide 9: Konservative og ikke-konservative kræfter

Det totale arbejde $W_{\text{tot}}$, som tyngdekraften gør når et objekt flyttes fra en højde til en anden, og derefter tilbage til udgangspunktet igen, er nul.

Denne observation er udgangspunktet for definitionen på en konservativ kraft:

> **Definition**
> En **konservativ kraft**, er enhver kraft, for hvilken arbejdet $W$ langs enhver lukket vej ("path") er lig nul.
> Kræfter, som ikke opfylder dette, kaldes for **ikke-konservative kræfter**.

[Diagram: Bottom left: Pendulum diagram showing "Highest point of swing", "Maximum kinetic energy", and "Maximum potential energy (no kinetic energy)". Right: Two plots illustrating "Et energi-landskab:" — top plot shows a closed red loop passing through point $A$ in the 2D $(x, y)$ plane; bottom plot shows the corresponding 3D closed curve on a potential energy axis $U(x, y)$ starting and ending at the same point $A$.]

---

## Slide 10: Konservative og ikke-konservative kræfter

### Going up

$$W = \Delta K$$

**Gravitation** er en konservativ kraft.
Arbejdet **kan** konverteres til kinetisk energi

[Diagram: Figure (a) shows a rock climber ascending a vertical cliff on a rope, with a blue upward arrow (displacement/pulling force) and a red downward arrow (gravity) acting on the climber.]

---

### Friktion

$$W \neq \Delta K$$

**Friktion** er **ikke** en konservativ kraft
Arbejdet kan **ikke** konverteres til kinetisk energi

[Diagram: Figure (b) shows a person pushing a chest of drawers to the right across a floor, with a blue rightward arrow near the top (pushing force / motion) and a red leftward arrow at the base (friction force opposing motion).]

---

## Slide 11: Konservative og ikke-konservative kræfter

### Going down

**Gravitation** er en konservativ kraft.
Arbejdet **kan** konverteres til kinetisk energi

[Diagram: Figure (a) shows the rock climber descending with a blue "X" drawn across the rope (indicating the rope is cut/released) and a red downward arrow (gravity) accelerating the climber downward.]

---

### Friktion

**Friktion** er **ikke** en konservativ kraft
Arbejdet kan **ikke** konverteres til kinetisk energi

[Diagram: Figure (d) shows the person pushing the chest of drawers back to the left across the floor, with a blue leftward arrow near the top (pushing force / motion) and a red rightward arrow at the base (friction force still opposing the reversed motion).]

---

## Slide 12: Energibevarelse og konservative kræfter

Det samlede tur/retur arbejde er $0$:

$$\oint \vec{F} \cdot d\vec{r} = 0$$

F.eks. fra $A$ til $B$ langs rute $1$ og tilbage til $A$ via rute $2$.

$F$ er en konservativ kraft.

Alle ruter fra $A$ til $B$ giver det samme arbejde:

$$W_{AB} = \int_{A}^{B} \vec{F} \cdot d\vec{r}$$

[Diagram: Two paths connecting points $A$ (bottom-left) and $B$ (top-right): a straight path labeled `1` ("It takes work $W_{AB}$ to move from $A$ to $B$ on this path . . .") and a curved return path labeled `2` (". . . so it must take $-W_{AB}$ to move back along the curved path—or any other path.").]

---

## Slide 13: Energibevarelse og konservative kræfter

Potentiel energi:

$$\Delta U_{AB} = -\int_{A}^{B} \vec{F} \cdot d\vec{r}$$

*(A red arrow points upward directly at the minus sign before the integral.)*

En konservativ kraft udfører negativt arbejde (ligesom gravitationskraften når et objekt løftes). Den opsamlede potentielle energi skal være positiv, derfor $-$

$$W_{AB} = -\Delta U_{AB}$$

[Diagram: Same two-path diagram between points $A$ and $B$ on the left with captions "It takes work $W_{AB}$ to move from $A$ to $B$ on this path . . ." and ". . . so it must take $-W_{AB}$ to move back along the curved path—or any other path."]

---

## Slide 14: Energibevarelse og konservative kræfter

Potentiel energi:

$$\Delta U_{AB} = -\int_{A}^{B} \vec{F} \cdot d\vec{r}$$

> Hvis kraft og vej er i modsat retning
>
> $$\vec{F} \cdot \Delta\vec{r} < 0 \implies \Delta U > 0$$
>
> Hvis kraft og vej er i samme retning
>
> $$\vec{F} \cdot \Delta\vec{r} > 0 \implies \Delta U < 0$$

- **Going up:** $\vec{F}_g \cdot \Delta\vec{r} < 0$
- **Going down:** $\vec{F}_g \cdot \Delta\vec{r} > 0$

[Diagram: Two climber diagrams on the right. Left ("Going up"): red downward arrow $\vec{F}_g$ and blue upward arrow $\Delta\vec{r}$ above the ascending climber, labeled $\vec{F}_g \cdot \Delta\vec{r} < 0$. Right ("Going down"): red downward arrow $\vec{F}_g$ and blue downward arrow $\Delta\vec{r}$ above the descending climber (blue X across rope), labeled $\vec{F}_g \cdot \Delta\vec{r} > 0$.]

---

## Slide 15: Potentiel energi

1D:

$$\Delta U = -\int_{x_1}^{x_2} F(x)\,dx$$

$$\Delta U = -F(x_2 - x_1)$$

*(A red arrow from the label "$F$ konstant" points to the second equation $\Delta U = -F(x_2 - x_1)$.)*

$$\vec{F}_g = (0, -mg)$$

$$\Delta U = m g \Delta y$$

[Diagram: Left: A book is lifted from a table to a shelf at height $h$ along two paths—a winding curved path and a straight horizontal-vertical-horizontal path. Vertical $y$-axis points upward; red downward arrow represents $\vec{F}_g = (0, -mg)$. Annotations: "The potential energy (PE) change is the same along either path, but it's calculated more easily for the straight path.", "The PE change on the vertical segment is $mgh$.", and "There's no PE change on the horizontal segments." Right: Linear plot of Potential energy $U$ (vertical axis) versus Height $y$ (horizontal axis), showing a straight line with positive slope passing through the origin $(0,0)$ and the point $(h, mgh)$.]

---

## Slide 16: Anvendelse: overskudsenergi i opdæmmet vand

Over **70% energi effektivitet**

**Elektrisk energi** $\rightleftarrows$ **Potential energi**

*(Red arrow pointing right from Elektrisk energi to Potential energi; green arrow pointing left from Potential energi to Elektrisk energi.)*

The theoretical maximum efficiency of a windmill (wind turbine) is **59.3%**, known as the **Betz Limit**.

[Diagram: Left photograph: Several wind turbines including a multi-rotor experimental turbine tower. Right photograph: Aerial view of an elevated pumped-storage hydroelectric reservoir surrounded by forested hills.]

---

## Slide 17: Potentiel energi i fjeder

$$\Delta U = -\int_{x_1}^{x_2} F(x)\,dx = -\int_{x_1}^{x_2} (-kx)\,dx = \frac{1}{2} k x_2^2 - \frac{1}{2} k x_1^2$$

$$\Downarrow$$

$$U = \frac{1}{2} k x^2$$

**Elastisk potentiel energi**

[Diagram: Parabolic graph of Potential energy $U$ (vertical axis) versus displacement $x$ (horizontal axis), with vertex at the origin $x = 0$ ("Equilibrium"). Left region ($x < 0$) is labeled "Compression" and right region ($x > 0$) is labeled "Stretch".]

---

## Slide 18: Potentiel energi i fjeder

$$U = \frac{1}{2} k x^2$$

[Diagram: Left: (a) A horizontal spring attached to a wall at its relaxed length $x = 0$. (b) A hand pulls the spring to the right by a distance $x$; green arrow pointing left is labeled $\vec{F}_{\text{spring}}$ and green arrow pointing right is labeled $\vec{F}$. Text annotation: "You pull on the spring, stretching it a distance $x$. The spring pulls back on you. Both forces have magnitude $kx$." Right: Parabolic plot of Potential energy $U$ vs. $x$ ("Compression", "Equilibrium $x=0$", "Stretch") with two red square markers: point **a** at $(0, 0)$ and point **b** on the right branch at $(x, \frac{1}{2}kx^2)$, connected by a red horizontal arrow along the $x$-axis and a vertical red double-headed arrow up to point **b**.]

---

## Slide 19: Bevarelse af mekanisk energi

*NB: Kun konservative krafter*

$$\Delta K = W_{\text{net}}$$

$$W_{\text{net}} = -\Delta U$$

$$\Downarrow$$

$$\Delta K + \Delta U = 0$$

$$K + U = \text{konstant} = K_0 + U_0$$

---

## Slide 20: Quiz

$E$ is total energy
$U$ is potential energy
$K$ is kinetic energy

Match position with graph

[Diagram: Top right: A simple pendulum of length $1\text{ m}$ released from an angle of $30^\circ$ to the left of vertical. Three positions along the circular arc are marked: (A) at the $30^\circ$ extreme (height $h$ above the lowest point), (B) at an intermediate position between (A) and (C), and (C) at the lowest point directly below the pivot. Bottom: Six bar charts labeled (1) through (6), each with vertical axis "Energy (J)" and three bars labeled $E$, $U$, $K$:
- Graph (1): $E = 0$ (no bar), $U = \text{half height}$, $K = \text{half height}$.
- Graph (2): $E = \text{full height}$, $U = \text{half height}$, $K = \text{half height}$.
- Graph (3): $E = \text{full height}$, $U = 0$, $K = \text{half height}$.
- Graph (4): $E = 0$, $U = 0$, $K = \text{full height}$.
- Graph (5): $E = \text{full height}$, $U = 0$, $K = \text{full height}$.
- Graph (6): $E = \text{full height}$, $U = \text{full height}$, $K = 0$.]

---

## Slide 21: Eksempel: elefantbedøvelse

$$K + U = K_0 + U_0$$

$$\Downarrow$$

$$\frac{1}{2} m v^2 + 0 = 0 + \frac{1}{2} k x^2$$

$$\Downarrow$$

$$v = \sqrt{\frac{k}{m}}\,x$$

[Diagram: Left: "Initial state" shows a spring-loaded tranquilizer gun with a compressed spring holding a dart at rest; bar chart below shows $K = 0$ ("Initially there's no kinetic energy; $K_0 = 0$.") and $U$ at full height ("Initially all energy is in the spring; $U_0 = \frac{1}{2}kx^2$."). Middle: "Final state" shows the spring uncompressed and the dart flying rightward with velocity $\vec{v}$; bar chart below shows $K$ at full height ("Now all the energy is kinetic; $K = \frac{1}{2}mv^2$.") and $U = 0$ ("There's no energy in the spring; $U = 0$.").]

---

## Slide 22: Eksempel: fjeder og tyngdekraften

$$K_0 + U_0 = K + U$$

$$\Downarrow$$

$$0 + U_s = 0 + U_g$$

$$\Downarrow$$

$$\frac{1}{2} k x^2 = m g h$$

$$\Downarrow$$

$$h = \frac{k x^2}{2 m g}$$

[Diagram: Top left: A block pressed against a compressed horizontal spring at the base of a curved ramp. "Initial state: $U_0 = \frac{1}{2} k x_0^2$, $K_0 = 0$." The block slides up the ramp to a vertical height $h$ where it comes momentarily to rest: "Final state: $U = mgh$, $K = 0$." Bottom left: Two energy bar charts with bars for $K$, $U_s$, and $U_g$. Initial chart shows $K = 0$, $U_s = \text{full}$, $U_g = 0$; final chart shows $K = 0$, $U_s = 0$, $U_g = \text{full}$.]

---

## Slide 23: Break – 15 min

[Diagram: Illustration of a wooden hourglass with yellow sand (source: `clipartpng.com`).]

---

## Slide 24: Den udvidede energisætning

$$K_1 + U_1 + E_{\text{int}} = K_2 + U_2$$

- **$U_1, U_2$:** Samlet potentiel energi (hørende til alle konservative kræfter) ved henholdsvis position 1 og position 2
- **$K_1, K_2$:** Kinetisk energi af legemet ved henholdsvis position 1 og position 2
- **$E_{\text{int}}$:** Arbejdet fra alle ikke-konservative kræfter ved bevægelsen af legemet **fra position 1 til position 2 langs en given vej**

Mekanisk energi kan blive til varme ved f.eks. gnidning

> **[Formula Verification Note]**
> In standard physics textbooks, the work done by non-conservative forces is denoted $W_{\text{nc}}$ (or $W_{\text{other}}$), giving $K_1 + U_1 + W_{\text{nc}} = K_2 + U_2$, i.e., $\Delta K + \Delta U = W_{\text{nc}}$. When written in terms of the change in internal/thermal energy $\Delta E_{\text{int}} = -W_{\text{friction}} = +f_k \Delta x > 0$, the conservation equation for an isolated system is $\Delta K + \Delta U + \Delta E_{\text{int}} = 0$, or $K_1 + U_1 = K_2 + U_2 + \Delta E_{\text{int}}$. On Slides 24–26 and 37, the lecturer uses the symbol $E_{\text{int}}$ in place of $W_{\text{nc}}$ (so $E_{\text{int}} = -f_k \Delta x < 0$ for friction on Slide 26).

---

## Slide 25: Energibevarelse

$$\Delta K + \Delta U = E_{\text{int}}$$

Kan varme blive til mekanisk energi?

Source link: `https://en.wikipedia.org/wiki/Steam_engine`

[Diagram: Top right: Illustration of a steaming kettle on a stove burner. Bottom left: Video still of a steam locomotive moving along railway tracks emitting a plume of steam. Bottom right: Cutaway schematic of a multi-stage (triple-expansion) piston steam engine connected to a crankshaft.]

> **[Formula Verification Note]**
> As noted on Slide 24, this slide uses $E_{\text{int}}$ to represent $W_{\text{nc}}$ (work by non-conservative forces). In standard textbook notation with $\Delta E_{\text{int}}$ representing the increase in internal/thermal energy, $\Delta K + \Delta U + \Delta E_{\text{int}} = W_{\text{ext}}$ (or $\Delta K + \Delta U = -\Delta E_{\text{int}}$ for an isolated system).

---

## Slide 26: Ikke-konservative kræfter : klods på ru overflade *(printed slide #27)*

| Fra konservativ kraft | Fra ikke kons. kraft |
|---|---|
| $K_1 + U_1$ | $= -E_{\text{int}} = -(-f_k \Delta x)$ |

$$K_1 + U_1 = -E_{\text{int}} = -(-f_k \Delta x)$$

$$f_k = \mu n = \mu m g$$

$$0 \to x_0 \quad : \quad U \to K$$

$$x_0 \to x_0 + \Delta x \quad : \quad K \to E_{\text{int}}$$

$$\Downarrow$$

$$\frac{1}{2} k x_0^2 = \mu m g \Delta x$$

$$\Downarrow$$

$$\Delta x = \frac{k x_0^2}{2 \mu m g}$$

[Diagram: Left top: A block of mass $m$ starts against a spring compressed by distance $x_0$ ("Initially there's potential energy in the compressed spring."). Upon leaving the spring ("End of spring when uncompressed"), the block slides along a "Frictional surface" with velocity $\vec{v}$ to the right while "Frictional force acts to oppose the motion" ($\vec{f}_f$ pointing left). After sliding a distance $\Delta x$ on the rough surface, "Eventually the block stops, its mechanical energy gone." Left bottom: Four sequential $(K, U)$ energy bar charts grouped under two double-headed arrows:
1. "Konservativ kraft (fjeder)" over distance $x_0$: Chart 1 has $K = 0, U = \text{full}$; Chart 2 has $K = \text{full}, U = 0$.
2. "Ikke konservativ kraft (friktion)" over distance $\Delta x$: Chart 3 has $K = \text{half}, U = 0$; Chart 4 has $K = 0, U = 0$.]

---

## Slide 27: Kræfter og potentiel energi *(printed slide #28)*

Vi startede i dag med at gen-introducere

$$\Delta U = U(x) - U(x_0) = -\int_{x_0}^{x} F(x')\,dx'$$

- Kunne man forestille, sig at dette udtryk kunne "vendes om"?
- Det kan man! I ovenstående udtryk er kraften stamfunktion til den potentielle energi:

$$F(x) = -\frac{dU(x)}{dx}$$

- Så givet en funktion, som beskriver den potentielle energi, kan vi beregne en kraft!

> **[Formula Verification Note]**
> The mathematical equations $\Delta U = -\int_{x_0}^{x} F(x')\,dx'$ and $F(x) = -\frac{dU(x)}{dx}$ are exact. However, the Danish sentence *"er kraften stamfunktion til den potentielle energi"* has the roles inverted: $-U(x)$ is the antiderivative (*stamfunktion*) of $F(x)$, whereas the force $F(x)$ is minus the derivative (*den afledede*) of the potential energy $U(x)$.

---

## Slide 28: Krafter og potentialer i een dimension *(printed slide #29)*

- Så, I een dimension gælder

$$F_x(x) = -\frac{dU(x)}{dx}$$

### Potentiel energi i tyngdefeltet ved jordoverfladen:

- Intet minimum
- altid aftagende som funktion af højden

**Tyngdekraften:** trækker alle legemer nedad

[Diagram: Top right — "(b) Gravitational potential energy and force as functions of $y$": Two graphs side by side. Left graph shows $U = mgy$ as a straight blue line with positive slope through the origin $O$ ("Potential energy decreases as $y$ decreases."). Right graph shows $F_y = -\frac{dU}{dy} = -mg$ as a horizontal red line below the $y$-axis ("For all $y$, $F_y < 0$; force pushes body toward decreasing $y$.").]

> **[Formula Verification Note]**
> For $U(y) = mgy$ (with $y$ pointing upward), the gravitational potential energy is **increasing** (*voksende/stigende*) as a function of height $y$ (and decreases as $y$ decreases, as stated in the English graph). The Danish bullet *"altid aftagende som funktion af højden"* is inverted.

### Fjederkræfter ("Harmonisk potential")

Objekter bliver skubbet ind "mod midten"
- Punktet hvor $F = 0$ kaldes ligevægtspunktet

Det koster energi at komme væk fra et sådan et ligevægtspunkt

[Diagram: Bottom left — "(a) Spring potential energy and force as functions of $x$": Two graphs side by side. Left graph shows $U = \frac{1}{2} k x^2$ as an upward-opening blue parabola with vertex at $O$ ("Potential energy is a minimum at $x = 0$."). Right graph shows $F_x = -\frac{dU}{dx} = -kx$ as a straight red line with negative slope through $O$ ("For $x < 0$, $F_x > 0$; force pushes body toward $x = 0$." and "For $x > 0$, $F_x < 0$; force pushes body toward $x = 0$.").]

---

## Slide 29: Quiz — Greatest Speed on a Potential Energy Curve *(printed slide #30)*

*(Formula reminder box in top-left corner:)*

$$F(x) = -\frac{dU(x)}{dx}$$

The graph shows the potential energy $U$ for a particle that moves along the $x$-axis.

The particle is initially at $x = d$ and moves in the negative $x$-direction. At which of the labeled $x$-coordinates does the particle have the greatest *speed*?

- **A.** at $x = a$
- **B.** at $x = b$
- **C.** at $x = c$
- **D.** at $x = d$
- **E.** more than one of the above
- **F:** No Idea…

[Diagram: Plot of potential energy $U$ (vertical axis) vs. position $x$ (horizontal axis) starting from origin $O$. Four points $a, b, c, d$ are marked along the positive $x$-axis in increasing order. The blue curve $U(x)$ starts very high for $0 < x < a$, crosses $U = 0$ going downward at $x = a$, reaches a local minimum ($U < 0$) at $x = b$, crosses $U = 0$ going upward at $x = c$, reaches a local maximum ($U > 0$) at $x = d$, and then decreases asymptotically toward a small positive value for $x > d$. A black arrow pointing left labeled $v$ is drawn at the peak at $x = d$.]

---

## Slide 30: Quiz Solution — Greatest Speed *(printed slide #31)*

*(Formula reminder box in top-left corner:)*

$$F(x) = -\frac{dU(x)}{dx}$$

The graph shows the potential energy $U$ for a particle that moves along the $x$-axis.

The particle is initially at $x = d$ and moves in the negative $x$-direction. At which of the labeled $x$-coordinates does the particle have the greatest *speed*?

- **A.** at $x = a$
- **B.** at $x = b$ **[CORRECT — marked with red checkmark]**
- **C.** at $x = c$
- **D.** at $x = d$
- **E.** more than one of the above
- **F:** No Idea…

**Forklaring:**
Partiklen udsættes for kraft i samme retning som bevægelsen i hele dette interval, dvs at $W > 0$, så $K$ stiger i dette interval

[Diagram: Same $U(x)$ plot as Slide 29, with a horizontal double-headed arrow spanning the interval from $x = b$ to $x = d$ underneath the potential well, accompanied by the Danish explanation above.]

---

## Slide 31: Quiz — Slowing Down on a Potential Energy Curve *(printed slide #32)*

*(Formula reminder box in top-left corner:)*

$$F(x) = -\frac{dU(x)}{dx}$$

The graph shows the potential energy $U$ for a particle that moves along the $x$-axis.

The particle is initially at $x = d$ and moves in the negative $x$-direction. At which of the labeled $x$-coordinates is the particle *slowing down*?

- **A.** at $x = a$
- **B.** at $x = b$
- **C.** at $x = c$
- **D.** at $x = d$
- **E.** more than one of the above
- **F:** No Idea…

[Diagram: Same $U(x)$ plot as Slide 29 with marked coordinates $a, b, c, d$ and leftward velocity arrow $v$ at $x = d$.]

---

## Slide 32: Quiz Solution — Slowing Down *(printed slide #33)*

*(Formula reminder box in top-left corner:)*

$$F(x) = -\frac{dU(x)}{dx}$$

The graph shows the potential energy $U$ for a particle that moves along the $x$-axis.

The particle is initially at $x = d$ and moves in the negative $x$-direction. At which of the labeled $x$-coordinates is the particle *slowing down*?

- **A.** at $x = a$ **[CORRECT — marked with red checkmark]**
- **B.** at $x = b$
- **C.** at $x = c$
- **D.** at $x = d$
- **E.** more than one of the above
- **F:** No Idea…

**Forklaring:**
- Interval fra $O$ til $b$: Partiklen udsættes for kraft modsatrettet bevægelsen i dette interval
- Interval fra $b$ til $d$: Partiklen udsættes for kraft i samme retning som bevægelsen i hele dette interval

[Diagram: Same $U(x)$ plot as Slide 31 with two horizontal double-headed arrows: one spanning from $O$ to $b$ above the $x$-axis ("Partiklen udsættes for kraft modsatrettet bevægelsen i dette interval") and one spanning from $b$ to $d$ below the potential well ("Partiklen udsættes for kraft i samme retning som bevægelsen i hele dette interval").]

---

## Slide 33: Quiz — Zero Force on a Potential Energy Curve *(printed slide #34)*

*(Formula reminder box in top-left corner:)*

$$F(x) = -\frac{dU(x)}{dx}$$

The graph shows the potential energy $U$ for a particle that moves along the $x$-axis. At which of the labeled $x$-coordinates is there *zero* force on the particle?

- **A.** at $x = a$ and $x = c$
- **B.** at $x = b$ only
- **C.** at $x = d$ only
- **D.** at $x = b$ and $d$
- **E:** No Idea…

[Diagram: Same $U(x)$ plot with labeled coordinates $a, b, c, d$ (without velocity arrow $v$).]

---

## Slide 34: Quiz Solution — Zero Force *(printed slide #35)*

*(Formula reminder box in top-left corner:)*

$$F(x) = -\frac{dU(x)}{dx}$$

The graph shows the potential energy $U$ for a particle that moves along the $x$-axis. At which of the labeled $x$-coordinates is there *zero* force on the particle?

- **A.** at $x = a$ and $x = c$
- **B.** at $x = b$ only
- **C.** at $x = d$ only
- **D.** at $x = b$ and $d$ **[CORRECT — marked with red checkmark]**
- **E:** No Idea…

**Forklaring:**
- $\frac{dU}{dx} = 0 = F$ ved $x = b$ og $x = d$
- Interval fra $O$ til $b$: Partiklen udsættes for kraft modsatrettet bevægelsen i dette interval
- Interval fra $b$ til $d$: Partiklen udsættes for kraft i samme retning som bevægelsen i hele dette interval

[Diagram: Same $U(x)$ plot with two red vertical markers placed at the local minimum ($x = b$) and local maximum ($x = d$), annotated in red with `dU/dx = 0 = F`, along with the two horizontal double-headed interval arrows from Slide 32.]

---

## Slide 35: Lennard-Jones Potential *(printed slide #36)*

- Den potentielle energi for et neutralt to-atomigt system kan meget ofte beskrives med et *Lennard-Jones* potential

$$U(x) = 4 U_0 \left( \left(\frac{x_0}{x}\right)^{12} - \left(\frac{x_0}{x}\right)^{6} \right)$$

*(Formula reminder box on the right:)*

$$F(x) = -\frac{dU(x)}{dx}$$

- **$\left(\frac{x_0}{x}\right)^{12}$ (positivt fortegn):** Positivt fortegn = frastødende kraft — skyldes Pauli-princippet fra kvantemekanikken
- **$-\left(\frac{x_0}{x}\right)^{6}$ (negativt fortegn):** Negativ fortegn = tiltrækkende kraft — skyldes *van der Waals vekselvirkning*

$U_0$ er en constant, som beskriver vekselvirkningens styrke og $x_0$ er en konstant, som beskriver vekselvirkningens rækkevidde

---

## Slide 36: Lennard-Jones Potential *(printed slide #37)*

$$U(x) = 4 U_0 \left( \left(\frac{x_0}{x}\right)^{12} - \left(\frac{x_0}{x}\right)^{6} \right)$$

Lennard-Jones potential for:
- $x_0 = 0.34\text{ nm}$ (ikke ligevægtsposition)
- $U_0 = 1.70 \cdot 10^{-21}\text{ J}$
- Svarer til to $\text{Ar}$ atomer
- Bemærk: Nær minimaet gælder

$$F_x(x) \approx -k(x - x_{\min}),$$

-så her ligner potentialet en fjeder

[Diagram: Two vertically aligned graphs on the right (McGraw-Hill):
- **(a)** Blue curve of $U(x)$ in units of $10^{-21}\text{ J}$ (vertical axis from $-2$ to $2$) versus separation $x$ in units of $10^{-9}\text{ m}$ (horizontal axis showing $0.4, 0.5, 0.6, 0.7$). The curve crosses $U = 0$ at $x_0 = 0.34\text{ nm}$, reaches its minimum $U(x_{\min}) = -1.70 \times 10^{-21}\text{ J}$ at $x_{\min} = 2^{1/6} x_0 \approx 0.38\text{ nm}$, and asymptotically approaches $0$ from below as $x$ increases.
- **(b)** Red curve of force $F(x)$ in units of $10^{-12}\text{ N}$ (vertical axis from $-10$ to $10$) versus $x$ ($10^{-9}\text{ m}$). A vertical dashed line connects the minimum of $U(x)$ in (a) directly to the zero crossing $F(x_{\min}) = 0$ in (b). For $x < x_{\min}$, $F(x) > 0$ (repulsive) rises steeply; for $x > x_{\min}$, $F(x) < 0$ (attractive) reaches a minimum around $-11 \times 10^{-12}\text{ N}$ near $x \approx 0.42\text{ nm}$ before approaching $0$ asymptotically.]

---

## Slide 37: Opsummering *(printed slide #44)*

- **(ikke) konservative kræfter**
  Enhver kraft, for hvilken arbejdet $W$ langs enhver lukket vej ("path") er lig nul. Kræfter, som ikke opfylder dette, kaldes for ikke-konservative kræfter.

- **Bevarelse af mekanisk energi**

$$\Delta K + \Delta U = 0$$

- **Potential energi**

$$\text{Gravitation } U = mgh$$

$$\text{Fjerder } U = \frac{1}{2} k x^2$$

*(Note: "Fjerder" is a typo on the slide for "Fjeder".)*

- **Energibevarelse**

$$\Delta K + \Delta U = E_{\text{int}}$$

> **[Formula Verification Note]**
> As noted on Slides 24–25, here $E_{\text{int}}$ denotes the work done by non-conservative forces $W_{\text{nc}}$ (whereas in standard notation where $\Delta E_{\text{int}} > 0$ is thermal energy generated by friction, conservation of energy reads $\Delta K + \Delta U + \Delta E_{\text{int}} = 0$, or $\Delta K + \Delta U = -\Delta E_{\text{int}}$).
