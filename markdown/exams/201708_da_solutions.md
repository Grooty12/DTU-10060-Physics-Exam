---
title: "Kortfattet løsning til 10022 august 2017 eksamen"
source: "Exams/201708 Dansk - Løsningsforslag.pdf"
category: "exams"
language: "da"
pages: 3
topics:
  - "Kinematics (1D piecewise constant acceleration, motion graphs, projectile motion)"
  - "Fluid mechanics (continuity equation, Torricelli's theorem)"
  - "Newton's second law and uniform circular motion"
  - "Linear momentum conservation and kinetic energy"
  - "1D elastic collisions"
  - "Rigid body dynamics (rotational kinetic energy, center-of-mass theorem, torque equilibrium, angular acceleration)"
  - "Thermodynamics (isothermal, isobaric, isochoric, and adiabatic processes, ideal gas law, heat transfer, Carnot efficiency)"
---

# Kortfattet løsning til 10022 august 2017 eksamen

> **[Curriculum Note]** Old exam set from the previous **Fysik 1 / Physics 1 course (10022 / 10018)**, **not 10060**. It is insufficient as 10060 exam preparation: **electromagnetism is not covered at all** (only mechanics and thermodynamics), and the curriculum differs in places (e.g. fluid mechanics). Use it for extra mechanics/thermo practice only — not as representative of 10060's scope or format.
>
> Course teacher's note (verbatim): *"This folder contains some selected old exam sets from the previous Fysik 1 courses. Note that these are not identical in curriculum to 10060. Most importantly, electromagnetism was not part of the curriculum, and so the sets only contains questions on mechanics and thermodynamics."*

## Eksamensmetadata

- **Kursuskode:** 10022 (DTU Fysik 1 / 10060 Polyteknisk Grundlag)
- **Eksamensdato:** August 2017
- **Dokumenttype:** Kortfattet løsningsforslag
- **Antal opgaver:** 15
- **Sprog:** Dansk

## Svaroversigt

| Opgave | Korrekt svar |
| :---: | :--- |
| 1 | B |
| 2 | C+E |
| 3 | D |
| 4 | C |
| 5 | A |
| 6 | C+G |
| 7 | A+D+H+L |
| 8 | A |
| 9 | D |
| 10 | D |
| 11 | Figur A |
| 12 | A |
| 13 | A |
| 14 | A+B |
| 15 | D |

---

## Opgave 1

Da der er tale om stykkevis konstant acceleration må det første tidsinterval være det dobbelte af det andet. Bilen bevæger sig derfor dobbelt så langt i det første tidsrum.

$$d = \frac{3}{2} \cdot \left(\frac{1}{2} a \left(\frac{2T}{3}\right)^2\right) = \frac{1}{3} a T^2$$

Så svaret er **B**.

## Opgave 2

C - ja, kurverne skærer hinanden i $t_0$; E- ja, gennemsnitshastigheden er ens, da de er startet i samme punkt og endt i samme punkt. Korrekt svar er **C+E**.

## Opgave 3

$h = \frac{1}{2}gt^2 \Rightarrow t = \sqrt{\frac{2h}{g}}$ og $L = vt = v\sqrt{\frac{2h}{g}}$, så **D** er det korrekte svar.

## Opgave 4

**C** er korrekt.

## Opgave 5

Vi skal bestemme højden, $h_1$, som vandet står over bunden af beholderen.

Vi kan anvende kontinuitetsligningen, idet der i ligevægt må strømme lige meget vand fra nedløbsrøret ned i vandtønden, punkt 1, som der gør ud af hullet i bunden af tønden, punkt 2. Vi har altså

$$A_1 v_1 = A_2 v_2$$

Her kender vi $A_1 v_1 = 3.2 \times 10^{-4}\text{ m}^3/\text{s}$, og vi kender også $A_2 = \pi r^2 = 7.85 \times 10^{-5}\text{ m}^2$.

Vi kan så bestemme $v_2 = \frac{A_1 v_1}{A_2} = 4.07\text{ m/s}$.

Vi kan nu anvende Torricelli's teorem til at bestemme højden $h_1$

$$v_2 = \sqrt{2gh} \leftrightarrow h_1 = \frac{v_2^2}{2g} = 0.84\text{ m}$$

Svaret er derfor **A**.

## Opgave 6

Perlen påvirkes af tyngdekraften, en opadrettet normalkraft og en normalkraft vinkelret på beholderens skrå side. Opskriv Newtons anden lov i lodret og i vandret retning, accelerationen i vandret retning fordi der er tale om en jævn, vandret cirkelbevægelse. Ud fra disse to ligninger kan de korrekte ligninger identificeres. Korrekt svar er **C+G**.

## Opgave 7

Korrekt **A+D+H+L**. I begge tilfælde er systemet vand/jord + svømmer/løber, og inden for systemet er der samlet set impulsbevarelse; Impulsen før afsæt/svømmetag er samlet nul, så derfor har vand og svømmer samt jord og løber samme størrelse af impuls efter svømmetag/afsæt. For fx løber/jord gælder at $m \ll M$, hvor $m$ er løberens masse og $M$ er Jordens masse. Fra impulsbevarelsen haves, at $mu = Mv$, hvorved $\frac{E_{\text{kin,løber}}}{E_{\text{kin,jord}}} = \frac{\frac{p_{\text{løber}}^2}{2m}}{\frac{p_{\text{Jord}}^2}{2M}} = \frac{M}{m} \gg 1$. Et tilsvarende argument kan gennemføres for svømmeren i vandet.

## Opgave 8

Energibevarelsen for et 1D elastisk stød kan skrives nemt som $(u_{\text{A}} - u_{\text{B}}) = -(v_{\text{A}} - v_{\text{B}})$ $(*)$ dvs. $2u = -(v_{\text{A}} - v_{\text{B}})$ og impulsbevarelsen er givet ved $mu - 4mu = mv_{\text{A}} + 4mv_{\text{B}}$, dvs. $-3u = v_{\text{A}} + 4v_{\text{B}}$ $(**)$ Løses $(*)$ og $(**)$ fås svaret **A**.

## Opgave 9

Der omsættes potentiel energi til rotationskinetisk energi: $Mgh = \frac{1}{2} I_{\text{O}} \omega^2$ hvoraf fås $Mgh = \frac{1}{2} \cdot \frac{19}{27} ML^2 \omega^2$, så $\omega^2 = \frac{54}{19} \frac{gh}{L^2}$. MMS benyttes på gyngen i laveste stilling ($y$-aksen lodret opad): $Ma_{\text{cm}} = F_l - Mg$, hvoraf fås $M \frac{5}{6} L \omega^2 = F_l - Mg$, dvs. $F_l = Mg + \frac{5}{6} ML \frac{54}{19} \frac{gh}{L^2} = Mg \left(1 + \frac{45}{19} \frac{h}{L}\right)$.

**D** er det korrekte svar.

## Opgave 10

Det korrekte svar er **D**. Brug IMS og vælg rotationsaksen til at gå gennem A: $\sum \tau = \tau_g + \tau_F = -\frac{1}{2} L mg \sin\theta + FL \cos\theta = 0 \Rightarrow F = \frac{1}{2} mg \tan\theta$.

## Opgave 11

Det rigtige svar er **Figur A**. Vinkelaccelerationen er positiv til at starte med pga definitionen af $\theta$ og accelerationen er nul i $\theta = \pi$, dvs. det punkt hvor CM er i lod med ophængspunktet.

## Opgave 12

Ud fra oplysningerne om at $T_{\text{b}} = T_{\text{c}}$ og $T_{\text{d}} \neq T_{\text{a}}$ må de to processer være hhv. isoterm og adiabat. Derfor er det korrekte svar **A**.

## Opgave 13

Vi får nu at vide hvor mange mol gassen indeholder, samt hvad temperaturen er i punktet $b$ (og dermed også i punktet $c$) og hvad volumen er i punktet $c$. Trykket i $c$ kan nu udregnes ved hjælp at idealgasloven: $p_c = \frac{nRT_c}{V_c} = \frac{1.5 \cdot 8.31 \cdot (120 + 273.15)}{\frac{2.5}{1000}} = 1.96 \cdot 10^6\text{ Pa}$. Korrekt svar er **A**.

## Opgave 14

Der tilføjes varme langs isobaren - vi forøger volumen uden at ændre trykket, og det kræver tilførsel af energi. Langs isotermen tilføres også varme (som dog omsættes til arbejde). Endelig afgives der varme langs isochoren, men eftersom vi bliver bedt om at identificere processerne hvor der tilføres varme, er dette ikke en korrekt svarmulighed.

Der tilføjes varme langs isobaren - vi forøger volumen uden at ændre trykket, og det kræver tilførsel af energi. Langs isotermen tilføres også varme (som dog omsættes til arbejde). Endelig afgives der varme langs isochoren, men eftersom vi bliver bedt om at identificere processerne hvor der tilføres varme, er dette ikke en korrekt svarmulighed. Langs adiabaten er $Q = 0$.

Alle fire processer er inkluderet, så de forkerte svarmuligheder giver sig selv.

Korrekt svar er derfor **A+B**.

## Opgave 15

Vi kender temperaturen i punktet $b$, hvor den er $393.15\text{ K}$. I punktet $c$ er temperaturen det samme som i $b$. Vi skal altså udregne temperaturen i $a$ og $d$ for at finde minimum og maksimumstemperaturen.

Vi får opgivet at volumen i punkt $a$ er $1\text{ L}$, og at det i $b$ er $1.5\text{ L}$. Trykket i punkt $a$ er det samme som i punkt $b$, hvor det er $p_b = \frac{nRT}{V} = \frac{1.5 \cdot 8.31 \cdot (120 + 273.15)}{\frac{1.5}{1000}} = 3.26 \cdot 10^6\text{ Pa}$.

Altså må temperaturen i punkt $a$ være $T_a = \frac{p_b V_a}{nR} = \frac{3.26 \cdot 10^6 \cdot \frac{1}{1000}}{1.5 \cdot 8.31} = 262.1\text{ K}$

> **[Formula Verification Note]** Exact evaluation of the intermediate pressure gives $p_b = \frac{1.5 \cdot 8.31 \cdot 393.15}{1.5 \times 10^{-3}} = 3.267 \cdot 10^6\text{ Pa} \approx 3.27 \cdot 10^6\text{ Pa}$ (the original solution truncates the display to $3.26 \cdot 10^6\text{ Pa}$). Using the unrounded value (or the isobaric ratio $T_a = T_b \frac{V_a}{V_b} = 393.15 \cdot \frac{1}{1.5}$) yields the exact $T_a = 262.1\text{ K}$ reported above.

Vi mangler at bestemme temperaturen i punkt $d$. Processen $d \rightarrow a$ er adiabatisk, og vi får at vide at gassen er monoatomer, hvilket betyder at $\gamma = \frac{5}{3}$. I punktet $d$ har vi samme volumen som i punktet $c$, altså $2.5\text{ L}$. Vi kan nu anvende relationen for adiabater $TV^{\gamma-1} = \text{const}$ til at udregne temperaturen i $d$ som $T_d = \frac{T_a V_a^{\gamma-1}}{V_d^{\gamma-1}} = \frac{262.1 \cdot \left(\frac{1}{1000}\right)^{\frac{5}{3}-1}}{\left(\frac{2.5}{1000}\right)^{\frac{5}{3}-1}} = 142.29\text{ K}$

Man kan se fra pV-diagrammet at temperaturen i punktet $d$ altid må være lavere end i punktet $a$, da disse er forbundet med en adiabat. Altså var det ikke nødvendigt at udregne $T_a$.

Med disse to reservoirer til rådighed kunne vi med en Carnotmaskine have nået en effektivitet på $\epsilon = 1 - \frac{T_d}{T_b} = 1 - \frac{142.29}{393.15} = 0.64$. Svaret er **D**.
