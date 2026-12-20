---
title: "Lecture 1: 1D Kinematics (Prior Lecture)"
source: "Slides/10060_F2026_Lecture1_Kinematik_1D_prior_lecture.pdf"
category: "slides/spring"
language: "da"
pages: 45
topics:
  - "Kursusintroduktion og kursusindhold (10060 Fysik PG)"
  - "Position, tid og gennemsnitshastighed"
  - "Instantan hastighed og acceleration"
  - "Bevægelse med konstant acceleration (1D)"
  - "Lodret bevægelse i tyngdefeltet (frit fald)"
  - "Bevægelse med varierende acceleration og integration"
  - "Brug af LLM'er i fysikstudiet"
  - "Eksamenseksempler og regneøvelser"
---

# Fysik PG 10060 — Forårs-forelæsning #1: Introduktion, kursusindhold og kinematik 1D

**Forelæser:** Alexander Bagger, Lektor, DTU Fysik  
**Note:** Denne version er *prior lecture*-udgaven (uden håndskrevne noter fra forelæsningen; Vevox-resultatslides viser 0 % besvarelser).

---

## Slide 1: Fysik PG 10060 — Forårs-forelæsning #1

*(Title / Cover slide)*

**Fysik PG 10060**  
**Forårs-forelæsning #1**  
*Introduktion, kursus indhold og kinematik 1D*

**Forelæser:**  
Alexander Bagger,  
Lektor, DTU Fysik

[Diagram: Portrait photo of lecturer Alexander Bagger in the bottom-left corner.]

---

## Slide 2: Forelæser, CV, Undervisning og Forskning

**Forelæser:**  
Alexander Bagger,  
Lektor, DTU Fysik

**CV:**
- Cand Polyt. i Fysik, DTU, 2010–2016
- PhD i Teoretisk Katalyse KU 2019
- Data Scientist, IBM, 2019–2020
- Postdoc, KU 2020–2022
- Forsker, Imperial College London, 2022–2023
- Adjunk, DTU Fysik, 2023–2024
- Lektor, DTU Fysik, 2024 – nu

**Undervisning:**
- Fysik PG (2024, 2025)
- UDTU (Universitets pædagogik)
- MatA, MatIntro..
- Katalyse kursus..

**Forskning:**
- Teoretisk katalyse; fokus på P2X

[Diagram: Two research illustrations on the right: (1) A wind turbine powering a water electrolyzer with a negative Cathode producing $\text{H}_2$ (Hydrogen) bubbles and a positive Anode producing $\text{O}_2$ (Oxygen) bubbles; (2) A metallic nanoparticle catalyst connected to an electric plug with an arrow showing $\text{CO}_2$/$\text{H}_2\text{O}$ molecules reacting across the nanoparticle surface.]

---

## Slide 3: Forelæsninger

Du kan følge hvilken forelæsning du vil, såfremt der er plads i foredragssalen

- Mandag morgen foredrag på dansk
- Tirsdag morgen foredrag på engelsk
- Onsdag eftermiddags foredrag på dansk
- Torsdag eftermiddagsforedrag på dansk

---

## Slide 4: Eksperimenter

Der er fire eksperimenter, to i foråret og to i efteråret.  
De tæller med i den endelige karakter (vejledende vægt 20%), men er ikke obligatoriske.

**Det er påkrævet at tilmelde sig disse inden den deadline, der vil blive offentliggjort.** *(gul markering)*  
**Der vil ikke være nogen sen tilmelding.** *(gul markering)* I tilfælde af sygdom skal du dokumentere dette med en lægeerklæring eller lignende.

Hvert eksperiment tager fire timer og udbydes i alle elleve moduler over en to-ugers periode, det er ikke i kursets modul. **Det er ikke muligt at lave eksperimenter på andre tidspunkter.** *(gul markering)*

Eksperimenter udføres i grupper af tre, der afleverer én fælles laboratorierapport (max 3 sider). Deadline er en time efter forsøget er afsluttet. **Der er ingen sene afleveringer.** *(gul markering)*

---

## Slide 5: Eksamen og karakter

Der er én endelig karakter. Der er ingen karakterer for de enkelte komponenter.

Den er baseret på en sommer to-timers skriftlig test (20%), fire laboratorierapporter (20%), og en sidste fire timers skriftlig eksamen (60%) om vinteren.

Skriftlig to-timers test og laboratorierapporter kan ikke laves om senere, der er ingen omprøve.

| Prøve | Dato | DTU-eksamensoversigt |
| :--- | :--- | :--- |
| To timers skriftlig prøve | 2/6 2026 | F7, E7, 10060 (delprøve og reeksamen), 10065 (reeksamen) — Reeksamen af 3-ugers kurser fra januar |
| Fire timers skriftlig eksamen | 22/12 2026 | E7, 10060, 10065 — Reeksamen af 3-ugers kursus fra august |

Den skriftlige prøve og eksamens format er multiple choice.

---

## Slide 6: Re-eksamen, hvis du ikke består

| Prøve | Dato | DTU-eksamensoversigt |
| :--- | :--- | :--- |
| 4-timers re-eksamen | 2/6 2027 | F7, E7, 10060 (delprøve og reeksamen), 10065 (reeksamen) — Reeksamen af 3-ugers kurser fra januar |

Din to-timers skriftlige prøve og laboratorierapporterne overføres automatisk til den først kommende genprøve. Det overføres ikke til senere omprøver, så skal du følge kurset igen.

---

## Slide 7: Kursusoverblik

Overblik over forårets forelæsninger, **foreløbig** plan:

- Uge 1: Kinematik 1D (Kap. 3)
- Uge 2: Kinematik 2D (Kap. 4)
- Uge 3: Eksperimenter 1
- Uge 4: Eksperimenter 2 (se video) **+ Eksperiment 1** *(gul markering)*
- Uge 5: Kræfter 1 (Kap. 5) **+ Eksperiment 1** *(gul markering)*
- Uge 6: Kræfter 2 (Kap. 6)
- Uge 7: Bevægelsesligninger (Kap. 15)
- Uge 8: Arbejde Og Energi (Kap. 7) **+ Eksperiment 2** *(gul markering)*
- Uge 9: Energibevarelse (Kap. 8) **+ Eksperiment 2** *(gul markering)*
- Uge 10: Stød Og Impulsbevarelse (Kap. 9)
- Påske (14/3)
- Påske (21/3)
- Uge 12: Rotation 1 (Kap. 10)
- Uge 13: Rotation 2 (Kap. 11)
- Uge 11: Energitema 1 (12/4)

**Lærebog:**  
Lærebogen er *University Physics* fra OpenStax, der er gratis tilgængelig på `https://openstax.org/details/books/university-physics-volume-1` og `https://openstax.org/details/books/university-physics-volume-2`.

Link til boghandel: `https://polyteknisk.dk/home/dtu/soege_resultat?utf8=%E2%9C%93&q=10060&b=20&st=c&code=&exact_match=false`

**Tid og sted:**
- **Forelæsninger (8:00–9:55):** 303A/aud. 42 & 43
- **Gruppe regning (10–12):** 302, stue + 1 sal
- **Hjælpelærer:** Albert, Arthur, Christoffer, Jens, Jeppe & Toke

**Gode studie vaner:**
- Læs kapitel inden forelæsning,
- Forelæsning
- Gruppe regning (lær af dine medstuderende)
- Færdiggør gruppe øvelser hjemme.

Repetition (3 gange) & øvelse er nøglen!

---

## Slide 8: Kursusoverblik — 10060 Fysik (Polyteknisk grundlag)

*(Skærmbillede fra DTU Kursusbasen med to mørkeblå markeringer omkring udvalgte læringsmål)*

**Overordnede kursusmål:**  
At introducere den studerende til mekanikken, termodynamikken og elektromagnetismens grundbegreber samt at sætte den studerende i stand til at løse idealiserede mekaniske, termodynamiske, elektromagnetiske og tekniske problemer. Desuden trænes den studerende i at benytte idealiserede modeller til beskrivelse af virkelige systemer gennem projektarbejde. Gennem hele kurset benyttes programmeringssproget Python.

**Læringsmål:**  
En studerende, der fuldt ud har opfyldt kursets mål, vil kunne:

*(Fremhævet i mørkeblå ramme — forårets fokus):*
- analysere kinematikken af systemer vha. kinematiske relationer, data, grafer, tabeller, bevægelsesdiagrammer, og funktioner.
- analysere bevægelse af systemer bestående af partikler og stive legemer vha. kraftanalyse med kraftdiagrammer, Newtons love, impulsmomentsætningen og geometriske bånd.
- analysere systemers opførsel vha. arbejde, potentiel og kinetisk energi samt arbejdssætningen og bevarelse af mekanisk energi.
- analysere systemers opførsel under anvendelse af bevarelsessætningerne for energi, impuls og impulsmoment.
- kombinere forskellige analyser, af systemers opførsel samt anvende analytiske og/eller numeriske løsninger.
- designe og udføre forsøg som løsning til eksperimentelle problemer og organisere, repræsentere og analysere eksperimentelle data med vurderinger af usikkerhed og fejlophobning, samt skrive korte, præcise journaler over eksperimenter.
- anvende fysiske begreber i forbindelse med energiomsætninger mellem mekaniske, termodynamiske og elektromagnetiske systemer.

*(Uden for ramme):*
- anvende idealgasligningen og udføre simple beregninger af mikroskopiske egenskaber af molekyler, samt kunne forklare og anvende termodynamikkens første og anden hovedsætning.
- genkende simple termodynamiske processer (isochore, isobare, isoterme og adiabatiske processer) og beregne udført arbejde og varmetilførsel under processer (herunder kredsprocesser) sammensat af disse og andre processer.
- anvende begreberne ladning, elektrisk felt og potentialer samt magnetfelt og Lorentz kraft til at analysere simple elektriske og/eller elektromagnetiske systemer.
- anvende Faradays induktionslov med begrebet magnetisk flux til analyse af simple systemer og beregne elektriske og magnetiske kræfter på en bevæget ladning samt anvende det til analyse af simple systemer.

*(Fremhævet i mørkeblå ramme):*
- anvende programmeringssproget Python til at importere, analysere og visualisere data, vurdere usikkerheder og anvende fejlophobning, samt anvende symbolske og numeriske metoder til at løse ligninger, herunder differentialligningssystemer.

**Kursusindhold:**  
Bevægelse i 1+2+3 dimensioner. Newtons love. Arbejde og kinetisk energi. Potentiel energi og energibevarelse. Impuls og stød. Stive legemers rotation. Stive legemers bevægelse. Gravitation. Temperatur og varme. Stofs termiske egenskaber. Termodynamikkens første og anden hovedsætninger. Elektromagnetisme. Eksperimenter.

**Evalueringsform:**  
Skriftlig eksamen og bedømmelse af øvelse(r).  
Den endelige karakter er en helhedsvurdering. Skriftlige eksamener (70%) og journaler (30%). Der er en to-timers skriftlig midtvejseksamen om sommeren (20%) og en afsluttende skriftlig fire-timers eksamen om vinteren (50%). Den afsluttende eksamen kan dække alle emner.

**Eksamensvarighed:**  
Skriftlig eksamen: 4 timer

---

## Slide 9: Dagens forelæsning: Uge 1: Kinematik 1D (Kap. 3)

**Dagsorden:**
- Position, tid, gennemsnitshastighed
- Gennemsnitlig og instantan hastighed & acceleration
- Bevægelse med konstant acceleration
- Frit fald
- AI / Large Language model (ChatGPT/Gemini)
- Hvad tester eksamen?
- Regneøvelser

**Eksperiment:**
- To kugler frigives samtidigt fra samme startpunkt.
- Kugle 1 følger en horisontal bane.
- Kugle 2 følger en "rollercoaster"-bane.

**Eksempel:** Hvilken kugle kommer først i mål?

[Diagram: Side view of a wooden demonstration track from START (left) to a checkered finish flag (right). Both tracks begin with an identical short downward ramp from the starting point. Track 1 then runs completely horizontally to the finish. Track 2 dips down into a lower horizontal valley before rising back up to the same finish height.]

---

## Slide 10: Relevante formler

### Konstant acceleration

| Equation | Contains |
| :--- | :--- |
| $v = v_0 + at$ | $v, a, t$; no $x$ |
| $x = x_0 + \frac{1}{2}(v_0 + v)t$ | $x, v, t$; no $a$ |
| $x = x_0 + v_0 t + \frac{1}{2}at^2$ | $x, a, t$; no $v$ |
| $v^2 = v_0^2 + 2a(x - x_0)$ | $x, v, a$; no $t$ |

### Frit fald acceleration

$$v = v_0 - gt \quad (\text{positive upward})$$

$$y = y_0 + v_0 t - \frac{1}{2}gt^2 \quad (\text{positive upward})$$

### General acceleration

$$\frac{dv}{dt} = a \Rightarrow \quad v(t) = \int_{0}^{t} a(t)\,dt + v_0$$

$$\frac{dx}{dt} = v \Rightarrow \quad x(t) = \int_{0}^{t} v(t)\,dt + x_0$$

---

## Slide 11: Position, tid, gennemsnitshastighed

[Diagram: A 1D horizontal $x$-axis with origin $O$ near START on the left and FINISH on the right. An orange race car moves to the right along the track. Point $P_1$ ("Position at $t_1$") is located at coordinate $x_1$, and point $P_2$ ("Position at $t_2$") is located at coordinate $x_2$. A blue arrow points along the track from $P_1$ to $P_2$, and a dimension arrow below the $x$-axis labels the displacement $\Delta x = (x_2 - x_1)$.]

---

## Slide 12: Vevox Question — Hvordan er farten?

*(Vevox Question slide — ID: 116-963-185, timer: 5 min)*

**Question 4 (Difficulty: 1)**  
Figuren viser hastigheden af bil som funktion af tiden.  
I det viste tidsinterval er farten af bilen

- Voksende (0%)
- Aftagende (0%)
- Først voksende og dernæst aftagende (0%)
- først aftagende og dernæst voksende (0%)

[Diagram: Linear graph of velocity $v$ ($\text{m/s}$) on the vertical axis (from $-5$ to $10$) versus time $t$ ($\text{s}$) on the horizontal axis (from $0$ to $10$). The straight line starts at $(t = 0\text{ s},\, v = -3\text{ m/s})$, crosses the horizontal axis $v = 0$ at $t = 3\text{ s}$, and rises linearly with constant slope $+1\text{ m/s}^2$ to $(t = 10\text{ s},\, v = 7\text{ m/s})$.]

---

## Slide 13: Vevox Results — Hvordan er farten?

*(Vevox Results slide — ID: 116-963-185; identical question and $v(t)$ graph as Slide 12, showing 0% on all options prior to lecture.)*

---

## Slide 14: Instantan hastighed

[Diagram: Three side-by-side graphs labeled (a), (b), and (c), each plotting position $x$ ($\text{m}$, from $0$ to $400$) versus time $t$ ($\text{s}$, from $0$ to $5$) for the same upward-curving blue parabola $x(t)$ passing through $p_1$ at $t = 1\text{ s}$:
- (a) Green secant line through $p_1$ (at $t = 1\text{ s}$) and $p_2$ (at $t = 3\text{ s}$), with horizontal and vertical dashed legs labeled $\Delta t$ and $\Delta x$.
- (b) Point $p_2$ moved closer to $p_1$ (at $t = 2\text{ s}$), showing a smaller $\Delta t$ and $\Delta x$ and a green secant line closer to the tangent.
- (c) Green tangent line to the curve $x(t)$ at $p_1$ ($t = 1\text{ s}$), with a slope triangle spanning $\Delta t = 4.0\text{ s}$ (from $t = 1\text{ s}$ to $t = 5\text{ s}$) horizontally and $\Delta x = 160\text{ m}$ vertically (slope $= 40\text{ m/s}$).]

---

## Slide 15: Instantan hastighed – eksempel

[Diagram: Left panel shows a smooth blue position-versus-time curve $x(t)$ with five marked points $A, B, C, D, E$ and green tangent line segments drawn at each point:
- $A$: at $t = 0$, $x < 0$, moderate positive slope.
- $B$: crossing $x = 0$, steep positive slope (maximum velocity).
- $C$: at maximum $x > 0$, horizontal tangent (zero slope).
- $D$: $x > 0$ descending, steep negative slope.
- $E$: near $x = 0$ (slightly positive), shallow negative slope approaching $x = 0$ asymptotically.

Right panel shows five corresponding horizontal $x$-axis snapshots with origin $0$ and green velocity vectors $v$:
- $t_A = 0$: particle at $x < 0$, moderate arrow $v$ pointing right.
- $t_B$: particle at $x = 0$, long arrow $v$ pointing right.
- $t_C$: particle at maximum $x > 0$, no arrow, labeled $v = 0$.
- $t_D$: particle at $x > 0$, medium-long arrow $v$ pointing left.
- $t_E$: particle just right of $x = 0$, short arrow $v$ pointing left.]

---

## Slide 16: Gennemsnitlig og instantan acceleration

[Diagram: Graph of velocity $v_x$ (vertical axis) versus time $t$ (horizontal axis) with origin $O$, showing an upward-curving green curve $v_x(t)$. Two points are marked: $p_1$ at $(t_1, v_{1x})$ and $p_2$ at $(t_2, v_{2x})$. Dashed lines form a right triangle with horizontal leg $\Delta t = t_2 - t_1$ and vertical leg $\Delta v_x = v_{2x} - v_{1x}$. Two orange lines are drawn through $p_1$: a steeper secant line connecting $p_1$ to $p_2$ (representing average acceleration) and a shallower tangent line to $v_x(t)$ at $p_1$ (representing instantaneous acceleration at $t_1$).]

---

## Slide 17: Hastighed og acceleration: kort opsummering

- **Ændring i position:**
  $$\Delta x = x_{\text{slut}} - x_{\text{start}}$$

- **Gennemsnitshastighed:**
  $$\overline{v_x} = \frac{\Delta x}{\Delta t}$$

- **Instantan hastighed:**
  $$v_x = \frac{dx}{dt}$$

- **Gennemsnitsacceleration:**
  $$\overline{a_x} = \frac{\Delta v_x}{\Delta t}$$

- **Instantan acceleration:**
  $$a_x = \frac{dv_x}{dt} = \frac{d^2 x}{dt^2}$$

---

## Slide 18: Vevox Question — fart

*(Vevox Question slide — ID: 116-963-185, timer: 3 min)*

Grafen viser positionen $x$ af en partikel som funktion af tiden $t$. Ved hvilke af de fire punkter er farten størst?

- Punkt P. (0%)
- Punkt Q. (0%)
- Punkt R. (0%)
- Punkt S. (0%)

[Diagram: Position $x$ (vertical axis) versus time $t$ (horizontal axis) starting horizontally at the origin $O$. The blue curve rises with increasing then decreasing slope through inflection-like point $P$ ($x > 0$, positive slope), reaches a peak at $Q$ (horizontal tangent, zero slope), plunges steeply downward crossing the $t$-axis at $R$ ($x = 0$, steepest magnitude of slope, negative), reaches a sharp local minimum at $S$ ($x < 0$, horizontal tangent), and turns upward slightly after $S$.]

---

## Slide 19: Vevox Results — fart

*(Vevox Results slide — ID: 116-963-185; identical question and $x(t)$ graph as Slide 18, showing 0% on all options prior to lecture.)*

---

## Slide 20: Vevox Question — Acceleration

*(Vevox Question slide — ID: 116-963-185, timer: 3 min)*

Samme graf som tidligere. Ved hvilke af de fire punkter er accelerationen størst?

- Punkt P. (0%)
- Punkt Q. (0%)
- Punkt R. (0%)
- Punkt S. (0%)

[Diagram: Same $x(t)$ curve as Slide 18 with points $P, Q, R, S$: $P$ is near an inflection point (small curvature), $Q$ is a broad maximum (concave down, negative curvature), $R$ is near an inflection point crossing $x = 0$ (curvature near zero), and $S$ is a sharp minimum (strongly concave up, largest positive curvature).]

---

## Slide 21: Vevox Results — Acceleration

*(Vevox Results slide — ID: 116-963-185; identical question and $x(t)$ graph as Slide 20, showing 0% on all options prior to lecture.)*

---

## Slide 22: Udledning af ligninger for bevægelse med konstant acceleration

[Diagram: Graph of velocity $v_x$ (vertical axis) versus time $t$ (horizontal axis) with origin $O$. A straight green line starts at $(0, v_{0x})$ and rises linearly with slope $a_x$ to $(t, v_x)$. The area under the line from $0$ to $t$ is shaded light blue and split by a horizontal dashed line at $v_{0x}$ into a lower rectangle of height $v_{0x}$ (width $t$) and an upper right triangle of height $a_x t$ (width $t$). Vertical arrows on the right indicate the lower segment $v_{0x}$, the upper segment $a_x t$, and the total height $v_x$.]

---

## Slide 23: Udledning af ligninger for bevægelse med konstant acceleration

*(Blank slide reserved for live derivation during the lecture.)*

---

## Slide 24: Bevægelse med konstant acceleration (retlinet bevægelse)

$$v = v_0 + at$$

$$x = x_0 + v_0 t + \frac{1}{2}at^2$$

$$v^2 = v_0^2 + 2a(x - x_0)$$

$$x - x_0 = \frac{v_0 + v}{2}\,t$$

---

## Slide 25: Break

*(10 min break countdown slide: 10 min, 9 min, 8 min, 7 min, 6 min, 5 min, 4 min, 3 min, 2 min, 1 min, Time!)*

---

## Slide 26: Løsningsstrategi for problemer med konstant acceleration

- Koordinatsystem (sæt $t = 0$ når $x_0 = 0$, om muligt)
- Vælg positiv retning (den retning, hvor $x$, $v$ og $a$ regnes for positive)
- Omform de givne oplysning til symbolske størrelser
- Angiv kendte størrelser, angiv de ønskede størrelser
- Vær opmærksom på "skjulte" informationer
- Opstil de relevante ligninger
- Enhedskontrol og grænsekontrol

---

## Slide 27: Eksempel på bevægelse med (næsten) konstant acceleration: Et fly, der letter

[Diagram: Scatter plot (red data points) of acceleration $a$ ($\text{m/s}^2$, vertical axis from $0$ to $6$) versus time $t$ ($\text{s}$, horizontal axis from $0$ to $\approx 19$). At $t = 0\text{ s}$, $a$ starts around $3.2\text{ m/s}^2$, rises rapidly within the first $1\text{ s}$ to a plateau of $\approx 4.7\text{ m/s}^2$, and then decreases very slowly and nearly linearly to $\approx 4.1\text{ m/s}^2$ around $t \approx 18.5\text{ s}$ (average approximately constant around $4.4\text{–}4.5\text{ m/s}^2$).]

a) Find $v$ ved take-off  
b) Hvor langt har flyet bevæget sig på startbanen?

---

## Slide 28: Eksempel: Fang en person med konstant acceleration

*(Blank slide reserved for live worked example during the lecture.)*

---

## Slide 29: 1D konstant acceleration: Lodret bevægelse i tyngdefeltet

Tæt ved jordoverfladen kan vi rimeligvis antage at $g$ er konstant.

$$g \cong 9.8\ \frac{\text{m}}{\text{s}^2}$$

Valg af koordinatsystem påvirker formen på bevægelsesligningerne:

### Venstre kolonne: Positiv $y$-akse nedad ($y+$ nedad, $g\ (+)$)

[Diagram: Vertical orange coordinate axis pointing downward labeled $y+$ at the bottom, alongside a downward green arrow labeled $g\ (+)$.]

$$y = y_0 + v_{0y} t + \frac{1}{2}gt^2$$

$$y = y_0 + \bar{v}t$$

$$v_y = v_{0y} + gt$$

$$v_y^2 = v_{0y}^2 + 2g(y - y_0)$$

### Højre kolonne: Positiv $y$-akse opad ($y+$ opad, $g\ (-)$)

[Diagram: Vertical orange coordinate axis pointing upward labeled $y+$ at the top, alongside a downward green arrow labeled $g\ (-)$.]

$$y = y_0 + v_{0y} t - \frac{1}{2}gt^2$$

$$y = y_0 + \bar{v}t$$

$$v_y = v_{0y} - gt$$

$$v_y^2 = v_{0y}^2 - 2g(y - y_0)$$

---

## Slide 30: Vevox Question — Bold kastet lodret op i luften

*(Vevox Question slide — ID: 116-963-185)*

Du kaster en bold op i luften (op ad regnes som positiv retning). Bolden er kun påvirket af tyngdekraften.

Hvilke af følgende udsagn er korrekt, når bolden når sit højeste punkt?

- A. Hastigheden er nul og accelerationen er nul (0%)
- B. Hastigheden er nul og accelerationen er positiv (0%)
- C. Hastigheden er nul og accelerationen er negativ (0%)
- D. Hastivheden er positiv og accelerationen er nul (0%)
- E. Hastigheden er negativ og accelerationen er nul (0%)

[Diagram: Vertical orange arrow pointing upward labeled $+$ at the top, indicating positive direction is upward.]

---

## Slide 31: Vevox Results — Bold kastet lodret op i luften

*(Vevox Results slide — ID: 116-963-185; identical question and options A–E as Slide 30 with 0% prior to lecture, plus three stacked kinematic graphs on the right illustrating the answer.)*

[Diagram: Three vertically aligned graphs sharing the same horizontal axis (Time, $t$), with a vertical dashed line connecting the peak time across the top two graphs:
1. **Height, $y$ vs. Time, $t$:** Inverted parabola starting at $y = 0$, reaching peak $P$, and returning to $y = 0$. Annotation at $P$: *"At the peak of its flight, the ball is instantaneously at rest."*
2. **$v$ vs. Time, $t$:** Straight line with negative slope starting at $+v_0$, crossing $v = 0$ at the peak time, and continuing linearly to $-v_0$. Annotation at crossing: *"Just before the peak, $v$ is positive; just after, it's negative."*
3. **$a$ vs. Time, $t$:** Horizontal line below the $t$-axis at $a = -9.8\text{ m/s}^2$. Annotation: *"Since $v$ is steadily decreasing, the acceleration is constant and negative."*]

---

## Slide 32: Bevægelse med varierende acceleration: Hastighed og position ved integration

[Diagram: Graph of acceleration $a_x$ (vertical axis) versus time $t$ (horizontal axis) with origin $O$. An upward-curving orange curve $a_x(t)$ is approximated between $t_1$ and $t_2$ by 7 shaded green vertical rectangles (Riemann sum) of width $\Delta t$. One highlighted rectangle has its height labeled $a_{\text{av-}x}$ on the vertical axis via a horizontal dashed line, and its width marked $\Delta t$.]

$$v = v_0 + \int_{0}^{t} a\,dt$$

$$x = x_0 + \int_{0}^{t} v\,dt$$

---

## Slide 33: Eksempel: Bevægelse med varierende acceleration

Bestem hastighedsfunktionen $v(t)$

[Diagram: Two stacked graphs on the right sharing time axis $t$ ($\text{s}$, from $0$ to $30$ in steps of $5$):
1. **Top graph — $a_x$ ($\text{m/s}^2$) vs. $t$ ($\text{s}$):** Straight orange line starting at $(t = 0\text{ s},\, a_x = 2.0\text{ m/s}^2)$, passing through $(t = 10\text{ s},\, a_x = 1.0\text{ m/s}^2)$, crossing $a_x = 0$ at $t = 20\text{ s}$, and reaching $(t = 30\text{ s},\, a_x = -1.0\text{ m/s}^2)$ (i.e., $a_x(t) = 2.0 - 0.1t$).
2. **Bottom graph — $v_x$ ($\text{m/s}$) vs. $t$ ($\text{s}$):** Downward-opening green parabola starting at $(t = 0\text{ s},\, v_x = 10\text{ m/s})$, rising to a maximum at $(t = 20\text{ s},\, v_x = 30\text{ m/s})$ (indicated by a vertical dashed line at $t = 20\text{ s}$), and decreasing slightly to $v_x = 25\text{ m/s}$ at $t = 30\text{ s}$.]

---

## Slide 34: Hastighed via integration af ikke-konstant acceleration

- $a(t)$ – integrér direkte mht. tiden:
  $$\frac{dv}{dt} = a(t) \Rightarrow v(t) = v_0 + \int_{0}^{t} a(t)\,dt$$

- $a(v)$ – separation af de variable:
  $$\frac{dv}{dt} = a(v) \Rightarrow \int_{v_0}^{v} \frac{1}{a(v)}\,dv = t$$

- $a(x)$ – omskriv og foretag separation:
  $$\frac{dv}{dt} = a(x) \Rightarrow v^2 = v_0^2 + 2\int_{x_0}^{x} a(x)\,dx$$

---

## Slide 35: Relevante formler

*(Gentagelse af formeloversigten fra Slide 10.)*

### Konstant acceleration

| Equation | Contains |
| :--- | :--- |
| $v = v_0 + at$ | $v, a, t$; no $x$ |
| $x = x_0 + \frac{1}{2}(v_0 + v)t$ | $x, v, t$; no $a$ |
| $x = x_0 + v_0 t + \frac{1}{2}at^2$ | $x, a, t$; no $v$ |
| $v^2 = v_0^2 + 2a(x - x_0)$ | $x, v, a$; no $t$ |

### Frit fald acceleration

$$v = v_0 - gt \quad (\text{positive upward})$$

$$y = y_0 + v_0 t - \frac{1}{2}gt^2 \quad (\text{positive upward})$$

### General acceleration

$$\frac{dv}{dt} = a \Rightarrow \quad v(t) = \int_{0}^{t} a(t)\,dt + v_0$$

$$\frac{dx}{dt} = v \Rightarrow \quad x(t) = \int_{0}^{t} v(t)\,dt + x_0$$

---

## Slide 36: Top Large Language Models as of 2026

[Diagram: Graphic grid displaying six LLM logos under the heading "Top Large Language Models as of 2026": Open AI, Claude, Gemini, Qwen, DeepSeek, Grok.]

---

## Slide 37: Hvilken kugle kommer først i mål? Og hvorfor?

*(Diskussionsslide med 5 min nedtælling: 5 min, 4 min, 3 min, 2 min, 1 min, Time!)*

Hvilken kugle kommer først i mål? Og hvorfor?

[Diagram: Same wooden race-track apparatus from Slide 9 with START sign on the left, checkered finish flag on the right, track 1 (horizontal middle section), and track 2 (lower dipped valley section).]

---

## Slide 38: Vevox Question — Hvad er udfordringen ved brug af Large Language Models (LLMs)?

*(Vevox Question slide — ID: 116-963-185)*

Hvad er udfordringen ved brug af Large Language Models (LLMs) ?

- Hallucinationer og nøjagtighed (0%)
- Høje omkostninger og ressourcer (0%)
- Databeskyttelse og sikkerhed (0%)
- Bias (0%)
- Vidensafskæringer (0%)
- Kontekstuel forståelse (0%)

[Diagram: 2x2 grid of AI logos on the right showing Gemini, Claude, ChatGPT, and deepseek, with a Vevox QR code underneath.]

---

## Slide 39: Vevox Results — Hvad er udfordringen ved brug af Large Language Models (LLMs)?

*(Vevox Results slide — ID: 116-963-185; identical question and options as Slide 38, showing 0% on all options prior to lecture.)*

---

## Slide 40: Hvad tester eksamen?

*(Section divider slide)*

**Hvad tester eksamen?**

---

## Slide 41: Eksamen tester: Begrebsforståelse

**Spørgsmål 1**  
En bil kører på en vandret, vej som vist i figuren. Bilens hastighedsvektor, $\vec{v}$, er vist på et bestemt sted på vejen. I den viste situation bremser bilen mens den kører. I figuren er desuden vist seks mulige retninger for bilens accelerationsvektor.

Hvilken retning peger accelerationsvektoren i?

- A) A
- B) B
- C) C
- D) D  *(Markeret med grøn pil: **korrekt svar** — kommentar: "2D bevægelse. [Uge 2] + Krafter. [Uge 5+6]")*
- E) E
- F) F
- G) Ved ikke

[Diagram: Top-down view of a road curving downward and to the right (clockwise turn). At a point along the curve, the velocity vector $\vec{v}$ is drawn tangent to the curve pointing downward-right. Six dashed candidate acceleration arrows originate from the same point: A (backward along tangent, opposite $\vec{v}$), B (outward-upward), C (outward-right), D (inward and slightly backward — highlighted in solid green as the correct direction, combining inward centripetal acceleration and backward tangential braking acceleration), E (inward perpendicular to $\vec{v}$), and F (inward-forward).]

---

## Slide 42: Eksamen tester: Graf-forståelse

**Spørgsmål 1.**  
En bold kastes i en parabelformet bane. Banen starter og slutter i samme højde. På figuren til højre er vist den kinetiske energi som funktion af tiden under kastet. Der er på figuren afmærket et interval $A$. Intervallet $A$ kan repræsentere

- A) Forskellen i potentiel energi fra start til slut.
- B) Forskellen i kinetisk energi fra start til slut.
- C) Den maksimale potentielle energi  *(Markeret med grøn pil: **korrekt svar** — kommentar: "Energibevarelse. [Uge 9]")*
- D) Den maksimale kinetiske energi
- E) Ved ikke

[Diagram: Graph of kinetic energy $K$ (vertical axis) versus time $t$ (horizontal axis). The curve is an upward-opening U-shaped parabola starting at an initial value $K_{\max}$ at $t = 0$, dipping to a positive minimum $K_{\min}$ at the midpoint (peak of the parabolic trajectory), and symmetrically rising back to $K_{\max}$ at the end. A vertical double-headed arrow labeled $A$ spans from the minimum of the curve up to the level of the starting/ending height $K_{\max}$ (i.e., $A = K_{\max} - K_{\min} = \Delta U_{\max}$).]

---

## Slide 43: Eksamen tester: Beregningsfærdighed

**Spørgsmål 9.**  
En bowlingkugle med radius $r = 10\text{ cm}$ og massen $m = 5.0\text{ kg}$ bliver sendt tilbage til spillerne af en flad rampe med en forhøjning for enden. Bowlingkuglen ruller uden at glide og har på det flade stykke hastigheden $v_1 = 4.0\text{ m/s}$.

[Diagram: Side view of a bowling ball rolling to the right with clockwise rotation arrow and horizontal velocity $v_1$ along a lower flat track, which then curves upward by a vertical height $h$ to an upper flat track where the ball continues rolling to the right with velocity $v_2$.]

Hvad er den kinetiske energi af bowlingkuglen inden den rammer forhøjningen?

- A) $16\text{ J}$
- B) $32\text{ J}$
- C) $40\text{ J}$
- D) $56\text{ J}$  *(Markeret med grøn pil: **korrekt svar** — kommentar: "Energi bevarelse [Uge 8] + Rotation [Uge 12+13].")*
- E) $67\text{ J}$
- F) $72\text{ J}$
- G) $80\text{ J}$
- H) Ved ikke

---

## Slide 44: Eksamen tester: Metodekendskab

**Spørgsmål 3**  
En kasse er placeret oven på en anden kasse. Den øverste kasse har massen, $m_1 = 3.00\text{ kg}$. Den nederste kasse har massen, $m_2 = 4.00\text{ kg}$. Den øverste kasse er fastgjort til en væg gennem en snor. Der trækkes med en konstant, vandret kraft, $F$, i den nederste kasse. Den statiske friktionskoefficient mellem de to kasser og mellem den nederste kasse og underlaget er $\mu_s = 0.800$.

Hvad er den største værdi af kraften, $F$, der kan tillades hvis den nederste kasse ikke må bevæge sig.

- A) $31.4\text{ N}$
- B) $54.9\text{ N}$
- C) $23.5\text{ N}$
- D) $78.4\text{ N}$
- E) Ved ikke

[Diagram: Two stacked blocks resting on a horizontal floor next to a vertical wall on the left. The smaller top block ($m_1$) is tied horizontally by a string to the vertical wall on the left. The larger bottom block ($m_2$) rests on the floor beneath $m_1$ and is pulled horizontally to the right by a force vector $F$.]

**Spørgsmål 4 (fortsættelse af det foregående spørgsmål)**  
Hvilke af følgende elementer har du brugt/vil du bruge i besvarelsen af det foregående spørgsmål?  
*(Grøn kommentar til venstre: "Kræfter og Newtons love [Uge 5 & 6].")*

- A) Et kraftdiagram  *(Markeret med grøn pil)*
- B) Energibevarelse
- C) Newtons anden lov og/eller Newtons første lov  *(Markeret med grøn pil)*
- D) Newtons tredje lov  *(Markeret med grøn pil)*
- E) Et koordinatsystem
- F) Ved ikke

---

## Slide 45: Regne øvelser

*(Oversigt over DTU Learn-modulet "Kinematics 1D", Jupyter notebooks og opgavesæt)*

**DTU Learn — Kinematics 1D:**
- Read Chapter 3 in Volume 1 of the textbook.
- Study notebook on kinematics in 1D.
- Study notebook on numpy if you are not already familiar with it.

**Moduler i sidebaren:**
- Practical Information (Information on Learn is not complete...)
- Course plan
- Spring -> **Kinematics 1D**:
  - `Kinematics1D notebook`
  - `Numpy notebook`
  - `Problems_in_chapter_3_Physics`
  - `Problems_in_chapter_3_answers_Physics`
- Kinematics 2D

### Jupyter notebooks (`Kinematics1D notebook (1)`)

**Examples of solution of kinematics 1D problems**  
**Problem:** A stone is thrown up in the air with initial velocity $v_1$. The stone is thrown from the height $h$ over the ground.
- a) How long time does it take for the stone to reach its highest point?
- b) How long time does it take for the stone to reach the ground?
- c) What is the velocity at time of impact with the ground?

*For each problem we set up one or more symbolic equations in a general form, then substitute specific information in to the equation(s), and then we solve the equation(s). We print out the general solution(s), then select the proper solution (if there are more solutions).*

```python
from sympy import symbols,Eq,solve,Rational
print('a)')
t,y1,y2,v1,v2,a,g,h = symbols('t,y_1,y_2,v_1,v_2,a,g,h')
eq = Eq(v2,v1+a*t)
print('Equation:')
display(eq)
print('Equation after substitution:')
eq = eq.subs({a:-g,v2:0})
display(eq)
sol = solve(eq,t)
print('Solution:')
display(sol)
print('Final solution:')
display(sol[0])
```

**Output:**
- `a)`
- `Equation:` $v_2 = a t + v_1$
- `Equation after substitution:` $0 = -g t + v_1$
- `Solution:` $[v_1 / g]$
- `Final solution:` $\frac{v_1}{g}$

### Problem sets (`Chapter 3 - Problems`, Page 1 of 13)

**Problem 1.**  
A researcher study wild wolves in Jutland. A certain wolf is captured and equipped with a GPS tracker, so that the researcher can follow the motion of the wolf. The graph below shows the velocity of the wolf as a function of time as it travels on a straight path through the woods.

[Diagram: Graph of velocity (`hastighed, v`, vertical axis) versus time (`tid, t`, horizontal axis). The smooth wave-like curve starts at $v = 0$ at point $A$, rises through $B$ ($v > 0$, positive slope) to a local maximum at $C$ ($v > 0$, zero slope), descends through $D$ ($v > 0$, negative slope) and crosses $v = 0$ at $E$, continues down to a local minimum at $F$ ($v < 0$, zero slope), rises through $G$ ($v < 0$, positive slope), and reaches $v = 0$ at $H$.]

In which if the marked points (A–H) does the wolf not move?
- A) Only E
- B) A, E and H
- C) C and F
- D) None of the marked points, the wolf is constantly moving.
- E) Don't know

In which of the marked points (A–H) does the wolf not accelerate?
- A) Only E
- B) A, E and H
- C) C and F
- D) In all points, the wolf never accelerates
- E) Don't know
