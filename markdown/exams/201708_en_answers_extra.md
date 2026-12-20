---
title: "Short Solutions to 10022 August 2017 Exam (Answers Extra)"
source: "Exams/201708 English - Answers extra.pdf"
category: "exams"
language: "en"
pages: 3
topics:
  - "1D Kinematics and Piecewise Constant Acceleration"
  - "Projectile Motion"
  - "Fluid Mechanics (Continuity Equation and Torricelli's Theorem)"
  - "Newton's Second Law and Uniform Circular Motion"
  - "Conservation of Momentum and Kinetic Energy"
  - "1D Elastic Collisions"
  - "Rotational Dynamics and Static Equilibrium"
  - "Thermodynamics (Ideal Gas Law, Thermodynamic Processes, Adiabatic Process, Carnot Efficiency)"
---

# Short Solutions to 10022 August 2017 Exam

> **[Curriculum Note]** Old exam set from the previous **Fysik 1 / Physics 1 course (10022 / 10018)**, **not 10060**. It is insufficient as 10060 exam preparation: **electromagnetism is not covered at all** (only mechanics and thermodynamics), and the curriculum differs in places (e.g. fluid mechanics). Use it for extra mechanics/thermo practice only — not as representative of 10060's scope or format.
>
> Course teacher's note (verbatim): *"This folder contains some selected old exam sets from the previous Fysik 1 courses. Note that these are not identical in curriculum to 10060. Most importantly, electromagnetism was not part of the curriculum, and so the sets only contains questions on mechanics and thermodynamics."*

## Exam Metadata

- **Title:** SHORT SOLUTIONS TO 10022 AUGUST 2017 EXAM
- **Course Code:** 10022 (DTU Physics exam archive for 10060)
- **Exam Date:** August 2017
- **Document Type:** Answer key with short worked solutions
- **Language:** English
- **Pages:** 3

---

## Answer Key Summary

| Problem | Answer |
| :--- | :--- |
| **1** | B |
| **2** | C+E |
| **3** | D |
| **4** | C |
| **5** | A |
| **6** | C+G |
| **7** | A+D+H+K *(Note: worked solution on page 2 states `A+D+H+L`)* |
| **8** | A |
| **9** | D |
| **10** | D |
| **11** | A |
| **12** | A |
| **13** | A |
| **14** | A+B |
| **15** | D |

---

## Worked Solutions

## Problem 1

Since there is piecewise constant acceleration, the first time interval must be twice as long as the second. Therefore, the car moves twice as far in the first time interval.

$$d = \frac{3}{2} \cdot \left( \frac{1}{2} a \left( \frac{2T}{3} \right)^2 \right) = \frac{1}{3} a T^2$$

The answer is **B**.

---

## Problem 2

C – The curves intersect at $t_0$; E – The average velocity is the same since they start at the same position and end at the same position. The correct answer is **C+E**.

---

## Problem 3

$h = \frac{1}{2} g t^2 \Rightarrow t = \sqrt{\frac{2h}{g}}$ and $L = vt = v\sqrt{\frac{2h}{g}}$, so **D** is the correct answer.

---

## Problem 4

**C** is correct.

---

## Problem 5

We must determine the height, $h_1$, of the water’s surface over the bottom of the container.

We can use the equation of continuity, because in equilibrium, an equal amount of water flows from the drain pipe into the water barrel (point 1) as flows out of the hole at the bottom of the barrel (point 2). We have the following

$$A_1 v_1 = A_2 v_2$$

We know $A_1 v_1 = 3.2 \cdot 10^{-4}\text{ m}^3/\text{s}$, and we also know $A_2 = \pi r^2 = 7.85 \cdot 10^{-5}\text{ m}^2$.

We can determine $v_2 = \frac{A_1 v_1}{A_2} = 4.07\text{ m/s}$.

Now, we can use Torricelli’s theorem to find the height $h_1$

$$v_2 = \sqrt{2gh} \leftrightarrow h_1 = \frac{v_2^2}{2g} = 0.84\text{ m}$$

The answer is **A**.

---

## Problem 6

The bead is affected by the gravitational force, an upwards normal force, and a normal force orthogonal to the container’s slanted sidewall. Write Newton’s second law in the vertical and horizontal directions. The acceleration is in the horizontal direction because there is uniform, circular motion. You can identify the correct equations from the two you have written up. The correct answer is **C+G**.

---

## Problem 7

**A+D+H+L** is correct. In both cases, the system is water/ground + swimmer/runner, and within the system, there is an overall conservation of momentum; The momentum before running/swimming is net zero, so therefore the water+swimmer and ground+runner have the same magnitude of momentum after initiation. For e.g. ground/runner, $m \ll M$, where $m$ is the runner’s mass and $M$ is the Earth’s mass. From conservation of momentum, $mu = Mv$, where

$$\frac{E_{\text{kin,runner}}}{E_{\text{kin,ground}}} = \frac{\frac{p_{\text{runner}}^2}{2m}}{\frac{p_{\text{ground}}^2}{2M}} = \frac{M}{m} \gg 1.$$

A similar argument can be made for the swimmer in the water.

> **[Formula Verification Note]** Internal discrepancy in the source PDF: the summary answer list on page 1 lists **A+D+H+K** for Problem 7, whereas the worked solution text on page 2 states **A+D+H+L** is correct. Both are preserved verbatim as printed in the original document.

---

## Problem 8

Conservation of energy in a 1D elastic collision can easily be expressed as

$$(u_A - u_B) = -(v_A - v_B) \quad (*)$$

i.e., $2u = -(v_A - v_B)$ and conservation of momentum is given by $mu - 4mu = mv_A + 4mv_B$, i.e. $-3u = v_A + 4v_B \quad (**)$. Solving $(*)$ and $(**)$ gives **A**.

---

## Problem 9

Potential energy is converted into rotational energy: $Mgh = \frac{1}{2} I_0 \omega^2$ from which we get $Mgh = \frac{1}{2} \cdot \frac{19}{27} M L^2 \omega^2$, so $\omega^2 = \frac{54}{19} \frac{gh}{L^2}$. N2 applied to the swing in its lowest position ($y$-axis vertically upwards): $M a_{cm} = F_l - Mg$, from which we get $M \frac{5}{6} L \omega^2 = F_l - Mg$, i.e.

$$F_l = Mg + \frac{5}{6} M L \frac{54}{19} \frac{gh}{L^2} = Mg \left( 1 + \frac{45}{19} \frac{h}{L} \right).$$

The correct answer is **D**.

---

## Problem 10

The correct answer is **D**. Use RN2 and choose the rotational axis going through A:

$$\sum \tau = \tau_g + \tau_F = -\frac{1}{2} L mg \sin\theta + FL \cos\theta = 0 \Rightarrow F = \frac{1}{2} mg \tan\theta.$$

---

## Problem 11

The correct answer is **Figure A**. The angular acceleration is initially positive because of the definition of $\theta$ and the acceleration is zero at $\theta = \pi$, i.e., the point where the CM is below the bearing point.

---

## Problem 12

From the information that $T_b = T_c$ and $T_d \neq T_a$, the two processes must be isothermal and adiabatic, respectfully. Therefore, the correct answer is **A**.

---

## Problem 13

Now, we know how many moles the gas contains, and what the temperature is at point $b$. (and therefore also at point $c$) and what the volume is at point $c$. The pressure at $c$ can now be calculated using the ideal gas law:

$$p_c = \frac{n R T_c}{V_c} = \frac{1.5 \cdot 8.31 \cdot (120 + 273.15)}{2.5 / 1000} = 1.96 \cdot 10^6\text{ Pa}.$$

The correct answer is **A**.

---

## Problem 14

Heat is added along the isobar – we increase the volume without changing the pressure, and that requires additional energy. Along the isothermal heat is also added (which is converted to work). Finally, heat is released along the isochoric, but we are asked to identify the process where heat is added, so this is an incorrect choice. $Q = 0$ along the adiabatic. The correct answers are therefore **A+B**.

---

## Problem 15

We know the temperature at point $b$, where it is $393.15\text{ K}$. At point $c$, the temperature is the same as $b$. The temperature in $a$ and $d$ must be found in order to find the minimum and maximum temperature.

We are given that the volume at point $a$ is $1\text{ L}$, and at $b$ it is $1.5\text{ L}$. The pressure at point $a$ is the same as at point $b$, where it is

$$p_b = \frac{nRT}{V} = \frac{1.5 \cdot 8.31 \cdot (120 + 273.15)}{1.5 / 1000} = 3.26 \cdot 10^6\text{ Pa}.$$

The temperature at point $a$ must therefore be

$$T_a = \frac{p_b V_a}{nR} = \frac{3.26 \cdot 10^6 \cdot \frac{1}{1000}}{1.5 \cdot 8.31} = 262.1\text{ K}$$

We must now determine the temperature at point $d$. The process $d \rightarrow a$ is adiabatic, and we are informed that the gas is monoatomic, which means that $\gamma = \frac{5}{3}$. At point $d$, we have the same volume as in point $c$, i.e. $2.5\text{ L}$. We can use the adiabatic relationship, $T V^{\gamma - 1} = \text{const}$ to find the temperature in $d$,

$$T_d = \frac{T_a V_a^{\gamma - 1}}{V_d^{\gamma - 1}} = \frac{262.1 \cdot \left( \frac{1}{1000} \right)^{\frac{5}{3} - 1}}{\left( \frac{2.5}{1000} \right)^{\frac{5}{3} - 1}} = 142.29\text{ K}$$

You can see from the $pV$-diagram that the temperature in point $d$ must always be lower than at point $a$, as these are connected via an adiabatic. It was therefore not necessary to calculate $T_a$. With these two reservoirs available, we could, using a Carnot engine, have achieved an efficiency of

$$\epsilon = 1 - \frac{T_d}{T_b} = 1 - \frac{142.29}{393.15} = 0.64.$$

The correct answer is **D**.

> **[Formula Verification Note]** Numerical rounding check: evaluating $p_b = \frac{1.5 \cdot 8.31 \cdot (120 + 273.15)}{1.5 / 1000}$ gives $3.267 \times 10^6\text{ Pa} \approx 3.27 \times 10^6\text{ Pa}$ (truncated to $3.26 \cdot 10^6\text{ Pa}$ in the printed solution). Using the exact unrounded $p_b$ (or directly $T_a = T_b \frac{V_a}{V_b} = 393.15 \cdot \frac{1}{1.5}$) yields $T_a = 262.1\text{ K}$, $T_d = 142.29\text{ K}$, and $\epsilon = 0.64$ as printed.
