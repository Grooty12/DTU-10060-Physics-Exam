---
title: "E26 Lecture 08: Elektrisk Potential, Strøm og Modstand"
source: "Slides/E26__08__potential_strøm_modstand__10060__alec-1.pdf"
category: "slides/fall"
language: "da"
pages: 45
topics:
  - "Electric potential"
  - "Electric potential energy"
  - "Electric field as negative gradient of potential"
  - "Equipotential surfaces and lines"
  - "Voltage"
  - "Electric current"
  - "Drift velocity"
  - "Current density"
  - "Conductivity and resistivity"
  - "Electrical resistance"
  - "Ohm's law"
  - "Electric power and energy in circuits"
---

# E26 Lecture 08: Elektrisk Potential, Strøm og Modstand

- **Course:** 10060 Fysik (PG) — Technical University of Denmark (DTU)
- **Term / Module:** E26 08 | Uge 8 | Elektromagnetisme
- **Source:** `Slides/E26__08__potential_strøm_modstand__10060__alec-1.pdf` (45 slides)

---

## Slide 1: Cover Slide

*(Title / Cover slide: White DTU logo centered on a purple background.)*

---

## Slide 2: Elektrisk Potential, Strøm og Modstand

**Uge 8 | Elektromagnetisme**

**Elektrisk Potential, Strøm og Modstand**

- **Course:** 10060 Fysik (PG) | elektrisk potential, strøm og modstand (E26 08)

---

## Slide 3: Join the Vevox session

- Go to **vevox.app**
- Enter the session ID: **103-951-680**
- Or scan the QR code

[Diagram: Square QR code on the right side of the slide for joining Vevox session 103-951-680.]

---

## Slide 4: Van de Graaff Generator (Untitled)

[Diagram: Cross-sectional schematic of a Van de Graaff electrostatic generator mounted on a flat base. At the top is a large hollow metal sphere labeled "Aluminum sphere" on the outside and "Inside of shiny metal sphere" on the inner surface, with a horizontal dimension arrow labeled $r$ spanning from the central vertical axis to the outer edge of the sphere. Near the center of the sphere, just above an upper "Covered pulley", is a small red dot labeled $q$. An orange "Flat belt" runs vertically inside a cylindrical insulating column between the upper "Covered pulley" and a lower "Covered pulley" inside the base housing. A "Motor" in the lower base drives the lower pulley via a drive belt. A lower brush/wire connects from the lower pulley to the base. Near the upper pulley, a brush and wire labeled "Conductor" connects to the inner surface of the aluminum sphere and runs externally out of the sphere to an analog voltmeter labeled "Volts", whose other terminal connects to ground labeled `0` with a ground symbol.]

---

## Slide 5: Hvad lærte jeg sidst?

**Vevox Poll Results — Hvad er lige nu mest uklart?**

| Option | Percentage |
| :--- | ---: |
| Hvad er en elektrisk ladning? | 2.41% |
| Coulombkraften | 8.43% |
| Elektrisk potentiel energi | 32.53% |
| Elektriske felter og feltlinjer | 80.72% |

---

## Slide 6: Hvad lærte jeg sidst?

- Coulomb kraften på elektrisk punktladning

$$\vec{F}_{\text{E}} = \frac{1}{4\pi\epsilon_0} \frac{qQ}{r^2} \hat{r}$$

- Elektrisk potentiel energi mellem to punktladninger

$$U = \frac{1}{4\pi\epsilon_0} \frac{qQ}{r}$$

- Elektriske felter

$$\vec{F}_{\text{E}} = q\vec{E}$$

[Diagram: Electric field lines of an electric dipole consisting of a positive point charge (`+`, dark blue circle on the left) and an equal-magnitude negative point charge (`-`, teal circle on the right). Red directed field lines originate radially outward from the `+` charge, curve symmetrically through the surrounding space, and terminate radially inward on the `-` charge.]

---

## Slide 7: Regneøvelse med ladningsfordeling

En elektron løsrives fra overfladen af et neutralt materiale, der befinder sig i afstanden $d$ under en uendelig plan ladningsfordeling med negativ ladningstæthed $-\sigma$, som illustreret på figuren. Elektronen løsrives med farten $v_0$ og hastighedsvektoren danner vinklen $\theta$ med $x$-aksen, se figur. Det oplyses at $d = 1.0\text{ cm}$, $\sigma = 1.0\ \mu\text{C/m}^2$, $\theta = 60.0^\circ$, $v_0 = 2.0 \cdot 10^7\text{ m/s}$. Elektronens startpunkt benævnes $(x, y) = (0, 0)$.

a) Bestem størrelse og retning af det elektriske felt fra ladningsfordelingen, og af kraften på elektronen.

b) Hvilken type bane beskriver elektronen?

c) Vil elektronen falde tilbage på det neutrale materiale, og i givet fald hvor? *Hint: Find udtryk for toppunkt og rækkevidde på basis af resultater fra forrige semester.*

[Diagram: Side-view schematic showing a horizontal blue line at the top representing an infinite planar charge distribution labeled $-\sigma$. At a vertical distance $d$ below it lies a gray rectangular block representing the neutral material. A horizontal $x$-axis points to the right along the top surface of the gray block. A blue circle labeled $-e$ (the electron) sits at the origin on the top surface of the gray block, with an initial velocity arrow labeled $v$ pointing upward and to the right at an angle $\theta$ above the positive $x$-axis.]

---

## Slide 8: Regneøvelse med ladningsfordeling

a) Feltet fra den uendelige ladningsfordeling er konstant med størrelsen $E = |\vec{E}| = \frac{\sigma}{2\epsilon_0}$ og da planens ladningstæthed er negativ vil det være rettet opad, og pladen vil frastøde elektronen. Derfor vil elektronen være påvirket af en konstant nedadrettet kraft af størrelsen $F = eE = \frac{e\sigma}{2\epsilon_0} \approx 9.05 \cdot 10^{-15}\text{ N}$. Det giver en konstant nedadrettet acceleration af størrelsen $a = \frac{F}{m_e} = \frac{e\sigma}{2\epsilon_0 m_e} \approx 9.93 \cdot 10^{15}\text{ m/s}^2$. Det er hermed åbenlyst at vi kan negligere tyngdekraftens indflydelse.

b) Elektronen vil beskrive en kasteparabel, idet fysikken er den samme som for tyngdekraft nær jordoverfladen (konstant nedadrettet acceleration), bare med en anden værdi for accelerationen.

c) Vi kan benytte formlen for maksimalhøjde i en kasteparabel:

$$h = \frac{v_{0y}^2}{2a} = \frac{v_0^2 \sin^2 \theta}{2a} = \frac{3 v_0^2}{8a} \approx 1.5\text{ cm}.$$

Elektronen vil altså ramme den plane ladningsfordeling inden den når sit toppunkt.

---

## Slide 9: Hvad skal jeg lære i dag?

- Definere elektrisk potential og relatere det til den elektriske potentielle energi
- Relatere elektrisk potential til det elektriske felt, både analytisk og grafisk
- Beskrive elektroners drifthastighed i en leder når der løber en elektrisk strøm i lederen
- Skelne mellem resisitivitet og resistans, og bruge Ohm's lov til at relatere spænding, strømstyrke og modstand i simple elektriske kredsløb

---

## Slide 10: Elektrisk potential $V$ for punktladning $Q$

[Diagram: $2 \times 2$ relational diagram of four purple rounded boxes connected by labeled arrows showing the relationships between electric force $\vec{F}_{\text{E}}$, electric potential energy $U$, electric field $\vec{E}$, and electric potential $V$ for a point charge $Q$:]

- **Top-left box:** $\vec{F}_{\text{E}} = \frac{1}{4\pi\epsilon_0} \frac{qQ}{r^2} \hat{r}$
- **Top-right box:** $U = \frac{1}{4\pi\epsilon_0} \frac{qQ}{r}$
- **Bottom-left box:** $\vec{E} = \frac{1}{4\pi\epsilon_0} \frac{Q}{r^2} \hat{r}$
- **Bottom-right box:** $V = \frac{1}{4\pi\epsilon_0} \frac{Q}{r}$
- **Arrows:**
  - Top-right ($U$) $\xrightarrow{-\nabla}$ Top-left ($\vec{F}_{\text{E}}$)
  - Bottom-right ($V$) $\xrightarrow{-\nabla}$ Bottom-left ($\vec{E}$)
  - Top-left ($\vec{F}_{\text{E}}$) $\xrightarrow{\frac{1}{q}}$ Bottom-left ($\vec{E}$)
  - Top-right ($U$) $\xrightarrow{\frac{1}{q}}$ Bottom-right ($V$)

---

## Slide 11: Hvad er enheden for elektrisk potential? *(Vevox Question Slide)*

**Vevox Poll (ID: 103-951-680 — Question slide):**

Hvad er enheden for elektrisk potential?

- `J (joule)` — 0%
- `J/C (joule per coulomb)` — 0%
- `V (volt)` — 0%
- `A (ampere)` — 0%
- `R/N (ohm per newton)` — 0%
- `V/m (volt per meter)` — 0%

---

## Slide 12: Hvad er enheden for elektrisk potential? *(Vevox Results Slide)*

**Vevox Poll (ID: 103-951-680 — Results slide, unpopulated template):**

Hvad er enheden for elektrisk potential?

- `J (joule)` — 0%
- `J/C (joule per coulomb)` — 0%
- `V (volt)` — 0%
- `A (ampere)` — 0%
- `R/N (ohm per newton)` — 0%
- `V/m (volt per meter)` — 0%

---

## Slide 13: Elektrisk potential $V$ for punktladning $Q$

[Diagram: Same $2 \times 2$ relational diagram as Slide 10, now annotated with SI units beside each of the four boxes:]

- **Top-left box:** $\vec{F}_{\text{E}} = \frac{1}{4\pi\epsilon_0} \frac{qQ}{r^2} \hat{r}$, with unit label to its left: $[F] = \text{N} = \frac{\text{J}}{\text{m}}$
- **Top-right box:** $U = \frac{1}{4\pi\epsilon_0} \frac{qQ}{r}$, with unit label to its right: $[U] = \text{J}$
- **Bottom-left box:** $\vec{E} = \frac{1}{4\pi\epsilon_0} \frac{Q}{r^2} \hat{r}$, with unit label to its left: $[E] = \frac{\text{N}}{\text{C}} = \frac{\text{V}}{\text{m}}$
- **Bottom-right box:** $V = \frac{1}{4\pi\epsilon_0} \frac{Q}{r}$, with unit label to its right: $[V] = \text{V} = \frac{\text{J}}{\text{C}}$
- **Arrows:**
  - $U \xrightarrow{-\nabla} \vec{F}_{\text{E}}$
  - $V \xrightarrow{-\nabla} \vec{E}$
  - $\vec{F}_{\text{E}} \xrightarrow{\frac{1}{q}} \vec{E}$
  - $U \xrightarrow{\frac{1}{q}} V$

---

## Slide 14: Elektrisk potential

Det elektriske potential for punktladningen $Q$ er givet ved

$$V = \frac{U}{q} = \frac{1}{4\pi\epsilon_0} \frac{Q}{r}$$

og har enheden volt ($\text{V}$)

Har du flere punktladninger lægges potentialerne sammen

$$V = V_1 + V_2 + \cdots = \sum_i V_i = \frac{1}{4\pi\epsilon_0} \sum_i \frac{q_i}{r_i}$$

eller ladningstætheden integreres

$$V = \frac{1}{4\pi\epsilon_0} \int \frac{1}{r} \, \mathrm{d}q$$

With charge element definitions shown on the right:

$$dq = \begin{cases} \lambda \, dl & \text{(one dimension)} \\ \sigma \, dA & \text{(two dimensions)} \\ \rho \, dV & \text{(three dimensions)} \end{cases}$$

---

## Slide 15: Elektrisk felt fra potentialet

[Diagram: Identical $2 \times 2$ relational diagram with units as Slide 13:]

- **Top-left box:** $\vec{F}_{\text{E}} = \frac{1}{4\pi\epsilon_0} \frac{qQ}{r^2} \hat{r}$, unit: $[F] = \text{N} = \frac{\text{J}}{\text{m}}$
- **Top-right box:** $U = \frac{1}{4\pi\epsilon_0} \frac{qQ}{r}$, unit: $[U] = \text{J}$
- **Bottom-left box:** $\vec{E} = \frac{1}{4\pi\epsilon_0} \frac{Q}{r^2} \hat{r}$, unit: $[E] = \frac{\text{N}}{\text{C}} = \frac{\text{V}}{\text{m}}$
- **Bottom-right box:** $V = \frac{1}{4\pi\epsilon_0} \frac{Q}{r}$, unit: $[V] = \text{V} = \frac{\text{J}}{\text{C}}$
- **Arrows:** $U \xrightarrow{-\nabla} \vec{F}_{\text{E}}$, $V \xrightarrow{-\nabla} \vec{E}$, $\vec{F}_{\text{E}} \xrightarrow{\frac{1}{q}} \vec{E}$, $U \xrightarrow{\frac{1}{q}} V$.

---

## Slide 16: Elektrisk felt fra potentialet

Det elektriske felt relaterer til det elektriske potential ved

$$\vec{E} = -\nabla V$$

Hvor $\nabla$ betegner gradienten, som i kartesiske koordinater er

$$\nabla = \begin{pmatrix} \frac{d}{dx} \\ \frac{d}{dy} \\ \frac{d}{dz} \end{pmatrix}$$

> **[Formula Verification Note]** The slide writes ordinary derivatives $\frac{d}{dx}, \frac{d}{dy}, \frac{d}{dz}$ in the gradient vector. Formally, in multivariable calculus and electromagnetism, the gradient operator in Cartesian coordinates uses partial derivatives:
> $$\nabla = \begin{pmatrix} \frac{\partial}{\partial x} \\ \frac{\partial}{\partial y} \\ \frac{\partial}{\partial z} \end{pmatrix}, \qquad \vec{E} = -\nabla V = -\begin{pmatrix} \frac{\partial V}{\partial x} \\ \frac{\partial V}{\partial y} \\ \frac{\partial V}{\partial z} \end{pmatrix}.$$

---

## Slide 17: Hvad gælder om elektrisk felt og potential? *(Vevox Question Slide)*

**Vevox Poll (ID: 103-951-680 — Question slide):**

Hvad gælder om elektrisk felt og potential?

- `Det elektriske felt er positivt når potentialet er negativt` — 0%
- `Det elektriske felt peger i den retning, hvor potentialet falder mest` — 0%
- `Det elektriske felt er vinkelret på equipotentialfladerne` — 0%
- `Det elektriske felt er tangentielt med equipotentialfladerne` — 0%
- `Det elektriske felt angiver retningen en positiv testladning vil mærke en elektrisk kraft` — 0%
- `Det elektriske felt er aldrig nul` — 0%

---

## Slide 18: Hvad gælder om elektrisk felt og potential? *(Vevox Results Slide)*

**Vevox Poll (ID: 103-951-680 — Results slide, unpopulated template):**

Hvad gælder om elektrisk felt og potential?

- `Det elektriske felt er positivt når potentialet er negativt` — 0%
- `Det elektriske felt peger i den retning, hvor potentialet falder mest` — 0%
- `Det elektriske felt er vinkelret på equipotentialfladerne` — 0%
- `Det elektriske felt er tangentielt med equipotentialfladerne` — 0%
- `Det elektriske felt angiver retningen en positiv testladning vil mærke en elektrisk kraft` — 0%
- `Det elektriske felt er aldrig nul` — 0%

---

## Slide 19: Elektrisk felt fra potentialet

[Diagram: Two-panel visualization of the electric potential of an electric dipole (a negative charge `-` and a positive charge `+`).
- **Left panel (2D contour map):** A blue circular `-` charge on the left and a red circular `+` charge on the right, separated by a vertical straight black line (the $V = 0$ equipotential). Concentric, slightly off-center closed black equipotential contour lines surround each charge, packed most densely near the charges, with blue shading in the negative-potential region and yellow/orange shading in the positive-potential region.
- **Right panel (3D potential landscape):** A 3D surface plot of $V(x, y)$ corresponding to the left map. The negative charge (`-`) creates a deep blue funnel-shaped potential well downward, while the positive charge (`+`) creates a raised red/yellow volcano-shaped potential peak upward. Black horizontal equipotential contour loops ring both the well and the peak, separated by the straight diagonal $V = 0$ line across the flat midplane.]

---

## Slide 20: Elektrisk felt fra potentialet

[Diagram: Same two-panel visualization as Slide 19, with the electric field lines added onto the right 3D potential landscape. Directed black curves with arrows representing $\vec{E} = -\nabla V$ radiate downhill from the raised red `+` potential peak, cross the equipotential contours perpendicularly, and descend into the deep blue `-` potential well.]

---

## Slide 21: For disse equipotentiallinjer, hvor er det elektriske felt numerisk størst? *(Vevox Question Slide)*

**Vevox Poll (ID: 103-951-680 — Question slide):**

For disse equipotentiallinjer, hvor er det elektriske felt numerisk størst?

[Diagram: Topographic-style set of five nested closed equipotential contours labeled from innermost to outermost as `50 V` (thick inner loop), `40 V`, `30 V`, `20 V`, and `10 V` (thick outer loop). Inside the innermost `50 V` loop is a small top-down cartoon sketch of a person's head/shoulders. The contours are closely spaced (steep potential gradient) on the left side and widely spaced (shallow potential gradient) on the right side.]

---

## Slide 22: For disse equipotentiallinjer, hvor er det elektriske felt numerisk størst? *(Vevox Results Slide)*

**Vevox Poll (ID: 103-951-680 — Results slide, unpopulated template):**

For disse equipotentiallinjer, hvor er det elektriske felt numerisk størst?

[Diagram: Identical equipotential contour diagram as Slide 21 with nested loops labeled `50 V`, `40 V`, `30 V`, `20 V`, and `10 V`.]

---

## Slide 23: Hvad skal jeg lære i dag?

- Definere elektrisk potential og relatere det til den elektriske potentielle energi
- Relatere elektrisk potential til det elektriske felt, både analytisk og grafisk
- Beskrive elektroners drifthastighed i en leder når der løber en elektrisk strøm i lederen
- Skelne mellem resisitivitet og resistans, og bruge Ohm's lov til at relatere spænding, strømstyrke og modstand i simple elektriske kredsløb

---

## Slide 24: Elektrisk spænding

Spændingen (volt) er ændringen i elektrisk potential, og ændringen i elektrisk potentiel energi afhænger af både spændingen og ladningen

$$\Delta U = q \Delta V$$

**How Many Electrons Move through a Headlight Each Second?**
When a $12.0\text{-V}$ car battery powers a single $30.0\text{-W}$ headlight, how many electrons pass through it each second?

[Diagram: Three side-by-side illustrations of a headlight circuit.
- **Left (pictorial view):** A car battery labeled `V battery` with `+` (left) and `-` (right) terminals wired through an open switch to a glowing `Headlight`; red arrows labeled $I$ indicate conventional current flowing upward from the `+` terminal and downward into the `-` terminal.
- **Middle (open circuit schematic):** A multi-cell battery symbol at the bottom connected to a lamp symbol at the top with an open switch on the left branch.
- **Right (closed circuit schematic):** The same circuit with the switch closed and a red clockwise circular arrow inside the loop indicating the direction of conventional current.]

---

## Slide 25: Elektrisk spænding

Ændringen i elektrisk potentiel energi relateret til ændringen i elektrisk potential og kaldes **spændingen**

$$\Delta U = q \Delta V$$

**How Many Electrons Move through a Headlight Each Second?**
When a $12.0\text{-V}$ car battery powers a single $30.0\text{-W}$ headlight, how many electrons pass through it each second?

**Solution**
To find the charge $q$ moved, we solve the equation $\Delta U = q \Delta V$:

$$q = \frac{\Delta U}{\Delta V}.$$

Entering the values for $\Delta U$ and $\Delta V$, we get

$$q = \frac{-30.0\text{ J}}{+12.0\text{ V}} = \frac{-30.0\text{ J}}{+12.0\text{ J/C}} = -2.50\text{ C}.$$

The number of electrons $n_e$ is the total charge divided by the charge per electron. That is,

$$n_e = \frac{-2.50\text{ C}}{-1.60 \times 10^{-19}\text{ C/e}^-} = 1.56 \times 10^{19}\text{ electrons}.$$

---

## Slide 26: Elektrisk strøm

Den elektriske strøm $I$ er en betegnelse for, hvor mange ladninger der passerer igennem et givent tværsnit per tidsenhed

$$I = \frac{\Delta Q}{\Delta t}$$

og har enheden ampere $[I] = \frac{\text{C}}{\text{s}} = \text{A}$

[Diagram: Two cylindrical wire segments shown side by side, each with a shaded circular cross-section labeled $A$, a red arrow labeled $I$ pointing to the right above the cylinder, and a red arrow labeled $\mathbf{E}$ pointing to the right below the cylinder.
- **Left cylinder:** Contains five positive charges (`+`, dark blue spheres) moving to the right (gray velocity arrows pointing right, parallel to $\mathbf{E}$ and $I$).
- **Right cylinder:** Contains five negative charges (`-`, teal spheres) moving to the left (gray velocity arrows pointing left, opposite to $\mathbf{E}$ and $I$). Both cases produce the same conventional current $I$ to the right.]

---

## Slide 27: Elektroners drifthastighed i en leder

Selvom elektronerne har en stor termisk fart, bevæger en enkelt elektron sig samlet set kun langsomt igennem en leder grundet kollisioner

[Diagram: Cylindrical conductor segment containing an electron (`e^-`, blue sphere) near the left end. A jagged, zigzagging blue trajectory with arrows shows the electron undergoing repeated random thermal collisions while gradually drifting from left to right across the cylinder. Above the cylinder, a green arrow pointing right is labeled $\vec{v}_d$. Below the cylinder, a thick red arrow pointing left is labeled $\vec{E}$, and a thin red arrow pointing left below it is labeled $I$.]

Den samlede fart kaldes for drifthastigheden og er givet ved

$$v_d = \frac{I}{nqA}$$

*(Beside the equation is a small purple ant icon illustrating how slow electron drift velocity is.)*

---

## Slide 28: Strømtæthed

Størrelsen af strømtætheden $J$ fås ved at dividere strømmen med lederens areal $A$ fås strømtætheden

$$J = \frac{I}{A} = n q v_d$$

Hvor strømtætheden er en vektor

$$\vec{J} = n q \vec{v}_d$$

pegende i samme retning som det elektriske felt $\vec{E}$

---

## Slide 29: Resistivitet

Forholdet mellem strømtætheden og det elektiske felt er givet ved materialets konduktivitet $\sigma$

$$\vec{J} = \sigma \vec{E}$$

nogle gange bruges også resistiviteten, som er den inverse konduktivitet

$$\rho = \frac{1}{\sigma}$$

---

## Slide 30: Resistivitet

| Material | Conductivity, $\sigma$ ($(\Omega \cdot \text{m})^{-1}$) | Resistivity, $\rho$ ($\Omega \cdot \text{m}$) | Temperature Coefficient, $\alpha$ ($(^\circ\text{C})^{-1}$) |
| :--- | :--- | :--- | :--- |
| *Conductors* | | | |
| Silver | $6.29 \times 10^7$ | $1.59 \times 10^{-8}$ | $0.0038$ |
| Copper | $5.95 \times 10^7$ | $1.68 \times 10^{-8}$ | $0.0039$ |
| Gold | $4.10 \times 10^7$ | $2.44 \times 10^{-8}$ | $0.0034$ |
| Aluminum | $3.77 \times 10^7$ | $2.65 \times 10^{-8}$ | $0.0039$ |
| Tungsten *(partially cropped)* | $1.79 \times 10^7$ *(cropped)* | $5.60 \times 10^{-8}$ *(cropped)* | $0.0045$ *(cropped)* |

> **[Formula Verification Note]** The bottom row of the table on Slide 30 is partially cut off by the slide margin. Cross-checking against OpenStax *University Physics Volume 2*, Table 9.1 (at $20^\circ\text{C}$), confirms the cropped row is **Tungsten** with $\sigma = 1.79 \times 10^7\ (\Omega \cdot \text{m})^{-1}$, $\rho = 5.60 \times 10^{-8}\ \Omega \cdot \text{m}$, and $\alpha = 0.0045\ (^\circ\text{C})^{-1}$.

---

## Slide 31: Resistans / modstand $R$

Startende fra resistiviteten kan vi definere begrebet modstand

$$E = \rho J$$

$$\frac{V}{L} = \rho \frac{I}{A}$$

$$V = \underbrace{\left(\rho \frac{L}{A}\right)}_{R} I$$

Så modstanden $R$ bestemmer forholdet mellem spænding $V$ og strøm $I$

$$R = \frac{V}{I}$$

og har enheden ohm $[R] = \Omega = \frac{\text{V}}{\text{A}}$

[Diagram: Two standard circuit schematic symbols for a resistor shown on the right side:
- Top: Zigzag line labeled "American National Standards Institute (ANSI)".
- Bottom: Open rectangle with leads on both ends labeled "International Electrotechnical Commission (IEC)".]

---

## Slide 32: Julelys

En vilkårlig forelæser på Fysik 10060 (PG) skal snart sætte julelys op derhjemme. Dog vil han gerne minimere resistiviteten i ledningen. Han er kommet frem til fire kvalificerede bud på strømbesparende aktiviteter.

---

## Slide 33: Hvad kan jeg gøre for at mindske modstanden (resistansen) i min julelyskæde? *(Vevox Question Slide)*

**Vevox Poll (ID: 103-951-680 — Question slide):**

Hvad kan jeg gøre for at mindske modstanden (resistansen) i min julelyskæde?

- `Øge længden af julelyskæden (men med samme antal pærer)` — 0%
- `Kun have kæden tændt om dagen hvor det er varmere` — 0%
- `Købe en lyskæde med guldledninger i stedet for kobberledninger` — 0%
- `Bruge en lyskæde med en tykkere ledning` — 0%

---

## Slide 34: Hvad kan jeg gøre for at mindske modstanden (resistansen) i min julelyskæde? *(Vevox Results Slide)*

**Vevox Poll (ID: 103-951-680 — Results slide, unpopulated template):**

Hvad kan jeg gøre for at mindske modstanden (resistansen) i min julelyskæde?

- `Øge længden af julelyskæden (men med samme antal pærer)` — 0%
- `Kun have kæden tændt om dagen hvor det er varmere` — 0%
- `Købe en lyskæde med guldledninger i stedet for kobberledninger` — 0%
- `Bruge en lyskæde med en tykkere ledning` — 0%

---

## Slide 35: Ohm's lov

Ohm's lov relaterer stømstyrke $I$, spænding $V$ og modstand $R$ ved

$$V = IR$$

for ohmske materialer

**Experimental Data Table (`I(A)` vs. `V(V)`):**

| $I$ ($\text{A}$) | $V$ ($\text{V}$) |
| ---: | ---: |
| $-2.74$ | $-10.00$ |
| $-2.25$ | $-9.00$ |
| $-2.00$ | $-8.00$ |
| $-1.75$ | $-7.00$ |
| $-1.50$ | $-6.00$ |
| $-1.49$ | $-5.00$ |
| $-1.00$ | $-4.00$ |
| $-0.51$ | $-3.00$ |
| $-0.74$ | $-2.00$ |
| $-0.49$ | $-1.00$ |
| $+0.00$ | $+0.00$ |
| $+0.49$ | $+1.00$ |
| $+0.50$ | $+2.00$ |
| $+0.99$ | $+3.00$ |
| $+0.76$ | $+4.00$ |
| $+1.01$ | $+5.00$ |
| $+1.74$ | $+6.00$ |
| $+1.75$ | $+7.00$ |
| $+2.00$ | $+8.00$ |
| $+2.49$ | $+9.00$ |
| $+2.50$ | $+10.00$ |

[Diagram: Left-center scatter plot titled "Ohm's Experiment / Voltage vs. Current" with horizontal axis "Current (A)" ($x$-axis from $-3.00$ to $3.00$) and vertical axis "Voltage (V)" ($y$-axis from $-15.00$ to $15.00$). Red data points from the table lie closely along a dotted blue best-fit straight line passing through the origin. Below the plot is the fit equation $V = IR$ with $R = 3.84\ \Omega$.]

[Diagram: Right-side circuit schematic for verifying Ohm's law. A battery labeled $V$ at the bottom (`+` on the left, `-` on the right) is connected in series with an "Ammeter" (`A`, `+` at bottom, `-` at top) on the left branch and a zigzag resistor labeled $R$ at the top. A "Voltmeter" (`V`, `+` on left, `-` on right) is connected in parallel across the resistor $R$. Inside the main loop is a red clockwise curved arrow labeled $I$.]

---

## Slide 36: Energi og effekt i elektriske kredsløb

Når en partikel gennemløber potentialforskellen $\Delta V$ i tidsrummet $\Delta t$ er den afsatte effekt i lederen

$$P = \frac{\Delta U}{\Delta t} = \frac{\Delta q V}{\Delta t} = IV$$

altså er den afsatte effekt

$$P = IV$$

Afsættes effekten i en ohmsk modstand fås fra Ohm's lov

$$P = I^2 R = \frac{V^2}{R}$$

Den samlede energi afsat i tidsrummet $\Delta t$ er

$$E = P \Delta t$$

---

## Slide 37: Ohm's lov og effekt | regneeksempel

A $20.00\text{-V}$ battery is used to supply current to a $10\text{-k}\Omega$ resistor. Assume the voltage drop across any wires used for connections is negligible.

(a) What is the current through the resistor?

(b) What is the power dissipated by the resistor?

(c) What is the power input from the battery, assuming all the electrical power is dissipated by the resistor?

(d) What happens to the energy dissipated by the resistor?

---

## Slide 38: Hvilken fysisk lov fortæller os hvad der sker med energien afsat i resistoren? *(Vevox Question Slide)*

**Vevox Poll (ID: 103-951-680 — Question slide):**

Hvilken fysisk lov fortæller os hvad der sker med energien afsat i resistoren?

- `Ohms lov` — 0%
- `Newtons 1. lov` — 0%
- `Termodynamikkens 2. hovedsætning` — 0%
- `Keplers 3. lov` — 0%

---

## Slide 39: Hvilken fysisk lov fortæller os hvad der sker med energien afsat i resistoren? *(Vevox Results Slide)*

**Vevox Poll (ID: 103-951-680 — Results slide, unpopulated template):**

Hvilken fysisk lov fortæller os hvad der sker med energien afsat i resistoren?

- `Ohms lov` — 0%
- `Newtons 1. lov` — 0%
- `Termodynamikkens 2. hovedsætning` — 0%
- `Keplers 3. lov` — 0%

---

## Slide 40: Ohm's lov og effekt | regneeksempel

A $20.00\text{-V}$ battery is used to supply current to a $10\text{-k}\Omega$ resistor. Assume the voltage drop across any wires used for connections is negligible. (a) What is the current through the resistor? (b) What is the power dissipated by the resistor? (c) What is the power input from the battery, assuming all the electrical power is dissipated by the resistor? (d) What happens to the energy dissipated by the resistor?

**Answers:**

- (a) Current through the resistor: $2\text{ mA}$
- (b) Power dissipated by the resistor: $0.04\text{ W}$ ($40\text{ mW}$)
- (c) Power input from the battery: $0.04\text{ W}$ ($40\text{ mW}$)
- (d) Energy dissipated by the resistor is converted into heat.

---

## Slide 41: Hvad skal jeg lære i dag?

- Definere elektrisk potential og relatere det til den elektriske potentielle energi
- Relatere elektrisk potential til det elektriske felt, både analytisk og grafisk
- Beskrive elektroners drifthastighed i en leder når der løber en elektrisk strøm i lederen
- Skelne mellem resisitivitet og resistans, og bruge Ohm's lov til at relatere spænding, strømstyrke og modstand i simple elektriske kredsløb

---

## Slide 42: Hvad er lige nu mest uklart? *(Vevox Question Slide)*

**Vevox Poll (ID: 103-951-680 — Question slide):**

Hvad er lige nu mest uklart?

- `Elektrisk potential` — 0%
- `Relationen mellem elektrisk potential og felt` — 0%
- `Elektrisk strøm og drifthastighed` — 0%
- `Ohms lov og afsat energi i elektriske kredsløb` — 0%

---

## Slide 43: Hvad er lige nu mest uklart? *(Vevox Results Slide)*

**Vevox Poll (ID: 103-951-680 — Results slide, unpopulated template):**

Hvad er lige nu mest uklart?

- `Elektrisk potential` — 0%
- `Relationen mellem elektrisk potential og felt` — 0%
- `Elektrisk strøm og drifthastighed` — 0%
- `Ohms lov og afsat energi i elektriske kredsløb` — 0%

---

## Slide 44: Ligninger

| Quantity / Relation | Equation |
| :--- | :--- |
| Average electrical current | $I_{\text{ave}} = \frac{\Delta Q}{\Delta t}$ |
| Definition of an ampere | $1\text{ A} = 1\text{ C/s}$ |
| Electrical current | $I = \frac{dQ}{dt}$ |
| Drift velocity | $v_d = \frac{I}{nqA}$ |
| Current density | $I = \iint_{\text{area}} \vec{J} \cdot d\vec{A}$ |
| Resistivity | $\rho = \frac{E}{J}$ |
| Common expression of Ohm's law | $V = IR$ |
| Resistivity as a function of temperature | $\rho = \rho_0 \left[1 + \alpha (T - T_0)\right]$ |
| Definition of resistance | $R \equiv \frac{V}{I}$ |
| Resistance of a cylinder of material | $R = \rho \frac{L}{A}$ |
| Temperature dependence of resistance | $R = R_0 (1 + \alpha \Delta T)$ |
| Electric power | $P = IV$ |
| Power dissipated by a resistor | $P = I^2 R = \frac{V^2}{R}$ |

---

## Slide 45: Ligninger

| Quantity / Relation | Equation |
| :--- | :--- |
| Coulomb's law | $\vec{F}_{12}(r) = \frac{1}{4\pi\epsilon_0} \frac{q_1 q_2}{r_{12}^2} \hat{r}_{12}$ |
| Superposition of electric forces | $\vec{F}(r) = \frac{1}{4\pi\epsilon_0} Q \sum_{i=1}^{N} \frac{q_i}{r_i^2} \hat{r}_i$ |
| Electric force due to an electric field | $\vec{F} = Q\vec{E}$ |
| Electric field at point $P$ | $\vec{E}(P) \equiv \frac{1}{4\pi\epsilon_0} \sum_{i=1}^{N} \frac{q_i}{r_i^2} \hat{r}_i$ |
| Field of an infinite wire | $\vec{E}(z) = \frac{1}{4\pi\epsilon_0} \frac{2\lambda}{z} \hat{k}$ |
| Field of an infinite plane | $\vec{E} = \frac{\sigma}{2\epsilon_0} \hat{k}$ |
| Potential energy of a two-charge system | $U(r) = k \frac{qQ}{r}$ |
| Work done to assemble a system of charges | $W_{12\cdots N} = \frac{k}{2} \sum_{i}^{N} \sum_{j}^{N} \frac{q_i q_j}{r_{ij}} \quad \text{for } i \neq j$ |
