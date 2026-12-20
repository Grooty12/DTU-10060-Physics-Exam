---
title: "Answers and Solutions to Physics 1 10022 Exam May 2017 (Extra)"
source: "Exams/201705 English - Answers extra.pdf"
category: "exams"
language: "en"
pages: 4
topics:
  - "Kinematics"
  - "Gravitation"
  - "Newton's Laws and Friction"
  - "Circular Motion and Conical Pendulum"
  - "Linear Momentum and Collisions"
  - "Moment of Inertia and Parallel Axis Theorem"
  - "Physical Pendulum"
  - "Angular Momentum and Rotational Dynamics"
  - "Heat Conduction and Latent Heat"
  - "Ideal Gas and First Law of Thermodynamics"
  - "Otto Cycle and Entropy"
---

# ANSWERS AND SOLUTIONS TO PHYSICS 1 10022 EXAM MAY 2017

> **[Curriculum Note]** Old exam set from the previous **Fysik 1 / Physics 1 course (10022 / 10018)**, **not 10060**. It is insufficient as 10060 exam preparation: **electromagnetism is not covered at all** (only mechanics and thermodynamics), and the curriculum differs in places (e.g. fluid mechanics). Use it for extra mechanics/thermo practice only — not as representative of 10060's scope or format.
>
> Course teacher's note (verbatim): *"This folder contains some selected old exam sets from the previous Fysik 1 courses. Note that these are not identical in curriculum to 10060. Most importantly, electromagnetism was not part of the curriculum, and so the sets only contains questions on mechanics and thermodynamics."*

## Exam Metadata

- **Course:** Physics 1 (10022)
- **Exam Date:** May 2017
- **Document Type:** Answer Key and Short Solutions
- **Pages:** 4

---

## Answer Key Summary

| Problem | Correct Answer |
| :---: | :---: |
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

*(Page 1 note: "Solutions on the next page $\downarrow$")*

---

# SHORT SOLUTIONS TO 10022 EXAM MAY

## Problem 1

**Correct Answer:** B

The correct answer is Figure B. The acceleration must be initially positive and become negative after $\sim 0.2\text{ s}$. It can therefore be either A or B. In Figure A, the acceleration is positive until a time of $\sim 1.0\text{ s}$, while in Figure B it is positive until $\sim 0.2\text{ s}$. You can also follow the other extrema in the figure and reach the same conclusion.

## Problem 2

**Correct Answer:** B

You can draw different graphs of $v(t)$ and extract the answer. It is not valid for arbitrary motion, but it is valid of motion with constant acceleration and for some motion with non-constant acceleration. The answer is B.

## Problem 3

**Correct Answer:** B

First, we must determine the gravitational acceleration on the planet's surface. We can do this using motion in one dimension with constant acceleration,

$$
x = x_0 + v_0 t + \frac{1}{2} a_x t^2
$$

We have $x_0 = 1.8\text{ m}$, $v_0 = 0\text{ m/s}$, and $x = 0\text{ m}$. From this, we get a constant acceleration of

$$
a_x = \frac{2(x - x_0)}{t^2} = 4.75\text{ m/s}^2
$$

This acceleration is the gravitational acceleration of the planet, $a_x = g$. We can now calculate the radius of the planet with $g = \frac{GM_P}{R_P^2}$, giving $R_P = \sqrt{\frac{GM_P}{g}} = 3.87 \cdot 10^6\text{ m}$. The answer is B.

> **[Formula Verification Note]** With $x_0 = 1.8\text{ m}$ and $x = 0\text{ m}$ (upward positive $x$-axis), $a_x = \frac{2(x - x_0)}{t^2}$ yields a negative value, $a_x = -g = -4.75\text{ m/s}^2$, so the magnitude of the surface gravitational acceleration is $g = |a_x| = \frac{2(x_0 - x)}{t^2} = 4.75\text{ m/s}^2$. The resulting planet radius $R_P = \sqrt{\frac{GM_P}{g}} = 3.87 \cdot 10^6\text{ m}$ is unaffected.

## Problem 4

**Correct Answer:** D

The horizontal component of the force is $90.9\text{ N}$. The normal force on the first box, $n_1 + F\sin\theta - mg = 0$, so $n_1 = mg - F\sin\theta = 143.5\text{ N}$.

The rest of the boxes have normal force $196\text{ N}$. The net force of friction on $n$ boxes that are being pulled is $0.1 \cdot ((n - 1) \cdot 196 + 143.5)$. For $n = 1$ we get $14.3\text{ N}$. For $n = 2$ it is $33.95\text{ N}$. For $n = 3$ it is $53.55\text{ N}$. For $n = 4$ it is $73.17\text{ N}$. For $n = 5$ it is $92.75\text{ N}$. Four boxes can be pulled with the given force. The correct answer is D.

## Problem 5

**Correct Answer:** C

We have a conical pendulum (circular motion). Use the standard method. The coordinate system has horizontal $x$-axis towards the center and vertical $y$-axis upwards.

$\text{N2}(y)$: $0 = mg - T\cos\theta$, $\text{N2}(x)$: $\frac{mv^2}{R} = T\sin\theta$. Isolate for tension in $\text{N2}(x)$ and insert into $\text{N2}(y)$. After simplifying: $g\tan\theta = \frac{v^2}{R} = \frac{v^2}{L\sin\theta}$. Inserting numbers and solving with respect to $\theta$ gives C. It is even easier to see that $\text{N2}(y)$ gives the angle directly, as the value of tension is known. $mg = T\cos\theta$, so $\theta = \arccos\left(\frac{mg}{T}\right)$.

## Problem 6

**Correct Answer:** A+E

The force from the spring affects each mass with equal magnitude, so they receive the same momentum (with opposite sign). With equal magnitude of force, but different masses, the small mass will move further than the large mass. Since the two masses are affected by the same magnitude of force, and the small mass moves further, and it will receive more kinetic energy. The correct answer is A+E.

## Problem 7

**Correct Answer:** B

Use conservation of momentum: $mu - 4mu = 5mv$, so $v = -\frac{3}{5}u$. The kinetic energy before the collision: $\frac{1}{2}mu^2 + \frac{1}{2}4mu^2 = \frac{5}{2}mu^2$. The kinetic energy after the collision: $\frac{1}{2}(5m)\left(\frac{3}{5}u\right)^2 = \frac{5}{2}m\frac{9}{25}u^2$, from which we get $\frac{E_{\text{kin,after}}}{E_{\text{kin,before}}} = \frac{9}{25}$. The correct answer is B.

## Problem 8

**Correct Answer:** C

Use the parallel axis theorem for both rods: $I = \frac{1}{12}mL^2 + m\left(\frac{L}{2}\right)^2 + \frac{1}{12}mL^2 + mL^2 = mL^2\left(\frac{1}{12} + \frac{1}{4} + \frac{1}{12} + 1\right) = \frac{17}{12}mL^2$. The correct answer is C.

## Problem 9

**Correct Answer:** B

B is correct. Use $T = 2\pi\sqrt{\frac{I}{2mgr_{CM}}}$ and find the distance $r_{CM}$ from the hanging point A to the center of mass (CM) of the system using $2mr_{CM} = m\frac{L}{2} + mL \Rightarrow r_{CM} = \frac{3}{4}L$. The moment of inertia is found from the previous question, $I = \frac{17}{12}mL^2$.

## Problem 10

**Correct Answer:** B

B is the correct answer. Use conservation of angular momentum and notice that kinetic energy is not conserved, as the collision is completely inelastic. Furthermore, there is no torque on the cylinder right after the collision, as this is assumed to be short. There is also no angle between the vertical and the displacement between the center of the cylinder and the bullet.

$$
L_{\text{before}} = L_{\text{after}} \Rightarrow m_2 v R = I\omega_0 = \left(\frac{1}{2}m_1 R^2 + m_2 R^2\right)\omega_0 \Rightarrow v = \frac{\omega_0 R\left(\frac{1}{2}m_1 + m_2\right)}{m_2}.
$$

## Problem 11

**Correct Answer:** C

The correct answer is C. Use conservation of energy *after* the collision. We have $\Delta K = -\Delta U \Rightarrow K_1 = U_2$ since $K_2 = 0$ and $U_1 = 0$ (define the zero of the potential energy). The kinetic energy at the start becomes $K_1 = \frac{1}{2}I\omega_0^2$ and the potential energy at the end $U_2 = m_2 g T (1 - \cos\theta)$. Now, we have $\cos\theta = 1 - \frac{I\omega_0^2}{2m_2 g R} = 1 - \frac{\omega_0^2 R\left(\frac{1}{2}m_1 + m_2\right)}{2m_2 g}$ and values can be inserted.

> **[Formula Verification Note]** In the original solution, $U_2 = m_2 g T (1 - \cos\theta)$ contains a typographical error: $T$ should be $R$ (the radius of the cylinder), i.e., $U_2 = m_2 g R (1 - \cos\theta)$. The subsequent equation in the solution correctly uses $R$: $\cos\theta = 1 - \frac{I\omega_0^2}{2m_2 g R} = 1 - \frac{\omega_0^2 R\left(\frac{1}{2}m_1 + m_2\right)}{2m_2 g}$.

## Problem 12

**Correct Answer:** A

Use RN2 about an axis of rotation going through the center of the cylinder. Only one force contributes to the torque about the axis, namely the gravitational force on the bullet. We get $\sum\tau = -m_2 g R \sin\theta = I\alpha_{\max} \Rightarrow \alpha_{\max} = -\frac{m_2 g R \sin\theta}{I} = -\frac{m_2 g R \sin\theta}{\frac{1}{2}m_2 R^2 + m_1 R^2} = -\frac{m_2 g \sin\theta}{R\left(\frac{1}{2}m_2 + m_1\right)}$. The correct answer is A.

> **[Formula Verification Note]** In the original solution, $m_1$ and $m_2$ are inadvertently swapped in the denominator for the moment of inertia $I$. Consistent with Problems 10 and 11 (where $m_1$ is the mass of the solid cylinder and $m_2$ is the mass of the bullet on its rim at radius $R$), the total moment of inertia about the central axis is $I = \frac{1}{2}m_1 R^2 + m_2 R^2$, giving:
> $$\alpha_{\max} = -\frac{m_2 g R \sin\theta}{\frac{1}{2}m_1 R^2 + m_2 R^2} = -\frac{m_2 g \sin\theta}{R\left(\frac{1}{2}m_1 + m_2\right)}.$$

## Problem 13

**Correct Answer:** D

First, find the temperature of the junction between the aluminium (2) and the copper (1): $P = \frac{k_1 A(T - T_1)}{L_1} = \frac{k_2 A(T_2 - T)}{L_2}$, which gives $T = 146.2\text{ K}$. Then determine $P = \frac{k_1 A(T - T_1)}{L_1} = 33.4\text{ W}$. The evaporated amount is found from $Q = Pt = m_v L_v$, so $m_v = \frac{Pt}{L_v} = 0.010\text{ kg} = 10\text{ g}$. The correct answer is D.

## Problem 14

**Correct Answer:** A+B+D+G

The work done is the area under the $(V, p)$-curve. In total, this gives $W = \frac{5}{2} p_1 V_1$, so A is a correct statement. The temperature right after the isobaric process is found using the ideal gas law: $p_1 2V_1 = nRT$, from which we see that B is a correct statement. The same method reveals that C is not correct, but D is correct. E is an incorrect statement, because we have an ideal gas and its internal energy (and $Q = 0$, so it is the temperature of the gas) only depends on the gas' state. The heat added during the isobaric process using the 1st law: $\Delta E_i = Q - W$, where $W$ for the isobaric process is $p_1 V_1$ and $\Delta E_i = \frac{5}{2} nR\Delta T = \frac{5}{2} nR \left(\frac{2p_1 V_1}{nR} - \frac{p_1 V_1}{nR}\right) = \frac{5}{2} p_1 V_1$, so $Q = W + \Delta E_i = \frac{7}{2} p_1 V_1$. F is therefore incorrect, but G is a correct statement. The combined, correct answer to the entire question is A+B+D+G.

## Problem 15

**Correct Answer:** A+B+E+H

A+B+E+H is the combined, correct answer. The reason is as follows: Notice first what is on the axis of the figure: entropy on the $y$-axis and temperature on the $x$-axis, and we have an *Otto cycle (heat engine)*. In an adiabatic process $Q = 0$, so the change in entropy is zero and as the temperature rises, we must have an adiabatic compression in the Otto-cycle. The statement A is correct. The isochoric process is the next step in the Otto-cycle, so B is also correct. C is incorrect, as we now have an adiabatic expansion of the gas. D is also incorrect (it must be isochoric). We have almost already inferred that E must be correct (the temperature rises during adiabatic compression and falls in adiabatic expansion). F is wrong since we have isochoric heating. G is also incorrect; it is the adiabatic expansion. Finally, it is correct that during isochoric cooling, heat is given off.
