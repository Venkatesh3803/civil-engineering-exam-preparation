/* ============================================================
   TOPIC som-01 — Simple Stresses & Strains
   Part 1: sections 1–6 (concept, derivation, elastic constants,
   stress–strain diagram, Poisson effect)
   ============================================================ */

window.SOM01 = {
  meta: {
    title: "Simple Stresses & Strains",
    subtitle: "How force becomes stress, how stress becomes deformation, and the material constants that connect the two.",
    minutes: 95,
    level: "Foundation level",
    exam: "HMWSSB Manager (Civil) · Paper II"
  },

  sections: [],

  definitions: [
    { t: "Stress (σ)", d: "Internal resisting force per unit area developed when a body is loaded. Measured in Pa (N/m²); 1 MPa = 1 N/mm²." },
    { t: "Strain (ε)", d: "Change in length per unit original length. Dimensionless; often quoted in microstrain (10⁻⁶)." },
    { t: "Young's modulus (E)", d: "Slope of the linear σ–ε curve. A measure of stiffness, not strength." },
    { t: "Poisson's ratio (μ, ν)", d: "Ratio of lateral contraction to axial extension under uniaxial tension. Typically 0.25–0.33 for metals." },
    { t: "Proportional limit", d: "Largest stress for which stress remains exactly proportional to strain." },
    { t: "Yield strength", d: "Stress at which measurable permanent strain occurs (0.2% proof stress for steels without a plateau)." },
    { t: "Ultimate strength", d: "Maximum engineering stress the material sustains before necking." },
    { t: "Ductility", d: "Ability to undergo large plastic strain before fracture; measured by % elongation or % reduction in area." },
    { t: "Stiffness (k)", d: "Force required per unit deformation, k = AE/L. Not the same as material stiffness E." },
    { t: "Isotropic", d: "Material properties identical in every direction (idealisation used for most metals)." }
  ],

  revision: [
    "Stress is intensity of internal force: σ = P/A. Strain is relative deformation: ε = δ/L.",
    "Hooke's law holds only below the proportional limit, and only for linearly elastic isotropic materials.",
    "δ = PL/AE is the master axial-deformation equation. Doubling diameter reduces δ by a factor of four.",
    "E measures stiffness; yield strength measures strength. A stiff material can still be weak.",
    "For isotropic materials only two elastic constants are independent: E and μ. Then G = E/2(1+μ), K = E/3(1−2μ).",
    "A bar heated but free to expand develops strain but zero stress. A fully restrained bar develops stress but zero net strain.",
    "Volumetric strain under uniaxial tension is ε(1−2μ) — always smaller than axial strain, and zero when μ = 0.5.",
    "Strain energy per unit volume in axial loading is σ²/2E; this is the area under the σ–ε curve."
  ],

  examTips: [
    "1 MPa = 1 N/mm². Converting to N/m² means multiplying by 10⁶ — the commonest source of 10⁶ errors.",
    "Area uses diameter squared: A = πd²/4. Using radius as diameter is the most frequent numerical slip.",
    "In a compound bar, stiffer members attract more load: Pᵢ ∝ AᵢEᵢ when deformations are equal.",
    "For a bar of uniform strength (constant stress) the area must vary exponentially — not linearly.",
    "If a question says 'rigid', compatibility of displacement governs; if it says 'elastic', the force–deformation relation does.",
    "Temperature stress exists only when expansion is restrained — fully or partially. Free expansion gives zero stress."
  ]
};

/* ---------------------------------------------------------- */
window.SOM01.sections.push(
{
  id: "intro",
  title: "Introduction",
  sub: "Why every structure — from a water main to an elevated reservoir — is a conversation between load and deformation.",
  html: String.raw`
<p class="lead">Pick up a steel rod, hang a weight from it, and two things happen at once. The rod grows very slightly longer, and its material pushes back against the weight. The push-back, expressed per unit area, is <strong>stress</strong>. The stretching, expressed per unit original length, is <strong>strain</strong>. Almost the whole of Strength of Materials is built on the relationship between these two quantities.</p>

<h3>What is the concept?</h3>
<p>When an external force acts on a body, the body deforms. The deformation is resisted by internal forces that develop between adjacent particles. At any imaginary cut through the body, these internal forces can be represented by a resultant. The intensity of that internal force on the cut surface is called <em>stress</em>, and the geometric change of the body is called <em>strain</em>.</p>

<p>A subtle but essential point: stress is <em>not</em> the external load. The same 100 kN load produces 31.8 MPa in a 20 mm diameter rod but only 5.1 MPa in a 50 mm rod. Stress tells us how hard the <em>material</em> is working; load tells us what the <em>structure</em> must carry.</p>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">The four questions this module answers</b>
    <p><strong>WHAT</strong> is stress and strain? · <strong>WHY</strong> does a material deform the way it does? · <strong>HOW</strong> do we compute it, and with what limits? · <strong>WHERE</strong> does it govern real civil engineering decisions?</p>
  </div>
</div>

<h3>Why do we study it?</h3>
<p>Every design decision in civil engineering is ultimately a comparison of two numbers: the stress a member will experience, and the stress its material can safely carry. Everything else — codes, factors of safety, load combinations, limit states — exists to make that comparison reliable. Without a firm grasp of simple stress and strain you cannot correctly interpret bending stresses, shear stresses, torsion, column buckling or deflection, because each of those is built on this foundation.</p>

<p>The concept also answers the serviceability question. A structure may be strong enough not to break while still being unfit for use: a 30 m tall water-tank staging that sways too much, a pipeline that shortens enough to pull out of its joint, a floor slab that visibly sags. Strain, not stress, controls those problems. Strength of Materials is therefore the study of <strong>both safety and serviceability</strong>.</p>

<h3>Where is it used in civil engineering?</h3>
<ul>
  <li><strong>Water transmission mains.</strong> A 1200 mm mild-steel main working at 8 bar develops a hoop stress of about 64 MPa in a 10 mm wall. Wall thickness is chosen directly from a stress calculation, and the axial stress caused by restrained thermal movement is checked separately.</li>
  <li><strong>Elevated service reservoirs.</strong> The staging columns carry compression. Their shortening under load, not just their strength, determines whether the tank remains level and whether pipes at the base suffer differential movement.</li>
  <li><strong>Reinforced concrete.</strong> Steel and concrete share load in proportion to their stiffness — the modular ratio is a direct application of the compound-bar compatibility equation introduced here.</li>
  <li><strong>Prestressed concrete pipes and tanks.</strong> High-tensile wire is stretched by a controlled amount; the stress in the wire is the design variable, and the strain is what the prestressing jack actually controls.</li>
  <li><strong>Steel trusses, pipe bridges and pump-house frames.</strong> Each member is a two-force member in tension or compression. The analysis begins with P/A and ends with a check against yield and buckling.</li>
  <li><strong>Foundations and rock anchors.</strong> Anchor bars transfer uplift into rock; the bond length is governed by the stress the grout can sustain.</li>
</ul>

<h3>What engineering problems does it solve?</h3>
<ol>
  <li><strong>Will it break?</strong> Compare working stress with allowable (or design) stress.</li>
  <li><strong>Will it deform too much?</strong> Compute elongation or shortening and compare with a tolerance.</li>
  <li><strong>How do two materials share a load?</strong> Use equilibrium plus compatibility — the seed of every indeterminate analysis.</li>
  <li><strong>What happens when expansion is prevented?</strong> Quantify temperature stress before it cracks concrete or buckles rails.</li>
  <li><strong>How much energy can a member absorb?</strong> Strain energy and resilience govern impact and earthquake behaviour.</li>
</ol>

<div class="definition">
  <div class="dt">Working definition</div>
  <div class="dd"><b>Simple stress</b> is the internal force per unit area on a section, produced by an axial load acting through the centroid. <b>Simple strain</b> is the corresponding change in length per unit length. The pair is called <em>simple</em> because the stress is assumed uniform and the deformation is purely axial — no bending, no shear, no twisting.</div>
</div>

<h3>The idealisation, stated plainly</h3>
<p>Real members are never perfectly uniform. Loads are applied through bolts and welds, material properties vary, and the stress near a connection is never truly uniform. The formula <em>σ = P/A</em> is therefore an <strong>average</strong> stress over the section, accurate at a distance from the load application point. Saint-Venant's principle tells us that the local disturbance decays over a distance of roughly one member width. This is not a weakness of the theory; it is the reason the theory is usable. We design the bulk of the member with the simple formula, and treat the connection region separately with stress-concentration factors.</p>

<figure>
<svg viewBox="0 0 720 250" role="img" aria-labelledby="fig1t">
  <title id="fig1t">A prismatic bar in axial tension with its free body diagram and uniform stress distribution</title>
  <defs>
    <marker id="a1ar" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#0f4c66"/></marker>
    <marker id="a1arb" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#c07429"/></marker>
    <pattern id="a1hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#9fb0b5" stroke-width="1.6"/></pattern>
  </defs>

  <!-- wall -->
  <rect x="52" y="48" width="18" height="112" fill="url(#a1hatch)" stroke="#8fa2a8"/>
  <!-- bar -->
  <rect x="70" y="78" width="430" height="58" fill="#e9f2f5" stroke="#0f4c66" stroke-width="1.8"/>
  <!-- centroidal axis -->
  <line x1="70" y1="107" x2="560" y2="107" stroke="#9db6bf" stroke-dasharray="6 5"/>
  <!-- load arrow -->
  <line x1="500" y1="107" x2="596" y2="107" stroke="#c07429" stroke-width="2.6" marker-end="url(#a1arb)"/>
  <text x="566" y="98" font-family="JetBrains Mono, monospace" font-size="14" fill="#a75f1c">P</text>

  <!-- dimension L -->
  <line x1="70" y1="168" x2="500" y2="168" stroke="#8fa2a8" marker-start="url(#a1ar)" marker-end="url(#a1ar)"/>
  <text x="276" y="188" font-family="JetBrains Mono, monospace" font-size="12" fill="#5e707d">L</text>
  <!-- dimension d -->
  <line x1="514" y1="78" x2="514" y2="136" stroke="#8fa2a8" marker-start="url(#a1ar)" marker-end="url(#a1ar)"/>
  <text x="522" y="72" font-family="JetBrains Mono, monospace" font-size="12" fill="#5e707d">d</text>
  <text x="282" y="72" font-family="Inter, sans-serif" font-size="12" fill="#0f4c66" font-weight="600">prismatic bar, axial load through centroid</text>

  <!-- cut -->
  <line x1="330" y1="66" x2="330" y2="148" stroke="#b23a26" stroke-width="1.4" stroke-dasharray="4 4"/>
  <text x="302" y="160" font-family="JetBrains Mono, monospace" font-size="10" fill="#b23a26">section a-a</text>

  <!-- stress distribution -->
  <g transform="translate(360,200)">
    <rect x="0" y="0" width="150" height="28" fill="#fff" stroke="#c3d2d6"/>
    <g stroke="#0f4c66" stroke-width="1.6" marker-end="url(#a1ar)">
      <line x1="15" y1="28" x2="15" y2="4"/><line x1="40" y1="28" x2="40" y2="4"/><line x1="65" y1="28" x2="65" y2="4"/><line x1="90" y1="28" x2="90" y2="4"/><line x1="115" y1="28" x2="115" y2="4"/><line x1="140" y1="28" x2="140" y2="4"/>
    </g>
    <line x1="0" y1="28" x2="150" y2="28" stroke="#0f4c66"/>
    <text x="158" y="20" font-family="JetBrains Mono, monospace" font-size="11" fill="#0f4c66">σ = P/A</text>
    <text x="158" y="34" font-family="Inter, sans-serif" font-size="10" fill="#5e707d">uniform</text>
  </g>
</svg>
<figcaption><b>Figure 1.</b> A prismatic bar in axial tension. The external load P is transferred through the material; on any transverse section the internal resultant is also P, giving a uniform normal stress σ = P/A. The uniform distribution is valid away from the grips (Saint-Venant).</figcaption>
</figure>
`
},

{
  id: "fundamentals",
  title: "Fundamental Concepts",
  sub: "Force, stress, strain, sign conventions and the assumptions that make the theory valid.",
  html: String.raw`
<h3>1. From external force to internal stress</h3>
<p>Consider a body in equilibrium under several external forces. Imagine cutting it by a plane. The two parts would fly apart unless internal forces act across the cut. For the left part to remain in equilibrium, the resultant of the internal forces on the cut must exactly balance the external forces acting on that part. <strong>Stress is that internal resultant divided by the area of the cut.</strong></p>

<p>If the internal force is perpendicular to the cut, we call it a <em>normal force</em> and the resulting stress a <em>normal stress</em> (σ). If it lies in the plane of the cut, it is a <em>shear force</em> and produces <em>shear stress</em> (τ). Tension and compression are the two senses of normal stress; they are physically very different: tension pulls atoms apart and can propagate a crack, compression pushes them together and can cause buckling instead of fracture.</p>

<h3>2. Stress, precisely</h3>
<p>At a point, stress is a limit:</p>
<div class="math-block">\[ \sigma=\lim_{\Delta A\to 0}\frac{\Delta F}{\Delta A} \]</div>
<p>For a uniform prismatic bar the limit is unnecessary and the average value is exact: σ = P/A. Stress has the dimensions of force per area, [F L⁻²]. The SI unit is the pascal: 1 Pa = 1 N/m². Because 1 Pa is tiny, civil engineers work in megapascals.</p>

<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Quantity</th><th>Unit</th><th class="num">Equivalent</th><th>Typical civil value</th></tr></thead>
  <tbody>
    <tr><td>Stress σ</td><td>megapascal (MPa)</td><td class="num">1 N/mm²</td><td>Concrete 10–40 MPa; steel 150–400 MPa</td></tr>
    <tr><td>Stress σ</td><td>gigapascal (GPa)</td><td class="num">10³ MPa</td><td>High-strength steel wire 1600–2000 MPa = 1.6–2.0 GPa</td></tr>
    <tr><td>Strain ε</td><td>dimensionless</td><td class="num">m/m</td><td>Steel at yield ≈ 0.00125 (1250 microstrain)</td></tr>
    <tr><td>Modulus E</td><td>GPa</td><td class="num">kN/mm²</td><td>Steel 200 GPa; concrete 25 GPa; timber 10 GPa</td></tr>
  </tbody>
</table>
</div>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">Unit discipline that prevents most errors</b>
    <p>Write every quantity in <strong>N and mm</strong> for stress problems. Then N/mm² <em>is</em> MPa automatically, and E in GPa becomes 200 000 N/mm². Alternatively use N and m throughout; then stress comes out in N/m². Never mix the two systems inside one calculation.</p>
  </div>
</div>

<h3>3. Strain, precisely</h3>
<p>Strain is the fractional change of a dimension. For a bar of original length L that changes by δ:</p>
<div class="math-block">\[ \varepsilon=\frac{\delta}{L}=\frac{L_f-L_0}{L_0} \]</div>
<p>This is <strong>engineering strain</strong> (or nominal strain). It is dimensionless and, for small deformations, equal to the change in length per unit length at every point. It is positive in tension and negative in compression. A strain of 0.001 is often written as 1000 × 10⁻⁶ or 1000 microstrain (με) — the unit used by strain gauges.</p>

<p>Strain is not a length. It is a ratio, and that is why it can be compared directly between a 20 mm bolt and a 60 m bridge girder. When a material is stretched uniformly, every gauge length inside it experiences the same strain, even though the absolute elongation of a long gauge length is larger.</p>

<div class="callout plain">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">Sign convention used throughout this course</b>
    <p><strong>Tension is positive</strong> (+): the member lengthens, ε &gt; 0, σ &gt; 0. <strong>Compression is negative</strong> (−): the member shortens, ε &lt; 0, σ &lt; 0. Lateral strain is always opposite in sign to axial strain under uniaxial loading — hence the minus sign in the definition of Poisson's ratio.</p>
  </div>
</div>

<h3>4. Elasticity, plasticity and the meaning of "linear"</h3>
<p><strong>Elasticity</strong> is the property by which a material returns to its original shape when the load is removed. <strong>Plasticity</strong> is permanent deformation that remains after unloading. A rubber band is elastic up to very large strain; a steel bar is elastic only up to about 0.1% strain; concrete is only approximately elastic even at working stress, and shows microcracking well before it fails.</p>

<p>Hooke's law, σ = Eε, is a statement about the <em>linear</em> part of the response. It says nothing about strength. This distinction matters in design: E determines deflection and stiffness; yield strength determines the onset of permanent damage; ultimate strength determines the reserve before fracture. A glass fibre and a steel wire can have similar strength, but their E values differ by a factor of three, so their deflections under the same load differ by a factor of three.</p>

<h3>5. The material idealisations</h3>
<ul>
  <li><strong>Homogeneous:</strong> properties are the same at every point. Concrete is not truly homogeneous, but we treat it as such at the member scale.</li>
  <li><strong>Isotropic:</strong> properties are the same in every direction. Rolled steel is approximately isotropic; timber and laminated composites are strongly anisotropic.</li>
  <li><strong>Linearly elastic:</strong> stress is proportional to strain and unloading retraces the loading path.</li>
  <li><strong>Small strain:</strong> changes in geometry are neglected, so equilibrium can be written on the undeformed shape. This fails for cables, thin plates and buckling problems, which need large-deflection or stability analysis.</li>
  <li><strong>Centroidal loading:</strong> the line of action of P passes through the centroid, otherwise bending is superimposed (Module 14).</li>
</ul>

<h3>6. The physical picture: springs between atoms</h3>
<p>A useful mental model is a lattice of atoms connected by springs. Pull the ends and each spring stretches; the force in each spring is the integrated effect we call stress, and the fractional stretch is strain. The spring stiffness per unit area is E. Heat the lattice and the springs vibrate more, pushing atoms further apart — thermal expansion. Push the ends together and the springs compress; push hard enough on a slender member and the whole member bows sideways instead of compressing uniformly — buckling, which is a geometric instability rather than a material failure.</p>

<p>This model explains several facts that otherwise look like arbitrary rules. E is nearly independent of strength because it depends on atomic bonding stiffness, not on the defects that control yield. Poisson's ratio is positive because stretching one direction pulls atoms closer in the transverse directions. And μ cannot exceed 0.5, because at 0.5 the material deforms at constant volume — the limit of an incompressible material such as rubber.</p>

<h3>7. Stress at a point is a tensor — but we start with one number</h3>
<p>Strictly, the state of stress at a point requires nine components (six independent, by symmetry), which is why Principal Stresses and Mohr's Circle form a separate module. In this module we deliberately restrict ourselves to the simplest case: a single normal stress on a single plane, uniform across the section. That restriction is what makes the mathematics transparent, and it already covers a very large fraction of real member design.</p>

<figure>
<svg viewBox="0 0 720 220" role="img" aria-labelledby="fig2t">
  <title id="fig2t">Bar cut at a section showing internal force resultants and stress distribution</title>
  <defs>
    <marker id="a2ar" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#b23a26"/></marker>
    <marker id="a2ab" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#0f4c66"/></marker>
  </defs>
  <rect x="40" y="55" width="300" height="60" fill="#eef4f6" stroke="#0f4c66" stroke-width="1.6"/>
  <line x1="340" y1="42" x2="340" y2="128" stroke="#b23a26" stroke-width="1.5" stroke-dasharray="5 4"/>
  <line x1="300" y1="85" x2="404" y2="85" stroke="#b23a26" stroke-width="2.2" marker-end="url(#a2ar)"/>
  <text x="386" y="76" font-family="JetBrains Mono, monospace" font-size="12" fill="#b23a26">P</text>
  <text x="348" y="142" font-family="Inter, sans-serif" font-size="11" fill="#b23a26">applied load</text>

  <!-- right part -->
  <path d="M340 55 h240 v60 h-240" fill="#f7fafb" stroke="#0f4c66" stroke-width="1.6"/>
  <line x1="340" y1="85" x2="430" y2="85" stroke="#0f4c66" stroke-width="2.2" marker-end="url(#a2ab)"/>
  <text x="436" y="78" font-family="JetBrains Mono, monospace" font-size="12" fill="#0f4c66">P (internal)</text>
  <text x="360" y="112" font-family="Inter, sans-serif" font-size="11" fill="#5e707d">free body of right portion</text>

  <text x="40" y="150" font-family="Inter, sans-serif" font-size="12" fill="#5e707d">Equilibrium of either portion gives the internal force; dividing by the section area gives the stress.</text>
</svg>
<figcaption><b>Figure 2.</b> Stress is defined through a cut. The internal force resultant on the cut must balance the external forces on the isolated portion. Its intensity is σ = P/A.</figcaption>
</figure>
`
},

{
  id: "derivation",
  title: "Mathematical Derivation",
  sub: "From equilibrium to δ = PL/AE — every step, every assumption, and a dimensional check.",
  html: String.raw`
<p>Engineering formulae are not facts to memorise; they are conclusions of short arguments. Here we reconstruct the argument for the axial bar. Follow the logic, and the formula becomes impossible to misapply.</p>

<div class="derive">
  <div class="derive-head">Derivation 1 — Normal stress on a transverse section</div>
  <div class="derive-body">
    <div class="step-row"><div class="sn">1</div><div class="sx">Take a prismatic bar of cross-sectional area A, loaded by an axial tensile force P applied through the centroid.
      <span class="why">Prismatic ⇒ A is constant. Centroidal ⇒ no bending is introduced.</span></div></div>
    <div class="step-row"><div class="sn">2</div><div class="sx">Cut the bar by a plane perpendicular to its axis and isolate one portion.
      <span class="why">This is the method of sections. It converts an internal problem into an equilibrium problem.</span></div></div>
    <div class="step-row"><div class="sn">3</div><div class="sx">The isolated portion is in equilibrium, so the internal resultant on the cut must equal P and act along the axis.</div></div>
    <div class="step-row"><div class="sn">4</div><div class="sx">Assume the internal force is distributed uniformly over the cut area. Then the intensity is
      <div class="math-block">\[ \sigma=\frac{P}{A} \]</div>
      <span class="why">Uniformity is justified by symmetry and by Saint-Venant's principle away from the ends.</span></div></div>
    <div class="step-row"><div class="sn">5</div><div class="sx">Dimensional check: [N]/[m²] = N/m² = Pa. In N and mm: N/mm² = MPa.
      <span class="why">Always check dimensions; it catches algebra errors before they reach the calculator.</span></div></div>
  </div>
</div>

<div class="derive">
  <div class="derive-head">Derivation 2 — Axial strain and Hooke's law</div>
  <div class="derive-body">
    <div class="step-row"><div class="sn">1</div><div class="sx">The bar of original length L elongates uniformly by δ. Define
      <div class="math-block">\[ \varepsilon=\frac{\delta}{L} \]</div>
      <span class="why">Uniform elongation means every element of length dx stretches by ε dx.</span></div></div>
    <div class="step-row"><div class="sn">2</div><div class="sx">For a linearly elastic material, experiment shows stress is proportional to strain:
      <div class="math-block">\[ \sigma=E\,\varepsilon \]</div>
      <span class="why">E is the constant of proportionality — Young's modulus, the slope of the σ–ε line.</span></div></div>
    <div class="step-row"><div class="sn">3</div><div class="sx">Substitute σ = P/A and ε = δ/L:
      <div class="math-block">\[ \frac{P}{A}=E\,\frac{\delta}{L} \]</div></div></div>
    <div class="step-row"><div class="sn">4</div><div class="sx">Rearrange for the elongation:
      <div class="math-block">\[ \boxed{\;\delta=\frac{PL}{AE}\;} \]</div>
      <span class="why">This single equation answers the entire elastic axial-deformation problem for a prismatic bar.</span></div></div>
  </div>
</div>

<h3>Reading the formula physically</h3>
<p>Each variable tells you how the bar will respond, and the formula is simply common sense written in symbols:</p>
<ul>
  <li><strong>δ ∝ P.</strong> Double the load, double the stretch — provided the material stays elastic.</li>
  <li><strong>δ ∝ L.</strong> A long member is more flexible than a short one, even with the same stress. This is why long pipelines need expansion loops.</li>
  <li><strong>δ ∝ 1/A.</strong> Area resists deformation. A 20 mm bar stretches four times as much as a 40 mm bar under the same load, because area scales with d².</li>
  <li><strong>δ ∝ 1/E.</strong> The same bar in aluminium (E ≈ 70 GPa) stretches almost three times as much as in steel (E ≈ 200 GPa).</li>
</ul>

<p>The product <em>AE</em> is called the <strong>axial rigidity</strong>; it has units of force. The ratio <em>AE/L</em> is the <strong>stiffness</strong> k (N/m), and its reciprocal L/AE is the <strong>flexibility</strong>. Stiffness is a property of the member, not just the material — a short, thick aluminium strut can be stiffer than a long, thin steel one.</p>

<div class="viz" data-viz="axial-bar">
  <div class="viz-top">
    <div class="viz-title"><span class="live"></span> Interactive 3D · axial bar under load</div>
    <span class="viz-badge">THREE.JS · LIVE</span>
  </div>
  <div class="viz-stage">
    <div class="viz-fallback">Your browser could not start WebGL. The numerical results below still update, and the diagram in Figure 1 shows the same stress state.</div>
    <div class="viz-badge-live" data-out="badge">σ / σ<sub>y</sub> = <b>0.64</b><br>elastic</div>
  </div>
  <div class="viz-controls">
    <div class="ctrl">
      <label>Axial load P <b data-out="P">50 kN</b></label>
      <input type="range" data-in="P" min="0" max="100" value="50" step="1" />
    </div>
    <div class="ctrl">
      <label>Diameter d <b data-out="d">20 mm</b></label>
      <input type="range" data-in="d" min="10" max="40" value="20" step="1" />
    </div>
    <div class="ctrl">
      <label>Length L <b data-out="L">3.0 m</b></label>
      <input type="range" data-in="L" min="1000" max="5000" value="3000" step="100" />
    </div>
    <div class="ctrl" style="display:flex; align-items:flex-end">
      <div style="font-size:.6rem; color:#7e9daa; line-height:1.6">Deformation is exaggerated<br>so it can be seen.</div>
    </div>
  </div>
  <div class="viz-actions">
    <button class="vbtn" data-act="play">▶ Animate loading</button>
    <button class="vbtn" data-act="reset">Reset</button>
    <span style="font-size:.6rem; color:#6d8b99; font-family:JetBrains Mono, monospace; margin-left:auto; align-self:center">MATERIAL</span>
    <button class="vbtn" data-mat="steel">Steel</button>
    <button class="vbtn" data-mat="concrete">Concrete</button>
    <button class="vbtn" data-mat="aluminium">Aluminium</button>
  </div>
  <div class="viz-readout">
    <span>A = <b data-out="A">314 mm²</b></span>
    <span>σ = <b data-out="stress">159 MPa</b></span>
    <span>ε = <b data-out="strain">796 με</b></span>
    <span>δ = <b data-out="delta">2.39 mm</b></span>
    <span>material = <b data-out="mat">Steel</b></span>
  </div>
</div>
<p class="viz-note"><strong>How to use it.</strong> Drag to orbit, scroll to zoom. Change the load, diameter and length and watch the elongation, stress colour and lateral contraction respond. The 3D deformation is exaggerated about 55× — the real elongation is of the order of a millimetre. The colour changes from blue (low stress) through amber to red as the stress approaches yield.</p>

<div class="derive">
  <div class="derive-head">Derivation 3 — Bar of varying cross-section (stepped or tapered)</div>
  <div class="derive-body">
    <div class="step-row"><div class="sn">1</div><div class="sx">Take an element of length dx at position x, with area A(x) and internal force P(x). Its elongation is
      <div class="math-block">\[ d\delta=\frac{P(x)\,dx}{A(x)E} \]</div></div></div>
    <div class="step-row"><div class="sn">2</div><div class="sx">Integrate over the whole length:
      <div class="math-block">\[ \delta=\int_0^L \frac{P(x)\,dx}{A(x)E} \]</div></div></div>
    <div class="step-row"><div class="sn">3</div><div class="sx">For a bar made of n prismatic segments, the integral becomes a sum:
      <div class="math-block">\[ \delta=\sum_{i=1}^{n}\frac{P_i L_i}{A_i E_i} \]</div>
      <span class="why">Pᵢ is the internal force in segment i — found from a free body, not the external load at the end.</span></div></div>
  </div>
</div>

<p>For a <strong>linearly tapered circular bar</strong> of diameters d₁ and d₂ over length L, carrying constant P, the integral gives the elegant result</p>
<div class="math-block">\[ \delta=\frac{4PL}{\pi E\,d_1 d_2} \]</div>
<p>Notice that the answer depends on the <em>product</em> of the end diameters, not on their average. This is a favourite examination result because it is easy to derive but hard to guess.</p>

<div class="derive">
  <div class="derive-head">Derivation 4 — Elongation under self-weight</div>
  <div class="derive-body">
    <div class="step-row"><div class="sn">1</div><div class="sx">Hang a uniform bar of length L, area A, density ρ from a fixed support. At a distance x below the support, the material below that section has weight ρgA(L−x).</div></div>
    <div class="step-row"><div class="sn">2</div><div class="sx">Hence the internal force at that section is
      <div class="math-block">\[ P(x)=\rho g A\,(L-x) \]</div></div></div>
    <div class="step-row"><div class="sn">3</div><div class="sx">The stress is σ(x) = P(x)/A = ρg(L−x), largest at the top and zero at the free end.</div></div>
    <div class="step-row"><div class="sn">4</div><div class="sx">Integrate the strain over the length:
      <div class="math-block">\[ \delta=\int_0^L\frac{\rho g(L-x)}{E}\,dx=\frac{\rho g L^2}{2E}=\frac{WL}{2AE} \]</div>
      <span class="why">The total weight W = ρgAL acts, in effect, at mid-height — hence the factor ½.</span></div></div>
  </div>
</div>

<div class="derive">
  <div class="derive-head">Derivation 5 — Strain energy in axial loading</div>
  <div class="derive-body">
    <div class="step-row"><div class="sn">1</div><div class="sx">Loading a linear elastic bar gradually from 0 to P, the force–extension graph is a straight line. The work done by the load is the area under it:
      <div class="math-block">\[ U=\tfrac12 P\,\delta \]</div></div></div>
    <div class="step-row"><div class="sn">2</div><div class="sx">Substitute δ = PL/AE:
      <div class="math-block">\[ U=\frac{P^2L}{2AE} \]</div></div></div>
    <div class="step-row"><div class="sn">3</div><div class="sx">Divide by volume V = AL to obtain energy per unit volume (energy density):
      <div class="math-block">\[ u=\frac{U}{V}=\frac{\sigma^2}{2E}=\tfrac12\sigma\varepsilon \]</div>
      <span class="why">Geometrically, u is the area under the σ–ε curve up to the working stress.</span></div></div>
  </div>
</div>

<h3>Worked micro-check (verify before moving on)</h3>
<p>A 20 mm diameter steel rod, 2.5 m long, carries 50 kN. Take E = 200 GPa.</p>
<ul>
  <li>Area: A = π(20)²/4 = <strong>314.16 mm²</strong>.</li>
  <li>Stress: σ = 50 000/314.16 = <strong>159.2 MPa</strong>.</li>
  <li>Strain: ε = σ/E = 159.2/200 000 = <strong>7.96 × 10⁻⁴</strong>.</li>
  <li>Elongation: δ = εL = 7.96 × 10⁻⁴ × 2500 mm = <strong>1.99 mm</strong>.</li>
  <li>Check with δ = PL/AE: 50 000 × 2500/(314.16 × 200 000) = <strong>1.99 mm</strong>. ✓</li>
</ul>
<p>The rod is well below yield (250 MPa), so the elastic assumption is valid. If the load were 80 kN, σ = 254.6 MPa — just above yield for mild steel, and the formula would begin to over-predict stiffness because plastic strain adds to the total.</p>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">Assumptions and their limits</b>
    <p><strong>Valid when:</strong> load is axial and centroidal; section is prismatic; material is homogeneous, isotropic and linearly elastic; strains are small; temperature is constant; the member does not buckle; and the section considered is away from load application points.</p>
    <p><strong>Fails when:</strong> stress exceeds the proportional limit (use elastic–plastic analysis); the member is slender in compression (buckling governs); loads are eccentric (add bending); the material creeps or relaxes (concrete, plastics); or deformation is large enough to change the geometry (cables, membranes).</p>
  </div>
</div>
`
},

{
  id: "constants",
  title: "Elastic Constants & Their Relations",
  sub: "E, G, K and μ — what each one measures, why only two are independent, and how the relations are proved.",
  html: String.raw`
<p>A linearly elastic isotropic material has four familiar elastic constants. They are not four independent numbers: specify any two and the other two are fixed. Understanding <em>why</em> is more valuable than memorising the conversion formulae.</p>

<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Constant</th><th>Symbol</th><th>What it measures</th><th>Typical steel</th><th>Typical concrete</th></tr></thead>
  <tbody>
    <tr><td>Young's modulus</td><td>E</td><td>Resistance to axial stretching</td><td>200 GPa</td><td>25–30 GPa</td></tr>
    <tr><td>Shear modulus</td><td>G (or C)</td><td>Resistance to shape change at constant volume</td><td>77–80 GPa</td><td>10–12 GPa</td></tr>
    <tr><td>Bulk modulus</td><td>K</td><td>Resistance to volume change under pressure</td><td>160 GPa</td><td>15–20 GPa</td></tr>
    <tr><td>Poisson's ratio</td><td>μ (ν)</td><td>Lateral contraction per unit axial extension</td><td>0.28–0.30</td><td>0.15–0.20</td></tr>
  </tbody>
</table>
</div>

<p>Two useful derived quantities are the <strong>modulus of rigidity</strong> G and the <strong>bulk modulus</strong> K. G governs torsion and shear; K governs hydrostatic compression. For an isotropic material, the three moduli are linked through Poisson's ratio.</p>

<div class="derive">
  <div class="derive-head">Derivation 6 — Relation between E, G and μ</div>
  <div class="derive-body">
    <div class="step-row"><div class="sn">1</div><div class="sx">Consider a small square element subjected to pure shear stress τ on its faces, with complementary shear on the other two faces for moment equilibrium.</div></div>
    <div class="step-row"><div class="sn">2</div><div class="sx">On planes inclined at 45°, the shear stress resolves into equal principal stresses: a tensile stress +τ on one diagonal plane and a compressive stress −τ on the perpendicular diagonal plane.
      <span class="why">This is the simplest case of stress transformation, revisited formally in Module 04.</span></div></div>
    <div class="step-row"><div class="sn">3</div><div class="sx">The strain along the tension diagonal, using superposition of the two principal stresses, is
      <div class="math-block">\[ \varepsilon_1=\frac{\tau}{E}-\mu\left(\frac{-\tau}{E}\right)=\frac{\tau(1+\mu)}{E} \]</div></div></div>
    <div class="step-row"><div class="sn">4</div><div class="sx">The diagonal of the square elongates by ε₁ times its length. Geometrically, this corresponds to a shear strain γ = 2ε₁ for small deformations.
      <div class="math-block">\[ \gamma=\frac{2\tau(1+\mu)}{E} \]</div></div></div>
    <div class="step-row"><div class="sn">5</div><div class="sx">But the definition of the shear modulus is τ = Gγ, so γ = τ/G. Equating the two expressions:
      <div class="math-block">\[ \frac{\tau}{G}=\frac{2\tau(1+\mu)}{E}\quad\Longrightarrow\quad \boxed{\;G=\frac{E}{2(1+\mu)}\;} \]</div></div></div>
  </div>
</div>

<div class="derive">
  <div class="derive-head">Derivation 7 — Relation between E, K and μ</div>
  <div class="derive-body">
    <div class="step-row"><div class="sn">1</div><div class="sx">Apply a hydrostatic stress σ to a cube on all three pairs of faces (like a body deep under water).</div></div>
    <div class="step-row"><div class="sn">2</div><div class="sx">Each direction strains equally. For the x-direction, the direct stress σ causes ε = σ/E, while the two transverse stresses each cause −μσ/E:
      <div class="math-block">\[ \varepsilon_x=\frac{\sigma}{E}-2\mu\frac{\sigma}{E}=\frac{\sigma(1-2\mu)}{E} \]</div>
      <span class="why">By symmetry εx = εy = εz. This is the three-dimensional form of Hooke's law.</span></div></div>
    <div class="step-row"><div class="sn">3</div><div class="sx">The volumetric strain is the sum of the three normal strains:
      <div class="math-block">\[ e=\varepsilon_x+\varepsilon_y+\varepsilon_z=\frac{3\sigma(1-2\mu)}{E} \]</div></div></div>
    <div class="step-row"><div class="sn">4</div><div class="sx">By definition K = σ/e, hence
      <div class="math-block">\[ \boxed{\;K=\frac{E}{3(1-2\mu)}\;}\qquad\Longleftrightarrow\qquad E=3K(1-2\mu) \]</div></div></div>
  </div>
</div>

<h3>The combined relation</h3>
<p>Eliminating μ between the two relations gives the compact form used when K and G are measured (for example by ultrasonic methods):</p>
<div class="math-block">\[ E=\frac{9KG}{3K+G} \]</div>
<p>Verify it for steel: G = 77 GPa, K = 160 GPa → E = 9(160)(77)/(480+77) = 110 880/557 = <strong>199.1 GPa</strong>, which is the familiar 200 GPa. The three constants are consistent.</p>

<h3>Poisson's ratio: physical meaning and limits</h3>
<p>Stretch a strip of rubber and it gets thinner. The lateral contraction is not an accident; it is the material trying to preserve volume while being pulled in one direction. Poisson's ratio quantifies it:</p>
<div class="math-block">\[ \mu=-\frac{\varepsilon_{lat}}{\varepsilon_{long}} \]</div>
<p>The minus sign makes μ positive for ordinary materials, because lateral strain is opposite in sign to axial strain. For steel μ ≈ 0.3: a 0.1% axial extension is accompanied by a 0.03% lateral contraction.</p>

<ul>
  <li><strong>μ = 0</strong> — no lateral effect. Cork behaves almost this way, which is why cork is used in bottle stoppers and as a compressible joint filler: it can be pushed into a neck without swelling sideways.</li>
  <li><strong>μ = 0.5</strong> — volume is preserved. Rubber is close to this (0.49–0.5); it is essentially incompressible. K → ∞ as μ → 0.5, which is why rubber is used in hydraulic seals.</li>
  <li><strong>−1 &lt; μ &lt; 0</strong> — auxetic materials expand laterally when stretched. Some engineered foams and lattices do this; they are unusual but real.</li>
  <li><strong>Thermodynamic stability</strong> requires −1 &lt; μ &lt; 0.5 for an isotropic linear elastic material. Values outside this range would imply a negative bulk or shear modulus.</li>
</ul>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">Only two constants are independent</b>
    <p>For an isotropic material, the elastic behaviour is fully defined by <strong>E and μ</strong> (or any other pair). G and K are then derived. This is why a tension test plus a measurement of lateral strain is enough to characterise a metal, and why a torsion test alone cannot determine E without assuming μ.</p>
  </div>
</div>

<h3>Volumetric strain under uniaxial loading</h3>
<p>A bar in uniaxial tension changes volume because it lengthens while contracting laterally. For small strains, the volumetric strain is</p>
<div class="math-block">\[ e=\frac{\Delta V}{V}=\varepsilon(1-2\mu) \]</div>
<p>For steel (μ = 0.3), e = 0.4ε: the volume increases, but only 40% as much as the axial strain would suggest, because lateral contraction cancels part of the lengthening. For μ = 0.5, e = 0 — the material changes shape at constant volume. This result is used directly in the analysis of pressure vessels and in interpreting dilatometer tests.</p>

<figure>
<svg viewBox="0 0 720 240" role="img" aria-labelledby="fig3t">
  <title id="fig3t">Elastic constants relationships and typical values</title>
  <defs><marker id="a3ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#8fa2a8"/></marker></defs>
  <g font-family="Inter, sans-serif" font-size="11">
    <rect x="90" y="45" width="120" height="52" rx="8" fill="#eaf2f5" stroke="#0f4c66"/>
    <text x="150" y="68" text-anchor="middle" font-weight="600" fill="#0f4c66">E</text>
    <text x="150" y="84" text-anchor="middle" font-size="9" fill="#5e707d">axial stiffness</text>

    <rect x="300" y="45" width="120" height="52" rx="8" fill="#fbf2e5" stroke="#c07429"/>
    <text x="360" y="68" text-anchor="middle" font-weight="600" fill="#a75f1c">μ</text>
    <text x="360" y="84" text-anchor="middle" font-size="9" fill="#5e707d">lateral coupling</text>

    <rect x="90" y="155" width="120" height="52" rx="8" fill="#eef4f6" stroke="#9db6bf"/>
    <text x="150" y="178" text-anchor="middle" font-weight="600" fill="#2c404e">G = E / 2(1+μ)</text>
    <text x="150" y="194" text-anchor="middle" font-size="9" fill="#5e707d">shear modulus</text>

    <rect x="300" y="155" width="120" height="52" rx="8" fill="#eef4f6" stroke="#9db6bf"/>
    <text x="360" y="174" text-anchor="middle" font-weight="600" fill="#2c404e">K = E / 3(1−2μ)</text>
    <text x="360" y="190" text-anchor="middle" font-size="9" fill="#5e707d">bulk modulus</text>

    <line x1="210" y1="71" x2="300" y2="71" stroke="#8fa2a8" stroke-dasharray="4 3"/>
    <line x1="150" y1="97" x2="150" y2="155" stroke="#8fa2a8" stroke-dasharray="4 3" marker-end="url(#a3ar)"/>
    <line x1="360" y1="97" x2="360" y2="155" stroke="#8fa2a8" stroke-dasharray="4 3" marker-end="url(#a3ar)"/>

    <text x="480" y="62" font-size="10" fill="#5e707d">Two independent constants</text>
    <text x="480" y="78" font-size="10" fill="#5e707d">define isotropic elasticity.</text>
    <text x="480" y="172" font-size="10" fill="#5e707d">E = 9KG/(3K+G)</text>
    <text x="480" y="188" font-size="10" fill="#5e707d">μ = E/(2G) − 1</text>
  </g>
</svg>
<figcaption><b>Figure 3.</b> The isotropic elastic constants are interlinked. Measuring E and μ fixes G and K; the reverse is also possible. For anisotropic materials (timber, composites), this simple structure no longer holds.</figcaption>
</figure>
`
},

{
  id: "stressstrain",
  title: "The Stress–Strain Diagram",
  sub: "What the tensile test actually measures, how to read every point on the curve, and why ductility matters in design.",
  html: String.raw`
<p>The stress–strain diagram is the material's autobiography. It tells us how stiff it is, when it yields, how much it hardens, and whether it will fail suddenly or give warning. Design codes are written around its key points.</p>

<h3>The tensile test</h3>
<p>A standard specimen (for example a 12.5 mm diameter bar with a 50 mm gauge length, as specified in IS 1608 / ISO 6892) is pulled at a controlled rate while load and extension are recorded. Load divided by the original area gives engineering stress; extension divided by the original gauge length gives engineering strain. The test is repeated at a specified temperature because both E and yield strength fall as temperature rises.</p>

<div class="viz" data-viz="stress-strain">
  <div class="viz-top">
    <div class="viz-title"><span class="live"></span> Interactive · stress–strain curve of mild steel</div>
    <span class="viz-badge">CANVAS · LIVE</span>
  </div>
  <div class="viz-stage" data-chart="stress-strain" style="height:300px">
    <canvas></canvas>
    <div class="viz-badge-live" data-ss-readout>hover the curve</div>
  </div>
  <div class="viz-controls" style="grid-template-columns:1fr">
    <div class="ctrl">
      <label>Yield strength <b data-ss-yield-label>250 MPa</b></label>
      <input type="range" min="200" max="400" step="10" value="250" data-ss-yield />
    </div>
  </div>
  <div class="viz-actions">
    <button class="vbtn on" data-ss-region="all">Full curve</button>
    <button class="vbtn" data-ss-region="elastic">Elastic region</button>
    <button class="vbtn" data-ss-region="yield">Yield plateau</button>
    <button class="vbtn" data-ss-region="hardening">Strain hardening</button>
    <button class="vbtn" data-ss-region="necking">Necking</button>
  </div>
  <div class="viz-readout">
    <span>E = <b>200 GPa</b></span><span>σ<sub>y</sub> = <b data-ss-yield-out>250 MPa</b></span><span>σ<sub>u</sub> = <b data-ss-ult>410 MPa</b></span><span>fracture strain ≈ <b>25%</b></span>
  </div>
</div>
<p class="viz-note">The elastic region is exaggerated horizontally (a true-to-scale plot would make it invisible). The horizontal axis includes a break between 0.5% and 5% strain. Hover over the curve to read stress and strain; use the region buttons to isolate the behaviour being discussed.</p>

<h3>Reading the curve, point by point</h3>
<ol>
  <li><strong>O–A: Proportional limit (≈ 200 MPa for mild steel).</strong> Stress is exactly proportional to strain; the slope is E. Below this point Hooke's law is exact, and the material is linearly elastic.</li>
  <li><strong>A–B: Elastic limit (≈ 210 MPa).</strong> Very slightly beyond proportionality. Up to B the material still returns to its original length on unloading, but the line is no longer straight. In practice A and B are so close that they are often treated as one point.</li>
  <li><strong>B–C: Yield plateau (≈ 250 MPa).</strong> Strain increases with no increase in stress. Atoms slip past one another along slip planes. The upper yield point is a testing-machine artefact; the lower yield point is the reliable design value. This plateau is characteristic of low-carbon (mild) steel and is the reason it is ductile and forgiving.</li>
  <li><strong>C–D: Strain hardening (up to ≈ 410 MPa).</strong> The material tangles its dislocations and becomes stronger, but less ductile. The maximum stress is the <em>ultimate tensile strength</em>, σ<sub>u</sub>.</li>
  <li><strong>D–E: Necking.</strong> Local reduction of area begins; the engineering stress falls because the force falls, even though the true stress in the neck continues to rise. Fracture occurs at E with a cup-and-cone appearance in ductile steel.</li>
</ol>

<h3>Engineering stress vs true stress</h3>
<p>The curve above uses the <em>original</em> area. In reality the area shrinks as the bar stretches, so the true stress is higher:</p>
<div class="math-block">\[ \sigma_{true}=\frac{P}{A_{instant}}=\sigma(1+\varepsilon),\qquad \varepsilon_{true}=\ln(1+\varepsilon) \]</div>
<p>The difference is negligible below yield but becomes large during necking. For design we use engineering values, because the original section is what we specify. For metal forming and failure analysis, true values are essential.</p>

<h3>Ductile and brittle behaviour</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Feature</th><th>Ductile (mild steel)</th><th>Brittle (cast iron, concrete, glass)</th></tr></thead>
  <tbody>
    <tr><td>Failure mode</td><td>Yields, necks, then fractures</td><td>Fractures suddenly with little warning</td></tr>
    <tr><td>Elongation at fracture</td><td>15–30%</td><td>&lt; 5%</td></tr>
    <tr><td>Stress–strain curve</td><td>Long plastic plateau and hardening</td><td>Nearly linear to fracture</td></tr>
    <tr><td>Tensile vs compressive strength</td><td>Similar</td><td>Compressive much greater than tensile (concrete ≈ 10:1)</td></tr>
    <tr><td>Design implication</td><td>Redistribution of stress; warning before collapse</td><td>Stress concentrations are critical; tension is avoided</td></tr>
  </tbody>
</table>
</div>

<p>Ductility is not a luxury. In a redundant structure, a ductile member can yield locally and redistribute load to its neighbours, preventing premature collapse. This is the physical basis of plastic analysis and of the ductility requirements in seismic design. Brittle materials cannot redistribute; the first crack may be the last event.</p>

<h3>Steels without a yield plateau</h3>
<p>High-strength steels, cold-worked wire and aluminium do not show a distinct yield point. Instead, the curve bends gradually. Engineers then define the <strong>proof stress</strong>: the stress that produces a specified permanent strain, usually 0.2%. Draw a line parallel to the elastic slope, offset by 0.2% strain; its intersection with the curve is the 0.2% proof stress. Prestressing wire, used in concrete pressure pipes, is specified this way.</p>

<div class="callout note">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg></div>
  <div>
    <b class="co-title">Why the area under the curve matters</b>
    <p>The area up to yield is the <strong>modulus of resilience</strong> — energy stored and returned elastically. The total area to fracture is the <strong>modulus of toughness</strong> — energy absorbed before failure. A material can be strong but brittle (glass) or weaker but very tough (mild steel). For structures subject to impact, blast or earthquake, toughness is the property that keeps them standing.</p>
  </div>
</div>

<h3>Temperature and rate effects</h3>
<p>As temperature rises, E decreases slightly, yield strength falls significantly, and creep becomes important (concrete and steel above about 400 °C). At very low temperatures, steel can transition from ductile to brittle — the Charpy impact test measures this transition. Loading rate also matters: a fast load raises the apparent yield stress but reduces ductility. These effects are why codes specify service temperature and loading rate, and why fire protection is a structural requirement, not a finish.</p>
`
},

{
  id: "poisson",
  title: "Poisson's Ratio & Volumetric Strain",
  sub: "The lateral dimension of axial loading: what contracts, by how much, and why volume behaves differently from length.",
  html: String.raw`
<p>Uniaxial loading is never truly one-dimensional in its effects. A bar pulled along its axis also contracts sideways. Ignoring this lateral strain leads to errors in strain-gauge interpretation, in pressure-vessel analysis, and in the design of joints where clearance matters.</p>

<h3>The Poisson effect</h3>
<p>For a bar of diameter d and length L under axial tension:</p>
<div class="math-block">\[ \varepsilon_{long}=\frac{\delta}{L},\qquad \varepsilon_{lat}=-\mu\,\varepsilon_{long},\qquad \Delta d=-\mu\,\varepsilon_{long}\,d \]</div>
<p>The negative sign means the diameter decreases in tension and increases in compression. The lateral strain is proportional to the axial strain, with μ as the constant of proportionality.</p>

<h3>Volumetric strain, derived</h3>
<p>Start with a rectangular block of sides a, b, c and volume V = abc. After loading, each side changes by its own strain:</p>
<div class="math-block">\[ V'=a(1+\varepsilon_x)\,b(1+\varepsilon_y)\,c(1+\varepsilon_z) \]</div>
<p>Expanding and neglecting products of small strains (which are of order ε²):</p>
<div class="math-block">\[ V'\approx V\,(1+\varepsilon_x+\varepsilon_y+\varepsilon_z) \]</div>
<p>Therefore</p>
<div class="math-block">\[ e=\frac{\Delta V}{V}=\varepsilon_x+\varepsilon_y+\varepsilon_z \]</div>
<p>For uniaxial tension in the x-direction, ε<sub>x</sub> = ε, ε<sub>y</sub> = ε<sub>z</sub> = −με, giving the important result</p>
<div class="math-block">\[ e=\varepsilon(1-2\mu) \]</div>

<h3>What the result tells us</h3>
<ul>
  <li>For steel (μ = 0.3), e = 0.4ε. A 0.1% extension increases volume by only 0.04%.</li>
  <li>For concrete (μ ≈ 0.2), e = 0.6ε. Concrete dilates more per unit axial strain than steel, which is one reason it cracks under sustained tension.</li>
  <li>For rubber (μ ≈ 0.5), e ≈ 0. It changes shape but not volume — the basis of hydraulic seals and of the assumption of incompressibility in rubber bearings.</li>
  <li>For cork (μ ≈ 0), e = ε. It expands as much laterally as it does axially; this is why a cork stopper compresses into a bottle neck without jamming.</li>
</ul>

<div class="derive">
  <div class="derive-head">Worked example — diameter and volume change</div>
  <div class="derive-body">
    <div class="step-row"><div class="sn">1</div><div class="sx">A 20 mm diameter steel bar, 2 m long, carries 100 kN. E = 200 GPa, μ = 0.3. Find the change in diameter and volume.</div></div>
    <div class="step-row"><div class="sn">2</div><div class="sx">Area = π(20)²/4 = 314.16 mm². Stress = 100 000/314.16 = 318.3 MPa. This is above yield for mild steel (250 MPa), so strictly the elastic calculation is invalid; take it as a high-strength steel with yield above 350 MPa.</div></div>
    <div class="step-row"><div class="sn">3</div><div class="sx">Axial strain ε = σ/E = 318.3/200 000 = 1.5915 × 10⁻³.</div></div>
    <div class="step-row"><div class="sn">4</div><div class="sx">Lateral strain = −0.3 × 1.5915 × 10⁻³ = −4.7745 × 10⁻⁴. Change in diameter:
      <div class="math-block">\[ \Delta d=-4.7745\times10^{-4}\times 20=-0.00955\ \text{mm} \]</div></div></div>
    <div class="step-row"><div class="sn">5</div><div class="sx">Volume V = 314.16 × 2000 = 628 320 mm³. Volumetric strain e = ε(1−2μ) = 1.5915 × 10⁻³ × 0.4 = 6.366 × 10⁻⁴.
      <div class="math-block">\[ \Delta V=6.366\times10^{-4}\times 628\,320=400\ \text{mm}^3 \]</div></div></div>
    <div class="step-row"><div class="sn">6</div><div class="sx"><strong>Answer:</strong> the diameter reduces by 0.0096 mm and the volume increases by 400 mm³ (0.064%). The diameter change is small but measurable with a micrometer — and it is exactly what a lateral strain gauge records.</div></div>
  </div>
</div>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">Do not confuse Poisson's ratio with a design factor</b>
    <p>μ is a material property, not a safety factor. It is dimensionless and typically between 0.25 and 0.35 for metals. A value of 0.5 is the incompressible limit; values above 0.5 are impossible for a stable isotropic elastic material. If your calculation yields μ &gt; 0.5, you have either misread data or made an algebra error in E = 2G(1+μ).</p>
  </div>
</div>

<figure>
<svg viewBox="0 0 720 220" role="img" aria-labelledby="fig4t">
  <title id="fig4t">Poisson effect: a bar elongates and contracts laterally under axial tension</title>
  <g font-family="Inter, sans-serif" font-size="11">
    <rect x="80" y="75" width="230" height="62" fill="#f4f8f9" stroke="#9db6bf" stroke-dasharray="5 4"/>
    <rect x="80" y="86" width="252" height="40" fill="#e8f1f4" stroke="#0f4c66" stroke-width="1.8"/>
    <line x1="206" y1="48" x2="206" y2="160" stroke="#d9e2e4" stroke-dasharray="3 4"/>
    <text x="92" y="70" fill="#5e707d">original: L, d</text>
    <text x="92" y="176" fill="#0f4c66">deformed: L+δ, d−Δd</text>

    <line x1="345" y1="106" x2="420" y2="106" stroke="#c07429" stroke-width="2.2"/>
    <path d="M420 106 l-8 -4 v8 z" fill="#c07429"/>
    <text x="352" y="96" font-family="JetBrains Mono, monospace" font-size="12" fill="#a75f1c">P</text>

    <text x="450" y="84" fill="#2c404e">axial: ε = δ/L &gt; 0</text>
    <text x="450" y="104" fill="#2c404e">lateral: −με &lt; 0</text>
    <text x="450" y="124" fill="#2c404e">volume: ε(1−2μ) &gt; 0</text>
    <text x="450" y="152" fill="#5e707d" font-size="10">Lateral contraction is exaggerated</text>
    <text x="450" y="166" fill="#5e707d" font-size="10">for visibility; real Δd is ~10⁻³ mm.</text>
  </g>
</svg>
<figcaption><b>Figure 4.</b> The Poisson effect. The dashed outline is the original bar; the solid shape is the deformed bar. Axial extension is accompanied by lateral contraction, but the net volume still increases for μ &lt; 0.5.</figcaption>
</figure>
`
}
);
