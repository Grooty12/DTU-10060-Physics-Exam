---
title: "E26 Lecture 02: Kinetic Theory of Gases (Kinetisk gasteori)"
source: "Slides/E26__02__kinetisk_gasteori__10060__alec.pdf"
category: "slides/fall"
language: "da"
pages: 39
topics:
  - "Thermodynamics"
  - "Ideal Gas Law"
  - "Van der Waals Equation of State"
  - "Kinetic Molecular Model of an Ideal Gas"
  - "Pressure and Momentum Transfer"
  - "Translational Kinetic Energy and Temperature"
  - "Maxwell-Boltzmann Speed Distribution"
  - "Characteristic Molecular Speeds (v_rms, v_avg, v_mp)"
  - "Molar Heat Capacity at Constant Volume"
  - "Equipartition Theorem and Degrees of Freedom"
  - "Mean Free Path and Mean Free Time"
---

# E26 02: Kinetisk Gasteori (10060 Fysik (PG))

- **Course:** 10060 Fysik (PG) | Termodynamik (Uge 2)
- **Lecturer:** Alexander Simon Thrysøe, Danmarks Tekniske Universitet (DTU)
- **Term / Lecture:** E26 02 — Kinetisk gasteori

---

## Slide 1: Cover Slide

*(Title / Cover slide: DTU logo on purple background.)*

---

## Slide 2: Join the Vevox session

- Go to **vevox.app**
- Enter the session ID: **144-247-526**
- Or scan the QR code

[Diagram: QR code linking to the Vevox session.]

---

## Slide 3: Kinetisk Gasteori

**Uge 2 | Termodynamik**

**Kinetisk Gasteori**

---

## Slide 4: Hvad lærte jeg sidst?

*(Vevox poll results recap of previous lecture topics, each marked with a checkmark icon)*

| Topic | Result |
| :--- | :---: |
| Temperatur, varme, termisk ligevægt | 0% |
| Termisk ekspansion $\Delta L = \alpha L \Delta T$ | 1.56% |
| Temperaturændring ved varmetilførsel $Q = mc\Delta T$ og $Q \pm mL$ | 21.88% |
| Varmeoverførsel; konvektion, konduktion, stråling | 82.81% |

> **[Formula Verification Note]** The third poll option on the slide prints `$Q \pm mL$` with a missing equals sign. The standard formula for heat transfer during a phase change (latent heat) is $Q = \pm mL$.

---

## Slide 5: Hvad lærte jeg sidst?

Varme kan overføres på 3 måder:

$$P = \frac{dQ}{dt}$$

- **Varmeledning (conduction):**
  $$P = \frac{kA(T_{\text{h}} - T_{\text{c}})}{d}$$
- **Varmekonvektion (convection):**
  $$P = \text{kompliceret}\dots$$
- **Varmestråling (radiation):**
  $$P = \sigma A e T^4$$

[Diagram: Heat conduction through a rectangular slab of length $d$, cross-sectional area $A$, and thermal conductivity $k$, placed between a hot reservoir at temperature $T_{\text{h}}$ (red, left) and a cold reservoir at temperature $T_{\text{c}}$ (blue, right), with $T_{\text{h}} > T_{\text{c}}$ and a wavy red arrow labeled $Q$ showing heat flow from hot to cold.]

**Exercise (from textbook):**

> **96.** A walrus transfers energy by conduction through its blubber at the rate of $150\text{ W}$ when immersed in $-1.00\,^\circ\text{C}$ water. The walrus's internal core temperature is $37.0\,^\circ\text{C}$, and it has a surface area of $2.00\text{ m}^2$. What is the average thickness of its blubber, which has the conductivity of fatty tissues without blood?

---

## Slide 6: Hvad skal jeg lære i dag?

- Definere tryk i væsker/gasser
- Udtrykke tilstandsligningen for ideelle gasser både i form af antal molekyler og ved brug af mol
- Udlede tilstandsligningen for ideelle gasser ved hjælp af grundlæggende statistisk mekanik
- Forklare hvordan gasser beskrives, når de ikke er ideelle
- Forklare og anvende princippet om energiens equipartition
- Anvende equipartitionsprincippet til at udlede varmekapaciteten for en ideel gas

---

## Slide 7: Idealgasligningen

*(Section title slide with experimental apparatus diagram)*

[Diagram: Cylindrical gas chamber apparatus illustrating the four state variables of an ideal gas: a thermometer inserted at the top measuring **Temperature ($T$)**, a **Torch to heat the gas** directed at the side, the enclosed gas labeled **Volume ($V$)** and **Amount ($m_{\text{total}}$ or $n$)**, a movable **Piston to change the chamber volume** driven by a rack-and-pinion crank at the bottom, a dial gauge measuring **Pressure ($p$)**, and an attached external **Gas** cylinder labeled **Gas source to change the amount of gas**.]

---

## Slide 8: Vevox Question — Hvis alt andet holdes konstant vil trykket stige når du ...

*(Vevox Question slide — Session ID: 144-247-526)*

**Hvis alt andet holdes konstant vil trykket stige når du ...**

- Øger voluminet ($V$) *(0%)*
- Øger temperaturen ($T$) *(0%)*
- Øger mængden af gas ($N$) *(0%)*
- Trykket vil altid være uændret *(0%)*

---

## Slide 9: Vevox Results — Hvis alt andet holdes konstant vil trykket stige når du ...

*(Vevox Results slide — Session ID: 144-247-526; empty/0% results placeholder)*

**Hvis alt andet holdes konstant vil trykket stige når du ...**

- Øger voluminet ($V$) — 0%
- Øger temperaturen ($T$) — 0%
- Øger mængden af gas ($N$) — 0%
- Trykket vil altid være uændret — 0%

---

## Slide 10: Idealgasligningen

Sammenhænget mellem et systems termodynamiske tilstandsfunktioner tryk ($p$), volumen ($V$), stofmængde ($n$) og temperatur ($T$) er givet ved idealgasligningen

$$pV = Nk_B T$$

hvor $k_{\text{B}} = 1.38 \cdot 10^{-23}\ \frac{\text{J}}{\text{K}}$ er Boltzmanns konstant. Ved at bruge stofmængden $n = N / N_{\text{A}}$ fås tilsvarende

$$pV = nRT$$

hvor $N_{\text{A}} = 6.02 \cdot 10^{23}\ 1/\text{mol}$ er Avogadros tal og $R = k_{\text{B}} N_{\text{A}} = 8.31\ \frac{\text{J}}{\text{K mol}}$ er gaskonstanten.

[Diagram: Same cylindrical gas chamber apparatus as Slide 7, showing Temperature ($T$), Volume ($V$), Amount ($m_{\text{total}}$ or $n$), Pressure ($p$), torch, movable piston, and external gas source.]

---

## Slide 11: Ballonfest

En vilkårlig forelæser på 10060 Fysik (PG) skal efter weekenden skaffe 50 balloner af vejen. En kat, som ikke bor der, men bare kommer på besøg nogle gange, er bange for høje lyde og han kan derfor ikke punktere dem.

Hvis han kommer ballonerne, hver med et volumen på $1\text{ L}$ ved stuetemperatur $T = 293\text{ K}$, ned i en beholder med flydende kvælstof ($T = 77\text{ K}$), vil de da kunne være i hans skraldespand, som har et volumen på $15\text{ L}$?

[Diagram: Illustration of a small fluffy kitten surrounded by colorful balloons.]

---

## Slide 12: Vevox Question — Kan ballonerne være i skraldeposen?

*(Vevox Question slide — Session ID: 144-247-526)*

**Kan ballonerne være i skraldeposen?**

- Ja *(0%)*
- Nej *(0%)*

> En vilkårlig forelæser på 10060 Fysik (PG) skal efter weekenden skaffe 50 balloner af vejen. En kat, som ikke bor der, men bare kommer på besøg nogle gange, er bange for høje lyde og han kan derfor ikke punktere dem.
>
> Hvis han kommer ballonerne, hver med et volumen på $1\text{ L}$ ved stuetemperatur $T = 293\text{ K}$, ned i en beholder med flydende kvælstof ($T = 77\text{ K}$), vil de da kunne være i hans skraldespand, som har et volumen på $15\text{ L}$?

---

## Slide 13: Vevox Results — Kan ballonerne være i skraldeposen?

*(Vevox Results slide — Session ID: 144-247-526; empty/0% results placeholder)*

**Kan ballonerne være i skraldeposen?**

- Ja — 0%
- Nej — 0%

---

## Slide 14: Van der Waals tilstandsligning

En forbedret version af idealgasligningen tager højde for intermolekylære krafter, $a$, og molekylernes fysiske volumen, $b$

$$\left(p + a\left(\frac{N}{V}\right)^2\right)(V - Nb) = Nk_B T$$

Dog tager den stadig ikke højde for f.eks. ændring af tilstandsformen

[Diagram: $pV$ diagram with vertical axis **Pressure, $p$** and horizontal axis **Volume, $V$**, both starting at $0$. Six isotherms are plotted for temperatures ordered $T_5 > T_4 > T_3 > T_c > T_2 > T_1$. Above the critical isotherm $T_c$, curves ($T_3, T_4, T_5$) decrease smoothly like hyperbolas. Below $T_c$, a shaded light-blue dome marks the **Liquid-vapor equilibrium region**, separating the **Liquid** phase (left, steep curve) from the **Vapor** phase (right); isotherms $T_2$ and $T_1$ feature horizontal constant-pressure tie lines across the coexistence dome (with two black dots marking the phase boundaries on $T_2$).]

---

## Slide 15: Vevox Question — Hvornår er idealgasligningen en god approksimation?

*(Vevox Question slide — Session ID: 144-247-526)*

**Hvornår er idealgasligningen en god approksimation?**

- Når de intermolekylære krafter er meget svage ($a \approx 0$) *(0%)*
- Når molekylernes udstrækning er meget lille ($b \approx 0$) *(0%)*
- Når gassens tæthed er meget lille ($N/V \approx 0$) *(0%)*
- Når temperaturen er meget lav ($T \approx 0$) *(0%)*

$$\left(p + a\left(\frac{N}{V}\right)^2\right)(V - Nb) = Nk_B T$$

---

## Slide 16: Vevox Results — Hvornår er idealgasligningen en god approksimation?

*(Vevox Results slide — Session ID: 144-247-526; empty/0% results placeholder)*

**Hvornår er idealgasligningen en god approksimation?**

- Når de intermolekylære krafter er meget svage ($a \approx 0$) — 0%
- Når molekylernes udstrækning er meget lille ($b \approx 0$) — 0%
- Når gassens tæthed er meget lille ($N/V \approx 0$) — 0%
- Når temperaturen er meget lav ($T \approx 0$) — 0%

---

## Slide 17: Kinetisk molekylær model for idealgasligningen

Vi laver følgende antagelser

1. betragter beholder med fast $V$, med molekylær gas af $N \gg 1$ partikler, som alle har massen $m$
2. Molekylerne opfører sig som punktpartikler meget mindre end beholderen og deres indbyrdes afstand
3. Molekylerne bevæger sig og støder elastisk med hinanden og beholderens væg

---

## Slide 18: Tryk i idealgasbeholder

Trykket er givet ved partiklernes kraft på væggen pr. areal

$$p = \frac{F}{A}$$

Kraften kan skrives som ændringen i momentum $P$ pr. tid

$$F = \frac{dP}{dt}$$

Ændringen i momentum i et lille tidsinterval $dt$ er

$$dP = \underbrace{\text{antal kollisioner}}_{\frac{1}{2}\frac{N}{V}(A |v_x|\,dt)} \times \underbrace{\text{ændring i impuls pr. kollision}}_{\phantom{2m|v_x|}}$$

[Diagram: A flat container **Wall** with an imaginary blue cylinder extending perpendicularly into the gas, having cross-sectional area $A$ on the wall and length $|v_x|\,dt$, labeled **Cylinder: volume $A|v_x|\,dt$**. Three black point molecules inside the cylinder have horizontal green velocity arrows $v_x$ directed toward the wall. Caption below: *"All molecules are assumed to have the same magnitude $|v_x|$ of $x$-velocity."*]

---

## Slide 19: Vevox Question — Hvad er impulsændringen for et molekyle...

*(Vevox Question slide — Session ID: 144-247-526)*

**Hvad er impulsændringen for et molekyle med massen $m$ og farten $|v_x|$ når det reflekteres af beholderens væg**

- $-m|v_x|$ *(0%)*
- $0$ *(0%)*
- $m|v_x|$ *(0%)*
- $2m|v_x|$ *(0%)*

---

## Slide 20: Vevox Results — Hvad er impulsændringen for et molekyle...

*(Vevox Results slide — Session ID: 144-247-526; empty/0% results placeholder)*

**Hvad er impulsændringen for et molekyle med massen $m$ og farten $|v_x|$ når det reflekteres af beholderens væg**

- $-m|v_x|$ — 0%
- $0$ — 0%
- $m|v_x|$ — 0%
- $2m|v_x|$ — 0%

---

## Slide 21: Tryk i idealgasbeholder

Trykket er givet ved partiklernes kraft på væggen pr. areal

$$p = \frac{F}{A}$$

Kraften kan skrives som ændringen i momentum $P$ pr. tid

$$F = \frac{dP}{dt}$$

Ændringen i momentum i et lille tidsinterval er

$$dP = \underbrace{\text{antal kollisioner}}_{\frac{1}{2}\frac{N}{V}(A |v_x|\,dt)} \times \underbrace{\text{ændring i impuls pr. kollision}}_{2m|v_x|}$$

---

## Slide 22: Tryk i idealgasbeholder

Trykket er givet ved partiklernes kraft på væggen pr. areal

$$p = \frac{F}{A} = \frac{Nmv_x^2}{V}$$

Brug symmetri

$$v^2 = v_x^2 + v_y^2 + v_z^2$$

Så

$$(v_x^2)_{\text{av}} = \frac{1}{3}(v^2)_{\text{av}}$$

og

$$pV = Nm(v_x^2)_{\text{av}} = \frac{1}{3}Nm(v^2)_{\text{av}} = \frac{2}{3}N\underbrace{\left[\frac{1}{2}m(v^2)_{\text{av}}\right]}_{K_{\text{tr}} = 3/2 k_B T} = Nk_B T$$

---

## Slide 23: Hvad skal jeg lære i dag?

*(Mid-lecture progress check: first four learning objectives are highlighted in green as covered; last two remain black.)*

- *(Completed — green)* Definere tryk i væsker/gasser
- *(Completed — green)* Udtrykke tilstandsligningen for ideelle gasser både i form af antal molekyler og ved brug af mol
- *(Completed — green)* Udlede tilstandsligningen for ideelle gasser ved hjælp af grundlæggende statistisk mekanik
- *(Completed — green)* Forklare hvordan gasser beskrives, når de ikke er ideelle
- *(Remaining)* Forklare og anvende princippet om energiens equipartition
- *(Remaining)* Anvende equipartitionsprincippet til at udlede varmekapaciteten for en ideel gas

---

## Slide 24: Molekylernes gennemsnitlige fart?

Der er flere muligheder!

1. Brug $\frac{1}{2}m(v^2)_{\text{av}} = \frac{3}{2}k_B T$ så:
   $$v_{\text{rms}} = \sqrt{(v^2)_{\text{av}}} = \sqrt{\frac{3k_B T}{m}}$$

Det viser sig, at molekylerne følger en bestemt fartfordeling (Maxwell-Boltzmann)

$$f(v) = 4\pi \left(\frac{m}{2\pi k_B T}\right)^{3/2} v^2 \exp\left(-\frac{mv^2}{2k_B T}\right)$$

Fra denne kan man regne det sande gennemsnit

2. Sande gennemsnit:
   $$v_{\text{av}} = \int_{0}^{\infty} v f(v)\,dv = \sqrt{\frac{8k_B T}{\pi m}}$$

Mens den mest sandsynlige fart er

3. Mest sandsynlige:
   $$v_{\text{mp}} = \sqrt{\frac{2k_B T}{m}}$$

---

## Slide 25: Maxwell-Boltzmann fordelingen

$$f(v) = 4\pi \left(\frac{m}{2\pi kT}\right)^{3/2} v^2 \exp\left(-\frac{mv^2}{2kT}\right)$$

[Diagram: Plot of the Maxwell-Boltzmann speed distribution $f(v)$ (vertical axis) versus molecular speed $v$ (horizontal axis), starting from the origin $O$. Three curves are shown for temperatures satisfying $T_3 > T_2 > T_1$: $T_1$ (black, narrow and tallest peak at low speed), $T_2$ (blue, intermediate width and peak height at medium speed), and $T_3$ (magenta, broadest distribution with lowest peak shifted to higher speed). All curves start at $(0,0)$ and decay asymptotically to $0$ as $v \to \infty$.]

---

## Slide 26: Molekylernes gennemsnitlige fart?

$$v_{\text{rms}} = \sqrt{\frac{3k_B T}{m}} \qquad v_{\text{mp}} = \sqrt{\frac{2k_B T}{m}} \qquad v_{\text{avg}} = \sqrt{\frac{8k_B T}{\pi m}}$$

**Exercise (from textbook):**

> **38.** Some incandescent light bulbs are filled with argon gas. What is $v_{\text{rms}}$ for argon atoms near the filament, assuming their temperature is $2500\text{ K}$?

[Diagram: Periodic table tile for Argon (**Ar**), showing **18** in the upper-right corner (arrow labeled **Atomic number**) and **39.948** in the lower-left corner (arrow labeled **Atomic mass**).]

---

## Slide 27: Materialers varmekapacitet

Sidste gang lærte vi at den tilførte varme er relateret til en temperaturændring

$$Q = mc\Delta T$$

Vi kan også beskrive det i termer af den molære mængde $n$

$$Q = nC_V \Delta T$$

*(Table on right with the "Type of Gas" column intentionally left blank before the Vevox question):*

| Type of Gas | Gas | $C_V\ (\text{J/mol}\cdot\text{K})$ |
| :--- | :---: | :---: |
| *(blank)* | $\text{He}$ | $12.47$ |
| | $\text{Ar}$ | $12.47$ |
| *(blank)* | $\text{H}_2$ | $20.42$ |
| | $\text{N}_2$ | $20.76$ |
| | $\text{O}_2$ | $20.85$ |
| | $\text{CO}$ | $20.85$ |
| *(blank)* | $\text{CO}_2$ | $28.46$ |
| | $\text{SO}_2$ | $31.39$ |
| | $\text{H}_2\text{S}$ | $25.95$ |

---

## Slide 28: Vevox Question — Hvad ser ud til at bestemme varmekapaciteten?

*(Vevox Question slide — Session ID: 144-247-526)*

**Hvad ser ud til at bestemme varmekapaciteten?**

- Molekylernes masse *(0%)*
- Atomernes hovedgruppe *(0%)*
- Antal atomer i molekylet *(0%)*
- Ingen af svarmulighederne *(0%)*

---

## Slide 29: Vevox Results — Hvad ser ud til at bestemme varmekapaciteten?

*(Vevox Results slide — Session ID: 144-247-526; empty/0% results placeholder)*

**Hvad ser ud til at bestemme varmekapaciteten?**

- Molekylernes masse — 0%
- Atomernes hovedgruppe — 0%
- Antal atomer i molekylet — 0%
- Ingen af svarmulighederne — 0%

---

## Slide 30: Materialers varmekapacitet

Sidste gang lærte vi at den tilførte varme er relateret til en temperaturændring

$$Q = mc\Delta T$$

Vi kan også beskrive det i termer af den molære mængde $n$

$$Q = nC_V \Delta T$$

*(Table on right now with "Type of Gas" column revealed):*

| Type of Gas | Gas | $C_V\ (\text{J/mol}\cdot\text{K})$ |
| :--- | :---: | :---: |
| Monatomic | $\text{He}$ | $12.47$ |
| | $\text{Ar}$ | $12.47$ |
| Diatomic | $\text{H}_2$ | $20.42$ |
| | $\text{N}_2$ | $20.76$ |
| | $\text{O}_2$ | $20.85$ |
| | $\text{CO}$ | $20.85$ |
| Polyatomic | $\text{CO}_2$ | $28.46$ |
| | $\text{SO}_2$ | $31.39$ |
| | $\text{H}_2\text{S}$ | $25.95$ |

---

## Slide 31: Equipartitionsteoremet = "energien fordeles ligeligt mellem frihedsgrader"

$$C_V = \frac{d}{2}R$$

[Diagram: Left — Graph of molar heat capacity at constant volume $C_V$ (vertical axis marked in steps of $R/2$ from $0$ to $4R$, with key horizontal dashed reference levels at $3R/2$, $5R/2$, and $7R/2$) versus temperature $T\ (\text{K})$ on a logarithmic horizontal axis (ticks at $25, 50, 100, 250, 500, 1000, 2500, 5000, 10{,}000\text{ K}$) for $\text{H}_2$ gas. The purple curve shows three plateaus:
- From $0$ to $3R/2$ (**Translation**): *"Below $50\text{ K}$, $\text{H}_2$ molecules undergo translation but do not rotate or vibrate."*
- Rising from $3R/2$ to $5R/2$ (**Rotation**): *"Appreciable rotational motion begins to occur above $50\text{ K}$."*
- Rising from $5R/2$ to $7R/2$ (**Vibration**, dashed near $7R/2$): *"Appreciable vibrational motion begins to occur above $600\text{ K}$."*

Top right — Same $C_V$ table for Monatomic ($\text{He}$, $\text{Ar}$), Diatomic ($\text{H}_2$, $\text{N}_2$, $\text{O}_2$, $\text{CO}$), and Polyatomic ($\text{CO}_2$, $\text{SO}_2$, $\text{H}_2\text{S}$) gases as on Slide 30.

Bottom right — Three 3D ball-and-stick snapshots of a bent triatomic molecule (central red atom bonded to two smaller white atoms, e.g. $\text{H}_2\text{O}$) illustrating vibrational motion (stretching and bending modes).]

---

## Slide 32: Materialers varmekapacitet

**Worked Example (Problem statement):**

> Three moles of helium gas (molar mass $M = 4.00\text{ g/mol}$) are in a rigid container that keeps the volume of the gas constant. Initially the rms speed of the gas atoms is $900\text{ m/s}$. What is the rms speed of the gas atoms after $2400\text{ J}$ of heat energy is added to the gas?

---

## Slide 33: Materialers varmekapacitet

**Worked Example (Solution):**

- **IDENTIFY:** We add heat energy to a gas in a sealed rigid container and want to find the new rms speed of the molecules due to this added energy.
- **SET UP:** We know that at constant volume $Q = nC_V\Delta T$ where $C_V = \frac{3}{2}R$ for a monatomic gas, and that $v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$. First use $v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$ to get the original temperature. Then use $Q = nC_V\Delta T$ to get $\Delta T$, and finally use $v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$ again to get the new $v_{\text{rms}}$.
- **EXECUTE:** Get the original temperature $T_1$. Square $v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$ to get $T_1 = \frac{Mv_{\text{rms}}^2}{3R}$. Using the numbers gives
  $$T_1 = \frac{(0.00400\text{ kg/mol})(900\text{ m/s})^2}{3(8.314\text{ J/mol}\cdot\text{K})} = 129.9\text{ K}.$$
  Now get the new temperature $T_2$. Using $Q = nC_V\Delta T = n\left(\frac{3}{2}R\right)\Delta T$ gives
  $$2400\text{ J} = (3.00\text{ mol})(3/2)(8.314\text{ J/mol}\cdot\text{K})\,\Delta T,$$
  so we have $\Delta T = 64.15\text{ K}$. Thus $T_2 = T_1 + \Delta T = 129.9\text{ K} + 64.15\text{ K} = 194.05\text{ K}$. Finally use $v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$ to calculate the new rms speed using $T_2 = 194.05\text{ K}$ and $M = 0.00400\text{ kg/mol}$. The result is $v_{\text{rms}} = 1100\text{ m/s}$.
- **EVALUATE:** Since $v_{\text{rms}} \propto \sqrt{T}$, when our fractional increase in $T$ is $\frac{194.05}{129.9} = 1.494$, the fractional increase in $v_{\text{rms}}$ is $\sqrt{1.494} = 1222.$ Thus we would expect that $v_2 = 1.222 v_1 = (1.222)(900\text{ m/s}) = 1100\text{ m/s}$, which is exactly what we found.

> **[Formula Verification Note]** In the **EVALUATE** step on the slide, the scanned textbook solution omits/drops the decimal point in `$\sqrt{1.494} = 1222.$`. The exact value is $\sqrt{1.494} \approx 1.222$, which is correctly used in the immediately following sentence: $v_2 = 1.222 v_1 = (1.222)(900\text{ m/s}) = 1100\text{ m/s}$.

---

## Slide 34: Hvad skal jeg lære i dag?

*(End-of-lecture learning objectives summary)*

- Definere tryk i væsker/gasser
- Udtrykke tilstandsligningen for ideelle gasser både i form af antal molekyler og ved brug af mol
- Udlede tilstandsligningen for ideelle gasser ved hjælp af grundlæggende statistisk mekanik
- Forklare hvordan gasser beskrives, når de ikke er ideelle
- Forklare og anvende princippet om energiens equipartition
- Anvende equipartitionsprincippet til at udlede varmekapaciteten for en ideel gas

---

## Slide 35: Næste gang

Termodynamikkens første hovedsætning!

---

## Slide 36: Vevox Question — Hvad er mest uklart lige nu?

*(Vevox Question slide — Session ID: 144-247-526)*

**Hvad er mest uklart lige nu?**

- Idealgasligningen $pV = Nk_{\text{B}}T$ *(0%)*
- Sammenhæng mellem temperatur og gennemsnitlig translationel energi $K_{\text{tr}} = \frac{3}{2}k_{\text{B}}T$ *(0%)*
- Fartfordelingen i en gas og karakteristiske farter *(0%)*
- Varmekapaciteten bestemt ved frihedsgrader $C_V = \frac{d}{2}R$ *(0%)*

---

## Slide 37: Vevox Results — Hvad er mest uklart lige nu?

*(Vevox Results slide — Session ID: 144-247-526; empty/0% results placeholder)*

**Hvad er mest uklart lige nu?**

- Idealgasligningen $pV = Nk_{\text{B}}T$ — 0%
- Sammenhæng mellem temperatur og gennemsnitlig translationel energi $K_{\text{tr}} = \frac{3}{2}k_{\text{B}}T$ — 0%
- Fartfordelingen i en gas og karakteristiske farter — 0%
- Varmekapaciteten bestemt ved frihedsgrader $C_V = \frac{d}{2}R$ — 0%

---

## Slide 38: Ligninger

| Description | Equation |
| :--- | :--- |
| Ideal gas law in terms of molecules | $pV = Nk_{\text{B}}T$ |
| Ideal gas law ratios if the amount of gas is constant | $\dfrac{p_1 V_1}{T_1} = \dfrac{p_2 V_2}{T_2}$ |
| Ideal gas law in terms of moles | $pV = nRT$ |
| Van der Waals equation | $\left[p + a\left(\dfrac{n}{V}\right)^2\right](V - nb) = nRT$ |
| Pressure, volume, and molecular speed | $pV = \dfrac{1}{3}Nm\overline{v^2}$ |
| Root-mean-square speed | $v_{\text{rms}} = \sqrt{\dfrac{3RT}{M}} = \sqrt{\dfrac{3k_{\text{B}}T}{m}}$ |
| Mean free path | $\lambda = \dfrac{V}{4\sqrt{2}\pi r^2 N} = \dfrac{k_{\text{B}}T}{4\sqrt{2}\pi r^2 p}$ |
| Mean free time | $\tau = \dfrac{k_{\text{B}}T}{4\sqrt{2}\pi r^2 p v_{\text{rms}}}$ |

---

## Slide 39: Ligninger

The following two equations apply only to a monatomic ideal gas:

| Description | Equation |
| :--- | :--- |
| Average kinetic energy of a molecule | $\bar{K} = \dfrac{3}{2}k_{\text{B}}T$ |
| Internal energy | $E_{\text{int}} = \dfrac{3}{2}Nk_{\text{B}}T$ |
| Heat in terms of molar heat capacity at constant volume | $Q = nC_V\Delta T$ |
| Molar heat capacity at constant volume for an ideal gas with $d$ degrees of freedom | $C_V = \dfrac{d}{2}R$ |
| Maxwell–Boltzmann speed distribution | $f(v) = \dfrac{4}{\sqrt{\pi}}\left(\dfrac{m}{2k_{\text{B}}T}\right)^{3/2} v^2 e^{-mv^2/2k_{\text{B}}T}$ |
| Average velocity of a molecule | $\bar{v} = \sqrt{\dfrac{8}{\pi}\dfrac{k_{\text{B}}T}{m}} = \sqrt{\dfrac{8}{\pi}\dfrac{RT}{M}}$ |
| Peak velocity of a molecule | $v_p = \sqrt{\dfrac{2k_{\text{B}}T}{m}} = \sqrt{\dfrac{2RT}{M}}$ |
