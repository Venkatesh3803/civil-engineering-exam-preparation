/* ============================================================
   TOPIC som-05 — Theory of Bending & Bending Stresses
   Part 1: sections 1–5 (introduction, fundamentals,
   Euler–Bernoulli derivation, section modulus & design,
   standard sections + interactive bending lab)
   ============================================================ */

window.SOM05 = {
  meta: {
    title: "Theory of Bending & Bending Stresses",
    subtitle: "Plane sections stay plane, strain grows linearly from the neutral axis, and σ = My/I turns any bending moment into a stress.",
    minutes: 100,
    level: "Core level",
    exam: "HMWSSB Manager (Civil) · Paper II"
  },

  sections: [],

  definitions: [
    { t: "Pure bending", d: "Bending in which the bending moment is constant along a length of beam and the shear force is zero (e.g. the middle region between two symmetric point loads). The flexure formula is derived for pure bending and applied to general bending as an approximation." },
    { t: "Neutral axis (NA)", d: "The longitudinal axis (through the centroid for homogeneous sections) at which the bending stress and strain are zero. Fibres above it shorten and fibres below stretch (sagging) — or vice versa in hogging." },
    { t: "Centroidal axis", d: "The axis through the centroid of the cross-section. For a homogeneous elastic beam under pure bending with no axial force, the neutral axis coincides with the centroidal axis (∫y dA = 0)." },
    { t: "Radius of curvature (ρ)", d: "The radius of the circular arc into which the beam's longitudinal fibres bend. Strain at distance y from the NA is ε = y/ρ; curvature κ = 1/ρ = M/(EI)." },
    { t: "Flexure formula", d: "σ = My/I = M/Z: the normal stress at distance y from the neutral axis. It is linear in y, zero at the NA, and maximum at the extreme fibre on each side." },
    { t: "Section modulus (Z)", d: "Z = I/ymax (I divided by the distance from the NA to the extreme fibre). σmax = M/Z; Z measures a section's bending strength efficiency and has units of length cubed (mm³)." },
    { t: "Extreme fibre", d: "The fibre farthest from the neutral axis on either side. Bending stress is greatest there (σmax = M/Z); section design is governed by the extreme fibre on the tension/compression side that controls." },
    { t: "Flexural rigidity (EI)", d: "The product of Young's modulus E and second moment of area I. Curvature κ = M/(EI): doubling E or I halves the curvature for the same moment. It returns in Module 09 (deflections)." },
    { t: "Transformed section", d: "A fictitious single-material section replacing a composite one: steel area As becomes m·As of concrete (m = Es/Ec). Bending of the transformed section gives concrete stresses directly and steel stress = m × concrete stress at the same level." },
    { t: "Flitched beam", d: "A timber (or other) beam strengthened by steel plates bolted to its sides. Analysed by transforming the steel into equivalent timber (width × m) — the composite-beam method of this module." },
    { t: "Principal centroidal axes", d: "The pair of centroidal axes about which the product of inertia is zero. Bending is about a principal axis whenever the load plane is a symmetry plane — the usual beam case; the flexure formula then applies without coupling." },
    { t: "Elastic section modulus vs plastic modulus", d: "Z uses I/ymax (elastic stress distribution). The plastic section modulus Zp uses the fully plastic stress blocks (equal tension/compression areas) and is larger; elastic design uses Z, plastic analysis (Part B) uses Zp." }
  ],

  revision: [
    "Flexure: σ = My/I, with y from the NA; σmax = M/Z where Z = I/ymax. Sagging: compression top, tension bottom.",
    "Derivation chain: plane sections → ε = y/ρ → σ = Ey/ρ → M = EI/ρ → σ = My/I. Curvature κ = 1/ρ = M/(EI).",
    "NA passes through the centroid for homogeneous sections in pure bending (∫σ dA = 0 ⇒ ∫y dA = 0).",
    "Rectangles: Z = bd²/6. Solid circles: Z = πd³/32. I-sections: Z = I/ymax (flange tips govern).",
    "Design: required Z = M/σallow; choose the section, then verify σmax = M/Z ≤ σallow.",
    "Stress is linear in y and zero at the NA — a triangular distribution on each side (opposite signs).",
    "Material far from the NA works hardest: I-sections beat rectangles of equal area/depth by ≈2× in Z (worked in C1).",
    "Unsymmetric sections (T, channel) have different extreme distances top/bottom: two moduli, Ztop and Zbottom — check both fibres.",
    "Composite/flitched: transform second material by m = E2/E1 (widths scale by m), analyse as one material, stresses in the transformed material = m × value at that level.",
    "Assumptions: plane sections remain plane, linear elastic, homogeneous, loads in a plane of symmetry, deflections small."
  ],

  examTips: [
    "Write σ = My/I with y measured from the NA (centroid for homogeneous sections). Most errors come from measuring y from the top fibre.",
    "For unsymmetric sections find the centroid first (ȳ), then I about the NA (parallel-axis), then check BOTH extreme fibres — the farther one governs.",
    "Z = I/ymax: for symmetric sections ymax = d/2. For rectangles skip I entirely: Z = bd²/6.",
    "Design backwards: Zreq = M/σallow, select a section with Z ≥ Zreq, then verify. State units (M in N·mm for mm stresses).",
    "Composite sections: transform first (steel width × m into concrete), then use ordinary flexure. Steel stress = m × concrete stress at the same y.",
    "Check the NA condition: for pure bending the NA is the centroidal axis only when no axial force acts. Axial load shifts it — superposition handles that case."
  ]
};

/* ============================================================
   SECTION 1 — Introduction
   ============================================================ */
window.SOM05.sections.push(
{
  id: "intro",
  title: "Introduction",
  sub: "From the bending-moment diagram (Module 03) to the stress that actually fails the fibre.",
  html: String.raw`
<p class="lead">Module 03 ended with a bending-moment diagram: M(x) at every section. But a moment is not a stress. The material fails when the <em>stress</em> at a fibre exceeds its strength — and the stress at a fibre depends on how far that fibre sits from the neutral axis. This module builds the bridge: the <strong>flexure formula</strong> σ = My/I, derived from the kinematics of bending itself.</p>

<p>The theory is due to Euler and Bernoulli: <em>plane sections of a beam remain plane after bending</em>. From that one observation, strain must vary linearly through the depth; Hooke's law turns strain into a linear stress distribution; equilibrium turns the stress distribution back into the moment. The formula that falls out — σ = My/I — is the most used equation in beam design.</p>

<h3>Why this module sits where it does</h3>
<ul>
  <li><strong>After Module 03</strong> because its input is the bending moment M(x) you already know how to draw.</li>
  <li><strong>Before Module 06</strong> because the shear-stress derivation starts from the gradient of this very stress distribution.</li>
  <li><strong>Before Module 09</strong> because the same derivation gives curvature κ = M/(EI), the engine of the deflection equation EI y″ = M.</li>
</ul>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">The one-sentence theory</b>
    <p>Bend a beam and its longitudinal fibres stretch or shorten in proportion to their distance from the neutral axis; stress follows strain linearly; equilibrium then fixes the neutral axis at the centroid and yields σ = My/I. Everything else in the module is bookkeeping around that sentence.</p>
  </div>
</div>

<h3>What you will be able to do</h3>
<p>By the end of this module you should be able to:</p>
<ul>
  <li>derive σ = My/I and κ = M/(EI) from the plane-section assumption;</li>
  <li>locate the neutral axis (centroid) of any built-up or unsymmetric section;</li>
  <li>compute bending stress at any level, and σmax = M/Z at the extreme fibres;</li>
  <li>select a section from Zreq = M/σallow and verify it;</li>
  <li>analyse flitched and transformed composite sections;</li>
  <li>explain why I-sections outperform rectangles of equal weight.</li>
</ul>

<figure>
<svg viewBox="0 0 720 330" role="img" aria-labelledby="fig5-1t">
  <title id="fig5-1t">Pure bending: fibres above the neutral axis shorten, below stretch</title>
  <defs>
    <marker id="ar5a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#0f4c66"/></marker>
  </defs>

  <!-- undeformed beam -->
  <rect x="90" y="70" width="330" height="42" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.6"/>
  <line x1="90" y1="91" x2="420" y2="91" stroke="#8fa2a8" stroke-width="1" stroke-dasharray="4 3"/>
  <text x="90" y="58" font-size="11" fill="#5e707d">undeformed (straight)</text>

  <!-- bent beam -->
  <path d="M90 230 Q255 268 420 230 L420 272 Q255 310 90 272 Z" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.6"/>
  <path d="M90 251 Q255 289 420 251" fill="none" stroke="#c07429" stroke-width="1.6" stroke-dasharray="5 4"/>
  <text x="90" y="322" font-size="11" fill="#5e707d">bent (sagging)</text>

  <!-- notes -->
  <text x="480" y="120" font-size="11" fill="#0f4c66">top fibres: shorter (compression)</text>
  <text x="480" y="146" font-size="11" fill="#c07429">neutral axis: unchanged length</text>
  <text x="480" y="172" font-size="11" fill="#8a4a6b">bottom fibres: longer (tension)</text>
  <text x="480" y="206" font-size="11" fill="#5e707d">plane sections stay plane →</text>
  <text x="480" y="228" font-size="11" fill="#5e707d">strain ∝ distance from NA</text>
</svg>
<figcaption><b>Figure 1.</b> Pure bending. The top fibres shorten, the bottom fibres stretch, and the neutral axis (dashed) keeps its original length. Because plane sections remain plane, the change of length varies linearly with distance from the neutral axis — the seed of the flexure formula.</figcaption>
</figure>

<p>Section 2 fixes the vocabulary and assumptions; Section 3 derives σ = My/I step by step; Section 4 turns the formula into design (section modulus, unsymmetric and composite sections); Section 5 collects the standard Z values with a live bending lab.</p>
`
},

/* ============================================================
   SECTION 2 — Fundamental concepts
   ============================================================ */
{
  id: "fundamentals",
  title: "Fundamental Concepts",
  sub: "Pure bending, the neutral axis, sign conventions, and the five assumptions behind the formula.",
  html: String.raw`
<p>Flexure theory is an idealisation of a real beam. Naming its parts precisely — and knowing where the idealisation creaks — is what separates applying σ = My/I from understanding it.</p>

<h3>Pure bending</h3>
<p><strong>Pure bending</strong> means the bending moment is constant over a length and the shear force is zero there (the central region of a simply supported beam with two symmetric loads, or a beam with end couples only). The derivation is exact there. In general transverse bending the moment varies, but if the span is long compared with the depth, σ = My/I at each section remains an excellent approximation — the Saint-Venant principle in action.</p>

<h3>The neutral axis and the centroid</h3>
<p>The <strong>neutral axis</strong> is the longitudinal surface of zero strain. In pure bending with no axial force, equilibrium of the cross-section (the resultant of σ over the area must vanish) forces the NA through the <strong>centroid</strong> of the section: ∫y dA = 0. For composite sections the NA is the centroid of the <em>transformed</em> section. For symmetric sections (rectangle, circle, I) the NA is at mid-depth; for a T-section it shifts toward the flange.</p>

<h3>Sign convention</h3>
<ul>
  <li><strong>Sagging positive</strong> (as Module 03): compression above the NA, tension below. σ is reported with its nature (tensile/compressive) stated alongside the magnitude.</li>
  <li><strong>y</strong> is measured from the NA, positive downward in the derivation; σ = My/I then gives tensile stress as positive below the NA — state the side when reporting.</li>
  <li><strong>Hogging</strong> reverses top/bottom: tension on top. |σ| formulas are unchanged; only which fibre is extreme changes.</li>
</ul>

<h3>The five assumptions (Euler–Bernoulli)</h3>
<ol>
  <li><strong>Plane sections remain plane</strong> and perpendicular to the deformed axis — strain varies linearly with y.</li>
  <li><strong>Linear elastic material</strong> (σ = Eε everywhere; no yielding, no creep in the derivation).</li>
  <li><strong>Homogeneous section</strong> (one E, or transformed to one).</li>
  <li><strong>Loads act in a plane of symmetry</strong> passing through a principal centroidal axis (no twisting, no unsymmetric coupling).</li>
  <li><strong>Deflections are small</strong> compared with the depth (curvature ≈ y″; members are slender, span ≫ depth).</li>
</ol>
<p>Where an assumption fails — short deep beams, yielding at ultimate load, unsymmetric loading — corrections exist (Timoshenko shear deformation, plastic modulus, unsymmetric-bending formulas), noted where relevant.</p>

<h3>Section modulus — the design currency</h3>
<p>Because σmax = M·ymax/I, designers package the geometry as <strong>Z = I/ymax</strong>:</p>
<div class="math-block">\[ \sigma_{\max}=\frac{M}{Z},\qquad Z_{\text{req}}=\frac{M}{\sigma_{\text{allow}}} \]</div>
<p>Steel tables list Z (elastic modulus) for every rolled section. Selecting a beam is then: compute Zreq from the BMD maximum, pick a section with Z ≥ Zreq, verify σmax and shear (Module 06), then check deflection (Module 09).</p>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">y is from the neutral axis — always</b>
    <p>The commonest flexure error is measuring y from the top fibre (or using total depth where ymax belongs). For symmetric sections ymax = d/2; for unsymmetric sections ymax differs top and bottom and BOTH must be checked. When in doubt, redraw the section with the NA marked before substituting.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 3 — Derivation of the flexure formula
   ============================================================ */
{
  id: "derivation",
  title: "Derivation — From Curvature to σ = My/I",
  sub: "Plane sections give strain ∝ y; Hooke's law and equilibrium finish the job in four steps.",
  html: String.raw`
<p>Consider a beam in pure bending, sagging under end couples. A short length bends into a circular arc of radius ρ (to the neutral surface). We track one fibre at distance y from the neutral axis.</p>

<figure>
<svg viewBox="0 0 720 340" role="img" aria-labelledby="fig5-2t">
  <title id="fig5-2t">Linear strain and stress distributions through the depth</title>
  <defs>
    <marker id="ar5b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#0f4c66"/></marker>
  </defs>

  <!-- section -->
  <rect x="140" y="50" width="90" height="220" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <line x1="125" y1="160" x2="245" y2="160" stroke="#c07429" stroke-width="1.4" stroke-dasharray="5 4"/>
  <text x="250" y="164" font-size="11" fill="#a8661f">NA (y = 0)</text>
  <text x="185" y="300" text-anchor="middle" font-size="11" fill="#3d5a68">section</text>

  <!-- strain diagram (triangles) -->
  <polygon points="140,50 140,160 185,160" fill="#d7eceb" fill-opacity="0.7"/>
  <polygon points="140,270 140,160 185,160" fill="#f4dede" fill-opacity="0.7"/>
  <text x="255" y="90" font-size="11" fill="#216d69">strain ε = y/ρ (linear)</text>
  <text x="255" y="112" font-size="11" fill="#8f3222">compression above NA</text>
  <text x="255" y="134" font-size="11" fill="#8f3222">tension below NA</text>

  <!-- stress diagram -->
  <polygon points="330,50 330,160 375,160" fill="#d7eceb" fill-opacity="0.7"/>
  <polygon points="330,270 330,160 375,160" fill="#f4dede" fill-opacity="0.7"/>
  <line x1="315" y1="160" x2="390" y2="160" stroke="#c07429" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="398" y="90" font-size="11" fill="#216d69">stress σ = Ey/ρ (linear)</text>
  <text x="398" y="112" font-size="11" fill="#5e707d">zero at NA, max at fibres</text>
  <text x="398" y="240" font-size="11" fill="#5e707d">σmax = M/Z at the extreme fibre</text>
</svg>
<figcaption><b>Figure 2.</b> Strain (left) and stress (right) vary linearly with distance y from the neutral axis, changing sign at the NA. The stress diagram is two triangles back-to-back — the shape behind σ = My/I.</figcaption>
</figure>

<h3>Step 1 — Strain from geometry (plane sections)</h3>
<p>A fibre at distance y from the neutral surface (radius ρ) stretches by the arc-length difference. For a segment subtending angle dθ, the neutral fibre (length ρ·dθ) is unchanged while the fibre at y has length (ρ + y)dθ (y positive below the NA, tension side). Hence</p>
<div class="math-block">\[ \varepsilon=\frac{(\rho+y)d\theta-\rho\,d\theta}{\rho\,d\theta}=\boxed{\frac{y}{\rho}} \tag{1} \]</div>
<p>Strain is <em>linear in y</em> and zero at y = 0 — purely from "plane sections remain plane".</p>

<h3>Step 2 — Stress from Hooke's law</h3>
<div class="math-block">\[ \sigma=E\varepsilon=\frac{Ey}{\rho} \tag{2} \]</div>
<p>Stress is likewise linear in y, tensile below the NA and compressive above (sagging).</p>

<h3>Step 3 — Moment from equilibrium</h3>
<p>The moment of the stress distribution about the NA must equal the applied moment M:</p>
<div class="math-block">\[ M=\int_A \sigma\,y\,dA=\frac{E}{\rho}\int_A y^2\,dA=\frac{EI}{\rho},\qquad I=\int_A y^2\,dA \tag{3} \]</div>
<p>Therefore the curvature is</p>
<div class="math-block">\[ \boxed{\kappa=\frac{1}{\rho}=\frac{M}{EI}} \tag{4} \]</div>
<p>(the seed of Module 09's deflection equation EI y″ = M).</p>

<h3>Step 4 — The flexure formula</h3>
<p>Eliminate ρ between (2) and (3): E/ρ = M/I, so</p>
<div class="math-block">\[ \boxed{\sigma=\frac{My}{I}=\frac{M}{Z}},\qquad Z=\frac{I}{y_{\max}} \tag{5} \]</div>
<p>At the extreme fibre y = ymax, σmax = M/Z. The stress at any level scales linearly: σ(y) = σmax·(y/ymax).</p>

<h3>Step 5 — Why the NA is the centroid</h3>
<p>With no axial force, the resultant of σ over the section must vanish:</p>
<div class="math-block">\[ \int_A\sigma\,dA=\frac{E}{\rho}\int_A y\,dA=0\quad\Longrightarrow\quad \boxed{\int_A y\,dA=0} \]</div>
<p>∫y dA = 0 is exactly the centroid condition. So for a homogeneous section in pure bending, the neutral axis passes through the centroid. (With an axial force P added, the NA shifts — superposition, Part B.)</p>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">Units discipline</b>
    <p>With M in N·mm and y, I in mm and mm⁴, σ comes out in N/mm² = MPa directly. The recurring 1000× errors come from M in kN·m with mm geometry: convert M to N·mm (×10⁶) first, every time.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 4 — Section modulus, unsymmetric and composite sections
   ============================================================ */
{
  id: "flexure",
  title: "Section Modulus, Unsymmetric and Composite Sections",
  sub: "Design by Z, two-sided checks for T-sections, and transformed sections for mixed materials.",
  html: String.raw`
<p>Equation (5) is exact but inconvenient for design. Packaging I/ymax as the section modulus Z turns beam selection into one division — and the same packaging, applied carefully, handles unsymmetric and composite sections.</p>

<h3>Design by section modulus</h3>
<div class="math-block">\[ \boxed{Z_{\text{req}}=\frac{M_{\max}}{\sigma_{\text{allow}}}},\qquad \sigma_{\max}=\frac{M}{Z}\le\sigma_{\text{allow}} \]</div>
<p>Workflow: from the BMD (Module 03) take Mmax → compute Zreq → pick a section with Z ≥ Zreq → verify σmax, then shear (Module 06) and deflection (Module 09). Steel tables list Z directly; for timber/concrete compute Z from geometry.</p>

<h3>Why I-sections win</h3>
<p>Stress grows with |y|, so material near the NA (the middle of a rectangle) contributes little to I or Z. Moving that material to the flanges (I-section) raises I dramatically at equal area. The Competitive problem quantifies it: for the same area and depth, the module's I-section has Z ≈ 2.1 times the equal rectangle's — the same moment capacity at roughly half the weight, or the same weight at twice the moment.</p>

<figure>
<svg viewBox="0 0 720 320" role="img" aria-labelledby="fig5-3t">
  <title id="fig5-3t">Equal-area rectangle versus I-section: material moved to the flanges</title>
  <defs>
    <marker id="ar5c" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#0f4c66"/></marker>
  </defs>

  <!-- rectangle -->
  <rect x="120" y="60" width="90" height="200" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <line x1="105" y1="160" x2="225" y2="160" stroke="#c07429" stroke-width="1.3" stroke-dasharray="5 4"/>
  <text x="165" y="288" text-anchor="middle" font-size="11" fill="#3d5a68">rectangle</text>
  <text x="165" y="304" text-anchor="middle" font-size="11" fill="#5e707d">Z = bd²/6 (material wasted near NA)</text>

  <!-- I section -->
  <path d="M330 60 L470 60 L470 88 L416 88 L416 232 L470 232 L470 260 L330 260 L330 232 L384 232 L384 88 L330 88 Z" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <line x1="315" y1="160" x2="485" y2="160" stroke="#c07429" stroke-width="1.3" stroke-dasharray="5 4"/>
  <text x="400" y="288" text-anchor="middle" font-size="11" fill="#3d5a68">I-section, same area &amp; depth</text>
  <text x="400" y="304" text-anchor="middle" font-size="11" fill="#5e707d">Z ≈ 2.1 × rectangle (Competitive 1)</text>
  <text x="520" y="140" font-size="11" fill="#0f4c66">flanges: far from NA →</text>
  <text x="520" y="162" font-size="11" fill="#0f4c66">high σ, high contribution</text>
  <text x="520" y="196" font-size="11" fill="#5e707d">web: near NA → mostly shear</text>
</svg>
<figcaption><b>Figure 3.</b> Same area, same depth: moving material from the middle (rectangle) to the flanges (I-section) roughly doubles the section modulus. Bending efficiency is about distance from the neutral axis, not about area.</figcaption>
</figure>

<h3>Unsymmetric sections — two moduli, two checks</h3>
<p>For a T-section (or any section without a symmetry axis along the bending plane), the NA (centroid) is closer to one fibre than the other. There are two extreme distances and two section moduli:</p>
<div class="math-block">\[ Z_{\text{top}}=\frac{I}{y_{\text{top}}},\qquad Z_{\text{bottom}}=\frac{I}{y_{\text{bottom}}},\qquad \sigma_{\text{top}}=\frac{M}{Z_{\text{top}}},\ \sigma_{\text{bottom}}=\frac{M}{Z_{\text{bottom}}} \]</div>
<p>Both fibres must be checked — for a sagging T (flange up), the bottom (stem tip) is usually farther from the NA and governs in tension, while the flange top in compression may be well within limits. Advanced Problem 1 works this in full.</p>

<figure>
<svg viewBox="0 0 720 330" role="img" aria-labelledby="fig5-4t">
  <title id="fig5-4t">T-section neutral axis shifted toward the flange</title>
  <defs>
    <marker id="ar5d" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#0f4c66"/></marker>
  </defs>

  <!-- T section: flange top 300 wide scaled: x 200..440 (240px), stem x 305..335 -->
  <rect x="200" y="50" width="240" height="26" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <rect x="305" y="76" width="30" height="194" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <!-- NA near flange: y=160px line i.e. 76.5 from top of 270 total -> scaled -->
  <line x1="185" y1="160" x2="455" y2="160" stroke="#c07429" stroke-width="1.4" stroke-dasharray="5 4"/>
  <text x="462" y="164" font-size="11" fill="#a8661f">NA (centroid)</text>
  <!-- mid-depth dashed for contrast -->
  <line x1="185" y1="185" x2="300" y2="185" stroke="#8fa2a8" stroke-width="1" stroke-dasharray="3 4"/>
  <text x="185" y="202" font-size="10" fill="#5e707d">mid-depth (not the NA)</text>
  <text x="320" y="40" text-anchor="middle" font-size="11" fill="#3d5a68">flange (compression, sagging)</text>
  <text x="320" y="296" text-anchor="middle" font-size="11" fill="#3d5a68">stem tip (tension, farther from NA)</text>
</svg>
<figcaption><b>Figure 4.</b> T-section sagging: the neutral axis lies closer to the flange than to mid-depth. The stem tip is the farther extreme fibre and usually governs the tensile check — compute ȳ before anything else.</figcaption>
</figure>

<h3>Composite sections — transformed section method</h3>
<p>For two materials (RC beam, flitched timber–steel), replace material 2 by an equivalent width of material 1: multiply its width by m = E2/E1 (areas and I follow). Then:</p>
<ol>
  <li>Find the centroid (NA) of the transformed section.</li>
  <li>Compute I_transformed about that NA.</li>
  <li>Stress in material 1 at level y: σ1 = My/I_transformed.</li>
  <li>Stress in material 2 at the same level: σ2 = m·σ1 (same strain, stresses in ratio of moduli — Topic 02).</li>
</ol>
<p>For RC bending the transformed section is cracked: only the compression concrete above the NA is retained, and the NA depth n is found from first-moment equilibrium of the transformed compression area against m·As. Advanced Problem 2 works a T-beam exactly this way.</p>

<figure>
<svg viewBox="0 0 720 320" role="img" aria-labelledby="fig5-5t">
  <title id="fig5-5t">Flitched beam transformed section</title>
  <defs>
    <marker id="ar5e" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#0f4c66"/></marker>
  </defs>

  <!-- real section: timber centre, steel plates sides -->
  <rect x="120" y="70" width="18" height="170" fill="#d9c3a3" stroke="#a98a5e" stroke-width="1.4"/>
  <rect x="138" y="70" width="74" height="170" fill="#e7e4d8" stroke="#8f8b78" stroke-width="1.4"/>
  <rect x="212" y="70" width="18" height="170" fill="#d9c3a3" stroke="#a98a5e" stroke-width="1.4"/>
  <line x1="110" y1="155" x2="240" y2="155" stroke="#c07429" stroke-width="1.2" stroke-dasharray="5 4"/>
  <text x="175" y="268" text-anchor="middle" font-size="11" fill="#3d5a68">real: steel | timber | steel</text>

  <!-- arrow -->
  <line x1="270" y1="155" x2="320" y2="155" stroke="#0f4c66" stroke-width="2.2" marker-end="url(#ar5e)"/>
  <text x="295" y="142" text-anchor="middle" font-size="11" fill="#0f4c66">× m</text>

  <!-- transformed -->
  <rect x="345" y="70" width="240" height="170" fill="#e7e4d8" stroke="#8f8b78" stroke-width="1.4"/>
  <line x1="335" y1="155" x2="595" y2="155" stroke="#c07429" stroke-width="1.2" stroke-dasharray="5 4"/>
  <text x="465" y="268" text-anchor="middle" font-size="11" fill="#3d5a68">transformed: single timber-equiv. section</text>
  <text x="480" y="120" font-size="11" fill="#5e707d">steel stress = m × timber stress</text>
  <text x="480" y="142" font-size="11" fill="#5e707d">at the same level y</text>
</svg>
<figcaption><b>Figure 5.</b> Flitched beam and its transformed section. The steel side plates become m times wider timber-equivalent strips; flexure on the transformed section gives timber stress directly and steel stress after multiplying by m.</figcaption>
</figure>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">Two moduli for unsymmetric sections</b>
    <p>Quoting a single Z for a T-section is meaningless: Ztop ≠ Zbottom. Always state which fibre the modulus belongs to, and check both. Examinations plant T-sections precisely to catch single-Z answers.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 5 — Standard Z values and the bending lab
   ============================================================ */
{
  id: "standard",
  title: "Standard Section Moduli and Bending Lab",
  sub: "Z for rectangles, circles and I-sections, the design workflow, and a live σ = My/I explorer.",
  html: String.raw`
<h3>Section moduli for standard shapes</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Section</th><th>I about NA</th><th>Z = I/ymax</th><th>ymax</th></tr></thead>
  <tbody>
    <tr><td>Rectangle b × d</td><td class="num">bd³/12</td><td class="num">bd²/6</td><td>d/2</td></tr>
    <tr><td>Solid circle (diameter d)</td><td class="num">πd⁴/64</td><td class="num">πd³/32</td><td>d/2</td></tr>
    <tr><td>Hollow circle (D outer, dᵢ inner)</td><td class="num">π(D⁴ − dᵢ⁴)/64</td><td class="num">π(D⁴ − dᵢ⁴)/(32D)</td><td>D/2</td></tr>
    <tr><td>I-section (general)</td><td class="num">from parts (parallel axis)</td><td class="num">I/(D/2)</td><td>D/2 (symmetric)</td></tr>
    <tr><td>T-section</td><td class="num">I about centroidal NA</td><td class="num">I/ytop and I/ybot (two values)</td><td>ȳ and D − ȳ</td></tr>
  </tbody>
</table>
</div>

<h3>The design workflow (elastic)</h3>
<ol>
  <li><strong>Mmax</strong> from the BMD (Module 03), typically at zero-shear sections.</li>
  <li><strong>Zreq = Mmax/σallow</strong> with consistent units (N·mm / MPa = mm³).</li>
  <li><strong>Select</strong> a section with Z ≥ Zreq (tables for steel; geometry formulas for timber/concrete).</li>
  <li><strong>Verify</strong> σmax = M/Z ≤ σallow at <em>both</em> extreme fibres if unsymmetric; then shear (Module 06) and deflection (Module 09).</li>
</ol>

<div class="viz" data-viz="bending-lab">
  <div class="viz-top">
    <div class="viz-title"><span class="live"></span> Interactive lab · bending stress σ = My/I</div>
    <span class="viz-badge">CANVAS · LIVE</span>
  </div>
  <div class="viz-stage" data-chart="bending" style="height:340px">
    <canvas></canvas>
    <div class="viz-badge-live" data-bend-live></div>
  </div>
  <div class="viz-controls" style="grid-template-columns:1fr">
    <div class="ctrl">
      <label>Bending moment M <b data-out="bd-mv">120 kN·m</b></label>
      <input type="range" data-bend="M" min="10" max="400" value="120" step="5" />
    </div>
  </div>
  <div class="viz-actions">
    <button class="vbtn on" data-bend-sec="rect">Rectangle 200×300</button>
    <button class="vbtn" data-bend-sec="circle">Circle ⌀300</button>
    <button class="vbtn" data-bend-sec="isec">I-section</button>
  </div>
  <div class="viz-readout">
    <span>I = <b data-out="bd-I">450.0 ×10⁶ mm⁴</b></span>
    <span>Z = <b data-out="bd-Z">3000 ×10³ mm³</b></span>
    <span>σmax = <b data-out="bd-smax">40.0 MPa</b></span>
  </div>
</div>
<p class="viz-note">Left: the section (all 300 mm deep, NA at mid-depth). Right: the linear stress distribution — compression (blue) above the NA, tension (amber) below, both zero at the NA and maximum at the fibres. Switch sections at the same M and watch σmax fall as Z grows: that is section selection in one picture. Try the I-section at 120 kN·m: σmax ≈ 103 MPa vs 40 MPa for the rectangle of the same depth.</p>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">Curvature is the bridge to deflections</b>
    <p>Equation (4), κ = M/(EI), is the differential equation of the elastic curve in disguise. Module 09 integrates it (double integration, Macaulay, moment-area) to get slopes and deflections — the BMD you draw in Module 03 becomes curvature, becomes shape.</p>
  </div>
</div>
`
}
);
