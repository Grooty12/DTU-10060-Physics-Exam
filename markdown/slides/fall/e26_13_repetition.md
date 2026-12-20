---
title: "E26 Lecture 13: Repetition"
source: "Slides/E26__13__repetition__10060__alec.pdf"
category: "slides/fall"
language: "da/en"
pages: 48
topics:
  - "Eksamensformat for 10060"
  - "Lineær kinematik og Newtons love (friktion, snor og trisse)"
  - "Arbejde, energi og impuls (stød og impulsbevarelse)"
  - "Rotationel kinematik og inertimoment (parallelakseteoremet)"
  - "Rulning uden glidning og rotationel energibevarelse"
  - "Impulsmoment, kraftmoment og statisk ligevægt"
  - "Temperatur, termisk ekspansion og varmeoverførsel"
  - "Idealgas og kinetisk gasteori (Maxwell-Boltzmann, frihedsgrader)"
  - "Termodynamiske processer og termodynamikkens første lov"
  - "Varmemaskiner, kølemaskiner, Carnot og entropi (anden lov)"
  - "Gravitation, undvigelseshastighed og cirkulære kredsløb"
  - "Elektrostatik, elektrisk strøm og Ohms lov"
  - "Magnetiske kræfter, magnetisk dipol og magnetfelter fra strømme"
  - "Magnetisme i materialer, induktion (Faraday og Lenz) og højrehåndsregler"
---

# E26 Lecture 13: Repetition

**Course:** 10060 Fysik (PG) — Danmarks Tekniske Universitet (DTU)
**Lecturer:** Alexander Simon Thrysøe

> **Note on handwritten notes:** This deck contains no handwritten lecturer annotations. The worked problems (Slides 7–8, 10–11, 15–16, 18–19, 21–22, 25–26, 42–43) come in pairs: the problem alone, then the problem beside a typeset solution.

---

## Slide 1: Cover

*(Title / Cover slide: DTU logo on purple background, no other content)*

---

## Slide 2: Repetition

**Uge 13 | Repetition**

# Repetition

---

## Slide 3: Eksamen

*(Section divider: "Eksamen")*

---

## Slide 4: Eksamen i 10060

- Eksamen er en **4-timers digital multiple choice eksamen** med **alle hjælpemidler** tilladt, men <u>uden adgang til internettet</u> (du vil have adgang til afleveringssiden)
- Eksamen er i hele kurset; altså emner fra både forår og efterår
- Du skal møde fysisk op til eksamen, med din egen computer
- Alle spørgsmål skal besvares. En forkert besvaret opgave vil <u>ikke</u> give negative point. Delvist rigtige svar kan vægte positivt.
- Tjek: eksamensplan.dtu.dk

---

## Slide 5: Lineær mekanik

*(Section divider: "Lineær mekanik")*

---

## Slide 6: Lineær kinematik og dynamik

Koordinater

$$\vec{x} \qquad \vec{v} = \frac{d\vec{x}}{dt} \qquad \vec{a} = \frac{d\vec{v}}{dt}$$

For konstant acceleration

$$\vec{x} = \vec{x}_0 + \vec{v}t + \frac{1}{2}\vec{a}t^2$$

For cirkelbevægelse

$$a_{\text{rad}} = \frac{v^2}{R}$$

Newtons tre love

- **N1:** ingen acceleration når $\sum \vec{F} = 0$
- **N2:** $\sum \vec{F} = m\vec{a}$
- **N3:** $\vec{F}_{AB} = -\vec{F}_{BA}$

| | |
|---|---|
| Tyngdekraften | $F_g = mg$ |
| Statisk friktion | $f_s \le \mu_s n$ |
| Kinetisk friction *(sic: "friktion")* | $f_k = \mu_k n$ |

> **[Formula Verification Note]** In the constant-acceleration equation the velocity term should be the **initial** velocity: $\vec{x} = \vec{x}_0 + \vec{v}_0 t + \frac{1}{2}\vec{a}t^2$. The slide writes $\vec{v}t$; with a time-varying $\vec{v}$ the equation as printed is wrong.

---

## Slide 7: Opgave — kasse på bord forbundet over trisse (problem)

En kasse med massen $M$ er placeret på et vandret bord. En snor går fra kassen over en masseløs, friktionsfri trisse og er i den anden ende fastgjort til en anden kasse med massen $m$. Systemet slippes fra hvile.

[Diagram: A table drawn as a thick horizontal tabletop on two vertical legs standing on a floor line. Box $M$ sits on the left part of the tabletop. A horizontal string runs from the right side of $M$ to a small pulley at the right edge of the table, then straight down to a hanging box $m$ beside the right table leg.]

a) Bestem acceleration af kasserne hvis bordet er glat.

b) Bestem accelerationen af kaserne *(sic)* hvis bordet har en ru overflade. Den kinematiske *(sic: kinetiske)* friktionskoefficient mellem kassen og bordet er $\mu_\text{k}$.

---

## Slide 8: Opgave — kasse på bord forbundet over trisse (solution)

*(Left half repeats the problem and figure from Slide 7.)*

Vi tegner kraftdiagrammer for hver kasse med hvert deres koordinatsystem. Vi inkluderer friktionskraften i diagrammet.

[Diagram: Free-body diagrams on the table-and-pulley figure. Box $M$: normal force $n$ up, weight $Mg$ down, string force $S$ to the right toward the pulley, friction $f_\text{k}$ to the left at the table surface. Green axes for $M$, drawn left of the tabletop: $x$ to the right, $y$ up. Hanging box $m$: string force $S$ up, weight $mg$ down; green $y$-axis for $m$ points **down**.]

**a)** Her er $f_\text{k} = 0$! Vi opskriver Newtons 2. lov i bevægelsesretningen for begge kasser:

$$\text{N2}(M,x):\quad Ma = S \qquad (1)$$

$$\text{N2}(m,y):\quad ma = mg - S \qquad (2)$$

Bemærk at kasserne har samme acceleration, da de er forbundet via en ideel snor. Vi indsætter ligning (1) i ligning (2) og løser for $a$

$$ma = mg - Ma \;\Leftrightarrow\; (m+M)a = mg \;\Leftrightarrow\; a = g\frac{m}{m+M}$$

**b)** Vi opskriver Newtons love for begge kasser i begge retninger – nu med friktionskraften:

$$\text{N1}(M,y):\quad M\cdot 0 = n - Mg \Rightarrow n = Mg$$

$$\text{N2}(M,x):\quad Ma = S - f_\text{k} \qquad (3)$$

$$\text{N2}(m,y):\quad ma = mg - S \qquad (4)$$

Friktionskraften er givet ved $f_\text{k} = \mu_\text{k} n = \mu_\text{k} Mg$. Denne relation indsættes i ligning (3), hvorefter snorkraften $S$ isoleres og indsættes i ligning (4)

$$Ma = S - \mu_\text{k} Mg \Rightarrow S = Ma + \mu_\text{k} Mg$$

$$ma = mg - (Ma + \mu_\text{k} Mg) \;\Leftrightarrow\; a = g\frac{m - \mu_\text{k} M}{m + M}$$

---

## Slide 9: Arbejde, energi og impuls

| | |
|---|---|
| Arbejde fra en kraft | $W = \vec{F}\cdot\vec{s}$ |
| Effekt | $P = \dfrac{dW}{dt} = \vec{F}\cdot\vec{v}$ |
| Kinetisk energi | $K = \frac{1}{2}mv^2$ |
| Potentiel energi | $U = mgh$ |
| Bevarelse af mekanisk energi | $K_1 + U_1 + W = K_2 + U_2$ |
| En partikels impuls er | $\vec{p} = m\vec{v}$ |
| og N2 giver | $\sum\vec{F} = \dfrac{d\vec{p}}{dt}$ |

Er der ingen ydre kræfter er impulsen bevaret (f.eks. kollisioner, stød, …)

---

## Slide 10: Opgave — projektil gennem to klodser (problem)

To klodser med masserne $M_1$ og $M_2$ ligger på et vandret, glat bord. Et projektil med farten $v$ og massen $m$ borer sig gennem klodsen $M_1$. Umiddelbart efterfølgende borer projektilet sig ind i klodsen $M_2$, og projektilet bevæger sig herefter sammen med $M_2$. Projektilet har efter gennemboringen af $M_1$ farten $v_1$. Efter sammenstødene har $M_1$ og legemet bestående af $M_2$ og $m$ begge farten $v_2$.

a) Bestem udtryk for $v_1$ og $v_2$.

[Diagram: Two tall upright blocks, $M_1$ on the left and $M_2$ on the right, each with a small arrow above pointing right (their motion after the impacts). A dotted horizontal line marks the projectile's path: it enters from the left (arrow), passes straight through $M_1$, and ends embedded inside $M_2$ (bullet outline drawn inside $M_2$).]

---

## Slide 11: Opgave — projektil gennem to klodser (solution)

*(Left half repeats the problem and figure from Slide 10.)*

Vi deler problemet op i to stødprocesser: Den første proces omhandler stødet med klods 1 som er uelastisk, mens den anden proces omhandler stødet med klods 2 som er fuldstændig uelastisk, da projektil og klods 2 bevæger sig sammen efter stødet. I begge stødprocesser er der impulsbevarelse.

*Første stød:* Vi betragter projektil og klods 1 som vores system i det første stød. Inden stødet betegnes med indekset 1 og her er det kun projektilet, der har impuls, da klods 1 står stille. Efter stødet betegnes med indekset 2 og her har både projektil og klods 1 impuls, da projektilet har afgivet noget af sin impuls til klods 1. Vi får opgivet at klods 1 bevæger sig med hastigheden $v_2$ efter stødet.

Impulsbevarelse $(1 \to 2)$:

$$p_1 = p_2 \;\Leftrightarrow\; p_{1,\text{projektil}} = p_{2,\text{projektil}} + p_{2,\text{klods1}} \;\Leftrightarrow\; mv = mv_1 + M_1 v_2 \qquad (1)$$

*Andet stød:* I det andet stød betragter vi projektil (nu med impulsen $p_{2,\text{projektil}}$) og klods 2 som vores system. Inden stødet betegnes med indekset 3, og her er det kun projektil, der har impuls, da klods 2 står stille. Efter stødet betegnes med indekset 4, og her bevæger projektil og klods 2 som et samlet legeme med en fælles hastighed $v_2$.

Impulsbevarelse $(3 \to 4)$:

$$p_3 = p_4, \qquad p_{2,\text{projektil}} = p_{4,\text{projektil+klods2}}, \qquad mv_1 = (m + M_2)v_2 \qquad (2)$$

Vi har nu to ligninger (1) og (2) med to ubekendte $v_1$ og $v_2$. Vi løser de to ligninger

$$v_1 = \frac{M_2 + m}{M_1 + M_2 + m}\,v$$

$$v_2 = \frac{m}{M_1 + M_2 + m}\,v$$

---

## Slide 12: Rotationel mekanik

*(Section divider: "Rotationel mekanik")*

---

## Slide 13: Rotationel kinematik

Rotationelle koordinater

$$\theta \qquad \omega_z = \frac{d\theta}{dt} \qquad \alpha_z = \frac{d\omega_z}{dt}$$

For konstant vinkelacceleration

$$\theta = \theta_0 + \omega_z t + \frac{1}{2}\alpha_z t^2$$

Sammenhæng mellem lineær og rotational kinematik

$$v = r\omega \qquad a_{\text{rad}} = \omega^2 r \qquad a_{\text{tan}} = r\alpha$$

| | |
|---|---|
| Inertimoment | $I = \sum_i m_i r_i^2 \qquad I = \int r^2\,\mathrm{d}m$ |
| sammensatte legemer | $I = \sum_j I_j$ |
| parallelakseteoremet | $I = I_{\text{cm}} + Md^2$ |
| Kinetisk energi for rotation | $K = \frac{1}{2}I\omega^2$ |

> **[Formula Verification Note]** As on Slide 6, the angular-velocity term should be the **initial** angular velocity: $\theta = \theta_0 + \omega_{0z} t + \frac{1}{2}\alpha_z t^2$. The slide writes $\omega_z t$.

---

## Slide 14: Inertimomenter for udstrakte legemer

[Diagram: Standard OpenStax table of moments of inertia for extended bodies of mass $M$, each drawn with its rotation axis (labels in English):
- **Hoop about cylinder axis** (radius $R$): $I = MR^2$
- **Annular cylinder (or ring) about cylinder axis** (inner radius $R_1$, outer radius $R_2$): $I = \frac{M}{2}(R_1^2 + R_2^2)$
- **Solid cylinder (or disk) about cylinder axis** (radius $R$, length $l$): $I = \frac{MR^2}{2}$
- **Solid cylinder (or disk) about central diameter** (radius $R$, length $l$): $I = \frac{MR^2}{4} + \frac{Ml^2}{12}$
- **Thin rod about axis through center ⊥ to length** (length $l$): $I = \frac{Ml^2}{12}$
- **Thin rod about axis through one end ⊥ to length** (length $l$): $I = \frac{Ml^2}{3}$
- **Solid sphere about any diameter** (diameter $2R$): $I = \frac{2MR^2}{5}$
- **Thin spherical shell about any diameter** (diameter $2R$): $I = \frac{2MR^2}{3}$
- **Hoop about any diameter** (radius $R$): $I = \frac{MR^2}{2}$
- **Slab about ⊥ axis through center** (sides $a$ and $b$): $I = \frac{M(a^2 + b^2)}{12}$]

---

## Slide 15: Opgave — cylinder med hul (multiple choice, problem)

En tynd, homogen cylinder har masse $M$ og radius $6R$. Der bores nu et hul med radius $R$ i højre side af cylinderen.

[Diagram: A large green disk with a black dot at its centre. A small white circular hole of radius $R$ sits at the right edge, on the horizontal line through the centre, touching the rim from the inside (hole centre at distance $5R$ from the disk centre).]

Hvad er inertimomentet af cylinderen med hul i, med hensyn til en akse vinkelret på papirets plan der går gennem centrum af cylinderen?

- A) $I = \frac{1295}{72}MR^2$
- B) $I = \frac{415}{24}MR^2$
- C) $I = \frac{415}{24}MR^2$
- D) $I = 18MR^2$
- E) $I = 9MR^2$
- F) Ved ikke

> **[Formula Verification Note]** Options B and C are printed identically ($\frac{415}{24}MR^2$) on the slide. Slide 16 names C as the correct answer, so one of the two was presumably meant to show a different value.

---

## Slide 16: Opgave — cylinder med hul (solution)

*(Left half repeats the problem, figure and options from Slide 15.)*

Det korrekte svar er C. Udregn inertimoment af cylinder uden hul. Udregn inertimoment af "hul" og brug parallelakseteoremet på dette. Træk de to værdier fra hinanden.

Maple worksheet (input on the left, output on the right):

```
restart;
I1 := 1/2 · M · (6·R)^2          →  I1 := 18 M R^2
I2 := 1/2 · M/36 · R^2;          →  I2 := M R^2 / 72
I3 := I2 + M/36 · (5·R)^2;       →  I3 := 17 M R^2 / 24
I1 − I3;                         →  415 M R^2 / 24
```

In equations:

$$I_1 = \tfrac{1}{2}M(6R)^2 = 18MR^2$$

$$I_2 = \tfrac{1}{2}\,\frac{M}{36}\,R^2 = \frac{MR^2}{72}$$

$$I_3 = I_2 + \frac{M}{36}(5R)^2 = \frac{17MR^2}{24}$$

$$I_1 - I_3 = \frac{415MR^2}{24}$$

---

## Slide 17: Energi i rotation, rulning u. glidning

- Kinetisk energi i kombineret system

$$K = K_{\text{trans}} + K_{\text{rot}} = \frac{1}{2}Mv_{\text{cm}}^2 + \frac{1}{2}I_{\text{cm}}\omega^2$$

- Potentiel energi

$$U = Mgy_{\text{cm}}$$

- Rulning uden at glide

$$s_{\text{cm}} = R\theta \qquad v_{\text{cm}} = R\omega \qquad a_{\text{cm}} = R\alpha$$

---

## Slide 18: Opgave — stang der svinger om den ene ende (problem)

En smal, homogen stang med massen $6M$ og længden $2L$ kan rotere frit om en vandret rotationsakse gennem den ene ende af stangen. Stangen slippes hvile i fra *(sic: fra hvile i)* vandret position. Under den efterfølgende rotation står stangen på et tidspunkt lodret (position 1) og lidt senere danner den vinklen $\theta$ med lodret (situation 2).

[Diagram: A hatched ceiling bar with a pivot at its underside. In the initial position the rod (solid grey) lies horizontally, extending to the left from the pivot. Dashed outlines show the rod hanging straight down from the pivot, labelled (1), with its lower end reaching a thick floor line, and the rod swung past vertical to the right at angle $\theta$ from the vertical, labelled (2). The angle $\theta$ is marked between the vertical rod and the tilted rod at the pivot.]

a) Bestem vinkelhastigheden, $\omega_1$, når stangen står lodret (1).

b) Bestem massemidtpunktets fart, $v_{\text{cm}}$, når stangen danner vinklen $\theta$ med lodret (2)

---

## Slide 19: Opgave — stang der svinger om den ene ende (solution)

*(Left half repeats the problem and figure from Slide 18.)*

**Bestem inertimoment og brug rotationel energibevarelse**

**a)**

$$I_1 = \frac{1}{3}\,6M(2L)^2 = 8ML^2$$

$$0 + 6MgL = \frac{1}{2}\,8ML^2\omega_1^2 + 0$$

$$\omega_1 = \sqrt{\frac{3}{2}\frac{g}{L}}$$

**b)**

$$6Mg\frac{2L}{2} + 0 = 6Mg\frac{2L}{2}(1 - \cos\theta) + \frac{1}{2}\,8ML^2\omega_2^2$$

$$\omega_2 = \sqrt{\frac{3}{2}\cos\theta\,\frac{g}{L}}$$

$$v_{\text{cm}} = L\omega_2$$

$$v_{\text{cm}} = L\omega_2 = \sqrt{\frac{3}{2}\cos\theta\,gL}$$

---

## Slide 20: Impulsmoment

Definition:

$$\vec{L} = \vec{r}\times m\vec{v} \qquad L = mvr\sin\phi = mvl$$

Sammenhæng med inertimoment

$$\vec{L} = I\vec{\omega} \qquad L = I\omega$$

Impulsmomentbevarelse

$$\frac{d\vec{L}}{dt} = \sum\vec{\tau} \qquad \frac{d\vec{L}}{dt} = 0 \quad \text{(for intet ydre totalt kraftmoment)}$$

---

## Slide 21: Opgave — kasse på skråplan der vælter over forhindring (problem)

En kvadratisk, homogen kasse med massen $m$ og sidelængden $a$ befinder sig på et fastholdt, glat skråplan. Skråplanet danner vinklen $\theta$ med vandret. Kassen slippes fra hvile og glider strækningen $d$ ned ad skråplanet før den rammer en lille, fastholdt forhindring (den lille sorte kvadrat på skråplanet). Umiddelbart efter sammenstødet med forhindringen begynder kassen at rotere omkring en vandret aksen *(sic: akse)* gennem forhindringen (rotationen er illustreret af de hvide kasser). Under stødet er stødkraften meget større end tyngdekraften. Opstillingen er vist i figuren herunder.

[Diagram: A grey wedge (inclined plane) sloping down to the right, with angle $\theta$ at the bottom-right corner. A grey square box labelled $m$, side length $a$ (both sides dimensioned), rests near the top of the slope. An arrow parallel to the slope labelled $d$ spans the sliding distance down to a small black square obstacle fixed on the slope surface. At the obstacle, dashed outlines show the box tipping forward about the obstacle's corner.]

a) Hvad er kassens hastighed $v$ umiddelbart før den rammer forhindringen?

b) Hvad er inertimomentet $I$ af kassen med hensyn til rotationsaksen når kassen roterer omkring forhindringen?

c) Hvad er kassens vinkelhastighed $\omega$ umiddelbart efter den har ramt forhindringen?

---

## Slide 22: Opgave — kasse på skråplan der vælter over forhindring (solution)

*(Left half repeats the problem and figure from Slide 21.)*

**Løsning**

**a)** Energibevarelse. Nulpunkt for potentiel energi i slutsituation. Vi har

$$mgd\sin\theta + 0 = 0 + \frac{1}{2}mv^2$$

der leder til resultatet

$$v = \sqrt{2gd\sin\theta}.$$

**b)** Anvend parallelakseteoremet for at finde inertimomentet.

$$I_{cm} = \frac{1}{12}m(a^2 + a^2) = \frac{1}{6}ma^2.$$

$$I = I_{cm} + m\left(\frac{a^2}{4} + \frac{a^2}{4}\right) = \frac{1}{6}ma^2 + \frac{1}{2}ma^2 = \frac{2}{3}ma^2.$$

**c)** Da tyngdekraften kan ignoreres under kollisionen er der impulsmomentbevarelse med hensyn til rotationsaksen. Umiddelbart efter kollisionen er $L = I\omega$. Energibevarelse giver at farten er $v = \sqrt{2gd\sin\theta}$, derfor bliver impulsmomentet $L = \frac{ma}{2}\sqrt{2gd\sin\theta}$. Impulsmomentbevarelse giver så

$$\frac{ma}{2}\sqrt{2gd\sin\theta} = \frac{2}{3}ma^2\omega$$

hvilket giver

$$\omega = \frac{3}{4a}\sqrt{2gd\sin\theta}.$$

---

## Slide 23: Kraftmoment

Definition:

$$\vec{\tau} = \vec{r}\times\vec{F} \qquad \tau = Fr\sin\phi = Fl$$

Newtons 2. lov (nu også for rotation):

$$\sum\vec{F}_{\text{ext}} = M\vec{a}_{\text{cm}} \qquad \sum\tau_z = I\alpha_z$$

Arbejde fra et kraftmoment:

$$W = \int_{\theta_1}^{\theta_2}\tau_z\,\mathrm{d}\theta = \frac{1}{2}I\omega_2^2 - \frac{1}{2}I\omega_1^2$$

For konstant $\tau_z$ findes desuden arbejde og effekt:

$$W = \tau_z(\theta_2 - \theta_1) \qquad P = \tau_z\omega_z$$

---

## Slide 24: Statisk ligevægt

Ligevægt = ingen acceleration:

$$\sum\vec{F} = 0 \qquad \text{og} \qquad \sum\vec{\tau} = 0$$

---

## Slide 25: Eksamensopgave — Stang på trekant (opgave)

En tynd, homogen stang har massen $m$ og længden $l$. Stangen har kontakt med underlaget i et punkt, P, og med en blå trekant i punktet Q. Afstanden fra punktet P til punktet Q langs stangen er $\frac{3}{4}l$. I den modsatte ende skubbes lodret ned ad med en kraft, $F$. Trekanten har højden $\frac{1}{4}l$. Hvis kraften, $F$, er til strækkelig *(sic: tilstrækkelig)* stor, vil stangen begynde at rotere omkring kontaktpunktet Q.

[Diagram: A horizontal ground line. A blue triangle stands on the ground with its apex at point Q; a double-headed vertical arrow with a dashed guide line beside the triangle marks its height $\frac{1}{4}l$. The rod (labelled "$m, l$") rests on the apex Q and slopes down to the right to touch the ground at point P. A vertical downward arrow labelled $F$ acts on the rod's raised left end. Dimension arrows along the rod mark $\frac{1}{4}l$ from the left end to Q and $\frac{3}{4}l$ from Q to P. A small upward arrow at Q indicates the support force from the triangle. Since the rod drops $\frac{1}{4}l$ over the $\frac{3}{4}l$ from Q to P, it makes an angle with the horizontal whose sine is $\frac{1}{3}$.]

a) Hvad gælder om den mindste værdi af $F$ der skal til for at normalkraften på stangen i P er nul?

- A) $F > mg$
- B) $F = mg$
- C) $F < mg$
- D) Ved ikke

Der skubbes nu med kraften, $F = 100\ \text{N}$. De øvrige parametre er $m = 8.0\ \text{kg}$ og $l = 2.0\ \text{m}$.

b) Hvad er størrelsen af bjælkens vinkelaccelerationen, $\alpha$, lige efter kraften begynder at virke?

- A) $\alpha = 0\ \text{s}^{-2}$ (kraften er ikke tilstrækkelig stor til at bjælken roterer)
- B) $\alpha = 0.34\ \text{s}^{-2}$
- C) $\alpha = 0.95\ \text{s}^{-2}$
- D) $\alpha = 2.2\ \text{s}^{-2}$
- E) $\alpha = 2.3\ \text{s}^{-2}$
- F) $\alpha = 3.8\ \text{s}^{-2}$
- G) Ved ikke

---

## Slide 26: Eksamensopgave — Stang på trekant (løsning)

*(The left half of the slide repeats the problem text, figure and answer options from Slide 25 at reduced size. The right half holds the solution.)*

**Løsning**

a) Kraftmomenterne fra kraften $F$ og tyngdekraften er ens, da de har samme arm.

Det korrekte svar er B.

b) Regn rotation mod uret for positiv. Opskriv impulsmomensætningen *(sic: impulsmomentsætningen)*; husk at det skal være inertimomentet mht. rotationspunktet.

Geometri: $\sin\theta = \sqrt{1 - \cos^2\theta} = \frac{\sqrt{8}}{3}$ ($\theta$ er vinklen er *(sic)* mellem stangen og lodret)

$$I = \frac{1}{12}ml^2 + m\left(\frac{l}{4}\right)^2 = \left(\frac{1}{12} + \frac{1}{16}\right)ml^2 = \frac{7}{48}ml^2$$

$$I\alpha = (F - mg)\frac{l}{4}\sin\theta = (F - mg)\frac{l}{4}\frac{\sqrt{8}}{3} = (F - mg)\frac{\sqrt{8}\,l}{12}$$

$$\frac{7}{48}ml^2\alpha = (F - mg)\frac{\sqrt{8}\,l}{12}$$

$$\alpha = \frac{\sqrt{8}\cdot 48}{7\cdot 12}\,\frac{F - mg}{ml} = 2.166\ \text{s}^{-2}$$

Det korrekte svar er D.

> *Editorial note (not on slide):* $\cos\theta = \frac{1}{3}$ because the rod drops $\frac{1}{4}l$ over the $\frac{3}{4}l$ from Q to P. The printed $2.166\ \text{s}^{-2}$ follows from $g = 9.82\ \text{m/s}^2$; $g = 9.81\ \text{m/s}^2$ gives $2.17\ \text{s}^{-2}$. Both round to answer D.

---

## Slide 27: Termodynamik

*(Section divider: "Termodynamik")*

---

## Slide 28: Temperatur

- Temperaturen måles i enheden Kelvin (K)
  $$T_{\text{K}} = T_{\text{C}} + 273.15$$
  med absolut nulpunkt ved $T = 0\ \text{K}$.

- Termisk ekspansion
  $$\Delta L = \alpha L_0 \Delta T \qquad \Delta A = 2\alpha A_0 \Delta T \qquad \Delta V = \underbrace{3\alpha}_{\beta} V_0 \Delta T$$

- Termodynamikkens 0. lov

  *Hvis et legeme A er i termisk ligevægt med legeme C, og legeme B er i termisk ligevægt med legeme C, da vil legeme A og B være i termisk ligevægt.*

---

## Slide 29: Varme

- Opvarmning/afkøling uden faseovergang
  $$Q = mc\Delta T = nC\Delta T$$

- Opvarmning/afkøling ved faseovergang
  $$Q = \pm mL$$

- Varme kan overføres på 3 måder
  - Varmeledning (conduction)
    $$\frac{dQ}{dt} = kA\frac{T_H - T_L}{L}$$
  - Varmekonvektion (convection)

    (fluiddynamik…)
  - Varmestråling (radiation)
    $$\frac{dQ}{dt} = Ae\sigma T^4$$

---

## Slide 30: Stofs Termiske Egenskaber

- Idealgasligningen
  $$pV = nRT \qquad \text{eller} \qquad pV = NkT$$

- Temperaturen beskriver den gennemsnitlige translatoriske energi af molekylerne i en gas
  $$\frac{1}{2}m(v^2)_{\text{av}} = \frac{3}{2}kT$$

- Molekylerne i en gas følger en Maxwell-Boltzmann fordeling og har gennemsnitsfarten
  $$v_{\text{rms}} = \sqrt{\frac{3kT}{m}} \qquad v_{\text{mp}} = \sqrt{\frac{2kT}{m}} \qquad v_{\text{av}} = \sqrt{\frac{8kT}{\pi m}}$$

- Varmekapaciteten af en gas er bestemt ved molekylernes frihedsgrader $d$
  $$C_V = \frac{d}{2}R$$
  monoatomar gas: $d = 3$
  diatomar gas: $d = 5$

---

## Slide 31: Termodynamiske processer

- Arbejde udført af systemet på omgivelserne afhænger af processen
  $$W = \int_{V_1}^{V_2} p\,dV$$

- Den indre energi $E$ for en idealgas afhænger kun af temperaturen (start/slut) og ikke af processen
  $$\Delta E = nC_V\Delta T$$

- Termodynamikkens første lov (energibevarelse)
  $$\Delta E = Q - W$$

- For en cyklisk proces er
  $$\Delta E = 0 \quad \text{og} \quad Q = W$$

---

## Slide 32: Termodynamiske processer

- 4 vigtige processer
  - Isobar (konstant tryk): $\Delta E = Q - W$ med $W = p(V_2 - V_1)$
  - Isochor (konstant volumen): $\Delta E = Q$ da $W = 0$
  - Isorterm *(sic: Isoterm)* (konstant temperatur): $\Delta E = 0$ så $W = Q$ (for en idealgas)
  - Adiabatisk (ingen varmeudv.): $\Delta E = -W$ og for en idealgas:
    $$W = nC_V(T_1 - T_2) = \frac{1}{1-\gamma}(p_1V_1 - p_2V_2)$$
    $$T_1V_1^{\gamma-1} = T_2V_2^{\gamma-1} \quad \text{og} \quad p_1V_1^{\gamma} = p_2V_2^{\gamma}$$

> **[Formula Verification Note]** The slide's $\frac{1}{1-\gamma}(p_1V_1 - p_2V_2)$ has the wrong sign: $\gamma = C_P/C_V > 1$, so $1 - \gamma < 0$. With $C_V = \frac{R}{\gamma - 1}$ and $pV = nRT$, the work done *by* an ideal gas in an adiabatic process is
> $$W = nC_V(T_1 - T_2) = \frac{1}{\gamma - 1}(p_1V_1 - p_2V_2) = \frac{1}{1 - \gamma}(p_2V_2 - p_1V_1)$$
> The same error appears in `e25_05a_repetition_af_termodynamik.md`.

- Sammenhæng mellem isobar ($C_P$) og isochor ($C_V$) varmekapacitet
  $$C_P = C_V + R$$

- Varmekapacitetsforholdet
  $$\gamma = \frac{C_P}{C_V}$$

---

## Slide 33: Termodynamikkens Anden Lov

- Cyklisk proces med varmeudveksling
  $$\Delta E = 0 \quad \text{så} \quad W = Q = Q_{\text{H}} + Q_{\text{C}}$$

- Varmemaskiner
  $$e = \frac{W}{Q_{\text{H}}} = \frac{Q_{\text{H}} + Q_{\text{C}}}{Q_{\text{H}}} = 1 + \frac{Q_{\text{C}}}{Q_{\text{H}}}$$

- Kølemaskiner (ydelsesfaktoren $K$ benævnes også COP)
  - Køleskab:
    $$K_{\text{R}} = \frac{Q_{\text{C}}}{-W} = -\frac{Q_{\text{C}}}{Q_{\text{H}} + Q_{\text{C}}} = -\frac{1}{1 + \frac{Q_H}{Q_C}}$$
  - Varmepumpe:
    $$K_{\text{P}} = \frac{Q_{\text{H}}}{-W} = -\frac{Q_{\text{H}}}{Q_{\text{H}} + Q_{\text{C}}} = -\frac{1}{1 + \frac{Q_C}{Q_H}} = K_{\text{R}} + 1$$

> **[Formula Verification Note]** The heat-pump line has a sign error. In the signed convention used here ($Q_{\text{C}} > 0$, $Q_{\text{H}} < 0$, $W = Q_{\text{H}} + Q_{\text{C}} < 0$ for a refrigerator or heat pump), $\frac{Q_{\text{H}}}{-W}$ is negative, and $K_{\text{R}} + 1 = \frac{Q_{\text{H}}}{Q_{\text{H}} + Q_{\text{C}}}$, so the slide's chain gives $K_{\text{P}} = -(K_{\text{R}} + 1)$, contradicting its own last equality. The verified expression, as given in `e26_04_termodynamikkens_anden_hovedsaetning.md`, is
> $$K_{\text{P}} = \frac{Q_{\text{H}}}{W} = \frac{Q_{\text{H}}}{Q_{\text{H}} + Q_{\text{C}}} = \frac{1}{1 + Q_{\text{C}}/Q_{\text{H}}} = K_{\text{R}} + 1$$
> In magnitudes: $K_{\text{P}} = |Q_{\text{H}}|/|W| = K_{\text{R}} + 1$. The refrigerator line $K_{\text{R}}$ is correct.

- Termodynamikkens Anden Lov
  - Varmemaskineversionen: $e < 1$
  - Kølemaskineversionen: $K < \infty$

---

## Slide 34: Termodynamikkens Anden Lov

Carnot-maskine (mest muligt effektiv)

- Varmemaskine:
  $$e_{\text{carnot}} = \frac{T_{\text{h}} - T_{\text{c}}}{T_{\text{h}}}$$
- Kølemaskine/Varmepumpe:
  $$K_{\text{R,carnot}} = \frac{T_{\text{c}}}{T_{\text{h}} - T_{\text{c}}} \qquad K_{\text{P,carnot}} = \frac{T_{\text{h}}}{T_{\text{h}} - T_{\text{c}}}$$

Entropiforskel for

- Isoterm proces:
  $$\Delta S = \frac{Q}{T}$$
- Generel proces:
  $$\Delta S = \int_{\text{start}}^{\text{slut}} \frac{1}{T}\,dQ$$

Termodynamikkens anden hovedsætning

*Når der tages højde for alle dele i et system, vil entropien aldrig aftage*

---

## Slide 35: Gravitation

*(Section divider: "Gravitation")*

---

## Slide 36: Gravitation

Tyngdekraften mellem to objekter med massen $m_1$ og $m_2$ er
$$F_G = G\frac{m_1m_2}{r^2}$$

Den gravitationelle potentielle energi (med nulpunkt ueldeligt *(sic: uendeligt)* langt væk)
$$U = -G\frac{Mm}{r}$$

Undvigelseshastigheden er
$$v = \sqrt{2GM/R}$$
og for et sort hul giver dette anledning til Schwarzschild radius
$$R_{\text{S}} = 2GM/c^2$$

For cirkulært kredsløb er tyngdekraften lig centripetalkraften
$$G\frac{Mm}{r^2} = \frac{mv^2}{r}$$
hvilket giver farten for cirkulært kredsløb i en afstand $r$ fra centrum
$$v = \sqrt{GM/r}$$
og omløbstid
$$T = \frac{2\pi r^{3/2}}{(GM)^{1/2}}$$

---

## Slide 37: Elektromagnetisme

*(Section divider: "Elektromagnetisme")*

---

## Slide 38: Elektrostatik

| Quantity | Equation |
|---|---|
| Elektrisk potential fra punktladning | $V = \dfrac{1}{4\pi\epsilon_0}\dfrac{Q}{r}$ |
| Elektrisk potentiel energi mellem to punktladninger | $U = qV = \dfrac{1}{4\pi\epsilon_0}\dfrac{qQ}{r}$ |
| Elektrisk felt peger mod retningen af største potentialgradient | $\vec{E} = -\nabla V$ |
| Elektrisk felt fra punktladning | $\vec{E} = \dfrac{1}{4\pi\epsilon_0}\dfrac{Q}{r^2}\,\hat{r}$ |
| Coulomb kraften på elektriske punktladninger | $\vec{F}_{\text{E}} = q\vec{E} = \dfrac{1}{4\pi\epsilon_0}\dfrac{qQ}{r^2}\,\hat{r}$ |
| Elektrisk felt fra uendelig linje | $\vec{E} = \dfrac{1}{4\pi\varepsilon_0}\dfrac{2\lambda}{z}\hat{k}$ |
| Elektrisk felt fra uendeligt plan | $\vec{E} = \dfrac{\sigma}{2\varepsilon_0}\hat{k}$ |

> *Editorial note (not on slide):* The minus sign in $\vec{E} = -\nabla V$ means the field points opposite to $\nabla V$, in the direction of steepest *decrease* of the potential. Read "mod" in "peger mod retningen af største potentialgradient" as "against".

---

## Slide 39: Elektrisk strøm og Ohms lov

| Quantity | Equation |
|---|---|
| Elektrisk strøm | $I = \dfrac{dQ}{dt}$ |
| Ladninger i leder bevæger sig i gennemsnit med drifthastighed | $v_{\text{d}} = \dfrac{I}{nqA}$ |
| Ohms lov relaterer strøm og spænding (potentialforskel) | $V = IR$ |
| Modstanden (resistiviteten) i en leder er | $R = \dfrac{\rho L}{A}$ |
| Resistansen for materialet afhænger af temperaturen | $\rho = \rho_0\bigl(1 + \alpha(T - T_0)\bigr)$ |
| Den afsatte elektriske effekt | $P = IV = I^2R = \dfrac{V^2}{R}$ |

> **[Formula Verification Note]** The labels of the $R$ and $\rho$ rows mix up resistance and resistivity: $R$ is the resistance (modstand/resistans) of the conductor, $\rho$ is the resistivity (resistivitet) of the material. So $R = \rho L/A$ gives the resistance from the resistivity, and $\rho = \rho_0(1 + \alpha(T - T_0))$ is the temperature dependence of the resistivity. Both formulas are correct.

---

## Slide 40: Magnetiske felter og kræfter

| Quantity | Equation |
|---|---|
| Magnetisk kraft (Lorentzkraften) på en ladet partikel | $\vec{F} = q\vec{v}\times\vec{B}$ |
| Ladet partikel i magnetfelt udfører cirkelbevægelse | $r = \dfrac{mv}{qB}$, $\quad T = \dfrac{2\pi m}{qB}$ |
| Magnetisk kraft på strømførende ledning | $\vec{F} = I\vec{l}\times\vec{B}$ |
| Magnetisk dipol moment | $\vec{\mu} = NIA\hat{n}$ |
| Kraftmoment på magnetisk dipol i magnetfelt | $\vec{\tau} = \vec{\mu}\times\vec{B}$ |
| Energi af magnetisk dipol i magnetfelt | $U = -\vec{\mu}\cdot\vec{B}$ |

---

## Slide 41: Magnetfelter fra elektriske strømme

| Quantity | Equation |
|---|---|
| Magnetfelt fra elektrisk strøm (Biot-Savart's lov) | $\vec{B} = \dfrac{\mu_0}{4\pi}\displaystyle\int_{\text{ledning}} I\,\dfrac{d\vec{l}\times\hat{r}}{r^2}$ |
| Magnetfeltstyrke fra lang, tynd ledning | $B = \dfrac{\mu_0 I}{2\pi R}$ |
| Magnetfeltstyrke langs aksen fra loop | $B = \dfrac{\mu_0 I}{2}\,\dfrac{R^2}{(R^2 + y^2)^{3/2}}$ |
| Magnetfeltstyrke i lang, tynd spole | $B = \dfrac{N}{L}\mu_0 I = n\mu_0 I$ |
| Kraft mellem to parallelle strømførende ledninger | $\dfrac{F}{l} = \dfrac{\mu_0 I_1 I_2}{2\pi r}$ |

---

## Slide 42: Exam problem — Two concentric current loops (problem)

Two concentric current loops centered on origo have radii $a = 1.00\ \text{cm}$, $b = 2.00\ \text{m}$, and carries the currents $I_1 = 2.00\ \text{A}$ and $I_2 = 5.00\ \text{A}$ as shown in the figure (for clarity, they are not drawn to scale). As the inner loop is very small relative to the outer one, it can be assumed that the field from the outer loop is constant over the cross-section of the inner loop, *i.e.* it is identical to the field of the outer loop in the center. Assuming the outer loop to be fixed, determine the $W$ that must be done on the inner loop to rotate it 180 degrees around the $y$-axis.

- A) $W = -1.97\ \text{nJ}$
- B) $W = -0.987\ \text{nJ}$
- C) $W = -0.628\ \text{nJ}$
- D) $W = 0.628\ \text{nJ}$
- E) $W = 0.987\ \text{nJ}$
- F) $W = 1.97\ \text{nJ}$

[Diagram: Two concentric circles in the $xy$-plane centred on the origin. The positive $x$-axis is drawn from the origin to the right and the positive $y$-axis upward. Short tick marks label the points where the small inner circle crosses the $x$-axis ($a$) and where the large outer circle crosses it ($b$). A curved arrow labelled $I_1$ beside the outer loop at upper right and a small curved arrow labelled $I_2$ beside the inner loop at upper right both point counterclockwise, so both currents circulate counterclockwise as seen from $+z$ (out of the page).]

---

## Slide 43: Exam problem — Two concentric current loops (solution)

**Solution:**

We know that the field can be taken constant over the inner loop. The potential energy of the loop can then be written as $E_{pot} = -\vec{\mu}\cdot\vec{B}$ where the orientation of the magnetic moment $\mu$ is given by the right-hand rule, and points out of the plane for the orientation shown. The magnitude of the magnetic moment is the current multiplied by the area of the loop, which gives $\mu = \pi a^2 I_2$ since we are considering the inner loop.

The magnetic field from the outer loop at the center can be written $B = \frac{\mu_0 I}{2b}$. Once again, we can use the right-hand rule to find that this field too is directed out of the plane. So the field and the magnetic moment of the inner loop are parallel, and so the potential energy is minimized, and given by

$$E_{pot} = -\mu B = -\frac{\pi a^2 \mu_0 I_1 I_2}{2b}.$$

If the inner loop is rotated 180 degrees, its magnetic moment will become antiparallel to the magnetic field, and the potential energy will have the same magnitude but opposite sign. The work needed to rotate the loop is the difference in potential energy, and becomes

$$W = \Delta E_{pot} = 2\mu B = \frac{\pi a^2 \mu_0 I_1 I_2}{b} \approx 1.97\ \text{nJ}$$

using the numerical values given. Thus answer F) is correct.

> *Editorial note (not on slide):* In $B = \frac{\mu_0 I}{2b}$, $I = I_1$, the outer-loop current. Numerically $\frac{\pi(0.0100\ \text{m})^2(4\pi\times10^{-7}\ \text{T}\cdot\text{m/A})(2.00\ \text{A})(5.00\ \text{A})}{2.00\ \text{m}} = 1.97\times10^{-9}\ \text{J}$.

---

## Slide 44: Magnetisme i materialer

| Quantity | Equation |
|---|---|
| Magnetfeltstyrke i lang, tynd spole med kerne | $B = \dfrac{N}{L}\mu I = n\mu I$ |
| Kernematerialets permeabilitet | $\mu = (1 + \chi)\mu_0$ |

Materialer klassificeres i tre kategorier baseret på deres reaktion på et magnetfelt:

- **Paramagnetisme** $(\chi > 0)$: midlertidig ensretning af magnetiske momenter
- **Diamagnetisme** $(\chi < 0)$: midlertidig modretning af magnetiske momenter
- **Ferromagnetisme** $(\chi \gg 0)$: permanent ensretning af magnetiske momenter

---

## Slide 45: Induktion

| Quantity | Equation |
|---|---|
| Elektromotorisk kraft (emf) | $\varepsilon = \dfrac{W}{q}$ |
| Magnetisk flux | $\Phi = \displaystyle\int_S \vec{B}\cdot\vec{n}\,dA$ |
| Induceret elektromotorisk kraft (Faradays lov) | $\varepsilon = -N\dfrac{d\Phi}{dt}$ |
| Induceret strøm (Ohms lov) | $I = \dfrac{\varepsilon}{R}$ |

Retning af induceret strøm (Lenz's lov):

*Den inducerede strøm vil danne et magnetfelt, der modsætter sig ændringen i det eksterne magnetfelt*

---

## Slide 46: Samling af højrehåndsregler

- **Krydsprodukt** $\vec{C} = \vec{A}\times\vec{B}$

  Tommelfingeren i $A$'s retning, pegefingeren i $B$'s retning, da er $C$ i langefingerens retning. Bruges f.eks. for
  - Magnetisk kraft på punktladning: $\vec{F} = q\vec{v}\times\vec{B}$
  - Magnetisk kraft på ledning: $\vec{F} = I\vec{l}\times\vec{B}$
  - Kraftmoment fra kraft: $\vec{\tau} = \vec{r}\times\vec{F}$
  - Kraftmoment på dipol: $\vec{\tau} = \vec{\mu}\times\vec{B}$

- **Magnetfelt omkring strømførende ledning (Biot-Savart's lov)**
  - Tommelfingeren i strømmens retning, da er magnetfeltet i de øvrige fingres retning

- **Magnetfelt i centrum af strømførende spole (Biot-Savart's lov for spoler)**
  - De øvrige fingre i strømmens retning, da er magnetfeltet i tommelfingerens retning

- **Magnetisk dipolmoment ($\vec{\mu}$) for strømløkke (current loop)**
  - De øvrige fingre i strømmens retning, da er dipolmomentvektoren i tommelfingerens retning

---

## Slide 47: Held og lykke med eksamen!

*(Closing slide on purple background: "Held og lykke med eksamen!")*

---

## Slide 48: Hjælp os med at forstå jeres oplevelse af fysikeksperimenterne på 10060

https://qsort10060.netlify.app/

[Diagram: QR code to the right of the link, presumably encoding the same URL.]
