/* ============================================================
   TOPIC som-04 — Principal Stresses & Mohr's Circle
   Part 1: sections 1–6 (introduction, fundamentals, stress
   transformation derivation, principal stresses, Mohr's
   circle, standard cases)
   ============================================================ */

window.SOM04 = {
  meta: {
    title: "Principal Stresses & Mohr's Circle",
    subtitle: "Every stress state hides two clean directions — planes with no shear at all. Mohr's circle is the picture that finds them.",
    minutes: 100,
    level: "Core level",
    exam: "HMWSSB Manager (Civil) · Paper II"
  },

  sections: [],

  definitions: [
    { t: "Stress element", d: "A tiny cube (or square in plane stress) cut from a point in the body, small enough that the stresses on its faces are effectively uniform. The whole stress state at the point is described by the stresses on its faces." },
    { t: "Plane stress", d: "A stress state in which the stresses on two faces are zero — for example, the surface of a bent beam or a twisted shaft, where the out-of-plane normal and shear stresses vanish." },
    { t: "Normal stress on an inclined plane", d: "The tensile or compressive stress acting perpendicular to a plane whose normal is at angle θ to the x-axis. It varies with θ according to the transformation equations." },
    { t: "Shear stress sign convention", d: "τxy is positive when it acts on the positive x-face in the positive y-direction. In this module tensile normal stress is positive and θ is measured counter-clockwise from the x-axis to the x′-axis." },
    { t: "Principal plane", d: "A plane on which the shear stress is zero. There are two such planes, perpendicular to each other, in every plane stress state." },
    { t: "Principal stresses (σ1, σ2)", d: "The normal stresses on the principal planes: the maximum and minimum normal stresses (σ1 ≥ σ2) attainable by rotating the element. They are pure tension/compression with no accompanying shear." },
    { t: "Mohr's circle", d: "A circle in (σ, τ) space whose points give the stresses on every plane through the point. Rotating the element by θ moves the point around the circle by 2θ." },
    { t: "Centre of Mohr's circle (C)", d: "The midpoint of the diameter joining the x-face and y-face points: C = (σx + σy)/2. It also equals the average of the principal stresses, (σ1 + σ2)/2." },
    { t: "Radius of Mohr's circle (R)", d: "R = √[((σx − σy)/2)² + τxy²]. It equals σ1 − σ2 over 2 and also the maximum in-plane shear stress." },
    { t: "Maximum in-plane shear stress", d: "The largest shear stress obtainable by rotating the element within its plane: τmax = ±R, acting where the normal stress equals the centre value C, on planes at θp ± 45°." },
    { t: "Absolute maximum shear stress", d: "The largest shear stress over all planes in three dimensions, comparing the three principal stresses (including the out-of-plane zero). It governs ductile yielding checks when σ1 and σ2 have the same sign." },
    { t: "Stress invariant", d: "σx + σy = σx′ + σy′ = σ1 + σ2 for every orientation. The sum of the normal stresses on any two perpendicular planes is constant (= 2C)." },
    { t: "Pole of the circle", d: "A point on Mohr's circle constructed so that a line drawn from it parallel to any plane gives the stresses on that plane. It is a construction shortcut used in graphical solutions." }
  ],

  revision: [
    "Transformation: σx′ = C + A cos2θ + τxy sin2θ, where C = (σx+σy)/2 and A = (σx−σy)/2; τx′y′ = −A sin2θ + τxy cos2θ.",
    "σx′ + σy′ = σx + σy = 2C always (invariant). If σx′ is known, σy′ follows immediately.",
    "Principal direction: tan 2θp = 2τxy/(σx − σy). The atan2 form picks the correct quadrant — σ1, not σ2.",
    "Principal stresses: σ1,2 = C ± R with R = √[((σx−σy)/2)² + τxy²]. On principal planes the shear is exactly zero.",
    "Maximum in-plane shear = ±R on planes at θp ± 45°, where σ = C.",
    "Absolute maximum shear considers all three principals (σ1, σ2, 0): it is half the difference between the largest and smallest.",
    "On Mohr's circle: centre C = (σx+σy)/2, diameter σ1 − σ2, radius R. Element rotation θ becomes 2θ on the circle (clockwise on the τ-up plot used here).",
    "Pure shear τ has principals ±τ at θp = ±45° — a shaft surface is a pure-shear element before bending is added.",
    "Hydrostatic in-plane stress (σx = σy, τxy = 0) gives R = 0: the circle collapses to a point and every plane is principal.",
    "Combined bending + torsion on a shaft: σ = 32M/(πd³), τ = 16T/(πd³), then σ1,2 = σ/2 ± √((σ/2)² + τ²)."
  ],

  examTips: [
    "Write the sign convention first (tension +, τxy sign, θ counter-clockwise). Most principal-stress errors are sign errors, not formula errors.",
    "Always compute C and R before θp. σ1 = C + R and σ2 = C − R regardless of the element orientation.",
    "Use atan2(2τxy, σx − σy)/2 for θp so the quadrant is right; a plain arctan can hand you σ2's plane instead of σ1's.",
    "Check with the invariant: σ1 + σ2 must equal σx + σy. A five-second addition catches most slips.",
    "Decide whether the question wants in-plane or absolute maximum shear. If σ1 and σ2 have the same sign, the absolute maximum is usually out-of-plane.",
    "On Mohr's circle the angle doubles: θp on the element is 2θp measured from point X to point σ1."
  ]
};

/* ============================================================
   SECTION 1 — Introduction
   ============================================================ */
window.SOM04.sections.push(
{
  id: "intro",
  title: "Introduction",
  sub: "Why the stress on a tilted plane matters — and the two planes where shear disappears.",
  html: String.raw`
<p class="lead">Modules 01–03 dealt with internal forces: an axial force, a shear force and a bending moment. This module goes one level deeper, to the stress <em>inside</em> the material at a point. A beam surface carries a bending stress in one direction and a shear stress in another; a shaft surface carries tension from bending and shear from torsion. To judge such a point properly, you must know the stress not only on the obvious faces, but on <em>every</em> plane through the point.</p>

<p>Two facts organise the whole topic. First, the stresses on a plane at angle θ are completely determined by the stresses on the x and y faces — this is the <strong>stress transformation</strong>. Second, among all those planes there are two special ones, perpendicular to each other, on which the shear stress vanishes. The normal stresses there are the <strong>principal stresses</strong> — the extreme values of the normal stress at the point. <strong>Mohr's circle</strong> draws all of this as one picture.</p>

<h3>Why engineers care about principal stresses</h3>
<ul>
  <li><strong>Failure criteria are written in principal stresses.</strong> The maximum-principal-stress (Rankine) criterion compares σ1 with the tensile strength; the Tresca and von Mises criteria combine σ1, σ2 (and σ3 = 0 in plane stress). You cannot apply any of them without first finding σ1 and σ2.</li>
  <li><strong>Cracks run perpendicular to σ1.</strong> Brittle materials such as concrete and cast iron crack across the plane of maximum tensile principal stress. The familiar 45° helical crack in a twisted shaft is a principal-stress crack: pure shear has principals ±τ at 45°.</li>
  <li><strong>Design of shafts, pipes and pressure vessels.</strong> A shaft under bending and torsion has a surface element with σ and τ together. Its principal stresses decide the shaft diameter in ductile design.</li>
  <li><strong>Earth pressure and foundations.</strong> Soil elements are checked with Mohr's circle; the circle touching the failure envelope gives the active and passive earth pressures.</li>
  <li><strong>Photoelasticity and strain gauges.</strong> Rosette strain gauges measure strains in three directions precisely so that the principal stresses can be recovered by transformation.</li>
</ul>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">The element is a mathematical point</b>
    <p>"Rotating the element" does not mean cutting the beam differently. It means asking: <em>if</em> I look at the same material point through faces turned by θ, what stresses act on those faces? The material point is unchanged; only the viewing planes rotate. Mohr's circle is the bookkeeping for that question.</p>
  </div>
</div>

<h3>What you will be able to do</h3>
<p>By the end of this module you should be able to:</p>
<ul>
  <li>derive the stress transformation equations from equilibrium of a wedge;</li>
  <li>find the principal stresses and principal planes for σx, σy, τxy;</li>
  <li>find the maximum in-plane shear stress and distinguish it from the absolute maximum shear stress;</li>
  <li>construct Mohr's circle by hand and read σ(θ) and τ(θ) for any plane;</li>
  <li>analyse combined bending and torsion on a shaft surface;</li>
  <li>use the invariant σx + σy = σ1 + σ2 as a check on every answer.</li>
</ul>

<figure>
<svg viewBox="0 0 720 300" role="img" aria-labelledby="fig4-1t">
  <title id="fig4-1t">Plane stress element and sign convention</title>
  <defs>
    <marker id="ar4a" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#0f4c66"/></marker>
    <marker id="ar4b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
  </defs>

  <!-- element -->
  <rect x="300" y="95" width="120" height="120" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <text x="360" y="162" text-anchor="middle" font-size="12" fill="#3d5a68">element</text>

  <!-- sigma_x: tension outward on +x face -->
  <line x1="430" y1="140" x2="478" y2="140" stroke="#0f4c66" stroke-width="2.4" marker-end="url(#ar4a)"/>
  <line x1="290" y1="170" x2="242" y2="170" stroke="#0f4c66" stroke-width="2.4" marker-end="url(#ar4a)"/>
  <text x="492" y="146" font-size="12" fill="#0f4c66">σx</text>

  <!-- sigma_y: tension outward on +y face (up) -->
  <line x1="335" y1="85" x2="335" y2="37" stroke="#0f4c66" stroke-width="2.4" marker-end="url(#ar4a)"/>
  <line x1="385" y1="225" x2="385" y2="273" stroke="#0f4c66" stroke-width="2.4" marker-end="url(#ar4a)"/>
  <text x="345" y="42" font-size="12" fill="#0f4c66">σy</text>

  <!-- tau_xy on +x face: positive = +y direction (up) -->
  <line x1="442" y1="196" x2="442" y2="162" stroke="#c07429" stroke-width="2.2" marker-end="url(#ar4b)"/>
  <text x="456" y="186" font-size="12" fill="#a8661f">τxy</text>

  <!-- tau_yx on +y face: positive = +x direction (right) -->
  <line x1="392" y1="73" x2="426" y2="73" stroke="#c07429" stroke-width="2.2" marker-end="url(#ar4b)"/>
  <text x="398" y="64" font-size="12" fill="#a8661f">τyx = τxy</text>

  <!-- legend -->
  <text x="540" y="120" font-size="11" fill="#0f4c66">tension positive</text>
  <text x="540" y="142" font-size="11" fill="#a8661f">τxy &gt; 0: on +x face, acts +y</text>
  <text x="540" y="164" font-size="11" fill="#5e707d">θ measured CCW from x</text>
  <text x="540" y="186" font-size="11" fill="#5e707d">to the x′ axis of the new plane</text>
</svg>
<figcaption><b>Figure 1.</b> The plane-stress element and the sign convention used throughout this module. σx and σy are the normal stresses on the x and y faces; τxy acts on the x-face in the y-direction (and τyx = τxy on the y-face in the x-direction, by moment equilibrium of the element).</figcaption>
</figure>

<p>The rest of the module follows the logic of the picture: Section 2 fixes the vocabulary, Section 3 derives the transformation equations, Section 4 extracts the principal stresses and extreme shears, Section 5 turns the algebra into Mohr's circle, and Section 6 collects the standard cases.</p>
`
},

/* ============================================================
   SECTION 2 — Fundamental concepts
   ============================================================ */
{
  id: "fundamentals",
  title: "Fundamental Concepts",
  sub: "The stress element, plane stress, sign conventions, and what rotating the element really means.",
  html: String.raw`
<p>Stress at a point is a <em>state</em>, not a single number. At a point inside a beam there are stresses acting on every possible plane through that point. The art of this module is to describe the whole state with just three numbers — σx, σy and τxy — and then to read off the stresses on any other plane.</p>

<h3>The stress element</h3>
<p>Imagine cutting out an infinitesimal cube at the point of interest. Its faces are aligned with x and y (and z). On each face act a normal stress (tension positive) and shear stresses. For the cube to be in moment equilibrium, the shear stresses on perpendicular faces must be equal in magnitude: τxy = τyx. That is why a plane stress element needs only three numbers.</p>

<div class="definition">
  <div class="dt">Plane stress</div>
  <div class="dd">
    <p>In <strong>plane stress</strong>, σz = τxz = τyz = 0. This holds at the free surface of a beam or shaft (the surface is traction-free) and, approximately, in thin plates and shells away from concentrated loads. Thick blocks and confined soil usually have a nonzero σz — the third principal stress is then needed, which is exactly the absolute-maximum-shear discussion in Section 4.</p>
  </div>
</div>

<h3>Sign convention — stated once, used everywhere</h3>
<div class="callout note">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg></div>
  <div>
    <b class="co-title">The convention</b>
    <p><strong>σx, σy:</strong> positive in tension, negative in compression.</p>
    <p><strong>τxy:</strong> positive when it acts on the <em>positive</em> x-face in the <em>positive</em> y-direction (and correspondingly on the y-faces).</p>
    <p><strong>θ:</strong> measured counter-clockwise from the x-axis to the normal (x′) of the inclined plane.</p>
    <p>With this convention the transformation equations of Section 3 hold exactly as written. Change the sign of τxy and every formula must be changed consistently — do not mix conventions mid-problem.</p>
  </div>
</div>

<h3>What "stresses on a plane at θ" means</h3>
<p>Cut the element by a plane whose outward normal x′ makes angle θ with x. On that plane act a normal stress σx′ (perpendicular to the plane) and a shear stress τx′y′ (parallel to the plane, in the y′ direction). The pair (σx′, τx′y′) is what the transformation equations compute. The perpendicular plane (normal at θ + 90°) carries σy′ and −τx′y′.</p>

<h3>Three questions the theory must answer</h3>
<ol>
  <li><strong>Transformation:</strong> given σx, σy, τxy, what are σx′ and τx′y′ for any θ?</li>
  <li><strong>Principal stresses:</strong> for which θ is τx′y′ = 0, and what are σx′ there? (Answer: σ1 and σ2, the extreme normal stresses.)</li>
  <li><strong>Extreme shear:</strong> for which θ is |τx′y′| largest, within the plane and in three dimensions?</li>
</ol>
<p>Mohr's circle answers all three from one drawing, which is why it has survived for over a century as the engineer's standard tool.</p>

<h3>Where plane stress states arise</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Situation</th><th>Element stresses</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>Beam surface (bending only)</td><td>σx = M/W, σy = τxy = 0</td><td>Uniaxial tension/compression; zero at the neutral axis for σx</td></tr>
    <tr><td>Shaft surface (torsion only)</td><td>τxy = T/Wp, σx = σy = 0</td><td>Pure shear; principals ±τ at 45°</td></tr>
    <tr><td>Shaft surface (bending + torsion)</td><td>σx = M/W, τxy = T/Wp</td><td>The classic combined-loading element</td></tr>
    <tr><td>Pressure vessel wall</td><td>σhoop = pd/2t, σlong = pd/4t</td><td>Biaxial tension, no shear</td></tr>
    <tr><td>Soil element element</td><td>σv, σh with shear on inclined planes</td><td>Failure planes found from Mohr's circle tangency</td></tr>
  </tbody>
</table>
</div>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">The commonest sign trap</b>
    <p>Textbooks differ on the plotted sign of τ on Mohr's circle (upward positive here; some use downward). The <em>principal values</em> σ1, σ2 are convention-independent, but θp and τ(θ) signs flip if you change convention. State yours, then use the formulas that belong to it — the set in Section 3.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 3 — Stress transformation (derivation)
   ============================================================ */
{
  id: "derivation",
  title: "Stress Transformation — Derivation",
  sub: "Equilibrium of a wedge gives the stresses on any inclined plane in three lines.",
  html: String.raw`
<p>We derive the stresses on a plane at angle θ by isolating a small triangular wedge, writing force equilibrium along the two new axes, and dividing by the inclined area. The wedge is the standard device; every transformation formula in the subject comes from it.</p>

<h3>The wedge</h3>
<p>Take the element with stresses σx, σy, τxy (Figure 1 convention). Cut it by a plane whose normal x′ is at angle θ to x, giving a triangular prism. Let the inclined face have area ΔA. Then the vertical (y) face has area ΔA sin θ and the horizontal (x) face has area ΔA cos θ. On the inclined face act the unknown stresses σx′ (normal) and τx′y′ (shear, in the y′ direction).</p>

<figure>
<svg viewBox="0 0 720 320" role="img" aria-labelledby="fig4-2t">
  <title id="fig4-2t">Wedge equilibrium used to derive the stress transformation equations</title>
  <defs>
    <marker id="ar4c" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#0f4c66"/></marker>
    <marker id="ar4d" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
  </defs>

  <!-- wedge triangle -->
  <polygon points="270,230 270,110 390,230" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>

  <!-- inclined face stresses -->
  <line x1="330" y1="170" x2="368" y2="132" stroke="#0f4c66" stroke-width="2.4" marker-end="url(#ar4c)"/>
  <text x="378" y="140" font-size="12" fill="#0f4c66">σx′</text>
  <line x1="312" y1="188" x2="350" y2="226" stroke="#c07429" stroke-width="2.2" marker-end="url(#ar4d)"/>
  <text x="288" y="238" font-size="12" fill="#a8661f">τx′y′</text>

  <!-- theta arc at origin corner (270,230) -->
  <path d="M318 230 A48 48 0 0 0 304 196" fill="none" stroke="#8a6a3a" stroke-width="1.6"/>
  <text x="322" y="214" font-size="12" fill="#8a5415">θ</text>

  <!-- axes -->
  <line x1="270" y1="230" x2="460" y2="230" stroke="#8fa2a8" stroke-width="1.2"/>
  <line x1="270" y1="230" x2="270" y2="60" stroke="#8fa2a8" stroke-width="1.2"/>
  <text x="466" y="234" font-size="12" fill="#5e707d">x</text>
  <text x="260" y="54" font-size="12" fill="#5e707d">y</text>
  <line x1="270" y1="230" x2="410" y2="90" stroke="#8fa2a8" stroke-width="1.2" stroke-dasharray="5 4"/>
  <text x="418" y="94" font-size="12" fill="#5e707d">x′</text>

  <!-- face stress labels -->
  <text x="196" y="176" font-size="12" fill="#0f4c66">σy , τyx</text>
  <text x="336" y="256" font-size="12" fill="#0f4c66">σx , τxy</text>

  <!-- areas -->
  <text x="520" y="140" font-size="12" fill="#3d5a68">inclined face: ΔA</text>
  <text x="520" y="166" font-size="12" fill="#5e707d">vertical face: ΔA sin θ</text>
  <text x="520" y="192" font-size="12" fill="#5e707d">horizontal face: ΔA cos θ</text>
  <text x="520" y="228" font-size="12" fill="#a8661f">equilibrium along x′ and y′</text>
  <text x="520" y="254" font-size="12" fill="#a8661f">gives σx′(θ) and τx′y′(θ)</text>
</svg>
<figcaption><b>Figure 2.</b> The wedge used in the derivation. Resolving all face forces along the x′ direction and then along y′, and dividing by ΔA, yields the transformation equations. The area ratios come from the geometry of the 45°-style triangle scaled by θ.</figcaption>
</figure>

<h3>Step 1 — Force equilibrium along x′</h3>
<p>Resolve every force on the three faces in the x′ direction. The inclined face contributes σx′ΔA. The x-face (area ΔA cos θ) contributes σx cosθ (normal) and τxy sinθ (shear resolved). The y-face (area ΔA sin θ) contributes σy sinθ and τyx cosθ, with τyx = τxy. Hence</p>
<div class="math-block">\[ \sigma_{x'}\Delta A=\sigma_x\cos\theta\,(\Delta A\cos\theta)+\tau_{xy}\sin\theta\,(\Delta A\cos\theta)+\sigma_y\sin\theta\,(\Delta A\sin\theta)+\tau_{yx}\cos\theta\,(\Delta A\sin\theta) \]</div>
<p>Divide by ΔA and use τyx = τxy:</p>
<div class="math-block">\[ \sigma_{x'}=\sigma_x\cos^2\theta+\sigma_y\sin^2\theta+2\tau_{xy}\sin\theta\cos\theta \tag{1} \]</div>

<h3>Step 2 — Force equilibrium along y′</h3>
<p>Resolving along y′ (the shear direction on the inclined face) gives, with the same area ratios,</p>
<div class="math-block">\[ \tau_{x'y'}\Delta A=-\sigma_x\sin\theta\,(\Delta A\cos\theta)+\tau_{xy}\cos\theta\,(\Delta A\cos\theta)+\sigma_y\sin\theta\,(\Delta A\sin\theta)-\tau_{yx}\sin\theta\,(\Delta A\sin\theta) \]</div>
<div class="math-block">\[ \boxed{\tau_{x'y'}=-(\sigma_x-\sigma_y)\sin\theta\cos\theta+\tau_{xy}\left(\cos^2\theta-\sin^2\theta\right)} \tag{2} \]</div>
<p>The signs follow from the convention of Figure 1: a tensile σx on the x-face, resolved along +y′, acts in the −y′ sense, hence the negative term.</p>

<h3>Step 3 — Double-angle form</h3>
<p>Use \(\cos^2\theta=\tfrac{1+\cos2\theta}{2}\), \(\sin^2\theta=\tfrac{1-\cos2\theta}{2}\) and \(2\sin\theta\cos\theta=\sin2\theta\). With the abbreviations</p>
<div class="math-block">\[ C=\frac{\sigma_x+\sigma_y}{2},\qquad A=\frac{\sigma_x-\sigma_y}{2} \]</div>
<p>equations (1)–(2) become the working forms used everywhere in this module:</p>
<div class="derive">
  <div class="derive-head">Stress transformation equations</div>
  <div class="derive-body">
    <div class="step-row"><div class="sn">1</div><div class="sx"><strong>Normal stress on the θ-plane:</strong>
      <div class="math-block">\[ \boxed{\sigma_{x'}=C+A\cos2\theta+\tau_{xy}\sin2\theta} \tag{3} \]</div></div></div>
    <div class="step-row"><div class="sn">2</div><div class="sx"><strong>Normal stress on the perpendicular plane</strong> (replace θ by θ + 90°, so 2θ → 2θ + 180°):
      <div class="math-block">\[ \boxed{\sigma_{y'}=C-A\cos2\theta-\tau_{xy}\sin2\theta} \tag{4} \]</div></div></div>
    <div class="step-row"><div class="sn">3</div><div class="sx"><strong>Shear stress on the θ-plane:</strong>
      <div class="math-block">\[ \boxed{\tau_{x'y'}=-A\sin2\theta+\tau_{xy}\cos2\theta} \tag{5} \]</div></div></div>
    <div class="step-row"><div class="sn">4</div><div class="sx"><strong>The invariant</strong> — add (3) and (4):
      <div class="math-block">\[ \boxed{\sigma_{x'}+\sigma_{y'}=\sigma_x+\sigma_y=2C} \tag{6} \]</div>
      The sum of the normal stresses on any two perpendicular planes is constant. This checks every calculation in the module.</div></div>
  </div>
</div>

<h3>What the double angle means</h3>
<p>Every formula contains 2θ, not θ. Rotating the element by 180° returns the same planes (with faces swapped), so the stresses must be periodic in 180° — hence 2θ with period 360° in the argument. This doubling is also why Mohr's circle (Section 5) uses 2θ: a 180° element rotation is a full turn of the circle.</p>

<h3>A quick numerical feel</h3>
<p>Take σx = 80 MPa, σy = 20 MPa, τxy = 30 MPa (tension positive). At θ = 30°:</p>
<div class="math-block">\[ \sigma_{x'}=50+30\cos60^\circ+30\sin60^\circ=50+15+26.0=91.0\ \text{MPa} \]</div>
<div class="math-block">\[ \tau_{x'y'}=-30\sin60^\circ+30\cos60^\circ=-26.0+15=-11.0\ \text{MPa} \]</div>
<p>Check the invariant: σy′ = 100 − 91.0 = 9.0 MPa, and 91.0 + 9.0 = 100 = 80 + 20 ✓. The interactive circle in Section 5 reproduces exactly these numbers.</p>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">Memorise C and A, derive the rest</b>
    <p>If you remember \(C=(\sigma_x+\sigma_y)/2\) and \(A=(\sigma_x-\sigma_y)/2\), equations (3)–(5) are one line each. In an examination, write C and A first — most subsequent arithmetic becomes trivial.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 4 — Principal stresses and extreme shears
   ============================================================ */
{
  id: "principal",
  title: "Principal Stresses and Extreme Shears",
  sub: "The planes with no shear, the extreme normal stresses, and the two kinds of maximum shear.",
  html: String.raw`
<p>The transformation equations answer the three questions of Section 2. This section extracts the principal stresses (τ = 0 planes), the maximum in-plane shear, and the absolute maximum shear stress.</p>

<h3>1. Principal planes</h3>
<p>Set τx′y′ = 0 in equation (5):</p>
<div class="math-block">\[ -A\sin2\theta_p+\tau_{xy}\cos2\theta_p=0\quad\Longrightarrow\quad \boxed{\tan 2\theta_p=\frac{2\tau_{xy}}{\sigma_x-\sigma_y}} \tag{7} \]</div>
<p>There are two solutions in 0° &lt; θ &lt; 180°, namely θp and θp + 90° — the two principal planes are perpendicular, as they must be. Use \(\theta_p=\tfrac{1}{2}\operatorname{atan2}(2\tau_{xy},\ \sigma_x-\sigma_y)\) so that the quadrant is correct and θp points to the plane of σ1 (the larger principal stress).</p>

<h3>2. Principal stresses</h3>
<p>Substitute θp into (3). With R = √(A² + τxy²), the algebra gives the clean result:</p>
<div class="math-block">\[ \boxed{\sigma_{1,2}=C\pm R=\frac{\sigma_x+\sigma_y}{2}\pm\sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}} \tag{8} \]</div>
<p>σ1 = C + R is the maximum normal stress (algebraically largest); σ2 = C − R is the minimum. On both planes the shear stress is zero — the element is in pure biaxial tension/compression there. Equation (6) is satisfied automatically: σ1 + σ2 = 2C.</p>

<figure>
<svg viewBox="0 0 720 300" role="img" aria-labelledby="fig4-3t">
  <title id="fig4-3t">Element on principal planes: pure normal stresses with no shear</title>
  <defs>
    <marker id="ar4e" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#0f4c66"/></marker>
  </defs>

  <!-- rotated element (schematic, not to angle) -->
  <g transform="rotate(-18 360 150)">
    <rect x="300" y="90" width="120" height="120" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
    <line x1="430" y1="135" x2="476" y2="135" stroke="#0f4c66" stroke-width="2.4" marker-end="url(#ar4e)"/>
    <line x1="290" y1="165" x2="244" y2="165" stroke="#0f4c66" stroke-width="2.4" marker-end="url(#ar4e)"/>
    <line x1="335" y1="80" x2="335" y2="34" stroke="#0f4c66" stroke-width="2.4" marker-end="url(#ar4e)"/>
    <line x1="385" y1="220" x2="385" y2="266" stroke="#0f4c66" stroke-width="2.4" marker-end="url(#ar4e)"/>
  </g>
  <text x="360" y="158" text-anchor="middle" font-size="12" fill="#3d5a68">element at θp</text>
  <text x="520" y="118" font-size="12" fill="#0f4c66">σ1 on the 1-face (τ = 0)</text>
  <text x="520" y="144" font-size="12" fill="#0f4c66">σ2 on the 2-face (τ = 0)</text>
  <text x="520" y="178" font-size="11" fill="#5e707d">the faces are perpendicular;</text>
  <text x="520" y="198" font-size="11" fill="#5e707d">no shear acts on either face</text>
</svg>
<figcaption><b>Figure 3.</b> The element turned to a principal plane θp. Only normal stresses σ1 and σ2 act; the shear stress is zero on both faces. Every plane stress state can be described this simply — which is why failure criteria are written in σ1, σ2.</figcaption>
</figure>

<h3>3. Maximum in-plane shear stress</h3>
<p>Extremise (5): dτ/dθ = 0 gives tan 2θs = −(σx − σy)/(2τxy), i.e. θs = θp ± 45°. The extreme values are:</p>
<div class="math-block">\[ \boxed{\tau_{\text{in-plane,max}}=\pm R=\pm\sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}} \tag{9} \]</div>
<p>On these planes the normal stress is exactly C (the average). Note the sign: one of θp ± 45° gives +R, the other −R; report the magnitude with the plane stated.</p>

<h3>4. Absolute maximum shear stress</h3>
<p>In three dimensions there is a third principal stress, σ3 = 0 (the out-of-plane direction in plane stress). The absolute maximum shear stress is half the difference between the largest and smallest of {σ1, σ2, 0}:</p>
<div class="math-block">\[ \tau_{\text{abs}}=\frac{\sigma_{\max}-\sigma_{\min}}{2} \]</div>
<ul>
  <li><strong>σ1 and σ2 of opposite signs</strong> (one tensile, one compressive): τabs = (σ1 − σ2)/2 = R — the in-plane maximum governs.</li>
  <li><strong>Both σ1, σ2 tensile</strong> (σ2 &gt; 0): τabs = σ1/2, acting on planes perpendicular to the 1-direction and at 45° to z — <em>out of plane</em>.</li>
  <li><strong>Both σ1, σ2 compressive</strong> (σ1 &lt; 0): τabs = |σ2|/2, again out of plane.</li>
</ul>
<p>The distinction matters: Tresca yielding uses τabs, so a biaxial tension element can yield by out-of-plane shear even though its in-plane shear is smaller. Always state which maximum you are reporting.</p>

<h3>Worked check — one element, all answers</h3>
<p>σx = 90 MPa, σy = 30 MPa, τxy = 20 MPa. Then C = 60, A = 30, R = √(900 + 400) = 36.1 MPa.</p>
<div class="math-block">\[ \sigma_1=96.1\ \text{MPa},\qquad \sigma_2=23.9\ \text{MPa},\qquad \theta_p=\tfrac12\tan^{-1}\!\left(\frac{40}{60}\right)=16.9^\circ \]</div>
<p>τin-plane,max = 36.1 MPa at θp ± 45°. But both principals are tensile, so the absolute maximum shear is σ1/2 = 48.0 MPa — larger, and out of plane. Check: σ1 + σ2 = 120 = 90 + 30 ✓.</p>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">"Maximum shear" without qualification is incomplete</b>
    <p>Examination questions frequently ask for <em>the</em> maximum shear stress and expect the absolute value. If σ1 and σ2 have the same sign, R is <em>not</em> the answer. Decide from the signs first, then compute.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 5 — Mohr's circle
   ============================================================ */
{
  id: "mohr",
  title: "Mohr's Circle — The Graphical Method",
  sub: "One circle contains every plane's stresses: centre C, radius R, and the double-angle rule.",
  html: String.raw`
<p>Mohr's circle turns the transformation equations into geometry. Once drawn, every σ(θ) and τ(θ) can be read off with a ruler, and the principal stresses and extreme shears are visible at a glance. It is also the fastest full solution in an examination when the numbers are awkward.</p>

<h3>Why it is a circle</h3>
<p>Rewrite (3) and (5) using C and A:</p>
<div class="math-block">\[ \sigma_{x'}-C=A\cos2\theta+\tau_{xy}\sin2\theta,\qquad \tau_{x'y'}=-A\sin2\theta+\tau_{xy}\cos2\theta \]</div>
<p>Square and add. The cross terms cancel and cos² + sin² = 1 leaves</p>
<div class="math-block">\[ \boxed{(\sigma_{x'}-C)^2+\tau_{x'y'}^{2}=A^2+\tau_{xy}^{2}=R^2} \tag{10} \]</div>
<p>That is the equation of a circle: centre (C, 0), radius R. As θ runs 0 → 180°, the point (σx′, τx′y′) runs once around the circle — the double-angle parametric form. The point starts at angle 2θ = 0 at point X = (σx, τxy) and moves <strong>clockwise</strong> by 2θ in the σ–τ<sub>up</sub> plane of this module (plotting τ upward reverses the sense; with τ plotted downward the senses agree).</p>

<h3>Construction (by hand, five steps)</h3>
<ol>
  <li>Draw axes: σ horizontal (tension to the right), τ vertical (positive up in this module).</li>
  <li>Plot X = (σx, τxy) — the stresses on the x-face.</li>
  <li>Plot Y = (σy, −τxy) — the stresses on the y-face, with the shear sign reversed.</li>
  <li>The centre C is the midpoint of XY on the σ-axis: C = (σx + σy)/2. Draw the circle centre C through X (it automatically passes through Y).</li>
  <li>Read off: σ1 and σ2 where the circle crosses the σ-axis; R is the radius; the maximum in-plane shear is ±R at the top/bottom of the circle (where σ = C).</li>
</ol>
<p>To find the stresses on a plane at θ, rotate CX by 2θ clockwise (for positive θ, on this τ-up plot) to point P; the coordinates of P are (σx′, τx′y′). The principal plane θp corresponds to rotating CX by 2θp until it reaches (σ1, 0).</p>

<figure>
<svg viewBox="0 0 720 360" role="img" aria-labelledby="fig4-4t">
  <title id="fig4-4t">Mohr's circle for a plane stress element</title>
  <defs>
    <marker id="ar4f" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#0f4c66"/></marker>
  </defs>

  <!-- axes -->
  <line x1="120" y1="200" x2="660" y2="200" stroke="#8fa2a8" stroke-width="1.4" marker-end="url(#ar4f)"/>
  <line x1="360" y1="330" x2="360" y2="40" stroke="#8fa2a8" stroke-width="1.4" marker-end="url(#ar4f)"/>
  <text x="664" y="204" font-size="12" fill="#3d5a68">σ</text>
  <text x="352" y="34" font-size="12" fill="#3d5a68">τ</text>

  <!-- circle: centre (360,200) radius 130 -->
  <circle cx="360" cy="200" r="130" fill="#f6e7d2" fill-opacity="0.55" stroke="#c07429" stroke-width="2.2"/>

  <!-- points: X upper right, Y lower left-ish, P current -->
  <circle cx="452" cy="106" r="4" fill="#0f4c66"/>
  <text x="464" y="102" font-size="12" fill="#0f4c66">X (σx, τxy)</text>
  <circle cx="268" cy="294" r="4" fill="#0f4c66"/>
  <text x="150" y="316" font-size="12" fill="#0f4c66">Y (σy, −τxy)</text>
  <circle cx="490" cy="200" r="4" fill="#2f8a86"/>
  <text x="498" y="196" font-size="12" fill="#216d69">σ1</text>
  <circle cx="230" cy="200" r="4" fill="#2f8a86"/>
  <text x="204" y="196" font-size="12" fill="#216d69">σ2</text>
  <circle cx="360" cy="200" r="4" fill="#3d5a68"/>
  <text x="350" y="222" font-size="12" fill="#3d5a68">C</text>

  <!-- radii -->
  <line x1="360" y1="200" x2="452" y2="106" stroke="#8fa2a8" stroke-width="1.2" stroke-dasharray="4 4"/>
  <line x1="360" y1="200" x2="268" y2="294" stroke="#8fa2a8" stroke-width="1.2" stroke-dasharray="4 4"/>
  <line x1="360" y1="200" x2="490" y2="200" stroke="#2f8a86" stroke-width="1.6"/>
  <line x1="360" y1="200" x2="452" y2="106" stroke="#0f4c66" stroke-width="1.2"/>

  <!-- 2theta arc -->
  <path d="M412 200 A52 52 0 0 0 397 163" fill="none" stroke="#a8661f" stroke-width="1.6"/>
  <text x="418" y="172" font-size="11" fill="#a8661f">2θ</text>

  <text x="540" y="120" font-size="11" fill="#5e707d">diameter XY</text>
  <text x="540" y="140" font-size="11" fill="#5e707d">= σ1 − σ2 = 2R</text>
  <text x="540" y="172" font-size="11" fill="#5e707d">top of circle: τmax = +R</text>
  <text x="540" y="192" font-size="11" fill="#5e707d">(σ = C there)</text>
</svg>
<figcaption><b>Figure 4.</b> Mohr's circle. X and Y are diametrically opposite (they represent perpendicular faces of the element). Rotating the radius CX by 2θ gives the stresses on the plane at θ. The circle crosses the σ-axis at σ1 and σ2.</figcaption>
</figure>

<h3>Reading the circle</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Quantity</th><th>On the circle</th><th>Formula</th></tr></thead>
  <tbody>
    <tr><td>Centre C</td><td>Midpoint of XY, on the σ-axis</td><td>(σx + σy)/2</td></tr>
    <tr><td>Radius R</td><td>CX (any radius)</td><td>√[((σx−σy)/2)² + τxy²]</td></tr>
    <tr><td>σ1, σ2</td><td>Where the circle crosses the σ-axis</td><td>C ± R</td></tr>
    <tr><td>τin-plane,max</td><td>Top and bottom of the circle</td><td>±R (at σ = C)</td></tr>
    <tr><td>Stresses at θ</td><td>Rotate CX by 2θ (clockwise for +θ here) to P</td><td>Coordinates of P</td></tr>
    <tr><td>θp (plane of σ1)</td><td>Angle from CX to Cσ1, halved</td><td>½ atan2(2τxy, σx−σy)</td></tr>
  </tbody>
</table>
</div>

<div class="viz" data-viz="mohr-circle">
  <div class="viz-top">
    <div class="viz-title"><span class="live"></span> Interactive · Mohr's circle and rotating element</div>
    <span class="viz-badge">CANVAS · LIVE</span>
  </div>
  <div class="viz-stage" data-chart="mohr" style="height:340px">
    <canvas></canvas>
    <div class="viz-badge-live" data-mohr-live></div>
  </div>
  <div class="viz-controls" style="grid-template-columns:1fr 1fr">
    <div class="ctrl">
      <label>σx <b data-out="sxv">80 MPa</b></label>
      <input type="range" data-mx="sx" min="-100" max="140" value="80" step="2" />
    </div>
    <div class="ctrl">
      <label>σy <b data-out="syv">20 MPa</b></label>
      <input type="range" data-mx="sy" min="-100" max="140" value="20" step="2" />
    </div>
    <div class="ctrl">
      <label>τxy <b data-out="txyv">30 MPa</b></label>
      <input type="range" data-mx="txy" min="-80" max="80" value="30" step="2" />
    </div>
    <div class="ctrl">
      <label>Plane angle θ <b data-out="thv">30°</b></label>
      <input type="range" data-mx="th" min="0" max="180" value="30" step="1" />
    </div>
  </div>
  <div class="viz-actions">
    <button class="vbtn" data-mohr-preset="uniaxial">Uniaxial tension</button>
    <button class="vbtn" data-mohr-preset="shear">Pure shear</button>
    <button class="vbtn" data-mohr-preset="biaxial">Biaxial tension</button>
    <button class="vbtn" data-mohr-preset="combined">Combined σ + τ</button>
  </div>
  <div class="viz-readout">
    <span>σ1 = <b data-out="s1">92.4 MPa</b></span>
    <span>σ2 = <b data-out="s2">7.6 MPa</b></span>
    <span>θp = <b data-out="tp">22.5°</b></span>
    <span>τmax = <b data-out="tmax">±42.4 MPa</b></span>
    <span>σ(θ) = <b data-out="st">91.0 MPa</b></span>
    <span>τ(θ) = <b data-out="tt">-11.0 MPa</b></span>
  </div>
</div>
<p class="viz-note">Left: the element (solid) rotated by θ against its original position (dashed), with σ(θ) in teal and τ(θ) in amber. Right: Mohr's circle — X is the x-face point, P(θ) is reached by rotating CX through 2θ. Drag θp's slider value (θ) to the readout θp and watch τ(θ) pass through zero. Try the Pure shear preset: the circle centres on the origin and σ1 = τ at 45°.</p>

<h3>Advantages and limits</h3>
<ul>
  <li><strong>Fast and visual:</strong> σ1, σ2, τmax and all intermediate values come from one drawing; sign errors are visible immediately.</li>
  <li><strong>The double angle is the only trap:</strong> θ on the element is 2θ on the circle. Forgetting the factor of two is the classic Mohr error.</li>
  <li><strong>Graphical accuracy:</strong> hand-drawn circles are good to about 1–2%; use the formulas (8)–(9) for final numbers and the circle for understanding and checking.</li>
  <li><strong>Three dimensions:</strong> with σ3 ≠ 0 there are three circles (σ1–σ2, σ2–σ3, σ3–σ1); the absolute maximum shear comes from the largest.</li>
</ul>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">Circle first, algebra second</b>
    <p>In an examination, sketch the circle (even roughly) before computing. The sketch tells you the signs of σ1, σ2 and whether the absolute maximum shear is in-plane or out-of-plane — the two decisions the algebra cannot make for you.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 6 — Standard cases
   ============================================================ */
{
  id: "standard",
  title: "Standard Cases and Combined Loading",
  sub: "Uniaxial, pure shear, biaxial and shaft elements — the four states behind most questions.",
  html: String.raw`
<p>Almost every examination question is one of four standard elements, or the shaft combination of bending and torsion. Learn their circles and the general formulas become instant.</p>

<h3>Case 1 — Uniaxial tension (σ, 0, 0)</h3>
<div class="math-block">\[ \sigma_1=\sigma,\qquad \sigma_2=0,\qquad \theta_p=0,\qquad \tau_{\text{in-plane,max}}=\pm\frac{\sigma}{2}\ \text{at}\ \theta=\pm45^\circ \]</div>
<p>The circle has diameter from (0,0) to (σ,0). The maximum shear acts on planes at 45° — which is why a tensile specimen necks and why shear lips form at 45°. τabsolute = σ/2.</p>

<h3>Case 2 — Pure shear (0, 0, τ)</h3>
<div class="math-block">\[ \sigma_1=+\tau,\qquad \sigma_2=-\tau,\qquad \theta_p=45^\circ,\qquad \tau_{\text{in-plane,max}}=\tau\ (\text{on the original faces}) \]</div>
<p>The circle is centred on the origin with radius τ. Principal stresses ±τ at ±45°: equal tension and compression on planes at 45° to the shear faces. This is the surface element of a shaft in pure torsion, and it explains the 45° helical fracture of a chalk stick or a brittle shaft in torsion.</p>

<h3>Case 3 — Equal biaxial tension (σ, σ, 0)</h3>
<div class="math-block">\[ R=0,\qquad \sigma_1=\sigma_2=\sigma,\qquad \tau_{\max,\text{in-plane}}=0,\qquad \tau_{\text{abs}}=\frac{\sigma}{2} \]</div>
<p>The circle collapses to the single point (σ, 0): every in-plane direction is principal with the same normal stress and zero shear. But out-of-plane shear σ/2 exists between the in-plane stress and zero — the hydrostatic-in-plane case still shears in 3D. Pressure-vessel walls approach this state.</p>

<h3>Case 4 — Biaxial tension/compression, no shear (σx, σy, 0)</h3>
<p>The element faces are already principal planes: θp = 0, σ1 = max(σx, σy), σ2 = min(σx, σy). The circle has diameter σ1 − σ2 on the σ-axis. The maximum in-plane shear (σ1 − σ2)/2 acts at 45° between them.</p>

<h3>Case 5 — Combined bending and torsion (the shaft surface)</h3>
<p>At the surface of a solid shaft of diameter d carrying bending moment M and torque T:</p>
<div class="math-block">\[ \sigma=\frac{32M}{\pi d^3}\quad(\text{bending, tensile at the surface}),\qquad \tau=\frac{16T}{\pi d^3}\quad(\text{torsion}) \]</div>
<p>The surface element has σx = σ, σy = 0, τxy = τ. Hence</p>
<div class="math-block">\[ \boxed{\sigma_{1,2}=\frac{\sigma}{2}\pm\sqrt{\left(\frac{\sigma}{2}\right)^2+\tau^2}},\qquad \tan2\theta_p=\frac{2\tau}{\sigma} \]</div>
<p>σ1 is tensile and σ2 compressive (their product is −τ² &lt; 0), so the in-plane maximum shear equals the absolute maximum shear. Ductile shaft design (Tresca/von Mises) is written directly in these two numbers.</p>

<figure>
<svg viewBox="0 0 720 250" role="img" aria-labelledby="fig4-5t">
  <title id="fig4-5t">Standard stress elements: uniaxial, pure shear, biaxial</title>
  <defs>
    <marker id="ar4g" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#0f4c66"/></marker>
    <marker id="ar4h" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
  </defs>

  <!-- uniaxial -->
  <rect x="105" y="95" width="70" height="70" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.6"/>
  <line x1="175" y1="115" x2="208" y2="115" stroke="#0f4c66" stroke-width="2.2" marker-end="url(#ar4g)"/>
  <line x1="75" y1="145" x2="105" y2="145" stroke="#0f4c66" stroke-width="2.2" marker-end="url(#ar4g)"/>
  <text x="140" y="196" text-anchor="middle" font-size="11" fill="#3d5a68">uniaxial σ</text>
  <text x="140" y="212" text-anchor="middle" font-size="10" fill="#5e707d">σ1 = σ, τmax = σ/2</text>

  <!-- pure shear -->
  <rect x="325" y="95" width="70" height="70" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.6"/>
  <line x1="405" y1="118" x2="405" y2="90" stroke="#c07429" stroke-width="2.2" marker-end="url(#ar4h)"/>
  <line x1="315" y1="142" x2="315" y2="170" stroke="#c07429" stroke-width="2.2" marker-end="url(#ar4h)"/>
  <line x1="348" y1="85" x2="376" y2="85" stroke="#c07429" stroke-width="2.2" marker-end="url(#ar4h)"/>
  <line x1="372" y1="175" x2="344" y2="175" stroke="#c07429" stroke-width="2.2" marker-end="url(#ar4h)"/>
  <text x="360" y="196" text-anchor="middle" font-size="11" fill="#3d5a68">pure shear τ</text>
  <text x="360" y="212" text-anchor="middle" font-size="10" fill="#5e707d">σ1 = +τ, σ2 = −τ at 45°</text>

  <!-- biaxial -->
  <rect x="545" y="95" width="70" height="70" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.6"/>
  <line x1="615" y1="118" x2="645" y2="118" stroke="#0f4c66" stroke-width="2.2" marker-end="url(#ar4g)"/>
  <line x1="568" y1="85" x2="568" y2="55" stroke="#0f4c66" stroke-width="2.2" marker-end="url(#ar4g)"/>
  <text x="580" y="196" text-anchor="middle" font-size="11" fill="#3d5a68">biaxial σx, σy</text>
  <text x="580" y="212" text-anchor="middle" font-size="10" fill="#5e707d">faces already principal</text>
</svg>
<figcaption><b>Figure 5.</b> The three elementary elements. Uniaxial tension, pure shear and biaxial stress cover the surface states of beams, shafts and pressure vessels; combined loading superposes the first two.</figcaption>
</figure>

<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Case</th><th>σ1, σ2</th><th>θp (for σ1)</th><th>τin-plane,max</th><th>τabsolute</th></tr></thead>
  <tbody>
    <tr><td>Uniaxial σ</td><td>σ, 0</td><td>0°</td><td>σ/2</td><td>σ/2</td></tr>
    <tr><td>Pure shear τ</td><td>+τ, −τ</td><td>45°</td><td>τ</td><td>τ</td></tr>
    <tr><td>Equal biaxial σ</td><td>σ, σ</td><td>any (R = 0)</td><td>0</td><td>σ/2</td></tr>
    <tr><td>Biaxial σx, σy</td><td>max, min of (σx, σy)</td><td>0°</td><td>(σ1−σ2)/2</td><td>leads-by-signs rule</td></tr>
    <tr><td>Shaft σ + τ</td><td>σ/2 ± √((σ/2)²+τ²)</td><td>½ atan2(2τ, σ)</td><td>R</td><td>R (signs differ)</td></tr>
  </tbody>
</table>
</div>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">The four cases are one formula</b>
    <p>Uniaxial, pure shear, biaxial and the shaft element are all equation (8) with different inputs. Learn C ± R and θp once; the cases then recognise themselves in every problem.</p>
  </div>
</div>
`
}
);
