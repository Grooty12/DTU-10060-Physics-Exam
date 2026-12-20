---
title: "Uge 12 | Elektromagnetisme: Generatorer og Elektromotorer"
source: "Slides/E26__12__generatorer_og_elektromotorer__10060__sbko-1.pdf"
category: "slides/fall"
language: "da/en"
pages: 50
topics:
  - "Magnetic flux and Faraday's law"
  - "Lenz's law"
  - "Induced electric field"
  - "Motional emf and changing area"
  - "Rotating rod in a magnetic field"
  - "Generators"
  - "Magnetic dipole moment and torque"
  - "Electric motors (Ørsted / stepper, DC motor, induction motor)"
  - "Maxwell's equations"
  - "Electromagnetism equation reference sheets"
---

# Uge 12 | Elektromagnetisme: Generatorer og Elektromotorer

**Course:** 10060 Fysik (PG) — Danmarks Tekniske Universitet (DTU)
**Lecturer:** Søren Bang Korsholm

---

## Slide 1: Cover

*(Title / Cover slide: DTU logo on purple background.)*

---

## Slide 2: Uge 12 | Elektromagnetisme — Generatorer og Elektromotorer

**Uge 12 | Elektromagnetisme**

# Generatorer og Elektromotorer

- **Lecturer:** Søren Bang Korsholm | Danmarks Tekniske Universitet
- **Course:** 10060 Fysik (PG) | generatorer og elektromotorer

---

## Slide 3: Søren Bang Korsholm

- Seniorforsker (sv.t. lektor) i plasmafysik og fusionsenergi siden 2007
- Læste Teknisk Fysik på DTU 1992-1998
- PhD på Risø/DTU Fysik 1998-2002
- PostDoc MIT/Risø 2002-2007
- Primært ansvarsområde: Ansvarlig og projektleder for udviklingen af Collective Thomson Scattering diagnostikken til ITER, DEMO, SPARC, STEP, JT-60SA mv.
- Underviser (10402 og Fysik 1) og vejleder/medvejleder på MSc, BSc, fagprojekter mm
- Formidling om fusionsenergi overfor offentligheden, pressen og gymnasieelever mv

[Diagram: Portrait photo of Søren Bang Korsholm on the left, and institutional/project logos along the bottom: DAN FUSION, FUSIONS ENERGI.DK, BigScience.dk, iter, FUSION FOR ENERGY, EUROfusion.]

---

## Slide 4: Hvad lærte jeg sidst?

Magnetisk flux

$$\Phi = \int \vec{B} \cdot \hat{n}\,\mathrm{d}A$$

Størrelsen af den inducerede elektromotoriske kraft (emf) fra varierende magnetisk flux (Faradays lov)

$$\varepsilon = -N \frac{\mathrm{d}\Phi}{\mathrm{d}t}$$

Den tilsvarende inducerede elektriske strøm kan findes fra Ohms lov

$$I = \frac{\varepsilon}{R}$$

Retningen af strømmen fra Lenz's lov: *Den inducerede strøm vil danne et magnetfelt, der modsætter sig ændringen i det eksterne magnetfelt*

---

## Slide 5: Lenz's lov

Retningen af strømmen fra Lenz's lov: *Den inducerede strøm vil danne et magnetfelt, der modsætter sig ændringen i det eksterne magnetfelt*

[Diagram: Left — A circular conducting loop of radius $r$ situated inside a larger dashed circular region containing a uniform magnetic field $\vec{B}$ directed out of the page (represented by blue dots). Right — A $2 \times 2$ reference table showing the direction of the induced current as a function of the external magnetic field direction $\vec{B}$ (rows: into page $\otimes$, out of page $\odot$) and its time derivative $\frac{\partial \vec{B}}{\partial t}$ (columns: into page $\otimes$, out of page $\odot$).]

| $\vec{B}$ \ $\frac{\partial \vec{B}}{\partial t}$ | $\otimes$ (ind i papiret) | $\odot$ (ud af papiret) |
| :--- | :---: | :---: |
| **$\otimes$ (ind i papiret)** | $\circlearrowleft$ (mod uret / counterclockwise) | $\circlearrowright$ (med uret / clockwise) |
| **$\odot$ (ud af papiret)** | $\circlearrowleft$ (mod uret / counterclockwise) | $\circlearrowright$ (med uret / clockwise) |

*(Note: The table illustrates that the induced current direction depends solely on the direction of $\frac{\partial \vec{B}}{\partial t}$, not on the direction of $\vec{B}$ itself.)*

---

## Slide 6: Hvad skal jeg lære i dag?

- Beregne det inducerede elektriske felt fra en tidsvarierende magnetisk flux
- Kende de tre måder hvorpå den magnetiske flux kan ændres og regne på, hvordan dette anvendes i en generator
- Udregne kraftmomentet på et magnetisk dipol moment og forstå, hvordan dette i praksis kan anvendes i elektromotorer

---

## Slide 7: Induceret elektrisk felt

Vi lærte i elektrostatik at det elektriske felt er konservativt

$$\vec{E} = -\nabla V$$

eller på integralform

$$\oint_{\text{loop}} \vec{E} \cdot d\vec{l} = 0$$

Dette gælder dog kun for elektrostatik, hvor der ikke er et varierende magnetfelt $\frac{d\vec{B}}{dt} = 0$

---

## Slide 8: Induceret elektrisk felt

Når vi har et varierende magnetfelt, $\frac{d\vec{B}}{dt} \neq 0$, gælder

$$\varepsilon = \oint_{\text{loop}} \vec{E} \cdot d\vec{l}$$

og derfor

$$\oint_{\text{loop}} \vec{E} \cdot d\vec{l} = -\frac{d\Phi}{dt}$$

---

## Slide 9: Induceret elektrisk felt

*(Textbook problem excerpt)*

A magnetic field $\vec{B}$ is directed outward perpendicular to the plane of a circular coil of radius $r = 0.50\text{ m}$ (Figure 13.9). The field is cylindrically symmetrical with respect to the center of the coil, and its magnitude decays exponentially according to $B = (1.5\text{ T}) e^{-(5.0\text{ s}^{-1})t}$, where $B$ is in teslas and $t$ is in seconds. (a) Calculate the emf induced in the coil at the times $t_1 = 0$, $t_2 = 5.0 \times 10^{-2}\text{ s}$, and $t_3 = 1.0\text{ s}$. (b) Determine the current in the coil at these three times if its resistance is $10\,\Omega$.

[Diagram: A circular coil of radius $r$ centered inside a larger dashed circular region of magnetic field $\vec{B}$ pointing out of the page (indicated by blue dots).]

---

## Slide 10: Fra sidste gang

**EXAMPLE 13.2 — A Circular Coil in a Changing Magnetic Field**

A magnetic field $\vec{B}$ is directed outward perpendicular to the plane of a circular coil of radius $r = 0.50\text{ m}$ (Figure 13.9). The field is cylindrically symmetrical with respect to the center of the coil, and its magnitude decays exponentially according to $B = (1.5\text{ T}) e^{-(5.0\text{ s}^{-1})t}$, where $B$ is in teslas and $t$ is in seconds. (a) Calculate the emf induced in the coil at the times $t_1 = 0$, $t_2 = 5.0 \times 10^{-2}\text{ s}$, and $t_3 = 1.0\text{ s}$. (b) Determine the current in the coil at these three times if its resistance is $10\,\Omega$.

[Diagram: FIGURE 13.9 A circular coil in a decreasing magnetic field — a circular loop of radius $r$ inside a dashed circle of blue dots representing $\vec{B}$ pointing out of the page.]

**Solution**

a. Since $\vec{B}$ is perpendicular to the plane of the coil, the magnetic flux is given by

$$\Phi_{\mathrm{m}} = B \pi r^2 = (1.5 e^{-5.0 t}\text{ T}) \pi (0.50\text{ m})^2 = 1.2 e^{-(5.0\text{ s}^{-1}) t}\text{ Wb}.$$

From Faraday's law, the magnitude of the induced emf is

$$\varepsilon = \left| \frac{d\Phi_m}{dt} \right| = \left| \frac{d}{dt} \left( 1.2 e^{-(5.0\text{ s}^{-1}) t}\text{ Wb} \right) \right| = 6.0 e^{-(5.0\text{ s}^{-1}) t}\text{ V}.$$

Since $\vec{B}$ is directed out of the page and is decreasing, the induced current must flow counterclockwise when viewed from above so that the magnetic field it produces through the coil also points out of the page. For all three times, the sense of $\varepsilon$ is counterclockwise; its magnitudes are

$$\varepsilon(t_1) = 6.0\text{ V}; \quad \varepsilon(t_2) = 4.7\text{ V}; \quad \varepsilon(t_3) = 0.040\text{ V}.$$

b. From Ohm's law, the respective currents are

$$I(t_1) = \frac{\varepsilon(t_1)}{R} = \frac{6.0\text{ V}}{10\,\Omega} = 0.60\text{ A};$$

$$I(t_2) = \frac{4.7\text{ V}}{10\,\Omega} = 0.47\text{ A};$$

and

$$I(t_3) = \frac{0.040\text{ V}}{10\,\Omega} = 4.0 \times 10^{-3}\text{ A}.$$

**Significance**
An emf voltage is created by a changing magnetic flux over time. If we know how the magnetic field varies with time over a constant area, we can take its time derivative to calculate the induced emf.

---

## Slide 11: Induceret elektrisk felt

**Solution**

The induced electric field in the coil is constant in magnitude over the cylindrical surface, similar to how Ampere's law problems with cylinders are solved. Since $\vec{E}$ is tangent to the coil,

When combined with Equation 13.12, this gives

$$E = \frac{\varepsilon}{2\pi r}.$$

The direction of $\varepsilon$ is counterclockwise, and $\vec{E}$ circulates in the same direction around the coil. The values of $E$ are

$$E(t_1) = \frac{6.0\text{ V}}{2\pi (0.50\text{ m})} = 1.9\text{ V/m};$$

$$E(t_2) = \frac{4.7\text{ V}}{2\pi (0.50\text{ m})} = 1.5\text{ V/m};$$

$$E(t_3) = \frac{0.040\text{ V}}{2\pi (0.50\text{ m})} = 0.013\text{ V/m}.$$

---

## Slide 12: Hvordan kan vi ændre den magnetiske flux?

Magnetisk flux

$$\Phi = \int \vec{B} \cdot \hat{n}\,\mathrm{d}A = \int B \cos\theta\,\mathrm{d}A$$

[Diagram: Two illustrations of changing magnetic flux. Left — A rectangular conducting loop being moved to the left (orange arrow) into a uniform magnetic field $\vec{B}$ directed into the page (blue crosses $\times$), changing the enclosed area inside the field. Right — A rectangular conducting loop rotating about a vertical axis (curved rotation arrow at top) inside a horizontal uniform magnetic field $\vec{B}$ pointing to the right (blue horizontal field lines); the area normal vector $\hat{n}$ (orange arrow) makes an angle $\theta$ with $\vec{B}$.]

---

## Slide 13: Hvordan kan vi ændre den magnetiske flux?

Magnetisk flux

$$\Phi = \int \vec{B} \cdot \hat{n}\,\mathrm{d}A = \int B \cos\theta\,\mathrm{d}A$$

[Diagram: Same as Slide 12, with three black arrows originating from a single point above the right-hand integral and pointing individually to the three quantities that can vary in time to change the magnetic flux: $B$ (magnetic field strength), $\cos\theta$ (orientation angle $\theta$), and $\mathrm{d}A$ (area).]

---

## Slide 14: Fluxændring ved ændret areal

Trækkes en ledning med længden $l$ i en elektrisk kreds med varierende areal $A = xl$ på tværs af et magnetfelt er den magnetiske flux givet ved

$$\Phi = \int \vec{B} \cdot \hat{n}\,\mathrm{d}A = BA = Bxl$$

og tidsvariationen, og derved den elektromotoriske kraft

$$\varepsilon = -\frac{\mathrm{d}\Phi}{\mathrm{d}t} = Bl\frac{\mathrm{d}x}{\mathrm{d}t} = Blv$$

og ved Ohms lov den inducerede strøm

$$I = \frac{\varepsilon}{R} = \frac{Blv}{R}$$

> **[Formula Verification Note]** Strictly, differentiating $\Phi = Bxl$ with Faraday's minus sign yields $\varepsilon = -\frac{\mathrm{d}\Phi}{\mathrm{d}t} = -Bl\frac{\mathrm{d}x}{\mathrm{d}t} = -Blv$. The slide drops the minus sign in the second equality to express the magnitude $|\varepsilon| = Blv$, while using Lenz's law to determine the current direction (counterclockwise in the diagram).

[Diagram: A rectangular circuit $MNOP$ formed by two parallel horizontal conducting rails separated by distance $l$, closed on the left ($MP$) by a resistor $R$, and closed on the right by a movable vertical conducting rod $NO$ at horizontal distance $x$ from $MP$. A uniform magnetic field $\vec{B}$ points into the page (blue crosses $\times$). The rod moves to the right with velocity $\vec{v}$ (green arrow) under an applied rightward force $\vec{F}_a$ (red arrow), opposed by a leftward magnetic force $\vec{F}_m$ (red arrow). Induced current $I$ flows upward through rod $NO$ and downward through resistor $R$ (counterclockwise around $MNOP$).]

---

## Slide 15: Fluxændring ved ændret areal

Trækkes en ledning med længden $l$ i en elektrisk kreds med varierende areal $A = xl$ på tværs af et magnetfelt er den magnetiske flux givet ved

$$\Phi = \int \vec{B} \cdot \hat{n}\,\mathrm{d}A = BA = Bxl$$

og tidsvariationen, og derved den elektromotoriske kraft

$$\varepsilon = -\frac{\mathrm{d}\Phi}{\mathrm{d}t} = Bl\frac{\mathrm{d}x}{\mathrm{d}t} = Blv$$

denne udledning virker også, selvom det kun er en leder (uden resten af kredsen) der bevæger sig i et magnetfelt, men der skal et kredsløb til for at drive en strøm.

Læs i bogen side 577-578 om forsøg på at udnytte denne effekt.

> **[Formula Verification Note]** As on Slide 14, strictly $-\frac{\mathrm{d}\Phi}{\mathrm{d}t} = -Bl\frac{\mathrm{d}x}{\mathrm{d}t} = -Blv$; the expression $Blv$ gives the magnitude $|\varepsilon|$ of the motional emf.

[Diagram: A space shuttle at the bottom connected by a vertical conducting tether of length $l$ to a "Tethered satellite" at the top, moving to the right at velocity $\vec{v}$ (green arrow) across Earth's magnetic field $\vec{B}_{\text{earth}}$ directed into the page (blue crosses $\times$). An induced current $I$ flows upward along the tether (red arrow), with a curved "Return path through ionosphere" closing the circuit back to the shuttle.]

---

## Slide 16: Example 13.5 — A Metal Rod Rotating in a Magnetic Field

**EXAMPLE 13.5 — A Metal Rod Rotating in a Magnetic Field**

Part (a) of Figure 13.16 shows a metal rod $OS$ that is rotating in a horizontal plane around point $O$. The rod slides along a wire that forms a circular arc $PST$ of radius $r$. The system is in a constant magnetic field $\vec{B}$ that is directed out of the page. (a) If you rotate the rod at a constant angular velocity $\omega$, what is the current $I$ in the closed loop $OPSO$? Assume that the resistor $R$ furnishes all of the resistance in the closed loop. (b) Calculate the work per unit time that you do while rotating the rod and show that it is equal to the power dissipated in the resistor.

[Diagram: Figure 13.16 — Three panels in a uniform magnetic field $\vec{B}$ pointing out of the page (blue dots):
(a) The end of a rotating metal rod $OS$ slides along a circular wire arc $PST$ of radius $r$ in a horizontal plane; a resistor $R$ lies along segment $OP$, and the angle between $OP$ and $OS$ is $\theta$, with counterclockwise rotation indicated.
(b) The induced current $I$ in the loop $OPSO$ flows clockwise (from $O$ to $S$ along the rod, from $S$ to $P$ along the arc, and upward through $R$ from $P$ to $O$).
(c) An infinitesimal segment of length $dx$ at distance $x$ from pivot $O$ carrying current $I$ outward along the rod experiences a magnetic force $dF_m = IB\,dx$ perpendicular to the rod opposing its rotation (pointing down-left).]

---

## Slide 17: Example 13.5 — Solution (a)

a. From geometry, the area of the loop $OPSO$ is $A = \frac{r^2 \theta}{2}$. Hence, the magnetic flux through the loop is

$$\Phi_{\mathrm{m}} = BA = B \frac{r^2 \theta}{2}.$$

Differentiating with respect to time and using $\omega = d\theta/dt$, we have

$$\varepsilon = \left| \frac{d\Phi_{\mathrm{m}}}{dt} \right| = \frac{B r^2 \omega}{2}.$$

When divided by the resistance $R$ of the loop, this yields for the magnitude of the induced current

$$I = \frac{\varepsilon}{R} = \frac{B r^2 \omega}{2R}.$$

As $\theta$ increases, so does the flux through the loop due to $\vec{B}$. To counteract this increase, the magnetic field due to the induced current must be directed into the page in the region enclosed by the loop. Therefore, as part (b) of Figure 13.16 illustrates, the current circulates clockwise.

---

## Slide 18: Example 13.5 — Solution (b)

b. You rotate the rod by exerting a torque on it. Since the rod rotates at constant angular velocity, this torque is equal and opposite to the torque exerted on the current in the rod by the original magnetic field. The magnetic force on the infinitesimal segment of length $dx$ shown in part (c) of Figure 13.16 is $dF_{\mathrm{m}} = IB\,dx$, so the magnetic torque on this segment is

$$d\tau_{\mathrm{m}} = x \cdot dF_{\mathrm{m}} = IBx\,dx.$$

The net magnetic torque on the rod is then

$$\tau_{\mathrm{m}} = \int_0^r d\tau_{\mathrm{m}} = IB \int_0^r x\,dx = \frac{1}{2} I B r^2.$$

The torque $\tau$ that you exert on the rod is equal and opposite to $\tau_{\mathrm{m}}$, and the work that you do when the rod rotates through an angle $d\theta$ is $dW = \tau\,d\theta$. Hence, the work per unit time that you do on the rod is

$$\frac{dW}{dt} = \tau \frac{d\theta}{dt} = \frac{1}{2} I B r^2 \frac{d\theta}{dt} = \frac{1}{2} \left( \frac{B r^2 \omega}{2R} \right) B r^2 \omega = \frac{B^2 r^4 \omega^2}{4R},$$

where we have substituted for $I$. The power dissipated in the resister is $P = I^2 R$, which can be written as

$$P = \left( \frac{B r^2 \omega}{2R} \right)^2 R = \frac{B^2 r^4 \omega^2}{4R}.$$

---

## Slide 19: Hvordan kan vi ændre den magnetiske flux?

Magnetisk flux

$$\Phi = \int \vec{B} \cdot \hat{n}\,\mathrm{d}A = \int B \cos\theta\,\mathrm{d}A$$

[Diagram: Same as Slide 12 — Left: rectangular loop moving into a uniform magnetic field $\vec{B}$ directed into the page. Right: rectangular loop rotating about a vertical axis in a uniform horizontal magnetic field $\vec{B}$, with area normal $\hat{n}$ at angle $\theta$ to $\vec{B}$.]

---

## Slide 20: Hvad skal jeg lære i dag?

- Beregne det inducerede elektriske felt fra en tidsvarierende magnetisk flux
- Kende de tre måder hvorpå den magnetiske flux kan ændres og regne på, hvordan dette anvendes i en generator
- Udregne kraftmomentet på et magnetisk dipol moment og forstå, hvordan dette i praksis kan anvendes i elektromotorer

---

## Slide 21: Pause

**Pause**

Starter igen kl. 9

---

## Slide 22: Kan vi vende generatoren om?

Hvis det er muligt at inducere strøm ved at rotere en leder i et fast magnetfelt, kan man måske også skabe rotation fra magnetfelter og strømme?

---

## Slide 23: Hvad skal være til stede for at noget begynder at rotere?

**Hvad skal være til stede for at noget begynder at rotere?**

---

## Slide 24: Vi har brug for et kraftmoment

For et magnetisk dipolmoment i et magnetfelt gælder

$$\vec{\tau} = \vec{\mu} \times \vec{B}$$

Det magnetiske moment kan enten komme fra et magnetiseret (ferromagnetisk) materiale eller fra et strømførende loop

$$\vec{\mu} = N I A \hat{n}$$

Vi kigger i det følgende på tre elektromotortyper:
1. Ørsted-motoren
2. Jævnstrømmotoren
3. Induktionsmotoren

---

## Slide 25: Fra strøm til bevægelse

**Ørsteds (uplanlagte) forsøg 1820**

Magnetnål ($\mu$) og leder parallelle med Jordfeltets vandrette komposant

Tændte for strømmen, observerede rotation af magnetnål.

- `>` Opdagelse af elektromagnetisme
- `>` Opdagelse af "fra strøm til bevægelse" (en "elmotor")!

**Kraftmoment på magnetnål**

$$\boldsymbol{\tau} = \boldsymbol{\mu} \times \boldsymbol{B}$$

[Diagram: Schematic of Ørsted's 1820 experiment. A horizontal straight conducting wire ("Strømførende leder") carrying current $I$ to the right is suspended between two vertical stands and connected in a loop to a battery ("Batteri") below. Above the wire sits a compass needle ("Magnetnål") with magnetic dipole moment $\boldsymbol{\mu}$ initially aligned parallel to the wire, mounted on a vertical dashed pivot axis.]

---

## Slide 26: Motor 1: Ørsted-motoren

[Diagram: Step 1 of the Ørsted motor animation — A straight horizontal wire (thin black line with arrowhead pointing right) with a compass needle / magnetic dipole moment $\boldsymbol{\mu}$ (red-shaded block arrow) aligned parallel to the wire pointing to the right, before current is switched on.]

---

## Slide 27: Motor 1: Ørsted-motoren

$$\boldsymbol{\tau} = \boldsymbol{\mu} \times \boldsymbol{B}$$

[Diagram: Step 2 of the Ørsted motor animation — Current $I$ flows to the right along the horizontal wire, generating circular magnetic field loops $\boldsymbol{B}$ around the wire (pointing upward at the front/near side according to the right-hand rule). The magnetic dipole moment $\boldsymbol{\mu}$ rotates to point straight upward, aligning with the magnetic field $\boldsymbol{B}$ at the needle's position.]

---

## Slide 28: Motor 1: Ørsted-motoren

[Diagram: Step 3 of the Ørsted motor animation — Two additional straight wires are added intersecting at the pivot point at $60^\circ$ intervals (forming three wires $120^\circ$ apart). Current $I$ is still on the horizontal wire pointing right, with field loops $\boldsymbol{B}$ and dipole moment $\boldsymbol{\mu}$ pointing straight upward.]

---

## Slide 29: Motor 1: Ørsted-motoren

[Diagram: Step 4 of the Ørsted motor animation — Current $I$ is switched to the second wire (running from bottom-right toward top-left, rotated $120^\circ$ counterclockwise from the horizontal wire). Its circular magnetic field loops $\boldsymbol{B}$ now point down-left at the pivot, causing the magnetic dipole moment $\boldsymbol{\mu}$ to rotate $120^\circ$ counterclockwise to point down-left.]

---

## Slide 30: Motor 1: Ørsted-motoren

[Diagram: Step 5 of the Ørsted motor animation — Current $I$ is switched to the third wire (running from top-right toward bottom-left, rotated another $120^\circ$ counterclockwise). Its circular magnetic field loops $\boldsymbol{B}$ now point down-right at the pivot, causing the magnetic dipole moment $\boldsymbol{\mu}$ to rotate another $120^\circ$ counterclockwise to point down-right, completing a continuous rotational stepping cycle.]

---

## Slide 31: Motor 1: Lignende koncept bruges i en stepper

- En fordel ved denne type motor er præcis positionering og bruges f.eks. i industrirobotter
- I stedet for kompasnål og ledninger bruges f.eks. permanentmagneter som rotor og elektromagneter som stator

**Video links:**
- `https://www.youtube.com/watch?v=s55FxmQQId4&t=3s`
- `https://www.youtube.com/watch?v=eyqwLiowZiU&t=228s`

[Diagram: Two YouTube video thumbnails on the right. Top — An orange articulated industrial robot arm ("How does a Stepper Motor work?", Learn Engineering). Bottom — Cross-section of a permanent-magnet stepper motor ("Types of Stepper Motor Explained", TheEngineeringMindset.com) showing a central cylindrical permanent-magnet rotor (poles S and N) surrounded by four stator electromagnet coils at $90^\circ$ intervals, with the horizontal coil pair energized (`+` on left, `-` on right) producing S–N / S–N stator poles.]

---

## Slide 32: Motor 2: Jævnstrømsmotoren

- Skab magnetisk dipolmoment fra strømførende loop

$$\vec{\mu} = N I A \hat{n}$$

- Strømmen skal dog vendes, når loopet har roteret $\frac{1}{2}$ omgang, ellers vil det blot stå og svinge frem og tilbage indtil dipolmomentet er ensrettet med magnetfeltet

[Diagram: 3D rendering of a rectangular copper wire loop suspended between two curved grey stator magnet poles, with two blue supply wires attached directly to the ends of the loop (no commutator yet).]

---

## Slide 33: Motor 2: Jævnstrømsmotoren

- Tilføjes en kommutator (den cylinderformede del på loopet) vil strømmen i loopet vendes hver gang det har drejet $\frac{1}{2}$ omgang

[Diagram: 3D rendering of the rectangular copper loop between the two curved stator magnets, now fitted with a split-ring cylindrical copper commutator at the shaft end, contacted by two stationary rectangular carbon brushes held in yellow brush holders connected to the external power wires.]

---

## Slide 34: Motor 2: Jævnstrømsmotoren

$$T = B I l \omega$$

> **[Formula Verification Note]** The embedded animated GIF (`makeagif.com`) labels the maximum torque on the rectangular loop as `T=BIlω`, where the final character visually resembles Greek $\omega$ (angular velocity), but physically represents the **width $w$** of the rectangular loop! For a single rectangular loop of active side length $l$ and width $w$ (area $A = lw$) carrying current $I$ in a uniform magnetic field $B$, the maximum torque (when the loop plane is parallel to $\vec{B}$, i.e., $\vec{\mu} \perp \vec{B}$) is $\tau_{\max} = B I l w = B I A$ (and more generally $\tau = N I A B \sin\theta$).

[Diagram: 3D schematic of a simple DC motor between a tan South pole (`S`, left) and a green North pole (`N`, right), so $\vec{B}$ points from right to left. A rectangular wire loop is connected via a split-ring commutator and two dark brushes to a DC battery (`+` on left, `-` on right). Red vertical force arrows act upward on the left wire segment and downward on the right wire segment, producing clockwise rotation indicated by a dashed curved black arrow at the top labeled `T=BIlω`.]

---

## Slide 35: Motor 2: Jævnstrømsmotoren, som vi møder den

[Diagram: Two images of practical brushed DC motors. Left — Photograph of a small cylindrical metal hobby DC motor with protruding shaft and red/blue power leads. Right — Cutaway 3D rendering of a practical brushed DC motor showing curved permanent stator magnets, a multi-slot laminated iron armature wound with multiple copper coils, a multi-segment cylindrical commutator, and two spring-loaded yellow brushes connected to copper contact strips.]

---

## Slide 36: Motor 3: Induktionsmotoren

Ved at faseforskyde strømmen igennem tre spolepar, kan et roterende magnetfelt dannes. Kun én af spoleparrene har maksimal strøm ad gangen.

I jævnstrømsmotoren roterede vi strømmen i rotoren.

I induktionsmotoren roterer vi magnetfeltet i statoren.

[Diagram: Two side-by-side figures illustrating a three-phase rotating magnetic field.
Left — Cross-section of a cylindrical stator containing three coil pairs placed symmetrically around the perimeter at $120^\circ$ intervals: red (left/right), blue (top-left/bottom-right), and green (top-right/bottom-left). Inside the central circular bore, red vector arrows show a nearly uniform magnetic field pointing to the right at the depicted instant.
Right — Plot of current $I\text{ (arb unit)}$ (vertical axis from $-1$ to $1$) versus phase $\phi\text{ (rad)}$ (horizontal axis from $0$ to $2\pi \approx 6.28$) showing three sinusoidal currents phase-shifted by $120^\circ$ ($2\pi/3\text{ rad}$): red ($I = \sin\phi$, dot at $0$), green (dot at $+\frac{\sqrt{3}}{2} \approx +0.866$), and blue (dot at $-\frac{\sqrt{3}}{2} \approx -0.866$) at $\phi = 0$.]

---

## Slide 37: Motor 3: Induktionsmotoren

Det roterende magnetfelt inducerer en strøm i rotoren, som derfor får et magnetisk dipolmoment. Grundet vinklen mellem magnetfeltet og det magnetiske dipolmoment er der et kraftmoment på rotoren, som tvinger denne rundt.

Rotorens magnetiske dipolmoment **prøver** *(underlined)* at følge efter statorens magnetfelt $\Rightarrow$ kraftmoment

[Diagram: Blueprint-style illustration of a squirrel-cage induction rotor. Left — A cylindrical cage of longitudinal copper bars connected at both ends by two circular conducting end rings ("Ends are shorted") mounted on a central shaft. Right — Label "Equivalent to multiple loops", showing three intersecting rectangular conducting loops oriented at different angles around the rotation axis.]

---

## Slide 38: Motor 3: Induktionsmotoren

*(Background image: A red electric car, Tesla Model 3, driving on a highway.)*

**Høj effektivitet**
Induktionsmotorer er meget energieffektive, hvilket er afgørende for at maksimere rækkevidden i elbiler.

**Minimal vedligeholdelse**
Der er ingen børster eller andre sliddele, hvilket gør motoren næsten vedligeholdelsesfri – ideelt for elbiler, der skal være driftssikre over lang tid.

**Høj pålidelighed**
Robust konstruktion gør dem velegnede til krævende forhold, som elbiler ofte udsættes for, fx temperaturændringer og kontinuerlig drift.

---

## Slide 39: Vi har brug for et kraftmoment

For et magnetisk dipolmoment i et magnetfelt gælder

$$\vec{\tau} = \vec{\mu} \times \vec{B}$$

Det magnetiske moment kan enten komme fra et magnetiseret (ferromagnetisk) materiale eller fra et strømførende loop

$$\vec{\mu} = N I A \hat{n}$$

Vi har kigget på tre elektromotortyper:
1. Ørsted-motoren
2. Jævnstrømmotoren
3. Induktionsmotoren

---

## Slide 40: Hvad skal jeg lære i dag?

- Beregne det inducerede elektriske felt fra en tidsvarierende magnetisk flux
- Kende de tre måder hvorpå den magnetiske flux kan ændres og regne på, hvordan dette anvendes i en generator
- Udregne kraftmomentet på et magnetisk dipol moment og forstå, hvordan dette i praksis kan anvendes i elektromotorer

---

## Slide 41: Maxwells ligninger

Alt hvad vi har lært i elektromagnetisme (og mere til) kan beskrives ved $\vec{F} = q\left(\vec{E} + \vec{v} \times \vec{B}\right)$ og bare 4 ligninger:

$$\nabla \cdot \vec{E} = \frac{\rho}{\epsilon_0}$$

$$\nabla \cdot \vec{B} = 0$$

$$\nabla \times \vec{E} = -\frac{\partial \vec{B}}{\partial t}$$

$$\nabla \times \vec{B} = \mu_0 \left(\vec{J} + \epsilon_0 \frac{\partial \vec{E}}{\partial t}\right)$$

Giver bl.a. mulighed for elektromagnetiske bølger i vakuum med farten

$$c = \frac{1}{\sqrt{\epsilon_0 \mu_0}} \approx 3 \cdot 10^8\,\frac{\mathrm{m}}{\mathrm{s}}$$

og indeholder et (klassisk mekanisk) paradoks, som gav anledning til udviklingen af den specielle relativitetsteori og gentænkning af vores verdensforståelse

---

## Slide 42: Hvad skal vi repetere næste uge?

`https://forms.cloud.microsoft/e/RivTnQUwXL`

[Diagram: QR code linking to the Microsoft Forms survey `https://forms.cloud.microsoft/e/RivTnQUwXL`.]

---

## Slide 43: Forårs pensum gennemgang med IDA

**Forårs pensum gennemgang med IDA**

- D. 28 november kl. 10:00-17:00
- Bygning 303A Auditorium 42 (her)
- TAs går igennem pensum
- Meld jer til på IDA appen!

*(IDA logo in bottom right corner.)*

---

## Slide 44: Og så skal I regne!

**Og så skal I regne!**

---

## Slide 45: Problemløsningsstrategi – Husk det altid! (Bogens Vol. 1 Sektion 1.7)

### Strategy
Strategy is the beginning stage of solving a problem. The idea is to figure out exactly what the problem is and then develop a strategy for solving it. Some general advice for this stage is as follows:
- *Examine the situation to determine which physical principles are involved.*
- *Make a list of what is given or can be inferred from the problem as stated (identify the "knowns").*
- *Identify exactly what needs to be determined in the problem (identify the unknowns).*
- *Determine which physical principles can help you solve the problem.*

### Solution
The solution stage is when you do the math. *Substitute the knowns (along with their units) into the appropriate equation and obtain numerical solutions complete with units.* That is, do the algebra, calculus, geometry, or arithmetic necessary to find the unknown from the knowns, being sure to carry the units through the calculations. This step is clearly important because it produces the numerical answer, along with its units. Notice, however, that this stage is only one-third of the overall problem-solving process.

### Significance
After having done the math in the solution stage of problem solving, it is tempting to think you are done. But, always remember that physics is not math. Rather, in doing physics, we use mathematics as a tool to help us understand nature. So, after you obtain a numerical answer, you should always assess its significance:
- *Check your units.*
- *Check the answer to see whether it is reasonable. Does it make sense?*
- *Check to see whether the answer tells you something interesting. What does it mean?*

---

## Slide 46: Ligninger (Uge 11 — Elektromagneter og induktion)

| Quantity / Law | Equation |
| :--- | :--- |
| Magnetic field of a current loop | $B = \frac{\mu_0 I}{2R}\text{ (at center of loop)}$ |
| Magnetic field strength inside a solenoid | $B = \mu_0 n I$ |
| Magnetic field strength inside a toroid | $B = \frac{\mu_0 N I}{2\pi r}$ |
| Magnetic permeability | $\mu = (1 + \chi)\mu_0$ |
| Magnetic field of a solenoid filled with paramagnetic material | $B = \mu n I$ |
| Magnetic flux | $\Phi_{\mathrm{m}} = \int_{S} \vec{B} \cdot \hat{n}\,dA$ |
| Faraday's law | $\varepsilon = -N \frac{d\Phi_{\mathrm{m}}}{dt}$ |

---

## Slide 47: Ligninger (Uge 10 — Magnetfelter fra elektriske strømme)

| Quantity / Law | Equation |
| :--- | :--- |
| Drift velocity in crossed electric and magnetic fields | $v_d = \frac{E}{B}$ |
| Hall potential | $V = \frac{I B l}{n e A}$ |
| Hall potential in terms of drift velocity | $V = B l v_d$ |
| Charge-to-mass ratio in a mass spectrometer | $\frac{q}{m} = \frac{E}{B B_0 R}$ |
| Maximum speed of a particle in a cyclotron | $v_{\max} = \frac{q B R}{m}$ |
| Permeability of free space | $\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$ |
| Contribution to magnetic field from a current element | $dB = \frac{\mu_0}{4\pi}\frac{I\,dl\sin\theta}{r^2}$ |
| Biot–Savart law | $\vec{B} = \frac{\mu_0}{4\pi} \int_{\text{wire}} \frac{I\,d\vec{l} \times \hat{r}}{r^2}$ |
| Magnetic field due to a long straight wire | $B = \frac{\mu_0 I}{2\pi R}$ |
| Force between two parallel currents | $\frac{F}{l} = \frac{\mu_0 I_1 I_2}{2\pi r}$ |

---

## Slide 48: Ligninger (Uge 09 — Magnetiske kræfter og dipoler)

| Quantity / Law | Equation |
| :--- | :--- |
| Force on a charge in a magnetic field | $\vec{F} = q\vec{v} \times \vec{B}$ |
| Magnitude of magnetic force | $F = q v B \sin\theta$ |
| Radius of a particle's path in a magnetic field | $r = \frac{m v}{q B}$ |
| Period of a particle's motion in a magnetic field | $T = \frac{2\pi m}{q B}$ |
| Force on a current-carrying wire in a uniform magnetic field | $\vec{F} = I\vec{l} \times \vec{B}$ |
| Magnetic dipole moment | $\vec{\mu} = N I A \hat{n}$ |
| Torque on a current loop | $\vec{\tau} = \vec{\mu} \times \vec{B}$ |
| Energy of a magnetic dipole | $U = -\vec{\mu} \cdot \vec{B}$ |

---

## Slide 49: Ligninger (Uge 08 — Elektrisk strøm, modstand og effekt)

| Quantity / Law | Equation |
| :--- | :--- |
| Average electrical current | $I_{\text{ave}} = \frac{\Delta Q}{\Delta t}$ |
| Definition of an ampere | $1\text{ A} = 1\text{ C/s}$ |
| Electrical current | $I = \frac{dQ}{dt}$ |
| Drift velocity | $v_d = \frac{I}{n q A}$ |
| Current density | $I = \iint_{\text{area}} \vec{J} \cdot d\vec{A}$ |
| Resistivity | $\rho = \frac{E}{J}$ |
| Common expression of Ohm's law | $V = I R$ |
| Resistivity as a function of temperature | $\rho = \rho_0 \left[1 + \alpha (T - T_0)\right]$ |
| Definition of resistance | $R \equiv \frac{V}{I}$ |
| Resistance of a cylinder of material | $R = \rho \frac{L}{A}$ |
| Temperature dependence of resistance | $R = R_0 (1 + \alpha \Delta T)$ |
| Electric power | $P = I V$ |
| Power dissipated by a resistor | $P = I^2 R = \frac{V^2}{R}$ |

---

## Slide 50: Ligninger (Uge 07 — Elektriske ladninger og felter)

| Quantity / Law | Equation |
| :--- | :--- |
| Coulomb's law | $\vec{F}_{12}(r) = \frac{1}{4\pi\epsilon_0}\frac{q_1 q_2}{r_{12}^2}\hat{r}_{12}$ |
| Superposition of electric forces | $\vec{F}(r) = \frac{1}{4\pi\epsilon_0} Q \sum_{i=1}^{N} \frac{q_i}{r_i^2}\hat{r}_i$ |
| Electric force due to an electric field | $\vec{F} = Q\vec{E}$ |
| Electric field at point $P$ | $\vec{E}(P) \equiv \frac{1}{4\pi\epsilon_0} \sum_{i=1}^{N} \frac{q_i}{r_i^2}\hat{r}_i$ |
| Field of an infinite wire | $\vec{E}(z) = \frac{1}{4\pi\epsilon_0}\frac{2\lambda}{z}\hat{k}$ |
| Field of an infinite plane | $\vec{E} = \frac{\sigma}{2\epsilon_0}\hat{k}$ |
| Potential energy of a two-charge system | $U(r) = k\frac{qQ}{r}$ |
| Work done to assemble a system of charges | $W_{12\dots N} = \frac{k}{2} \sum_{i}^{N} \sum_{j}^{N} \frac{q_i q_j}{r_{ij}}\text{ for } i \neq j$ |
