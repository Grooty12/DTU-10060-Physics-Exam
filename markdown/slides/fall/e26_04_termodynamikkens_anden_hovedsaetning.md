---
title: "Uge 4 | Termodynamik: Termodynamikkens Anden Hovedsætning"
source: "Slides/E26__04__termodynamikkens_anden_hovedsætning__10060__alec.pdf"
category: "slides/fall"
language: "da"
pages: 52
topics:
  - "Varmemaskiner (Heat Engines) og effektivitet"
  - "Otto-, Diesel- og Stirling-cyklus"
  - "Kølemaskiner og varmepumper (COP / ydelsesfaktor)"
  - "Termodynamikkens anden hovedsætning (Kelvin–Planck og Clausius)"
  - "Reversible og irreversible processer (fri ekspansion)"
  - "Carnot-cyklus, Carnot-varmemaskine og Carnot-kølemaskine"
  - "Entropi og entropiændring i termodynamiske processer"
  - "Formelsamling for termodynamik og kinetisk gasteori"
---

# E26 04: Termodynamikkens Anden Hovedsætning

- **Course:** 10060 Fysik (PG) | temperatur og varme
- **Week / Lecture:** Uge 4 | Termodynamik (E26 04)
- **Lecturer:** Alexander Simon Thrysøe | Danmarks Tekniske Universitet (DTU)

---

## Slide 1: Cover Slide

*(DTU logo-only cover slide on purple background.)*

---

## Slide 2: Termodynamikkens Anden Hovedsætning

*(Title slide)*

**Uge 4 | Termodynamik**

# Termodynamikkens Anden Hovedsætning

---

## Slide 3: Join the Vevox session

- Go to **vevox.app**
- Enter the session ID: **155-033-285**
- Or scan the QR code

[Diagram: QR code linking to Vevox session ID 155-033-285.]

---

## Slide 4: Hvad lærte jeg sidst?

Poll results (bar chart):

| Emne | Andel |
| --- | --- |
| Termodynamikkens første hovedsætning $\Delta E = Q - W$ | $2.44\%$ |
| Molære varmekapacitet ved konstant tryk $C_P = C_V + R$ | $36.59\%$ |
| Regne $\Delta E, Q, W$ for proces der er isochor/-bar/-term/adiabatisk | $60.98\%$ |

---

## Slide 5: Hvad lærte jeg sidst?

**Problem 57** An ideal gas expands isothermally along AB and does $700\text{ J}$ of work (see below). (a) How much heat does the gas exchange along AB? (b) The gas then expands adiabatically along BC and does $400\text{ J}$ of work. When the gas returns to A along CA, it exhausts $100\text{ J}$ of heat to its surroundings. How much work is done on the gas along this path?

[Diagram: $pV$-diagram with vertical axis $p$ and horizontal axis $V$. A clockwise closed thermodynamic cycle connects states $A$ (top-left, high $p$, small $V$), $B$ (middle, intermediate $p$ and $V$), and $C$ (bottom-right, low $p$, large $V$). Process $A \to B$ curves downward and right (isothermal expansion); process $B \to C$ curves more steeply downward and right (adiabatic expansion); process $C \to A$ curves upward and left back to $A$ (compression).]

---

## Slide 6: Hvad gælder altid for en kredsproces? *(Vevox Question Slide)*

**Vevox Question (ID: 155-033-285):** Hvad gælder altid for en kredsproces?

- $\Delta E = 0$ *(0%)*
- $\Delta E = Q$ *(0%)*
- $\Delta E = W$ *(0%)*
- $Q = W$ *(0%)*

---

## Slide 7: Hvad gælder altid for en kredsproces? *(Vevox Results Slide)*

**Vevox Results (ID: 155-033-285):** Hvad gælder altid for en kredsproces?

- $\Delta E = 0$ *(0%)*
- $\Delta E = Q$ *(0%)*
- $\Delta E = W$ *(0%)*
- $Q = W$ *(0%)*

*(No live responses recorded on the slide.)*

---

## Slide 8: Hvad skal jeg lære i dag?

- Beskrive hovedprincipperne i, og beregne effektivitet/ydelsesfaktor for, en varmemaskine og kølemaskine/varmepumpe
- Fremstille termodynamikkens 2. hovedsætning og dens konsekvenser for varmemaskiner og kølemaskiner/varmepumper
- Udregne effektivitet/ydelsesfaktor for en varmemaskine og kølemaskine/varmepumpe drevet af en Carnot-cyklus
- Beskrive termodynamikkens 2. hovedsætning ved entropibegrebet og udregne entropiændringen i termodynamiske processer

---

## Slide 9: Varmemaskine (motor)

For en kredsproces er $\Delta E = 0$, så fra første hovedsætning er $W = Q$

Dette kan bruges i en varmemaskine (motor), hvor et system kan modtage varme $Q_{\text{h}} > 0$ fra et varmereservoir med temperaturen $T_{\text{h}}$ og afgive varme $Q_{\text{c}} < 0$ til en kuldereservoir med temperaturen $T_{\text{c}}$.

Effektiviteten $e$ af en varmemaskine er defineret ved

$$e = \frac{W}{Q_{\text{H}}} = \frac{Q_{\text{H}} + Q_{\text{C}}}{Q_{\text{H}}} = 1 + \frac{Q_{\text{C}}}{Q_{\text{H}}}$$

[Diagram: Energy-flow schematic of a heat engine ("Engine", represented by a circle) operating between a hot reservoir at temperature $T_{\text{h}}$ (red top block) and a cold reservoir at temperature $T_{\text{c}}$ (blue bottom block). A downward red arrow labeled $Q_{\text{h}}$ enters the engine from $T_{\text{h}}$; a rightward green arrow labeled $W$ leaves the engine as mechanical work output; a downward blue arrow labeled $Q_{\text{c}}$ leaves the engine into $T_{\text{c}}$.]

---

## Slide 10: Varmemaskine

Hvad er effektiviteten af varmemaskinen vi regnede på i lige før?

[Diagram: Same clockwise $pV$-diagram ($A \to B \to C \to A$) from Slide 5 with vertical axis $p$ and horizontal axis $V$.]

| Proces | $Q$ | $W$ | $\Delta E = Q - W$ |
| --- | --- | --- | --- |
| AB | $700\text{ J}$ | $700\text{ J}$ | $0\text{ J}$ |
| BC | $0\text{ J}$ | $400\text{ J}$ | $-400\text{ J}$ |
| CA | $-100\text{ J}$ | $-500\text{ J}$ | $400\text{ J}$ |

---

## Slide 11: Hvad er effektiviteten af kredsprocessen? *(Vevox Question Slide)*

**Vevox Question (ID: 155-033-285):** Hvad er effektiviteten af kredsprocessen?

- $14\ \%$ *(0%)*
- $68\ \%$ *(0%)*
- $86\ \%$ *(0%)*
- $114\ \%$ *(0%)*

| Proces | $Q$ | $W$ | $\Delta E = Q - W$ |
| --- | --- | --- | --- |
| AB | $700\text{ J}$ | $700\text{ J}$ | $0\text{ J}$ |
| BC | $0\text{ J}$ | $400\text{ J}$ | $-400\text{ J}$ |
| CA | $-100\text{ J}$ | $-500\text{ J}$ | $400\text{ J}$ |

---

## Slide 12: Hvad er effektiviteten af kredsprocessen? *(Vevox Results Slide)*

**Vevox Results (ID: 155-033-285):** Hvad er effektiviteten af kredsprocessen?

- $14\ \%$ *(0%)*
- $68\ \%$ *(0%)*
- $86\ \%$ *(0%)*
- $114\ \%$ *(0%)*

*(Includes the same AB/BC/CA table as Slide 11. No live responses recorded on the slide.)*

---

## Slide 13: Varmemaskine

### Otto cyklus

- AB: adiabatisk
- BC: isochor
- CD: adiabatisk
- DA: isochor

[Diagram: $pV$-diagram of an Otto cycle. Vertical axis $p$ with tick $p_0$; horizontal axis $V$ with ticks $V_B = V_C$ and $V_A = V_D$. A horizontal bidirectional intake/exhaust stroke connects $O$ (at $p_0$) and $A$ (at $V_A = V_D, p_0$). Clockwise closed loop $A \to B \to C \to D \to A$: $A \to B$ adiabatic compression curving up-left from $V_A$ to $V_B$; $B \to C$ vertical isochoric heating at $V_B = V_C$ with heat input arrow $Q_1$ entering from the left; $C \to D$ adiabatic expansion curving down-right from $V_C$ to $V_D$; $D \to A$ vertical isochoric cooling at $V_A = V_D$ with heat exhaust arrow $Q_2$ leaving to the right.]

### Diesel cyklus

- AB: adiabatisk
- BC: isobar
- CD: adiabatisk
- DA: isochor

[Diagram: $pV$-diagram of a Diesel cycle. Vertical axis $p$ with ticks $p_0$ and $p_B = p_C$; horizontal axis $V$ with ticks $V_B$, $V_C$, and $V_A = V_D$. Horizontal bidirectional stroke from $O$ to $A$ at $p_0$. Clockwise closed loop $A \to B \to C \to D \to A$: $A \to B$ adiabatic compression curving up-left from $(V_A, p_0)$ to $(V_B, p_B)$; $B \to C$ horizontal isobaric expansion at $p_B = p_C$ from $V_B$ to $V_C$ with heat input arrow $Q_1$ entering from above; $C \to D$ adiabatic expansion curving down-right from $V_C$ to $V_D$; $D \to A$ vertical isochoric cooling at $V_A = V_D$ with heat exhaust arrow $Q_2$ leaving to the right.]

### Stirling cyklus

- AB: isotherm
- BC: isochor
- CD: isotherm
- DA: isochor

[Diagram: $pV$-diagram of a Stirling cycle. Vertical axis $p\text{ (atm)}$ with ticks $13, 17, 26, 34$; horizontal axis $V\text{ (m}^3\text{)}$ with ticks $0.10$ and $0.20$. Clockwise closed loop connecting $A(0.10\text{ m}^3, 34\text{ atm}) \to B(0.20\text{ m}^3, 17\text{ atm}) \to C(0.20\text{ m}^3, 13\text{ atm}) \to D(0.10\text{ m}^3, 26\text{ atm}) \to A$: $A \to B$ isothermal expansion curve; $B \to C$ vertical isochoric cooling; $C \to D$ isothermal compression curve; $D \to A$ vertical isochoric heating.]

---

## Slide 14: Kølemaskine

For en kredsproces er $\Delta E = 0$, så fra første hovedsætning er $W = Q$

Dette kan bruges i en kølemaskine, hvor et system kan modtage varme $Q_{\text{c}} > 0$ fra et kuldereservoir med temperaturen $T_{\text{c}}$ og afgive varme $Q_{\text{h}} < 0$ til en varmereservoir med temperaturen $T_{\text{h}}$.

Ydelsesfaktoren $K_{\text{R}}$ (COP) for en kølemaskine er defineret ved

$$K_{\text{R}} = -\frac{Q_{\text{c}}}{W} = -\frac{Q_{\text{c}}}{Q_{\text{c}} + Q_{\text{h}}} = -\frac{1}{1 + Q_{\text{h}}/Q_{\text{c}}}$$

Ydelsesfaktoren $K_{\text{P}}$ (COP) for en varmepumpe er definet ved

$$K_{\text{P}} = \frac{Q_{\text{h}}}{W} = \frac{Q_{\text{h}}}{Q_{\text{h}} + Q_{\text{c}}} = \frac{1}{1 + Q_{\text{c}}/Q_{\text{h}}} = K_{\text{R}} + 1$$

[Diagram: Energy-flow schematic of a "Refrigerator or heat pump" (circle) between a hot reservoir $T_{\text{h}}$ (red top block) and a cold reservoir $T_{\text{c}}$ (blue bottom block). An upward blue arrow labeled $Q_{\text{c}}$ enters the circle from $T_{\text{c}}$; a leftward green arrow labeled $W$ enters the circle as work input; an upward red arrow labeled $Q_{\text{h}}$ leaves the circle into $T_{\text{h}}$.]

---

## Slide 15: Kølemaskine

[Diagram (left): Cross-sectional physical schematic of a household refrigerator. Inside the top of the insulated cabinet, serpentine coils labeled "Evaporator" absorb "HEAT" (two upward red arrows) from the interior. Cool fluid enters the evaporator from an "Expansion valve" at the upper right. Warm fluid flows upward into the expansion valve from vertical coils with "Radiator fins" labeled "Condenser" on the outside back of the refrigerator, which rejects "HEAT" (two rightward red arrows) to the room. At the bottom, a "Compressor pump" compresses "Low pressure vapor" returning from the evaporator into "High pressure vapor" flowing into the bottom of the condenser.]

[Diagram (right): Energy-flow schematic of a "Refrigerator or heat pump" operating between $T_{\text{c}}$ and $T_{\text{h}}$, with $Q_{\text{c}}$ entering from $T_{\text{c}}$, work $W$ entering from the right, and $Q_{\text{h}}$ leaving into $T_{\text{h}}$.]

---

## Slide 16: Kølemaskine

Hvad gælder altid om en kølemaskine?

[Diagram: Same "Refrigerator or heat pump" energy-flow schematic ($T_{\text{c}} \to Q_{\text{c}} \to \text{cycle} \leftarrow W \to Q_{\text{h}} \to T_{\text{h}}$) as Slide 14.]

---

## Slide 17: Hvad gælder altid om en kølemaskine? *(Vevox Question Slide)*

**Vevox Question (ID: 155-033-285):** Hvad gælder altid om en kølemaskine?

- Processen i pV-diagrammet går mod uret *(0%)*
- Ydelseskoefficienten for kølemaskine er mindre end 1 ($K_R < 1$) *(0%)*
- Ydelseskoefficienten for varmepumpe er større end 1 ($K_P > 1$) *(0%)*
- Det er muligt at lave en kølemaskine med $W = 0$ *(0%)*

---

## Slide 18: Hvad gælder altid om en kølemaskine? *(Vevox Results Slide)*

**Vevox Results (ID: 155-033-285):** Hvad gælder altid om en kølemaskine?

- Processen i pV-diagrammet går mod uret *(0%)*
- Ydelseskoefficienten for kølemaskine er mindre end 1 ($K_R < 1$) *(0%)*
- Ydelseskoefficienten for varmepumpe er større end 1 ($K_P > 1$) *(0%)*
- Det er muligt at lave en kølemaskine med $W = 0$ *(0%)*

*(No live responses recorded on the slide.)*

---

## Slide 19: Enhjørninger

[Diagram: Stylized cartoon illustration of a white unicorn head with pastel rainbow horn and mane, surrounded by colored stars on a black background.]

---

## Slide 20: Termodynamikkens Anden Hovedsætning

**Der findes ikke enhjørninger**

[Diagram: Red prohibition sign (circle with diagonal slash) over a pink unicorn head.]

---

## Slide 21: 100% effektiv varmemaskine

**(a) The "engine" statement of the second law of thermodynamics**

If a workless refrigerator were possible, it could be used in conjunction with an ordinary heat engine to form a $100\%$-efficient engine, converting heat $Q_{\text{H}} - |Q_{\text{C}}|$ completely to work.

[Diagram: Equivalence diagram between a hot reservoir $T_{\text{H}}$ (top, orange) and a cold reservoir $T_{\text{C}}$ (bottom, blue), with a decorative cartoon unicorn horn with a pink bow at the upper right corner. Left side: a "Workless refrigerator" (labeled "Impossible") transfers $Q_{\text{C}}$ upward from $T_{\text{C}}$ and delivers $|Q_{\text{C}}|$ to $T_{\text{H}}$ with no work input; beside it, an ordinary "Engine" absorbs $Q_{\text{H}}$ from $T_{\text{H}}$, produces work $W$ to the right, and exhausts $|Q_{\text{C}}|$ to $T_{\text{C}}$. Center double-headed arrow: "is equivalent to". Right side: a "100%-efficient engine" (labeled "Impossible") absorbs net heat $Q_{\text{H}} - |Q_{\text{C}}|$ from $T_{\text{H}}$ and converts all of it into work $W$, transferring zero heat to $T_{\text{C}}$.]

---

## Slide 22: Kølemaskine uden arbejde

**(b) The "refrigerator" statement of the second law of thermodynamics**

If a $100\%$-efficient engine were possible, it could be used in conjunction with an ordinary refrigerator to form a workless refrigerator, transferring heat $Q_{\text{C}}$ from the cold to the hot reservoir with no input of work.

[Diagram: Equivalence diagram between a hot reservoir $T_{\text{H}}$ (top, orange) and a cold reservoir $T_{\text{C}}$ (bottom, blue), with a decorative cartoon unicorn horn with a pink bow at the upper right corner. Left side: a "100%-efficient engine" (labeled "Impossible") absorbs heat $Q$ from $T_{\text{H}}$ and converts it completely into work $|W|$ which directly drives an ordinary "Refrigerator" that absorbs $Q_{\text{C}}$ from $T_{\text{C}}$ and delivers $|Q_{\text{H}}|$ to $T_{\text{H}}$. Center double-headed arrow: "is equivalent to". Right side: a "Workless refrigerator" (labeled "Impossible") transfers $Q_{\text{C}}$ from $T_{\text{C}}$ and delivers $|Q_{\text{C}}|$ to $T_{\text{H}}$ with no work input.]

---

## Slide 23: Termodynamikkens Anden Hovedsætning

1. **Varmemaskineformuleringen (Kelvin–Planck):**
   > Det er umuligt for ethvert system at gennemgå en proces, hvor det absorberer varme fra et reservoir ved en enkelt temperatur og fuldstændigt omdanner varmen til mekanisk arbejde, hvor systemet ender i samme tilstand som den begyndte.

2. **Kølemaskineformuleringen (Clausius):**
   > Det er umuligt for enhver proces udelukkende at resultere i overførsel af varme fra et koldere til et varmere objekt.

[Diagram: Displays both equivalence diagrams from Slides 21 and 22 stacked vertically on the left—(a) The "engine" statement of the second law of thermodynamics and (b) The "refrigerator" statement of the second law of thermodynamics—paired with the two Danish statement boxes on the right.]

---

## Slide 24: Hvad skal jeg lære i dag?

*(Mid-lecture learning objectives checkpoint)*

- Beskrive hovedprincipperne i, og beregne effektivitet/ydelsesfaktor for, en varmemaskine og kølemaskine/varmepumpe
- Fremstille termodynamikkens 2. hovedsætning og dens konsekvenser for varmemaskiner og kølemaskiner/varmepumper
- Udregne effektivitet/ydelsesfaktor for en varmemaskine og kølemaskine/varmepumpe drevet af en Carnot-cyklus
- Beskrive termodynamikkens 2. hovedsætning ved entropibegrebet og udregne entropiændringen i termodynamiske processer

---

## Slide 25: Reversible processer

Betragt en lukket og varmeisoleret beholder. Hvad gælder i processen $\text{a} \to \text{b}$?

[Diagram: Two side-by-side panels illustrating free expansion of a gas into a vacuum inside a rigid, thermally insulated container. Panel (a): Left half contains dense moving particles labeled "Gas", separated by a vertical "Wall" from the empty right half labeled "Vacuum". Panel (b): A small opening is opened in the middle of the dividing wall; caption "Gas fills the container", showing the gas particles distributed uniformly throughout both halves at half the original density.]

---

## Slide 26: Hvad gælder for processen med fri ekspansion af en gas i vakuum? *(Vevox Question Slide)*

**Vevox Question (ID: 155-033-285):** Hvad gælder for processen med fri ekspansion af en gas i vakuum?

- Der er ingen ændring i systemets indre energi ($\Delta E = 0$) *(0%)*
- Der er ingen varmeudveksling med omgivelserne ($Q = 0$) *(0%)*
- Der er intet arbejde gjort på/af omgivelserne $W = 0$ *(0%)*
- Der er ingen ændring i systemets entropi $\Delta S = 0$ *(0%)*

---

## Slide 27: Hvad gælder for processen med fri ekspansion af en gas i vakuum? *(Vevox Results Slide)*

**Vevox Results (ID: 155-033-285):** Hvad gælder for processen med fri ekspansion af en gas i vakuum?

- Der er ingen ændring i systemets indre energi ($\Delta E = 0$) *(0%)*
- Der er ingen varmeudveksling med omgivelserne ($Q = 0$) *(0%)*
- Der er intet arbejde gjort på/af omgivelserne $W = 0$ *(0%)*
- Der er ingen ændring i systemets entropi $\Delta S = 0$ *(0%)*

*(No live responses recorded on the slide.)*

---

## Slide 28: Reversible processer

- En reversibel proces for et system og dets omgivelser kan vendes om ved infinitisimale ændringer i omgivelsernes tilsvandsvariable
- Reversible processer er meget, meget langsomme, så systemet er i termisk ligevægt

---

## Slide 29: Carnot varmemaskinen

Hvad er den størst mulige effektivitet $e < 1$ en varmemaskine kan opnå?

For maksimal effektivitet, skal vi så vidt muligt *undgå irreversible delprocesser*:

- Være i termisk ligevægt når der er varmeudveksling med $T_{\text{C}}$ og $T_{\text{H}}$
  $=$ isoterme processer
- Sørge for, at der ikke er varmeudveksling, når maskinens temperatur $T$ er $T_{\text{C}} < T < T_{\text{H}}$

[Diagram (left): $pV$-diagram of a clockwise Carnot cycle $M \to N \to O \to P \to M$. Vertical axis $p$, horizontal axis $V$. $M \to N$: isothermal expansion curving down-right with heat input arrow $Q_{\text{h}}$ pointing into the curve; $N \to O$: steeper adiabatic expansion down-right; $O \to P$: isothermal compression curving up-left with heat rejection arrow $Q_{\text{c}}$ pointing downward out of the curve; $P \to M$: steeper adiabatic compression up-left.]

[Diagram (right): Standard heat engine energy-flow schematic between $T_{\text{h}}$ and $T_{\text{c}}$ with $Q_{\text{h}}$ entering from $T_{\text{h}}$, work $W$ exiting to the right, and $Q_{\text{c}}$ exiting into $T_{\text{c}}$.]

---

## Slide 30: Carnot varmemaskinen

- **MN (isoterm):**
  $$Q_{\text{h}} = W = \int_{V_1}^{V_2} p \, \mathrm{d}V = n R T_{\text{h}} \int_{V_{\text{M}}}^{V_{\text{N}}} \frac{1}{V} \, \mathrm{d}V = n R T_{\text{h}} \ln \frac{V_{\text{N}}}{V_{\text{M}}}$$
- **NO (adiabatisk):**
  $$T_{\text{h}} V_{\text{N}}^{\gamma - 1} = T_{\text{c}} V_{\text{O}}^{\gamma - 1}$$
- **OP (isoterm):**
  $$Q_{\text{c}} = n R T_{\text{c}} \ln \frac{V_{\text{P}}}{V_{\text{O}}}$$
- **PM (adiabatisk):**
  $$T_{\text{c}} V_{\text{P}}^{\gamma - 1} = T_{\text{h}} V_{\text{M}}^{\gamma - 1}$$

[Diagram: Same Carnot $pV$-diagram ($M \to N \to O \to P \to M$) and heat-engine energy-flow schematic as Slide 29.]

---

## Slide 31: Carnot varmemaskinen

- **MN (isoterm):**
  $$Q_{\text{h}} = W = \int_{V_1}^{V_2} p \, \mathrm{d}V = n R T_{\text{h}} \int_{V_{\text{M}}}^{V_{\text{N}}} \frac{1}{V} \, \mathrm{d}V = n R T_{\text{h}} \ln \frac{V_{\text{N}}}{V_{\text{M}}}$$
- **NO (adiabatisk):**
  $$T_{\text{h}} V_{\text{N}}^{\gamma - 1} = T_{\text{c}} V_{\text{O}}^{\gamma - 1}$$
- **OP (isoterm):**
  $$Q_{\text{c}} = n R T_{\text{c}} \ln \frac{V_{\text{P}}}{V_{\text{O}}}$$
- **PM (adiabatisk):**
  $$T_{\text{c}} V_{\text{P}}^{\gamma - 1} = T_{\text{h}} V_{\text{M}}^{\gamma - 1}$$

Effektiviteten $e = 1 + \frac{Q_{\text{c}}}{Q_{\text{h}}}$ af en Carnot maskine er

$$e_{\text{carnot}} = 1 - \frac{T_{\text{c}}}{T_{\text{h}}}$$

og er den teoretisk største effektivitet en varmemaskine kan opnå

---

## Slide 32: Carnot kølemaskinen

Tilsvarende er ydelsesfaktoren på en Carnot kølemaskine

$$K_{\text{R,carnot}} = \frac{T_{\text{c}}}{T_{\text{h}} - T_{\text{c}}}$$

og en Carnot varmepumpe

$$K_{\text{P,carnot}} = \frac{T_{\text{h}}}{T_{\text{h}} - T_{\text{c}}}$$

---

## Slide 33: Carnot maskinen

### EXAMPLE 4.2: The Carnot Engine

A Carnot engine has an efficiency of $0.60$ and the temperature of its cold reservoir is $300\text{ K}$. (a) What is the temperature of the hot reservoir? (b) If the engine does $300\text{ J}$ of work per cycle, how much heat is removed from the high-temperature reservoir per cycle? (c) How much heat is exhausted to the low-temperature reservoir per cycle?

---

## Slide 34: Hvad er svaret på opgave a)? *(Vevox Question Slide)*

**Vevox Question (ID: 155-033-285):** Hvad er svaret på opgave a)?

- $300\text{ K}$ *(0%)*
- $500\text{ K}$ *(0%)*
- $750\text{ K}$ *(0%)*
- $1000\text{ K}$ *(0%)*

---

## Slide 35: Hvad er svaret på opgave a)? *(Vevox Results Slide)*

**Vevox Results (ID: 155-033-285):** Hvad er svaret på opgave a)?

- $300\text{ K}$ *(0%)*
- $500\text{ K}$ *(0%)*
- $750\text{ K}$ *(0%)*
- $1000\text{ K}$ *(0%)*

*(No live responses recorded on the slide.)*

---

## Slide 36: Carnot maskinen

a. From $e = 1 - T_{\text{c}}/T_{\text{h}}$ we have

$$0.60 = 1 - \frac{300\text{ K}}{T_{\text{h}}},$$

so that the temperature of the hot reservoir is

$$T_{\text{h}} = \frac{300\text{ K}}{1 - 0.60} = 750\text{ K}.$$

b. By definition, the efficiency of the engine is $e = W/Q$, so that the heat removed from the high-temperature reservoir per cycle is

$$Q_{\text{h}} = \frac{W}{e} = \frac{300\text{ J}}{0.60} = 500\text{ J}.$$

c. From the first law, the heat exhausted to the low-temperature reservoir per cycle by the engine is

$$Q_{\text{c}} = Q_{\text{h}} - W = 500\text{ J} - 300\text{ J} = 200\text{ J}.$$

> **[Formula Verification Note]** In part (b), the textbook excerpt prints $e = W/Q$ without the subscript `h`; the exact definition is $e = W/Q_{\text{h}}$, which is what is immediately used to compute $Q_{\text{h}} = W/e = 500\text{ J}$. Also note that this OpenStax example treats $Q_{\text{c}}$ as a positive magnitude ($Q_{\text{c}} = Q_{\text{h}} - W = 200\text{ J}$), whereas the lecture's signed convention on Slides 9 and 47 writes $Q_{\text{c}} < 0$ with $W = Q_{\text{h}} + Q_{\text{c}}$ (giving $Q_{\text{c}} = -200\text{ J}$).

---

## Slide 37: Entropi

Entropi, $S$, er en termodynamisk tilstandsvariabel. For en reversibel proces ved konstant temperatur er ændringen i entropien givet ved

$$\Delta S = \frac{Q}{T}$$

Ved processer, hvor temperaturen ikke er konstant, deles processen op i mange infinitesimalt små delprocesser og entropiændringen er

$$\Delta S = \int_{\text{start}}^{\text{slut}} \frac{1}{T} \, \mathrm{d}Q$$

---

## Slide 38: Entropi

### EXAMPLE 4.7: Entropy Change of the Universe

Suppose we place $50\text{ g}$ of ice at $0\,^\circ\text{C}$ in contact with a heat reservoir at $20\,^\circ\text{C}$. Heat spontaneously flows from the reservoir to the ice, which melts and eventually reaches a temperature of $20\,^\circ\text{C}$. Find the change in entropy of (a) the ice and (b) the universe.

[Diagram: Illustration of a melting clear ice cube surrounded by puddles of meltwater.]

---

## Slide 39: Entropi

a. From Equation 4.10, the increase in entropy of the ice is

$$\begin{aligned}
\Delta S_{\text{ice}} &= \Delta S_1 + \Delta S_2 \\
&= \frac{m L_f}{T_A} + m c \int_A^B \frac{dT}{T} \\
&= \left(\frac{50 \times 335}{273} + 50 \times 4.19 \times \ln\frac{293}{273}\right)\text{ J/K} \\
&= 76.3\text{ J/K}.
\end{aligned}$$

b. During this transition, the reservoir gives the ice an amount of heat equal to

$$\begin{aligned}
Q &= m L_f + m c (T_B - T_A) \\
&= 50 \times (335 + 4.19 \times 20)\text{ J} \\
&= 2.10 \times 10^4\text{ J}.
\end{aligned}$$

This leads to a change (decrease) in entropy of the reservoir:

$$\Delta S_{\text{reservoir}} = \frac{-Q}{T_B} = -71.7\text{ J/K}.$$

The increase in entropy of the universe is therefore

$$\Delta S_{\text{universe}} = 76.3\text{ J/K} - 71.7\text{ J/K} = 4.6\text{ J/K} > 0.$$

[Diagram: Same illustration of a melting ice cube surrounded by water puddles as Slide 38.]

> **[Formula Verification Note]** The formulas are exact (using $m = 50\text{ g}$, $L_f = 335\text{ J/g}$, $c = 4.19\text{ J/(g}\cdot\text{K)}$, $T_A = 273\text{ K}$, $T_B = 293\text{ K}$). Evaluating the printed numerical expressions directly yields $\Delta S_{\text{ice}} = 61.36 + 14.81 = 76.17\text{ J/K}$ (printed as $76.3\text{ J/K}$ in OpenStax), $Q = 20\,940\text{ J} \approx 2.09 \times 10^4\text{ J}$ (rounded to $2.10 \times 10^4\text{ J}$ in OpenStax), and $\Delta S_{\text{reservoir}} = -20\,940/293 = -71.47\text{ J/K}$ (or $-2.10 \times 10^4 / 293 = -71.67 \approx -71.7\text{ J/K}$), giving $\Delta S_{\text{universe}} \approx 4.7\text{ J/K}$ (printed as $4.6\text{ J/K}$).

---

## Slide 40: Entropi

I det mikroskopiske billede beskriver entropien 'uordenen' eller 'antallet af mulige mikrotilstande' i et system

Høj entropi $=$ mange mulige mikrotilstande for given makrotilstand $=$ mere usikkerhed omkring den præcise konfiguration

Lav entropi $=$ færre mulige mikrotilstande $=$ mere sikkerhed omkring den præcise konfiguration

---

## Slide 41: Entropi

[Diagram: Same free-expansion illustration from Slide 25 showing (a) Gas confined to left half behind a Wall with Vacuum on the right, and (b) Gas fills the container after an opening is made in the wall.]

$$\Delta S = \frac{Q}{T} = \frac{W}{T} = \frac{1}{T} \int_{V_a}^{V_b} p \, \mathrm{d}V = \frac{n R T}{T} \int_{V_a}^{V_b} \frac{1}{V} \, \mathrm{d}V = n R \ln \frac{V_b}{V_a} > 0$$

---

## Slide 42: Termodynamikkens anden hovedsætning

$$\Delta S \ge 0$$

**Termodynamikkens anden hovedsætning**

Når der tages højde for alle dele i et system, vil entropien aldrig aftage

[Diagram: Full-slide background photograph of a starfield and colorful emission nebula representing the universe.]

---

## Slide 43: Hvad skal jeg lære i dag?

*(End-of-lecture learning objectives summary)*

- Beskrive hovedprincipperne i, og beregne effektivitet/ydelsesfaktor for, en varmemaskine og kølemaskine/varmepumpe
- Fremstille termodynamikkens 2. hovedsætning og dens konsekvenser for varmemaskiner og kølemaskiner/varmepumper
- Udregne effektivitet/ydelsesfaktor for en varmemaskine og kølemaskine/varmepumpe drevet af en Carnot-cyklus
- Beskrive termodynamikkens 2. hovedsætning ved entropibegrebet og udregne entropiændringen i termodynamiske processer

---

## Slide 44: Næste gang

Anvendt termodynamik!

---

## Slide 45: Hvad er mest uklart lige nu? *(Vevox Question Slide)*

**Vevox Question (ID: 155-033-285):** Hvad er mest uklart lige nu?

- Varme- og kølemaskiner, beregning af effektivitet/CoP *(0%)*
- Termodynamikkens 2. hovedsætning *(0%)*
- Carnot-maskinen og højeste effektivitet/ydelsesfaktor *(0%)*
- Entropi *(0%)*

[Diagram: Illustration of a puzzled cartoon unicorn shrugging next to a pink question mark.]

---

## Slide 46: Hvad er mest uklart lige nu? *(Vevox Results Slide)*

**Vevox Results (ID: 155-033-285):** Hvad er mest uklart lige nu?

- Varme- og kølemaskiner, beregning af effektivitet/CoP *(0%)*
- Termodynamikkens 2. hovedsætning *(0%)*
- Carnot-maskinen og højeste effektivitet/ydelsesfaktor *(0%)*
- Entropi *(0%)*

*(Includes the same shrugging unicorn illustration as Slide 45. No live responses recorded on the slide.)*

---

## Slide 47: Ligninger

- **Cyklisk proces med varmeudveksling**
  $$\Delta E = 0 \quad \text{så} \quad W = Q = Q_{\text{H}} + Q_{\text{C}}$$

- **Varmemaskiner**
  $$e = \frac{W}{Q_{\text{H}}} = \frac{Q_{\text{H}} + Q_{\text{C}}}{Q_{\text{H}}} = 1 + \frac{Q_{\text{C}}}{Q_{\text{H}}}$$

- **Kølemaskiner/varmepumper**
  $$K_{\text{R}} = -\frac{Q_{\text{c}}}{W} = -\frac{Q_{\text{c}}}{Q_{\text{c}} + Q_{\text{h}}} = -\frac{1}{1 + Q_{\text{h}}/Q_{\text{c}}}, \qquad K_{\text{P}} = \frac{Q_{\text{h}}}{W} = \frac{Q_{\text{h}}}{Q_{\text{h}} + Q_{\text{c}}} = \frac{1}{1 + Q_{\text{c}}/Q_{\text{h}}} = K_{\text{R}} + 1$$

- **Termodynamikkens Anden Hovedsætning**
  - Varmemaskineversionen: $e < 1$
  - Kølemaskineversionen: $K < \infty$

---

## Slide 48: Ligninger

**Carnot-maskine (mest muligt effektiv)**

- Varmemaskine:
  $$e_{\text{carnot}} = \frac{T_{\text{h}} - T_{\text{c}}}{T_{\text{h}}}$$
- Kølemaskine/Varmepumpe:
  $$K_{\text{R,carnot}} = \frac{T_{\text{c}}}{T_{\text{h}} - T_{\text{c}}}, \qquad K_{\text{P,carnot}} = \frac{T_{\text{h}}}{T_{\text{h}} - T_{\text{c}}}$$

**Entropiforskel for reversible processer**

- Isoterm proces:
  $$\Delta S = \frac{Q}{T}$$
- Generel proces:
  $$\Delta S = \int_{\text{start}}^{\text{slut}} \frac{1}{T} \, \mathrm{d}Q$$

**Termodynamikkens anden hovedsætning**

*Når der tages højde for alle dele i et system, vil entropien aldrig aftage*

---

## Slide 49: Ligninger

| Description | Equation |
| --- | --- |
| Equation of state for a closed system | $f(p, V, T) = 0$ |
| Net work for a finite change in volume | $W = \int_{V_1}^{V_2} p \, dV$ |
| Internal energy of a system (average total energy) | $E_{\text{int}} = \sum_{i} \left(\overline{K}_i + \overline{U}_i\right),$ |
| Internal energy of a monatomic ideal gas | $E_{\text{int}} = n N_{\text{A}} \left(\frac{3}{2} k_{\text{B}} T\right) = \frac{3}{2} n R T$ |
| First law of thermodynamics | $\Delta E_{\text{int}} = Q - W$ |
| Molar heat capacity at constant pressure | $C_p = C_V + R$ |
| Ratio of molar heat capacities | $\gamma = C_p / C_V$ |
| Condition for an ideal gas in a quasi-static adiabatic process | $p V^{\gamma} = \text{constant}$ |

---

## Slide 50: Ligninger

The following two equations apply only to a monatomic ideal gas:

| Description | Equation |
| --- | --- |
| Average kinetic energy of a molecule | $\overline{K} = \frac{3}{2} k_{\text{B}} T$ |
| Internal energy | $E_{\text{int}} = \frac{3}{2} N k_{\text{B}} T.$ |
| Heat in terms of molar heat capacity at constant volume | $Q = n C_V \Delta T$ |
| Molar heat capacity at constant volume for an ideal gas with $d$ degrees of freedom | $C_V = \frac{d}{2} R$ |
| Maxwell–Boltzmann speed distribution | $f(v) = \frac{4}{\sqrt{\pi}} \left(\frac{m}{2 k_{\text{B}} T}\right)^{3/2} v^2 e^{-m v^2 / 2 k_{\text{B}} T}$ |
| Average velocity of a molecule | $\overline{v} = \sqrt{\frac{8}{\pi} \frac{k_{\text{B}} T}{m}} = \sqrt{\frac{8}{\pi} \frac{R T}{M}}$ |
| Peak velocity of a molecule | $v_p = \sqrt{\frac{2 k_{\text{B}} T}{m}} = \sqrt{\frac{2 R T}{M}}$ |

---

## Slide 51: Ligninger

| Description | Equation |
| --- | --- |
| Ideal gas law in terms of molecules | $p V = N k_{\text{B}} T$ |
| Ideal gas law ratios if the amount of gas is constant | $\frac{p_1 V_1}{T_1} = \frac{p_2 V_2}{T_2}$ |
| Ideal gas law in terms of moles | $p V = n R T$ |
| Van der Waals equation | $\left[p + a\left(\frac{n}{V}\right)^2\right](V - n b) = n R T$ |
| Pressure, volume, and molecular speed | $p V = \frac{1}{3} N m \overline{v^2}$ |
| Root-mean-square speed | $v_{\text{rms}} = \sqrt{\frac{3 R T}{M}} = \sqrt{\frac{3 k_{\text{B}} T}{m}}$ |
| Mean free path | $\lambda = \frac{V}{4\sqrt{2}\pi r^2 N} = \frac{k_{\text{B}} T}{4\sqrt{2}\pi r^2 p}$ |
| Mean free time | $\tau = \frac{k_{\text{B}} T}{4\sqrt{2}\pi r^2 p v_{\text{rms}}}$ |

> **[Formula Verification Note]** In the "Pressure, volume, and molecular speed" row, the slide's MathML screenshot renders the overbar slightly shifted over the exponent $2$; the verified kinetic-theory equation is $pV = \frac{1}{3} N m \overline{v^2} = \frac{1}{3} N m v_{\text{rms}}^2$.

---

## Slide 52: Ligninger

| Description | Equation |
| --- | --- |
| Linear thermal expansion | $\Delta L = \alpha L \Delta T$ |
| Thermal expansion in two dimensions | $\Delta A = 2 \alpha A \Delta T$ |
| Thermal expansion in three dimensions | $\Delta V = \beta V \Delta T$ |
| Heat transfer | $Q = m c \Delta T$ |
| Transfer of heat in a calorimeter | $Q_{\text{cold}} + Q_{\text{hot}} = 0$ |
| Heat due to phase change (melting and freezing) | $Q = m L_{\text{f}}$ |
| Heat due to phase change (evaporation and condensation) | $Q = m L_{\text{v}}$ |
| Rate of conductive heat transfer | $P = \frac{k A (T_h - T_c)}{d}$ |
| Net rate of heat transfer by radiation | $P_{\text{net}} = \sigma e A \left(T_2^4 - T_1^4\right)$ |
