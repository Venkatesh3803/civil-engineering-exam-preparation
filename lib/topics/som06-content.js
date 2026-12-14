/* ============================================================
   TOPIC som-06 — Shear Stress Distribution in Beams
   Part 1: sections 1–5 (introduction, fundamentals,
   derivation of τ = VQ/(Ib), distributions in standard
   sections, standard cases + interactive canvas)
   ============================================================ */

window.SOM06 = {
  meta: {
    title: "Shear Stress Distribution in Beams",
    subtitle: "Bending stress grows toward the fibres; shear stress peaks at the neutral axis. The formula τ = VQ/(Ib) maps it everywhere.",
    minutes: 85,
    level: "Core level",
    exam: "HMWSSB Manager (Civil) · Paper II"
  },

  sections: [],

  definitions: [
    { t: "Horizontal shear stress", d: "The shear stress acting along a longitudinal plane in a beam — the stress that makes horizontal layers tend to slide over one another. On a cross-section it appears as the transverse shear stress τ = VQ/(Ib)." },
    { t: "Shear flow (q)", d: "The horizontal shear force per unit length along the beam at a given level: q = VQ/I (force/length). It connects built-up parts (nails, welds, bolts) to the beam shear." },
    { t: "First moment (Q)", d: "Q = A′ȳ′, the first moment about the neutral axis of the area either above or below the level at which the stress is sought. Units of length cubed (mm³)." },
    { t: "Average shear stress (τavg)", d: "τavg = V/A — the shear force divided by the total cross-sectional area. The actual maximum is higher (×1.5 for rectangles, ×4/3 for circles) and the top/bottom fibres carry zero." },
    { t: "Neutral axis (NA)", d: "The axis about which bending occurs (centroidal axis for elastic bending). Shear stress is maximum at the NA for standard symmetric sections; bending stress is zero there." },
    { t: "Complementary shear stress", d: "If τxy acts on the x-face, an equal τyx acts on the y-face (moment equilibrium of the element). The horizontal shear on a longitudinal plane equals the vertical shear on the cross-section at the same point." },
    { t: "Parabolic distribution", d: "The shear stress distribution across a rectangular section: zero at the top and bottom fibres, maximum (1.5 × average) at the neutral axis." },
    { t: "Junction stress jump", d: "At a level where the width changes abruptly (flange–web junction of an I-section), τ = VQ/(Ib) jumps inversely with b: high in the narrow web, low in the wide flange, at the same Q." },
    { t: "Built-up section", d: "A section assembled from two or more pieces (planks, plates, angles) joined along a longitudinal interface. The interface must transmit the shear flow q, which sizes the nails, bolts or welds." },
    { t: "Fastener spacing (s)", d: "For fasteners resisting a design force F at spacing s along a built-up interface: s = F/q. Closer spacing where q is large." },
    { t: "Shear centre", d: "The point through which a transverse load must act to bend a section without twisting. For channels and angles it lies outside the section; eccentricity about it causes torsion." },
    { t: "Wide-flange (I) section", d: "An I-section whose flanges are wide compared with rolled beams. The flanges (majority of the rotation/bending material) carry mainly bending stress; the web carries the great majority (≈93%) of the vertical shear." }
  ],

  revision: [
    "τ = VQ/(Ib): shear stress at a level = (shear force × first moment of area above/below) / (I × width at that level).",
    "Shear flow q = VQ/I (force per unit length). Fastener spacing s = F/q on built-up interfaces.",
    "Rectangle: parabolic, τmax = 1.5 τavg at the NA, zero at the extreme fibres. τ(y) = τmax(1 − (2y/d)²).",
    "Circle: τmax = (4/3) τavg at the centre. I-section: web carries ≈93% of the shear; flange shear stress is tiny.",
    "Q is the first moment of the area on ONE side of the level — above or below, same value by symmetry of the formula's use.",
    "At a width change (junction), τ jumps as 1/b while q stays continuous (same Q, same V, same I).",
    "Complementary shear: horizontal τ equals vertical τ at the point — the reason layers slide and nails shear.",
    "τavg = V/A always for a first estimate; multiply by 1.5 (rect) or 4/3 (circle) for the true maximum.",
    "Units: V in N, Q and I in mm³/mm⁴ (or m³/m⁴ consistently) give τ in MPa; q comes out in N/mm.",
    "Maximum shear stress for standard sections is at the neutral axis — where bending stress is zero. The two maxima never coincide."
  ],

  examTips: [
    "Write τ = VQ/(Ib) with all four quantities before substituting. Most errors are wrong Q (wrong area) or wrong b (width at the level, not flange width in a web).",
    "Q means the first moment of the area ABOVE (or below) your level about the NA — not the whole section, not the area below the top fibre.",
    "Shear flow first, spacing second: s = F/q. Check units (N/mm) before dividing.",
    "Rectangle τmax = 1.5·V/A and circle τmax = (4/3)·V/A are one-line answers — memorise both factors.",
    "At flange–web junctions compute τ on BOTH sides (web width and flange width). The jump is usually the point of the question.",
    "τ = 0 at the top and bottom fibres of rectangle/circle/I sections (free surfaces). A non-zero answer there signals an error."
  ]
};

/* ============================================================
   SECTION 1 — Introduction
   ============================================================ */
window.SOM06.sections.push(
{
  id: "intro",
  title: "Introduction",
  sub: "Why the neutral axis — the safest place for bending — is the most dangerous place for shear.",
  html: String.raw`
<p class="lead">Module 03 found the shear force V in a beam; Topic 04 turned forces into principal stresses at a point. This module completes the local picture for beams: <strong>how is the shear stress distributed across the depth of the section?</strong> The answer, τ = VQ/(Ib), is one of the most used formulas in structural mechanics — it sizes stirrups, nails, welds and webs.</p>

<p>The bending stress of Module 05 is largest at the outer fibres and zero at the neutral axis. Shear stress does exactly the opposite: it is <em>zero at the outer fibres and maximum at the neutral axis</em> (for the standard sections). A beam is therefore stressed most severely for bending at its surfaces and most severely for shear at its middle — two different failure modes, two different reinforcements, one section.</p>

<h3>What this module answers</h3>
<ul>
  <li>How large is the horizontal shear stress at any level y in the section?</li>
  <li>Where is it maximum, and how big is the maximum compared with V/A?</li>
  <li>How much of the shear do the flanges carry in an I-section? (Very little — the web does almost all of it, which is why thin webs buckle.)</li>
  <li>How are built-up members (nailed planks, welded plates) sized? Through the shear flow q = VQ/I.</li>
</ul>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">The formula needs the bending theory of Module 05</b>
    <p>The derivation starts from the flexure formula σ = My/I (bending stress varies linearly with depth y). If Module 05 is not yet studied, accept σ = My/I as given here: the whole of this module follows from its <em>gradient</em> along the beam — how fast the bending stress changes from section to section is exactly what the shear must supply.</p>
  </div>
</div>

<h3>Why it matters in water-supply engineering</h3>
<ul>
  <li><strong>RC beam design.</strong> Stirrups are designed from the shear stress near the neutral axis and the principal tension it creates (Topic 04). The parabolic τ distribution locates the critical diagonal-tension zone.</li>
  <li><strong>Steel girders and crane rails.</strong> Web thickness is set by τmax at the NA; stiffeners prevent web buckling where τ is high.</li>
  <li><strong>Built-up timber and composite members.</strong> Nails, screws and shear connectors are spaced by q = VQ/I — the same formula sizes the fasteners on a flitch beam or a composite slab beam.</li>
  <li><strong>Water-retaining walls.</strong> Horizontal shear between lift joints and around openings follows the shear-flow distribution.</li>
  <li><strong>Fault diagnosis.</strong> Horizontal splitting cracks along the neutral axis of a beam are shear failures; their level identifies the mode at a glance.</li>
</ul>

<h3>What you will be able to do</h3>
<p>By the end of this module you should be able to:</p>
<ul>
  <li>derive τ = VQ/(Ib) and q = VQ/I from bending-stress equilibrium;</li>
  <li>draw the shear-stress distribution for rectangular, circular and I-sections;</li>
  <li>find τmax, τ at any level, and the level where τ equals the average;</li>
  <li>size nails/bolts/welds on a built-up interface from the shear flow;</li>
  <li>explain the flange–web junction jump and why webs carry ≈93% of the shear.</li>
</ul>

<figure>
<svg viewBox="0 0 720 340" role="img" aria-labelledby="fig6-1t">
  <title id="fig6-1t">Bending stress and shear stress vary oppositely through the depth</title>
  <defs>
    <marker id="ar6a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#0f4c66"/></marker>
  </defs>

  <!-- rectangular section -->
  <rect x="150" y="60" width="90" height="200" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <line x1="130" y1="160" x2="260" y2="160" stroke="#c07429" stroke-width="1.4" stroke-dasharray="5 4"/>
  <text x="266" y="164" font-size="11" fill="#a8661f">NA</text>
  <text x="195" y="170" text-anchor="middle" font-size="11" fill="#3d5a68">rectangular</text>
  <text x="195" y="186" text-anchor="middle" font-size="11" fill="#3d5a68">section</text>

  <!-- bending stress arrows (top compression, bottom tension) -->
  <g stroke="#8a4a6b" stroke-width="2">
    <line x1="165" y1="78" x2="165" y2="96" marker-end="url(#ar6a)"/>
    <line x1="195" y1="68" x2="195" y2="96" marker-end="url(#ar6a)"/>
    <line x1="225" y1="78" x2="225" y2="96" marker-end="url(#ar6a)"/>
    <line x1="165" y1="242" x2="165" y2="224" marker-end="url(#ar6a)"/>
    <line x1="195" y1="252" x2="195" y2="224" marker-end="url(#ar6a)"/>
    <line x1="225" y1="242" x2="225" y2="224" marker-end="url(#ar6a)"/>
  </g>
  <text x="195" y="44" text-anchor="middle" font-size="11" fill="#8a4a6b">σ = My/I: max at fibres, 0 at NA</text>

  <!-- shear distribution parabola -->
  <path d="M300 60 Q430 160 300 260" fill="none" stroke="#0f4c66" stroke-width="2.4"/>
  <path d="M300 60 Q430 160 300 260 L300 60 Z" fill="#d7eceb" fill-opacity="0.6"/>
  <text x="380" y="52" font-size="11" fill="#0f4c66">τ: 0 at fibres, max at NA</text>
  <text x="352" y="300" font-size="11" fill="#5e707d">τmax = 1.5 × (V/A) for rectangles</text>
</svg>
<figcaption><b>Figure 1.</b> The two distributions through the depth are mirror images: bending stress σ = My/I peaks at the outer fibres; shear stress τ peaks at the neutral axis and vanishes at the free surfaces. Both maxima must be checked in design.</figcaption>
</figure>

<p>Section 2 fixes the vocabulary (shear flow, first moment Q, complementary shear); Section 3 derives τ = VQ/(Ib); Section 4 draws the distributions for the standard sections; Section 5 collects the standard results and built-up-member sizing.</p>
`
},

/* ============================================================
   SECTION 2 — Fundamental concepts
   ============================================================ */
{
  id: "fundamentals",
  title: "Fundamental Concepts",
  sub: "Horizontal shear, complementary shear, shear flow and the first moment Q — the four ideas behind the formula.",
  html: String.raw`
<p>Everything in this module rests on one observation: in a beam, the bending stress changes along the length (because V = dM/dx), and that change must be balanced by a <em>horizontal</em> shear stress acting along longitudinal planes. The cross-sectional shear stress τxy and the longitudinal one are two faces of the same stress state.</p>

<h3>Horizontal shear stress</h3>
<p>Within the beam, imagine a horizontal plane at level y. The bending stress above that level changes from section to section; equilibrium of the slice above the plane requires a horizontal shear stress on the plane to balance the unbalanced longitudinal force. This is the <strong>horizontal shear stress</strong> — the stress that makes beam layers try to slide over each other, and the stress that splits an unglued stack of planks.</p>

<h3>Complementary shear stress</h3>
<p>From Topic 04 (τxy = τyx for element equilibrium), the horizontal shear stress on a longitudinal plane <em>equals</em> the vertical shear stress on the cross-section at the same point. So computing τ on cross-sections (what codes check) automatically gives the longitudinal sliding stress (what fasteners resist). One formula serves both.</p>

<h3>Shear flow q</h3>
<p>For design of built-up members we need not the stress but the <em>force per unit length</em> flowing along an interface:</p>
<div class="math-block">\[ q=\frac{VQ}{I}\qquad\text{(force/length along the beam)} \]</div>
<p>Dividing by the width b at that level gives the average shear stress across the width: τ = q/b = VQ/(Ib). Both forms are used constantly: τ for material checks, q for fastener/weld design.</p>

<h3>First moment Q — the area-side quantity</h3>
<p>Q is the first moment about the neutral axis of the area on <em>one side</em> of the level (above or below — the product A′ȳ′ is the same either way):</p>
<div class="math-block">\[ Q=A'\bar{y}' \]</div>
<ul>
  <li>At the top/bottom fibre, A′ → 0, so Q → 0 and τ → 0.</li>
  <li>At the neutral axis, A′ is half the section and Q is maximum for symmetric sections — hence τmax at the NA.</li>
  <li>Q has units of length³ (mm³). It depends only on geometry, not on the load.</li>
</ul>

<h3>Average vs maximum shear stress</h3>
<p>The code-level estimate τavg = V/A spreads the shear uniformly. In reality it is parabolic (rectangle) or near-parabolic (other shapes), so the true maximum exceeds the average by a shape factor:</p>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Section</th><th>τmax / τavg</th><th>τmax for V</th><th>Location</th></tr></thead>
  <tbody>
    <tr><td>Rectangle (b × d)</td><td>3/2 = 1.50</td><td>3V/(2A)</td><td>Neutral axis</td></tr>
    <tr><td>Circle (diameter d)</td><td>4/3 ≈ 1.33</td><td>4V/(3A)</td><td>Centre (NA)</td></tr>
    <tr><td>I-section (web)</td><td>up to ≈ 3.5 × (V/A)</td><td>V·QNA/(I·tw)</td><td>NA, in the web</td></tr>
    <tr><td>Thin-walled shapes</td><td>≈ 1 (nearly uniform in walls)</td><td>q/t along the wall</td><td>Following the centreline</td></tr>
  </tbody>
</table>
</div>
<p class="small muted">For I-sections τavg = V/A is a poor estimate because most of A (the flanges) carries almost no vertical shear. Always compute the web maximum from VQ/(I·tw).</p>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">b is the width AT the level</b>
    <p>In τ = VQ/(Ib), b is the total width of the section <em>at the level y where τ is sought</em>. In an I-section web that is the web thickness tw (say 12 mm), not the flange width (200 mm). Using the wrong b is the single commonest error in this module — and it underestimates τ by the ratio of the widths.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 3 — Derivation of τ = VQ/(Ib)
   ============================================================ */
{
  id: "derivation",
  title: "Derivation of τ = VQ/(Ib)",
  sub: "A short element of beam, the flexure formula, and horizontal equilibrium give the shear-flow law.",
  html: String.raw`
<p>We derive the horizontal shear stress at a level y from first principles: cut a short length dx of beam, isolate the material above level y, and balance the change in its bending force against the horizontal shear on the cut.</p>

<figure>
<svg viewBox="0 0 720 320" role="img" aria-labelledby="fig6-2t">
  <title id="fig6-2t">Beam element of length dx with the layer above level y isolated</title>
  <defs>
    <marker id="ar6b" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#0f4c66"/></marker>
    <marker id="ar6c" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
  </defs>

  <!-- beam segment -->
  <rect x="180" y="110" width="360" height="120" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <!-- element dx -->
  <line x1="300" y1="96" x2="300" y2="244" stroke="#8a6a3a" stroke-width="1.4"/>
  <line x1="420" y1="96" x2="420" y2="244" stroke="#8a6a3a" stroke-width="1.4"/>
  <text x="360" y="88" text-anchor="middle" font-size="12" fill="#8a5415">dx</text>

  <!-- level y cut (upper layer shaded) -->
  <rect x="300" y="110" width="120" height="55" fill="#f6e7d2"/>
  <line x1="296" y1="165" x2="424" y2="165" stroke="#c07429" stroke-width="2.2"/>
  <text x="432" y="169" font-size="11" fill="#a8661f">level y (width b)</text>

  <!-- longitudinal shear arrows on the cut -->
  <line x1="320" y1="178" x2="356" y2="178" stroke="#c07429" stroke-width="2.2" marker-end="url(#ar6c)"/>
  <line x1="366" y1="178" x2="402" y2="178" stroke="#c07429" stroke-width="2.2" marker-end="url(#ar6c)"/>
  <text x="360" y="200" text-anchor="middle" font-size="11" fill="#a8661f">horizontal shear q·dx</text>

  <!-- bending stress resultants -->
  <text x="240" y="126" font-size="11" fill="#0f4c66">σ at x</text>
  <text x="452" y="126" font-size="11" fill="#0f4c66">σ at x+dx</text>
  <text x="240" y="214" font-size="11" fill="#5e707d">NA</text>
  <line x1="180" y1="200" x2="540" y2="200" stroke="#8fa2a8" stroke-width="1.2" stroke-dasharray="5 4"/>
  <text x="548" y="204" font-size="11" fill="#5e707d">neutral axis</text>
</svg>
<figcaption><b>Figure 2.</b> The free body for the derivation: the layer above level y over a length dx. The bending-force imbalance between its two end faces must be carried by horizontal shear along the cut.</figcaption>
</figure>

<h3>Step 1 — Bending force in the isolated layer</h3>
<p>At section x the bending stress is σ = My/I. The total longitudinal force carried by the area A′ above level y is</p>
<div class="math-block">\[ F=\int_{A'}\sigma\,dA=\frac{M}{I}\int_{A'}y\,dA=\frac{M}{I}\,Q,\qquad Q=A'\bar{y}' \]</div>
<p>where Q = A′ȳ′ is the first moment of A′ about the neutral axis. At x + dx the moment is M + dM, so the force there is (M + dM)Q/I.</p>

<h3>Step 2 — Equilibrium of the layer</h3>
<p>The layer of length dx is in longitudinal equilibrium: the increase in bending force, (dM/dx)(Q/I)dx, must be balanced by the horizontal shear force on the cut. Writing q for the shear force per unit length along the cut,</p>
<div class="math-block">\[ q\,dx=\frac{dM}{dx}\cdot\frac{Q}{I}\,dx\qquad\Longrightarrow\qquad q=\frac{VQ}{I} \tag{1} \]</div>
<p>using V = dM/dx from Module 03. Equation (1) is the <strong>shear-flow law</strong>.</p>

<h3>Step 3 — From flow to stress</h3>
<p>The shear flow q acts over the width b at level y, so the (width-averaged) horizontal shear stress is</p>
<div class="math-block">\[ \boxed{\tau=\frac{q}{b}=\frac{VQ}{Ib}} \tag{2} \]</div>
<p>By complementary shear (Topic 04), this horizontal stress equals the vertical shear stress on the cross-section at the same point. Equation (2) is therefore used for both: τxy on cross-sections and the sliding stress that fasteners resist.</p>

<div class="derive">
  <div class="derive-head">Derivation summary</div>
  <div class="derive-body">
    <div class="step-row"><div class="sn">1</div><div class="sx"><strong>Bending force in the layer:</strong> \(F = MQ/I\) from σ = My/I integrated over A′.</div></div>
    <div class="step-row"><div class="sn">2</div><div class="sx"><strong>Imbalance over dx:</strong> \(dF = (dM/dx)(Q/I)dx = VQ\,dx/I\).</div></div>
    <div class="step-row"><div class="sn">3</div><div class="sx"><strong>Horizontal equilibrium:</strong> the imbalance is carried by shear flow: \(q\,dx = dF\), so \(q = VQ/I\).</div></div>
    <div class="step-row"><div class="sn">4</div><div class="sx"><strong>Stress:</strong> divide by the width at the level: \(\tau = q/b = VQ/(Ib)\).</div></div>
  </div>
</div>

<h3>Assumptions — state them</h3>
<ul>
  <li>Linear elastic bending (σ = My/I) and plane sections remain plane.</li>
  <li>τ is the <em>average</em> over the width b at the level — exact for rectangles; for I-sections the flange shear stress is additionally assumed to flow horizontally toward the web (thin-flange idealisation used in codes).</li>
  <li>Prismatic beam, shear force constant over dx (no distributed-load correction needed for the local derivation — V is the local value).</li>
  <li>Self-weight and stress concentrations at load points are neglected (Saint-Venant: valid away from supports/loads).</li>
</ul>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">Why Q and not A′?</b>
    <p>The bending force in the layer is weighted by distance y from the NA (σ = My/I), so it is the <em>first moment</em> Q = A′ȳ′ that enters, not the area alone. Material far from the NA contributes disproportionately to Q — the same reason flanges are efficient in bending.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 4 — Distributions in standard sections
   ============================================================ */
{
  id: "distributions",
  title: "Distributions in Standard Sections",
  sub: "Parabola for rectangles, 4/3 rule for circles, and the I-section web/flange split with its junction jump.",
  html: String.raw`
<p>Insert the geometry of each section into τ = VQ/(Ib) and the familiar shapes emerge. In every case τ = 0 at the free surfaces (Q = 0 there) and the maximum is at the neutral axis.</p>

<h3>Rectangular section (b × d) — the parabola</h3>
<p>At distance y from the NA, the area above the level has height (d/2 − |y|) and its centroid is at (|y| + d/2)/2 from the NA, so</p>
<div class="math-block">\[ Q=b\left(\frac{d}{2}-|y|\right)\left(\frac{|y|}{2}+\frac{d}{4}\right),\qquad I=\frac{bd^3}{12} \]</div>
<p>which simplifies to the parabola</p>
<div class="math-block">\[ \boxed{\tau(y)=\frac{3V}{2bd}\left(1-\frac{4y^2}{d^2}\right)=\frac{3}{2}\tau_{\text{avg}}\left(1-\left(\frac{2y}{d}\right)^2\right)} \tag{3} \]</div>
<p>Maximum at the NA: τmax = 1.5·V/A. Zero at y = ±d/2 (top/bottom fibres). The level where τ = τavg satisfies (2y/d)² = 1/3, i.e. |y| = d/(2√3) ≈ 0.289d from the NA.</p>

<figure>
<svg viewBox="0 0 720 330" role="img" aria-labelledby="fig6-3t">
  <title id="fig6-3t">Parabolic shear stress distribution in a rectangular section</title>
  <defs>
    <marker id="ar6d" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#0f4c66"/></marker>
  </defs>

  <!-- section -->
  <rect x="150" y="50" width="100" height="220" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <line x1="130" y1="160" x2="290" y2="160" stroke="#c07429" stroke-width="1.4" stroke-dasharray="5 4"/>
  <text x="296" y="164" font-size="11" fill="#a8661f">NA</text>
  <text x="200" y="300" text-anchor="middle" font-size="11" fill="#3d5a68">b × d</text>

  <!-- parabola: zero top/bottom, max at NA (y=160) -->
  <path d="M290 50 Q470 160 290 270" fill="none" stroke="#0f4c66" stroke-width="2.4"/>
  <path d="M290 50 Q470 160 290 270 L290 50 Z" fill="#d7eceb" fill-opacity="0.6"/>
  <circle cx="380" cy="160" r="4" fill="#0f4c66"/>
  <text x="392" y="150" font-size="12" fill="#0f4c66">τmax = 1.5 τavg</text>
  <text x="392" y="172" font-size="11" fill="#5e707d">at the neutral axis</text>
  <text x="300" y="44" font-size="11" fill="#5e707d">τ = 0</text>
  <text x="300" y="288" font-size="11" fill="#5e707d">τ = 0</text>
  <text x="500" y="120" font-size="11" fill="#5e707d">parabolic: τ ∝ (1 − (2y/d)²)</text>
</svg>
<figcaption><b>Figure 3.</b> Shear stress distribution in a rectangular section. The parabola is zero at the extreme fibres and peaks at the neutral axis at 1.5 times the average shear stress V/A.</figcaption>
</figure>

<h3>Circular section (diameter d) — the 4/3 rule</h3>
<p>For a circle, Q(y) = (2/3)(R² − y²)<sup>3/2</sup> and the width at the level is b(y) = 2√(R² − y²). Hence</p>
<div class="math-block">\[ \tau(y)=\frac{VQ}{Ib}=\frac{4V}{3A}\left(1-\frac{y^2}{R^2}\right) \]</div>
<p>Maximum at the centre: τmax = (4/3)·V/A ≈ 1.333·τavg. The shape is a flatter parabola than the rectangle's because the width also shrinks toward the surfaces.</p>

<figure>
<svg viewBox="0 0 720 310" role="img" aria-labelledby="fig6-4t">
  <title id="fig6-4t">Shear stress distribution in a circular section</title>
  <defs>
    <marker id="ar6e" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#0f4c66"/></marker>
  </defs>

  <!-- circle section -->
  <circle cx="200" cy="155" r="100" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <line x1="80" y1="155" x2="320" y2="155" stroke="#c07429" stroke-width="1.4" stroke-dasharray="5 4"/>
  <text x="326" y="159" font-size="11" fill="#a8661f">NA</text>
  <text x="200" y="282" text-anchor="middle" font-size="11" fill="#3d5a68">diameter d</text>

  <!-- distribution -->
  <path d="M340 55 Q480 155 340 255" fill="none" stroke="#0f4c66" stroke-width="2.4"/>
  <path d="M340 55 Q480 155 340 255 L340 55 Z" fill="#d7eceb" fill-opacity="0.6"/>
  <circle cx="410" cy="155" r="4" fill="#0f4c66"/>
  <text x="422" y="145" font-size="12" fill="#0f4c66">τmax = (4/3) τavg</text>
  <text x="422" y="167" font-size="11" fill="#5e707d">at the centre</text>
</svg>
<figcaption><b>Figure 4.</b> Circular section: τmax = (4/3)·(V/A) at the centre, zero at the top and bottom points. The 4/3 factor (vs 3/2 for rectangles) reflects the width tapering toward the surfaces.</figcaption>
</figure>

<h3>I-section — flanges bend, the web shears</h3>
<p>For an I-section the formula is applied piecewise. In the <strong>web</strong>, b = tw (thin), Q is large (both flanges plus the web above the level), so τ is large and follows a near-parabolic curve peaking at the NA. In the <strong>flanges</strong>, b = bf (wide) and Q is only the small flange slice above the level, so the <em>vertical</em> shear stress is tiny; the flange material works mainly in bending (horizontal normal stress), with horizontal shear flowing inward toward the web.</p>
<ul>
  <li><strong>Maximum (web, at NA):</strong> τmax = V·QNA/(I·tw) — typically 3–4 times V/A.</li>
  <li><strong>Junction jump:</strong> at the flange–web junction, Q is continuous but b jumps from bf to tw, so τ jumps by the factor bf/tw (e.g. 200/12 ≈ 17×). The shear <em>flow</em> q = VQ/I is continuous across the junction — that is the quantity the weld must transmit.</li>
  <li><strong>Shear share:</strong> integrating τ over the web gives ≈93% of V for typical proportions; the flanges carry the remaining ≈7% as vertical shear (while carrying nearly all the bending moment).</li>
</ul>

<figure>
<svg viewBox="0 0 720 340" role="img" aria-labelledby="fig6-5t">
  <title id="fig6-5t">Shear stress distribution in an I-section with junction jump</title>
  <defs>
    <marker id="ar6f" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#0f4c66"/></marker>
  </defs>

  <!-- I section outline -->
  <path d="M160 50 L260 50 L260 78 L222 78 L222 242 L260 242 L260 270 L160 270 L160 242 L198 242 L198 78 L160 78 Z" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <line x1="140" y1="160" x2="300" y2="160" stroke="#c07429" stroke-width="1.4" stroke-dasharray="5 4"/>
  <text x="306" y="164" font-size="11" fill="#a8661f">NA</text>
  <text x="210" y="298" text-anchor="middle" font-size="11" fill="#3d5a68">I-section</text>

  <!-- distribution: small in flanges, jump at junctions, peak at NA -->
  <path d="M330 56 L356 56 L356 84 L470 84 Q540 160 470 236 L356 236 L356 264 L330 264"
        fill="#d7eceb" fill-opacity="0.55" stroke="#0f4c66" stroke-width="2.2"/>
  <line x1="387" y1="84" x2="387" y2="236" stroke="#0f4c66" stroke-width="1.2" stroke-dasharray="4 4"/>
  <circle cx="505" cy="160" r="4" fill="#0f4c66"/>
  <text x="516" y="154" font-size="12" fill="#0f4c66">τmax in web at NA</text>
  <text x="516" y="176" font-size="11" fill="#5e707d">b = tw (thin) → τ high</text>
  <text x="364" y="74" font-size="11" fill="#5e707d">flange: τ small (b = bf)</text>
  <text x="364" y="252" font-size="11" fill="#5e707d">jump ×bf/tw at junction</text>
</svg>
<figcaption><b>Figure 5.</b> I-section distribution. The vertical shear stress is small in the wide flanges, jumps up by bf/tw where the width contracts to the web, peaks parabolically at the neutral axis, and jumps back down at the lower junction. The web carries ≈93% of V.</figcaption>
</figure>

<h3>T, channel and angle sections</h3>
<p>The same piecewise application applies: use the width at the level (stem thickness in the stem, flange width in the flange) and Q from the appropriate side. For channels and angles, note additionally that transverse loads applied away from the <strong>shear centre</strong> also twist the section — a Topic in Part B; for shear-stress magnitude the VQ/(Ib) value at the level still governs locally.</p>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">Two different "shear stresses" in flanges</b>
    <p>The <em>vertical</em> shear stress in a flange (from VQ/(Ib) with b = bf) is small — that is Figure 5. The <em>horizontal</em> shear flow in the flange (q = VQ/I, flowing toward the web) is what the flange–web weld transmits. Confusing the two understates the weld force by orders of magnitude.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 5 — Standard cases, built-up members, interactive lab
   ============================================================ */
{
  id: "standard",
  title: "Standard Results and Built-Up Members",
  sub: "The four standard answers, fastener spacing from shear flow, and a live τ(y) laboratory.",
  html: String.raw`
<h3>The standard results at a glance</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Section</th><th>τmax</th><th>τavg reference</th><th>Shape</th><th>Zero at</th></tr></thead>
  <tbody>
    <tr><td>Rectangle b×d</td><td>1.5 V/A</td><td>V/A</td><td>Parabola</td><td>Top/bottom fibres</td></tr>
    <tr><td>Circle (d)</td><td>(4/3) V/A</td><td>V/A</td><td>Flattened parabola</td><td>Top/bottom points</td></tr>
    <tr><td>I-section web</td><td>V·QNA/(I·tw)</td><td>V/A (not representative)</td><td>Near-parabolic in web</td><td>Flange tips (vertical τ)</td></tr>
    <tr><td>Thin-walled (box/channel)</td><td>q/t (local)</td><td>—</td><td>≈ uniform in each wall</td><td>Free edges</td></tr>
  </tbody>
</table>
</div>

<h3>Built-up members: spacing the fasteners</h3>
<p>When two pieces are joined along a longitudinal interface (nailed planks, bolted angles, welded cover plates), the interface must transmit the shear flow q = VQ/I, where Q is the first moment of the piece being held on. If each fastener (or group at a cross-section) resists force F, the spacing along the beam is</p>
<div class="math-block">\[ \boxed{s=\frac{F}{q}=\frac{FI}{VQ}} \]</div>
<p>Worked miniature: two 200 × 50 mm planks nailed into a 200 × 100 mm built-up beam carry V = 24 kN. For one plank, Q = (200×50)(25) = 250 000 mm³ and I = 200(100)³/12 = 16.67 × 10⁶ mm⁴, so q = 24 000 × 250 000 / 16.67 × 10⁶ = 360 N/mm. With one nail per cross-section rated at 5.4 kN, s = 5400/360 = <strong>15 mm</strong>. The full calculation is Competitive-level work in the problem set; the pattern is always q first, spacing second.</p>

<figure>
<svg viewBox="0 0 720 300" role="img" aria-labelledby="fig6-6t">
  <title id="fig6-6t">Built-up beam with fasteners resisting shear flow at the interface</title>
  <defs>
    <marker id="ar6g" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
  </defs>

  <!-- two planks -->
  <rect x="170" y="90" width="380" height="45" fill="#f6e7d2" stroke="#a98a5e" stroke-width="1.6"/>
  <rect x="170" y="135" width="380" height="45" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.6"/>
  <line x1="170" y1="135" x2="550" y2="135" stroke="#c07429" stroke-width="2.2"/>
  <text x="360" y="116" text-anchor="middle" font-size="11" fill="#8a6a3a">top plank (held on)</text>
  <text x="360" y="164" text-anchor="middle" font-size="11" fill="#3d5a68">bottom plank</text>

  <!-- nails -->
  <g stroke="#5e707d" stroke-width="2">
    <line x1="230" y1="122" x2="230" y2="148"/>
    <line x1="310" y1="122" x2="310" y2="148"/>
    <line x1="390" y1="122" x2="390" y2="148"/>
    <line x1="470" y1="122" x2="470" y2="148"/>
  </g>
  <text x="230" y="112" text-anchor="middle" font-size="14" fill="#5e707d">●</text>
  <text x="310" y="112" text-anchor="middle" font-size="14" fill="#5e707d">●</text>
  <text x="390" y="112" text-anchor="middle" font-size="14" fill="#5e707d">●</text>
  <text x="470" y="112" text-anchor="middle" font-size="14" fill="#5e707d">●</text>

  <!-- spacing dimension -->
  <line x1="230" y1="210" x2="310" y2="210" stroke="#8fa2a8" stroke-width="1.2"/>
  <line x1="230" y1="203" x2="230" y2="217" stroke="#8fa2a8" stroke-width="1.2"/>
  <line x1="310" y1="203" x2="310" y2="217" stroke="#8fa2a8" stroke-width="1.2"/>
  <text x="270" y="232" text-anchor="middle" font-size="11" fill="#5e707d">s = F/q</text>
  <text x="560" y="120" font-size="11" fill="#a8661f">interface: shear flow q = VQ/I</text>
  <text x="560" y="142" font-size="11" fill="#5e707d">Q = first moment of top plank</text>
</svg>
<figcaption><b>Figure 6.</b> Built-up beam. The longitudinal interface must transmit the shear flow q; nails (or welds/bolts) at spacing s = F/q carry it. This is the derivation of Section 3 put to work.</figcaption>
</figure>

<div class="viz" data-viz="shear-dist">
  <div class="viz-top">
    <div class="viz-title"><span class="live"></span> Interactive lab · shear stress distribution τ(y)</div>
    <span class="viz-badge">CANVAS · LIVE</span>
  </div>
  <div class="viz-stage" data-chart="shear-dist" style="height:340px">
    <canvas></canvas>
    <div class="viz-badge-live" data-sd-live></div>
  </div>
  <div class="viz-controls" style="grid-template-columns:1fr 1fr">
    <div class="ctrl">
      <label>Shear force V <b data-out="sd-vv">120 kN</b></label>
      <input type="range" data-sd="V" min="20" max="300" value="120" step="5" />
    </div>
    <div class="ctrl">
      <label>Level y from NA <b data-out="sd-yv">0 mm</b></label>
      <input type="range" data-sd="y" min="-150" max="150" value="0" step="5" />
    </div>
  </div>
  <div class="viz-actions">
    <button class="vbtn on" data-sd-sec="rect">Rectangle 200×300</button>
    <button class="vbtn" data-sd-sec="circle">Circle ⌀300</button>
    <button class="vbtn" data-sd-sec="isec">I-section</button>
  </div>
  <div class="viz-readout">
    <span>τ(y) = <b data-out="sd-tau">3.00 MPa</b></span>
    <span>τmax = <b data-out="sd-tmax">3.00 MPa</b></span>
    <span>τavg = <b data-out="sd-tavg">2.00 MPa</b></span>
    <span>q(y) = <b data-out="sd-q">600 N/mm</b></span>
  </div>
</div>
<p class="viz-note">Left: the section (all 300 mm deep) with the neutral axis and your level y. Right: τ = VQ/(Ib) drawn against depth — note the zero at both extreme fibres and the peak at the NA. Switch to the I-section and watch the junction jump (thin web, wide flange) while q stays continuous. Move y to ±150 mm and τ falls to zero.</p>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">Design translation</b>
    <p>τmax sizes the web and stirrups; q sizes the fasteners and welds; the flanges are sized by bending (next module's section modulus). A beam is safe only when all three checks pass — the distribution in this module is what connects them.</p>
  </div>
</div>
`
}
);
