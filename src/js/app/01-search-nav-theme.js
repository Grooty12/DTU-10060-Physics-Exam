const SEARCH_INDEX = [
  { title: 'Visual Diagram Studio: 2D Charges & V/E, Wires B-Field, B-Trajectory, Angular Mom., Disk Torque, FBD, Pulley, Orbit, Lenz', tags: 'draw diagram sketchpad visual q19 q20 q21 q22 q9 q10 q6 q5 q3 q26 triangle square compass rose fbd', mod: 'mod-diagrams', cat: 'Diagrams' },
  { title: 'EM Week 1–6 Extras: 1D Equilibrium, Closest Approach, HVDC, Metal n, Synchrotron eV, Dipole Flip, Mutual Induction', tags: 'hvdc synchrotron dipole flip mutual induction conduction electron density equilibrium closest approach', mod: 'mod-mag', cat: 'EM W1–W6' },
  { title: 'Constants, SI Prefixes, Unit Converter & Danish-English Glossary', tags: 'konstanter enheder glossary g R kB eps0 mu0', mod: 'mod-overview', cat: 'Overview' },
  { title: '1D Kinematics (Unit-Aware SUVAT km/h↔m/s + Constant Force F=ma), a(t)→v(t)→x(t) Distance Integrator & Catch-Up', tags: 'kinematik acceleration velocity displacement distance a-t graph area km/h catch up constant force newton N kraft masse mass pushed car F=ma 2025 Q2 Q7', mod: 'mod-kinematics', cat: 'L1–L2' },
  { title: '2D Projectile Motion, Circular & Relative Velocity', tags: 'skrå kast projektil cirkelbevægelse relativ bevægelse 2025 Q3', mod: 'mod-kinematics', cat: 'L2' },
  { title: 'Inverse Projectile Target-Finder, River Round-Trip Ratio & 3D Vector Dot/Cross', tags: 'inverse projectile target range height river boat current upstream downstream crosswind heading 3D vector dot cross product angle June 2025 Q5 Summer 2024 Q5', mod: 'mod-kinematics', cat: 'L2' },
  { title: 'Error Propagation (Independent/Dependent, % Relative & Unknown ?) + DTU 1-2-3 Rounding', tags: 'usikkerhed fejlophobning procent percent unknown relative uncertainties 2024 Q2 2025 Q4', mod: 'mod-uncertainty', cat: 'L3' },
  { title: 'Multi-Instrument Reading Comparator (Random s vs Systematic Bias), Stats & Curve Fitter', tags: 'måleserie sammenlign readings systematic random standardafvigelse power law fit 2025 Q5', mod: 'mod-uncertainty', cat: 'L3–L4' },
  { title: 'Dimensional Analysis & Natural Scales Matrix Solver', tags: 'naturlige skalaer dimensionsanalyse matrix Q3', mod: 'mod-uncertainty', cat: 'L4' },
  { title: 'Inclined Plane, Static/Kinetic Friction, Table-Pulley, Atwood & Elevator Cable Tension', tags: 'kræfter gnidning skråplan trisse newton elevator lift elevatorkabine kabel snorkraft cable tension apparent weight slowing down decelerating 2024 Q5 Q6 2025 Q6', mod: 'mod-forces', cat: 'L5–L6' },
  { title: 'Springs (Hooke Law), Air Drag, Terminal Velocity, Conical Pendulum & Rotor', tags: 'fjeder luftmodstand stokes drag terminal hastighed konisk pendul Q7', mod: 'mod-forces', cat: 'L6' },
  { title: 'Stacked Blocks with Friction (Stick or Slip) & Two Boxes + Movable Pulley', tags: 'klodser ovenpå hinanden stacked blocks friktion slip slide top bottom centre of mass movable pulley trisse to kasser hanging mass constant velocity mu 2025 June Q8 training Q9', mod: 'mod-forces', cat: 'L5–L6' },
  { title: 'Banked Curve (Ideal & Friction), Stokes Linear Drag (6πηrv) & Inverse Incline', tags: 'banked curve doseret sving stokes drag viscosity viskositet inverse incline skier air resistance Training 2025 Q8 June 2025 Q9', mod: 'mod-forces', cat: 'L6' },
  { title: 'Circular Motion: Radius from rpm & a_c (Centrifuge, "8500 g")', tags: 'centrifuge centrifuge omdrejninger rpm centripetal acceleration radius rotor cirkelbevægelse June 2025 Q7', mod: 'mod-kinematics', cat: 'L2' },
  { title: 'Pendulum Launched with Speed v₀: Tension at Angle, Vertical Loop & Slack String', tags: 'pendul snorkraft tension string horizontal vertical circle loop slack v0 June 2025 Q10', mod: 'mod-energy', cat: 'L8–L9' },
  { title: 'Spring Release / Explosion from Rest (Momentum Zero)', tags: 'fjeder spring release explosion blocks pushed apart impuls momentum June 2025 Q11', mod: 'mod-energy', cat: 'L10' },
  { title: 'Hanging Mass + Massive Pulley or Rolling Cylinder on Incline (a, v, ω ∝ √y)', tags: 'trisse med masse massive pulley falling box omega graph rolling cylinder incline rope axle energy Summer 2024 Q12 training Q11', mod: 'mod-rotation', cat: 'L11–L12' },
  { title: 'Whirling Mass on Rod: Tension, Stress σ = F/A & Minimum Diameter', tags: 'spænding stress carbon fibre fiber diameter tension centripetal mv2/R break Summer 2024 Q14', mod: 'mod-rotation', cat: 'L13' },
  { title: 'Numerical RK4 / Euler ODE Solver & Nonlinear Physical Pendulum', tags: 'bevægelsesligninger euler solve_ivp pendul svingninger resonans Q4', mod: 'mod-ode', cat: 'L7' },
  { title: 'Work, Energy Conservation, Lennard-Jones Potential & 1D Collisions', tags: 'arbejde energi impuls stød kollision elastisk uelastisk sammenstød crash rear-end lock together stick perfectly inelastic restitution docking wind cyclist 2024 Q8 2025 Q8', mod: 'mod-energy', cat: 'L8–L10' },
  { title: '2D Vector Impulse–Momentum, Mechanical Power (Fv cosφ) & General 1D Potential U(x) / ∫F(x)dx', tags: 'impulse 2D average force power work integral variable force potential energy equilibrium stability thermal ski jumper cyclist Dec 2025 Q8 Training 2025 Q6', mod: 'mod-energy', cat: 'L8–L10' },
  { title: 'Composite Moment of Inertia, Parallel-Axis Theorem & Hole Subtraction', tags: 'inertimoment parallelaksesætningen cylinder hul rotation', mod: 'mod-rotation', cat: 'L11' },
  { title: 'Rolling Without Slipping, Torque, Angular Momentum & Flywheel Stress', tags: 'rulning kraftmoment impulsmoment flywheel svinghjul stress 2024 Q10 2025 Q9', mod: 'mod-rotation', cat: 'L11–L13' },
  { title: 'Rotational SUVAT, Torque/Work/Power (τ=Iα), 3D Center of Mass & Particle–Rigid-Body Collision', tags: 'rotational suvat angular acceleration torque work power center of mass massecenter rotational collision bullet disk rod added inertia Summer 2024 Q13 Training 2025 Q12', mod: 'mod-rotation', cat: 'L11–L12' },
  { title: 'Ideal Gas Law (pV=nRT), Combined Gas Law (p₁V₁/T₁=p₂V₂/T₂) & Kinetic Theory', tags: 'idealgas combined snack bag kinetisk gasteori maxwell boltzmann vrms 2024 Q12 2025 Q11 Q12', mod: 'mod-thermo1', cat: 'E1–E2' },
  { title: 'Multi-Phase Calorimetry + Freezer COP, Expansion, Series Conduction & Radiation', tags: 'temperatur varme faseovergang freezer cop smeltevarme varmeledning stråling 2024 Q11 2025 Q10', mod: 'mod-thermo1', cat: 'E1' },
  { title: 'Generic Calorimetry (Q=mcΔT+mL), Two-Body Thermal Mixing & Mean Free Path (λ, τ)', tags: 'calorimetry kalorimetri mixing blanding equilibrium T_eq specific heat latent mean free path middelfrivejlængde collision time tau vrms', mod: 'mod-thermo1', cat: 'E1–E2' },
  { title: 'Curved & Open/Closed pV-Diagram Process Builder (Isobaric, Isochoric, Isothermal, Adiabatic)', tags: 'curved pv diagram open closed branch isothermal adiabatic carnot training 2025 Q13', mod: 'mod-thermo2', cat: 'E3–E4' },
  { title: 'Polygon pV-Cycle Diagram with System Entropy Change ΔS & Work/Heat Sign Analyzer', tags: 'kredsproces cyklisk pv diagram arbejde varme entropy entropi delta S 2024 Q14 2025 Q15', mod: 'mod-thermo2', cat: 'E3–E4' },
  { title: 'Heat Engines, Cascaded Engines, Carnot, Refrigerators, Heat Pumps & Entropy', tags: 'anden hovedsætning varmemaskine kølemaskine varmepumpe carnot entropi cop 2024 Q13 Q16 Q17 Q18 2025 Q14', mod: 'mod-thermo2', cat: 'E4–E5' },
  { title: 'Gravitation, Escape Velocity, Schwarzschild Black Hole & Kepler Orbits', tags: 'gravitation kredsløb undvigelseshastighed sort hul kepler ellipse Q9', mod: 'mod-grav', cat: 'E6' },
  { title: 'Circular Orbit Inverter (Any 2 of M, r, v, T, g) & Two-Radius Energy Transfer', tags: 'orbit inverter kepler period days star planet distance two radius energy launch fall transfer Training Q10', mod: 'mod-grav', cat: 'E6' },
  { title: 'Electrostatics (3D Superposition), Charged Ball Falling in Uniform E-Field + Gravity', tags: 'coulomb elektrisk felt potential ladning falling ball uniform E 2024 Q20 2025 Q16 Q17 Q18 Q19', mod: 'mod-elec', cat: 'E7–E8' },
  { title: 'Resistance Ratio, Resistivity R(T), Drift Velocity, Ohm Law & Power', tags: 'modstand resistivitet drifthastighed ohm effekt strøm Q19', mod: 'mod-elec', cat: 'E8' },
  { title: 'Uniform E-Field Motion (1D/2D + Sheet σ), Electric Dipole (p, V, τ, U) & Source Forces', tags: 'electric dipole dipol torque pE floor ceiling infinite sheet sigma 2D deflection current density conductivity June 2025 Q20 Training Q18', mod: 'mod-elec', cat: 'E7–E8' },
  { title: '3D Right-Hand Rule, Lorentz Force, Velocity Selector, Cyclotron & Hall Probe', tags: 'højrehåndsregel lorentz magnetfelt hall massespektrometer 2024 Q21 Q23 Q24 Q25 2025 Q21 Q22', mod: 'mod-mag', cat: 'E9–E10' },
  { title: '4-Wire Square Zero-B Solver, Loop Near Wire, Biot-Savart, Core χ & Dipole Flip', tags: 'biot savart 4 wires square loop near wire spole solenoide toroide 2024 Q22 2025 Q20', mod: 'mod-mag', cat: 'E10–E11' },
  { title: 'Interactive Lenz Law, Faraday Linear B(t) Induction, Motional EMF, Generators & Motors', tags: 'induktion faraday linear lenz generator elektromotor kommutator maxwell 2024 Q26 2025 Q23 Q24', mod: 'mod-mag', cat: 'E11–E12' },
  { title: 'Generic Lorentz/Wire Force (qvB, ILB), Magnetic Dipole (μ, τ, U), Hall/Mass Spec Inverter & 2D Multi-Wire B(P)', tags: 'lorentz qvB ILB sin theta magnetic dipole torque NIA hall probe inverter mass spectrometer m/q multi wire superposition 2D B field', mod: 'mod-mag', cat: 'E9–E10' },
  ...EXAM_2025.map(q => ({ title: `Dec 2025 Q${q.q}: ${q.title}`, tags: `2025 exam Q${q.q} ${q.ans} ${q.steps}`, mod: 'mod-exam', cat: `2025 Q${q.q}`, action: q.load })),
  ...EXAM_QS.map(q => ({ title: `Dec 2024 Q${q.q}: ${q.title}`, tags: `2024 exam Q${q.q} ${q.ans} ${q.steps}`, mod: 'mod-exam', cat: `2024 Q${q.q}`, action: q.load })),
  ...EXAM_PATTERNS.map(q => ({ title: `Pattern ${q.q}: ${q.title}`, tags: `pattern training 2026 2025 ${q.ans} ${q.steps}`, mod: 'mod-exam', cat: `Pattern ${q.q}`, action: q.load }))
];

function switchMod(modId) {
  document.querySelectorAll('.module').forEach(m => m.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const target = $(modId);
  if (target) target.classList.add('active');
  const btn = document.querySelector(`.nav-btn[data-mod="${modId}"]`);
  if (btn) btn.classList.add('active');
  $('sidebar').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'instant' });
  redrawVisibleCanvases(modId);
}

function redrawVisibleCanvases(modId) {
  if (modId === 'mod-kinematics') { calcSuvat(); calcGraphIntegral(); calcProjectile(); }
  else if (modId === 'mod-ode') { runOde1D(); runDragProj(); }
  else if (modId === 'mod-energy') { calcLJ(); calcGenPotWork(); }
  else if (modId === 'mod-thermo2') { calcPvBuilder(); calcPvCycle(); }
  else if (modId === 'mod-grav') { calcElliptical(); }
  else if (modId === 'mod-rotation') { calcHangRot(); }
  else if (modId === 'mod-diagrams') { drawActiveDiagram(); }
}

function runSearch() {
  const q = $('globalSearch').value.trim().toLowerCase();
  const box = $('searchResults');
  if (!q) { box.classList.remove('open'); return; }
  // A pasted whole question (≥ 7 words) goes to the offline question router (03-question-router.js)
  if (QRUI.isQuestion(q)) { QRUI.render($('globalSearch').value, box); return; }
  const terms = q.split(/\s+/);
  const hits = SEARCH_INDEX.filter(it => {
    const hay = (it.title + ' ' + it.tags + ' ' + it.cat).toLowerCase();
    return terms.every(t => hay.includes(t));
  }).slice(0, 10);
  if (!hits.length) {
    box.innerHTML = '<div class="sr-item"><div class="sr-title" style="color:var(--ink-muted)">No matches found</div></div>';
  } else {
    box.innerHTML = hits.map((h, i) => `
      <div class="sr-item" data-idx="${i}">
        <div><div class="sr-title">${h.title}</div><div class="sr-meta">${h.tags.slice(0, 72)}</div></div>
        <span class="sr-tag">${h.cat}</span>
      </div>`).join('');
    box.querySelectorAll('.sr-item').forEach((el, idx) => {
      el.addEventListener('click', () => {
        const hit = hits[idx];
        box.classList.remove('open');
        $('globalSearch').value = '';
        if (hit.action) hit.action(); else switchMod(hit.mod);
      });
    });
  }
  box.classList.add('open');
}

function toggleTheme() {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  $('themeToggleBtn').textContent = next === 'light' ? 'Dark' : 'Light';
  const activeMod = document.querySelector('.module.active')?.id;
  if (activeMod) redrawVisibleCanvases(activeMod);
}

