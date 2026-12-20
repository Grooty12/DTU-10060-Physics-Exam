---
title: "E26 Lecture 03: Termodynamikkens Første Hovedsætning (First Law of Thermodynamics)"
source: "Slides/E26__03__termodynamikkens_første_hovedsætning__10060__alec.pdf"
category: "slides/fall"
language: "da/en"
pages: 48
topics:
  - "First Law of Thermodynamics"
  - "Internal Energy"
  - "Thermodynamic Work and Heat"
  - "pV Diagrams and Path Dependence"
  - "Molar Heat Capacities (C_P, C_V) and Heat Capacity Ratio (gamma)"
  - "Isobaric, Isochoric, Isothermal, and Adiabatic Processes"
  - "Ideal Gas Law and Kinetic Theory Equations"
---

# E26 Lecture 03: Termodynamikkens Første Hovedsætning

**Course:** 10060 Fysik (PG) — Uge 3 | Termodynamik  
**Lecturer:** Alexander Simon Thrysøe, Danmarks Tekniske Universitet (DTU)  
**Session:** E26 03

---

## Slide 1: Cover

*(Title / Cover slide: DTU logo on purple background)*

---

## Slide 2: Termodynamikkens Første Hovedsætning

*(Title slide)*

- **Subtitle:** Uge 3 | Termodynamik
- **Title:** Termodynamikkens Første Hovedsætning
- **Metadata:** E26 03 | Alexander Simon Thrysøe | Danmarks Tekniske Universitet | 10060 Fysik (PG) | termodynamikkens første hovedsætning

---

## Slide 3: Join the Vevox session

- Go to **vevox.app**
- Enter the session ID: **178-235-167**
- Or scan the QR code

[Diagram: QR code linking to the Vevox interactive session.]

---

## Slide 4: Hvad lærte jeg sidst?

*(Vevox multi-select recap poll with student response bars; all four items marked with a checkmark icon)*

1. Idealgasligningen $pV = N k_{\text{B}} T$ — **7.14%**
2. Sammenhæng mellem temperatur og gennemsnitlig translationel energi $K_{\text{tr}} = \frac{3}{2} k_{\text{B}} T$ — **50%**
3. Fartfordelingen i en gas og karakteristiske farter — **39.29%**
4. Varmekapaciteten bestemt ved frihedsgrader $C_V = \frac{d}{2} R$ — **39.29%**

---

## Slide 5: Hvad lærte jeg sidst?

**Problem 42:** What is the total translational kinetic energy of the air molecules in a room of volume $23\text{ m}^3$ if the pressure is $9.5 \times 10^4\text{ Pa}$ (the room is at fairly high elevation) and the temperature is $21\ ^\circ\text{C}$? Is any item of data unnecessary for the solution?

**Solution**

$3.28 \times 10^6\text{ J}$; Temperature is unnecessary.

$$\text{Energy: } E_{\text{int}} = \frac{3}{2} n R T = \frac{3}{2} p V = \frac{3}{2} \cdot 9.5\text{e}4 \cdot 23 = 3.28 \cdot 10^6\text{ J}$$

---

## Slide 6: Hvad skal jeg lære i dag?

- Oplist de forskellige typer af termodynamiske systemer, variable og processer
- Udtryk termodynamikkens første lov som en generel bevarelseslov
- Genkend forskellige typer af termodynamiske processer ud fra eksempler fra virkeligheden
- Udled og anvend relationerne mellem termodynamiske variable for forskellige termodynamiske processer

---

## Slide 7: Hvad bidrager til ændringen i et termodynamisk systems indre energi?

[Diagram: Illustration of an inflated yellow balloon on a curly string, used as a visual prompt for a thermodynamic system.]

---

## Slide 8: Hvad bidrager til ændringen i et termodynamisk systems indre energi? (Vevox Question)

*(Vevox Question slide — ID: 178-235-167)*

**Hvad bidrager til ændringen i et termodynamisk systems indre energi?**

- Mængden af varme til/fra omgivelserne (`0%`)
- Hvor hurtigt varmen udveksles med omgivelserne (`0%`)
- Mekanisk arbejde udført på/af omgivelserne (`0%`)
- Den absolutte vejlængde arbejdet udføres over (`0%`)

---

## Slide 9: Hvad bidrager til ændringen i et termodynamisk systems indre energi? (Vevox Results)

*(Vevox Results slide placeholder — identical options to Slide 8, all shown at `0%` with a "RESULTS SLIDE" banner)*

---

## Slide 10: Termodynamiske processer

**Mekanisk arbejde udført af systemet på omgivelserne**

$$W = \int F \, dx$$

**Varme tilført fra omgivelserne til systemet**

$$Q = n C_V \Delta T$$

**Variable definitions:**
- $W$: arbejde ($\text{J}$)
- $F$: Kraft ($\text{N}$)
- $x$: vej ($\text{m}$)
- $Q$: varme ($\text{J}$)
- $n$: stofmængde ($\text{mol}$)
- $C_V$: molær varmekapacitet ($\text{J/mol K}$) *(printed as `Cv` in the legend)*
- $T$: Temperatur ($\text{K}$)

[Diagram: Sign convention schematic comparing a green irregular "System" surrounded by gray "Surroundings (environment)" in two panels. Top panel: orange arrow pointing into the system labeled $Q > 0$, red arrow pointing out of the system labeled $W > 0$. Bottom panel: orange arrow pointing out of the system labeled $Q < 0$, red arrow pointing into the system labeled $W < 0$. Captions between panels read: "Heat is positive when it *enters* the system, negative when it *leaves* the system." and "Work is positive when it is done *by* the system, negative when it is done *on* the system."]

---

## Slide 11: Arbejde udført af et system på omgivelserne

**Mekanisk arbejde udført af systemet på omgivelserne**

$$W = \int F \, dx$$

$$W = \int F \, dx = \int p A \, dx = \int_{V_1}^{V_2} p \, dV$$

**Variable definitions:**
- $W$: arbejde ($\text{J}$)
- $p$: tryk ($\text{Pa}$)
- $V$: volumen ($\text{m}^{-3}$) *(printed as `m^-3` on slide)*

> **[Formula Verification Note]** The slide legend contains a unit typo for volume: `V: volumen (m^-3)`. The SI unit of volume $V$ is cubic meters ($\text{m}^3$), consistent with $[p][V] = \text{Pa} \cdot \text{m}^3 = (\text{N/m}^2)\cdot \text{m}^3 = \text{N}\cdot\text{m} = \text{J}$.

[Diagram: Horizontal cylinder containing a gas ("System") enclosed by a movable piston of cross-sectional area $A$. A red arrow pointing right on the piston face is labeled $pA$ with caption "Force that system exerts on piston". The piston moves rightward by an infinitesimal displacement $dx$, indicated by a dimension bracket at the top and a gray rightward motion arrow at the piston rod.]

---

## Slide 12: Arbejde udført af et system på omgivelserne

**Idealgasligningen**

$$pV = nRT$$

[Diagram: Three-dimensional $pVT$ surface for an ideal gas with axes PRESSURE (vertical), VOLUME (front-left), and TEMPERATURE (front-right), showing three families of curves on the surface: black lines for constant pressure (isobars), orange lines for constant volume (isochors), and green curves for constant temperature (isotherms). Two 2D projections are drawn behind the surface: on the back-left, a $p$–$T$ projection with origin $O$ showing straight orange isochors radiating from the origin with $V_1 < V_2 < V_3$; on the back-right (circled in dark red), a $p$–$V$ projection with origin $O$ showing hyperbolic green isotherms $T_1 < T_2 < T_3 < T_4$. At the bottom-right, a separate 2D $p$–$V$ plot with origin $O$ shows four blue hyperbolic isotherms labeled $T_4 > T_3 > T_2 > T_1$, with captions: "Each curve represents pressure as a function of volume for an ideal gas at a single temperature." and "For each curve, $pV$ is constant and is directly proportional to $T$ (Boyle's law)."]

---

## Slide 13: Arbejde udført af et system på omgivelserne

**Mekanisk arbejde udført af systemet på omgivelserne**

$$W = \int_{V_1}^{V_2} p \, dV$$

Bemærk! Arbejdet afhænger ikke kun af start/slut tilstand, men også processen mellem de to!

[Diagram: Two side-by-side $p$–$V$ diagrams with origin $O$. Left diagram (expansion): blue curve descending from state $1$ at $(V_1, p_1)$ to state $2$ at $(V_2, p_2)$ with $V_2 > V_1$ and a rightward arrow along the curve; the solid pink shaded area underneath is labeled "$\text{Work} = \text{Area} = \int_{V_1}^{V_2} p \, dV > 0$". Right diagram (compression): blue curve ascending from state $1$ at $(V_1, p_1)$ to state $2$ at $(V_2, p_2)$ with $V_2 < V_1$ and a leftward arrow along the curve; the pink cross-hatched area underneath is labeled "$\text{Work} = \text{Area} = \int_{V_1}^{V_2} p \, dV < 0$", with annotation "Cross-hatching indicates negative work."]

---

## Slide 14: Arbejde udført af et system på omgivelserne

**Mekanisk arbejde udført af systemet på omgivelserne**

$$W = \int_{V_1}^{V_2} p \, dV$$

Bemærk! Arbejdet afhænger ikke kun af start/slut tilstand, men også processen mellem de to!

[Diagram: $p$–$V$ diagram with origin $O$, pressures $p_2 < p_1$, and volumes $V_1 < V_2$, captioned "These paths give three options for getting from state 1 to state 2." State $1$ is at $(V_1, p_1)$, state $2$ at $(V_2, p_2)$, state $3$ at $(V_2, p_1)$, and state $4$ at $(V_1, p_2)$. Three directed paths from $1$ to $2$ are shown: (i) $1 \to 3 \to 2$ via a horizontal top segment labeled "isobar" and a vertical right segment labeled "isochor"; (ii) $1 \to 2$ directly along a downward-curving hyperbola labeled "isoterm"; (iii) $1 \to 4 \to 2$ via a vertical left segment labeled "isochor" and a horizontal bottom segment labeled "isobar".]

---

## Slide 15: Vevox Question — Arbejde $W = 0$

*(Vevox Question slide — ID: 178-235-167)*

**Ved hvilke(n) proces(ser) er arbejdet på en idealgas $W = 0$**

- Isochor (`0%`)
- Isobar (`0%`)
- Isoterm (`0%`)
- Det kan ikke siges med sikkerhed (`0%`)

---

## Slide 16: Vevox Results — Arbejde $W = 0$

*(Vevox Results slide placeholder — identical question and options to Slide 15, all shown at `0%` with a "RESULTS SLIDE" banner)*

---

## Slide 17: Termodynamikkens første lov

Den indre energi for en gas, $\Delta E$, afhænger udelukkende af gassens temperatur (og specielt ikke af tryk og volumen)!

**Varme tilført fra omgivelserne til systemet**

$$Q = n C \Delta T$$

**Mekanisk arbejde udført af systemet på omgivelserne**

$$W = \int_{V_1}^{V_2} p \, dV$$

**First Law (highlighted box):**

$$\Delta E = Q - W$$

**Variable definitions:**
- $E$: indre energi ($\text{J}$)
- $Q$: varme ($\text{J}$)
- $W$: arbejde ($\text{J}$)

[Diagram: Same sign-convention schematic as Slide 10 showing $Q > 0$ (heat entering system), $W > 0$ (work done by system), $Q < 0$ (heat leaving system), and $W < 0$ (work done on system).]

---

## Slide 18: Termodynamikkens første hovedsætning

**FIRST LAW OF THERMODYNAMICS** *(textbook callout box, Eq. 3.7)*

Associated with every equilibrium state of a system is its internal energy $E_{\text{int}}$. The change in $E_{\text{int}}$ for any transition between two equilibrium states is

$$\Delta E_{\text{int}} = Q - W \qquad (3.7)$$

where $Q$ and $W$ represent, respectively, the heat exchanged by the system and the work done by or on the system.

I lærebogen præsenteres termodynamikkens første hovedsætning som ovenfor. Bemærk, at i nogle fremstillinger defineres $W$ som arbejde udført på systemet. I de fremstillinger bliver første hovedsætning til $\Delta E_{\text{int}} = Q + W$.

Bemærk også, at den indre energi i nogle fremstillinger betegnes med $U$. Første hovedsætning bliver så til $\Delta U = Q - W$ eller $\Delta U = Q + W$.

---

## Slide 19: Termodynamikkens første lov

**Termodynamikkens 1. lov**

$$\Delta E = Q - W$$

**Example Problem:**
The $pV$-diagram of **Fig. 19.13** shows a series of thermodynamic processes. In process $ab$, $150\text{ J}$ of heat is added to the system; in process $bd$, $600\text{ J}$ of heat is added. Find (a) the internal energy change in process $ab$; (b) the internal energy change in process $abd$ (shown in light blue); and (c) the total heat added in process $acd$ (shown in dark blue).

[Diagram: **Figure 19.13** — A $pV$-diagram showing a rectangular set of thermodynamic processes between four states: $a = (2.0 \times 10^{-3}\text{ m}^3,\, 3.0 \times 10^4\text{ Pa})$, $b = (2.0 \times 10^{-3}\text{ m}^3,\, 8.0 \times 10^4\text{ Pa})$, $c = (5.0 \times 10^{-3}\text{ m}^3,\, 3.0 \times 10^4\text{ Pa})$, and $d = (5.0 \times 10^{-3}\text{ m}^3,\, 8.0 \times 10^4\text{ Pa})$. The vertical $p$-axis has a break near origin $O$. Light-blue arrows indicate path $a \to b$ (upward, isochoric) and $b \to d$ (rightward, isobaric). Dark-blue arrows indicate path $a \to c$ (rightward, isobaric) and $c \to d$ (upward, isochoric).]

---

## Slide 20: Vevox Question — Tilført varme $Q$ i proces $acd$

*(Vevox Question slide — ID: 178-235-167)*

**Hvad er den tilførte varme $Q$ i proces $acd$**

- $-300\text{ J}$ (`0%`)
- $-90\text{ J}$ (`0%`)
- $600\text{ J}$ (`0%`)
- $750\text{ J}$ (`0%`)

[Diagram: Same $pV$-diagram as Figure 19.13 on Slide 19, showing states $a, b, c, d$ between $p = 3.0 \times 10^4\text{ Pa}$ and $8.0 \times 10^4\text{ Pa}$, and $V = 2.0 \times 10^{-3}\text{ m}^3$ and $5.0 \times 10^{-3}\text{ m}^3$.]

---

## Slide 21: Vevox Results — Tilført varme $Q$ i proces $acd$

*(Vevox Results slide placeholder — identical question, options, and diagram to Slide 20, all shown at `0%` with a "RESULTS SLIDE" banner)*

---

## Slide 22: Termodynamikkens første lov (Worked Solution)

**Termodynamikkens 1. lov**

$$\Delta E = Q - W$$

**Problem:**
The $pV$-diagram of **Fig. 19.13** shows a series of thermodynamic processes. In process $ab$, $150\text{ J}$ of heat is added to the system; in process $bd$, $600\text{ J}$ of heat is added. Find (a) the internal energy change in process $ab$; (b) the internal energy change in process $abd$ (shown in light blue); and (c) the total heat added in process $acd$ (shown in dark blue).

**IDENTIFY and SET UP**
In each process we use $\Delta U = Q - W$ to determine the desired quantity. We are given $Q_{ab} = +150\text{ J}$ and $Q_{bd} = +600\text{ J}$ (both values are positive because heat is *added* to the system). Our target variables are (a) $\Delta U_{ab}$, (b) $\Delta U_{abd}$, and (c) $Q_{acd}$.

**EXECUTE**

**(a)** No volume change occurs during process $ab$, so the system does no work: $W_{ab} = 0$ and so $\Delta U_{ab} = Q_{ab} = 150\text{ J}$.

**(b)** Process $bd$ is an expansion at constant pressure, so from Eq. (19.3),

$$W_{bd} = p(V_2 - V_1) = (8.0 \times 10^4\text{ Pa})(5.0 \times 10^{-3}\text{ m}^3 - 2.0 \times 10^{-3}\text{ m}^3) = 240\text{ J}$$

The total work for the two-step process $abd$ is then

$$W_{abd} = W_{ab} + W_{bd} = 0 + 240\text{ J} = 240\text{ J}$$

and the total heat is

$$Q_{abd} = Q_{ab} + Q_{bd} = 150\text{ J} + 600\text{ J} = 750\text{ J}$$

Applying Eq. (19.4) to $abd$, we then have

$$\Delta U_{abd} = Q_{abd} - W_{abd} = 750\text{ J} - 240\text{ J} = 510\text{ J}$$

**(c)** Because $\Delta U$ is *independent of the path* from $a$ to $d$, the internal energy change is the same for path $acd$ as for path $abd$:

$$\Delta U_{acd} = \Delta U_{abd} = 510\text{ J}$$

The total work for path $acd$ is

$$W_{acd} = W_{ac} + W_{cd} = p(V_2 - V_1) + 0 = (3.0 \times 10^4\text{ Pa})(5.0 \times 10^{-3}\text{ m}^3 - 2.0 \times 10^{-3}\text{ m}^3) = 90\text{ J}$$

Now we apply Eq. (19.5) to process $acd$:

$$Q_{acd} = \Delta U_{acd} + W_{acd} = 510\text{ J} + 90\text{ J} = 600\text{ J}$$

We tabulate the quantities above:

| Step | $Q$ | $W$ | $\Delta U = Q - W$ | Step | $Q$ | $W$ | $\Delta U = Q - W$ |
| :--- | :---: | :---: | :---: | :--- | :---: | :---: | :---: |
| $ab$ | $150\text{ J}$ | $0\text{ J}$ | $150\text{ J}$ | $ac$ | ? | $90\text{ J}$ | ? |
| $bd$ | $600\text{ J}$ | $240\text{ J}$ | $360\text{ J}$ | $cd$ | ? | $0\text{ J}$ | ? |
| $abd$ | $750\text{ J}$ | $240\text{ J}$ | $510\text{ J}$ | $acd$ | $600\text{ J}$ | $90\text{ J}$ | $510\text{ J}$ |

**EVALUATE**
Be sure that you understand how each entry in the table above was determined. Although $\Delta U$ is the same ($510\text{ J}$) for $abd$ and $acd$, $W$ ($240\text{ J}$ versus $90\text{ J}$) and $Q$ ($750\text{ J}$ versus $600\text{ J}$) are quite different. Although we couldn't find $Q$ or $\Delta U$ for processes $ac$ and $cd$, we could analyze the composite process $acd$ by comparing it with process $abd$, which has the same initial and final states and for which we have more information.

**KEYCONCEPT**
When a system starts in one state and ends in a different state, the internal energy change $\Delta U$ of the system is the same no matter what path the system takes between the two states. However, the heat flow $Q$ into the system and the work $W$ done by the system *do* depend on the path taken.

[Diagram: Same Figure 19.13 $pV$-diagram as Slide 19.]

---

## Slide 23: Den molære varmekapacitet for en ideal gas ved konstant tryk

**(a) Constant volume: $dQ = n C_V \, dT$**

$$Q = \Delta E = n C_V \Delta T$$

[Diagram: Rigid sealed "Container of fixed volume" holding "$n$ moles of ideal gas", with an upward orange arrow at the bottom labeled "Heat added: $dQ$" and a thermometer at the top rising from $T \to T + dT$.]

**(b) Constant pressure: $dQ = n C_p \, dT$**

$$Q = \Delta E + W = n C_V \Delta T + p \Delta V = n C_V \Delta T + n R \Delta T = n(C_V + R)\Delta T = n C_p \Delta T$$

[Diagram: "Container with movable piston that applies constant pressure" holding "$n$ moles of ideal gas", with an upward orange arrow at the bottom labeled "Heat added: $dQ$", a thermometer rising from $T \to T + dT$, and an upward gray arrow labeled "Piston motion" as the gas expands.]

**Sammenhæng mellem isobar ($C_P$) og isochor ($C_V$) varmekapacitet**

$$C_P = C_V + R$$

**Vi definerer også varmekapacitetsforholdet**

$$\gamma = \frac{C_P}{C_V} = \frac{C_V + R}{C_V} = 1 + \frac{R}{C_V} = 1 + \frac{R}{\frac{d}{2} R} = 1 + \frac{2}{d} = \frac{2 + d}{d}$$

---

## Slide 24: Hvad skal jeg lære i dag?

*(Mid-lecture learning objectives check-in)*

- Oplist de forskellige typer af termodynamiske systemer, variable og processer
- Udtryk termodynamikkens første lov som en generel bevarelseslov
- Genkend forskellige typer af termodynamiske processer ud fra eksempler fra virkeligheden
- Udled og anvend relationerne mellem termodynamiske variable for forskellige termodynamiske processer

---

## Slide 25: 4 vigtige termodynamiske processer

- Isobar (konstant tryk)
- Isochor (konstant volumen)
- Isoterm (konstant temperatur)
- Adiabatisk (ingen varmeudveksling med omgivelserne)

[Diagram: $p$–$V$ diagram with origin $O$ and a background family of thin teal isotherms. Starting from initial state $a = (V_a, p_a)$, four directed blue process curves are drawn: (1) $a \to 3$, horizontal rightward line labeled "Isobaric, $T_3 > T_a$"; (2) $a \to 4$, following the isotherm through $a$, labeled "Isothermal, $T_4 = T_a$"; (3) $a \to 1$, curving more steeply downward than the isotherm, labeled "Adiabatic, $T_1 < T_a$"; (4) $a \to 2$, vertical downward line at $V = V_a$, labeled "Isochoric, $T_2 < T_a$".]

---

## Slide 26: Isobar proces

- Isobar (konstant tryk)

$$W = \int_{V_1}^{V_2} p \, dV = p \int_{V_1}^{V_2} dV = p(V_2 - V_1)$$

---

## Slide 27: Isochor proces

- Isochor (konstant volumen)

$$W = \int_{V_1}^{V_2} p \, dV = 0 \qquad \text{så} \qquad \Delta E = Q$$

[Diagram: Same four-process $p$–$V$ diagram starting from state $a = (V_a, p_a)$ as on Slide 25, showing Isobaric ($a \to 3$, $T_3 > T_a$), Isothermal ($a \to 4$, $T_4 = T_a$), Adiabatic ($a \to 1$, $T_1 < T_a$), and Isochoric ($a \to 2$, $T_2 < T_a$).]

---

## Slide 28: Isoterm proces

*(Section transition slide containing only the heading "Isoterm proces")*

---

## Slide 29: Vevox Question — Isoterm proces

*(Vevox Question slide — ID: 178-235-167)*

**Hvad gælder altid kun for en isoterm proces (for en idealgas)?**

- $\Delta E = 0$ (`0%`)
- $\Delta E = Q$ (`0%`)
- $\Delta E = W$ (`0%`)
- $Q = W$ (`0%`)

---

## Slide 30: Vevox Results — Isoterm proces

*(Vevox Results slide placeholder — identical question and options to Slide 29, all shown at `0%` with a "RESULTS SLIDE" banner)*

---

## Slide 31: Isoterm proces

- Isoterm (konstant temperatur)

$$\text{For idealgas: } \Delta E = 0 \qquad \text{så} \qquad W = Q$$

[Diagram: Same four-process $p$–$V$ diagram starting from state $a = (V_a, p_a)$ as on Slide 25.]

---

## Slide 32: Adiabatisk proces

- Adiabatisk (ingen varmeudveksling med omgivelserne)

$$Q = 0 \qquad \text{så} \qquad \Delta E = -W$$

[Diagram: Same four-process $p$–$V$ diagram starting from state $a = (V_a, p_a)$ as on Slide 25.]

---

## Slide 33: Adiabatisk proces

Adiabatisk (ingen varmeudveksling med omgivelserne). For idealgas

$$\Delta E = -W = n C_V \Delta T$$

Så

$$W = -n C_V \Delta T = n C_V (T_1 - T_2) = \frac{1}{\gamma - 1}(p_1 V_1 - P_2 V_2)$$

*(Note: $P_2$ is capitalized on the slide while $p_1$ is lowercase; both denote pressure.)*

---

## Slide 34: Adiabatisk proces

Adiabatisk (ingen varmeudveksling med omgivelserne). For idealgas

$$dE = -dW \qquad \text{så} \qquad n C_V \, dT = -p \, dV = -\frac{n R T}{V} \, dV$$

hvilket kan omskrives til

$$\frac{dT}{T} + (\gamma - 1)\frac{dV}{V} = 0$$

Integreres dette fås

$$\ln T + (\gamma - 1)\ln V = \text{const.}$$

hvilket kan omkrives *(sic: omskrives)* til

$$\ln\left(T V^{\gamma - 1}\right) = \text{const.}$$

---

## Slide 35: Adiabatisk proces

Adiabatisk (ingen varmeudveksling med omgivelserne). For idealgas

$$\ln\left(T V^{\gamma - 1}\right) = \text{const.}$$

Dette betyder at

$$T_1 V_1^{\gamma - 1} = T_2 V_2^{\gamma - 1} \qquad \text{og} \qquad p_1 V_1^{\gamma} = p_2 V_2^{\gamma}$$

---

## Slide 36: Termodynamiske processer (Summary)

- **4 vigtige processer**
  - **Isobar (konstant tryk):** $\Delta E = Q - W$ med $W = p(V_2 - V_1)$
  - **Isochor (konstant volumen):** $\Delta E = Q$ da $W = 0$
  - **Isorterm *(sic: Isoterm)* (konstant temperatur):** $\Delta E = 0$ så $W = Q$ (for en idealgas)
  - **Adiabatisk (ingen varmeudv.):** $\Delta E = -W$ og for en idealgas:

    $$W = n C_V (T_1 - T_2) = \frac{1}{1 - \gamma}(p_1 V_1 - p_2 V_2)$$

    $$T_1 V_1^{\gamma - 1} = T_2 V_2^{\gamma - 1} \qquad \text{og} \qquad p_1 V_1^{\gamma} = p_2 V_2^{\gamma}$$

> **[Formula Verification Note]** The slide contains a sign erratum in the adiabatic work expression: it prints $\frac{1}{1 - \gamma}(p_1 V_1 - p_2 V_2)$, which has the opposite sign of $n C_V (T_1 - T_2)$ since $\gamma > 1$ and $C_V = \frac{R}{\gamma - 1}$. The verified formula for work done *by* an ideal gas in a quasi-static adiabatic process (matching Slide 33 and Slide 38) is:
> $$W = n C_V (T_1 - T_2) = \frac{1}{\gamma - 1}(p_1 V_1 - p_2 V_2) = \frac{1}{1 - \gamma}(p_2 V_2 - p_1 V_1)$$

- **Sammenhæng mellem isobar ($C_P$) og isochor ($C_V$) varmekapacitet**

  $$C_P = C_V + R$$

- **Varmekapacitetsforholdet**

  $$\gamma = \frac{C_P}{C_V} = 1 + \frac{2}{d}$$

---

## Slide 37: Example 3.7 — Compression of an Ideal Gas in an Automobile Engine

**EXAMPLE 3.7 — Compression of an Ideal Gas in an Automobile Engine**

Gasoline vapor is injected into the cylinder of an automobile engine when the piston is in its expanded position. The temperature, pressure, and volume of the resulting gas-air mixture are $20\ ^\circ\text{C}$, $1.00 \times 10^5\text{ N/m}^2$, and $240\text{ cm}^3$, respectively. The mixture is then compressed adiabatically to a volume of $40\text{ cm}^3$. Note that in the actual operation of an automobile engine, the compression is not quasi-static, although we are making that assumption here. (a) What are the pressure and temperature of the mixture after the compression? (b) How much work is done by the mixture during the compression?

$$\gamma = 1.4 \text{ (diatomar gas)}$$

[Diagram: Cross-sectional schematic of a four-stroke internal combustion engine cylinder labeled `1` (intake stroke), showing the crankshaft, connecting rod, piston near top dead center, spark plug, closed exhaust valve on the left, open intake valve on the right, and a blue arrow entering from the right representing the incoming air-fuel mixture.]

---

## Slide 38: Vevox Question — Example 3.7

*(Vevox Question slide — ID: 178-235-167)*

**Hvad skal vi bruge for at finde $p_2, T_2$ og $W$?**

- $T_1 V_1^{\gamma - 1} = T_2 V_2^{\gamma - 1}$ (`0%`)
- $p_1 V_1^{\gamma} = p_2 V_2^{\gamma}$ (`0%`)
- $W = \frac{1}{\gamma - 1}(p_1 V_1 - p_2 V_2)$ (`0%`)
- $W = p(V_1 - V_2)$ (`0%`)

---

## Slide 39: Vevox Results — Example 3.7

*(Vevox Results slide placeholder — identical question and options to Slide 38, all shown at `0%` with a "RESULTS SLIDE" banner)*

---

## Slide 40: Example 3.7 — Compression of an Ideal Gas in an Automobile Engine (Solution)

**EXAMPLE 3.7 — Compression of an Ideal Gas in an Automobile Engine**

*(Same problem statement as Slide 37, with a red rectangle highlighting the word **adiabatically**)*

$$\gamma = 1.4 \text{ (diatomar gas)}$$

$$p_2 = p_1 \left(\frac{V_1}{V_2}\right)^{\gamma} = 5.78\text{ Pa}$$

$$T_2 = T_1 \left(\frac{V_1}{V_2}\right)^{\gamma - 1} = 484\text{ K}$$

$$W = \frac{1}{1 - \gamma}(p_1 V_1 - p_2 V_2) = 54{,}2\text{ J}$$

> **[Formula Verification Note]** Slide 40 contains both a sign erratum in the work formula and incorrect numerical results for the stated inputs ($p_1 = 1.00 \times 10^5\text{ N/m}^2$, $T_1 = 20\ ^\circ\text{C} = 293.15\text{ K}$, $V_1 = 240\text{ cm}^3 = 2.40 \times 10^{-4}\text{ m}^3$, $V_2 = 40\text{ cm}^3 = 4.0 \times 10^{-5}\text{ m}^3$, $\gamma = 1.4$, compression ratio $V_1/V_2 = 6$; from OpenStax *University Physics Volume 2*, Example 3.7). The verified calculations are:
> - $p_2 = p_1 \left(\frac{V_1}{V_2}\right)^{\gamma} = (1.00 \times 10^5\text{ Pa})(6)^{1.4} \approx 1.23 \times 10^6\text{ Pa}$ (exact: $1.2286 \times 10^6\text{ Pa}$, not $5.78\text{ Pa}$).
> - $T_2 = T_1 \left(\frac{V_1}{V_2}\right)^{\gamma - 1} = (293.15\text{ K})(6)^{0.4} \approx 600\text{ K}$ ($327\ ^\circ\text{C}$, not $484\text{ K}$).
> - $W = \frac{1}{\gamma - 1}(p_1 V_1 - p_2 V_2) = \frac{1}{1 - \gamma}(p_2 V_2 - p_1 V_1) = \frac{1}{0.4}\left[(1.00 \times 10^5)(2.40 \times 10^{-4}) - (1.2286 \times 10^6)(4.0 \times 10^{-5})\right] = \frac{24.0\text{ J} - 49.14\text{ J}}{0.4} \approx -62.9\text{ J} \approx -63\text{ J}$. The work done *by* the gas must be negative during compression.

[Diagram: Same four-stroke engine cylinder schematic labeled `1` as on Slide 37.]

---

## Slide 41: Hvad skal jeg lære i dag?

*(End-of-lecture learning objectives review)*

- Oplist de forskellige typer af termodynamiske systemer, variable og processer
- Udtryk termodynamikkens første lov som en generel bevarelseslov
- Genkend forskellige typer af termodynamiske processer ud fra eksempler fra virkeligheden
- Udled og anvend relationerne mellem termodynamiske variable for forskellige termodynamiske processer

---

## Slide 42: Næste gang

Termodynamikkens anden hovedsætning!

---

## Slide 43: Hvad er mest uklart lige nu? (Vevox Question)

*(Vevox Question slide — ID: 178-235-167)*

**Hvad er mest uklart lige nu?**

- Termodynamikkens første hovedsætning $\Delta E = Q - W$ (`0%`)
- Molære varmekapacitet ved konstant tryk $C_P = C_V + R$ (`0%`)
- Regne $\Delta E, Q, W$ for proces der er isochor/-bar/-term/adiabatisk (`0%`)

---

## Slide 44: Hvad er mest uklart lige nu? (Vevox Results)

*(Vevox Results slide placeholder — identical question and options to Slide 43, all shown at `0%` with a "RESULTS SLIDE" banner)*

---

## Slide 45: Ligninger

| Description | Equation |
| :--- | :--- |
| Equation of state for a closed system | $f(p, V, T) = 0$ |
| Net work for a finite change in volume | $W = \displaystyle\int_{V_1}^{V_2} p \, dV$ |
| Internal energy of a system (average total energy) | $E_{\text{int}} = \displaystyle\sum_{i} \left(\overline{K}_i + \overline{U}_i\right),$ |
| Internal energy of a monatomic ideal gas | $E_{\text{int}} = n N_{\text{A}} \left(\frac{3}{2} k_{\text{B}} T\right) = \frac{3}{2} n R T$ |
| First law of thermodynamics | $\Delta E_{\text{int}} = Q - W$ |
| Molar heat capacity at constant pressure | $C_p = C_V + R$ |
| Ratio of molar heat capacities | $\gamma = C_p / C_V$ |
| Condition for an ideal gas in a quasi-static adiabatic process | $p V^{\gamma} = \text{constant}$ |

---

## Slide 46: Ligninger

The following two equations apply only to a monatomic ideal gas:

| Description | Equation |
| :--- | :--- |
| Average kinetic energy of a molecule | $\overline{K} = \frac{3}{2} k_{\text{B}} T$ |
| Internal energy | $E_{\text{int}} = \frac{3}{2} N k_{\text{B}} T.$ |
| Heat in terms of molar heat capacity at constant volume | $Q = n C_V \Delta T$ |
| Molar heat capacity at constant volume for an ideal gas with $d$ degrees of freedom | $C_V = \frac{d}{2} R$ |
| Maxwell–Boltzmann speed distribution | $f(v) = \frac{4}{\sqrt{\pi}} \left(\frac{m}{2 k_{\text{B}} T}\right)^{3/2} v^2 e^{-m v^2 / 2 k_{\text{B}} T}$ |
| Average velocity of a molecule | $\overline{v} = \sqrt{\frac{8}{\pi} \frac{k_{\text{B}} T}{m}} = \sqrt{\frac{8}{\pi} \frac{R T}{M}}$ |
| Peak velocity of a molecule | $v_p = \sqrt{\frac{2 k_{\text{B}} T}{m}} = \sqrt{\frac{2 R T}{M}}$ |

---

## Slide 47: Ligninger

| Description | Equation |
| :--- | :--- |
| Ideal gas law in terms of molecules | $p V = N k_{\text{B}} T$ |
| Ideal gas law ratios if the amount of gas is constant | $\frac{p_1 V_1}{T_1} = \frac{p_2 V_2}{T_2}$ |
| Ideal gas law in terms of moles | $p V = n R T$ |
| Van der Waals equation | $\left[p + a \left(\frac{n}{V}\right)^2\right](V - n b) = n R T$ |
| Pressure, volume, and molecular speed | $p V = \frac{1}{3} N m \overline{v^2}$ |
| Root-mean-square speed | $v_{\text{rms}} = \sqrt{\frac{3 R T}{M}} = \sqrt{\frac{3 k_{\text{B}} T}{m}}$ |
| Mean free path | $\lambda = \frac{V}{4 \sqrt{2} \pi r^2 N} = \frac{k_{\text{B}} T}{4 \sqrt{2} \pi r^2 p}$ |
| Mean free time | $\tau = \frac{k_{\text{B}} T}{4 \sqrt{2} \pi r^2 p v_{\text{rms}}}$ |

---

## Slide 48: Ligninger

| Description | Equation |
| :--- | :--- |
| Linear thermal expansion | $\Delta L = \alpha L \Delta T$ |
| Thermal expansion in two dimensions | $\Delta A = 2 \alpha A \Delta T$ |
| Thermal expansion in three dimensions | $\Delta V = \beta V \Delta T$ |
| Heat transfer | $Q = m c \Delta T$ |
| Transfer of heat in a calorimeter | $Q_{\text{cold}} + Q_{\text{hot}} = 0$ |
| Heat due to phase change (melting and freezing) | $Q = m L_{\text{f}}$ |
| Heat due to phase change (evaporation and condensation) | $Q = m L_{\text{v}}$ |
| Rate of conductive heat transfer | $P = \frac{k A (T_h - T_c)}{d}$ |
| Net rate of heat transfer by radiation | $P_{\text{net}} = \sigma e A \left(T_2^4 - T_1^4\right)$ |
