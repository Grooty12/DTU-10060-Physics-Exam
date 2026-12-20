// ---------- QUESTION ROUTER: paste a whole exam question → most useful solver(s) ----------
// 100% offline. Pure scoring core (QR) + DOM glue (QRUI). The core has no DOM access so it can be
// evaluated in Node against labelled exam questions (module.exports guard at the bottom).
const QR = (() => {
  // ---- Normalisation -------------------------------------------------------------------------
  // Handles LaTeX source, plaintext ("20 deg C", "m/s^2", "1.6e-19 C", "mu_k") and text copied from rendered
  // math (KaTeX/MathJax/PDF), where symbols arrive as look-alike Unicode split over several lines.
  function normalize(text) {
    let s = String(text || '');
    s = s.replace(/[∘˚º]/g, '°');                        // ring operator / ring above / ordinal → degree (before NFKC eats them)
    s = s.normalize('NFKC');                             // µ→μ, ℃→°C, Ω-sign→Ω, ²→2, ⁻→−, full-width → ASCII
    s = s.replace(/[​-‍⁠﻿­]/g, '').replace(/[−–—]/g, '-').replace(/[×✕]/g, ' x ').replace(/∗/g, '*');
    s = s.replace(/\*\*/g, '^');                         // Python-style powers
    // Typst math: upright("m/s"), "kg", 10^(-19), frac(1, 2), 1.6 times 10, plus.minus, degree.c, k Omega
    s = s.replace(/\b(?:upright|bold|italic|op|vec|hat|arrow|overline|abs|norm|text|lr|serif|sans|cal)\(([^()]*)\)/g, ' $1 ');
    s = s.replace(/\bfrac\(([^(),]*),([^()]*)\)/g, ' $1 / $2 ').replace(/\b(?:sqrt|root)\(/g, ' sqrt(');
    s = s.replace(/([\^_])\(([^()]*)\)/g, '$1$2').replace(/"/g, '');
    s = s.replace(/\bplus\.minus\b|\bminus\.plus\b/g, '±').replace(/\bdegree\.c\b/g, '°C').replace(/\bdegree\.f\b|\bdegree\b(?=\s*[CcKk]\b)/g, '°');
    s = s.replace(/(\d)\s*(?:times|dot|dot\.op|ast)\s*(?=10\b)/g, '$1 x ');
    s = s.replace(/\\Omega\b/g, ' ohm ').replace(/(\d\s*(?:[kMmG]\s*)?)Omega\b/g, '$1ohm');   // Ω (Typst/LaTeX), not ω
    s = s.replace(/\^\s*\{?\s*\\circ\s*\}?/g, '°').replace(/\\circ/g, '°').replace(/\\(?:degree|textdegree)/g, '°');
    s = s.replace(/\\(?:text|mathrm|mathbf|boldsymbol|vec|hat|operatorname)\s*\{([^}]*)\}/g, ' $1 ');
    s = s.replace(/\\frac\s*\{([^}]*)\}\s*\{([^}]*)\}/g, ' $1 / $2 ');
    s = s.replace(/\\(cdot|times|quad|qquad|left|right|,|;|!)/g, ' ');
    s = s.replace(/\\(omega|alpha|theta|mu|rho|sigma|tau|epsilon|varepsilon|lambda|gamma|phi|pi|delta|Delta|Omega)\b/gi, ' $1 ');
    s = s.replace(/[${}\\]/g, ' ');
    s = s.replace(/±|\+\/-|\+-(?=\s*\d)/g, ' ± plus minus ').replace(/\s+/g, ' ');                          // copied math puts each glyph on its own line
    s = s.replace(/ω/g, ' omega ').replace(/α/g, ' alpha ').replace(/θ/g, ' theta ').replace(/μ/g, ' mu ')
         .replace(/ρ/g, ' rho ').replace(/σ/g, ' sigma ').replace(/τ/g, ' tau ').replace(/ε/g, ' epsilon ')
         .replace(/λ/g, ' lambda ').replace(/γ/g, ' gamma ').replace(/Δ|δ/g, ' delta ').replace(/Ω/g, ' ohm ');
    s = s.toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa').replace(/é/g, 'e');
    s = s.replace(/(\d)\s*e\s*([-+]?\d+)\b/g, '$1 x 10^$2');                       // 1.6e-19 → 1.6 x 10^-19
    s = s.replace(/(\d\s*)mu\s+(?=[a-z]{1,3}\b)/g, '$1mu');                         // "5 μ C" → "5 muc" (micro prefix)
    s = s.replace(/(\d\s*)([kmg])\s+ohm\b/g, '$1$2ohm');                         // "4.7 k Ω" → 4.7 kohm
    s = s.replace(/°\s*c\b|\bdeg(?:rees?)?\s*(?:c\b|celsius\b)|\bcelsius\b|\bfahrenheit\b/g, ' degc ')
         .replace(/°\s*k\b/g, ' k ').replace(/°/g, ' deg ');
    return s;
  }

  // ---- Units → dimension features (need a number in front so "A)" options / "T" symbols don't fire) ----
  const NUM = String.raw`(?:\d[\d.,]*|\d*\.\d+)(?:\s*(?:\*|x)?\s*10\s*\^?\s*-?\s*\d+)?\s*`;
  const UNIT_FEATS = [
    [String.raw`(?:k|m|g)?n\b(?!\s*\/)`, 'u_force'], [String.raw`(?:k|m)?g\b(?!\s*\/)`, 'u_mass'], [String.raw`tons?\b|tonnes?\b`, 'u_mass'],
    [String.raw`(?:k|c|m)?m\s*\/\s*s\s*\^?\s*2|m\s*\/\s*s\s*\/\s*s|m\s*s\s*\^?\s*-2`, 'u_accel'], [String.raw`(?:k|c|m)?m\s*\/\s*s\b(?!\s*\^)|km\s*\/\s*h|km\/t`, 'u_velocity'],
    [String.raw`(?:k|m|g)?j\s*\/\s*k\b`, 'u_entropy'], [String.raw`(?:k|m|g)?j\b(?!\s*\/)`, 'u_energy'], [String.raw`(?:k|m|g)?w\b`, 'u_power'],
    [String.raw`degc\b|kelvin\b|k\b(?!\s*g)`, 'u_temp'], [String.raw`(?:k|m|g)?pa\b|atm\b|bar\b`, 'u_pressure'],
    [String.raw`(?:m|d)?l\b|m\s*\^?\s*3\b|cm\s*\^?\s*3`, 'u_volume'], [String.raw`mol\b`, 'u_mol'],
    [String.raw`(?:n|mu|u|m)?c\b`, 'u_charge'], [String.raw`(?:k|m)?v\b(?!\s*\/)`, 'u_voltage'], [String.raw`v\s*\/\s*m\b|n\s*\/\s*c\b`, 'u_efield'],
    [String.raw`(?:m|mu)?a\b(?!\))`, 'u_current'], [String.raw`(?:m|mu)?t\b|tesla\b|gauss\b`, 'u_bfield'], [String.raw`(?:k|m)?ohm\b`, 'u_resist'],
    [String.raw`rpm\b|omdr`, 'u_rpm'], [String.raw`rad\s*\/\s*s`, 'u_angvel'], [String.raw`hz\b`, 'u_freq'],
    [String.raw`(?:m|c|k|mu|n)?m\b(?!\s*\/)`, 'u_length'], [String.raw`(?:m|mu|n)?s\b(?!\s*\/)|min\b|hours?\b|timer?\b`, 'u_time'],
    [String.raw`n\s*\/\s*m\b`, 'u_springk'], [String.raw`kg\s*m\s*\^?\s*2`, 'u_moi'], [String.raw`(?:m|g)?pa\b|n\s*\/\s*m\s*\^?\s*2`, 'u_stress'],
  ].map(([u, f]) => [new RegExp(NUM + '(?:' + u + ')', 'g'), f]);

  // ---- Phrases (on normalised text) → strong concept features ----
  const PHRASES = [
    [/stick(?:s)? together|lock(?:s|ed)? together|move(?:s)? (?:off )?as one|slide off as one|haenger sammen|klistrer sammen|sidder fast|fuldstaendig uelastisk|perfectly inelastic|completely inelastic|totally inelastic/, 'ph_stick'],
    [/head[- ]on|rear[- ]end|collid|collision|kollid|kollision|stoed|crash|impact(?:s)? (?:with|into)|bump|towards? each other|mod hinanden|strikes|hits (?:a|the|another)|rammer|shot into|skydes ind|embeds?|sidder fast i/, 'ph_collision'],
    [/elastic(?:ally)? collision|elastisk (?:stoed|kollision)/, 'ph_elastic'],
    [/constant (?:speed|velocity)|konstant (?:fart|hastighed)|uniform velocity/, 'ph_constvel'],
    [/constant (?:force|acceleration)|konstant (?:kraft|acceleration)/, 'ph_constacc'],
    [/slow(?:s|ing)? down|decelerat|brak(?:e|es|ing)|bremse|nedbremse|comes? to (?:a )?(?:complete )?(?:stop|rest)|standser|stopper/, 'ph_decel'],
    [/from rest|starts? (?:at|from) rest|released from rest|fra hvile|stillestaaende|standstill|stationary/, 'ph_rest'],
    [/free ?fall|frit fald|dropped|falls? from|slippes|tabes|thrown (?:vertically|straight) up|kastes lodret|lodret op/, 'ph_vertical'],
    [/projectile|thrown at an angle|launch angle|skraat kast|kastes skraat|range of|point of impact|nedslag|initial angle|vinkel(?:en)? .* vandret/, 'ph_projectile'],
    [/inclined? plane|incline|slope|skraaplan|haeldning|ramp|hill|bakke/, 'ph_incline'],
    [/pulley|trisse|over a (?:massless )?(?:frictionless )?(?:pulley|wheel)|atwood/, 'ph_pulley'],
    [/elevator|lift|elevatorkabine|elevatorstol/, 'ph_elevator'],
    [/on top of (?:each other|one another)|stacked|ovenpaa hinanden|top block|bottom block|oeverste klods|nederste klods/, 'ph_stacked'],
    [/spring|fjeder|hooke|compressed|sammenpresset|stretched|stramt/, 'ph_spring'],
    [/pendul|string (?:is|becomes) (?:horizontal|vertical)|snoren er (?:vandret|lodret)|swing|gynge/, 'ph_pendulum'],
    [/physical pendulum|fysisk pendul|thin (?:homogeneous )?(?:rod|stick|bar)|tynd (?:homogen )?stang|rod|stick(?!s? together)|(?<!\d\s?)bar\b|stang|bearing|leje|pivot|omdrejningspunkt|(?:rotation|central) axis|omdrejningsakse|akse/, 'ph_rod'],
    [/angular acceleration|vinkelacceleration|alpha/, 'ph_angacc'],
    [/conical pendulum|konisk(?:e)? pendul|horizontal circle|vandret cirkel|cone|kegle|banked (?:curve|road|turn)|rotor wall|rotating (?:cylinder|drum) wall/, 'ph_conical'],
    [/circular (?:motion|path|orbit)|cirkelbevaegelse|centripetal|centrifuge|rpm|revolutions? per|omdrejninger|rotates? .* (?:per|\/) ?min/, 'ph_circular'],
    [/roll(?:s|ing)? without slip|rolls?\b|ruller|rulning|rolling/, 'ph_rolling'],
    [/moment of inertia|inertimoment|disk|disc|cylinder|flywheel|svinghjul|wheel|hjul/, 'ph_rigid'],
    [/angular momentum|impulsmoment|spins? (?:faster|slower)|placed on top of the first dis|falls onto the first dis/, 'ph_angmom'],
    [/torque|kraftmoment|lever arm|moment arm/, 'ph_torque'],
    [/orbit|planet|satellite|star\b|stjerne|kepler|omloebstid|orbital period|escape (?:velocity|speed)|undvigelses|black hole|sort hul|gravitational constant/, 'ph_orbit'],
    [/ellip/, 'ph_ellipse'],
    [/uncertaint|usikkerhed|\+-|±|plus\/minus|error propagation|fejlophobning|significant (?:digits|figures)|betydende cifre/, 'ph_uncert'],
    [/standard deviation|standardafvigelse|mean value|middelvaerdi|series of (?:measurements|identical)|serie af|samples?|proeve|sdom|measured (?:values|repeatedly)/, 'ph_stats'],
    [/instrument|voltmeter|reference|systematic|systematisk|random error|tilfaeldig/, 'ph_instrument'],
    [/natural scale|naturlige skala|dimension(?:al)? analys|dimensionsanalys|dimensionless|dimensionsloes|enhedsanalys/, 'ph_dimension'],
    [/power[- ]law|fit(?:ted|ting)?\b|curve_fit|np\.array|regression|data(?:punkter| points)|logaritm|log-log/, 'ph_fit'],
    [/graph|figure below shows|grafen|figuren (?:nedenfor )?viser|plot of|as a function of time|som funktion af tiden|area under/, 'ph_graph'],
    [/velocity (?:as a function of|vs\.?) time|v\s*\(\s*t\s*\)|hastigheden .* funktion af tiden|velocity-time|v-t/, 'ph_vt'],
    [/acceleration (?:as a function of|vs\.?) time|a\s*\(\s*t\s*\)|accelerationen .* funktion af tiden/, 'ph_at'],
    [/catch(?:es)? up|meet(?:s)?\b|moedes|indhente|same (?:time|height)|samme hoejde|at the same moment/, 'ph_meet'],
    [/relative to|relativt til|river|flod|current of the water|downstream|upstream|medstroems|modstroems|wind blows/, 'ph_relative'],
    [/free[- ]body|force diagram|kraftdiagram|in contact with the ground|kontakt med jorden|runs?\b|running|walk|swim|loeber|svoemme|forces? (?:act|acting|shown)|which (?:of the )?forces|hvilke kraefter|how many forces|hvor mange kraefter/, 'ph_fbd'],
    [/friction|gnidning|friktion|rough|ru (?:overflade|underlag)|smooth|glat|mu_?[sk]|kinetic friction coefficient|friktionskoefficient/, 'ph_friction'],
    [/drag|air resistance|luftmodstand|terminal (?:velocity|speed)|stokes|wind/, 'ph_drag'],
    [/work done|arbejde(?:t)? (?:udfoert|udført)|thermal energy|termisk energi|energy (?:is )?(?:lost|dissipated|generated)|heat generated|kinetic energy|potential energy|kinetisk energi|potentiel energi|mechanical energy/, 'ph_energy'],
    [/stress|spaending(?:sfaktor)?|tensile|break(?:s)?\b|knaekker|fiber|carbon|kulfiber|diameter/, 'ph_stress'],
    [/differential equation|differentialligning|ode\b|solve_ivp|euler|numerical|numerisk|simulat/, 'ph_ode'],
    [/oscillat|svingning|harmonic|period of (?:the )?(?:pendulum|oscillation)|svingningstid/, 'ph_oscillation'],
    // Thermo
    [/ideal gas|idealgas|ideal(?:e)? gas|moles?\b|mol\b|pv ?= ?nrt|containers?|beholder|tanks?\b|sealed|rigid (?:steel )?(?:container|tank|vessel)|vessel|gas bottle|gasflaske|lukket beholder/, 'ph_idealgas'],
    [/kinetic (?:theory|gas)|kinetisk gasteori|rms|root mean square|molecul|molekyl|average (?:kinetic|translational)|fusion|deuterium|tritium|million degrees/, 'ph_kinetic'],
    [/heat(?:s|ed|ing)?\b|varme|boil|koge|kog|melt|smelt|freez|fryse|ice\b|isen\b|isterning|water|vand|specific heat|specifik varmekapacitet|calorim|latent|warm(?:s)? up|opvarm/, 'ph_heat'],
    [/conduct|varmeledning|ledningsevne|thermal conductivity|radiat|straaling|insulat|isoler|thickness|tykkelse/, 'ph_conduction'],
    [/expan|udvidelse|udvider|linear expansion|thermal expansion/, 'ph_expansion'],
    [/pv[- ]?diagram|p ?v ?-?diagram|cycle|kredsproces|cyclic|a ?-?> ?b ?-?> ?c|state (?:point|a|b)|punkt(?:et)? [a-d]\b|point [a-d]\b/, 'ph_cycle'],
    [/isotherm|isobar|isochor|isokor|adiabat|piston|stempel|compress(?:ed|ion)? (?:slowly|reversibl)|reversib|gamma ?=|volume (?:becomes|decreases|is reduced)|volumen(?:et)? bliver/, 'ph_process'],
    [/entrop/, 'ph_entropy'],
    [/heat engine|varmemaskine|refrigerator|koeleskab|koelemaskine|heat pump|varmepumpe|carnot|efficiency|virkningsgrad|cop\b|ydelsesfaktor|t_?h\b|t_?c\b|q_?h\b|q_?c\b|reservoir/, 'ph_engine'],
    // E&M
    [/point charges?|punktladning|charges? (?:are )?placed|coulomb|electron|elektron|proton|ladning(?:en)?|charge q|\bq\b ?=|equilateral|ligesidet|square in the x-?y|kvadrat/, 'ph_charges'],
    [/electric field|elektrisk(?:e)? felt|field lines|feltlinjer|e-?field|uniform(?:t)? (?:electric )?field|homogen(?:t)? (?:elektrisk )?felt/, 'ph_efield'],
    [/potential (?:difference|energy of the (?:charge )?configuration)|elektrisk potential|voltage|spaendingsforskel|equipotential/, 'ph_potential'],
    [/plane|plate|sheet|plade|gulv|floor (?:is )?(?:insulating|covered)|surface charge|ladningstaethed|charge density/, 'ph_plane'],
    [/resist|modstand|ohm|current (?:in|through) (?:the )?(?:wire|circuit|resistor)|circuit|kredsloeb|power (?:dissipat|loss)|effekt/, 'ph_circuit'],
    [/magnetic field|magnetfelt|magnetisk(?:e)? felt|b-?field|tesla|right[- ]hand|hoejrehaand|lorentz|qv ?x ?b|v ?x ?b/, 'ph_bfield'],
    [/wire|ledning|ledere?\b|current-carrying|stroemfoerende|solenoid|spole|coil|biot|ampere|loop|sloejfe|ring\b|rectangle|rektangel/, 'ph_wire'],
    [/moves? into|shoot(?:s)? (?:up|into)|enters|curves?|bane|trajectory|radius of (?:the |its )?(?:circular )?(?:motion|path|orbit)|cyclotron|mass spectrom|ion\b|chlor|velocity selector/, 'ph_trajectory'],
    [/induc|lenz|faraday|flux|emf|generator|motor|time-?varying|tidsligt varierende|changing magnetic/, 'ph_induction'],
  ].map(([re, f]) => [new RegExp('(?<![a-z0-9_])(?:' + re.source + ')'), f]);

  // ---- Danish → English word map (normalised æøå → ae/oe/aa) ----
  const DA = {
    kraft: 'force', kraefter: 'force', kraeft: 'force', snorkraft: 'tension', snorkraften: 'tension', normalkraft: 'normal', tyngdekraft: 'gravity',
    masse: 'mass', massen: 'mass', hastighed: 'velocity', hastigheden: 'velocity', fart: 'speed', farten: 'speed', acceleration: 'acceleration',
    accelerationen: 'acceleration', tid: 'time', tiden: 'time', afstand: 'distance', strækning: 'distance', straekning: 'distance', hoejde: 'height',
    hoejden: 'height', vinkel: 'angle', vinklen: 'angle', bold: 'ball', bolden: 'ball', kugle: 'ball', kuglen: 'ball', klods: 'block', klodsen: 'block',
    klodser: 'block', kasse: 'box', kassen: 'box', bil: 'car', bilen: 'car', fly: 'aircraft', snor: 'string', snoren: 'string', reb: 'rope',
    fjeder: 'spring', fjederen: 'spring', trisse: 'pulley', trissen: 'pulley', skive: 'disc', skiven: 'disc', cylinder: 'cylinder', hjul: 'wheel',
    arbejde: 'work', arbejdet: 'work', energi: 'energy', energien: 'energy', effekt: 'power', impuls: 'momentum', impulsen: 'momentum',
    impulsmoment: 'angular momentum', kraftmoment: 'torque', inertimoment: 'inertia', vinkelhastighed: 'angular velocity',
    usikkerhed: 'uncertainty', usikkerheden: 'uncertainty', usikkerheder: 'uncertainty', maaling: 'measurement', maalinger: 'measurement', maalt: 'measured',
    temperatur: 'temperature', temperaturen: 'temperature', varme: 'heat', varmen: 'heat', tryk: 'pressure', trykket: 'pressure', rumfang: 'volume',
    volumen: 'volume', volumenet: 'volume', gas: 'gas', gassen: 'gas', stempel: 'piston', entropi: 'entropy', entropien: 'entropy', is: 'ice', vand: 'water', vandet: 'water',
    ladning: 'charge', ladningen: 'charge', ladninger: 'charge', felt: 'field', feltet: 'field', elektrisk: 'electric', elektriske: 'electric',
    magnetisk: 'magnetic', magnetiske: 'magnetic', magnetfelt: 'magnetic field', stroem: 'current', stroemmen: 'current', spaending: 'voltage',
    modstand: 'resistance', ledning: 'wire', ledningen: 'wire', spole: 'solenoid', partikel: 'particle', partiklen: 'particle',
    planet: 'planet', planeten: 'planet', stjerne: 'star', stjernen: 'star', bane: 'orbit', banen: 'orbit', omloebstid: 'period',
    gnidning: 'friction', friktion: 'friction', skraaplan: 'incline', vandret: 'horizontal', lodret: 'vertical', glat: 'smooth', ru: 'rough',
    falder: 'falls', falde: 'fall', kastes: 'thrown', skubbes: 'pushed', traekker: 'pulls', trukket: 'pulled', roterer: 'rotates', ruller: 'rolls',
    stoed: 'collision', kollision: 'collision', sammenstoed: 'collision', hvile: 'rest', konstant: 'constant', gennemsnitlig: 'average',
    retning: 'direction', retningen: 'direction', hoejre: 'right', venstre: 'left', op: 'up', ned: 'down', diagram: 'diagram', graf: 'graph',
    grafen: 'graph', figuren: 'figure', proeve: 'sample', serie: 'series', svingningstid: 'period', svingning: 'oscillation', pendul: 'pendulum',
    loddet: 'bob', lod: 'weight', centrifuge: 'centrifuge', radius: 'radius', diameter: 'diameter', maskine: 'engine', varmemaskine: 'heat engine',
    varmepumpe: 'heat pump', virkningsgrad: 'efficiency', kredsproces: 'cycle', proces: 'process', processen: 'process',
    stang: 'rod', stangen: 'rod', leje: 'bearing', lejet: 'bearing', akse: 'axis', aksen: 'axis', vinkelacceleration: 'angular acceleration',
    gynge: 'swing', gyngen: 'swing', skud: 'bullet', projektil: 'projectile', projektilet: 'projectile', perle: 'bead', beholder: 'container',
    jorden: 'ground', underlag: 'surface', underlaget: 'surface', bord: 'table', bordet: 'table', last: 'load', lodder: 'weight', moenter: 'coin',
    periode: 'period', perioden: 'period', svingningstiden: 'period', kraftmomentet: 'torque', impulsmomentet: 'angular momentum', inertimomentet: 'inertia',
    fjederkonstant: 'spring constant', fjederkonstanten: 'spring constant', sammenpresset: 'compressed', udstrakt: 'stretched', loeber: 'runs', svoemmer: 'swims',
  };
  const EN_SYN = { lift: 'elevator', cab: 'elevator', speed: 'velocity', speeds: 'velocity', velocities: 'velocity', fast: 'velocity', quickly: 'velocity',
    weighs: 'mass', weight: 'mass', heavy: 'mass', disk: 'disc', puck: 'block', crate: 'box', sled: 'box', car: 'car', cars: 'car', truck: 'car',
    rope: 'string', cable: 'string', cord: 'string', thread: 'string', tension: 'tension', pull: 'pull', pulls: 'pull', pulled: 'pull', pushed: 'push', pushes: 'push',
    deceleration: 'acceleration', accelerates: 'acceleration', accelerating: 'acceleration', accelerate: 'acceleration', far: 'distance', travel: 'distance', travels: 'distance',
    long: 'distance', height: 'height', high: 'height', tall: 'height', coefficient: 'coefficient', voltage: 'voltage', emf: 'induction' };

  const STOP = new Set(('a an the of and or to in on at by for with from as is are was were be been being this that these those it its into onto over under than then there their they them ' +
    'which what who whom whose how when where why will would shall should can could may might must do does did done has have had having not no yes all any each every some such ' +
    'following correct statements statement option options answer answers know dont don t s one two three four five six seven eight nine ten given value values ' +
    'shown figure below above assume assuming find determine calculate compute what\'s if so also only same about approximately approx just after before now ' +
    'en et den det de der som og eller af til i paa med fra for er var blive bliver har have ikke kan skal vil hvad hvilken hvilke hvor hvordan naar ved om ' +
    'saa sig sin sit sine hans hendes vi du jeg man denne dette disse to tre fire fem seks syv otte ni ti nedenfor ovenfor vist viser svar korrekt korrekte udsagn ' +
    'spoergsmaal question dansk english engelsk version ved ikke').split(/\s+/));

  function stem(w) {
    if (w.length <= 4 || w.startsWith('ph_') || w.startsWith('u_')) return w;
    for (const suf of ['ations', 'ation', 'ings', 'ing', 'edly', 'ness', 'ies', 'ied', 'es', 'ed', 'ly', 's', 'erne', 'ene', 'ens', 'et', 'en', 'er', 'e']) {
      if (w.endsWith(suf) && w.length - suf.length >= 4) return w.slice(0, -suf.length);
    }
    return w;
  }
  function wordTokens(norm) {
    const out = [];
    for (let w of norm.split(/[^a-z0-9_]+/)) {
      if (!w || /^\d/.test(w) || w.length < 2 || STOP.has(w)) continue;
      if (DA[w]) { DA[w].split(' ').forEach(x => out.push(stem(EN_SYN[x] || x))); continue; }
      w = EN_SYN[w] || w;
      out.push(stem(w));
    }
    return out;
  }
  // Full feature extraction: stemmed words + bigrams + unit features + phrase features
  function tokens(text, opts = {}) {
    const norm = normalize(text);
    const words = wordTokens(norm);
    const toks = words.slice();
    if (opts.bigrams !== false) for (let i = 0; i + 1 < words.length; i++) toks.push(words[i] + '_' + words[i + 1]);
    for (const [re, f] of UNIT_FEATS) { re.lastIndex = 0; if (re.test(norm)) toks.push(f); }
    for (const [re, f] of PHRASES) if (re.test(norm)) toks.push(f);
    return toks;
  }

  // ---- BM25 index ----
  function buildIndex(docs, k1 = 1.2, b = 0.75) {
    const N = docs.length, df = new Map();
    const tfs = docs.map(d => {
      const tf = new Map();
      for (const t of d.tokens) tf.set(t, (tf.get(t) || 0) + 1);
      for (const t of tf.keys()) df.set(t, (df.get(t) || 0) + 1);
      return tf;
    });
    const avgdl = docs.reduce((s, d) => s + d.tokens.length, 0) / Math.max(1, N);
    const idf = t => { const n = df.get(t) || 0; return Math.log(1 + (N - n + 0.5) / (n + 0.5)); };
    function score(qTokens, i) {
      const tf = tfs[i], dl = docs[i].tokens.length; let s = 0; const hits = [];
      const seen = new Set();
      for (const t of qTokens) {
        if (seen.has(t)) continue; seen.add(t);
        const f = tf.get(t); if (!f) continue;
        const w = (t.startsWith('ph_') ? PHRASE_W : t.startsWith('u_') ? UNIT_W : t.includes('_') ? BIGRAM_W : 1);
        s += w * idf(t) * (f * (k1 + 1)) / (f + k1 * (1 - b + b * dl / avgdl));
        hits.push(t);
      }
      return { s, hits };
    }
    return { docs, score, N };
  }
  let PHRASE_W = 2.0, UNIT_W = 0.6, BIGRAM_W = 0.8;

  // ---- Ranking: card text docs + labelled example questions (nearest-neighbour vote) ----
  function makeRouter(cards, examples, cfg = {}) {
    const alpha = cfg.alpha ?? 1.0;
    const cardIdx = buildIndex(cards.map(c => ({ key: c.key, tokens: tokens(c.text) })));
    const exIdx = buildIndex(examples.map(e => ({ key: e.key, id: e.id, tokens: tokens(e.text) })));
    return function rank(question, opts = {}) {
      const q = tokens(question);
      const exclude = opts.exclude || (() => false);
      const agg = new Map();
      const add = (key, s, hits, src) => {
        const a = agg.get(key) || { key, card: 0, ex: 0, hits: new Set(), exId: null };
        if (src === 'card') { a.card = s; } else if (s > a.ex) { a.ex = s; a.exId = src; }
        hits.forEach(h => a.hits.add(h)); agg.set(key, a);
      };
      let maxC = 1e-9, maxE = 1e-9;
      const cs = cards.map((c, i) => { const r = cardIdx.score(q, i); maxC = Math.max(maxC, r.s); return [c.key, r]; });
      const es = examples.map((e, i) => exclude(e) ? null : [e, exIdx.score(q, i)]).filter(Boolean);
      es.forEach(([, r]) => { maxE = Math.max(maxE, r.s); });
      cs.forEach(([k, r]) => add(k, r.s / maxC, r.hits, 'card'));
      es.forEach(([e, r]) => add(e.key, r.s / maxE, r.hits, e.id));
      return [...agg.values()]
        .map(a => ({ key: a.key, score: a.card + alpha * a.ex, card: a.card, ex: a.ex, exId: a.exId, hits: [...a.hits] }))
        .sort((x, y) => y.score - x.score);
    };
  }

  // token → the word the user actually typed (for readable "matched keyword" chips)
  function surface(text) {
    const m = new Map();
    for (const w of normalize(text).split(/[^a-z0-9_]+/)) {
      if (!w || /\d/.test(w) || w.length < 3 || STOP.has(w)) continue;
      const toks = DA[w] ? DA[w].split(' ').map(x => stem(EN_SYN[x] || x)) : [stem(EN_SYN[w] || w)];
      toks.forEach(t => { if (!m.has(t)) m.set(t, w); });
    }
    return m;
  }

  return {
    normalize, tokens, surface, buildIndex, makeRouter,
    setWeights(p, u, b) { PHRASE_W = p; UNIT_W = u; BIGRAM_W = b; },
  };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = QR;

// ---- Concept profiles: how exam questions that need each solver are typically worded ----
// Literal ph_* / u_* tokens are concept/unit features (see PHRASES / UNIT_FEATS); words are EN + DA.
const QR_PROFILES = {
  ucOut: 'convert unit conversion omregn enhed km/h m/s',
  suvOut: 'ph_constacc ph_decel ph_rest ph_vertical u_velocity u_accel u_force u_mass u_length u_time distance how far stopping distance travel runway takeoff braking brake constant acceleration pushed force newton second law reaches speed hvor langt',
  graphOut: 'ph_graph ph_vt ph_at area under curve graph velocity time acceleration time position at time distance travelled piecewise grafen arealet under kurven',
  meetOut: 'ph_meet ph_vertical two objects meet catch up same time same height ball thrown up another dropped where do they meet moedes indhenter',
  projOut: 'ph_projectile launch angle range maximum height point of impact thrown horizontally kast skraat kast vinkel nedslag u_velocity',
  circOut: 'ph_circular centripetal acceleration rpm revolutions period radius rotor centrifuge angular speed uniform circular motion',
  errOut: 'ph_uncert uncertainty error propagation independent dependent relative percent plus minus maximum force usikkerhed fejlophobning',
  multiInstOut: 'ph_instrument ph_stats instrument reference systematic random compare readings voltmeter same mass sample proeve',
  fitOut: 'ph_fit power law fit data points exponent log regression np.array curve_fit svingningstid parameter k',
  statOut: 'ph_stats mean standard deviation sdom measurement series sample repeated measurements middelvaerdi standardafvigelse',
  dimCheckOut: 'ph_dimension dimensional analysis check units consistent which expression has correct dimensions dimensionless units of dimensionsanalyse enhedsanalyse',
  incOut: 'ph_incline ph_friction ph_constvel incline slope angle friction coefficient slides down hill skier static kinetic skraaplan',
  pulOut: 'ph_elevator ph_pulley tension cable elevator cab person atwood two loads masses connected string runs over pulley released accelerate table hanging mass string tension snorkraft u_mass u_accel',
  drgOut: 'ph_drag air resistance drag terminal velocity stokes luftmodstand',
  conOut: 'ph_conical ph_circular conical pendulum rotor wall banked curve string cone angle horizontal circle rotating cylinder wall friction',
  odeOut: 'ph_ode differential equation numerical solve_ivp euler oscillation damped equation of motion bevaegelsesligning',
  oscOut: 'ph_oscillation ph_pendulum ph_rod period oscillation harmonic physical pendulum small angle small oscillations rod hangs from point pivot spring mass frequency swing',
  dpOut: 'ph_drag ph_projectile projectile with air drag wind trajectory',
  enOut: 'ph_energy ph_incline ph_friction work energy conservation kinetic potential thermal energy friction work done height speed at bottom skier ski jump wind cyclist hill u_energy',
  colOut: 'ph_collision ph_stick ph_elastic momentum conservation collision crash rear-end head-on stick together lock together docking inelastic elastic restitution impuls stoed kollision',
  ljOut: 'lennard jones potential intermolecular force equilibrium distance',
  moiOut: 'ph_rod ph_rigid moment of inertia composite parallel axis hole disk thin rod bar stick homogeneous about axis inertimoment',
  rollOut: 'ph_rolling ph_incline rolling without slipping race sphere cylinder hoop incline which reaches bottom first rolls ruller',
  angConsOut: 'ph_angmom ph_rigid ph_rod ph_collision angular momentum conservation disc dropped onto rotating disc spins skater omega bullet shot into cylinder bearing axis embeds',
  angPartsOut: 'ph_angmom angular momentum particles about origin r x p compare',
  fwOut: 'ph_rigid ph_stress flywheel energy storage maximum rotation speed material stress svinghjul',
  igOut: 'ph_idealgas ideal gas pressure volume temperature moles number of molecules container pv nrt how many moles u_pressure u_volume u_mol u_temp',
  calOut: 'ph_heat specific heat calorimetry melting boiling ice water heating time power phase change latent heat warms up raindrop u_temp u_power kog vand',
  expOut: 'ph_expansion thermal expansion linear expansion coefficient alpha length increases rail bridge rod heated volume expansion area expansion udvidelse',
  pvbOut: 'ph_cycle ph_process pv diagram graph process curved path work area',
  tpOut: 'ph_process isothermal isobaric isochoric adiabatic compression expansion gamma piston volume temperature final',
  cycOut: 'ph_cycle pv diagram cycle work heat sign w q positive negative a b c d kredsproces',
  engOut: 'ph_engine heat engine refrigerator heat pump carnot efficiency cop reservoir hot cold q_h q_c work',
  entOut: 'ph_entropy ph_process entropy change isothermal reversible second law delta s j/k u_entropy',
  grOut: 'ph_orbit planet star mass orbital period circular orbit escape velocity gravitational black hole u_mass',
  ellOut: 'ph_orbit ph_ellipse elliptical orbit kepler perihelion aphelion vis viva period radius',
  chgOut: 'ph_charges point charges coulomb force superposition electric field potential energy configuration square corners triangle electron proton u_charge charge charges force between two charges distance',
  edOut: 'ph_efield ph_plane ph_potential infinite plane line charge parallel plates potential difference surface charge density',
  efOut: 'ph_efield ph_plane charged ball particle falling in uniform electric field gravity charged particle room floor charge density',
  rrOut: 'ph_circuit resistance ratio two wires same material length diameter ratio resistivity r_a r_b which wire larger resistance',
  ohmOut: 'ph_circuit ohm law current voltage power resistor dissipated u_voltage u_current u_resist u_power',
  ew1Out: 'ph_charges equilibrium where is net force zero third charge placed between two charges on a line closest approach fired toward repelled stops',
  rhrOut: 'ph_bfield ph_wire right hand rule direction of force cross product lorentz force electron moving parallel wire direction u_bfield',
  vsOut: 'ph_bfield ph_trajectory velocity selector cyclotron radius of circular motion ion mass spectrometer charged particle in magnetic field hall u_bfield u_velocity u_charge radius of path proton electron moves perpendicular',
  bfOut: 'ph_bfield ph_wire magnetic field from current wire solenoid loop core force on loop current balance u_current u_bfield',
  lenzOut: 'ph_induction lenz direction of induced current magnet moves toward away loop ring clockwise counterclockwise opposes change',
  sqWOut: 'ph_wire ph_bfield four wires square centre field zero',
  lwOut: 'ph_wire ph_bfield square loop near long straight wire force on loop current i current I distance h',
  ew3Out: 'ph_bfield ph_trajectory synchrotron kinetic energy ev electron volt proton circular path radius accelerated through potential difference electric field over distance',
  stkOut: 'ph_stacked ph_friction blocks on top of each other stacked top block bottom block static kinetic friction between blocks smooth surface pull centre of mass klodser ovenpaa hinanden',
  mpOut: 'ph_pulley ph_friction ph_constvel two boxes tables movable pulley hanging mass rope symmetric friction coefficient',
  plOut: 'ph_pendulum ph_energy pendulum string tension horizontal vertical bob initial horizontal speed loop snorkraft snoren vandret',
  srOut: 'ph_spring ph_rest blocks pushed apart spring released compressed between explosion recoil momentum zero',
  hrOut: 'ph_pulley ph_rigid ph_rolling hanging mass falls string wound massive pulley mass M angular velocity omega cylinder rolling incline rope axle block falls distance',
  wsOut: 'ph_stress ph_circular whirling ball rotates horizontal plane rod fiber carbon maximum stress diameter break tension',
  dgElecOut: 'ph_charges ph_efield ph_potential point charges triangle square direction of electric field potential at point draw sketch u_charge',
  dgWireOut: 'ph_wire ph_bfield wires square straight wires magnetic field direction currents into out of plane',
  dgBtOut: 'ph_trajectory ph_bfield particle curves left right regions B1 B2 trajectory direction sign of charge into plane out of plane',
  dgAngOut: 'ph_angmom angular momentum particles compare L_A L_B ranking',
  dgTqOut: 'ph_torque ph_angacc torque forces on disc net torque compare lever arm rotation direction finger supports equilibrium disks a h angular acceleration',
  dgFbdOut: 'ph_fbd ph_friction free body diagram which forces act how many forces normal force friction direction box block pulled contact ground person runs walks static friction forward',
  dgKinOut: 'ph_graph direction of average acceleration change of velocity delta v turns car turns velocity acceleration vectors graphs x(t) v(t) a(t) bird vertical acceleration',
  dgPulOut: 'ph_pulley ph_graph ph_friction acceleration graph rough table pulled by hanging mass friction reverses breakaway force F = kt',
  dgOrbOut: 'ph_orbit ph_ellipse elliptical orbit velocity vectors where is speed largest focus',
  dgIndOut: 'ph_induction ph_graph induced current graph B(t) loop ring current as function of time',
  dgEfOut: 'ph_efield field lines density points strength of electric field largest A B C D',
  dgThOut: 'ph_engine thermodynamic device schematic t_h t_c q_h w which statements possible second law',
  relOut: 'ph_relative relative velocity river boat current downstream upstream crossing wind airplane heading ground speed rain falls car window relative to observer flod baad medstroems modstroems',
  cmpOut: 'ph_instrument compare two measurements standard score agree consistent discrepancy significant difference analog digital instrument resolution reading uncertainty sammenlign',
  dimScaleOut: 'ph_dimension natural scale combine constants form a time length mass exponents naturlige skalaer gravitational constant speed of light planck',
  sprOut: 'ph_spring spring constant hooke stretched compressed two people pull spring ends series parallel springs extension elongation u_springk fjeder fjederkonstant',
  blkOut: 'ph_collision bullet passes through block penetrates perforates double block two blocks bullet speed after leaving first block embeds second block skud',
  cgOut: 'ph_idealgas ph_process combined gas law p1 v1 t1 p2 v2 t2 sealed rigid tank heated pressure rises increases constant volume bag expands snack bag balloon tyre state 1 state 2 final pressure u_temp u_pressure',
  ktOut: 'ph_kinetic kinetic theory rms speed root mean square molecules molecular speed average translational kinetic energy maxwell boltzmann molar mass hydrogen oxygen nitrogen helium compare two gases same temperature degrees of freedom heat capacity cv cp gamma',
  htOut: 'ph_conduction heat conduction heat flow through wall layers series thickness thermal conductivity radiation stefan boltzmann emissivity heat loss window insulation pot rate of heat transfer ledningsevne u_power',
  casOut: 'ph_engine cascaded two engines combined two stage engine exhaust heat of first drives second overall efficiency engines in series',
  wrOut: 'ph_circuit resistivity temperature coefficient resistance at higher temperature drift velocity electrons current density wire cross section carrier density copper wire u_current',
  resNetOut: 'ph_circuit series parallel resistors equivalent resistance combination network resistors connected',
  hvOut: 'ph_circuit hvdc high voltage direct current power line transmission loss cable resistance power transmitted kv km',
  mnOut: 'conduction electrons per atom electron density metal mass density molar mass silver copper aluminium free electrons per cubic metre',
  ew5Out: 'ph_bfield ph_wire solenoid magnetic dipole moment flip energy hall strip hall voltage semiconductor carrier density field measurement',
  ew6Out: 'ph_induction mutual induction concentric loops inner loop outer loop dynamo bicycle magnet flux emf',
  farOut: 'ph_induction faraday emf magnitude linear b(t) changing flux rate of change motional emf rail rod moving generator rotating coil peak emf n turns area u_voltage',
  dgBoxOut: 'ph_bfield ph_trajectory rectangular box field region exit side radius ion enters leaves width height chlorine',
  dgMoiOut: 'ph_rod ph_rigid ph_oscillation moment of inertia frame point masses rods cross physical pendulum period pivot small oscillations bearing stick axis',
};
if (typeof module !== 'undefined' && module.exports) module.exports.PROFILES = QR_PROFILES;

// ---------- QRUI: DOM glue — builds card documents from the live page and renders suggestions ----------
const QRUI = (() => {
  const MIN_WORDS = 7;          // shorter input → ordinary keyword search
  let router = null, targets = null;
  const txt = el => (el ? el.textContent : '').replace(/\s+/g, ' ').trim();
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Split a card into one section per result box, so every sub-calculator is its own target.
  //  - stacked layout: a section is everything after the previous out-box up to and including its own
  //  - column layout (grid-3 / diag-split): the largest ancestor that contains only this out-box
  const OUTS = '.out-box[id]';
  const HEAD = '.card-sub[style], h3, h4, [style*="font-weight:700"], [style*="font-weight: 700"]';
  function sections(card) {
    const outs = [...card.querySelectorAll(OUTS)];
    return outs.map((out, i) => {
      let c = out;
      while (c.parentElement !== card && c.parentElement.querySelectorAll(OUTS).length === 1) c = c.parentElement;
      const els = [c];
      const isOut = p => p.matches(OUTS) || p.querySelector(OUTS);
      for (let p = c.previousElementSibling; p && !isOut(p); p = p.previousElementSibling) els.unshift(p);
      if (i === outs.length - 1) for (let n = c.nextElementSibling; n && !isOut(n); n = n.nextElementSibling) els.push(n);   // trailing notes/presets
      const head = els.map(e => (e.matches(HEAD) ? e : e.querySelector(HEAD))).find(Boolean);
      const hasCardHead = els.some(e => e.matches('.card-head') || e.querySelector('.card-head'));
      return { out, els, i, head: !hasCardHead && head ? txt(head) : null };
    });
  }
  // Sections hidden behind a mode selector need to be switched on before scrolling to them
  const REVEAL = {
    dgTqOut: () => { $('dgTqMode').value = 'disk'; toggleDgTqMode(); drawDgTorque(); },
    dgMoiOut: () => { $('dgTqMode').value = 'moi'; toggleDgTqMode(); drawDgTorque(); },
  };

  // One document per section: title ×2 (+ card title for sub-sections) + its labels, options, buttons + concept profile
  function build() {
    targets = [];
    document.querySelectorAll('.module .card, .diag-pane .card').forEach(card => {
      const cardTitle = txt(card.querySelector('.card-title'));
      const secs = sections(card);
      if (!cardTitle || !secs.length) return;
      const mod = card.closest('.module'), pane = card.closest('.diag-pane');
      const navBtn = mod && document.querySelector(`.nav-btn[data-mod="${mod.id}"] span`);
      for (const s of secs) {
        const key = s.out.id;
        if (!(key in QR_PROFILES)) continue;
        const title = s.head || cardTitle;
        const parts = s.head ? [title, title, cardTitle] : [title, title, txt(card.querySelector('.card-head .card-sub'))];
        s.els.forEach(e => e.querySelectorAll('label, option, button').forEach(el => parts.push(txt(el))));
        parts.push(QR_PROFILES[key]);
        targets.push({ key, cardKey: secs[0].out.id, card, els: s.els, sub: !!s.head, title, cardTitle, text: parts.join(' '),
          mod: mod ? mod.id : null, pane: pane ? pane.id : null, modName: pane ? 'Visual Diagram Studio' : txt(navBtn) });
      }
    });
    router = QR.makeRouter(targets.map(t => ({ key: t.key, text: t.text })), [], { alpha: 0 });
  }

  const FEAT_LABEL = { u_force: 'N', u_mass: 'kg', u_accel: 'm/s²', u_velocity: 'm/s', u_entropy: 'J/K', u_energy: 'J', u_power: 'W',
    u_temp: '°C/K', u_pressure: 'Pa', u_volume: 'L/m³', u_mol: 'mol', u_charge: 'C', u_voltage: 'V', u_efield: 'V/m', u_current: 'A',
    u_bfield: 'T', u_resist: 'Ω', u_rpm: 'rpm', u_angvel: 'rad/s', u_freq: 'Hz', u_length: 'm', u_time: 's', u_springk: 'N/m', u_moi: 'kg·m²', u_stress: 'Pa' };
  // Matched features as chips: concepts (accent) → words as typed in the question → units. Bigrams are skipped.
  function chips(hits, surf) {
    const seen = new Set(), out = [];
    const push = (lab, cls) => { if (lab && !seen.has(lab)) { seen.add(lab); out.push(`<span class="qr-chip${cls}">${esc(lab)}</span>`); } };
    hits.filter(h => h.startsWith('ph_')).forEach(h => push(h.slice(3), ' qr-chip-c'));
    hits.filter(h => !h.startsWith('ph_') && !h.startsWith('u_') && !h.includes('_')).forEach(h => push(surf.get(h), ''));
    hits.filter(h => h.startsWith('u_')).forEach(h => push(FEAT_LABEL[h], ''));
    return out.slice(0, 7).join('');
  }

  const isQuestion = q => q.trim().split(/\s+/).length >= MIN_WORDS;
  const CONT = /continuation|continued from|previous question|forrige spoergsmaal|fortsaettelse|same (?:situation|setup|system) as|samme (?:situation|system)/;

  function go(t) {
    $('searchResults').classList.remove('open');
    if (t.pane) openDiagram(t.pane); else switchMod(t.mod);
    if (REVEAL[t.key]) REVEAL[t.key]();
    const anchor = t.sub ? t.els[0] : t.card;
    anchor.style.scrollMarginTop = '72px';                     // clear the sticky top bar
    // after switchMod's own scroll-to-top has settled; instant, since a smooth scroll can be cancelled by it
    requestAnimationFrame(() => anchor.scrollIntoView({ behavior: 'auto', block: 'start' }));
    const flash = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
    flash(t.card, 'qr-flash');
    if (t.sub) t.els.forEach(el => flash(el, 'qr-sec'));
  }

  function render(q, box) {
    if (!router) build();
    const res = router(q).filter(r => r.score > 0).slice(0, 5);
    const norm = QR.normalize(q), surf = QR.surface(q);
    let html = `<div class="qr-head">Question router — most useful solvers for this question <span class="qr-sub">(offline keyword match, best first)</span></div>`;
    if (CONT.test(norm)) html += `<div class="qr-hint">This looks like a follow-up question — paste the original setup too for a better match.</div>`;
    if (!res.length) html += `<div class="sr-item"><div class="sr-title" style="color:var(--ink-muted)">No solver matched — try including the physical setup (objects, quantities, units).</div></div>`;
    const top = res.length ? res[0].score : 1;
    const byKey = new Map(targets.map(t => [t.key, t]));
    html += res.map((r, i) => {
      const t = byKey.get(r.key), pct = Math.round(100 * r.score / top);
      return `<div class="sr-item qr-item" data-idx="${i}">
        <div><div class="sr-title">${i + 1}. ${esc(t.title)}</div>${t.sub ? `<div class="sr-meta">in: ${esc(t.cardTitle)}</div>` : ''}<div class="qr-chips">${chips(r.hits, surf)}</div></div>
        <div class="qr-right"><span class="sr-tag">${esc(t.modName)}</span><div class="qr-bar"><span style="width:${pct}%"></span></div></div>
      </div>`;
    }).join('');
    box.innerHTML = html;
    box.querySelectorAll('.qr-item').forEach(el => el.addEventListener('click', () => go(byKey.get(res[+el.dataset.idx].key))));
    box.classList.add('open');
    return res;
  }

  return { isQuestion, render, build, rank: q => { if (!router) build(); return router(q); }, targets: () => targets };
})();
