---
title: "Uge 10 | Elektromagnetisme: Magnetfelter fra Elektriske Strømme"
source: "Slides/E26__10__magnetfeler_fra_elektriske_strømme__10060__alec.pdf"
category: "slides/fall"
language: "da"
pages: 38
topics:
  - "Lorentz force"
  - "Hall effect and Hall probe"
  - "Crossed electric and magnetic fields (velocity selector)"
  - "Mass spectrometry"
  - "Magnetic confinement fusion (tokamak)"
  - "Biot-Savart law"
  - "Magnetic field of a long straight current-carrying wire"
  - "Superposition of magnetic fields from multiple wires"
  - "Magnetic force between parallel current-carrying wires"
---

# Uge 10 | Elektromagnetisme: Magnetfelter fra Elektriske Strømme

- **Course:** 10060 Fysik (PG) — Danmarks Tekniske Universitet (DTU)
- **Semester / Week:** E26, Uge 10
- **Lecturer:** Alexander Simon Thrysøe

---

## Slide 1: Cover Slide

*(Title / Cover slide with DTU logo)*

---

## Slide 2: Magnetfelter fra Elektriske Strømme

**Uge 10 | Elektromagnetisme**

**Magnetfelter fra Elektriske Strømme**

---

## Slide 3: Join the Vevox session

- Go to **vevox.app**
- Enter the session ID: **141-355-478**
- Or scan the QR code

[Diagram: QR code linking to Vevox session ID `141-355-478`.]

---

## Slide 4: Hvad lærte jeg sidst?

- Elektrisk felt
  - Feltlinjer starter/ender på positive/negative elektriske punktladninger
  - Giver anledning til elektrisk kraft $\vec{F}_{\text{E}} = q\vec{E}$
- Magnetisk felt
  - Feltlinjer danner lukkede løkker
  - Giver anledning til magnetisk kraft (Lorentzkraften) $\vec{F}_{\text{B}} = q\vec{v} \times \vec{B}$

---

## Slide 5: I hvilken retning peger kraften fra magnetfeltet på elektronen? *(Vevox Question Slide)*

*(Vevox session ID: 141-355-478 — Question slide)*

[Diagram: A uniform magnetic field $B$ directed into the page, shown as a $4 \times 6$ grid of purple $\otimes$ symbols with label $B$ above the top-right symbol. A blue circle representing an electron labeled $-e$ moves horizontally to the right with a blue velocity arrow labeled $v$. Around the electron are six black directional symbols indicating possible force directions: up ($\uparrow$), down ($\downarrow$), left ($\leftarrow$), right ($\rightarrow$), into the page ($\otimes$, upper-left of the electron), and out of the page ($\odot$, lower-right of the electron).]

---

## Slide 6: I hvilken retning peger kraften fra magnetfeltet på elektronen? *(Vevox Results Slide)*

*(Vevox session ID: 141-355-478 — Results slide; identical diagram to Slide 5, no poll results or marked answer shown.)*

---

## Slide 7: Hvad lærte jeg sidst?

- Elektrisk felt
  - Feltlinjer starter/ender på positive/negative elektriske punktladninger
  - Giver anledning til elektrisk kraft $\vec{F}_{\text{E}} = q\vec{E}$
- Magnetisk felt
  - Feltlinjer danner lukkede løkker
  - Giver anledning til magnetisk kraft (Lorentzkraften) $\vec{F}_{\text{B}} = q\vec{v} \times \vec{B}$
  - I uniformt magnetfelt er den resulterende bevægelse af en ladet partikel cirkulær vinkelret på magnetfeltet med radius $r = mv/qB$
- Magnetisk kraft på strømbærende leder i magnetisk felt $\vec{F}_{\text{B}} = I\vec{l} \times \vec{B}$

---

## Slide 8: Hvad skal jeg lære i dag?

- Beskrive hvordan en Hall sonde virker og lave beregninger med Hall-potentialet
- Kende til andre anvendelser af magnetisme, f.eks. i massespektrometri og fusionsenergi
- Forstå sammenhænget mellem et leders strømstyrke og det resulterende magnetfelt gennem Biot-Savarts lov
- Anvende Biot-Savarts lov til at udregne magnetfeltet fra en tynd lige ledning og derved udregne hvordan to kraften fra to ledninger er på hinanden

---

## Slide 9: Hall-Sonden

- Elektroner bevæger sig med farten $v_{\text{d}}$ i en metallisk leder med bredden $l$ med et magnetisk felt $B$ vinkelret herpå
- En ladningsforskel vil opbygges vinkelret på magnetfeltet, hvilket giver et elektrisk felt $E$
- De to felters kræfter på ladningerne vil ved ligevægt ophæve hinanden

$$eE = ev_{\text{d}}B$$

så $v_{\text{d}} = E/B$.

- Bruges definitionen for elektrisk strøm, $I = nev_{\text{d}}A$ og elektrisk felt $E = V/l$ fås sammenhænget (Hall-potentialet)

$$V = \frac{IBl}{neA}$$

[Diagram: Rectangular metallic conductor slab of vertical width $\ell$ and cross-sectional area $\text{Area } A$ (marked on the right end face). Conventional current $I$ flows from right to left (red arrows), while a negatively charged electron (green circle with `-`) drifts to the right with velocity $\vec{v}_d$ (green arrow). A uniform magnetic field $\vec{B}$ (blue arrow) penetrates perpendicular to the front face into the slab. Positive charges (`+`) accumulate along the top edge and negative charges (`-`) along the bottom edge, establishing a downward Hall electric field $\vec{E}_H$ (red arrow). On the electron, the upward electric force $eE_H$ balances the downward magnetic force $ev_d B$.]

---

## Slide 10: Hall sonde | regneeksempel

Et sølvbånd med et tværsnit på $1{,}0\text{ cm} \times 0{,}20\text{ cm}$ fører en strøm på $100\text{ A}$ fra venstre mod højre. Tætheden af valenselektroner pr. kubikmeter for sølv er $n = 5.9 \cdot 10^{28}\text{ m}^{-3}$. Hall-potentialet mellem kanterne af båndet måles til $V = 7.9 \cdot 10^{-6}\text{ V}$.

Hvad er magnetfeltstyrken $B$?

[Diagram: Horizontal rectangular silver ribbon with cross-sectional dimensions labeled $1.0\text{ cm} \times 0.20\text{ cm}$ (width $1.0\text{ cm}$ from front edge to back edge, thickness $0.20\text{ cm}$). Conventional current $I$ flows from left to right (red arrows). A uniform magnetic field $\vec{B}$ (blue arrow) points vertically upward through the flat face of the strip. Positive charges (`+`) accumulate along the back edge and negative charges (`-`) accumulate along the front edge.]

---

## Slide 11: Bevægelse i orthogonale E- og B-felter

Kun en ladet partikel der bevæger sig med farten

$$v_{\text{d}} = \frac{E}{B}$$

i et magnetisk felt $B$ vinkelret på et elektrisk felt $E$ bliver ikke afbøjet

Dette kan bruges til fart-udvælgere for ladede partikler. Kun partikler med en farten $v = E/B$ vil passere

[Diagram: Velocity selector schematic. A "Source" at the top emits charged particles downward along a vertical dashed trajectory passing through two upper collimating slits and two lower collimating slits. Between the slits sit two vertical parallel plates: the left plate is negatively charged (`-`) and the right plate is positively charged (`+`), creating a uniform horizontal electric field $\vec{E}$ pointing to the left (blue arrows). A uniform magnetic field $\vec{B}$ (blue $\times$ symbols) points into the page throughout the region between the plates.]

---

## Slide 12: Bevægelse i orthogonale E- og B-felter

ladede partikler fra et ukendt stof sendes med farten $v_{\text{d}}$ ind i et uniformt magnetfelt $B$, hvori de afbøjes.

Givet at vi kender partiklernes fart i magnetfeltet $B_0$, samt værdierne af $B, B_0, E$ hvad kan da bestemmes ud fra deres detektionspunkt?

[Diagram: Mass spectrometer schematic combining the velocity selector from Slide 11 with a magnetic deflection chamber below it. Charged particles emerge vertically downward from the bottom slit of the velocity selector (with crossed horizontal $\vec{E}$ pointing left and $\vec{B}$ into the page) into a lower region containing a uniform magnetic field $\vec{B}_0$ directed into the page (blue $\times$ symbols). In $\vec{B}_0$, the particles curve counterclockwise along a semicircular path of radius $R$ (green dashed arc with arrowheads; center of curvature indicated by a black dot and a double-headed radial arrow labeled $R$) and strike a "Particle detector" located to the right of the exit slit.]

---

## Slide 13: Hvad kan man bestemme med anordningen her? *(Vevox Question Slide)*

*(Vevox session ID: 141-355-478 — Question slide)*

- forholdet mellem partiklernes masse og fart — `0%`
- forholdet mellem partiklernes magnetiske moment og ladning — `0%`
- forholdet mellem partiklernes masse og ladning — `0%`
- forholdet mellem partiklernes magnetiske moment og fart — `0%`

[Diagram: Same mass spectrometer schematic as Slide 12 showing "Source", crossed $\vec{E}$ and $\vec{B}$ velocity selector, lower magnetic field $\vec{B}_0$ into the page, semicircular trajectory of radius $R$, and "Particle detector".]

---

## Slide 14: Hvad kan man bestemme med anordningen her? *(Vevox Results Slide)*

*(Vevox session ID: 141-355-478 — Results slide; identical options and diagram to Slide 13, with `0%` shown on all bars.)*

---

## Slide 15: Massespektrometri

Ladede partikler fra et ukendt stof sendes med farten $v_{\text{d}}$ ind i et uniformt magnetfelt $B$, hvori de afbøjes.

Givet at vi kender partiklernes fart i magnetfeltet $B_0$, samt værdierne af $B, B_0, E$, vi kan da bestemme forholdet mellem massen og ladningen

$$\frac{m}{q} = \frac{BB_0R}{E}$$

> **[Formula Verification Note]** In the text on Slides 12 and 15, the first sentence writes "magnetfelt $B$" where the diagram and second sentence distinguish $B$ (magnetic field in the velocity selector, giving $v_{\text{d}} = E/B$) from $B_0$ (uniform magnetic field in the deflection chamber, where $R = \frac{mv_{\text{d}}}{qB_0}$). Combining these yields the verified mass-to-charge ratio $\frac{m}{q} = \frac{BB_0 R}{E}$ (and correspondingly $\frac{q}{m} = \frac{E}{BB_0 R}$ as listed on Slide 38).

[Diagram: Mass spectrum plot of water with vertical axis "Relative intensity (%)" from $0$ to $100$ and horizontal axis "$m/z$" from $10$ to $25$. Labeled ion peaks appear at:
- $m/z = 16$: $^{16}\text{O}^+$ (very low intensity)
- $m/z = 17$: $^{16}\text{O}^1\text{H}^+$ (intensity $\approx 20\%$)
- $m/z = 18$: $^{16}\text{O}^1\text{H}_2^{+\bullet}$ (base peak, $100\%$)
- $m/z = 19$: $^{16}\text{O}^1\text{H}_1{}^2\text{H}_1^{+\bullet}$ (very low intensity)
- $m/z = 20$: $^{18}\text{O}^1\text{H}_2^{+\bullet}$ (very low intensity)]

---

## Slide 16: Fusionsenergi

NORTH – Skandinaviens eneste tokamak står her på DTU i bygning 309

[Diagram: Left: Cutaway 3D illustration of a tokamak reactor labeling the toroidal vacuum "vessel", purple "plasma" torus inside, copper D-shaped "toroidal magnetic field coils", central solenoid "inner poloidal magnetic field coils" (with red directional arrow), horizontal ring "outer poloidal magnetic field coils", "coil current" arrows, red "plasma current" arrow running toroidally around the plasma, green "toroidal magnetic field" lines, and yellow helical "twisted magnetic field" lines. Right: Photograph of the NORTH tokamak at DTU Building 309, showing blue vertical toroidal field coils, copper-wound horizontal outer poloidal field coils, metallic vacuum chamber with bright glowing white/blue plasma visible through a circular viewport, and surrounding cabling.]

---

## Slide 17: Hvad skal jeg lære i dag?

- Beskrive hvordan en Hall sonde virker og lave beregninger med Hall-potentialet
- Kende til andre anvendelser af magnetisme, f.eks. i massespektrometri og fusionsenergi
- Forstå sammenhænget mellem et leders strømstyrke og det resulterende magnetfelt gennem Biot-Savarts lov
- Anvende Biot-Savarts lov til at udregne magnetfeltet fra en tynd lige ledning og derved udregne hvordan to kraften fra to ledninger er på hinanden

---

## Slide 18: Biot-Savarts Lov

For at beregne magnetfeltet $d\vec{B}$ fra en elektrisk strøm $I$ i et linjesegment $d\vec{l}$ bruges Biot-Savarts lov

$$d\vec{B} = \frac{\mu_0}{4\pi} \frac{I \, d\vec{l} \times \hat{r}}{r^2}$$

hvor $\mu_0 = 4\pi \times 10^{-7}\text{ }\frac{\text{T m}}{\text{A}}$ er vakuum permeabiliteten.

[Diagram: Curved wire carrying current $I$ from lower-left to upper-right (indicated by red arrows labeled $I$). A highlighted infinitesimal wire element carries tangent vector $d\vec{l}$ (red arrow). A dashed line of length $r$ connects this segment to a field point at the lower-right, forming angle $\theta$ with $d\vec{l}$. A blue unit vector $\hat{r}$ points along the dashed line from $d\vec{l}$ toward the field point. At the field point, a blue $\times$ labeled $d\vec{B}$ indicates that the magnetic field contribution points into the page.]

---

## Slide 19: Biot-Savarts Lov

For at beregne magnetfeltet $d\vec{B}$ fra en elektrisk strøm $I$ i et linjesegment $d\vec{l}$ bruges Biot-Savarts lov

$$\vec{B} = \int_{\text{ledning}} \frac{\mu_0}{4\pi} \frac{I \, d\vec{l} \times \hat{r}}{r^2}$$

hvor $\mu_0 = 4\pi \times 10^{-7}\text{ }\frac{\text{T m}}{\text{A}}$ er vakuum permeabiliteten.

[Diagram: Same Biot-Savart geometry diagram as Slide 18 showing curved wire with current $I$, segment $d\vec{l}$, unit vector $\hat{r}$, angle $\theta$, distance $r$, and $d\vec{B}$ directed into the page ($\times$).]

---

## Slide 20: Biot-Savarts Lov - løsningsstrategi

$$\vec{B} = \int_{\text{ledning}} \frac{\mu_0}{4\pi} \frac{I \, d\vec{l} \times \hat{r}}{r^2}$$

1. Løs <u>ikke</u> integralet af krydsproduktet direkte, *i stedet*:
2. Find retningen af magnetfeltet i det ønskede punkt med højrehåndsreglen
   a. Tommelfingeren i strømmens retning, pegefingeren peger fra ledningen til punktet, langefingeren peget i magnetfeltets retning, *eller*:
   b. Tommelfingeren i strømmens retning, fold øvrige fingre, som da peget i magnetfeltets retning
3. Brug at størrelsen af krydsproduktet er givet ved produktet gange sinus til vinklen, så

$$B = \int_{\text{ledning}} \frac{\mu_0}{4\pi} \frac{I \sin\theta}{r^2} \, dl$$

---

## Slide 21: Magnetfeltet fra en tyng lang ledning

Vi ønsker at finde magnetfeltet fra en tynd lang ledning i et punkt med en afstand $R$ fra ledningen

---

## Slide 22: Magnetfeltet fra en tyng lang ledning

Vi ønsker at finde magnetfeltet fra en tynd lang ledning i et punkt med en afstand $R$ fra ledningen

[Diagram: Straight horizontal wire carrying current $I$ to the right (red arrow below wire). Field point $P$ lies vertically above point $O$ on the wire at perpendicular distance $R$ (vertical dashed line). An infinitesimal wire element $d\vec{x}$ sits a horizontal distance $x$ to the left of $O$. A dashed segment of length $r$ connects $d\vec{x}$ to $P$, with blue unit vector $\hat{r}$ pointing toward $P$ at angle $\theta$ measured from the positive (rightward) wire direction. Dashed lines from the left and right ends of the wire to $P$ form angles $\theta_1$ (at the left end) and $\theta_2$ (exterior angle at the right end) with the wire axis.]

---

## Slide 23: Hvilken retning peger magnetfeltet i punktet P? *(Vevox Question Slide)*

*(Vevox session ID: 141-355-478 — Question slide)*

- opad — `0%`
- nedad — `0%`
- mod højre — `0%`
- mod venstre — `0%`
- ind i tavlen — `0%`
- ud ad tavlen — `0%`

[Diagram: Same straight-wire geometry diagram as Slide 22 with current $I$ to the right, point $P$ at perpendicular distance $R$ above point $O$, element $d\vec{x}$ at distance $x$ from $O$, unit vector $\hat{r}$, distance $r$, and angles $\theta, \theta_1, \theta_2$.]

---

## Slide 24: Hvilken retning peger magnetfeltet i punktet P? *(Vevox Results Slide)*

*(Vevox session ID: 141-355-478 — Results slide; identical options and diagram to Slide 23, with `0%` shown on all bars.)*

---

## Slide 25: Magnetfeltet fra en tyng lang ledning

Magnetfeltstyrken i punktet beregnes ved

$$B = \frac{\mu_0 I}{4\pi} \int_{-\infty}^{\infty} \frac{\sin\theta}{r^2} \, dx$$

Alle dele af det integrerede udtryk afhænger af $x$ og skrives eksplicit

$$r^2 = x^2 + R^2 \qquad \qquad \sin\theta = R / \sqrt{x^2 + R^2}$$

så

$$B = \frac{\mu_0 I}{4\pi} \int_{-\infty}^{\infty} \frac{R}{(x^2 + R^2)^{\frac{3}{2}}} \, dx = \frac{\mu_0 I}{4\pi} \left[ \frac{1}{R} \frac{x}{(x^2 + R^2)^{\frac{1}{2}}} \right]_{-\infty}^{\infty} = \frac{\mu_0 I}{2\pi R}$$

---

## Slide 26: Magnetfeltet fra en tyng lang ledning

Magnetfeltet fra en tynd lang ledning i et punkt med en afstand $R$ fra ledningen er givet ved

$$B = \frac{\mu_0 I}{2\pi R}$$

i retningen angivet nedenfor

[Diagram: Right-hand grip rule applied to a long horizontal straight wire carrying current $I$ to the right (red arrow). A right hand grasps the wire with the thumb pointing right (along $I$) and fingers curling out of the page above the wire and downward in front of the wire. To the right of the hand, concentric blue circular magnetic field lines labeled $\vec{B}$ surround the wire in vertical planes perpendicular to the wire, with arrows pointing downward in front of the wire and upward behind it (out of the page above, into the page below).]

---

## Slide 27: Magnetfelt fra flere ledninger

### EXAMPLE 12.3 — Calculating Magnetic Field Due to Three Wires

Three wires sit at the corners of a square, all carrying currents of $2\text{ amps}$ into the page as shown in Figure 12.8. Calculate the magnitude of the magnetic field at the other corner of the square, point $P$, if the length of each side of the square is $1\text{ cm}$.

[Diagram: Figure 12.8 — Square outlined with dashed sides of length $1\text{ cm}$. Three corners contain wires with current directed into the page (red $\times$ inside gray circles): $I_1$ at bottom-left, $I_2$ at top-left, and $I_3$ at top-right. The bottom-right corner is marked by a black dot labeled $P$. Caption: "Figure 12.8 Three wires have current flowing into the page. The magnetic field is determined at the fourth corner of the square."]

---

## Slide 28: Hvad er rækkefølgen i løsningsstrategien for denne opgave? *(Vevox Question Slide)*

*(Vevox session ID: 141-355-478 — Question slide; ranking poll)*

- Beregn størrelsen af det samlede magnetfelt
- Beregn magnetfeltets styrke i punktet P for hver enkelt ledning
- Beregn magnetfeltets retning i punktet P for hver enkelt ledning
- Læg de tre magnetfeltsvektorer i punktet P sammen

---

## Slide 29: Hvad er rækkefølgen i løsningsstrategien for denne opgave? *(Vevox Results Slide)*

*(Vevox session ID: 141-355-478 — Results slide; items displayed in correct solution order)*

1. Beregn magnetfeltets retning i punktet P for hver enkelt ledning
2. Beregn magnetfeltets styrke i punktet P for hver enkelt ledning
3. Læg de tre magnetfeltsvektorer i punktet P sammen
4. Beregn størrelsen af det samlede magnetfelt

---

## Slide 30: Magnetfelt fra flere ledninger

### Solution

Wires 1 and 3 both have the same magnitude of magnetic field contribution at point $P$:

$$B_1 = B_3 = \frac{\mu_0 I}{2\pi R} = \frac{(4\pi \times 10^{-7}\text{ T}\cdot\text{m/A})(2\text{ A})}{2\pi(0.01\text{ m})} = 4 \times 10^{-5}\text{ T}.$$

Wire 2 has a longer distance and a magnetic field contribution at point $P$ of:

$$B_2 = \frac{\mu_0 I}{2\pi R} = \frac{(4\pi \times 10^{-7}\text{ T}\cdot\text{m/A})(2\text{ A})}{2\pi(0.01414\text{ m})} = 3 \times 10^{-5}\text{ T}.$$

The vectors for each of these magnetic field contributions are shown.

[Diagram: Same square as Figure 12.8 with currents $I_1$ (bottom-left), $I_2$ (top-left), and $I_3$ (top-right) all directed into the page ($\times$). At bottom-right corner $P$, three blue magnetic field vectors are drawn: $\vec{B}_1$ pointing straight downward ($-y$), $\vec{B}_3$ pointing straight to the left ($-x$), and $\vec{B}_2$ pointing down and to the left at $45^\circ$ below the negative $x$-axis.]

The magnetic field in the $x$-direction has contributions from wire 3 and the $x$-component of wire 2:

$$B_{\text{net } x} = -4 \times 10^{-5}\text{ T} - 2.83 \times 10^{-5}\text{ T}\cos(45^\circ) = -6 \times 10^{-5}\text{ T}.$$

The $y$-component is similarly the contributions from wire 1 and the $y$-component of wire 2:

$$B_{\text{net } y} = -4 \times 10^{-5}\text{ T} - 2.83 \times 10^{-5}\text{ T}\sin(45^\circ) = -6 \times 10^{-5}\text{ T}.$$

Therefore, the net magnetic field is the resultant of these two components:

$$B_{\text{net}} = \sqrt{B_{\text{net } x}^2 + B_{\text{net } y}^2}$$

$$B_{\text{net}} = \sqrt{(-6 \times 10^{-5}\text{ T})^2 + (-6 \times 10^{-5}\text{ T})^2}$$

$$B_{\text{net}} = 8 \times 10^{-5}\text{ T}.$$

---

## Slide 31: Kraften fra en ledning på en anden

Magnetfeltet fra en strømførende ledning vil påvirke en anden strømførende, parallel ledning med en magnetisk kraft.

Kraften på en ledning 2 fra et magnetfelt er $\vec{F}_2 = I\vec{l} \times \vec{B}$ med størrelsen når magnetfeltet er vinkelret på strømmen

$$F_2 = I_2 l B_1$$

Magnetfeltets styrke fra den ledning 1 er $B_1 = \frac{\mu_0 I_1}{2\pi R}$ og således er kraften pr. lændge

$$\frac{F_2}{l} = \frac{\mu_0 I_1 I_2}{2\pi R}$$

[Diagram: Two views of two parallel straight wires separated by distance $r$ carrying currents $I_1$ (left) and $I_2$ (right) in the same direction. Left (3D view): Vertical parallel wires with upward red current arrows $I_1$ and $I_2$; concentric counterclockwise blue magnetic field loops $\vec{B}_1$ lie in a horizontal plane around wire 1 and pass through wire 2. Right (top-down cross-sectional view): Both wires carry current out of the page (red dots in gray circles) separated by distance $r$; a blue counterclockwise circular field line from wire 1 produces an upward tangent vector $\vec{B}_1$ at wire 2, resulting in a red force vector $\vec{F}_2$ on wire 2 pointing left toward wire 1.]

---

## Slide 32: Hvad sker der med parallele ledninger, hvis de har ensrettet strøm? *(Vevox Question Slide)*

*(Vevox session ID: 141-355-478 — Question slide)*

- de frastøder hinanden — `0%`
- de tiltrækker hinanden — `0%`
- de påvirker ikke hinanden — `0%`

---

## Slide 33: Hvad sker der med parallele ledninger, hvis de har ensrettet strøm? *(Vevox Results Slide)*

*(Vevox session ID: 141-355-478 — Results slide; identical options to Slide 32, with `0%` shown on all bars.)*

---

## Slide 34: Kraften fra en ledning på en anden

Magnetfeltet fra en strømførende ledning vil påvirke en anden strømførende, parallel ledning med en magnetisk kraft.

Kraften på en ledning 2 fra et magnetfelt er $\vec{F}_2 = I\vec{l} \times \vec{B}$ med størrelsen når magnetfeltet er vinkelret på strømmen

$$F_2 = I_2 l B_1$$

Magnetfeltets styrke fra den ledning 1 er $B_1 = \frac{\mu_0 I_1}{2\pi R}$ og således er kraften pr. lændge

$$\frac{F_2}{l} = \frac{\mu_0 I_1 I_2}{2\pi R}$$

og er tiltrækkende, hvis de to strømme løber i samme retning

[Diagram: Same 3D and top-down parallel-wire force diagrams as Slide 31 showing $I_1$, $I_2$, separation $r$, magnetic field $\vec{B}_1$, and attractive force $\vec{F}_2$ pointing from wire 2 toward wire 1.]

---

## Slide 35: Hvad skal jeg lære i dag?

- Beskrive hvordan en Hall sonde virker og lave beregninger med Hall-potentialet
- Kende til andre anvendelser af magnetisme, f.eks. i massespektrometri og fusionsenergi
- Forstå sammenhænget mellem et leders strømstyrke og det resulterende magnetfelt gennem Biot-Savarts lov
- Anvende Biot-Savarts lov til at udregne magnetfeltet fra en tynd lige ledning og derved udregne hvordan to kraften fra to ledninger er på hinanden

---

## Slide 36: Hvad er lige nu mest uklart? *(Vevox Question Slide)*

*(Vevox session ID: 141-355-478 — Question slide)*

- Hall-sonden og Hall-potentialet — `0%`
- Anvendelse af Biot-Savarts Lov — `0%`
- Magnetfeltet fra en lang, tynd ledning — `0%`
- Kraften mellem to parallelle ledninger — `0%`

---

## Slide 37: Hvad er lige nu mest uklart? *(Vevox Results Slide)*

*(Vevox session ID: 141-355-478 — Results slide; identical options to Slide 36, with `0%` shown on all bars.)*

---

## Slide 38: Ligninger

| Beskrivelse | Ligning |
| :--- | :--- |
| Drift velocity in crossed electric and magnetic fields | $v_d = \frac{E}{B}$ |
| Hall potential | $V = \frac{IBl}{neA}$ |
| Hall potential in terms of drift velocity | $V = Blv_d$ |
| Charge-to-mass ratio in a mass spectrometer | $\frac{q}{m} = \frac{E}{BB_0 R}$ |
| Maximum speed of a particle in a cyclotron | $v_{\max} = \frac{qBR}{m}$ |
| Permeability of free space | $\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$ |
| Contribution to magnetic field from a current element | $dB = \frac{\mu_0}{4\pi} \frac{I \, dl \sin\theta}{r^2}$ |
| Biot–Savart law | $\vec{B} = \frac{\mu_0}{4\pi} \int_{\text{wire}} \frac{I \, d\vec{l} \times \hat{r}}{r^2}$ |
| Magnetic field due to a long straight wire | $B = \frac{\mu_0 I}{2\pi R}$ |
| Force between two parallel currents | $\frac{F}{l} = \frac{\mu_0 I_1 I_2}{2\pi r}$ |
