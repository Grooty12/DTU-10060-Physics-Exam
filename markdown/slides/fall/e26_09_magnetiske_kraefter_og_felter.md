---
title: "E26 Lecture 09: Magnetiske Kræfter og Felter"
source: "Slides/E26__09__magnetiske_kræfter_og_felter__10060__alec.pdf"
category: "slides/fall"
language: "da"
pages: 44
topics:
  - "Elektromagnetisme"
  - "Magnetiske felter og feltlinjer"
  - "Krydsprodukt og højrehåndsregel"
  - "Magnetisk kraft på en ladet partikel (Lorentzkraft)"
  - "Jævn cirkelbevægelse i et uniformt magnetfelt"
  - "Magnetisk kraft på en strømførende ledning"
  - "Magnetisk dipol, kraftmoment og potentiel energi"
---

# Uge 9 | Elektromagnetisme: Magnetiske Kræfter og Felter

- **Course:** 10060 Fysik (PG) — Technical University of Denmark (DTU)
- **Term / Lecture:** E26, Uge 9 (`alec`)

---

## Slide 1: Cover Slide

*(Title / Cover slide with DTU logo on purple background.)*

---

## Slide 2: Magnetiske Kræfter og Felter

**Uge 9 | Elektromagnetisme**

**Magnetiske Kræfter og Felter**

*(Original slide footer: 2)*

---

## Slide 3: Hvad lærte jeg sidst?

**Hvad er lige nu mest uklart?** *(Poll results from previous week)*

- **Elektrisk potential:** `18.42%`
- **Relationen mellem elektrisk potential og felt:** `55.26%`
- **Elektrisk strøm og drifthastighed:** `18.42%`
- **Ohms lov og afsat energi i elektriske kredsløb:** `31.58%`

*(Original slide footer: 4)*

---

## Slide 4: Kraft, potentiel energi, elektrisk felt, potential

[Diagram: A 2×2 schematic grid of four purple boxes showing the relationships and SI units connecting electrostatic force $\vec{F}_{\text{E}}$, electrostatic potential energy $U$, electric field $\vec{E}$, and electric potential $V$.]

- **Top-left box (Force):**
  $$\vec{F}_{\text{E}} = \frac{1}{4\pi\epsilon_0} \frac{qQ}{r^2} \hat{r}, \qquad [F] = \text{N} = \frac{\text{J}}{\text{m}}$$
- **Top-right box (Potential energy):**
  $$U = \frac{1}{4\pi\epsilon_0} \frac{qQ}{r}, \qquad [U] = \text{J}$$
- **Bottom-left box (Electric field):**
  $$\vec{E} = \frac{1}{4\pi\epsilon_0} \frac{Q}{r^2} \hat{r}, \qquad [E] = \frac{\text{N}}{\text{C}} = \frac{\text{V}}{\text{m}}$$
- **Bottom-right box (Electric potential):**
  $$V = \frac{1}{4\pi\epsilon_0} \frac{Q}{r}, \qquad [V] = \text{V} = \frac{\text{J}}{\text{C}}$$

**Connecting operations (arrows):**
- From $U$ (top-right) to $\vec{F}_{\text{E}}$ (top-left): $-\nabla$ (i.e., $\vec{F}_{\text{E}} = -\nabla U$)
- From $V$ (bottom-right) to $\vec{E}$ (bottom-left): $-\nabla$ (i.e., $\vec{E} = -\nabla V$)
- From $\vec{F}_{\text{E}}$ (top-left) downward to $\vec{E}$ (bottom-left): $\frac{1}{q}$ (i.e., $\vec{E} = \frac{1}{q}\vec{F}_{\text{E}}$)
- From $U$ (top-right) downward to $V$ (bottom-right): $\frac{1}{q}$ (i.e., $V = \frac{1}{q}U$)

*(Original slide footer: 5)*

---

## Slide 5: Regneopgave fra Sidst

**Exercise 5.**

Two positive point charges ($+q$) and one negative point charge ($-q$) of equal magnitude are positioned at the vertices of an equilateral triangle. The reference zero for electrostatic potential energy is chosen at infinity. Which of the statements on the next slide are true?

[Diagram: An equilateral triangle standing on a horizontal base. A blue circle labeled $-q$ is at the top vertex; two red circles each labeled $q$ are at the bottom-left and bottom-right vertices.]

*(Original slide footer: 6)*

---

## Slide 6: Regneopgave fra Sidst

*(Same equilateral triangle diagram as Slide 5: $-q$ at top vertex, $q$ at bottom-left vertex, $q$ at bottom-right vertex.)*

**Options:**
- **A)** The total potential energy of the three charges is positive
- **B)** The total electrostatic force on the negative charge is directed vertically downward
- **C)** The total electrostatic force on the left positive charge is directed straight to the left
- **D)** The electric field at the midpoint between the two positive charges is directed straight up
- **E)** There are one or more zero points for the electrostatic potential within the sides of the triangle

*(Original slide footer: 7)*

---

## Slide 7: Regneopgave fra Sidst

**Solution:**

**B), D) and E) are correct.**

- **A)** Incorrect: The total potential energy contains one positive pair contribution (from the two $+q$ charges) and two equal-magnitude negative pair contributions (between $-q$ and each $+q$), making the net potential energy negative.
- **B)** Correct: The negative charge experiences two equal-magnitude attractive forces toward the two positive charges. By symmetry, their horizontal ($x$) components cancel while their downward ($y$) components add.
- **C)** Incorrect: The repulsion from the bottom-right $+q$ points straight left, but there is also an upward-right attractive force from the top $-q$, so the net force is not straight left.
- **D)** Correct: At the midpoint of the bottom edge, the electric fields from the two $+q$ charges are equal in magnitude and opposite in direction, so they cancel. The net electric field is purely due to $-q$ at the top vertex, pointing straight upward (toward $-q$).
- **E)** Correct: Near $-q$ the electrostatic potential approaches $-\infty$, whereas near either $+q$ it approaches $+\infty$. By continuity, there must be points of zero potential inside the triangle.

*(Original slide footer: 8)*

---

## Slide 8: Vevox Question — Krydsprodukt

*(Vevox Question slide — ID: 193-274-526)*

Vektor $A$ peger mod højre, vektor $B$ peger opad. I hvilken retning peger vektor $C = A \times B$

- mod højre (`0%`)
- opad (`0%`)
- mod venste (`0%`) *(sic — "venstre")*
- nedad (`0%`)
- ind i tavlen (`0%`)
- ud ad tavlen (`0%`)

*(Note: No answer is marked on the slide. By the right-hand rule, $\text{right} \times \text{up} = \text{ud ad tavlen}$.)*

*(Original slide footer: 9)*

---

## Slide 9: Vevox Results — Krydsprodukt

*(Vevox Results slide — ID: 193-274-526; identical question and `0%` placeholder bars as Slide 8.)*

*(Original slide footer: 10)*

---

## Slide 10: Krydsprodukt

[Diagram: Right-hand rule illustration showing an open right hand with three mutually perpendicular fingers:
- Thumb pointing straight up, accompanied by a purple upward arrow labeled $v$.
- Index finger pointing left, accompanied by a blue leftward arrow labeled $B$.
- Middle finger pointing out of the page (toward the viewer / down-left in perspective), accompanied by a red arrow labeled $F = v \times B$.
- Ring and little fingers curled into the palm.]

*(Note: The figure uses the simplified label $F = v \times B$ to illustrate the cross-product direction for a positive charge $q > 0$, where $\vec{F} = q\vec{v} \times \vec{B}$.)*

*(Original slide footer: 11)*

---

## Slide 11: Hvad skal jeg lære i dag?

- Tegne og fortolke magnetiske felter fra magneter
- Udregne den magnetiske kraft på en ladet partikel og beskrive partikelbanen i et uniformt magnetfelt
- Udregne størrelse og angive retning af den magnetiske kraft på en strømførende ledning
- Udregne størrelse og retning af magnetisk kraft og kraftmoment på en magnetisk dipol

*(Original slide footer: 12)*

---

## Slide 12: Magnetismens opdagelse

- Magnetisme har været kendt siden oldtidens Grækenland
- Eksempel på naturligt forekommende magnet er Jorden, hvor andre frie magneters (f.eks. kompasnåles) nordpol, vil orientere sig mod Jordens magnetiske sydpol (tæt ved den geografiske nordpol)
- Bedre forståelse fra interesse efter H.C. Ørsteds (DTU's grundlægger) forsøg i 1819, hvor han viste, at strømførende ledning gav anledning til magnetisme
- Enheden for magnetisk feltstyrke er Tesla $[B] = \text{T}$

[Diagram: Illustration of Earth with its rotational axis tilted slightly from its magnetic dipole axis. Labels indicate "Geographic North Pole" at the top of the spin axis and "Magnetic South Pole" slightly offset to the left. An internal bar magnet is drawn along the magnetic axis with its S pole near the geographic north and N pole near the geographic south. Blue curved magnetic field lines exit near the southern hemisphere (magnetic north pole) and loop around into the northern hemisphere (magnetic south pole), with small compass needles labeled N aligned tangent to the field lines.]

*(Original slide footer: 13)*

---

## Slide 13: Det magnetiske felt

1. Retningen af det magnetiske felt er tangentiel til feltlinjen på ethvert punkt i rummet (et lille kompas vil pege i feltlinjens retning).
2. Styrken af magnetfeltet er proportional med, hvor tæt feltlinjerne ligger.
3. Magnetiske feltlinjer kan aldrig krydse hinanden.
4. Magnetiske feltlinjer er kontinuerlige og danner lukkede løkker uden begyndelse eller ende (de går fra nordpolen mod sydpolen).

[Diagram: A vertical bar magnet with its top half red labeled N and bottom half grey labeled S. Inside the magnet, a bold blue arrow points upward from S to N. Outside the magnet, symmetric blue magnetic field lines emerge from the N pole at the top, curve outward and downward around both sides, and enter the S pole at the bottom, forming closed continuous loops.]

*(Original slide footer: 14)*

---

## Slide 14: Vevox Question — Elektriske og magnetiske feltlinjer

*(Vevox Question slide — ID: 193-274-526)*

**Hvad er fælles for elektriske og magnetiske feltlinjer?**

- Retningen af det feltet er tangentiel til feltlinjen på ethvert punkt i rummet (`0%`)
- Styrken af feltet er proportional med, hvor tæt feltlinjerne ligger (`0%`)
- Feltlinjer kan aldrig krydse hinanden (`0%`)
- Feltlinjer er kontinuerlige og danner lukkede løkker uden begyndelse eller ende (`0%`)

*(Note: No answer is marked on the slide. The first three statements apply to both electric and magnetic field lines; electrostatic field lines begin on positive charges and end on negative charges rather than forming closed loops.)*

*(Original slide footer: 15)*

---

## Slide 15: Vevox Results — Elektriske og magnetiske feltlinjer

*(Vevox Results slide — ID: 193-274-526; identical question and `0%` placeholder bars as Slide 14.)*

*(Original slide footer: 16)*

---

## Slide 16: Det magnetiske felt

[Diagram: Three side-by-side magnetic field line sketches:
1. **Left (Single horizontal bar magnet):** Red N pole on the left, grey S pole on the right. An internal blue arrow points from S to N (right to left); external blue field lines exit the N pole on the left, curve over and under the magnet from left to right, and enter the S pole on the right.
2. **Center (Unlike poles facing each other, N and S):** A red N pole on the left faces a grey S pole on the right across a gap. Blue field lines exit the N pole and curve directly across the gap into the S pole, indicating attraction.
3. **Right (Like poles facing each other, N and N):** Two red N poles face each other across a gap. Blue field lines emerge from both N poles and bend sharply upward and downward away from the central gap without crossing, leaving a zero-field region in the middle and indicating repulsion.]

*(Original slide footer: 17)*

---

## Slide 17: Det magnetiske kraft på en ladet partikel

Den magnetiske kraft, $\vec{F}$, på en ladet partikel med hastigved *(sic — "hastighed")* $\vec{v}$ og ladning $q$ er

$$\vec{F} = q\vec{v} \times \vec{B}$$

hvor $\vec{B}$ er magnetfeltet i punktet for partiklens position.

Størrelsen af den magnetiske kraft er

$$F = qvB\sin\theta$$

hvor $\theta$ er vinklen mellem hastighedsvektoren og magnetfeltsvektoren

*(Original slide footer: 18)*

---

## Slide 18: Det magnetiske kraft på en ladet partikel

**Example: An Alpha-Particle Moving in a Magnetic Field**

- **Given:**
  - Charge of alpha-particle: $q = 3.2 \times 10^{-19}\text{ C}$
  - Uniform magnetic field magnitude: $B = 1.5\text{ T}$, directed along the $+z$-axis of a right-handed Cartesian coordinate system (ref. Figure 11.5).
  - Speed: $v = 5.0 \times 10^{4}\text{ m/s}$
- **Find:** The magnetic force $\vec{F}_m$ on the alpha-particle when it travels:
  - **(a)** along the $+x$-direction at $v = 5.0 \times 10^{4}\text{ m/s}$
  - **(b)** along the $-y$-direction at $v = 5.0 \times 10^{4}\text{ m/s}$
  - **(c)** along the $+z$-direction at $v = 5.0 \times 10^{4}\text{ m/s}$

*(Original slide footer: 19)*

---

## Slide 19: Det magnetiske kraft på en ladet partikel

*(Continuation of Example: An Alpha-Particle Moving in a Magnetic Field — diagrams and numerical calculation.)*

[Diagram: Three right-handed 3D Cartesian coordinate plots ($z$ upward, $y$ to the right, $x$ out-and-down-left), each with a positive charge ($+$) at the origin and a blue magnetic field vector $\vec{B}$ along $+z$:
- **(a)** Green velocity vector $\vec{v}$ points along $+x$; red magnetic force vector $\vec{F}_m$ points along $-y$. ($\theta = 90^\circ$)
- **(b)** Green velocity vector $\vec{v}$ points along $-y$; red magnetic force vector $\vec{F}_m$ points along $-x$. ($\theta = 90^\circ$)
- **(c)** Green velocity vector $\vec{v}$ points along $+z$ (parallel to $\vec{B}$); no force vector is shown since $\theta = 0^\circ$ and $\vec{F}_m = \vec{0}$.]

**Calculation (for cases (a) and (b), where $\theta = 90^\circ$):**

$$F = qvB\sin\theta = (3.2 \times 10^{-19}\text{ C})(5.0 \times 10^{4}\text{ m/s})(1.5\text{ T})\sin(90^\circ) = 2.4 \times 10^{-14}\text{ N}$$

- For **(a)**: $\vec{F}_m = -2.4 \times 10^{-14}\,\hat{y}\text{ N}$ (in the $-y$-direction)
- For **(b)**: $\vec{F}_m = -2.4 \times 10^{-14}\,\hat{x}\text{ N}$ (in the $-x$-direction)
- For **(c)**: $\vec{F}_m = \vec{0}$ (since $\vec{v} \parallel \vec{B}$, $\sin 0^\circ = 0$)

*(Original slide footer: 20)*

---

## Slide 20: Vevox Question — Ladet partikel i et uniformt magnetfelt

*(Vevox Question slide — ID: 193-274-526)*

**Hvad gælder om en ladet partikel i et uniformt magnetfelt?**

- Den magnetiske kraft er altid vinkelret på hastigheden (`0%`)
- Den magnetiske kraft er altid tangentiel på hastigheden (`0%`)
- Den magnetiske kraft udfører ikke et arbejde (`0%`)
- Partiklens bane er en jævn cirkelbevægelse (`0%`)
- Den magnetiske kraft kan ikke påvirke hastigheden parallelt med magnetfeltet (`0%`)
- En ladet partikel kan ikke ligge stille i et magnetfelt (`0%`)

*(Note: No answer is marked on the slide.)*

*(Original slide footer: 21)*

---

## Slide 21: Vevox Results — Ladet partikel i et uniformt magnetfelt

*(Vevox Results slide — ID: 193-274-526; identical question and `0%` placeholder bars as Slide 20.)*

*(Original slide footer: 22)*

---

## Slide 22: Ladet partikel i et magnetfelt

[Diagram: A uniform magnetic field pointing into the page, depicted as a $3 \times 5$ grid of purple circles with crosses ($\otimes$), labeled $B$ at the bottom right. Near the upper-center of the grid is a black circle representing an electron labeled $-e$. A green horizontal arrow pointing right from the electron is labeled $v$, and a blue vertical arrow pointing downward from the electron is labeled $F$ (consistent with $\vec{F} = (-e)\vec{v} \times \vec{B}$ pointing downward when $\vec{v}$ is right and $\vec{B}$ is into the page).]

*(Original slide footer: 23)*

---

## Slide 23: Ladet partikel i et magnetfelt

[Diagram: Figure 11.7 — Uniform circular motion of a negatively charged particle ($-q$) in the plane of the paper within a uniform magnetic field $\vec{B}_{\text{in}}$ directed into the page (shown as a grid of blue $\times$ symbols). The particle (blue dot at the top of a black circle) moves clockwise along the circular orbit. At five points around the circle, green tangent arrows denote the velocity $\vec{v}$ (with an annotation $\Delta v$ near the top indicating the inward deflection of velocity) and red radial arrows pointing toward the center denote the magnetic force $\vec{F}$. Because the charge is negative, $\vec{F} = (-q)\vec{v} \times \vec{B}_{\text{in}}$ points opposite to the right-hand-rule direction for $\vec{v} \times \vec{B}_{\text{in}}$, acting as a centripetal force perpendicular to $\vec{v}$ that changes the direction of $\vec{v}$ without changing its magnitude.]

*(Original slide footer: 24)*

---

## Slide 24: Ladet partikel i et magnetfelt

Størrelsen af centripetalkraften for en jævn cirkelbevægelse er

$$F = \frac{mv_\perp^2}{r}$$

Kombineres dette med størrelsen af den magnetiske kraft ($v_\perp = v\sin\theta$)

$$F = qv_\perp B$$

Fås radius, $r$, og omløbstid, $T$, i cirkelbevægelsen

$$r = \frac{mv_\perp}{qB} \qquad\qquad T = 2\pi\frac{m}{qB}$$

*(Original slide footer: 25)*

---

## Slide 25: Ladet partikel i et magnetfelt

**Example: Beam Deflector**

- **Given:**
  - A beam of alpha-particles (helium nuclei) with mass $m = 6.64 \times 10^{-27}\text{ kg}$ and charge $q = 3.2 \times 10^{-19}\text{ C}$.
  - The beam passes through a $90^\circ$ curved region containing a uniform vertical magnetic field of magnitude $B = 0.050\text{ T}$ (ref. Figure 11.10).
- **Find:**
  - **(a)** The required direction of the magnetic field $\vec{B}$.
  - **(b)** The time $t$ needed for the alpha-particles to traverse the $90^\circ$ magnetic field region.

[Diagram: Top-down schematic of an evacuated pipe bending $90^\circ$ from pointing upward to pointing left, enclosed at the bend by a blue square labeled "Region with uniform vertical magnetic field". An orange dashed line labeled "$\alpha$-particle beam" enters from the bottom moving upward (green arrow $\vec{v}$), follows a quarter-circle arc of radius $r$ (marked from the lower-left center of curvature), and exits to the left moving leftward (green arrow $\vec{v}$).]

*(Original slide footer: 26)*

---

## Slide 26: Ladet partikel i et magnetfelt

**Solution** *(to Beam Deflector example)*

- **a.** [Diagram: Right-hand rule reference graphic (same illustration as Slide 10: thumb pointing up labeled $v$, index finger pointing left labeled $B$, middle finger pointing out of the page labeled $F = v \times B$). Applying the right-hand rule to the beam deflector geometry: with $\vec{v}$ entering upward and centripetal force $\vec{F}$ pointing left toward the center of curvature for positive $q$, $\vec{B}$ must point downward / into the plane of the bend (wait: let's check $\hat{y} \times (-\hat{z}) = -\hat{x}$? No! $\hat{y} \times \hat{z} = +\hat{x}$ (right), so $\hat{y} \times (-\hat{z}) = -\hat{x}$ (left) — thus $\vec{B}$ points **into the page / vertically downward**!).]

> **[Direction Check Note]**
> For an $\alpha$-particle ($q > 0$) entering in the $+\hat{y}$ direction (upward in the figure) and requiring a force $\vec{F} = q\vec{v} \times \vec{B}$ in the $-\hat{x}$ direction (leftward in the figure), we need $\hat{y} \times \hat{B} = -\hat{x} \implies \hat{B} = -\hat{z}$ (into the page / vertically downward). The slide displays the generic right-hand-rule illustration from Slide 10 without explicitly writing the direction in text.

- **b.** The full cyclotron period $T$ of circular motion is:

$$T = \frac{2\pi m}{qB} = \frac{2\pi (6.64 \times 10^{-27}\text{ kg})}{(3.2 \times 10^{-19}\text{ C})(0.050\text{ T})} = 2.6 \times 10^{-6}\text{ s}$$

Since the $90^\circ$ bend corresponds to one quarter of a full circle, the transit time is:

$$t = 0.25 \times 2.61 \times 10^{-6}\text{ s} = 6.5 \times 10^{-7}\text{ s}$$

*(Original slide footer: 27)*

---

## Slide 27: Hvad skal jeg lære i dag?

- Tegne og fortolke magnetiske felter fra magneter
- Udregne den magnetiske kraft på en ladet partikel og beskrive partikelbanen i et uniformt magnetfelt
- Udregne størrelse og angive retning af den magnetiske kraft på en strømførende ledning
- Udregne størrelse og retning af magnetisk kraft og kraftmoment på en magnetisk dipol

*(Original slide footer: 28)*

---

## Slide 28: Magnetisk kraft på en ledning

I en strømførende ledning bevæger elektronerne sig i gennemsnit med farten

$$v_{\text{d}} = \frac{I}{neA}$$

Er ledningen placeret i et magnetfelt, er kraften på en enkelt elektron

$$\vec{F} = q\vec{v}_{\text{d}} \times \vec{B}$$

Mens den totale kraft på samtlige $N = nAL$ elektroner i ledningen med længde $L$ er

$$\vec{F} = I\vec{L} \times \vec{B}$$

hvor $\vec{L}$ peger i strømmens retning

*(Original slide footer: 29)*

---

## Slide 29: Magnetisk kraft på en ledning

**Example: Balancing the Gravitational and Magnetic Forces on a Current-Carrying Wire**

- **Given:**
  - Horizontal wire of length $l = 50\text{ cm} = 0.50\text{ m}$ and mass $m = 10\text{ g} = 0.010\text{ kg}$, suspended horizontally by two flexible vertical leads (ref. Figure 11.13).
  - Constant uniform magnetic field of magnitude $B = 0.50\text{ T}$, directed into the page ($\times$).
- **Find:** The magnitude and direction of the current $I$ required so that the tension in the supporting leads becomes zero.

[Diagram: Two side-by-side figures:
- **Left (Setup):** A horizontal cylindrical wire of length $50\text{ cm}$ hangs from two vertical leads connected to a variable voltage source at the top, immersed in a uniform magnetic field $\vec{B}$ directed into the page (grid of blue $\times$ marks).
- **Right (Free-body diagram of the wire):** Shows two upward tension vectors $\vec{T}$ at the left and right ends, an upward magnetic force $\vec{F}_m$ at the center, a downward gravitational force $m\vec{g}$ at the center, and a rightward arrow along the wire indicating current $I$ to the right (since $\vec{I} \times \vec{B} = (+\hat{x}) \times (-\hat{z}) = +\hat{y}$, upward).]

*(Original slide footer: 30)*

---

## Slide 30: Magnetisk kraft på en ledning

**Solution** *(to Balancing the Gravitational and Magnetic Forces on a Current-Carrying Wire)*

Setting the upward magnetic force equal to the downward weight of the wire (zero tension):

$$mg = IlB$$

Solving for $I$:

$$I = \frac{mg}{lB} = \frac{(0.010\text{ kg})(9.8\text{ m/s}^2)}{(0.50\text{ m})(0.50\text{ T})} = 0.39\text{ A}$$

*(Direction: to the right, as indicated in the FBD on Slide 29.)*

*(Original slide footer: 31)*

---

## Slide 31: Magnetisk kraft på en magnetisk dipol

En strømkreds, bestående af fire ledningssegmenter, mærker summen af kræfterne på hver af de fire dele

[Diagram: Two views of a rectangular current loop (side lengths $a$ and $b$, carrying current $I$) tilted in a uniform horizontal magnetic field $\vec{B}$ directed along $+y$:
- **Left (3D perspective view):** Right-handed axes with $z$ upward, $y$ to the right, $x$ out-and-down-left. Uniform blue $\vec{B}$ arrows point in the $+y$-direction. The rectangular loop of sides $a$ (slanted at angle $\theta$ from the vertical $z$-axis) and $b$ (parallel to the $x$-axis) carries current $I$ (red arrows along the four segments: along $+x$ on top segment 2, down-right on front slanted segment 1, along $-x$ on bottom segment 4, up-left on back slanted segment 3). An orange unit normal vector $\hat{n}$ points perpendicular to the loop face (in the $yz$-plane, tilted upward from $+y$). Red magnetic force vectors are drawn on each side: $\vec{F}_1$ along $+x$ (front side), $\vec{F}_2$ along $+z$ (top side), $\vec{F}_3$ along $-x$ (back side), and $\vec{F}_4$ along $-z$ (bottom side).
- **Right (Side / cross-section view in the $yz$-plane, looking along $-x$):** Axes show $z$ upward and $y$ to the right. The loop appears as a tilted segment of total length $a$, inclined at angle $\theta$ from the vertical. A pivot point $O$ divides the side $a$ into an upper segment of length $x$ and a lower segment of length $(a - x)$. At the top end, current points out of the page ($\odot$), $\vec{B}$ points right ($+y$), and force $\vec{F}_2$ points vertically upward ($+z$). At the bottom end, current points into the page ($\otimes$), $\vec{B}$ points right ($+y$), and force $\vec{F}_4$ points vertically downward ($-z$). From $O$, the orange normal vector $\hat{n}$ makes an angle $\theta$ above the horizontal $\vec{B}$ vector.]

*(Original slide footer: 32)*

---

## Slide 32: Magnetisk kraft på en magnetisk dipol

Kræfterne har følgende størrelse (brug $\vec{F} = I\vec{L} \times \vec{B}$)

$$\vec{F}_1 = IaB\sin(90^\circ - \theta)\,\hat{x} = IaB\cos(\theta)\,\hat{x}$$

$$\vec{F}_2 = IbB\,\hat{z}$$

$$\vec{F}_3 = -IaB\sin(90^\circ + \theta)\,\hat{x} = -IaB\cos(\theta)\,\hat{x}$$

$$\vec{F}_4 = -IbB\,\hat{z}$$

Og summen af kræfterne er altså

$$\vec{F} = \sum_i \vec{F}_i = \vec{F}_1 + \vec{F}_2 + \vec{F}_3 + \vec{F}_4 = 0$$

*(Original slide footer: 33)*

---

## Slide 33: Vevox Question — Kraftmoment omkring rotationsaksen O

*(Vevox Question slide — ID: 193-274-526)*

**Hvilke(n) kræfter giver anledning til et kraftmoment omkring rotationsaksen O?**

- $F_1$ (`0%`)
- $F_2$ (`0%`)
- $F_3$ (`0%`)
- $F_4$ (`0%`)
- Ingen (`0%`)

[Diagram: Same 3D rectangular current loop figure as the left diagram of Slide 31, showing axes $x, y, z$, magnetic field $\vec{B}$ along $+y$, loop dimensions $a, b$, tilt angle $\theta$, normal $\hat{n}$, current $I$, and forces $\vec{F}_1, \vec{F}_2, \vec{F}_3, \vec{F}_4$.]

*(Note: No answer is marked on the slide. As shown on Slide 35, $\vec{F}_2$ and $\vec{F}_4$ produce the net torque about axis $O$, while torques from $\vec{F}_1$ and $\vec{F}_3$ cancel.)*

*(Original slide footer: 34)*

---

## Slide 34: Vevox Results — Kraftmoment omkring rotationsaksen O

*(Vevox Results slide — ID: 193-274-526; identical question, options, `0%` placeholder bars, and 3D loop diagram as Slide 33.)*

*(Original slide footer: 35)*

---

## Slide 35: Magnetisk kraftmoment på en magnetisk dipol

Kræfterne giver dog anledning til et endeligt kraftmoment

$$\vec{\tau} = \sum_i \vec{\tau}_i = \vec{\tau}_1 + \vec{\tau}_2 + \vec{\tau}_3 + \vec{\tau}_4$$

Kraftmomenterne fra $F_1$ og $F_3$ vil være lige store og modsatrettede

$$\vec{\tau}_2 = F_2 x \sin\theta\,\hat{x}$$

$$\vec{\tau}_4 = -F_4 (a - x)\sin\theta\,\hat{x}$$

Indsættes udtrykkene for $F_2$ og $F_4$ fås kraftmomentet for en strømkreds med arealet $A$

$$\vec{\tau} = -IAB\sin\theta\,\hat{x}$$

> **[Formula Verification Note]**
> There is a sign typo on the slide in the intermediate expression for $\vec{\tau}_2$. From the right-hand geometry on Slide 31 (pivot $O$, $\vec{r}_2 = -x\sin\theta\,\hat{y} + x\cos\theta\,\hat{z}$, $\vec{F}_2 = +F_2\hat{z}$), both $\vec{F}_2$ and $\vec{F}_4$ tend to rotate the loop clockwise in the $yz$-plane (along $-\hat{x}$):
> $$\vec{\tau}_2 = \vec{r}_2 \times \vec{F}_2 = -F_2 x \sin\theta\,\hat{x}, \qquad \vec{\tau}_4 = \vec{r}_4 \times \vec{F}_4 = -F_4(a - x)\sin\theta\,\hat{x}$$
> Summing these with $F_2 = F_4 = IbB$ cancels $x$ and gives the correct final expression shown on the slide:
> $$\vec{\tau} = \vec{\tau}_2 + \vec{\tau}_4 = -IbB\bigl(x + (a - x)\bigr)\sin\theta\,\hat{x} = -IabB\sin\theta\,\hat{x} = -IAB\sin\theta\,\hat{x}$$

*(Original slide footer: 36)*

---

## Slide 36: Magnetisk kraftmoment på en magnetisk dipol

En lukket strømkreds (current loop) kaldes også en **magnetisk dipol** og størrelsen af strømmen gange arealet kaldes det magnetiske dipol moment $\mu$

$$\vec{\mu} = NIA\hat{n}$$

Hvor vi har introduceret muligheden for, at kredsen har $N$ vindinger. Dette lader os omskrive kraftmomentet til

$$\vec{\tau} = \vec{\mu} \times \vec{B}$$

Desuden har en magnetisk dipol energien

$$U = -\vec{\mu} \cdot \vec{B} = -\mu B\cos\phi$$

*(Original slide footer: 37)*

---

## Slide 37: Regneeksempel med magnetisk dipol

**Example: Forces and Torques on Current-Carrying Loops**

- **Given:**
  - Circular current loop ($N = 1$) of radius $r = 2.0\text{ cm} = 0.02\text{ m}$ carrying current $I = 2.0\text{ mA} = 2.0 \times 10^{-3}\text{ A}$.
  - Uniform magnetic field of magnitude $B = 0.50\text{ T}$, oriented at an angle $\theta = 30^\circ$ to the dipole moment $\vec{\mu}$.
- **Find:**
  - **(a)** The magnitude of the magnetic dipole moment $\mu$.
  - **(b)** The magnitude of the torque $\tau$ and the magnetic potential energy $U$.

*(Original slide footer: 38)*

---

## Slide 38: Regneeksempel med magnetisk dipol

**Solution** *(to Forces and Torques on Current-Carrying Loops)*

- **a.** With circular area $A = \pi r^2$, the magnetic dipole moment is:

$$\mu = IA = (2.0 \times 10^{-3}\text{ A})\bigl(\pi(0.02\text{ m})^2\bigr) = 2.5 \times 10^{-6}\text{ A}\cdot\text{m}^2$$

- **b.** Torque and potential energy:

$$\tau = \vec{\mu} \times \vec{B} = \mu B\sin\theta = (2.5 \times 10^{-6}\text{ A}\cdot\text{m}^2)(0.50\text{ T})\sin(30^\circ) = 6.3 \times 10^{-7}\text{ N}\cdot\text{m}$$

$$U = -\vec{\mu} \cdot \vec{B} = -\mu B\cos\theta = -(2.5 \times 10^{-6}\text{ A}\cdot\text{m}^2)(0.50\text{ T})\cos(30^\circ) = -1.1 \times 10^{-6}\text{ J}$$

> **[Formula Verification Note]**
> In part (b), the slide writes the scalar magnitude $\tau = \vec{\mu} \times \vec{B} = \mu B\sin\theta$, omitting magnitude bars around the vector cross product. Strictly, the vector torque is $\vec{\tau} = \vec{\mu} \times \vec{B}$ and its magnitude is $\tau = |\vec{\mu} \times \vec{B}| = \mu B\sin\theta$. The numerical result $6.3 \times 10^{-7}\text{ N}\cdot\text{m}$ is correct.

*(Original slide footer: 39)*

---

## Slide 39: Hvad skal jeg lære i dag?

- Tegne og fortolke magnetiske felter fra magneter
- Udregne den magnetiske kraft på en ladet partikel og beskrive partikelbanen i et uniformt magnetfelt
- Udregne størrelse og angive retning af den magnetiske kraft på en strømførende ledning
- Udregne størrelse og retning af magnetisk kraft og kraftmoment på en magnetisk dipol

*(Original slide footer: 40)*

---

## Slide 40: Vevox Question — Hvad er lige nu mest uklart?

*(Vevox Question slide — ID: 193-274-526)*

**Hvad er lige nu mest uklart?**

- Fortolkningen af magnetiske feltlinjer (`0%`)
- Den magnetiske kraft på en ladet partikel ($F = qv \times B$) (`0%`)
- Den magnetiske kraft på en strømførende ledning ($F = IL \times B$) (`0%`)
- Kraftmoment på magnetisk dipol $\tau = \mu \times B$ (`0%`)

*(Original slide footer: 41)*

---

## Slide 41: Vevox Preparing Results — Hvad er lige nu mest uklart?

*(Vevox Preparing Results slide — ID: 193-274-526; identical poll and `0%` placeholder bars as Slide 40.)*

*(Original slide footer: 42)*

---

## Slide 42: Ligninger

*(Summary of Week 9 equations — Magnetic Forces and Fields)*

| Quantity / Law | Equation |
| --- | --- |
| Force on a charge in a magnetic field | $\vec{F} = q\vec{v} \times \vec{B}$ |
| Magnitude of magnetic force | $F = qvB\sin\theta$ |
| Radius of a particle's path in a magnetic field | $r = \dfrac{mv}{qB}$ |
| Period of a particle's motion in a magnetic field | $T = \dfrac{2\pi m}{qB}$ |
| Force on a current-carrying wire in a uniform magnetic field | $\vec{F} = I\vec{l} \times \vec{B}$ |
| Magnetic dipole moment | $\vec{\mu} = NIA\hat{n}$ |
| Torque on a current loop | $\vec{\tau} = \vec{\mu} \times \vec{B}$ |
| Energy of a magnetic dipole | $U = -\vec{\mu} \cdot \vec{B}$ |

*(Original slide footer: 43)*

---

## Slide 43: Ligninger

*(Summary of Week 8 equations — Electrical Current, Resistance, and Power)*

| Quantity / Law | Equation |
| --- | --- |
| Average electrical current | $I_{\text{ave}} = \dfrac{\Delta Q}{\Delta t}$ |
| Definition of an ampere | $1\text{ A} = 1\text{ C/s}$ |
| Electrical current | $I = \dfrac{dQ}{dt}$ |
| Drift velocity | $v_d = \dfrac{I}{nqA}$ |
| Current density | $I = \displaystyle\iint_{\text{area}} \vec{J} \cdot d\vec{A}$ |
| Resistivity | $\rho = \dfrac{E}{J}$ |
| Common expression of Ohm's law | $V = IR$ |
| Resistivity as a function of temperature | $\rho = \rho_0 \bigl[1 + \alpha(T - T_0)\bigr]$ |
| Definition of resistance | $R \equiv \dfrac{V}{I}$ |
| Resistance of a cylinder of material | $R = \rho \dfrac{L}{A}$ |
| Temperature dependence of resistance | $R = R_0 (1 + \alpha\Delta T)$ |
| Electric power | $P = IV$ |
| Power dissipated by a resistor | $P = I^2 R = \dfrac{V^2}{R}$ |

*(Original slide footer: 44)*

---

## Slide 44: Ligninger

*(Summary of Week 7 equations — Electrostatics)*

| Quantity / Law | Equation |
| --- | --- |
| Coulomb's law | $\vec{F}_{12}(r) = \dfrac{1}{4\pi\varepsilon_0} \dfrac{q_1 q_2}{r_{12}^2} \hat{r}_{12}$ |
| Superposition of electric forces | $\vec{F}(r) = \dfrac{1}{4\pi\varepsilon_0} Q \displaystyle\sum_{i=1}^{N} \dfrac{q_i}{r_i^2} \hat{r}_i$ |
| Electric force due to an electric field | $\vec{F} = Q\vec{E}$ |
| Electric field at point $P$ | $\vec{E}(P) \equiv \dfrac{1}{4\pi\varepsilon_0} \displaystyle\sum_{i=1}^{N} \dfrac{q_i}{r_i^2} \hat{r}_i$ |
| Field of an infinite wire | $\vec{E}(z) = \dfrac{1}{4\pi\varepsilon_0} \dfrac{2\lambda}{z} \hat{k}$ |
| Field of an infinite plane | $\vec{E} = \dfrac{\sigma}{2\varepsilon_0} \hat{k}$ |
| Potential energy of a two-charge system | $U(r) = k\dfrac{qQ}{r}$ |
| Work done to assemble a system of charges | $W_{12\dots N} = \dfrac{k}{2} \displaystyle\sum_i^N \sum_j^N \dfrac{q_i q_j}{r_{ij}} \text{ for } i \neq j$ |

*(Original slide footer: 45)*
