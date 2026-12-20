---
title: "Eksamenstræning Fysik PG December 2024 — Løsninger (2025 Training Exam)"
source: "Exams/eksamenstræning__10060_2024__løsning.pdf"
category: "exams"
language: "da"
pages: 22
topics:
  - "Measurement Uncertainty and Error Propagation"
  - "1D Kinematics and Velocity-Time Graphs"
  - "Projectile Motion"
  - "Free-Body Diagrams and Newton's Laws"
  - "Work, Energy, Friction, and Air Resistance"
  - "Elastic Potential Energy and Conservation of Mechanical Energy"
  - "Pulley Systems"
  - "Universal Gravitation and Orbital Motion"
  - "Rolling Motion and Rotational Dynamics"
  - "Conservation of Angular Momentum"
  - "Calorimetry and Thermal Energy"
  - "Entropy and Isothermal Processes"
  - "Thermodynamic Cycles (PV Diagrams)"
  - "Electrostatics (Electric Field, Force, and Potential Energy)"
  - "Magnetic Force on Current-Carrying Loops"
  - "Motion of Charged Particles in Uniform Magnetic Fields"
---

# Eksamenstræning Fysik PG December 2024 — Løsninger (2025 Training Exam)

## Eksamensmetadata

- **Institution:** Danmarks Tekniske Universitet
- **Eksamen:** Eksamenstræning Fysik PG, December 2024 (løsninger)
- **Kursus:** 10060
- **Dokumenttype:** Træningseksamen med løsninger
- **Sprog:** Dansk
- **Antal spørgsmål:** 20

---

## Svaroversigt

| Spørgsmål | Type | Korrekt svar |
| :---: | :--- | :--- |
| 1 | Enkelt svar | **H** |
| 2 | Enkelt svar | **C** |
| 3 | Enkelt svar | **I** |
| 4 | Enkelt svar | **F** |
| 5 | Flere svar | **B+D+G** |
| 6 | Enkelt svar | **C** |
| 7 | Flere svar | **A+E+H+L** |
| 8 | Enkelt svar | **D** |
| 9 | Enkelt svar | **G** |
| 10 | Enkelt svar | **H** |
| 11 | Enkelt svar | **C** |
| 12 | Enkelt svar | **D** |
| 13 | Enkelt svar | **F** |
| 14 | Enkelt svar | **B** |
| 15 | Flere svar | **B+C+H** |
| 16 | Enkelt svar | **B** |
| 17 | Enkelt svar | **C** |
| 18 | Flere svar | **A+D** |
| 19 | Enkelt svar | **D** |
| 20 | Enkelt svar | **B** |

---

## Spørgsmål 1

Uafhængige observationer af en ny elbil har fundet, at den vejer $m = (1.7 \pm 0.1) \cdot 10^{3}\text{ kg}$ og at dens maksimale acceleration er $a = 12 \pm 1\text{ m/s}^{2}$.

Hvad er den maksimale kraft, motoren kan levere?

- **A)** $141 \pm 1\text{ N}$
- **B)** $20 \pm 2\text{ N}$
- **C)** $20.4 \pm 0.2\text{ kN}$
- **D)** $20 \pm 2\text{ kN}$
- **E)** $20400.00 \pm 0.08\text{ N}$
- **F)** $40 \pm 2\text{ kN}$
- **G)** $140 \pm 30\text{ kN}$
- **H)** $20.4 \pm 2.1\text{ kN}$
- **I)** $20. \pm 2.1\text{ kN}$
- **J)** Ved ikke

**Korrekt svar:** H

**Løsning:**

Vi har masse $m$ med usikkerhed $\delta m$ og acceleration $a$ med usikkerhed $\delta a$. Kraften er $F = m a$. Dette er et produkt, og for uafhængige fejl gælder $\frac{\delta F}{F} = \sqrt{\left(\frac{\delta m}{m}\right)^2 + \left(\frac{\delta a}{a}\right)^2}$. Så

$$F = m a \left(1 \pm \sqrt{\left(\frac{\delta m}{m}\right)^2 + \left(\frac{\delta a}{a}\right)^2}\right) = m a \pm \sqrt{a^2 (\delta m)^2 + m^2 (\delta a)^2}$$

Indsættes tallene fås $F = 20.4 \pm 2.1\text{ kN}$. Dvs. svar H) er korrekt.

---

## Spørgsmål 2

En vanvidsbilist kører af vejen med en fart af $220\text{ km/t}$ ud over en blød pløjemark. Bilen kommer til standsning $4.60$ sekunder efter første kontakt med marken. Hvis accelerationen antages at være konstant, hvor langt kommer bilen da i dette tidsrum?

- **A)** $70.8\text{ m}$
- **B)** $103.\text{ m}$
- **C)** $141.\text{ m}$
- **D)** $195.\text{ m}$
- **E)** $253.\text{ m}$
- **F)** $281.\text{ m}$
- **G)** $379.\text{ m}$
- **H)** $506.\text{ m}$
- **I)** $708.\text{ m}$
- **J)** $1.01\text{ km}$
- **K)** Ved ikke

**Korrekt svar:** C

**Løsning:**

Da vi ikke kender accelerationen, og ikke behøver at kende den, benytter vi den kinematiske formel hvor accelerationen elimineres:

$$x - x_0 = \frac{1}{2}(v_i + v_f)t = \frac{1}{2} v_i t$$

da sluthastigheden $v_f$ er nul. Indsættes de opgivne størrelser finder man at afstanden er $141\text{ m}$, dvs. svar C) er korrekt.

---

## Spørgsmål 3

Figuren nedenfor viser hastigheden for et legeme som funktion af tiden. Til tiden $t = 0\text{ s}$ har legemet positionen, $x = 10.0\text{ m}$.

[Diagram: Velocity-time graph ($v$ versus $t$) on a rectangular grid with light gridlines. The horizontal axis is labeled $t\text{ (s)}$ with ticks at $0, 2, 4, 6, 8, 10$. The vertical axis is labeled $v\text{ (m/s)}$ with ticks at $0, 2, 4, 6, 8, 10$. A blue piecewise-linear curve: horizontal at $v = 4\text{ m/s}$ from $t = 0\text{ s}$ to $t = 4\text{ s}$, then rising linearly with slope $1\text{ m/s}^{2}$ through $(6\text{ s}, 6\text{ m/s})$ and $(8\text{ s}, 8\text{ m/s})$ to $(10\text{ s}, 10\text{ m/s})$.]

Hvad er positionen, $x$, af legemet til tiden, $t = 10\text{ s}$?

- **A)** $x = 30.0\text{ m}$
- **B)** $x = 33.0\text{ m}$
- **C)** $x = 38.0\text{ m}$
- **D)** $x = 45.0\text{ m}$
- **E)** $x = 47.0\text{ m}$
- **F)** $x = 51.0\text{ m}$
- **G)** $x = 58.0\text{ m}$
- **H)** $x = 60.0\text{ m}$
- **I)** $x = 68.0\text{ m}$
- **J)** Ved ikke

**Korrekt svar:** I

**Løsning:**

Idet hastigheden er den tidsafledte af positionen, findes ændringen i position som integralet af hastigheden. Integralet kan aflæses direkte som arealet under kurven ved at inddele den i et rektangel med sidelængderne $10\text{ s}$ og $4\text{ m/s}$, og en retvinklet trekant med kateterne $6\text{ s}$ og $6\text{ m/s}$.

Ændringen i position $\Delta x$ er da

$$\Delta x = 10\text{ s} \cdot 4\text{ m/s} + \frac{1}{2} \cdot 6\text{ s} \cdot 6\text{ m/s} = 40\text{ m} + 18\text{ m} = 58\text{ m}$$

Startpositionen var $x_0 = 10\text{ m}$, så slutpositionen er $x = x_0 + \Delta x = 10\text{ m} + 58\text{ m} = 68\text{ m}$.

Svar I) er altså korrekt.

---

## Spørgsmål 4

I figuren nedenfor er vist skrå kast uden luftmodstand. Startfarten er $10\text{ m/s}$, $11\text{ m/s}$ eller $12\text{ m/s}$ og startvinklen er $40^\circ$, $50^\circ$ eller $60^\circ$.

[Diagram: Projectile trajectory plot on a rectangular grid. The horizontal axis is labeled $x\text{ (m)}$ with ticks at $0, 2, 4, \ldots, 14$. The vertical axis is labeled $y\text{ (m)}$ with ticks at $0, 1, 2, 3, 4, 5$. Nine black parabolic trajectories start from the origin, corresponding to the nine combinations of launch speed ($10, 11, 12\text{ m/s}$) and launch angle ($40^\circ, 50^\circ, 60^\circ$). Landing points on the $x$-axis occur at six distinct positions: $x \approx 8.8\text{ m}$ (single curve, peak $y \approx 3.8\text{ m}$); $x \approx 10.0\text{ m}$ (pair, peaks $y \approx 2.1\text{ m}$ and $3.0\text{ m}$); $x \approx 10.7\text{ m}$ (single curve, peak $y \approx 4.6\text{ m}$ at $x \approx 5.3\text{ m}$, landing point marked with a solid red circle); $x \approx 12.1\text{ m}$ (pair, peaks $y \approx 2.6\text{ m}$ and $3.6\text{ m}$); $x \approx 12.7\text{ m}$ (single curve, highest peak $y \approx 5.5\text{ m}$ at $x \approx 6.4\text{ m}$); $x \approx 14.5\text{ m}$ (pair, peaks $y \approx 3.0\text{ m}$ and $4.3\text{ m}$).]

Et af de viste skrå kasts nedslagspunkt er markeret med en rød cirkel.

Hvilken startfart og startvinkel har dette skrå kast?

- **A)** $10\text{ m/s}$ og $40^\circ$
- **B)** $10\text{ m/s}$ og $50^\circ$
- **C)** $10\text{ m/s}$ og $60^\circ$
- **D)** $11\text{ m/s}$ og $40^\circ$
- **E)** $11\text{ m/s}$ og $50^\circ$
- **F)** $11\text{ m/s}$ og $60^\circ$
- **G)** $12\text{ m/s}$ og $40^\circ$
- **H)** $12\text{ m/s}$ og $50^\circ$
- **I)** $12\text{ m/s}$ og $60^\circ$
- **J)** Ved ikke

**Korrekt svar:** F

**Løsning:**

Fra startpositionen ses kastene forgrene sig ud i tre muligheder med forskellige startvinkler. Følges kurven fra nedslagspunktet tilbage til start ses, at denne har den størst mulige vinkel med underlaget. Vinklen er altså $60^\circ$.

For hver vinkel splittes de mulige kurver i tre – én for hver starthastighed. Kastet med størst fart når længst, og det med lavest fart når kortest. Følges kurverne fra vinklen med $60^\circ$ ses, at nedslagspunktet hverken er det længste eller korteste mulige. Farten på altså være den midterste af de tre muligheder

$$v = 11\ \frac{\text{m}}{\text{s}}$$

Det korrekte svar er altså F).

---

## Spørgsmål 5

En kasse trækkes op ad et glat, skråplan med en konstant kraft, $\vec{T}$.

[Diagram: Top figure shows a grey rectangular box on an inclined plane sloping upward to the right, with a vector arrow labeled $\vec{T}$ pointing parallel to and up the inclined plane from the right face of the box. Bottom figure shows seven force arrows radiating from a single common origin, labeled A through G: A pointing vertically upward; B pointing up and to the right, parallel to the inclined plane; C pointing horizontally to the right; D pointing vertically downward; E pointing down and to the left, parallel to the inclined plane; F pointing horizontally to the left; G pointing upward and to the left, perpendicular to the inclined plane.]

Hvilke af de viste kræfter (A-G) skal indgå i et kraftdiagram for kassen?

- **A)** A
- **B)** B
- **C)** C
- **D)** D
- **E)** E
- **F)** F
- **G)** G
- **H)** Ved ikke

**Korrekt svar:** B+D+G

**Løsning:**

På kassen virker snorkraften $T$ i snorens retning (B), tyngdekraften lodret nedad mod Jordens centrum (D), samt normalkraften fra underlaget vinkelret på dette (G).

De korrekte svar er altså B), D) og G).

---

## Spørgsmål 6

En skihopper med massen $95.3\text{ kg}$ inkl. ski og påklædning, starter sit spring i hvile på toppen af en skihopbakke, og lander $130$ højdemeter nede med en fart på $28.0\text{ m/s}$ ved nedslaget. Hvor meget varmeenergi, $E_{v}$ er blevet genereret af luftmodstand og glidefriktion i skihopperens bevægelse frem til nedslagsøjeblikket? Tyngdeaccelerationen kan sættes til $g = 9.81\text{ m/s}^{2}$ på hopbakken.

- **A)** $E_{v} = 37.4\text{ kJ}$
- **B)** $E_{v} = 54.6\text{ kJ}$
- **C)** $E_{v} = 84.2\text{ kJ}$
- **D)** $E_{v} = 98.7\text{ kJ}$
- **E)** $E_{v} = 121.\text{ kJ}$
- **F)** $E_{v} = 159.\text{ kJ}$
- **G)** $E_{v} = 178.\text{ kJ}$
- **H)** Ved ikke

**Korrekt svar:** C

**Løsning:**

Skiløberen taber potentiel energi $U = mgh$, hvor $h = 130\text{ m}$. Denne omsættes til kinetisk energi $K = \frac{1}{2}mv^{2}$ og varmeenergi $E_v$, hvor $v = 28.0\text{ m/s}$. Vi har dermed

$$E_v = mgh - \frac{1}{2}mv^{2}$$

hvilket giver $84.2\text{ kJ}$, og C) er korrekt.

---

## Spørgsmål 7

[Diagram: Plot of energy in $\text{[kJ]}$ versus fall distance $x\text{ [m]}$ on a rectangular grid. The horizontal axis spans $0$ to $40\text{ m}$ with major ticks at $0, 10, 20, 30, 40$. The vertical axis spans $-10$ to $20\text{ kJ}$ with major ticks at $-10, -5, 0, 5, 10, 15, 20$. Four curves labeled (i), (ii), (iii), and (iv): Curve (i) (pink/red straight line) decreases linearly from $(0\text{ m}, 10\text{ kJ})$ through $(20\text{ m}, 0\text{ kJ})$ to $(40\text{ m}, -10\text{ kJ})$. Curve (ii) (dark red/maroon) is constant at $0\text{ kJ}$ for $0 \le x \le 20\text{ m}$, then rises parabolically through $(30\text{ m}, 5\text{ kJ})$ to $(40\text{ m}, 20\text{ kJ})$. Curve (iii) (dark purple) increases linearly from $(0\text{ m}, 0\text{ kJ})$ to $(20\text{ m}, 10\text{ kJ})$, then curves over a maximum slightly above $10\text{ kJ}$ (around $x = 25\text{ m}$) and descends parabolically to $(40\text{ m}, 0\text{ kJ})$. Curve (iv) (dark blue) is a horizontal line at $10\text{ kJ}$ across $0 \le x \le 40\text{ m}$.]

En elastikspringer er forbundet til en bro ved hjælp af et elastisk tov. Tovets ustrakte længde er $l = 20\text{ m}$. Elastikspringeren lader sig falde fra broen og er i frit fald indtil hun har faldet en afstand $l$, hvorefter tovet begynder at strækkes og bremser faldet. Der kan ses bort fra luftmodstand og friktion.

Figuren viser forskellige energier som funktion af den tilbagelagte faldlængde $x$ fra broen ($x$ regnes positiv nedad) fra starten af faldet indtil det laveste punkt, elastikspringeren når.

Hvilke energier kan de fire kurver (i), (ii), (iii), og (iv) repræsentere?

- **A)** (i) repræsenterer gravitationel potentiel energi
- **B)** (ii) repræsenterer gravitationel potentiel energi
- **C)** (iii) repræsenterer gravitationel potentiel energi
- **D)** (i) repræsenterer elastisk potentiel energi
- **E)** (ii) repræsenterer elastisk potentiel energi
- **F)** (iii) repræsenterer elastisk potentiel energi
- **G)** (ii) repræsenterer kinetisk energi
- **H)** (iii) repræsenterer kinetisk energi
- **I)** (iv) repræsenterer kinetisk energi
- **J)** (ii) repræsenterer total mekanisk energi.
- **K)** (iii) repræsenterer total mekanisk energi.
- **L)** (iv) repræsenterer total mekanisk energi.
- **M)** Ved ikke.

**Korrekt svar:** A+E+H+L

**Løsning:**

Kun konservative kræfter virker, så den mekaniske energi er bevaret (iv). Den gravitationelle potentielle energi aftager lineært med højden (i). Den elastisk potentielle energi begynder først at vokse når elastikken strækkes (ii). Den kinetiske energi er altid positiv (iii).

De rigtige svar er altså A), E), H), L).

---

## Spørgsmål 8

En skiløber bevæger sig med konstant fart ned ad en bakke med konstant hældning på $21.3$ grader i forhold til vandret. Skiløberens masse inkl. ski og øvrigt udstyr er $100.\text{ kg}$. Den kinematiske friktionskoefficient mellem sne og ski er $0.100$. Tyngdeaccelerationen kan sættes til $g = 9.81\text{ m/s}^{2}$.

Hvad er størrelsen af den kraft $F_{l}$ som luftmodstanden udøver på skiløberen?

- **A)** $F_{l} = 113.\text{ N}$
- **B)** $F_{l} = 118.\text{ N}$
- **C)** $F_{l} = 258.\text{ N}$
- **D)** $F_{l} = 265.\text{ N}$
- **E)** $F_{l} = 334.\text{ N}$
- **F)** $F_{l} = 345.\text{ N}$
- **G)** $F_{l} = 701.\text{ N}$
- **H)** $F_{l} = 723.\text{ N}$
- **I)** $F_{l} = 883.\text{ N}$
- **J)** $F_{l} = 903.\text{ N}$
- **K)** Ved ikke

**Korrekt svar:** D

**Løsning:**

Med konstant fart må den samlede kraft være nul. Kræfterne på skiløberen i løbsretningen er tyngdekraftens komposant $F_g = mg\sin(\theta)$, friktionskraften $f = \mu_k N = \mu_k mg\cos(\theta)$ (hvor $N$ er normalkraften fra bakken), samt $F_l$. Af disse virker tyngdekraften med bevægelsen, og friktion og luftmodstand mod bevægelsen. Det giver

$$F_g - f - F_l = 0 \quad \Rightarrow \quad F_l = F_g - f = mg\left(\sin(\theta) - \mu_k\cos(\theta)\right)$$

Indsættes de opgivne størrelser finder man at D) er korrekt.

---

## Spørgsmål 9

To ens kasser med masse $M = 10\text{ kg}$ er forbundet via masse- og friktionsløse trisser med en snor, i hvilken der hænger et lod med masse $m = 2.0\text{ kg}$, som vist på figuren. Overfladen under kasserne er ru, med kinetisk friktionskoefficient $\mu$.

[Diagram: Two identical grey blocks, each labeled $M$, sit symmetrically on two horizontal rough surfaces (each labeled $\mu$ with hatched solid support underneath) separated by a central vertical gap. A small fixed pulley is mounted at the inner corner of each horizontal surface. A single continuous string attaches horizontally to the inner side of the left block $M$, passes over the left fixed pulley, drops vertically into the gap, loops underneath a movable hanging pulley, rises vertically to pass over the right fixed pulley, and attaches horizontally to the inner side of the right block $M$. A smaller grey hanging mass labeled $m$ is suspended vertically from the center axle of the movable pulley.]

Kasserne glider og loddet bevæger sig nedad med konstant hastighed. Hvad er friktionskoefficienten $\mu$?

- **A)** $10$
- **B)** $5.0$
- **C)** $1.4$
- **D)** $0.90$
- **E)** $0.50$
- **F)** $0.20$
- **G)** $0.10$
- **H)** Ved ikke

**Korrekt svar:** G

**Løsning:**

Symmetri og kinematisk bånd betyder, at accelerationen af loddet lodret og accelerationen af hver kasse vandret må have samme størrelse. Hastigheden er konstant, så denne acceleration er nul og de resulterende kræfter på hver kasse og på loddet må være nul.

Summen af kræfterne vandret på f.eks. venstre kasse er $f - \mu M g = 0$, hvor $f$ er størrelsen af snorkraften. For loddet har vi for de lodrette kræfter at $mg - 2f = 0$. Dermed fås $mg = 2f = 2\mu M g$ og altså

$$\mu = \frac{mg}{2Mg} = \frac{m}{2M} = \frac{2\text{ kg}}{2 \cdot 10\text{ kg}} = 0.10$$

Det rigtige svar er altså G).

---

## Spørgsmål 10

En planetforsker fra DTU mener at have opdaget en ny planet i et fjernt planetsystem. Planeten har massen $m = 5.97 \cdot 10^{24}\text{ kg}$ og er i cirkulært kredsløb omkring en stjerne. Omløbstiden er $1039$ døgn.

Stjernen har massen $M = 2.43 \cdot 10^{29}\text{ kg}$.

Hvad er afstanden fra planeten til stjernen?

- **A)** $5.27 \cdot 10^{6}\text{ km}$
- **B)** $9.62 \cdot 10^{6}\text{ km}$
- **C)** $11.5 \cdot 10^{6}\text{ km}$
- **D)** $32.6 \cdot 10^{6}\text{ km}$
- **E)** $50.0 \cdot 10^{6}\text{ km}$
- **F)** $74.3 \cdot 10^{6}\text{ km}$
- **G)** $126 \cdot 10^{6}\text{ km}$
- **H)** $149 \cdot 10^{6}\text{ km}$
- **I)** $188 \cdot 10^{6}\text{ km}$
- **J)** $275 \cdot 10^{6}\text{ km}$
- **K)** Ved ikke

**Korrekt svar:** H

**Løsning:**

For cirkulært kredsløb gælder om omløbstiden

$$T = \frac{2\pi r^{3/2}}{\sqrt{GM}}$$

hvor $r$ er afstanden til centrum i cirkelbevægelsen (her stjernens centrum). Omløbstiden $T$ i SI-enheden sekunder er

$$T = 1039\text{ døgn} \cdot \frac{24\text{ timer}}{\text{døgn}} \cdot \frac{60\text{ min}}{\text{time}} \cdot \frac{60\text{ s}}{\text{min}} = 8.98 \cdot 10^{7}\text{ s}$$

og ved at isolere radius i udtrykket for omløbstiden fås

$$r = \left(\frac{T\sqrt{GM}}{2\pi}\right)^{2/3} = \left(\frac{8.98 \cdot 10^{7}\text{ s} \cdot \sqrt{6.67 \cdot 10^{-11}\text{ N m}^2/\text{kg}^2 \cdot 2.43 \cdot 10^{29}\text{ kg}}}{2\pi}\right)^{2/3} = 1.49 \cdot 10^{8}\text{ km}$$

Størrelsen af stjernens og planetens radius er ubetydelig i forhold til dette tal, men skal i princippet trækkes fra for at få afstanden fra stjernens overflade til planeten.

H er korrekt.

---

## Spørgsmål 11

Et lod med massen $m = 1.00\text{ kg}$ hænger i en snor som over en masseløs, friktionsfri trisse er forbundet til aksen af en solid cylinder der ruller på et skråplan. Skråplanet danner en vinkel $\theta = 30^\circ$ med vandret. Cylinderen har samme masse som loddet og radius $r = 8\text{ cm}$.

Loddet slippes nu fra hvile. Hvad er klodsens fart når denne er faldet en distance $d = 10\text{ cm}$?

[Diagram: A solid black right-triangular inclined plane sloping upward from left to right. A blue circle (side view of the solid cylinder) rests on the inclined surface. At the upper-right apex of the ramp is a small circular pulley mounted on a short vertical post. A string connects the center axle of the cylinder, running parallel to and up the incline, over the pulley, and vertically downward past the right side of the ramp to a hanging blue square block.]

- **A)** $0.42\ \frac{\text{m}}{\text{s}}$
- **B)** $0.57\ \frac{\text{m}}{\text{s}}$
- **C)** $0.63\ \frac{\text{m}}{\text{s}}$
- **D)** $0.68\ \frac{\text{m}}{\text{s}}$
- **E)** $0.71\ \frac{\text{m}}{\text{s}}$
- **F)** $0.77\ \frac{\text{m}}{\text{s}}$
- **G)** $0.81\ \frac{\text{m}}{\text{s}}$
- **H)** $1.26\ \frac{\text{m}}{\text{s}}$
- **I)** Ved ikke

**Korrekt svar:** C

**Løsning:**

Vi anvender bevarelse af mekanisk energi og sætter nulpunktet for potentiel energi for delsystemerne cylinder (c) og klods (k) ved deres begyndelsesposition. For cylinderen anvendes ligeledes det geometriske bånd $v_c = r\omega$ grundet rulning uden glidning, samt $v_c = v_k = v$.

Efter 10 cm har de følgende energi $E = K_k + U_k + K_c + U_c = 0$ og $I = \frac{1}{2}mr^2$

$$K_k = \frac{1}{2}mv^2 \qquad U_k = -mgd$$

$$K_c = \frac{1}{2}mv^2 + \frac{1}{2}I\omega^2 \qquad U_c = mgd\sin\theta$$

Hvilket giver

$$v = \sqrt{\frac{4}{5}gd(1 - \sin\theta)} = 0.63\ \frac{\text{m}}{\text{s}}$$

Altså er det korrekte svar C).

---

## Spørgsmål 12

En homogen skive med inertimoment, $I_{1}$, er placeret på en vandret, glat overflade. Skiven roterer med en vinkelhastighed, $\omega_{1}$.

En anden skive med inertimoment, $I_{2}$, der ikke roterer, falder ned på den første skive. Efter et kort tidsrum roterer de to skiver med den fælles vinkelhastighed, $\omega_{2} = \frac{3}{5}\omega_{1}$.

[Diagram: Two coaxial horizontal circular disks stacked vertically with a gap between them. The bottom disk is blue and labeled $I_{1}$, with a vertical upward arrow from its center labeled $\omega_{1}$. The top disk is orange, directly above the bottom disk, and labeled $I_{2}$.]

Hvad er inertimomentet, $I_{2}$?

- **A)** $I_{2} = \frac{1}{2} I_{1}$
- **B)** $I_{2} = \frac{1}{3} I_{1}$
- **C)** $I_{2} = \frac{1}{4} I_{1}$
- **D)** $I_{2} = \frac{2}{3} I_{1}$
- **E)** $I_{2} = \frac{3}{4} I_{1}$
- **F)** $I_{2} = \frac{2}{5} I_{1}$
- **G)** $I_{2} = \frac{3}{5} I_{1}$
- **H)** $I_{2} = \frac{4}{5} I_{1}$
- **I)** $I_{2} = \frac{5}{3} I_{1}$
- **J)** Ved ikke

**Korrekt svar:** D

**Løsning:**

Da der ikke er noget ydre kraftmoment, er der bevarelse af impulsmoment i systemet. Impulsmomentet, $L = I\omega$, for systemet er før sammenstødet

$$L_{\text{før}} = I_1\omega_1 + I_2 \cdot 0 = I_1\omega_1$$

Efter stødet

$$L_{\text{efter}} = I_1\omega_2 + I_2\omega_2 = (I_1 + I_2)\omega_2 = (I_1 + I_2)\frac{3}{5}\omega_1$$

Bruges nu impulsmomentbevarelse, $L_{\text{før}} = L_{\text{efter}}$, fås

$$I_1\omega_1 = (I_1 + I_2)\frac{3}{5}\omega_1$$

Hvilket giver $I_2 = \frac{2}{3} I_1$. Det rigtige svar er altså D).

---

## Spørgsmål 13

En vanddråbe på $8.0\text{ mg}$ falder fra en sky $1.0\text{ km}$ oppe og bremses af friktion fra luften. Vi antager en konstant luftmodstand der påvirker regndråben på $1.4 \cdot 10^{-4}\text{ N}$.

Hvor meget opvarmes regndråben af friktionen?

- **A)** $0.5\text{ K}$
- **B)** $1.1\text{ K}$
- **C)** $2.9\text{ K}$
- **D)** $3.1\text{ K}$
- **E)** $3.4\text{ K}$
- **F)** $4.2\text{ K}$
- **G)** $6.3\text{ K}$
- **H)** $10.7\text{ K}$
- **I)** Ved ikke

**Korrekt svar:** F

**Løsning:**

Det udførte arbejde er kraft · vej, altså

$$W = F \cdot d = 1.4 \cdot 10^{-4}\text{ N} \cdot 1000\text{ m} = 0.14\text{ J}$$

Opvarmningen er givet med varmekapaciteten $W = Q = m c \Delta T$ og vi får dermed

$$\Delta T = \frac{Q}{m c} = \frac{0.14\text{ J}}{8\cdot 10^{-6}\text{ kg} \cdot 4186\ \frac{\text{J}}{\text{kg}\cdot\text{K}}} = 4.2\text{ K}$$

Matlab:

Drag force er $\frac{1}{2} \cdot 1.293 \cdot 9^2 \cdot 0.38 \cdot \pi \cdot (0.15 \cdot 10^{-2})^2$, hvor drag coefficienten er $0.38$.

Svarmulighed F) er således korrekt.

---

## Spørgsmål 14

En cylinder med et stempel er fyldt med en idealgas ved $20\ ^\circ\text{C}$. Du skubber nu stemplet ind langsomt, så temperaturen af gassen ikke ændrer sig. I denne proces udføres et arbejde på $560\text{ J}$ på gassen.

Hvad er ændringen i entropi af gassen i denne proces?

- **A)** $1.91\text{ J/K}$
- **B)** $-1.91\text{ J/K}$
- **C)** $8.6\text{ J/K}$
- **D)** $-8.6\text{ J/K}$
- **E)** $9.9\text{ J/K}$
- **F)** $-9.9\text{ J/K}$
- **G)** $28.0\text{ J/K}$
- **H)** $-28.0\text{ J/K}$
- **I)** Ved ikke

**Korrekt svar:** B

**Løsning:**

Da vi ikke har nogen temperaturændring er den indre energi konstant så $\Delta U = 0$ og vi har derfor at $Q = W$. Dermed bliver entropiændringen

$$\Delta S = \frac{\Delta Q}{T} = \frac{-560\text{ J}}{(20 + 273.15)\text{ K}} = -1.91\text{ J/K}$$

Bemærk at ændringen er negativ fordi der udføres arbejde på gassen, så arbejdet er negativt.

Svarmulighed B) er således korrekt.

---

## Spørgsmål 15

En termodynamisk kredsproces forløber som vist i diagrammet til højre. Gassen er en monoatomisk idealgas med $1.3\text{ mol}$. Processen $cd$ er en adiabat og $da$ en isoterm.

[Diagram: A $p$-$V$ diagram with vertical axis $p\text{ [Pa]}$ and horizontal axis $V\text{ [m}^{3}\text{]}$. Four states $a$, $b$, $c$, and $d$ are marked with black dots and connected in a closed counterclockwise cycle $a \to b \to c \to d \to a$: $a \to b$ is a vertical straight line pointing downward (constant volume, decreasing pressure); $b \to c$ is a horizontal straight line pointing right (constant pressure, increasing volume); $c \to d$ is a curve pointing upward and to the left (adiabatic compression); $d \to a$ is a less steeply sloped curve continuing upward and to the left (isothermal compression) back to $a$.]

Ved hvilke processer tilføres/fjernes der varme?

- **A)** For $ab$ er $Q > 0$.
- **B)** For $ab$ er $Q < 0$.
- **C)** For $bc$ er $Q > 0$.
- **D)** For $bc$ er $Q < 0$.
- **E)** For $cd$ er $Q > 0$.
- **F)** For $cd$ er $Q < 0$.
- **G)** For $da$ er $Q > 0$.
- **H)** For $da$ er $Q < 0$.
- **I)** Ved ikke

**Korrekt svar:** B+C+H

**Løsning:**

Temperaturen falder fra $a$ til $b$, derfor fjernes varme. Fra $b$ til $c$ stiger temperaturen så der tilføjes varme. Fra $c$ til $d$ er processen adiabatisk, så der tilføres eller fjernes ikke varme og fra $d$ til $a$ er den isoterm og der afgives varme.

Svarmulighed B), C) og H) er således korrekte.

---

## Spørgsmål 16

*[Fortsættelse af foregående spørgsmål]*

I punktet $a$ er volumen $V_{a} = 1.10\text{ L}$ og temperaturen $T_{a} = 77.0\ ^\circ\text{C}$, i punktet $b$ er temperaturen $T_{b} = 17.0\ ^\circ\text{C}$, og i punktet $c$ er $T_{c} = 62.0\ ^\circ\text{C}$, hvad er da volumet i punktet $c$?

- **A)** $1.38\text{ L}$
- **B)** $1.27\text{ L}$
- **C)** $3.95\text{ L}$
- **D)** $4.01\text{ L}$
- **E)** $5.17\text{ L}$
- **F)** $6.45\text{ L}$
- **G)** $7.30\text{ L}$
- **H)** $8.16\text{ L}$
- **I)** Ved ikke

**Korrekt svar:** B

**Løsning:**

Vi udnytter at $V_b = V_a$ og $p_b = p_c$. Altså:

$$p_b = \frac{nRT_b}{V_a} \qquad \text{og} \qquad V_c = \frac{nRT_c}{p_c} = \frac{nRT_c}{p_b} = \frac{nRT_c}{\frac{nRT_b}{V_a}} = V_a\frac{T_c}{T_b}$$

$$V_c = 1.10\text{ L} \cdot \frac{335.15\text{ K}}{290.15\text{ K}} = 1.27\text{ L}$$

Svarmulighed B) er således korrekt.

---

## Spørgsmål 17

*[Fortsættelse af foregående spørgsmål]*

Hvad er volumenet i punktet $d$?

- **A)** $1.16\text{ L}$
- **B)** $2.27\text{ L}$
- **C)** $1.19\text{ L}$
- **D)** $2.36\text{ L}$
- **E)** $0.92\text{ L}$
- **F)** $1.14\text{ L}$
- **G)** $2.54\text{ L}$
- **H)** $1.23\text{ L}$
- **I)** $3.41\text{ L}$
- **J)** Ved ikke

**Korrekt svar:** C

**Løsning:**

For at finde punktet $d$ skal vi matche adiabaten $cd$ og isotermen $da$. Vi ved fra adiabaten at

$$T_c V_c^{\gamma-1} = T_d V_d^{\gamma-1}$$

og fra isotermen at $T_a = T_d$. Vi husker at $\gamma = 1.666$. Dermed får vi

$$V_d = \left(\frac{T_c}{T_a} V_c^{\gamma-1}\right)^{\frac{1}{\gamma-1}} = V_c \left(\frac{T_c}{T_a}\right)^{\frac{1}{\gamma-1}} = 1.19\text{ L}$$

Svarmulighed C) er således korrekt.

---

## Spørgsmål 18

*[Fortsættelse af foregående spørgsmål]*

Fire numerisk lige store punktladninger er placeret i et kvadrats hjørner i $x$-$y$ planet, som vist på figuren. De to røde punktladninger på $x$-aksen har hver den positive ladning $q$, de to blå punktladninger på $y$-aksen har hver den negative ladning $-q$.

Nulpunktet for den elektrostatiske potentielle energi sættes i det uendelig fjerne.

[Diagram: An $x$-$y$ coordinate system with the horizontal $x$-axis pointing right and the vertical $y$-axis pointing upward, intersecting at the origin $(0,0)$. A shaded grey square tilted $45^\circ$ (diamond orientation) is centered at the origin, with all four sides labeled with length $a$. Four numbered point charges sit at its vertices: Charge 1 (red circle) on the negative $x$-axis (left vertex), labeled $q$; Charge 2 (blue circle) on the positive $y$-axis (top vertex), labeled $-q$; Charge 3 (red circle) on the positive $x$-axis (right vertex), labeled $q$; Charge 4 (blue circle) on the negative $y$-axis (bottom vertex), labeled $-q$.]

Hvilke af følgende udsagn er korrekte:

- **A)** Det elektriske felt er nul i punktet $(0,0)$
- **B)** Det elektriske felt er nul i alle punkter på $x$-aksen
- **C)** Det elektriske felt er nul i alle punkter på $y$-aksen
- **D)** Den samlede elektrostatiske kraft på ladning 1 er rettet i $x$-aksens retning (mod højre)
- **E)** Den samlede elektrostatiske kraft på ladning 2 er rettet i $y$-aksens retning (lige op)
- **F)** Den samlede potentielle energi af ladningskonfigurationen er positiv
- **G)** Den samlede potentielle energi af ladningskonfigurationen er nul
- **H)** Ved ikke

**Korrekt svar:** A+D

**Løsning:**

A er korrekt: Felterne fra 1 og 3 er lige store og modsatrettede i $(0,0)$, tilsvarende for 2 og 4.

B og C er forkerte: F.eks. i punktet $\left(\frac{a}{\sqrt{2}}, 0\right)$, hvor ladning 3 sidder, må feltet være parallelt med x-aksen og vi finder

$$E_x = E_{1,x} + E_{2,x} + E_{4,x} = \frac{q}{4\pi\varepsilon_0}\left(-\frac{2}{a^2}\cdot\frac{1}{\sqrt{2}} + \frac{1}{(\sqrt{2}a)^2}\right) = \frac{q}{4\pi\varepsilon_0}\left(-\frac{\sqrt{2}}{a^2} + \frac{1}{2a^2}\right) < 0 \neq 0$$

F.eks. i punktet $\left(0, \frac{a}{\sqrt{2}}\right)$, hvor ladning 2 sidder, må feltet være rettet langs y og vi finder

$$E_y = E_{1,y} + E_{3,y} + E_{4,y} = \frac{q}{4\pi\varepsilon_0}\left(\frac{2}{a^2}\cdot\frac{1}{\sqrt{2}} - \frac{1}{(\sqrt{2}a)^2}\right) = \frac{q}{4\pi\varepsilon_0}\left(\frac{\sqrt{2}}{a^2} - \frac{1}{2a^2}\right) > 0 \neq 0$$

D er korrekt og E forkert. Ud fra ovenstående om det elektriske felts retning ved punktladningernes position samt at $\vec{F} = q\vec{E}$ ser vi at den elektrostatiske kraft på de fire punktladninger alle peger mod origo. Alternativt, kan Coulombkraften beregnes.

F og G er forkerte, jf.

$$U_{\text{total}} = \sum_{i<j} \frac{q_i q_j}{4\pi\varepsilon_0 r_{ij}} = -\frac{q^2}{4\pi\varepsilon_0 a} + \frac{q^2}{4\pi\varepsilon_0\sqrt{2}a} - \frac{q^2}{4\pi\varepsilon_0 a} - \frac{q^2}{4\pi\varepsilon_0 a} + \frac{q^2}{4\pi\varepsilon_0\sqrt{2}a} - \frac{q^2}{4\pi\varepsilon_0 a} = -\frac{q^2}{\pi\varepsilon_0 a} + \frac{q^2}{2\pi\varepsilon_0\sqrt{2}a} < 0$$

---

## Spørgsmål 19

I en kvadratisk strømkreds med sidelængde $a = 30.0\text{ cm}$ løber strømmen $i = 3.00\text{ A}$.

I en lang lige ledning løber strømmen $I = 7.00\text{ A}$.

Strømkredsen placeres i en afstand $h = 10.0\text{ cm}$ fra ledningen, som vist på figuren, således at strømkredsen er over ledningen i papirets plan og at to af siderne i strømkredsen er parallelle med ledningen og to af siderne er vinkelrette på ledningen.

[Diagram: A long straight horizontal wire at the bottom carries current $I$ to the right. Directly above the wire in the plane of the page is a square current loop of side length $a$ (marked by a vertical double-headed arrow on the right) whose bottom horizontal edge is separated from the straight wire by a distance $h$ (marked by a vertical double-headed arrow). The current $i$ circulates counterclockwise around the square loop: leftward along the top edge, downward along the left edge, rightward along the bottom edge, and upward along the right edge.]

Hvad er den samlede kraft på strømkredsen?

- **A)** $1.26 \cdot 10^{-5}\text{ N}$, nedadrettet
- **B)** $1.89 \cdot 10^{-6}\text{ N}$, nedadrettet
- **C)** $3.15 \cdot 10^{-6}\text{ N}$, nedadrettet
- **D)** $9.45 \cdot 10^{-6}\text{ N}$, nedadrettet
- **E)** $1.26 \cdot 10^{-5}\text{ N}$, opadrettet
- **F)** $1.89 \cdot 10^{-6}\text{ N}$, opadrettet
- **G)** $3.15 \cdot 10^{-6}\text{ N}$, opadrettet
- **H)** $9.45 \cdot 10^{-6}\text{ N}$, opadrettet
- **I)** Ved ikke

**Korrekt svar:** D

**Løsning:**

Magnetfeltet fra strømmen i ledningen er $B = \frac{\mu_0 I}{2\pi r}$. B-feltet er rettet ud af papiret henover strømkredsen. Den magnetiske kraft på de lodrette strømstykker i kredsen er modsatrettede (rettet mod venstre for det venstre stykke og mod højre for det højre stykke) og lige store, så der er ikke en nettokraft derfra. Den magnetiske kraft på det nederste strømstykke i kredsen er rettet nedad, mens kraften på det øverste strømstykke er rettet opad og er mindre. Den samlede nedadrettede kraft bestemmes:

$$F = i a B(h) - i a B(h + a) = \frac{i a \mu_0 I}{2\pi h} - \frac{i a \mu_0 I}{2\pi (h + a)} = \frac{i a \mu_0 I}{2\pi}\left(\frac{1}{h} - \frac{1}{h + a}\right)$$

$$= \frac{3.00\text{ A} \cdot 0.300\text{ m} \cdot 4\pi\cdot 10^{-7}\ \frac{\text{T m}}{\text{A}} \cdot 7.00\text{ A}}{2\pi}\left(\frac{1}{0.100\text{ m}} - \frac{1}{0.400\text{ m}}\right) = 9.45\cdot 10^{-6}\text{ N}$$

Altså er svar D) korrekt.

---

## Spørgsmål 20

En klor-ion ($\text{Cl}^{-}$) bevæger sig med hastigheden $v = 2.76 \cdot 10^{4}\text{ m/s}$ ind i et område på $5\text{ cm} \times 10\text{ cm}$ med et homogent magnetfelt på $1\text{ T}$ vinkelret på området som vist på figuren (magnetfeltet peger ind i papirets plan).

Klor-ionen har ladningen $e = -1.602 \cdot 10^{-19}\text{ C}$ og massen $35\text{ AMU}$. $1\text{ AMU} = 1.661 \cdot 10^{-27}\text{ kg}$.

[Diagram: A rectangular region of width $5\text{ cm}$ (horizontal double-headed arrow along the bottom labeled `5 cm`) and height $10\text{ cm}$ containing a $4 \times 8$ array of blue crosses ($\times$) representing a uniform magnetic field pointing into the plane of the page. At the vertical midpoint of the left edge, a horizontal rightward arrow labeled $\text{Cl}^{-}$ and $\boldsymbol{v}$ enters the region perpendicularly. Eight dashed trajectories branch from the entry point to labeled exit points on the boundary: D, E, and F are semicircular arcs curving upward and exiting through the left edge above the entry point (D roughly $1\text{ cm}$, E roughly $2\text{ cm}$, F roughly $4\text{ cm}$ diameter); G is a larger circular arc exiting through the top edge near the upper-right corner; H is a straight horizontal dashed line to the midpoint of the right edge; C, B, and A are semicircular arcs curving downward and exiting through the left edge below the entry point, symmetric to D, E, and F (C roughly $1\text{ cm}$, B roughly $2\text{ cm}$, A roughly $4\text{ cm}$).]

I hvilket punkt forlader klor-ionen igen området?

- **A)** I punktet A
- **B)** I punktet B
- **C)** I punktet C
- **D)** I punktet D
- **E)** I punktet E
- **F)** I punktet F
- **G)** I punktet G
- **H)** I punktet H
- **I)** Ved ikke

**Korrekt svar:** B

**Løsning:**

Klor-ionen laver en cirkulær banebevægelse, med uret, pga. kraften $\vec{F} = q\vec{v} \times \vec{B}$, dvs. punkterne A-C er mulige udgange. Der gælder at radius i banebevægelsen er

$$R = \frac{mv}{|e|B} = \frac{35 \cdot 1.661\cdot 10^{-27}\text{ kg} \cdot 2.76\cdot 10^4\text{ m/s}}{1.602\cdot 10^{-19}\text{ C} \cdot 1\text{ T}} = 100.15\cdot 10^{-4}\text{ m} = 1.00\cdot 10^{-2}\text{ m} = 1.00\text{ cm}$$

og med den givne udstrækning af området med B-feltet ($5\text{ cm} \times 10\text{ cm}$), og afstanden $2R$ fra start, så er svaret punktet B.
