---
title: "Written Training Exam, Physics (PG) December 2024 — Solutions (2025 Training Exam)"
source: "Exams/Exam_training_Physics_PF_10062_2024_solutions.pdf"
category: "exams"
language: "English"
pages: 25
topics:
  - "Uncertainty and Error Propagation"
  - "1D Kinematics and Motion Graphs"
  - "Projectile Motion"
  - "Newton's Laws and Free-Body Diagrams"
  - "Work, Energy, and Friction"
  - "Elastic and Gravitational Potential Energy"
  - "Gravitation and Orbital Mechanics"
  - "Rolling Motion and Rotational Dynamics"
  - "Conservation of Angular Momentum"
  - "Calorimetry and Thermal Energy"
  - "Entropy and Isothermal Processes"
  - "Thermodynamic Cycles and Ideal Gas Processes"
  - "Electrostatics (Electric Field, Force, and Potential Energy)"
  - "Magnetic Force on a Current Loop"
  - "Charged Particle Motion in a Magnetic Field"
---

# Written Training Exam, Physics (PG) December 2024 — Solutions (2025 Training Exam)

## Exam Metadata & Instructions

- **Institution:** Technical University of Denmark
- **Exam:** Written training exam, Physics (PG) December 2024 (solutions to the 2025 training exam)
- **Course No.:** Not printed in the PDF (the file name indicates 10062)
- **Document Type:** Solutions (correct answers with worked solutions) to the training exam
- **Permitted Aids:** All aids allowed, but no internet access.
- **Weighting:** The response will be evaluated as a whole.
- **Language:** English
- **Number of Questions:** 20 multiple-choice questions
- **Format:** Some questions have one correct answer, while in others, the correct answer is a combination of multiple options.
- **Page Count:** 25 pages (the first page header reads "Page 1 of 21 pages"; the page footers read "Page x of 25")

---

## Answer Key Summary

| Question | Type | Correct Answer |
| :--- | :--- | :--- |
| Question 1 | SINGLE ANSWER | **H** |
| Question 2 | SINGLE ANSWER | **C** |
| Question 3 | SINGLE ANSWER | **I** |
| Question 4 | SINGLE ANSWER | **F** |
| Question 5 | MULTIPLE ANSWER | **B+D+G** |
| Question 6 | SINGLE ANSWER | **C** |
| Question 7 | MULTIPLE ANSWER | **A+E+H+L** |
| Question 8 | SINGLE ANSWER | **D** |
| Question 9 | SINGLE ANSWER | **G** |
| Question 10 | SINGLE ANSWER | **H** |
| Question 11 | SINGLE ANSWER | **C** |
| Question 12 | SINGLE ANSWER | **D** |
| Question 13 | SINGLE ANSWER | **F** |
| Question 14 | SINGLE ANSWER | **B** |
| Question 15 | MULTIPLE ANSWER | **B+C+H** |
| Question 16 | SINGLE ANSWER *(Continuation of Q15)* | **B** |
| Question 17 | SINGLE ANSWER *(Continuation of Q15–16)* | **C** |
| Question 18 | MULTIPLE ANSWER | **A+D** |
| Question 19 | SINGLE ANSWER | **D** |
| Question 20 | SINGLE ANSWER | **B** |

*(Type column derived from the number of answers marked correct in the PDF; the PDF itself does not label the type.)*

---

## Question 1

Independent observations of a new electric car have found that it weighs $m = (1.7 \pm 0.1) \cdot 10^{3}\text{ kg}$ and that its maximum acceleration is $a = 12 \pm 1\text{ m/s}^2$.

What is the maximum force the engine can deliver?

- **A)** $141 \pm 1\text{ N}$
- **B)** $20 \pm 2\text{ N}$
- **C)** $20.4 \pm 0.2\text{ kN}$
- **D)** $20 \pm 2\text{ kN}$
- **E)** $20400.00 \pm 0.08\text{ N}$
- **F)** $40 \pm 2\text{ kN}$
- **G)** $140 \pm 30\text{ kN}$
- **H)** $20.4 \pm 2.1\text{ kN}$ (Correct)
- **I)** $20. \pm 2.1\text{ kN}$
- **J)** Don't know

**Correct answer:** H

**Solution:**

The mass $m$ with uncertainty $\delta m$ and the acceleration $a$ with uncertainty $\delta a$. The force is $F = ma$. This relation is a product and for independent uncertainties we can apply $\frac{\delta F}{F} = \sqrt{\left(\frac{\delta m}{m}\right)^2 + \left(\frac{\delta a}{a}\right)^2}$. So $F = ma(1 \pm \sqrt{\left(\frac{\delta m}{m}\right)^2 + \left(\frac{\delta a}{a}\right)^2}) = ma \pm \sqrt{a^2(\delta m)^2 + m^2(\delta a)^2}$. The calculation becomes $F = 20.4 \pm 2.1$ kN.

**Handwritten Notes:** None. The solution page also contains a screenshot of a code cell:

[Diagram: Screenshot of a Python code cell (line numbers 1–4) using the `uncertainties` package: line 1 `import uncertainties as unc`; line 2 `m = unc.ufloat(1.7,0.1)*1000`; line 3 `a = unc.ufloat(12.,1.)`; line 4 `print(m*a)`. Below the cell, the printed output reads `(2.04+/-0.21)e+04`. The cell shows a green check mark and "0.0s" execution time.]

---

## Question 2

A reckless driver veers off the road with a speed of $220\text{ km/h}$ onto a soft plowed field. The car comes to a stop $4.60\text{ seconds}$ after the first contact with the ground. Assuming the acceleration is constant, how far does the car travel during this time period?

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
- **K)** Don't know

**Correct answer:** C

**Solution:**

We don't know the acceleration, and it is also not needed, so we apply the equation of motion and eliminate the acceleration: $x - x_0 = \frac{1}{2}\left(v_i + v_f\right)t = \frac{1}{2}v_i t$ because the final speed $v_f$ is zero. Calculating the numbers one finds that the distance becomes 141. m, answer C) is correct.

---

## Question 3

The figure below shows the velocity of an object as a function of time. At time $t = 0\text{ s}$, the object is at position, $x = 10.0\text{ m}$.

[Diagram: A Cartesian graph of velocity $v\text{ (m/s)}$ on the vertical axis (ticks and labels at $0, 2, 4, 6, 8, 10$) versus time $t\text{ (s)}$ on the horizontal axis (ticks and labels at $0, 2, 4, 6, 8, 10$). Light grey gridlines at every tick. A solid blue piecewise-linear curve starts at $(t = 0, v = 4)$, stays horizontal at $v = 4\text{ m/s}$ until $t = 4\text{ s}$, then rises linearly with slope $1\text{ m/s}^2$ through $(6, 6)$ and $(8, 8)$ to end at $(t = 10\text{ s}, v = 10\text{ m/s})$.]

What is the position, $x$, of the object at time, $t = 10\text{ s}$?

- **A)** $x = 30.0\text{ m}$
- **B)** $x = 33.0\text{ m}$
- **C)** $x = 38.0\text{ m}$
- **D)** $x = 45.0\text{ m}$
- **E)** $x = 47.0\text{ m}$
- **F)** $x = 51.0\text{ m}$
- **G)** $x = 58.0\text{ m}$
- **H)** $x = 60.0\text{ m}$
- **I)** $x = 68.0\text{ m}$
- **J)** Don't know

**Correct answer:** I

**Solution:**

The velocity is given as the time derivative of the position, so the change in position must be the velocity integrated. The integral can be read directly as the area under the curve on the graph. The change in position $\Delta x$ is then

$$
\Delta x = 10\text{ s} \cdot 4\frac{\text{m}}{\text{s}} + \frac{1}{2} \cdot 6\text{ s} \cdot 6\frac{\text{m}}{\text{s}} = 40\text{ m} + 18\text{ m} = 58\text{ m}.
$$

The starting position was $x_0 = 10\text{ m}$, so the final position is $x = x_0 + \Delta x = 10\text{ m} + 58\text{ m} = 68\text{ m}$. Answer I) is correct.

---

## Question 4

The figure below illustrates projectile motions without air resistance. The initial velocity is $10\text{ m/s}$, $11\text{ m/s}$, or $12\text{ m/s}$, and the launch angle is $40^\circ$, $50^\circ$, or $60^\circ$.

[Diagram: A 2D plot of vertical height $y\text{ (m)}$ versus horizontal distance $x\text{ (m)}$, with grey gridlines. The $x$-axis is labeled $x\text{ (m)}$ with ticks at $0, 2, 4, 6, 8, 10, 12, 14$ (axis extends to about $15\text{ m}$). The $y$-axis is labeled $y\text{ (m)}$ with ticks at $0, 1, 2, 3, 4, 5$ (axis extends to about $5.8\text{ m}$). Black parabolic trajectories launch from the origin $(0, 0)$ and land on $y = 0\text{ m}$, corresponding to all nine combinations of initial speed ($10, 11, 12\text{ m/s}$) and launch angle ($40^\circ, 50^\circ, 60^\circ$). Landing points on $y = 0$ are at approximately $x \approx 8.8\text{ m}$ (one curve, peak $y \approx 3.8\text{ m}$), $x \approx 10.0\text{ m}$ (two curves, peaks $y \approx 2.1\text{ m}$ and $y \approx 3.0\text{ m}$), $x \approx 10.7\text{ m}$ (one curve, peak near $x \approx 5.3\text{ m}$, $y \approx 4.6\text{ m}$; its impact point is marked with a solid red circle), $x \approx 12.1\text{ m}$ (two curves, peaks $y \approx 2.6\text{ m}$ and $y \approx 3.6\text{ m}$), $x \approx 12.7\text{ m}$ (one curve, highest peak near $x \approx 6.4\text{ m}$, $y \approx 5.5\text{ m}$), and $x \approx 14.5\text{ m}$ (two curves, peaks $y \approx 3.0\text{ m}$ and $y \approx 4.3\text{ m}$).]

One of the shown projectiles point of impact is marked with a red circle.

What is the initial velocity and launch angle of this projectile?

- **A)** $10\text{ m/s}$ and $40^\circ$
- **B)** $10\text{ m/s}$ and $50^\circ$
- **C)** $10\text{ m/s}$ and $60^\circ$
- **D)** $11\text{ m/s}$ and $40^\circ$
- **E)** $11\text{ m/s}$ and $50^\circ$
- **F)** $11\text{ m/s}$ and $60^\circ$
- **G)** $12\text{ m/s}$ and $40^\circ$
- **H)** $12\text{ m/s}$ and $50^\circ$
- **I)** $12\text{ m/s}$ and $60^\circ$
- **J)** Don't know

**Correct answer:** F

**Solution:**

If you follow the projectile curve tracing it back to the starting position, you can see that it started with the largest take-off angle, i.e. $60^\circ$.

For each of the take-off angles, the projectile curves split into three, one for each starting velocity. The projectile curve with the largest starting velocity reaches the furthest impact point, and the one with the smallest starting velocity reaches the shortest. Following the curves for the angle of $60^\circ$ you can observe that the impact point is neither the furthest nor the shortest, so the velocity must be the middle value, $v = 11\frac{\text{m}}{\text{s}}$

The correct answer is F).

---

## Question 5

A box is being pulled up a smooth inclined plane with a constant force, $\vec{T}$.

[Diagram: Top: A grey rectangular box rests on a straight inclined plane that rises from lower left to upper right above a horizontal base line. An arrow labeled $\vec{T}$ extends from the upper-right side of the box, parallel to the incline, pointing up and to the right. Bottom: Seven force-direction arrows labeled A through G radiating from one common origin: A points straight up; B points up and to the right, parallel to the incline; C points horizontally right; D points straight down; E points down and to the left, parallel to the incline; F points horizontally left; G points up and slightly left, perpendicular to the incline (normal direction).]

Which of the displayed forces (A-G) should be included in a force diagram for the box?

- **A)** A
- **B)** B
- **C)** C
- **D)** D
- **E)** E
- **F)** F
- **G)** G
- **H)** Don't know

**Correct answer:** B+D+G

**Solution:**

The forces acting on the box are: the string force T parallel to the pull (B), the gravitational force vertically down (D), and the normal force from the surface perpendicular to the surface (G).

---

## Question 6

A ski jumper with a mass of $95.3\text{ kg}$ including skis and clothing starts their jump at rest from the top of a ski jump hill and lands $130\text{ meters}$ below with a velocity of $28.0\text{ m/s}$ at impact. How much thermal energy, $E_v$ has been generated by air resistance and sliding friction in the ski jumper's movement up to the moment of impact? The acceleration due to gravity can be set to $g = 9.81\text{ m/s}^2$ on the ski jump hill.

- **A)** $E_v = 37.4\text{ kJ}$
- **B)** $E_v = 54.6\text{ kJ}$
- **C)** $E_v = 84.2\text{ kJ}$
- **D)** $E_v = 98.7\text{ kJ}$
- **E)** $E_v = 121.\text{ kJ}$
- **F)** $E_v = 159.\text{ kJ}$
- **G)** $E_v = 178.\text{ kJ}$
- **H)** Don't know

**Correct answer:** C

**Solution:**

The ski jumper looses potential energy $U = mgh$ where $h=130$ m. This is converted into kinetic energy $K = \frac{1}{2}mv^2$ and thermal energy $E_v$, where $v=28.0$ m/s. This gives $E_v = mgh - \frac{1}{2}mv^2$ equal to 84.2 kJ, and C) is correct.

---

## Question 7

[Diagram: A graph of energy in $[\text{kJ}]$ on the vertical axis (labeled $[\text{kJ}]$; ticks and labels at $-10, -5, 0, 5, 10, 15, 20$) against fallen distance $x\ [\text{m}]$ on the horizontal axis (ticks and labels at $0, 10, 20, 30, 40$). Grey gridlines at the ticks. Four curves:
- Curve (i) (red straight line): starts at $+10\text{ kJ}$ at $x = 0$, decreases linearly through $0\text{ kJ}$ at $x = 20\text{ m}$, and ends at $-10\text{ kJ}$ at $x = 40\text{ m}$.
- Curve (ii) (dark red / maroon): stays at $0\text{ kJ}$ from $x = 0$ to $x = 20\text{ m}$, then rises with upward-curving (convex) shape through $+5\text{ kJ}$ at $x = 30\text{ m}$ to about $+20\text{ kJ}$ at $x = 40\text{ m}$.
- Curve (iii) (dark purple): starts at $0\text{ kJ}$ at $x = 0$, rises linearly to about $+10\text{ kJ}$ at $x = 20\text{ m}$, reaches a smooth maximum of about $11.25\text{ kJ}$ near $x = 25\text{ m}$, then falls to $0\text{ kJ}$ at $x = 40\text{ m}$.
- Curve (iv) (dark blue horizontal line): constant at $+10\text{ kJ}$ from $x = 0$ to $x = 40\text{ m}$.]

A bungee jumper is connected to a bridge by an elastic rope. The unstretched length of the rope is $l = 20\text{ m}$. The jumper lets herself fall from the bridge and is in free fall until she has fallen a distance $l$, after which the rope begins to stretch and slows the fall. Air resistance and friction can be ignored.

The figure shows different energies as a function of the fallen distance $x$ from the bridge (positive downward) from the start of the fall until the lowest point reached by the bungee jumper.

Which energies can the four curves (i), (ii), (iii), and (iv) represent?

- **A)** (i) represents gravitational potential energy
- **B)** (ii) represents gravitational potential energy
- **C)** (iii) represents gravitational potential energy
- **D)** (i) represents elastic potential energy
- **E)** (ii) represents elastic potential energy
- **F)** (iii) represents elastic potential energy
- **G)** (ii) represents kinetic energy
- **H)** (iii) represents kinetic energy
- **I)** (iv) represents kinetic energy
- **J)** (ii) represents total mechanical energy.
- **K)** (iii) represents total mechanical energy.
- **L)** (iv) represents total mechanical energy.
- **M)** Don't know.

**Correct answer:** A+E+H+L

**Solution:**

Only conservative forces are acting, so the mechanical energy is conserved (iv). The gravitational potential energy decreases linearly with the height (i). The elastic potential energy begins to increase when the elastic rope is being stretched (ii). The kinetic energy is always positive (iii).

The correct answers are A), E), H), L)

---

## Question 8

A skier moves with constant velocity down a hill with a constant inclination of $21.3\text{ degrees}$ relative to the horizontal. The skier's mass including skis and other equipment is $100.\text{ kg}$. The kinematic friction coefficient between snow and skis is $0.100$. The acceleration due to gravity can be set to $g = 9.81\text{ m/s}^2$.

What is the magnitude of the force $F_l$ exerted by air resistance on the skier?

- **A)** $F_l = 113.\text{ N}$
- **B)** $F_l = 118.\text{ N}$
- **C)** $F_l = 258.\text{ N}$
- **D)** $F_l = 265.\text{ N}$
- **E)** $F_l = 334.\text{ N}$
- **F)** $F_l = 345.\text{ N}$
- **G)** $F_l = 701.\text{ N}$
- **H)** $F_l = 723.\text{ N}$
- **I)** $F_l = 883.\text{ N}$
- **J)** $F_l = 903.\text{ N}$
- **K)** Don't know

**Correct answer:** D

**Solution:**

For constant speed, the net force must be zero. The forces on the skier in the direction of motion are the component of the gravitational force $F_g = mg\sin(\theta)$, the friction force (opposite to the direction of motion) $f = \mu_k N = \mu_k mg\cos(\theta)$ (where $N$ is the normal force from the hill), and $F_l$ (opposite to the direction of motion). Therefore $F_g - f - F_l = 0 \Rightarrow F_l = F_g - f = mg(\sin(\theta) - \mu_k \cos(\theta))$. If you calculate the numbers you find that D) is correct.

---

## Question 9

[Diagram: Two symmetric horizontal tabletops separated by a vertical gap in the centre. Both tabletop surfaces are labeled $\mu$ at their outer ends, and the solid supports beneath them are hatched. On the left surface rests a grey box labeled $M$; on the right surface rests an identical grey box labeled $M$. A small fixed pulley is mounted at the inner edge of each tabletop. A rope attaches horizontally to the right side of the left box, passes over the left fixed pulley, drops vertically into the gap, loops under a movable pulley hanging in the gap, rises back over the right fixed pulley, and attaches horizontally to the left side of the right box. Hanging from the axle of the movable pulley is a smaller grey box labeled $m$.]

Two identical boxes with mass $M = 10\text{ kg}$ are connected by massless and frictionless pulleys with a rope, on which hangs a mass $m = 2.0\text{ kg}$, as shown in the figure. The surface beneath the boxes is rough, with a kinetic friction coefficient $\mu$.

The boxes slide, and the mass moves downward at a constant velocity. What is the friction coefficient $\mu$?

- **A)** $10$
- **B)** $5.0$
- **C)** $1.4$
- **D)** $0.90$
- **E)** $0.50$
- **F)** $0.20$
- **G)** $0.10$
- **H)** Don't know

**Correct answer:** G

**Solution:**

If you apply symmetry and common sense, it should be clear that the acceleration of the mass in the vertical direction must be equal to the acceleration of each of the boxes in the horizontal direction. The speed is constant, so this acceleration is zero, and the net forces on the mass and the boxes must also be zero.
The sum of the forces in the horisontal direction on e.g. the left box is $f - \mu M g = 0$, where $f$ is the string force. For the mass the sum of the vertical forces is $mg - 2f = 0$. Therefore

$$
mg = 2f = 2\mu M g
$$

And thereby $\mu = \frac{mg}{2Mg} = \frac{m}{2M} = \frac{2\text{ kg}}{2\cdot 10\text{ kg}} = 0.10$. G) is correct.

---

## Question 10

A planetary scientist from DTU believes to have discovered a new planet in a distant planetary system. The planet has a mass $m = 5.97 \cdot 10^{24}\text{ kg}$ and is in a circular orbit around a star. The orbital period is $1039\text{ days}$.

The star has a mass $M = 2.43 \cdot 10^{29}\text{ kg}$.

What is the distance from the planet to the star?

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
- **K)** Don't know

**Correct answer:** H

**Solution:**

For a circular orbit, the orbital period is $T = \frac{2\pi r^{3/2}}{\sqrt{GM}}$, where $r$ is the distance to the centre of the orbit (here the centre of the star). The period is $T$ in SI-units

$$
T = 1039\text{ days} \cdot 24\frac{\text{hour}}{\text{day}} \cdot 60\frac{\text{min}}{\text{hour}} \cdot 60\frac{\text{s}}{\text{min}} = 8.98 \cdot 10^7\text{ s}
$$

And by isolating the radius one gets:

$$
r = \left(\frac{T\sqrt{GM}}{2\pi}\right)^{\frac{2}{3}} = \left(\frac{8.98 \cdot 10^7\text{ s} \sqrt{6.67 \cdot 10^{-11}\frac{\text{Nm}^2}{\text{kg}} \cdot 2.43 \cdot 10^{29}\text{ kg}}}{2\pi}\right)^{\frac{2}{3}} = 1.49 \cdot 10^8\text{ km}
$$

The size of the star's and the planet's radii is insignificant in comparison to this number, but in principle, it should be subtracted to get the distance to the surface of the planet.

H is correct.

---

## Question 11

A block with mass $m = 1.00\text{ kg}$ hangs on a rope, which is connected over a massless, frictionless pulley to the axis of a solid cylinder rolling on an inclined plane. The inclined plane forms an angle $\theta = 30^\circ$ with the horizontal. The cylinder has the same mass as the block and a radius $r = 8\text{ cm}$.

[Diagram: A black right-triangular inclined plane sloping up from lower left to upper right. A grey-blue solid circular cylinder rests on the sloped surface. A small circular pulley sits at the upper-right apex of the incline. A rope runs from the cylinder's axis, parallel to the incline, up over the pulley, and then hangs vertically down the right side of the incline to a blue square block.]

The block is now released from rest. What is the speed of the block when it has fallen a distance $d = 10\text{ cm}$?

- **A)** $0.42\ \frac{\text{m}}{\text{s}}$
- **B)** $0.57\ \frac{\text{m}}{\text{s}}$
- **C)** $0.63\ \frac{\text{m}}{\text{s}}$
- **D)** $0.68\ \frac{\text{m}}{\text{s}}$
- **E)** $0.71\ \frac{\text{m}}{\text{s}}$
- **F)** $0.77\ \frac{\text{m}}{\text{s}}$
- **G)** $0.81\ \frac{\text{m}}{\text{s}}$
- **H)** $1.26\ \frac{\text{m}}{\text{s}}$
- **I)** Don't know

**Correct answer:** C

**Solution:**

We apply conservation of mechanical energy and choose the zero point for the potential energy of the sub-systems cylinder (c) and block (k) at their starting point. For the cylinder, the geometrical relation also applies: $v_c = r\omega$ because there is rolling without sliding, and $v_c = v_k = v$.

After 10 cm they have this energy: $E = K_k + U_k + K_c + U_c = 0$ and $I = \frac{1}{2}mr^2$

$$
K_k = \frac{1}{2}mv^2 \qquad U_k = -mgd
$$

$$
K_c = \frac{1}{2}mv^2 + \frac{1}{2}I\omega^2 \qquad U_c = mgd\sin\theta
$$

This results in $v = \sqrt{\frac{4}{5}gd(1 - \sin\theta)} = 0.63\frac{\text{m}}{\text{s}}$. C) is correct.

---

## Question 12

[Diagram: Two coaxial horizontal disks stacked vertically. The lower disk (blue) is labeled $I_1$, with a vertical upward arrow along its central axis labeled $\omega_1$. Directly above it is an upper disk (orange) labeled $I_2$, not rotating, positioned to fall straight down onto the lower disk.]

A homogeneous disk with a moment of inertia, $I_1$, is placed on a horizontal, smooth surface. The disk rotates with an angular velocity, $\omega_1$.

Another disk with a moment of inertia, $I_2$, which is not rotating, falls onto the first disk. After a short period of time, the two disks rotate with the common angular velocity, $\omega_2 = \frac{3}{5}\omega_1$.

What is the moment of inertia, $I_2$?

- **A)** $I_2 = \frac{1}{2}I_1$
- **B)** $I_2 = \frac{1}{3}I_1$
- **C)** $I_2 = \frac{1}{4}I_1$
- **D)** $I_2 = \frac{2}{3}I_1$
- **E)** $I_2 = \frac{3}{4}I_1$
- **F)** $I_2 = \frac{2}{5}I_1$
- **G)** $I_2 = \frac{3}{5}I_1$
- **H)** $I_2 = \frac{4}{5}I_1$
- **I)** $I_2 = \frac{5}{3}I_1$
- **J)** Don't know

**Correct answer:** D

**Solution:**

There is no external torque, so therefore the angular momentum for the system is conserved. Before the collision, the angular momentum, $L = I\omega$, is

$$
L_{\text{before}} = I_1\omega_1 + I_2 \cdot 0 = I_1\omega_1
$$

After the collision $L_{\text{after}} = I_1\omega_2 + I_2\omega_2 = (I_1 + I_2)\omega_2 = (I_1 + I_2)\frac{3}{5}\omega_1$

Conservation of angular momentum gives, $L_{\text{before}} = L_{\text{after}}$, therefore

$$
I_1\omega_1 = (I_1 + I_2)\frac{3}{5}\omega_1
$$

Which gives $I_2 = \frac{2}{3}I_1$. The correct answer is D).

---

## Question 13

A water droplet weighing $8.0\text{ mg}$ falls from a cloud $1.0\text{ km}$ above and is slowed down by air friction. We assume a constant air resistance affecting the raindrop of $1.4 \cdot 10^{-4}\text{ N}$.

How much does the raindrop warm up due to friction?

- **A)** $0.5\text{ K}$
- **B)** $1.1\text{ K}$
- **C)** $2.9\text{ K}$
- **D)** $3.1\text{ K}$
- **E)** $3.4\text{ K}$
- **F)** $4.2\text{ K}$
- **G)** $6.3\text{ K}$
- **H)** $10.7\text{ K}$
- **I)** Don't know

**Correct answer:** F

**Solution:**

The performed work is force x distance, so

$$
W = F_{drag} * s = 1.4 * 10^{-4} * 1000 = 0.14\text{ J}
$$

The warm up is given by the heat capacity $W = Q = mc\Delta T$ and therefore

$$
\Delta T = \frac{Q}{mc} = \frac{0.14}{8 * 10^{-6} * 4186} = 4.2\text{ K}
$$

Answer F) is correct.

---

## Question 14

A cylinder with a piston is filled with an ideal gas at $20^\circ\text{C}$. You now slowly push the piston in, so the temperature of the gas does not change. In this process, $560\text{ J}$ of work is done on the gas.

What is the change in entropy of the gas in this process?

- **A)** $1.91\text{ J/K}$
- **B)** $-1.91\text{ J/K}$
- **C)** $8.6\text{ J/K}$
- **D)** $-8.6\text{ J/K}$
- **E)** $9.9\text{ J/K}$
- **F)** $-9.9\text{ J/K}$
- **G)** $28.0\text{ J/K}$
- **H)** $-28.0\text{ J/K}$
- **I)** Don't know

**Correct answer:** B

**Solution:**

There is no temperature change so the internal energy is constant so $\Delta U = 0$ and therefore $Q = W$. The change in entropy becomes

$$
\Delta S = \frac{\Delta Q}{T} = \frac{-560\text{ J}}{(20 + 273.15)\text{ K}} = -1.91\text{ J/K}
$$

Note that the change is negative because the work is done on the gas, so the work is negative.

Answer B) is correct.

---

## Question 15

A thermodynamic cycle proceeds as shown in the diagram to the right. The gas is a monoatomic ideal gas with $1.3\text{ mol}$. Process $cd$ is adiabatic, and process $da$ is isothermal.

[Diagram: A $p$-$V$ diagram with vertical axis labeled $p\ [\text{Pa}]$ and horizontal axis labeled $V\ [\text{m}^3]$; no numerical tick labels. Four state points are connected in a closed cycle $a \to b \to c \to d \to a$:
- $a$ at top-left (high $p$, small $V$); $ab$ runs straight down (constant volume, decreasing pressure) to $b$, which is at bottom-left, with a downward arrow on the segment.
- $bc$ runs horizontally to the right (constant pressure, increasing volume) to $c$ at bottom-right, with a rightward arrow on the segment.
- $cd$ runs up and to the left (compression) from $c$ to $d$, with a leftward-up arrow; $d$ is at an intermediate volume and intermediate pressure.
- $da$ runs up and to the left from $d$ back to $a$, with a slightly gentler slope than $cd$, with an arrow pointing toward $a$.]

During which processes is heat added/removed?

- **A)** For $ab$ is $Q > 0$.
- **B)** For $ab$ is $Q < 0$.
- **C)** For $bc$ is $Q > 0$.
- **D)** For $bc$ is $Q < 0$.
- **E)** For $cd$ is $Q > 0$.
- **F)** For $cd$ is $Q < 0$.
- **G)** For $da$ is $Q > 0$.
- **H)** For $da$ is $Q < 0$.
- **I)** Don't know

**Correct answer:** B+C+H

**Solution:**

The temperaturen decreases from $a$ to $b$, therefore heat is removed. From $b$ to $c$ the temperature increases, so heat is added. The process is adiabatic from $c$ to $d$, so no heat is added or removed, and from $d$ to $a$ the process is isotherm and heat is transferred.

Answer B), C) and H) are correct.

---

## Question 16. [Continuation of the previous question]

At point $a$, the volume is $V_a = 1.10\text{ L}$ and the temperature is $T_a = 77.0^\circ\text{C}$. At point $b$, the temperature is $T_b = 17.0^\circ\text{C}$, and at point $c$, $T_c = 62.0^\circ\text{C}$. What is the volume at point $c$?

- **A)** $1.38\text{ L}$
- **B)** $1.27\text{ L}$
- **C)** $3.95\text{ L}$
- **D)** $4.01\text{ L}$
- **E)** $5.17\text{ L}$
- **F)** $6.45\text{ L}$
- **G)** $7.30\text{ L}$
- **H)** $8.16\text{ L}$
- **I)** Don't know

**Correct answer:** B

**Solution:**

We know that $V_a = V_b$ and $p_b = p_c$. Therefore:

$$
p_b = \frac{nRT_b}{V_a}
$$

and

$$
V_c = \frac{nRT_c}{p_c} = \frac{nRT_c}{p_b} = \frac{nRT_c}{\frac{nRT_b}{V_a}} = V_a \frac{T_c}{T_b} = 1.27\text{ L}
$$

Answer B) is correct.

---

## Question 17. [Continuation of the previous question]

What is the volume at point $d$?

- **A)** $1.16\text{ L}$
- **B)** $2.27\text{ L}$
- **C)** $1.19\text{ L}$
- **D)** $2.36\text{ L}$
- **E)** $0.92\text{ L}$
- **F)** $1.14\text{ L}$
- **G)** $2.54\text{ L}$
- **H)** $1.23\text{ L}$
- **I)** $3.41\text{ L}$
- **J)** Don't know

**Correct answer:** C

**Solution:**

To find the point $d$ we need to match the adiabatic process $cd$ and the isothermal process $da$. We know from the adiabatic process that $T_c V_c^{\gamma-1} = T_d V_d^{\gamma-1}$ and from the isothermal process that $T_a = T_d$. We know that $\gamma = 1.666$. Therefore

$$
V_d = \left(\frac{T_c}{T_a} V_c^{\gamma-1}\right)^{\frac{1}{\gamma-1}} = 1.19\text{ L}
$$

Answer C) is correct.

---

## Question 18

[Diagram: A Cartesian $x$-$y$ coordinate system with the $x$-axis pointing right and the $y$-axis pointing up, centred at the origin. A shaded grey square of side $a$ is rotated $45^\circ$ (diamond orientation) so that its four corners lie on the axes at distance $a/\sqrt{2}$ from the origin. Four point charges sit at the corners:
- Charge `1` (red circle) on the negative $x$-axis, charge $q$, labeled $q$.
- Charge `2` (blue circle) on the positive $y$-axis, charge $-q$, labeled $-q$.
- Charge `3` (red circle) on the positive $x$-axis, charge $q$, labeled $q$.
- Charge `4` (blue circle) on the negative $y$-axis, charge $-q$, labeled $-q$.
Each side of the diamond is labeled $a$.]

Four equally large point charges are placed in the corners of a square in the $x$-$y$ plane, as shown in the figure. The two red point charges on the $x$-axis each have the positive charge $q$, and the two blue point charges on the $y$-axis each have the negative charge $-q$.

The zero value for the electrostatic potential energy is chosen to be infinitely far away.

Which of the following statements are correct:

- **A)** The electric field is zero in the point $(0,0)$
- **B)** The electric field is zero for all points at the $x$-axis
- **C)** The electric field is zero for all points at the $y$-axis
- **D)** The net electrostatic force on charge 1 is directed parallel to the $x$-axis (towards the right)
- **E)** The net electrostatic force on charge 2 is directed parallel to the $y$-axis (straight up)
- **F)** The potential energy of the charge configuration is positive
- **G)** The potential energy of the charge configuration is zero
- **H)** Don't know

**Correct answer:** A+D

**Solution:**

A is correct: The fields from 1 and 3 are equal and opposite at (0,0), similarly for 2 og 4.

B and C are wrong: for example in the point $\left(a/\sqrt{2}, 0\right)$, where charge 3 is placed, the field must be parallel with the x-axis and we find $E_x = E_{1,x} + E_{2,x} + E_{4,x} = \frac{q}{4\pi\epsilon_0}\left(-2\frac{1}{a^2}\cos 45 + \frac{1}{\left(\sqrt{2}a\right)^2}\right) = \frac{q}{4\pi\epsilon_0}\left(-2\frac{1}{a^2}\frac{1}{\sqrt{2}} + \frac{1}{\left(\sqrt{2}a\right)^2}\right) = \frac{q}{4\pi\epsilon_0}\left(-\frac{\sqrt{2}}{a^2} + \frac{1}{2a^2}\right) < 0 \neq 0$

For example in the point $\left(0, a/\sqrt{2}\right)$, where charge 2 is placed, the field must be parallel to the y-axis and we find $E_y = E_{1,y} + E_{3,y} + E_{4,y} = \frac{q}{4\pi\epsilon_0}\left(2\frac{1}{a^2}\cos 45 - \frac{1}{\left(\sqrt{2}a\right)^2}\right) = \frac{q}{4\pi\epsilon_0}\left(\frac{\sqrt{2}}{a^2} - \frac{1}{2a^2}\right) > 0 \neq 0$

D is correct and E is wrong. We know that $F = qE$ and from the above considerations we can deduce that the direction of the electric field at the positions of the point charges cause the electrostatic force on all point charges points towards origo.

Instead, you can calculate the Coulomb force.

F and G are wrong because

$$
U_{total} = \frac{q_1q_2}{4\pi\epsilon_0 r_{12}} + \frac{q_1q_3}{4\pi\epsilon_0 r_{13}} + \frac{q_1q_4}{4\pi\epsilon_0 r_{14}} + \frac{q_2q_3}{4\pi\epsilon_0 r_{23}} + \frac{q_2q_4}{4\pi\epsilon_0 r_{24}} + \frac{q_3q_4}{4\pi\epsilon_0 r_{34}} = -\frac{q^2}{4\pi\epsilon_0 a} + \frac{q^2}{4\pi\epsilon_0\sqrt{2}a} - \frac{q^2}{4\pi\epsilon_0 a} - \frac{q^2}{4\pi\epsilon_0 a} + \frac{q^2}{4\pi\epsilon_0\sqrt{2}a} - \frac{q^2}{4\pi\epsilon_0 a} = -\frac{q^2}{\pi\epsilon_0 a} + \frac{q^2}{2\pi\epsilon_0\sqrt{2}a} < 0
$$

---

## Question 19

In a square loop with side $a = 30.0\text{ cm}$ runs the current $i = 3.00\text{ A}$.

In a long straight wire runs the current $I = 7.00\text{ A}$.

The current loop is placed distance $h = 10.0\text{ cm}$ from the wire, as shown in the figure. The square loop is placed above the wire in the plane of the paper with two sides parallel to the wire and two sides perpendicular to the wire.

[Diagram: A long horizontal straight wire along the bottom of the figure carries current $I$ to the right (arrow labeled $I$ on the wire). Above it, in the plane of the paper, is a square current loop of side $a$ (dimension marked by a vertical double-headed arrow on the right side labeled $a$), with its bottom side parallel to the wire at vertical distance $h$ above the wire (marked by a vertical double-headed arrow labeled $h$). The loop's current $i$ circulates counterclockwise: leftward along the top side (arrow labeled $i$), downward on the left side, rightward along the bottom side, and upward on the right side.]

What is the net force on the current loop?

- **A)** $1.26 \cdot 10^{-5}\text{ N}$, down
- **B)** $1.89 \cdot 10^{-6}\text{ N}$, down
- **C)** $3.15 \cdot 10^{-6}\text{ N}$, down
- **D)** $9.45 \cdot 10^{-6}\text{ N}$, down
- **E)** $1.26 \cdot 10^{-5}\text{ N}$, up
- **F)** $1.89 \cdot 10^{-6}\text{ N}$, up
- **G)** $3.15 \cdot 10^{-6}\text{ N}$, up
- **H)** $9.45 \cdot 10^{-6}\text{ N}$, up
- **I)** Don't know

**Correct answer:** D

**Solution:**

The magnetic field from the current carrying wire is $B = \frac{\mu_0 I}{2\pi r}$. The $B$-field is directed out of the paper above the current loop. The magnetic force on the vertical sections of the loop are opposite (towards the left for the left section, and towards the right for the right section) and equal in magnitude, so there is no net force from those. The magnetic force on the lower section of the loop is directed downwards, while the force on the upper section is directed upwards and is smaller. The total downward force is:

$$
F = iaB(h) - iaB(h + a) = \frac{ia\mu_0 I}{2\pi h} - \frac{ia\mu_0 I}{2\pi(h+a)} = \frac{ia\mu_0 I}{2\pi}\left(\frac{1}{h} - \frac{1}{(h+a)}\right) = \frac{3.00\text{ A} \cdot 0.300\text{ m} \cdot 4\pi\cdot10^{-7}\frac{\text{Tm}}{\text{A}} \cdot 7.00\text{ A}}{2\pi}\left(\frac{1}{0.100\text{ m}} - \frac{1}{0.400\text{ m}}\right) = 9.45\cdot10^{-6}\text{N}
$$

Therefore answer D) is correct.

---

## Question 20

A Chlor-ion ($\text{Cl}^-$) moves with the speed $v = 2.76 \cdot 10^{4}\text{ m/s}$ into an area of $5\text{ cm} \times 10\text{ cm}$ with a homogenous magnetic field of $1\text{ T}$ directed perpendicular to the area as shown in the figure (the magnetic field points into the plane of the paper).

[Diagram: A vertical rectangular region, 5 cm wide (horizontal double-headed arrow labeled "5 cm" below it) and 10 cm tall, filled with a grid of blue crosses ($\times$) indicating a uniform magnetic field into the plane of the paper. A $\text{Cl}^-$ ion enters from the left edge at the vertical midpoint, moving horizontally to the right with velocity $\boldsymbol{v}$. Eight dashed candidate trajectories start from the entry point and exit at labeled points on the boundary: C, B and A are downward arcs exiting the left edge below the entry point at about 1 cm, 2 cm and 4 cm (radii about 0.5, 1.0 and 2.0 cm); D, E and F are upward arcs exiting the left edge above the entry point at about 1 cm, 2 cm and 4 cm (radii about 0.5, 1.0 and 2.0 cm); G is a wider upward arc exiting through the top edge near the upper-right corner; H is a straight horizontal line exiting at the midpoint of the right edge.]

The Chlor-ion has the charge $e = -1.602 \cdot 10^{-19}\text{ C}$ and the mass $35\text{ AMU}$. $1\text{ AMU} = 1.661 \cdot 10^{-27}\text{ kg}$.

At which point will the Chlor-ion leave the area again?

- **A)** In point A
- **B)** In point B
- **C)** In point C
- **D)** In point D
- **E)** In point E
- **F)** In point F
- **G)** In point G
- **H)** In point H
- **I)** Don't know

**Correct answer:** B

**Solution:**

The Chlor-ion performs a circular motion, clockwise, caused by the force $\boldsymbol{F} = q\boldsymbol{v} \times \boldsymbol{B}$, therefore the points A-C are possible exits. The radius of the motion is $R = \frac{mv}{eB} = \frac{35 \cdot 1.661 \cdot 10^{-27}\text{ kg} \cdot 2.76 \cdot 10^4\text{ m/s}}{1.602 \cdot 10^{-19}\text{C} \cdot 1\text{T}} = 100.15 \cdot 10^{-4}\text{m} = 1.00 \cdot 10^{-2}\text{m} = 1.00\text{ cm}$, and with the given size of the area with the B-field (5 cm $\times$ 10 cm), and the distance $2R$ from the starting position then the answer is B.

> **[Formula Verification Note]** The radius itself is correct: $R = \frac{mv}{|e|B} = \frac{35 \cdot 1.661\cdot10^{-27} \cdot 2.76\cdot10^{4}}{1.602\cdot10^{-19} \cdot 1} = 1.0016 \cdot 10^{-2}\text{ m}$. The intermediate value should read $100.16 \cdot 10^{-4}\text{ m}$, not $100.15 \cdot 10^{-4}\text{ m}$ (rounding slip). The rounded result $R = 1.00\text{ cm}$ and the answer B are unaffected.
