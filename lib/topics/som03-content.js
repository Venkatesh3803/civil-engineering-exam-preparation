/* ============================================================
   TOPIC som-03 — Shear Force & Bending Moment Diagrams
   Part 1: sections 1–6 (introduction, fundamentals, shear force,
   bending moment, differential relations, standard cases)
   ============================================================ */

window.SOM03 = {
  meta: {
    title: "Shear Force & Bending Moment Diagrams",
    subtitle: "A beam is designed twice over — once for the force that tries to slice it, and once for the moment that tries to bend it. The diagrams are the map of both.",
    minutes: 110,
    level: "Core level",
    exam: "HMWSSB Manager (Civil) · Paper II"
  },

  sections: [],

  definitions: [
    { t: "Beam", d: "A structural member whose length is large compared with its cross-section and which carries loads applied transversely to its axis." },
    { t: "Span", d: "The distance between adjacent supports. The effective span is the clear span plus the bearing length, or the centre-to-centre distance, whichever is smaller." },
    { t: "Simply supported beam", d: "A beam resting on a pin at one end and a roller at the other. Both ends are free to rotate; one end is free to move horizontally. It is statically determinate." },
    { t: "Cantilever", d: "A beam fixed at one end and free at the other. The fixed support supplies a vertical reaction and a fixing moment, so there are three reactions but only two usable equilibrium equations; the cantilever is determinate because the fixing moment is found directly." },
    { t: "Overhanging beam", d: "A simply supported beam that extends beyond one or both supports. The overhang produces hogging moment and, often, a point of contraflexure." },
    { t: "Shear force (V)", d: "At a section, the algebraic sum of the transverse external forces acting on one side of the section. With the convention used in this module, the resultant of the forces to the left, taken upward, is positive." },
    { t: "Bending moment (M)", d: "At a section, the algebraic sum of the moments of the external forces on one side of the section about that section. Sagging moment is positive and hogging moment is negative." },
    { t: "Sagging", d: "Bending that curves the beam concave upwards, producing tension at the bottom and compression at the top. Positive moment. Simply supported beams under downward load sag." },
    { t: "Hogging", d: "Bending that curves the beam concave downwards, producing tension at the top and compression at the bottom. Negative moment. Cantilevers and overhangs hog at the support." },
    { t: "Point (concentrated) load", d: "A load applied over a very small length, idealised as acting at a single point. It produces a vertical jump in the shear diagram and a kink in the bending-moment diagram." },
    { t: "Uniformly distributed load (UDL)", d: "A load of constant intensity w per unit length, such as a wall, a slab, or the self-weight of the beam. It produces a linear shear diagram and a parabolic bending-moment diagram." },
    { t: "Uniformly varying load (UVL)", d: "A load whose intensity varies linearly along the span — for example, water pressure on a vertical gate or triangular soil pressure. It produces a parabolic shear diagram and a cubic moment diagram." },
    { t: "Point of contraflexure", d: "A section where the bending moment changes sign, so the curvature reverses. The bending moment is zero there but the shear is generally not zero." },
    { t: "Reaction", d: "The force or moment supplied by a support to keep the beam in equilibrium. Reactions are found first, from the equations of static equilibrium." }
  ],

  revision: [
    "Shear force is the resultant of the transverse forces on one side of a section; bending moment is the resultant moment of those forces about the section.",
    "Use one convention throughout: upward resultant on the left gives positive shear; sagging gives positive moment.",
    "A point load causes a vertical jump in the SFD and a kink (slope change) in the BMD.",
    "A UDL causes a linear SFD and a parabolic BMD; a uniformly varying load gives a parabolic SFD and a cubic BMD.",
    "An applied couple causes a vertical jump in the BMD but does not change the SFD.",
    "The slope of the BMD equals the shear: V = dM/dx. The slope of the SFD equals minus the load intensity: dV/dx = −w.",
    "The bending moment is maximum or minimum where the shear is zero or changes sign.",
    "The change in shear between two sections equals minus the area of the load diagram between them; the change in moment equals the area of the shear diagram.",
    "Standard results: SSB central point load Mmax = WL/4; SSB UDL Mmax = wL²/8; cantilever end load Mmax = −WL; cantilever UDL Mmax = −wL²/2.",
    "A point of contraflexure is where M = 0 and changes sign — common in overhanging and continuous beams."
  ],

  examTips: [
    "Draw the free-body diagram and find the reactions before drawing any internal-force diagram. Most errors start with a wrong reaction.",
    "Choose a sign convention at the top of your answer sheet and state it. Then never mix left-side and right-side sums without converting the sign.",
    "At a point load the SFD jumps; at a couple the BMD jumps. Do not confuse the two.",
    "The maximum bending moment is not automatically at midspan. It is at the section where the shear is zero, which may be under an offset point load or inside a UDL.",
    "Check the diagram by areas: the area under the SFD between two points must equal the change in BM. A quick area check catches most arithmetic slips.",
    "For a cantilever, take moments from the free end. The fixing moment is then obtained without solving simultaneous equations, and the hogging sign is obvious."
  ]
};

/* ============================================================
   SECTION 1 — Introduction
   ============================================================ */
window.SOM03.sections.push(
{
  id: "intro",
  title: "Introduction",
  sub: "Why a beam needs two diagrams, not one — and what those diagrams tell the designer.",
  html: String.raw`
<p class="lead">The first two modules dealt with a single axial force acting along the axis of a member. Real beams are different. A floor slab, a bridge girder, a water-tank roof beam and a culvert cover all carry loads <em>across</em> their length. The internal force is no longer a single number: it changes from section to section, and it has two components — a transverse force that tries to shear the section, and a moment that tries to bend it.</p>

<p>The <strong>shear force diagram</strong> (SFD) and the <strong>bending moment diagram</strong> (BMD) are graphs of those two internal resultants along the beam. They are the most important diagrams in structural engineering, because almost every later calculation starts from them: bending stress uses the maximum moment, shear reinforcement uses the maximum shear, deflection uses the whole moment diagram, and the reinforcement layout follows the shape of the BMD.</p>

<h3>Two questions, two diagrams</h3>
<ol>
  <li><strong>How hard is each section being pushed sideways?</strong> That is the shear force V(x). Its diagram tells you where the beam needs shear reinforcement and where a weld or bolt group must carry the load.</li>
  <li><strong>How hard is each section being bent?</strong> That is the bending moment M(x). Its diagram tells you where the largest tensile and compressive stresses occur, and therefore where to put the steel.</li>
</ol>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">A diagram is a graph, not a picture of the beam</b>
    <p>The SFD and BMD are plots of an internal quantity against position x. The vertical ordinate is force (kN) or moment (kN·m), not physical height. A "large" diagram means a large internal force, not a deep beam. Read the diagrams as graphs and the shapes follow from the calculus in Section 5.</p>
  </div>
</div>

<h3>Why this topic matters in water-supply engineering</h3>
<ul>
  <li><strong>Treatment-plant buildings.</strong> Roof beams, crane girders and floor beams are designed from their BMDs. The maximum moment fixes the section; the maximum shear fixes the stirrups.</li>
  <li><strong>Water-retaining structures.</strong> The walls of a rectangular tank act as vertical cantilevers fixed at the base. Water pressure is a triangular load, so the shear is parabolic and the moment is cubic — a direct application of the differential relations.</li>
  <li><strong>Pipes and pipe bridges.</strong> A pipe spanning between supports is a beam carrying its own weight and the water weight. The support spacing is chosen from the allowable bending stress and deflection.</li>
  <li><strong>Culverts and box structures.</strong> The top slab, side walls and invert are beams and slabs whose reinforcement follows the moment diagram. Contraflexure points dictate where tension changes face.</li>
  <li><strong>Bridges and moving loads.</strong> A vehicle moving across a bridge produces a family of SFDs and BMDs. The envelope of these diagrams — not a single case — governs the design.</li>
  <li><strong>Continuous beams and frames.</strong> In a continuous beam the BMD reverses sign over the supports. The points of contraflexure are where the reinforcement can be curtailed and where the analysis can be simplified.</li>
</ul>

<h3>What you will be able to do</h3>
<p>By the end of this module you should be able to:</p>
<ul>
  <li>define shear force and bending moment at any section and apply a consistent sign convention;</li>
  <li>find support reactions for simply supported, cantilever and overhanging beams;</li>
  <li>construct SFDs and BMDs for point loads, UDLs, uniformly varying loads and applied couples;</li>
  <li>derive and use the relations \(V=dM/dx\) and \(dV/dx=-w\);</li>
  <li>locate the maximum bending moment and any point of contraflexure;</li>
  <li>use the area method to check a diagram quickly;</li>
  <li>read a BMD to decide where reinforcement belongs.</li>
</ul>

<figure>
<svg viewBox="0 0 720 300" role="img" aria-labelledby="fig3-1t">
  <title id="fig3-1t">Sign conventions for positive shear force and positive bending moment</title>
  <defs>
    <marker id="ar3a" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#0f4c66"/></marker>
    <marker id="ar3b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
    <pattern id="hat3a" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#9fb0b5" stroke-width="1.4"/></pattern>
  </defs>

  <!-- PANEL A: positive internal forces on the cut face -->
  <text x="40" y="28" font-size="11" fill="#8a6a3a" font-family="monospace">POSITIVE INTERNAL FORCES</text>
  <rect x="55" y="105" width="205" height="46" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.6"/>
  <rect x="255" y="100" width="10" height="56" fill="url(#hat3a)" stroke="#6f8b93" stroke-width="1"/>
  <text x="120" y="134" font-size="11" fill="#3d5a68">left segment</text>
  <text x="262" y="92" font-size="10" fill="#6f8b93">cut</text>

  <!-- positive shear: downward on the right face -->
  <line x1="292" y1="86" x2="292" y2="150" stroke="#0f4c66" stroke-width="2.4" marker-end="url(#ar3a)"/>
  <text x="302" y="108" font-size="12" fill="#0f4c66">V positive</text>
  <text x="302" y="124" font-size="10" fill="#5e707d">downward on this face</text>

  <!-- positive moment: counter-clockwise on the right face -->
  <path d="M268 178 A34 34 0 0 1 292 168" fill="none" stroke="#c07429" stroke-width="2.2" marker-end="url(#ar3b)"/>
  <text x="302" y="184" font-size="12" fill="#a8661f">M positive</text>
  <text x="302" y="200" font-size="10" fill="#7a5a2c">counter-clockwise → sagging</text>

  <!-- PANEL B: sagging and hogging -->
  <line x1="380" y1="40" x2="380" y2="270" stroke="#e3e8e6" stroke-width="1"/>
  <text x="410" y="28" font-size="11" fill="#8a6a3a" font-family="monospace">SAGGING AND HOGGING</text>

  <!-- sagging beam -->
  <path d="M420 82 Q520 132 620 82" fill="none" stroke="#0f4c66" stroke-width="2.6"/>
  <line x1="420" y1="82" x2="620" y2="82" stroke="#a9b8bb" stroke-width="1" stroke-dasharray="4 4"/>
  <text x="520" y="158" text-anchor="middle" font-size="11" fill="#0f4c66">sagging (positive)</text>
  <text x="520" y="174" text-anchor="middle" font-size="10" fill="#5e707d">tension at bottom, compression at top</text>

  <!-- hogging beam -->
  <path d="M420 232 Q520 182 620 232" fill="none" stroke="#b5502f" stroke-width="2.6"/>
  <line x1="420" y1="232" x2="620" y2="232" stroke="#a9b8bb" stroke-width="1" stroke-dasharray="4 4"/>
  <text x="520" y="256" text-anchor="middle" font-size="11" fill="#a4442a">hogging (negative)</text>
  <text x="520" y="272" text-anchor="middle" font-size="10" fill="#7a5a4a">tension at top, compression at bottom</text>
</svg>
<figcaption><b>Figure 1.</b> The sign convention used throughout this module. Positive shear acts downward on the right face of the left segment; positive moment acts counter-clockwise on that face and produces sagging. The bending-moment convention (sagging positive) is universal; some textbooks reverse the shear plot, so state your convention.</figcaption>
</figure>

<p>The rest of the module builds these two diagrams systematically. Section 2 fixes the vocabulary and the sign convention; Sections 3 and 4 construct the shear and moment diagrams; Section 5 derives the differential relations that make the shapes predictable; Section 6 collects the standard cases you will meet again and again.</p>
`
},

/* ============================================================
   SECTION 2 — Fundamental concepts
   ============================================================ */
{
  id: "fundamentals",
  title: "Fundamental Concepts",
  sub: "Beams, supports, loads, and the sign convention that keeps every later calculation consistent.",
  html: String.raw`
<p>A beam is a one-dimensional idealisation. Its length is much greater than its depth and width, so the internal force system at any section can be reduced to three resultants: an axial force, a shear force and a bending moment. In this module we assume all loads are transverse, so the axial force is zero and only V and M remain.</p>

<h3>The cut-section idea</h3>
<p>To find the internal forces at a section x, imagine cutting the beam there and separating it into a left part and a right part. Each part must be in equilibrium under the external loads on that part plus the internal forces exposed at the cut. The internal forces on the two faces are equal and opposite (Newton's third law). This is the whole method: <strong>cut, isolate one side, and apply equilibrium.</strong></p>

<div class="definition">
  <div class="dt">Why the resultants depend on x</div>
  <div class="dd">
    <p>If you cut a simply supported beam just to the right of the left support, the only external force on the left part is the upward reaction. The shear there equals that reaction and the moment is nearly zero. Cut near midspan and the downward loads have accumulated, so the shear has fallen and the moment has grown. The internal resultants are therefore <em>functions</em> of x, not constants. Plotting them gives the diagrams.</p>
  </div>
</div>

<h3>Support types and determinacy</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Support</th><th>Reactions provided</th><th>Typical idealisation</th></tr></thead>
  <tbody>
    <tr><td>Roller</td><td>One force perpendicular to the surface</td><td>Expansion end of a bridge; a beam resting on a wall</td></tr>
    <tr><td>Pin / hinge</td><td>Two force components (vertical and horizontal)</td><td>Fixed-position end of a simply supported beam</td></tr>
    <tr><td>Fixed (built-in)</td><td>Two force components and a moment</td><td>Cantilever root; column-footing connection</td></tr>
    <tr><td>Free end</td><td>None</td><td>Tip of a cantilever or overhang</td></tr>
  </tbody>
</table>
</div>
<p>A simply supported beam has two vertical reactions and is statically determinate. A cantilever has a vertical reaction, a horizontal reaction and a fixing moment; the vertical and moment reactions are found directly from equilibrium, so it is also determinate for transverse loads. A beam with three or more vertical reactions (a continuous beam) is statically indeterminate and needs compatibility, exactly as in Module 02.</p>

<h3>Load types</h3>
<ul>
  <li><strong>Point load W (kN).</strong> Idealised as acting at a point. In reality it is distributed over a small bearing area, but the idealisation is accurate away from that area.</li>
  <li><strong>Uniformly distributed load w (kN/m).</strong> Constant intensity over a length. The resultant is \(wL\), acting at the centroid of the loaded length.</li>
  <li><strong>Uniformly varying load (UVL).</strong> Intensity changes linearly from one end to the other. The resultant of a triangular load is \(\tfrac{1}{2}w_0L\), acting at one-third of the base from the larger end.</li>
  <li><strong>Applied couple M₀ (kN·m).</strong> A pure moment applied at a point, such as a torsion in a frame or a moment transferred from a bracket.</li>
  <li><strong>Moving load.</strong> A load whose position varies — a vehicle, a crane trolley or a crowd. The design uses the envelope of all positions.</li>
</ul>

<h3>Sign convention — fixed once, used everywhere</h3>
<p>Internal forces have no absolute sign; the sign is a bookkeeping choice. This module uses the standard Indian textbook convention, stated precisely:</p>
<div class="callout note">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg></div>
  <div>
    <b class="co-title">The convention</b>
    <p><strong>Shear force:</strong> at a section, take the algebraic sum of the transverse forces to the <em>left</em> of the section, with <em>upward positive</em>. A positive shear therefore means the left part is being pushed upward relative to the right part.</p>
    <p><strong>Bending moment:</strong> take the algebraic sum of the moments of the forces to the left about the section, with <em>sagging positive</em>. Sagging means tension at the bottom and compression at the top.</p>
    <p>If you prefer to work from the right part, the same results are obtained by reversing the sign of the sum. Never mix the two sides without converting.</p>
  </div>
</div>

<p>With this convention the differential relations come out cleanly (Section 5):</p>
<div class="math-block">\[ V=\frac{dM}{dx},\qquad \frac{dV}{dx}=-w \]</div>
<p>where w is the downward load intensity. The minus sign simply says that a downward distributed load makes the shear decrease as x increases.</p>

<h3>Reading the signs in practice</h3>
<ul>
  <li>A simply supported beam under downward load has <strong>positive shear</strong> on the left half and <strong>negative shear</strong> on the right half. The shear changes sign at midspan for a symmetric load.</li>
  <li>The bending moment of that beam is <strong>positive (sagging)</strong> everywhere: the beam smiles.</li>
  <li>A cantilever fixed at the left and loaded downward at the free end has <strong>positive shear</strong> of constant magnitude and a <strong>negative (hogging) moment</strong> that is largest at the fixed end. It frowns.</li>
  <li>An overhanging beam can have sagging moment between the supports and hogging moment over the support. The change of sign is the point of contraflexure.</li>
</ul>

<h3>Equilibrium first</h3>
<p>Before any diagram, find the reactions. For a simply supported beam of span L with vertical reactions R<sub>A</sub> and R<sub>B</sub>:</p>
<div class="math-block">\[ \sum F_y=0:\quad R_A+R_B=\sum W_i,\qquad \sum M_A=0:\quad R_B L=\sum W_i x_i \]</div>
<p>For a cantilever fixed at A, the vertical reaction equals the total load and the fixing moment equals the moment of all loads about A. Take the fixing moment as hogging (negative). Write the numbers on the free-body diagram before drawing the SFD and BMD; the rest is bookkeeping.</p>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">The most common early error</b>
    <p>Omitting the fixing moment of a cantilever. A cantilever is not "a beam with one reaction"; it has a vertical reaction <em>and</em> a moment at the fixed end. If you compute the bending moment from the left without including that fixing moment, the free end will not come out at zero — a sure sign that something is missing.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 3 — Shear force
   ============================================================ */
{
  id: "shear",
  title: "Shear Force and the SFD",
  sub: "Definition, construction rules, and the shapes produced by point loads, UDLs and couples.",
  html: String.raw`
<p>The shear force at a section is the transverse force that the two faces of the cut exert on each other. It is the force that tends to slide one part of the beam past the other. In a bolted or welded connection, it is the force the fasteners must carry; in a reinforced-concrete beam, it is the force the stirrups must resist.</p>

<h3>Definition and sign</h3>
<p>With the convention of Section 2, the shear at section x is</p>
<div class="math-block">\[ V(x)=\sum_{\text{forces to the left}} F_y \qquad (\text{upward positive}) \]</div>
<p>A positive value means the left part is pushed upward relative to the right part. The internal shear on the right face of the left segment then acts downward, as drawn in Figure 1.</p>

<h3>Construction rules</h3>
<p>The shape of the SFD follows directly from the loads, before any numbers are substituted:</p>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Loading between two sections</th><th>Shape of SFD</th><th>Behaviour at the boundary</th></tr></thead>
  <tbody>
    <tr><td>No load</td><td>Horizontal line (constant V)</td><td>—</td></tr>
    <tr><td>Point load</td><td>Two horizontal segments</td><td>Vertical jump equal to the load, in the direction of the load</td></tr>
    <tr><td>Uniformly distributed load w</td><td>Straight line of slope −w</td><td>No jump; slope changes at the ends of the loaded length</td></tr>
    <tr><td>Uniformly varying load</td><td>Parabola</td><td>Tangent continuous at the ends; slope equals the local intensity</td></tr>
    <tr><td>Applied couple</td><td>Unaffected</td><td>No jump in shear</td></tr>
    <tr><td>Reaction</td><td>Jump at the support</td><td>Jumps upward by the reaction (or downward if the reaction is downward)</td></tr>
  </tbody>
</table>
</div>

<h3>Worked construction — simply supported beam, central point load</h3>
<p>Span L, central point load W. By symmetry each reaction is W/2. Take x from the left support.</p>
<ul>
  <li>For \(0&lt;x&lt;L/2\): the only force to the left is R<sub>A</sub> = W/2 upward, so \(V=+W/2\).</li>
  <li>At x = L/2 the point load acts. The shear jumps downward by W: from \(+W/2\) to \(-W/2\).</li>
  <li>For \(L/2&lt;x&lt;L\): \(V=W/2-W=-W/2\).</li>
  <li>At the right support the reaction W/2 closes the diagram back to zero.</li>
</ul>
<p>The SFD is a rectangle of height W/2, positive on the left and negative on the right. The maximum shear is W/2 and occurs at both supports.</p>

<figure>
<svg viewBox="0 0 720 430" role="img" aria-labelledby="fig3-2t">
  <title id="fig3-2t">Simply supported beam with a central point load: shear force and bending moment diagrams</title>
  <defs>
    <marker id="ar3c" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#0f4c66"/></marker>
  </defs>

  <!-- beam -->
  <line x1="80" y1="66" x2="640" y2="66" stroke="#2a4757" stroke-width="4"/>
  <polygon points="80,66 66,92 94,92" fill="#2a4757"/>
  <circle cx="640" cy="80" r="7" fill="#2a4757"/><circle cx="632" cy="92" r="4" fill="#5e707d"/><circle cx="648" cy="92" r="4" fill="#5e707d"/>
  <text x="70" y="112" font-size="12" fill="#3d5a68">A</text>
  <text x="638" y="112" font-size="12" fill="#3d5a68">B</text>
  <line x1="350" y1="16" x2="350" y2="58" stroke="#c07429" stroke-width="2.4" marker-end="url(#ar3c)"/>
  <text x="362" y="34" font-size="12" fill="#a8661f">W</text>
  <text x="355" y="132" text-anchor="middle" font-size="11" fill="#5e707d">L / 2</text>
  <line x1="80" y1="122" x2="350" y2="122" stroke="#b9c6c9" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="350" y1="122" x2="640" y2="122" stroke="#b9c6c9" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- SFD -->
  <text x="24" y="172" font-size="11" fill="#0f4c66" font-family="monospace">SFD</text>
  <line x1="80" y1="200" x2="640" y2="200" stroke="#7d8f94" stroke-width="1.2"/>
  <rect x="80" y="160" width="270" height="40" fill="#d7eceb" stroke="#2f8a86" stroke-width="1.4"/>
  <rect x="350" y="200" width="290" height="40" fill="#f4dede" stroke="#a4442a" stroke-width="1.4"/>
  <text x="220" y="152" text-anchor="middle" font-size="11" fill="#216d69">+W/2</text>
  <text x="500" y="258" text-anchor="middle" font-size="11" fill="#8f3222">−W/2</text>

  <!-- BMD -->
  <text x="24" y="308" font-size="11" fill="#a8661f" font-family="monospace">BMD</text>
  <line x1="80" y1="360" x2="640" y2="360" stroke="#7d8f94" stroke-width="1.2"/>
  <polygon points="80,360 350,296 640,360" fill="#f6e7d2" stroke="#c07429" stroke-width="1.8"/>
  <circle cx="350" cy="296" r="3.4" fill="#a8661f"/>
  <text x="350" y="284" text-anchor="middle" font-size="11" fill="#8a5415">WL/4</text>
  <text x="360" y="390" text-anchor="middle" font-size="11" fill="#5e707d">sagging throughout</text>
</svg>
<figcaption><b>Figure 2.</b> Simply supported beam with a central point load. The shear is constant on each side of the load and jumps at the load; the bending moment is linear and peaks at midspan where the shear crosses zero.</figcaption>
</figure>

<h3>Interpretation and checks</h3>
<ul>
  <li><strong>The SFD must close.</strong> Start at zero outside the beam, add each reaction and load, and return to zero at the other end. If it does not close, a reaction or load is wrong.</li>
  <li><strong>The largest shear is at a support</strong> for a simply supported beam under downward loads, not at midspan.</li>
  <li><strong>Units:</strong> V is in kN, w in kN/m, and slope of the SFD is kN per metre. A UDL of 10 kN/m makes the shear drop by 10 kN for every metre travelled.</li>
  <li><strong>Sign is bookkeeping:</strong> the magnitude of the shear is what sizes a bolt or a stirrup; the sign tells you which way it acts. Report both clearly.</li>
</ul>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">A ten-second check</b>
    <p>Walk along the beam from left to right. At every upward force the shear steps up; at every downward force it steps down; under a UDL it slides down steadily. If your diagram tells the same story, it is right.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 4 — Bending moment
   ============================================================ */
{
  id: "moment",
  title: "Bending Moment and the BMD",
  sub: "Sagging and hogging, construction rules, and the quantities that govern reinforcement.",
  html: String.raw`
<p>The bending moment is the internal moment that resists the tendency of the beam to bend. It is the quantity that produces the normal stresses across the depth: compression on one face and tension on the other. Once you know the BMD, the bending-stress calculation of Module 05 is a single formula, \(\sigma=My/I\).</p>

<h3>Definition and sign</h3>
<p>Take moments of all the forces to the left of the section about the section itself, with sagging positive:</p>
<div class="math-block">\[ M(x)=\sum_{\text{forces to the left}} F_y\,(x-x_i)\qquad(\text{sagging positive}) \]</div>
<p>An upward force on the left gives a positive (sagging) contribution; a downward force gives a negative (hogging) contribution. An applied couple contributes its own value, with the sign fixed by whether it tends to sag or hog the beam.</p>

<h3>Sagging and hogging</h3>
<ul>
  <li><strong>Sagging (positive):</strong> the beam curves like a smile. The bottom fibres stretch (tension) and the top fibres shorten (compression). A simply supported beam under downward load sags.</li>
  <li><strong>Hogging (negative):</strong> the beam curves like a frown. The top fibres are in tension and the bottom in compression. A cantilever under downward load hogs at the fixed end; a continuous beam hogs over its supports.</li>
</ul>
<p>The distinction is not academic. Concrete is weak in tension, so reinforcement must be placed on the tension face — the bottom for sagging regions and the top for hogging regions. The BMD tells the detailer exactly where to move the bars.</p>

<h3>Construction rules</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Loading between two sections</th><th>Shape of BMD</th><th>Behaviour at the boundary</th></tr></thead>
  <tbody>
    <tr><td>No load (V constant)</td><td>Straight line with slope V</td><td>—</td></tr>
    <tr><td>Point load</td><td>Two straight segments</td><td>Kink (slope changes by the load); no jump unless a couple acts there</td></tr>
    <tr><td>Uniformly distributed load</td><td>Parabola with slope varying linearly</td><td>Smoothest at the ends; maximum where V = 0</td></tr>
    <tr><td>Uniformly varying load</td><td>Cubic curve</td><td>Slope continuous; curvature changes sign where the load changes sign</td></tr>
    <tr><td>Applied couple M₀</td><td>Two straight segments</td><td>Vertical jump equal to M₀; shear unchanged</td></tr>
    <tr><td>Free end</td><td>M = 0</td><td>The diagram must close to zero at a free end</td></tr>
    <tr><td>Fixed end</td><td>M equals the fixing moment</td><td>Generally non-zero and hogging for downward loads</td></tr>
  </tbody>
</table>
</div>

<h3>Worked construction — cantilever with a UDL</h3>
<p>A cantilever of length L is fixed at A and free at B, and carries a UDL of intensity w. Measure x from the free end for convenience. The only forces between the section and the free end are the UDL on the length x:</p>
<div class="math-block">\[ V=wx,\qquad M=-\frac{wx^2}{2} \]</div>
<p>At the free end (x = 0) both are zero. At the fixed end (x = L):</p>
<div class="math-block">\[ V_{max}=wL,\qquad M_{max}=-\frac{wL^2}{2} \]</div>
<p>The SFD is a straight line from wL at the support to zero at the tip. The BMD is a parabola, negative throughout, with its largest magnitude at the support. The hogging sign is correct: the top of the cantilever is in tension.</p>

<figure>
<svg viewBox="0 0 720 430" role="img" aria-labelledby="fig3-3t">
  <title id="fig3-3t">Cantilever with a uniformly distributed load: shear force and bending moment diagrams</title>
  <defs>
    <marker id="ar3d" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
    <pattern id="hat3b" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#8a9a9e" stroke-width="1.4"/></pattern>
  </defs>

  <!-- beam and wall -->
  <line x1="90" y1="70" x2="650" y2="70" stroke="#2a4757" stroke-width="4"/>
  <rect x="76" y="44" width="14" height="52" fill="url(#hat3b)" stroke="#6f8b93" stroke-width="1"/>
  <text x="78" y="116" font-size="12" fill="#3d5a68">A (fixed)</text>
  <text x="644" y="116" font-size="12" fill="#3d5a68">B (free)</text>

  <!-- UDL arrows -->
  <g stroke="#c07429" stroke-width="1.6">
    <line x1="110" y1="26" x2="110" y2="58" marker-end="url(#ar3d)"/>
    <line x1="180" y1="26" x2="180" y2="58" marker-end="url(#ar3d)"/>
    <line x1="250" y1="26" x2="250" y2="58" marker-end="url(#ar3d)"/>
    <line x1="320" y1="26" x2="320" y2="58" marker-end="url(#ar3d)"/>
    <line x1="390" y1="26" x2="390" y2="58" marker-end="url(#ar3d)"/>
    <line x1="460" y1="26" x2="460" y2="58" marker-end="url(#ar3d)"/>
    <line x1="530" y1="26" x2="530" y2="58" marker-end="url(#ar3d)"/>
    <line x1="600" y1="26" x2="600" y2="58" marker-end="url(#ar3d)"/>
  </g>
  <line x1="90" y1="20" x2="650" y2="20" stroke="#c07429" stroke-width="1.2"/>
  <text x="660" y="26" font-size="11" fill="#a8661f">w</text>

  <!-- SFD -->
  <text x="24" y="172" font-size="11" fill="#0f4c66" font-family="monospace">SFD</text>
  <line x1="90" y1="200" x2="650" y2="200" stroke="#7d8f94" stroke-width="1.2"/>
  <polygon points="90,200 90,150 650,200" fill="#d7eceb" stroke="#2f8a86" stroke-width="1.6"/>
  <text x="102" y="144" font-size="11" fill="#216d69">wL</text>
  <text x="370" y="222" text-anchor="middle" font-size="10" fill="#5e707d">linear, positive (convention of this module)</text>

  <!-- BMD -->
  <text x="24" y="306" font-size="11" fill="#a8661f" font-family="monospace">BMD</text>
  <line x1="90" y1="340" x2="650" y2="340" stroke="#7d8f94" stroke-width="1.2"/>
  <path d="M90 396 Q370 368 650 340" fill="none" stroke="#c07429" stroke-width="2.4"/>
  <path d="M90 396 Q370 368 650 340 L650 340 L90 340 Z" fill="#f6e7d2" opacity="0.75"/>
  <circle cx="90" cy="396" r="3.4" fill="#a8661f"/>
  <text x="102" y="412" font-size="11" fill="#8a5415">−wL²/2</text>
  <text x="370" y="330" text-anchor="middle" font-size="10" fill="#8a6a3a">parabolic, hogging</text>
</svg>
<figcaption><b>Figure 3.</b> Cantilever with a uniformly distributed load. The shear decreases linearly to zero at the free end; the moment is parabolic and hogging, with its largest magnitude at the fixed end.</figcaption>
</figure>

<h3>Locating the maximum moment</h3>
<p>The bending moment reaches a local maximum or minimum where the shear is zero, or where the shear changes sign. For the cantilever above the maximum magnitude is at the fixed end; for a simply supported beam under UDL it is at midspan; for an offset point load it is directly under the load. Finding the right section is a matter of solving \(V(x)=0\), not of assuming midspan.</p>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">"Maximum moment at midspan" is not a law</b>
    <p>It is true only for a symmetric load on a simply supported beam. Move the load off-centre, add a cantilever, or apply a couple, and the peak moves. Always locate it from V = 0 and then compute M there.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 5 — Differential relations
   ============================================================ */
{
  id: "relations",
  title: "The Differential Relations — w, V and M",
  sub: "Why the diagrams have the shapes they do, and how to use areas to check them.",
  html: String.raw`
<p>The shapes of the SFD and BMD are not arbitrary. They follow from equilibrium applied to a differential element of the beam. The resulting relations are the most useful tools in the topic: they let you predict the shape before drawing it and check the numbers afterwards.</p>

<h3>The differential element</h3>
<p>Consider an element of length dx at distance x. It carries a downward distributed load of intensity w(x). On its left face act the shear V and the moment M; on its right face act V + dV and M + dM. Positive shear acts upward on the left face and downward on the right face; positive moment acts so as to produce sagging.</p>

<figure>
<svg viewBox="0 0 720 300" role="img" aria-labelledby="fig3-4t">
  <title id="fig3-4t">Differential beam element used to derive dV/dx = −w and dM/dx = V</title>
  <defs>
    <marker id="ar3e" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#0f4c66"/></marker>
    <marker id="ar3f" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
  </defs>

  <!-- element -->
  <rect x="250" y="120" width="220" height="56" fill="#eef3f3" stroke="#6f8b93" stroke-width="1.8"/>
  <text x="360" y="154" text-anchor="middle" font-size="11" fill="#3d5a68">dx</text>

  <!-- distributed load -->
  <g stroke="#c07429" stroke-width="1.4">
    <line x1="270" y1="70" x2="270" y2="112" marker-end="url(#ar3f)"/>
    <line x1="320" y1="70" x2="320" y2="112" marker-end="url(#ar3f)"/>
    <line x1="370" y1="70" x2="370" y2="112" marker-end="url(#ar3f)"/>
    <line x1="420" y1="70" x2="420" y2="112" marker-end="url(#ar3f)"/>
    <line x1="450" y1="70" x2="450" y2="112" marker-end="url(#ar3f)"/>
  </g>
  <line x1="250" y1="64" x2="470" y2="64" stroke="#c07429" stroke-width="1.2"/>
  <text x="480" y="70" font-size="11" fill="#a8661f">w dx</text>

  <!-- left face: V up, M clockwise -->
  <line x1="222" y1="210" x2="222" y2="150" stroke="#0f4c66" stroke-width="2.4" marker-end="url(#ar3e)"/>
  <text x="198" y="176" font-size="12" fill="#0f4c66">V</text>
  <path d="M236 196 A26 26 0 0 0 258 180" fill="none" stroke="#a8661f" stroke-width="1.8" marker-end="url(#ar3f)"/>
  <text x="238" y="216" font-size="12" fill="#a8661f">M</text>

  <!-- right face: V+dV down, M+dM counter-clockwise -->
  <line x1="500" y1="86" x2="500" y2="146" stroke="#0f4c66" stroke-width="2.4" marker-end="url(#ar3e)"/>
  <text x="508" y="112" font-size="12" fill="#0f4c66">V + dV</text>
  <path d="M470 180 A26 26 0 0 0 492 196" fill="none" stroke="#a8661f" stroke-width="1.8" marker-end="url(#ar3f)"/>
  <text x="470" y="216" font-size="12" fill="#a8661f">M + dM</text>

  <!-- dx dimension -->
  <line x1="250" y1="252" x2="470" y2="252" stroke="#7d8f94" stroke-width="1"/>
  <line x1="250" y1="245" x2="250" y2="259" stroke="#7d8f94" stroke-width="1"/>
  <line x1="470" y1="245" x2="470" y2="259" stroke="#7d8f94" stroke-width="1"/>
  <text x="360" y="272" text-anchor="middle" font-size="11" fill="#5e707d">x → x + dx</text>

  <!-- equations -->
  <text x="540" y="150" font-size="12" fill="#0f4c66">ΣF_y = 0  →  dV/dx = −w</text>
  <text x="540" y="178" font-size="12" fill="#a8661f">ΣM = 0  →  dM/dx = V</text>
</svg>
<figcaption><b>Figure 4.</b> The differential element. Vertical equilibrium gives the load–shear relation; moment equilibrium gives the shear–moment relation. The distributed-load moment is second order in dx and vanishes in the limit.</figcaption>
</figure>

<h3>Derivation</h3>
<div class="derive">
  <div class="derive-head">Differential relations</div>
  <div class="derive-body">
    <div class="step-row"><div class="sn">1</div><div class="sx"><strong>Vertical equilibrium.</strong> Upward forces: V on the left face. Downward forces: V + dV on the right face and w dx on the element. Hence
      <div class="math-block">\[ V-(V+dV)-w\,dx=0\quad\Longrightarrow\quad \boxed{\frac{dV}{dx}=-w} \tag{1} \]</div></div></div>
    <div class="step-row"><div class="sn">2</div><div class="sx"><strong>Moment equilibrium about the left face.</strong> The left-face moment has no lever arm. The right-face moment is M + dM and the right-face shear (V + dV) acts at distance dx:
      <div class="math-block">\[ (M+dM)-(V+dV)\,dx - w\,dx\cdot\frac{dx}{2}=0 \]</div></div></div>
    <div class="step-row"><div class="sn">3</div><div class="sx"><strong>Neglect second-order terms.</strong> The term \(w\,dx^2/2\) and the product \(dV\cdot dx\) are of second order. Dividing by dx and taking the limit:
      <div class="math-block">\[ \boxed{\frac{dM}{dx}=V} \tag{2} \]</div></div></div>
    <div class="step-row"><div class="sn">4</div><div class="sx"><strong>Combine.</strong> Differentiating (2) and substituting (1):
      <div class="math-block">\[ \frac{d^2M}{dx^2}=\frac{dV}{dx}=-w \tag{3} \]</div></div></div>
  </div>
</div>

<h3>What the relations tell you</h3>
<ol>
  <li><strong>Slope of the BMD equals the shear.</strong> Where V is large, M changes rapidly; where V = 0, the BMD is flat — a maximum or minimum.</li>
  <li><strong>Slope of the SFD equals minus the load intensity.</strong> A downward UDL makes the shear slope downward; no load makes it horizontal.</li>
  <li><strong>Area under the load diagram equals minus the change in shear.</strong>
    <div class="math-block">\[ V_2-V_1=-\int_{x_1}^{x_2} w\,dx \]</div></li>
  <li><strong>Area under the SFD equals the change in moment.</strong>
    <div class="math-block">\[ M_2-M_1=\int_{x_1}^{x_2} V\,dx \]</div></li>
  <li><strong>Degree of the curves.</strong> Constant V gives linear M; constant w gives linear V and parabolic M; linear w gives parabolic V and cubic M. Each integration raises the degree by one.</li>
  <li><strong>Discontinuities.</strong> A point load is a jump in V and a kink in M. A couple is a jump in M and leaves V unchanged.</li>
</ol>

<h3>The area method in practice</h3>
<p>The area relations turn a diagram into a self-checking calculation. Suppose a simply supported beam of span L carries a UDL w. The SFD is a triangle on each side of midspan, with peak wL/2 at the supports and zero at midspan. The area of the left triangle is</p>
<div class="math-block">\[ \tfrac{1}{2}\left(\frac{wL}{2}\right)\left(\frac{L}{2}\right)=\frac{wL^2}{8} \]</div>
<p>This must equal the change in moment from the support (M = 0) to midspan, so \(M_{max}=wL^2/8\). The area method has just derived the standard result without integrating the moment equation. Use it to check any BMD you have drawn.</p>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">Check the peak, not just the curve</b>
    <p>After drawing a BMD, compute one peak by the area method: peak moment = area under the SFD from a zero-moment end to the section. If the two numbers disagree, the reaction or the shear diagram is wrong — find it before moving on.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 6 — Standard cases
   ============================================================ */
{
  id: "standard",
  title: "Standard Cases and How to Draw Them",
  sub: "Six beam configurations that cover most examination and design problems — with a live 3D model.",
  html: String.raw`
<p>The same six cases appear again and again. Learn their diagrams and you will recognise most problems at a glance. The table below gives the governing values; the figures show the shapes; the interactive model lets you move the load and watch the diagrams rebuild.</p>

<h3>The standard results</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Case</th><th>Reactions</th><th>Maximum shear</th><th>Maximum moment</th><th>Where</th></tr></thead>
  <tbody>
    <tr><td>Cantilever, end point load W</td><td>R = W; fixing moment WL</td><td>W</td><td>−WL (hogging)</td><td>Fixed end</td></tr>
    <tr><td>Cantilever, UDL w</td><td>R = wL; fixing moment wL²/2</td><td>wL</td><td>−wL²/2</td><td>Fixed end</td></tr>
    <tr><td>SSB, central point load W</td><td>W/2 each</td><td>W/2</td><td>+WL/4</td><td>Midspan</td></tr>
    <tr><td>SSB, point load W at a from left</td><td>Wb/L, Wa/L</td><td>max(Wb/L, Wa/L)</td><td>+Wab/L</td><td>Under the load</td></tr>
    <tr><td>SSB, UDL w</td><td>wL/2 each</td><td>wL/2</td><td>+wL²/8</td><td>Midspan</td></tr>
    <tr><td>SSB, triangular load 0 → w₀</td><td>w₀L/6, w₀L/3</td><td>w₀L/3</td><td>≈ 0.0642 w₀L²</td><td>At x = L/√3 from the light end</td></tr>
  </tbody>
</table>
</div>
<p class="small muted">Here a = distance from the left support to the load, b = L − a. The triangular-load maximum is derived in the competitive problem set; the coefficient is \(2/(9\sqrt{3})\approx0.0642\).</p>

<h3>Case 1 — Cantilever, end point load</h3>
<p>Fixed at A, free at B, load W at B. The shear is constant at W (magnitude) and the moment increases linearly from zero at B to −WL at A. The BMD is a triangle below the axis. This is the simplest hogging case and the one most often drawn with the wrong sign.</p>

<h3>Case 2 — Cantilever, UDL</h3>
<p>Fixed at A, free at B, UDL w. The shear decreases linearly from wL at A to zero at B; the moment is parabolic from −wL²/2 at A to zero at B. Both diagrams are shown in Figure 3.</p>

<h3>Case 3 — Simply supported, central point load</h3>
<p>Each reaction is W/2. The SFD is a rectangle, positive on the left and negative on the right; the BMD is a triangle peaking at WL/4 under the load (Figure 2). The shear jumps by W at midspan.</p>

<h3>Case 4 — Simply supported, offset point load</h3>
<p>Reactions are Wb/L and Wa/L. The maximum moment is Wab/L under the load, not at midspan. The SFD is a step: the larger reaction on the side nearer the load. The BMD is a triangle with its apex under the load.</p>

<h3>Case 5 — Simply supported, UDL</h3>
<p>Each reaction is wL/2. The SFD is a straight line from +wL/2 at A to −wL/2 at B, crossing zero at midspan. The BMD is a parabola from zero at both supports to wL²/8 at midspan. The slope of the parabola equals the shear, so it is steepest at the supports and flat at midspan.</p>

<figure>
<svg viewBox="0 0 720 430" role="img" aria-labelledby="fig3-5t">
  <title id="fig3-5t">Simply supported beam with a uniformly distributed load: shear and moment diagrams</title>
  <defs>
    <marker id="ar3g" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
  </defs>

  <!-- beam -->
  <line x1="80" y1="66" x2="640" y2="66" stroke="#2a4757" stroke-width="4"/>
  <polygon points="80,66 66,92 94,92" fill="#2a4757"/>
  <circle cx="640" cy="80" r="7" fill="#2a4757"/><circle cx="632" cy="92" r="4" fill="#5e707d"/><circle cx="648" cy="92" r="4" fill="#5e707d"/>
  <text x="70" y="112" font-size="12" fill="#3d5a68">A</text>
  <text x="638" y="112" font-size="12" fill="#3d5a68">B</text>
  <g stroke="#c07429" stroke-width="1.5">
    <line x1="100" y1="24" x2="100" y2="56" marker-end="url(#ar3g)"/>
    <line x1="170" y1="24" x2="170" y2="56" marker-end="url(#ar3g)"/>
    <line x1="240" y1="24" x2="240" y2="56" marker-end="url(#ar3g)"/>
    <line x1="310" y1="24" x2="310" y2="56" marker-end="url(#ar3g)"/>
    <line x1="380" y1="24" x2="380" y2="56" marker-end="url(#ar3g)"/>
    <line x1="450" y1="24" x2="450" y2="56" marker-end="url(#ar3g)"/>
    <line x1="520" y1="24" x2="520" y2="56" marker-end="url(#ar3g)"/>
    <line x1="590" y1="24" x2="590" y2="56" marker-end="url(#ar3g)"/>
  </g>
  <line x1="80" y1="18" x2="640" y2="18" stroke="#c07429" stroke-width="1.2"/>
  <text x="650" y="24" font-size="11" fill="#a8661f">w</text>

  <!-- SFD -->
  <text x="24" y="172" font-size="11" fill="#0f4c66" font-family="monospace">SFD</text>
  <line x1="80" y1="220" x2="640" y2="220" stroke="#7d8f94" stroke-width="1.2"/>
  <polygon points="80,220 80,170 360,220 640,270 640,220" fill="#d7eceb" stroke="#2f8a86" stroke-width="1.4"/>
  <text x="92" y="164" font-size="11" fill="#216d69">+wL/2</text>
  <text x="576" y="288" font-size="11" fill="#8f3222">−wL/2</text>
  <text x="360" y="214" text-anchor="middle" font-size="10" fill="#5e707d">V = 0 at midspan</text>

  <!-- BMD -->
  <text x="24" y="328" font-size="11" fill="#a8661f" font-family="monospace">BMD</text>
  <line x1="80" y1="380" x2="640" y2="380" stroke="#7d8f94" stroke-width="1.2"/>
  <path d="M80 380 Q360 292 640 380" fill="none" stroke="#c07429" stroke-width="2.6"/>
  <path d="M80 380 Q360 292 640 380 L640 380 L80 380 Z" fill="#f6e7d2" opacity="0.8"/>
  <circle cx="360" cy="308" r="3.6" fill="#a8661f"/>
  <text x="360" y="296" text-anchor="middle" font-size="11" fill="#8a5415">wL²/8</text>
</svg>
<figcaption><b>Figure 5.</b> Simply supported beam with a UDL. The shear is linear and crosses zero at midspan; the moment is parabolic and reaches wL²/8 exactly where the shear is zero.</figcaption>
</figure>

<h3>Case 6 — Overhanging beam and contraflexure</h3>
<p>When a beam projects beyond a support, the overhang produces hogging moment at the support while the main span sags. The bending moment must therefore pass through zero somewhere between them: that is the <strong>point of contraflexure</strong>. At that section the curvature reverses, the concrete changes its tension face, and the reinforcement detail must change accordingly. Continuous beams behave in the same way over their supports.</p>

<figure>
<svg viewBox="0 0 720 470" role="img" aria-labelledby="fig3-6t">
  <title id="fig3-6t">Overhanging beam with a point load in the span and at the free end, showing a point of contraflexure</title>
  <defs>
    <marker id="ar3h" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#0f4c66"/></marker>
  </defs>

  <!-- beam -->
  <line x1="80" y1="64" x2="680" y2="64" stroke="#2a4757" stroke-width="4"/>
  <polygon points="80,64 66,90 94,90" fill="#2a4757"/>
  <polygon points="560,64 546,90 574,90" fill="#2a4757"/>
  <text x="70" y="110" font-size="12" fill="#3d5a68">A</text>
  <text x="552" y="110" font-size="12" fill="#3d5a68">B</text>
  <text x="672" y="110" font-size="12" fill="#3d5a68">C</text>

  <!-- loads -->
  <line x1="320" y1="14" x2="320" y2="56" stroke="#0f4c66" stroke-width="2.4" marker-end="url(#ar3h)"/>
  <text x="330" y="32" font-size="12" fill="#0f4c66">40 kN</text>
  <line x1="680" y1="14" x2="680" y2="56" stroke="#0f4c66" stroke-width="2.4" marker-end="url(#ar3h)"/>
  <text x="632" y="32" font-size="12" fill="#0f4c66">20 kN</text>

  <!-- SFD: +15, -25, +20 -->
  <text x="24" y="156" font-size="11" fill="#0f4c66" font-family="monospace">SFD</text>
  <line x1="80" y1="200" x2="680" y2="200" stroke="#7d8f94" stroke-width="1.2"/>
  <rect x="80" y="170" width="240" height="30" fill="#d7eceb" stroke="#2f8a86" stroke-width="1.2"/>
  <rect x="320" y="200" width="240" height="50" fill="#f4dede" stroke="#a4442a" stroke-width="1.2"/>
  <rect x="560" y="160" width="120" height="40" fill="#d7eceb" stroke="#2f8a86" stroke-width="1.2"/>
  <text x="200" y="164" text-anchor="middle" font-size="10" fill="#216d69">+15 kN</text>
  <text x="440" y="266" text-anchor="middle" font-size="10" fill="#8f3222">−25 kN</text>
  <text x="620" y="154" text-anchor="middle" font-size="10" fill="#216d69">+20 kN</text>

  <!-- BMD: 0 -> +60 -> -40 -> 0 -->
  <text x="24" y="316" font-size="11" fill="#a8661f" font-family="monospace">BMD</text>
  <line x1="80" y1="380" x2="680" y2="380" stroke="#7d8f94" stroke-width="1.2"/>
  <polyline points="80,380 320,320 560,420 680,380" fill="none" stroke="#c07429" stroke-width="2.6"/>
  <polygon points="80,380 320,320 560,420 680,380 680,380" fill="#f6e7d2" opacity="0.5"/>
  <circle cx="320" cy="320" r="3.4" fill="#a8661f"/>
  <circle cx="560" cy="420" r="3.4" fill="#a8661f"/>
  <text x="320" y="308" text-anchor="middle" font-size="10" fill="#8a5415">+60 kN·m</text>
  <text x="572" y="440" font-size="10" fill="#8f3222">−40 kN·m</text>

  <!-- contraflexure -->
  <line x1="464" y1="360" x2="464" y2="400" stroke="#2f8a86" stroke-width="1.2" stroke-dasharray="4 4"/>
  <circle cx="464" cy="380" r="4.2" fill="#2f8a86"/>
  <text x="472" y="404" font-size="10" fill="#216d69">contraflexure</text>
  <text x="472" y="418" font-size="10" fill="#216d69">M = 0, x = 6.4 m</text>
</svg>
<figcaption><b>Figure 6.</b> Overhanging beam: 40 kN at midspan of AB and 20 kN at the free end C. The bending moment is sagging in the span and hogging over B, so it crosses zero at x = 6.4 m — the point of contraflexure.</figcaption>
</figure>

<h3>How to draw any beam diagram in six steps</h3>
<ol>
  <li><strong>Free-body diagram.</strong> Replace supports by reactions; show every load and its position.</li>
  <li><strong>Reactions.</strong> Use ΣM about one support and ΣF<sub>y</sub> = 0. Check with ΣM about the other support.</li>
  <li><strong>Section the beam.</strong> Write V(x) and M(x) for each interval between load discontinuities, using the left side where convenient.</li>
  <li><strong>Mark the jumps.</strong> Point loads jump the SFD; couples jump the BMD. Reactions close the diagrams at the ends.</li>
  <li><strong>Locate the peaks.</strong> Solve V = 0 for the maximum moment; evaluate M at every boundary and at the peak.</li>
  <li><strong>Check by areas.</strong> The area under each SFD segment must equal the change in BM across that segment; the BMD must close to zero at free ends.</li>
</ol>

<div class="viz" data-viz="beam-diagrams">
  <div class="viz-top">
    <div class="viz-title"><span class="live"></span> Interactive 3D · live shear and moment diagrams</div>
    <span class="viz-badge">THREE.JS · LIVE</span>
  </div>
  <div class="viz-stage">
    <div class="viz-fallback">WebGL is unavailable, but the numerical readouts below still respond to the controls.</div>
  </div>
  <div class="viz-controls" style="grid-template-columns:1fr 1fr">
    <div class="ctrl">
      <label>Load <b data-out="load">60 kN</b></label>
      <input type="range" data-in="load" min="10" max="100" value="60" step="5" />
    </div>
    <div class="ctrl">
      <label>Position a <b data-out="a">3.0 m</b></label>
      <input type="range" data-in="a" min="0.5" max="7.5" value="3" step="0.25" />
    </div>
  </div>
  <div class="viz-actions">
    <button class="vbtn on" data-loadtype="point">Point load</button>
    <button class="vbtn" data-loadtype="udl">Uniform load</button>
    <button class="vbtn" data-act="play">▶ Animate load</button>
  </div>
  <div class="viz-readout">
    <span>R<sub>A</sub> = <b data-out="ra">37.5 kN</b></span>
    <span>R<sub>B</sub> = <b data-out="rb">22.5 kN</b></span>
    <span>V<sub>max</sub> = <b data-out="vmax">37.5 kN</b></span>
    <span>M<sub>max</sub> = <b data-out="mmax">112.5 kN·m</b></span>
    <span>SFD <b style="color:#7ec8c0">teal</b> · BMD <b>amber</b></span>
  </div>
</div>
<p class="viz-note">Orbit the scene: the beam carries the load, and the two diagrams hang beside it — shear in teal at the front, bending moment in amber at the back. Move the load or switch to a uniform load and the diagrams rebuild from equilibrium every frame. Watch the bending moment peak exactly where the shear crosses zero.</p>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">The diagrams are the design</b>
    <p>For a reinforced-concrete beam, the BMD decides where the bottom steel is needed and where top steel must be provided over a support. The SFD decides the spacing of stirrups: closely spaced where shear is high, wider where it is low. Reading the two diagrams together is the first step of every beam design.</p>
  </div>
</div>
`
}
);
