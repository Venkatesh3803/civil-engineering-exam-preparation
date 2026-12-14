/* ============================================================
   TOPIC som-07 — Theory of Torsion
   Part 1: sections 1–5 (introduction, fundamentals,
   derivation of T/J = τ/r = Gθ/L, hollow vs solid shafts,
   standard cases/power/design + interactive torsion lab)
   ============================================================ */

window.SOM07 = {
  meta: {
    title: "Theory of Torsion",
    subtitle: "Twist a circular shaft and shear stress grows linearly with radius: T/J = τ/r = Gθ/L governs every drive shaft.",
    minutes: 95,
    level: "Core level",
    exam: "HMWSSB Manager (Civil) · Paper II"
  },

  sections: [],

  definitions: [
    { t: "Torque (T)", d: "The twisting moment applied to a shaft, equal to force × perpendicular distance (N·m). Power transmission is torque × angular velocity. Sign follows the right-hand rule: thumb along the shaft axis, fingers curl in the torque sense." },
    { t: "Angle of twist (θ)", d: "The rotation (rad) of one end of a shaft relative to the other under torque. For uniform torque: θ = TL/(GJ), proportional to torque and length, inversely to torsional rigidity." },
    { t: "Polar second moment (J)", d: "J = ∫r² dA about the shaft axis. Solid: J = πd⁴/32. Hollow: J = π(D⁴ − d⁴)/32. Units mm⁴. J plays for torsion the role I plays for bending." },
    { t: "Polar section modulus (Zp)", d: "Zp = J/rmax. τmax = T/Zp. Solid: Zp = πd³/16; hollow: Zp = π(D⁴ − d⁴)/(16D). The torsional twin of bending's Z." },
    { t: "Shear strain in torsion (γ)", d: "The distortion angle of a small element at radius r: γ = rθ/L (θ in rad, L the length over which twist accumulates). Zero at the centre, maximum at the surface — the source of the linear τ distribution." },
    { t: "Torsional rigidity (GJ)", d: "Product of shear modulus G and polar moment J. Torque per radian of twist per unit length is GJ; θ = TL/(GJ) for uniform torque." },
    { t: "Torsion equation", d: "T/J = τ/r = Gθ/L: stress, strain and twist linked through the polar geometry. Valid for circular sections under elastic torque (Coulomb's theory)." },
    { t: "Solid shaft", d: "A shaft of diameter d: J = πd⁴/32, Zp = πd³/16, τmax = 16T/(πd³). Simple but carries dead material near the centre where τ ≈ 0." },
    { t: "Hollow shaft", d: "A tube of outer D and inner d: J = π(D⁴ − d⁴)/32. Removing the low-stress core saves weight at modest strength cost — the standard efficient shaft." },
    { t: "Compound shaft (series)", d: "Segments end-to-end (same torque through each): twists add, θ = ΣTiLi/(GiJi). Example: steel + copper in series — the smaller GJ segment twists most." },
    { t: "Compound shaft (parallel)", d: "Core-and-sleeve bonded together (same twist): torques add, T = (ΣGiJi)·θ/L. The stiffer part (larger GJ) carries the larger torque share." },
    { t: "Power transmission", d: "P = T·ω = 2πNT/60 (N in rpm, T in N·m, P in W). Shaft design couples this (given P, N → T) with τmax ≤ τallow and twist limits." }
  ],

  revision: [
    "Torsion equation: T/J = τ/r = Gθ/L. Shear stress is linear in r: zero at centre, max at surface.",
    "Solid shaft: J = πd⁴/32, Zp = πd³/16, τmax = 16T/(πd³). Hollow: J = π(D⁴−d⁴)/32, τmax = 16TD/(π(D⁴−d⁴)).",
    "Twist: θ = TL/(GJ) (θ in radians!). Angle per unit length φ = θ/L = T/(GJ).",
    "Power: P = 2πNT/60. Given P and N, torque follows before any sizing.",
    "Design (solid): d³ = 16T/(π·τallow). Then check twist limits — stiffness often governs over strength.",
    "Hollow vs solid at equal weight/area: torque ratio = (1−k⁴)/(1−k²)^{3/2}, k = Di/Do (2.73× at k = 0.8).",
    "Series compound shafts: twists add (ΣTL/GJ), torque is common. Parallel (bonded): torques add (ΣGJ), twist is common.",
    "Surface element of a shaft under bending + torsion: σ = 32M/(πd³), τ = 16T/(πd³) → principals per Topic 04.",
    "Only circular sections keep plane sections plane in torsion; non-circular shafts warp (higher τ, lower stiffness) — codes restrict formulas accordingly.",
    "G for steel ≈ 79 GPa (≈ E/2.5); aluminium ≈ 27 GPa; copper ≈ 40 GPa. State the G you use."
  ],

  examTips: [
    "Write T/J = τ/r = Gθ/L first. Every torsion number in the topic comes from that one line.",
    "θ must be in radians in every formula. Convert degrees at the end, never mid-calculation.",
    "τmax = T/Zp with Zp = πd³/16 (solid). The 16 (not 32) is the torsion twin of bending's 32M/(πd³) — do not mix them.",
    "Power linkage: always convert P, N to T = 60P/(2πN) before sizing; diameter second, twist check third.",
    "Hollow efficiency uses k = Di/Do inside (1−k⁴) and (1−k²)^{3/2} — check k is a diameter ratio, not radius (same value, but be consistent).",
    "Series vs parallel: ask 'same torque or same twist?' before writing compound-shaft equations."
  ]
};

/* ============================================================
   SECTION 1 — Introduction
   ============================================================ */
window.SOM07.sections.push(
{
  id: "intro",
  title: "Introduction",
  sub: "Every rotating machine in a waterworks is a torsion problem wearing overalls.",
  html: String.raw`
<p class="lead">Modules 05–06 dealt with bending: forces transverse to the beam axis produced normal stress σ = My/I and shear stress τ = VQ/(Ib). This module turns the load ninety degrees: a <strong>torque</strong> about the shaft axis twists the member, and the resulting shear stress grows linearly from the centre outward — T/J = τ/r.</p>

<p>Torsion is everywhere in water-supply engineering: pump and motor shafts, crane hoists, gate stems, augers, and the drive shafts of every vehicle and machine on site. Sizing any of them is the same calculation: power gives torque, torque gives stress and twist, and the diameter follows.</p>

<h3>Why circular shafts?</h3>
<ul>
  <li><strong>Predictable stress:</strong> for circular sections, plane cross-sections remain plane under twist, giving the clean linear τ(r) law. Non-circular sections warp and concentrate stress at corners — avoided for shafts.</li>
  <li><strong>Material where it works:</strong> τ is zero at the centre, so hollow tubes put material at large r where it counts — the hollow-cshaft efficiency of Section 4.</li>
  <li><strong>Brittle evidence:</strong> a chalk stick in torsion fails on a 45° helix (Topic 04: pure shear ⇒ σ1 = +τ at 45°) — torsion theory made visible.</li>
</ul>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">The torsion twin of bending</b>
    <p>Bending: σ = My/I, M = EIκ. Torsion: τ = Tr/J, T = GJφ. Replace (M, σ, I, y) with (T, τ, J, r) and the two theories map onto each other — including the design modulus (Z ↔ Zp) and the stiffness check (κ ↔ φ). Learn one, check the other by analogy.</p>
  </div>
</div>

<h3>What you will be able to do</h3>
<p>By the end of this module you should be able to:</p>
<ul>
  <li>derive T/J = τ/r = Gθ/L from twist kinematics and Hooke's law in shear;</li>
  <li>compute τmax and twist for solid and hollow shafts;</li>
  <li>from power and speed, find torque and size a shaft (strength and stiffness);</li>
  <li>quantify hollow-vs-solid efficiency at equal weight;</li>
  <li>solve series and parallel compound shafts;</li>
  <li>combine bending + torsion principals on a shaft surface (Topic 04).</li>
</ul>

<figure>
<svg viewBox="0 0 720 300" role="img" aria-labelledby="fig7-1t">
  <title id="fig7-1t">A shaft under torque twisting by angle phi</title>
  <defs>
    <marker id="ar7a" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#0f4c66"/></marker>
    <marker id="ar7b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
  </defs>

  <!-- shaft -->
  <rect x="150" y="120" width="420" height="70" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <rect x="150" y="120" width="26" height="70" fill="#2a4757"/>
  <rect x="544" y="120" width="26" height="70" fill="#2a4757"/>
  <text x="163" y="112" text-anchor="middle" font-size="11" fill="#3d5a68">fixed</text>
  <text x="557" y="112" text-anchor="middle" font-size="11" fill="#3d5a68">torque T</text>

  <!-- twist lines (helical generators) -->
  <path d="M185 132 Q360 168 535 132" fill="none" stroke="#c07429" stroke-width="1.6"/>
  <path d="M185 178 Q360 142 535 178" fill="none" stroke="#0f4c66" stroke-width="1.6"/>
  <text x="360" y="228" text-anchor="middle" font-size="11" fill="#5e707d">a generator line twists into a helix; angle at the free end = θ</text>
  <text x="360" y="250" text-anchor="middle" font-size="11" fill="#a8661f">θ = TL/(GJ) — radians!</text>
</svg>
<figcaption><b>Figure 1.</b> A shaft under torque. Longitudinal lines drawn on the surface become helices; the far end rotates by θ relative to the fixed end. The lean of the helix (shear strain γ) grows with radius — zero at the axis.</figcaption>
</figure>

<p>Section 2 fixes the vocabulary and Coulomb's assumptions; Section 3 derives the torsion equation; Section 4 compares hollow and solid shafts; Section 5 covers power, design and the interactive lab.</p>
`
},

/* ============================================================
   SECTION 2 — Fundamental concepts
   ============================================================ */
{
  id: "fundamentals",
  title: "Fundamental Concepts",
  sub: "Torque, twist, polar moment J, and Coulomb's assumptions for circular shafts.",
  html: String.raw`
<h3>Torque and twist</h3>
<p>A <strong>torque</strong> T (N·m) twists a shaft about its axis. If one end is fixed, the other rotates by the <strong>angle of twist</strong> θ. Uniform torque along a prismatic shaft gives θ = TL/(GJ): twist grows with torque and length, shrinks with torsional rigidity GJ.</p>

<h3>Polar second moment J</h3>
<p>J = ∫r² dA measures how the area is distributed about the axis — the torsional analogue of I:</p>
<div class="math-block">\[ J_{\text{solid}}=\frac{\pi d^4}{32},\qquad J_{\text{hollow}}=\frac{\pi(D^4-d^4)}{32},\qquad J=\frac{\pi}{2}r^4\ \text{(solid radius }r) \]</div>
<p>Note J = Ix + Iy for any section (perpendicular-axis theorem): for circles Ix = Iy, hence J = 2I = πd⁴/32 ✓.</p>

<h3>Coulomb's torsion theory — assumptions</h3>
<ol>
  <li><strong>Circular cross-section:</strong> plane sections remain plane and radii remain straight lines during twist (circles rotate rigidly). This fails for non-circular sections (warping).</li>
  <li><strong>Linear elastic shear:</strong> τ = Gγ everywhere (below yield).</li>
  <li><strong>Uniform prismatic shaft</strong> with torque varying at most stepwise (solved segment by segment).</li>
  <li><strong>Small twist:</strong> rotations small enough that geometry change is negligible (θ typically a few degrees).</li>
</ol>

<h3>Sign and units</h3>
<ul>
  <li>Torque sign by right-hand rule; magnitudes suffice for most design. Twist θ is reported as an angle (rad in formulas; degrees in answers).</li>
  <li>G (shear modulus) ≈ 79 GPa for steel, ≈ 27 GPa aluminium, ≈ 40 GPa copper, ≈ E/(2(1+μ)) in general.</li>
  <li>Stresses in MPa = N/mm² with T in N·mm and lengths in mm.</li>
</ul>

<h3>Stress state on the shaft surface</h3>
<p>Torsion alone puts the surface element in <strong>pure shear</strong> (σ = 0, τ = T/J·rmax). By Topic 04 the principals are ±τmax at 45° — the helical brittle fracture. Add bending and the surface becomes the combined element σ = 32M/(πd³), τ = 16T/(πd³), judged by σ1,2 = σ/2 ± √((σ/2)² + τ²) (Competitive 2 of Topic 04; design use here).</p>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">Radians in formulas, degrees in answers</b>
    <p>θ = TL/(GJ) returns radians. Reporting 0.021 rad as "0.021°" or feeding degrees into γ = rθ/L understates twist by 57×. Convert only at the end: degrees = rad × 180/π.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 3 — Derivation of the torsion equation
   ============================================================ */
{
  id: "derivation",
  title: "Derivation — T/J = τ/r = Gθ/L",
  sub: "Twist kinematics give γ ∝ r; Hooke's law and torque equilibrium give the rest.",
  html: String.raw`
<p>Twist a prismatic circular shaft of length L by moving one end through θ. A generator line on the surface leans into a helix; a fibre at radius r leans by the shear strain γ(r). Hooke's law in shear and moment equilibrium then produce the torsion equation in three steps.</p>

<figure>
<svg viewBox="0 0 720 330" role="img" aria-labelledby="fig7-2t">
  <title id="fig7-2t">Shear strain at radius r under twist</title>
  <defs>
    <marker id="ar7c" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
  </defs>

  <!-- small element at surface -->
  <rect x="250" y="90" width="120" height="90" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.6"/>
  <path d="M250 90 L370 90 L392 180 L250 180 Z" fill="#f6e7d2" fill-opacity="0.7" stroke="#c07429" stroke-width="1.4"/>
  <text x="310" y="142" text-anchor="middle" font-size="11" fill="#8a5415">element at radius r</text>
  <text x="250" y="80" font-size="11" fill="#5e707d">r small: γ small</text>

  <!-- gamma annotation -->
  <line x1="250" y1="180" x2="392" y2="180" stroke="#8fa2a8" stroke-width="1.2"/>
  <line x1="392" y1="90" x2="392" y2="180" stroke="#c07429" stroke-width="1.6"/>
  <path d="M392 158 A22 22 0 0 0 380 172" fill="none" stroke="#a8661f" stroke-width="1.6" marker-end="url(#ar7c)"/>
  <text x="470" y="140" font-size="12" fill="#a8661f">γ = rθ/L (zero at centre)</text>
  <text x="470" y="164" font-size="11" fill="#5e707d">τ = Gγ grows linearly with r</text>
  <text x="470" y="200" font-size="11" fill="#5e707d">maximum at the surface r = rmax</text>
</svg>
<figcaption><b>Figure 2.</b> Under twist, a small element distorts by the shear angle γ. Because the end rotation θ spreads over length L, γ at radius r is rθ/L — linear in r, zero on the axis.</figcaption>
</figure>

<h3>Step 1 — Kinematics: γ = rθ/L</h3>
<p>The circumferential displacement at radius r is rθ (arc length), spread over length L. The shear strain (the small distortion angle of the element) is therefore</p>
<div class="math-block">\[ \gamma=\frac{r\theta}{L} \tag{1} \]</div>
<p>linear in r, zero at the centre — the exact analogue of ε = y/ρ in bending.</p>

<h3>Step 2 — Constitution: τ = Gγ</h3>
<div class="math-block">\[ \tau=G\gamma=\frac{Gr\theta}{L} \tag{2} \]</div>
<p>Shear stress is likewise linear in r, maximum at the surface.</p>

<h3>Step 3 — Equilibrium: T = ∫r·τ dA</h3>
<p>The torque is the moment of all shear stresses about the axis:</p>
<div class="math-block">\[ T=\int_A r\tau\,dA=\frac{G\theta}{L}\int_A r^2\,dA=\frac{G\theta}{L}\,J,\qquad J=\int_A r^2\,dA \tag{3} \]</div>
<p>Hence θ = TL/(GJ), and eliminating Gθ/L between (2) and (3) gives the <strong>torsion equation</strong>:</p>
<div class="math-block">\[ \boxed{\frac{T}{J}=\frac{\tau}{r}=\frac{G\theta}{L}} \tag{4} \]</div>

<div class="derive">
  <div class="derive-head">Torsion equation — summary</div>
  <div class="derive-body">
    <div class="step-row"><div class="sn">1</div><div class="sx"><strong>Kinematics:</strong> \(\gamma = r\theta/L\) — strain linear in radius.</div></div>
    <div class="step-row"><div class="sn">2</div><div class="sx"><strong>Material:</strong> \(\tau = G\gamma = Gr\theta/L\).</div></div>
    <div class="step-row"><div class="sn">3</div><div class="sx"><strong>Equilibrium:</strong> \(T=\int r\tau dA=(G\theta/L)J\Rightarrow\theta=TL/(GJ)\).</div></div>
    <div class="step-row"><div class="sn">4</div><div class="sx"><strong>Combined:</strong> \(T/J=\tau/r=G\theta/L\) with \(\tau_{\max}=T/Z_p\), \(Z_p=J/r_{\max}\).</div></div>
  </div>
</div>

<h3>Two immediate readings</h3>
<ul>
  <li><strong>Surface stress:</strong> τmax = T·rmax/J = T/Zp. Solid: Zp = πd³/16, so τmax = 16T/(πd³). Hollow: τmax = 16TD/(π(D⁴−d⁴)).</li>
  <li><strong>Twist:</strong> θ = TL/(GJ), independent of where you measure τ — stiffness is a section property (GJ), strength is T/Zp.</li>
</ul>
`
},

/* ============================================================
   SECTION 4 — Hollow vs solid shafts
   ============================================================ */
{
  id: "hollow",
  title: "Hollow vs Solid Shafts",
  sub: "Material near the centre carries almost no shear — removing it is the cheapest strength there is.",
  html: String.raw`
<p>Because τ ∝ r, the core of a solid shaft is nearly unstressed. Hollowing it out saves weight at a small strength cost — and at <em>equal weight</em> a hollow shaft is dramatically stronger. This is the most tested comparison in the topic.</p>

<figure>
<svg viewBox="0 0 720 320" role="img" aria-labelledby="fig7-3t">
  <title id="fig7-3t">Solid versus hollow shaft cross-sections and shear stress distributions</title>
  <defs>
    <marker id="ar7d" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#0f4c66"/></marker>
  </defs>

  <!-- solid -->
  <circle cx="160" cy="140" r="78" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <line x1="160" y1="40" x2="160" y2="240" stroke="rgba(192,116,41,.5)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="160" y="258" text-anchor="middle" font-size="11" fill="#3d5a68">solid ⌀d</text>
  <text x="160" y="280" text-anchor="middle" font-size="11" fill="#5e707d">τ = 0 at centre</text>

  <!-- hollow -->
  <circle cx="360" cy="140" r="78" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <circle cx="360" cy="140" r="47" fill="#ffffff" stroke="#7ec8c0" stroke-width="1.8"/>
  <line x1="360" y1="40" x2="360" y2="240" stroke="rgba(192,116,41,.5)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="360" y="258" text-anchor="middle" font-size="11" fill="#3d5a68">hollow D/d</text>
  <text x="360" y="280" text-anchor="middle" font-size="11" fill="#5e707d">τ starts at τi &gt; 0 at bore</text>

  <!-- distribution triangles -->
  <path d="M520 62 L600 140 L520 218 L520 62 Z" fill="#d7eceb" fill-opacity="0.55" stroke="#0f4c66" stroke-width="1.8"/>
  <text x="520" y="52" font-size="11" fill="#0f4c66">τ(r) ∝ r</text>
  <text x="520" y="300" font-size="11" fill="#5e707d">linear in r; hollow band only where material is</text>
</svg>
<figcaption><b>Figure 3.</b> Solid and hollow sections with the linear τ(r) law. The hollow bore removes the near-zero-stress core; at equal outer diameter it is weaker, but at equal <em>weight</em> (larger diameter) it is far stronger — Competitive 1 quantifies this at 2.73×.</figcaption>
</figure>

<h3>Strength and stiffness formulas</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Section</th><th>J</th><th>Zp = J/rmax</th><th>τmax = T/Zp</th></tr></thead>
  <tbody>
    <tr><td>Solid ⌀d</td><td class="num">πd⁴/32</td><td class="num">πd³/16</td><td class="num">16T/(πd³)</td></tr>
    <tr><td>Hollow D/d</td><td class="num">π(D⁴−d⁴)/32</td><td class="num">π(D⁴−d⁴)/(16D)</td><td class="num">16TD/(π(D⁴−d⁴))</td></tr>
  </tbody>
</table>
</div>

<h3>Equal-weight comparison (the classic result)</h3>
<p>Let k = d/D (inner/outer diameter ratio) and compare a hollow shaft with a solid shaft of <em>the same cross-sectional area</em> (same weight per metre). Equal areas give d-solid² = D²(1 − k²). The torque capacities at the same τmax are in the ratio</p>
<div class="math-block">\[ \boxed{\frac{T_{\text{hollow}}}{T_{\text{solid}}}=\frac{1-k^4}{(1-k^2)^{3/2}}} \]</div>
<p>For k = 0.6: ratio ≈ 1.55. For k = 0.8: ≈ 2.73. For k → 0 (tiny bore): → 1 (no benefit). Thin tubes (k → 1) gain most on paper but buckle locally — codes limit D/t (≈ ≤ 50–100 depending on code) for that reason.</p>

<h3>Compound shafts</h3>
<ul>
  <li><strong>Series</strong> (end-to-end, same T): twists add — \(\theta=\sum T L_i/(G_iJ_i)\). The segment with smallest GJ twists most and usually governs.</li>
  <li><strong>Parallel</strong> (bonded core + sleeve, same θ): torques add — \(T=(\sum G_iJ_i)\theta/L\). The stiffer part carries the larger share, in proportion to its GJ.</li>
</ul>
<p>Both are worked in full (Advanced 1–2). The decision question is always: <em>same torque or same twist?</em></p>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">16 in torsion, 32 in bending — do not swap them</b>
    <p>Solid shaft in torsion: τmax = 16T/(πd³). Solid beam in bending: σmax = 32M/(πd³). The factor differs because Zp = πd³/16 while Z = πd³/32. Examinations plant exactly this swap.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 5 — Power, design, and the torsion lab
   ============================================================ */
{
  id: "standard",
  title: "Power Transmission, Design, and Torsion Lab",
  sub: "From P and N to torque to diameter — then twist — with the live hollow/solid explorer.",
  html: String.raw`
<h3>Power transmission</h3>
<div class="math-block">\[ \boxed{P=T\omega=\frac{2\pi NT}{60}} \qquad\Longrightarrow\qquad T=\frac{60P}{2\pi N} \]</div>
<p>(P in watts, N in rpm, T in N·m.) Design sequence for a drive shaft: power + speed → torque → diameter from τallow → twist check (often governs: typical limits ≈ 0.25–0.5°/m for machine shafts, project-specific).</p>

<h3>Design formulas</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Case</th><th>Size from τallow</th><th>Then check</th></tr></thead>
  <tbody>
    <tr><td>Solid shaft</td><td class="num">d³ = 16T/(π·τallow)</td><td>θ = TL/(GJ) ≤ limit; adopt next size up</td></tr>
    <tr><td>Hollow (ratio k = d/D)</td><td class="num">D³ = 16T/(π·τallow·(1−k⁴))</td><td>Same twist check with hollow J; D/t buckling limit</td></tr>
    <tr><td>Combined M + T shaft</td><td class="num">σ1 = σ/2 ± √(σ/2)²+τ²) ≤ limit</td><td>Tresca/von Mises equivalent (Topic 04)</td></tr>
  </tbody>
</table>
</div>

<div class="viz" data-viz="torsion-lab">
  <div class="viz-top">
    <div class="viz-title"><span class="live"></span> Interactive lab · torsion τ = Tr/J (steel, G = 79 GPa)</div>
    <span class="viz-badge">CANVAS · LIVE</span>
  </div>
  <div class="viz-stage" data-chart="torsion" style="height:340px">
    <canvas></canvas>
    <div class="viz-badge-live" data-tor-live></div>
  </div>
  <div class="viz-controls" style="grid-template-columns:1fr 1fr 1fr">
    <div class="ctrl">
      <label>Torque T <b data-out="tor-tv">3.00 kN·m</b></label>
      <input type="range" data-tor="T" min="0.5" max="10" value="3" step="0.25" />
    </div>
    <div class="ctrl">
      <label>Outer ⌀D <b data-out="tor-dv">100 mm</b></label>
      <input type="range" data-tor="D" min="40" max="160" value="100" step="5" />
    </div>
    <div class="ctrl">
      <label>Length L <b data-out="tor-lv">1.50 m</b></label>
      <input type="range" data-tor="L" min="0.5" max="3" value="1.5" step="0.25" />
    </div>
  </div>
  <div class="viz-actions">
    <button class="vbtn on" data-tor-sec="solid">Solid</button>
    <button class="vbtn" data-tor-sec="hollow6">Hollow k = 0.6</button>
    <button class="vbtn" data-tor-sec="hollow8">Hollow k = 0.8</button>
  </div>
  <div class="viz-readout">
    <span>J = <b data-out="tor-J">9.82 ×10⁶ mm⁴</b></span>
    <span>τmax = <b data-out="tor-tmax">15.3 MPa</b></span>
    <span>θ = <b data-out="tor-th">0.33°</b></span>
  </div>
</div>
<p class="viz-note">Left: the shaft section (solid centre vs hollow bore). Right: τ(r) = Tr/J — material bands only where steel exists; the dashed extension crosses the bore, and τi = k·τmax at the inner surface. Switch Solid → Hollow k = 0.8 at the same outer diameter: τmax rises (less material), but compare the <em>weight</em> — Competitive 1 shows the hollow shaft winning 2.73× at equal weight. Twist θ grows linearly with T and L, and falls as D⁴ through J.</p>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">Stiffness often sizes the shaft</b>
    <p>A shaft sized purely for τallow frequently twists too much for bearings, gears or alignment. Always run the θ = TL/(GJ) check second — in machine design the twist limit, not strength, usually fixes the diameter.</p>
  </div>
</div>
`
}
);
