---
title: "Formula Booklet — 10060 Physics (Polytechnical Foundation)"
source: "Exams/Physics (PF) Formula Booklet.docx"
category: "reference"
language: "en"
pages: 63
topics:
  - "Linear Kinematics"
  - "Projectile Motion"
  - "Circular Motion"
  - "Forces and Newton's Laws"
  - "Work and Energy"
  - "Momentum and Collisions"
  - "Rotational Kinematics and Dynamics"
  - "Uncertainty and Error Propagation"
  - "Thermodynamics"
  - "Kinetic Theory of Gases"
  - "Heat Engines and Entropy"
  - "Gravitation and Kepler's Laws"
  - "Electricity and Magnetism"
  - "Electromagnetic Induction"
  - "Physics Fundamentals and SI Units"
---

# Formula Booklet — 10060 Physics (Polytechnical Foundation)

- **Institution:** Technical University of Denmark (DTU), in collaboration with IDA (The Danish Society of Engineers)
- **Authors:** Olivia Linnea Rygaard-Hjalsted (s230488), Jeppe Happy Hoffmann (s234462)
- **Concept by:** August Tambour Petersen (s235136)

[Diagram: Cover illustration showing a free-body diagram of a rectangular block resting on an inclined plane at angle $\theta$ above the horizontal. Three red force vectors originate from the block's center of mass: gravitational force $mg$ pointing vertically downward, normal force $N$ pointing perpendicular and upward from the inclined surface, and friction force $f$ pointing upward along the incline parallel to the surface.]

---

# 1. Linear Kinematics: Motion in 1-D and 2-D

In this section, the motion of objects is always at constant acceleration.

### Overview of notation and units

| Parameter | Notation | SI-unit | Parameter | Notation | SI-unit |
| :--- | :---: | :---: | :--- | :---: | :---: |
| Position | $x$ | $\text{m}$ | Initial velocity in $x$-direction | $v_{0x}$ | $\text{m/s}$ |
| Initial position | $x_0$ | $\text{m}$ | Initial velocity in $y$-direction | $v_{0y}$ | $\text{m/s}$ |
| Displacement | $\Delta x$ | $\text{m}$ | Speed | $|v|$ | $\text{m/s}$ |
| Velocity | $v$ | $\text{m/s}$ | Acceleration | $a$ | $\text{m/s}^2$ |
| Initial velocity | $v_0$ | $\text{m/s}$ | Centripetal acceleration | $a_c$ | $\text{m/s}^2$ |
| Average velocity | $\bar{v}$ | $\text{m/s}$ | Tangential acceleration | $a_t$ | $\text{m/s}^2$ |
| Angular velocity | $\omega$ | $\text{s}^{-1}$ | Angular acceleration | $\alpha$ | $\text{s}^{-2}$ |

## Motion in a Straight Line

### Velocity

Is the rate at which the position changes – i.e. the derivative of position with respect to time:

$$
v = \frac{dx}{dt}
$$

### Displacement as integral of velocity

$$
\Delta x = \int_{t_1}^{t_2} v(t)\,dt
$$

Using average velocity, $\bar{v}$, this is simplified to:

$$
\Delta x = \bar{v}t
$$

### Acceleration

Is the rate at which the velocity changes – i.e. the derivative of velocity with respect to time:

$$
a = \frac{dv}{dt}
$$

### Position from average velocity

$$
x(t) = x_0 + \bar{v}t
$$

where:

$$
\bar{v} = \frac{v_0 + v(t)}{2}
$$

### Position from initial velocity and acceleration

$$
x(t) = x_0 + v_0 t + \frac{1}{2}at^2
$$

### Velocity from acceleration

$$
v(t) = v_0 + at
$$

### Velocity from acceleration and displacement (time-independent)

$$
v^2 = v_0^2 + 2a(x - x_0)
$$

This formula is very useful when the elapsed time is not known!

Note that: $x - x_0 = \Delta x$ is the displacement of the object in motion.

## Projectile Motion Kinematic Equations

Projectile motion describes the 2-D motion of objects launched into the air, where the only force considered is gravity. Air resistance is neglected. Hence, the motion in the $x$-direction occurs at constant velocity ($a = 0$), while the motion in the $y$-direction occurs at constant acceleration ($a = -g$).

As a result, the height of an object in projectile motion is a parabola with respect to time (and also with respect to distance).

### Horizontal position from initial velocity

$$
x(t) = x_0 + v_{0x}t
$$

### Vertical position from gravitational acceleration and initial velocity

$$
y(t) = y_0 + v_0 t - \frac{1}{2}gt^2
$$

> **[Formula Verification Note]** The source booklet omits the $y$-subscript on the initial velocity term here. For 2-D projectile motion, the vertical position uses the initial vertical velocity component $v_{0y}$:
> $$y(t) = y_0 + v_{0y}t - \frac{1}{2}gt^2$$

### Time of flight (elapsed time in air)

The elapsed time in air when an object follows projectile motion and lands at $y = 0$:

$$
t = \frac{v_{0y} + \sqrt{v_{0y}^2 + 2gy_0}}{g}
$$

### Maximal height

$$
h = y_0 + \frac{v_{0y}^2}{2g} = y_0 + \frac{v_0^2 \sin^2(\alpha_0)}{2g}
$$

### Reach

$$
R = \frac{2v_{0x}v_{0y}}{g} = \frac{v_0^2 \sin(2\alpha_0)}{g}
$$

where $a_0$ is the initial angle the projectile motion makes with the horizontal axis.

> **[Formula Verification Note]** The symbol $a_0$ in the explanatory sentence is a typographical error in the source booklet for the launch angle $\alpha_0$ appearing in the equations above.

This "reach" formula describes the horizontal displacement during projectile motion. It only applies if the object starts and ends its motion at the same (vertical) height.

## (Uniform) Circular Motion

Circular motion occurs when an object moves along a circular path. What is meant by circular motion being uniform is that the speed (the magnitude of the velocity) is constant.

### Centripetal acceleration

$$
a_c = \frac{v^2}{R}
$$

where $R$ is the radius of the circular path being followed and $a_c$ is the acceleration in the direction of the center of the curvature.

### Tangential acceleration

$$
a_t = \frac{d|\vec{v}|}{dt}
$$

### Total velocity

The total velocity is the vector sum of the centripetal and tangential acceleration:

$$
\vec{a} = \vec{a}_c + \vec{a}_t
$$

As given by the properties of vector addition, the magnitude of the total acceleration is:

$$
a = \sqrt{a_c^2 + a_t^2}
$$

> **[Formula Verification Note]** The heading "Total velocity" and the phrase "total velocity" in the first sentence are typographical errors in the source booklet; the equations describe the **total acceleration** $\vec{a} = \vec{a}_c + \vec{a}_t$.

### Angular velocity

Velocities along curved paths can be expressed by the rate at which the moving object is turning through the curve (the rate of change of its angle relative to the center):

$$
\omega = \frac{d\theta}{dt}
$$

Angular velocity is related to velocity by:

$$
v = \omega R \iff \omega = \frac{v}{R}
$$

### Period of rotation

The time required (in $\text{s}$) to complete a rotation of $2\pi$ radians:

$$
T = \frac{2\pi}{\omega}
$$

### Angular acceleration

Accelerations along curved paths can be expressed by the rate of change in the object's angular velocity (the rate of change of its angle relative to the center):

$$
\alpha = \frac{d\omega}{dt}
$$

Angular acceleration is related to tangential acceleration by:

$$
a_t = \alpha R \iff \alpha = \frac{a_t}{R}
$$

---

# 2. Forces and Newton's Laws

## Newton's Laws

### Newton's first law (N1)

If the net external force on an object is zero ($\vec{F}_{\text{net}} = 0$), then either:

- the object remains at rest (if it starts at rest)
- the object continues to move at constant velocity

I.e. velocity is constant and unchanged when $\vec{F}_{\text{net}} = 0$.

### Newton's second law (N2)

An object that is acted on by external net forces ($\vec{F}_{\text{net}} \neq 0$) will accelerate in the direction of the net force. The magnitude of the acceleration is directly proportional to the magnitude of $\vec{F}_{\text{net}}$ and inversely proportional to the mass of the object:

$$
\vec{a} = \frac{\vec{F}_{\text{net}}}{m}
$$

This is equivalent to:

$$
\vec{F}_{\text{net}} = m\vec{a}
$$

I.e. the greater the force, the greater the acceleration. Heavier objects need greater forces to obtain the same acceleration as lighter objects.

These equations are often used in a scalar form (so $F_{\text{net}}$ and $a$ instead of $\vec{F}_{\text{net}}$ and $\vec{a}$), when the direction of the force/acceleration are not relevant.

Newton's second law can be written using momentum:

$$
F_{\text{net}} = \frac{dp}{dt}
$$

where $p = mv$ is the object's momentum.

### Newton's third law (N3)

When an object exerts a force on a second object, the first object experiences a force of equal magnitude and opposite direction to the force it exerts. So, the force object A exerts on object B must be equal and opposite to the force that object B exerts on object A:

$$
\vec{F}_{AB} = -\vec{F}_{BA}
$$

## Common Forces

### Gravity

For objects near the Earth, gravity pulls objects towards the surface of the Earth. The force of gravity scales with mass:

$$
F_g = -mg
$$

While the mass of an object is constant, the weight of an object is defined as the force of gravity it experiences:

$$
w = mg
$$

### Normal force

The normal force prevents objects from falling through surfaces. It is called "normal" because it always works perpendicular to the surface ("normal" means perpendicular). Its magnitude and direction are found using N3, i.e. what is required by the given set-up.

Typically, the normal force is equal and opposite to the component of weight perpendicular to the surface:

$$
N = mg\cos(\theta)
$$

where $\theta$ is the angle between the force of gravity and the perpendicular to the surface, $\theta = 0$ for horizontal surfaces.

### Tension

Tension is a force along the length of a flexible connector, e.g. a rope or cable. Tension is always parallel to the connector and exerts a pull. The magnitude and direction are found using N3 (or otherwise balancing the forces in the set-up).

An extended rope holding a mass $m$ stationary in the air will have a uniform tension throughout given by:

$$
T = w = mg
$$

### Static friction

Acts on stationary objects by counteracting net pulling forces parallel to the surface to prevent the object from moving. Static friction exerts the required force, unless the pulling force exceeds the maximal static frictional force:

$$
f_s \le \mu_s N
$$

- $\mu_s$ is the coefficient of static friction
- $N$ is the magnitude of the normal force

### Kinetic friction

Acts on objects in motion relative to each other in the direction opposite to motion. Kinetic friction is independent of the movement velocity, but scales with the normal force:

$$
f_k = \mu_k N
$$

- $\mu_k$ is the coefficient of kinetic friction
- $N$ is the magnitude of the normal force

### Spring force

The spring force restores a spring from enforced deformation by moving the free end(s) of the spring towards its equilibrium position(s). The spring force depends on the stiffness of the spring, as represented in the spring constant, $k$:

$$
F_s = -k(x - x_0)
$$

- $k$ is the spring constant
- $x_0$ is the equilibrium position

### Centripetal force

A centripetal force is any net force that causes uniform circular motion (e.g. a rope on a tether ball). The centripetal force "required" by a certain uniform circular motion points towards center and is found by N2:

$$
F_c = ma_c = m\frac{v^2}{R}
$$

Using angular velocity ($v^2 = \omega^2 / R^2$):

$$
F_c = mR\omega^2
$$

> **[Formula Verification Note]** The parenthetical relation in the source booklet contains a typographical error: since $v = \omega R$, squaring gives $v^2 = \omega^2 R^2$ (not $\omega^2 / R^2$). Substituting $v^2 = \omega^2 R^2$ into $F_c = m v^2 / R$ yields the correct final formula $F_c = mR\omega^2$.

---

# 3. Work and Energy

## Definition of Work

Work is done on an object when it is displaced from one position to another due to a force acting on it. Essentially, work is the integral of the force with respect to displacement along the path of displacement.

$$
W_{AB} = \int_{\text{path } AB} \vec{F} \cdot d\vec{r}
$$

The work done by a force that is constant in magnitude and direction is simply the product of the force component parallel to the direction of movement and the displacement:

$$
W_{AB} = \vec{F} \cdot \vec{d} = Fd\cos(\theta)
$$

where:

- $\theta$ is the angle between the force and the direction of movement
- $\vec{d}$ is the vector describing the displacement

### Sign of work

Work is:

- positive when the force generally acts in the direction of movement (e.g. rope pulling box)
- negative when the force generally acts against the direction of movement (e.g. kinetic friction)
- zero when the force is perpendicular to the direction of movement (e.g. gravity during horizontal movement)

### Unit of work

Work is the product of (parallel) force and displacement, hence has units of Newtons times meters, which is equal to joule. I.e. work has energy units:

$$
[W] = \text{N}\cdot\text{m} = \text{J}
$$

### Work done by gravity

The product of the force of gravity and the net displacement in the negative $y$-direction (towards the surface of the Earth). The work done by gravity is independent of path.

$$
W_g = -mg\Delta y
$$

### Work done by spring

Using the spring force $F_s = -kx$, the work done by the spring during a displacement is:

$$
W_s = \int_{x_1}^{x_2} F_s\,dx = -k\int_{x_1}^{x_2} x\,dx = -k\left[\frac{1}{2}x^2\right]_{x_1}^{x_2}
$$

Hence:

$$
W_s = -\frac{1}{2}k(x_2^2 - x_1^2)
$$

## Kinetic Energy

The kinetic energy of a particle from its velocity:

$$
K = \frac{1}{2}mv^2
$$

Equivalently, from its impulse:

$$
K = \frac{p^2}{2m}
$$

> **[Formula Verification Note]** In English physics terminology, $p = mv$ is the **momentum** (the source says "impulse" due to the Danish cognate *impuls* = momentum). The formula $K = \frac{p^2}{2m}$ is exact.

## Work-Energy Theorem

The net work done on a particle is equal to the change in the particle's kinetic energy:

$$
W_{\text{net}} = \Delta K
$$

## Power

Power is the rate of work being done:

$$
P = \frac{dW}{dt}
$$

### Unit of power

Power is work divided by time, hence it has units of joule/second, which is watts:

$$
[P] = \frac{\text{J}}{\text{s}} = \text{W}
$$

### Work as the integral of power with respect to time

$$
W = \int P\,dt
$$

### Power from force and velocity

Using the definition of work, power may be expressed from force and velocity:

$$
P = \frac{dW}{dt} = \frac{\vec{F}\cdot\vec{r}}{dt} = \vec{F}\cdot\left(\frac{d\vec{r}}{dt}\right)
$$

$$
\implies P = \vec{F}\cdot\vec{v}
$$

since $\vec{v}$ is the derivative of displacement with respect to time.

> **[Formula Verification Note]** The intermediate fraction in the source booklet is missing the differential $d$ in the numerator; it should read $P = \frac{dW}{dt} = \frac{\vec{F}\cdot d\vec{r}}{dt} = \vec{F}\cdot\left(\frac{d\vec{r}}{dt}\right) = \vec{F}\cdot\vec{v}$.

## Potential Energy

Potential energy ($U$) describes the energy inherent in an object due to its position in a force field. The reference level of potential energy, where $U = 0$, can be freely chosen. Usually, the lowest height is selected.

### Gravitational potential energy

When the force field is gravity, potential energy is related to the height of the object above the Earth's surface:

$$
U_g = mgh
$$

### Elastic (spring) potential energy

When the force field comes from a spring, the potential energy is related to the displacement from the equilibrium position:

$$
U_s = \frac{1}{2}kx^2
$$

## Conservative and Non-conservative Forces

A force is called conservative if the work done by the force is independent of path. What this mean is that no energy is "lost" as heat, sound, etc. when the force is working.

For a force to be conservative, the sign of the work it does must be able to change when the direction of movement is reversed. Else, longer paths would accumulate more work.

For conservative forces, the work done in a closed path (where the initial and final position are the same) is always $0$:

$$
W_{\text{closed path}} = \oint \vec{F}_{\text{conservative}} \cdot d\vec{r} = 0
$$

Forces that are not conservative are called non-conservative forces. Non-conservative forces dissipate energy as heat, sound, etc. when doing work, so the work done depends on the path.

## Conservation of Total Energy

The total energy of a closed system is always conserved.

When it is said that energy is "lost" as heat or sound, this means that mechanical energy is converted to non-mechanical energy, such that total mechanical energy decreases.

## Examples of conservative forces

- Gravity: the work done by gravity is independent of path and changes sign when the direction of movement is reversed. $W_g > 0$ when objects move closer to Earth, $W_g < 0$ when objects move further from Earth.
  - For example – if an object is pulled from height $y_1$ to $y_2$, the work done is:
    $$
    W_g = -mg(y_2 - y_1) = mg(y_1 - y_2)
    $$
    regardless of whether a shorter or longer or curved path is taken. No energy is "lost" just from moving around.
- Spring force: the work done by the spring force is independent of path and changes sign when the direction of movement relative to the equilibrium position is reversed. $W_s > 0$ when the spring moves closer to its equilibrium, $W_s < 0$ when the spring moves further from its equilibrium.
  - For example – the work done by the spring force to displace a string *(spring)* from $x_1$ to $x_2$ relative to its equilibrium position is:
    $$
    W_s = -\frac{1}{2}k(x_2^2 - x_1^2)
    $$
    where $k$ is the spring constant.

## Examples of non-conservative forces

- Kinematic *(kinetic)* friction: kinematic friction always works in the opposite direction of motion, so the work done by kinematic friction is always negative. Hence, the work done by kinematic friction accumulates over path length and is given by:
  $$
  W_{f_k} = -\mu_k N l
  $$
  - where $\mu_k$ is the coefficient of kinematic *(kinetic)* friction
  - $N$ is the normal force
  - $l$ is the path length
- Air resistance: like kinematic friction, air resistance always works against the direction of motion.

## Mechanical energy

The mechanical energy of an object or system is the sum of its potential and kinetic energy:

$$
E = K + U
$$

### Conservation of mechanical energy

The mechanical energy of an object or system is conserved in the absence of work from non-conservative forces (friction, air drag, etc.):

$$
\Delta E = \Delta U + \Delta K = 0
$$

This importantly implies that potential energy can be converted to kinetic energy (and vice versa) without any loss of energy!

$$
\Delta U = -\Delta K \iff \Delta K = -\Delta U
$$

### Change in potential energy from work/change in kinetic energy

When mechanical energy is conserved, the change in potential energy is the negative of the work done:

$$
\Delta U_{AB} = U_B - U_A = -W_{AB}
$$

Equivalently, using the work-energy theorem:

$$
\Delta K_{AB} = -\Delta U_{AB}
$$

---

# 4. Momentum and Collisions

## Momentum

The momentum of an object describes the "amount" or "quantity" of motion which it possesses. This quantity is proportional both to the mass and velocity of the object.

Momentum is a vector quantity given by:

$$
\vec{p} = m\vec{v}
$$

### Application of force and change of momentum

When a force is applied to an object with constant mass, it causes the object to accelerate, i.e. change velocity. Hence, a force acting on an object will change the object's momentum:

$$
\vec{F} = m\vec{a} = m\frac{d\vec{v}}{dt} = \frac{d(m\vec{v})}{dt}
$$

$$
\implies \vec{F} = \frac{d\vec{p}}{dt}
$$

The greater the force, the greater the change of momentum. Similarly, the longer the force is applied for, the greater the change in momentum:

$$
\vec{F} = \frac{d\vec{p}}{dt} \implies \vec{p} = \int \vec{F}\,dt + \text{const}
$$

$$
\implies \Delta p = \int_{t_1}^{t_2} \vec{F}\,dt
$$

Using the time-averaged force, the change in momentum from the application of force is:

$$
\Delta p = \vec{F}_{\text{avg}}\Delta t
$$

*(Note: $\Delta p$ in the last two equations is a vector quantity, $\Delta\vec{p}$.)*

## Impulse

Impulse describes the effect of a force acting for some period of time, and is defined as:

$$
J \equiv \int_{t_1}^{t_2} \vec{F}\,dt
$$

*(Note: $J$ is a vector quantity, $\vec{J}$.)*

### Impulse from mass and velocity

Using N2:

$$
\vec{J} \equiv \int_{t_1}^{t_2} \vec{F}\,dt = m\int_{t_1}^{t_2} \vec{a}\,dt = m[\vec{v}_2 - \vec{v}_1]
$$

$$
\implies \vec{J} = m\Delta\vec{v}
$$

### Impulse-Momentum Theorem

An impulse is the result of a force acting on an object for a period of time. The effect of this is a change in the momentum of the object. The change of momentum is exactly equal to the applied impulse:

$$
\vec{J} = m\Delta\vec{v}
$$

$$
\implies \vec{J} = \Delta\vec{p}
$$

### Conservation of total momentum

The total momentum of a closed system is conserved when two conditions are met:

- the mass of the system is constant with time
- the net external force on the system is zero (e.g. gravity and friction are absent)

In practice, gravity is never absent for systems near the Earth. However, total momentum is generally considered conserved when deviations from these conditions are negligible, e.g. the force of gravity is negligible compared to the internal forces.

Conservation of total momentum implies final momentum equals initial momentum:

$$
\Delta\vec{p} = 0 \iff \vec{p}_f = \vec{p}_i
$$

## Types of Collisions

### Explosions

Explosions occur when a single object breaks into two or more pieces. Under explosions, some form of potential energy (e.g. chemical or elastic potential energy) is transformed into kinetic energy. So, there is an increase of kinetic energy, although total momentum is conserved:

$$
K_f > K_i
$$

### Inelastic collisions

Inelastic collisions occur when two or more objects collide and stick together, forming a single composite object moving at one velocity. The mass of the composite object is the sum of masses, while the velocity is given by conservation of momentum. Kinetic energy is lost in inelastic collisions:

$$
K_f < K_i
$$

A collision which maximizes loss of kinetic energy is called "perfectly elastic".

> **[Formula Verification Note]** The source booklet contains a typographical error here: a collision that maximizes the loss of kinetic energy (where colliding objects stick together) is called **perfectly inelastic** (or completely inelastic), not "perfectly elastic".

### Elastic collisions

Elastic collisions occur when two or more objects collide and then bounce off each other. Kinetic energy is conserved along with momentum:

$$
K_f = K_i
$$

---

# 5. Rotational Kinematics

Rotation is movement about a fixed axis of rotation. Rotational kinetics can be described by a set of equations very similar to translational kinetics, but where it is the angular position, $\theta$, which is tracked instead of the position, $x$.

Some equations from "(Uniform) Circular Motion" are repeated in this section.

## Kinematic equations for rotation

### Angular position (angle)

The angle that a reference point on the rotating body is at with respect to the rotation axis and the positive horizontal axis.

$$
\theta
$$

### Angular velocity

$$
\omega = \frac{d\theta}{dt}
$$

### Angular acceleration

$$
\alpha = \frac{d\omega}{dt} = \frac{d^2\theta}{dt^2}
$$

### Angular velocity function

$$
\omega_f = \omega_0 + \alpha t
$$

### Angular displacement

The change in angular position is given by the product of average angular velocity and time:

$$
\Delta\theta = \bar{\omega}t
$$

### Angular position function

$$
\theta_f = \theta_0 + \bar{\omega}t
$$

Using the angular velocity function:

$$
\theta_f = \theta_0 + \omega_0 t + \alpha t^2
$$

> **[Formula Verification Note]** The source booklet is missing the factor of $\frac{1}{2}$ on the $\alpha t^2$ term. For constant angular acceleration, the verified rotational kinematic equation is:
> $$\theta_f = \theta_0 + \omega_0 t + \frac{1}{2}\alpha t^2$$

### Final angular velocity (time-independent)

$$
\omega_f^2 = \omega_0^2 + 2\alpha(\Delta\theta)
$$

### Relation between angular and translational kinematics

| Rotational quantity | Translational quantity | Relation |
| :---: | :---: | :---: |
| $\omega$ | $v_t$ | $\omega = \frac{v_t}{R} \iff v_t = \omega R$ |
| $\alpha$ | $a_t$ | $\alpha = \frac{a_t}{R} \iff a_t = \alpha R$ |
| | $a_c$ | $a_c = \frac{v_t^2}{R} = \omega^2 R$ |

## Moments of inertia

The rotational counterpart of mass is called the "moment of inertia" and describes the resistance of the object to changes in angular velocity. Much like heavier (more massive) objects are harder to accelerate than lighter (less massive) objects, it is harder to change the angular velocity of objects with increasing moments of inertia.

Moments of inertia describe how the mass of the object is distributed with respect to the axis of rotation. Mass further away from a rotational axis is more difficult to rotationally accelerate.

### Integral form

Specifically, the moment of inertia is given by the following integral:

$$
I = \int r^2\,dm
$$

Where $r$ is the distance to the axis of rotation.

### Summation form

The summation equivalent of the integral form is:

$$
I = \sum_i m_i r_i^2
$$

Essentially, a moment of inertia is the mass of the object weighted by its squared distance to the axis of rotation.

### Moments of inertia for composite objects

Moments of inertia are additive, so the total moment of inertia of an object may be found from the moments of inertia of its components (using summation):

$$
I = \sum_i I_j
$$

> **[Formula Verification Note]** The summation index $i$ and summand index $j$ are mismatched in the source booklet; the correct expression is $I = \sum_i I_i$.

This formula may also be used to subtract moments of inertia, e.g. in the case of holes in objects.

### Parallel axis theorem

If the axis of rotation is displaced by a distance $d$ from the object's center of mass, then the moment of inertia for the object with mass $m$ rotating about this new axis is given by:

$$
I_{\text{parallel axis}} = I_{\text{center of mass}} + md^2
$$

This theorem is useful in calculating the moment of inertia for regular bodies rotating around axes displaced from the center of mass. For many regular bodies, formulas for their moments of inertia with respect to their center of mass can be looked up in tables (e.g. p. 485 in vol 1 of the textbook).

## Energy in rotation

### Kinetic energy

Similarly to the translational kinetic energy, rotational kinetic energy is given by:

$$
K = \frac{1}{2}I\omega^2
$$

### Kinetic energy under rolling without slipping

Objects may rotate while undergoing translation, e.g. a stone rolling down a hill without slipping. The total kinetic energy is given by the sum of kinetic energy from rotation and from translation:

$$
K_t = K_{\text{trans}} + K_{\text{rot}} = \frac{1}{2}mv_{\text{CM}}^2 + \frac{1}{2}I_{\text{CM}}\omega^2
$$

Where the "CM" subscript indicates that it is the velocity and moment of inertia of the center of mass which is considered.

### Potential energy

The potential energy of the rotating object is given by the potential energy in the center of mass using:

$$
U = mgy_{\text{CM}}
$$

## Torque

### Definition of torque

Torque is the rotational equivalent of force, i.e. it is torque that causes angular acceleration. For torque to arise, a force must be applied to an object some distance, $r$, from the axis of rotation, and at an angle (not parallel!) to the axis of rotation.

[Diagram: Illustration of torque on a horizontal wrench gripping a hexagonal nut on the left. A black pivot dot marks the center of the nut (axis of rotation), with a green curved arrow indicating counterclockwise rotation around the nut. A blue position vector $r$ extends horizontally to the right from the pivot along the wrench handle to its free end. At the free end, a red force vector $F$ is applied upward and to the right at an angle $\theta$ above the dashed horizontal extension of $r$, with its vertical perpendicular component labeled $F\sin(\theta)$. A boxed header at the top displays $\vec{\tau} = \vec{r} \times \vec{F} \mid |\vec{\tau}| = rF\sin(\theta)$.]

Torque is then given by the following cross-product:

$$
\vec{\tau} = \vec{r} \times \vec{F}
$$

Where $\vec{r}$ is the vector pointing from the axis of rotation to the point where force is applied.

Hence, the magnitude of torque is:

$$
|\tau| = rF\sin(\theta)
$$

### Newton's 2nd law for rotation

Similarly to the translational form of Newton's 2nd law:

$$
\tau = I\alpha
$$

## Work and Power for Rotational Motion

### Work-Energy Theorem for Rotation

$$
W_{AB} = K_B - K_A
$$

Where the kinetic energy for rotation is given by:

$$
K = \frac{1}{2}I\omega^2
$$

### Work from torque

Hence, the work done by a net force rotating a body from $A$ to $B$:

$$
W_{AB} = \int_{\theta_A}^{\theta_B} \tau\,d\theta = \frac{1}{2}I\omega_2^2 - \frac{1}{2}I\omega_1^2
$$

For constant $\tau$, the work done simplifies to:

$$
W_{AB} = \tau(\theta_B - \theta_A)
$$

### Power from torque

$$
P = \tau\omega
$$

## Angular momentum

Angular momentum is the rotational equivalent of linear momentum. It describes the "quantity of rotational motion".

Angular momentum is given by the cross product of the (radial) position vector, $\vec{r}$, and the momentum, $m\vec{v}$:

$$
\vec{L} = \vec{r} \times m\vec{v}
$$

Hence, the magnitude of the angular momentum is:

$$
L = mvr\sin(\theta)
$$

### Relation to moment of inertia

Like linear momentum is the product of mass and velocity, angular momentum is the product of the angular mass counterpart (moment of inertia) with the angular velocity:

$$
\vec{L} = I\vec{\omega}
$$

### Conservation of angular momentum

Newton's 2nd law can be written in a rotational analogue as:

$$
\frac{d\vec{L}}{dt} = \sum \vec{\tau}
$$

Like linear momentum is conserved in the absence of net external forces, angular momentum is conserved in the absence of net external torque:

$$
\frac{d\vec{L}}{dt} = 0 \implies \sum \vec{\tau} = 0
$$

*(Equivalently, $\sum\vec{\tau} = 0 \iff \frac{d\vec{L}}{dt} = 0$.)*

Example: Under the conservation of angular momentum, the angular velocity increases if the moment of inertia is decreased. An example of this effect is an ice skater pulling her arms in to spin faster:

[Diagram: Illustration of conservation of angular momentum with header $L = I\omega = \text{const.}$ and $I_1\omega_1 = I_2\omega_2$. On the left, an ice skater spins about a vertical dashed axis with arms outstretched horizontally, labeled $I_1, \omega_1$ with a small circular rotation arrow $\omega_1$ above her head. A rightward arrow points to the skater on the right with her arms crossed tightly against her chest, showing a wider/faster rotation arrow $\omega_2$ and motion swirls around her body, labeled $I_2 < I_1$ and $\omega_2 > \omega_1$.]

---

# 6. Uncertainty and Error Propagation

Throughout, $n$ represents the number of measurements/observations. Unless otherwise stated, all summations are from $i = 1$ to $n$.

## Measurement statistics

### Mean of experimental data

$$
\bar{x} = \frac{1}{n}\sum x_i
$$

### Standard deviation of experimental data

The standard deviation of data from a sample is used as the measurement uncertainty:

$$
\delta x = \sqrt{\frac{1}{n-1}\sum (x_i - \bar{x})^2}
$$

So, a measurement is stated along with its uncertainty like:

$$
x_i \pm \delta x
$$

### Relative uncertainty

For a single measurement value $x_i$, the relative uncertainty:

$$
\frac{\delta x}{|x_i|}
$$

### Standard deviation of the mean

As the number of observations in a sample increases, the calculated mean of a sample becomes an increasingly sure estimate for the true population mean. Hence, the standard deviation of the mean decreases with $n$, as given by:

$$
\delta\bar{x} = \frac{\delta x}{\sqrt{n}}
$$

## Dependent and independent uncertainties

### Independent uncertainties

Independent uncertainties arise when there is no correlation (zero covariance) between measurements. For example, height measured by ruler and weight measured by scale will have independent uncertainties.

### Dependent uncertainties

Dependent uncertainties occur when measurements are correlated.

An example is measuring one side of a square table with a ruler and then finding the area by squaring this measurement. In this case, the uncertainties of the two lengths are exactly equal.

## Error propagation: functions which are sums

For functions that are sums of $n$ parameters:

$$
y = x_1 + x_2 + \dots + x_n = \sum x_i
$$

### Propagated uncertainty: independent uncertainties

The independent uncertainties of the inputs $x_1, x_2, \dots, x_n$ propagate into the uncertainty of the calculated $y$ by:

$$
\delta y = \sqrt{(\delta x_1)^2 + (\delta x_2)^2 + \dots + (\delta x_n)^2} = \sqrt{\sum (\delta x_i)^2}
$$

### Propagated uncertainty: dependent uncertainties

The dependent uncertainties of the inputs $x_1, x_2, \dots, x_n$ propagate into the uncertainty of the calculated $y$ by:

$$
\delta y = \delta x_1 + \delta x_2 + \dots + \delta x_n = \sum \delta x_i
$$

## Error propagation: functions which are products or quotients

For functions that are products and/or quotients of parameters:

$$
y = \frac{x_1 x_2 \cdots x_N}{z_1 z_2 \cdots z_M}
$$

### Propagated uncertainty: independent uncertainties

The independent uncertainties of the inputs $x_1, \dots, x_N, z_1, \dots, z_M$ propagate into the relative uncertainty of the calculated $y$ by:

$$
\frac{\delta y}{|y|} \approx \sqrt{\sum_{i=1}^{N} \left(\frac{\delta x_i}{x_i}\right)^2 + \sum_{j=1}^{M} \left(\frac{\delta z_j}{z_j}\right)^2}
$$

### Propagated uncertainty: dependent uncertainties

The independent *(typo in source for: dependent)* uncertainties of the inputs $x_1, \dots, x_N, z_1, \dots, z_M$ propagate into the relative uncertainty of the calculated $y$ by:

$$
\frac{\delta y}{|y|} \approx \sum_{i=1}^{N} \left(\frac{\delta x_i}{|x_i|}\right) + \sum_{j=1}^{M} \left(\frac{\delta z_j}{|z_j|}\right)
$$

> **[Formula Verification Note]** The explanatory sentence above mistakenly says "independent uncertainties" (copy-pasted from the previous subsection); this linear sum of relative uncertainties applies to **dependent uncertainties** (worst-case upper bound).

Note that a first order Taylor series approximation is used to obtain the two relative uncertainties above. The "$\approx$" indicates this approximation, i.e. the expressions do not describe the relative uncertainty exactly.

---

# 7. Thermodynamics

## Overview of Thermodynamical Processes

| Process | Convention |
| :--- | :---: |
| Heat added to system | $Q > 0$ |
| Heat removed from system | $Q < 0$ |
| Work done by system | $W > 0$ |
| Work done on system | $W < 0$ |

*Table 1: Sign convention for heat exchange and work.*

| Process | $\Delta E_{\text{int}}$ (from $\Delta E_{\text{int}} = Q - W$) | $Q$ | $W$ | Relation for $p, V, T$ |
| :--- | :---: | :---: | :---: | :---: |
| **Isochoric** ($V = \text{constant}$) | $\Delta E_{\text{int}} = Q$ | $Q = nC_V\Delta T$ | $W = 0$ | $\frac{p}{T} = \frac{nR}{V} = \text{constant}$, $\quad \frac{p_1}{T_1} = \frac{p_2}{T_2}$ |
| **Isobaric** ($p = \text{constant}$) | $\Delta E_{\text{int}} = nC_V\Delta T$ | $Q = nC_p\Delta T$ | $W = \int_{V_1}^{V_2} p\,dV = p\Delta V = nR\Delta T$ | $\frac{V}{T} = \frac{nR}{p} = \text{constant}$, $\quad \frac{V_1}{T_1} = \frac{V_2}{T_2}$ |
| **Isothermal** ($T = \text{constant}$) | $\Delta E_{\text{int}} = 0$ | $Q = W$ | $W = nRT\ln\left(\frac{V_2}{V_1}\right)$ | $pV = nRT = \text{constant}$, $\quad p_1V_1 = p_2V_2$ |
| **Adiabatic** ($Q = 0$) | $\Delta E_{\text{int}} = -W$ | $Q = 0$ | $W = -nC_V\Delta T$ | $p_1 V_1^\gamma = p_2 V_2^\gamma$, $\quad T_1 V_1^{\gamma - 1} = T_2 V_2^{\gamma - 1}$, $\quad p_1^{1-\gamma} T_1^\gamma = p_2^{1-\gamma} T_2^\gamma$ |

*Table 2: Quick overview over equations for thermodynamical processes.*

$$
\gamma = \frac{C_p}{C_V}, \qquad C_p = C_V + R
$$

[Diagram: Figure 1 — Four side-by-side $P$-$V$ diagrams with vertical axis $P$ and horizontal axis $V$: (1) **Isochoric** ($V = \text{const}$): vertical blue segment pointing upward from state $1$ to state $2$, zero area under curve. (2) **Isobaric** ($P = \text{const}$): horizontal blue segment pointing right from state $1$ to state $2$, with light-blue rectangular shaded area underneath labeled $W$. (3) **Isothermal** ($T = \text{const} \implies PV = \text{const}$): downward-sloping hyperbola from state $1$ to state $2$ lying along dashed isotherm $T_2$ (between lower isotherm $T_1$ and upper isotherm $T_3$), shaded area beneath labeled $W$. (4) **Adiabatic** ($Q = 0 \implies PV^\gamma = \text{const}$): steeper downward-sloping blue curve from state $1$ (on upper dashed isotherm $T_1$) to state $2$ (on lower dashed isotherm $T_2$), shaded area beneath labeled $W$.]

*Figure 1: Graphic overview of thermodynamical processes in PV-diagrams.*

## Common Constants in Thermodynamics

| Constant | Symbol | Value |
| :--- | :---: | :---: |
| Universal gas constant | $R$ | $8.314\,\text{J/(mol}\cdot\text{K)}$ |
| Boltzmann constant | $k_B$ | $1.381 \times 10^{-23}\,\text{J/K}$ |
| Avogadro's number | $N_A$ | $6.022 \times 10^{23}\,\text{mol}^{-1}$ |
| Stefan-Boltzmann constant | $\sigma$ | $5.670 \times 10^{-8}\,\text{W/(m}^2\cdot\text{K}^4)$ |

### Conversion of pressure

| Unit | Equivalent pressure |
| :---: | :---: |
| $1\,\text{Pa}$ | $1\,\text{N/m}^2$ |
| $1\,\text{bar}$ | $100\,000\,\text{Pa}$ |
| $1\,\text{atm}$ | $101\,325\,\text{Pa}$ |
| $1\,\text{mmHg}$ | $133.322\,\text{Pa}$ |
| $1\,\text{Torr}$ | $133.322\,\text{Pa}$ |
| $1\,\text{psi}$ | $6\,894.76\,\text{Pa}$ |

## Temperature and Heat

### Temperature scales

To convert temperature from Celsius to Kelvin:

$$
T[\text{K}] = T[^\circ\text{C}] + 273.15
$$

### Thermal Expansion

#### Linear Expansion

Expansion in one direction is given by:

$$
\Delta L = \alpha L_0 \Delta T
$$

Where:

- $\Delta L$ is the change in length due to the temperature change.
- $\alpha$ is the coefficient of linear expansion and is material dependent. See table 1.2 in chapter 1.3 in the book.
- $L_0$ is the length at the reference temperature.
- $\Delta T = T - T_{\text{ref}}$ is the temperature change from the reference temperature.

#### Thermal Expansion in Two Dimensions

For small temperature changes, the change in area $\Delta A$ is given by:

$$
\Delta A = 2\alpha A_0 \Delta T
$$

#### Thermal Expansion in Three Dimensions

The change in volume is given by:

$$
\Delta V = \beta V_0 \Delta T
$$

Where $\beta$ is the coefficient of volume expansion, and values can be found in table 1.2 in chapter 1.3 in the book.

### Heat Capacity and Specific Heat

An approximation between heat transfer, $Q$, and temperature change is:

$$
Q = mc\Delta T
$$

Where:

- $m$ is the mass of the substance.
- $c$ is the specific heat and is material dependent, see table 1.3 in chapter 1.4 in the book.
- See also section on Heating of an Ideal Gas in this formula booklet.

### Phase Changes

The heat required to change a substance from a solid to a liquid (or vice versa) is given by:

$$
Q = mL_f
$$

Where:

- $m$ is the mass of the substance.
- $L_f$ is the heat of fusion and values can be found in table 1.4 in chapter 1.5 in the book.

The heat required to change a substance from the liquid phase to the vapor phase (or vice versa) is given by:

$$
Q = mL_V
$$

Where:

- $L_V$ is the heat of vaporization and values can be found in table 1.4 in chapter 1.5 in the book.

### Heat Transfer

Every heat transfer takes place by only three methods: conduction, convection or by radiation.

#### Conductive Heat Transfer

Conductive heat transfer is when heat transfers through stationary matter by physical contact.

The rate of conductive heat transfer is given by:

$$
P = \frac{dQ}{dt} = \frac{kA(T_h - T_c)}{d}
$$

Where:

- $A$ is the surface area of the contact plane.
- $d$ is the thickness of the material transferring heat between the reservoirs.
- $T_h$ and $T_c$ is the temperature of the hot and cold heat reservoirs.
- $k$ is the thermal conductivity of the material and can be found in table 1.5 in chapter 1.6 in the book.

#### Convection

Convection is the heat transfer by the macroscopic movement of a fluid (so air, other gases, and liquids).

#### Radiative Heat Transfer

Heat transfer by radiation occurs when microwaves, infrared radiation, visible light, or another form of electromagnetic radiation is emitted or absorbed.

The net rate of heat transfer by radiation is given by:

$$
P_{\text{net}} = \sigma e A (T_2^4 - T_1^4)
$$

Where:

- $\sigma$ is the Stefan-Boltzmann constant.
- $e$ is the emissivity of the object's surface and is material dependent.
- $A$ is the surface area of the object.
- $T_1$ is the temperature of the object.
- $T_2$ is the uniform temperature of the surroundings.

## The Kinetic Theory of Gases

### The Amount of Substance (Moles)

The amount of substance is measured in moles. The number of molecules in one mole is Avogadro's number, so the number of molecules in $n$ number of moles is:

$$
N = N_A n
$$

To determine the amount of moles there are it is often relevant to use:

$$
n = \frac{m}{M}
$$

Where:

- $m$ is the mass of the substance.
- $M$ is the molar mass.

### The Ideal Gas Law

The ideal gas law is:

$$
pV = nRT = Nk_B T
$$

Where:

- $p$ is the pressure of the gas.
- $V$ is the volume of the gas.
- $n$ is the amount of substance measured in moles.
- $R$ is the universal gas constant.
- $T$ is the temperature of the gas.
- $N$ is the number of molecules.
- $k_B$ is Boltzmann's constant.

### Average Kinetic Energy per Molecule

The average kinetic energy of a molecule is given by:

$$
\bar{K} = \frac{1}{2}m\overline{v^2} = \frac{3}{2}k_B T
$$

Here only the three kinetic degrees of freedom is considered. Depending on the gas and the gas' degrees of freedom this average can change, see the section on the Equipartition Theorem.

### RMS Speed of a Molecule

The root-mean-square (rms) speed of a molecule is:

$$
v_{\text{rms}} = \sqrt{\overline{v_2}} = \sqrt{\frac{3k_B T}{m}} = \sqrt{\frac{3RT}{M}}
$$

> **[Formula Verification Note]** In the source booklet, the exponent $2$ inside the first square root was accidentally formatted as a subscript ($\sqrt{\overline{v_2}}$). The verified definition is:
> $$v_{\text{rms}} = \sqrt{\overline{v^2}} = \sqrt{\frac{3k_B T}{m}} = \sqrt{\frac{3RT}{M}}$$

Where:

- $m$ is the mass of the molecule.
- $M$ is the molar mass of the molecule.

### Mean Free Path and Mean Free Time

When considering collisions from gas molecules, the mean free path, $\lambda$, is the average distance a molecule travels between collisions with other molecules:

$$
\lambda = \frac{V}{4\sqrt{2}\pi r^2 N} = \frac{k_B T}{4\sqrt{2}\pi r^2 p}
$$

*(Note: source typesets $k_b$ with lowercase subscript in the second fraction; it denotes Boltzmann's constant $k_B$.)*

Where:

- The last equality only holds for an ideal gas.
- $V$ is the volume of the gas.
- $r$ is the radius of a molecule assuming all molecules are spheres.
- $N$ is the number of molecules in the gas.
- Sometimes the number density of molecules is provided instead and is $N/V$.

The mean free time, $\tau$, is the average time between the collisions of a molecule:

$$
\tau = \frac{k_B T}{4\sqrt{2}\pi r^2 p v_{\text{rms}}}
$$

*(Note: the source booklet ends this subsection with an incomplete "Where" line; here $\tau = \lambda / v_{\text{rms}}$ with $k_B$, $T$, $r$, $p$, and $v_{\text{rms}}$ as defined above.)*

### Equipartition Theorem

Each degree of freedom of the gas molecules contributes $\frac{1}{2}k_B T$ to the average kinetic energy per molecule.

For $f$ degrees of freedom the internal energy is:

$$
E_{\text{int}} = \frac{f}{2}Nk_B T = \frac{f}{2}nRT
$$

A degree of freedom is defined as an independent possible motion of a molecule. For a monoatomic gas $f = 3$ due to the three possible directions of translation (the $x$, $y$, and $z$ direction). For a diatomic gas $f = 5$ due to an additional two degrees of freedom due to rotation perpendicular to its axis. Furthermore, vibrational degrees of freedom are sometimes also considered.

For a classical ideal gas:

$$
C_V = \frac{f}{2}R, \qquad C_p = C_V + R
$$

Where:

- $C_V$ is the molar heat capacity at constant volume.
- $C_p$ is the molar heat capacity at constant pressure.

### Heating of an Ideal Gas

When calculating the heat transfer to or from an ideal gas at constant volume use:

$$
Q = nC_V\Delta T
$$

When the pressure is kept constant instead use:

$$
Q = nC_p\Delta T
$$

### Maxwell-Boltzmann Distribution

The Maxwell-Boltzmann distribution for speeds of particles in an ideal gas is:

$$
f(v) = \frac{4}{\sqrt{\pi}}\left(\frac{m}{2k_B T}\right)^{3/2} v^2 e^{-\frac{mv^2}{2k_B T}}
$$

The average velocity of a Maxwell-Boltzmann distribution is:

$$
\bar{v} = \sqrt{\frac{8}{\pi}\frac{k_B T}{m}} = \sqrt{\frac{8}{\pi}\frac{RT}{M}}
$$

While the most probable speed is the speed at the peak of the distribution and is given by:

$$
v_p = \sqrt{\frac{2k_B T}{m}} = \sqrt{\frac{2RT}{M}}
$$

## The First Law of Thermodynamics

### Work Done by a System

The general formula for work done by a system is:

$$
W = \int_{V_1}^{V_2} p\,dV
$$

For constant pressure (isobaric process) the work is:

$$
W = p(V_2 - V_1)
$$

### First Law of Thermodynamics

For any change of equilibrium state the first law of thermodynamics tells us that:

$$
\Delta E_{\text{int}} = Q - W
$$

When using the first law of thermodynamics it can be a good idea to make a table of the transitions between states, e.g.:

| $Q\,(\text{J})$ | $W\,(\text{J})$ | $\Delta E_{\text{int}}\,(\text{J})$ |
| :---: | :---: | :---: |
| $-80$ | $-120$ | $-80 + 120 = 40$ |
| $\vdots$ | $\vdots$ | $\vdots$ |

### Internal Energy of an Ideal Gas

The change in internal energy of an ideal gas is:

$$
\Delta E_{\text{int}} = nC_V\Delta T
$$

For a monoatomic ideal gas:

$$
E_{\text{int}} = \frac{3}{2}nRT = \frac{3}{2}Nk_B T
$$

The heat capacities for an ideal gas at constant pressure and at constant volume follows the relation:

$$
C_p - C_V = R
$$

And:

$$
\gamma = \frac{C_p}{C_V}
$$

Where $\gamma$ is the adiabatic constant.

### Thermodynamic Processes

The following equations regarding thermodynamic processes can also be found in Table 2 in the start of the thermodynamics chapter as an overview.

#### Isochoric Process

Since the volume doesn't change, no work is done by the gas:

$$
W = 0
$$

It then follows from the first law of thermodynamics:

$$
Q = \Delta E_{\text{int}} = nC_V\Delta T
$$

When the volume is constant the ideal gas law becomes:

$$
\frac{p}{T} = \text{constant} \implies \frac{p_1}{T_1} = \frac{p_2}{T_2}
$$

#### Isobaric Process

Constant pressure reduces the integral definition of work to:

$$
W = p(V_2 - V_1) = nR\Delta T
$$

The change in internal energy is:

$$
\Delta E_{\text{int}} = nC_V\Delta T
$$

And the transferred heat:

$$
Q = nC_p\Delta T
$$

When the pressure is constant the ideal gas law becomes:

$$
\frac{V}{T} = \text{constant} \implies \frac{V_1}{T_1} = \frac{V_2}{T_2}
$$

#### Isothermal Process

When the temperature is constant during a process the change in internal energy is zero:

$$
\Delta E_{\text{int}} = 0
$$

The first law of thermodynamics then yields:

$$
Q = W
$$

Assuming the process is reversible (quasi-static), the work done is:

$$
W = nRT\ln\left(\frac{V_2}{V_1}\right)
$$

When the temperature is constant the ideal gas law becomes:

$$
pV = \text{constant} \implies p_1 V_1 = p_2 V_2
$$

#### Adiabatic Process

Adiabatic process is when there is no heat transfer:

$$
Q = 0
$$

The first law of thermodynamics then yields:

$$
\Delta E_{\text{int}} = -W = nC_V\Delta T
$$

For a reversible adiabatic process:

$$
pV^\gamma = \text{constant}
$$

$$
TV^{\gamma - 1} = \text{constant}
$$

$$
p^{1-\gamma} T^\gamma = \text{constant}
$$

Where $\gamma = C_p / C_V$.

These relations assume an ideal gas with constant heat capacities and a reversible adiabatic process.

### PV Diagrams

The general formula for work done by a gas is:

$$
W = \int_{V_1}^{V_2} p\,dV
$$

Thus, the area under a process (represented by a line) in a PV-diagram is equal to the work done by the gas.

- An expansion ($V_1 < V_2$) gives positive work.
- A compression ($V_1 > V_2$) gives negative work.
- In a complete cycle, the net work is the area enclosed by the loop. A clockwise cycle gives positive net work and vice versa.

## The Second Law of Thermodynamics

### Reversible and Irreversible Processes

The distinction between a reversible and an irreversible process is:

- **Reversible process:** An ideal process that can be reversed without leaving any net change in the system and surroundings.
- **Irreversible process:** A process that cannot be reversed without leaving changes in the system or surroundings.

### Statements of the Second Law

- **Clausius statement:** Heat cannot spontaneously flow from a colder body to a hotter body.
- **Kelvin statement:** It is impossible to convert the heat from a single source into work without any other effect. No perfect engine exists where $Q = W$.

### Entropy

Entropy is a measure of how spread out or scattered energy and matter are in a system. It is often described as a measure of disorder or chaos, since higher entropy means the particles are arranged in a less organised way, with more possible arrangements. In simple terms, the more disordered a system is, the higher its entropy.

Definition of Entropy:

$$
dS = \frac{dQ_{\text{rev}}}{T}
$$

For a finite process:

$$
\Delta S = \int_1^2 \frac{dQ_{\text{rev}}}{T}
$$

Where:

- $\Delta S$ is the change in entropy with unit $\frac{\text{J}}{\text{K}}$.
- $Q_{\text{rev}}$ is the heat transferred during the reversible process from $1$ to $2$.
- $T$ is the temperature.

If the temperature is constant (the process is isothermal) then:

$$
\Delta S = \frac{Q_{\text{rev}}}{T}
$$

The change of entropy of a system undergoing any reversible cyclic process is:

$$
\oint dS = \oint \frac{dQ}{T} = 0
$$

### Entropy and the Second Law

The entropy statement of the second law of thermodynamics is mathematically:

$$
\Delta S_{\text{universe}} \ge 0
$$

This means that the entropy of the universe can never decrease.

$$
\Delta S_{\text{universe}} = \Delta S_{\text{system}} + \Delta S_{\text{surroundings}}
$$

Thus the entropy of an isolated system can also never decrease.

If a process is reversible its entropy change must be equal to zero:

| Process | Entropy change |
| :--- | :---: |
| Reversible | $\Delta S_{\text{universe}} = 0$ |
| Irreversible | $\Delta S_{\text{universe}} > 0$ |
| Impossible | $\Delta S_{\text{universe}} < 0$ |

## Heat Engines and Refrigerators

### Heat Engines

A heat engine operates in a cycle, absorbing heat from a hot reservoir, converting some of it into work, and the remaining heat is rejected into a cold reservoir. This can be written mathematically as:

$$
Q_H = W + Q_C
$$

where:

- $Q_H$ is the heat absorbed from the hot reservoir
- $Q_C$ is the heat rejected to the cold reservoir
- $W$ is the work produced.

[Diagram: Figure 2 — Schematic representation of a heat engine. A red box at the top labeled "Hot reservoir $T_H$" sends a downward red arrow labeled $Q_H$ into a gray circle labeled "Engine". A green arrow labeled $W$ exits the Engine to the right. A downward blue arrow labeled $Q_C$ exits the bottom of the Engine into a blue box labeled "Cold reservoir $T_C$".]

*Figure 2: A schematic representation of a heat engine.*

### Work of a Heat Engine

The work of a heat engine is given by:

$$
W = Q_H - Q_C
$$

For a complete cycle:

$$
\Delta E_{\text{int, cycle}} = 0
$$

#### Efficiency

The efficiency of a heat engine is:

$$
\eta = \frac{W}{Q_H} = 1 - \frac{Q_C}{Q_H}
$$

The efficiency describes the fraction of absorbed heat converted into useful work.

### Refrigerators and Heat Pumps

[Diagram: Figure 3 — Schematic representation of a refrigerator/heat pump. A blue box at the bottom labeled "Cold reservoir $T_C$" sends an upward blue arrow labeled $Q_C$ into a gray circle labeled "Refrigerator / heat pump". A green arrow labeled $W$ enters the circle from the right. An upward red arrow labeled $Q_H$ leaves the top of the circle into a red box labeled "Hot reservoir $T_H$".]

*Figure 3: A schematic representation of a refrigerator/heat pump.*

Refrigerators and heat pumps are the inverse of heat engines. They can be seen schematically in Figure 3.

Both a refrigerator and a heat pump work by moving energy from a cold reservoir to a hot reservoir by using external work.

- **Refrigerator:** The useful effect is removing heat from the cold reservoir.
- **Heat pump:** The useful effect is delivering heat to the hot reservoir.

### Coefficient of Performance (COP)

The coefficient of performance (COP) is a different name for the effectiveness of the refrigerator or heat pump. For a refrigerator the COP value is calculated by:

$$
K_R = \frac{Q_C}{W} = \frac{Q_C}{Q_H - Q_C}
$$

For a heat pump the COP value is:

$$
K_P = \frac{Q_H}{W} = \frac{Q_H}{Q_H - Q_C}
$$

Unlike efficiency, COP values can be larger than $1$. Typical COP values for a heat pump is somewhere between $1$ and $6$, whereas for refrigerators it lies somewhere between $1$ and $4$.

### Carnot Cycle

[Diagram: Figure 4 — $P$-$V$ diagram of a clockwise Carnot cycle enclosed between two dashed isotherms labeled $T_H$ (red, upper) and $T_C$ (blue, lower), with the enclosed light-blue area labeled $W$. The four numbered legs are: (1) red isothermal expansion downward and right along $T_H$, (2) black steeper adiabatic expansion downward and right from $T_H$ to $T_C$, (3) blue isothermal compression upward and left along $T_C$, and (4) black steeper adiabatic compression upward and left from $T_C$ back to $T_H$.]

*Figure 4: PV diagram of a Carnot cycle.*

The Carnot cycle is an ideal, fully reversible heat engine cycle operating between two thermal reservoirs. The cycle can be seen in Figure 4. It consists of four processes:

- Isothermal expansion at $T_H$
- Adiabatic expansion from $T_H$ to $T_C$
- Isothermal compression at $T_C$
- Adiabatic compression from $T_C$ to $T_H$

For a reversible Carnot cycle:

$$
\frac{Q_C}{Q_H} = \frac{T_C}{T_H}
$$

### Carnot Efficiency

The maximum possible efficiency of any heat engine operating between two heat reservoirs is the Carnot efficiency:

$$
\eta_{\text{Carnot}} = 1 - \frac{T_C}{T_H}
$$

For a Carnot refrigerator (the most efficient refrigerator possible):

$$
K_{R,\text{Carnot}} = \frac{T_C}{T_H - T_C}
$$

For a Carnot heat pump:

$$
K_{P,\text{Carnot}} = \frac{T_H}{T_H - T_C}
$$

Remember: All temperatures in these equations must be in Kelvin.

---

# 8. Gravitation

## Newton's Law of Gravitation

The gravitational force that object 1 experiences due to gravitational pull from object 2 is:

$$
\vec{F}_{12} = -G\frac{mM}{r^2}\hat{r}
$$

Where:

- $G$ is the gravitational constant: $6.67430 \times 10^{-11}\,\frac{\text{m}^3}{\text{kg}\cdot\text{s}^2}$.
- $m$ is the mass of object 1.
- $M$ is the mass of object 2.
- $r$ is the distance between the two objects.
- $\hat{r}$ is the unit vector pointing from object 2 to object 1.

The force of gravitation is a conservative force, and thus the work performed by the force of gravitation is independent of the path taken:

$$
\vec{F}_{12} = -\nabla U
$$

Or equivalently:

$$
\Delta U = -\int_{r_1}^{r_2} \vec{F}_{12} \cdot d\vec{r}
$$

Where:

- $U$ is the gravitational potential *(energy)*.
- $\vec{r}$ is the path taken during the work performed by the gravitational force.

## Gravitational Potential Energy

The gravitational potential energy $U$ is defined by:

$$
U = -G\frac{mM}{r}
$$

Where the naming of the variables are the same as above. Note that the potential energy will be negative as the zero reference (the point at which the potential energy is zero) is placed infinitely far away ($r = \infty$).

If there are no external forces on the system, then the energy is conserved.

## Orbit

When a smaller object, such as a satellite, orbits a body in space in a circular orbit, then the tangential velocity of the satellite will be given by:

$$
v_{\text{orbit}} = \sqrt{\frac{GM}{r}}
$$

Where:

- $M$ is the mass of the body which the satellite orbits.
- $r$ is the radius of the circular orbit.

The orbital period will be given by:

$$
T = 2\pi\sqrt{\frac{r^3}{GM}}
$$

## Escape Velocity

The velocity needed to launch an object from a planet for which the object escapes the planet's gravitational pull is given by:

$$
v_{\text{escape}} = \sqrt{\frac{2GM}{R}}
$$

Where:

- $M$ is the mass of the planet.
- $R$ is the distance from the center of the planet to the point where the object is launched from.

So for an object deployed from Earth, $R$ is simply the radius of Earth.

## Kepler's Laws of Planetary Motion

### The First Law (Law of Orbits)

A planet's orbit is an ellipse with the Sun at one of the two foci (in Danish: *ellipsens brændpunkt*). Because the orbit is elliptical rather than circular, the distance between the planet and the Sun changes.

### The Second Law (Law of Areas)

[Diagram: Figure 5 — Elliptical planetary orbit centered on perpendicular major (horizontal) and minor (vertical) axes, with the Sun (mass $M$) at the left focus and a red dot marking the empty right focus. The semi-major axis from the center of the ellipse to the far edge is labeled $a$. A planet (mass $m$) moves counterclockwise along the upper-left arc with a green tangent velocity vector $\vec{v}$. Three shaded elliptical sectors originating at the Sun are shown: wide short sector $A_1$ spanning arc $A$ to $B$ near perihelion, medium sector $A_2$ spanning arc $C$ to $D$, and long narrow sector $A_3$ spanning arc $E$ to $F$ near aphelion.]

*Figure 5: Kepler's second law (Law of areas). The areas $A_1$, $A_2$, and $A_3$ are all of equal area. The time it takes to travel from $A$ to $B$, $C$ to $D$, and $F$ to $E$ are all equal as well.*

A line segment that connects a planet and the Sun sweeps out equal areas in equal intervals of time. See Figure 5.

### The Third Law (Law of Periods)

A planet's orbital period in an elliptical orbit is given by:

$$
T = 2\pi\sqrt{\frac{a^3}{GM}}
$$

Where:

- $M$ is the mass of the Sun which the planet orbits.
- $a$ is the semi-major axis of the elliptical orbit. See Figure 5.

---

# 9. Electricity and Magnetism

## Common Constants in Electromagnetism

| Constant | Symbol | Value |
| :--- | :---: | :---: |
| Elementary charge | $e$ | $1.602 \times 10^{-19}\,\text{C}$ |
| Vacuum permittivity | $\varepsilon_0$ | $8.854 \times 10^{-12}\,\text{F/m}$ |
| Vacuum permeability | $\mu_0$ | $1.257 \times 10^{-6}\,\text{N/A}^2$ |
| Coulomb's constant | $k_e$ | $8.988 \times 10^9\,\text{N}\cdot\text{m}^2/\text{C}^2$ |
| Speed of light | $c$ | $2.998 \times 10^8\,\text{m/s}$ |

The unit of electron volt can be rewritten as Joules by:

$$
1\,\text{eV} = 1.602 \times 10^{-19}\,\text{J}
$$

## Electric Charges and Fields

### Coulomb's Law

The electrostatic force between two point charges is described by Coulomb's law. The force exerted by charge 1 on charge 2 is:

$$
\vec{F}_{12} = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r_{12}^2}\hat{r}_{12} = k_e\frac{q_1 q_2}{r_{12}^2}\hat{r}_{12}
$$

Where:

- $q_1$ and $q_2$ are the charges of particles 1 and 2.
- $r_{12}$ is the distance between the two particles.
- $\hat{r}_{12}$ is the unit vector pointing from particle 1 to particle 2. A unit vector is a vector with length of 1, indicating direction only.

The force is attractive for opposite charges and repulsive for like charges.

### Multiple Charges (superposition)

For multiple electrically charged particles the principle of superposition is used; here the net force on a charge is the vector sum of the individual forces:

$$
\vec{F}(r) = \sum_{i=0}^{N} \vec{F}_i = \frac{1}{4\pi\varepsilon_0} Q \sum_{i=1}^{N} \frac{q_i}{r_i^2}\hat{r}_i
$$

> **[Formula Verification Note]** The lower summation limit in the first sum is written $i = 0$ in the source booklet; for consistency with the second sum over $N$ other charges, both sums should run from $i = 1$ to $N$.

Where the force is acting on charge $Q$, and we need to sum over all other charges.

### Electric Field

By convention, all electric fields point away from positive sources and towards negative source charges.

The electric field from a point charge is given by:

$$
\vec{E}(P) = \frac{1}{4\pi\varepsilon_0}\frac{q}{r^2}\hat{r}
$$

Here:

- $P$ is the point in space, where we want to calculate the field.
- $\vec{r}$ is the vector pointing from the point charge to the position $P$.

For multiple charged particles the principle for superposition is used again:

$$
\vec{E}(P) = \frac{1}{4\pi\varepsilon_0}\sum_{i=1}^{N} \frac{q_i}{r_i^2}\hat{r}_i
$$

### Force on a charge in an E-field

The force on a particle with charge $q$ in an electric field is given by:

$$
\vec{F} = q\vec{E}
$$

### Electric Fields due to charge distributions

For continuous charge distributions:

$$
\vec{E} = \frac{1}{4\pi\varepsilon_0}\int \frac{\hat{r}}{r^2}\,dq
$$

| Distribution | Definition |
| :--- | :---: |
| Line | $\lambda = \frac{dq}{dl}$ |
| Surface | $\sigma = \frac{dq}{dA}$ |
| Volume | $\rho = \frac{dq}{dV}$ |

Thus:

$$
dq = \lambda\,dl = \sigma\,dA = \rho\,dV
$$

Where $\lambda$, $\sigma$, and $\rho$ are the charge densities. Insert the corresponding expression in the integral depending on which geometry the charge distribution has.

#### Infinite Straight Wire

$$
\vec{E}(z) = \frac{1}{4\pi\varepsilon_0}\frac{2\lambda}{z}\hat{k}
$$

Where:

- The field is found at a distance $z$ away from the infinite wire.
- $\lambda$ is the line charge density.
- $\hat{k}$ points from the wire towards the position in space where the field is calculated.

#### Infinite Plane

Above the plane:

$$
\vec{E} = \frac{\sigma}{2\varepsilon_0}\hat{k}
$$

Here $\hat{k}$ points perpendicular away from the plane. If you are investigating below the plane then replace $\hat{k}$ with $-\hat{k}$.

## Electric potential

Electric potential energy will in this formula booklet be denoted by $U$.

### Electric potential energy

The electrostatic or Coulomb force is conservative, hence the work done on a charge is independent of the path taken (similar to the gravitational force). This implies that work $W$ done to accelerate a positive charge from rest is positive and results in a loss of $U$:

$$
W = -\Delta U
$$

The work done to assemble a system of any arbitrary number of charges (hence also the system's electric potential energy) is given by:

$$
W_{12\dots N} = \frac{k_e}{2}\sum_{i}^{N}\sum_{j}^{N}\frac{q_i q_j}{r_{ij}} \qquad \text{for } i \neq j
$$

*(where $i, j$ run from $1$ to $N$)*

### Electric potential

Electric potential is potential energy per unit charge:

$$
V = \frac{U}{q}
$$

The electric potential difference between point $A$ and point $B$ is:

$$
\Delta V_{BA} = V_B - V_A = -\int_A^B \vec{E} \cdot d\vec{l}
$$

Where the integral is a line integral of the $\vec{E}$-field from $A$ to $B$.

The potential due to a point charge:

$$
V_r = \frac{k_e q}{r}
$$

Where $r$ is the distance to the point charge.

For multiple point charges, the potential at point $P$ is given by:

$$
V_P = \sum_{1}^{N} V_i = k_e\sum_{1}^{N}\frac{q_i}{r_i}
$$

### Electric dipole

An electric dipole consists of two equal and opposite charges separated by a distance $d$.

The electric dipole moment is given by:

$$
\vec{p} = q\vec{d}
$$

Where $\vec{d}$ is the displacement vector and points from the negative charge to the positive charge.

The electric potential at a point $P$ due to an electric dipole is given by:

$$
V_P = k_e\frac{\vec{p} \cdot \hat{r}}{r^2}
$$

Where:

- $r$ is the distance from the electric dipole to the point $P$.
- $\hat{r}$ is the unit vector pointing from the electric dipole towards point $P$.

An electric dipole in an external uniform $\vec{E}$-field experiences a torque:

$$
\vec{\tau} = \vec{p} \times \vec{E}
$$

The potential energy of an electric dipole can be calculated by:

$$
U = -\vec{p} \cdot \vec{E}
$$

### Electric Field from Potential

The electric field is the negative gradient of the electric potential:

$$
\vec{E} = -\nabla V
$$

In Cartesian coordinates:

$$
\vec{E} = -\left(\frac{\partial V}{\partial x}\hat{x} + \frac{\partial V}{\partial y}\hat{y} + \frac{\partial V}{\partial z}\hat{z}\right)
$$

In one dimension:

$$
E_x = -\frac{dV}{dx}
$$

## Current and Resistance

### Electrical Current

Current is the rate of flow of electric charge:

$$
I = \frac{dQ}{dt}
$$

For constant currents:

$$
I = \frac{\Delta Q}{\Delta t}
$$

### Conducting Metals (Drift velocity)

Current in a conductor with charge carriers moves at drift velocity:

$$
v_d = \frac{I}{nqA}
$$

Where:

- $I$ is the current through the wire
- $n$ is the number of free charges per unit volume: $n = \frac{\text{number of charges}}{\text{volume}}$
- $q$ is the charge per carrier
- $A$ is the cross-sectional area of the wire

### Current Density

The current density is the flow of charge through an infinitesimal area, divided by the area. The magnitude of the current density (current per cross-sectional area) is given by:

$$
J = \frac{I}{A} = nqv_d
$$

In vector form:

$$
\vec{J} = nq\vec{v}_d
$$

### Resistivity (Microscopic Ohm's law)

The microscopic Ohm's law:

$$
\vec{E} = \rho\vec{J}
$$

Where $\rho$ is the electrical resistivity.

The conductivity is given by:

$$
\sigma = \frac{1}{\rho}
$$

A table with resistivity, conductivity, and temperature coefficients can be found in table 9.1 in chapter 9.3 in the book.

### Temperature Dependent Resistivity

For a conductor the resistivity is temperature dependent and can be approximated to be linear:

$$
\rho \approx \rho_0 \left[1 + \alpha(T - T_0)\right]
$$

Where:

- $\rho_0$ is the resistivity at reference temperature $T_0$.
- $\alpha$ is the temperature coefficient of resistivity (see table 9.1 in ch. 9.3 in the book).

The temperature dependence can be generalized to resistance:

$$
R = R_0(1 + \alpha\Delta T)
$$

### Resistance

For a uniform conductor:

$$
R = \rho\frac{L}{A}
$$

Where:

- $L$ is the length of the conductor/wire.
- $A$ is the cross-sectional area of the conductor/wire.

### Ohm's law

$$
V = IR
$$

Where:

- $V$ is the potential difference across the object, often called the voltage.
- $I$ is the current measured through the object.
- $R$ is the resistance of the object.

### Electric Power

Power can be defined as the rate at which energy is transferred.

The electric power gained or lost by any device is given by:

$$
P = IV
$$

The power dissipated by a resistor can be found using Ohm's law:

$$
P = I^2 R = \frac{V^2}{R}
$$

## Magnetic Forces and Fields

### Magnetic Field

A moving charge in a magnetic field ($\vec{B}$-field) experiences a magnetic force given by:

$$
\vec{F}_B = q\vec{v} \times \vec{B}
$$

The magnitude of the force is:

$$
F_B = |q|vB\sin(\theta)
$$

Where $\theta$ is the angle between the velocity vector $\vec{v}$ and the $\vec{B}$-field. The direction of the force is found with the right-hand rule.

Note that for negative charges, the effect of the negative ("$-$") sign is to invert the direction of the force!

### Motion of Charged Particle in a Magnetic Field

For a circular motion with $\vec{v} \perp \vec{B}$ the radius of the motion is:

$$
r = \frac{mv}{|q|B}
$$

The angular frequency (cyclotron frequency):

$$
\omega = \frac{|q|B}{m}
$$

Where $m$ is the mass of the particle in motion.

The period of the circular motion is:

$$
T = \frac{2\pi r}{v} = \frac{2\pi m}{|q|B}
$$

### Magnetic Force Produced by Currents

Force on a straight current-carrying wire in a uniform magnetic field:

$$
\vec{F} = I\vec{L} \times \vec{B}
$$

Where:

- $I$ is the current running through the wire.
- $\vec{L}$ is the vector pointing along the flow of the current and with length $l$, which is the length of the conducting wire in the magnetic field.

Magnitude:

$$
F = ILB\sin(\theta)
$$

The force between two parallel wires is given by:

$$
\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}
$$

Where:

- $I_1$ and $I_2$ are the currents in wire 1 and wire 2 respectively.
- $d$ is the distance between the two parallel wires.

### Force and Torque on a Current Loop (magnetic dipole)

Torque on a current loop in a uniform magnetic field:

$$
\vec{\tau} = \vec{\mu} \times \vec{B}
$$

Where $\vec{\mu}$ is the magnetic dipole moment.

For a coil with $N$ turns the magnetic dipole moment is given by:

$$
\vec{\mu} = NIA\hat{n}
$$

Where:

- $I$ is the current running through the loop.
- $A$ is the area of the loop.
- $\hat{n}$ is the unit vector perpendicular to the plane of the loop. The direction of $\hat{n}$ can be found by curling your fingers of your right hand in the direction of current flow in the loop, then your thumb points along $\hat{n}$.

The potential energy of a magnetic dipole is:

$$
U = -\vec{\mu} \cdot \vec{B}
$$

### The Hall Effect

The Hall effect is the creation of a voltage difference across a conductor, transverse to both the electric current and applied magnetic field. This Hall potential is:

$$
V_{\text{Hall}} = \frac{IBl}{neA}
$$

Where:

- $I$ is the current running through the conductor.
- $B$ is the field strength of the applied external magnetic field.
- $l$ is the length *(width)* of the conductor, corresponding to the distance between the separated charges.
- $n$ is the number of charge carriers per volume.
- $A$ is the cross-sectional area of the conductor, perpendicular to the direction of the current.

The drift velocity of a charge carrier in the conductor is:

$$
v_d = \frac{E}{B}
$$

The Hall potential in terms of drift velocity is:

$$
V_{\text{Hall}} = Blv_d
$$

## Sources of Magnetic Fields

### The Biot-Savart Law

Magnetic field contribution from a small element with current:

$$
d\vec{B} = \frac{\mu_0}{4\pi}\frac{I\,d\vec{l} \times \hat{r}}{r^2}
$$

Integrating the equation yields the Biot-Savart law:

$$
\vec{B} = \int d\vec{B} = \frac{\mu_0}{4\pi}\int_{\text{wire}} \frac{I\,d\vec{l} \times \hat{r}}{r^2}
$$

Where:

- $I$ is the current running in the wire.
- $d\vec{l}$ is an infinitesimal vector element of the wire, pointing in the direction of conventional current. Its magnitude $dl$ represents the infinitesimal length of the wire element.

### Magnetic Field due to Straight Wire

Using the Biot-Savart law and doing the integral for an infinite straight wire yields:

$$
\vec{B} = \frac{\mu_0 I}{2r}
$$

> **[Formula Verification Note]** The source booklet is missing the factor of $\pi$ in the denominator (and places a vector arrow on $\vec{B}$ without a unit vector on the right-hand side). The verified magnitude of the magnetic field at perpendicular distance $r$ from an infinitely long straight current-carrying wire is:
> $$B = \frac{\mu_0 I}{2\pi r}$$
> with field lines forming concentric circles around the wire in the direction given by the right-hand rule.

Where $r$ is the distance between the conducting wire and the point at which we want to calculate the $\vec{B}$-field.

### Magnetic Field of a Current Loop

At the center of a circular loop:

$$
\vec{B} = \frac{\mu_0 I}{2R}\vec{j}
$$

Where:

- $R$ is the radius of the circular loop.
- $\vec{j}$ is the vector which the $\vec{B}$-field will be directed along. Find this direction with the right-hand rule, where your thumb points along the direction of the current flow and the rest of your fingers will curl along the $\vec{j}$-direction inside the loop.

With $N$ turns the field is simply multiplied by $N$:

$$
\vec{B} = \frac{\mu_0 NI}{2R}\vec{j}
$$

The magnetic field at a point along the axis of a current carrying loop:

$$
\vec{B} = \frac{\mu_0 I R^2}{2(x^2 + R^2)^{3/2}}\vec{j}
$$

Where $x$ is the distance between the center of the current loop and the point at which we evaluate the $\vec{B}$-field.

### Magnetic Field in a Solenoid

A solenoid is a classical coil, see Figure 5 *(Figure 6 below)*.

The magnitude of the $\vec{B}$-field inside an ideal infinitely long solenoid is given by:

$$
B = \mu_0 nI = \mu_0 \frac{N}{L}I
$$

Where:

- $n = N/L$ is the number of windings per unit length.
- To determine the direction of the field, use the right-hand rule.

### Magnetic Field in a Toroid

A toroid is a donut-shaped coil and can be seen in Figure 5 *(Figure 6 below)*.

The magnitude of the $\vec{B}$-field inside an ideal toroid is:

$$
B = \frac{\mu_0 NI}{2\pi r} \qquad \text{(Inside Toroid)}
$$

Where:

- $N$ is the number of turns of the wire.
- $r$ is the distance between the point at which the $\vec{B}$-field is calculated and the middle of the solenoid *(toroid)*.
- The direction of the $\vec{B}$-field can be found by using the right-hand rule.

Outside of an ideal toroid the field is zero:

$$
B = 0 \qquad \text{(Outside Toroid)}
$$

[Diagram: Figure 6 — Two side-by-side magnetic coil diagrams. **Left (Solenoid):** A vertical helical copper coil with current $I$ entering from the bottom left and exiting at the top right; four blue closed magnetic field lines ($\vec{B}$) run straight upward uniformly through the interior of the coil and loop symmetrically downward outside on the left and right. **Right (Toroid):** A donut-shaped gray core wrapped tightly with copper wire windings, with current $I$ entering and exiting on the right; a circular blue magnetic field line labeled $\vec{B}$ runs counterclockwise inside the core at radius $r$ measured from the central axis of the toroid.]

*Figure 6: Left: sketch of a solenoid with B-field lines. Right: A toroid with internal B-field.*

## Electromagnetic Induction

### Magnetic Flux

The magnetic flux is a measurement of the amount of magnetic field lines through a given surface area:

$$
\Phi_m = \int_S \vec{B} \cdot \hat{n}\,dA
$$

Where:

- The integral is a surface integral, e.g. for a rectangular surface the integral becomes $\iint dx\,dy$.
- $\hat{n}$ is the normal vector. If the surface is closed, such as a sphere, then the normal vector per convention points outwards. If the surface is open then pick a direction around the edge of the surface that you define as positive, and then determine the direction of $\hat{n}$ with the right-hand rule.

For a uniform magnetic field:

$$
\Phi_m = BA\cos(\theta)
$$

Where:

- $A$ is the area of the surface.
- $\theta$ is the angle between the magnetic field and the surface's normal vector.

### Faraday's Law

An induced electromotive force (emf) is a voltage generated in a closed circuit or conductor when it experiences a changing magnetic field or moves through a magnetic field.

Faraday's law expresses the emf as:

$$
\varepsilon = -N\frac{d\Phi_m}{dt}
$$

Where:

- $N$ is the number of windings in the closed circuit where the emf is generated.
- $d\Phi_m/dt$ is the time derivative of the magnetic flux.
- For a single loop $N = 1$.

### Lenz's Law

The induced current produces a magnetic field that opposes the change in magnetic flux that caused it. The negative sign in Faraday's law represents Lenz's law.

To use Lenz's law to find direction of emf do:

- Determine the direction of the applied external $\vec{B}$-field.
- Determine whether its magnetic flux is increasing or decreasing.
- Now determine the direction of the induced $\vec{B}$-field. The induced magnetic field tries to reinforce a magnetic flux that is decreasing or opposes a magnetic flux that is increasing.
- Use the right-hand rule to determine the direction of the induced current $I$ that is responsible for the induced magnetic field.
- The direction of the induced emf can now drive a current in this direction.

### Induced Emf

Motional emf for a straight conductor moving perpendicular to a magnetic field (see figure 13.12 in the book) is given by:

$$
\varepsilon = BLv
$$

Where:

- $L$ is the length of the straight conductor.
- $v$ is the velocity of the moving conductor.

### Induced Electric Field

A changing magnetic field induces a circulating electric field:

$$
\oint_C \vec{E} \cdot d\vec{l} = -\frac{d\Phi_m}{dt}
$$

Where:

- $\oint_C$ represents the line integral around the circuit.
- This is the integral form of Faraday's law.

---

# 10. Appendix: Physics Fundamentals

## Trigonometry

To use trigonometric relations, it is very important to be able to identify which side in a right triangle is opposite to the angle, and which is adjacent. These two terms are illustrated below along with the hypotenuse:

[Diagram: Six right triangles in various orientations showing a marked acute angle $\theta$ and right-angle square. In every orientation, the purple side opposite the right angle is labeled `hyp` (hypotenuse), the green side touching $\theta$ and the right angle is labeled `adj` (adjacent to $\theta$), and the brown side across from $\theta$ is labeled `opp` (opposite $\theta$). A legend at the bottom confirms: purple = `hyp` (hypotenuse), green = `adj` (adjacent to $\theta$), brown = `opp` (opposite $\theta$).]

First, identify which side lengths and/or angles are known, and which are unknown (and need to be determined). Then, find a suitable trigonometric relation in which only one parameter is unknown. Substitute the known side lengths and/or angles into the relation, and isolate the unknown.

### Sine

The sine of an angle in a right triangle is the ratio of the side length opposite to the angle to the length of the hypotenuse:

$$
\sin(\theta) = \frac{\text{opp}}{\text{hyp}}
$$

### Cosine

The cosine of an angle in a right triangle is the ratio of the side length adjacent to the angle to the length of the hypotenuse:

$$
\cos(\theta) = \frac{\text{adj}}{\text{hyp}}
$$

### Tangent

The tangent of an angle in a right triangle is the ratio of the side length opposite to the angle to the side length adjacent to the angle:

$$
\tan(\theta) = \frac{\text{opp}}{\text{adj}}
$$

This relation is equivalent to the ratio between the sine and cosine of the angle:

$$
\tan(\theta) = \frac{\sin(\theta)}{\cos(\theta)}
$$

## Trigonometry in dot products and cross products

## Dot products

A dot product takes as input two vectors and returns a scalar, which is the sum of the pair-wise vector component products, e.g.:

$$
W = \vec{F} \cdot \vec{d} = \begin{bmatrix} F_x \\ F_y \end{bmatrix} \cdot \begin{bmatrix} d_x \\ d_y \end{bmatrix} = F_x d_x + F_y d_y
$$

Geometrically, a dot product can be understood as the product of the magnitude of the two vectors, scaled by how aligned they are (scaling factor: $+1$ for parallel vectors, $0$ for perpendicular vectors, $-1$ for antiparallel vectors).

The alignment of vectors is described by cosine of the angle between them, hence:

$$
W = |\vec{F}||\vec{d}|\cos(\theta)
$$

## Cross products

A cross product takes as input two vectors and returns a vector which is perpendicular to both input vectors. Hence, the cross product is perpendicular to the plane which is spanned by the two input vectors:

$$
\vec{\tau} = \vec{r} \times \vec{F} \implies \vec{\tau} \perp \vec{r} \land \vec{\tau} \perp \vec{F}
$$

[Diagram: Two 3-D geometric illustrations of the cross product $\mathbf{a} \times \mathbf{b}$ with equation $\|\mathbf{a} \times \mathbf{b}\| = \|\mathbf{a}\|\|\mathbf{b}\|\sin\theta$ below. Each shows two vectors (blue and orange) lying in a shaded horizontal plane at angle $\theta$ spanning a purple parallelogram, with a vertical green cross-product vector perpendicular to the plane (right-angle symbol shown). On the left, $\theta$ is larger (closer to $90^\circ$), giving a large parallelogram area and a tall green cross-product vector; on the right, $\theta$ is smaller (more aligned), giving a smaller parallelogram area and a shorter green cross-product vector.]

The direction of the cross product is given by the right-hand rule. The magnitude of the cross product is the product of the magnitudes of the input vectors, scaled by how perpendicular they are (scaling factor: $0$ for parallel or antiparallel vectors, $+1$ for perpendicular vectors). The perpendicularity of vectors is given by sine of the angle between them:

$$
|\vec{\tau}| = |\vec{r}||\vec{F}|\sin(\theta)
$$

## Overview of units

### SI-Units

| Base Quantity | SI-unit |
| :--- | :--- |
| Mass | kilogram ($\text{kg}$) |
| Length | meter ($\text{m}$) |
| Time | second ($\text{s}$) |
| Electrical current | ampere ($\text{A}$) |
| Thermodynamic temperature | kelvin ($\text{K}$) |
| Amount of substance | mole ($\text{mol}$) |
| Luminous intensity | candela ($\text{cd}$) |

### Common Derived Units

| Derived Quantity | Derived Unit | Unit in terms of SI-units | Unit in terms of derived units |
| :--- | :--- | :---: | :---: |
| Force | newton ($\text{N}$) | $\text{kg}\cdot\text{m}\cdot\text{s}^{-2}$ | |
| Energy | joule ($\text{J}$) | $\text{kg}\cdot\text{m}^2\cdot\text{s}^{-2}$ | $\text{N}\cdot\text{m}$ |
| Power | watt ($\text{W}$) | $\text{kg}\cdot\text{m}^2\cdot\text{s}^{-3}$ | $\text{J/s}$ |
| Pressure | Pascal ($\text{Pa}$) | $\text{kg}\cdot\text{m}^{-1}\cdot\text{s}^{-2}$ | $\text{N/m}^2$ |
| Charge | coulomb ($\text{C}$) | $\text{A}\cdot\text{s}$ | $\text{J/V}$ |
| Electrical potential | volt ($\text{V}$) | $\text{kg}\cdot\text{m}^2\cdot\text{A}^{-1}\cdot\text{s}^{-3}$ | $\text{W/A}$, $\quad \text{J/C}$ |
| Frequency | hertz ($\text{Hz}$) | $\text{s}^{-1}$ | |
