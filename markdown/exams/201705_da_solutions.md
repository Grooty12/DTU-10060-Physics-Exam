---
title: "Svar og løsninger til Fysik 1 (10022) Eksamen Maj 2017"
source: "Exams/201705 Dansk - Løsningsforslag.pdf"
category: "exams"
language: "da"
pages: 4
topics:
  - "Kinematics (1D motion, acceleration and velocity graphs)"
  - "Gravitation (surface gravity and planetary radius)"
  - "Newton's laws and friction"
  - "Circular motion (conical pendulum)"
  - "Impulse, momentum, and inelastic collisions"
  - "Rotational dynamics (parallel-axis theorem, physical pendulum, angular momentum, torque)"
  - "Heat conduction and phase change"
  - "Thermodynamics (first law, ideal gas processes, Otto cycle, entropy)"
---

# Svar og løsninger til Fysik 1 10022 Eksamen Maj 2017

> **[Curriculum Note]** Old exam set from the previous **Fysik 1 / Physics 1 course (10022 / 10018)**, **not 10060**. It is insufficient as 10060 exam preparation: **electromagnetism is not covered at all** (only mechanics and thermodynamics), and the curriculum differs in places (e.g. fluid mechanics). Use it for extra mechanics/thermo practice only — not as representative of 10060's scope or format.
>
> Course teacher's note (verbatim): *"This folder contains some selected old exam sets from the previous Fysik 1 courses. Note that these are not identical in curriculum to 10060. Most importantly, electromagnetism was not part of the curriculum, and so the sets only contains questions on mechanics and thermodynamics."*

## Eksamensmetadata

- **Kursus:** Fysik 1 (10022)
- **Eksamen:** Maj 2017
- **Dokumenttype:** Svarliste og kortfattede løsninger (*SVAR OG LØSNINGER TIL FYSIK 1 10022 EKSAMEN MAJ 2017* / *KORTFATTEDE LØSNINGER 10022 EKSAMEN MAJ 2017*)
- **Sprog:** Dansk
- **Antal opgaver:** 15 (side 1: samlet svarliste; side 2–4: kortfattede løsninger)

---

## Svaroversigt (Side 1)

| Opgave | Korrekt svar |
| :---: | :--- |
| 1 | B |
| 2 | B |
| 3 | B |
| 4 | D |
| 5 | C |
| 6 | A+E |
| 7 | B |
| 8 | C |
| 9 | B |
| 10 | B |
| 11 | C |
| 12 | A |
| 13 | D |
| 14 | A+B+D+G |
| 15 | A+B+E+H |

*Løsninger på næste side $\downarrow$*

---

## Kortfattede løsninger 10022 Eksamen Maj 2017

### Opgave 1

**Korrekt svar:** B

Det korrekte svar er Figur B. Accelerationen skal være positiv til at starte med og blive negativ efter ca. $0,2\text{ s}$. Derfor kan det kun være B eller A. I Figur A er accelerationen positiv indtil tiden er ca. $1,0\text{ s}$ mens den i Figur B er positiv indtil ca. $0,2\text{ s}$. Man også følge nogle af de andre ekstremer i figuren og komme til samme resultat.

### Opgave 2

**Korrekt svar:** B

Prøv at tegne forskellige grafer for $v(t)$, så vil konklusionen kunne ses:

Det gælder ikke for vilkårlige bevægelser, men det gælder for bevægelse med konstant acceleration og for nogle bevægelser med ikke-konstant acceleration. Svaret er B.

### Opgave 3

**Korrekt svar:** B

Vi skal først bestemme tyngdeacceleration på overfalden af planeten. Dette gøres ved hjælp af bevægelse i en dimension med konstant acceleration. Her har vi

$$x = x_0 + v_0 t + \frac{1}{2} a_x t^2$$

Vi har at $x_0 = 1.8\text{ m}$, $v_0 = 0\text{ m/s}$ og $x = 0\text{ m}$. Vi får således for den konstante acceleration

$$a_x = \frac{2(x - x_0)}{t^2} = 4.75\text{ m/s}^2$$

Denne acceleration er tyngdeacceleration på overfladen af planeten, $a_x = g$. Dermed kan vi beregne radius af planeten som $g = \frac{G M_p}{R_p^2}$ og dermed $R_p = \sqrt{\frac{G M_p}{g}} = 3.87 \cdot 10^6\text{ m}$. Svaret er dermed B.

> **[Formula Verification Note]** With $x_0 = 1.8\text{ m}$ and $x = 0\text{ m}$ (upward positive axis), $a_x = \frac{2(x - x_0)}{t^2} = -4.75\text{ m/s}^2$, so the magnitude of the surface gravitational acceleration is $g = |a_x| = \frac{2(x_0 - x)}{t^2} = 4.75\text{ m/s}^2$. The resulting planetary radius $R_p = \sqrt{\frac{G M_p}{g}} = 3.87 \cdot 10^6\text{ m}$ is unaffected.

### Opgave 4

**Korrekt svar:** D

Den vandrette kraftkomposant er $90.9\text{ N}$. Normalkraft på forreste kasse

$$n_1 + F \sin\theta - mg = 0, \quad \text{så} \quad n_1 = mg - F \sin\theta = 143.5\text{ N}$$

På de resterende er normalkraften $196\text{ N}$. Friktionskraft samlet på $n$ kasser der trækkes er $0.1 \cdot ((n - 1) \cdot 196 + 143.5)$. For $n = 1$ fås $14.3\text{ N}$. For $n = 2$ fås $3.95\text{ N}$. For $n = 3$ fås $53.55\text{ N}$.

For $n = 4$ fås $73.17\text{ N}$. For $n = 5$ fås $92.75\text{ N}$. Der kan trækkes fire kasser med den givne kraft. Korrekt svar er D.

> **[Formula Verification Note]** Evaluating $f(n) = 0.1 \cdot ((n - 1) \cdot 196 + 143.5)$ gives: $n = 1 \Rightarrow 14.35\text{ N}$, $n = 2 \Rightarrow 33.95\text{ N}$ (the PDF contains a typographical error printing `3.95 N` instead of `33.95 N`), $n = 3 \Rightarrow 53.55\text{ N}$, $n = 4 \Rightarrow 73.15\text{ N}$ (PDF prints `73.17 N`), and $n = 5 \Rightarrow 92.75\text{ N}$. Since $73.15\text{ N} < 90.9\text{ N} < 92.75\text{ N}$, the conclusion that $4$ boxes can be pulled (answer D) is correct.

### Opgave 5

**Korrekt svar:** C

Der er tale om et konisk pendul (cirkelbevægelse). Standardmetoden benyttes. Der indlægges et koordinatsystem med $x$-aksen vandret mod centrum og $y$-aksen lodret opad.

N2(lodret): $0 = mg - S \cos\theta$, N2(vandret): $m \frac{v^2}{R} = S \sin\theta$. Snorkraften isoleres i N2(vandret) og indsættes i N2(lodret), hvorved (efter omrokering) fås:

$$g \tan\theta = \frac{v^2}{R} = \frac{v^2}{L \sin\theta}$$

Indsættelse af talværdier og løsning mht. $\theta$ giver, at svaret er C. Endnu lettere er at indse, at N2(lodret) jo direkte giver vinklen, da værdien for snorkraften er givet: $mg = S \cos\theta$, så $\theta = \arccos(mg/S)$.

### Opgave 6

**Korrekt svar:** A+E

Kraften fra fjederen har samme størrelser på de to klodser, så de modtager samme mængde impuls (men med modsat fortegn). Med samme størrelse kraft men forskellig masse vil den lille klods bevæge sig længere end den store klods. Da de to klodser påvirkes af samme størrelse kraft så den lille klods, der bevæger sig længere, vil får tilført mere kinetisk energi. Korrekt svar er A+E.

### Opgave 7

**Korrekt svar:** B

Der benyttes impulsbevarelse: $mu - 4mu = 5mv$, så $v = -\frac{3}{5}u$. Kinetisk energi før stødet: $\frac{1}{2}mu^2 + \frac{1}{2}4mu^2 = \frac{5}{2}mu^2$. Kinetisk energi efter stødet: $\frac{1}{2}(5m)\left(\frac{3}{5}u\right)^2 = \frac{5}{2}m\frac{9}{25}u^2$, heraf fås $\frac{E_{\text{kin,efter}}}{E_{\text{kin,før}}} = \frac{9}{25}$. Altså er svaret B.

### Opgave 8

**Korrekt svar:** C

Brug parallakseteoremet for begge stænger:

$$I = \frac{1}{12}mL^2 + m\left(\frac{L}{2}\right)^2 + \frac{1}{12}mL^2 + mL^2 = mL^2\left(\frac{1}{12} + \frac{1}{4} + \frac{1}{12} + 1\right) = \frac{17}{12}mL^2$$

Det rigtige svar er C.

### Opgave 9

**Korrekt svar:** B

B er rigtig. Man skal bruge $T = 2\pi\sqrt{\frac{I}{2mgr_{\text{CM}}}}$ og finde afstanden $r_{\text{CM}}$ fra ophængningspunktet A til massemidtpunktet (CM) af systemet ved $2mr_{\text{CM}} = m\frac{L}{2} + mL \Rightarrow r_{\text{CM}} = \frac{3}{4}L$. Inertimomentet findes fra foregående spørgsmål, $I = \frac{17}{12}mL^2$.

### Opgave 10

**Korrekt svar:** B

B er det rigtige svar. Brug impulsmomentbevarelse og notér, at der ikke er bevarelse af den kinetiske energi, da sammenstødet er fuldstændig uelastisk. Desuden er der ikke noget kraftmoment virkende på cylinderen lige efter sammenstødet, da dette antages at være meget kortvarigt. Dermed er der ikke en nævneværdig vinkel mellem lodret og afstandsvektoren mellem centrum af cylinderen og kuglen.

$$L_{\text{før}} = L_{\text{efter}} \Rightarrow m_2 v R = I\omega_0 = \left(\frac{1}{2}m_1 R^2 + m_2 R^2\right)\omega_0 \Rightarrow v = \frac{\omega_0 R\left(\frac{1}{2}m_1 + m_2\right)}{m_2}.$$

### Opgave 11

**Korrekt svar:** C

Det korrekte svar er C. Brug energibevarelse *efter* sammenstødet. Vi har $\Delta K = -\Delta U \Rightarrow K_1 = U_2$ da $K_2 = 0$ og $U_1 = 0$ (definition af den potentielle energis nulpunkt). Den kinetiske energi til start bliver da $K_1 = \frac{1}{2}I\omega_0^2$ og den potentielle energi til slut $U_2 = m_2 g R(1 - \cos\theta)$. Man får nu

$$\cos\theta = 1 - \frac{I\omega_0^2}{2m_2 g R} = 1 - \frac{\omega_0^2 R\left(\frac{1}{2}m_1 + m_2\right)}{2m_2 g}$$

og herefter indsættes talværdier.

### Opgave 12

**Korrekt svar:** A

Brug IMS omkring en rotationsakse gående igennem centrum af cylinderen. Kun én kraft bidrager da til kraftmomentet omkring aksen, nemlig tyngdekraften på kuglen. Vi får:

$$\sum \tau = -m_2 g R \sin\theta = I\alpha_{\max} \Rightarrow \alpha_{\max} = -\frac{m_2 g R \sin\theta}{I} = -\frac{m_2 g R \sin\theta}{\frac{1}{2}m_2 R^2 + m_1 R^2} = -\frac{m_2 g \sin\theta}{R\left(\frac{1}{2}m_2 + m_1\right)}.$$

Det korrekte svar er A.

> **[Formula Verification Note]** Consistent with Problems 10 and 11, where $m_1$ is the mass of the solid cylinder and $m_2$ is the mass of the ball on the rim, the total moment of inertia is $I = \frac{1}{2}m_1 R^2 + m_2 R^2$. The original PDF accidentally swapped the subscripts $m_1$ and $m_2$ in the denominator of Problem 12. The corrected expression is:
> $$\alpha_{\max} = -\frac{m_2 g R \sin\theta}{\frac{1}{2}m_1 R^2 + m_2 R^2} = -\frac{m_2 g \sin\theta}{R\left(\frac{1}{2}m_1 + m_2\right)}.$$

### Opgave 13

**Korrekt svar:** D

Først bestemmes temperaturen der hvor aluminiumsstykket (2) og kobberstykket (1) mødes:

$$P = \frac{k_1 A(T - T_1)}{L_1} = \frac{k_2 A(T_2 - T)}{L_2},$$

hvilket giver $T = 146.2\text{ K}$. Så bestemmes $P = \frac{k_1 A(T - T_1)}{L_1} = 33.4\text{ W}$. Den fordampede mængde findes fra $Q = Pt = m_{\text{f}} L_{\text{f}}$, så $m_{\text{f}} = \frac{Pt}{L_{\text{f}}} = 0.010\text{ kg} = 10\text{ g}$. Korrekt svar er D.

### Opgave 14

**Korrekt svar:** A+B+D+G

Arbejdet er arealet under $(V, p)$-grafen. Det giver i alt, at $W = \frac{5}{2}p_1 V_1$, så A er et korrekt udsagn. Temperaturen lige efter den isobare proces findes vha. idealgasligningen: $p_1 2V_1 = nRT$, hvoraf det ses, at B er et korrekt udsagn. Samme metode afslører, at C ikke er et korrekt udsagn, men at D er et korrekt udsagn. E er naturligvis ikke et korrekt udsagn, da der er tale om en ideal gas og den indre energi (og$Q=0$ dermed temperaturen af gassen) kun afhænger af gassens tilstand.

Varmetilførslen under den isobare proces beregnes vha. 1. hovedsætning: $\Delta E_{\text{i}} = Q - W$, hvor $W$ for den isobare proces er $p_1 V_1$ og $\Delta E_{\text{i}} = \frac{5}{2}nR\Delta T = \frac{5}{2}nR\left(\frac{2p_1 V_1}{nR} - \frac{p_1 V_1}{nR}\right) = \frac{5}{2}p_1 V_1$, så $Q = W + \Delta E_i = \frac{7}{2}p_1 V_1$. F er derfor ikke et korrekt udsagn, men G er. Det samlede, korrekte svar på hele spørgsmålet er derfor A+B+D+G.

> **[Formula Verification Note]** In the sentence about statement E, the original PDF prints `(ogQ=0 dermed temperaturen af gassen)`, where `Q=0` is an apparent stray typographical insertion; the intended phrasing is `(og dermed temperaturen af gassen)`.

### Opgave 15

**Korrekt svar:** A+B+E+H

A+B+E+H er det samlede korrekte svar. Det fremkommer således: Bemærk først, hvad der er på akserne på figuren: Entropi på $y$-aksen og temperatur på $x$-aksen og at der er tale om en *Otto kredsproces (varmemaskine)*. Ved en adiabatisk proces er $Q = 0$, så entropiændringen er nul og da temperaturen stiger må der være tale om den adiabatiske kompression i Otto-processen. Udsagnet A er korrekt. Den isochore proces følger efter i Ottos kredsproces så udsagnet B er også korrekt. Udsagn C er ikke korrekt, da der nu skal følge en adiabatisk ekspansion af gassen. Heller ikke D er korrekt (den skal være en isochor). E har vi næsten allerede set må være rigtig (temperaturen stiger ved en adiabatisk kompression og falder ved en adiabatisk ekspansion). F er et forkert udsagn, da der er tale om en isochor opvarmning. G er heller ikke rigtig, den er jo den adiabatiske ekspansion (arbejdsslaget). Endelig er det korrekt, at der ved den isochore nedkøling afgives varme.
