---
title: "E26 Lecture 11: Elektromagneter og Induktion (Electromagnets and Induction)"
source: "Slides/E26__11__elektromagneter_og_induktion__10060__alec-1.pdf"
category: "slides/fall"
language: "Danish (with English textbook excerpts from OpenStax University Physics Vol. 2)"
pages: 41
topics: ["Biot-Savart law", "magnetic field of a circular current loop", "solenoid", "toroid", "magnetic susceptibility", "paramagnetism", "diamagnetism", "ferromagnetism", "electromotive force (emf)", "magnetic flux", "Faraday's law", "Lenz's law", "equation sheet"]
---

# E26 Lecture 11: Elektromagneter og Induktion

- **Course:** 10060 Fysik (PG), DTU (Danmarks Tekniske Universitet)
- **Lecturer:** Alexander Simon Thrysøe
- **Week:** Uge 11 | Elektromagnetisme
- **Vevox session ID:** 158-738-026

> **Note on handwritten notes:** This deck contains no handwritten instructor annotations. Every Vevox question/results slide shows 0% for all options, and no correct answer is marked on the slides. Where an expected answer can be found from the lecture content, it is added as a clearly labelled *editorial note* and is not part of the source.

---

## Slide 1: Cover

*(Title / Cover slide: DTU logo on purple background, no other content)*

---

## Slide 2: Elektromagneter og Induktion

**Uge 11 | Elektromagnetisme**

# Elektromagneter og Induktion

Alexander Simon Thrysøe | Danmarks Tekniske Universitet

---

## Slide 3: Join the Vevox session

- Go to **vevox.app**
- Enter the session ID: **158-738-026**
- Or scan the QR code

[Diagram: QR code linking to the Vevox session.]

---

## Slide 4: Hvad lærte jeg sidst?

Magnetisk kraft på punktladning (Lorentz kraften)

$$\vec{F} = q\vec{v}\times\vec{B}$$

Magnetisk kraft på strømførende ledning

$$\vec{F} = I\vec{l}\times\vec{B}$$

Magnetisk felt fra strømførende ledning (Biot-Savarts lov)

$$\vec{B} = \int_{\text{ledning}} \frac{\mu_0}{4\pi}\,\frac{I\,d\vec{l}\times\hat{r}}{r^2}$$

Styrken af magnetisk felt omkring lang, tynd strømførende ledning

$$B = \frac{\mu_0 I}{2\pi R}$$

---

## Slide 5: Hvad skal jeg lære i dag?

- Beregne retningen og størrelsen af magnetfeltet fra en spole fra Biot-Savarts lov
- Forstå betydningen af magnetisk susceptibilitet og karakterisere materialer som paramagnetiske, diamagnetiske og ferromagnetiske
- Anvende Faradays lov til at bestemme størrelsen af den elektromotoriske kraft fra induktion
- Anvende Lenz's lov til at bestemme retningen af strømmen fra den elektromotoriske kraft fra induktion

---

## Slide 6: Magnetfelt fra lang, tynd strømførende ledning

Magnetisk felt fra strømførende ledning (Biot-Savarts lov)

$$\vec{B} = \int_{\text{ledning}} \frac{\mu_0}{4\pi}\,\frac{I\,d\vec{l}\times\hat{r}}{r^2}$$

Styrken af magnetisk felt omkring lang, tyng strømførende ledning *(sic: "tyng" = "tynd")*

$$B = \frac{\mu_0 I}{2\pi R}$$

[Diagram: Right-hand rule. A long horizontal grey wire carries current $I$ to the right (red arrow). A right hand grips the wire with the thumb pointing along $I$ (to the right) and fingers curling around the wire. To the right, four sets of concentric blue circles (labelled $\vec{B}$) surround the wire in planes perpendicular to it. Arrowheads show the field circulating around the wire in the direction of the curled fingers (downward on the front side of each circle).]

---

## Slide 7: I hvilken retning peger magnetfeltet i midten af et cirkulært loop? (Vevox – Question slide)

**Spørgsmål:** I hvilken retning peger magnetfeltet i midten af et cirkulært loop?

[Diagram: A red circular wire loop in the plane of the page. Current $I$ comes in on the upper lead from the right (arrow pointing left) and leaves on the lower lead (arrow pointing right). Arrows on the loop: the top points left, the left side points down, and the bottom points right, so the current runs **counterclockwise** as seen by the viewer. The possible answers are drawn in the centre: four blue arrows (up, down, left, right), a dot-in-circle symbol $\odot$ (out of the page) and a cross-in-circle symbol $\otimes$ (into the page).]

Answer options (as shown graphically): op (↑), ned (↓), venstre (←), højre (→), ud af papiret ($\odot$), ind i papiret ($\otimes$).

> *Editorial note (not on slide):* By the right-hand rule on Slide 10, a counterclockwise current gives a field at the centre that points **out of the page ($\odot$)**.

---

## Slide 8: I hvilken retning peger magnetfeltet i midten af et cirkulært loop? (Vevox – Results slide)

Same question and diagram as Slide 7 (results slide). No results or correct answer are shown.

---

## Slide 9: Magnetfelt fra et cirkulært loop

Magnetfeltstyrken langs aksen igennem centrum af loop'et kan regnes ved Biot-Savarts lov

$$B = \frac{\mu_0}{4\pi} I \int_{\text{ledning}} \frac{\cos\theta}{r^2}\,dl$$

hvor vi skriver $dl = R\,d\phi$

$$\cos\theta = R/\sqrt{R^2 + y^2} \qquad \text{og} \qquad r^2 = R^2 + y^2$$

så

$$B = \frac{\mu_0}{4\pi} I \int_0^{2\pi} \frac{R^2}{(R^2 + y^2)^{3/2}}\,d\phi = \frac{\mu_0 I}{2}\,\frac{R^2}{(R^2 + y^2)^{3/2}}$$

[Diagram: 3D axes $x$, $y$, $z$ with origin $O$ at the centre of a circular grey loop of radius $R$ in the $xz$-plane. Leads run out along the $x$-axis with current $I$ (red arrows). At the top of the loop a current element $d\vec{l}$ (teal arrow, pointing in the $-x$ direction); at the bottom an opposite element $d\vec{l}'$. Point $P$ lies on the $y$-axis (the loop's axis). Black vectors $\hat{r}$ run from each current element to $P$. At $P$, $d\vec{B}$ (from the top element) points up and to the right at angle $\theta$ above the $y$-axis, and $d\vec{B}'$ (from the bottom element) points down at angle $\theta$ below it. The perpendicular components cancel and the $y$-components ($\propto \cos\theta$) add. The angle $\theta$ is also marked at the top element, between the $z$-axis and $\hat{r}$.]

---

## Slide 10: Magnetfelt fra et cirkulært loop

Magnetfeltstyrken langs aksen igennem centrum af loop'et er

$$B = \frac{\mu_0 I}{2}\,\frac{R^2}{(R^2 + y^2)^{3/2}}$$

og føres fingrene i strømmens retning, peger tommelfingeren i magnetfeltets retning

I centrum af loop'et ($y = 0$) er magnetfeltstyrken størst

$$B = \frac{\mu_0 I}{2R}$$

[Diagram: Same loop geometry as Slide 9 ($x$, $y$, $z$ axes, $d\vec{l}$, $d\vec{l}'$, $\hat{r}$, $P$, $d\vec{B}$, $d\vec{B}'$, angles $\theta$). A cartoon "thumbs-sideways" hand emoji is placed over the loop: the fingers curl in the direction of the current and the thumb points along the $+y$ axis toward $P$, showing the direction of $\vec{B}$ on the axis.]

---

## Slide 11: Hvordan kan vi øge magnetfeltet i en spole bestående af mange cirkulære loops? (Vevox – Question slide)

**Spørgsmål:** Hvordan kan vi øge magnetfeltet i en spole bestående af mange cirkulære loops?

| Option | Votes |
|---|---|
| Øge antallet af vindinger $N$ | 0% |
| Øge længden af spolen $L$ | 0% |
| Øge strømmen igennem spolen $I$ | 0% |
| Øge radius i spolen $R$ | 0% |

[Diagram: A horizontal grey helical coil (solenoid). A brace above it marks its length $L$, and a brace on the right marks its diameter $2R$. Red arrows at both lead ends show the current direction (both leads point up and to the left).]

> *Editorial note (not on slide):* From Slide 13, $B = \frac{N}{L}\mu_0 I$, so $B$ increases when you **increase $N$** or **increase $I$**. Increasing $L$ lowers $B$. For a long solenoid, $B$ does not depend on $R$.

---

## Slide 12: Hvordan kan vi øge magnetfeltet i en spole bestående af mange cirkulære loops? (Vevox – Results slide)

Same question, options and diagram as Slide 11. All options show 0%, and no correct answer is marked.

| Option | Votes |
|---|---|
| Øge antallet af vindinger $N$ | 0% |
| Øge længden af spolen $L$ | 0% |
| Øge strømmen igennem spolen $I$ | 0% |
| Øge radius i spolen $R$ | 0% |

---

## Slide 13: Magnetfelt i spole (solenoide)

Magnetfeltstyrken i en spole med strømmen $I$, længden $L$ og med $N$ vindinger er givet ved

$$B = \frac{\mu_0 I N}{2L}\left(\sin\theta_2 - \sin\theta_1\right)$$

For en uendelig lang, tyng *(sic: "tynd")* spole, $R \ll L \to \infty$, fås magnetfeltet i spolen til

$$B = \frac{N}{L}\mu_0 I = n\mu_0 I$$

hvor $n$ betegner vindingstætheden (vindinger pr. længde). Magnetfeltet er nul udenfor spolen

[Diagram, left: A vertical grey helical coil with current $I$ entering at the bottom and leaving at the top (red arrows).]

[Diagram, right: Cross-section of the solenoid along its vertical $y$-axis. The left column of wire cross-sections shows red dots ($\odot$, current out of page) and the right column shows red crosses ($\otimes$, current into page, labelled $I$). The horizontal distance from the axis to the windings is $R$. Point $P$ is at the origin on the axis, with $d\vec{B}$ (blue arrow) pointing up along $+y$. A thin slice $dy$ of windings at height $y$ on the right side is marked. Dashed lines from $P$ to the windings define the angle $\theta$ to a general slice, $\theta_2$ to the top end of the solenoid (above the horizontal) and $\theta_1$ to the bottom end (below the horizontal).]

> **[Formula Verification Note]** The finite-solenoid result $B = \frac{\mu_0 I N}{2L}(\sin\theta_2 - \sin\theta_1)$ matches OpenStax University Physics Vol. 2, Sec. 12.7. Here $\theta_1$ is measured below the horizontal, so it is negative for the lower end. For an infinite solenoid $\theta_2 \to 90^\circ$ and $\theta_1 \to -90^\circ$, which gives $B = \mu_0 n I$, as on the slide.

---

## Slide 14: Magnetfelt i spole (solenoide)

[Diagram, left: A short vertical solenoid (grey windings) with blue magnetic field lines. Inside the solenoid the lines are dense, parallel and point upward. They leave the top end, which is labelled **N**, spread out, loop around both sides (arrows pointing downward on the outside), and re-enter at the bottom end, labelled **S**. This gives a dipole-like pattern.]

[Diagram, right: A rectangular bar magnet (upper half dark grey, lower half light grey) with the same dipole field-line pattern. Lines leave the top (**N**), curve around the sides and return into the bottom (**S**). Inside the magnet the lines run from S to N. This shows that the field of a solenoid looks like the field of a bar magnet.]

---

## Slide 15: Example 12.9 – Magnetic Field Inside a Solenoid (problem statement)

**EXAMPLE 12.9: Magnetic Field Inside a Solenoid**

A solenoid has 300 turns wound around a cylinder of diameter 1.20 cm and length 14.0 cm. If the current through the coils is 0.410 A, what is the magnitude of the magnetic field inside and near the middle of the solenoid?

---

## Slide 16: Example 12.9 – Magnetic Field Inside a Solenoid (solution)

**EXAMPLE 12.9: Magnetic Field Inside a Solenoid**

A solenoid has 300 turns wound around a cylinder of diameter 1.20 cm and length 14.0 cm. If the current through the coils is 0.410 A, what is the magnitude of the magnetic field inside and near the middle of the solenoid?

**Strategy**

We are given the number of turns and the length of the solenoid so we can find the number of turns per unit length. Therefore, the magnetic field inside and near the middle of the solenoid is given by Equation 12.30. Outside the solenoid, the magnetic field is zero.

**Solution**

The number of turns per unit length is

$$n = \frac{300\ \text{turns}}{0.140\ \text{m}} = 2.14\times10^{3}\ \text{turns/m}.$$

The magnetic field produced inside the solenoid is

$$B = \mu_0 n I = (4\pi\times10^{-7}\ \text{T}\cdot\text{m/A})(2.14\times10^{3}\ \text{turns/m})(0.410\ \text{A})$$

$$B = 1.10\times10^{-3}\ \text{T}.$$

**Significance**

This solution is valid only if the length of the solenoid is reasonably large compared with its diameter. This example is a case where this is valid.

> **[Formula Verification Note]** Numerical check: $300/0.140 = 2142.9\ \text{m}^{-1}$, and $4\pi\times10^{-7}\times2142.9\times0.410 = 1.104\times10^{-3}\ \text{T}$. This matches the slide's $1.10\times10^{-3}\ \text{T}$.

---

## Slide 17: Magnetfelt i toroide

Samles en spole i en torus-form (en donut), er omkredsen af spolens midte $L = 2\pi r$ og derved magnetfeltet i spolen

$$B = \frac{N}{2\pi r}\mu_0 I$$

[Diagram, bottom-left: Top view of a toroid centred on point $O$. The inner ring of windings is drawn as blue dots (current out of page) and the outer ring as blue crosses (current into page). An orange dashed circle runs between them, inside the core. Three red points are marked: $P_1$ and $P_3$ lie on the dashed circle inside the toroid, and $P_2$ lies at the edge near the outer windings.]

[Image, right: Photograph of a laboratory toroidal plasma device (a tokamak/stellarator-type experiment). It has blue toroidal-field coils arranged around a central vacuum vessel with a glowing viewport, horizontal copper poloidal coils, and black cables.]

---

## Slide 18: Magnetfelt i spole med en materialekerne

Magnetfeltet fra en spole med en kerne er givet ved

$$B = \underbrace{(1+\chi)\mu_0}_{\mu}\, nI$$

hvor $\chi$ er materialets susceptibilitet

| Paramagnetic Materials | $\chi$ | Diamagnetic Materials | $\chi$ |
|---|---|---|---|
| Aluminum | $2.2\times10^{-5}$ | Bismuth | $-1.7\times10^{-5}$ |
| Calcium | $1.4\times10^{-5}$ | Carbon (diamond) | $-2.2\times10^{-5}$ |
| Chromium | $3.1\times10^{-4}$ | Copper | $-9.7\times10^{-6}$ |
| Magnesium | $1.2\times10^{-5}$ | Lead | $-1.8\times10^{-5}$ |
| Oxygen gas (1 atm) | $1.8\times10^{-6}$ | Mercury | $-2.8\times10^{-5}$ |
| Oxygen liquid (90 K) | $3.5\times10^{-3}$ | Hydrogen gas (1 atm) | $-2.2\times10^{-9}$ |
| Tungsten | $6.8\times10^{-5}$ | Nitrogen gas (1 atm) | $-6.7\times10^{-9}$ |
| Air (1 atm) | $3.6\times10^{-7}$ | Water | $-9.1\times10^{-6}$ |

---

## Slide 19: Magnetisme i materialer

Materialer klassificeres i tre kategorier baseret på deres reaktion på et magnetfelt

- **Paramagnetisme** $(\chi > 0)$
  midlertidig ensretning af magnetiske momenter
- **Diamagnetisme** $(\chi < 0)$
  midlertidig modretning af magnetiske momenter
- **Ferromagnetisme** $(\chi \gg 0)$
  permanent ensretning af magnetiske momenter

[Diagram: Periodic table (groups IA–0 / 1–18, periods 1–7, plus Lanthanide (LRE) and Actinide (ARE) rare-earth rows). Each cell shows the element symbol and its outer electron subshell (1s, 2s, 2p, 3d, 4f, …). The legend colour-codes the magnetic behaviour: **green = Diamagnetic**, **white = Paramagnetic**, **light blue = Ferromagnetic**, **purple = Antiferromagnetic**. Ferromagnetic (blue): Fe, Co, Ni. Antiferromagnetic (purple): Cr. Diamagnetic (green) includes H, He, Be, B, C, N, O*, F, Ne, Si, P, S, Cl, Ar, Cu, Zn, Ga, Ge, As, Se, Br, Kr, Ag, Cd, In, Sn, Sb, Te, I, Xe, Au, Hg, Tl, Pb, Bi, Po, At, Rn (the p-block and the group 11–12 metals). Most other transition metals, alkali/alkaline-earth metals and rare earths are white (paramagnetic). (*Exact cell colours follow the image legend.*)]

---

## Slide 20: Hvad skal jeg lære i dag?

*(Repeat of Slide 5: learning objectives, shown as a transition to the induction part)*

- Beregne retningen og størrelsen af magnetfeltet fra en spole fra Biot-Savarts lov
- Forstå betydningen af magnetisk susceptibilitet og karakterisere materialer som paramagnetiske, diamagnetiske og ferromagnetiske
- Anvende Faradays lov til at bestemme størrelsen af den elektromotoriske kraft fra induktion
- Anvende Lenz's lov til at bestemme retningen af strømmen fra den elektromotoriske kraft fra induktion

---

## Slide 21: Induktion

**Indtil nu:**
- Elektriske felter fra (stationære) elektriske ladningsfordelinger
- Magnetfelter fra konstante elektriske strømme

**Sidste emne (i dag og næste gang):**
- Elektriske felter fra tidsvarierende magnetfelter = induktion

---

## Slide 22: Elektromotorisk kraft

Den elektromotoriske kraft (emf) er det arbejde der udføres pr. ladningsenhed af en kilde, såsom et batteri eller en generator, for at drive elektrisk strøm i en kredsløb

$$\varepsilon = \frac{W}{q}$$

---

## Slide 23: Vevox – Question slide (enhed for elektromotorisk kraft)

*(The slide has no question title. From context (Slides 22 and 25) the question asks for the unit of the electromotive force $\varepsilon$.)*

| Option | Votes |
|---|---|
| joule (J) | 0% |
| newton (N) | 0% |
| volt (V) | 0% |
| tesla (T) | 0% |

> *Editorial note:* Slide 25 gives the answer: emf "har enheden **volt (V)**".

---

## Slide 24: Vevox – Results slide (enhed for elektromotorisk kraft)

Same options as Slide 23. All show 0%, and no answer is marked.

| Option | Votes |
|---|---|
| joule (J) | 0% |
| newton (N) | 0% |
| volt (V) | 0% |
| tesla (T) | 0% |

---

## Slide 25: Elektromotorisk kraft

Den elektromotoriske kraft (emf) er det arbejde der udføres pr. ladningsenhed af en kilde, såsom et batteri eller en generator, for at drive elektrisk strøm i en kredsløb

$$\varepsilon = \frac{W}{q}$$

og har enheden volt (V).

På et batteri er den elektromotoriske kraft den spænding, som måles henover batteriet, når strømkredsen ikke er sluttet.

---

## Slide 26: Magnetisk flux

Den magnetiske flux $\Phi$ er et mål for mængden af magnetiske feltlinjer, der passerer gennem en give *(sic: "given")* overflade

$$\Phi = \int_S \vec{B}\cdot\hat{n}\,dA$$

[Diagram: Three panels with uniform horizontal green field lines $\vec{B}$ pointing right and a flat orange surface patch with normal $\hat{n}$ (red arrow):
1. **Max flux:** the surface is vertical (perpendicular to $\vec{B}$) and $\hat{n}$ is parallel to $\vec{B}$ (a right-angle mark shows $\hat{n}\perp$ surface). All field lines pass through.
2. **Zero flux:** the surface is horizontal (parallel to $\vec{B}$) and $\hat{n}$ points straight up, perpendicular to $\vec{B}$. No field lines pass through.
3. **Flux $= BA\cos\theta$:** the surface is tilted, and $\hat{n}$ makes angle $\theta$ (blue arc) with the field direction.]

---

## Slide 27: Faradays lov

Den inducerede elektromotoriske kraft er den negative ændring i det magnetiske flux pr. tidsenhed. Enhver ændring i det magnetiske felt eller ændring i orienteringen af spolen i forhold til det magnetiske felt inducerer en spænding

$$\varepsilon = -N\frac{d\Phi}{dt}$$

---

## Slide 28: Faradays lov – Example 13.1

**EXAMPLE 13.1: A Square Coil in a Changing Magnetic Field**

The square coil of Figure 13.6 has sides $l = 0.25\ \text{m}$ long and is tightly wound with $N = 200$ turns of wire. The resistance of the coil is $R = 5.0\ \Omega$. The coil is placed in a spatially uniform magnetic field that is directed perpendicular to the face of the coil and whose magnitude is decreasing at a rate $dB/dt = -0.040\ \text{T/s}$. (a) What is the magnitude of the emf induced in the coil? (b) What is the magnitude of the current circulating through the coil?

**Solution**

a. The flux through one turn is

$$\Phi_{\text{m}} = BA = Bl^2,$$

so we can calculate the magnitude of the emf from Faraday's law. The sign of the emf will be discussed in the next section, on Lenz's law:

$$|\varepsilon| = \left|-N\frac{d\Phi_{\text{m}}}{dt}\right| = Nl^2\frac{dB}{dt}$$

$$= (200)(0.25\ \text{m})^2(0.040\ \text{T/s}) = 0.50\ \text{V}.$$

b. The magnitude of the current induced in the coil is

$$I = \frac{\varepsilon}{R} = \frac{0.50\ \text{V}}{5.0\ \Omega} = 0.10\ \text{A}.$$

[Diagram: A flat, horizontal square coil of many tightly wound turns (grey, stacked), with side length $l$ marked by a dimension arrow along the front edge. Uniform vertical blue field lines $\vec{B}$ point straight down through the coil, perpendicular to its face.]

> **[Formula Verification Note]** Strictly, $|\varepsilon| = Nl^2\left|\frac{dB}{dt}\right|$, because $dB/dt = -0.040\ \text{T/s}$ is negative. The textbook puts the magnitude $0.040\ \text{T/s}$ into the numerical step, so the result $0.50\ \text{V}$ is correct ($200\times0.0625\times0.040 = 0.50$).

---

## Slide 29: Lenz's lov

Lenz's lov fortæller om retningen på den inducerede elektromotoriske kraft $\varepsilon$:

Den inducerede elektromotoriske kraft $\varepsilon$ driver strømmen rundt i en spole, så den altid modarbejder ændringen i den magnetiske flux, der forårsager $\varepsilon$.

---

## Slide 30: Hvad sker der når magneter falder gennem et kobberrør? (Vevox – Question slide)

**Spørgsmål:** Hvad sker der når magneter falder gennem et kobberrør?

| Option | Votes |
|---|---|
| De bevæger lige så hurtigt nedad som uden kobberrør | 0% |
| De bevæger sig ud igen ad kobberrørets top | 0% |
| De falder langsommere gennem kobberrøret end uden kobberrør | 0% |
| De bliver hængende i kobberrøret | 0% |

> *Editorial note (not on slide):* By Lenz's law (Slide 29), the falling magnet induces eddy currents in the copper tube. Their magnetic field opposes the change in flux and slows the magnet. The expected answer is **"De falder langsommere gennem kobberrøret end uden kobberrør"**.

---

## Slide 31: Hvad sker der når magneter falder gennem et kobberrør? (Vevox – Results slide)

Same question and options as Slide 30. All show 0%, and no answer is marked.

| Option | Votes |
|---|---|
| De bevæger lige så hurtigt nedad som uden kobberrør | 0% |
| De bevæger sig ud igen ad kobberrørets top | 0% |
| De falder langsommere gennem kobberrøret end uden kobberrør | 0% |
| De bliver hængende i kobberrøret | 0% |

---

## Slide 32: Example 13.2 – A Circular Coil in a Changing Magnetic Field (problem statement)

**EXAMPLE 13.2: A Circular Coil in a Changing Magnetic Field**

A magnetic field $\vec{B}$ is directed outward perpendicular to the plane of a circular coil of radius $r = 0.50\ \text{m}$ (Figure 13.9). The field is cylindrically symmetrical with respect to the center of the coil, and its magnitude decays exponentially according to $B = (1.5T)e^{-(5.0\text{s}^{-1})t}$, where $B$ is in teslas and $t$ is in seconds. (a) Calculate the emf induced in the coil at the times $t_1 = 0$, $t_2 = 5.0\times10^{-2}\ \text{s}$, and $t_3 = 1.0\ \text{s}$. (b) Determine the current in the coil at these three times if its resistance is $10\ \Omega$.

[Diagram: A grey circular coil of radius $r$ (black arrow from centre to rim) sits inside a larger dashed circle that bounds the field region. Evenly spaced blue dots throughout the dashed region show $\vec{B}$ pointing out of the page.]

---

## Slide 33: Example 13.2 – A Circular Coil in a Changing Magnetic Field (solution)

*(The left half repeats the problem statement and figure from Slide 32.)*

**Solution**

a. Since $\vec{B}$ is perpendicular to the plane of the coil, the magnetic flux is given by

$$\Phi_{\text{m}} = B\pi r^2 = (1.5e^{-5.0t}\ \text{T})\pi(0.50\ \text{m})^2$$

$$= 1.2e^{-(5.0\text{s}^{-1})t}\ \text{Wb}.$$

From Faraday's law, the magnitude of the induced emf is

$$\varepsilon = \left|\frac{d\Phi_m}{dt}\right| = \left|\frac{d}{dt}\left(1.2e^{-(5.0\text{s}^{-1})t}\ \text{Wb}\right)\right| = 6.0\,e^{-(5.0\text{s}^{-1})t}\ \text{V}.$$

Since $\vec{B}$ is directed out of the page and is decreasing, the induced current must flow counterclockwise

b. From Ohm's law, the respective currents are

$$I(t_1) = \frac{\varepsilon(t_1)}{R} = \frac{6.0\ \text{V}}{10\ \Omega} = 0.60\ \text{A};$$

$$I(t_2) = \frac{4.7\ \text{V}}{10\ \Omega} = 0.47\ \text{A};$$

and

$$I(t_3) = \frac{0.040\ \text{V}}{10\ \Omega} = 4.0\times10^{-3}\ \text{A}.$$

**Significance**

An emf voltage is created by a changing magnetic flux over time. If we know how the magnetic field varies with time over a constant area, we can take its time derivative to calculate the induced emf.

> **[Formula Verification Note]** Check: $1.5\pi(0.50)^2 = 1.178 \approx 1.2\ \text{Wb}$, so $\varepsilon = 5.0\times1.2\,e^{-5.0t} = 6.0\,e^{-5.0t}\ \text{V}$ (the unrounded value is $5.89\,e^{-5.0t}$). Then $\varepsilon(t_2) = 6.0e^{-0.25} = 4.67 \approx 4.7\ \text{V}$ and $\varepsilon(t_3) = 6.0e^{-5} = 0.0404 \approx 0.040\ \text{V}$, which agree with the slide. The counterclockwise direction follows from Lenz's law: the induced current makes its own field out of the page, which opposes the decrease.

---

## Slide 34: Hvad skal vi repetere om 2 uger?

Link: https://forms.cloud.microsoft/e/RivTnQUwXL

[Diagram: QR code linking to the Microsoft Forms survey for choosing review topics.]

---

## Slide 35: Hvad er lige nu mest uklart? (Vevox – Question slide)

**Spørgsmål:** Hvad er lige nu mest uklart?

| Option | Votes |
|---|---|
| Anvendelse af Biot-Savarts Lov | 0% |
| Materialers magnetiske egenskaber | 0% |
| Faradays lov (størrelsen af induceret strøm) | 0% |
| Lenz's lov (retningen af induceret strøm) | 0% |

*(Feedback poll, so there is no correct answer.)*

---

## Slide 36: Hvad er lige nu mest uklart? (Vevox – Results slide)

| Option | Votes |
|---|---|
| Anvendelse af Biot-Savarts Lov | 0% |
| Materialers magnetiske egenskaber | 0% |
| Faradays lov (størrelsen af induceret strøm) | 0% |
| Lenz's lov (retningen af induceret strøm) | 0% |

---

## Slide 37: Ligninger (this lecture)

| Quantity | Equation |
|---|---|
| Magnetic field of a current loop | $B = \dfrac{\mu_0 I}{2R}$ (at center of loop) |
| Magnetic field strength inside a solenoid | $B = \mu_0 n I$ |
| Magnetic field strength inside a toroid | $B = \dfrac{\mu_0 N I}{2\pi r}$ |
| Magnetic permeability | $\mu = (1+\chi)\mu_0$ |
| Magnetic field of a solenoid filled with paramagnetic material | $B = \mu n I$ |
| Magnetic flux | $\Phi_{\text{m}} = \displaystyle\int_S \vec{B}\cdot\hat{n}\,dA$ |
| Faraday's law | $\varepsilon = -N\dfrac{d\Phi_{\text{m}}}{dt}$ |

---

## Slide 38: Ligninger (magnetic forces & sources)

| Quantity | Equation |
|---|---|
| Drift velocity in crossed electric and magnetic fields | $v_d = \dfrac{E}{B}$ |
| Hall potential | $V = \dfrac{IBl}{neA}$ |
| Hall potential in terms of drift velocity | $V = Blv_d$ |
| Charge-to-mass ratio in a mass spectrometer | $\dfrac{q}{m} = \dfrac{E}{BB_0R}$ |
| Maximum speed of a particle in a cyclotron | $v_{\max} = \dfrac{qBR}{m}$ |
| Permeability of free space | $\mu_0 = 4\pi\times10^{-7}\ \text{T}\cdot\text{m/A}$ |
| Contribution to magnetic field from a current element | $dB = \dfrac{\mu_0}{4\pi}\,\dfrac{I\,dl\sin\theta}{r^2}$ |
| Biot–Savart law | $\vec{B} = \dfrac{\mu_0}{4\pi}\displaystyle\int_{\text{wire}} \dfrac{I\,d\vec{l}\times\hat{r}}{r^2}$ |
| Magnetic field due to a long straight wire | $B = \dfrac{\mu_0 I}{2\pi R}$ |
| Force between two parallel currents | $\dfrac{F}{l} = \dfrac{\mu_0 I_1 I_2}{2\pi r}$ |

---

## Slide 39: Ligninger (magnetic force & dipoles)

| Quantity | Equation |
|---|---|
| Force on a charge in a magnetic field | $\vec{F} = q\vec{v}\times\vec{B}$ |
| Magnitude of magnetic force | $F = qvB\sin\theta$ |
| Radius of a particle's path in a magnetic field | $r = \dfrac{mv}{qB}$ |
| Period of a particle's motion in a magnetic field | $T = \dfrac{2\pi m}{qB}$ |
| Force on a current-carrying wire in a uniform magnetic field | $\vec{F} = I\vec{l}\times\vec{B}$ |
| Magnetic dipole moment | $\vec{\mu} = NIA\hat{n}$ |
| Torque on a current loop | $\vec{\tau} = \vec{\mu}\times\vec{B}$ |
| Energy of a magnetic dipole | $U = -\vec{\mu}\cdot\vec{B}$ |

---

## Slide 40: Ligninger (current & resistance)

| Quantity | Equation |
|---|---|
| Average electrical current | $I_{\text{ave}} = \dfrac{\Delta Q}{\Delta t}$ |
| Definition of an ampere | $1\ \text{A} = 1\ \text{C/s}$ |
| Electrical current | $I = \dfrac{dQ}{dt}$ |
| Drift velocity | $v_d = \dfrac{I}{nqA}$ |
| Current density | $I = \displaystyle\iint_{\text{area}} \vec{J}\cdot d\vec{A}$ |
| Resistivity | $\rho = \dfrac{E}{J}$ |
| Common expression of Ohm's law | $V = IR$ |
| Resistivity as a function of temperature | $\rho = \rho_0\left[1 + \alpha(T - T_0)\right]$ |
| Definition of resistance | $R \equiv \dfrac{V}{I}$ |
| Resistance of a cylinder of material | $R = \rho\dfrac{L}{A}$ |
| Temperature dependence of resistance | $R = R_0(1 + \alpha\Delta T)$ |
| Electric power | $P = IV$ |
| Power dissipated by a resistor | $P = I^2R = \dfrac{V^2}{R}$ |

---

## Slide 41: Ligninger (electrostatics)

| Quantity | Equation |
|---|---|
| Coulomb's law | $\vec{F}_{12}(r) = \dfrac{1}{4\pi\varepsilon_0}\,\dfrac{q_1q_2}{r_{12}^2}\,\hat{r}_{12}$ |
| Superposition of electric forces | $\vec{F}(r) = \dfrac{1}{4\pi\varepsilon_0}Q\displaystyle\sum_{i=1}^{N}\dfrac{q_i}{r_i^2}\hat{r}_i$ |
| Electric force due to an electric field | $\vec{F} = Q\vec{E}$ |
| Electric field at point $P$ | $\vec{E}(P) \equiv \dfrac{1}{4\pi\varepsilon_0}\displaystyle\sum_{i=1}^{N}\dfrac{q_i}{r_i^2}\hat{r}_i$ |
| Field of an infinite wire | $\vec{E}(z) = \dfrac{1}{4\pi\varepsilon_0}\,\dfrac{2\lambda}{z}\hat{k}$ |
| Field of an infinite plane | $\vec{E} = \dfrac{\sigma}{2\varepsilon_0}\hat{k}$ |
| Potential energy of a two-charge system | $U(r) = k\dfrac{qQ}{r}$ |
| Work done to assemble a system of charges | $W_{12\cdots N} = \dfrac{k}{2}\displaystyle\sum_{i}^{N}\sum_{j}^{N}\dfrac{q_iq_j}{r_{ij}}\ \text{for}\ i \neq j$ |
