/* ============================================================
   TOPIC som-08 — Springs
   Part 1: sections 1–5 (introduction, fundamentals,
   derivation of rate & Wahl stress, combinations & leaf
   springs, standard design cases + interactive spring lab)
   ============================================================ */

window.SOM08 = {
  meta: {
    title: "Springs",
    subtitle: "A helical spring is a torsion bar coiled for travel: k = Gd⁴/(8D³n) turns wire geometry into flexibility.",
    minutes: 80,
    level: "Core level",
    exam: "HMWSSB Manager (Civil) · Paper II"
  },

  sections: [],

  definitions: [
    { t: "Coiled helical spring", d: "A spring made by winding wire into a helix. Axial load twists the wire (torsion, Module 07), so spring rate and stress follow from the torsion formulas with the wire length unrolled." },
    { t: "Open-coiled spring", d: "A compression/tension spring whose coils are spaced apart (pitch greater than wire diameter), so it can deflect axially. The standard engineering spring of this module." },
    { t: "Closed-coiled spring", d: "A spring wound with coils touching (pitch ≈ wire diameter); used in torsion springs and where compact length matters. In torsion springs the working angle accumulates over many tightly wound coils." },
    { t: "Mean coil diameter (D)", d: "The centreline diameter of the helix. Wire diameter is d; spring index C = D/d. Outside diameter = D + d, inside = D − d." },
    { t: "Spring index (C)", d: "C = D/d, the manufacturability/stress index. Practical range ≈ 4–12: below 4, coiling is difficult and stress concentration severe; above 12, springs tangle and buckle easily." },
    { t: "Active coils (n)", d: "The coils unobstructed by end closures that actually flex (n_a). Total coils n_t includes inactive end coils. Stiffness uses active coils: k = Gd⁴/(8D³n_a)." },
    { t: "Free length & solid length", d: "Free length Lf is the unloaded length. Solid length Ls ≈ n_t·d is the fully compressed length (coils touching). Working deflection must keep Lf − δ above Ls (no coil bind)." },
    { t: "Spring rate (k)", d: "k = Gd⁴/(8D³n) (force/deflection, N/mm). Fourth power in wire diameter — the strongest lever in spring design." },
    { t: "Wahl factor (K)", d: "K = (4C−1)/(4C−4) + 0.615/C corrects the simple torsion stress 8PD/(πd³) for curvature (inner-fibre concentration) and direct shear. τmax = K·8PD/(πd³), at the inner fibre." },
    { t: "Leaf spring", d: "A beam-like spring of flat leaves (semi-elliptic, quarter-elliptic or full-elliptic). Bending of stacked leaves provides deflection and load capacity — vehicle suspensions are the classic case." },
    { t: "Semi-elliptic leaf spring", d: "The common vehicle spring: a master leaf formed into a half-ellipse with graduated leaves beneath, eyes at both ends, load at the centre. Analysed as two cantilevers back to back from the centre." },
    { t: "Squared and ground ends", d: "End coils closed and flattened (squared) or ground flat so the spring sits squarely on its seat; reduces effective active coils by ≈2 and prevents tilting/buckling." }
  ],

  revision: [
    "Rate: k = Gd⁴/(8D³n) N/mm (n = active coils). Deflection δ = P/k. Wire torque = PD/2; wire length = πDn.",
    "Uncorrected stress τ = 8PD/(πd³); corrected τmax = K·τ with Wahl K = (4C−1)/(4C−4) + 0.615/C, C = D/d.",
    "Design order: choose C (4–12) → wire d from τallow with Wahl → D = Cd → n from required k or δ → verify solid length/buckling.",
    "Open coils deflect axially (compression/tension springs); closed coils accumulate twist (torsion springs, φ = 64MDn/(Gd⁴)).",
    "Series springs: 1/k = Σ1/ki (softer, more deflection, same force). Parallel: k = Σki (stiffer, force shared by k).",
    "Solid length ≈ n_t·d (+ end allowances); never design working deflection into coil bind.",
    "Leaf spring (cantilever leaf): δ = WL³/(3EI), σmax = 6WL/(bt²). Semi-elliptic = two cantilevers from the centre.",
    "k ∝ d⁴/D³n: +10% wire diameter ≈ +46% rate; doubling coils halves the rate.",
    "G: steel 79 GPa, stainless ≈ 69 GPa, music wire ≈ 81 GPa — state the value used.",
    "Buckling: long narrow compression springs (Lf/D large) buckle sideways unless guided — check slenderness for unsupported mountings."
  ],

  examTips: [
    "Write k = Gd⁴/(8D³n) and τ = K·8PD/(πd³) with C = D/d before substituting. Most errors are exponent slips (d⁴ vs d³).",
    "Wahl K is not optional decoration: at C = 6 it is 1.25 (25% stress uplift at the inner fibre). Uncorrected answers understate τmax.",
    "Design with C first: pick C in 4–12, then d from τallow (d² = K·8PC/(πτallow) since D = Cd), then n from k.",
    "Series = compliances add (soft); parallel = rates add (stiff). Draw the combination before choosing the formula.",
    "θ/φ for torsion springs is in radians; rates Gd⁴/(64Dn) (N·mm/rad) — do not reuse the axial k formula.",
    "Check solid length: working deflection must leave clearance; coil bind spikes stress to solid contact."
  ]
};

/* ============================================================
   SECTION 1 — Introduction
   ============================================================ */
window.SOM08.sections.push(
{
  id: "intro",
  title: "Introduction",
  sub: "Springs turn force into controlled displacement — and store energy while doing it.",
  html: String.raw`
<p class="lead">Modules 05–07 sized members to <em>resist</em> deformation. Springs invert the brief: they are designed to <strong>deform, predictably and elastically</strong>, returning every joule of stored energy on unloading. A helical spring is literally a torsion bar from Module 07 coiled into a helix so that a small wire twist becomes a large, useful axial travel.</p>

<h3>What springs do in civil and water engineering</h3>
<ul>
  <li><strong>Isolation:</strong> spring mounts under pumps and compressors absorb vibration (rate k chosen so the forcing frequency sits well above the mount's natural frequency).</li>
  <li><strong>Valve and governor springs:</strong> control return force and seating — rate sets the crack pressure behaviour.</li>
  <li><strong>Vehicle suspensions:</strong> leaf and coil springs carry loads while allowing wheel travel; energy storage U = Pδ/2 sizes the ride.</li>
  <li><strong>Expansion/relief devices:</strong> spring-loaded supports allow thermal movement of pipes while carrying weight.</li>
  <li><strong>Counterbalance and return mechanisms:</strong> gates, brakes, clutches — torsion springs store angular energy.</li>
</ul>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">Torsion in disguise</b>
    <p>Pull a compression spring and every wire cross-section twists a little (Module 07). The axial deflection is just the accumulated twist unwound through the helix radius. That is why the rate formula contains G and d⁴ — it <em>is</em> the torsion equation with the wire length unrolled to πDn.</p>
  </div>
</div>

<h3>What you will be able to do</h3>
<p>By the end of this module you should be able to:</p>
<ul>
  <li>derive k = Gd⁴/(8D³n) and τ = 8PD/(πd³) from wire torsion;</li>
  <li>apply the Wahl correction and choose spring index C sensibly;</li>
  <li>design a compression spring for a required deflection (wire size, coil diameter, active coils);</li>
  <li>combine springs in series and parallel;</li>
  <li>analyse a leaf-spring cantilever and a torsion spring;</li>
  <li>check solid length and coil-bind margins.</li>
</ul>

<figure>
<svg viewBox="0 0 720 320" role="img" aria-labelledby="fig8-1t">
  <title id="fig8-1t">Open-coiled compression spring anatomy</title>
  <defs>
    <marker id="ar8a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
  </defs>

  <!-- spring (sine) -->
  <path d="M300 60 Q340 80 300 100 Q260 120 300 140 Q340 160 300 180 Q260 200 300 220 Q340 240 300 260" fill="none" stroke="#c07429" stroke-width="3"/>
  <line x1="250" y1="52" x2="350" y2="52" stroke="#6f8b93" stroke-width="2"/>
  <line x1="250" y1="268" x2="350" y2="268" stroke="#6f8b93" stroke-width="2"/>
  <text x="300" y="40" text-anchor="middle" font-size="11" fill="#5e707d">load P</text>

  <!-- callouts -->
  <text x="380" y="100" font-size="11" fill="#3d5a68">pitch: axial gap between coils</text>
  <text x="380" y="126" font-size="11" fill="#3d5a68">wire ⌀ d · mean coil ⌀ D · index C = D/d</text>
  <text x="380" y="152" font-size="11" fill="#3d5a68">free length Lf (unloaded)</text>
  <text x="380" y="178" font-size="11" fill="#3d5a68">active coils n flex; ends may be squared/ground</text>
  <text x="380" y="212" font-size="11" fill="#a8661f">deflection δ = P/k, k = Gd⁴/(8D³n)</text>
</svg>
<figcaption><b>Figure 1.</b> An open-coiled compression spring. Axial travel comes from twisting every millimetre of wire (total length πDn); the rate therefore depends on wire diameter to the fourth power.</figcaption>
</figure>

<p>Section 2 fixes the vocabulary (open/closed coils, index, lengths); Section 3 derives rate and Wahl stress from wire torsion; Section 4 covers series/parallel combinations and leaf springs; Section 5 gives the design workflow with a live spring lab.</p>
`
},

/* ============================================================
   SECTION 2 — Fundamental concepts
   ============================================================ */
{
  id: "fundamentals",
  title: "Fundamental Concepts",
  sub: "Open vs closed coils, spring index, active coils, free/solid lengths, and end conditions.",
  html: String.raw`
<h3>Open and closed coils</h3>
<ul>
  <li><strong>Open-coiled:</strong> pitch (axial distance between adjacent wire centrelines) exceeds the wire diameter, leaving gaps. Used for compression and extension springs that deflect axially.</li>
  <li><strong>Closed-coiled:</strong> coils wound touching (pitch ≈ d), no axial gaps. Used for torsion springs, where legs are twisted and the coils wind tighter in service.</li>
</ul>

<h3>Geometry that matters</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Symbol</th><th>Meaning</th><th>Typical range / note</th></tr></thead>
  <tbody>
    <tr><td>d</td><td>Wire diameter</td><td>Set by stress (Wahl) — the design variable</td></tr>
    <tr><td>D</td><td>Mean coil diameter</td><td>Chosen via index C = D/d</td></tr>
    <tr><td>C = D/d</td><td>Spring index</td><td>4–12 preferred; &lt;4 hard to coil, &gt;12 tangles</td></tr>
    <tr><td>n (nₐ)</td><td>Active coils</td><td>Coils free to flex; end coils closed/squared are inactive</td></tr>
    <tr><td>nₜ</td><td>Total coils</td><td>nₐ + inactive end coils (≈2 for squared-ground)</td></tr>
    <tr><td>Lf</td><td>Free length</td><td>Unloaded length</td></tr>
    <tr><td>Ls</td><td>Solid length</td><td>≈ nₜ·d (coils touching) — coil-bind limit</td></tr>
  </tbody>
</table>
</div>

<h3>Ends: plain, squared, ground</h3>
<p>Plain ends (wire simply cut) tilt under load. <strong>Squared ends</strong> close the last coil(s) to a flat pitch = d; <strong>ground ends</strong> additionally flatten the end face so the spring seats squarely. Each closed end removes about one active coil and adds one to solid length. Design drawings must state the end condition because it changes both k (through nₐ) and Ls.</p>

<h3>Leaf springs in brief</h3>
<p>A leaf spring is a stack of flat bars (leaves) clamped at the centre — the vehicle-suspension shape. The longest (master) leaf has eyes at its ends; graduated shorter leaves beneath share the bending. It is a <em>bending</em> spring (Module 05 cantilever), unlike the <em>torsion</em> coil spring. Section 4 derives it from the cantilever formulas.</p>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">Active coils flex; total coils occupy length</b>
    <p>Rate uses <em>active</em> coils nₐ; solid length uses <em>total</em> coils nₜ. Mixing them (rate with nₜ, or bind check with nₐ) is a standard examination trap. Squared-and-ground ends: nₐ ≈ nₜ − 2.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 3 — Derivation of rate and stress
   ============================================================ */
{
  id: "derivation",
  title: "Derivation — Rate k and Wahl Stress",
  sub: "Unroll the helix into Module 07's torsion bar: δ = PD³·8n/(Gd⁴), τ = 8PD/(πd³), then Wahl-correct.",
  html: String.raw`
<p>Isolate one coil of wire. An axial load P at the spring ends applies a torque T = P·D/2 to the wire (mean radius D/2). The wire of total length l = πDn twists by φ = Tl/(GJ) (Module 07), and that twist unwraps into axial deflection δ = φ·D/2. Every spring formula follows.</p>

<h3>Step 1 — Wire torque and length</h3>
<div class="math-block">\[ T=\frac{PD}{2},\qquad l=\pi D n,\qquad J_{\text{wire}}=\frac{\pi d^4}{32} \]</div>

<h3>Step 2 — Twist of the wire</h3>
<div class="math-block">\[ \phi=\frac{Tl}{GJ_{\text{wire}}} \]</div>
<p>(helix angle small, so the wire is treated as a straight torsion bar of length l).</p>

<h3>Step 3 — Axial deflection</h3>
<p>The end rotation φ at radius D/2 displaces the spring end axially by δ = φ·D/2:</p>
<div class="math-block">\[ \delta=\frac{D}{2}\cdot\frac{Tl}{GJ}=\frac{D}{2}\cdot\frac{(PD/2)(\pi Dn)}{G(\pi d^4/32)}=\frac{8PD^3n}{Gd^4} \]</div>
<p>Therefore the spring rate is</p>
<div class="math-block">\[ \boxed{k=\frac{P}{\delta}=\frac{Gd^4}{8D^3n}} \tag{1} \]</div>

<h3>Step 4 — Wire shear stress (uncorrected)</h3>
<p>The wire surface shear stress from torque T = PD/2 is, by Module 07 (τ = Tr/J):</p>
<div class="math-block">\[ \tau=\frac{T(d/2)}{J_{\text{wire}}}=\frac{(PD/2)(d/2)}{\pi d^4/32}=\boxed{\frac{8PD}{\pi d^3}} \tag{2} \]</div>

<figure>
<svg viewBox="0 0 720 320" role="img" aria-labelledby="fig8-2t">
  <title id="fig8-2t">Wahl correction: inner-fibre stress concentration in a spring wire</title>
  <defs>
    <marker id="ar8b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
  </defs>

  <!-- wire cross section -->
  <circle cx="250" cy="160" r="62" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <circle cx="250" cy="160" r="4" fill="#3d5a68"/>
  <text x="250" y="248" text-anchor="middle" font-size="11" fill="#3d5a68">wire section (d)</text>
  <text x="250" y="108" text-anchor="middle" font-size="11" fill="#a4442a">inner fibre: τmax ↑</text>
  <text x="250" y="272" text-anchor="middle" font-size="11" fill="#5e707d">outer fibre: lower τ</text>

  <!-- coil curve hint -->
  <path d="M330 110 Q390 140 330 170 Q270 200 330 230" fill="none" stroke="#c07429" stroke-width="2.4"/>

  <!-- notes -->
  <text x="470" y="110" font-size="11" fill="#3d5a68">two corrections at the inner fibre:</text>
  <text x="470" y="136" font-size="11" fill="#3d5a68">(i) curvature concentrates stress inward</text>
  <text x="470" y="162" font-size="11" fill="#3d5a68">(ii) direct shear adds on the same fibre</text>
  <text x="470" y="200" font-size="11" fill="#a8661f">τmax = K · 8PD/(πd³),  K = (4C−1)/(4C−4) + 0.615/C</text>
</svg>
<figcaption><b>Figure 2.</b> Why the Wahl factor exists: the curved wire concentrates torsional stress at the inner fibre, and the direct shear stress (P/A) adds to it at the same fibre. K(C) captures both effects as a multiplier on 8PD/(πd³).</figcaption>
</figure>

<h3>Step 5 — Wahl correction</h3>
<p>Equation (2) treats the wire as straight. In a coiled spring the inner fibre (smallest radius) carries higher stress from curvature, and the direct shear P/A adds at the same fibre. Wahl's factor combines both:</p>
<div class="math-block">\[ \boxed{K=\frac{4C-1}{4C-4}+\frac{0.615}{C},\qquad \tau_{\max}=K\cdot\frac{8PD}{\pi d^3}},\qquad C=\frac{D}{d} \tag{3} \]</div>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>C</th><td class="num">4</td><td class="num">5</td><td class="num">6</td><td class="num">8</td><td class="num">10</td><td class="num">12</td></tr>
  <tbody><tr><th>K</th><td class="num">1.404</td><td class="num">1.311</td><td class="num">1.253</td><td class="num">1.184</td><td class="num">1.145</td><td class="num">1.119</td></tr></tbody>
</table>
</div>
<p>At the preferred C ≈ 6–8 the correction is 18–25% — far beyond rounding. Designs that skip K unconservatively understate τmax.</p>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">d⁴ is the designer's superpower</b>
    <p>Rate scales with wire diameter to the fourth power and inversely with D³n. Need a stiffer spring? Grow d first (stress allows ∝ d⁻² at fixed C... check Wahl), adjust coils last. Basic 3 vs Basic 1 in the problems shows the lever at work.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 4 — Combinations, torsion springs, leaf springs
   ============================================================ */
{
  id: "combinations",
  title: "Combinations, Torsion Springs and Leaf Springs",
  sub: "Series softens, parallel stiffens; leaves bend where coils twist.",
  html: String.raw`
<h3>Springs in series and parallel</h3>
<p>Two springs in <strong>series</strong> (end to end) carry the same force P; deflections add:</p>
<div class="math-block">\[ \delta=\delta_1+\delta_2=P\left(\frac{1}{k_1}+\frac{1}{k_2}\right)\quad\Longrightarrow\quad \boxed{\frac{1}{k}=\frac{1}{k_1}+\frac{1}{k_2}} \]</div>
<p>The combination is <em>softer</em> than the softer spring (k &lt; min(k₁,k₂)) — series springs are compliant elements (travel, isolation).</p>
<p>In <strong>parallel</strong> (side by side, same deflection δ) forces add:</p>
<div class="math-block">\[ P=P_1+P_2=(k_1+k_2)\delta\quad\Longrightarrow\quad \boxed{k=k_1+k_2} \]</div>
<p>The combination is <em>stiffer</em> than the stiffest single spring, with force shared in proportion to k (Intermediate 2).</p>

<figure>
<svg viewBox="0 0 720 270" role="img" aria-labelledby="fig8-3t">
  <title id="fig8-3t">Springs in series and in parallel</title>
  <defs>
    <marker id="ar8c" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
  </defs>

  <!-- series (left) -->
  <path d="M150 40 Q185 55 150 70 Q115 85 150 100 Q185 115 150 130" fill="none" stroke="#c07429" stroke-width="2.4"/>
  <path d="M150 140 Q185 155 150 170 Q115 185 150 200" fill="none" stroke="#0f4c66" stroke-width="2.4"/>
  <text x="150" y="232" text-anchor="middle" font-size="11" fill="#3d5a68">series: same P,</text>
  <text x="150" y="248" text-anchor="middle" font-size="11" fill="#5e707d">1/k = 1/k1 + 1/k2 (softer)</text>

  <!-- parallel (right) -->
  <path d="M430 40 Q465 55 430 70 Q395 85 430 100 Q465 115 430 130 Q395 145 430 160" fill="none" stroke="#c07429" stroke-width="2.4"/>
  <path d="M550 40 Q585 55 550 70 Q515 85 550 100 Q515 115 550 130 Q585 145 550 160" fill="none" stroke="#0f4c66" stroke-width="2.4"/>
  <line x1="395" y1="48" x2="585" y2="48" stroke="#6f8b93" stroke-width="1.6"/>
  <line x1="395" y1="152" x2="585" y2="152" stroke="#6f8b93" stroke-width="1.6"/>
  <text x="490" y="232" text-anchor="middle" font-size="11" fill="#3d5a68">parallel: same δ,</text>
  <text x="490" y="248" text-anchor="middle" font-size="11" fill="#5e707d">k = k1 + k2 (stiffer)</text>
</svg>
<figcaption><b>Figure 3.</b> Series springs share force and add deflections (compliance adds). Parallel springs share deflection and add rates. The rules mirror springs-and-dashpots in dynamics, and the same algebra appears for capacitors in reverse.</figcaption>
</figure>

<h3>Torsion springs (closed coils)</h3>
<p>A torsion spring is wound close-coiled with legs; applied moment M twists the coils. With active coils nₐ, mean diameter D and wire d (Shigley/Khurmi form):</p>
<div class="math-block">\[ \phi=\frac{64MDn}{Gd^4}\quad\Longrightarrow\quad k_t=\frac{M}{\phi}=\frac{Gd^4}{64Dn}\ \text{(N·mm/rad)},\qquad \tau_{\max}=K_i\frac{8MD}{\pi d^3} \]</div>
<p>with the inner-fibre Wahl factor Kᵢ as before. Advanced Problem 2 sizes one: rate, moment at 90° twist, and corrected stress.</p>

<h3>Leaf springs — bending, not torsion</h3>
<p>A leaf spring deflects by <em>bending</em> (Module 05). The building block is the cantilever leaf: end load W on a leaf of length L, width b, thickness t:</p>
<div class="math-block">\[ \delta=\frac{WL^3}{3EI},\qquad \sigma_{\max}=\frac{6WL}{bt^2},\qquad I=\frac{bt^3}{12} \]</div>
<p>A <strong>semi-elliptic leaf spring</strong> is two such cantilevers back-to-back from the centre clamp (span 2L, centre load P, reactions P/2 at the eyes). With n full-length leaves sharing the centre moment M = PL/2... (span/4 form: M = P·(2L)/4):</p>
<div class="math-block">\[ \sigma_{\max}=\frac{6M}{nbt^2}=\frac{3PL}{nbt^2},\qquad \delta=\frac{PL^3}{6EI_{\text{total}}}\ \text{(parallel-leaf idealisation)} \]</div>
<p>Graduated leaves (shorter toward the bottom) equalise stress along the length at the cost of inter-leaf friction — the classic vehicle spring. Competitive 2 designs one with the parallel-leaf idealisation, stated as such.</p>

<figure>
<svg viewBox="0 0 720 300" role="img" aria-labelledby="fig8-4t">
  <title id="fig8-4t">Semi-elliptic leaf spring with graduated leaves</title>
  <defs>
    <marker id="ar8d" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
  </defs>

  <!-- leaves -->
  <path d="M140 150 Q360 205 580 150" fill="none" stroke="#6f8b93" stroke-width="5"/>
  <path d="M200 162 Q360 202 520 162" fill="none" stroke="#8fa2a8" stroke-width="4"/>
  <path d="M260 172 Q360 196 460 172" fill="none" stroke="#a9b8bb" stroke-width="4"/>
  <circle cx="140" cy="150" r="7" fill="none" stroke="#3d5a68" stroke-width="2"/>
  <circle cx="580" cy="150" r="7" fill="none" stroke="#3d5a68" stroke-width="2"/>
  <rect x="340" y="118" width="40" height="18" fill="#2a4757"/>
  <line x1="360" y1="70" x2="360" y2="112" stroke="#c07429" stroke-width="2.2" marker-end="url(#ar8d)"/>
  <text x="360" y="62" text-anchor="middle" font-size="11" fill="#a8661f">load P at centre clamp</text>
  <text x="360" y="248" text-anchor="middle" font-size="11" fill="#3d5a68">master leaf (with eyes) on top; graduated leaves below</text>
  <text x="360" y="270" text-anchor="middle" font-size="11" fill="#5e707d">two cantilevers from the centre share P/2 each</text>
</svg>
<figcaption><b>Figure 4.</b> Semi-elliptic leaf spring. Bending stress is maximum at the centre of the master leaf; graduated leaves keep stress nearly uniform along the spring. Analysed leaf-by-leaf as cantilevers from the centre clamp.</figcaption>
</figure>
`
},

/* ============================================================
   SECTION 5 — Design workflow, standard results, spring lab
   ============================================================ */
{
  id: "standard",
  title: "Design Workflow and Spring Lab",
  sub: "Choose C, size the wire from Wahl stress, count coils from rate — then check bind and buckling.",
  html: String.raw`
<h3>The design sequence (compression spring)</h3>
<ol>
  <li><strong>Requirements:</strong> load P (or load range), deflection δ, envelope (max OD, free length), material, τallow.</li>
  <li><strong>Choose index C</strong> in 4–12 (6–8 preferred) → Wahl factor K(C).</li>
  <li><strong>Wire diameter from stress:</strong> τ = K·8PC/(πd²) ≤ τallow (using D = Cd) → d, round up to stock wire size.</li>
  <li><strong>Mean diameter</strong> D = Cd (check OD = D + d fits envelope).</li>
  <li><strong>Active coils from rate:</strong> kreq = P/δ → n = Gd⁴/(8D³kreq). Round to whole/half coils; recompute k, δ.</li>
  <li><strong>Verify:</strong> τmax with exact d, D; solid length Ls ≈ nₜd &lt; Lf − δ (no bind); buckling if Lf/D large and unguided; surge/fatigue where cyclic.</li>
</ol>

<h3>Standard results</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Quantity</th><th>Formula</th><th>Note</th></tr></thead>
  <tbody>
    <tr><td>Rate</td><td class="num">k = Gd⁴/(8D³n)</td><td>n = active coils</td></tr>
    <tr><td>Deflection</td><td class="num">δ = P/k</td><td>Energy stored U = Pδ/2</td></tr>
    <tr><td>Wire stress (Wahl)</td><td class="num">τmax = K·8PD/(πd³)</td><td>K(C) table; inner fibre governs</td></tr>
    <tr><td>Wire length</td><td class="num">l = πDn</td><td>For torsion-spring twist checks</td></tr>
    <tr><td>Torsion spring rate</td><td class="num">Gd⁴/(64Dn) N·mm/rad</td><td>φ = 64MDn/(Gd⁴)</td></tr>
    <tr><td>Leaf cantilever</td><td class="num">δ = WL³/(3EI), σ = 6WL/(bt²)</td><td>Building block of leaf springs</td></tr>
  </tbody>
</table>
</div>

<div class="viz" data-viz="spring-lab">
  <div class="viz-top">
    <div class="viz-title"><span class="live"></span> Interactive lab · spring rate, deflection &amp; Wahl stress</div>
    <span class="viz-badge">CANVAS · LIVE</span>
  </div>
  <div class="viz-stage" data-chart="spring" style="height:340px">
    <canvas></canvas>
    <div class="viz-badge-live" data-spr-live></div>
  </div>
  <div class="viz-controls" style="grid-template-columns:1fr 1fr 1fr 1fr">
    <div class="ctrl">
      <label>Wire ⌀d <b data-out="spr-dv">8.0 mm</b></label>
      <input type="range" data-spr="d" min="3" max="16" value="8" step="0.5" />
    </div>
    <div class="ctrl">
      <label>Mean coil ⌀D <b data-out="spr-Dv">48 mm</b></label>
      <input type="range" data-spr="D" min="24" max="120" value="48" step="2" />
    </div>
    <div class="ctrl">
      <label>Active coils n <b data-out="spr-nv">6</b></label>
      <input type="range" data-spr="n" min="3" max="15" value="6" step="1" />
    </div>
    <div class="ctrl">
      <label>Load P <b data-out="spr-Pv">1.0 kN</b></label>
      <input type="range" data-spr="P" min="0.1" max="5" value="1" step="0.1" />
    </div>
  </div>
  <div class="viz-readout">
    <span>k = <b data-out="spr-k">61.0 N/mm</b></span>
    <span>δ = <b data-out="spr-defl">16.4 mm</b></span>
    <span>τmax = <b data-out="spr-tau">299 MPa</b></span>
    <span><b data-out="spr-C">C = 6.0</b></span>
  </div>
</div>
<p class="viz-note">The side-view spring compresses (exaggerated) from its dashed free length as P grows. Move wire diameter d a little and watch k respond with d⁴ — the fourth-power lever of Section 3. Push D up at fixed d and C rises: rate falls as 1/D³ while Wahl stress… check the readout. Steel throughout, G = 79 GPa.</p>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">Stiffness and stress pull opposite ways</b>
    <p>Thin wire + many coils = soft spring but high τ; thick wire + few coils = stiff but low travel. The design sequence above balances them: C first (stress/manufacture), d from τ, n from travel. Slide the lab's d and n to feel the trade.</p>
  </div>
</div>
`
}
);
